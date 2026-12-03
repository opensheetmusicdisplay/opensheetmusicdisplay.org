/** The frame of a showcase entry's page in Deutsch (original: src/i18n/en/showcase-entry.ts). AI draft, native review pending. */
import type en from '../en/showcase-entry';

export default {
  "title": "{name}, gebaut mit OSMD",
  "facts": {
    "maker": "Von",
    "country": "Aus",
    "platforms": "Läuft auf",
    "uses": "Nutzt OSMD für",
    "source": "Quellcode",
    "added": "Gelistet seit"
  },
  "source": {
    "open": "Open Source",
    "public": "Öffentlich, ohne Lizenz",
    "closed": "Closed Source"
  },
  "platforms": {
    "web": "Web",
    "ios": "iOS",
    "android": "Android",
    "desktop": "Desktop",
    "node": "Node.js"
  },
  "uses": {
    "rendering": "Darstellung",
    "cursor": "Cursor",
    "coloring": "Einfärben",
    "transposition": "Transponieren",
    "braille": "Braille-Notenschrift",
    "headless": "Headless",
    "playback": "Wiedergabe",
    "jianpu": "Jianpu",
    "native": "OSMD Native",
    "annotations": "Annotationen"
  },
  "visit": "{name} besuchen",
  "outdated": "Ist das dein Projekt, und etwas ist veraltet? {pr} oder schreib an {email}.",
  "pr": "Schick einen Pull Request"
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'b4d512740b14';
