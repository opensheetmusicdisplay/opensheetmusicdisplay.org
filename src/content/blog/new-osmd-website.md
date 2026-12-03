---
title: "New OSMD website: docs whose code runs against npm"
seoTitle: "New OSMD website: docs tested against npm"
date: 2026-12-03T13:00:00Z
modified: 2026-12-03T13:00:00Z
author: "bukaznik"
categories:
  - "Announcement"
tags: []
description: "New OSMD website: docs for OSMD 3.0 whose code our CI runs against npm, a comparison of five libraries with sources, and a showcase you join by pull request."
image: "/media/blog/new-osmd-website/featured.png"
imageAlt: "The React component from the OSMD docs and the last line of its test run against OSMD 3.0.0, next to the Clementi sonatina as the home page renders it in dark mode."
guid: "https://opensheetmusicdisplay.org/blog/new-osmd-website/"
---

The OSMD website is new. Here is a piece of it, from the React page of our docs:

```jsx
import { useEffect, useRef } from 'react';
import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay';

export function ScoreView({ url }) {
  const container = useRef(null);

  useEffect(() => {
    const osmd = new OpenSheetMusicDisplay(container.current);
    osmd
      .load(url)
      .then(() => osmd.render())
      .catch((error) => {
        // AbortError: url changed, or the component unmounted, before the file arrived
        if (error.name !== 'AbortError') console.error(error);
      });
    return () => osmd.destroy();
  }, [url]);

  return <div ref={container} />;
}
```

Our CI mounts this component in React's StrictMode, switches it to a second score, unmounts it,
and checks that every OSMD instance it made was destroyed. Every code block in the guides gets a
check of its own in that run, against the opensheetmusicdisplay package as it is on npm. If a
release breaks a sample, the next run goes red.

This is what the run said on December 3, against OSMD 3.0.0, still the newest release on npm:

```text
Samples: 23 checks against opensheetmusicdisplay 3.0.0 (Node 26.13.1)
ok    getting-started/score.js: 8 notes drawn
ok    node/render.mjs: SVG 436 KB, PNG 1200 x 1830
ok    react/ScoreView.jsx: 3 instances made, all destroyed
ok    fact: a load() replaced by another is rejected with an AbortError (3.0)
...
23 passed, 0 waiting for a newer OSMD, 0 failed, in 6.5 s
```

Let's give you an overview of the rest.

## Docs written for OSMD 3.0

[OSMD 3.0.0](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0)
has been on npm since November 21, and the docs follow it. `osmd.destroy()` is new and made for
components. `autoResize` now follows the width of your container, where 2.3.1 listened to the
window. And `load()` always rejects with the reason when a file can't be read.

The [docs](/docs/) start with a first score, then give you a component for React, Vue, Angular
and Svelte, the cursor, the options, transposition, rendering in Node.js without a browser, and a
snippet for your coding assistant's `AGENTS.md`. Where 2.3.1 behaves differently, the page says
so. Upgrading? The [FAQ](/docs/faq/#what-changes-when-i-upgrade-from-2x-to-30) lists what may
need a change in your code. Its speed table is measured on 3.0.0, and the benchmark is in the
site's repository, so you can run it on your own machine.

## How OSMD compares, with a source in every cell

We get asked again and again which library to pick. [How OSMD compares](/compare/) puts OSMD next
to VexFlow, Verovio, alphaTab and abcjs on 13 rows: input formats, layout, playback, Music
Braille, license, headless rendering, tabs, Jianpu and more.

We maintain one of the five, so you have every reason to be suspicious. That's why every cell
links the project's own docs or code, and why the page says plainly where others are ahead:
alphaTab draws Jianpu and plays back for free, abcjs plays back for free, and in OSMD both are in
the sponsors' build. If you maintain one of the other four and a cell is wrong, write to us and we
fix it within a week.

## Built with OSMD, by pull request

The [showcase](/showcase/) now takes entries as pull requests: one Markdown file and a screenshot
where OSMD's sheet music is visible. The build checks the fields. We try your project and answer
in the pull request, often with a tip or two from testing it. You get a page with a link to your
project.

Today it lists twelve projects, grouped into learning, practice and research, each on its own page
in all ten languages of the site. Research has one entry so far, composition and accessibility
none. That's where we'd most like to hear from you.

## The demos are where they were

The four demos now share one page, [Demos](/demos/): the [sponsors demo](/demos/sponsors-ts-demo/),
the [Jianpu demo](/demos/jianpu-demo/), the [Braille demo](/demos/braille/) and the
[public demo](https://opensheetmusicdisplay.github.io/demo/) on GitHub Pages. Old links to them,
in READMEs and forum threads, keep working. So do the addresses of our blog posts, and `/feed/`
for your feed reader.

The home page now shows OSMD itself: a Clementi sonatina, rendered live, which you can zoom and
turn into Music Braille. Play is marked as a sponsor feature right next to the button: playback
is in OSMD Extended, our sponsors' build, and the npm package doesn't have it. We'd rather you
learn that before you install.

## Ten languages, docs included

The site is in English, German, Spanish, Portuguese, French, Italian, Polish, Chinese, Japanese
and Korean: the docs and the FAQ, the comparison, the demos, the showcase, About, and the
sponsor, custom development and community pages. The blog and the legal pages stay in English.
Every translation records which English version it was made from, and our tests fail when the
English moves on without it.

The translations started as AI drafts. If one of them is your language and a sentence sounds off,
the community page explains how to send a fix.

## What isn't there yet

The company license on the sponsor page has no checkout yet; until it opens, we send an invoice
on request. And the sponsor wall waits for its first logo. Logos start at the Music Developer tier.

## Show us what you built

If your app or site renders sheet music with OSMD, we'd love to see it in the showcase.
[Here's how to add it](/showcase/submit/). No GitHub account? Write to
support@opensheetmusicdisplay.org and we file it for you.

We hope you like the new site 🙂
