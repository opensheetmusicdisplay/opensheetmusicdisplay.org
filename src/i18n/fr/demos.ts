/** The demos overview in français (original: src/i18n/en/demos.ts). AI draft, native review pending. */
import type en from '../en/demos';

export default {
  "title": "Démos",
  "seoTitle": "Démos : MusicXML rendu, joué, en braille",
  "description": "Démos en direct d’OpenSheetMusicDisplay : OSMD public, OSMD Extended avec lecture et export audio, le jianpu (notation chiffrée) et la notation musicale braille.",
  "kicker": "Démos",
  "h1": "Essayez-le avant de l’installer.",
  "lead": "Chaque démo fait tourner OSMD dans votre navigateur sur du vrai MusicXML. Vous voulez ouvrir votre propre fichier sans écrire de code ? C’est à cela que sert {tools}.",
  "caption": "Muzio Clementi, Sonatine en do majeur, op. 36 n° 1.",
  "listH2": "Quatre démos",
  "listLead": "<strong>Gratuit</strong>, c’est OSMD public. <strong>OSMD Extended</strong>, c’est la version que reçoivent nos sponsors : {sponsor}.",
  "sponsorLink": "comment l’obtenir",
  "free": "Gratuit",
  "githubPages": "(GitHub Pages)",
  "extendedLabel": "OSMD Extended : ",
  "freeLabel": "Gratuit : ",
  "demos": {
    "public": {
      "title": "Démo publique",
      "text": "OSMD public, tel qu’il est sur npm.",
      "free": "exemples ou votre propre fichier, zoom, formats de page, mode sombre, curseur, transposition (aussi par intervalle), export PDF, notation musicale braille, cadres de débogage."
    },
    "sponsors": {
      "title": "Démo des sponsors",
      "text": "Tout ce qu’OSMD Extended ajoute, en plus de la démo publique. Celle-ci, vous pouvez l’entendre.",
      "extended": "lecture avec tempo, métronome, mixeur, décompte, boucles et nuances ; export WAV et MP3 ; annotations (accès anticipé).",
      "free": "tout ce que contient la démo publique."
    },
    "jianpu": {
      "title": "Démo jianpu",
      "text": "La démo des sponsors avec un bouton pour passer du jianpu (notation chiffrée) à la notation sur portée.",
      "extended": "jianpu, avec lecture."
    },
    "braille": {
      "title": "Démo de notation musicale braille",
      "text": "N’importe quel fichier MusicXML en notation musicale braille, avec un tableau qui explique chaque signe.",
      "free": "notation musicale braille avec paroles, formats fac-similé, mesure sur mesure et ensemble."
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'be5805fc05b9';
