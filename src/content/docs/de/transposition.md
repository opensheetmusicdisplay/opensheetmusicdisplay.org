---
title: Transponieren
navTitle: Transponieren
seoTitle: "MusicXML im Browser transponieren"
description: Noten mit OpenSheetMusicDisplay um Halbtöne transponieren, ganze Partitur oder ein Instrument, mit dem Intervall-Calculator, der passend zur neuen Tonart notiert.
sourceHash: 705c0ab87c5a
---

# Transponieren

OSMD transponiert eine geladene Partitur um eine Anzahl von Halbtönen. Dafür braucht es zuerst einen Transpose-Calculator; ohne ihn tut `Transpose` nichts. Ausgehend von einer dargestellten Partitur (siehe [Erste Schritte](/docs/)):

<osmd-sample name="transposition/transpose.js"></osmd-sample>

`render()` übernimmt die Änderung: Du musst die Partitur weder neu laden noch `updateGraphic()` aufrufen. Negative Zahlen transponieren nach unten.

`IntervalTransposeCalculator` ([Pull Request 1770](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1770)) transponiert nach Intervall, sodass die Noten passend zur neuen Tonart geschrieben werden: Aus einem Ais in C-Dur wird in B-Dur ein Gis, kein As. Der ältere `TransposeCalculator` ist weiterhin da. Beide gehören zum öffentlichen OSMD, unter seiner BSD-3-Lizenz.

## Ein Instrument

<osmd-sample name="transposition/instrument.js"></osmd-sample>

Das `Transpose` eines Instruments kommt zu dem der Partitur hinzu: Nach den 3 Halbtönen nach oben von vorhin und diesen 2 nach unten wird die erste Note der Tonleiter, ein C, als Des gezeichnet. Nimm es für eine Stimme einer größeren Partitur, zum Beispiel eine B-Klarinette, die einen Ganzton höher notiert wird, als sie klingt (`Transpose = 2`).

## Mehrere Partituren auf einer Seite

In OSMD 3.0 hat jede Instanz ihren eigenen Calculator ([Pull Request 2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)). Bis 2.3.1 teilten sich alle OSMD-Instanzen auf der Seite einen Calculator: Wer ihn bei einer Partitur setzte, setzte ihn auch bei den anderen.
