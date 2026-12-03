---
title: "Sheet music display libraries for web browsers (2026)"
seoTitle: "Sheet music libraries for the web (2026)"
date: 2018-09-11T19:57:25Z
modified: 2026-11-21T14:00:00Z
author: "bukaznik"
categories:
  - "Developers"
  - "Library"
  - "List"
  - "Software"
tags: []
description: "The JavaScript libraries that render sheet music in the browser in 2026: OSMD, VexFlow, Verovio, alphaTab and abcjs, what each reads and plays, and its license."
wpId: 634
guid: "http://osmd.osmd.cloud/2018/09/11/sheet-music-display-libraries-browsers/"
handEdited: true
---

*First published on September 11, 2018. Rewritten on November 21, 2026 around the data of our comparison page, [How OSMD compares](/compare/), where every cell links its source.*

We are asked again and again which sheet music display libraries there are besides OpenSheetMusicDisplay (OSMD). We wrote the first answer in 2018. Since then some entries have gone quiet, VexFlow has reached version 5, and two libraries we left out deserve a place. So here is the list again, checked on November 21, 2026.

We maintain one of these libraries. That is why every claim about another project below links that project's own docs or code. If we got something wrong, write to [support@opensheetmusicdisplay.org](mailto:support@opensheetmusicdisplay.org) and we correct it within a week.

## Which library fits your files

The first question is what your music is stored in:

| Your music is in | Look at |
|---|---|
| MusicXML or compressed .mxl, the files notation programs export | OSMD, Verovio, alphaTab |
| MEI or Humdrum | Verovio |
| Guitar Pro files | alphaTab |
| ABC text | abcjs |
| Nothing yet: you generate the notes in code | VexFlow |

The [full table](/compare/) goes further: output formats, headless rendering, tabs, Jianpu, editing, who maintains each project, and this week's npm downloads and GitHub stars, read at build time.

## OpenSheetMusicDisplay (OSMD)

[opensheetmusicdisplay on GitHub](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay)

OSMD reads MusicXML and [compressed .mxl files](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/2.3.1/src/Common/FileIO/Mxl.ts) and lays out the whole score for you: line, system and page breaks, and again when the page changes width ([`autoResize`](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/2.3.1/src/OpenSheetMusicDisplay/OSMDOptions.ts), on by default). It draws with a patched VexFlow 1.2.93, as SVG or on a canvas, and it runs on a server too: Node with jsdom, writing SVG or PNG ([our own script that does it](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/2.3.1/test/Util/generateImages_browserless.mjs)).

