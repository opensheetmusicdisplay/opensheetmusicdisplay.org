/**
 * The Music Braille demo (/demos/braille/), in English: the page's own words around the demo (the
 * controls are in demo.ts). Each language gets the same file under src/i18n/<lang>/demo-braille.ts,
 * typed against this one with `satisfies` (rules: src/i18n/README.md). `intro` and `notes` may
 * hold markup: <em> names a control of the demo (use the control's label in your language), {guide}
 * is the address of the Music Braille user guide (English, on GitHub).
 */
export default {
  "title": "Music Braille demo",
  "seoTitle": "Music Braille demo: MusicXML to braille",
  "description": "Any MusicXML file as Music Braille, with the printed score above and a table that explains every braille sign. Free in public OpenSheetMusicDisplay.",
  "heading": "Music Braille demo",
  "demoLabel": "Music Braille demo",
  "intro": [
    "Any MusicXML file as Music Braille, under the printed score, with a table that explains every braille sign in words. Free in public OSMD."
  ],
  "notes": [
    "The braille options sit in the demo's settings, under <em>Music Braille</em>: the printed score on or off, braille lyrics, facsimile mode, bar-over-bar for keyboard music, ensemble scores with instrument abbreviations.",
    "Load your own MusicXML with <em>Open file…</em>.",
    "The <a href=\"{guide}\">Music Braille user guide</a> explains the formats and who they are for."
  ]
};
