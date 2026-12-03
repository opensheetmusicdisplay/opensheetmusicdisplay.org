/** The home page in italiano (original: src/i18n/en/home.ts). AI draft, native review pending. */
import type en from '../en/home';

export default {
  "seoTitle": "Spartiti MusicXML nel browser",
  "description": "OSMD è la libreria open source in TypeScript che mostra spartiti MusicXML nel browser e in Node.js. Gratuita con licenza BSD-3, mantenuta a Vienna dal 2016.",
  "kicker": "Open source · MusicXML · TypeScript",
  "h1": "Spartiti per la tua web app, direttamente da MusicXML.",
  "lead": "OpenSheetMusicDisplay (OSMD) mostra MusicXML nel browser e in Node.js. È gratuito con licenza BSD-3, si basa su VexFlow e lo manteniamo a Vienna dal 2016. Lo spartito in questa pagina è OSMD dal vivo: ingrandiscilo e trasformalo in braille gratis, oppure premi Riproduci per ascoltare OSMD Extended, la versione che ricevono i nostri sponsor.",
  "ctaStart": "Inizia",
  "ctaDemos": "Guarda le demo",
  "caption": "Muzio Clementi, Sonatina in do maggiore, op. 36 n. 1, primo movimento.",
  "hero": {
    "version": "Versione {version}, pubblicata il {date}",
    "star": "Metti una stella su GitHub",
    "stars": { "one": "{count} stella", "other": "{count} stelle" }
  },
  "stats": {
    "npm": "download npm, ultimi 30 giorni",
    "stars": "stelle su GitHub",
    "contributors": "contributori",
    "sponsors": "sponsor su GitHub",
    "version": "versione attuale",
    "released": "pubblicata il {date}"
  },
  "trusted": {
    "h2": "Si fidano di OSMD",
    "own": "I nostri progetti"
  },
  "start": {
    "kicker": "Inizia",
    "h2": "Il tuo primo spartito in sette righe.",
    "text": "Installa da npm, indica a OSMD un contenitore e un file MusicXML e disegna lo spartito. Funziona con React, Vue, Angular, Svelte o senza framework, e include i suoi tipi TypeScript.",
    "guide": "Leggi la guida",
    "api": "Riferimento API",
    "terminal": "terminale"
  },
  "free": {
    "kicker": "Gratuito e open source",
    "h2": "Dieci anni di casi limite dell’incisione musicale, gratis per te.",
    "text": "Tutto ciò che è in questo elenco si trova nel pacchetto npm, con licenza BSD-3. Ogni scheda porta a un punto in cui puoi già vederlo funzionare.",
    "items": {
      "render": {
        "title": "Da MusicXML a spartito",
        "text": "Carica .musicxml o .mxl compresso e ottieni un SVG che si adatta alla larghezza disponibile. Nel browser, o senza browser in Node.js per anteprime e stampa.",
        "link": "Lo spartito in cima a questa pagina"
      },
      "braille": {
        "title": "Notazione musicale braille",
        "text": "Trasforma lo stesso file in notazione musicale braille per persone cieche o ipovedenti. L’OSMD pubblico lo fa dalla versione 2.1.1.",
        "link": "Premi Braille sullo spartito qui sopra"
      },
      "transpose": {
        "title": "Trasporto per intervallo",
        "text": "Trasporta per semitoni, o per intervallo così che la grafia segua la nuova tonalità: un tono sotto, un la♯ in do maggiore diventa sol♯, non la♭.",
        "link": "Provalo nella demo pubblica"
      },
      "pedals": {
        "title": "Segni di pedale",
        "text": "Segni Ped., linee di pedale ed entrambi insieme, che proseguono da un sistema al successivo e restano lontani dalle travature sotto il pentagramma.",
        "link": "Scegli “OSMD Function Test - Pedals” nella demo pubblica"
      },
      "wavy": {
        "title": "Linee ondulate",
        "text": "Linee di trillo che partono dalla nota principale, non da una nota di abbellimento che la precede, e proseguono da un sistema al successivo.",
        "link": "Scegli “OSMD Function Test - Ornaments” nella demo pubblica"
      },
      "cursor": {
        "title": "Cursore e colori",
        "text": "Scorri lo spartito nota per nota e colora note, gambi e teste delle note dal tuo codice o dal file.",
        "link": "Show e Next in “Cursor controls” nella demo pubblica"
      }
    }
  },
  "sponsor": {
    "kicker": "Per gli sponsor",
    "h2": "Gli sponsor tengono vivo OSMD, e ne ottengono di più.",
    "text": "OSMD è gratuito perché aziende e sviluppatori lo sponsorizzano. Gli sponsor ricevono OSMD Extended, la nostra versione con le funzioni qui sotto, e il supporto di chi scrive il codice. Le aziende possono scegliere una licenza aziendale, con pagamento annuale e fattura.",
    "cta": "Livelli di sponsorizzazione e licenza aziendale",
    "items": {
      "playback": {
        "title": "Riproduzione",
        "text": "Riproduci, pausa, tempo, metronomo, loop e un mixer con un volume per ogni parte, con il cursore che segue la musica. Premi Riproduci qui sopra per ascoltarlo."
      },
      "export": {
        "title": "Esportazione audio",
        "text": "Salva uno spartito come WAV o MP3, generato nel browser con gli stessi suoni del lettore."
      },
      "jianpu": {
        "title": "Jianpu",
        "text": "La notazione numerica per chi legge in Cina e in tutta l’Asia, in una versione dedicata di OSMD Extended."
      },
      "annotations": {
        "title": "Annotazioni (accesso anticipato)",
        "text": "Commenti e simboli sullo spartito, in livelli che salvi e carichi come file. Ognuno resta agganciato alla sua posizione nella battuta quando cambia l’impaginazione."
      },
      "native": {
        "title": "OSMD Native",
        "text": "OSMD nelle app React Native, iOS (Swift) e Android (Kotlin)."
      }
    }
  },
  "showcase": {
    "kicker": "Creato con OSMD",
    "h2": "Che cosa si costruisce con OSMD.",
    "all": "Tutti i progetti",
    "noteBefore": "Hai costruito qualcosa con OSMD?",
    "noteLink": "Aggiungilo con una pull request",
    "noteAfter": ": lo esaminiamo, lo proviamo e ti mandiamo suggerimenti prima di pubblicarlo."
  },
  "wall": {
    "kicker": "Sponsor",
    "h2": "Gli sponsor che mandano avanti OSMD.",
    "label": "Sponsor con logo",
    "link": "Tutti gli sponsor"
  },
  "custom": {
    "kicker": "Sviluppo su misura",
    "h2": "OSMD deve fare di più? Lo manteniamo noi.",
    "text": "Sappiamo dove sono i limiti di OSMD e come spostarli. Le aziende ci affidano funzioni su misura, integrazioni, ottimizzazione delle prestazioni, app mobili, riproduzione e feedback di studio che confronta ciò che un musicista suona con lo spartito.",
    "cta": "Raccontaci il tuo progetto"
  },
  "community": {
    "kicker": "Community",
    "h2": "Domande, risposte e cosa arriva dopo.",
    "discord": {
      "title": "Discord",
      "text": "Chiedi al team e ad altri sviluppatori, mostra cosa costruisci, scopri per primo le nuove versioni."
    },
    "github": {
      "title": "GitHub",
      "text": "Segnala uno spartito disegnato male, leggi il codice, invia una pull request."
    },
    "contribute": {
      "title": "Contribuisci",
      "text": "Aggiungi il tuo progetto alla pagina Progetti, traduci questo sito o risolvi una issue."
    },
    "updates": {
      "h3": "Aggiornamenti recenti",
      "all": "Tutti gli articoli"
    }
  },
  "compare": {
    "kicker": "Confronto",
    "h2": "OSMD, VexFlow, Verovio, alphaTab, abcjs.",
    "link": "Confronto completo con le fonti",
    "text": "Cinque librerie open source disegnano spartiti nel browser, ognuna pensata per un compito diverso. Ecco le differenze principali; il confronto completo collega ogni dato alla documentazione del progetto.",
    "caption": "OSMD a confronto con VexFlow, Verovio, alphaTab e abcjs, versione breve",
    "rows": {
      "input": "Legge MusicXML",
      "layout": "Impagina un intero spartito da un file",
      "playback": "Riproduzione con cursore",
      "braille": "Notazione musicale braille",
      "license": "Licenza"
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'ffa6ccd109fb';
