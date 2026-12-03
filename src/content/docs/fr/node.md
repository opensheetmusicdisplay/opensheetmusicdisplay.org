---
title: Rendu dans Node.js
navTitle: Node.js, sans navigateur
seoTitle: "MusicXML en SVG ou PNG dans Node.js"
description: "Générez des partitions MusicXML en SVG ou PNG sur un serveur ou pendant un build avec OpenSheetMusicDisplay, jsdom et @napi-rs/canvas, sans navigateur."
sourceHash: d9ded2c85189
---

# Rendu dans Node.js

OSMD dessine dans un DOM, et [jsdom](https://github.com/jsdom/jsdom) en fournit un dans Node.js. Cela suffit pour le SVG ; pour le PNG, jsdom dessine son canvas avec [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas). Pas de navigateur, pas de Puppeteer :

<osmd-sample name="node/install.sh"></osmd-sample>

<osmd-sample name="node/render.mjs"></osmd-sample>

`node render.mjs my-score.musicxml my-score.svg` écrit un SVG, `… my-score.png` un PNG. Notre CI exécute ce script à chaque modification, dans les deux variantes.

## Ce que le script doit faire

- **Importer le paquet en entier.** Le paquet npm est un build CommonJS, donc dans Node.js `import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay'` échoue : prenez l’export par défaut et lisez-y `OpenSheetMusicDisplay`. Les bundlers gèrent l’import nommé pour vous.
- **Donner à OSMD les noms du navigateur.** Il cherche `window`, `document`, `DOMParser` et `Node` en variables globales. Le générateur d’images d’OSMD, qui fait le rendu des partitions de test pour ses tests de régression visuelle, en définit quelques autres ([`generateImages_browserless.mjs`](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/Util/generateImages_browserless.mjs)).
- **Donner une largeur à l’élément.** jsdom ne fait aucune mise en page, donc chaque élément a une largeur de 0 pixel. OSMD 3.0 ignore un `render()` dans un élément sans largeur ; la 2.3.1 mettait une mesure par ligne. `offsetWidth` est la largeur en pixels pour laquelle la partition est mise en page.
- **Laisser `autoResize` désactivé.** Il n’y a pas de fenêtre à redimensionner.

Sans @napi-rs/canvas, le `<canvas>` de jsdom est un simple élément et le PNG échoue, alors que le SVG fonctionne toujours. Le générateur d’images d’OSMD est passé à cette bibliothèque avec jsdom 31 ([pull request 1981](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1981)), et ses PNG ont maintenant le même rendu que dans le navigateur.

Avec `pageFormat` défini (voir [Options](/docs/options/)), une partition a plusieurs pages : un `<svg>` ou un `<canvas>` chacune, dans l’ordre.
