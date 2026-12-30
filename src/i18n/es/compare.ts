/** The comparison in español (original: src/i18n/en/compare.ts). AI draft, native review pending. */
import type en from '../en/compare';

export default {
  "title": "Cómo se compara OSMD",
  "seoTitle": "OSMD, VexFlow, Verovio, alphaTab o abcjs",
  "description": "OSMD comparado con VexFlow, Verovio, alphaTab y abcjs: formatos, maquetación, reproducción, braille, licencia y cuándo elegir cuál. Cada celda enlaza su fuente.",
  "kicker": "Cómo se compara OSMD",
  "h1": "Cinco bibliotecas dibujan partituras en el navegador. ¿Cuál te conviene?",
  "lead": "OSMD, VexFlow, Verovio, alphaTab y abcjs resuelven problemas distintos. Mantenemos una de ellas, así que cada celda de abajo enlaza la documentación o el código del propio proyecto. ¿Encontraste algo incorrecto o desactualizado? Escribe a {email} y lo corregimos en el plazo de una semana.",
  "table": {
    "caption": "OSMD comparado con VexFlow, Verovio, alphaTab y abcjs",
    "criterion": "Criterio",
    "source": "fuente",
    "sourceLabel": "Fuente para {library}, {row}",
    "checked": "(comprobado el {date})",
    "note": "Cada celda se comprobó el {date} con {versions}, salvo que indique otra fecha. Descargas: npm, del {start} al {end}; estrellas: GitHub, leídas el {asOf}. \"No se encontró\" significa que no hay nada en la documentación del proyecto ni en una búsqueda de código en su rama predeterminada (GitHub pide iniciar sesión para buscar código). Volvemos a comprobar cada celda cada trimestre."
  },
  "rows": {
    "input": {
      "label": "Formatos de entrada",
      "cells": {
        "osmd": "MusicXML, .mxl comprimido",
        "vexflow": "Sin importación de archivos: escribes las notas con su API de JavaScript o con texto EasyScore, y su documentación dice que EasyScore no añade importación de MusicXML",
        "verovio": "MEI (nativo), MusicXML incl. .mxl, Humdrum, ABC, Plaine & Easie, CMME, MuseData, EsAC",
        "alphatab": "Guitar Pro 3 a 8, MusicXML incl. .mxl, Capella .capx, texto alphaTex",
        "abcjs": "Solo texto ABC"
      }
    },
    "layout": {
      "label": "Maqueta una partitura entera",
      "cells": {
        "osmd": "Saltos de línea, de sistema y de página automáticos; vuelve a maquetar la partitura al cambiar el tamaño (autoResize, activado por defecto)",
        "vexflow": "Construyes los pentagramas y los compases en código. Desde la 5.1, un Sheet opcional reparte los compases que construiste en filas de un ancho fijo",
        "verovio": "Saltos de página y de sistema automáticos (opción breaks, \"auto\" por defecto); llama a redoLayout() tras un cambio de tamaño o de zoom",
        "alphatab": "Maquetación de página, horizontal y parchment; se reajusta cuando su contenedor cambia de ancho",
        "abcjs": "Saltos de línea tomados del texto ABC, o automáticos con wrap; adaptable: \"resize\" ajusta al ancho"
      }
    },
    "playback": {
      "label": "Reproducción de audio con cursor",
      "cells": {
        "osmd": "En la versión para patrocinadores (OSMD Extended), desde el nivel de {price_enthusiast} de GitHub Sponsors. El OSMD público tiene una API de cursor visual, sin audio.",
        "vexflow": "No se encontró",
        "verovio": "Nada integrado; genera MIDI y un timemap para tu propio reproductor",
        "alphatab": "Gratis e integrada: sintetizador SoundFont, cursor por pulso, bucles, sincronización con tu propio audio o video",
        "abcjs": "Gratis e integrada: sintetizador y callbacks de cursor"
      }
    },
    "braille": {
      "label": "Musicografía braille",
      "cells": {
        "osmd": "Sí, en el OSMD público desde la 2.1.1: BANA Music Braille Code 2015, salida en Unicode",
        "vexflow": "No se encontró",
        "verovio": "No se encontró",
        "alphatab": "No se encontró",
        "abcjs": "No se encontró"
      }
    },
    "license": {
      "label": "Licencia",
      "cells": {
        "osmd": "BSD-3-Clause: apps de código cerrado permitidas, conserva el aviso",
        "vexflow": "MIT: apps de código cerrado permitidas, conserva el aviso",
        "verovio": "LGPL-3.0-only: apps de código cerrado permitidas con Verovio como biblioteca separada y reemplazable; los cambios a Verovio se comparten",
        "alphatab": "MPL-2.0: apps de código cerrado permitidas, los archivos de alphaTab modificados siguen abiertos. Las partituras dibujadas llevan un pequeño crédito \"♪ alphaTab.net\" que el proyecto pide mantener visible, y planea pasar a una licencia con cláusula de atribución (CPAL-1.0 o similar).",
        "abcjs": "MIT: apps de código cerrado permitidas, conserva el aviso"
      }
    },
    "output": {
      "label": "Salida",
      "cells": {
        "osmd": "SVG (por defecto) o Canvas en el navegador; SVG o PNG en un servidor; musicografía braille como texto Unicode",
        "vexflow": "SVG, Canvas; PNG o PDF en Node; desde la 5.1, una exportación SVG con los símbolos como trazados, sin necesidad de tipografías",
        "verovio": "SVG, MIDI, MEI, Humdrum, Plaine & Easie, timemap JSON",
        "alphatab": "SVG, Canvas, PNG (alphaSkia); exporta Guitar Pro 7+, alphaTex, MIDI y audio",
        "abcjs": "SVG, archivo MIDI, WAV"
      }
    },
    "runtime": {
      "label": "Lenguaje y entorno de ejecución",
      "cells": {
        "osmd": "TypeScript y JavaScript; dibuja con un VexFlow 1.2.93 con parches",
        "vexflow": "TypeScript y JavaScript, navegador y Node",
        "verovio": "C++20; JavaScript mediante WebAssembly; bindings para Python, Java, Swift y Go; línea de comandos",
        "alphatab": "Un único núcleo en TypeScript, también compilado a .NET y a Kotlin para Android",
        "abcjs": "JavaScript"
      }
    },
    "headless": {
      "label": "Sin navegador, en un servidor",
      "cells": {
        "osmd": "Node con jsdom: SVG, o PNG con @napi-rs/canvas",
        "vexflow": "Node con jsdom y node-canvas (PNG, PDF)",
        "verovio": "Node (WebAssembly), Python, C++, línea de comandos",
        "alphatab": "Node (SVG; PNG mediante alphaSkia); .NET y Android mediante Skia",
        "abcjs": "No documentado; su FAQ indica ejecutarlo en el cliente en las apps renderizadas en el servidor"
      }
    },
    "tabs": {
      "label": "Tablatura de guitarra",
      "cells": {
        "osmd": "Sí, desde MusicXML",
        "vexflow": "Sí (TabStave, TabNote)",
        "verovio": "Sí: tablatura de guitarra y de laúd (francesa, italiana), desde MEI 5.1 y desde MusicXML",
        "alphatab": "Sí, una función central: tablatura de guitarra, bajo y batería",
        "abcjs": "Sí, generada a partir de las notas: guitarra (mi la re sol si mi), violín y mandolina (sol re la mi)"
      }
    },
    "jianpu": {
      "label": "Jianpu (notación numérica)",
      "cells": {
        "osmd": "Solo en la versión para patrocinadores",
        "vexflow": "No se encontró",
        "verovio": "No se encontró",
        "alphatab": "Sí, gratis (showNumbered, desde la 1.4)",
        "abcjs": "No se encontró"
      }
    },
    "editing": {
      "label": "Edición",
      "cells": {
        "osmd": "No, es un renderizador; los colores y la visibilidad se pueden cambiar en código",
        "vexflow": "No: una API de dibujo; su documentación dice que EasyScore no añade un modelo de partitura editable",
        "verovio": "API de edición experimental y un prototipo de editor",
        "alphatab": "Sin interfaz de edición; cambia el modelo de datos en código, o edita el texto alphaTex",
        "abcjs": "Sí, como texto ABC: un editor integrado con renderizado en vivo; las notas se pueden arrastrar"
      }
    },
    "maintainer": {
      "label": "Mantenido por",
      "cells": {
        "osmd": "PhonicScore, una empresa de tecnología musical en Viena; GitHub Sponsors",
        "vexflow": "Ron Yeh y Rodrigo Vilar; creado por Mohit Muthanna Cheppudira en 2010",
        "verovio": "RISM Digital Center, una infraestructura de investigación financiada por la Swiss National Science Foundation",
        "alphatab": "Daniel Kuschny, en su mayor parte en solitario y junto a un trabajo a tiempo completo; alphaTab no acepta pagos ni donaciones",
        "abcjs": "Paul Rosen y Gregory Dyke; GitHub Sponsors"
      }
    }
  },
  "downloads": {
    "label": "Descargas de npm por semana · estrellas en GitHub",
    "vexflow": "{downloads} · {stars} (vexflow/vexflow; el original 0xfe/vexflow tiene {original})"
  },
  "findingsH2": "Lo que destaca",
  "findings": [
    "De las cinco, solo OSMD genera musicografía braille. Está en el OSMD público, gratis, desde la 2.1.1.",
    "alphaTab dibuja jianpu y reproduce la música, las dos cosas gratis, y abcjs reproduce gratis. En OSMD, ambas cosas están en la versión para patrocinadores.",
    "OSMD dibuja con un VexFlow 1.2.93 con parches, no con VexFlow 5. La primera pregunta de abajo explica por qué.",
    "Las descargas de VexFlow en npm no indican qué versión de VexFlow elige la gente: hasta la 2.3.1, cada instalación de OSMD descargaba VexFlow 1.2.93 como dependencia, así que muchas de esas descargas son del propio OSMD. VexFlow siempre ha ido incluido en la compilación de OSMD; desde la 3.0 ya no se instala con él."
  ],
  "bestFitH2": "Cuándo elegir cuál",
  "bestFit": {
    "osmd": "Tienes MusicXML y quieres que se maquete automáticamente, en el navegador o en un servidor, con musicografía braille, bajo BSD-3. La reproducción, el jianpu y OSMD Native para React Native, iOS y Android vienen con la versión para patrocinadores.",
    "vexflow": "Generas notación en código y quieres colocar cada elemento por tu cuenta.",
    "verovio": "Tus fuentes son MEI o Humdrum, necesitas flujos de procesamiento en Python o C++, o publicas ediciones académicas y de música antigua.",
    "alphatab": "Trabajas con archivos de Guitar Pro y tablaturas, quieres reproducción integrada gratis o jianpu, o construyes apps nativas de .NET o Android, y el crédito que pide encaja en tu app.",
    "abcjs": "Tu música está en texto ABC (folk, melodías tradicionales, cancioneros) y tus usuarios la escriben."
  },
  "questionsH2": "Preguntas",
  "questions": [
    {
      "q": "¿Por qué OSMD dibuja con un VexFlow 1.2.93 con parches?",
      "a": "Las versiones más recientes de VexFlow espacian más las notas: en nuestras pruebas, muchas partituras se ven peor y ocupan más espacio. VexFlow 5 además necesita cargar una tipografía musical en tiempo de ejecución y todavía no aporta una ventaja clara para OSMD, mientras que el cambio implica portar nuestras modificaciones a 39 de sus archivos. Así que nos quedamos con nuestra 1.2.93 con parches. <a href=\"{faq}#why-does-osmd-draw-with-a-patched-vexflow-1293\">La respuesta larga</a>."
    },
    {
      "q": "¿MusicXML o MEI?",
      "a": "La mayoría de los programas de notación exportan MusicXML, entre ellos MuseScore, Finale, Sibelius y Dorico. MEI se usa sobre todo para ediciones académicas: con fuentes en MEI, elige Verovio. <a href=\"{faq}#musicxml-or-mei\">La respuesta larga</a>."
    },
    {
      "q": "¿Un reproductor alojado en lugar de una biblioteca?",
      "a": "Flat y Soundslice son servicios: insertas su reproductor, tus partituras viven en su plataforma y pagas por usuario. Una biblioteca funciona en tu app, con tus archivos, y puedes leer y modificar su código. <a href=\"{faq}#a-hosted-player-instead-of-a-library\">La respuesta larga</a>."
    },
    {
      "q": "¿Sincronización con audio y video?",
      "a": "Integrada en alphaTab. Con OSMD mueves el cursor según el reloj de tu propio reproductor, usando las marcas de tiempo y el tempo que OSMD lee de la partitura; OSMD Extended, la versión para patrocinadores, tiene su propio reproductor de audio. <a href=\"{faq}#can-i-sync-osmd-with-my-own-audio-video-or-midi\">La respuesta larga</a>."
    }
  ],
  "faqMore": "Más en las {link}.",
  "faqLink": "preguntas frecuentes para desarrolladores",
  "servicesH2": "Servicios alojados, no bibliotecas",
  "servicesLead": "Si prefieres insertar un reproductor alojado en lugar de incluir una biblioteca, estos venden un reproductor alojado para partituras. Tus partituras y tus usuarios viven en su plataforma.",
  "services": {
    "flat": "Un visor y editor alojado que insertas, facturado según los usuarios únicos al mes; una API REST gratuita para partituras guardadas en Flat; y OMR que convierte PDF y fotos en MusicXML o MIDI.",
    "soundslice": "Un reproductor alojado con notación sincronizada con video, con licencias para sitios educativos según los usuarios únicos al mes (100 US$ al mes por los primeros 200 y 50 centavos de dólar por cada uno adicional, a fecha de 2026-11-21)."
  },
  "maintainersH2": "Mantenedores: dinos en qué nos equivocamos",
  "maintainers": "Si mantienes VexFlow, Verovio, alphaTab o abcjs y una celda es incorrecta o está desactualizada, escribe a {email}. La corregimos en el plazo de una semana, con la fuente que nos indiques."
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'c857a9b45350';
