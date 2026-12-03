---
title: OSMD en Vue
navTitle: Vue
seoTitle: "OSMD en Vue 3: un componente de partitura"
description: Un componente de archivo único de Vue 3 que dibuja MusicXML con OpenSheetMusicDisplay y limpia con destroy() cuando cambia la partitura o se desmonta el componente.
sourceHash: bd0dced2f950
---

# OSMD en Vue

Un `watchEffect` contiene toda la vida de una partitura: crea OSMD para el elemento, carga y dibuja, y lo destruye en la limpieza.

<osmd-sample name="vue/ScoreView.vue"></osmd-sample>

Úsalo como cualquier componente: `<ScoreView url="/scores/my-score.musicxml" />`.

Con `flush: 'post'`, el efecto se ejecuta después de que Vue haya puesto el elemento del componente en la página. Se vuelve a ejecutar cuando cambia `props.url`, y Vue llama a la limpieza antes de eso y una vez más cuando el componente se desmonta. [`useTemplateRef`](https://vuejs.org/api/composition-api-helpers.html#usetemplateref) necesita Vue 3.5 o posterior.

Guarda la instancia en una variable normal, como arriba. Si otro código del componente la necesita, ponla en un [`shallowRef`](https://vuejs.org/api/reactivity-advanced.html#shallowref) en lugar de un `ref`: un `ref` haría que todo el objeto de la partitura fuera reactivo en profundidad.

## Qué hace destroy()

`osmd.destroy()` es nuevo en OSMD 3.0. Cancela un `load()` que todavía está en curso, libera la partitura cargada, quita el observador de tamaño de OSMD, saca del elemento las páginas y el cursor de OSMD y termina la instancia. Nuestra CI compila este componente con el propio compilador de Vue, muestra una partitura, cambia a una segunda y lo desmonta, y luego comprueba que cada instancia de OSMD que creó está destruida y que no queda ningún elemento de OSMD en la página.

Una `url` que cambia mientras un archivo todavía se está cargando destruye esa instancia antes de que llegue el archivo: su `load()` se rechaza con un `AbortError`, que el `catch` deja pasar.

## Cambio de tamaño

Con `autoResize` activado (el valor por defecto), OSMD 3.0 observa el ancho del elemento con un ResizeObserver y vuelve a maquetar la partitura 200 ms después de que el ancho deje de cambiar. Los cambios de altura, como la barra de direcciones de un teléfono que aparece y desaparece, no vuelven a dibujar la partitura. Un `render()` mientras el elemento está oculto (un `v-show` desactivado, una pestaña que no se muestra) se omite, y la partitura se dibuja en cuanto el elemento tiene ancho.

## Con OSMD 2.3.1

Antes de la 3.0 no existe `destroy()`. En la 2.3.1, lo más parecido es `dispose()`: quita los listeners de OSMD, pero deja el dibujo en el elemento.
