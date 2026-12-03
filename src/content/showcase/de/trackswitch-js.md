---
tagline: Ein Web-Player für die Musikforschung, der Aufnahmen, MIDI, Noten und Analyseergebnisse auf eine einzige, synchrone Zeitleiste legt.
imageAlt: trackswitch mit einer Aufnahme von Schuberts Lied „Gefrorne Tränen“. Die Partitur für Gesang und Klavier ist von OSMD dargestellt, der erste Takt orange hervorgehoben, darunter die Wellenform der Aufnahme.
sourceHash: 7d8da7e4f148
---

## Über trackswitch

trackswitch ist ein Audio-Player für das Web, gebaut, um Ergebnisse der Musikforschung zu präsentieren. Er lädt zusammengehörige Fassungen eines Stücks (Tonaufnahmen, MIDI, Noten, Analyseergebnisse) und lässt das Publikum zwischen ihnen wechseln, ohne die Wiedergabe anzuhalten. Aufnahmen mit unterschiedlichen Zeitachsen lassen sich synchronisieren, sodass ein Sprung in einer Ansicht jede andere Ansicht an die passende Stelle bringt.

Er kommt von den AudioLabs Erlangen und wurde 2017 zum ersten Mal auf der Web Audio Conference in London vorgestellt. Der Code steht unter der MIT-Lizenz und liegt auf npm als `trackswitch`, und die Website hat einen Player Builder, der einen Player aus deinen eigenen Dateien zusammenstellt.

## Wie es OSMD nutzt

Die Notenansicht stellt eine MusicXML-Partitur mit OSMD dar. Während der Wiedergabe hebt der Cursor von OSMD den aktuellen Takt hervor, und die Partitur scrollt mit der Aufnahme mit; ein Klick auf einen Takt springt zu dieser Stelle. Der Screenshot ist das eigene Tutorial „Score Following“ des Projekts, mit einer Aufführung aus dem Schubert Winterreise Dataset.
