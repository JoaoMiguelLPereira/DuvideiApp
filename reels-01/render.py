#!/usr/bin/env python3
"""Incremental renderer for Manim scenes, HTML/CSS scenes, subtitle overlays,
and final Instagram Reels MP4 composition via FFmpeg.

Automatically reuses any stage whose inputs have not changed and whose outputs
already exist on disk (tracked in build/stage_cache.json).
"""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

import cache
import config

MANIM_PY = config.REPO_DIR / "manim" / ".venv" / "bin" / "python"
MANIM_MEDIA = config.BUILD_DIR / "manim_media"
MANIM_VIDEOS = MANIM_MEDIA / "videos" / "scenes" / "1920p30"
RENDER_HTML_JS = config.ROOT_DIR / "render_html.mjs"
INDEX_HTML = config.ROOT_DIR / "index.html"
STYLES_CSS = config.ROOT_DIR / "styles.css"
SCENES_PY = config.ROOT_DIR / "scenes.py"
RENDER_PY = config.ROOT_DIR / "render.py"


def run(cmd: list[str], label: str) -> None:
    print(f"\n▶ [build] {label}")
    subprocess.run(cmd, check=True)


def _scene_timings_slice(timings: dict, scene_ids: set[str]) -> dict:
    return {
        "total_duration": timings["total_duration"],
        "scenes": [s for s in timings["scenes"] if s["id"] in scene_ids],
        "words": [w for w in timings["words"] if w["scene_id"] in scene_ids],
        "subtitles": [c for c in timings["subtitles"] if c["scene_id"] in scene_ids],
    }


def compute_render_fingerprints(timings: dict) -> dict[str, tuple[str, list[Path]]]:
    """Computes (fingerprint, output_paths) for every render & composite stage."""
    scenes = {s["id"]: s for s in timings["scenes"]}

    s4_out = MANIM_VIDEOS / "Scene04Reflection.mp4"
    s5_out = MANIM_VIDEOS / "Scene05Turn.mp4"
    p13_out = config.BUILD_DIR / "part_s1_s3.mp4"
    ov45_out = config.BUILD_DIR / "overlay_s4_s5.mov"
    p6_out = config.BUILD_DIR / "part_s6.mp4"
    p45_out = config.BUILD_DIR / "part_s4_s5.mp4"
    final_out = config.FINAL_VIDEO

    scenes_py_h = cache.hash_file(SCENES_PY)
    index_h = cache.hash_file(INDEX_HTML)
    css_h = cache.hash_file(STYLES_CSS)
    render_js_h = cache.hash_file(RENDER_HTML_JS)
    render_py_h = cache.hash_file(RENDER_PY)

    fp_manim_s4 = cache.make_fingerprint({
        "scenes_py": scenes_py_h,
        "colors": config.COLORS,
        "dims": [config.WIDTH, config.HEIGHT, config.FPS],
        "duration": scenes["scene_04"]["duration"],
    })
    fp_manim_s5 = cache.make_fingerprint({
        "scenes_py": scenes_py_h,
        "colors": config.COLORS,
        "dims": [config.WIDTH, config.HEIGHT, config.FPS],
        "duration": scenes["scene_05"]["duration"],
    })

    fp_html_s1_s3 = cache.make_fingerprint({
        "index": index_h,
        "css": css_h,
        "render_js": render_js_h,
        "fps": config.FPS,
        "slice": _scene_timings_slice(timings, {"scene_01", "scene_02", "scene_03"}),
    })
    fp_overlay_s4_s5 = cache.make_fingerprint({
        "index": index_h,
        "css": css_h,
        "render_js": render_js_h,
        "fps": config.FPS,
        "slice": _scene_timings_slice(timings, {"scene_04", "scene_05"}),
    })
    fp_html_s6 = cache.make_fingerprint({
        "index": index_h,
        "css": css_h,
        "render_js": render_js_h,
        "fps": config.FPS,
        "site_url": config.SITE_URL,
        "assets": [
            cache.hash_file_fast(config.SCREEN_PAINEL),
            cache.hash_file_fast(config.SCREEN_CRONOMETRO),
            cache.hash_file_fast(config.SCREEN_MATERIAS),
        ],
        "slice": _scene_timings_slice(timings, {"scene_06"}),
    })

    fp_comp_s4_s5 = cache.make_fingerprint({
        "render_py": render_py_h,
        "fps": config.FPS,
        "dims": [config.WIDTH, config.HEIGHT],
        "d4": scenes["scene_04"]["duration"],
        "d5": scenes["scene_05"]["duration"],
        "manim_s4": fp_manim_s4,
        "manim_s5": fp_manim_s5,
        "overlay": fp_overlay_s4_s5,
    })

    fp_comp_final = cache.make_fingerprint({
        "render_py": render_py_h,
        "fps": config.FPS,
        "dims": [config.WIDTH, config.HEIGHT],
        "total": timings["total_duration"],
        "html_s1_s3": fp_html_s1_s3,
        "comp_s4_s5": fp_comp_s4_s5,
        "html_s6": fp_html_s6,
        "audio": cache.hash_file_fast(config.BUILD_DIR / "master_audio.wav"),
    })

    return {
        "manim_s4": (fp_manim_s4, [s4_out]),
        "manim_s5": (fp_manim_s5, [s5_out]),
        "html_s1_s3": (fp_html_s1_s3, [p13_out]),
        "html_overlay_s4_s5": (fp_overlay_s4_s5, [ov45_out]),
        "html_s6": (fp_html_s6, [p6_out]),
        "composite_s4_s5": (fp_comp_s4_s5, [p45_out]),
        "composite_final": (fp_comp_final, [final_out]),
    }


