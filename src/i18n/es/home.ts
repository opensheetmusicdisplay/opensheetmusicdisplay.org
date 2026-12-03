/** The home page in español (original: src/i18n/en/home.ts). AI draft, native review pending. */
import type en from '../en/home';

export default {
  "seoTitle": "Partituras MusicXML en el navegador",
  "description": "OSMD es la biblioteca de código abierto en TypeScript que convierte MusicXML en partituras en el navegador y en Node.js. Gratis bajo BSD-3, mantenida en Viena desde 2016.",
  "kicker": "Código abierto · MusicXML · TypeScript",
  "h1": "Partituras para tu app web, directamente desde MusicXML.",
  "lead": "OpenSheetMusicDisplay (OSMD) dibuja MusicXML en el navegador y en Node.js. Es gratis con licencia BSD-3, está construido sobre VexFlow y lo mantenemos en Viena desde 2016. La partitura de esta página es OSMD funcionando en vivo: acércala o aléjala y pásala a braille gratis, o pulsa Reproducir para escuchar OSMD Extended, la versión que reciben nuestros patrocinadores.",
  "ctaStart": "Empezar",
  "ctaDemos": "Ver las demos",
  "caption": "Muzio Clementi, Sonatina en do mayor, op. 36 n.º 1, primer movimiento.",
  "hero": {
    "version": "Versión {version}, publicada el {date}",
    "star": "Dar una estrella en GitHub",
    "stars": { "one": "{count} estrella", "other": "{count} estrellas" }
  },
  "stats": {
    "npm": "descargas de npm, últimos 30 días",
    "stars": "estrellas en GitHub",
    "contributors": "colaboradores",
    "sponsors": "patrocinadores en GitHub",
    "version": "versión actual",
    "released": "publicada el {date}"
  },
  "trusted": {
    "h2": "Confían en OSMD",
    "own": "Nuestros propios proyectos"
  },
  "start": {
    "kicker": "Empezar",
    "h2": "Tu primera partitura en siete líneas.",
    "text": "Instálalo desde npm, indica a OSMD un contenedor y un archivo MusicXML, y dibuja. Funciona con React, Vue, Angular, Svelte o sin framework, e incluye sus propios tipos de TypeScript.",
    "guide": "Leer la guía",
    "api": "Referencia de la API",
    "terminal": "terminal"
  },
  "free": {
    "kicker": "Gratis y de código abierto",
    "h2": "Diez años de casos especiales de grabado musical, gratis para ti.",
    "text": "Todo lo de esta lista está en el paquete de npm, con licencia BSD-3. Cada tarjeta enlaza a un lugar donde ya puedes verlo funcionar.",
    "items": {
      "render": {
        "title": "De MusicXML a partitura",
        "text": "Carga .musicxml o .mxl comprimido y obtén un SVG que se adapta al ancho disponible. En el navegador, o sin navegador en Node.js para vistas previas e impresión.",
        "link": "La partitura al principio de esta página"
      },
      "braille": {
        "title": "Musicografía braille",
        "text": "Convierte el mismo archivo en musicografía braille para personas ciegas o con baja visión. El OSMD público lo hace desde la versión 2.1.1.",
        "link": "Pulsa Braille en la partitura de arriba"
      },
      "transpose": {
        "title": "Transportar por intervalo",
        "text": "Transporta por semitonos, o por intervalo para que la escritura siga la nueva tonalidad: un tono más abajo, un la♯ en do mayor se convierte en sol♯, no en la♭.",
        "link": "Pruébalo en la demo pública"
      },
      "pedals": {
        "title": "Marcas de pedal",
        "text": "Signos Ped., líneas de pedal y ambos juntos, que continúan tras los saltos de sistema y no chocan con las barras de unión bajo el pentagrama.",
        "link": "Elige “OSMD Function Test - Pedals” en la demo pública"
      },
      "wavy": {
        "title": "Líneas onduladas",
        "text": "Líneas de trino que empiezan en la nota principal, no en una nota de adorno anterior, y continúan tras los saltos de sistema.",
        "link": "Elige “OSMD Function Test - Ornaments” en la demo pública"
      },
      "cursor": {
        "title": "Cursor y colores",
        "text": "Recorre la partitura nota por nota y colorea notas, plicas y cabezas de nota desde tu código o desde el archivo.",
        "link": "Show y Next en “Cursor controls” de la demo pública"
      }
    }
  },
  "sponsor": {
    "kicker": "Para patrocinadores",
    "h2": "Los patrocinadores mantienen vivo OSMD y reciben más de él.",
    "text": "OSMD es gratis porque empresas y desarrolladores lo patrocinan. Los patrocinadores reciben OSMD Extended, nuestra versión con las funciones de abajo, además de soporte de quienes escriben el código. Las empresas pueden optar por una licencia de empresa, que se cobra una vez al año, con factura.",
    "cta": "Niveles de patrocinio y licencia de empresa",
    "items": {
      "playback": {
        "title": "Reproducción",
        "text": "Reproducir, pausar, tempo, metrónomo, bucles y un mezclador con un volumen para cada parte, con el cursor siguiendo la música. Pulsa Reproducir arriba para escucharlo."
      },
      "export": {
        "title": "Exportar audio",
        "text": "Guarda una partitura como WAV o MP3, generada en el navegador con los mismos sonidos que usa el reproductor."
      },
      "jianpu": {
        "title": "Jianpu",
        "text": "Notación numérica para lectores de China y de toda Asia, en una versión propia de OSMD Extended."
      },
      "annotations": {
        "title": "Anotaciones (acceso anticipado)",
        "text": "Comentarios y símbolos sobre la partitura, en capas que guardas y cargas como archivos. Cada uno sigue anclado a su tiempo del compás cuando cambia la maquetación."
      },
      "native": {
        "title": "OSMD Native",
        "text": "OSMD en apps con React Native, iOS (Swift) y Android (Kotlin)."
      }
    }
  },
  "showcase": {
    "kicker": "Hecho con OSMD",
    "h2": "Lo que se construye con OSMD.",
    "all": "Todos los proyectos",
    "noteBefore": "¿Construiste algo con OSMD?",
    "noteLink": "Añádelo con un pull request",
    "noteAfter": ": lo revisamos, lo probamos y te enviamos sugerencias antes de publicarlo."
  },
  "wall": {
    "kicker": "Patrocinadores",
    "h2": "Los patrocinadores que mantienen vivo OSMD.",
    "label": "Patrocinadores con logo",
    "link": "Todos los patrocinadores"
  },
  "custom": {
    "kicker": "Desarrollo a medida",
    "h2": "¿Necesitas que OSMD haga más? Nosotros lo mantenemos.",
    "text": "Sabemos dónde están los límites de OSMD y cómo moverlos. Las empresas nos contratan para funciones a medida, integraciones, rendimiento, apps móviles, reproducción y feedback de práctica que compara lo que toca un músico con la partitura.",
    "cta": "Cuéntanos tu proyecto"
  },
  "community": {
    "kicker": "Comunidad",
    "h2": "Preguntas, respuestas y lo que viene.",
    "discord": {
      "title": "Discord",
      "text": "Pregunta al equipo y a otros desarrolladores, comparte lo que construyes y entérate primero de las nuevas versiones."
    },
    "github": {
      "title": "GitHub",
      "text": "Reporta una partitura que se dibuja mal, lee el código, envía un pull request."
    },
    "contribute": {
      "title": "Colaborar",
      "text": "Añade tu proyecto a la página de proyectos, traduce este sitio o resuelve un issue."
    },
    "updates": {
      "h3": "Novedades recientes",
      "all": "Todas las entradas"
    }
  },
  "compare": {
    "kicker": "Comparativa",
    "h2": "OSMD, VexFlow, Verovio, alphaTab, abcjs.",
    "link": "Comparativa completa con fuentes",
    "text": "Cinco bibliotecas de código abierto dibujan partituras en el navegador, cada una pensada para otra tarea. Aquí están las mayores diferencias; la comparativa completa enlaza cada dato con la documentación del proyecto.",
    "caption": "OSMD comparado con VexFlow, Verovio, alphaTab y abcjs, versión corta",
    "rows": {
      "input": "Lee MusicXML",
      "layout": "Maqueta una partitura entera a partir de un archivo",
      "playback": "Reproducción con cursor",
      "braille": "Musicografía braille",
      "license": "Licencia"
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'ffa6ccd109fb';
