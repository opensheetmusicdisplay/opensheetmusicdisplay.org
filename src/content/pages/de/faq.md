---
title: Fragen von Entwickler:innen zu OSMD
seoTitle: "OSMD-FAQ: Tempo, VexFlow, Grenzen, React"
description: "Wie schnell OSMD darstellt, warum es mit gepatchtem VexFlow 1.2.93 zeichnet, was es nicht kann, Uploads, React und Vue, Transponieren, Zoom, Audio, Video."
sourceHash: 1d71420a7ba8
---

# Fragen von Entwickler:innen

Beantwortet vom Team, das OSMD pflegt. Geschrieben für OSMD 3.0 und am 21. November 2026 mit dem veröffentlichten 3.0.0 geprüft; wo sich 2.x anders verhält, sagt es die Antwort. Dir fehlt eine Frage? Stell sie auf [Discord](https://discord.gg/Vmj8qSuWau).

## Wie schnell stellt OSMD dar?

<!-- speed-table:start (measured with benchmarks/run.mjs; the rows come from `node run.mjs --summary <results file> --html`) -->

Gemessen am 21. November 2026 mit OSMD 3.0.0 von npm, in Google Chrome 158 (headless) auf einem MacBook Pro mit Apple M3 Pro (12 Kerne, 36 GB, macOS 27, am Netzteil). Seiten im Format A4 hoch bei 1000 px Breite. Lesen ist `load()` mit bereits heruntergeladener Datei, Darstellen ist `render()`. Fünf frische Browser-Sitzungen, jede mit zwei Aufwärmrunden und dann zehn gemessenen Runden jeder Partitur: Jede Zelle ist der Median dieser 50 Durchläufe in Millisekunden, mit dem schnellsten und dem langsamsten Durchlauf in Klammern.

<!-- An HTML table, not Markdown: on a phone it scrolls inside itself, and tabindex lets a keyboard scroll it. -->
<table tabindex="0">
<caption class="sr-only">Lese- und Darstellungszeiten von vier Partituren, OSMD 3.0.0, Chrome 158 auf einem Apple M3 Pro, gemessen am 21. November 2026</caption>
<thead>
<tr><th>Partitur</th><th align="right">Takte</th><th align="right">Seiten</th><th align="right">Lesen, ms</th><th align="right">Darstellen, ms</th><th align="right">Zusammen, ms</th></tr>
</thead>
<tbody>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/MuzioClementi_SonatinaOpus36No1_Part1.xml">Clementi, Sonatine op. 36 Nr. 1, erster Satz</a></td><td align="right">38</td><td align="right">2</td><td align="right">9 (7 bis 13)</td><td align="right">19 (13 bis 23)</td><td align="right">28 (21 bis 33)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/Dichterliebe01.xml">Schumann, Dichterliebe Nr. 1</a></td><td align="right">27</td><td align="right">3</td><td align="right">16 (13 bis 20)</td><td align="right">24 (19 bis 30)</td><td align="right">41 (33 bis 47)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ScottJoplin_The_Entertainer.xml">Joplin, The Entertainer</a></td><td align="right">92</td><td align="right">6</td><td align="right">34 (30 bis 43)</td><td align="right">38 (32 bis 43)</td><td align="right">73 (65 bis 83)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ActorPreludeSample.xml">Lee Actor, Prelude to a Tragedy (Orchester, 22 Stimmen)</a></td><td align="right">41</td><td align="right">24</td><td align="right">77 (70 bis 88)</td><td align="right">149 (139 bis 193)</td><td align="right">226 (210 bis 267)</td></tr>
</tbody>
</table>

Die Partituren sind Testdateien aus dem Repository von OSMD; das Präludium von Actor ist die größte davon. Die erste Partitur nach dem Öffnen der Seite dauert länger, während Chrome den Code von OSMD kompiliert: etwa 90 ms statt 28 ms bei der Sonatine von Clementi, Lesen und Darstellen zusammen. Genau das lassen die Aufwärmrunden weg. OSMD 2.3.1, genauso gemessen, stellt bis auf eine Millisekunde so schnell dar wie diese Mediane und braucht zum Lesen 8 bis 11 % länger. Die Zeiten gelten für diesen Laptop; das [Messprogramm und jeder Durchlauf](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org/tree/main/benchmarks) liegen im Repository dieser Website, du kannst also auf deinem eigenen Rechner messen.

<!-- speed-table:end -->

Handys sind langsamer: in unseren früheren Messungen zwei- bis dreimal so lang. Seit OSMD 2.0 werden die Skylines, die Symbole vor Überschneidungen bewahren, geometrisch berechnet, statt aus einem Canvas zurückgelesen zu werden. Das hat die Darstellung im Schnitt 1,8-mal und je nach Partitur bis zu 4-mal schneller gemacht.

Bei langen Partituren zeig sofort etwas: `renderNext()` zeichnet den nächsten Schwung Takte und meldet, wie weit es gekommen ist, `enableIncrementalRenderingOnScroll()` ruft es auf, während gescrollt wird, und die Optionen `drawFromMeasureNumber` und `drawUpToMeasureNumber` zeichnen nur einen Bereich von Takten.

## Warum zeichnet OSMD mit einem gepatchten VexFlow 1.2.93?

Weil die neueren Versionen für OSMD noch nicht besser zeichnen, und ein Umstieg viel kostet.

VexFlow 4 und 5 bringen einen neuen Formatter, der Noten weiter auseinandersetzt. In unseren Tests sehen viele Partituren damit schlechter aus und brauchen mehr Platz, also mehr Systeme und mehr Seiten. VexFlow 5 zeichnet seine Symbole außerdem mit einer Notenschrift, die die Seite zur Laufzeit lädt, Bravura oder eine andere SMuFL-Schrift. Jede SMuFL-Schrift funktioniert, ein echter Vorteil, aber die Schrift muss da sein, bevor die erste Note gezeichnet wird. VexFlow 1.2.93 trägt seine Symbole als Umrisse im Code (die Schrift Gonville, die uns immer noch am besten gefällt).

Dazu kommen unsere Patches. OSMD 3.0.0 ändert 39 Quelldateien von VexFlow 1.2.93 (`src/VexFlowPatch`, vor dem Build von OSMD über die Quellen von VexFlow kopiert), und ein Umstieg heißt, jede dieser Änderungen zu übertragen. Ein Branch auf VexFlow 4 zeigt, wie weit das geht: [Pull Request #1139](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1139).

Darum bleiben wir bei unserem gepatchten 1.2.93 und beheben, was wir dort finden. Wir schauen wieder hin, wenn ein neueres VexFlow OSMD einen klaren Gewinn bringt.

Eine Zahl, die dir begegnen kann: Viele der wöchentlichen npm-Downloads von VexFlow sind Version 1.2.93. Das sagt wenig darüber, welches VexFlow Leute wählen, denn bis 2.3.1 hat jede Installation von OSMD VexFlow 1.2.93 als Abhängigkeit mitgeladen. VexFlow steckte schon immer im Build von OSMD; seit 3.0 wird es nicht mehr mitinstalliert ([Pull Request #2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)).

## Was kann OSMD noch nicht?

Fast jedes übliche MusicXML wird dargestellt. Was fehlt, Stand 21. November 2026:

- Einige besondere Notenköpfe für Schlagzeug ([Issue #1588](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues/1588), auch unter den [Einschränkungen im README](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay#limitations)).
- Pedalzeichen werden dargestellt, Linien wie Zeichen, aber das Sostenuto-Pedal wird noch nicht gelesen, und der Audio-Player in OSMD Extended spielt keine Pedale.

OSMD ist ein Renderer, kein Editor: Du kannst Elemente im Code ausblenden, einfärben oder überspringen, aber keine Noten verschieben oder hinzufügen. Schlangenlinien, Tremolos zwischen zwei Noten und Bögen über mehrere Notensysteme kamen mit OSMD 2.0. Du hast eine Partitur gefunden, die falsch dargestellt wird? [Eröffne ein Issue](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) und häng die Datei an.

## Kann ich Dateien laden, die meine Nutzer:innen hochladen?

Ja, aber behandle sie als nicht vertrauenswürdig. `load()` nimmt eine URL, einen String, ein `Document` oder einen `Blob` (ein `File` aus einem `<input type="file">` ist einer), und sein Promise wird mit einem `Error` abgelehnt, wenn die Datei nicht gelesen werden kann: fehlerhaftes XML (mit Zeile und Spalte des Parsers), eine Datei, die kein MusicXML ist, ein kaputtes `.mxl`. Eine Datei, die gültiges XML, aber kaputtes MusicXML ist, kann trotzdem durch `load()` kommen und `render()` einen Fehler werfen lassen. Fang beides ab:

```js
try {
  await osmd.load(file);
  osmd.render();
} catch (error) {
  showError(`We can't show this file: ${error.message}`);
}
```

Die Schutzmechanismen von OSMD gegen bösartige Dateien decken nur zwei Dinge ab: dass die Seite einfriert (Zahlen mit Hunderten von Stellen in einem `<duration>` oder `<divisions>`) und dass der Speicher ausgeht (ein riesiger Wert in `<staves>`, `<staff-lines>` oder `<tremolo>`). Beides kam mit 3.0 ([Pull Request #2008](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2008), [#2009](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2009)); in 2.x wurden manche Fehler in `load()` geworfen statt abgelehnt ([#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)).

## Wie verwende ich OSMD in React, Vue oder einer anderen Single-Page-App?

Leg eine Instanz pro Container an und ruf `osmd.destroy()` auf, wenn die Komponente verschwindet. Es bricht ein `load()` ab, das noch läuft, gibt die Partitur frei, entfernt die Listener von OSMD und seine eigenen Elemente und lässt den Rest des Containers in Ruhe:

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

In Vue ruf `osmd.destroy()` im Cleanup des Effects auf, der OSMD erzeugt, so wie in der Vue-Anleitung: Vue ruft dieses Cleanup auch auf, wenn die Komponente ausgehängt wird, darum braucht es `onUnmounted` nicht. Nach `destroy()` ist die Instanz fertig: Leg eine neue an, um wieder eine Partitur zu zeigen. Mit `autoResize` (standardmäßig an) stellt OSMD 3.0 nur neu dar, wenn sich die Breite des Containers ändert, nicht die des Fensters: Eine Änderung nur der Höhe zeichnet die Partitur nicht neu. `render()` überspringt einen versteckten Container.

`destroy()` ist neu in 3.0 ([Pull Request #1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)). In 2.x ruf `osmd.clear()` und `osmd.dispose()` auf und leere den Container dann selbst.

## Kann ich eine Partitur transponieren?

Ja, im öffentlichen OSMD. Setz einen Transpose-Rechner, dann die Zahl der Halbtöne, dann stell dar:

```js
import { OpenSheetMusicDisplay, IntervalTransposeCalculator } from "opensheetmusicdisplay";

osmd.TransposeCalculator = new IntervalTransposeCalculator();
osmd.Sheet.Transpose = 3; // up a minor third
osmd.render();
```

`IntervalTransposeCalculator` verschiebt jede Note um dasselbe Intervall, wie "chromatisch transponieren" in MuseScore, sodass eine leiterfremde Note ihre Funktion behält. Der Standard-`TransposeCalculator` zählt nur Halbtöne und schreibt jede Note nach der neuen Tonart: Ein Ais in C-Dur, einen Ganzton abwärts nach B-Dur transponiert, wird zu As statt zu Gis. In 3.0 hat jede Instanz von OSMD ihren eigenen Rechner; in 2.x teilten sich alle Instanzen auf der Seite einen ([Pull Request #2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)).

## Wie zoome ich?

```js
osmd.Zoom = 0.8; // 80 %
osmd.render();
```

`Zoom` mit großem Z, danach `render()`: OSMD setzt die Partitur neu, ein kleinerer Zoom bringt also mehr Takte in eine Zeile. In 3.0 bleibt der Zoom erhalten, wenn du eine andere Partitur lädst; bis 2.3.1 hat `load()` ihn auf 1 zurückgesetzt.

## Kann ich Noten als Feedback einfärben, etwa rot und grün?

Ja. Für sofortige Änderungen änderst du das SVG-Element einer Note direkt: `osmd.cursor.GNotesUnderCursor()` liefert die Noten unter dem Cursor und `getSVGGElement()` von jeder ihre Zeichnung. Die Wiki-Seite [Exploring the Demo](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Exploring-the-Demo) zeigt, wie. Um die ganze Partitur einzufärben, nimm die Optionen `coloringMode`, `defaultColorNotehead` und `colorStemsLikeNoteheads` und stell dann dar. Der Cursor geht Note für Note durch die Partitur, du weißt also immer, welche Noten gerade dran sind.

Tasten auf einer virtuellen Klaviatur aufleuchten zu lassen ist nicht eingebaut; das ist ein gutes erstes Projekt oder ein Fall für unsere [Auftragsentwicklung](/custom-development/).

## Kann ich OSMD mit meinem eigenen Audio, Video oder MIDI synchronisieren?

Nicht von Haus aus, aber OSMD gibt dir, was du brauchst. Der Iterator des Cursors weiß, wo er in der Partitur steht und in welchem Tempo: `osmd.cursor.Iterator.CurrentEnrolledTimestamp` (in ganzen Noten, mit ausgespielten Wiederholungen) und `CurrentBpm`. Beweg den Cursor mit `osmd.cursor.next()`, sobald die Uhr deines Players die nächste Note erreicht. [stringsync](https://github.com/stringsync/stringsync) hat so Audio und Video mit einem älteren OSMD synchronisiert.

OSMD Extended, die [Version für Sponsor:innen](/sponsor/), hat einen Audio-Player, dessen Cursor der Musik folgt. Wenn du die Synchronisation mit Audio und Video eingebaut brauchst: alphaTab hat sie, siehe [OSMD im Vergleich](/compare/). Einem MIDI-Keyboard oder einem Mikrofon zuzuhören und das Gespielte mit der Partitur zu vergleichen ist [Auftragsentwicklung](/custom-development/).

## Ein gehosteter Player statt einer Bibliothek?

Flat und Soundslice verkaufen Noten als Dienst. Du bettest ihren Player in deine Seite ein, deine Partituren liegen auf ihrer Plattform, und du zahlst nach den Nutzer:innen, die ihn jeden Monat öffnen. Du bekommst Wiedergabe und bei Soundslice Notation synchron zum Video, ohne etwas davon zu bauen.

Eine Bibliothek wie OSMD läuft in deiner App, mit deinen eigenen Dateien, auf Wunsch offline, und du kannst jede Zeile davon lesen und ändern. Den Player baust du drumherum. Was passt, hängt davon ab, ob Noten eine Funktion deines Produkts sind oder das Produkt selbst. Die Dienste und ihre Preise stehen unter [OSMD im Vergleich](/compare/).

## Wie viel Speicher braucht der Audio-Player?

Klänge kosten Speicher für jedes Instrument der Partitur, also lade sie, wenn auf Play gedrückt wird, nicht beim Öffnen der Seite.

## Kann ich die Klangerzeugung des Audio-Players ersetzen?

In OSMD Extended ja: Implementiere das Interface `IAudioPlayer` (`playSound`, `stopSound`, `loadSoundFont` und ein paar mehr) und gib es dem Konstruktor des `PlaybackManager` mit. Der Standard-Player verwendet SoundFont-Samples.

## Kann OSMD Wiederholungen, D.C., D.S. und Coda?

Ja. Das Layout zeichnet sie, und der Audio-Player von OSMD Extended spielt die Wiederholungen und Sprünge in der richtigen Reihenfolge, mit folgendem Cursor.

## Kann ich die Partitur als eine endlose Zeile zeigen oder als Seiten?

Eine Zeile: Gib die Option `renderSingleHorizontalStaffline: true` mit, bevor du die Partitur lädst. OSMD hält eine Zeile höchstens 32.767 Pixel breit (`EngravingRules.SheetMaximumWidth`, die Größengrenze von Canvas), also geht eine sehr lange Partitur in einer zweiten Zeile weiter.

Seiten: Setz die Option `pageFormat`, zum Beispiel `"A4_P"` oder `"Letter_L"`. OSMD stapelt die Seiten untereinander; um zwei nebeneinander zu zeigen, platziere ihre SVGs selbst.

## Kann ich eine Partitur nach dem Lesen und vor dem Zeichnen ändern?

Ja: Ein Modul, das `IAfterSheetReadingModule` implementiert, bekommt die Partitur nach dem Lesen und vor dem Darstellen. Die meisten anderen Änderungen gehen über die Optionen (`IOSMDOptions`) und `EngravingRules`.

## Was ändert sich beim Update von 2.x auf 3.0?

3.0 ist wegen Änderungen an der API eine Hauptversion; dazu bringt es 31 Fehlerbehebungen, viele davon im Layout. Die meisten Apps lassen sich ohne Änderung aktualisieren. Was eine brauchen kann:

- 64 `EngravingRules`, die keine Wirkung hatten, sind weg, zum Beispiel `BeamWidth` und `StemMinLength`: Entferne die Zeilen, die sie setzen ([Pull Request #2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)).
- Der Transpose-Rechner, die Symbol-Fabrik und die Lautstärketabelle für Dynamik gehören zu jeder Instanz statt zur ganzen Seite ([#2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002), [#2006](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2006)).
- OSMD loggt über einen eigenen Logger namens "OSMD": `setLogLevel()` ändert nicht mehr den Root-Logger von loglevel und schreibt nicht mehr in `localStorage` ([#2003](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2003)).
- OSMD fügt `Array.prototype` kein `last()`, `contains()` und `clear()` mehr hinzu ([#2001](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2001)).
- Veraltete Member sind entfernt, darunter die WebGL-Optionen für Skylines ([#2005](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2005)).
- Wer OSMD installiert, installiert nicht mehr `vexflow` und `loglevel`, die ohnehin in seinem Build stecken: Wenn deine App eines davon selbst importiert, nimm es in dein eigenes `package.json` auf ([#2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)).
- Ein `load()`, das von einem anderen `load()`, `clear()` oder `dispose()` abgelöst wird, wird mit einem `AbortError` abgelehnt, statt aufgelöst zu werden, sein `.then(() => osmd.render())` läuft also nicht ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).
- Fehler bei einem XML-String oder -Dokument lehnen das Promise von `load()` ab, statt geworfen zu werden, mit neuen Meldungen ([#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)).
- `load()` und `clear()` behalten `osmd.Zoom`, statt ihn auf 1 zurückzusetzen ([#1999](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1999)).
- `render()` entfernt nur die eigenen Seiten von OSMD aus dem Container, deine eigenen Elemente darin bleiben; mit `autoResize` folgt OSMD der Breite des Containers, nicht nur der des Fensters ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).
- Neu: `destroy()` und die Option `onRender` ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).

Die [Release Notes von 3.0.0](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0) listen jede inkompatible Änderung und die Fehlerbehebungen auf.

## Kann ich OSMD in einer kommerziellen Closed-Source-App verwenden?

Ja. OSMD steht unter BSD-3-Clause: Verwende es überall, behalte den Lizenzhinweis. OSMD Extended, die Version für Sponsor:innen, hat eigene Bedingungen, erklärt auf der [Sponsoren-Seite](/sponsor/).

## MusicXML oder MEI?

MusicXML ist das Format, das Notationsprogramme austauschen: MuseScore, Finale, Sibelius und Dorico exportieren es alle. MEI (von der Music Encoding Initiative) ist ein XML-Format für wissenschaftliche Editionen: Es kann Quellen, Varianten und editorische Entscheidungen festhalten, wofür MusicXML keine Elemente hat.

OSMD liest MusicXML und komprimiertes `.mxl`. Wenn deine Quellen MEI oder Humdrum sind, passt Verovio besser; es liest auch MusicXML. Siehe [OSMD im Vergleich](/compare/).
