/** The Music Braille demo in français (original: src/i18n/en/demo-braille.ts). AI draft, native review pending. */
import type en from '../en/demo-braille';

export default {
  "title": "Démo de notation musicale braille",
  "seoTitle": "Démo braille : du MusicXML en braille",
  "description": "N’importe quel fichier MusicXML en notation musicale braille, avec la partition imprimée au-dessus et un tableau qui explique chaque signe. Gratuit dans OSMD public.",
  "heading": "Démo de notation musicale braille",
  "demoLabel": "Démo de notation musicale braille",
  "intro": [
    "N’importe quel fichier MusicXML en notation musicale braille, sous la partition imprimée, avec un tableau qui explique chaque signe braille en toutes lettres. Gratuit dans OSMD public."
  ],
  "notes": [
    "Les options braille se trouvent dans les réglages de la démo, sous <em>Notation musicale braille</em> : partition imprimée affichée ou non, paroles en braille, mode fac-similé, mesure sur mesure pour la musique pour clavier, partitions d’ensemble avec abréviations des instruments.",
    "Chargez votre propre MusicXML avec <em>Ouvrir un fichier…</em>.",
    "Le <a href=\"{guide}\">guide d’utilisation de la notation musicale braille</a> (en anglais) explique les formats et à qui ils s’adressent."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '4f121988b3c3';
