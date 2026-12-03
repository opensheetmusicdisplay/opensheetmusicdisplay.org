/** The community page in Deutsch (original: src/i18n/en/community.ts). AI draft, native review pending. */
import type en from '../en/community';

export default {
  "title": "Community",
  "seoTitle": "Community: Discord, GitHub, Showcase",
  "description": "Wo sich trifft, wer mit OpenSheetMusicDisplay baut: Discord für Fragen, GitHub für Issues und Pull Requests, fertige Projekte im Showcase und Übersetzungen der Website.",
  "kicker": "Community",
  "h1": "Wo sich alle treffen, die mit OSMD bauen.",
  "lead": "Eine Frage, ein Stück, das falsch dargestellt wird, ein fertiges Projekt, ein Satz auf dieser Website, den du in deiner Sprache besser sagen würdest: Hier steht, wo was hingehört.",
  "contributors": {
    "one": "{count} Person hat auf GitHub Code zu OSMD beigetragen.",
    "other": "{count} Menschen haben auf GitHub Code zu OSMD beigetragen."
  },
  "stars": {
    "one": "Das Repository hat {count} Stern.",
    "other": "Das Repository hat {count} Sterne."
  },
  "discord": {
    "h2": "Frag auf Discord",
    "text": "Der schnellste Weg zu einer Antwort, von uns oder von jemandem, der dasselbe Problem letzte Woche gelöst hat. Bring den MusicXML-Ausschnitt und die Optionen mit, mit denen du renderst. Sponsor:innen haben einen eigenen Kanal.",
    "cta": "Zum Discord"
  },
  "github": {
    "h2": "Arbeite mit uns auf GitHub",
    "lead": "Die Bibliothek, ihre Issues und ihre Pull Requests liegen in einem öffentlichen Repository.",
    "issues": {
      "title": "Falsch dargestellte Noten melden",
      "text": "Leg ein Issue mit der MusicXML-Datei und einem Screenshot an. Eine echte Datei sagt uns mehr als jede Beschreibung.",
      "cta": "Issue anlegen"
    },
    "discussions": {
      "title": "Öffentlich fragen",
      "text": "In GitHub Discussions gibt es die Kategorie Q&A für Fragen zur Nutzung und „Show and tell“ für das, was du gebaut hast. Antworten dort bleiben für die nächste Person auffindbar.",
      "cta": "Zu den Discussions"
    },
    "firstIssue": {
      "title": "Etwas beheben",
      "text": "Issues mit dem Label „good first issue“ sind klein und gut beschrieben, ein guter Einstieg in den Code. Frag auf Discord, bevor du etwas Großes anfängst, damit wir dir die richtige Stelle zeigen können.",
      "cta": "Good first issues"
    }
  },
  "showcase": {
    "h2": "Zeig, was du gebaut hast",
    "text": "Trag dein Projekt im Showcase ein: eine Markdown-Datei und ein Screenshot in einem Pull Request. Wir probieren dein Projekt aus und antworten im Pull Request.",
    "cta": "So reichst du es ein",
    "browse": "Zum Showcase"
  },
  "translate": {
    "h2": "Übersetze diese Website",
    "text": "Wir übersetzen diese Website in neun Sprachen neben Englisch. Die Übersetzungen haben als KI-Entwürfe begonnen, und jede braucht noch eine muttersprachliche Durchsicht. Wenn eine davon deine Sprache ist, hilft ein Pull Request mit Korrekturen allen, die die Website in dieser Sprache lesen. Die Texte sind einfache TypeScript-Dateien, ein Ordner pro Sprache, mit einer kurzen Anleitung und einem Glossar.",
    "cta": "Zur Übersetzungsanleitung"
  },
  "sponsor": {
    "h2": "OSMD sponsern",
    "text": "Wenn OSMD deiner Firma Zeit spart, finanziert ein Sponsoring seine Pflege. Sponsor:innen bekommen OSMD Extended, den Build mit dem Audio-Player.",
    "cta": "OSMD sponsern"
  },
  "newsletter": {
    "h2": "Newsletter",
    "text": "Eine E-Mail, wenn es ein neues OSMD-Release oder ein neues Projekt im Showcase gibt. Das Anmeldeformular findest du unten auf jeder Seite.",
    "cta": "Zum Anmeldeformular",
    "more": "Weitere Wege, von neuen Releases zu erfahren:",
    "watch": "Auf GitHub: im Repository auf Watch klicken, Custom wählen, dann Releases.",
    "feed": "Im Feedreader: der Releases-Feed.",
    "discord": "Auf Discord, wo wir Neuigkeiten posten."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '71b5b2c5c5d1';
