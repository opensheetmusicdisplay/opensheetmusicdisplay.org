---
title: OSMD in Angular
navTitle: Angular
seoTitle: "OSMD in Angular: a score component"
description: A standalone Angular component with a signal input that renders MusicXML with OpenSheetMusicDisplay and calls destroy() when the score changes or the component goes away.
group: frameworks
order: 3
---

# OSMD in Angular

A standalone component with a signal input. An `afterRenderEffect` creates OSMD once the view exists, loads and renders, and destroys it in its cleanup.

<osmd-sample name="angular/score-view.component.ts"></osmd-sample>

Add `ScoreView` to the `imports` of the component that uses it, then: `<score-view url="/scores/my-score.musicxml" />`.

[`afterRenderEffect`](https://angular.dev/api/core/afterRenderEffect) runs after Angular has rendered the view, so the `#container` element is there. It runs again when `url()` changes; the function given to `onCleanup` runs before that and when the component is destroyed. After-render effects don't run during server-side rendering, so OSMD only runs in the browser.

## What destroy() does

`osmd.destroy()` is new in OSMD 3.0. It aborts a `load()` still in flight, releases the loaded score, removes OSMD's resize observer, takes OSMD's pages and cursor out of the element and ends the instance. Our CI compiles this component ahead of time with Angular's own compiler, strict and with strict template checks, then shows a score, switches to a second one and destroys the component, and checks that every OSMD instance it made is destroyed and no OSMD element is left on the page.

A `url` that changes while a file is still loading destroys that instance before the file arrives: its `load()` is rejected with an `AbortError`, which the `catch` lets pass.

## Resizing

With `autoResize` on (the default), OSMD 3.0 watches the element's width with a ResizeObserver and lays the score out again 200 ms after the width stopped changing. Height changes, like a phone's address bar sliding in and out, don't redraw the score. A `render()` while the element is hidden (a tab that isn't shown, `display: none`) is skipped, and the score is drawn once the element has a width.

## On OSMD 2.3.1

Before 3.0 there is no `destroy()`. On 2.3.1, `dispose()` comes closest: it removes OSMD's listeners, but leaves the drawing in the element.
