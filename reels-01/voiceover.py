#!/usr/bin/env python3
"""Generates Brazilian Portuguese narration with exact word-level timestamps.

Uses ElevenLabs API (/v1/text-to-speech/{voice_id}/with-timestamps) with voice
zNEsdgTUa3ndwKry8Xcq (eleven_multilingual_v2), disk caching to avoid re-spending
credits, previous/next text continuity, silence trimming, and EBU R128 loudness
normalization.

Exports:
  - build/narration.wav (48 kHz stereo)
  - build/timings.json  (exact scene, part, word, and subtitle timings)
  - build/timings.js    (browser-ready global window.REEL_TIMINGS)
  - build/subtitles.srt (standard SRT subtitle file)
"""
from __future__ import annotations

import base64
import hashlib
import json
import os
import re
import subprocess
import time
import urllib.error
import urllib.request
from pathlib import Path

from pydub import AudioSegment
from pydub.silence import detect_leading_silence

import config

ELEVEN_API_URL = (
    "https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/with-timestamps"
    "?output_format=mp3_44100_128"
)


def load_eleven_api_key() -> str:
    """Reads ELEVEN_API_KEY / ELEVENLABS_API_KEY from env or .env files."""
    names = ("ELEVEN_API_KEY", "ELEVENLABS_API_KEY")
    for name in names:
        val = os.environ.get(name)
        if val:
            return val.strip()

    for env_path in (config.ROOT_DIR / ".env", config.REPO_DIR / "manim" / ".env", config.REPO_DIR / ".env"):
        if not env_path.is_file():
            continue
        for raw_line in env_path.read_text(encoding="utf-8").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            if k in names:
                v = v.strip().strip('"').strip("'")
                if v:
                    return v

    raise RuntimeError(
        "Chave da API ElevenLabs não encontrada. Defina ELEVEN_API_KEY no .env da raiz."
    )


def normalize_word(w: str) -> str:
    return re.sub(r"[^\w\-áéíóúâêîôûãõçÁÉÍÓÚÂÊÎÔÛÃÕÇ]", "", w.lower())


def trim_silence(seg: AudioSegment, silence_thresh: int = -44, keep_ms: int = 25) -> tuple[AudioSegment, float]:
    """Trims leading & trailing dead air, returning (trimmed_segment, lead_trimmed_seconds)."""
    lead = detect_leading_silence(seg, silence_threshold=silence_thresh, chunk_size=5)
    trail = detect_leading_silence(seg.reverse(), silence_threshold=silence_thresh, chunk_size=5)
    lead_cut = max(0, lead - keep_ms)
    trail_cut = max(0, trail - keep_ms)
    end_idx = max(lead_cut + 50, len(seg) - trail_cut)
    return seg[lead_cut:end_idx], lead_cut / 1000.0


def words_from_alignment(alignment: dict) -> list[dict]:
    """Converts ElevenLabs character-level alignment into exact word timestamps."""
    chars = alignment.get("characters") or []
    starts = alignment.get("character_start_times_seconds") or []
    ends = alignment.get("character_end_times_seconds") or []
    words: list[dict] = []
    word_start_idx: int | None = None

    for i, ch in enumerate(chars + [" "]):
        if not ch.isspace() and word_start_idx is None:
            word_start_idx = i
        elif ch.isspace() and word_start_idx is not None:
            token = "".join(chars[word_start_idx:i])
            s_t = float(starts[word_start_idx])
            e_t = float(ends[i - 1]) if i - 1 < len(ends) else s_t + 0.15
            words.append({
                "word": normalize_word(token) or token,
                "display": token,
                "start": s_t,
                "end": max(s_t + 0.05, e_t),
                "highlight": normalize_word(token) in config.HIGHLIGHT_WORDS,
            })
            word_start_idx = None

    return words


