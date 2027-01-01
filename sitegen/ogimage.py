"""Draws the link-preview card (1200x630, what chat apps and social media show) and the apple-touch icon.

Uses the landing page's own headline, palette, font and illustration. Re-run after changing any of them: `make og`.
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

from sitegen import paths
from sitegen.i18n import strings as load_strings

IMG = paths.ASSETS / "img"
OUTFIT = paths.ASSETS / "fonts" / "outfit-700.woff2"
WIDTH, HEIGHT = 1200, 630
SCALE = 2  # drawn at 2x, then downsampled
STOPS = ((0.0, (11, 12, 124)), (0.45, (42, 16, 156)), (1.0, (122, 28, 180)))  # .hero in site.css
NOTE = (217, 184, 255)


def _gradient() -> Image.Image:
    row = Image.new("RGB", (WIDTH * SCALE, 1))
    for x in range(row.width):
        at = x / (row.width - 1)
        (p0, c0), (p1, c1) = next(pair for pair in zip(STOPS, STOPS[1:]) if at <= pair[1][0])
        k = (at - p0) / (p1 - p0)
        row.putpixel((x, 0), tuple(round(a + (b - a) * k) for a, b in zip(c0, c1)))
    return row.resize((WIDTH * SCALE, HEIGHT * SCALE)).convert("RGBA")


def build_og(out: Path = IMG / "og-default.jpg") -> Path:
    site = load_strings(paths.CONTENT, paths.DEFAULT_LANG)
    s = SCALE
    canvas = _gradient()
    with Image.open(IMG / "professor.webp") as raw:
        height = 560 * s
        art = raw.convert("RGBA").resize((round(raw.width * height / raw.height), height), Image.LANCZOS)
    canvas.alpha_composite(art, (0, HEIGHT * s - height))
    draw = ImageDraw.Draw(canvas)
    x = art.width + 30 * s
    size = 100 * s
    while max(draw.textlength(line, font=ImageFont.truetype(str(OUTFIT), size)) for line in site["hero"]["headline"]) > WIDTH * s - x - 40 * s:
        size -= s
    font = ImageFont.truetype(str(OUTFIT), size)
    y = 190 * s
    for line in site["hero"]["headline"]:
        draw.text((x, y), line, font=font, fill="white")
        y += round(size * 1.08)
    draw.text((x, y + 36 * s), site["site_name"], font=ImageFont.truetype(str(OUTFIT), 40 * s), fill=NOTE)
    canvas.convert("RGB").resize((WIDTH, HEIGHT), Image.LANCZOS).save(out, "JPEG", quality=86, optimize=True, progressive=True)
    return out


def build_touch_icon(out: Path = IMG / "apple-touch-icon.png") -> Path:
    """iOS rounds the corners itself, so the icon is an opaque square."""
    icon = Image.new("RGBA", (192, 192), (48, 48, 55, 255))  # the app icon's own background
    with Image.open(IMG / "icon-192.png") as raw:
        icon.alpha_composite(raw.convert("RGBA"))
    icon.convert("RGB").resize((180, 180), Image.LANCZOS).save(out, "PNG", optimize=True)
    return out


if __name__ == "__main__":
    for path in (build_og(), build_touch_icon()):
        print(path.relative_to(paths.WEBSITE), path.stat().st_size, "bytes")
