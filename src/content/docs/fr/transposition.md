---
title: Transposition
navTitle: Transposition
seoTitle: "Transposer du MusicXML dans le navigateur"
description: "Transposez des partitions par demi-tons avec OpenSheetMusicDisplay, en entier ou un instrument, avec le calculateur par intervalle qui suit la nouvelle tonalité."
sourceHash: 705c0ab87c5a
---

# Transposition

OSMD transpose une partition chargée d’un nombre de demi-tons. Il lui faut d’abord un calculateur de transposition ; sans lui, `Transpose` ne fait rien. En partant d’une partition affichée (voir [Premiers pas](/docs/)) :

<osmd-sample name="transposition/transpose.js"></osmd-sample>

`render()` applique le changement : inutile de recharger la partition ou d’appeler `updateGraphic()`. Les nombres négatifs transposent vers le bas.

`IntervalTransposeCalculator` ([pull request 1770](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1770)) transpose par intervalle, donc les notes sont orthographiées selon la nouvelle tonalité : un la dièse en do majeur devient un sol dièse en si bémol majeur, pas un la bémol. L’ancien `TransposeCalculator` est toujours là. Les deux font partie d’OSMD public, sous sa licence BSD-3.

## Un seul instrument

<osmd-sample name="transposition/instrument.js"></osmd-sample>

Le `Transpose` d’un instrument s’ajoute à celui de la partition : après les 3 demi-tons vers le haut ci-dessus et ces 2 vers le bas, la première note de la gamme, un do, est dessinée en ré bémol. Utilisez-le pour une partie d’une partition plus grande, par exemple une clarinette en si bémol, écrite un ton au-dessus des sons réels (`Transpose = 2`).

## Plusieurs partitions sur une page

Dans OSMD 3.0, chaque instance a son propre calculateur ([pull request 2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)). Jusqu’à la 2.3.1, le calculateur était partagé par tous les OSMD de la page : en définir un pour une partition le définissait aussi pour les autres.
