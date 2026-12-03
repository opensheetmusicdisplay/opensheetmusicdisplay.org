---
title: OSMD in Angular
navTitle: Angular
seoTitle: "OSMD in Angular: eine Partitur-Komponente"
description: "Angular-Standalone-Komponente mit Signal-Input: stellt MusicXML mit OpenSheetMusicDisplay dar und ruft destroy() auf, wenn die Partitur wechselt oder sie verschwindet."
sourceHash: c236eb80a193
---

# OSMD in Angular

Eine Standalone-Komponente mit einem Signal-Input. Ein `afterRenderEffect` erzeugt OSMD, sobald die View existiert, lädt und stellt dar und zerstört die Instanz in seinem Cleanup.

<osmd-sample name="angular/score-view.component.ts"></osmd-sample>

Nimm `ScoreView` in die `imports` der Komponente auf, die sie verwendet, dann: `<score-view url="/scores/my-score.musicxml" />`.

[`afterRenderEffect`](https://angular.dev/api/core/afterRenderEffect) läuft, nachdem Angular die View gerendert hat, also ist das Element `#container` da. Es läuft erneut, wenn sich `url()` ändert; die Funktion, die du an `onCleanup` übergibst, läuft davor und wenn die Komponente zerstört wird. After-Render-Effects laufen beim serverseitigen Rendern nicht, also läuft OSMD nur im Browser.

## Was destroy() tut

`osmd.destroy()` ist neu in OSMD 3.0. Es bricht ein `load()` ab, das noch läuft, gibt die geladene Partitur frei, entfernt den Resize-Observer von OSMD, nimmt die Seiten und den Cursor von OSMD aus dem Element und beendet die Instanz. Unsere CI kompiliert diese Komponente vorab mit dem Compiler von Angular selbst, strikt und mit strikten Template-Prüfungen, zeigt dann eine Partitur, wechselt zu einer zweiten und zerstört die Komponente, und prüft, dass jede OSMD-Instanz, die sie erzeugt hat, zerstört ist und kein Element von OSMD auf der Seite übrig bleibt.

Ändert sich `url`, während eine Datei noch lädt, wird diese Instanz zerstört, bevor die Datei ankommt: Ihr `load()` wird mit einem `AbortError` abgelehnt, den der `catch` durchlässt.

## Größenänderungen

Mit `autoResize` an (der Standard) beobachtet OSMD 3.0 die Breite des Elements mit einem ResizeObserver und setzt die Partitur 200 ms, nachdem sich die Breite nicht mehr ändert, neu. Änderungen der Höhe, etwa wenn die Adressleiste eines Handys ein- und ausfährt, zeichnen die Partitur nicht neu. Ein `render()`, während das Element verborgen ist (ein Tab, der nicht gezeigt wird, `display: none`), wird übersprungen, und die Partitur wird gezeichnet, sobald das Element eine Breite hat.

## Mit OSMD 2.3.1

Vor 3.0 gibt es kein `destroy()`. In 2.3.1 kommt `dispose()` dem am nächsten: Es entfernt die Listener von OSMD, lässt die Zeichnung aber im Element.
