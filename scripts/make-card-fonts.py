"""The share cards' fonts (scripts/og-images.mjs), as TTF: canvaskit reads no web fonts.

- src/assets/fonts/poppins-latin-700.ttf: Poppins Bold, titles and the site name.
- src/assets/fonts/inter-latin-400.ttf: Inter Regular, the card's text.

Each is the Latin file the site started with (Fontsource's Latin subsets, kept unchanged in
scripts/card-fonts-base/ with their licence) with Fontsource's Latin Extended letters added:
Polish ą ć ę ł ń ś ź ż and the like. The Latin glyphs, metrics and kerning stay as they were, so
the cards of the other languages keep every pixel; the added letters come without their layout
tables (merged kerning moved Latin letters by a pixel or two). A rerun keeps the replaced files'
timestamps, so the same input gives the same bytes. Chinese, Japanese and Korean cards get fonts
of their own (scripts/make-cjk-card-fonts.py).

    python3 scripts/make-card-fonts.py   (npm install first)

Needs fontTools and brotli (python3 -m pip install fonttools brotli). Poppins and Inter are under
the SIL Open Font License 1.1. Build time only: these files never reach a visitor.
"""
from __future__ import annotations

import tempfile
from pathlib import Path

from fontTools.merge import Merger
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / 'src/assets/fonts'
MODULES = ROOT / 'node_modules'
BASE = ROOT / 'scripts/card-fonts-base'


def add_latin_ext(name: str, ext_source: Path, weight: int | None) -> None:
    with tempfile.TemporaryDirectory() as tmp:
        latin = BASE / name
        ext = TTFont(ext_source)
        if 'fvar' in ext:
            ext = instantiateVariableFont(ext, {'wght': weight})
        ext.flavor = None
        for tag in ('GPOS', 'GSUB', 'GDEF'):
            if tag in ext:
                del ext[tag]
        ext.save(Path(tmp) / 'ext.ttf')
        font = Merger().merge([str(latin), str(Path(tmp) / 'ext.ttf')])
    out = FONTS / name
    if out.exists():
        # Keep the replaced file's timestamps, so the same input gives the same bytes.
        old = TTFont(out)['head']
        font['head'].created, font['head'].modified = old.created, old.modified
        font.recalcTimestamp = False
    font.save(out)
    print(f'{name}: {(FONTS / name).stat().st_size // 1024} KB, {len(font.getGlyphOrder())} glyphs')


add_latin_ext('poppins-latin-700.ttf', MODULES / '@fontsource/poppins/files/poppins-latin-ext-700-normal.woff2', None)
add_latin_ext('inter-latin-400.ttf', MODULES / '@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2', 400)
