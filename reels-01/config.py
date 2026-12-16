"""Central configuration for FOKAR — REELS 01 ("O problema não é estudar pouco.")."""
from __future__ import annotations

import json
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent
REPO_DIR = ROOT_DIR.parent
BUILD_DIR = ROOT_DIR / "build"
OUTPUT_DIR = ROOT_DIR / "output"
ASSETS_DIR = ROOT_DIR / "assets"

# Existing brand & interface assets in the workspace
LOGO_SVG = REPO_DIR / "logo" / "fokar-logo-k-ponto-coral.svg"
LOGO_PNG = REPO_DIR / "logo" / "fokar-logo-k-ponto-coral.png"
SCREEN_PAINEL = REPO_DIR / "divulgacao" / "04-painel" / "print-painel.png"
SCREEN_CRONOMETRO = REPO_DIR / "divulgacao" / "07-cronometro" / "print-celular.png"
SCREEN_MATERIAS = REPO_DIR / "divulgacao" / "01-materias" / "print-materias.jpg"

# Video specs (Instagram Reels 9:16)
WIDTH = 1080
HEIGHT = 1920
FPS = 30

# Brand & editorial palette
COLORS = {
    "bg_deep": "#050A18",
    "bg_black": "#02050D",
    "bg_navy": "#0B1633",
    "surface": "#0F1D3D",
    "border": "#1E3A6E",
    "primary": "#2454F3",      # Fokar Royal Blue
    "accent": "#38BDF8",       # Light Blue Accent
    "accent_soft": "#7DD3FC",  # Pale Sky Blue
    "white": "#F8FAFC",
    "muted": "#94A3B8",
    "dim": "#475569",
    "danger": "#F43F5E",       # Subtle editorial tension accent (exam failure)
    "coral": "#F2643B",        # Official Fokar logo dot only
}

# Narration voice configuration (ElevenLabs Multilingual v2 — Brazilian Portuguese)
TTS_PROVIDER = "elevenlabs"
ELEVENLABS_VOICE_ID = "CstacWqMhJQlnfLPxRG4"
ELEVENLABS_MODEL_ID = "eleven_multilingual_v2"
VOICE_NAME = ELEVENLABS_VOICE_ID

# Script segments — V2.1 natural conversational PT-BR cadence (~44s)
# IDENTIFICAÇÃO -> PROBLEMA -> REFLEXÃO -> SOLUÇÃO -> FOKAR
SCENE_SCRIPTS = [
    {
        "id": "scene_01",
        "name": "O Gancho",
        "engine": "html",
        "pad_before": 0.04,
        "pad_after": 0.12,
        "parts": [
            {
                "text": "Você estudou por horas... e mesmo assim travou na prova?",
                "stability": 0.48,
                "speed": 1.04,
                "pause_after": 0.0,
            },
        ],
    },
    {
        "id": "scene_02",
        "name": "Identificação",
        "engine": "html",
        "pad_before": 0.05,
        "pad_after": 0.12,
        "parts": [
            {
                "text": "Passou a semana inteira lendo slides, revendo aulas e grifando quase todas as páginas.",
                "stability": 0.50,
                "speed": 1.05,
                "pause_after": 0.0,
            },
        ],
    },
    {
        "id": "scene_03",
        "name": "O Problema",
        "engine": "html",
        "pad_before": 0.28,  # Hard cut + tense silence before speaking
        "pad_after": 0.38,   # Let the blinking cursor hang
        "parts": [
            {
                "text": "Mas chega na primeira questão...",
                "stability": 0.52,
                "speed": 1.00,
                "pause_after": 0.72,  # Dramatic silence + blinking cursor
            },
            {
                "text": "e você não sabe nem por onde começar.",
                "stability": 0.54,
                "speed": 0.98,
                "pause_after": 0.0,
            },
        ],
    },
    {
        "id": "scene_04",
        "name": "A Reflexão",
        "engine": "manim",
        "pad_before": 0.06,
        "pad_after": 0.14,
        "parts": [
            {
                "text": "O problema é que estudar não é só consumir conteúdo. Reler dá a sensação de que você sabe, mas aprender de verdade exige recuperar e aplicar.",
                "stability": 0.52,
                "speed": 1.04,
                "pause_after": 0.0,
            },
        ],
    },
    {
        "id": "scene_05",
        "name": "A Solução",
        "engine": "manim",
        "pad_before": 0.06,
        "pad_after": 0.14,
        "parts": [
            {
                "text": "Sem um método, todo esse esforço se perde. Você precisa organizar o que estuda, enxergar onde trava e acompanhar o seu ritmo real.",
                "stability": 0.52,
                "speed": 1.04,
                "pause_after": 0.0,
            },
        ],
    },
    {
        "id": "scene_06",
        "name": "Fokar",
        "engine": "html",
        "pad_before": 0.08,
        "pad_after": 1.90,  # Brand hold: FOKAR · Menos caos. Mais foco. + kfokar.com.br + micro-CTA
        "parts": [
            {
                "text": "É pra isso que existe o Fokar: um espaço simples pra organizar sua rotina na faculdade.",
                "stability": 0.54,
                "speed": 1.02,
                "pause_after": 0.30,
            },
            {
                "text": "Fokar. Menos caos, mais foco.",
                "stability": 0.60,
                "speed": 0.95,
                "pause_after": 0.0,
            },
        ],
    },
]

# Keywords to highlight in dynamic subtitles
HIGHLIGHT_WORDS = {
    "horas", "travou", "prova",
    "slides", "aulas", "grifando", "todas",
    "primeira", "questão", "começar",
    "estudar", "consumir", "domínio", "aprender", "recuperar", "aplicar",
    "método", "ruído", "organizar", "trava", "ritmo", "real",
    "fokar", "simples", "rotina", "faculdade", "caos", "foco",
}

TIMINGS_FILE = BUILD_DIR / "timings.json"
FINAL_VIDEO = OUTPUT_DIR / "fokar_reels_01.mp4"
SITE_URL = "kfokar.com.br"


def ensure_dirs() -> None:
    BUILD_DIR.mkdir(parents=True, exist_ok=True)
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)


def load_timings() -> dict:
    if not TIMINGS_FILE.exists():
        raise FileNotFoundError(
            f"Timings file not found at {TIMINGS_FILE}. Run voiceover.py first."
        )
    return json.loads(TIMINGS_FILE.read_text(encoding="utf-8"))
