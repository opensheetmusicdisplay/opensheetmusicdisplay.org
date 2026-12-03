"""The share-card fonts for Chinese, Japanese and Korean pages (scripts/share-cards.mjs).

Poppins and Inter have Latin letters only, so the kit's cards of these pages showed empty boxes.
Each language gets the two card fonts (src/assets/fonts/poppins-latin-700.ttf and
inter-latin-400.ttf) with Noto Sans in that language's own glyph forms added, both cut down to the
characters its cards say (the Latin side keeps all of printable ASCII):

  src/assets/fonts/cards/<lang>-title.ttf   Poppins Bold + Noto Sans <lang> 700, "Poppins Card <LANG>"
  src/assets/fonts/cards/<lang>-text.ttf    Inter Regular + Noto Sans <lang> 400, "Inter Card <LANG>"
  src/assets/fonts/cards/LICENSE.txt        the fonts' copyrights and the SIL Open Font License 1.1

The characters are those of the cards of the last build (`node scripts/card-fonts.mjs --text`), so
run it after a build whose zh, ja or ko text changed, then build again:

  npm run build
  python3 scripts/make-cjk-card-fonts.py [zh|ja|ko ...]
  npm run build

With language codes it writes only those languages' two fonts (a language's translator touches
only its own pair); without, all six.

`npm test` (tests/share-cards.test.mjs) fails while a card has a character its font lacks.

Needs fontTools (python3 -m pip install fonttools). Noto Sans SC, JP and KR are under the SIL Open
Font License 1.1, from google/fonts at a fixed commit, downloaded once into
node_modules/.cache/card-fonts/ (or the folder in CARD_FONT_CACHE). Build time only, like the other
card fonts: these files never reach a visitor.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
import urllib.request
from pathlib import Path

from fontTools.merge import Merger
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.ttLib.scaleUpem import scale_upem
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / 'src/assets/fonts'
OUT = FONTS / 'cards'
CACHE = Path(os.environ.get('CARD_FONT_CACHE') or ROOT / 'node_modules/.cache/card-fonts')
# google/fonts, the commit the Noto Sans files are taken from.
COMMIT = '9862abc066c9b83bf84c3e8ed1fc2d8d48f9bbf0'
NOTO = {
    'zh': 'notosanssc/NotoSansSC',
    'ja': 'notosansjp/NotoSansJP',
    'ko': 'notosanskr/NotoSansKR',
}
# The Latin card fonts, the weight of Noto Sans that goes with each, and the copyright of each.
ROLES = {
    'title': ('poppins-latin-700.ttf', 700, 'Copyright 2020 The Poppins Project Authors (https://github.com/itfoundry/Poppins)'),
    'text': ('inter-latin-400.ttf', 400, 'Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)'),
}
USER_AGENT = 'card-font-fetch/1.0'


def fetch(name: str, target: Path) -> Path:
    if not target.exists():
        CACHE.mkdir(parents=True, exist_ok=True)
        url = f'https://raw.githubusercontent.com/google/fonts/{COMMIT}/ofl/{name}'
        print(f'downloading {url}')
        request = urllib.request.Request(url, headers={'User-Agent': USER_AGENT})
        with urllib.request.urlopen(request) as answer:
            target.write_bytes(answer.read())
    return target


def noto(lang: str) -> Path:
    file = NOTO[lang].split('/')[1]
    return fetch(f'{NOTO[lang]}%5Bwght%5D.ttf', CACHE / f'{file}.ttf')


def rename(font: TTFont, family: str, copyright_: str) -> None:
    """A family name of its own. astro-og-canvas loads every card font of a run into one font
    manager, which takes the first font of a family: with all three title fonts named Poppins, the
    Korean and Chinese cards would be drawn in the Japanese one. None of the names is a Reserved
    Font Name (Noto's is "Source")."""
    style = font['name'].getDebugName(17) or font['name'].getDebugName(2) or 'Regular'
    for record in list(font['name'].names):
        if record.nameID in (1, 16):
            record.string = family
        elif record.nameID == 4:
            record.string = f'{family} {style}'
        elif record.nameID in (3, 6):
            record.string = f'{family}-{style}'.replace(' ', '')
        elif record.nameID == 0:
            record.string = copyright_


def build(lang: str, role: str, chars: str) -> int:
    latin_file, weight, latin_copyright = ROLES[role]
    latin = TTFont(FONTS / latin_file)
    have = set(latin.getBestCmap())
    used = {ord(c) for c in chars}
    wanted = {c for c in used - have if c > 0x7F}

    def subset(font: TTFont, unicodes: set[int], notdef: bool) -> None:
        options = Options()
        options.layout_features = ['*']
        options.name_IDs = ['*']
        options.notdef_outline = notdef
        subsetter = Subsetter(options)
        subsetter.populate(unicodes=unicodes)
        subsetter.subset(font)

    # The Latin side keeps printable ASCII and whatever else the cards use, with its kerning.
    subset(latin, set(range(0x20, 0x7F)) | (used & have), True)
    cjk = instancer.instantiateVariableFont(TTFont(noto(lang)), {'wght': weight})
    subset(cjk, wanted, False)
    lacking = wanted - set(cjk.getBestCmap())
    if lacking:
        raise SystemExit(f'Noto Sans for {lang} has no glyph for {"".join(chr(c) for c in sorted(lacking))}')
    if cjk['head'].unitsPerEm != latin['head'].unitsPerEm:
        scale_upem(cjk, latin['head'].unitsPerEm)
    # Vertical metrics stay the Latin font's; tables only one side has go.
    for tag in ('vhea', 'vmtx', 'VORG', 'BASE', 'STAT', 'DSIG'):
        for font in (latin, cjk):
            if tag in font:
                del font[tag]

    work = CACHE / 'work'
    work.mkdir(parents=True, exist_ok=True)
    parts = [work / f'{lang}-{role}-latin.ttf', work / f'{lang}-{role}-cjk.ttf']
    latin.save(parts[0])
    cjk.save(parts[1])
    merged = Merger().merge([str(p) for p in parts])
    family = f'{merged["name"].getDebugName(16) or merged["name"].getDebugName(1)} Card {lang.upper()}'
    rename(merged, family, f'{latin_copyright}; Copyright 2014-2021 Adobe (http://www.adobe.com/), with Reserved Font Name \'Source\'. Subset and merged for share cards.')
    OUT.mkdir(parents=True, exist_ok=True)
    target = OUT / f'{lang}-{role}.ttf'
    # The same text gives the same file: the Latin font's dates, not the time of the run.
    source = TTFont(FONTS / latin_file)['head']
    merged['head'].created = source.created
    merged['head'].modified = source.modified
    merged.recalcTimestamp = False
    merged.save(target)
    covered = set(TTFont(target).getBestCmap())
    print(f'{target.relative_to(ROOT)}: {family}, {target.stat().st_size // 1024} KB, {len(covered - have)} glyphs added')
    return target.stat().st_size


langs = sys.argv[1:] or list(NOTO)
unknown = [lang for lang in langs if lang not in NOTO]
if unknown:
    raise SystemExit(f'usage: python3 scripts/make-cjk-card-fonts.py [{"|".join(NOTO)} ...]; not a card font language: {", ".join(unknown)}')
text = json.loads(subprocess.run(['node', 'scripts/card-fonts.mjs', '--text'], cwd=ROOT, check=True, capture_output=True, text=True).stdout)
total = 0
for lang in langs:
    for role in ROLES:
        total += build(lang, role, text[lang])
print(f'{total // 1024} KB in {OUT.relative_to(ROOT)}')

# The license next to the fonts: whose they are, and the OFL itself (Noto's copy).
ofl = fetch(f'{NOTO["zh"].split("/")[0]}/OFL.txt', CACHE / 'OFL.txt').read_text(encoding='utf-8')
body = ofl[ofl.index('This Font Software is licensed'):]
(OUT / 'LICENSE.txt').write_text(
    'The six fonts in this folder are Modified Versions, subset and merged by\n'
    'scripts/make-cjk-card-fonts.py for the share cards, of:\n\n'
    + ''.join(f'- {ROLES[r][0]}: {ROLES[r][2]}\n' for r in ROLES)
    + '- Noto Sans SC, JP and KR (google/fonts, ofl/notosanssc, notosansjp, notosanskr):\n'
    '  Copyright 2014-2021 Adobe (http://www.adobe.com/), with Reserved Font Name \'Source\'\n\n'
    + body,
    encoding='utf-8',
)
