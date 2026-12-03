/**
 * The frame of every guide under /docs/ (src/pages/docs/_DocsPage.astro), in English: the guides'
 * navigation, the note while OSMD 3.0 isn't on npm, and the link to the next guide. The guides
 * themselves are Markdown: src/content/docs/<id>.md, translated as src/content/docs/<lang>/<id>.md.
 * Each language has the same file under src/i18n/<lang>/docs.ts (rules: src/i18n/README.md).
 * {tested} is filled in at build time with the OSMD version the code samples last ran against.
 * "OSMD 3.0" is a version name: keep it as it is.
 */
export default {
  "groups": {
    "start": "Start",
    "frameworks": "Frameworks",
    "guides": "Guides"
  },
  "allGuides": "All guides",
  "navLabel": "Guides",
  "more": "More",
  "faq": "Questions developers ask",
  "api": "API reference",
  "kicker": "Docs · OSMD 3.0",
  "before3": "Written for OSMD 3.0, which isn't on npm yet. Code marked \"OSMD 3.0\" needs the new release; the rest runs on {tested} too.",
  "next": "Next: "
};
