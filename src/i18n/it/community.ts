/** The community page in italiano (original: src/i18n/en/community.ts). AI draft, native review pending. */
import type en from '../en/community';

export default {
  "title": "Community",
  "seoTitle": "Community: Discord, GitHub, progetti",
  "description": "Dove si incontra chi sviluppa con OpenSheetMusicDisplay: Discord per le domande, GitHub per issue e pull request, i progetti finiti e le traduzioni di questo sito.",
  "kicker": "Community",
  "h1": "Dove si incontra chi sviluppa con OSMD.",
  "lead": "Una domanda, uno spartito disegnato male, un progetto che hai finito, una frase di questo sito che nella tua lingua diresti meglio: ecco dove va ciascuna di queste cose.",
  "contributors": {
    "one": "{count} persona ha contribuito al codice di OSMD su GitHub.",
    "other": "{count} persone hanno contribuito al codice di OSMD su GitHub."
  },
  "stars": {
    "one": "Il repository ha {count} stella.",
    "other": "Il repository ha {count} stelle."
  },
  "discord": {
    "h2": "Chiedi su Discord",
    "text": "La via più rapida per avere una risposta, da noi o da qualcuno che ha risolto lo stesso problema la settimana scorsa. Porta lo snippet MusicXML e le opzioni con cui lo visualizzi. Gli sponsor hanno un canale tutto loro.",
    "cta": "Entra nel server Discord"
  },
  "github": {
    "h2": "Lavora con noi su GitHub",
    "lead": "La libreria, le sue issue e le sue pull request stanno in un unico repository pubblico.",
    "issues": {
      "title": "Segnala uno spartito disegnato male",
      "text": "Apri una issue con il file MusicXML e uno screenshot. Un file reale ci dice più di qualsiasi descrizione.",
      "cta": "Apri una issue"
    },
    "discussions": {
      "title": "Chiedi in pubblico",
      "text": "GitHub Discussions ha una categoria Q&A per le domande sull’uso e \"Show and tell\" per mostrare ciò che hai costruito. Lì le risposte restano ricercabili per chi arriva dopo.",
      "cta": "Vai a Discussions"
    },
    "firstIssue": {
      "title": "Correggi qualcosa",
      "text": "Le issue con l’etichetta \"good first issue\" sono piccole e ben descritte, un buon modo per entrare nel codice. Prima di iniziare qualcosa di grande chiedi su Discord, così possiamo indicarti il punto giusto.",
      "cta": "Good first issue"
    }
  },
  "showcase": {
    "h2": "Mostra ciò che hai costruito",
    "text": "Aggiungi il tuo progetto alla pagina Progetti: un file Markdown e uno screenshot in una pull request. Proviamo il tuo progetto e rispondiamo nella pull request.",
    "cta": "Come inviarlo",
    "browse": "Guarda i progetti"
  },
  "translate": {
    "h2": "Traduci questo sito",
    "text": "Stiamo traducendo questo sito in nove lingue oltre all’inglese. Le traduzioni sono nate come bozze scritte con l’AI e ognuna ha bisogno della revisione di un madrelingua. Se una di queste è la tua lingua, una pull request con le correzioni aiuta tutti i lettori che la parlano. I testi sono semplici file TypeScript, una cartella per lingua, con una breve guida e un glossario.",
    "cta": "Leggi la guida alla traduzione"
  },
  "sponsor": {
    "h2": "Sponsorizza OSMD",
    "text": "Se OSMD fa risparmiare tempo alla tua azienda, la sponsorizzazione ne finanzia la manutenzione. Gli sponsor ricevono OSMD Extended, la versione con il lettore audio.",
    "cta": "Sponsorizza OSMD"
  },
  "newsletter": {
    "h2": "Newsletter",
    "text": "Un’e-mail quando esce una nuova versione di OSMD o c’è un nuovo progetto nella pagina Progetti. Il modulo di iscrizione è in fondo a ogni pagina.",
    "cta": "Vai al modulo",
    "more": "Altri modi per sapere quando esce una nuova versione:",
    "watch": "Su GitHub: Watch sul repository, scegli Custom, poi Releases.",
    "feed": "Nel tuo lettore di feed: il feed delle nuove versioni.",
    "discord": "Su Discord, dove pubblichiamo le novità."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '71b5b2c5c5d1';
