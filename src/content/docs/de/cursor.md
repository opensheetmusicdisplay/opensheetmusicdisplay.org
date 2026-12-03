---
title: Der Cursor
navTitle: Cursor
seoTitle: "OSMD-Cursor: durch eine Partitur gehen"
description: Den Cursor von OpenSheetMusicDisplay zeigen, Note für Note bewegen, die Noten darunter lesen und eine ganze Partitur durchgehen, mit den Tonnamen, die deine App erwartet.
sourceHash: 1fecd109ad90
---

# Der Cursor

Der Cursor markiert eine Position in der Partitur: einen Zeitpunkt, mit jeder Note und jeder Pause, die dort in irgendeiner Stimme beginnt. Ihn bewegt eine Übe-App mit, während jemand spielt, und ihm folgt ein Player. Fang mit einer dargestellten Partitur an (siehe [Erste Schritte](/docs/)):

<osmd-sample name="cursor/cursor.js"></osmd-sample>

`show()` zeichnet den Cursor an seiner Position, `next()` und `previous()` bewegen ihn um einen Zeitpunkt, `reset()` bringt ihn zurück an den Anfang, und `hide()` nimmt ihn von der Seite. `NotesUnderCursor()` liefert die Noten an der aktuellen Position, Pausen eingeschlossen, die du mit `isRest()` unterscheidest.

OSMD zählt Oktaven drei tiefer als die wissenschaftliche Tonhöhennotation: Das eingestrichene C ist Oktave 1. `Pitch.ToStringShort(3)` addiert die 3, so bekommst du die Namen, die die meiste andere Software verwendet, `C4` für das eingestrichene C.

## Eine ganze Partitur durchgehen

<osmd-sample name="cursor/walk.js"></osmd-sample>

`cursor.Iterator` weiß, wo der Cursor steht: `EndReached` nach dem letzten Zeitpunkt, `CurrentMeasureIndex` von 0 an gezählt. Für eine C-Dur-Tonleiter in zwei Takten gibt das `1 C4` bis `2 C5` aus.

## Mitscrollen

Die Option `followCursor` scrollt die Seite bei jeder Bewegung so, dass der Cursor in der Mitte der Ansicht steht, auch wenn er noch sichtbar ist. Auf einer Seite, die man selbst scrollt, während sich der Cursor bewegt (ein Player, eine Übeansicht auf dem Handy), zieht das die Seite bei jeder Note zurück. Lass sie dort aus und scroll selbst, nur wenn der Cursor die Ansicht verlässt: `osmd.cursor.cursorElement` ist das Bildelement des Cursors, das du mit `getBoundingClientRect()` ausmessen kannst.

## Mehr als ein Cursor

Die Option `cursorsOptions` nimmt eine Liste, einen Eintrag pro Cursor, jeder mit einem `type` (0: die Noten, 1: eine dünne Linie links davon, 3: der ganze Takt, und weitere), einer `color`, einem `alpha` und der Angabe, ob `followCursor` ihm folgt. `osmd.cursors` enthält sie; `osmd.cursor` ist der erste.
