---
title: OSMD dans Vue
navTitle: Vue
seoTitle: "OSMD dans Vue 3 : un composant"
description: "Un composant monofichier Vue 3 qui affiche du MusicXML avec OpenSheetMusicDisplay et nettoie avec destroy() quand la partition change ou que le composant est démonté."
sourceHash: bd0dced2f950
---

# OSMD dans Vue

Un `watchEffect` gère tout le cycle de vie d’une partition : créer OSMD pour l’élément, charger et afficher, puis le détruire dans la fonction de nettoyage.

<osmd-sample name="vue/ScoreView.vue"></osmd-sample>

Utilisez-le comme n’importe quel composant : `<ScoreView url="/scores/my-score.musicxml" />`.

Avec `flush: 'post'`, l’effet s’exécute après que Vue a placé l’élément du composant dans la page. Il s’exécute de nouveau quand `props.url` change, et Vue appelle le nettoyage avant, puis une dernière fois quand le composant est démonté. [`useTemplateRef`](https://vuejs.org/api/composition-api-helpers.html#usetemplateref) nécessite Vue 3.5 ou plus récent.

Gardez l’instance dans une simple variable, comme ci-dessus. Si d’autre code du composant en a besoin, mettez-la dans un [`shallowRef`](https://vuejs.org/api/reactivity-advanced.html#shallowref) plutôt que dans un `ref` : un `ref` rendrait tout l’objet de la partition profondément réactif.

## Ce que fait destroy()

`osmd.destroy()` est nouveau dans OSMD 3.0. Il interrompt un `load()` encore en cours, libère la partition chargée, retire l’observateur de redimensionnement d’OSMD, enlève de l’élément les pages et le curseur d’OSMD et met fin à l’instance. Notre CI compile ce composant avec le compilateur de Vue, affiche une partition, passe à une deuxième et démonte le composant, puis vérifie que chaque instance d’OSMD créée est détruite et qu’aucun élément d’OSMD ne reste sur la page.

Si `url` change pendant qu’un fichier est encore en cours de chargement, cette instance est détruite avant que le fichier n’arrive : son `load()` est rejeté avec une `AbortError`, que le `catch` laisse passer.

## Redimensionnement

Avec `autoResize` activé (par défaut), OSMD 3.0 surveille la largeur de l’élément avec un ResizeObserver et refait la mise en page de la partition 200 ms après que la largeur a cessé de changer. Les changements de hauteur, comme la barre d’adresse d’un téléphone qui apparaît et disparaît, ne redessinent pas la partition. Un `render()` pendant que l’élément est masqué (un `v-show` désactivé, un onglet qui n’est pas affiché) est ignoré, et la partition est dessinée dès que l’élément a une largeur.

## Avec OSMD 2.3.1

Avant la 3.0, il n’y a pas de `destroy()`. Avec la 2.3.1, `dispose()` s’en rapproche le plus : il retire les écouteurs d’OSMD, mais laisse le dessin dans l’élément.
