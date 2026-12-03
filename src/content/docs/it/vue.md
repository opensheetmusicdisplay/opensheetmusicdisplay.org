---
title: OSMD in Vue
navTitle: Vue
seoTitle: "OSMD in Vue 3: un componente spartito"
description: Un single-file component di Vue 3 che disegna MusicXML con OpenSheetMusicDisplay e fa pulizia con destroy() quando lo spartito cambia o il componente viene smontato.
sourceHash: bd0dced2f950
---

# OSMD in Vue

Un `watchEffect` contiene l’intera vita di uno spartito: crea OSMD per l’elemento, carica e disegna, e lo distrugge nel cleanup.

<osmd-sample name="vue/ScoreView.vue"></osmd-sample>

Usalo come qualsiasi componente: `<ScoreView url="/scores/my-score.musicxml" />`.

Con `flush: 'post'`, l’effect viene eseguito dopo che Vue ha inserito nella pagina l’elemento del componente. Viene eseguito di nuovo quando `props.url` cambia, e Vue chiama il cleanup prima di farlo e un’ultima volta quando il componente viene smontato. [`useTemplateRef`](https://vuejs.org/api/composition-api-helpers.html#usetemplateref) richiede Vue 3.5 o successivo.

Tieni l’istanza in una variabile normale, come sopra. Se altro codice nel componente ne ha bisogno, mettila in uno [`shallowRef`](https://vuejs.org/api/reactivity-advanced.html#shallowref) invece che in un `ref`: un `ref` renderebbe reattivo in profondità l’intero oggetto dello spartito.

## Cosa fa destroy()

`osmd.destroy()` è nuovo in OSMD 3.0. Interrompe un `load()` ancora in corso, rilascia lo spartito caricato, rimuove il resize observer di OSMD, toglie dall’elemento le pagine e il cursore di OSMD e chiude l’istanza. La nostra CI compila questo componente con il compilatore di Vue, mostra uno spartito, passa a un secondo e smonta il componente, poi verifica che ogni istanza di OSMD creata sia stata distrutta e che sulla pagina non resti nessun elemento di OSMD.

Un `url` che cambia mentre un file si sta ancora caricando distrugge quell’istanza prima che arrivi il file: il suo `load()` viene rifiutato con un `AbortError`, che il `catch` lascia passare.

## Ridimensionamento

Con `autoResize` attivo (l’impostazione predefinita), OSMD 3.0 osserva la larghezza dell’elemento con un ResizeObserver e reimpagina lo spartito 200 ms dopo che la larghezza ha smesso di cambiare. I cambi di altezza, come la barra degli indirizzi di un telefono che entra ed esce, non ridisegnano lo spartito. Un `render()` mentre l’elemento è nascosto (un `v-show` disattivato, una scheda non visibile) viene saltato, e lo spartito viene disegnato appena l’elemento ha una larghezza.

## Con OSMD 2.3.1

Prima della 3.0 non c’è `destroy()`. Nella 2.3.1, la cosa più vicina è `dispose()`: rimuove i listener di OSMD, ma lascia il disegno nell’elemento.
