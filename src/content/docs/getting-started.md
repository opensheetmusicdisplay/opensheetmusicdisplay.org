---
title: Getting started with OSMD
navTitle: Getting started
seoTitle: "Getting started: MusicXML in JavaScript"
description: Install OpenSheetMusicDisplay from npm, load a MusicXML file and render it as sheet music in the browser, with or without a bundler. Every code block here runs in our CI.
group: start
order: 1
---

# Getting started

OSMD reads a MusicXML file and draws it as sheet music into an element on your page, as SVG. Install it, give it an element, load and render: that's all a first score takes.

## Install

<osmd-sample name="getting-started/install.sh"></osmd-sample>

## Your first score

The page needs an element for OSMD to draw into. With a bundler such as Vite:

<osmd-sample name="getting-started/index.html"></osmd-sample>

Then load a MusicXML file and render it:

<osmd-sample name="getting-started/score.js"></osmd-sample>

`load()` takes a URL, a MusicXML string, an XML document or a `Blob`, from `.musicxml`, `.xml` or compressed `.mxl` files. When the file can't be read, its promise is rejected with an error that says why. Load the file from a web server: most browsers don't let a page opened as `file://` request other files.

`render()` lays the score out for the width of its element. With `autoResize`, which is on by default, OSMD lays it out again when that width changes. In OSMD 3.0 it watches the element itself, so a sidebar that opens or a tab that is shown counts too; up to 2.3.1 it listened to the window.

## Without a bundler

The package also contains a browser build, `build/opensheetmusicdisplay.min.js`, which defines `window.opensheetmusicdisplay`:

<osmd-sample name="getting-started/no-bundler.html"></osmd-sample>

For a site people rely on, pin the version in the address (`opensheetmusicdisplay@{osmd.latest}`) or serve the file yourself.

## Zoom

<osmd-sample name="getting-started/zoom.js"></osmd-sample>

`Zoom` with a capital Z scales the notes, and `render()` lays the score out again: at 0.8, each line has room for 1.25 times as much music, so you get more measures per line, not a smaller picture. In 3.0 the zoom stays set when you load another score; up to 2.3.1, `load()` set it back to 1.

## Where to go next

- A score component for [React](/docs/react/), [Vue](/docs/vue/), [Angular](/docs/angular/) or [Svelte](/docs/svelte/).
- [The cursor](/docs/cursor/), [options](/docs/options/), [transposition](/docs/transposition/), and [rendering in Node.js](/docs/node/) without a browser.
- [The API reference](https://opensheetmusicdisplay.github.io/classdoc/), generated from OSMD's source.
- [Questions developers ask](/docs/faq/): speed, the VexFlow version, what isn't rendered yet.
- Stuck? Ask on [Discord](https://discord.gg/Vmj8qSuWau) or [open an issue](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) with the MusicXML file attached.
