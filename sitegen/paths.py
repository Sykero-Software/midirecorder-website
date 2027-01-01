"""Filesystem locations and site-wide constants for the midirecorder.sykero.fi generator."""

from __future__ import annotations

from pathlib import Path

WEBSITE = Path(__file__).resolve().parent.parent
CONTENT = WEBSITE / "content"
CONTENT_ROOT = WEBSITE / "content-root"
DATA = WEBSITE / "data"
MEDIA = WEBSITE / "media"
TEMPLATES = WEBSITE / "templates"
ASSETS = WEBSITE / "assets"
THEME = WEBSITE / "theme"
BUILD = WEBSITE / "_build"
SITE = WEBSITE / "_site"

BASE_URL = "https://midirecorder.sykero.fi"
DEFAULT_LANG = "en"
