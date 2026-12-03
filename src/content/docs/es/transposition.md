---
title: Transposición
navTitle: Transposición
seoTitle: "Transportar MusicXML en el navegador"
description: Transporta partituras con OpenSheetMusicDisplay por semitonos, enteras o por instrumento, con la calculadora de intervalos que escribe las notas en la nueva tonalidad.
sourceHash: 705c0ab87c5a
---

# Transposición

OSMD transporta una partitura cargada un número de semitonos. Primero necesita una calculadora de transposición; sin ella, `Transpose` no hace nada. Partiendo de una partitura ya dibujada (consulta [Primeros pasos](/docs/)):

<osmd-sample name="transposition/transpose.js"></osmd-sample>

`render()` aplica el cambio: no hace falta volver a cargar la partitura ni llamar a `updateGraphic()`. Los números negativos transportan hacia abajo.

`IntervalTransposeCalculator` ([pull request 1770](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1770)) transporta por intervalo, así que las notas se escriben según la nueva tonalidad: un la sostenido en do mayor se convierte en un sol sostenido en si bemol mayor, no en un la bemol. El antiguo `TransposeCalculator` sigue disponible. Ambos forman parte del OSMD público, bajo su licencia BSD-3.

## Un instrumento

<osmd-sample name="transposition/instrument.js"></osmd-sample>

El `Transpose` de un instrumento se suma al de la partitura: después de los 3 semitonos hacia arriba de antes y estos 2 hacia abajo, la primera nota de la escala, un do, se dibuja como re bemol. Úsalo para una parte de una partitura más grande, por ejemplo un clarinete en si bemol, que se escribe un tono por encima del sonido real (`Transpose = 2`).

## Varias partituras en una página

En OSMD 3.0 cada instancia tiene su propia calculadora ([pull request 2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)). Hasta la 2.3.1, todas las instancias de OSMD de la página compartían la calculadora: configurarla en una partitura la configuraba también en las demás.
