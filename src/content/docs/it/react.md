---
title: OSMD in React
navTitle: React
seoTitle: "OSMD in React: un componente spartito"
description: "Un componente React che disegna MusicXML con OpenSheetMusicDisplay e fa pulizia con destroy(): cambiare spartito o pagina non lascia residui. Testato in StrictMode."
sourceHash: f9df6d917bb9
---

# OSMD in React

Un solo effect fa tutto: crea OSMD per l’elemento, carica e disegna, e lo distrugge nel cleanup.

<osmd-sample name="react/ScoreView.jsx"></osmd-sample>

Usalo come qualsiasi componente: `<ScoreView url="/scores/my-score.musicxml" />`. Quando `url` cambia, React esegue prima il cleanup, che distrugge la vecchia istanza, e poi di nuovo l’effect con una nuova.

## Cosa fa destroy()

`osmd.destroy()` è nuovo in OSMD 3.0, pensato per i componenti. Interrompe un `load()` ancora in corso, rilascia lo spartito caricato, rimuove il resize observer di OSMD, toglie dall’elemento le pagine e il cursore di OSMD e chiude l’istanza. Tutto ciò che è tuo dentro l’elemento resta. La nostra CI monta questo componente in StrictMode, lo passa a un secondo spartito e lo smonta, poi verifica che ogni istanza di OSMD creata sia stata distrutta e che sulla pagina non resti nessun elemento di OSMD.

## StrictMode e il catch

In sviluppo, StrictMode esegue ogni effect due volte: mount, cleanup, mount. La prima istanza viene distrutta prima che arrivi il suo file, quindi il suo `load()` viene rifiutato con un `AbortError`, e il `catch` lo lascia passare. Un `url` che cambia mentre un file si sta ancora caricando finisce allo stesso modo. Fino a OSMD 2.3.1, il secondo mount poteva lasciare due spartiti nello stesso elemento; il `render()` della 3.0 rimuove le pagine lasciate lì da un’istanza precedente.

## Ridimensionamento

Con `autoResize` attivo (l’impostazione predefinita), OSMD 3.0 osserva la larghezza dell’elemento con un ResizeObserver e reimpagina lo spartito 200 ms dopo che la larghezza ha smesso di cambiare. Conta solo la larghezza, quindi la barra degli indirizzi di un telefono che entra ed esce non ridisegna lo spartito. Un `render()` mentre l’elemento è nascosto (una scheda non visibile, `display: none`) viene saltato, e lo spartito viene disegnato appena l’elemento ha una larghezza.

## Next.js

Il componente usa gli hook, quindi nell’App Router il suo file ha bisogno di [`'use client'`](https://nextjs.org/docs/app/api-reference/directives/use-client) in cima. Gli effect non girano sul server, e importare OSMD lì è sicuro: tocca il DOM solo quando crei un’istanza.

## Con OSMD 2.3.1

Prima della 3.0 non c’è `destroy()`. Nella 2.3.1, la cosa più vicina è `dispose()`: rimuove i listener di OSMD, ma lascia il disegno nell’elemento.
