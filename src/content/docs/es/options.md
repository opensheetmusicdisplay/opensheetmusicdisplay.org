---
title: Opciones
navTitle: Opciones
seoTitle: "Opciones: maquetación, páginas y hooks"
description: "Las opciones de OpenSheetMusicDisplay al crearlo o luego con setOptions(): formatos de página, maquetaciones compactas, modo oscuro y el hook onRender de OSMD 3.0."
sourceHash: 7697486dd0ac
---

# Opciones

El segundo argumento del constructor recibe las opciones. La mayoría cambia cómo se maqueta y se dibuja la partitura:

<osmd-sample name="options/options.js"></osmd-sample>

`drawingParameters` elige un preajuste: `default`, `compact`, `compacttight` (compacto con márgenes más pequeños) y algunos más. `pageFormat` acepta `A3_P`, `A4_P`, `A5_P`, `A6_P` y `Letter_P`, cada uno también con `_L` para horizontal; el valor por defecto, `Endless`, es una sola página tan larga como la música. Con el backend SVG, cada página es un elemento `<svg>`.

La lista completa es `IOSMDOptions` en la [referencia de la API](https://opensheetmusicdisplay.github.io/classdoc/interfaces/IOSMDOptions.html), cada opción con su valor por defecto.

## Cambiar las opciones más tarde

<osmd-sample name="options/set-options.js"></osmd-sample>

`setOptions()` acepta el mismo objeto que el constructor y cambia solo lo que le pasas; el siguiente `render()` lo muestra. Algunas opciones solo funcionan si se configuran antes de `load()`, entre ellas `renderSingleHorizontalStaffline` (toda la partitura en una línea) y el color por defecto de las cabezas de nota: sus descripciones en la referencia de la API lo indican.

## Hacer algo después de cada dibujado

<osmd-sample name="options/on-render.js"></osmd-sample>

Un dibujado reemplaza los elementos SVG, así que los colores y los event listeners que añadiste desaparecen después. Tras tu propia llamada a `render()` sabes cuándo pasa, pero OSMD también dibuja por su cuenta: con `autoResize` cuando cambia el ancho, y mientras dibuja una partitura por tandas. `onRender`, nuevo en OSMD 3.0, se ejecuta después de cada uno de ellos. Recibe `{ incremental, done }`: si se dibujó una tanda y si ya está dibujada toda la partitura.

## Reglas de grabado

Para un control más fino, `osmd.EngravingRules` contiene los números que usa la maquetación, como `PageLeftMargin`, en unidades de OSMD (10 píxeles con zoom 1). OSMD 3.0 eliminó 64 reglas que no tenían ningún efecto ([pull request 2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)): si tu código configura una de ellas, TypeScript te lo dice después de actualizar.
