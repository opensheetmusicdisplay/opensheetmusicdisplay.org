---
tagline: "Klavier üben im Browser: Die App wartet auf die richtige Note, mit Notenblatt oder fallenden Noten, MIDI-Keyboard oder Bildschirmklaviatur."
imageAlt: Die Ansicht „Notes“ von NoteCascade mit dem Anfangsthema von „Für Elise“ in einer Zeile, den gespielten Noten in Grün, einem roten Cursor auf den nächsten beiden Noten und darunter einer Klaviatur, die zeigt, welche Tasten zu drücken sind.
sourceHash: d887e39248d7
---

## Über NoteCascade

NoteCascade ist eine App zum Klavierüben, die im Browser läuft. Du öffnest ein Stück aus der Bibliothek oder eine eigene MIDI- oder MusicXML-Datei, und die App wartet, bis du die richtige Taste drückst. Du kannst eine Hand einzeln üben, ausgewählte Takte wiederholen, das Tempo ändern oder mit einem Metronom spielen, das zu frühe, zu späte und verpasste Noten markiert.

Jedes Stück hat zwei Ansichten: das Notenblatt und, für alle, die noch keine Noten lesen können, Noten, die auf eine Klaviatur fallen. NoteCascade funktioniert mit einem MIDI-Keyboard in Chrome oder Edge, mit den Tasten auf dem Bildschirm oder mit den Buchstaben einer Computertastatur.

Die Bibliothek und deine eigenen MIDI- und MusicXML-Dateien sind kostenlos und lassen sich ohne Konto öffnen. Noten aus Fotos und PDF-Seiten einzulesen erfordert ein Konto und verbraucht Credits.

## Wie es OSMD nutzt

OSMD zeichnet die Noten, während du spielst. NoteCascade schreibt jedes Stück als MusicXML, OSMD stellt es als Seite oder als eine einzige horizontale Zeile dar, und der Cursor von OSMD steht auf den Noten, die als Nächstes zu spielen sind. Gespielte Noten werden über die grafischen Noten eingefärbt.

Beim Laden eines Stücks führt die App den Cursor von OSMD einmal durch die Partitur und merkt sich, wo jede Note gezeichnet ist. Bei eingeschaltetem Metronom bewegt sich die Zeile unter einer festen Markierung hindurch, und NoteCascade verschiebt die dargestellten Noten so, dass gleiche Zeit gleiche Breite einnimmt.

## Arbeiten mit OSMD

Der Cursor und sein Iterator haben uns alles gegeben, was wir brauchten, um die gezeichneten Noten mit den Noten des Stücks zu verbinden. Eine Option, Noten proportional zur Zeit anzuordnen, würde Apps helfen, in denen das Notenblatt synchron zu einer Uhr scrollt.
