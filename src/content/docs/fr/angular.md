---
title: OSMD dans Angular
navTitle: Angular
seoTitle: "OSMD dans Angular : un composant"
description: "Composant Angular standalone à entrée signal : il affiche du MusicXML avec OpenSheetMusicDisplay et appelle destroy() si la partition change ou si le composant disparaît."
sourceHash: c236eb80a193
---

# OSMD dans Angular

Un composant standalone avec une entrée signal. Un `afterRenderEffect` crée OSMD dès que la vue existe, charge et affiche la partition, et détruit l’instance dans sa fonction de nettoyage.

<osmd-sample name="angular/score-view.component.ts"></osmd-sample>

Ajoutez `ScoreView` aux `imports` du composant qui l’utilise, puis : `<score-view url="/scores/my-score.musicxml" />`.

[`afterRenderEffect`](https://angular.dev/api/core/afterRenderEffect) s’exécute après qu’Angular a affiché la vue, donc l’élément `#container` est là. Il s’exécute de nouveau quand `url()` change ; la fonction passée à `onCleanup` s’exécute avant, ainsi qu’à la destruction du composant. Les effets after-render ne s’exécutent pas pendant le rendu côté serveur, donc OSMD ne tourne que dans le navigateur.

## Ce que fait destroy()

`osmd.destroy()` est nouveau dans OSMD 3.0. Il interrompt un `load()` encore en cours, libère la partition chargée, retire l’observateur de redimensionnement d’OSMD, enlève de l’élément les pages et le curseur d’OSMD et met fin à l’instance. Notre CI compile ce composant à l’avance avec le compilateur d’Angular, en mode strict et avec la vérification stricte des templates, puis affiche une partition, passe à une deuxième et détruit le composant, et vérifie que chaque instance d’OSMD créée est détruite et qu’aucun élément d’OSMD ne reste sur la page.

Si `url` change pendant qu’un fichier est encore en cours de chargement, cette instance est détruite avant que le fichier n’arrive : son `load()` est rejeté avec une `AbortError`, que le `catch` laisse passer.

## Redimensionnement

Avec `autoResize` activé (par défaut), OSMD 3.0 surveille la largeur de l’élément avec un ResizeObserver et refait la mise en page de la partition 200 ms après que la largeur a cessé de changer. Les changements de hauteur, comme la barre d’adresse d’un téléphone qui apparaît et disparaît, ne redessinent pas la partition. Un `render()` pendant que l’élément est masqué (un onglet qui n’est pas affiché, `display: none`) est ignoré, et la partition est dessinée dès que l’élément a une largeur.

## Avec OSMD 2.3.1

Avant la 3.0, il n’y a pas de `destroy()`. Avec la 2.3.1, `dispose()` s’en rapproche le plus : il retire les écouteurs d’OSMD, mais laisse le dessin dans l’élément.
