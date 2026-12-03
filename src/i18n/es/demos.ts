/** The demos overview in español (original: src/i18n/en/demos.ts). AI draft, native review pending. */
import type en from '../en/demos';

export default {
  "title": "Demos",
  "seoTitle": "Demos: dibuja, reproduce y pasa a braille",
  "description": "Demos en vivo de OpenSheetMusicDisplay: la biblioteca pública, OSMD Extended con reproducción y exportación de audio, notación numérica jianpu y musicografía braille.",
  "kicker": "Demos",
  "h1": "Pruébalo antes de instalarlo.",
  "lead": "Cada demo ejecuta OSMD en tu navegador con MusicXML real. ¿Quieres abrir tu propio archivo sin escribir código? Para eso está {tools}.",
  "caption": "Muzio Clementi, Sonatina en do mayor, op. 36 n.º 1.",
  "listH2": "Cuatro demos",
  "listLead": "<strong>Gratis</strong> es el OSMD público. <strong>OSMD Extended</strong> es la versión que reciben nuestros patrocinadores: {sponsor}.",
  "sponsorLink": "cómo conseguirla",
  "free": "Gratis",
  "githubPages": "(GitHub Pages)",
  "extendedLabel": "OSMD Extended: ",
  "freeLabel": "Gratis: ",
  "demos": {
    "public": {
      "title": "Demo pública",
      "text": "El OSMD público, tal como está en npm.",
      "free": "ejemplos o tu propio archivo, zoom, tamaños de página, modo oscuro, cursor, transposición (también por intervalo), exportación a PDF, musicografía braille, cajas de depuración."
    },
    "sponsors": {
      "title": "Demo para patrocinadores",
      "text": "Todo lo que OSMD Extended añade a la demo pública. Esta se puede escuchar.",
      "extended": "reproducción con tempo, metrónomo, mezclador, cuenta previa, bucles y dinámica; exportación a WAV y MP3; anotaciones (acceso anticipado).",
      "free": "todo lo de la demo pública."
    },
    "jianpu": {
      "title": "Demo de jianpu",
      "text": "La demo para patrocinadores con un interruptor entre la notación numérica jianpu y la notación en pentagrama.",
      "extended": "jianpu, con reproducción."
    },
    "braille": {
      "title": "Demo de musicografía braille",
      "text": "Cualquier archivo MusicXML como musicografía braille, con una tabla que explica cada signo.",
      "free": "musicografía braille con letra, formatos facsímil, compás sobre compás y de conjunto."
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'be5805fc05b9';
