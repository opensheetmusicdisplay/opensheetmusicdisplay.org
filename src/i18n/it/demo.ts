/** The frame of the demo pages in italiano (original: src/i18n/en/demo.ts). AI draft, native review pending. */
import type en from '../en/demo';
import { forms } from '../format.ts';

export default {
  "kicker": "Demo",
  "free": "Gratis",
  "openFullScreen": "Apri a schermo intero",
  "getExtended": "Ottieni OSMD Extended",
  "goodToKnow": "Buono a sapersi",
  "params": {
    "h2": "Un link al tuo spartito",
    "text": "I parametri nell’indirizzo di questa pagina passano alla demo. Metti l’indirizzo del file tra <code>openUrl=</code> e <code>&amp;endUrl</code>; il suo server deve consentire la richiesta da questo sito (CORS).",
    "all": forms({
      "one": "{count} parametro",
      "other": "Tutti i {count} parametri"
    }),
    "list": {
      "openUrl": "un file MusicXML da caricare: il suo indirizzo, poi &endUrl",
      "zoom": "tra 0.1 e 5, 1 è il 100%",
      "darkMode": "modalità scura attiva (qualsiasi valore)",
      "compactMode": "1: l’impaginazione compatta",
      "backendType": "svg (predefinito) o canvas",
      "pageFormat": "un formato di pagina come A4_P o Letter_L; Endless per impostazione predefinita",
      "pageWidth": "con pageHeight: un formato di pagina tuo",
      "pageHeight": "con pageWidth: un formato di pagina tuo",
      "pageBackgroundColor": "un colore esadecimale senza il #",
      "singleHorizontalStaffline": "1: tutte le battute su una riga",
      "horizontalScrolling": "1: scorrimento orizzontale",
      "measureRangeStart": "la prima battuta da disegnare",
      "measureRangeEnd": "l’ultima battuta da disegnare",
      "embedded": "modalità incorporata, per i quattro parametri show…Control",
      "showControls": "0: nessun controllo (incorporata)",
      "showZoomControl": "0: nessun pulsante di zoom (incorporata)",
      "showPageFormatControl": "0: nessun menu del formato di pagina (incorporata)",
      "showExportPdfControl": "0: nessun pulsante PDF (incorporata)",
      "showHeader": "0: nessuna barra del titolo",
      "showVersionHeader": "0: nessuna riga della versione",
      "overflow": "hidden, auto, scroll o visible: come scorre la pagina",
      "debugControls": "0: nessun controllo di debug",
      "braille": "1: parte con la notazione musicale braille visibile",
      "dynamics": "1: mostra le impostazioni delle dinamiche di riproduzione"
    }
  },
  "controls": {
    "sample": "Esempio",
    "openFile": "Apri file…",
    "zoom": "Zoom",
    "zoomOut": "Riduci",
    "zoomIn": "Ingrandisci",
    "staffNotation": "Notazione su pentagramma",
    "darkScore": "Spartito scuro",
    "playback": "Riproduzione",
    "loading": "Caricamento della demo…",
    "noscript": "La demo ha bisogno di JavaScript, che in questo browser è disattivato. Con JavaScript attivo, la demo funziona anche nella sua pagina:",
    "cursor": {
      "summary": "Cursore",
      "show": "Mostra",
      "hide": "Nascondi",
      "previous": "Precedente",
      "next": "Successivo",
      "reset": "Reimposta",
      "follow": "Segui il cursore",
      "incremental": "Rendering incrementale (carica durante lo scorrimento)",
      "hint": "Con il focus sullo spartito, i tasti freccia sinistra e destra spostano il cursore."
    },
    "page": {
      "summary": "Pagina ed esportazione",
      "size": "Formato di pagina",
      "pdf": "Crea PDF",
      "wav": "Esporta WAV",
      "mp3": "Esporta MP3"
    },
    "pageSizes": {
      "endless": "Infinita",
      "a3p": "A3 verticale",
      "a3l": "A3 orizzontale",
      "a4p": "A4 verticale",
      "a4l": "A4 orizzontale",
      "a5p": "A5 verticale",
      "a5l": "A5 orizzontale",
      "letterP": "Letter verticale",
      "letterL": "Letter orizzontale"
    },
    "transpose": {
      "summary": "Trasporta",
      "semitones": "Semitoni",
      "button": "Trasporta",
      "interval": "Mantieni la grafia delle note (trasporto per intervallo)"
    },
    "countIn": {
      "summary": "Conteggio iniziale",
      "before": "Conteggio iniziale prima della riproduzione",
      "metronome": "Volume del metronomo",
      "cursor": "Mostra il cursore della posizione di riproduzione durante il conteggio iniziale"
    },
    "dynamics": {
      "summary": "Dinamiche (riproduzione)",
      "play": "Riproduci le dinamiche dell’XML",
      "perNote": "Preferisci le dinamiche per singola nota",
      "normalize": "Normalizza le dinamiche",
      "perceptual": "Dinamiche percettive (dB)"
    },
    "loop": {
      "summary": "Loop di riproduzione",
      "measures": "Battute",
      "from": "Da",
      "to": "a",
      "times": "Volte",
      "pause": "Pausa (s)",
      "ramp": "Rampa di tempo (BPM)",
      "start": "Inizio",
      "end": "Fine",
      "step": "Passo",
      "set": "Imposta il loop",
      "clear": "Rimuovi il loop",
      "countIn": "Conteggio iniziale prima di ogni ripetizione",
      "alternate": "Alterna dinamiche dell’XML attive e disattive a ogni ripetizione"
    },
    "annotations": {
      "summary": "Annotazioni (accesso anticipato)",
      "start": "Modalità annotazioni",
      "stop": "Termina le annotazioni"
    },
    "braille": {
      "summary": "Notazione musicale braille",
      "show": "Mostra la notazione musicale braille (sotto lo spartito)",
      "printed": "Mostra lo spartito stampato (sopra il braille)",
      "lyrics": "Testo cantato in braille",
      "facsimile": "Modalità facsimile",
      "barOverBar": "Battuta su battuta (tastiera)",
      "ensemble": "Ensemble (abbreviazioni degli strumenti)"
    },
    "debug": {
      "summary": "Debug",
      "boxes": "Riquadri di delimitazione",
      "rerender": "Ridisegna",
      "clear": "Cancella"
    },
    "boxes": {
      "none": "Nessuno",
      "all": "Tutti",
      "VexFlowMeasure": "Battute",
      "VexFlowGraphicalNote": "Note grafiche",
      "VexFlowVoiceEntry": "Voci",
      "VexFlowStaffEntry": "Elementi del pentagramma",
      "GraphicalLabel": "Etichette",
      "VexFlowStaffLine": "Righe del pentagramma",
      "SystemLine": "Linee di sistema",
      "StaffLineActivitySymbol": "Simboli di attività",
      "VexFlowContinuousDynamicExpression": "Espressioni dinamiche"
    }
  },
  "client": {
    "score": "Spartito: i tasti freccia sinistra e destra spostano il cursore",
    "braille": "Notazione musicale braille",
    "volume": "Volume",
    "play": "Riproduci",
    "pause": "Pausa",
    "mute": "Silenzia {name}",
    "muteButton": "Silenzia",
    "colour": "Colore",
    "layers": "Livelli",
    "unfinished": "La demo non ha finito di caricarsi. Ricarica la pagina, oppure aprila a schermo intero.",
    "failed": "Non è stato possibile caricare la demo. Ricarica la pagina, oppure aprila a schermo intero."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '11b4536d6b76';
