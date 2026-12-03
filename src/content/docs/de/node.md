---
title: Darstellen in Node.js
navTitle: Node.js, ohne Browser
seoTitle: "MusicXML als SVG oder PNG in Node.js"
description: Noten aus MusicXML als SVG oder PNG darstellen, auf einem Server oder in einem Build-Schritt, mit OpenSheetMusicDisplay, jsdom und @napi-rs/canvas, ohne Browser.
sourceHash: d9ded2c85189
---

# Darstellen in Node.js

OSMD zeichnet in ein DOM, und [jsdom](https://github.com/jsdom/jsdom) stellt in Node.js eins bereit. Für SVG reicht das; für PNG zeichnet jsdom sein Canvas mit [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas). Kein Browser, kein Puppeteer:

<osmd-sample name="node/install.sh"></osmd-sample>

<osmd-sample name="node/render.mjs"></osmd-sample>

`node render.mjs my-score.musicxml my-score.svg` schreibt ein SVG, `… my-score.png` ein PNG. Unsere CI lässt dieses Skript bei jeder Änderung laufen, in beiden Varianten.

## Was das Skript tun muss

- **Das Paket als Ganzes importieren.** Das npm-Paket ist ein CommonJS-Build, also schlägt in Node.js `import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay'` fehl: Nimm den Default-Export und lies `OpenSheetMusicDisplay` daraus. Bundler erledigen den benannten Import für dich.
- **OSMD die Namen des Browsers geben.** Es sucht `window`, `document`, `DOMParser` und `Node` als globale Variablen. Der eigene Bildgenerator von OSMD, der die Testpartituren für seine visuellen Regressionstests darstellt, setzt noch ein paar mehr ([`generateImages_browserless.mjs`](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/Util/generateImages_browserless.mjs)).
- **Dem Element eine Breite geben.** jsdom berechnet kein Layout, also ist jedes Element 0 Pixel breit. OSMD 3.0 überspringt ein `render()` in ein Element ohne Breite; 2.3.1 hat einen Takt in jede Zeile gesetzt. `offsetWidth` ist die Breite in Pixeln, für die die Partitur gesetzt wird.
- **`autoResize` aus lassen.** Es gibt kein Fenster, dessen Größe sich ändert.

Ohne @napi-rs/canvas ist das `<canvas>` von jsdom ein gewöhnliches Element, und das PNG schlägt fehl, während SVG weiter funktioniert. Der Bildgenerator von OSMD ist mit jsdom 31 darauf umgestiegen ([Pull Request 1981](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1981)), und seine PNGs sehen jetzt aus wie die des Browsers.

Mit gesetztem `pageFormat` (siehe [Optionen](/docs/options/)) hat eine Partitur mehrere Seiten: je ein `<svg>` oder `<canvas>`, in der richtigen Reihenfolge.
