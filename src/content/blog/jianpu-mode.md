---
title: "Jianpu: numbered musical notation from any MusicXML file"
seoTitle: "Jianpu notation from MusicXML"
date: 2024-07-21T12:19:15Z
modified: 2026-12-05T20:00:00Z
author: "bukaznik"
categories:
  - "Announcement"
  - "Features"
  - "Software"
tags:
  - "China"
  - "githubsponsors"
  - "jianpu"
  - "sponsorware"
description: "Jianpu is numbered musical notation: the numbers 1 to 7 for the steps of the scale instead of noteheads on five lines. OSMD draws it from the MusicXML you already have."
image: "/media/20240721141907/osmd-jianpu.png"
imageAlt: "New sponsor release: Jianpu, out now"
wpId: 4064
guid: "https://opensheetmusicdisplay.org/?p=4064"
handEdited: true
---

Jianpu (简谱, also written jian pu) is numbered musical notation. Instead of noteheads on five staff lines, it writes the steps of the scale as the numbers 1 to 7. Most Chinese songbooks, methods for traditional instruments and choir scores are printed in it, and for a lot of musicians in mainland China, Taiwan, Hong Kong and Chinese communities around the world, it's the notation they read every day. Indonesia has a variant of its own, _not angka_.

OSMD draws Jianpu from any MusicXML file. The file that gives you staff notation gives you Jianpu sheet music too, with one setting. Here's how Jianpu works, what OSMD supports, and how to get it.

We first announced Jianpu mode on this page in July 2024, as early access for our sponsors. Since then it has grown a lot, so we rewrote the page in December 2026 and keep it up to date.

## How to read Jianpu

You can learn the basics in a few minutes:

-   1 to 7 are the steps of the scale: do re mi fa sol la ti. 0 is a rest.
-   A dot above a number moves it an octave up, a dot below an octave down.
-   Each underline halves a note: one line for an eighth, two for a sixteenth.
-   Each dash after a number adds a beat.
-   “1 = D” at the top sets the key: here, 1 is D.

That last line does a lot of work. Jianpu is movable do: 1 is always do, and “1 = D” says which pitch that is. A tune you know as 5 3 1 stays 5 3 1 in every key, so a choir can sing a song a tone lower without anyone relearning their part.

Jianpu has French roots, by the way. It's based on the Galin-Paris-Chevé system, a 19th-century teaching method, and it reached China by way of Japan ([Wikipedia](https://en.wikipedia.org/wiki/Numbered_musical_notation)).

## One MusicXML file, two notations

Here's the opening of Clementi's Sonatina Op. 36 No. 3, rendered by OSMD from the same MusicXML file, first in staff notation, then in Jianpu:

<figure>
<img src="/media/20261005150239/classical-clementi-sonatina-1024x880.png" alt="The opening of Clementi's Sonatina Op. 36 No. 3 in classical notation, rendered by OSMD" width="398" height="342" loading="lazy" decoding="async">
<figcaption>Staff notation</figcaption>
</figure>

<figure>
<img src="/media/20261005150331/jianpu-clementi-sonatina-1024x869.png" alt="The same opening of Clementi's Sonatina Op. 36 No. 3 in Jianpu, rendered by OSMD" width="562" height="477" loading="lazy" decoding="async">
<figcaption>The same MusicXML file in Jianpu</figcaption>
</figure>

There's no special Jianpu file format. OSMD takes the MusicXML you already have and draws numbers instead of noteheads: pitches turn into steps of the key, beams into underlines, the key signature into “1 = C”. In the Jianpu build, that's one rule:

```ts
const osmd = new opensheetmusicdisplay.OpenSheetMusicDisplay("osmdContainer");
osmd.EngravingRules.JianpuAlwaysUsed = true; // default in the Jianpu build, false for classical notation
await osmd.load("sonatina.musicxml");
osmd.render();
```

OSMD reads the rule when the score loads. To switch a score that's already open, set it and load the file again. That's what the Jianpu/Classical switch in our [Jianpu demo](/demos/jianpu-demo/) does.

## What OSMD draws in Jianpu

The [2.2.1 update](/blog/jianpu-osmd-2-2-1/) of October 2026 has the details and before-and-after pictures. In short:

-   Key changes the way Jianpu writes them, 转1 = ♭B (前1 = 后2), with the Chinese words as rules you can translate.
-   Accidentals counted from the scale, so an A in A♭ major is #1.
-   Grace notes as small numbers, ties, slurs and tuplets at their numbers, and each voice on a line of its own.
-   Articulations and ornaments above the numbers: staccatos, accents, fermatas, trills, mordents and turns. A staccato is a small wedge, since a dot above a number already means an octave up.
-   Multi-measure rests, octave shifts written with dots, chord symbols and two-note tremolos.
-   Playback with the cursor on the numbers, through our [MusicXML player](/music-xml-audio-player/).
-   Transposition: 1 = C becomes 1 = D, and every number stays put.
-   Colors from the MusicXML or from your code, which is what a practice app needs to mark notes as played right or wrong.

<figure>
<img src="/media/20261005150548/jianpu-transposed-1-equals-d-1024x869.png" alt="The Clementi opening in Jianpu transposed up a whole tone: the key reads 1 = D and the numbers are unchanged" width="543" height="461" loading="lazy" decoding="async">
<figcaption>Transposed up a whole tone: only the key changes</figcaption>
</figure>

## What doesn't work yet

As of the 2.2.1 update:

-   Jianpu is on for the whole score or not at all. A Jianpu line above a piano staff, as in many Chinese vocal scores, isn't supported yet.
-   Single-note tremolos aren't drawn in Jianpu yet, nor are cross-staff slurs and the tuplet marks of cross-staff tuplets.
-   The switch, `JianpuAlwaysUsed`, may still change.

If you read Jianpu every day, you'll spot things we don't. Tell us on [Discord](https://osmd.org/discord).

## How to get Jianpu for OSMD

Jianpu is part of OSMD Extended, the build our sponsors get, together with the audio player. [Sponsor OSMD on GitHub](https://github.com/sponsors/opensheetmusicdisplay) from $14 a month, fill in the [sponsor sign-up form](/github-sponsor-sign-up/), and we'll add you to our sponsor repository, osmd-extended.

Jianpu started as a project for a partner in Asia. If your app needs it adapted, say for a Jianpu line above the staff, that's [custom development](/custom-development/) we do.

Want to see it first? Open the [Jianpu demo](/demos/jianpu-demo/), press play, and flip the Jianpu/Classical switch in the side panel.
