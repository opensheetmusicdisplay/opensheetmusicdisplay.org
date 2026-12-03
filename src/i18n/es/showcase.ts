/** The showcase index in español (original: src/i18n/en/showcase.ts). AI draft, native review pending. */
import type en from '../en/showcase';

export default {
  "title": "Hecho con OSMD",
  "seoTitle": "Hecho con OSMD: apps y sitios web",
  "description": "Apps para aprender música, herramientas de práctica y más proyectos que muestran partituras MusicXML con OpenSheetMusicDisplay (OSMD). Añade el tuyo con un pull request.",
  "kicker": "Proyectos",
  "h1": "Hecho con OSMD.",
  "lead": "Apps y sitios web que muestran sus partituras con OSMD. Cada uno tiene aquí su propia página: qué hace y qué partes de OSMD usa. Los proyectos que patrocinan OSMD llevan una insignia y aparecen primero en su categoría.",
  "categories": {
    "learning": "Aprendizaje",
    "practice": "Práctica",
    "publishing": "Edición",
    "composition": "Composición",
    "research": "Investigación",
    "accessibility": "Accesibilidad",
    "tools": "Herramientas"
  },
  "add": {
    "h2": "Añade el tuyo con un pull request.",
    "text": "Un archivo Markdown y una captura de pantalla en el repositorio de este sitio. La compilación del sitio comprueba los campos; nosotros probamos tu proyecto y respondemos en el pull request, a menudo con un consejo o dos que salen de las pruebas.",
    "steps": [
      "Copia el archivo de plantilla de la carpeta showcase del repositorio del sitio.",
      "Complétalo y añade una captura de pantalla en la que se vean las partituras de OSMD.",
      "Abre el pull request. ¿No tienes cuenta de GitHub? Escríbenos y lo abrimos por ti."
    ],
    "cta": "Cómo enviarlo",
    "repo": "El repositorio del sitio"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'fe711d334306';
