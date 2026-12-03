/**
 * The community page (/community/), in English. Each language gets the same file
 * under src/i18n/<lang>/community.ts (rules: src/i18n/README.md). The numbers
 * are filled in at build time from src/data/stats.ts: `contributors` and `stars`
 * are sentences with {count} in them, in the plural forms the language needs
 * (forms(), src/i18n/format.ts).
 */
import { forms } from '../format.ts';

export default {
  "title": "Community",
  "seoTitle": "Community: Discord, GitHub, showcase",
  "description": "Where OpenSheetMusicDisplay developers meet: Discord for questions, GitHub for issues and pull requests, the showcase for finished projects, and site translations.",
  "kicker": "Community",
  "h1": "Where people who build with OSMD meet.",
  "lead": "A question, a score that renders wrong, a project you finished, a sentence on this site you'd say better in your language: here is where each of them goes.",
  "contributors": forms({
    "one": "{count} person has contributed code to OSMD on GitHub.",
    "other": "{count} people have contributed code to OSMD on GitHub."
  }),
  "stars": forms({
    "one": "The repository has {count} star.",
    "other": "The repository has {count} stars."
  }),
  "discord": {
    "h2": "Ask on Discord",
    "text": "The quickest way to an answer, from us or from someone who solved the same problem last week. Bring the MusicXML snippet and the options you render with. Sponsors have their own channel.",
    "cta": "Join the Discord"
  },
  "github": {
    "h2": "Work with us on GitHub",
    "lead": "The library, its issues and its pull requests live in one public repository.",
    "issues": {
      "title": "Report a score that renders wrong",
      "text": "Open an issue with the MusicXML file and a screenshot. A real file tells us more than any description.",
      "cta": "Open an issue"
    },
    "discussions": {
      "title": "Ask in the open",
      "text": "GitHub Discussions has a Q&A category for usage questions and \"Show and tell\" for what you built. Answers there stay searchable for the next person.",
      "cta": "Go to Discussions"
    },
    "firstIssue": {
      "title": "Fix something",
      "text": "Issues labeled \"good first issue\" are small and well described, a good way into the code. Ask on Discord before you start something big, so we can point you to the right place.",
      "cta": "Good first issues"
    }
  },
  "showcase": {
    "h2": "Show what you built",
    "text": "Add your project to the showcase: one Markdown file and a screenshot in a pull request. We try your project and answer in the pull request.",
    "cta": "How to submit",
    "browse": "See the showcase"
  },
  "translate": {
    "h2": "Translate this site",
    "text": "We are translating this site into nine languages besides English. The translations started as AI drafts and each needs a native speaker's check. If one of them is your language, a pull request with fixes helps every reader who speaks it. The strings are plain TypeScript files, one folder per language, with a short guide and a glossary.",
    "cta": "Read the translation guide"
  },
  "sponsor": {
    "h2": "Sponsor OSMD",
    "text": "If OSMD saves your company time, sponsorship pays for its maintenance. Sponsors get OSMD Extended, the build with the audio player.",
    "cta": "Sponsor OSMD"
  },
  "newsletter": {
    "h2": "Newsletter",
    "text": "An email when there's a new OSMD release or a new project in the showcase. The sign-up form is at the bottom of every page.",
    "cta": "To the sign-up form",
    "more": "Other ways to hear about new releases:",
    "watch": "On GitHub: Watch the repository, choose Custom, then Releases.",
    "feed": "In your feed reader: the releases feed.",
    "discord": "On Discord, where we post news."
  }
};
