/** The custom development page in italiano (original: src/i18n/en/custom-development.ts). AI draft, native review pending. */
import type en from '../en/custom-development';

export default {
  "seoTitle": "Sviluppo su misura dal team di OSMD",
  "title": "Sviluppo su misura",
  "description": "Il team che mantiene OpenSheetMusicDisplay sviluppa ciò che OSMD non sa ancora fare: notazione, integrazioni, velocità, app mobili, riproduzione e feedback di studio.",
  "kicker": "Sviluppo su misura",
  "h1": "Manteniamo OSMD. Affidaci ciò che non sa ancora fare.",
  "lead": "Quasi tutte le aziende che ci scrivono usano già OSMD e si sono scontrate con un ostacolo: un caso limite della notazione, uno spartito che viene disegnato troppo lentamente, una funzione che nessuno ha ancora sviluppato. Siamo {company} a Vienna, il team dietro OSMD dal 2016, e sviluppare su OSMD è il nostro lavoro di ogni giorno.",
  "cta": "Raccontaci il tuo progetto",
  "offers": {
    "h2": "Cosa sviluppiamo per le aziende",
    "items": [
      {
        "title": "Funzioni che mancano a OSMD",
        "text": "Un elemento di notazione, una regola di impaginazione, un’esportazione di cui il tuo prodotto ha bisogno. Lo sviluppiamo nel codice di OSMD stesso e, quando è utile a tutti, entra in OSMD, così non devi mantenere una copia modificata."
      },
      {
        "title": "Integrazioni",
        "text": "OSMD nella tua app React, Vue o Angular, in un web component o su un server che genera immagini in Node.js senza browser. Lo adattiamo ai tuoi dati, al tuo layout e ai dispositivi dei tuoi utenti."
      },
      {
        "title": "Prestazioni",
        "text": "Misuriamo i tuoi spartiti reali con un profiler e sistemiamo ciò che è lento. Una correzione recente nell’OSMD pubblico: nascondere e mostrare tutte le 2.945 note di uno spartito di prova in Firefox è passato da 5,2 secondi a 10 millisecondi ({link})."
      },
      {
        "title": "App mobili",
        "text": "App iOS e Android costruite attorno agli spartiti. Pubblichiamo le nostre dal 2015, e OSMD Native, che fa parte della versione per gli sponsor, porta OSMD nei progetti React Native, iOS e Android."
      },
      {
        "title": "Riproduzione",
        "text": "Il lettore audio di OSMD Extended, la versione per gli sponsor, riproduce lo spartito mentre un cursore lo segue, ed esporta WAV e MP3. Lo adattiamo ai tuoi suoni e alla tua interfaccia."
      },
      {
        "title": "Feedback di studio",
        "text": "Un’app che ascolta mentre qualcuno suona e confronta ogni nota con lo spartito che ha davanti, per altezza e tempistica. Confronta l’esecuzione con un MusicXML esistente; non scrive spartiti a partire dall’audio."
      }
    ],
    "linkLabel": "pull request #1879"
  },
  "cases": {
    "h2": "Quattro progetti che abbiamo realizzato",
    "intro": "Qui sotto trovi cosa abbiamo realizzato per quattro dei nostri clienti.",
    "factsLabel": "In cifre",
    "items": [
      {
        "label": "Per OKTAV, un servizio di spartiti digitali",
        "title": "Versioni per principianti di un catalogo per pianoforte, scritte da un agente AI",
        "text": "Il servizio voleva versioni più facili dei suoi brani per pianoforte senza doverli arrangiare uno per uno a mano. Abbiamo creato un agente AI che legge uno spartito MusicXML e ne scrive uno più semplice, una battuta alla volta: la melodia resta, l’armonia segue l’originale e valgono le regole del servizio per i brani per principianti, per esempio tonalità con poche alterazioni, niente gruppi irregolari e al massimo tre note contemporanee per mano. Un redattore può intervenire mentre l’agente lavora. OSMD mostra l’originale e la versione semplificata affiancate e le riproduce entrambe.",
        "facts": ["36 tool MusicXML con cui lavora l’agente", "11 controlli che ogni risultato supera prima dell’esportazione", "228 test automatici"]
      },
      {
        "label": "Per MyGroove, un’app di didattica musicale",
        "title": "Feedback su ciò che suonano gli studenti, per sei strumenti",
        "text": "Gli studenti suonano seguendo lo spartito e l’app dice loro quali note hanno suonato correttamente. Dal 2022 sviluppiamo il riconoscimento che c’è dietro: ascolta tastiere, batteria, basso, chitarra, voce e percussioni e confronta ciò che sente con lo spartito, nota per nota. Per batteria, percussioni e chitarra abbiamo addestrato modelli nostri, e nel 2025 abbiamo aggiunto i flam.",
        "facts": ["6 strumenti", "Dal 2022", "Modelli nostri per batteria, percussioni e chitarra"]
      },
      {
        "label": "Per Parsons Music, un’azienda musicale di Hong Kong",
        "title": "Jianpu dallo stesso MusicXML",
        "text": "Al cliente serviva il jianpu, la notazione numerica, dagli stessi file MusicXML da cui ottiene la notazione su pentagramma. L’abbiamo integrato in OSMD: numeri per i gradi della scala, punti per l’ottava, sottolineature per crome e semicrome, la tonalità scritta come \"1 = C\", articolazioni sopra i numeri e riproduzione con il lettore audio degli sponsor. Fa parte di OSMD Extended, quindi ce l’ha anche ogni sponsor.",
        "facts": ["In OSMD Extended dal 2024", "34 spartiti di prova per la sua incisione"]
      },
      {
        "label": "Per MARSCHPAT, spartiti digitali per bande musicali",
        "title": "Parti per banda su lettori E-Ink",
        "text": "MARSCHPAT gestisce gli spartiti di una banda e mostra a ogni musicista la sua parte su un lettore E-Ink, un tablet o uno smartphone. Nel 2020 abbiamo realizzato il rendering per questo sistema: un layout pensato per la musica per banda, e MusicXML trasformato in immagini finali per lettori E-Ink di varie dimensioni e per smartphone e tablet, ogni parte adattata allo schermo su cui appariva. Abbiamo anche adattato la riproduzione alla musica per banda, alle sue articolazioni e ai suoi suoni, perché direttore e musicisti potessero ascoltare un brano mentre lo preparavano."
      }
    ]
  },
  "process": {
    "h2": "Come si svolge un progetto",
    "steps": [
      {
        "title": "Ci scrivi",
        "text": "Bastano poche righe: cosa sviluppi, dove OSMD non basta, i tuoi tempi. Rispondiamo entro due giorni lavorativi."
      },
      {
        "title": "Una chiamata con gli sviluppatori",
        "text": "Parli con le persone che scrivono OSMD, non con un reparto vendite. Guardiamo insieme i tuoi spartiti e il tuo codice."
      },
      {
        "title": "Ambito e stima, per iscritto",
        "text": "Suddivisi in fasi, ognuna con il proprio risultato, così puoi fermarti dopo una qualsiasi di esse."
      }
    ]
  },
  "form": {
    "h2": "Raccontaci il tuo progetto",
    "promise": "Rispondiamo entro due giorni lavorativi, via email.",
    "orEmail": "Preferisci l’email? Scrivi a {email}.",
    "closed": "Il modulo non è ancora attivo. Nel frattempo scrivi a {email}: rispondiamo entro due giorni lavorativi.",
    "noscript": "Questo modulo ha bisogno di JavaScript per il controllo antispam. Senza JavaScript, scrivi a {email}.",
    "required": "Tutti i campi sono obbligatori, tranne quelli indicati come facoltativi.",
    "firstName": "Nome",
    "lastName": "Cognome",
    "email": "Email",
    "confirmEmail": "Ripeti l’email",
    "message": "Cosa vuoi sviluppare?",
    "messageHint": "Cosa fa il tuo prodotto, dove OSMD non basta, uno spartito che lo mostra (va bene anche un link). Fino a 5.000 caratteri.",
    "optional": "(facoltativo)",
    "choose": "Scegli",
    "projectType": "Tipo di progetto",
    "projectTypes": [
      { "value": "feature", "label": "Una funzione che manca a OSMD" },
      { "value": "integration", "label": "Integrazione nel nostro prodotto" },
      { "value": "performance", "label": "Prestazioni" },
      { "value": "mobile", "label": "Un’app mobile" },
      { "value": "playback", "label": "Riproduzione o esportazione audio" },
      { "value": "practice", "label": "Feedback di studio" },
      { "value": "other", "label": "Altro" }
    ],
    "timeline": "Tempistiche",
    "timelines": [
      { "value": "asap", "label": "Il prima possibile" },
      { "value": "quarter", "label": "Entro tre mesi" },
      { "value": "later", "label": "Più avanti" },
      { "value": "unsure", "label": "Non ancora deciso" }
    ],
    "spamCheck": "Controllo antispam (Cloudflare Turnstile)",
    "spamCheckFailed": "Il controllo antispam non si è avviato, quindi questo modulo non può essere inviato. Può dipendere da un’estensione che blocca i contenuti: consenti challenges.cloudflare.com e ricarica la pagina, oppure scrivi a {email}.",
    "send": "Invia",
    "sendWaits": "Il pulsante Invia si attiva quando il controllo antispam qui sopra mostra la spunta.",
    "privacy": "Usiamo ciò che ci invii solo per risponderti. Trovi i dettagli nella nostra {link}.",
    "privacyLink": "informativa sulla privacy",
    "restored": "Ciò che hai scritto è ancora nel modulo.",
    "errors": {
      "turnstile": "Non è stato inviato nulla: il controllo antispam non era ancora finito. Aspetta che mostri la spunta, poi premi di nuovo Invia.",
      "1": "Non è stato inviato nulla: un campo obbligatorio era vuoto, l’indirizzo email sembra incompleto, il messaggio supera i 5.000 caratteri oppure il controllo antispam ha dato esito negativo. Controlla il modulo e invialo di nuovo.",
      "mismatch": "Non è stato inviato nulla: i due indirizzi email sono diversi. Controllali e invia di nuovo.",
      "rate": "Non è stato inviato nulla: abbiamo ricevuto cinque messaggi dalla tua connessione negli ultimi dieci minuti. Riprova tra dieci minuti oppure scrivi a {email}."
    }
  },
  "sent": {
    "title": "Messaggio inviato",
    "description": "Grazie per il messaggio sul tuo progetto. Rispondiamo entro due giorni lavorativi, via email.",
    "h1": "Grazie, abbiamo ricevuto il tuo messaggio.",
    "text": "Rispondiamo entro due giorni lavorativi, via email. Nel frattempo, guarda {link}.",
    "link": "cosa hanno realizzato altri con OSMD"
  },
  "hireUs": {
    "h2": "OSMD deve fare di più? Lo manteniamo noi.",
    "text": "Siamo il team dietro OSMD. Le aziende ci affidano le funzioni che mancano a OSMD, integrazioni, app mobili e feedback di studio.",
    "cta": "Dicci cosa ti serve"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '0448874283b7';
