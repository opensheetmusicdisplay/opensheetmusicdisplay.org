---
title: "OSMD 0.5.1 out now!"
date: 2018-09-27T15:19:07Z
modified: 2024-07-04T20:19:23Z
author: "bukaznik"
categories:
  - "Uncategorized"
tags: []
description: "We just released OSMD 0.5.1 on npm and Github earlier today! We now can handle invisible notes, updated tuplets and the demo."
image: "/media/20240204221602/osmd-0.5.1-e1538068929789.jpg"
imageAlt: "Out now! 0.5.1, the 1 a glittering gold candle on a cake"
wpId: 636
guid: "http://osmd.osmd.cloud/2018/09/27/osmd-0-5-1-out-now/"
---

0.5.1 is released on [npm](https://www.npmjs.com/package/opensheetmusicdisplay) and [Github](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/0.5.1)!

We just released OSMD 0.5.1 on npm and Github earlier today! We now can handle invisible notes, updated tuplets and the demo. Plus: we added an options interface for OSMD constructor. The OSMD constructor now takes an [IOSMDOptions](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/master/src/OpenSheetMusicDisplay/OSMDOptions.ts) object as second and only parameter instead of individual method parameters autoResize and backend. Try the new options!

Example use:

`var osmd = new OpenSheetMusicDisplay(div, {backend: "canvas", drawingParameters: "compact", drawPartNames: false});`

See [Basic Usage in the Wiki](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Basic-usage) for more info.

See the full [Changelog](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/develop/CHANGELOG.md) on GitHub.

Improvements to 0.5.0 (quick manual summary): Try the changes in our updated [official demo](https://opensheetmusicdisplay.github.io/demo/).

E.g. try `osmd.drawingParameters.setForCompactMode()` and `osmd.drawingParameters.DrawPartNames = false`in the console, then `osmd.render()` or simply resize the window to re-render.

If you haven’t seen our [0.5.0 release](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues/369) yet, which added many more features, check it out as well!
