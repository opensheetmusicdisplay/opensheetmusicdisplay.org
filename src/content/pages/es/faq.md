---
title: Preguntas de desarrolladores sobre OSMD
seoTitle: "FAQ: velocidad, VexFlow, límites, React"
description: "Cuán rápido dibuja OSMD, por qué usa un VexFlow 1.2.93 con parches, qué no hace aún, archivos subidos, React y Vue, transposición, zoom, sincronizar audio y video."
sourceHash: 1d71420a7ba8
---

# Preguntas de desarrolladores

Respuestas del equipo que mantiene OSMD. Escrito para OSMD 3.0 y comprobado con la versión 3.0.0 publicada el 21 de noviembre de 2026; cuando la 2.x se comporta de otra forma, la respuesta lo dice. ¿Falta una pregunta? Hazla en [Discord](https://discord.gg/Vmj8qSuWau).

## ¿Cuán rápido dibuja OSMD?

<!-- speed-table:start (measured with benchmarks/run.mjs; the rows come from `node run.mjs --summary <results file> --html`) -->

Medido el 21 de noviembre de 2026 con OSMD 3.0.0 de npm, en Google Chrome 158 (headless) en un MacBook Pro con un Apple M3 Pro (12 núcleos, 36 GB, macOS 27, conectado a la corriente). Páginas A4 verticales de 1000 px de ancho. Leer es `load()` con el archivo ya descargado, dibujar es `render()`. Cinco sesiones nuevas del navegador, cada una con dos rondas de calentamiento y luego diez rondas medidas de cada partitura: cada celda es la mediana de esas 50 ejecuciones en milisegundos, con la ejecución más rápida y la más lenta entre paréntesis.

<!-- An HTML table, not Markdown: on a phone it scrolls inside itself, and tabindex lets a keyboard scroll it. -->
<table tabindex="0">
<caption class="sr-only">Tiempos de lectura y de dibujo de cuatro partituras, OSMD 3.0.0, Chrome 158 en un Apple M3 Pro, medidos el 21 de noviembre de 2026</caption>
<thead>
<tr><th>Partitura</th><th align="right">Compases</th><th align="right">Páginas</th><th align="right">Leer, ms</th><th align="right">Dibujar, ms</th><th align="right">Total, ms</th></tr>
</thead>
<tbody>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/MuzioClementi_SonatinaOpus36No1_Part1.xml">Clementi, Sonatina op. 36 n.º 1, primer movimiento</a></td><td align="right">38</td><td align="right">2</td><td align="right">9 (7 a 13)</td><td align="right">19 (13 a 23)</td><td align="right">28 (21 a 33)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/Dichterliebe01.xml">Schumann, Dichterliebe n.º 1</a></td><td align="right">27</td><td align="right">3</td><td align="right">16 (13 a 20)</td><td align="right">24 (19 a 30)</td><td align="right">41 (33 a 47)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ScottJoplin_The_Entertainer.xml">Joplin, The Entertainer</a></td><td align="right">92</td><td align="right">6</td><td align="right">34 (30 a 43)</td><td align="right">38 (32 a 43)</td><td align="right">73 (65 a 83)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ActorPreludeSample.xml">Lee Actor, Prelude to a Tragedy (orquesta, 22 partes)</a></td><td align="right">41</td><td align="right">24</td><td align="right">77 (70 a 88)</td><td align="right">149 (139 a 193)</td><td align="right">226 (210 a 267)</td></tr>
</tbody>
</table>

Las partituras son archivos de prueba del repositorio de OSMD; el preludio de Actor es el más grande de ellos. La primera partitura después de abrir la página tarda más, mientras Chrome compila el código de OSMD: unos 90 ms en lugar de 28 ms para la sonatina de Clementi, lectura y dibujo juntos. Eso es lo que dejan fuera las rondas de calentamiento. OSMD 2.3.1, medido de la misma forma, dibuja con menos de un milisegundo de diferencia respecto a estas medianas y tarda entre un 8 y un 11 % más en leer. Los tiempos valen para este portátil; el [programa de medición y cada ejecución](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org/tree/main/benchmarks) están en el repositorio de este sitio, así que puedes medir en tu propia máquina.

<!-- speed-table:end -->

Los teléfonos son más lentos: entre dos y tres veces más en nuestras mediciones anteriores. Desde OSMD 2.0, las skylines que evitan que los símbolos choquen se calculan geométricamente en lugar de leerse de vuelta desde un canvas, lo que hizo el dibujo 1,8 veces más rápido de media y hasta 4 veces, según la partitura.

Para partituras largas, muestra algo enseguida: `renderNext()` dibuja la siguiente tanda de compases y devuelve hasta dónde llegó, `enableIncrementalRenderingOnScroll()` lo llama mientras el usuario se desplaza, y las opciones `drawFromMeasureNumber` y `drawUpToMeasureNumber` dibujan solo un rango de compases.

## ¿Por qué OSMD dibuja con un VexFlow 1.2.93 con parches?

Porque, para OSMD, las versiones más recientes todavía no dibujan mejor, y el cambio cuesta mucho.

VexFlow 4 y 5 traen un nuevo formateador que espacia más las notas. En nuestras pruebas, muchas partituras se ven peor con él y ocupan más espacio, lo que significa más sistemas y más páginas. VexFlow 5 además dibuja sus símbolos con una tipografía musical que la página carga en tiempo de ejecución, Bravura u otra tipografía SMuFL. Sirve cualquier tipografía SMuFL, una ventaja real, pero la tipografía tiene que estar disponible antes de que se dibuje la primera nota. VexFlow 1.2.93 lleva sus símbolos como contornos en su código (la tipografía Gonville, que sigue siendo nuestra favorita).

Luego están nuestros parches. OSMD 3.0.0 modifica 39 de los archivos fuente de VexFlow 1.2.93 (`src/VexFlowPatch`, que se copia sobre el código fuente de VexFlow antes de compilar OSMD), y un cambio de versión implica portar cada una de esas modificaciones. Una rama sobre VexFlow 4 muestra hasta dónde llega eso: [pull request #1139](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1139).

Así que nos quedamos con nuestra 1.2.93 con parches y corregimos lo que encontramos allí. Volveremos a mirarlo cuando un VexFlow más reciente le aporte a OSMD una ventaja clara.

Un número con el que puedes encontrarte: muchas de las descargas semanales de VexFlow en npm son de la versión 1.2.93. Eso dice poco sobre qué VexFlow elige la gente, porque hasta la 2.3.1 cada instalación de OSMD descargaba VexFlow 1.2.93 como dependencia. VexFlow siempre ha ido incluido en la compilación de OSMD; desde la 3.0 ya no se instala con él ([pull request #2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)).

## ¿Qué no hace OSMD todavía?

Casi todo el MusicXML habitual se dibuja. Lo que falta, a 21 de noviembre de 2026:

- Algunas cabezas de nota especiales de percusión ([issue #1588](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues/1588), también en las [limitaciones del README](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay#limitations)).
- Las marcas de pedal se dibujan, tanto las líneas como los signos, pero el pedal tonal (sostenuto) todavía no se lee, y el reproductor de audio de OSMD Extended no reproduce los pedales.

OSMD es un renderizador, no un editor: puedes ocultar, colorear u omitir elementos desde el código, pero no mover ni añadir notas. Las líneas onduladas, los trémolos entre dos notas y las ligaduras de expresión entre pentagramas llegaron con OSMD 2.0. ¿Encontraste una partitura que se dibuja mal? [Abre un issue](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) y adjunta el archivo.

## ¿Puedo cargar archivos que suben mis usuarios?

Sí, pero trátalos como no confiables. `load()` acepta una URL, una cadena, un `Document` o un `Blob` (un `File` de un `<input type="file">` lo es), y su promesa se rechaza con un `Error` cuando el archivo no se puede leer: XML mal formado (con la línea y la columna del parser), un archivo que no es MusicXML, un `.mxl` dañado. Un archivo que es XML válido pero MusicXML defectuoso todavía puede pasar `load()` y hacer que `render()` lance una excepción. Captura ambos casos:

```js
try {
  await osmd.load(file);
  osmd.render();
} catch (error) {
  showError(`We can't show this file: ${error.message}`);
}
```

Las protecciones de OSMD contra archivos hostiles cubren solo dos cosas: que la página se congele (números con cientos de dígitos en un `<duration>` o `<divisions>`) y que se agote la memoria (un valor enorme en `<staves>`, `<staff-lines>` o `<tremolo>`). Ambas llegaron con la 3.0 ([pull request #2008](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2008), [#2009](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2009)); en la 2.x, algunos errores de `load()` se lanzaban en lugar de rechazar la promesa ([#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)).

## ¿Cómo uso OSMD en React, Vue u otra single-page app?

Crea una instancia por contenedor y llama a `osmd.destroy()` cuando el componente desaparezca. Cancela un `load()` que todavía está en curso, libera la partitura, quita los listeners de OSMD y sus propios elementos, y deja en paz el resto del contenedor:

```js
// React
useEffect(() => {
  const osmd = new OpenSheetMusicDisplay(containerRef.current);
  osmd.load(url).then(() => osmd.render()).catch((error) => {
    if (error.name !== "AbortError") { // destroy() aborted the load: not an error
      console.error(error);
    }
  });
  return () => osmd.destroy();
}, [url]);
```

En Vue, llama a `osmd.destroy()` en la limpieza del efecto que crea OSMD, como hace la guía de Vue: Vue ejecuta esa limpieza también cuando el componente se desmonta, así que `onUnmounted` no hace falta. Después de `destroy()`, la instancia terminó: crea una nueva para volver a mostrar una partitura. Con `autoResize` (activado por defecto), OSMD 3.0 vuelve a dibujar solo cuando cambia el ancho del contenedor, no el de la ventana: un cambio solo de altura no vuelve a dibujar la partitura. `render()` omite un contenedor oculto.

`destroy()` es nuevo en la 3.0 ([pull request #1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)). En la 2.x, llama a `osmd.clear()` y `osmd.dispose()`, y luego vacía el contenedor por tu cuenta.

## ¿Puedo transportar una partitura?

Sí, en el OSMD público. Configura una calculadora de transposición, luego el número de semitonos, y dibuja:

```js
import { OpenSheetMusicDisplay, IntervalTransposeCalculator } from "opensheetmusicdisplay";

osmd.TransposeCalculator = new IntervalTransposeCalculator();
osmd.Sheet.Transpose = 3; // up a minor third
osmd.render();
```

`IntervalTransposeCalculator` mueve cada nota el mismo intervalo, como "transportar cromáticamente" en MuseScore, así que una nota fuera de la tonalidad conserva su función. El `TransposeCalculator` por defecto solo cuenta semitonos y escribe cada nota según la nueva armadura: un la♯ en do mayor, transportado un tono abajo a si♭ mayor, se convierte en la♭ en lugar de sol♯. En la 3.0 cada instancia de OSMD tiene su propia calculadora; en la 2.x todas las instancias de la página compartían una ([pull request #2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)).

## ¿Cómo hago zoom?

```js
osmd.Zoom = 0.8; // 80 %
osmd.render();
```

`Zoom` con Z mayúscula, seguido de `render()`: OSMD vuelve a maquetar la partitura, así que con un zoom más pequeño caben más compases en una línea. En la 3.0 el zoom se mantiene cuando cargas otra partitura; hasta la 2.3.1, `load()` lo volvía a poner en 1.

## ¿Puedo colorear notas como feedback, por ejemplo en rojo y verde?

Sí. Para cambios inmediatos, modifica directamente el elemento SVG de una nota: `osmd.cursor.GNotesUnderCursor()` da las notas bajo el cursor, y el `getSVGGElement()` de cada una su dibujo. La página de la wiki [Exploring the Demo](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Exploring-the-Demo) muestra cómo. Para colorear toda la partitura, usa las opciones `coloringMode`, `defaultColorNotehead` y `colorStemsLikeNoteheads`, y luego dibuja. El cursor recorre la partitura nota por nota, así que siempre sabes qué notas son las actuales.

Iluminar las teclas de un teclado virtual no viene incluido; es un buen primer proyecto, o un encargo de [desarrollo a medida](/custom-development/).

## ¿Puedo sincronizar OSMD con mi propio audio, video o MIDI?

No de serie, pero OSMD te da lo que necesitas. El iterador del cursor sabe en qué punto de la partitura está y a qué tempo: `osmd.cursor.Iterator.CurrentEnrolledTimestamp` (en redondas, con las repeticiones desplegadas) y `CurrentBpm`. Mueve el cursor con `osmd.cursor.next()` cada vez que el reloj de tu reproductor pase la siguiente nota. [stringsync](https://github.com/stringsync/stringsync) sincronizaba audio y video así con un OSMD más antiguo.

OSMD Extended, la [versión para patrocinadores](/sponsor/), tiene un reproductor de audio cuyo cursor sigue la música. Si necesitas la sincronización con audio y video integrada, alphaTab la tiene: consulta [cómo se compara OSMD](/compare/). Escuchar un teclado MIDI o un micrófono y comparar lo que se toca con la partitura es [desarrollo a medida](/custom-development/).

## ¿Un reproductor alojado en lugar de una biblioteca?

Flat y Soundslice venden partituras como servicio. Insertas su reproductor en tu página, tus partituras viven en su plataforma y pagas según los usuarios que lo abren cada mes. Obtienes reproducción y, con Soundslice, notación sincronizada con video, sin construir nada de eso.

Una biblioteca como OSMD funciona dentro de tu app, con tus propios archivos, sin conexión si quieres, y puedes leer y modificar cada línea de su código. El reproductor lo construyes tú alrededor. Qué conviene depende de si las partituras son una función de tu producto o el producto en sí. Los servicios y sus precios están en [cómo se compara OSMD](/compare/).

## ¿Cuánta memoria necesita el reproductor de audio?

Los sonidos ocupan memoria por cada instrumento de la partitura, así que cárgalos cuando el usuario pulse Reproducir, no al abrir la página.

## ¿Puedo reemplazar el motor de sonido del reproductor de audio?

En OSMD Extended, sí: implementa la interfaz `IAudioPlayer` (`playSound`, `stopSound`, `loadSoundFont` y algunas más) y pásala al constructor del `PlaybackManager`. El reproductor por defecto usa muestras SoundFont.

## ¿OSMD maneja repeticiones, D.C., D.S. y coda?

Sí. La maquetación las dibuja, y el reproductor de audio de OSMD Extended reproduce las repeticiones y los saltos en orden, con el cursor siguiéndolos.

## ¿Puedo mostrar la partitura como una sola línea sin fin, o en páginas?

Una línea: pasa la opción `renderSingleHorizontalStaffline: true` antes de cargar la partitura. OSMD mantiene cada línea en un máximo de 32.767 píxeles de ancho (`EngravingRules.SheetMaximumWidth`, el límite de tamaño de Canvas), así que una partitura muy larga continúa en una segunda línea.

Páginas: configura la opción `pageFormat`, por ejemplo `"A4_P"` o `"Letter_L"`. OSMD apila las páginas en vertical; para mostrar dos una al lado de la otra, coloca sus SVG por tu cuenta.

## ¿Puedo cambiar una partitura después de leerla y antes de dibujarla?

Sí: un módulo que implementa `IAfterSheetReadingModule` recibe la partitura después de la lectura y antes del dibujo. La mayoría de los demás cambios pasan por las opciones (`IOSMDOptions`) y `EngravingRules`.

## ¿Qué cambia al actualizar de la 2.x a la 3.0?

La 3.0 es una versión mayor por los cambios en la API; además trae 31 correcciones de bugs, muchas de ellas en la maquetación. La mayoría de las apps se actualizan sin cambios. Lo que puede necesitar uno:

- Desaparecen 64 `EngravingRules` que no tenían ningún efecto, por ejemplo `BeamWidth` y `StemMinLength`: quita las líneas que las configuran ([pull request #2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)).
- La calculadora de transposición, la fábrica de símbolos y la tabla de volumen de las dinámicas pertenecen a cada instancia en lugar de a toda la página ([#2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002), [#2006](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2006)).
- OSMD registra sus mensajes con su propio logger, llamado "OSMD": `setLogLevel()` ya no cambia el logger raíz de loglevel ni escribe en `localStorage` ([#2003](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2003)).
- OSMD ya no añade `last()`, `contains()` ni `clear()` a `Array.prototype` ([#2001](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2001)).
- Se eliminan los miembros obsoletos, entre ellos las opciones de skyline con WebGL ([#2005](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2005)).
- Instalar OSMD ya no instala `vexflow` ni `loglevel`, que de todos modos van incluidos en su compilación: si tu app importa uno de ellos directamente, añádelo a tu propio `package.json` ([#2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)).
- Un `load()` al que reemplaza otro `load()`, `clear()` o `dispose()` se rechaza con un `AbortError` en lugar de resolverse, así que su `.then(() => osmd.render())` no se ejecuta ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).
- Los errores de una cadena o un documento XML rechazan la promesa de `load()` en lugar de lanzarse, con mensajes nuevos ([#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)).
- `load()` y `clear()` conservan `osmd.Zoom` en lugar de volver a ponerlo en 1 ([#1999](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1999)).
- `render()` quita del contenedor solo las páginas propias de OSMD, así que tus propios elementos se quedan; con `autoResize`, OSMD sigue el ancho del contenedor, no solo el de la ventana ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).
- Nuevo: `destroy()` y la opción `onRender` ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).

Las [notas de la versión 3.0.0](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0) enumeran cada cambio incompatible y las correcciones de bugs.

## ¿Puedo usar OSMD en una app comercial de código cerrado?

Sí. OSMD tiene licencia BSD-3-Clause: úsalo donde quieras y conserva el aviso de licencia. OSMD Extended, la versión para patrocinadores, tiene sus propias condiciones, explicadas en la [página de patrocinio](/sponsor/).

## ¿MusicXML o MEI?

MusicXML es el formato que intercambian los programas de notación: MuseScore, Finale, Sibelius y Dorico lo exportan. MEI (de la Music Encoding Initiative) es un formato XML pensado para ediciones académicas: puede registrar fuentes, variantes y decisiones editoriales, para las que MusicXML no tiene elementos.

OSMD lee MusicXML y `.mxl` comprimido. Si tus fuentes son MEI o Humdrum, Verovio encaja mejor; también lee MusicXML. Consulta [cómo se compara OSMD](/compare/).
