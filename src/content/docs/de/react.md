---
title: OSMD in React
navTitle: React
seoTitle: "OSMD in React: eine Partitur-Komponente"
description: "React-Komponente, die MusicXML mit OpenSheetMusicDisplay darstellt und mit destroy() aufräumt: Partitur- oder Seitenwechsel hinterlassen nichts. Im StrictMode getestet."
sourceHash: f9df6d917bb9
---

# OSMD in React

Ein Effect erledigt alles: OSMD für das Element erzeugen, laden und darstellen, und die Instanz im Cleanup zerstören.

<osmd-sample name="react/ScoreView.jsx"></osmd-sample>

Verwende sie wie jede Komponente: `<ScoreView url="/scores/my-score.musicxml" />`. Wenn sich `url` ändert, führt React zuerst das Cleanup aus, das die alte Instanz zerstört, und dann den Effect noch einmal mit einer neuen.

## Was destroy() tut

`osmd.destroy()` ist neu in OSMD 3.0, gemacht für Komponenten. Es bricht ein `load()` ab, das noch läuft, gibt die geladene Partitur frei, entfernt den Resize-Observer von OSMD, nimmt die Seiten und den Cursor von OSMD aus dem Element und beendet die Instanz. Alles von dir, was im Element steckt, bleibt. Unsere CI bindet diese Komponente im StrictMode ein, wechselt zu einer zweiten Partitur und entfernt sie wieder, dann prüft sie, dass jede OSMD-Instanz, die sie erzeugt hat, zerstört ist und kein Element von OSMD auf der Seite übrig bleibt.

## StrictMode und der catch

In der Entwicklung führt StrictMode jeden Effect zweimal aus: Mount, Cleanup, Mount. Die erste Instanz wird zerstört, bevor ihre Datei ankommt, also wird ihr `load()` mit einem `AbortError` abgelehnt, und der `catch` lässt diesen Fehler durch. Ändert sich `url`, während eine Datei noch lädt, endet es genauso. Bis OSMD 2.3.1 konnte der zweite Mount zwei Partituren im selben Element hinterlassen; das `render()` von 3.0 entfernt die Seiten, die eine frühere Instanz dort gelassen hat.

## Größenänderungen

Mit `autoResize` an (der Standard) beobachtet OSMD 3.0 die Breite des Elements mit einem ResizeObserver und setzt die Partitur 200 ms, nachdem sich die Breite nicht mehr ändert, neu. Nur die Breite zählt, also zeichnet eine Adressleiste, die auf dem Handy ein- und ausfährt, die Partitur nicht neu. Ein `render()`, während das Element verborgen ist (ein Tab, der nicht gezeigt wird, `display: none`), wird übersprungen, und die Partitur wird gezeichnet, sobald das Element eine Breite hat.

## Next.js

Die Komponente verwendet Hooks, also braucht ihre Datei im App Router [`'use client'`](https://nextjs.org/docs/app/api-reference/directives/use-client) ganz oben. Effects laufen nicht auf dem Server, und OSMD dort zu importieren ist sicher: Es greift erst auf das DOM zu, wenn du eine Instanz erzeugst.

## Mit OSMD 2.3.1

Vor 3.0 gibt es kein `destroy()`. In 2.3.1 kommt `dispose()` dem am nächsten: Es entfernt die Listener von OSMD, lässt die Zeichnung aber im Element.
