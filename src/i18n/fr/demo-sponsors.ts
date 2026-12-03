/** The sponsors demo in français (original: src/i18n/en/demo-sponsors.ts). AI draft, native review pending. */
import type en from '../en/demo-sponsors';

export default {
  "title": "Démo des sponsors",
  "seoTitle": "Démo OSMD Extended : lecture et export",
  "description": "OSMD Extended, la version d’OpenSheetMusicDisplay pour les sponsors, en direct : MusicXML avec lecture, tempo, métronome, mixeur, boucles, décompte et export WAV ou MP3.",
  "heading": "Démo des sponsors",
  "demoLabel": "Démo des sponsors : OSMD Extended avec lecture",
  "intro": [
    "OSMD Extended, la version que reçoivent nos sponsors, avec les commandes de la page de test sur laquelle nous le développons. Appuyez sur <em>Lecture</em>, puis sur le bouton rond de lecture, pour l’entendre.",
    "La lecture, l’export WAV et MP3 et les annotations (accès anticipé) sont dans OSMD Extended ; le reste est gratuit dans OSMD public."
  ],
  "notes": [
    "<em>Lecture</em> ouvre le lecteur : le tempo, le métronome et le volume de chaque instrument.",
    "Le décompte, les boucles et l’export WAV et MP3 se trouvent dans les réglages à côté de la partition (au-dessus sur un téléphone). Les réglages de nuances de la lecture s’affichent avec <code>dynamics=1</code> dans l’adresse.",
    "Chargez votre propre MusicXML avec <em>Ouvrir un fichier…</em>, ou déposez le fichier sur la démo."
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '5d05d749b24b';
