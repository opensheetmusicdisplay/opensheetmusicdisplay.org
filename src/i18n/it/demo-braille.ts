/** The Music Braille demo in italiano (original: src/i18n/en/demo-braille.ts). AI draft, native review pending. */
import type en from '../en/demo-braille';

export default {
  "title": "Demo di notazione braille",
  "seoTitle": "Demo braille: da MusicXML a braille",
  "description": "Qualsiasi file MusicXML in notazione musicale braille, con lo spartito stampato sopra e una tabella che spiega ogni segno. Gratis nell’OpenSheetMusicDisplay pubblico.",
  "heading": "Demo braille",
  "demoLabel": "Demo di notazione musicale braille",
  "intro": [
    "Qualsiasi file MusicXML in notazione musicale braille, sotto lo spartito stampato, con una tabella che spiega a parole ogni segno braille. Gratis nell’OSMD pubblico."
  ],
  "notes": [
    "Le opzioni braille si trovano nelle impostazioni della demo, sotto <em>Notazione musicale braille</em>: lo spartito stampato visibile o nascosto, testo cantato in braille, modalità facsimile, battuta su battuta per la musica per tastiera, partiture d’insieme con le abbreviazioni degli strumenti.",
    "Carica un tuo file MusicXML con <em>Apri file…</em>.",
    "La <a href=\"{guide}\">guida utente della notazione musicale braille</a> (in inglese) spiega i formati e a chi sono destinati."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '4f121988b3c3';
