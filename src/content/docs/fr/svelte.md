---
title: OSMD dans Svelte
navTitle: Svelte
seoTitle: "OSMD dans Svelte 5 : un composant"
description: "Un composant Svelte 5 qui affiche du MusicXML avec OpenSheetMusicDisplay dans un $effect et appelle destroy() quand la partition change ou que le composant est retiré."
sourceHash: 5b5d673f0573
---

# OSMD dans Svelte

Le `$effect` de Svelte 5 convient bien à OSMD : créer OSMD pour l’élément, charger et afficher, puis renvoyer une fonction qui le détruit.

<osmd-sample name="svelte/ScoreView.svelte"></osmd-sample>

Utilisez-le comme n’importe quel composant : `<ScoreView url="/scores/my-score.musicxml" />`.

Le [`$effect`](https://svelte.dev/docs/svelte/$effect) s’exécute dès que le composant est dans la page, donc `container` est lié à ce moment-là. Il s’exécute de nouveau quand `url` change, et la fonction qu’il renvoie s’exécute avant, ainsi qu’à la destruction du composant. Les effets ne s’exécutent pas pendant le rendu côté serveur, donc dans SvelteKit OSMD ne tourne que dans le navigateur.

## Ce que fait destroy()

`osmd.destroy()` est nouveau dans OSMD 3.0. Il interrompt un `load()` encore en cours, libère la partition chargée, retire l’observateur de redimensionnement d’OSMD, enlève de l’élément les pages et le curseur d’OSMD et met fin à l’instance. Notre CI compile ce composant avec le compilateur de Svelte, affiche une partition, passe à une deuxième et démonte le composant, puis vérifie que chaque instance d’OSMD créée est détruite et qu’aucun élément d’OSMD ne reste sur la page.

Si `url` change pendant qu’un fichier est encore en cours de chargement, cette instance est détruite avant que le fichier n’arrive : son `load()` est rejeté avec une `AbortError`, que le `catch` laisse passer.

## Redimensionnement

Avec `autoResize` activé (par défaut), OSMD 3.0 surveille la largeur de l’élément avec un ResizeObserver et refait la mise en page de la partition 200 ms après que la largeur a cessé de changer. Les changements de hauteur, comme la barre d’adresse d’un téléphone qui apparaît et disparaît, ne redessinent pas la partition. Un `render()` pendant que l’élément est masqué (un onglet qui n’est pas affiché, `display: none`) est ignoré, et la partition est dessinée dès que l’élément a une largeur.

## Avec OSMD 2.3.1

Avant la 3.0, il n’y a pas de `destroy()`. Avec la 2.3.1, `dispose()` s’en rapproche le plus : il retire les écouteurs d’OSMD, mais laisse le dessin dans l’élément.
