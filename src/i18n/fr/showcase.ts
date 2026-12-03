/** The showcase index and its category labels in français (original: src/i18n/en/showcase.ts). AI draft, native review pending. */
import type en from '../en/showcase';

export default {
  "title": "Créé avec OSMD",
  "seoTitle": "Créé avec OSMD : applications et sites",
  "description": "Apps d’apprentissage musical, outils d’entraînement et autres projets qui affichent du MusicXML avec OpenSheetMusicDisplay (OSMD). Ajoutez le vôtre par pull request.",
  "kicker": "Vitrine",
  "h1": "Créé avec OSMD.",
  "lead": "Des applications et des sites qui affichent leurs partitions avec OSMD. Chacun a sa propre page ici : ce qu’il fait et quelles parties d’OSMD il utilise. Les projets qui sponsorisent OSMD portent un badge et apparaissent en premier dans leur catégorie.",
  "categories": {
    "learning": "Apprentissage",
    "practice": "Entraînement",
    "publishing": "Édition",
    "composition": "Composition",
    "research": "Recherche",
    "accessibility": "Accessibilité",
    "tools": "Outils"
  },
  "add": {
    "h2": "Ajoutez le vôtre par pull request.",
    "text": "Un fichier Markdown et une capture d’écran dans le dépôt de ce site. Le build vérifie les champs, nous essayons votre projet et répondons dans la pull request, souvent avec un conseil ou deux issus de nos tests.",
    "steps": [
      "Dans le dépôt du site, copiez le fichier modèle du dossier showcase.",
      "Remplissez-le et ajoutez une capture d’écran où l’on voit la partition affichée par OSMD.",
      "Ouvrez la pull request. Pas de compte GitHub ? Écrivez-nous et nous la créons pour vous."
    ],
    "cta": "Proposer un projet",
    "repo": "Le dépôt du site"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'fe711d334306';
