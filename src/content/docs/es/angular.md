---
title: OSMD en Angular
navTitle: Angular
seoTitle: "OSMD en Angular: componente de partitura"
description: Un componente standalone de Angular con un input de signal que dibuja MusicXML con OpenSheetMusicDisplay y llama a destroy() si cambia la partitura o se va el componente.
sourceHash: c236eb80a193
---

# OSMD en Angular

Un componente standalone con un input de signal. Un `afterRenderEffect` crea OSMD en cuanto existe la vista, carga y dibuja, y lo destruye en su limpieza.

<osmd-sample name="angular/score-view.component.ts"></osmd-sample>

Añade `ScoreView` a los `imports` del componente que lo usa, y luego: `<score-view url="/scores/my-score.musicxml" />`.

[`afterRenderEffect`](https://angular.dev/api/core/afterRenderEffect) se ejecuta después de que Angular haya renderizado la vista, así que el elemento `#container` ya está ahí. Se vuelve a ejecutar cuando cambia `url()`; la función que se pasa a `onCleanup` se ejecuta antes de eso y cuando el componente se destruye. Los efectos after-render no se ejecutan durante el renderizado en el servidor, así que OSMD solo se ejecuta en el navegador.

## Qué hace destroy()

`osmd.destroy()` es nuevo en OSMD 3.0. Cancela un `load()` que todavía está en curso, libera la partitura cargada, quita el observador de tamaño de OSMD, saca del elemento las páginas y el cursor de OSMD y termina la instancia. Nuestra CI compila este componente de antemano (AOT) con el propio compilador de Angular, en modo estricto y con comprobación estricta de plantillas; luego muestra una partitura, cambia a una segunda y destruye el componente, y comprueba que cada instancia de OSMD que creó está destruida y que no queda ningún elemento de OSMD en la página.

Una `url` que cambia mientras un archivo todavía se está cargando destruye esa instancia antes de que llegue el archivo: su `load()` se rechaza con un `AbortError`, que el `catch` deja pasar.

## Cambio de tamaño

Con `autoResize` activado (el valor por defecto), OSMD 3.0 observa el ancho del elemento con un ResizeObserver y vuelve a maquetar la partitura 200 ms después de que el ancho deje de cambiar. Los cambios de altura, como la barra de direcciones de un teléfono que aparece y desaparece, no vuelven a dibujar la partitura. Un `render()` mientras el elemento está oculto (una pestaña que no se muestra, `display: none`) se omite, y la partitura se dibuja en cuanto el elemento tiene ancho.

## Con OSMD 2.3.1

Antes de la 3.0 no existe `destroy()`. En la 2.3.1, lo más parecido es `dispose()`: quita los listeners de OSMD, pero deja el dibujo en el elemento.
