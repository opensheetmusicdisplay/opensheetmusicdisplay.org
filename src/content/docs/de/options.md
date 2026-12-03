---
title: Optionen
navTitle: Optionen
seoTitle: "OSMD-Optionen: Layout, Seiten, Hooks"
description: "Optionen von OpenSheetMusicDisplay beim Erzeugen setzen oder später mit setOptions(): Seitenformate, kompakte Layouts, Dark Mode und der onRender-Hook von OSMD 3.0."
sourceHash: 7697486dd0ac
---

# Optionen

Das zweite Argument des Konstruktors nimmt die Optionen. Die meisten ändern, wie die Partitur gesetzt und gezeichnet wird:

<osmd-sample name="options/options.js"></osmd-sample>

`drawingParameters` wählt eine Voreinstellung: `default`, `compact`, `compacttight` (kompakt mit kleineren Rändern) und ein paar weitere. `pageFormat` nimmt `A3_P`, `A4_P`, `A5_P`, `A6_P` und `Letter_P`, jeweils auch mit `_L` für Querformat; der Standard, `Endless`, ist eine einzige Seite, so lang wie die Musik. Mit dem SVG-Backend ist jede Seite ein `<svg>`-Element.

Die vollständige Liste ist `IOSMDOptions` in der [API-Referenz](https://opensheetmusicdisplay.github.io/classdoc/interfaces/IOSMDOptions.html), jede Option mit ihrem Standardwert.

## Optionen später ändern

<osmd-sample name="options/set-options.js"></osmd-sample>

`setOptions()` nimmt dasselbe Objekt wie der Konstruktor und ändert nur, was du angibst; das nächste `render()` zeigt es. Ein paar Optionen wirken nur, wenn sie vor `load()` gesetzt werden, darunter `renderSingleHorizontalStaffline` (die ganze Partitur in einer Zeile) und die Standardfarbe der Notenköpfe: Ihre Beschreibungen in der API-Referenz sagen das.

## Nach jedem Rendern etwas tun

<osmd-sample name="options/on-render.js"></osmd-sample>

Ein Rendern ersetzt die SVG-Elemente, also sind Farben und Event-Listener, die du hinzugefügt hast, danach weg. Nach deinem eigenen Aufruf von `render()` weißt du, wann das passiert, aber OSMD rendert auch von selbst: mit `autoResize`, wenn sich die Breite ändert, und während es eine Partitur in Etappen zeichnet. `onRender`, neu in OSMD 3.0, läuft nach jedem dieser Durchgänge. Es bekommt `{ incremental, done }`: ob eine Etappe gezeichnet wurde und ob jetzt die ganze Partitur gezeichnet ist.

## Notensatzregeln

Für feinere Kontrolle enthält `osmd.EngravingRules` die Zahlen, die das Layout verwendet, etwa `PageLeftMargin`, in den Einheiten von OSMD (10 Pixel bei Zoom 1). OSMD 3.0 hat 64 Regeln entfernt, die nichts bewirkt haben ([Pull Request 2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)): Wenn dein Code eine davon setzt, sagt dir TypeScript das nach dem Update.
