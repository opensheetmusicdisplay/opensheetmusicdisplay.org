/**
 * The frame of a showcase entry's page (/showcase/<slug>/, src/components/pages/ShowcaseEntry.astro),
 * in English: the facts' labels and values, the button, the note for makers. The entry's own words
 * (tagline, the screenshot's description, the text) are its Markdown file,
 * src/content/showcase/<slug>.md, translated as src/content/showcase/<lang>/<slug>.md. Each language
 * has the same file under src/i18n/<lang>/showcase-entry.ts (rules: src/i18n/README.md).
 * {name} is the project's name; in "outdated", {pr} and {email} become links (the words of the
 * first are "pr", the address is the second). Platform names (iOS, Android) are names: keep them.
 */
export default {
  "title": "{name}, built with OSMD",
  "facts": {
    "maker": "Made by",
    "country": "From",
    "platforms": "Runs on",
    "uses": "Uses OSMD for",
    "source": "Source",
    "added": "Listed since"
  },
  "source": {
    "open": "Open source",
    "public": "Public, no licence",
    "closed": "Closed source"
  },
  "platforms": {
    "web": "web",
    "ios": "ios",
    "android": "android",
    "desktop": "desktop",
    "node": "node"
  },
  "uses": {
    "rendering": "rendering",
    "cursor": "cursor",
    "coloring": "coloring",
    "transposition": "transposition",
    "braille": "braille",
    "headless": "headless",
    "playback": "playback",
    "jianpu": "jianpu",
    "native": "native",
    "annotations": "annotations"
  },
  "visit": "Visit {name}",
  "outdated": "Is this your project and something is out of date? {pr} or write to {email}.",
  "pr": "Send a pull request"
};
