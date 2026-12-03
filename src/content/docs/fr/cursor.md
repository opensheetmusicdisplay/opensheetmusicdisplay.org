---
title: Le curseur
navTitle: Curseur
seoTitle: "Curseur OSMD : parcourir une partition"
description: "Affichez le curseur d’OpenSheetMusicDisplay, avancez-le note par note, lisez les notes sous lui et parcourez une partition, avec les noms de notes qu’attend votre app."
sourceHash: 1fecd109ad90
---

# Le curseur

Le curseur marque une position dans la partition : un instant, avec chaque note ou silence qui y commence, dans toutes les parties. C’est ce qu’une application d’entraînement fait avancer pendant que quelqu’un joue, et ce que suit un lecteur. Partez d’une partition affichée (voir [Premiers pas](/docs/)) :

<osmd-sample name="cursor/cursor.js"></osmd-sample>

`show()` dessine le curseur à sa position, `next()` et `previous()` le déplacent d’un instant, `reset()` le ramène au début et `hide()` le retire de la page. `NotesUnderCursor()` donne les notes à la position actuelle, silences compris, que `isRest()` permet de distinguer.

OSMD compte les octaves trois plus bas que la notation scientifique des hauteurs : le do central est à l’octave 1. `Pitch.ToStringShort(3)` ajoute ces 3, et vous obtenez les noms qu’utilisent la plupart des autres logiciels, `C4` pour le do central.

## Parcourir toute une partition

<osmd-sample name="cursor/walk.js"></osmd-sample>

`cursor.Iterator` sait où se trouve le curseur : `EndReached` après le dernier instant, `CurrentMeasureIndex` compté à partir de 0. Pour une gamme de do majeur sur deux mesures, ceci écrit dans la console de `1 C4` à `2 C5`.

## Faire défiler la page

L’option `followCursor` fait défiler la page à chaque déplacement pour que le curseur soit au milieu de la vue, même quand il est encore visible. Sur une page que l’utilisateur fait défiler lui-même pendant que le curseur avance (un lecteur, une vue d’entraînement sur téléphone), la page est ramenée en arrière à chaque note. Dans ce cas, laissez cette option désactivée et faites défiler vous-même, seulement quand le curseur sort de la vue : `osmd.cursor.cursorElement` est l’élément image du curseur, que vous pouvez mesurer avec `getBoundingClientRect()`.

## Plusieurs curseurs

L’option `cursorsOptions` prend une liste, une entrée par curseur, chacune avec un `type` (0 : les notes, 1 : une fine ligne à leur gauche, 3 : toute la mesure, et d’autres), une `color`, un `alpha`, et si `followCursor` le suit ou non. `osmd.cursors` les contient ; `osmd.cursor` est le premier.
