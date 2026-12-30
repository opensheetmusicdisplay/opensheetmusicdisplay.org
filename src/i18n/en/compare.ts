/**
 * The comparison (/compare/), in English: the page's text and every cell of the full table. Each
 * language gets the same file under src/i18n/<lang>/compare.ts, typed against this one with
 * `satisfies` (rules: src/i18n/README.md). The table's marks, sources, dates and the home page's
 * short cells stay in src/data/compare.ts, the same in every language.
 *
 * The page fills in {email} (a link to the support address), {faq} (the FAQ's address in the
 * page's language), {link}, {date}, {start}, {end}, {asOf}, {versions}, {library}, {row},
 * {downloads}, {stars}, {original}, and {price_<tier id>} with that tier's price as
 * src/i18n/format.ts prints it for the language: keep them as they are. Names of libraries,
 * formats, options and licenses stay as written.
 */
export default {
  "title": "How OSMD compares",
  "seoTitle": "OSMD vs VexFlow, Verovio, alphaTab, abcjs",
  "description": "OpenSheetMusicDisplay compared with VexFlow, Verovio, alphaTab and abcjs: formats, layout, playback, Braille, license, when to choose which. Every cell links its source.",
  "kicker": "How OSMD compares",
  "h1": "Five libraries draw sheet music in the browser. Which one fits?",
  "lead": "OSMD, VexFlow, Verovio, alphaTab and abcjs solve different problems. We maintain one of them, so every cell below links the project's own documentation or code. Found something wrong or out of date? Write to {email} and we correct it within a week.",
  "table": {
    "caption": "OSMD compared with VexFlow, Verovio, alphaTab and abcjs",
    "criterion": "Criterion",
    "source": "source",
    "sourceLabel": "Source for {library}, {row}",
    "checked": "(checked {date})",
    "note": "Every cell checked on {date} against {versions}, unless it shows another date. Downloads: npm, {start} to {end}; stars: GitHub, read on {asOf}. \"None found\" means nothing in the project's docs or in a code search of its default branch (GitHub asks you to sign in for code search). We check every cell again each quarter."
  },
  "rows": {
    "input": {
      "label": "Input formats",
      "cells": {
        "osmd": "MusicXML, compressed .mxl",
        "vexflow": "No file import: you write the notes with its JavaScript API or EasyScore text, and its docs say EasyScore adds no MusicXML import",
        "verovio": "MEI (native), MusicXML incl. .mxl, Humdrum, ABC, Plaine & Easie, CMME, MuseData, EsAC",
        "alphatab": "Guitar Pro 3 to 8, MusicXML incl. .mxl, Capella .capx, alphaTex text",
        "abcjs": "ABC text only"
      }
    },
    "layout": {
      "label": "Lays out a whole score",
      "cells": {
        "osmd": "Automatic line, system and page breaks; lays the score out again on resize (autoResize, on by default)",
        "vexflow": "You build staves and measures in code. Since 5.1 an optional Sheet wraps the measures you built into rows of a set width",
        "verovio": "Automatic page and system breaks (option breaks, \"auto\" by default); call redoLayout() after a size or zoom change",
        "alphatab": "Page, horizontal and parchment layouts; reflows when its container changes width",
        "abcjs": "Line breaks from the ABC source, or automatic with wrap; responsive: \"resize\" fits the width"
      }
    },
    "playback": {
      "label": "Audio playback with cursor",
      "cells": {
        "osmd": "In the sponsors' build (OSMD Extended), from the {price_enthusiast} GitHub Sponsors tier. Public OSMD has a visual cursor API, no audio.",
        "vexflow": "None found",
        "verovio": "None built in; outputs MIDI and a timemap for your own player",
        "alphatab": "Free and built in: SoundFont synth, beat cursor, looping, sync with your own audio or video",
        "abcjs": "Free and built in: synth and cursor callbacks"
      }
    },
    "braille": {
      "label": "Music Braille",
      "cells": {
        "osmd": "Yes, public since 2.1.1: BANA Music Braille Code 2015, Unicode output",
        "vexflow": "None found",
        "verovio": "None found",
        "alphatab": "None found",
        "abcjs": "None found"
      }
    },
    "license": {
      "label": "License",
      "cells": {
        "osmd": "BSD-3-Clause: closed-source apps OK, keep the notice",
        "vexflow": "MIT: closed-source apps OK, keep the notice",
        "verovio": "LGPL-3.0-only: closed-source apps OK with Verovio as a separate, replaceable library; changes to Verovio are shared",
        "alphatab": "MPL-2.0: closed-source apps OK, changed alphaTab files stay open. Rendered scores carry a small \"♪ alphaTab.net\" credit the project asks you to keep visible, and it plans to move to a license with an attribution clause (CPAL-1.0 or similar).",
        "abcjs": "MIT: closed-source apps OK, keep the notice"
      }
    },
    "output": {
      "label": "Output",
      "cells": {
        "osmd": "SVG (default) or Canvas in the browser; SVG or PNG on a server; Music Braille as Unicode text",
        "vexflow": "SVG, Canvas; PNG or PDF in Node; since 5.1 an SVG export with the symbols as paths, needing no fonts",
        "verovio": "SVG, MIDI, MEI, Humdrum, Plaine & Easie, JSON timemap",
        "alphatab": "SVG, Canvas, PNG (alphaSkia); exports Guitar Pro 7+, alphaTex, MIDI and audio",
        "abcjs": "SVG, MIDI file, WAV"
      }
    },
    "runtime": {
      "label": "Language and runtime",
      "cells": {
        "osmd": "TypeScript and JavaScript; draws with a patched VexFlow 1.2.93",
        "vexflow": "TypeScript and JavaScript, browser and Node",
        "verovio": "C++20; JavaScript via WebAssembly; Python, Java, Swift and Go bindings; command line",
        "alphatab": "One TypeScript core, also compiled to .NET and to Kotlin for Android",
        "abcjs": "JavaScript"
      }
    },
    "headless": {
      "label": "Headless, on a server",
      "cells": {
        "osmd": "Node with jsdom: SVG, or PNG with @napi-rs/canvas",
        "vexflow": "Node with jsdom and node-canvas (PNG, PDF)",
        "verovio": "Node (WebAssembly), Python, C++, command line",
        "alphatab": "Node (SVG; PNG via alphaSkia); .NET and Android via Skia",
        "abcjs": "Not documented; the FAQ says to run it on the client in server-rendered apps"
      }
    },
    "tabs": {
      "label": "Guitar tablature",
      "cells": {
        "osmd": "Yes, from MusicXML",
        "vexflow": "Yes (TabStave, TabNote)",
        "verovio": "Yes: guitar and lute tablature (French, Italian), from MEI 5.1 and from MusicXML",
        "alphatab": "Yes, a core feature: guitar, bass and drum tab",
        "abcjs": "Yes, generated from the notes: guitar (E A D G B E), violin and mandolin (G D A E)"
      }
    },
    "jianpu": {
      "label": "Jianpu (numbered notation)",
      "cells": {
        "osmd": "In the sponsors' build only",
        "vexflow": "None found",
        "verovio": "None found",
        "alphatab": "Yes, free (showNumbered, since 1.4)",
        "abcjs": "None found"
      }
    },
    "editing": {
      "label": "Editing",
      "cells": {
        "osmd": "No, it is a renderer; colors and visibility can be changed in code",
        "vexflow": "No: a drawing API; its docs say EasyScore adds no editable score model",
        "verovio": "Experimental editor API and an editor prototype",
        "alphatab": "No editing UI; change the data model in code, or edit alphaTex text",
        "abcjs": "Yes, as ABC text: a built-in editor with live render; notes can be dragged"
      }
    },
    "maintainer": {
      "label": "Maintained by",
      "cells": {
        "osmd": "PhonicScore, a music-tech company in Vienna; GitHub Sponsors",
        "vexflow": "Ron Yeh and Rodrigo Vilar; created by Mohit Muthanna Cheppudira in 2010",
        "verovio": "RISM Digital Center, a research infrastructure funded by the Swiss National Science Foundation",
        "alphatab": "Daniel Kuschny, mostly on his own next to a full-time job; alphaTab takes no payment or donations",
        "abcjs": "Paul Rosen and Gregory Dyke; GitHub Sponsors"
      }
    }
  },
  "downloads": {
    "label": "npm downloads a week · GitHub stars",
    "vexflow": "{downloads} · {stars} (vexflow/vexflow; the original 0xfe/vexflow has {original})"
  },
  "findingsH2": "What stands out",
  "findings": [
    "Only OSMD writes Music Braille among the five. It is in public OSMD, free, since 2.1.1.",
    "alphaTab draws Jianpu and plays back, both for free, and abcjs plays back for free. In OSMD both are in the sponsors' build.",
    "OSMD draws with a patched VexFlow 1.2.93, not with VexFlow 5. The first question below says why.",
    "VexFlow's npm downloads are no guide to which VexFlow version people choose: up to 2.3.1 every OSMD install pulled VexFlow 1.2.93 as a dependency, so many of those downloads are OSMD's own. VexFlow was always inside OSMD's build; since 3.0 it is no longer installed with it."
  ],
  "bestFitH2": "When to choose which",
  "bestFit": {
    "osmd": "You have MusicXML and want it laid out automatically, in the browser or on a server, with Music Braille, under BSD-3. Playback, Jianpu and OSMD Native for React Native, iOS and Android come with the sponsors' build.",
    "vexflow": "You generate notation in code and want to place every element yourself.",
    "verovio": "Your sources are MEI or Humdrum, you need Python or C++ pipelines, or you publish scholarly and early-music editions.",
    "alphatab": "You work with Guitar Pro files and tabs, want free built-in playback or Jianpu, or build native .NET or Android apps, and the credit it asks for fits your app.",
    "abcjs": "Your music lives as ABC text (folk, traditional tunes, songbooks) and your users type it."
  },
  "questionsH2": "Questions",
  "questions": [
    {
      "q": "Why does OSMD draw with a patched VexFlow 1.2.93?",
      "a": "Newer VexFlow spaces notes more widely: in our tests many scores look worse and take more room. VexFlow 5 also needs a music font loaded at runtime and brings no clear gain for OSMD yet, while a move means porting our changes to 39 of its files. So we stay on our patched 1.2.93. <a href=\"{faq}#why-does-osmd-draw-with-a-patched-vexflow-1293\">The long answer</a>."
    },
    {
      "q": "MusicXML or MEI?",
      "a": "Most notation programs export MusicXML, among them MuseScore, Finale, Sibelius and Dorico. MEI is used mostly for scholarly editions: with MEI sources, choose Verovio. <a href=\"{faq}#musicxml-or-mei\">The long answer</a>."
    },
    {
      "q": "A hosted player instead of a library?",
      "a": "Flat and Soundslice are services: you embed their player, your scores live on their platform and you pay per user. A library runs in your app, on your files, and you can read and change its code. <a href=\"{faq}#a-hosted-player-instead-of-a-library\">The long answer</a>."
    },
    {
      "q": "Audio and video sync?",
      "a": "Built into alphaTab. With OSMD you move the cursor from your own player's clock, using the timestamps and tempo OSMD reads from the score; OSMD Extended, the sponsors' build, has an audio player of its own. <a href=\"{faq}#can-i-sync-osmd-with-my-own-audio-video-or-midi\">The long answer</a>."
    }
  ],
  "faqMore": "More in the {link}.",
  "faqLink": "developer FAQ",
  "servicesH2": "Hosted services, not libraries",
  "servicesLead": "If you'd rather embed a hosted player than ship a library, these sell a hosted player for sheet music. Your scores and your users live on their platform.",
  "services": {
    "flat": "A hosted viewer and editor you embed, billed by the unique users a month; a free REST API for scores stored on Flat; and OMR that turns PDFs and photos into MusicXML or MIDI.",
    "soundslice": "A hosted player with notation synced to video, licensed to education sites by the unique users a month ($100 a month for the first 200, 50 cents for each one after, on 2026-11-21)."
  },
  "maintainersH2": "Maintainers: tell us where we're wrong",
  "maintainers": "If you maintain VexFlow, Verovio, alphaTab or abcjs and a cell is wrong or out of date, write to {email}. We correct it within a week, with the source you point us to."
};
