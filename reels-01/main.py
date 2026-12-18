#!/usr/bin/env python3
"""Main incremental production pipeline for FOKAR — REELS 01.

Automatically detects which stages are already up-to-date (via SHA-256 input
fingerprints in build/stage_cache.json) and only rebuilds what changed.

Usage:
  python3 main.py                         # Smart incremental build (reuses ready stages)
  python3 main.py --status                # Show cache status of every stage
  python3 main.py --force                 # Force full rebuild of all stages
  python3 main.py --force-stage=audio,html_s6  # Force specific stage(s)
  python3 main.py --only-compose          # Only re-run final FFmpeg composite
"""
from __future__ import annotations

import argparse
from pathlib import Path

import audio_design
import cache
import config
import render
import voiceover

VOICE_OUTPUTS = [
    config.BUILD_DIR / "narration.wav",
    config.TIMINGS_FILE,
    config.BUILD_DIR / "timings.js",
    config.BUILD_DIR / "subtitles.srt",
]

AUDIO_OUTPUTS = [
    config.BUILD_DIR / "master_audio.wav",
    config.BUILD_DIR / "soundtrack.wav",
    config.BUILD_DIR / "sfx.wav",
]


def voice_fingerprint() -> str:
    return cache.make_fingerprint({
        "voiceover_py": cache.hash_file(config.ROOT_DIR / "voiceover.py"),
        "provider": config.TTS_PROVIDER,
        "voice_id": config.ELEVENLABS_VOICE_ID,
        "model_id": config.ELEVENLABS_MODEL_ID,
        "scripts": config.SCENE_SCRIPTS,
        "highlights": sorted(config.HIGHLIGHT_WORDS),
        "dims": [config.WIDTH, config.HEIGHT, config.FPS],
    })


def audio_fingerprint() -> str:
    return cache.make_fingerprint({
        "audio_py": cache.hash_file(config.ROOT_DIR / "audio_design.py"),
        "timings": cache.hash_file(config.TIMINGS_FILE),
        "narration": cache.hash_file_fast(config.BUILD_DIR / "narration.wav"),
    })


def print_status() -> None:
    print("Status do cache de etapas (reels-01/build/stage_cache.json):\n")
    v_fp = voice_fingerprint()
    v_ok = cache.is_stage_fresh("voiceover", v_fp, VOICE_OUTPUTS)
    print(f"  {'✔ PRONTA  ' if v_ok else '○ PENDENTE'}  voiceover")

    a_fp = audio_fingerprint()
    a_ok = cache.is_stage_fresh("audio", a_fp, AUDIO_OUTPUTS)
    print(f"  {'✔ PRONTA  ' if a_ok else '○ PENDENTE'}  audio")

    if not config.TIMINGS_FILE.is_file():
        print("  ○ PENDENTE  (demais etapas aguardam timings.json)")
        return

    timings = config.load_timings()
    for stage, (fp, outs) in render.compute_render_fingerprints(timings).items():
        ok = cache.is_stage_fresh(stage, fp, outs)
        print(f"  {'✔ PRONTA  ' if ok else '○ PENDENTE'}  {stage}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Incremental build for FOKAR — REELS 01 (1080x1920 MP4)")
    parser.add_argument("--status", action="store_true", help="Show which stages are cached vs pending")
    parser.add_argument("--force", action="store_true", help="Force rebuild of all stages")
    parser.add_argument("--force-stage", default="", help="Comma-separated stage names to force rebuild")
    parser.add_argument("--skip-voice", action="store_true", help="Force reuse of existing narration/timings")
    parser.add_argument("--skip-audio", action="store_true", help="Force reuse of existing audio mix")
    parser.add_argument("--skip-manim", action="store_true", help="Force reuse of existing Manim renders")
    parser.add_argument("--skip-html", action="store_true", help="Force reuse of existing HTML/CSS renders")
    parser.add_argument("--only-compose", action="store_true", help="Only run final FFmpeg composite")
    args = parser.parse_args()

    if args.status:
        print_status()
        return

    force_stages: set[str] = set()
    if args.force:
        force_stages.add("all")
    if args.force_stage:
        force_stages.update(s.strip() for s in args.force_stage.split(",") if s.strip())

    if args.only_compose:
        force_stages.update({"composite_s4_s5", "composite_final"})
        render.render_all(skip_manim=True, skip_html=True, force_stages=force_stages)
        return

    # Stage 1: Voiceover
    v_fp = voice_fingerprint()
    if args.skip_voice and all(p.is_file() for p in VOICE_OUTPUTS):
        print("✔ [skip]  Reaproveitando voiceover (flag manual)")
    elif "all" not in force_stages and "voiceover" not in force_stages and cache.is_stage_fresh("voiceover", v_fp, VOICE_OUTPUTS):
        print("✔ [cache] Reaproveitando voiceover (sem alterações)")
    else:
        print("\n▶ [build] Gerando narração e timestamps...")
        voiceover.main()
        cache.mark_stage_done("voiceover", v_fp, VOICE_OUTPUTS)

    # Stage 2: Audio design (soundtrack + SFX + ducking)
    a_fp = audio_fingerprint()
    if args.skip_audio and all(p.is_file() for p in AUDIO_OUTPUTS):
        print("✔ [skip]  Reaproveitando audio (flag manual)")
    elif "all" not in force_stages and "audio" not in force_stages and cache.is_stage_fresh("audio", a_fp, AUDIO_OUTPUTS):
        print("✔ [cache] Reaproveitando audio (sem alterações)")
    else:
        print("\n▶ [build] Sintetizando trilha, SFX e mix masterizado...")
        audio_design.mix_all()
        cache.mark_stage_done("audio", a_fp, AUDIO_OUTPUTS)

    # Stages 3–9: Manim, HTML/CSS, Overlay, Composite
    render.render_all(
        skip_manim=args.skip_manim,
        skip_html=args.skip_html,
        force_stages=force_stages,
    )


if __name__ == "__main__":
    main()
