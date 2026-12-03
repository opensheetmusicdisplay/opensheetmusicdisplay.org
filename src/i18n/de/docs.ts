/** The frame of the guides in Deutsch (original: src/i18n/en/docs.ts). AI draft, native review pending. */
import type en from '../en/docs';

export default {
  "groups": {
    "start": "Start",
    "frameworks": "Frameworks",
    "guides": "Anleitungen"
  },
  "allGuides": "Alle Anleitungen",
  "navLabel": "Anleitungen",
  "more": "Mehr",
  "faq": "Fragen von Entwickler:innen",
  "api": "API-Referenz",
  "kicker": "Doku · OSMD 3.0",
  "before3": "Geschrieben für OSMD 3.0, das noch nicht auf npm ist. Code mit der Markierung \"OSMD 3.0\" braucht die neue Version; der Rest läuft auch mit {tested}.",
  "next": "Weiter: "
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'cc7954da9d05';
