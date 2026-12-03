/** The sponsor page in italiano (original: src/i18n/en/sponsor.ts). AI draft, native review pending. */
import type en from '../en/sponsor';

export default {
  "seoTitle": "Sponsorizza OSMD e ricevi OSMD Extended",
  "description": "Chi sponsorizza OpenSheetMusicDisplay riceve OSMD Extended: riproduzione, esportazione audio, jianpu, annotazioni e OSMD Native. Licenza annuale per aziende, con fattura.",
  "hero": {
    "kicker": "Sponsorizza OSMD",
    "h1": "Mantieni OSMD gratuito e ricevi le parti che non lo sono.",
    "sponsors": {
      "one": "OSMD è gratuito perché in questo momento {count} azienda o sviluppatore lo sponsorizza su GitHub.",
      "other": "OSMD è gratuito perché in questo momento {count} aziende e sviluppatori lo sponsorizzano su GitHub."
    },
    "lead": "Ogni sponsorizzazione finanzia lo sviluppo. A partire da {price_enthusiast} al mese ricevi anche OSMD Extended, la versione che riproduce lo spartito in questa pagina.",
    "ctaSponsor": "Sponsorizza su GitHub",
    "ctaLicense": "Licenza per aziende",
    "caption": "Muzio Clementi, Sonatina in do maggiore, op. 36 n. 1. Premi Riproduci per ascoltare OSMD Extended."
  },
  "features": {
    "kicker": "OSMD Extended",
    "h2": "Cosa ricevono gli sponsor",
    "intro": "OSMD Extended è l’OSMD pubblico più le parti qui sotto. Arriva dal repository degli sponsor su GitHub, e il codice scritto per l’OSMD pubblico funziona anche lì senza modifiche.",
    "items": [
      {
        "title": "Riproduzione",
        "text": "Lo spartito qui sopra suona proprio così: riproduci, pausa, tempo e metronomo, con un cursore che segue la musica. I suoni si caricano quando premi Riproduci, non prima.",
        "note": "Provala qui sopra"
      },
      {
        "title": "Esportazione audio (WAV, MP3)",
        "text": "Trasforma la riproduzione di uno spartito in un file WAV o MP3 direttamente nel browser, con gli strumenti che usa il lettore. L’encoder MP3 si carica solo quando qualcuno esporta.",
        "note": ""
      },
      {
        "title": "Jianpu",
        "text": "La notazione numerica (jianpu) dallo stesso file MusicXML, con riproduzione. Si trova in un branch a parte del repository degli sponsor.",
        "note": ""
      },
      {
        "title": "Annotazioni",
        "text": "Commenti e simboli sopra lo spartito, in livelli che salvi e carichi come file XML, con un menu per aggiungerli e modificarli.",
        "note": "Accesso anticipato"
      },
      {
        "title": "OSMD Native",
        "text": "OSMD nelle app native: librerie per React Native, iOS (Swift) e Android (Kotlin e Compose).",
        "note": ""
      }
    ],
    "free": "Gratis per tutti nell’OSMD pubblico: segni di pedale, linee ondulate, trasporto per intervallo e notazione musicale braille (il pulsante Braille sullo spartito qui sopra)."
  },
  "tiers": {
    "h2": "Livelli",
    "note": "Mensili, in dollari USA, tramite GitHub Sponsors. Ogni livello include quelli precedenti. Come indicato su GitHub il {date}.",
    "perMonth": "/ mese",
    "cta": "Scegli un livello su GitHub",
    "signupBefore": "Sei già sponsor?",
    "signupLink": "Registrati qui",
    "signupAfter": ", così possiamo aggiungerti al repository e al canale degli sponsor su Discord.",
    "enthusiast": {
      "name": "Music Enthusiast",
      "forWhom": "Singoli sviluppatori",
      "perks": [
        "OSMD Extended: riproduzione, esportazione audio (WAV, MP3), jianpu, annotazioni (accesso anticipato) e OSMD Native (React Native, iOS, Android)",
        "Il repository degli sponsor su GitHub, dove apri le issue",
        "Il canale degli sponsor su Discord",
        "Il tuo nome su questo sito, se vuoi",
        "Una maglietta di OSMD, adesivi e una cartolina da Vienna"
      ]
    },
    "generous": {
      "name": "Generous Enthusiast",
      "forWhom": "Sviluppatori che vogliono dare di più",
      "perks": ["Il tuo nome tra i sostenitori generosi su questo sito, se vuoi"]
    },
    "developer": {
      "name": "Music Developer",
      "forWhom": "Piccoli team che sviluppano un prodotto con OSMD",
      "perks": ["La chat degli sviluppatori su Discord", "Il tuo logo, con link, su questo sito"]
    },
    "business": {
      "name": "Business / Agency",
      "forWhom": "Aziende e agenzie che vogliono supporto diretto dai nostri sviluppatori",
      "perks": [
        "1,5 ore di supporto al mese dai nostri sviluppatori, in videochiamata",
        "Un canale di supporto privato tutto tuo su Discord",
        "Priorità per le correzioni dei tuoi bug",
        "Un logo grande, con link, su questo sito"
      ]
    },
    "maestro": {
      "name": "Maestro",
      "forWhom": "Aziende che costruiscono su OSMD",
      "perks": ["3 ore di supporto al mese in videochiamata (le ore non usate non passano al mese successivo)", "Uno sguardo alla roadmap di OSMD e voce in capitolo sulle sue priorità"]
    },
    "fund": {
      "name": "Developer Fund",
      "forWhom": "Aziende che hanno bisogno che OSMD cresca con loro",
      "perks": ["Tempo di sviluppo dedicato a ciò che serve ai tuoi progetti", "Supporto individuale e regolare dai nostri sviluppatori"]
    }
  },
  "license": {
    "kicker": "Per le aziende",
    "h2": "La licenza di OSMD Extended",
    "text": "Le aziende acquistano OSMD Extended come licenza, con pagamento annuale e fattura. Ricevi lo stesso OSMD Extended incluso nei livelli di sponsorizzazione.",
    "button": "Acquisto online in arrivo",
    "until": "Finché l’acquisto online non è disponibile, inviamo una fattura su richiesta:"
  },
  "wall": {
    "h2": "I nostri sponsor",
    "count": {
      "one": "Oggi {count} sponsor sostiene OSMD su GitHub.",
      "other": "Oggi {count} sponsor sostengono OSMD su GitHub."
    },
    "text": "Dal livello Music Developer, il logo dello sponsor compare in questa pagina con un link; dal livello Business / Agency, in formato grande.",
    "label": "Sponsor con logo",
    "empty": "Gli sponsor dal livello Music Developer ({price_developer} al mese) hanno qui il loro logo con link.",
    "asOf": "Dati letti da GitHub Sponsors il {date}."
  },
  "names": {
    "h3": "Sponsor pubblici",
    "intro": "Chi sponsorizza OSMD pubblicamente su GitHub, a qualsiasi livello, con un link al suo profilo GitHub."
  },
  "custom": {
    "h2": "Ti serve più di un livello?",
    "text": "Una funzione che OSMD non ha ancora, o un’integrazione che ti serve entro una certa data: la sviluppiamo per te come progetto, con un ambito definito e una stima per iscritto.",
    "cta": "Sviluppo su misura"
  },
  "faq": {
    "h2": "Le domande delle aziende",
    "items": [
      {
        "q": "Cosa ricevono gli sponsor?",
        "a": "A partire da {price_enthusiast} al mese: OSMD Extended nel repository degli sponsor su GitHub e il canale degli sponsor su Discord. I livelli più alti aggiungono la chat degli sviluppatori, ore di supporto in videochiamata, la priorità per i tuoi bug e il tuo logo in questa pagina.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Possiamo includere OSMD Extended nel nostro prodotto?",
        "a": "Una sponsorizzazione ti dà accesso al repository degli sponsor e alle versioni che contiene. Le condizioni per includere OSMD Extended in un prodotto commerciale si concordano con noi: scrivi a {email}.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Possiamo pagare su fattura?",
        "a": "Con GitHub Sponsors è GitHub ad addebitarti l’importo e a inviarti le ricevute. Se ti serve una fattura, scegli la licenza aziendale: finché il suo acquisto online non è disponibile, scrivi a {email} e te la mandiamo noi.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Come possiamo disdire?",
        "a": "Una sponsorizzazione si disdice su GitHub, in qualsiasi momento, nelle impostazioni della sponsorizzazione. Per la licenza aziendale, scrivi a {email}.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Cosa succede quando una sponsorizzazione o una licenza finisce?",
        "a": "L’accesso finisce quando finisce la sponsorizzazione o la licenza: il repository degli sponsor, i suoi aggiornamenti e i canali degli sponsor su Discord. Una sponsorizzazione disdetta su GitHub resta attiva fino alla tua prossima data di fatturazione e finisce allora.",
        "link": "https://docs.github.com/en/billing/how-tos/pay-third-parties/cancel-sponsorship",
        "linkText": "Annullare una sponsorizzazione, nella documentazione di GitHub (in inglese)"
      },
      {
        "q": "Dove segnalano i bug gli sponsor?",
        "a": "Come issue nel repository degli sponsor su GitHub, già dal primo livello. Rispondiamo lì. I bug dell’OSMD pubblico vanno nel suo issue tracker pubblico.",
        "link": "https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues",
        "linkText": "Issue dell’OSMD pubblico"
      },
      {
        "q": "Come otteniamo l’accesso dopo aver sponsorizzato?",
        "a": "Compila il breve modulo di registrazione con il tuo nome utente GitHub, il tuo nome utente Discord e un indirizzo email. Ti aggiungiamo al repository e al canale degli sponsor.",
        "link": "/github-sponsor-sign-up/",
        "linkText": "Registrazione degli sponsor"
      }
    ]
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '8731b5c35cf2';
