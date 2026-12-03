---
title: Rendering in Node.js
navTitle: Node.js, senza browser
seoTitle: "Da MusicXML a SVG o PNG in Node.js"
description: Disegna spartiti da MusicXML in SVG o PNG su un server o in uno step di build con OpenSheetMusicDisplay, jsdom e @napi-rs/canvas, senza browser.
sourceHash: d9ded2c85189
---

# Rendering in Node.js

OSMD disegna in un DOM, e [jsdom](https://github.com/jsdom/jsdom) ne fornisce uno in Node.js. Per l’SVG basta questo; per il PNG, jsdom disegna il suo canvas con [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas). Niente browser, niente Puppeteer:

<osmd-sample name="node/install.sh"></osmd-sample>

<osmd-sample name="node/render.mjs"></osmd-sample>

`node render.mjs my-score.musicxml my-score.svg` scrive un SVG, `… my-score.png` un PNG. La nostra CI esegue questo script a ogni modifica, in entrambi i modi.

## Cosa deve fare lo script

- **Importa il pacchetto per intero.** Il pacchetto npm è una build CommonJS, quindi in Node.js `import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay'` fallisce: prendi l’export predefinito e leggi `OpenSheetMusicDisplay` da lì. I bundler gestiscono per te l’import con nome.
- **Dai a OSMD i nomi del browser.** Cerca `window`, `document`, `DOMParser` e `Node` come variabili globali. Il generatore di immagini di OSMD, che disegna gli spartiti di test per i suoi test di regressione visiva, ne imposta qualcuno in più ([`generateImages_browserless.mjs`](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/Util/generateImages_browserless.mjs)).
- **Dai una larghezza all’elemento.** jsdom non impagina nulla, quindi ogni elemento è largo 0 pixel. OSMD 3.0 salta un `render()` in un elemento senza larghezza; la 2.3.1 metteva una battuta per riga. `offsetWidth` è la larghezza in pixel per cui viene impaginato lo spartito.
- **Lascia `autoResize` disattivato.** Non c’è nessuna finestra da ridimensionare.

Senza @napi-rs/canvas, il `<canvas>` di jsdom è un elemento qualsiasi e il PNG fallisce, mentre l’SVG funziona ancora. Il generatore di immagini di OSMD è passato a @napi-rs/canvas con jsdom 31 ([pull request 1981](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1981)), e ora i suoi PNG vengono disegnati come quelli del browser.

Con `pageFormat` impostato (vedi [Opzioni](/docs/options/)), uno spartito ha più pagine: un `<svg>` o un `<canvas>` ciascuna, in ordine.