def _should_skip(stage: str, fp: str, outputs: list[Path], force_stages: set[str], manual_skip: bool) -> bool:
    if manual_skip and all(p.is_file() and p.stat().st_size > 0 for p in outputs):
        print(f"✔ [skip]  Reaproveitando {stage} (flag manual)")
        return True
    if "all" not in force_stages and stage not in force_stages and cache.is_stage_fresh(stage, fp, outputs):
        print(f"✔ [cache] Reaproveitando {stage} (sem alterações)")
        return True
    return False


def render_manim_scene(scene_class: str, stage: str, fp: str, out_path: Path, force_stages: set[str], skip_manim: bool) -> Path:
    if _should_skip(stage, fp, [out_path], force_stages, skip_manim):
        return out_path
    py = str(MANIM_PY if MANIM_PY.exists() else sys.executable)
    run(
        [py, "-m", "manim", "--media_dir", str(MANIM_MEDIA), str(SCENES_PY), scene_class],
        f"Rendering Manim {scene_class}",
    )
    if not out_path.is_file():
        raise FileNotFoundError(f"Expected Manim output missing: {out_path}")
    cache.mark_stage_done(stage, fp, [out_path])
    return out_path


def render_html_segment(
    stage: str,
    mode: str,
    start: float,
    end: float,
    out_path: Path,
    label: str,
    fp: str,
    force_stages: set[str],
    skip_html: bool,
) -> Path:
    if _should_skip(stage, fp, [out_path], force_stages, skip_html):
        return out_path
    run(
        [
            "node", str(RENDER_HTML_JS),
            f"--page={INDEX_HTML}",
            f"--mode={mode}",
            f"--start={start:.4f}",
            f"--end={end:.4f}",
            f"--fps={config.FPS}",
            f"--out={out_path}",
        ],
        label,
    )
    cache.mark_stage_done(stage, fp, [out_path])
    return out_path


def composite_s4_s5(
    timings: dict,
    s4_manim: Path,
    s5_manim: Path,
    overlay_s4_s5: Path,
    fp: str,
    out_path: Path,
    force_stages: set[str],
) -> Path:
    if _should_skip("composite_s4_s5", fp, [out_path], force_stages, False):
        return out_path
    scenes = {s["id"]: s for s in timings["scenes"]}
    d4 = scenes["scene_04"]["duration"]
    d5 = scenes["scene_05"]["duration"]

    filter_s4_s5 = (
        f"[0:v]fps={config.FPS},scale={config.WIDTH}:{config.HEIGHT},tpad=stop_mode=clone:stop_duration=2,"
        f"trim=duration={d4:.4f},setpts=PTS-STARTPTS[v4];"
        f"[1:v]fps={config.FPS},scale={config.WIDTH}:{config.HEIGHT},tpad=stop_mode=clone:stop_duration=2,"
        f"trim=duration={d5:.4f},setpts=PTS-STARTPTS[v5];"
        f"[v4][v5]concat=n=2:v=1:a=0[v45];"
        f"[2:v]fps={config.FPS},setpts=PTS-STARTPTS[ov];"
        f"[v45][ov]overlay=0:0:shortest=1,format=yuv420p[out]"
    )
    run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-i", str(s4_manim),
            "-i", str(s5_manim),
            "-i", str(overlay_s4_s5),
            "-filter_complex", filter_s4_s5,
            "-map", "[out]",
            "-c:v", "libx264", "-preset", "ultrafast", "-crf", "15", "-pix_fmt", "yuv420p",
            str(out_path),
        ],
        "Compositing Manim Scenes 04–05 + Synchronized Subtitles",
    )
    cache.mark_stage_done("composite_s4_s5", fp, [out_path])
    return out_path