It is the only one of the five that writes Music Braille: BANA Music Braille Code 2015 as Unicode text, in public OSMD since 2.1.1 ([the plugin's README](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/2.3.1/src/Plugins/Braille/README.md)). The license is [BSD-3-Clause](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/2.3.1/LICENSE), so it fits closed-source apps as long as you keep the notice.

What public OSMD doesn't do: it has a cursor you move from your code, but no sound. Audio playback, audio export and Jianpu are in OSMD Extended, the build for our [GitHub Sponsors](/sponsor/). And OSMD is a renderer, not an editor: you can change colors and hide elements in code, but your users can't drag notes around.

Why VexFlow 1.2.93 and not VexFlow 5? Newer VexFlow spaces notes more widely, and in our tests many scores look worse and take more room. [/compare/](/compare/) has the longer answer.

PhonicScore, a music tech company in Vienna, maintains OSMD. The [getting started guide](/docs/) takes you from `npm install` to a first score.

## VexFlow

[vexflow/vexflow on GitHub](https://github.com/vexflow/vexflow)

VexFlow is the drawing library underneath OSMD, and it is a fine choice when you generate notation in code. It has no file import: you write the notes with its JavaScript API or with EasyScore, a short text syntax, and the [EasyScore docs](https://github.com/vexflow/vexflow/blob/main/docs/easyscore.md) say plainly that it adds no MusicXML import. You build staves and measures yourself; since 5.1 an optional [Sheet](https://github.com/vexflow/vexflow/blob/main/docs/sheets-and-themes.md) wraps the measures you built into rows.

It draws SVG or Canvas in the browser and PNG or PDF in Node ([README](https://github.com/vexflow/vexflow/blob/main/README.md), [jsdom guide](https://github.com/vexflow/vexflow/blob/main/docs/jsdom.md)), and it has guitar tab staves ([`TabStave`](https://github.com/vexflow/vexflow/blob/main/src/tabstave.ts)). MIT license. Ron Yeh and Rodrigo Vilar maintain it; Mohit Muthanna Cheppudira started it in 2010.

EasyScore had its own entry in 2018. It is part of VexFlow, so it lives here now.

## Verovio

[verovio.org](https://www.verovio.org/)

Verovio engraves MEI, the format of scholarly editions, and reads a long list of others: MusicXML including .mxl, Humdrum, ABC, Plaine & Easie and more ([input formats](https://book.verovio.org/toolkit-reference/input-formats.html)). It breaks pages and systems automatically ([options](https://book.verovio.org/toolkit-reference/toolkit-options.html)). Its core is C++, which runs in the browser and in Node through WebAssembly and also comes with Python bindings and a command line ([README](https://github.com/rism-digital/verovio/blob/develop/README.md)).

There is no audio player built in: Verovio writes MIDI and a timemap that your own player can follow ([playing MIDI](https://book.verovio.org/interactive-notation/playing-midi.html)). The license is LGPL-3.0 ([npm](https://www.npmjs.com/package/verovio)): fine for a closed-source app as long as Verovio stays a separate, replaceable library. The [RISM Digital Center](https://rism.digital/) maintains it. If your sources are MEI, start here.

## alphaTab

[alphatab.net](https://alphatab.net/)

alphaTab grew up around the guitar. It reads Guitar Pro 3 to 8, MusicXML including .mxl, Capella .capx and its own alphaTex text, and plays back for free: a SoundFont synth, a beat cursor, looping and sync with your own audio or video ([README](https://github.com/CoderLine/alphaTab/blob/develop/README.md)). It also draws Jianpu for free, since 1.4 ([release notes](https://github.com/CoderLine/alphaTab/releases/tag/v1.4.0)). The same TypeScript core is compiled to .NET and to Kotlin for Android.

The license is MPL-2.0. Rendered scores carry a small "♪ alphaTab.net" credit that the project asks you to keep visible, and it plans to move to a license with an attribution clause ([attribution](https://alphatab.net/docs/attribution)). Daniel Kuschny maintains it, mostly on his own.

## abcjs

[abcjs.net](https://www.abcjs.net/)

abcjs reads [ABC](https://docs.abcjs.net/overview/abc-notation.html), the text notation many folk and traditional tune collections are written in, and nothing else. In return it does a lot with it: free playback with a synth and cursor callbacks ([audio](https://docs.abcjs.net/audio/synthesized-sound.html)), a built-in editor that renders while you type ([editor](https://docs.abcjs.net/interactive/interactive-editor.html)), and tablature for guitar, violin, mandolin and more generated from the notes ([tablature](https://docs.abcjs.net/visual/tablature.html)). MIT license ([LICENSE](https://github.com/paulrosen/abcjs/blob/main/LICENSE.md)), maintained by Paul Rosen and Gregory Dyke.

## Hosted players: Flat and Soundslice

Both were on the 2018 list, and both are good at what they do. They are services, not libraries: you embed their player, your scores live on their platform, and you pay per user.

- [Flat](https://flat.io/developers): a hosted viewer and editor you embed, billed by unique users a month, a free REST API for scores stored on Flat, and OMR that turns PDFs and photos into MusicXML or MIDI.
- [Soundslice](https://www.soundslice.com/licensing/): a hosted player with notation synced to video, licensed to education sites by unique users a month.

## Also on the 2018 list

- [abcweb](https://wim.vree.org/js/) by Willem Vree is still online. It reads ABC or MusicXML (it translates MusicXML to ABC on the fly), plays MP3 or Ogg audio and MP4 or WebM video, YouTube included, with a cursor that follows along. The page still names no license.
- [The Guido Engine](https://github.com/grame-cncm/guidolib) from GRAME draws scores written in the Guido Music Notation format, a text format. MPL-2.0, and on npm as [@grame/guidolib](https://www.npmjs.com/package/@grame/guidolib).
- [The ScoreCloud Player](https://doremir.com/b2b/scorecloud-player/) by Doremir is a hosted web player for MusicXML, or for a PDF with MP3s per voice. Your files are uploaded to ScoreCloud's servers; API access is by email.

## Did we miss one?

Write to [support@opensheetmusicdisplay.org](mailto:support@opensheetmusicdisplay.org) with a link to the project's docs, and we add it. If you want to see what OSMD does with your own MusicXML, the [demos](/demos/) are the quickest way, and our [Discord](https://discord.gg/Vmj8qSuWau) is where to ask when a score looks wrong.
