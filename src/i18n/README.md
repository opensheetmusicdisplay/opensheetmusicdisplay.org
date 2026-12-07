# Translations

> **A translation edits only `src/i18n/<lang>/`, `src/content/{docs,pages,showcase,blog}/<lang>/`
> and, for zh, ja and ko, the language's own two card fonts `src/assets/fonts/cards/<lang>-{title,text}.ttf`.
> With exactly those files `npm test` is green. If a shared test or list seems to need an edit,
> stop and say so in the pull request; a translation never edits it.**
>
> This file is shared too: translators read it and never change it. A language's own additions to
> the glossary and notes go into `src/i18n/<lang>/GLOSSARY.md`.

English is the original. Every visitor-facing page except the ones listed under "Stays English"
can be translated, and a language has a page as soon as the files the page needs exist in that
language's folders: nothing else is edited, no list of languages or pages.

## Where the words are

| File | What it holds |
|---|---|
| `src/i18n/<lang>/ui.ts` | The frame: header, footer (its newsletter sign-up included), the live score's controls, showcase cards, the comparison marks, code samples. Every page needs it |
| `home.ts` | The home page |
| `sponsor.ts` | The sponsor page |
| `custom-development.ts` | The custom development page, its contact form and the thank-you page |
| `community.ts` | The community page |
| `showcase.ts` | The showcase overview |
| `newsletter.ts` | The newsletter's confirmed page, where the confirm link in the mail lands |
| `about.ts` | The about page |
| `compare.ts` | The full comparison with VexFlow, Verovio, alphaTab and the others |
| `demos.ts` | The demos overview |
| `demo.ts` | The frame of the three demo pages: settings panel, playback, the debug box |
| `demo-sponsors.ts`, `demo-jianpu.ts`, `demo-braille.ts` | Each demo page's own words (a demo page needs `demo.ts` and its own file) |
| `sponsor-sign-up.ts` | The sponsor sign-up form and its sent page |
| `not-found.ts` | The missing-page answer for every address under `/<lang>/` |
| `docs.ts` | The frame of `/docs/`: guide navigation, the version note, "Next" |
| `showcase-entry.ts` | The frame of a showcase entry page: the facts' labels, the visit link |
| `blog-post.ts` | The frame of a translated blog post: the blog's name in the breadcrumb, the lines with the dates (`{date}`) |
| `src/content/docs/<lang>/<id>.md` | A guide of `/docs/` (`getting-started.md` is `/docs/` itself), at the English file name |
| `src/content/pages/<lang>/<name>.md` | The FAQ, the audio player page, the showcase submit page |
| `src/content/showcase/<lang>/<slug>.md` | A showcase entry: only `tagline`, `imageAlt` (where the English has an image) and the text. The facts (name, links, platforms, image) come from the English file |
| `src/content/blog/<lang>/<slug>.md` | A blog post, translated on request (below): only `title`, `seoTitle` (where the English has one), `description`, `imageAlt` (where the English has an image) and the text. Dates, author, picture, categories and `guid` come from the English file |

What each page needs is in `src/i18n/pages.mjs`; `npm run i18n:todo -- <lang>` lists the files a
language still lacks, in that order. A page whose files a language lacks is not built in that
language: the language's other pages link to the English page (with `lang="en"` where a guide
list names it), and the language menu, hreflang and the sitemap leave that language out for it.
A missing `/<lang>/` address gets the English missing-page answer until the language has
`not-found.ts`.

**Blog posts** are the exception to "a language should have every page": a post is translated on
request, one by one, so `i18n:todo` never lists one and a language is complete without them. A
translated post is at `/<lang>/blog/<slug>/`, with hreflang, the language menu and the sitemap like
any page. The blog's index (`/blog/`) and `/feed/` stay English, and every other address under
`/<lang>/blog/` sends the visitor to the English blog (`worker/routes/legacy.ts`). A language with a
translated post has a feed of its own, `/<lang>/feed/`, which lists that language's translations
only and which its translated posts link (the kit's build check wants every post page in a feed it
links); no zap reads it.

