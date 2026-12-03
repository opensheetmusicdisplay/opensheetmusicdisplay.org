---
title: OSMD in Svelte
navTitle: Svelte
seoTitle: "OSMD in Svelte 5: un componente spartito"
description: Un componente Svelte 5 che disegna MusicXML con OpenSheetMusicDisplay in un $effect e fa pulizia con destroy() quando lo spartito cambia o il componente viene distrutto.
sourceHash: 5b5d673f0573
---

# OSMD in Svelte

L’`$effect` di Svelte 5 si adatta bene a OSMD: crealo per l’elemento, carica e disegna, e restituisci una funzione che lo distrugge.

<osmd-sample name="svelte/ScoreView.svelte"></osmd-sample>

Usalo come qualsiasi componente: `<ScoreView url="/scores/my-score.musicxml" />`.

L’[`$effect`](https://svelte.dev/docs/svelte/$effect) viene eseguito quando il componente è nella pagina, quindi a quel punto `container` è già collegato. Viene eseguito di nuovo quando `url` cambia, e la funzione che restituisce viene eseguita prima di allora e quando il componente viene distrutto. Gli effect non girano durante il rendering lato server, quindi in SvelteKit OSMD gira solo nel browser.

## Cosa fa destroy()

`osmd.destroy()` è nuovo in OSMD 3.0. Interrompe un `load()` ancora in corso, rilascia lo spartito caricato, rimuove il resize observer di OSMD, toglie dall’elemento le pagine e il cursore di OSMD e chiude l’istanza. La nostra CI compila questo componente con il compilatore di Svelte, mostra uno spartito, passa a un secondo e smonta il componente, poi verifica che ogni istanza di OSMD creata sia stata distrutta e che sulla pagina non resti nessun elemento di OSMD.

Un `url` che cambia mentre un file si sta ancora caricando distrugge quell’istanza prima che arrivi il file: il suo `load()` viene rifiutato con un `AbortError`, che il `catch` lascia passare.

## Ridimensionamento

Con `autoResize` attivo (l’impostazione predefinita), OSMD 3.0 osserva la larghezza dell’elemento con un ResizeObserver e reimpagina lo spartito 200 ms dopo che la larghezza ha smesso di cambiare. I cambi di altezza, come la barra degli indirizzi di un telefono che entra ed esce, non ridisegnano lo spartito. Un `render()` mentre l’elemento è nascosto (una scheda non visibile, `display: none`) viene saltato, e lo spartito viene disegnato appena l’elemento ha una larghezza.

## Con OSMD 2.3.1

Prima della 3.0 non c’è `destroy()`. Nella 2.3.1, la cosa più vicina è `dispose()`: rimuove i listener di OSMD, ma lascia il disegno nell’elemento.
