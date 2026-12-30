/** The comparison in italiano (original: src/i18n/en/compare.ts). AI draft, native review pending. */
import type en from '../en/compare';

export default {
  "title": "OSMD a confronto",
  "seoTitle": "OSMD o VexFlow, Verovio, alphaTab, abcjs",
  "description": "OpenSheetMusicDisplay a confronto con VexFlow, Verovio, alphaTab e abcjs: formati, layout, riproduzione, braille, licenza, quale scegliere. Ogni dato cita la fonte.",
  "kicker": "OSMD a confronto",
  "h1": "Cinque librerie per spartiti nel browser. Quale fa per te?",
  "lead": "OSMD, VexFlow, Verovio, alphaTab e abcjs risolvono problemi diversi. Noi ne manteniamo una, quindi ogni cella qui sotto rimanda alla documentazione o al codice del progetto stesso. Hai trovato qualcosa di sbagliato o non aggiornato? Scrivi a {email} e lo correggiamo entro una settimana.",
  "table": {
    "caption": "OSMD a confronto con VexFlow, Verovio, alphaTab e abcjs",
    "criterion": "Criterio",
    "source": "fonte",
    "sourceLabel": "Fonte per {library}, {row}",
    "checked": "(verificato il {date})",
    "note": "Ogni cella è stata verificata il {date} su {versions}, salvo dove è indicata un’altra data. Download: npm, dal {start} al {end}; stelle: GitHub, lette il {asOf}. “Nessun riscontro” significa nulla nella documentazione del progetto né in una ricerca nel codice del suo branch predefinito (per la ricerca nel codice GitHub chiede di accedere). Verifichiamo di nuovo ogni cella ogni trimestre."
  },
  "rows": {
    "input": {
      "label": "Formati di input",
      "cells": {
        "osmd": "MusicXML, .mxl compresso",
        "vexflow": "Nessuna importazione di file: scrivi le note con la sua API JavaScript o con il testo EasyScore, e la sua documentazione dice che EasyScore non aggiunge l’importazione di MusicXML",
        "verovio": "MEI (nativo), MusicXML incl. .mxl, Humdrum, ABC, Plaine & Easie, CMME, MuseData, EsAC",
        "alphatab": "Guitar Pro da 3 a 8, MusicXML incl. .mxl, Capella .capx, testo alphaTex",
        "abcjs": "Solo testo ABC"
      }
    },
    "layout": {
      "label": "Impagina uno spartito intero",
      "cells": {
        "osmd": "Interruzioni di riga, di sistema e di pagina automatiche; reimpagina lo spartito quando cambiano le dimensioni (autoResize, attivo per impostazione predefinita)",
        "vexflow": "Costruisci pentagrammi e battute nel codice. Dalla 5.1 un Sheet opzionale dispone le battute che hai costruito in righe di una larghezza stabilita",
        "verovio": "Interruzioni di pagina e di sistema automatiche (opzione breaks, “auto” per impostazione predefinita); chiama redoLayout() dopo un cambio di dimensioni o di zoom",
        "alphatab": "Impaginazioni a pagina, orizzontale e a pergamena; reimpagina quando il contenitore cambia larghezza",
        "abcjs": "Interruzioni di riga dal sorgente ABC, o automatiche con wrap; responsive: “resize” adatta alla larghezza"
      }
    },
    "playback": {
      "label": "Riproduzione audio con cursore",
      "cells": {
        "osmd": "Nella versione per gli sponsor (OSMD Extended), dal livello GitHub Sponsors da {price_enthusiast}. L’OSMD pubblico ha un’API per il cursore visivo, senza audio.",
        "vexflow": "Nessun riscontro",
        "verovio": "Nessuna integrata; produce MIDI e una timemap per il tuo lettore",
        "alphatab": "Gratuita e integrata: sintetizzatore SoundFont, cursore che segue i beat, loop, sincronizzazione con il tuo audio o video",
        "abcjs": "Gratuita e integrata: sintetizzatore e callback per il cursore"
      }
    },
    "braille": {
      "label": "Notazione musicale braille",
      "cells": {
        "osmd": "Sì, pubblica dalla 2.1.1: BANA Music Braille Code 2015, output Unicode",
        "vexflow": "Nessun riscontro",
        "verovio": "Nessun riscontro",
        "alphatab": "Nessun riscontro",
        "abcjs": "Nessun riscontro"
      }
    },
    "license": {
      "label": "Licenza",
      "cells": {
        "osmd": "BSD-3-Clause: app closed source consentite, conserva la nota",
        "vexflow": "MIT: app closed source consentite, conserva la nota",
        "verovio": "LGPL-3.0-only: app closed source consentite con Verovio come libreria separata e sostituibile; le modifiche a Verovio si condividono",
        "alphatab": "MPL-2.0: app closed source consentite, i file di alphaTab modificati restano aperti. Gli spartiti disegnati riportano una piccola menzione “♪ alphaTab.net” che il progetto chiede di lasciare visibile, e il progetto prevede di passare a una licenza con una clausola di attribuzione (CPAL-1.0 o simile).",
        "abcjs": "MIT: app closed source consentite, conserva la nota"
      }
    },
    "output": {
      "label": "Output",
      "cells": {
        "osmd": "SVG (predefinito) o Canvas nel browser; SVG o PNG su un server; notazione musicale braille come testo Unicode",
        "vexflow": "SVG, Canvas; PNG o PDF in Node; dalla 5.1 un’esportazione SVG con i simboli come tracciati, che non richiede font",
        "verovio": "SVG, MIDI, MEI, Humdrum, Plaine & Easie, timemap JSON",
        "alphatab": "SVG, Canvas, PNG (alphaSkia); esporta Guitar Pro 7+, alphaTex, MIDI e audio",
        "abcjs": "SVG, file MIDI, WAV"
      }
    },
    "runtime": {
      "label": "Linguaggio e runtime",
      "cells": {
        "osmd": "TypeScript e JavaScript; disegna con VexFlow 1.2.93 con le nostre patch",
        "vexflow": "TypeScript e JavaScript, browser e Node",
        "verovio": "C++20; JavaScript tramite WebAssembly; binding per Python, Java, Swift e Go; riga di comando",
        "alphatab": "Un unico core TypeScript, compilato anche per .NET e in Kotlin per Android",
        "abcjs": "JavaScript"
      }
    },
    "headless": {
      "label": "Headless, su un server",
      "cells": {
        "osmd": "Node con jsdom: SVG, o PNG con @napi-rs/canvas",
        "vexflow": "Node con jsdom e node-canvas (PNG, PDF)",
        "verovio": "Node (WebAssembly), Python, C++, riga di comando",
        "alphatab": "Node (SVG; PNG tramite alphaSkia); .NET e Android tramite Skia",
        "abcjs": "Non documentato; le FAQ dicono di eseguirlo sul client nelle app renderizzate sul server"
      }
    },
    "tabs": {
      "label": "Intavolatura per chitarra",
      "cells": {
        "osmd": "Sì, da MusicXML",
        "vexflow": "Sì (TabStave, TabNote)",
        "verovio": "Sì: intavolatura per chitarra e per liuto (francese, italiana), da MEI 5.1 e da MusicXML",
        "alphatab": "Sì, una funzione centrale: intavolatura per chitarra, basso e batteria",
        "abcjs": "Sì, generata dalle note: chitarra (Mi La Re Sol Si Mi), violino e mandolino (Sol Re La Mi)"
      }
    },
    "jianpu": {
      "label": "Jianpu (notazione numerica)",
      "cells": {
        "osmd": "Solo nella versione per gli sponsor",
        "vexflow": "Nessun riscontro",
        "verovio": "Nessun riscontro",
        "alphatab": "Sì, gratis (showNumbered, dalla 1.4)",
        "abcjs": "Nessun riscontro"
      }
    },
    "editing": {
      "label": "Modifica",
      "cells": {
        "osmd": "No, è un renderer; colori e visibilità si possono cambiare nel codice",
        "vexflow": "No: un’API di disegno; la sua documentazione dice che EasyScore non aggiunge un modello di spartito modificabile",
        "verovio": "API di editing sperimentale e un prototipo di editor",
        "alphatab": "Nessuna interfaccia di modifica; cambia il modello dati nel codice, o modifica il testo alphaTex",
        "abcjs": "Sì, come testo ABC: un editor integrato con anteprima dal vivo; le note si possono trascinare"
      }
    },
    "maintainer": {
      "label": "Mantenuto da",
      "cells": {
        "osmd": "PhonicScore, un’azienda di tecnologia musicale a Vienna; GitHub Sponsors",
        "vexflow": "Ron Yeh e Rodrigo Vilar; creato da Mohit Muthanna Cheppudira nel 2010",
        "verovio": "RISM Digital Center, un’infrastruttura di ricerca finanziata dal Fondo nazionale svizzero per la ricerca scientifica",
        "alphatab": "Daniel Kuschny, per lo più da solo accanto a un lavoro a tempo pieno; alphaTab non accetta pagamenti né donazioni",
        "abcjs": "Paul Rosen e Gregory Dyke; GitHub Sponsors"
      }
    }
  },
  "downloads": {
    "label": "Download npm a settimana · stelle su GitHub",
    "vexflow": "{downloads} · {stars} (vexflow/vexflow; l’originale 0xfe/vexflow ne ha {original})"
  },
  "findingsH2": "Cosa salta all’occhio",
  "findings": [
    "Tra le cinque, solo OSMD produce notazione musicale braille. È nell’OSMD pubblico, gratis, dalla 2.1.1.",
    "alphaTab disegna il jianpu e riproduce l’audio, entrambe le cose gratis, e abcjs riproduce l’audio gratis. In OSMD entrambe le cose sono nella versione per gli sponsor.",
    "OSMD disegna con VexFlow 1.2.93 con le nostre patch, non con VexFlow 5. La prima domanda qui sotto spiega perché.",
    "I download npm di VexFlow non dicono quale versione di VexFlow scelgono le persone: fino alla 2.3.1 ogni installazione di OSMD scaricava VexFlow 1.2.93 come dipendenza, quindi molti di quei download sono di OSMD stesso. VexFlow è sempre stato dentro la build di OSMD; dalla 3.0 non viene più installato con esso."
  ],
  "bestFitH2": "Quando scegliere quale",
  "bestFit": {
    "osmd": "Hai file MusicXML e vuoi che vengano impaginati automaticamente, nel browser o su un server, con la notazione musicale braille, con licenza BSD-3. La riproduzione, il jianpu e OSMD Native per React Native, iOS e Android arrivano con la versione per gli sponsor.",
    "vexflow": "Generi la notazione nel codice e vuoi posizionare ogni elemento da te.",
    "verovio": "Le tue fonti sono in MEI o Humdrum, ti servono pipeline in Python o C++, oppure pubblichi edizioni critiche e di musica antica.",
    "alphatab": "Lavori con file Guitar Pro e intavolature, vuoi riproduzione o jianpu integrati e gratuiti, oppure sviluppi app native .NET o Android, e la menzione che chiede è compatibile con la tua app.",
    "abcjs": "La tua musica è in testo ABC (folk, brani tradizionali, canzonieri) e i tuoi utenti lo digitano."
  },
  "questionsH2": "Domande",
  "questions": [
    {
      "q": "Perché OSMD disegna con VexFlow 1.2.93 con le nostre patch?",
      "a": "Le versioni più recenti di VexFlow spaziano di più le note: nei nostri test molti spartiti hanno un aspetto peggiore e occupano più spazio. VexFlow 5 richiede inoltre un font musicale caricato in fase di esecuzione e per ora non porta un vantaggio chiaro a OSMD, mentre passarci significherebbe portare le nostre modifiche su 39 dei suoi file. Per questo restiamo sulla nostra 1.2.93 con le patch. <a href=\"{faq}#why-does-osmd-draw-with-a-patched-vexflow-1293\">La risposta completa</a>."
    },
    {
      "q": "MusicXML o MEI?",
      "a": "La maggior parte dei programmi di notazione esporta MusicXML, tra cui MuseScore, Finale, Sibelius e Dorico. MEI si usa soprattutto per le edizioni critiche: con fonti MEI, scegli Verovio. <a href=\"{faq}#musicxml-or-mei\">La risposta completa</a>."
    },
    {
      "q": "Un lettore in hosting invece di una libreria?",
      "a": "Flat e Soundslice sono servizi: incorpori il loro lettore, i tuoi spartiti stanno sulla loro piattaforma e paghi per utente. Una libreria gira nella tua app, sui tuoi file, e puoi leggerne e modificarne il codice. <a href=\"{faq}#a-hosted-player-instead-of-a-library\">La risposta completa</a>."
    },
    {
      "q": "Sincronizzazione con audio e video?",
      "a": "Integrata in alphaTab. Con OSMD muovi il cursore in base al clock del tuo lettore, usando i timestamp e il tempo che OSMD legge dallo spartito; OSMD Extended, la versione per gli sponsor, ha un suo lettore audio. <a href=\"{faq}#can-i-sync-osmd-with-my-own-audio-video-or-midi\">La risposta completa</a>."
    }
  ],
  "faqMore": "Altro nelle {link}.",
  "faqLink": "FAQ per sviluppatori",
  "servicesH2": "Servizi in hosting, non librerie",
  "servicesLead": "Se preferisci incorporare un lettore in hosting piuttosto che distribuire una libreria, questi vendono un lettore in hosting per spartiti. I tuoi spartiti e i tuoi utenti stanno sulla loro piattaforma.",
  "services": {
    "flat": "Un visualizzatore ed editor in hosting da incorporare, fatturato in base agli utenti unici al mese; un’API REST gratuita per gli spartiti salvati su Flat; e un OMR che trasforma PDF e foto in MusicXML o MIDI.",
    "soundslice": "Un lettore in hosting con notazione sincronizzata al video, concesso in licenza ai siti didattici in base agli utenti unici al mese (100 dollari USA al mese per i primi 200, 50 centesimi per ognuno in più, al 21 novembre 2026)."
  },
  "maintainersH2": "Per chi mantiene una libreria: dicci dove sbagliamo",
  "maintainers": "Se mantieni VexFlow, Verovio, alphaTab o abcjs e una cella è sbagliata o non aggiornata, scrivi a {email}. La correggiamo entro una settimana, con la fonte che ci indichi."
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'c857a9b45350';
