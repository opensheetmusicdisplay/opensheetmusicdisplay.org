---
title: OSMD dans React
navTitle: React
seoTitle: "OSMD dans React : un composant"
description: "Un composant React qui affiche du MusicXML avec OpenSheetMusicDisplay et nettoie avec destroy() : changer de partition ou de page ne laisse rien. Testé en StrictMode."
sourceHash: f9df6d917bb9
---

# OSMD dans React

Un seul effet fait tout : créer OSMD pour l’élément, charger et afficher, puis le détruire dans la fonction de nettoyage.

<osmd-sample name="react/ScoreView.jsx"></osmd-sample>

Utilisez-le comme n’importe quel composant : `<ScoreView url="/scores/my-score.musicxml" />`. Quand `url` change, React exécute d’abord le nettoyage, qui détruit l’ancienne instance, puis de nouveau l’effet avec une nouvelle.

## Ce que fait destroy()

`osmd.destroy()` est nouveau dans OSMD 3.0, conçu pour les composants. Il interrompt un `load()` encore en cours, libère la partition chargée, retire l’observateur de redimensionnement d’OSMD, enlève de l’élément les pages et le curseur d’OSMD et met fin à l’instance. Ce que vous avez placé vous-même dans l’élément reste. Notre CI monte ce composant en StrictMode, le fait passer à une deuxième partition et le démonte, puis vérifie que chaque instance d’OSMD créée est détruite et qu’aucun élément d’OSMD ne reste sur la page.

## StrictMode et le catch

En développement, StrictMode exécute chaque effet deux fois : montage, nettoyage, montage. La première instance est détruite avant l’arrivée de son fichier, donc son `load()` est rejeté avec une `AbortError`, et le `catch` laisse passer ce rejet-là. Si `url` change pendant qu’un fichier est encore en cours de chargement, cela se termine de la même façon. Jusqu’à OSMD 2.3.1, le second montage pouvait laisser deux partitions dans le même élément ; le `render()` de la 3.0 retire les pages qu’une instance précédente y a laissées.

## Redimensionnement

Avec `autoResize` activé (par défaut), OSMD 3.0 surveille la largeur de l’élément avec un ResizeObserver et refait la mise en page de la partition 200 ms après que la largeur a cessé de changer. Seule la largeur compte, donc la barre d’adresse d’un téléphone qui apparaît et disparaît ne redessine pas la partition. Un `render()` pendant que l’élément est masqué (un onglet qui n’est pas affiché, `display: none`) est ignoré, et la partition est dessinée dès que l’élément a une largeur.

## Next.js

Le composant utilise des hooks, donc dans l’App Router son fichier a besoin de [`'use client'`](https://nextjs.org/docs/app/api-reference/directives/use-client) en tête. Les effets ne s’exécutent pas sur le serveur, et y importer OSMD ne pose pas de problème : il ne touche au DOM que quand vous créez une instance.

## Avec OSMD 2.3.1

Avant la 3.0, il n’y a pas de `destroy()`. Avec la 2.3.1, `dispose()` s’en rapproche le plus : il retire les écouteurs d’OSMD, mais laisse le dessin dans l’élément.
