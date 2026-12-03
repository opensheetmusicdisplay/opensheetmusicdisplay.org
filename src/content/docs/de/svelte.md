---
title: OSMD in Svelte
navTitle: Svelte
seoTitle: "OSMD in Svelte 5: Partitur-Komponente"
description: Eine Svelte-5-Komponente, die MusicXML mit OpenSheetMusicDisplay in einem $effect darstellt und mit destroy() aufräumt, wenn die Partitur wechselt oder sie verschwindet.
sourceHash: 5b5d673f0573
---

# OSMD in Svelte

Der `$effect` von Svelte 5 passt gut zu OSMD: OSMD für das Element erzeugen, laden und darstellen, und eine Funktion zurückgeben, die die Instanz zerstört.

<osmd-sample name="svelte/ScoreView.svelte"></osmd-sample>

Verwende sie wie jede Komponente: `<ScoreView url="/scores/my-score.musicxml" />`.

Der [`$effect`](https://svelte.dev/docs/svelte/$effect) läuft, sobald die Komponente auf der Seite ist, also ist `container` dann gebunden. Er läuft erneut, wenn sich `url` ändert, und die Funktion, die er zurückgibt, läuft davor und wenn die Komponente zerstört wird. Effects laufen beim serverseitigen Rendern nicht, also läuft OSMD in SvelteKit nur im Browser.

## Was destroy() tut

`osmd.destroy()` ist neu in OSMD 3.0. Es bricht ein `load()` ab, das noch läuft, gibt die geladene Partitur frei, entfernt den Resize-Observer von OSMD, nimmt die Seiten und den Cursor von OSMD aus dem Element und beendet die Instanz. Unsere CI kompiliert diese Komponente mit dem Compiler von Svelte selbst, zeigt eine Partitur, wechselt zu einer zweiten und entfernt die Komponente, dann prüft sie, dass jede OSMD-Instanz, die sie erzeugt hat, zerstört ist und kein Element von OSMD auf der Seite übrig bleibt.

Ändert sich `url`, während eine Datei noch lädt, wird diese Instanz zerstört, bevor die Datei ankommt: Ihr `load()` wird mit einem `AbortError` abgelehnt, den der `catch` durchlässt.

## Größenänderungen

Mit `autoResize` an (der Standard) beobachtet OSMD 3.0 die Breite des Elements mit einem ResizeObserver und setzt die Partitur 200 ms, nachdem sich die Breite nicht mehr ändert, neu. Änderungen der Höhe, etwa wenn die Adressleiste eines Handys ein- und ausfährt, zeichnen die Partitur nicht neu. Ein `render()`, während das Element verborgen ist (ein Tab, der nicht gezeigt wird, `display: none`), wird übersprungen, und die Partitur wird gezeichnet, sobald das Element eine Breite hat.

## Mit OSMD 2.3.1

Vor 3.0 gibt es kein `destroy()`. In 2.3.1 kommt `dispose()` dem am nächsten: Es entfernt die Listener von OSMD, lässt die Zeichnung aber im Element.
