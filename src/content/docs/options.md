---
title: Options
navTitle: Options
seoTitle: "OSMD options: layout, pages, hooks"
description: Set OpenSheetMusicDisplay's options when you create it or later with setOptions(), from page formats and compact layouts to dark mode and the onRender hook of OSMD 3.0.
group: guides
order: 2
---

# Options

The second argument of the constructor takes the options. Most of them change how the score is laid out and drawn:

<osmd-sample name="options/options.js"></osmd-sample>

`drawingParameters` picks a preset: `default`, `compact`, `compacttight` (compact with smaller margins) and a few more. `pageFormat` takes `A3_P`, `A4_P`, `A5_P`, `A6_P` and `Letter_P`, each also with `_L` for landscape; the default, `Endless`, is one page as long as the music. With the SVG backend, each page is one `<svg>` element.

The full list is `IOSMDOptions` in the [API reference](https://opensheetmusicdisplay.github.io/classdoc/interfaces/IOSMDOptions.html), each option with its default.

## Changing options later

<osmd-sample name="options/set-options.js"></osmd-sample>

`setOptions()` takes the same object as the constructor and changes only what you give it; the next `render()` shows it. A few options work only when they are set before `load()`, among them `renderSingleHorizontalStaffline` (the whole score on one line) and the default notehead color: their descriptions in the API reference say so.

## Doing something after every render

<osmd-sample name="options/on-render.js"></osmd-sample>

A render replaces the SVG elements, so colors and event listeners you added are gone afterwards. After your own `render()` call you know when that happens, but OSMD also renders by itself: with `autoResize` when the width changes, and while it draws a score in batches. `onRender`, new in OSMD 3.0, runs after each of them. It gets `{ incremental, done }`: whether a batch was drawn, and whether the whole score is drawn now.

## Engraving rules

For finer control, `osmd.EngravingRules` holds the numbers the layout uses, such as `PageLeftMargin`, in OSMD's units (10 pixels at zoom 1). OSMD 3.0 removed 64 rules that had no effect ([pull request 2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)): if your code sets one of them, TypeScript tells you after the update.
