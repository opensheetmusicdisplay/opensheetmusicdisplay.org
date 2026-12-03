/** The about page in italiano (original: src/i18n/en/about.ts). AI draft, native review pending. */
import type en from '../en/about';

export default {
  "title": "Chi siamo",
  "seoTitle": "Chi fa OSMD: team, storia, licenze",
  "description": "Chi sviluppa OpenSheetMusicDisplay: PhonicScore a Vienna, che crea software per spartiti dal 2012 e OSMD dal 2016. Il team, i fondi di netidee, le licenze, i contatti.",
  "kicker": "Chi siamo",
  "h1": "Sviluppiamo OSMD a Vienna.",
  "lead": "OpenSheetMusicDisplay è sviluppato da PhonicScore GmbH, una piccola azienda di software musicale. Abbiamo costruito il nostro primo lettore di spartiti nel 2012 e iniziato OSMD nel 2016, perché chi costruisce la prossima app per spartiti non debba scrivere da zero un renderer MusicXML.",
  "toc": {
    "label": "In questa pagina",
    "team": "Team",
    "history": "Storia",
    "netidee": "netidee",
    "licenses": "Licenze",
    "contact": "Contatti"
  },
  "team": {
    "h2": "Chi lo sviluppa",
    "text": "Abbiamo sede a Vienna, e il team di PhonicScore lavora da Austria, India e Stati Uniti. Quattro di noi che probabilmente incontrerai:",
    "people": {
      "simon": {
        "name": "Simon Schmid",
        "role": "Sviluppatore principale e supporto agli sviluppatori, autore della maggior parte dei commit di OSMD."
      },
      "thomas": {
        "name": "Thomas Buchstätter",
        "role": "CEO di PhonicScore. La persona a cui rivolgerti per sponsorizzare OSMD o per lo sviluppo su misura."
      },
      "paul": {
        "name": "Paul Deny",
        "role": "Sviluppa OSMD Native: librerie per React Native, iOS (Swift) e Android (Kotlin e Compose), parte di ciò che ricevono gli sponsor."
      },
      "justin": {
        "name": "Justin Litten",
        "role": "Lavora all’ascolto per OSMD, in arrivo: sente ciò che suoni e lo confronta con lo spartito che hai già."
      }
    },
    "github": "Profilo GitHub",
    "contributors": "E tutte le persone che hanno contribuito con codice su GitHub: finora {contributors}.",
    "contributorsLink": "Vedi tutti i contributori"
  },
  "history": {
    "h2": "Storia",
    "items": [
      { "year": "2012", "text": "PhonicScore nasce a Vienna e costruisce il suo primo lettore di spartiti." },
      { "year": "2016", "text": "Iniziamo OpenSheetMusicDisplay su GitHub, con i fondi di netidee. Matthias Uiberacker ne progetta l’architettura. Disegna le note con VexFlow, che OSMD include ancora oggi come VexFlow 1.2.93 con le nostre patch." },
      { "year": "2019", "text": "netidee finanzia il lettore audio di OSMD: la riproduzione con un cursore che segue la musica." },
      { "year": "2020", "text": "A dicembre OSMD arriva su GitHub Sponsors. Gli sponsor ricevono l’accesso anticipato al lettore audio." },
      { "year": "2021", "text": "OSMD for WordPress va online su WordPress.org: spartiti in una pagina WordPress senza scrivere codice." },
      { "year": "2025", "text": "netidee finanzia OSMD Braille, per rendere gli spartiti nel browser leggibili da musicisti ciechi e ipovedenti." },
      { "year": "2026", "text": "A luglio l’output in notazione musicale braille arriva nell’OSMD pubblico, gratuito con licenza BSD-3 come il resto della libreria." }
    ]
  },
  "netidee": {
    "h2": "I fondi di netidee",
    "text": "netidee, il programma di finanziamento della Internet Foundation Austria, finanzia progetti che rafforzano l’internet aperto in Austria. Ha pagato l’avvio di OSMD nel 2016, il lettore audio nel bando del 2019 e OSMD Braille nel bando del 2025. Senza quel primo finanziamento, oggi OSMD sarebbe un progetto molto più piccolo.",
    "post": "Il nostro articolo sul finanziamento di OSMD Braille",
    "audioPlayer": "Il progetto del lettore audio su netidee (in tedesco)",
    "braille": "Il progetto OSMD Braille su netidee (in tedesco)"
  },
  "licenses": {
    "h2": "Licenze",
    "lead": "In breve: OSMD è gratuito per qualsiasi uso, anche commerciale e closed source. OSMD Extended, la versione per gli sponsor, non è open source. I dettagli:",
    "osmd": {
      "h3": "OpenSheetMusicDisplay: BSD-3-Clause",
      "text": "Copyright PhonicScore. Puoi usare, modificare e distribuire OSMD in qualsiasi prodotto. Conserva la nota di copyright e il testo della licenza insieme al codice sorgente, riportali nella documentazione di un binario che distribuisci e non usare il nostro nome per promuovere il tuo prodotto senza prima chiedercelo.",
      "link": "Il file della licenza"
    },
    "vexflow": {
      "h3": "VexFlow: MIT",
      "text": "OSMD disegna le note con VexFlow 1.2.93 con le nostre patch. VexFlow ha licenza MIT; le nostre patch sono nel repository di OSMD.",
      "link": "La licenza di VexFlow",
      "patches": "Le nostre patch"
    },
    "extended": {
      "h3": "OSMD Extended: per gli sponsor",
      "text": "OSMD Extended è l’OSMD pubblico più le aggiunte di PhonicScore per gli sponsor, come il lettore audio. Non è open source. Gli sponsor lo usano alle condizioni del file di licenza del repository degli sponsor, e il suo codice sorgente non può essere trasmesso a terzi. Le condizioni per includere OSMD Extended in un prodotto commerciale si concordano con noi: scrivi a support@opensheetmusicdisplay.org. Le parti che vengono dall’OSMD pubblico restano con licenza BSD-3. Lo spartito dal vivo su questo sito usa quella versione.",
      "link": "Cosa ricevono gli sponsor"
    },
    "sounds": {
      "h3": "Suoni degli strumenti",
      "text": "I campioni dello spartito dal vivo vengono da midi-js-soundfonts di Benjamin Gleitzman: il pianoforte e il metronomo da Musyng Kite (CC BY-SA 3.0), le percussioni da FluidR3_GM di Frank Wen (CC BY 3.0).",
      "link": "Fonti e licenze dei file audio"
    },
    "fonts": {
      "h3": "Font",
      "text": "Poppins per i titoli, Inter per il testo e Anonymous Pro per il codice, tutti con licenza SIL Open Font License 1.1 e serviti da questo sito.",
      "link": "La SIL Open Font License"
    },
    "sponsorAccess": "Sei sponsor e cerchi il tuo accesso a OSMD Extended? Arriva tramite GitHub:",
    "sponsorAccessLink": "come funziona la sponsorizzazione"
  },
  "contact": {
    "h2": "Contatti",
    "items": {
      "usage": { "label": "Una domanda sull’uso di OSMD", "text": "Chiedi su Discord o in GitHub Discussions, dove anche la prossima persona troverà la risposta." },
      "bug": { "label": "Uno spartito disegnato male", "text": "Apri una issue su GitHub e allega il file MusicXML." },
      "business": { "label": "Sponsorizzazioni, licenze, sviluppo su misura, stampa", "text": "Scrivici, oppure usa il modulo per lo sviluppo su misura." }
    },
    "discord": "Discord",
    "discussions": "GitHub Discussions",
    "issues": "Apri una issue",
    "form": "Il modulo per lo sviluppo su misura",
    "company": "PhonicScore GmbH, Vienna.",
    "imprint": "I dati dell’azienda nelle note legali"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'e1b4c65906e6';
