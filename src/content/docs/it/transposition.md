---
title: Trasporto
navTitle: Trasporto
seoTitle: "Trasportare MusicXML nel browser"
description: Trasporta spartiti con OpenSheetMusicDisplay di un numero di semitoni, per tutto lo spartito o uno strumento, con il calcolatore che scrive le note nella nuova tonalità.
sourceHash: 705c0ab87c5a
---

# Trasporto

OSMD trasporta uno spartito caricato di un numero di semitoni. Prima ha bisogno di un calcolatore di trasposizione; senza, `Transpose` non fa nulla. Partendo da uno spartito già disegnato (vedi [Primi passi](/docs/)):

<osmd-sample name="transposition/transpose.js"></osmd-sample>

`render()` applica la modifica: non serve caricare di nuovo lo spartito né chiamare `updateGraphic()`. I numeri negativi trasportano verso il basso.

`IntervalTransposeCalculator` ([pull request 1770](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1770)) trasporta per intervallo, così le note vengono scritte secondo la nuova tonalità: un la diesis in do maggiore diventa un sol diesis in si bemolle maggiore, non un la bemolle. Il vecchio `TransposeCalculator` c’è ancora. Entrambi fanno parte dell’OSMD pubblico, con la sua licenza BSD-3.

## Un solo strumento

<osmd-sample name="transposition/instrument.js"></osmd-sample>

Il `Transpose` di uno strumento si somma a quello dello spartito: dopo i 3 semitoni in su qui sopra e questi 2 in giù, la prima nota della scala, un do, viene disegnata come re bemolle. Usalo per una parte di uno spartito più grande, per esempio un clarinetto in si bemolle, scritto un tono sopra i suoni reali (`Transpose = 2`).

## Più spartiti in una pagina

In OSMD 3.0 ogni istanza ha il suo calcolatore ([pull request 2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)). Fino alla 2.3.1 il calcolatore era condiviso da tutti gli OSMD della pagina: impostarlo su uno spartito lo impostava anche sugli altri.
