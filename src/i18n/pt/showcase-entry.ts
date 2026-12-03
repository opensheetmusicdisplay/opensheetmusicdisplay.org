/** The frame of a showcase entry in português (Brasil) (original: src/i18n/en/showcase-entry.ts). AI draft, native review pending. */
import type en from '../en/showcase-entry';

export default {
  "title": "{name}, feito com OSMD",
  "facts": {
    "maker": "Feito por",
    "country": "De",
    "platforms": "Roda em",
    "uses": "Usa o OSMD para",
    "source": "Código-fonte",
    "added": "Na lista desde"
  },
  "source": {
    "open": "Código aberto",
    "public": "Público, sem licença",
    "closed": "Código fechado"
  },
  "platforms": {
    "web": "Web",
    "ios": "iOS",
    "android": "Android",
    "desktop": "Desktop",
    "node": "Node.js"
  },
  "uses": {
    "rendering": "renderização",
    "cursor": "cursor",
    "coloring": "cores",
    "transposition": "transposição",
    "braille": "musicografia braille",
    "headless": "headless",
    "playback": "reprodução",
    "jianpu": "jianpu",
    "native": "OSMD Native",
    "annotations": "anotações"
  },
  "visit": "Visitar {name}",
  "outdated": "Este projeto é seu e algo está desatualizado? {pr} ou escreva para {email}.",
  "pr": "Envie um pull request"
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'b4d512740b14';
