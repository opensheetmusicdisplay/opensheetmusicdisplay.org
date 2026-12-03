---
title: Il cursore
navTitle: Cursore
seoTitle: "Il cursore di OSMD: spartito passo passo"
description: Mostra il cursore di OpenSheetMusicDisplay, spostalo nota per nota, leggi le note sotto di esso e percorri lo spartito, con i nomi delle note che la tua app si aspetta.
sourceHash: 1fecd109ad90
---

# Il cursore

Il cursore segna una posizione nello spartito: un timestamp, con ogni nota o pausa che inizia lì in qualsiasi parte. È ciò che un’app di studio sposta in avanti mentre qualcuno suona, e ciò che segue un lettore. Parti da uno spartito già disegnato (vedi [Primi passi](/docs/)):

<osmd-sample name="cursor/cursor.js"></osmd-sample>

`show()` disegna il cursore nella sua posizione, `next()` e `previous()` lo spostano di un timestamp, `reset()` lo riporta all’inizio e `hide()` lo toglie dalla pagina. `NotesUnderCursor()` restituisce le note nella posizione corrente, pause comprese, che `isRest()` distingue.

OSMD conta le ottave tre più in basso rispetto alla notazione scientifica delle altezze: il do centrale è l’ottava 1. `Pitch.ToStringShort(3)` aggiunge il 3, così ottieni i nomi che usa la maggior parte degli altri software, `C4` per il do centrale.

## Percorrere uno spartito intero

<osmd-sample name="cursor/walk.js"></osmd-sample>

`cursor.Iterator` sa dove si trova il cursore: `EndReached` dopo l’ultimo timestamp, `CurrentMeasureIndex` contando da 0. Per una scala di do maggiore in due battute questo scrive nel log da `1 C4` fino a `2 C5`.

## Scorrere insieme al cursore

L’opzione `followCursor` fa scorrere la pagina a ogni spostamento in modo che il cursore stia al centro della vista, anche quando è ancora visibile. In una pagina che le persone scorrono da sole mentre il cursore si muove (un lettore, una vista di studio su un telefono), questo riporta indietro la pagina a ogni nota. Lì lasciala disattivata e scorri tu solo quando il cursore esce dalla vista: `osmd.cursor.cursorElement` è l’elemento immagine del cursore, che puoi misurare con `getBoundingClientRect()`.

## Più di un cursore

L’opzione `cursorsOptions` accetta una lista, una voce per cursore, ognuna con un `type` (0: le note, 1: una linea sottile alla loro sinistra, 3: l’intera battuta, e altri), un `color`, un `alpha` e se `followCursor` lo segue. `osmd.cursors` li contiene; `osmd.cursor` è il primo.
