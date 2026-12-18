#!/usr/bin/env python3
"""Procedural studio-grade soundtrack & SFX synthesizer for FOKAR — REELS 01.

Generates 100% original, commercially safe minimalist tech-editorial music and
discrete UI/typographic sound effects synchronized to build/timings.json, then
mixes with build/narration.wav using automatic voice ducking and EBU R128 loudness
normalization (-14 LUFS).
"""
from __future__ import annotations

import subprocess
from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, filtfilt

import config

SR = 48000


def highpass(sig: np.ndarray, cutoff: float, order: int = 2) -> np.ndarray:
    nyq = SR * 0.5
    wn = np.clip(cutoff / nyq, 0.001, 0.99)
    b, a = butter(order, wn, btype="high")
    return filtfilt(b, a, sig, axis=0)


def lowpass(sig: np.ndarray, cutoff: float, order: int = 2) -> np.ndarray:
    nyq = SR * 0.5
    wn = np.clip(cutoff / nyq, 0.001, 0.99)
    b, a = butter(order, wn, btype="low")
    return filtfilt(b, a, sig, axis=0)


def bandpass(sig: np.ndarray, low: float, high: float, order: int = 2) -> np.ndarray:
    nyq = SR * 0.5
    b, a = butter(order, [np.clip(low / nyq, 0.001, 0.98), np.clip(high / nyq, 0.002, 0.99)], btype="band")
    return filtfilt(b, a, sig, axis=0)


def add_stereo(buf: np.ndarray, sound: np.ndarray, start_s: float, gain: float = 1.0, pan: float = 0.0) -> None:
    """Mixes a mono or stereo sound into stereo buffer buf at start_s."""
    idx = int(round(start_s * SR))
    if idx >= len(buf) or idx < 0:
        return
    n = min(len(sound), len(buf) - idx)
    if n <= 0:
        return
    if sound.ndim == 1:
        left_g = gain * np.sqrt(0.5 * (1.0 - pan))
        right_g = gain * np.sqrt(0.5 * (1.0 + pan))
        buf[idx : idx + n, 0] += sound[:n] * left_g
        buf[idx : idx + n, 1] += sound[:n] * right_g
    else:
        buf[idx : idx + n] += sound[:n] * gain


def synth_sub_hit(dur: float = 0.45, f0: float = 105.0, f1: float = 38.0) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    freq = f1 + (f0 - f1) * np.exp(-t * 14.0)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = np.exp(-t * 7.5) * (1.0 - np.exp(-t * 240.0))
    sig = np.sin(phase) * env
    # Subtle soft transient click
    click = np.random.randn(len(t)) * np.exp(-t * 160.0) * 0.12
    return (sig + lowpass(click, 1800)).astype(np.float64)


def synth_ui_click(freq: float = 1900.0, dur: float = 0.045) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = np.exp(-t * 95.0)
    tone = np.sin(2 * np.pi * freq * t) * 0.55 + np.sin(2 * np.pi * freq * 1.5 * t) * 0.25
    noise = np.random.randn(len(t)) * np.exp(-t * 220.0) * 0.25
    return (tone * env + noise) * 0.5


def synth_keystroke(dur: float = 0.032) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    noise = np.random.randn(len(t))
    sig = bandpass(noise, 1400, 4600) * np.exp(-t * 140.0)
    thump = np.sin(2 * np.pi * 240 * t) * np.exp(-t * 120.0) * 0.35
    return (sig * 0.65 + thump) * 0.55


def synth_whoosh(dur: float = 0.38, low_f: float = 280.0, high_f: float = 1800.0) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    noise = np.random.randn(len(t))
    env = np.sin(np.pi * t / dur) ** 1.6
    sig = bandpass(noise, low_f, high_f) * env
    return sig * 0.45


