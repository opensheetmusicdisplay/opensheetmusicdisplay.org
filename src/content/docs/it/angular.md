---
title: OSMD in Angular
navTitle: Angular
seoTitle: "OSMD in Angular: un componente spartito"
description: Un componente Angular standalone con un signal input che disegna MusicXML con OpenSheetMusicDisplay e chiama destroy() quando cambia lo spartito o sparisce il componente.
sourceHash: c236eb80a193
---

# OSMD in Angular

Un componente standalone con un signal input. Un `afterRenderEffect` crea OSMD quando la view esiste, carica e disegna, e lo distrugge nel suo cleanup.

<osmd-sample name="angular/score-view.component.ts"></osmd-sample>

Aggiungi `ScoreView` agli `imports` del componente che lo usa, poi: `<score-view url="/scores/my-score.musicxml" />`.

[`afterRenderEffect`](https://angular.dev/api/core/afterRenderEffect) viene eseguito dopo che Angular ha disegnato la view, quindi l’elemento `#container` c’è già. Viene eseguito di nuovo quando `url()` cambia; la funzione passata a `onCleanup` viene eseguita prima di allora e quando il componente viene distrutto. Gli after-render effect non girano durante il rendering lato server, quindi OSMD gira solo nel browser.

## Cosa fa destroy()

`osmd.destroy()` è nuovo in OSMD 3.0. Interrompe un `load()` ancora in corso, rilascia lo spartito caricato, rimuove il resize observer di OSMD, toglie dall’elemento le pagine e il cursore di OSMD e chiude l’istanza. La nostra CI compila questo componente in anticipo (AOT) con il compilatore di Angular, in modalità strict e con i controlli strict dei template, poi mostra uno spartito, passa a un secondo e distrugge il componente, e verifica che ogni istanza di OSMD creata sia stata distrutta e che sulla pagina non resti nessun elemento di OSMD.

Un `url` che cambia mentre un file si sta ancora caricando distrugge quell’istanza prima che arrivi il file: il suo `load()` viene rifiutato con un `AbortError`, che il `catch` lascia passare.

## Ridimensionamento

Con `autoResize` attivo (l’impostazione predefinita), OSMD 3.0 osserva la larghezza dell’elemento con un ResizeObserver e reimpagina lo spartito 200 ms dopo che la larghezza ha smesso di cambiare. I cambi di altezza, come la barra degli indirizzi di un telefono che entra ed esce, non ridisegnano lo spartito. Un `render()` mentre l’elemento è nascosto (una scheda non visibile, `display: none`) viene saltato, e lo spartito viene disegnato appena l’elemento ha una larghezza.

## Con OSMD 2.3.1

Prima della 3.0 non c’è `destroy()`. Nella 2.3.1, la cosa più vicina è `dispose()`: rimuove i listener di OSMD, ma lascia il disegno nell’elemento.
