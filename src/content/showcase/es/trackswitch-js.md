---
tagline: "Un reproductor web para la investigación musical: grabaciones, MIDI, partituras y resultados de análisis en una línea de tiempo alineada."
imageAlt: trackswitch con una grabación de la canción "Gefrorne Tränen" de Schubert. La partitura para voz y piano está dibujada por OSMD con el primer compás resaltado en naranja, encima de la forma de onda de la grabación.
sourceHash: 7d8da7e4f148
---

## Sobre trackswitch

trackswitch es un reproductor de audio para la web, creado para presentar resultados de investigación musical. Carga versiones relacionadas de una pieza (grabaciones de audio, MIDI, partituras, resultados de análisis) y permite a quien escucha cambiar entre ellas sin detener la reproducción. Las grabaciones que están en líneas de tiempo distintas se pueden alinear, de modo que al saltar a un punto en una, todas las demás vistas se mueven al lugar correspondiente.

Viene de los AudioLabs de Erlangen y se presentó por primera vez en la Web Audio Conference de Londres en 2017. El código tiene licencia MIT y está en npm como `trackswitch`, y el sitio tiene un Player Builder que arma un reproductor con tus propios archivos.

## Cómo usa OSMD

La vista de partitura dibuja una partitura MusicXML con OSMD. Durante la reproducción, el cursor de OSMD resalta el compás actual y la partitura se desplaza junto con la grabación; al hacer clic en un compás, la reproducción salta a ese pasaje. La captura de pantalla es el propio tutorial Score Following del proyecto, con una interpretación del Schubert Winterreise Dataset.