def synth_power_down(dur: float = 0.55) -> np.ndarray:
    """Abrupt downward pitch-drop + sub thud for Scene 03 break of expectation."""
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    freq = 280.0 * np.exp(-t * 5.2) + 32.0
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = np.exp(-t * 4.5) * (1.0 - np.exp(-t * 120.0))
    body = np.sin(phase) * env * 0.85
    air = lowpass(np.random.randn(len(t)), 600) * np.exp(-t * 8.0) * 0.22
    return body + air


def synth_cursor_tick(dur: float = 0.025) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    return np.sin(2 * np.pi * 1150 * t) * np.exp(-t * 180.0) * 0.35


def synth_glass_chime(freq: float = 587.33, dur: float = 0.85) -> np.ndarray:
    """Clean crystalline bell chime for knowledge connections & brand reveal."""
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = (1.0 - np.exp(-t * 180.0)) * np.exp(-t * 3.8)
    s = (
        np.sin(2 * np.pi * freq * t) * 0.55
        + np.sin(2 * np.pi * freq * 2.0 * t) * 0.24 * np.exp(-t * 2.0)
        + np.sin(2 * np.pi * freq * 3.0 * t) * 0.10 * np.exp(-t * 4.0)
    )
    return s * env * 0.45


def synth_hat(dur: float = 0.045) -> np.ndarray:
    """Crisp, subtle filtered hi-hat pulse for modern mobile-audible momentum."""
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    noise = np.random.randn(len(t))
    sig = bandpass(noise, 5500, 11500) * np.exp(-t * 95.0)
    return sig * 0.22


def synth_pluck(freq: float, dur: float = 0.45) -> np.ndarray:
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = (1.0 - np.exp(-t * 260.0)) * np.exp(-t * 7.2)
    sig = (
        np.sin(2 * np.pi * freq * t) * 0.58
        + np.sin(2 * np.pi * freq * 2.0 * t) * 0.28 * np.exp(-t * 5.0)
        + np.sin(2 * np.pi * freq * 3.0 * t) * 0.14 * np.exp(-t * 9.0)
        + np.sin(2 * np.pi * freq * 4.0 * t) * 0.06 * np.exp(-t * 14.0)
    )
    return sig * env


