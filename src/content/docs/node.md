---
title: Rendering in Node.js
navTitle: Node.js, no browser
seoTitle: "MusicXML to SVG or PNG in Node.js"
description: Render sheet music from MusicXML to SVG or PNG on a server or in a build step with OpenSheetMusicDisplay, jsdom and @napi-rs/canvas, without a browser.
group: guides
order: 4
---

# Rendering in Node.js

OSMD draws into a DOM, and [jsdom](https://github.com/jsdom/jsdom) provides one in Node.js. That's enough for SVG; for PNG, jsdom draws its canvas with [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas). No browser, no Puppeteer:

<osmd-sample name="node/install.sh"></osmd-sample>

<osmd-sample name="node/render.mjs"></osmd-sample>

`node render.mjs my-score.musicxml my-score.svg` writes an SVG, `… my-score.png` a PNG. Our CI runs this script on every change, both ways.

## What the script has to do

- **Import the package as a whole.** The npm package is a CommonJS build, so in Node.js `import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay'` fails: take the default export and read `OpenSheetMusicDisplay` from it. Bundlers handle the named import for you.
- **Give OSMD the browser's names.** It looks for `window`, `document`, `DOMParser` and `Node` as globals. OSMD's own image generator, which renders the test scores for its visual regression tests, sets a few more ([`generateImages_browserless.mjs`](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/Util/generateImages_browserless.mjs)).
- **Give the element a width.** jsdom lays nothing out, so every element is 0 pixels wide. OSMD 3.0 skips a `render()` into an element without width; 2.3.1 put one measure on each line. `offsetWidth` is the width in pixels the score is laid out for.
- **Leave `autoResize` off.** There's no window to resize.

Without @napi-rs/canvas, jsdom's `<canvas>` is a plain element and the PNG fails, while SVG still works. OSMD's image generator moved to it with jsdom 31 ([pull request 1981](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1981)), and its PNGs now render like the browser's.

With `pageFormat` set (see [Options](/docs/options/)), a score has several pages: one `<svg>` or `<canvas>` each, in order.
