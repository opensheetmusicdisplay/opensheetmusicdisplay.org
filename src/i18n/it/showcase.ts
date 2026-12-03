/** The showcase index in italiano (original: src/i18n/en/showcase.ts). AI draft, native review pending. */
import type en from '../en/showcase';

export default {
  "title": "Creato con OSMD",
  "seoTitle": "Creato con OSMD: app e siti",
  "description": "App per imparare la musica, strumenti di studio e altri progetti che mostrano spartiti MusicXML con OpenSheetMusicDisplay (OSMD). Aggiungi il tuo con una pull request.",
  "kicker": "Progetti",
  "h1": "Creato con OSMD.",
  "lead": "App e siti che mostrano i loro spartiti con OSMD. Ognuno ha qui una sua pagina: cosa fa e quali parti di OSMD usa. I progetti che sponsorizzano OSMD hanno un badge e compaiono per primi nella loro categoria.",
  "categories": {
    "learning": "Apprendimento",
    "practice": "Studio",
    "publishing": "Editoria",
    "composition": "Composizione",
    "research": "Ricerca",
    "accessibility": "Accessibilità",
    "tools": "Utilità"
  },
  "add": {
    "h2": "Aggiungi il tuo con una pull request.",
    "text": "Un file Markdown e uno screenshot nel repository di questo sito. La build controlla i campi, noi proviamo il tuo progetto e rispondiamo nella pull request, spesso con un consiglio o due nati dai nostri test.",
    "steps": [
      "Copia il file modello nella cartella showcase del repository del sito.",
      "Compilalo e aggiungi uno screenshot in cui si vedano gli spartiti disegnati da OSMD.",
      "Apri la pull request. Non hai un account GitHub? Scrivici e la apriamo noi per te."
    ],
    "cta": "Come inviarlo",
    "repo": "Il repository del sito"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'fe711d334306';