def synth_soundtrack(timings: dict) -> np.ndarray:
    """Synthesizes a minimalist modern tech-editorial instrumental soundtrack."""
    total_s = timings["total_duration"]
    n = int(round(total_s * SR))
    music = np.zeros((n, 2), dtype=np.float64)
    t = np.linspace(0, total_s, n, endpoint=False)

    scenes = {s["id"]: s for s in timings["scenes"]}
    s1, s2, s3, s4, s5, s6 = (
        scenes["scene_01"],
        scenes["scene_02"],
        scenes["scene_03"],
        scenes["scene_04"],
        scenes["scene_05"],
        scenes["scene_06"],
    )

    # Chord progression frequencies (D minor 9 -> Bb maj7 -> F maj7 -> C add9)
    chords = [
        [146.83, 220.00, 261.63, 329.63],  # Dm9
        [116.54, 174.61, 220.00, 293.66],  # Bbmaj7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [130.81, 196.00, 246.94, 293.66],  # Cmaj9
    ]
    bar_dur = 2.4  # ~100 BPM feel

    # 1) Warm evolving stereo ambient pad
    pad_l = np.zeros(n, dtype=np.float64)
    pad_r = np.zeros(n, dtype=np.float64)
    bar_idx = 0
    cur = 0.0
    while cur < total_s:
        chord = chords[bar_idx % len(chords)]
        seg_end = min(total_s, cur + bar_dur)
        i0, i1 = int(cur * SR), int(seg_end * SR)
        lt = np.linspace(0, (i1 - i0) / SR, i1 - i0, endpoint=False)
        # Smooth crossfade envelope per bar
        fade = np.minimum(1.0, lt / 0.35) * np.minimum(1.0, (lt[-1] - lt + 1e-6) / 0.35)
        for j, f in enumerate(chord):
            detune = 1.0 + (0.0025 if j % 2 == 0 else -0.0022)
            pad_l[i0:i1] += np.sin(2 * np.pi * f * lt) * 0.16 * fade
            pad_r[i0:i1] += np.sin(2 * np.pi * f * detune * lt + 0.4) * 0.16 * fade
            # Warm sub-octave on root
            if j == 0:
                sub = np.sin(2 * np.pi * (f * 0.5) * lt) * 0.22 * fade
                pad_l[i0:i1] += sub
                pad_r[i0:i1] += sub
        cur += bar_dur
        bar_idx += 1

    pad = np.column_stack([pad_l, pad_r])
    # Clean phone-speaker-friendly EQ: trim muddy sub-105Hz, keep warm mids up to 1.6kHz
    pad = highpass(lowpass(pad, 1600.0, order=2), 105.0, order=2)

    # 2) Minimalist glassy pulse arpeggio + subtle hi-hat momentum
    arp = np.zeros((n, 2), dtype=np.float64)
    arp_notes_minor = [293.66, 349.23, 440.00, 523.25, 440.00, 349.23]
    arp_notes_bright = [293.66, 392.00, 440.00, 587.33, 659.25, 587.33]

    # Scene 01 & 02 pulse
    step = 0.28
    ts = 0.10
    k = 0
    while ts < s3["start"] - 0.08:
        if ts >= s2["start"]:
            prog = (ts - s2["start"]) / max(0.1, s2["duration"])
            step = 0.26 - 0.10 * prog
            gain = 0.22 + 0.16 * prog
            if k % 2 == 1:
                add_stereo(arp, synth_hat(), ts, gain=0.14 + 0.10 * prog, pan=0.25)
        else:
            step = 0.30
            gain = 0.18
        f = arp_notes_minor[k % len(arp_notes_minor)]
        pan = -0.35 if k % 2 == 0 else 0.35
        add_stereo(arp, synth_pluck(f, dur=0.35), ts, gain=gain, pan=pan)
        ts += step
        k += 1

    # Scene 04, 05, 06 — intelligent, warm, lifting arpeggio
    ts = s4["start"] + 0.9
    k = 0
    while ts < total_s - 0.8:
        in_solution = ts >= s5["start"]
        notes = arp_notes_bright if in_solution else arp_notes_minor
        step = 0.25 if in_solution else 0.32
        gain = 0.24 if in_solution else 0.16
        f = notes[k % len(notes)]
        pan = -0.30 if k % 2 == 0 else 0.30
        add_stereo(arp, synth_pluck(f, dur=0.42), ts, gain=gain, pan=pan)
        if in_solution and k % 2 == 1:
            add_stereo(arp, synth_hat(), ts, gain=0.12, pan=-0.2)
        ts += step
        k += 1

    arp = highpass(lowpass(arp, 6800.0, order=2), 140.0, order=2)

    # 3) Dynamic narrative volume envelope across the 6 scenes
    env = np.ones(n, dtype=np.float64)

    # Fade in at start
    fi = int(0.35 * SR)
    env[:fi] = np.linspace(0.0, 0.72, fi)

    # Scene 01: moderate energy (0.72)
    i_s2 = int(s2["start"] * SR)
    env[fi:i_s2] = 0.72

    # Scene 02: crescendo 0.72 -> 1.05
    i_s3 = int(s3["start"] * SR)
    env[i_s2:i_s3] = np.linspace(0.72, 1.05, max(1, i_s3 - i_s2))

    # Scene 03: ABRUPT CUT into near-silence (dramatic tension!)
    cut_n = int(0.08 * SR)
    i_s4 = int(s4["start"] * SR)
    env[i_s3 : min(n, i_s3 + cut_n)] = np.linspace(1.05, 0.03, min(cut_n, n - i_s3))
    env[min(n, i_s3 + cut_n) : i_s4] = 0.03

    # Scene 04: gradual re-entry 0.03 -> 0.78
    i_s5 = int(s5["start"] * SR)
    ramp_4 = int(2.2 * SR)
    env[i_s4 : min(i_s5, i_s4 + ramp_4)] = np.linspace(0.03, 0.76, max(1, min(i_s5, i_s4 + ramp_4) - i_s4))
    if i_s4 + ramp_4 < i_s5:
        env[i_s4 + ramp_4 : i_s5] = 0.76

    # Scene 05 & 06: warm confident uplift (0.85 -> 0.95) + smooth fade-out at the end
    fade_out_n = int(1.4 * SR)
    env[i_s5 : n - fade_out_n] = np.linspace(0.82, 0.94, max(1, (n - fade_out_n) - i_s5))
    env[n - fade_out_n :] = np.linspace(0.94, 0.0, fade_out_n)

    music = (pad * 0.75 + arp * 0.65) * env[:, None]
    return music


