/**
 * The demos overview (/demos/), in English. Each language gets the same file under
 * src/i18n/<lang>/demos.ts, typed against this one with `satisfies` (rules: src/i18n/README.md).
 * {tools} becomes a link to musicxml.tools, {sponsor} a link to the sponsor page whose words are
 * `sponsorLink`. `listLead` keeps its <strong>. What each demo can do is backed by the demo builds'
 * own code in the sponsors' repository and the live builds' controls (2026-11-21).
 */
export default {
  "title": "Demos",
  "seoTitle": "Demos: render, play and braille MusicXML",
  "description": "Live OpenSheetMusicDisplay demos: the public library, OSMD Extended with playback and audio export, Jianpu numbered notation and Music Braille.",
  "kicker": "Demos",
  "h1": "Try it before you install it.",
  "lead": "Every demo runs OSMD in your browser on real MusicXML. Want to open your own file without writing code? That is what {tools} is for.",
  "caption": "Muzio Clementi, Sonatina in C major, Op. 36 No. 1.",
  "listH2": "Four demos",
  "listLead": "<strong>Free</strong> is public OSMD. <strong>OSMD Extended</strong> is the build our sponsors get: {sponsor}.",
  "sponsorLink": "how to get it",
  "free": "Free",
  "githubPages": "(GitHub Pages)",
  "extendedLabel": "OSMD Extended: ",
  "freeLabel": "Free: ",
  "demos": {
    "public": {
      "title": "Public demo",
      "text": "Public OSMD as it is on npm.",
      "free": "samples or your own file, zoom, page sizes, dark mode, cursor, transposing (also by interval), PDF export, Music Braille, debug boxes."
    },
    "sponsors": {
      "title": "Sponsors demo",
      "text": "Everything OSMD Extended adds, on top of the public demo. You can hear this one.",
      "extended": "playback with tempo, metronome, mixer, count-in, loops and dynamics; WAV and MP3 export; annotations (early access).",
      "free": "everything in the public demo."
    },
    "jianpu": {
      "title": "Jianpu demo",
      "text": "The sponsors demo with a switch between Jianpu numbered notation and staff notation.",
      "extended": "Jianpu, with playback."
    },
    "braille": {
      "title": "Music Braille demo",
      "text": "Any MusicXML file as Music Braille, with a table that explains every sign.",
      "free": "Music Braille with lyrics, facsimile, bar-over-bar and ensemble formats."
    }
  }
};
