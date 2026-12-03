/** The Jianpu demo in français (original: src/i18n/en/demo-jianpu.ts). AI draft, native review pending. */
import type en from '../en/demo-jianpu';

export default {
  "title": "Démo jianpu",
  "seoTitle": "Démo jianpu : notation chiffrée",
  "description": "Le jianpu (notation chiffrée) dessiné à partir de MusicXML par OSMD Extended, la version d’OpenSheetMusicDisplay pour les sponsors, avec lecture et retour à la portée.",
  "heading": "Démo jianpu",
  "demoLabel": "Démo jianpu : OSMD Extended avec jianpu et lecture",
  "intro": [
    "Le jianpu, la notation chiffrée, dessiné à partir du même MusicXML que la notation sur portée. <em>Notation sur portée</em> dans la démo passe de l’une à l’autre. Appuyez sur <em>Lecture</em>, puis sur le bouton rond de lecture, pour l’entendre.",
    "Le jianpu et la lecture font partie d’OSMD Extended, la version que reçoivent nos sponsors."
  ],
  "notes": [
    "Les exemples nommés <code>test_jianpu_…</code> sont nos fichiers de test pour le jianpu.",
    "<em>Lecture</em> ouvre le lecteur : le tempo, le métronome et le volume de chaque instrument.",
    "Tout le reste est identique à la <a href=\"{sponsorsDemo}\">démo des sponsors</a> : décompte, boucles, export WAV et MP3, PDF, notation musicale braille."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '82d1690bf86d';
