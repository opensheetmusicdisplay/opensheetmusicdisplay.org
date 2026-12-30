---
title: Le domande degli sviluppatori su OSMD
seoTitle: "FAQ OSMD: tempi, VexFlow, limiti, React"
description: "Quanto è veloce OSMD, perché disegna con VexFlow 1.2.93 con le nostre patch, cosa non fa ancora, file caricati, React e Vue, trasporto, zoom, sincronia con audio e video."
sourceHash: 1d71420a7ba8
---

# Le domande degli sviluppatori

Risponde il team che mantiene OSMD. Scritto per OSMD 3.0 e verificato sulla versione 3.0.0 pubblicata il 21 novembre 2026; dove la 2.x si comporta diversamente, la risposta lo dice. Manca una domanda? Chiedi su [Discord](https://discord.gg/Vmj8qSuWau).

## Quanto è veloce OSMD a disegnare?

<!-- speed-table:start (measured with benchmarks/run.mjs; the rows come from `node run.mjs --summary <results file> --html`) -->

Misurato il 21 novembre 2026 con OSMD 3.0.0 da npm, in Google Chrome 158 (headless) su un MacBook Pro con Apple M3 Pro (12 core, 36 GB, macOS 27, collegato alla corrente). Pagine A4 verticali larghe 1000 px. Lettura è `load()` con il file già scaricato, disegno è `render()`. Cinque sessioni del browser nuove, ognuna con due giri di riscaldamento e poi dieci giri misurati per ogni spartito: ogni cella è la mediana di quelle 50 esecuzioni in millisecondi, con l’esecuzione più veloce e quella più lenta tra parentesi.

<!-- An HTML table, not Markdown: on a phone it scrolls inside itself, and tabindex lets a keyboard scroll it. -->
<table tabindex="0">
<caption class="sr-only">Tempi di lettura e di disegno di quattro spartiti, OSMD 3.0.0, Chrome 158 su un Apple M3 Pro, misurati il 21 novembre 2026</caption>
<thead>
<tr><th>Spartito</th><th align="right">Battute</th><th align="right">Pagine</th><th align="right">Lettura, ms</th><th align="right">Disegno, ms</th><th align="right">Totale, ms</th></tr>
</thead>
<tbody>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/MuzioClementi_SonatinaOpus36No1_Part1.xml">Clementi, Sonatina op. 36 n. 1, primo movimento</a></td><td align="right">38</td><td align="right">2</td><td align="right">9 (da 7 a 13)</td><td align="right">19 (da 13 a 23)</td><td align="right">28 (da 21 a 33)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/Dichterliebe01.xml">Schumann, Dichterliebe n. 1</a></td><td align="right">27</td><td align="right">3</td><td align="right">16 (da 13 a 20)</td><td align="right">24 (da 19 a 30)</td><td align="right">41 (da 33 a 47)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ScottJoplin_The_Entertainer.xml">Joplin, The Entertainer</a></td><td align="right">92</td><td align="right">6</td><td align="right">34 (da 30 a 43)</td><td align="right">38 (da 32 a 43)</td><td align="right">73 (da 65 a 83)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ActorPreludeSample.xml">Lee Actor, Prelude to a Tragedy (orchestra, 22 parti)</a></td><td align="right">41</td><td align="right">24</td><td align="right">77 (da 70 a 88)</td><td align="right">149 (da 139 a 193)</td><td align="right">226 (da 210 a 267)</td></tr>
</tbody>
</table>

Gli spartiti sono file di test del repository di OSMD; il preludio di Actor è il più grande. Il primo spartito dopo l’apertura della pagina richiede più tempo, mentre Chrome compila il codice di OSMD: circa 90 ms invece di 28 ms per la sonatina di Clementi, lettura e disegno insieme. È proprio ciò che i giri di riscaldamento lasciano fuori. OSMD 2.3.1, misurato allo stesso modo, disegna entro un millisecondo da queste mediane e impiega dall’8 all’11 % in più per leggere. I tempi valgono per questo portatile; il [programma di misura e ogni esecuzione](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org/tree/main/benchmarks) sono nel repository di questo sito, così puoi misurare sulla tua macchina.

<!-- speed-table:end -->

I telefoni sono più lenti: da due a tre volte tanto nelle nostre misurazioni precedenti. Da OSMD 2.0, le skyline che evitano le collisioni tra i simboli vengono calcolate geometricamente invece di essere rilette da un canvas, il che ha reso il disegno in media 1,8 volte più veloce e fino a 4 volte, a seconda dello spartito.

Per gli spartiti lunghi, mostra subito qualcosa: `renderNext()` disegna il blocco successivo di battute e restituisce fin dove è arrivato, `enableIncrementalRenderingOnScroll()` lo chiama mentre l’utente scorre, e le opzioni `drawFromMeasureNumber` e `drawUpToMeasureNumber` disegnano solo un intervallo di battute.

## Perché OSMD disegna con VexFlow 1.2.93 con le nostre patch?

Perché per OSMD le versioni più recenti non disegnano ancora meglio, e passarci costa molto.

VexFlow 4 e 5 portano un nuovo formatter che spazia di più le note. Nei nostri test molti spartiti hanno un aspetto peggiore e occupano più spazio, il che significa più sistemi e più pagine. VexFlow 5 inoltre disegna i suoi simboli con un font musicale che la pagina carica in fase di esecuzione, Bravura o un altro font SMuFL. Funziona qualsiasi font SMuFL, un vero vantaggio, ma il font deve esserci prima che venga disegnata la prima nota. VexFlow 1.2.93 porta i suoi simboli come contorni nel codice (il font Gonville, che continua a piacerci di più).

Poi ci sono le nostre patch. OSMD 3.0.0 modifica 39 file sorgente di VexFlow 1.2.93 (`src/VexFlowPatch`, copiati sopra i sorgenti di VexFlow prima della build di OSMD), e un passaggio significa portare ognuna di quelle modifiche. Un branch su VexFlow 4 mostra fin dove arriva questo lavoro: [pull request #1139](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1139).

Quindi restiamo sulla nostra 1.2.93 con le patch e correggiamo ciò che troviamo lì. Valuteremo di nuovo quando una versione più recente di VexFlow porterà a OSMD un vantaggio chiaro.

Un numero che potresti incontrare: molti dei download settimanali di VexFlow su npm sono della versione 1.2.93. Questo dice poco su quale VexFlow scelgano le persone, perché fino alla 2.3.1 ogni installazione di OSMD scaricava VexFlow 1.2.93 come dipendenza. VexFlow è sempre stato dentro la build di OSMD; dalla 3.0 non viene più installato con esso ([pull request #2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)).

## Cosa non fa ancora OSMD?

Quasi tutto il MusicXML comune viene disegnato. Cosa manca, al 21 novembre 2026:

- Alcune teste di nota speciali per le percussioni ([issue #1588](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues/1588), anche tra le [limitazioni nel README](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay#limitations)).
- I segni di pedale vengono disegnati, sia le linee sia i segni, ma il pedale tonale (sostenuto) non viene ancora letto, e il lettore audio di OSMD Extended non riproduce i pedali.

OSMD è un renderer, non un editor: puoi nascondere, colorare o saltare elementi nel codice, ma non spostare o aggiungere note. Linee ondulate, tremoli tra due note e legature tra pentagrammi sono arrivati in OSMD 2.0. Hai trovato uno spartito disegnato male? [Apri una issue](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) e allega il file.

## Posso caricare file che i miei utenti caricano?

Sì, ma trattali come non attendibili. `load()` accetta un URL, una stringa, un `Document` o un `Blob` (un `File` da un `<input type="file">` lo è), e la sua promise viene rifiutata con un `Error` quando il file non si può leggere: XML malformato (con la riga e la colonna del parser), un file che non è MusicXML, un `.mxl` danneggiato. Un file che è XML valido ma MusicXML difettoso può comunque superare `load()` e far lanciare un’eccezione a `render()`. Intercetta entrambi i casi:

```js
try {
  await osmd.load(file);
  osmd.render();
} catch (error) {
  showError(`We can't show this file: ${error.message}`);
}
```

Le protezioni di OSMD contro i file ostili coprono solo due cose: il blocco della pagina (numeri con centinaia di cifre in un `<duration>` o `<divisions>`) e l’esaurimento della memoria (un valore enorme in `<staves>`, `<staff-lines>` o `<tremolo>`). Entrambe sono arrivate nella 3.0 ([pull request #2008](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2008), [#2009](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2009)); nella 2.x alcuni errori in `load()` venivano lanciati invece di rifiutare la promise ([#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)).

## Come uso OSMD in React, Vue o un’altra single-page app?

Crea un’istanza per contenitore e chiama `osmd.destroy()` quando il componente sparisce. Interrompe un `load()` ancora in corso, rilascia lo spartito, rimuove i listener di OSMD e i suoi elementi, e non tocca il resto del contenitore:

```js
// React
useEffect(() => {
  const osmd = new OpenSheetMusicDisplay(containerRef.current);
  osmd.load(url).then(() => osmd.render()).catch((error) => {
    if (error.name !== "AbortError") { // destroy() aborted the load: not an error
      console.error(error);
    }
  });
  return () => osmd.destroy();
}, [url]);
```

In Vue, chiama `osmd.destroy()` nel cleanup dell’effect che crea OSMD, come fa la guida a Vue: Vue esegue quel cleanup anche quando il componente viene smontato, quindi `onUnmounted` non serve. Dopo `destroy()`, l’istanza è chiusa: creane una nuova per mostrare di nuovo uno spartito. Con `autoResize` (attivo per impostazione predefinita), OSMD 3.0 ridisegna solo quando cambia la larghezza del contenitore, non quella della finestra: un cambio della sola altezza non ridisegna lo spartito. `render()` salta un contenitore nascosto.

`destroy()` è nuovo nella 3.0 ([pull request #1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)). Nella 2.x, chiama `osmd.clear()` e `osmd.dispose()`, poi svuota tu il contenitore.

## Posso trasportare uno spartito?

Sì, nell’OSMD pubblico. Imposta un calcolatore di trasposizione, poi il numero di semitoni, poi disegna:

```js
import { OpenSheetMusicDisplay, IntervalTransposeCalculator } from "opensheetmusicdisplay";

osmd.TransposeCalculator = new IntervalTransposeCalculator();
osmd.Sheet.Transpose = 3; // up a minor third
osmd.render();
```

`IntervalTransposeCalculator` sposta ogni nota dello stesso intervallo, come “Trasporta cromaticamente” di MuseScore, così una nota fuori tonalità mantiene la sua funzione. Il `TransposeCalculator` predefinito conta solo i semitoni e scrive ogni nota secondo la nuova armatura di chiave: un la♯ in do maggiore, trasportato un tono sotto in si♭ maggiore, diventa la♭ invece di sol♯. Nella 3.0 ogni istanza di OSMD ha il suo calcolatore; nella 2.x un solo calcolatore era condiviso da tutte le istanze della pagina ([pull request #2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)).

## Come faccio lo zoom?

```js
osmd.Zoom = 0.8; // 80 %
osmd.render();
```

`Zoom` con la Z maiuscola, seguito da `render()`: OSMD reimpagina lo spartito, quindi con uno zoom più piccolo entrano più battute in una riga. Nella 3.0 lo zoom resta quando carichi un altro spartito; fino alla 2.3.1, `load()` lo riportava a 1.

## Posso colorare le note come feedback, per esempio di rosso e di verde?

Sì. Per modifiche immediate, cambia direttamente l’elemento SVG di una nota: `osmd.cursor.GNotesUnderCursor()` restituisce le note sotto il cursore, e il `getSVGGElement()` di ciascuna il suo disegno. La pagina del wiki [Exploring the Demo](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Exploring-the-Demo) mostra come. Per colorare l’intero spartito, usa le opzioni `coloringMode`, `defaultColorNotehead` e `colorStemsLikeNoteheads`, poi disegna. Il cursore percorre lo spartito nota per nota, quindi sai sempre quali note sono quelle correnti.

Illuminare i tasti di una tastiera virtuale non è integrato; è un buon primo progetto, o un lavoro di [sviluppo su misura](/custom-development/).

## Posso sincronizzare OSMD con il mio audio, video o MIDI?

Non così com’è, ma OSMD ti dà ciò che serve. L’iteratore del cursore sa dove si trova nello spartito e a quale tempo: `osmd.cursor.Iterator.CurrentEnrolledTimestamp` (in semibrevi, con i ritornelli eseguiti per esteso) e `CurrentBpm`. Sposta il cursore con `osmd.cursor.next()` ogni volta che il clock del tuo lettore supera la nota successiva. [stringsync](https://github.com/stringsync/stringsync) sincronizzava così audio e video con una versione più vecchia di OSMD.

OSMD Extended, la [versione per gli sponsor](/sponsor/), ha un lettore audio il cui cursore segue la musica. Se ti serve la sincronizzazione con audio e video già integrata, alphaTab ce l’ha: vedi [OSMD a confronto](/compare/). Ascoltare una tastiera MIDI o un microfono e confrontare ciò che viene suonato con lo spartito è [sviluppo su misura](/custom-development/).

## Un lettore in hosting invece di una libreria?

Flat e Soundslice vendono spartiti come servizio. Incorpori il loro lettore nella tua pagina, i tuoi spartiti stanno sulla loro piattaforma, e paghi in base agli utenti che lo aprono ogni mese. Ottieni la riproduzione e, con Soundslice, la notazione sincronizzata al video, senza costruire nulla di tutto ciò.

Una libreria come OSMD gira dentro la tua app, sui tuoi file, anche offline se vuoi, e puoi leggerne e modificarne ogni riga. Il lettore lo costruisci tu intorno a essa. Quale delle due fa per te dipende da se gli spartiti sono una funzione del tuo prodotto o il prodotto stesso. I servizi e i loro prezzi sono in [OSMD a confronto](/compare/).

## Quanta memoria richiede il lettore audio?

I suoni occupano memoria per ogni strumento dello spartito, quindi caricali quando l’utente preme Play, non quando si apre la pagina.

## Posso sostituire il motore audio del lettore?

In OSMD Extended, sì: implementa l’interfaccia `IAudioPlayer` (`playSound`, `stopSound`, `loadSoundFont` e qualche altro metodo) e passala al costruttore del `PlaybackManager`. Il lettore predefinito usa campioni SoundFont.

## Ritornelli, D.C., D.S. e coda: OSMD li gestisce?

Sì. L’impaginazione li disegna, e il lettore audio di OSMD Extended esegue ritornelli e salti nell’ordine giusto, con il cursore che segue.

## Posso mostrare lo spartito come un’unica riga infinita, o a pagine?

Una riga: passa l’opzione `renderSingleHorizontalStaffline: true` prima di caricare lo spartito. OSMD tiene una riga larga al massimo 32.767 pixel (`EngravingRules.SheetMaximumWidth`, il limite di dimensione del Canvas), quindi uno spartito molto lungo continua su una seconda riga.

Pagine: imposta l’opzione `pageFormat`, per esempio `"A4_P"` o `"Letter_L"`. OSMD impila le pagine in verticale; per mostrarne due affiancate, posiziona tu i loro SVG.

## Posso modificare uno spartito dopo la lettura, prima che venga disegnato?

Sì: un modulo che implementa `IAfterSheetReadingModule` riceve lo spartito dopo la lettura e prima del disegno. La maggior parte delle altre modifiche passa dalle opzioni (`IOSMDOptions`) e da `EngravingRules`.

## Cosa cambia se aggiorno dalla 2.x alla 3.0?

La 3.0 è una versione major per via delle modifiche all’API; porta anche 31 correzioni di bug, molte nell’impaginazione. La maggior parte delle app si aggiorna senza modifiche. Cosa potrebbe richiederne:

- Non ci sono più 64 `EngravingRules` che non avevano effetto, per esempio `BeamWidth` e `StemMinLength`: rimuovi le righe che le impostano ([pull request #2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)).
- Il calcolatore di trasposizione, la symbol factory e la tabella dei volumi delle dinamiche appartengono a ogni istanza invece che all’intera pagina ([#2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002), [#2006](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2006)).
- OSMD scrive i log con un suo logger, chiamato "OSMD": `setLogLevel()` non cambia più il root logger di loglevel e non scrive più in `localStorage` ([#2003](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2003)).
- OSMD non aggiunge più `last()`, `contains()` e `clear()` ad `Array.prototype` ([#2001](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2001)).
- I membri deprecati sono stati rimossi, tra cui le opzioni skyline WebGL ([#2005](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2005)).
- Installare OSMD non installa più `vexflow` e `loglevel`, che sono comunque dentro la sua build: se la tua app importa direttamente uno dei due, aggiungilo al tuo `package.json` ([#2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)).
- Un `load()` sostituito da un altro `load()`, da `clear()` o da `dispose()` viene rifiutato con un `AbortError` invece di risolversi, quindi il suo `.then(() => osmd.render())` non viene eseguito ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).
- Gli errori per una stringa o un documento XML rifiutano la promise di `load()` invece di essere lanciati, con nuovi messaggi ([#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)).
- `load()` e `clear()` mantengono `osmd.Zoom` invece di riportarlo a 1 ([#1999](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1999)).
- `render()` rimuove dal contenitore solo le pagine di OSMD, quindi i tuoi elementi restano; con `autoResize`, OSMD segue la larghezza del contenitore, non solo quella della finestra ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).
- Novità: `destroy()` e l’opzione `onRender` ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).

Le [note di rilascio della 3.0.0](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0) elencano ogni modifica incompatibile e le correzioni di bug.

## Posso usare OSMD in un’app commerciale closed source?

Sì. OSMD ha licenza BSD-3-Clause: usalo ovunque, conserva la nota di licenza. OSMD Extended, la versione per gli sponsor, ha condizioni proprie, spiegate nella [pagina per gli sponsor](/sponsor/).

## MusicXML o MEI?

MusicXML è il formato con cui i programmi di notazione si scambiano gli spartiti: MuseScore, Finale, Sibelius e Dorico lo esportano tutti. MEI (della Music Encoding Initiative) è un formato XML pensato per le edizioni critiche: può registrare fonti, varianti e decisioni editoriali, per cui MusicXML non ha elementi.

OSMD legge MusicXML e `.mxl` compresso. Se le tue fonti sono in MEI o Humdrum, Verovio è più adatto; legge anche MusicXML. Vedi [OSMD a confronto](/compare/).
