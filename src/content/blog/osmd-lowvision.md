---
title: "OSMD LowVision: sheet music that adapts to your eyes"
seoTitle: "Low vision sheet music: OSMD LowVision"
date: 2026-12-07T13:00:00Z
modified: 2026-12-07T13:00:00Z
author: "bukaznik"
categories:
  - "Announcement"
  - "Grant"
tags:
  - "netidee"
description: "Our new netidee project OSMD LowVision makes sheet music in the browser readable for musicians with low vision. It also won the Martin Prager Integrationspreis."
image: "/media/blog/osmd-lowvision/featured.png"
imageAlt: "The OSMD LowVision logo above the same four bars of Ode to Joy, shown three times: small and black on white, larger and light on dark gray, largest and yellow on black. The larger the notes, the fewer bars fit on a line."
guid: "https://opensheetmusicdisplay.org/blog/osmd-lowvision/"
---

Many people who play an instrument or sing in a choir see worse as they get older. The fingers
still know the piece. The eyes can't keep up with the page any more.

In Austria alone, about 140,000 people aged 15 and over have great difficulty seeing or are
blind, according to the [Austrian Health Survey 2025](https://www.statistik.at/statistiken/bevoelkerung-und-soziales/gesundheit/gesundheitszustand/gesundheitliche-beeintraechtigungen).
Text has large print, contrast modes and screen readers. Sheet music has no simple system that
adapts to your eyes.

That's what we're building next: OSMD LowVision, sheet music for musicians with low vision.
[netidee](https://www.netidee.at/osmd-lowvision) funds the project, and on November 25 it also
won the Martin Prager Integrationspreis for digital inclusion. Here's what we're planning, and
how you can help.

## Why a magnifier isn't enough

A screen magnifier enlarges the page like a photo. At four times the size you see a quarter of a
line, and you pan back and forth for every line of music.

OSMD does it differently. When you zoom, it sets the notes again: fewer bars fit on a line, and
you just keep reading. Try it with the live score on our [home page](/). That solves part of the
problem. Four questions remain:

- Contrast: a white page dazzles many people, for example with cataracts or albinism. Light notes
  on a dark background help some of them, not all.
- Overview: with two bars filling the screen, it's hard to find your place again after a glance
  at the conductor.
- Field of view: with a narrow field of view, for example from glaucoma, bold and rather small
  notes can work better than huge ones.
- Hands: with an instrument in your hands, there's no hand left for the mouse.

## What OSMD already does

Some of the building blocks are in OSMD today. `Zoom` lays the score out again
([Getting started](/docs/#zoom) shows how). The `darkMode` option draws white
notes on black, and you can give every part of the score its own color
([dark mode](/blog/introducing-osmd-dark-mode/), [colors](/blog/osmd-brings-colour-into-play/)).
A larger score, white on black, takes a few lines:

```js
import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay';

const osmd = new OpenSheetMusicDisplay('score', {
  darkMode: true,
});
await osmd.load('my-score.musicxml');
osmd.Zoom = 2;
osmd.render();
```

Then there's Music Braille, from our last netidee project:
[OSMD Braille](/blog/osmd-braille-receives-netidee-funding/) turns MusicXML into Music Braille
for a Braille display, and we finished it in July. Try it in the [Braille demo](/demos/braille/).

What's missing is a display that musicians set to their own eyes, without writing a line of code.

## What we're building by October 2027

Two new open-source modules for OSMD:

- A display for low vision: continuous zoom, contrast and color schemes including dark mode, and
  an overview that shows where you are in the piece.
- Control without a mouse: keyboard shortcuts, a foot pedal, voice, automatic page turning and
  screen readers.

We're also building:

- An open connector to halbestunde.com, whose service turns a photo or PDF of printed sheet music
  into MusicXML. The sheet music isn't stored.
- A prototype for the Halo smart glasses by Brilliant Labs, which shows the current bar in the
  glasses. We don't know yet whether that works while you play. We'll publish the result either
  way.
- A demo website where everything runs in the browser, with no install and no account.

The modules come under the BSD-3-Clause license, like OSMD itself, and the demo website under
Apache 2.0. Any app or website that uses OSMD can pick up the new features. Together with Music
Braille, one library will then serve readers who see poorly and readers who don't see at all.

## First we ask, then we build

In January 2027 we'll sit down with six to eight musicians who see poorly or are blind. We want
to know how they practice today, what they've tried, and where it failed. That becomes our list
of requirements.

Between February and September there's a test every month except August, each on its own topic:
size and contrast, overview, pedal and shortcuts, screen readers, voice. A first version of the
low-vision display should run by the end of April.

Do you play or sing and see poorly, or know someone who does? We're looking for testers with
very different kinds of sight loss, including early macular degeneration and blindness. You
don't need any technical knowledge. Feedback from music schools, choirs, brass bands and
counseling services helps us too. Write to us at support@opensheetmusicdisplay.org.

## A prize for digital inclusion

On November 25, at the netidee Community Camp in Vienna, OSMD LowVision received the Martin
Prager Integrationspreis. It goes to the funded project with a special contribution to digital
participation and the inclusive use of the internet. It was created in memory of Martin Prager,
who sat on the board of the foundation behind netidee. Florian Parnigoni, president of ISPA
(Internet Service Providers Austria), presented it.

<figure>
<img src="/media/blog/osmd-lowvision/martin-prager-integrationspreis.jpg" alt="Four people in front of a dark wall. The two in the middle hold a large check that reads: netidee Förderungen 2026, Martin Prager Integrationspreis, OSMD LowVision, PhonicScore GmbH, 3.000,- Euro, Wien, 25. November 2026." width="1440" height="960" loading="lazy" decoding="async">
<figcaption>The Martin Prager Integrationspreis for OSMD LowVision, Vienna, November 25, 2026. Photo: netidee Förderungen</figcaption>
</figure>

The prize on top of the grant made our week. Thank you, netidee!

netidee funded the very first OSMD project, in its 2015 call. This year it chose six projects out
of 138 submissions. Congratulations to the other five teams: SafeChatBench, MeinSteuerEuro, AIMS,
FragDenStaat-IFG and RE-DEPOT ([all six projects](https://www.netidee.at/node/2905), in German).

## Built something accessible with OSMD?

If your app helps people who see poorly, or not at all, to read sheet music, we'd love to see it
in the [showcase](/showcase/). It has no entry under accessibility yet, and that's the one we'd most
like to fill. [Here's how to add yours](/showcase/submit/): one Markdown file and a screenshot,
sent as a pull request.

The LowVision team at PhonicScore: Simon Schmid, Paul Deny, Matthias Uiberacker and Thomas
Buchstätter. More about the project, in German, is on
[netidee's project page](https://www.netidee.at/osmd-lowvision) and in
[our first post there](https://www.netidee.at/osmd-lowvision/osmd-lowvision-startet-musiknoten-fuer-menschen-mit-sehbehinderung).
We can't wait to meet the first testers in January 🙂
