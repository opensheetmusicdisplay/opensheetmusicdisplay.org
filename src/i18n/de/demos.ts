/** The demos overview in Deutsch (original: src/i18n/en/demos.ts). AI draft, native review pending. */
import type en from '../en/demos';

export default {
  "title": "Demos",
  "seoTitle": "Demos: MusicXML setzen, hören, Braille",
  "description": "Live-Demos von OpenSheetMusicDisplay: die öffentliche Bibliothek, OSMD Extended mit Wiedergabe und Audio-Export, Jianpu (Ziffernnotation) und Braille-Notenschrift.",
  "kicker": "Demos",
  "h1": "Probier es aus, bevor du es installierst.",
  "lead": "Jede Demo lässt OSMD in deinem Browser mit echtem MusicXML laufen. Du willst deine eigene Datei öffnen, ohne Code zu schreiben? Dafür gibt es {tools}.",
  "caption": "Muzio Clementi, Sonatine in C-Dur, op. 36 Nr. 1.",
  "listH2": "Vier Demos",
  "listLead": "<strong>Kostenlos</strong> ist das öffentliche OSMD. <strong>OSMD Extended</strong> ist die Version, die unsere Sponsor:innen bekommen: {sponsor}.",
  "sponsorLink": "so bekommst du sie",
  "free": "Kostenlos",
  "githubPages": "(GitHub Pages)",
  "extendedLabel": "OSMD Extended: ",
  "freeLabel": "Kostenlos: ",
  "demos": {
    "public": {
      "title": "Öffentliche Demo",
      "text": "Das öffentliche OSMD, so wie es auf npm liegt.",
      "free": "Beispiele oder deine eigene Datei, Zoom, Seitengrößen, Dark Mode, Cursor, Transponieren (auch nach Intervall), PDF-Export, Braille-Notenschrift, Debug-Rahmen."
    },
    "sponsors": {
      "title": "Sponsoren-Demo",
      "text": "Alles, was OSMD Extended zur öffentlichen Demo hinzufügt. Diese hier kannst du hören.",
      "extended": "Wiedergabe mit Tempo, Metronom, Mischpult, Einzähler, Schleifen und Dynamik; Export als WAV und MP3; Annotationen (Vorabversion).",
      "free": "alles aus der öffentlichen Demo."
    },
    "jianpu": {
      "title": "Jianpu-Demo",
      "text": "Die Sponsoren-Demo mit einem Schalter zwischen Jianpu (Ziffernnotation) und Notenschrift.",
      "extended": "Jianpu, mit Wiedergabe."
    },
    "braille": {
      "title": "Demo Braille-Notenschrift",
      "text": "Jede MusicXML-Datei als Braille-Notenschrift, mit einer Tabelle, die jedes Zeichen erklärt.",
      "free": "Braille-Notenschrift mit Liedtext, Faksimile, Takt-über-Takt und Ensemble-Formaten."
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'be5805fc05b9';
