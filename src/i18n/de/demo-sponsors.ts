/** The sponsors demo in Deutsch (original: src/i18n/en/demo-sponsors.ts). AI draft, native review pending. */
import type en from '../en/demo-sponsors';

export default {
  "title": "Sponsoren-Demo",
  "seoTitle": "OSMD Extended: Wiedergabe und Export",
  "description": "OSMD Extended, der Sponsoren-Build von OpenSheetMusicDisplay, live: MusicXML mit Wiedergabe, Tempo, Metronom, Mischpult, Schleifen, Einzähler, WAV- und MP3-Export.",
  "heading": "Sponsoren-Demo",
  "demoLabel": "Sponsoren-Demo: OSMD Extended mit Wiedergabe",
  "intro": [
    "OSMD Extended, die Version, die unsere Sponsor:innen bekommen, mit den Bedienelementen der Testseite, mit der wir es entwickeln. Drück auf <em>Wiedergabe</em> und dann auf den runden Play-Knopf, um es zu hören.",
    "Wiedergabe, Export als WAV und MP3 und Annotationen (Vorabversion) gehören zu OSMD Extended; der Rest ist im öffentlichen OSMD kostenlos."
  ],
  "notes": [
    "<em>Wiedergabe</em> öffnet den Player: Tempo, Metronom und die Lautstärke jedes Instruments.",
    "Einzähler, Schleifen sowie Export als WAV und MP3 findest du in den Einstellungen neben der Partitur (auf dem Handy darüber). Die Einstellungen zur Dynamik bei der Wiedergabe erscheinen mit <code>dynamics=1</code> in der Adresse.",
    "Lade dein eigenes MusicXML mit <em>Datei öffnen…</em>, oder zieh die Datei auf die Demo."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '5d05d749b24b';
