/** The Jianpu demo in Deutsch (original: src/i18n/en/demo-jianpu.ts). AI draft, native review pending. */
import type en from '../en/demo-jianpu';

export default {
  "title": "Jianpu-Demo",
  "seoTitle": "Jianpu-Demo: Ziffernnotation",
  "description": "Jianpu (Ziffernnotation) aus MusicXML, gezeichnet von OSMD Extended, dem Sponsoren-Build von OpenSheetMusicDisplay, mit Wiedergabe und Umschalter zur Notenschrift.",
  "heading": "Jianpu-Demo",
  "demoLabel": "Jianpu-Demo: OSMD Extended mit Jianpu und Wiedergabe",
  "intro": [
    "Jianpu, die Ziffernnotation, aus demselben MusicXML gezeichnet wie die Notenschrift. <em>Notenschrift</em> in der Demo schaltet von der einen zur anderen um. Drück auf <em>Wiedergabe</em> und dann auf den runden Play-Knopf, um es zu hören.",
    "Jianpu und Wiedergabe gehören zu OSMD Extended, der Version, die unsere Sponsor:innen bekommen."
  ],
  "notes": [
    "Die Beispiele mit dem Namen <code>test_jianpu_…</code> sind unsere Jianpu-Testdateien.",
    "<em>Wiedergabe</em> öffnet den Player: Tempo, Metronom und die Lautstärke jedes Instruments.",
    "Alles andere ist wie in der <a href=\"{sponsorsDemo}\">Sponsoren-Demo</a>: Einzähler, Schleifen, Export als WAV und MP3, PDF, Braille-Notenschrift."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '82d1690bf86d';
