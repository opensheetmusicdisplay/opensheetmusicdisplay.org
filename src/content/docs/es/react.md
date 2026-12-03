---
title: OSMD en React
navTitle: React
seoTitle: "OSMD en React: un componente de partitura"
description: Un componente de React que dibuja MusicXML con OpenSheetMusicDisplay y limpia con destroy(), así cambiar de partitura o de página no deja restos. Probado en StrictMode.
sourceHash: f9df6d917bb9
---

# OSMD en React

Un solo efecto lo hace todo: crea OSMD para el elemento, carga y dibuja, y lo destruye en la limpieza.

<osmd-sample name="react/ScoreView.jsx"></osmd-sample>

Úsalo como cualquier componente: `<ScoreView url="/scores/my-score.musicxml" />`. Cuando `url` cambia, React ejecuta primero la limpieza, que destruye la instancia anterior, y luego otra vez el efecto con una nueva.

## Qué hace destroy()

`osmd.destroy()` es nuevo en OSMD 3.0, pensado para componentes. Cancela un `load()` que todavía está en curso, libera la partitura cargada, quita el observador de tamaño de OSMD, saca del elemento las páginas y el cursor de OSMD y termina la instancia. Todo lo tuyo dentro del elemento se queda. Nuestra CI monta este componente en StrictMode, lo cambia a una segunda partitura y lo desmonta, y luego comprueba que cada instancia de OSMD que creó está destruida y que no queda ningún elemento de OSMD en la página.

## StrictMode y el catch

En desarrollo, StrictMode ejecuta cada efecto dos veces: montar, limpiar, montar. La primera instancia se destruye antes de que llegue su archivo, así que su `load()` se rechaza con un `AbortError`, y el `catch` deja pasar ese caso. Una `url` que cambia mientras un archivo todavía se está cargando termina igual. Hasta OSMD 2.3.1, el segundo montaje podía dejar dos partituras en el mismo elemento; el `render()` de la 3.0 quita las páginas que una instancia anterior dejó allí.

## Cambio de tamaño

Con `autoResize` activado (el valor por defecto), OSMD 3.0 observa el ancho del elemento con un ResizeObserver y vuelve a maquetar la partitura 200 ms después de que el ancho deje de cambiar. Solo cuenta el ancho, así que la barra de direcciones de un teléfono que aparece y desaparece no vuelve a dibujar la partitura. Un `render()` mientras el elemento está oculto (una pestaña que no se muestra, `display: none`) se omite, y la partitura se dibuja en cuanto el elemento tiene ancho.

## Next.js

El componente usa hooks, así que en el App Router su archivo necesita [`'use client'`](https://nextjs.org/docs/app/api-reference/directives/use-client) al principio. Los efectos no se ejecutan en el servidor, e importar OSMD allí es seguro: solo toca el DOM cuando creas una instancia.

## Con OSMD 2.3.1

Antes de la 3.0 no existe `destroy()`. En la 2.3.1, lo más parecido es `dispose()`: quita los listeners de OSMD, pero deja el dibujo en el elemento.
