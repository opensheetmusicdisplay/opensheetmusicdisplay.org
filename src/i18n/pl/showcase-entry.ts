/** The frame of a showcase entry's page in polski (original: src/i18n/en/showcase-entry.ts). AI draft, native review pending. */
import type en from '../en/showcase-entry';

export default {
  "title": "{name}: projekt zbudowany na OSMD",
  "facts": {
    "maker": "Twórca",
    "country": "Kraj",
    "platforms": "Działa na",
    "uses": "Używane funkcje OSMD",
    "source": "Kod źródłowy",
    "added": "Na liście od"
  },
  "source": {
    "open": "Open source",
    "public": "Publiczny, bez licencji",
    "closed": "Zamknięty"
  },
  "platforms": {
    "web": "Web",
    "ios": "iOS",
    "android": "Android",
    "desktop": "Desktop",
    "node": "Node.js"
  },
  "uses": {
    "rendering": "renderowanie",
    "cursor": "kursor",
    "coloring": "kolorowanie",
    "transposition": "transpozycja",
    "braille": "brajlowski zapis nutowy",
    "headless": "tryb headless",
    "playback": "odtwarzanie",
    "jianpu": "jianpu",
    "native": "OSMD Native",
    "annotations": "adnotacje"
  },
  "visit": "Odwiedź {name}",
  "outdated": "To twój projekt i coś jest nieaktualne? {pr} albo napisz na {email}.",
  "pr": "Wyślij pull request"
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'b4d512740b14';
