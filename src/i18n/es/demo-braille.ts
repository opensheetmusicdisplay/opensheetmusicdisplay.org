/** The Music Braille demo in español (original: src/i18n/en/demo-braille.ts). AI draft, native review pending. */
import type en from '../en/demo-braille';

export default {
  "title": "Demo de musicografía braille",
  "seoTitle": "Demo de braille: de MusicXML a braille",
  "description": "Cualquier archivo MusicXML como musicografía braille, con la partitura impresa encima y una tabla que explica cada signo. Gratis en el OpenSheetMusicDisplay público.",
  "heading": "Demo de musicografía braille",
  "demoLabel": "Demo de musicografía braille",
  "intro": [
    "Cualquier archivo MusicXML como musicografía braille, debajo de la partitura impresa, con una tabla que explica con palabras cada signo braille. Gratis en el OSMD público."
  ],
  "notes": [
    "Las opciones de braille están en los ajustes de la demo, en <em>Musicografía braille</em>: la partitura impresa visible u oculta, letra en braille, modo facsímil, compás sobre compás para música de teclado y partituras de conjunto con abreviaturas de instrumentos.",
    "Carga tu propio MusicXML con <em>Abrir archivo…</em>.",
    "La <a href=\"{guide}\">guía de usuario de la musicografía braille</a> explica los formatos y para quién son."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '4f121988b3c3';
