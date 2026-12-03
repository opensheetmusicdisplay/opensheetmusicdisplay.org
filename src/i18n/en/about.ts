/**
 * The about page (/about/), in English. Each language has the same file under
 * src/i18n/<lang>/about.ts (rules: src/i18n/README.md). Links live in
 * src/components/pages/About.astro. {contributors} is filled in at build time
 * from src/data/stats.ts: keep it as it is.
 *
 * Sources for every fact are listed next to them in About.astro.
 */
export default {
  "title": "About",
  "seoTitle": "About OSMD: team, history, licenses",
  "description": "Who makes OpenSheetMusicDisplay: PhonicScore in Vienna, building sheet music software since 2012 and OSMD since 2016. The team, netidee funding, licenses, contact.",
  "kicker": "About",
  "h1": "We make OSMD in Vienna.",
  "lead": "OpenSheetMusicDisplay is made by PhonicScore GmbH, a small music software company. We built our first sheet music reader in 2012 and started OSMD in 2016, so that the next person building a sheet music app doesn't have to write a MusicXML renderer from scratch.",
  "toc": {
    "label": "On this page",
    "team": "Team",
    "history": "History",
    "netidee": "netidee",
    "licenses": "Licenses",
    "contact": "Contact"
  },
  "team": {
    "h2": "Who makes it",
    "text": "We're based in Vienna, and PhonicScore's team works from Austria, India and the USA. Four of us you're likely to meet:",
    "people": {
      "simon": {
        "name": "Simon Schmid",
        "role": "Lead developer and developer support, with most of OSMD's commits."
      },
      "thomas": {
        "name": "Thomas Buchstätter",
        "role": "CEO of PhonicScore. The person to talk to about sponsoring OSMD or custom development."
      },
      "paul": {
        "name": "Paul Deny",
        "role": "Builds OSMD Native: libraries for React Native, iOS (Swift) and Android (Kotlin and Compose), part of what sponsors get."
      },
      "justin": {
        "name": "Justin Litten",
        "role": "Works on listening for OSMD, coming soon: it hears what you play and compares it with the sheet music you already have."
      }
    },
    "github": "GitHub profile",
    "contributors": "Plus everyone who has contributed code on GitHub: {contributors} so far.",
    "contributorsLink": "See all contributors"
  },
  "history": {
    "h2": "History",
    "items": [
      { "year": "2012", "text": "PhonicScore is founded in Vienna and builds its first sheet music reader." },
      { "year": "2016", "text": "We start OpenSheetMusicDisplay on GitHub, with funding from netidee. Matthias Uiberacker designs its architecture. It draws the notes with VexFlow, which OSMD still ships as patched VexFlow 1.2.93." },
      { "year": "2019", "text": "netidee funds the OSMD audio player: playback with a cursor that follows the music." },
      { "year": "2020", "text": "OSMD joins GitHub Sponsors in December. Sponsors get early access to the audio player." },
      { "year": "2021", "text": "OSMD for WordPress goes live on WordPress.org: sheet music in a WordPress page without writing code." },
      { "year": "2025", "text": "netidee funds OSMD Braille, to make sheet music in the browser readable for blind and visually impaired musicians." },
      { "year": "2026", "text": "Music Braille output ships in public OSMD in July, free under BSD-3 like the rest of the library." }
    ]
  },
  "netidee": {
    "h2": "Funding from netidee",
    "text": "netidee, the funding program of the Internet Foundation Austria, funds projects that strengthen the open internet in Austria. It paid for the start of OSMD in 2016, for the audio player in its 2019 call and for OSMD Braille in its 2025 call. Without that first grant, OSMD would be a much smaller project today.",
    "post": "Our post on the OSMD Braille grant",
    "audioPlayer": "The audio player project at netidee (German)",
    "braille": "The OSMD Braille project at netidee (German)"
  },
  "licenses": {
    "h2": "Licenses",
    "lead": "The short version: OSMD is free for any use, commercial and closed-source included. OSMD Extended, the sponsors' build, is not open source. The details:",
    "osmd": {
      "h3": "OpenSheetMusicDisplay: BSD-3-Clause",
      "text": "Copyright PhonicScore. You may use, change and ship OSMD in any product. Keep the copyright notice and the license text with the source, reproduce them in the documentation of a binary you distribute, and don't use our name to promote your product without asking us first.",
      "link": "The license file"
    },
    "vexflow": {
      "h3": "VexFlow: MIT",
      "text": "OSMD draws its notes with patched VexFlow 1.2.93. VexFlow is MIT-licensed; our patches are in the OSMD repository.",
      "link": "VexFlow's license",
      "patches": "Our patches"
    },
    "extended": {
      "h3": "OSMD Extended: for sponsors",
      "text": "OSMD Extended is public OSMD plus PhonicScore's additions for sponsors, such as the audio player. It is not open source. Sponsors use it under the terms in the license file of the sponsors' repository, and its source may not be passed on. The terms for shipping OSMD Extended in a commercial product are agreed with us: write to support@opensheetmusicdisplay.org. The parts that come from public OSMD stay under BSD-3. The live score on this site runs that build.",
      "link": "What sponsors get"
    },
    "sounds": {
      "h3": "Instrument sounds",
      "text": "The live score's samples come from midi-js-soundfonts by Benjamin Gleitzman: the piano and the metronome from Musyng Kite (CC BY-SA 3.0), the percussion from FluidR3_GM by Frank Wen (CC BY 3.0).",
      "link": "Sources and licenses of the sound files"
    },
    "fonts": {
      "h3": "Fonts",
      "text": "Poppins for headings, Inter for text and Anonymous Pro for code, all under the SIL Open Font License 1.1 and served from this site.",
      "link": "The SIL Open Font License"
    },
    "sponsorAccess": "Looking for your OSMD Extended access as a sponsor? It comes through GitHub:",
    "sponsorAccessLink": "how sponsoring works"
  },
  "contact": {
    "h2": "Contact",
    "items": {
      "usage": { "label": "A question about using OSMD", "text": "Ask on Discord or in GitHub Discussions, where the next person finds the answer too." },
      "bug": { "label": "A score that renders wrong", "text": "Open a GitHub issue and attach the MusicXML file." },
      "business": { "label": "Sponsoring, licenses, custom development, press", "text": "Write to us, or use the form for custom development." }
    },
    "discord": "Discord",
    "discussions": "GitHub Discussions",
    "issues": "Open an issue",
    "form": "The custom development form",
    "company": "PhonicScore GmbH, Vienna.",
    "imprint": "Company details in the imprint"
  }
};
