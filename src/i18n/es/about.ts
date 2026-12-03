/** The about page in español (original: src/i18n/en/about.ts). AI draft, native review pending. */
import type en from '../en/about';

export default {
  "title": "Sobre nosotros",
  "seoTitle": "Sobre OSMD: equipo, historia, licencias",
  "description": "Quién hace OpenSheetMusicDisplay: PhonicScore en Viena, que crea software de partituras desde 2012 y OSMD desde 2016. El equipo, netidee, licencias, contacto.",
  "kicker": "Sobre nosotros",
  "h1": "Hacemos OSMD en Viena.",
  "lead": "OpenSheetMusicDisplay lo hace PhonicScore GmbH, una pequeña empresa de software musical. Construimos nuestro primer lector de partituras en 2012 y empezamos OSMD en 2016, para que la próxima persona que construya una app de partituras no tenga que escribir desde cero un renderizador de MusicXML.",
  "toc": {
    "label": "En esta página",
    "team": "Equipo",
    "history": "Historia",
    "netidee": "netidee",
    "licenses": "Licencias",
    "contact": "Contacto"
  },
  "team": {
    "h2": "Quién lo hace",
    "text": "Tenemos nuestra sede en Viena, y el equipo de PhonicScore trabaja desde Austria, India y Estados Unidos. Cuatro de nosotros con quienes probablemente te cruces:",
    "people": {
      "simon": {
        "name": "Simon Schmid",
        "role": "Desarrollador principal y soporte para desarrolladores, con la mayoría de los commits de OSMD."
      },
      "thomas": {
        "name": "Thomas Buchstätter",
        "role": "CEO de PhonicScore. La persona con quien hablar sobre patrocinar OSMD o sobre desarrollo a medida."
      },
      "paul": {
        "name": "Paul Deny",
        "role": "Construye OSMD Native: bibliotecas para React Native, iOS (Swift) y Android (Kotlin y Compose), parte de lo que reciben los patrocinadores."
      },
      "justin": {
        "name": "Justin Litten",
        "role": "Trabaja en la escucha para OSMD, que llegará pronto: oye lo que tocas y lo compara con la partitura que ya tienes."
      }
    },
    "github": "Perfil de GitHub",
    "contributors": "Y todas las personas que han aportado código en GitHub: {contributors} hasta ahora.",
    "contributorsLink": "Ver todos los colaboradores"
  },
  "history": {
    "h2": "Historia",
    "items": [
      { "year": "2012", "text": "PhonicScore se funda en Viena y construye su primer lector de partituras." },
      { "year": "2016", "text": "Empezamos OpenSheetMusicDisplay en GitHub, con financiación de netidee. Matthias Uiberacker diseña su arquitectura. Dibuja las notas con VexFlow, que OSMD sigue incluyendo como VexFlow 1.2.93 con parches." },
      { "year": "2019", "text": "netidee financia el reproductor de audio de OSMD: reproducción con un cursor que sigue la música." },
      { "year": "2020", "text": "OSMD se suma a GitHub Sponsors en diciembre. Los patrocinadores reciben acceso anticipado al reproductor de audio." },
      { "year": "2021", "text": "OSMD for WordPress se publica en WordPress.org: partituras en una página de WordPress sin escribir código." },
      { "year": "2025", "text": "netidee financia OSMD Braille, para que las partituras en el navegador sean legibles para músicos ciegos o con baja visión." },
      { "year": "2026", "text": "La salida en musicografía braille llega al OSMD público en julio, gratis bajo BSD-3 como el resto de la biblioteca." }
    ]
  },
  "netidee": {
    "h2": "Financiación de netidee",
    "text": "netidee, el programa de financiación de la Internet Foundation Austria, financia proyectos que fortalecen la internet abierta en Austria. Pagó el inicio de OSMD en 2016, el reproductor de audio en su convocatoria de 2019 y OSMD Braille en su convocatoria de 2025. Sin esa primera subvención, OSMD sería hoy un proyecto mucho más pequeño.",
    "post": "Nuestra entrada sobre la subvención de OSMD Braille",
    "audioPlayer": "El proyecto del reproductor de audio en netidee (en alemán)",
    "braille": "El proyecto OSMD Braille en netidee (en alemán)"
  },
  "licenses": {
    "h2": "Licencias",
    "lead": "La versión corta: OSMD es gratis para cualquier uso, incluido el comercial y el de código cerrado. OSMD Extended, la versión para patrocinadores, no es de código abierto. Los detalles:",
    "osmd": {
      "h3": "OpenSheetMusicDisplay: BSD-3-Clause",
      "text": "Copyright PhonicScore. Puedes usar, modificar e incluir OSMD en cualquier producto. Conserva el aviso de copyright y el texto de la licencia junto con el código fuente, reprodúcelos en la documentación de un binario que distribuyas y no uses nuestro nombre para promocionar tu producto sin preguntarnos antes.",
      "link": "El archivo de licencia"
    },
    "vexflow": {
      "h3": "VexFlow: MIT",
      "text": "OSMD dibuja sus notas con VexFlow 1.2.93 con parches. VexFlow tiene licencia MIT; nuestros parches están en el repositorio de OSMD.",
      "link": "La licencia de VexFlow",
      "patches": "Nuestros parches"
    },
    "extended": {
      "h3": "OSMD Extended: para patrocinadores",
      "text": "OSMD Extended es el OSMD público más los añadidos de PhonicScore para patrocinadores, como el reproductor de audio. No es de código abierto. Los patrocinadores lo usan según las condiciones del archivo de licencia del repositorio de los patrocinadores, y su código fuente no se puede entregar a terceros. Las condiciones para incluir OSMD Extended en un producto comercial se acuerdan con nosotros: escribe a support@opensheetmusicdisplay.org. Las partes que vienen del OSMD público siguen bajo BSD-3. La partitura en vivo de este sitio funciona con esa versión.",
      "link": "Qué reciben los patrocinadores"
    },
    "sounds": {
      "h3": "Sonidos de instrumentos",
      "text": "Las muestras de la partitura en vivo vienen de midi-js-soundfonts de Benjamin Gleitzman: el piano y el metrónomo de Musyng Kite (CC BY-SA 3.0), la percusión de FluidR3_GM de Frank Wen (CC BY 3.0).",
      "link": "Fuentes y licencias de los archivos de sonido"
    },
    "fonts": {
      "h3": "Tipografías",
      "text": "Poppins para los títulos, Inter para el texto y Anonymous Pro para el código, todas bajo la SIL Open Font License 1.1 y servidas desde este sitio.",
      "link": "La SIL Open Font License"
    },
    "sponsorAccess": "¿Buscas tu acceso a OSMD Extended como patrocinador? Llega a través de GitHub:",
    "sponsorAccessLink": "cómo funciona el patrocinio"
  },
  "contact": {
    "h2": "Contacto",
    "items": {
      "usage": { "label": "Una pregunta sobre cómo usar OSMD", "text": "Pregunta en Discord o en GitHub Discussions, donde la próxima persona también encontrará la respuesta." },
      "bug": { "label": "Una partitura que se dibuja mal", "text": "Abre un issue en GitHub y adjunta el archivo MusicXML." },
      "business": { "label": "Patrocinio, licencias, desarrollo a medida, prensa", "text": "Escríbenos, o usa el formulario de desarrollo a medida." }
    },
    "discord": "Discord",
    "discussions": "GitHub Discussions",
    "issues": "Abrir un issue",
    "form": "El formulario de desarrollo a medida",
    "company": "PhonicScore GmbH, Viena.",
    "imprint": "Datos de la empresa en el aviso legal"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'e1b4c65906e6';
