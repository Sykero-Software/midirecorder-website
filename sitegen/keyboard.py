"""The landing page's two vector drawings: the keyboard strip with a recorded take above it, and the hero's bars.

Both are decorative and generated so that the key geometry stays exact. The strip is a complete still picture on its own;
assets/js/keyboard.js brings it to life, finding each key by its note number (data-m) and the place of its note (data-x, data-w)."""

from __future__ import annotations

WHITE_KEYS = 36
_WIDTH, _KEY_HEIGHT, _ROLL_HEIGHT = 1440, 96, 64
_SHARP_AFTER = (0, 1, 3, 4, 5)  # C D F G A: the white keys with a black key on their right
_PRESSED = (10, 12, 14)
_LOWEST = 36  # MIDI note of the leftmost key, a C
_SCALE = (0, 2, 4, 5, 7, 9, 11)
# The take above the keys: (white key, y, height)
_TAKE = ((3, 8, 20), (5, 26, 16), (7, 40, 24), (10, 14, 30), (12, 34, 14), (14, 6, 18), (16, 30, 26), (17, 12, 12),
         (19, 40, 18), (21, 22, 26), (23, 8, 14), (24, 36, 22), (26, 18, 16), (28, 42, 18), (30, 10, 28))
_BARS = (20, 30, 60, 45, 90, 140, 80, 50, 30, 70, 120, 180, 230, 160, 90, 60, 40, 80, 150, 210,
         260, 190, 120, 70, 40, 60, 110, 170, 130, 80, 50, 90, 140, 200, 150, 100, 60, 40, 70, 110)


def strip() -> str:
    w, top, height = _WIDTH / WHITE_KEYS, _ROLL_HEIGHT, _KEY_HEIGHT
    notes = [f'<rect class="note" x="{x * w + 5:.1f}" y="{y}" width="{w - 10:.1f}" height="{h}" rx="4"'
             f'{"" if x in _PRESSED else " opacity=\".45\""}/>' for x, y, h in _TAKE]
    pitch = [_LOWEST + 12 * (i // 7) + _SCALE[i % 7] for i in range(WHITE_KEYS)]
    white = [f'<path class="{"white on" if i in _PRESSED else "white"}" data-m="{pitch[i]}" data-x="{i * w + 5:.1f}" '
             f'data-w="{w - 10:.1f}" d="M{i * w + 1:.1f} {top}h{w - 2:.1f}v{height - 7}'
             f'a7 7 0 0 1-7 7h-{w - 16:.1f}a7 7 0 0 1-7-7z"/>' for i in range(WHITE_KEYS)]
    black = [f'<path class="black" data-m="{pitch[i] + 1}" data-x="{(i + 1) * w - w * .3:.1f}" data-w="{w * .6:.1f}" '
             f'd="M{(i + 1) * w - w * .3:.1f} {top}h{w * .6:.1f}v{height * .55:.1f}'
             f'a5 5 0 0 1-5 5h-{w * .6 - 10:.1f}a5 5 0 0 1-5-5z"/>' for i in range(WHITE_KEYS - 1) if i % 7 in _SHARP_AFTER]
    return (f'<svg class="strip" viewBox="0 0 {_WIDTH} {top + height}" preserveAspectRatio="xMidYMax slice" '
            f'aria-hidden="true"><g class="roll">{"".join(notes)}</g>{"".join(white + black)}</svg>')


def bars() -> str:
    rects = "".join(f'<rect x="{i * 30}" y="{300 - h}" width="21" height="{h}"/>' for i, h in enumerate(_BARS))
    return f'<svg class="bars" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">{rects}</svg>'
