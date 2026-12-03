/**
 * The sponsors demo (/demos/sponsors-ts-demo/), in English: the page's own words around the demo
 * (the controls are in demo.ts). Each language gets the same file under
 * src/i18n/<lang>/demo-sponsors.ts, typed against this one with `satisfies` (rules:
 * src/i18n/README.md). `intro` and `notes` may hold markup: <em> names a control of the demo
 * (use the control's label in your language), <code> stays as it is.
 */
export default {
  "title": "Sponsors demo",
  "seoTitle": "OSMD Extended demo: playback and export",
  "description": "OSMD Extended, the sponsors' build of OpenSheetMusicDisplay, live: MusicXML with playback, tempo, metronome, mixer, loops, count-in and WAV or MP3 export.",
  "heading": "Sponsors demo",
  "demoLabel": "Sponsors demo: OSMD Extended with playback",
  "intro": [
    "OSMD Extended, the build our sponsors get, with the controls of the test page we develop it with. Press <em>Playback</em>, then the round play button, to hear it.",
    "Playback, WAV and MP3 export and annotations (early access) are OSMD Extended; the rest is free in public OSMD."
  ],
  "notes": [
    "<em>Playback</em> opens the player: tempo, the metronome and the volume of each instrument.",
    "Count-in, loops, WAV and MP3 export sit in the settings next to the score (above it on a phone). The playback dynamics settings show with <code>dynamics=1</code> in the address.",
    "Load your own MusicXML with <em>Open file…</em>, or drop the file on the demo."
  ]
};
