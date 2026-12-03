/** The sponsors demo in italiano (original: src/i18n/en/demo-sponsors.ts). AI draft, native review pending. */
import type en from '../en/demo-sponsors';

export default {
  "title": "Demo per gli sponsor",
  "seoTitle": "Demo OSMD Extended: riproduzione, export",
  "description": "OSMD Extended, la versione di OpenSheetMusicDisplay per gli sponsor: MusicXML con riproduzione, tempo, metronomo, mixer, loop, conteggio iniziale ed export WAV o MP3.",
  "heading": "Demo per gli sponsor",
  "demoLabel": "Demo per gli sponsor: OSMD Extended con riproduzione",
  "intro": [
    "OSMD Extended, la versione che ricevono i nostri sponsor, con i controlli della pagina di test su cui lo sviluppiamo. Premi <em>Riproduzione</em>, poi il pulsante rotondo di play, per ascoltarlo.",
    "Riproduzione, esportazione WAV e MP3 e annotazioni (accesso anticipato) sono OSMD Extended; il resto è gratis nell’OSMD pubblico."
  ],
  "notes": [
    "<em>Riproduzione</em> apre il lettore: tempo, metronomo e il volume di ogni strumento.",
    "Conteggio iniziale, loop, esportazione WAV e MP3 si trovano nelle impostazioni accanto allo spartito (sopra, su un telefono). Le impostazioni delle dinamiche di riproduzione compaiono con <code>dynamics=1</code> nell’indirizzo.",
    "Carica un tuo file MusicXML con <em>Apri file…</em>, oppure trascina il file sulla demo."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '5d05d749b24b';
