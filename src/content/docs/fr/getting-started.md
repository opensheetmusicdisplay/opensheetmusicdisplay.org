---
title: Premiers pas avec OSMD
navTitle: Premiers pas
seoTitle: "Premiers pas : MusicXML en JavaScript"
description: "Installez OpenSheetMusicDisplay depuis npm, chargez un fichier MusicXML et affichez la partition dans le navigateur, avec ou sans bundler. Notre CI teste tout ce code."
sourceHash: 03cba66ce99d
---

# Premiers pas

OSMD lit un fichier MusicXML et le dessine sous forme de partition, en SVG, dans un élément de votre page. Installez-le, donnez-lui un élément, chargez, affichez : il n’en faut pas plus pour une première partition.

## Installation

<osmd-sample name="getting-started/install.sh"></osmd-sample>

## Votre première partition

La page a besoin d’un élément dans lequel OSMD dessine. Avec un bundler comme Vite :

<osmd-sample name="getting-started/index.html"></osmd-sample>

Chargez ensuite un fichier MusicXML et affichez-le :

<osmd-sample name="getting-started/score.js"></osmd-sample>

`load()` accepte une URL, une chaîne MusicXML, un document XML ou un `Blob`, à partir de fichiers `.musicxml`, `.xml` ou `.mxl` compressés. Si le fichier ne peut pas être lu, sa promesse est rejetée avec une erreur qui en donne la raison. Chargez le fichier depuis un serveur web : la plupart des navigateurs ne laissent pas une page ouverte en `file://` demander d’autres fichiers.

`render()` met la partition en page pour la largeur de son élément. Avec `autoResize`, activé par défaut, OSMD refait la mise en page quand cette largeur change. Dans OSMD 3.0, il surveille l’élément lui-même, donc une barre latérale qui s’ouvre ou un onglet qui s’affiche comptent aussi ; jusqu’à la 2.3.1, il écoutait la fenêtre.

## Sans bundler

Le paquet contient aussi un build pour le navigateur, `build/opensheetmusicdisplay.min.js`, qui définit `window.opensheetmusicdisplay` :

<osmd-sample name="getting-started/no-bundler.html"></osmd-sample>

Pour un site sur lequel des gens comptent, fixez la version dans l’adresse (`opensheetmusicdisplay@{osmd.latest}`) ou servez le fichier vous-même.

## Zoom

<osmd-sample name="getting-started/zoom.js"></osmd-sample>

`Zoom`, avec un Z majuscule, met les notes à l’échelle, et `render()` refait la mise en page de la partition : à 0.8, chaque ligne a de la place pour 1,25 fois plus de musique, vous obtenez donc plus de mesures par ligne, pas une image plus petite. En 3.0, le zoom reste réglé quand vous chargez une autre partition ; jusqu’à la 2.3.1, `load()` le remettait à 1.

## Pour aller plus loin

- Un composant de partition pour [React](/docs/react/), [Vue](/docs/vue/), [Angular](/docs/angular/) ou [Svelte](/docs/svelte/).
- [Le curseur](/docs/cursor/), [les options](/docs/options/), [la transposition](/docs/transposition/) et [l’affichage dans Node.js](/docs/node/) sans navigateur.
- [La référence de l’API](https://opensheetmusicdisplay.github.io/classdoc/), générée à partir du code source d’OSMD.
- [Les questions des développeurs](/docs/faq/) : vitesse, version de VexFlow, ce qui n’est pas encore affiché.
- Vous êtes bloqué ? Posez votre question sur [Discord](https://discord.gg/Vmj8qSuWau) ou [ouvrez un ticket](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) avec le fichier MusicXML en pièce jointe.
