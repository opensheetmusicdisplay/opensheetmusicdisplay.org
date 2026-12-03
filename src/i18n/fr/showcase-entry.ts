/** The frame of a showcase entry's page in français (original: src/i18n/en/showcase-entry.ts). AI draft, native review pending. */
import type en from '../en/showcase-entry';

export default {
  "title": "{name}, créé avec OSMD",
  "facts": {
    "maker": "Réalisé par",
    "country": "Pays",
    "platforms": "Fonctionne sur",
    "uses": "Utilise OSMD pour",
    "source": "Code source",
    "added": "Dans la vitrine depuis"
  },
  "source": {
    "open": "Open source",
    "public": "Public, sans licence",
    "closed": "Code source fermé"
  },
  "platforms": {
    "web": "web",
    "ios": "iOS",
    "android": "Android",
    "desktop": "ordinateur",
    "node": "Node.js"
  },
  "uses": {
    "rendering": "affichage",
    "cursor": "curseur",
    "coloring": "coloration",
    "transposition": "transposition",
    "braille": "notation musicale braille",
    "headless": "rendu sans navigateur",
    "playback": "lecture",
    "jianpu": "jianpu",
    "native": "OSMD Native",
    "annotations": "annotations"
  },
  "visit": "Visiter {name}",
  "outdated": "C’est votre projet et une information n’est plus à jour ? {pr} ou écrivez à {email}.",
  "pr": "Envoyez une pull request"
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'b4d512740b14';
