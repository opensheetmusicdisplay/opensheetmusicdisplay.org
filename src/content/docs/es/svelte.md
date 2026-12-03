---
title: OSMD en Svelte
navTitle: Svelte
seoTitle: "OSMD en Svelte 5: componente de partitura"
description: Un componente de Svelte 5 que dibuja MusicXML con OpenSheetMusicDisplay en un $effect y limpia con destroy() cuando cambia la partitura o el componente desaparece.
sourceHash: 5b5d673f0573
---

# OSMD en Svelte

El `$effect` de Svelte 5 encaja bien con OSMD: créalo para el elemento, carga y dibuja, y devuelve una función que lo destruye.

<osmd-sample name="svelte/ScoreView.svelte"></osmd-sample>

Úsalo como cualquier componente: `<ScoreView url="/scores/my-score.musicxml" />`.

El [`$effect`](https://svelte.dev/docs/svelte/$effect) se ejecuta en cuanto el componente está en la página, así que para entonces `container` ya está vinculado. Se vuelve a ejecutar cuando cambia `url`, y la función que devuelve se ejecuta antes de eso y cuando el componente se destruye. Los efectos no se ejecutan durante el renderizado en el servidor, así que en SvelteKit OSMD solo se ejecuta en el navegador.

## Qué hace destroy()

`osmd.destroy()` es nuevo en OSMD 3.0. Cancela un `load()` que todavía está en curso, libera la partitura cargada, quita el observador de tamaño de OSMD, saca del elemento las páginas y el cursor de OSMD y termina la instancia. Nuestra CI compila este componente con el propio compilador de Svelte, muestra una partitura, cambia a una segunda y lo desmonta, y luego comprueba que cada instancia de OSMD que creó está destruida y que no queda ningún elemento de OSMD en la página.

Una `url` que cambia mientras un archivo todavía se está cargando destruye esa instancia antes de que llegue el archivo: su `load()` se rechaza con un `AbortError`, que el `catch` deja pasar.

## Cambio de tamaño

Con `autoResize` activado (el valor por defecto), OSMD 3.0 observa el ancho del elemento con un ResizeObserver y vuelve a maquetar la partitura 200 ms después de que el ancho deje de cambiar. Los cambios de altura, como la barra de direcciones de un teléfono que aparece y desaparece, no vuelven a dibujar la partitura. Un `render()` mientras el elemento está oculto (una pestaña que no se muestra, `display: none`) se omite, y la partitura se dibuja en cuanto el elemento tiene ancho.

## Con OSMD 2.3.1

Antes de la 3.0 no existe `destroy()`. En la 2.3.1, lo más parecido es `dispose()`: quita los listeners de OSMD, pero deja el dibujo en el elemento.
