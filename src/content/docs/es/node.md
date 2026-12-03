---
title: Dibujar en Node.js
navTitle: Node.js, sin navegador
seoTitle: "MusicXML a SVG o PNG en Node.js"
description: Dibuja partituras desde MusicXML como SVG o PNG en un servidor o en un paso de compilación con OpenSheetMusicDisplay, jsdom y @napi-rs/canvas, sin navegador.
sourceHash: d9ded2c85189
---

# Dibujar en Node.js

OSMD dibuja en un DOM, y [jsdom](https://github.com/jsdom/jsdom) proporciona uno en Node.js. Eso basta para SVG; para PNG, jsdom dibuja su canvas con [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas). Sin navegador, sin Puppeteer:

<osmd-sample name="node/install.sh"></osmd-sample>

<osmd-sample name="node/render.mjs"></osmd-sample>

`node render.mjs my-score.musicxml my-score.svg` escribe un SVG, `… my-score.png` un PNG. Nuestra CI ejecuta este script en cada cambio, de las dos formas.

## Lo que tiene que hacer el script

- **Importa el paquete entero.** El paquete de npm es una compilación CommonJS, así que en Node.js `import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay'` falla: toma la exportación por defecto y lee `OpenSheetMusicDisplay` de ella. Los bundlers resuelven la importación con nombre por ti.
- **Dale a OSMD los nombres del navegador.** Busca `window`, `document`, `DOMParser` y `Node` como globales. El propio generador de imágenes de OSMD, que dibuja las partituras de prueba para sus pruebas de regresión visual, define algunos más ([`generateImages_browserless.mjs`](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/Util/generateImages_browserless.mjs)).
- **Dale un ancho al elemento.** jsdom no maqueta nada, así que cada elemento mide 0 píxeles de ancho. OSMD 3.0 omite un `render()` en un elemento sin ancho; la 2.3.1 ponía un compás en cada línea. `offsetWidth` es el ancho en píxeles para el que se maqueta la partitura.
- **Deja `autoResize` desactivado.** No hay ninguna ventana que cambie de tamaño.

Sin @napi-rs/canvas, el `<canvas>` de jsdom es un elemento normal y el PNG falla, mientras que SVG sigue funcionando. El generador de imágenes de OSMD pasó a usarlo con jsdom 31 ([pull request 1981](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1981)), y ahora sus PNG se ven como los del navegador.

Con `pageFormat` configurado (consulta [Opciones](/docs/options/)), una partitura tiene varias páginas: un `<svg>` o un `<canvas>` por página, en orden.
