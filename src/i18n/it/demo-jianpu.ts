/** The Jianpu demo in italiano (original: src/i18n/en/demo-jianpu.ts). AI draft, native review pending. */
import type en from '../en/demo-jianpu';

export default {
  "title": "Demo jianpu",
  "seoTitle": "Demo jianpu: notazione numerica",
  "description": "Notazione numerica jianpu disegnata da MusicXML con OSMD Extended, la versione di OpenSheetMusicDisplay per gli sponsor, con riproduzione e ritorno al pentagramma.",
  "heading": "Demo jianpu",
  "demoLabel": "Demo jianpu: OSMD Extended con jianpu e riproduzione",
  "intro": [
    "Il jianpu, la notazione numerica, disegnato dallo stesso MusicXML della notazione su pentagramma. <em>Notazione su pentagramma</em> nella demo passa dall’una all’altra. Premi <em>Riproduzione</em>, poi il pulsante rotondo di play, per ascoltarlo.",
    "Jianpu e riproduzione sono OSMD Extended, la versione che ricevono i nostri sponsor."
  ],
  "notes": [
    "Gli esempi che si chiamano <code>test_jianpu_…</code> sono i nostri file di test per il jianpu.",
    "<em>Riproduzione</em> apre il lettore: tempo, metronomo e il volume di ogni strumento.",
    "Tutto il resto è come nella <a href=\"{sponsorsDemo}\">demo per gli sponsor</a>: conteggio iniziale, loop, esportazione WAV e MP3, PDF, notazione musicale braille."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '82d1690bf86d';
