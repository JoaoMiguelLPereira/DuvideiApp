"""Content-addressed incremental stage cache for FOKAR — REELS 01.

Tracks SHA-256 fingerprints of each pipeline stage's inputs (config parameters,
source files, and upstream stage hashes) in build/stage_cache.json so unchanged
stages are automatically reused on subsequent runs.
"""
from __future__ import annotations

import hashlib
import json
from pathlib import Path
from typing import Any

import config

CACHE_FILE = config.BUILD_DIR / "stage_cache.json"


def _load_store() -> dict[str, dict[str, Any]]:
    if not CACHE_FILE.is_file():
        return {}
    try:
        return json.loads(CACHE_FILE.read_text(encoding="utf-8"))
    except Exception:
        return {}


def _save_store(store: dict[str, dict[str, Any]]) -> None:
    config.ensure_dirs()
    CACHE_FILE.write_text(json.dumps(store, indent=2, ensure_ascii=False), encoding="utf-8")


def hash_file(path: Path) -> str:
    """Computes SHA-256 of a file's contents (or 'MISSING' if absent)."""
    if not path.is_file():
        return f"MISSING:{path}"
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def hash_file_fast(path: Path) -> str:
    """Fast metadata fingerprint (size + mtime_ns) for large media binaries."""
    if not path.is_file():
        return f"MISSING:{path}"
    st = path.stat()
    return f"{path.name}:{st.st_size}:{st.st_mtime_ns}"


def make_fingerprint(data: Any) -> str:
    """Deterministic SHA-256 fingerprint for any JSON-serializable structure."""
    raw = json.dumps(data, sort_keys=True, ensure_ascii=False, default=str).encode("utf-8")
    return hashlib.sha256(raw).hexdigest()[:20]


def is_stage_fresh(stage: str, fingerprint: str, outputs: list[Path]) -> bool:
    """Returns True if stage fingerprint matches cache and all outputs exist & are non-empty."""
    if not all(p.is_file() and p.stat().st_size > 0 for p in outputs):
        return False
    store = _load_store()
    entry = store.get(stage)
    return bool(entry and entry.get("fingerprint") == fingerprint)


def mark_stage_done(stage: str, fingerprint: str, outputs: list[Path]) -> None:
    """Records a completed stage fingerprint in build/stage_cache.json."""
    store = _load_store()
    store[stage] = {
        "fingerprint": fingerprint,
        "outputs": [str(p) for p in outputs],
    }
    _save_store(store)


def clear_cache() -> None:
    if CACHE_FILE.is_file():
        CACHE_FILE.unlink()