def synth_sfx(timings: dict) -> np.ndarray:
    """Generates discrete editorial SFX aligned to exact word & scene timestamps."""
    total_s = timings["total_duration"]
    n = int(round(total_s * SR))
    sfx = np.zeros((n, 2), dtype=np.float64)

    scenes = {s["id"]: s for s in timings["scenes"]}

    # Scene 01: Typographic sub-hits on HORAS, TRAVOU, PROVA
    s1_words = [w for w in timings["words"] if w["scene_id"] == "scene_01"]
    for w in s1_words:
        low = w["word"].lower()
        if "hora" in low:
            add_stereo(sfx, synth_sub_hit(0.32, 120, 62), w["start"], gain=0.45)
        elif "trav" in low or "horr" in low:
            add_stereo(sfx, synth_sub_hit(0.45, 105, 52), w["start"], gain=0.58)
        elif "prova" in low:
            add_stereo(sfx, synth_sub_hit(0.40, 115, 58), w["start"], gain=0.52)

    # Scene 02: Accelerating clicks, typing, highlighter swishes, page flips
    s2 = scenes["scene_02"]
    t = s2["start"] + 0.15
    idx = 0
    while t < s2["end"] - 0.18:
        prog = (t - s2["start"]) / max(0.1, s2["duration"])
        if idx % 5 == 0:
            add_stereo(sfx, synth_whoosh(0.22, 400, 2200), t, gain=0.22 + 0.12 * prog, pan=-0.25)
        elif idx % 3 == 0:
            add_stereo(sfx, synth_ui_click(1700 + 400 * prog), t, gain=0.26, pan=0.2)
        else:
            add_stereo(sfx, synth_keystroke(), t, gain=0.22, pan=0.15 if idx % 2 else -0.15)
        step = max(0.11, 0.34 - 0.21 * prog)
        t += step
        idx += 1

    # Scene 03: Abrupt power-down drop + sparse tense blinking-cursor ticks
    s3 = scenes["scene_03"]
    add_stereo(sfx, synth_power_down(0.55), s3["start"], gain=0.72)

    # Cursor ticks during dramatic pause between part 0 and part 1
    if len(s3["parts"]) >= 2:
        pause_start = s3["parts"][0]["end"] + 0.08
        pause_end = s3["parts"][1]["start"] - 0.05
        ct = pause_start
        while ct < pause_end:
            add_stereo(sfx, synth_cursor_tick(), ct, gain=0.25)
            ct += 0.45

    # Scene 04: Gentle glassy chimes for node connections + APRENDER highlight
    s4 = scenes["scene_04"]
    add_stereo(sfx, synth_whoosh(0.45, 250, 1400), s4["start"], gain=0.28)
    chime_freqs = [440.0, 523.25, 587.33, 659.25]
    for i, cf in enumerate(chime_freqs):
        at = s4["start"] + s4["duration"] * (0.48 + i * 0.10)
        add_stereo(sfx, synth_glass_chime(cf, 0.7), at, gain=0.24, pan=-0.2 + 0.13 * i)
    # "APRENDER" final chime
    add_stereo(sfx, synth_glass_chime(880.0, 1.0), s4["end"] - 1.35, gain=0.34)

    # Scene 05: Magnetic alignment snaps + clean transition whoosh
    s5 = scenes["scene_05"]
    add_stereo(sfx, synth_whoosh(0.40, 320, 1900), s5["start"], gain=0.30)
    for frac in (0.28, 0.44, 0.60, 0.76):
        add_stereo(sfx, synth_ui_click(2100, 0.05), s5["start"] + s5["duration"] * frac, gain=0.24)
    add_stereo(sfx, synth_glass_chime(587.33, 0.85), s5["end"] - 0.9, gain=0.26)

    # Scene 06: Warm Fokar reveal chord chime
    s6 = scenes["scene_06"]
    add_stereo(sfx, synth_whoosh(0.45, 300, 2200), s6["start"], gain=0.28)
    add_stereo(sfx, synth_glass_chime(523.25, 1.2), s6["start"] + 0.15, gain=0.28, pan=-0.2)
    add_stereo(sfx, synth_glass_chime(659.25, 1.2), s6["start"] + 0.25, gain=0.26, pan=0.2)
    # End card subtle chime
    add_stereo(sfx, synth_glass_chime(783.99, 1.3), s6["end"] - 2.0, gain=0.25)

    return highpass(sfx, 72.0, order=2)