**Markdown translations** keep the English file's code exactly: fenced blocks in order, inline
code, `<osmd-sample>` lines, links (write them as in English: the build puts `/<lang>` in front of
the site's own links where the language has the page) and the headings at the same levels in the
same order. The build gives each heading the English heading's id, so `#anchors` from other
pages and other languages keep working. The front matter has only the fields named above plus
`sourceHash`; everything else (order, permalink, image, dates) comes from the English file.

## Stays English

The blog's index and its feed (`/feed/` reads only the English posts: the zaps that post to social
media recognize an item by its `guid`, so a translation must never become one; a translation is in
its language's feed, `/<lang>/feed/`), every post nobody
has translated on request, the legal pages (imprint, both privacy policies), the API reference and
the code samples in it, `llms.txt` and the agents snippet, and the AI accompaniment demo. On
translated pages: quotes from people (marked `lang="en"`), the link to the netidee blog post on
the about page, the Worker's plain-text error answers. Demo labels that are OSMD option or API
names stay as they are in every language (Skyline, Bottomline, "OSMD Version:", the URL
parameters, the page-size values, the debug box's class names).

## Keeping translations current

Every translation file records the version of its English source it was made from:
`export const sourceHash = '…';` at the end of a `.ts` file, `sourceHash:` in a Markdown file's
front matter (12 hex digits of SHA-256, `scripts/i18n.mjs`). When the English changes, the
translation is stale until someone updates it and stamps it again. A file a language lacks is
not stale: that page is English only in that language.

```sh
npm run i18n:todo -- de                    # the files German still lacks
npm run i18n:stale                         # stale, unstamped and orphaned files (exit 1 if any)
npm run i18n:stamp -- de                   # stamps the German files that have no stamp yet
npm run i18n:stamp -- src/i18n/de/about.ts # after updating a stale file from its English
```

`npm run i18n:stamp -- <lang>` stamps only the files of that language that were never stamped
(new translations, after you checked each against its English). While the language has a stale
file it stamps nothing: it lists the stale files and exits with 1. A stale file is brought up to
date from its English and then stamped by name, one file at a time.

After a build, `CHECK_ONLY=/<lang>/ npm run check:layout` and `CHECK_ONLY=/<lang>/ npm run check:axe`
(for Polish, `CHECK_ONLY=/pl/`) check only your language's own pages, the way CI checks them. Add
`-- --all` to check every page of the language at every width. The output says in its first and
last line that a filter is on, so a filtered run is never the whole-site check.

`npm test` (`tests/i18n-translations.test.mjs`) checks every translation file there is, and fails
if it finds none:

- not stale, stamped, and with an English file of the same name;
- a strings file has exactly the English shape (the same keys, lists of the same length; plural
  forms are the language's own), and every string in it is checked against the English string of
  the same key;
- code, links (Markdown links, `href`, `<autolinks>`, bare addresses) and headings as in English;
  `{variables}` intact, in strings and as `{dotted.names}` in Markdown prose;
- no em or en dash, and never a name we keep off this site: the list is not in this repository;
  the tests read it from `OFF_SITE_NAMES` or `.off-site-names` and skip that check without it, CI
  has it as a secret and fails without it (README.md, the tests);
- no "fork" for VexFlow (also フォーク, 포크, 分叉) where the English string of the same key has
  none: it is "patched VexFlow 1.2.93"; 分支 beside VexFlow, which also means "branch", is fine
  where the English of the same key or file says "fork" or "branch", and a breach otherwise;
- no word for transcribing and no sentence in which audio is converted into notation (patterns for
  every language) where the English makes no such statement. These patterns are a net, not a
  proof: they catch the usual phrasings, and a reviewer who reads the language still reads every
  translation;
- `seoTitle` at most 41 and `description` at most 170 characters (CJK counting double); the
  English sources are held to the same lengths.

Front matter is read with the same YAML parser and options as Astro's content layer, so folded
(`>-`) and multi-line values, quotes and comments are checked and hashed as the build reads them.

**Status:** whatever `npm run i18n:todo -- <lang>` and `npm run i18n:stale` print; there is no
status line to keep by hand. Each translation file says in its first comment whether it is an AI
draft awaiting a native speaker's review. The site went live with these drafts; a file loses
that note when a native speaker has reviewed it.

## Rules for every language

- **Translate, don't embellish.** Never claim more about OSMD than the English does. OSMD renders
  existing MusicXML; nothing here turns audio into notation.
- **No em or en dashes**, and in Chinese and Japanese no "——" either. Use a colon, a comma or
  brackets.
- **Keep as written:** OSMD, OpenSheetMusicDisplay, OSMD Extended, MusicXML, MXL, VexFlow,
  Verovio, alphaTab, abcjs, npm, GitHub, Discord, TypeScript, Node.js, React, Vue, Angular,
  Svelte, SVG, PNG, BSD-3, PhonicScore GmbH, file extensions, code.
- **Variables** in braces (`{company}`) stay exactly as they are; move them where the language
  needs them.
- **Prices** are never typed into a sentence: write `{price_enthusiast}`, `{price_developer}` (one
  per tier id in `src/data/sponsor-tiers.ts`). The page fills them through `formatUsd()` in
  `src/i18n/format.ts`, the same form the tier cards print: $14, 14 $, 14 US$, US$ 14, 14 $US,
  14 USD, US$14. The digits are grouped as the language's counts are (1 990 $ next to 2 021
  Sterne in German).
- **Counts**: a sentence with a number in it (`{count}`) is an object of plural forms, picked
  with `Intl.PluralRules`: English `one` and `other`, Polish `one`, `few`, `many` and `other`,
  Chinese, Japanese and Korean `other` only; `zero`, where given, is used for exactly 0. Give
  every form your language needs (`tests/i18n-numbers.test.mjs` checks 0, 1, 2, 5, 22 and 37).
  Only the sentences in `REWORDED` in that test (`about.ts` `team.contributors`, worded so that
  nothing depends on the number: "bisher {contributors}.") are plain strings, in every language;
  any other sentence with a count takes plural forms. If one seems to need to be a plain string,
  stop and say so in the pull request. A table cell of bare numbers under a label
  that names them (`compare.ts` `downloads.vexflow`) and another product's price quoted from its
  maker (`compare.ts` `services.soundslice`) are plain strings in every language.
  Portuguese and French: the rules file 0 under `one`. Brazilian Portuguese writes the plural
  for 0, so every Portuguese entry has a `zero` form ("0 patrocinadores"); French writes the
  singular on purpose ("0 sponsor soutient", "0 étoile"), so French entries have none. The test
  enforces both.
  Chinese, Japanese and Korean: count something that takes one counter (位赞助者, 件のスポンサーシップ,
  후원 건), not "companies and developers" together.
- **One form of address per language, on every page and in every string**: the one in the
  table below. The FAQ answers a company's questions ("May we…?") in the same form as the hero
  addresses a developer: German du (not ihr, not Sie), Italian tu (not voi, not Lei). Korean
  states facts in 합니다체 everywhere; requests end in -세요 / -주세요, questions in -나요 / -가요;
  no 해요체 statement (-어요, -에요) anywhere, so no paragraph mixes the two.
- **Brackets** that belong to a label are part of the string: "(optional)", 「（任意）」.
- **Titles** (`seoTitle`): the site adds " - OpenSheetMusicDisplay" (24 characters); the whole
  title stays within 65 characters, CJK characters counting double. So `seoTitle` at most 41,
  or about 20 CJK characters. `description` at most 170, CJK about half.

## Per language

The maintainers keep this table and the glossary below; they are settled before a language
starts, and no translation edits them. What a language adds (more terms, notes on style) goes
into `src/i18n/<lang>/GLOSSARY.md`, which only that language's translators write.

| | Form of address | Notes |
|---|---|---|
| de | du, everywhere (the FAQ too) | Compounds with a hyphen after a name: MusicXML-Datei. People with the gender colon: Entwickler:innen, Nutzer:innen, Sponsor:innen, Kund:innen, "als Sponsor:in"; loan words such as Maintainer stay; compounds stay as they are (Sponsoren-Repository, Entwickler-Chat); a named person keeps their own form (Leitender Entwickler) |
| es | tú; neutral Spanish, leaning Latin American | "transportar" for transposing |
| pt | você; Brazilian Portuguese | "arquivo", "baixar" |
| fr | vous | A no-break space (U+00A0) before : ; ! ? and inside « » |
| it | tu, everywhere (the FAQ too) | "spartito", "trasportare" |
| pl | ty; never a gendered form for the reader ("zbudowałeś/zbudowałaś") | Quotes „…”; names stay undeclined ("w OSMD", "z VexFlow") |
| zh | 你; Simplified Chinese | Full-width punctuation; a space between Chinese and Latin words or numbers. 发票 is our ordinary invoice, not the official VAT fapiao (增值税发票): the sponsor page says so where it offers one (`license.text`, the invoice question in `faq`) |
| ja | です・ます | Full-width punctuation; no spaces between Japanese and Latin words |
| ko | 합니다체 for statements; -세요 requests, -나요 questions | Spaces between words as usual |

## Glossary (the words this site uses)

| English | de | es | pt | fr | it | pl | zh | ja | ko |
|---|---|---|---|---|---|---|---|---|---|
| sheet music | Noten | partituras | partituras | partitions | spartiti | nuty | 乐谱 | 楽譜 | 악보 |
| transpose | transponieren | transportar | transpor | transposer | trasportare | transponować | 移调 | 移調 | 조옮김 |
| engraving | Notensatz | grabado | editoração | gravure | incisione | skład nut | 制谱 | 浄書 | 사보 |
| Music Braille | Braille-Notenschrift | musicografía braille | musicografia braille | notation musicale braille | notazione musicale braille | brajlowski zapis nutowy | 盲文乐谱 | 点字楽譜 | 점자 악보 |
| Jianpu | Jianpu (Ziffernnotation) | jianpu (notación numérica) | jianpu (notação numérica) | jianpu (notation chiffrée) | jianpu (notazione numerica) | jianpu (zapis cyfrowy) | 简谱 | 数字譜 (簡譜) | 숫자보 (简谱) |
| sponsor | Sponsor:in | patrocinador | patrocinador | sponsor | sponsor | sponsor | 赞助者 | スポンサー | 후원자 |
| custom development | Auftragsentwicklung | desarrollo a medida | desenvolvimento sob medida | développement sur mesure | sviluppo su misura | oprogramowanie na zamówienie | 定制开发 | 受託開発 | 맞춤 개발 |
| showcase | Showcase | proyectos | projetos | vitrine | progetti | realizacje | 项目展示 | 導入事例 | 사례 |
| free (no charge) | kostenlos | gratis | grátis | gratuit | gratis, gratuito | za darmo | 免费 | 無料 | 무료 |
| tier (GitHub Sponsors) | Stufe | nivel | nível | niveau | livello | pakiet | 等级 | プラン | 등급 |
| cancel (a sponsorship) | kündigen | cancelar | cancelar | résilier | disdire | anulować | 取消 | 解約 | 해지 |
| invoice / receipt | Rechnung / Zahlungsbeleg | factura / recibo | fatura / recibo | facture / reçu | fattura / ricevuta | faktura / potwierdzenie płatności | 发票 / 收据 | 請求書 / 領収書 | 인보이스 / 영수증 |
| estimate (not a binding quote) | Aufwandsschätzung | estimación | estimativa | estimation | stima | wycena | 估算 | 見積もり | 견적 |
| practice feedback | Feedback beim Üben | feedback de práctica | feedback de estudo | retour d'entraînement | feedback di studio | informacja zwrotna podczas ćwiczeń | 练习反馈 | 練習フィードバック | 연습 피드백 |
| grace note | Vorschlagsnote | nota de adorno | nota de ornamento | note d'agrément | nota di abbellimento | przednutka | 装饰音 | 装飾音 | 꾸밈음 |
| beam | Balken | barra de unión | barra de ligação | ligature | travatura | belka | 符杠 | 連桁 | 빔 |
| across system breaks | über Systemumbrüche hinweg | tras los saltos de sistema | depois das quebras de sistema | au-delà des changements de système | da un sistema al successivo | w kolejnym systemie | 跨行 | 段をまたいで | 단이 바뀌어도 |

## Card fonts (zh, ja, ko)

Share cards of Chinese, Japanese and Korean pages are drawn with
`src/assets/fonts/cards/<lang>-title.ttf` and `<lang>-text.ttf`: Poppins and Inter cut down to the
characters the cards say, with Noto Sans in the language's glyph forms added
(`scripts/make-cjk-card-fonts.py`). When a translation changes what a card says (a page's title or
description), `npm test` (`tests/share-cards.test.mjs`) fails until the language's two fonts have
the new characters. Whoever translates that language then regenerates its two files and commits
them:

```sh
npm run build
CARD_FONT_CACHE=<shared folder> python3 scripts/make-cjk-card-fonts.py <lang>
npm run build
```

With a language code the script writes only that language's pair (and `LICENSE.txt`, whose text
never changes); the output is deterministic, so an unchanged card text gives byte-identical
files. It needs fontTools (`python3 -m pip install fonttools`) and the Noto Sans SC, JP and KR
files from google/fonts at a fixed commit, plus their `OFL.txt`, which it downloads into
`CARD_FONT_CACHE` (default `node_modules/.cache/card-fonts/`) the first time. With a shared, filled
cache no network is needed.

Where fontTools lives in its own environment (because the system `python3` has none), call that
environment's `python3`. With a filled cache the whole run is offline:

```sh
PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA npm run build
CARD_FONT_CACHE=<cache folder> <python3 with fontTools> scripts/make-cjk-card-fonts.py <lang>
PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA npm run build
```
