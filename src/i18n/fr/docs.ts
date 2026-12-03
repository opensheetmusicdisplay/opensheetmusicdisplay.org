/** The frame of the guides in français (original: src/i18n/en/docs.ts). AI draft, native review pending. */
import type en from '../en/docs';

export default {
  "groups": {
    "start": "Démarrer",
    "frameworks": "Frameworks",
    "guides": "Guides"
  },
  "allGuides": "Tous les guides",
  "navLabel": "Guides",
  "more": "Plus",
  "faq": "Questions des développeurs",
  "api": "Référence de l’API",
  "kicker": "Documentation · OSMD 3.0",
  "before3": "Écrit pour OSMD 3.0, qui n’est pas encore sur npm. Le code marqué « OSMD 3.0 » nécessite la nouvelle version ; le reste fonctionne aussi avec {tested}.",
  "next": "Suivant : "
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'cc7954da9d05';
