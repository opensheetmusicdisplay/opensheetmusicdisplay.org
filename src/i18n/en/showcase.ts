/**
 * The showcase index (/showcase/) and the category labels on showcase cards, in
 * English. Each language gets the same file under src/i18n/<lang>/showcase.ts
 * (rules: src/i18n/README.md). The entries are Markdown, translated as
 * src/content/showcase/<lang>/<slug>.md; a card shows the translated tagline where there is one.
 */
export default {
  "title": "Built with OSMD",
  "seoTitle": "Built with OSMD: apps and sites",
  "description": "Music learning apps, practice tools and other projects that show MusicXML sheet music with OpenSheetMusicDisplay (OSMD). Add yours with a pull request.",
  "kicker": "Showcase",
  "h1": "Built with OSMD.",
  "lead": "Apps and sites that show their sheet music with OSMD. Each one has its own page here: what it does and which parts of OSMD it uses. Projects that sponsor OSMD carry a badge and come first in their category.",
  "categories": {
    "learning": "Learning",
    "practice": "Practice",
    "publishing": "Publishing",
    "composition": "Composition",
    "research": "Research",
    "accessibility": "Accessibility",
    "tools": "Tools"
  },
  "add": {
    "h2": "Add yours with a pull request.",
    "text": "One Markdown file and a screenshot in this site's repository. The build checks the fields, we try your project and answer in the pull request, often with a tip or two from testing it.",
    "steps": [
      "Copy the template file in the showcase folder of the site's repository.",
      "Fill it in and add a screenshot where OSMD's sheet music is visible.",
      "Open the pull request. No GitHub account? Write to us and we file it for you."
    ],
    "cta": "How to submit",
    "repo": "The site's repository"
  }
};
