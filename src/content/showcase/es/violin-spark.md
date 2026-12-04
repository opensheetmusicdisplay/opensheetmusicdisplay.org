---
tagline: Los violinistas pueden ver qué cuerda y qué dedo usar mientras leen una partitura en iPhone o iPad.
imageAlt: Canción de cuna de Brahms en el iPad, con los nombres de las cuerdas y los números de dedo debajo de las notas. La nota E4 seleccionada está marcada como primer dedo en la cuerda re.
sourceHash: b1510414a40b
---

## Sobre Violin Spark

Violin Spark ayuda a los violinistas a relacionar las notas del pentagrama con las posiciones de los dedos en el instrumento. Pulsa una nota para ver a la vez su altura, la cuerda y el dedo. En la captura de pantalla del iPad con la *Canción de cuna de Brahms*, el E4 resaltado se toca con el primer dedo en la cuerda re. En el App Store, la app aparece como *Violin Fingering: Sheet Music*.

## Cómo usa OSMD

OpenSheetMusicDisplay 2.1.2 hace el grabado musical de las partituras MusicXML en SVG. Tras cada maquetación, Violin Spark lee `AbsolutePosition.x` de cada nota gráfica. Usa esa coordenada para centrar la cuerda y el dedo bajo la cabeza de la nota en una capa SVG aparte, y los límites de los pentagramas de OSMD para mantener las etiquetas apartadas de la notación. Las etiquetas siguen alineadas cuando quien toca amplía la vista o un compás pasa a la línea siguiente.

La app conserva las digitaciones escritas en el MusicXML y, dentro del registro del violín que admite, sugiere una cuerda y un dedo para las notas sin digitación. Puedes activar y desactivar las etiquetas en el [fragmento anotado de *Scarborough Fair*](https://a442.org/#osmd).
