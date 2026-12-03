/** The frame of a showcase entry in italiano (original: src/i18n/en/showcase-entry.ts). AI draft, native review pending. */
import type en from '../en/showcase-entry';

export default {
  "title": "{name}, creato con OSMD",
  "facts": {
    "maker": "Realizzato da",
    "country": "Paese",
    "platforms": "Piattaforme",
    "uses": "Usa OSMD per",
    "source": "Codice sorgente",
    "added": "In elenco dal"
  },
  "source": {
    "open": "Open source",
    "public": "Pubblico, senza licenza",
    "closed": "Closed source"
  },
  "platforms": {
    "web": "web",
    "ios": "iOS",
    "android": "Android",
    "desktop": "desktop",
    "node": "Node.js"
  },
  "uses": {
    "rendering": "rendering",
    "cursor": "cursore",
    "coloring": "colorazione",
    "transposition": "trasporto",
    "braille": "notazione musicale braille",
    "headless": "headless",
    "playback": "riproduzione",
    "jianpu": "jianpu",
    "native": "OSMD Native",
    "annotations": "annotazioni"
  },
  "visit": "Visita {name}",
  "outdated": "È il tuo progetto e qualcosa non è aggiornato? {pr} oppure scrivi a {email}.",
  "pr": "Invia una pull request"
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'b4d512740b14';
