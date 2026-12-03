/** The showcase index and its category labels in Deutsch (original: src/i18n/en/showcase.ts). AI draft, native review pending. */
import type en from '../en/showcase';

export default {
  "title": "Gebaut mit OSMD",
  "seoTitle": "Gebaut mit OSMD: Apps und Websites",
  "description": "Apps zum Musiklernen, Werkzeuge zum Üben und andere Projekte, die MusicXML-Noten mit OpenSheetMusicDisplay (OSMD) zeigen. Trag deins per Pull Request ein.",
  "kicker": "Showcase",
  "h1": "Gebaut mit OSMD.",
  "lead": "Apps und Websites, die ihre Noten mit OSMD darstellen. Jedes Projekt hat hier eine eigene Seite: was es macht und welche Teile von OSMD es nutzt. Projekte, die OSMD sponsern, tragen ein Badge und stehen in ihrer Kategorie zuerst.",
  "categories": {
    "learning": "Lernen",
    "practice": "Üben",
    "publishing": "Verlagswesen",
    "composition": "Komposition",
    "research": "Forschung",
    "accessibility": "Barrierefreiheit",
    "tools": "Werkzeuge"
  },
  "add": {
    "h2": "Trag deins per Pull Request ein.",
    "text": "Eine Markdown-Datei und ein Screenshot im Repository dieser Website. Der Build prüft die Felder, wir probieren dein Projekt aus und antworten im Pull Request, oft mit ein, zwei Tipps aus dem Test.",
    "steps": [
      "Kopier die Vorlage aus dem Showcase-Ordner im Repository der Website.",
      "Füll sie aus und füg einen Screenshot hinzu, auf dem die Noten von OSMD zu sehen sind.",
      "Öffne den Pull Request. Kein GitHub-Konto? Schreib uns, dann legen wir ihn für dich an."
    ],
    "cta": "So reichst du es ein",
    "repo": "Das Repository der Website"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'fe711d334306';
