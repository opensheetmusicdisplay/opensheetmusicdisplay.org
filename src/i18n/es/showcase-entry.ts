/** The frame of a showcase entry in español (original: src/i18n/en/showcase-entry.ts). AI draft, native review pending. */
import type en from '../en/showcase-entry';

export default {
  "title": "{name}, hecho con OSMD",
  "facts": {
    "maker": "Creado por",
    "country": "País",
    "platforms": "Funciona en",
    "uses": "Usa OSMD para",
    "source": "Código fuente",
    "added": "En la lista desde"
  },
  "source": {
    "open": "Código abierto",
    "public": "Público, sin licencia",
    "closed": "Código cerrado"
  },
  "platforms": {
    "web": "Web",
    "ios": "iOS",
    "android": "Android",
    "desktop": "Escritorio",
    "node": "Node.js"
  },
  "uses": {
    "rendering": "visualización",
    "cursor": "cursor",
    "coloring": "colores",
    "transposition": "transposición",
    "braille": "musicografía braille",
    "headless": "sin navegador",
    "playback": "reproducción",
    "jianpu": "jianpu",
    "native": "OSMD Native",
    "annotations": "anotaciones"
  },
  "visit": "Visitar {name}",
  "outdated": "¿Es tu proyecto y algo está desactualizado? {pr} o escribe a {email}.",
  "pr": "Envía un pull request"
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'b4d512740b14';