def synthesize_elevenlabs_part(
    api_key: str,
    text: str,
    stability: float,
    speed: float,
    previous_text: str | None,
    next_text: str | None,
    mp3_path: Path,
    cache_dir: Path,
) -> list[dict]:
    """Synthesizes a spoken part via ElevenLabs with disk caching."""
    payload = {
        "text": text,
        "model_id": config.ELEVENLABS_MODEL_ID,
        "voice_settings": {
            "stability": stability,
            "similarity_boost": 0.78,
            "style": 0.0,
            "use_speaker_boost": True,
            "speed": speed,
        },
    }
    if previous_text:
        payload["previous_text"] = previous_text
    if next_text:
        payload["next_text"] = next_text

    cache_key = hashlib.sha256(
        json.dumps(
            {"voice_id": config.ELEVENLABS_VOICE_ID, "payload": payload},
            sort_keys=True,
            ensure_ascii=False,
        ).encode("utf-8")
    ).hexdigest()[:16]
    cache_mp3 = cache_dir / f"{cache_key}.mp3"
    cache_json = cache_dir / f"{cache_key}.json"

    if cache_mp3.exists() and cache_json.exists():
        mp3_path.write_bytes(cache_mp3.read_bytes())
        alignment = json.loads(cache_json.read_text(encoding="utf-8"))
        return words_from_alignment(alignment)

    req = urllib.request.Request(
        ELEVEN_API_URL.format(voice_id=config.ELEVENLABS_VOICE_ID),
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "xi-api-key": api_key,
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        method="POST",
    )

    result = None
    for attempt in range(1, 4):
        try:
            with urllib.request.urlopen(req, timeout=120) as resp:
                result = json.load(resp)
            break
        except urllib.error.HTTPError as e:
            detail = e.read().decode(errors="replace")
            if e.code < 500 and e.code != 429:
                raise RuntimeError(f"ElevenLabs HTTP {e.code}: {detail}") from None
            print(f"  [retry {attempt}/3] ElevenLabs HTTP {e.code}")
            time.sleep(2 * attempt)
        except urllib.error.URLError as e:
            print(f"  [retry {attempt}/3] ElevenLabs network error: {e.reason}")
            time.sleep(2 * attempt)

    if result is None:
        raise RuntimeError("ElevenLabs não respondeu após 3 tentativas.")

    audio_bytes = base64.b64decode(result["audio_base64"])
    alignment = result.get("alignment") or result.get("normalized_alignment") or {}

    cache_mp3.write_bytes(audio_bytes)
    cache_json.write_text(json.dumps(alignment, ensure_ascii=False), encoding="utf-8")
    mp3_path.write_bytes(audio_bytes)
    return words_from_alignment(alignment)


DANGLING_WORDS = {
    "a", "o", "as", "os", "e", "ou", "de", "da", "do", "das", "dos",
    "em", "na", "no", "nas", "nos", "um", "uma", "por", "pra", "para",
    "que", "com", "se", "é", "não", "nem", "mas", "seu", "sua",
}


def build_subtitle_cues(words: list[dict], max_words: int = 4, max_chars: int = 28) -> list[dict]:
    """Groups word timestamps into concise, mobile-safe 3–5 word subtitle blocks,
    avoiding dangling Portuguese prepositions/articles at the end of a cue."""
    cues: list[dict] = []
    buf: list[dict] = []

    def flush():
        nonlocal buf
        if not buf:
            return
        cues.append({
            "start": round(buf[0]["start"], 3),
            "end": round(buf[-1]["end"] + 0.12, 3),
            "scene_id": buf[0]["scene_id"],
            "text": " ".join(w["display"] for w in buf),
            "words": [
                {
                    "text": w["display"],
                    "start": round(w["start"], 3),
                    "end": round(w["end"], 3),
                    "highlight": w["highlight"],
                }
                for w in buf
            ],
        })
        buf = []

    for w in words:
        if buf:
            same_scene = w["scene_id"] == buf[-1]["scene_id"]
            gap = w["start"] - buf[-1]["end"]
            prev_ends_clause = bool(re.search(r"[.,?!…:]$", buf[-1]["display"]))
            projected_chars = sum(len(x["display"]) for x in buf) + len(buf) + len(w["display"])
            would_break = (
                not same_scene
                or gap > 0.35
                or prev_ends_clause
                or len(buf) >= max_words
                or projected_chars > max_chars
            )
            if would_break:
                # Avoid leaving a dangling connector/preposition at the end of buf
                if same_scene and gap <= 0.35 and not prev_ends_clause and len(buf) >= 2:
                    if normalize_word(buf[-1]["display"]) in DANGLING_WORDS:
                        carry = buf.pop()
                        flush()
                        buf.append(carry)
                        buf.append(w)
                        continue
                flush()
        buf.append(w)
    flush()

    for i in range(len(cues) - 1):
        if cues[i]["end"] > cues[i + 1]["start"] - 0.02:
            cues[i]["end"] = round(max(cues[i]["start"] + 0.1, cues[i + 1]["start"] - 0.02), 3)

    return cues


