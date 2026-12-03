/** The Music Braille demo in Deutsch (original: src/i18n/en/demo-braille.ts). AI draft, native review pending. */
import type en from '../en/demo-braille';

export default {
  "title": "Demo Braille-Notenschrift",
  "seoTitle": "Demo: MusicXML als Braille-Notenschrift",
  "description": "Jede MusicXML-Datei als Braille-Notenschrift, darüber die gedruckte Partitur, dazu eine Tabelle, die jedes Zeichen erklärt. Kostenlos im öffentlichen OSMD.",
  "heading": "Demo Braille-Notenschrift",
  "demoLabel": "Demo Braille-Notenschrift",
  "intro": [
    "Jede MusicXML-Datei als Braille-Notenschrift, unter der gedruckten Partitur, mit einer Tabelle, die jedes Braille-Zeichen in Worten erklärt. Kostenlos im öffentlichen OSMD."
  ],
  "notes": [
    "Die Braille-Optionen findest du in den Einstellungen der Demo, unter <em>Braille-Notenschrift</em>: die gedruckte Partitur an oder aus, Liedtext in Braille, Faksimile-Modus, Takt über Takt für Tasteninstrumente, Ensemble-Partituren mit Instrumentenkürzeln.",
    "Lade dein eigenes MusicXML mit <em>Datei öffnen…</em>.",
    "Die <a href=\"{guide}\">Anleitung zur Braille-Notenschrift</a> (auf Englisch) erklärt die Formate und für wen sie gedacht sind."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '4f121988b3c3';
