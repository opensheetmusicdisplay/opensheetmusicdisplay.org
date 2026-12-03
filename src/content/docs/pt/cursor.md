---
title: O cursor
navTitle: Cursor
seoTitle: "Cursor do OSMD: percorra a partitura"
description: Mostre o cursor do OpenSheetMusicDisplay, mova-o nota por nota, leia as notas embaixo dele e percorra a partitura inteira, com os nomes de altura que o seu app espera.
sourceHash: 1fecd109ad90
---

# O cursor

O cursor marca uma posição na partitura: um instante de tempo (timestamp), com cada nota ou pausa que começa ali, em qualquer parte. É o que um app de estudo move enquanto alguém toca, e o que um player acompanha. Comece com uma partitura já renderizada (veja [Primeiros passos](/docs/)):

<osmd-sample name="cursor/cursor.js"></osmd-sample>

`show()` desenha o cursor na posição dele, `next()` e `previous()` o movem um timestamp, `reset()` o leva de volta ao início e `hide()` o tira da página. `NotesUnderCursor()` devolve as notas da posição atual, pausas incluídas, que `isRest()` diferencia.

O OSMD conta as oitavas três abaixo da notação científica de alturas: o dó central é a oitava 1. `Pitch.ToStringShort(3)` soma o 3, e você recebe os nomes que a maioria dos outros softwares usa, `C4` para o dó central.

## Percorrendo a partitura inteira

<osmd-sample name="cursor/walk.js"></osmd-sample>

`cursor.Iterator` sabe onde o cursor está: `EndReached` depois do último timestamp, `CurrentMeasureIndex` contando a partir de 0. Para uma escala de dó maior em dois compassos, isto registra de `1 C4` até `2 C5`.

## Rolando junto

A opção `followCursor` rola a página a cada movimento para que o cursor fique no meio da tela, mesmo enquanto ele ainda está visível. Numa página que as pessoas rolam por conta própria enquanto o cursor se move (um player, uma tela de estudo no celular), isso puxa a página de volta a cada nota. Nesse caso, deixe a opção desligada e role você mesmo só quando o cursor sair da tela: `osmd.cursor.cursorElement` é o elemento de imagem do cursor, que você pode medir com `getBoundingClientRect()`.

## Mais de um cursor

A opção `cursorsOptions` aceita uma lista, uma entrada por cursor, cada uma com um `type` (0: as notas, 1: uma linha fina à esquerda delas, 3: o compasso inteiro, e outros), uma `color`, um `alpha` e se `followCursor` o acompanha. `osmd.cursors` guarda todos; `osmd.cursor` é o primeiro.
