---
title: Renderowanie w Node.js
navTitle: Node.js, bez przeglądarki
seoTitle: "MusicXML do SVG lub PNG w Node.js"
description: Renderuj nuty z MusicXML do SVG lub PNG na serwerze albo w kroku budowania za pomocą OpenSheetMusicDisplay, jsdom i @napi-rs/canvas, bez przeglądarki.
sourceHash: d9ded2c85189
---

# Renderowanie w Node.js

OSMD rysuje w DOM, a [jsdom](https://github.com/jsdom/jsdom) zapewnia DOM w Node.js. To wystarczy dla SVG; dla PNG jsdom rysuje swój canvas za pomocą [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas). Bez przeglądarki, bez Puppeteer:

<osmd-sample name="node/install.sh"></osmd-sample>

<osmd-sample name="node/render.mjs"></osmd-sample>

`node render.mjs my-score.musicxml my-score.svg` zapisuje SVG, `… my-score.png` plik PNG. Nasze CI uruchamia ten skrypt przy każdej zmianie, w obu wariantach.

## Co musi zrobić skrypt

- **Zaimportuj pakiet w całości.** Pakiet npm to build CommonJS, więc w Node.js `import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay'` się nie powiedzie: weź eksport domyślny i odczytaj z niego `OpenSheetMusicDisplay`. Bundlery obsługują import nazwany za ciebie.
- **Daj OSMD nazwy z przeglądarki.** OSMD szuka `window`, `document`, `DOMParser` i `Node` jako zmiennych globalnych. Własny generator obrazów OSMD, który renderuje partytury testowe do wizualnych testów regresji, ustawia ich kilka więcej ([`generateImages_browserless.mjs`](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/Util/generateImages_browserless.mjs)).
- **Nadaj elementowi szerokość.** jsdom niczego nie układa, więc każdy element ma 0 pikseli szerokości. OSMD 3.0 pomija `render()` w elemencie bez szerokości; 2.3.1 umieszczało jeden takt w każdej linii. `offsetWidth` to szerokość w pikselach, na którą układana jest partytura.
- **Zostaw `autoResize` wyłączone.** Nie ma okna, którego rozmiar mógłby się zmienić.

Bez @napi-rs/canvas `<canvas>` w jsdom to zwykły element i PNG się nie udaje, a SVG nadal działa. Generator obrazów OSMD przeszedł na tę bibliotekę razem z jsdom 31 ([pull request 1981](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1981)) i jego pliki PNG renderują się teraz tak jak w przeglądarce.

Z ustawioną opcją `pageFormat` (zobacz [Opcje](/docs/options/)) partytura ma kilka stron: po jednym `<svg>` lub `<canvas>` na stronę, po kolei.
