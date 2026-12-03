/** The community page in español (original: src/i18n/en/community.ts). AI draft, native review pending. */
import type en from '../en/community';

export default {
  "title": "Comunidad",
  "seoTitle": "Comunidad: Discord, GitHub, proyectos",
  "description": "Donde se reúne quien construye con OpenSheetMusicDisplay: Discord para preguntas, GitHub para issues y pull requests, los proyectos terminados y la traducción del sitio.",
  "kicker": "Comunidad",
  "h1": "Donde se encuentra la gente que construye con OSMD.",
  "lead": "Una pregunta, una partitura que se dibuja mal, un proyecto que terminaste, una frase de este sitio que dirías mejor en tu idioma: aquí ves a dónde va cada cosa.",
  "contributors": {
    "one": "{count} persona ha aportado código a OSMD en GitHub.",
    "other": "{count} personas han aportado código a OSMD en GitHub."
  },
  "stars": {
    "one": "El repositorio tiene {count} estrella.",
    "other": "El repositorio tiene {count} estrellas."
  },
  "discord": {
    "h2": "Pregunta en Discord",
    "text": "El camino más rápido a una respuesta, nuestra o de alguien que resolvió el mismo problema la semana pasada. Incluye el fragmento de MusicXML y las opciones con las que dibujas. Los patrocinadores tienen su propio canal.",
    "cta": "Únete al Discord"
  },
  "github": {
    "h2": "Trabaja con nosotros en GitHub",
    "lead": "La biblioteca, sus issues y sus pull requests están en un único repositorio público.",
    "issues": {
      "title": "Reporta una partitura que se dibuja mal",
      "text": "Abre un issue con el archivo MusicXML y una captura de pantalla. Un archivo real nos dice más que cualquier descripción.",
      "cta": "Abrir un issue"
    },
    "discussions": {
      "title": "Pregunta en público",
      "text": "GitHub Discussions tiene una categoría Q&A para dudas de uso y \"Show and tell\" para lo que construiste. Ahí las respuestas siguen apareciendo en las búsquedas para la próxima persona.",
      "cta": "Ir a Discussions"
    },
    "firstIssue": {
      "title": "Arregla algo",
      "text": "Los issues con la etiqueta \"good first issue\" son pequeños y están bien descritos: una buena forma de entrar en el código. Pregunta en Discord antes de empezar algo grande, así podemos indicarte el lugar correcto.",
      "cta": "Issues para empezar"
    }
  },
  "showcase": {
    "h2": "Muestra lo que construiste",
    "text": "Añade tu proyecto a la página de proyectos: un archivo Markdown y una captura de pantalla en un pull request. Probamos tu proyecto y respondemos en el pull request.",
    "cta": "Cómo enviarlo",
    "browse": "Ver los proyectos"
  },
  "translate": {
    "h2": "Traduce este sitio",
    "text": "Estamos traduciendo este sitio a nueve idiomas además del inglés. Las traducciones empezaron como borradores hechos con IA y cada una necesita la revisión de un hablante nativo. Si uno de ellos es tu idioma, un pull request con correcciones ayuda a todos los lectores que lo hablan. Los textos están en archivos TypeScript sencillos, una carpeta por idioma, con una guía breve y un glosario.",
    "cta": "Leer la guía de traducción"
  },
  "sponsor": {
    "h2": "Patrocina OSMD",
    "text": "Si OSMD le ahorra tiempo a tu empresa, el patrocinio paga su mantenimiento. Los patrocinadores reciben OSMD Extended, la versión con el reproductor de audio.",
    "cta": "Patrocinar OSMD"
  },
  "newsletter": {
    "h2": "Boletín",
    "text": "Un correo cuando haya una nueva versión de OSMD o un proyecto nuevo en la página Proyectos. El formulario de suscripción está al final de cada página.",
    "cta": "Ir al formulario",
    "more": "Otras formas de enterarte de las nuevas versiones:",
    "watch": "En GitHub: Watch en el repositorio, elige Custom y luego Releases.",
    "feed": "En tu lector de feeds: el feed de versiones.",
    "discord": "En Discord, donde publicamos las novedades."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '71b5b2c5c5d1';
