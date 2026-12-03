/**
 * The home page, in English. Each language has the same file under
 * src/i18n/<lang>/home.ts (rules: src/i18n/README.md). {version}, {date} and
 * {count} are filled in at build time from npm and GitHub (src/data/stats.ts);
 * an entry made with forms() takes the plural forms the language needs
 * (src/i18n/format.ts). Where each feature can be seen is in
 * src/components/Home.astro, next to the code that proves it.
 */
import { forms } from '../format.ts';

export default {
  "seoTitle": "Render MusicXML in the browser",
  "description": "OSMD is the open-source TypeScript library that renders MusicXML as sheet music in the browser and in Node.js. Free under BSD-3, maintained in Vienna since 2016.",
  "kicker": "Open source · MusicXML · TypeScript",
  "h1": "Sheet music for your web app, straight from MusicXML.",
  "lead": "OpenSheetMusicDisplay (OSMD) renders MusicXML in the browser and in Node.js. It's free under BSD-3, built on VexFlow, and we have maintained it in Vienna since 2016. The score on this page is OSMD, running live: zoom it and turn it into Braille for free, or press Play to hear OSMD Extended, the build our sponsors get.",
  "ctaStart": "Get started",
  "ctaDemos": "See the demos",
  "caption": "Muzio Clementi, Sonatina in C major, Op. 36 No. 1, first movement.",
  "hero": {
    "version": "Version {version}, released {date}",
    "star": "Star on GitHub",
    "stars": forms({ "one": "{count} star", "other": "{count} stars" })
  },
  "stats": {
    "npm": "npm downloads, last 30 days",
    "stars": "stars on GitHub",
    "contributors": "contributors",
    "sponsors": "sponsors on GitHub",
    "version": "current version",
    "released": "released {date}"
  },
  "trusted": {
    // A translation may say "trust", never "use" or "adopt": the row holds projects that are in it
    // as clients or sponsors, not only projects that render with OSMD.
    "h2": "Trusted by",
    "own": "Our own projects"
  },
  "start": {
    "kicker": "Get started",
    "h2": "Your first score in seven lines.",
    "text": "Install from npm, point OSMD at a container and a MusicXML file, render. It works with React, Vue, Angular, Svelte or no framework at all, and it ships its own TypeScript types.",
    "guide": "Read the guide",
    "api": "API reference",
    "terminal": "terminal"
  },
  "free": {
    "kicker": "Free and open source",
    "h2": "Ten years of engraving edge cases, yours for free.",
    "text": "Everything in this list is in the npm package, under BSD-3. Each card links to a place where you can see it working today.",
    "items": {
      "render": {
        "title": "MusicXML to sheet music",
        "text": "Load .musicxml or compressed .mxl and get SVG that reflows to the width it has. In the browser, or headless in Node.js for previews and print.",
        "link": "The score at the top of this page"
      },
      "braille": {
        "title": "Music Braille",
        "text": "Turn the same file into Music Braille for blind and visually impaired readers. Public OSMD has done it since version 2.1.1.",
        "link": "Press Braille on the score above"
      },
      "transpose": {
        "title": "Transposing by interval",
        "text": "Transpose by semitones, or by interval so the spelling follows the new key: down a whole step, an A♯ in C major becomes a G♯, not an A♭.",
        "link": "Try it in the public demo"
      },
      "pedals": {
        "title": "Pedal marks",
        "text": "Ped. signs, pedal lines and both together, continued across system breaks and kept clear of beams below the staff.",
        "link": "Pick “OSMD Function Test - Pedals” in the public demo"
      },
      "wavy": {
        "title": "Wavy lines",
        "text": "Trill lines that start at the main note, not at a grace note before it, and run on across system breaks.",
        "link": "Pick “OSMD Function Test - Ornaments” in the public demo"
      },
      "cursor": {
        "title": "Cursor and colors",
        "text": "Step through the score note by note, and color notes, stems and noteheads from your code or from the file.",
        "link": "Show and Next under “Cursor controls” in the public demo"
      }
    }
  },
  "sponsor": {
    "kicker": "For sponsors",
    "h2": "Sponsors keep OSMD alive, and get more of it.",
    "text": "OSMD is free because companies and developers sponsor it. Sponsors get OSMD Extended, our build with the features below, and support from the people who write the code. Companies can take a company license, billed yearly, with an invoice.",
    "cta": "Sponsor tiers and the company license",
    "items": {
      "playback": {
        "title": "Playback",
        "text": "Play, pause, tempo, metronome, loops and a mixer with a volume for each part, with the cursor following the music. Press Play above to hear it."
      },
      "export": {
        "title": "Audio export",
        "text": "Save a score as WAV or MP3, rendered in the browser with the same sounds the player uses."
      },
      "jianpu": {
        "title": "Jianpu",
        "text": "Numbered notation for readers in China and across Asia, in its own build of OSMD Extended."
      },
      "annotations": {
        "title": "Annotations (early access)",
        "text": "Comments and symbols on the score, in layers you save and load as files. Each one stays on its beat when the layout changes."
      },
      "native": {
        "title": "OSMD Native",
        "text": "OSMD in React Native, iOS (Swift) and Android (Kotlin) apps."
      }
    }
  },
  "showcase": {
    "kicker": "Built with OSMD",
    "h2": "What people build with it.",
    "all": "All projects",
    "noteBefore": "Built something with OSMD?",
    "noteLink": "Add it with a pull request",
    "noteAfter": ": we review it, test it and send you suggestions before it goes live."
  },
  "wall": {
    "kicker": "Sponsors",
    "h2": "The sponsors who keep OSMD going.",
    "label": "Sponsors with a logo",
    "link": "All sponsors"
  },
  "custom": {
    "kicker": "Custom development",
    "h2": "Need OSMD to do more? We maintain it.",
    "text": "We know where OSMD's limits are and how to move them. Companies hire us for custom features, integrations, performance work, mobile apps, playback, and practice feedback that checks what a musician plays against the score.",
    "cta": "Tell us about your project"
  },
  "community": {
    "kicker": "Community",
    "h2": "Questions, answers, and what's next.",
    "discord": {
      "title": "Discord",
      "text": "Ask the team and other developers, share what you build, hear about releases first."
    },
    "github": {
      "title": "GitHub",
      "text": "Report a score that renders wrong, read the code, send a pull request."
    },
    "contribute": {
      "title": "Contribute",
      "text": "Add your project to the showcase, translate this site, or fix an issue."
    },
    "updates": {
      "h3": "Recent updates",
      "all": "All posts"
    }
  },
  "compare": {
    "kicker": "How OSMD compares",
    "h2": "OSMD, VexFlow, Verovio, alphaTab, abcjs.",
    "link": "Full comparison with sources",
    "text": "Five open-source libraries draw sheet music in a browser, each built for a different job. Here is where they differ most; the full comparison links every cell to the project's own docs.",
    "caption": "OSMD compared with VexFlow, Verovio, alphaTab and abcjs, short version",
    "rows": {
      "input": "Reads MusicXML",
      "layout": "Lays out a whole score from a file",
      "playback": "Audio playback with a cursor",
      "braille": "Music Braille",
      "license": "License"
    }
  }
};
