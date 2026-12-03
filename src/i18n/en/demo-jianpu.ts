/**
 * The Jianpu demo (/demos/jianpu-demo/), in English: the page's own words around the demo (the
 * controls are in demo.ts). Each language gets the same file under src/i18n/<lang>/demo-jianpu.ts,
 * typed against this one with `satisfies` (rules: src/i18n/README.md). `intro` and `notes` may
 * hold markup: <em> names a control of the demo (use the control's label in your language), <code>
 * stays as it is, {sponsorsDemo} is the sponsors demo's address in the page's language.
 */
export default {
  "title": "Jianpu demo",
  "seoTitle": "Jianpu demo: numbered notation",
  "description": "Jianpu numbered notation drawn from MusicXML by OSMD Extended, the sponsors' build of OpenSheetMusicDisplay, with playback and a switch back to staff notation.",
  "heading": "Jianpu demo",
  "demoLabel": "Jianpu demo: OSMD Extended with Jianpu and playback",
  "intro": [
    "Jianpu, the numbered notation, drawn from the same MusicXML as staff notation. <em>Staff notation</em> in the demo turns one into the other. Press <em>Playback</em>, then the round play button, to hear it.",
    "Jianpu and playback are OSMD Extended, the build our sponsors get."
  ],
  "notes": [
    "The samples named <code>test_jianpu_…</code> are our Jianpu test files.",
    "<em>Playback</em> opens the player: tempo, the metronome and the volume of each instrument.",
    "Everything else matches the <a href=\"{sponsorsDemo}\">sponsors demo</a>: count-in, loops, WAV and MP3 export, PDF, Music Braille."
  ]
};