def format_srt_time(seconds: float) -> str:
    ms = int(round(seconds * 1000))
    h, rem = divmod(ms, 3_600_000)
    m, rem = divmod(rem, 60_000)
    s, ms = divmod(rem, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def write_srt(cues: list[dict], path: Path) -> None:
    lines = []
    for idx, cue in enumerate(cues, 1):
        lines.append(str(idx))
        lines.append(f"{format_srt_time(cue['start'])} --> {format_srt_time(cue['end'])}")
        lines.append(cue["text"])
        lines.append("")
    path.write_text("\n".join(lines), encoding="utf-8")


def generate_all() -> dict:
    config.ensure_dirs()
    api_key = load_eleven_api_key()

    parts_dir = config.BUILD_DIR / "voice_parts"
    cache_dir = config.BUILD_DIR / "elevenlabs_cache"
    parts_dir.mkdir(parents=True, exist_ok=True)
    cache_dir.mkdir(parents=True, exist_ok=True)

    # Flatten texts so we can pass previous_text / next_text for natural vocal continuity
    flat_texts = [p["text"] for s in config.SCENE_SCRIPTS for p in s["parts"]]
    flat_idx = 0

    master = AudioSegment.silent(duration=0, frame_rate=48000)
    cursor_s = 0.0

    scenes_out: list[dict] = []
    all_words: list[dict] = []

    print(f"Synthesizing ElevenLabs voice {config.ELEVENLABS_VOICE_ID} ({config.ELEVENLABS_MODEL_ID})...")

    for scene in config.SCENE_SCRIPTS:
        scene_id = scene["id"]
        scene_start = cursor_s

        pad_before = scene.get("pad_before", 0.0)
        if pad_before > 0:
            master += AudioSegment.silent(duration=int(round(pad_before * 1000)), frame_rate=48000)
            cursor_s = len(master) / 1000.0

        parts_out = []
        for p_idx, part in enumerate(scene["parts"]):
            prev_t = flat_texts[flat_idx - 1] if flat_idx > 0 else None
            next_t = flat_texts[flat_idx + 1] if flat_idx + 1 < len(flat_texts) else None
            flat_idx += 1

            mp3_path = parts_dir / f"{scene_id}_p{p_idx}.mp3"
            raw_words = synthesize_elevenlabs_part(
                api_key=api_key,
                text=part["text"],
                stability=part.get("stability", 0.52),
                speed=part.get("speed", 1.0),
                previous_text=prev_t,
                next_text=next_t,
                mp3_path=mp3_path,
                cache_dir=cache_dir,
            )

            seg = AudioSegment.from_mp3(mp3_path).set_frame_rate(48000).set_channels(2)
            trimmed, lead_cut = trim_silence(seg)

            part_start = cursor_s
            master += trimmed
            cursor_s = len(master) / 1000.0
            part_end = cursor_s

            part_words = []
            for w in raw_words:
                ws = max(part_start, part_start + (w["start"] - lead_cut))
                we = min(part_end, max(ws + 0.05, part_start + (w["end"] - lead_cut)))
                w_obj = {
                    "scene_id": scene_id,
                    "part_idx": p_idx,
                    "word": w["word"],
                    "display": w["display"],
                    "start": round(ws, 3),
                    "end": round(we, 3),
                    "highlight": w["highlight"],
                }
                part_words.append(w_obj)
                all_words.append(w_obj)

            parts_out.append({
                "text": part["text"],
                "start": round(part_start, 3),
                "end": round(part_end, 3),
                "duration": round(part_end - part_start, 3),
                "pause_after": part.get("pause_after", 0.0),
                "words": part_words,
            })

            pause_after = part.get("pause_after", 0.0)
            if pause_after > 0:
                master += AudioSegment.silent(duration=int(round(pause_after * 1000)), frame_rate=48000)
                cursor_s = len(master) / 1000.0

        pad_after = scene.get("pad_after", 0.0)
        if pad_after > 0:
            master += AudioSegment.silent(duration=int(round(pad_after * 1000)), frame_rate=48000)
            cursor_s = len(master) / 1000.0

        scene_end = cursor_s
        scenes_out.append({
            "id": scene_id,
            "name": scene["name"],
            "engine": scene["engine"],
            "start": round(scene_start, 3),
            "end": round(scene_end, 3),
            "duration": round(scene_end - scene_start, 3),
            "parts": parts_out,
        })

    raw_wav = config.BUILD_DIR / "narration_raw.wav"
    norm_wav = config.BUILD_DIR / "narration.wav"
    master.export(raw_wav, format="wav")

    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-i", str(raw_wav),
            "-af", "highpass=f=75,acompressor=threshold=-20dB:ratio=2.2:attack=10:release=120,loudnorm=I=-15:TP=-1.5:LRA=7",
            "-ar", "48000", "-ac", "2",
            str(norm_wav),
        ],
        check=True,
    )

    cues = build_subtitle_cues(all_words)
    write_srt(cues, config.BUILD_DIR / "subtitles.srt")

    total_duration = round(len(master) / 1000.0, 3)
    payload = {
        "provider": "elevenlabs",
        "voice": config.ELEVENLABS_VOICE_ID,
        "model": config.ELEVENLABS_MODEL_ID,
        "fps": config.FPS,
        "width": config.WIDTH,
        "height": config.HEIGHT,
        "total_duration": total_duration,
        "scenes": scenes_out,
        "words": all_words,
        "subtitles": cues,
    }

    config.TIMINGS_FILE.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    (config.BUILD_DIR / "timings.js").write_text(
        "window.REEL_TIMINGS = " + json.dumps(payload, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )

    print(f"ElevenLabs narration ready: {norm_wav} ({total_duration:.2f}s)")
    for s in scenes_out:
        print(f"  {s['id']} ({s['name']} / {s['engine']}): {s['start']:5.2f}s -> {s['end']:5.2f}s  ({s['duration']:4.2f}s)")
    return payload


def main() -> None:
    generate_all()


if __name__ == "__main__":
    main()