def composite_final(
    timings: dict,
    part_s1_s3: Path,
    part_s4_s5: Path,
    part_s6: Path,
    fp: str,
    out_path: Path,
    force_stages: set[str],
) -> Path:
    if _should_skip("composite_final", fp, [out_path], force_stages, False):
        print(f"\n✔ Final video up to date: {out_path}")
        return out_path

    total = timings["total_duration"]
    master_audio = config.BUILD_DIR / "master_audio.wav"
    config.ensure_dirs()

    filter_final = (
        f"[0:v]fps={config.FPS},scale={config.WIDTH}:{config.HEIGHT},setsar=1,setpts=PTS-STARTPTS[a];"
        f"[1:v]fps={config.FPS},scale={config.WIDTH}:{config.HEIGHT},setsar=1,setpts=PTS-STARTPTS[b];"
        f"[2:v]fps={config.FPS},scale={config.WIDTH}:{config.HEIGHT},setsar=1,setpts=PTS-STARTPTS[c];"
        f"[a][b][c]concat=n=3:v=1:a=0,format=yuv420p[vout]"
    )
    run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-i", str(part_s1_s3),
            "-i", str(part_s4_s5),
            "-i", str(part_s6),
            "-i", str(master_audio),
            "-filter_complex", filter_final,
            "-map", "[vout]",
            "-map", "3:a",
            "-c:v", "libx264", "-preset", "fast", "-crf", "17",
            "-profile:v", "high", "-level", "4.1", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
            "-t", f"{total:.3f}",
            "-movflags", "+faststart",
            str(out_path),
        ],
        f"Exporting final Instagram Reels MP4 -> {out_path}",
    )
    cache.mark_stage_done("composite_final", fp, [out_path])
    print(f"\n✔ Final video ready: {out_path}")
    return out_path


def render_all(
    skip_manim: bool = False,
    skip_html: bool = False,
    force_stages: set[str] | None = None,
) -> Path:
    force = set(force_stages or set())
    timings = config.load_timings()
    scenes = {s["id"]: s for s in timings["scenes"]}
    fps_map = compute_render_fingerprints(timings)

    s4 = render_manim_scene(
        "Scene04Reflection", "manim_s4", fps_map["manim_s4"][0], fps_map["manim_s4"][1][0], force, skip_manim
    )
    s5 = render_manim_scene(
        "Scene05Turn", "manim_s5", fps_map["manim_s5"][0], fps_map["manim_s5"][1][0], force, skip_manim
    )

    p13 = render_html_segment(
        "html_s1_s3",
        "html",
        0.0,
        scenes["scene_03"]["end"],
        fps_map["html_s1_s3"][1][0],
        f"Rendering HTML/CSS Scenes 01–03 (0.00s -> {scenes['scene_03']['end']:.2f}s)",
        fps_map["html_s1_s3"][0],
        force,
        skip_html,
    )
    ov45 = render_html_segment(
        "html_overlay_s4_s5",
        "overlay",
        scenes["scene_04"]["start"],
        scenes["scene_05"]["end"],
        fps_map["html_overlay_s4_s5"][1][0],
        f"Rendering subtitle overlay for Scenes 04–05 ({scenes['scene_04']['start']:.2f}s -> {scenes['scene_05']['end']:.2f}s)",
        fps_map["html_overlay_s4_s5"][0],
        force,
        skip_html,
    )
    p6 = render_html_segment(
        "html_s6",
        "html",
        scenes["scene_06"]["start"],
        timings["total_duration"],
        fps_map["html_s6"][1][0],
        f"Rendering HTML/CSS Scene 06 ({scenes['scene_06']['start']:.2f}s -> {timings['total_duration']:.2f}s)",
        fps_map["html_s6"][0],
        force,
        skip_html,
    )

    # Recompute downstream composite fingerprints using actual rendered binaries
    fps_map_post = compute_render_fingerprints(timings)
    p45 = composite_s4_s5(
        timings, s4, s5, ov45, fps_map_post["composite_s4_s5"][0], fps_map_post["composite_s4_s5"][1][0], force
    )
    return composite_final(
        timings, p13, p45, p6, fps_map_post["composite_final"][0], fps_map_post["composite_final"][1][0], force
    )


if __name__ == "__main__":
    force_set = {"all"} if "--force" in sys.argv else set()
    render_all(
        skip_manim="--skip-manim" in sys.argv,
        skip_html="--skip-html" in sys.argv,
        force_stages=force_set,
    )
