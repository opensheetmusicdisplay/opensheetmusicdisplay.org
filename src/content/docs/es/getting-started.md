---
title: Primeros pasos con OSMD
navTitle: Primeros pasos
seoTitle: "Primeros pasos: MusicXML en JavaScript"
description: Instala OpenSheetMusicDisplay desde npm, carga un MusicXML y dibújalo como partitura en el navegador, con o sin bundler. Cada bloque de código se ejecuta en nuestra CI.
sourceHash: 03cba66ce99d
---

# Primeros pasos

OSMD lee un archivo MusicXML y lo dibuja como partitura, en SVG, dentro de un elemento de tu página. Instálalo, dale un elemento, carga y dibuja: eso es todo lo que necesita una primera partitura.

## Instalación

<osmd-sample name="getting-started/install.sh"></osmd-sample>

## Tu primera partitura

La página necesita un elemento en el que OSMD pueda dibujar. Con un bundler como Vite:

<osmd-sample name="getting-started/index.html"></osmd-sample>

Luego carga un archivo MusicXML y dibújalo:

<osmd-sample name="getting-started/score.js"></osmd-sample>

`load()` acepta una URL, una cadena de MusicXML, un documento XML o un `Blob`, de archivos `.musicxml`, `.xml` o `.mxl` comprimidos. Cuando el archivo no se puede leer, su promesa se rechaza con un error que dice por qué. Carga el archivo desde un servidor web: la mayoría de los navegadores no permiten que una página abierta como `file://` solicite otros archivos.

`render()` maqueta la partitura para el ancho de su elemento. Con `autoResize`, activado por defecto, OSMD vuelve a maquetarla cuando ese ancho cambia. En OSMD 3.0 observa el propio elemento, así que también cuenta una barra lateral que se abre o una pestaña que se muestra; hasta la 2.3.1 escuchaba a la ventana.

## Sin bundler

El paquete también contiene una versión para el navegador, `build/opensheetmusicdisplay.min.js`, que define `window.opensheetmusicdisplay`:

<osmd-sample name="getting-started/no-bundler.html"></osmd-sample>

Para un sitio del que dependen otras personas, fija la versión en la dirección (`opensheetmusicdisplay@{osmd.latest}`) o sirve el archivo desde tu propio servidor.

## Zoom

<osmd-sample name="getting-started/zoom.js"></osmd-sample>

`Zoom` con Z mayúscula escala las notas, y `render()` vuelve a maquetar la partitura: con 0,8, cada línea tiene espacio para 1,25 veces más música, así que obtienes más compases por línea, no una imagen más pequeña. En la 3.0 el zoom se mantiene cuando cargas otra partitura; hasta la 2.3.1, `load()` lo volvía a poner en 1.

## Cómo seguir

- Un componente de partitura para [React](/docs/react/), [Vue](/docs/vue/), [Angular](/docs/angular/) o [Svelte](/docs/svelte/).
- [El cursor](/docs/cursor/), [las opciones](/docs/options/), [la transposición](/docs/transposition/) y [el renderizado en Node.js](/docs/node/) sin navegador.
- [La referencia de la API](https://opensheetmusicdisplay.github.io/classdoc/), generada a partir del código fuente de OSMD.
- [Preguntas de desarrolladores](/docs/faq/): velocidad, la versión de VexFlow, lo que todavía no se dibuja.
- ¿Te atascaste? Pregunta en [Discord](https://discord.gg/Vmj8qSuWau) o [abre un issue](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) con el archivo MusicXML adjunto.
