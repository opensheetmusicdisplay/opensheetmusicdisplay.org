---
title: Primi passi con OSMD
navTitle: Primi passi
seoTitle: "Primi passi: MusicXML in JavaScript"
description: Installa OpenSheetMusicDisplay da npm, carica un file MusicXML e mostralo come spartito nel browser, con o senza bundler. Ogni blocco di codice qui gira nella nostra CI.
sourceHash: 03cba66ce99d
---

# Primi passi

OSMD legge un file MusicXML e lo disegna come spartito in un elemento della tua pagina, in SVG. Installalo, dagli un elemento, carica e disegna: non serve altro per il primo spartito.

## Installazione

<osmd-sample name="getting-started/install.sh"></osmd-sample>

## Il tuo primo spartito

La pagina ha bisogno di un elemento in cui OSMD possa disegnare. Con un bundler come Vite:

<osmd-sample name="getting-started/index.html"></osmd-sample>

Poi carica un file MusicXML e disegnalo:

<osmd-sample name="getting-started/score.js"></osmd-sample>

`load()` accetta un URL, una stringa MusicXML, un documento XML o un `Blob`, da file `.musicxml`, `.xml` o `.mxl` compressi. Quando il file non si può leggere, la sua promise viene rifiutata con un errore che spiega perché. Carica il file da un server web: la maggior parte dei browser non permette a una pagina aperta come `file://` di richiedere altri file.

`render()` impagina lo spartito per la larghezza del suo elemento. Con `autoResize`, attivo per impostazione predefinita, OSMD lo reimpagina quando quella larghezza cambia. In OSMD 3.0 osserva l’elemento stesso, quindi conta anche una barra laterale che si apre o una scheda che viene mostrata; fino alla 2.3.1 ascoltava la finestra.

## Senza bundler

Il pacchetto contiene anche una build per il browser, `build/opensheetmusicdisplay.min.js`, che definisce `window.opensheetmusicdisplay`:

<osmd-sample name="getting-started/no-bundler.html"></osmd-sample>

Per un sito su cui le persone fanno affidamento, fissa la versione nell’indirizzo (`opensheetmusicdisplay@{osmd.latest}`) oppure servi il file tu stesso.

## Zoom

<osmd-sample name="getting-started/zoom.js"></osmd-sample>

`Zoom` con la Z maiuscola scala le note, e `render()` reimpagina lo spartito: a 0.8, ogni riga ha spazio per 1,25 volte la musica, quindi ottieni più battute per riga, non un’immagine più piccola. Nella 3.0 lo zoom resta impostato quando carichi un altro spartito; fino alla 2.3.1, `load()` lo riportava a 1.

## Dove andare adesso

- Un componente per lo spartito in [React](/docs/react/), [Vue](/docs/vue/), [Angular](/docs/angular/) o [Svelte](/docs/svelte/).
- [Il cursore](/docs/cursor/), [le opzioni](/docs/options/), [il trasporto](/docs/transposition/) e [il rendering in Node.js](/docs/node/) senza browser.
- [Il riferimento API](https://opensheetmusicdisplay.github.io/classdoc/), generato dal codice sorgente di OSMD.
- [Le domande degli sviluppatori](/docs/faq/): velocità, la versione di VexFlow, cosa non viene ancora disegnato.
- Bloccato? Chiedi su [Discord](https://discord.gg/Vmj8qSuWau) o [apri una issue](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) allegando il file MusicXML.
