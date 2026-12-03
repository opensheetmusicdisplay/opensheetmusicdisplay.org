---
title: Erste Schritte mit OSMD
navTitle: Erste Schritte
seoTitle: "Erste Schritte: MusicXML in JavaScript"
description: Installiere OpenSheetMusicDisplay von npm, lade eine MusicXML-Datei und zeig sie im Browser als Noten, mit oder ohne Bundler. Jeder Codeblock hier läuft in unserer CI.
sourceHash: 03cba66ce99d
---

# Erste Schritte

OSMD liest eine MusicXML-Datei und zeichnet sie als Noten in ein Element deiner Seite, als SVG. Installieren, ein Element angeben, laden und darstellen: Mehr braucht die erste Partitur nicht.

## Installieren

<osmd-sample name="getting-started/install.sh"></osmd-sample>

## Deine erste Partitur

Die Seite braucht ein Element, in das OSMD zeichnet. Mit einem Bundler wie Vite:

<osmd-sample name="getting-started/index.html"></osmd-sample>

Dann lade eine MusicXML-Datei und stelle sie dar:

<osmd-sample name="getting-started/score.js"></osmd-sample>

`load()` nimmt eine URL, einen MusicXML-String, ein XML-Dokument oder einen `Blob`, aus `.musicxml`-, `.xml`- oder komprimierten `.mxl`-Dateien. Wenn die Datei nicht gelesen werden kann, wird das Promise mit einem Fehler abgelehnt, der den Grund nennt. Lade die Datei von einem Webserver: In den meisten Browsern darf eine Seite, die als `file://` geöffnet ist, keine anderen Dateien anfordern.

`render()` setzt die Partitur für die Breite ihres Elements. Mit `autoResize`, standardmäßig an, setzt OSMD sie neu, wenn sich diese Breite ändert. In OSMD 3.0 beobachtet es das Element selbst, also zählt auch eine Seitenleiste, die aufgeht, oder ein Tab, der gezeigt wird; bis 2.3.1 hat es auf das Fenster gehört.

## Ohne Bundler

Das Paket enthält auch einen Build für den Browser, `build/opensheetmusicdisplay.min.js`, der `window.opensheetmusicdisplay` definiert:

<osmd-sample name="getting-started/no-bundler.html"></osmd-sample>

Für eine Website, auf die sich Leute verlassen, leg die Version in der Adresse fest (`opensheetmusicdisplay@{osmd.latest}`) oder liefere die Datei selbst aus.

## Zoom

<osmd-sample name="getting-started/zoom.js"></osmd-sample>

`Zoom` mit großem Z skaliert die Noten, und `render()` setzt die Partitur neu: Bei 0.8 hat jede Zeile Platz für 1,25-mal so viel Musik, du bekommst also mehr Takte pro Zeile, kein kleineres Bild. In 3.0 bleibt der Zoom gesetzt, wenn du eine andere Partitur lädst; bis 2.3.1 hat `load()` ihn auf 1 zurückgesetzt.

## Wie es weitergeht

- Eine Partitur-Komponente für [React](/docs/react/), [Vue](/docs/vue/), [Angular](/docs/angular/) oder [Svelte](/docs/svelte/).
- [Der Cursor](/docs/cursor/), [Optionen](/docs/options/), [Transponieren](/docs/transposition/) und [Darstellen in Node.js](/docs/node/) ohne Browser.
- [Die API-Referenz](https://opensheetmusicdisplay.github.io/classdoc/), aus dem Quellcode von OSMD erzeugt.
- [Fragen von Entwickler:innen](/docs/faq/): Geschwindigkeit, die VexFlow-Version, was noch nicht dargestellt wird.
- Du kommst nicht weiter? Frag auf [Discord](https://discord.gg/Vmj8qSuWau) oder [eröffne ein Issue](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) mit der MusicXML-Datei im Anhang.
