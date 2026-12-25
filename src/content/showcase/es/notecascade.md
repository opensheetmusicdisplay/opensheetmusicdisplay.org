---
tagline: "Practica piano en el navegador: la app espera la nota correcta, con partitura o notas que caen y un teclado MIDI o en pantalla."
imageAlt: La vista “Notes” de NoteCascade con el tema inicial de Para Elisa en una sola línea, las notas tocadas en verde, un cursor rojo en las dos notas siguientes y, debajo, un teclado de piano que muestra qué teclas pulsar.
sourceHash: d887e39248d7
---

## Sobre NoteCascade

NoteCascade es una app para practicar piano que funciona en el navegador. Abres una pieza de su biblioteca o tu propio archivo MIDI o MusicXML, y la app espera hasta que pulses la tecla correcta. Puedes practicar una sola mano, repetir los compases que elijas, cambiar el tempo o tocar con un metrónomo, que marca las notas adelantadas, atrasadas y omitidas.

Cada pieza tiene dos vistas: la partitura y, para quienes todavía no leen música, notas que caen sobre un teclado. La app funciona con un teclado MIDI en Chrome o Edge, con las teclas en pantalla o con las letras del teclado de una computadora.

La biblioteca y tus propios archivos MIDI y MusicXML son gratis y se abren sin cuenta. Convertir fotos y páginas PDF de partituras en notas requiere una cuenta y consume créditos.

## Cómo usa OSMD

OSMD dibuja la partitura mientras tocas. NoteCascade escribe cada pieza como MusicXML, OSMD la dibuja como página o como una sola línea horizontal, y el cursor de OSMD se sitúa en las siguientes notas que hay que tocar. Las notas tocadas cambian de color a través de las notas gráficas.

Cuando se carga una pieza, la app recorre la partitura una vez con el cursor de OSMD y recuerda dónde está dibujada cada nota. Con el metrónomo activado, la línea se mueve bajo una marca fija, y NoteCascade desplaza las notas dibujadas para que la misma duración ocupe el mismo ancho.

## Trabajar con OSMD

El cursor y su iterador nos dieron todo lo que necesitábamos para conectar las notas dibujadas con las notas de la pieza. Una opción para espaciar las notas en proporción a su duración ayudaría a las apps en las que la partitura se desplaza siguiendo un reloj.
