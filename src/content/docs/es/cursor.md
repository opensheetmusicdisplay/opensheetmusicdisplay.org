---
title: El cursor
navTitle: Cursor
seoTitle: "Cursor de OSMD: recorre una partitura"
description: Muestra el cursor de OpenSheetMusicDisplay, muévelo nota por nota, lee las notas bajo él y recorre una partitura entera con los nombres de notas que espera tu app.
sourceHash: 1fecd109ad90
---

# El cursor

El cursor marca una posición en la partitura: un instante de tiempo, con cada nota o silencio que empieza ahí en cualquier parte. Es lo que una app de práctica va moviendo mientras alguien toca, y lo que sigue un reproductor. Parte de una partitura ya dibujada (consulta [Primeros pasos](/docs/)):

<osmd-sample name="cursor/cursor.js"></osmd-sample>

`show()` dibuja el cursor en su posición, `next()` y `previous()` lo mueven un instante de tiempo, `reset()` lo devuelve al principio y `hide()` lo quita de la página. `NotesUnderCursor()` da las notas de la posición actual, silencios incluidos, que `isRest()` distingue.

OSMD cuenta las octavas tres por debajo de la notación científica de alturas: el do central es la octava 1. `Pitch.ToStringShort(3)` suma el 3, así que obtienes los nombres que usa la mayoría del resto del software, `C4` para el do central.

## Recorrer una partitura entera

<osmd-sample name="cursor/walk.js"></osmd-sample>

`cursor.Iterator` sabe dónde está el cursor: `EndReached` después del último instante de tiempo, `CurrentMeasureIndex` contando desde 0. Para una escala de do mayor en dos compases, esto escribe en la consola desde `1 C4` hasta `2 C5`.

## Desplazarse con el cursor

La opción `followCursor` desplaza la página en cada movimiento para que el cursor quede en el centro de la vista, incluso mientras todavía es visible. En una página que la gente desplaza por su cuenta mientras el cursor se mueve (un reproductor, una vista de práctica en un teléfono), eso devuelve la página a su sitio en cada nota. En ese caso, déjala desactivada y desplaza tú la página solo cuando el cursor salga de la vista: `osmd.cursor.cursorElement` es el elemento de imagen del cursor, que puedes medir con `getBoundingClientRect()`.

## Más de un cursor

La opción `cursorsOptions` acepta una lista, una entrada por cursor, cada una con un `type` (0: las notas, 1: una línea fina a su izquierda, 3: el compás entero, y más), un `color`, un `alpha` y si `followCursor` lo sigue. `osmd.cursors` los contiene; `osmd.cursor` es el primero.
