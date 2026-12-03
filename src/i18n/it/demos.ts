/** The demos overview in italiano (original: src/i18n/en/demos.ts). AI draft, native review pending. */
import type en from '../en/demos';

export default {
  "title": "Demo",
  "seoTitle": "Demo: spartiti MusicXML, audio e braille",
  "description": "Demo dal vivo di OpenSheetMusicDisplay: la libreria pubblica, OSMD Extended con riproduzione ed export audio, la notazione numerica jianpu e la notazione braille.",
  "kicker": "Demo",
  "h1": "Provalo prima di installarlo.",
  "lead": "Ogni demo esegue OSMD nel tuo browser su file MusicXML reali. Vuoi aprire un tuo file senza scrivere codice? Per questo c’è {tools}.",
  "caption": "Muzio Clementi, Sonatina in do maggiore, op. 36 n. 1.",
  "listH2": "Quattro demo",
  "listLead": "<strong>Gratis</strong> è l’OSMD pubblico. <strong>OSMD Extended</strong> è la versione che ricevono i nostri sponsor: {sponsor}.",
  "sponsorLink": "come ottenerla",
  "free": "Gratis",
  "githubPages": "(GitHub Pages)",
  "extendedLabel": "OSMD Extended: ",
  "freeLabel": "Gratis: ",
  "demos": {
    "public": {
      "title": "Demo pubblica",
      "text": "L’OSMD pubblico così com’è su npm.",
      "free": "esempi o un tuo file, zoom, formati di pagina, modalità scura, cursore, trasporto (anche per intervallo), esportazione PDF, notazione musicale braille, riquadri di debug."
    },
    "sponsors": {
      "title": "Demo per gli sponsor",
      "text": "Tutto ciò che OSMD Extended aggiunge alla demo pubblica. Questa si può ascoltare.",
      "extended": "riproduzione con tempo, metronomo, mixer, conteggio iniziale, loop e dinamiche; esportazione WAV e MP3; annotazioni (accesso anticipato).",
      "free": "tutto ciò che c’è nella demo pubblica."
    },
    "jianpu": {
      "title": "Demo jianpu",
      "text": "La demo per gli sponsor con un selettore tra la notazione numerica jianpu e la notazione su pentagramma.",
      "extended": "jianpu, con riproduzione."
    },
    "braille": {
      "title": "Demo di notazione musicale braille",
      "text": "Qualsiasi file MusicXML in notazione musicale braille, con una tabella che spiega ogni segno.",
      "free": "notazione musicale braille con testo cantato e formati facsimile, battuta su battuta ed ensemble."
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'be5805fc05b9';
