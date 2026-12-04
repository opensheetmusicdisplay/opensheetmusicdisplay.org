---
tagline: Geiger:innen sehen beim Notenlesen auf iPhone oder iPad, welche Saite und welchen Finger sie nehmen.
imageAlt: Brahms’ Wiegenlied auf dem iPad, mit Saitennamen und Fingerzahlen unter den Noten. Das ausgewählte E4 ist als erster Finger auf der D-Saite markiert.
sourceHash: b1510414a40b
---

## Über Violin Spark

Violin Spark hilft Geiger:innen, die Noten auf der Notenzeile mit den Fingerpositionen auf dem Instrument zu verbinden. Tippe auf eine Note, um Tonhöhe, Saite und Finger zusammen zu sehen. Im iPad-Screenshot von *Brahms’ Wiegenlied* wird das hervorgehobene E4 mit dem ersten Finger auf der D-Saite gespielt. Im App Store heißt die App *Violin Fingering: Sheet Music*.

## Wie es OSMD nutzt

OpenSheetMusicDisplay 2.1.2 setzt MusicXML-Partituren als SVG. Nach jedem Layout liest Violin Spark `AbsolutePosition.x` aus jeder grafischen Note. Mit dieser Koordinate platziert es Saite und Finger in einer eigenen SVG-Ebene mittig unter dem Notenkopf, und mit den Grenzen der Notenzeilen von OSMD hält es die Beschriftungen von der Notation fern. Die Beschriftungen bleiben ausgerichtet, wenn man hineinzoomt oder ein Takt in die nächste Zeile rückt.

Die App behält Fingersätze bei, die im MusicXML stehen, und schlägt für Noten ohne Fingersatz im unterstützten Tonumfang der Geige eine Saite und einen Finger vor. Im [annotierten Ausschnitt aus *Scarborough Fair*](https://a442.org/#osmd) kannst du die Beschriftungen ein- und ausschalten.
