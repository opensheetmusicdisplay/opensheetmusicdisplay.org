---
title: Options
navTitle: Options
seoTitle: "Options OSMD : mise en page, pages, hooks"
description: "Réglez les options d’OpenSheetMusicDisplay à la création ou avec setOptions() : formats de page, mises en page compactes, mode sombre et le hook onRender d’OSMD 3.0."
sourceHash: 7697486dd0ac
---

# Options

Le deuxième argument du constructeur reçoit les options. La plupart changent la façon dont la partition est mise en page et dessinée :

<osmd-sample name="options/options.js"></osmd-sample>

`drawingParameters` choisit un préréglage : `default`, `compact`, `compacttight` (compact avec des marges plus petites) et quelques autres. `pageFormat` accepte `A3_P`, `A4_P`, `A5_P`, `A6_P` et `Letter_P`, chacun aussi avec `_L` pour le format paysage ; la valeur par défaut, `Endless`, est une seule page aussi longue que la musique. Avec le backend SVG, chaque page est un élément `<svg>`.

La liste complète est `IOSMDOptions` dans la [référence de l’API](https://opensheetmusicdisplay.github.io/classdoc/interfaces/IOSMDOptions.html), chaque option avec sa valeur par défaut.

## Changer les options plus tard

<osmd-sample name="options/set-options.js"></osmd-sample>

`setOptions()` prend le même objet que le constructeur et ne change que ce que vous lui donnez ; le `render()` suivant en tient compte. Quelques options ne fonctionnent que si elles sont définies avant `load()`, parmi elles `renderSingleHorizontalStaffline` (toute la partition sur une seule ligne) et la couleur par défaut des têtes de notes : leur description dans la référence de l’API le précise.

## Agir après chaque rendu

<osmd-sample name="options/on-render.js"></osmd-sample>

Un rendu remplace les éléments SVG, donc les couleurs et les écouteurs d’événements que vous avez ajoutés disparaissent ensuite. Après votre propre appel à `render()`, vous savez quand cela arrive, mais OSMD effectue aussi des rendus de lui-même : avec `autoResize` quand la largeur change, et quand il dessine une partition par lots. `onRender`, nouveau dans OSMD 3.0, s’exécute après chacun d’eux. Il reçoit `{ incremental, done }` : si un lot a été dessiné, et si toute la partition est maintenant dessinée.

## Règles de gravure

Pour un contrôle plus fin, `osmd.EngravingRules` contient les valeurs qu’utilise la mise en page, comme `PageLeftMargin`, dans les unités d’OSMD (10 pixels au zoom 1). OSMD 3.0 a supprimé 64 règles qui n’avaient aucun effet ([pull request 2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)) : si votre code définit l’une d’elles, TypeScript vous le signale après la mise à jour.