def compute_ducking_envelope(voice_stereo: np.ndarray) -> np.ndarray:
    """Computes a smooth sidechain ducking curve (0.42 during speech, 1.0 in silence)."""
    mono = np.mean(np.abs(voice_stereo), axis=1)
    # Smooth RMS-like envelope using a 180ms moving window via lowpass
    env = lowpass(mono, 3.5, order=2)
    env = np.clip(env, 0.0, None)
    # Map speech level to duck factor
    speech_activity = np.clip((env - 0.008) / 0.05, 0.0, 1.0)
    duck = 1.0 - 0.58 * speech_activity
    return duck


def mix_all() -> Path:
    config.ensure_dirs()
    timings = config.load_timings()

    narr_path = config.BUILD_DIR / "narration.wav"
    sr, narr_int = wavfile.read(narr_path)
    assert sr == SR, f"Expected {SR}Hz narration, got {sr}Hz"
    narr = narr_int.astype(np.float64) / 32768.0
    if narr.ndim == 1:
        narr = np.column_stack([narr, narr])

    music = synth_soundtrack(timings)
    sfx = synth_sfx(timings)

    # Match exact length to narration
    n = len(narr)
    if len(music) < n:
        music = np.pad(music, ((0, n - len(music)), (0, 0)))
    else:
        music = music[:n]
    if len(sfx) < n:
        sfx = np.pad(sfx, ((0, n - len(sfx)), (0, 0)))
    else:
        sfx = sfx[:n]

    duck = compute_ducking_envelope(narr)

    # Export stems for future tweaks
    def save_wav(path: Path, arr: np.ndarray) -> None:
        clipped = np.clip(arr, -0.98, 0.98)
        wavfile.write(path, SR, (clipped * 32767.0).astype(np.int16))

    save_wav(config.BUILD_DIR / "soundtrack.wav", music * 0.28)
    save_wav(config.BUILD_DIR / "sfx.wav", sfx * 0.45)

    # Mix: voice dominates clearly, music sits warmly underneath with auto-ducking
    mixed = narr * 0.95 + music * (0.25 * duck[:, None]) + sfx * 0.40
    raw_mix = config.BUILD_DIR / "master_audio_raw.wav"
    save_wav(raw_mix, mixed)

    master_wav = config.BUILD_DIR / "master_audio.wav"
    subprocess.run(
        [
            "ffmpeg", "-y", "-v", "error",
            "-i", str(raw_mix),
            "-af", "loudnorm=I=-14:TP=-1.5:LRA=7",
            "-ar", str(SR), "-ac", "2",
            str(master_wav),
        ],
        check=True,
    )
    print(f"Master audio mixed: {master_wav} ({n / SR:.2f}s)")
    return master_wav


if __name__ == "__main__":
    mix_all()
