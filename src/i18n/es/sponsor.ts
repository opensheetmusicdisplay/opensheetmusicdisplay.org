/** The sponsor page in español (original: src/i18n/en/sponsor.ts). AI draft, native review pending. */
import type en from '../en/sponsor';

export default {
  "seoTitle": "Patrocina OSMD y obtén OSMD Extended",
  "description": "Los patrocinadores financian OSMD y reciben OSMD Extended: reproducción, exportación de audio, jianpu, anotaciones y OSMD Native. Empresas: licencia anual con factura.",
  "hero": {
    "kicker": "Patrocina OSMD",
    "h1": "Mantén OSMD gratis y llévate las partes que no lo son.",
    "sponsors": {
      "one": "OSMD es gratis porque {count} empresa o desarrollador lo patrocina en GitHub ahora mismo.",
      "other": "OSMD es gratis porque {count} empresas y desarrolladores lo patrocinan en GitHub ahora mismo."
    },
    "lead": "Cada patrocinio financia el desarrollo. A partir de {price_enthusiast} al mes también recibes OSMD Extended, la versión que reproduce la partitura de esta página.",
    "ctaSponsor": "Patrocinar en GitHub",
    "ctaLicense": "Licencia para empresas",
    "caption": "Muzio Clementi, Sonatina en do mayor, op. 36 n.º 1. Pulsa Reproducir para escuchar OSMD Extended."
  },
  "features": {
    "kicker": "OSMD Extended",
    "h2": "Qué reciben los patrocinadores",
    "intro": "OSMD Extended es el OSMD público más las partes de abajo. Viene del repositorio de los patrocinadores en GitHub, y el código escrito para el OSMD público funciona en él sin cambios.",
    "items": [
      {
        "title": "Reproducción",
        "text": "La partitura de arriba suena con ella: reproducir, pausar, tempo y metrónomo, con un cursor que sigue la música. Los sonidos se cargan cuando pulsas Reproducir, no antes.",
        "note": "Pruébala arriba"
      },
      {
        "title": "Exportación de audio (WAV, MP3)",
        "text": "Convierte la reproducción de una partitura en un archivo WAV o MP3 en el navegador, con los instrumentos que usa el reproductor. El codificador de MP3 solo se carga cuando alguien exporta.",
        "note": ""
      },
      {
        "title": "Jianpu",
        "text": "Notación musical numérica a partir del mismo archivo MusicXML, con reproducción. Está en su propia rama del repositorio de los patrocinadores.",
        "note": ""
      },
      {
        "title": "Anotaciones",
        "text": "Comentarios y símbolos sobre la partitura, en capas que guardas y cargas como archivos XML, con un menú para añadirlos y editarlos.",
        "note": "Acceso anticipado"
      },
      {
        "title": "OSMD Native",
        "text": "OSMD en apps nativas: bibliotecas para React Native, iOS (Swift) y Android (Kotlin y Compose).",
        "note": ""
      }
    ],
    "free": "Gratis para todos en el OSMD público: marcas de pedal, líneas onduladas, transportar por intervalo y musicografía braille (el botón Braille de la partitura de arriba)."
  },
  "tiers": {
    "h2": "Niveles",
    "note": "Pago mensual, en dólares estadounidenses, a través de GitHub Sponsors. Cada nivel incluye los anteriores. Tal como figuran en GitHub el {date}.",
    "perMonth": "/ mes",
    "cta": "Elige un nivel en GitHub",
    "signupBefore": "¿Ya patrocinas OSMD?",
    "signupLink": "Regístrate aquí",
    "signupAfter": " para que te añadamos al repositorio y al canal de patrocinadores en Discord.",
    "enthusiast": {
      "name": "Music Enthusiast",
      "forWhom": "Desarrolladores individuales",
      "perks": [
        "OSMD Extended: reproducción, exportación de audio (WAV, MP3), jianpu, anotaciones (acceso anticipado) y OSMD Native (React Native, iOS, Android)",
        "El repositorio de los patrocinadores en GitHub, donde abres issues",
        "El canal de patrocinadores en Discord",
        "Tu nombre en este sitio web, si quieres",
        "Una camiseta de OSMD, stickers y una postal de Viena"
      ]
    },
    "generous": {
      "name": "Generous Enthusiast",
      "forWhom": "Desarrolladores que quieren aportar más",
      "perks": ["Tu nombre como patrocinador generoso en este sitio web, si quieres"]
    },
    "developer": {
      "name": "Music Developer",
      "forWhom": "Equipos pequeños que crean un producto con OSMD",
      "perks": ["El chat de desarrolladores en Discord", "Tu logo, con enlace, en este sitio web"]
    },
    "business": {
      "name": "Business / Agency",
      "forWhom": "Empresas y agencias que quieren soporte directo de nuestros desarrolladores",
      "perks": [
        "Hora y media de soporte al mes con nuestros desarrolladores, por videollamada",
        "Tu propio canal privado de soporte en Discord",
        "Prioridad para corregir tus bugs",
        "Un logo grande con enlace en este sitio web"
      ]
    },
    "maestro": {
      "name": "Maestro",
      "forWhom": "Empresas que construyen sobre OSMD",
      "perks": ["3 horas de soporte al mes por videollamada (las horas que no uses no pasan al mes siguiente)", "Un vistazo a la hoja de ruta de OSMD y voz en sus prioridades"]
    },
    "fund": {
      "name": "Developer Fund",
      "forWhom": "Empresas que necesitan que OSMD crezca con ellas",
      "perks": ["Tiempo de desarrollo dedicado a lo que necesitan tus proyectos", "Soporte regular y personal, uno a uno, con nuestros desarrolladores"]
    }
  },
  "license": {
    "kicker": "Para empresas",
    "h2": "La licencia de OSMD Extended",
    "text": "Las empresas adquieren OSMD Extended como licencia, que se cobra una vez al año, con factura. Recibes el mismo OSMD Extended que incluyen los niveles.",
    "button": "Pago en línea, próximamente",
    "until": "Hasta que se habilite el pago en línea, te enviamos una factura si la pides:"
  },
  "wall": {
    "h2": "Nuestros patrocinadores",
    "count": {
      "one": "{count} patrocinador apoya OSMD en GitHub hoy.",
      "other": "{count} patrocinadores apoyan OSMD en GitHub hoy."
    },
    "text": "A partir del nivel Music Developer, el logo del patrocinador aparece en esta página con un enlace; a partir de Business / Agency, en grande.",
    "label": "Patrocinadores con logo",
    "empty": "A partir del nivel Music Developer ({price_developer} al mes), los patrocinadores tienen aquí su logo con enlace.",
    "asOf": "Datos leídos de GitHub Sponsors el {date}."
  },
  "names": {
    "h3": "Patrocinadores públicos",
    "intro": "Quienes patrocinan OSMD de forma pública en GitHub, en cualquier nivel, con un enlace a su perfil de GitHub."
  },
  "custom": {
    "h2": "¿Necesitas más que un nivel?",
    "text": "Una función que OSMD todavía no tiene, o una integración que necesitas para una fecha concreta: lo construimos para ti como proyecto, con un alcance fijo y una estimación por escrito.",
    "cta": "Desarrollo a medida"
  },
  "faq": {
    "h2": "Preguntas que hacen las empresas",
    "items": [
      {
        "q": "¿Qué reciben los patrocinadores?",
        "a": "A partir de {price_enthusiast} al mes: OSMD Extended en el repositorio de los patrocinadores en GitHub y el canal de patrocinadores en Discord. Los niveles superiores añaden el chat de desarrolladores, horas de soporte por videollamada, prioridad para tus bugs y tu logo en esta página.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "¿Podemos incluir OSMD Extended en nuestro producto?",
        "a": "Un patrocinio te da acceso al repositorio de los patrocinadores y a sus compilaciones. Las condiciones para incluir OSMD Extended en un producto comercial se acuerdan con nosotros: escribe a {email}.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "¿Podemos pagar contra factura?",
        "a": "En GitHub Sponsors, GitHub te cobra y te envía los recibos. Si necesitas factura, elige la licencia de empresa: hasta que se habilite su pago en línea, escribe a {email} y te la enviamos.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "¿Cómo cancelamos?",
        "a": "Un patrocinio se cancela en GitHub, en cualquier momento, en la configuración de tu patrocinio. Para la licencia de empresa, escribe a {email}.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "¿Qué pasa cuando termina un patrocinio o una licencia?",
        "a": "El acceso termina cuando termina el patrocinio o la licencia: el repositorio de los patrocinadores, sus actualizaciones y los canales de patrocinadores en Discord. Un patrocinio que cancelas en GitHub sigue activo hasta tu próxima fecha de facturación y termina entonces.",
        "link": "https://docs.github.com/es/billing/how-tos/pay-third-parties/cancel-sponsorship",
        "linkText": "Cancelar un patrocinio, en la documentación de GitHub"
      },
      {
        "q": "¿Dónde reportan bugs los patrocinadores?",
        "a": "Como issues en el repositorio de los patrocinadores en GitHub, desde el primer nivel. Respondemos allí. Los bugs del OSMD público van a su gestor de issues público.",
        "link": "https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues",
        "linkText": "Issues del OSMD público"
      },
      {
        "q": "¿Cómo obtenemos acceso después de patrocinar?",
        "a": "Completa el breve formulario de registro con tu usuario de GitHub, tu usuario de Discord y una dirección de correo electrónico. Te añadimos al repositorio y al canal de patrocinadores.",
        "link": "/github-sponsor-sign-up/",
        "linkText": "Registro de patrocinadores"
      }
    ]
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '8731b5c35cf2';
