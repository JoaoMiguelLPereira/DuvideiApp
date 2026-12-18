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

# Script segments — grouped into fluid, continuous conversational takes.
# Only Scene 03 splits right at the intentional dramatic pause.
SCENE_SCRIPTS = [
    {
        "id": "scene_01",
        "name": "O Gancho",
        "engine": "html",
        "pad_before": 0.06,
        "pad_after": 0.14,
        "parts": [
            {
                "text": "Você já estudou por horas para uma prova... e mesmo assim tirou uma nota horrível?",
                "stability": 0.42,
                "speed": 1.02,
                "pause_after": 0.0,
            },
        ],
    },
    {
        "id": "scene_02",
        "name": "Identificação",
        "engine": "html",
        "pad_before": 0.06,
        "pad_after": 0.14,
        "parts": [
            {
                "text": "Você passa a semana lendo slides, assistindo novamente às aulas, fazendo anotações e destacando praticamente todas as páginas.",
                "stability": 0.44,
                "speed": 1.04,
                "pause_after": 0.0,
            },
        ],
    },
    {
        "id": "scene_03",
        "name": "A Quebra de Expectativa",
        "engine": "html",
        "pad_before": 0.30,  # Abrupt cut + brief silence before speaking
        "pad_after": 0.45,   # Let the blinking cursor hang
        "parts": [
            {
                "text": "Mas chega o dia da prova. Você olha para a primeira questão...",
                "stability": 0.48,
                "speed": 0.98,
                "pause_after": 0.85,  # Dramatic pause (silence + blinking cursor)
            },
            {
                "text": "e simplesmente não sabe por onde começar.",
                "stability": 0.50,
                "speed": 0.96,
                "pause_after": 0.0,
            },
        ],
    },
    {
        "id": "scene_04",
        "name": "A Reflexão",
        "engine": "manim",
        "pad_before": 0.08,
        "pad_after": 0.16,
        "parts": [
            {
                "text": "E isso acontece porque estudar não é simplesmente consumir informações. Ler e reler pode dar a sensação de que você domina o assunto, mas não significa que consegue recuperar ou aplicar aquilo em um problema.",
                "stability": 0.46,
                "speed": 1.02,
                "pause_after": 0.0,
            },
        ],
    },
    {
        "id": "scene_05",
        "name": "A Virada e a Solução",
        "engine": "manim",
        "pad_before": 0.08,
        "pad_after": 0.16,
        "parts": [
            {
                "text": "Você precisa de um processo de estudo mais estruturado: organizar o que precisa aprender, identificar suas dificuldades e acompanhar sua evolução.",
                "stability": 0.46,
                "speed": 1.02,
                "pause_after": 0.0,
            },
        ],
    },
    {
        "id": "scene_06",
        "name": "Apresentação do Fokar",
        "engine": "html",
        "pad_before": 0.10,
        "pad_after": 1.85,  # Brand hold: "FOKAR — Menos caos. Mais foco." + kfokar.com.br
        "parts": [
            {
                "text": "Foi pensando justamente nisso que surgiu o Fokar — um espaço para organizar seus estudos e tornar sua rotina acadêmica mais simples.",
                "stability": 0.48,
                "speed": 1.00,
                "pause_after": 0.0,
            },
        ],
    },
]

# Keywords to highlight in dynamic subtitles
HIGHLIGHT_WORDS = {
    "horas", "prova", "nota", "horrível",
    "slides", "aulas", "anotações", "destacando", "todas",
    "primeira", "questão", "começar",
    "estudar", "consumir", "informações", "sensação", "domina", "recuperar", "aplicá-la", "problema",
    "estruturado", "organizar", "aprender", "dificuldades", "evolução",
    "fokar", "estudos", "rotina", "simples",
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
