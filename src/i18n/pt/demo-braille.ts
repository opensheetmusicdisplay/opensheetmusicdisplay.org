/** The Music Braille demo in português (Brasil) (original: src/i18n/en/demo-braille.ts). AI draft, native review pending. */
import type en from '../en/demo-braille';

export default {
  "title": "Demo de musicografia braille",
  "seoTitle": "Demo de musicografia braille",
  "description": "Qualquer arquivo MusicXML em musicografia braille, com a partitura impressa acima e uma tabela que explica cada sinal braille. Grátis no OpenSheetMusicDisplay público.",
  "heading": "Demo de musicografia braille",
  "demoLabel": "Demo de musicografia braille",
  "intro": [
    "Qualquer arquivo MusicXML em musicografia braille, abaixo da partitura impressa, com uma tabela que explica cada sinal braille em palavras. Grátis no OSMD público."
  ],
  "notes": [
    "As opções de braille ficam nas configurações da demo, em <em>Musicografia braille</em>: partitura impressa visível ou não, letra em braille, modo fac-símile, compasso sobre compasso para música de teclado, partituras de conjunto com abreviações dos instrumentos.",
    "Carregue o seu próprio MusicXML com <em>Abrir arquivo…</em>.",
    "O <a href=\"{guide}\">guia do usuário de musicografia braille</a> explica os formatos e para quem eles servem."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '4f121988b3c3';
