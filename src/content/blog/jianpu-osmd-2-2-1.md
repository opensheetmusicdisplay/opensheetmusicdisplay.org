---
title: "OSMD Jianpu 2.2.1 Update: Grace Notes, Ornaments, Key Changes, and Playback"
seoTitle: "OSMD Jianpu 2.2.1: grace notes and more"
date: 2026-10-14T09:57:21Z
modified: 2026-10-14T09:57:53Z
author: "bukaznik"
categories:
  - "Announcement"
  - "Developers"
  - "New Release"
tags:
  - "jianpu"
description: "Open a Chinese pop songbook or a guzheng method and you’ll find numbers where you’d expect noteheads."
image: "/media/20261014115351/jianpu-221.png"
imageAlt: "New release: Jianpu, out now"
wpId: 4383
guid: "https://opensheetmusicdisplay.org/?p=4383"
handEdited: true
---

Open a Chinese pop songbook or a guzheng method and you’ll find numbers where you’d expect noteheads. That’s Jianpu (简谱), numbered musical notation, and for a lot of musicians it’s the notation they read every day.

In July 2024 we put [Jianpu mode](/blog/jianpu-mode/) into early access for our sponsors. It now runs on OSMD 2.2.1, which makes it about three times faster, and in the first days of October alone it got 12 new features and more than 20 fixes. Here’s why we keep at it, and what you get today.

<figure>
<img src="/media/20261005145803/jianpu-clementi-sonatina-playback-cursor-1024x869.png" alt="The opening of Clementi's Sonatina Op. 36 No. 3 in Jianpu, rendered by OSMD, with the playback cursor on the numbers" width="464" height="385" loading="lazy" decoding="async">
<figcaption>OSMD in Jianpu mode</figcaption>
</figure>

## Why Jianpu matters

Jianpu is popular in mainland China, Taiwan and Hong Kong, and in Chinese communities around the world. Indonesia uses a variant of its own called _not angka_. Most Chinese traditional music and popular songbooks are printed in Jianpu, and vocal scores often carry it next to staff notation ([Wikipedia](https://en.wikipedia.org/wiki/Numbered_musical_notation)).

You can learn to read it in a few minutes:

-   1 to 7 are the steps of the scale (do re mi fa sol la ti). 0 is a rest.
-   A dot above or below a number moves it an octave up or down.
-   Each underline halves a note. Each dash after a number adds a beat.
-   “1 = D” at the top sets the key.

That last line does a lot of work. Jianpu is movable do: 1 is always do, and “1 = D” says which pitch that is. A tune you know as 5 3 1 stays 5 3 1 in every key, so a choir can sing a song a tone lower without anyone relearning their part.

So if you’re building a music education app or a choir tool for these markets, staff notation alone isn’t what many of your users learned to read. That’s also how Jianpu mode started, as a project for a partner in Asia.

Fun fact: Jianpu has French roots. It’s based on the Galin-Paris-Chevé system, a 19th-century teaching method (Rousseau had presented a similar idea to the French Academy of Sciences in 1742), and it reached China by way of Japan.

## One MusicXML file, two notations

There’s no special Jianpu file format. OSMD takes the MusicXML you already have and draws numbers instead of noteheads: pitches turn into steps of the key, beams into underlines. In the Jianpu build, that’s one rule:

```ts
const osmd = new opensheetmusicdisplay.OpenSheetMusicDisplay("osmdContainer");
osmd.EngravingRules.JianpuAlwaysUsed = true; // default in the Jianpu build, false for classical notation
await osmd.load("sonatina.musicxml");
osmd.render();
```

OSMD reads the rule when the score loads. To switch a score that’s already open, set it and load the file again. That’s what the Jianpu/Classical switch in our demo does.

<figure>
<img src="/media/20261005150239/classical-clementi-sonatina-1024x880.png" alt="The opening of Clementi's Sonatina Op. 36 No. 3 in classical notation, rendered by OSMD" width="398" height="342" loading="lazy" decoding="async">
<figcaption>Classical notation</figcaption>
</figure>

<figure>
<img src="/media/20261005150331/jianpu-clementi-sonatina-1024x869.png" alt="The same opening of Clementi's Sonatina Op. 36 No. 3 in Jianpu, rendered by OSMD" width="562" height="477" loading="lazy" decoding="async">
<figcaption>The same MusicXML file in Jianpu</figcaption>
</figure>

## Three times faster

Our sponsors’ Jianpu build ran on OSMD 1.9.7 until now. On 2.2.1, it gets all the performance work of OSMD 2 (see the [2.2.0 release post](/blog/osmd-2-2-0-released/)). We timed 10 scores in Chrome: Jianpu now renders a median 3.2 times faster than the 1.9.7 build, from 2.2 times for The Entertainer to 6.6 times for a large orchestral score, and loads 1.7 times faster.

## Key changes the way Jianpu writes them

Until now, Jianpu showed the key once, at the start. A key change later in the piece got no label, although the numbers after it were already counted in the new key. Not ideal for a notation built on “1 = key”.

Now a key change gets the label Jianpu readers expect, over the first note in the new key: 转1 = ♭B (前1 = 后2). 转 means “change to”, and the parentheses link the two keys: the note that was 1 before (前) is 2 after (后). Here it is in measure 55 of Scott Joplin’s The Entertainer, where our sample moves from C to B♭ major:

<figure>
<img src="/media/20261005150439/jianpu-key-change-entertainer-1024x349.png" alt="The Jianpu key change label 转1 = ♭B (前1 = 后2) in measure 55 of The Entertainer, rendered by OSMD" width="722" height="246" loading="lazy" decoding="async">
<figcaption>Measure 55 of The Entertainer: from C major to B♭ major</figcaption>
</figure>

Around keys, also new:

-   A new movement in another key starts with “1 = F”, like the start of a score, instead of a key-change label.
-   The key’s accidental goes before the letter, “1 = ♭B”, as it’s commonly written in China. Set `JianpuKeyAccidentalAfterLetter = true` for “1 = B♭”.
-   The Chinese words are rules, so you can translate the label:

```ts
osmd.EngravingRules.JianpuKeyChangeText = "";              // default "转"
osmd.EngravingRules.JianpuKeyChangeBeforeText = "Before "; // default "前"
osmd.EngravingRules.JianpuKeyChangeAfterText = "After ";   // default "后"
// e.g. 1 = F (Before 6 = After 3)
```

## Accidentals that count from the scale

Here’s one we had wrong. A Jianpu accidental shows how a note differs from its step in the scale. We had reused the logic of classical notation, which counts from the key signature, so an A in A♭ major came out as ♮1. In Jianpu, ♮1 is A♭, the 1 itself. It’s #1 now. The fix changed 820 accidentals across 44 of our test samples.

## Grace notes, ties and voices

Grace notes sit at the top left of their main note as small numbers, at 65% size (`JianpuGraceNoteSizeFactor`), with a hook down to it. Until now, Jianpu skipped them:

<figure>
<img src="/media/20261012184426/jianpu-grace-notes-before-after.png" alt="Measures 9 to 11 of Mozart's Das Veilchen in Jianpu: on OSMD 1.9.7 without the grace notes, on OSMD 2.2.1 with the grace notes as small numbers before their main notes" width="775" height="258" loading="lazy" decoding="async">
<figcaption>Mozart’s Das Veilchen, measures 9 to 11</figcaption>
</figure>

Ties are drawn now, as arcs above the numbers, also across a line break, and a longer slur arcs over a tie instead of crossing it. Until now, ties were missing, as one of our sponsors reported:

<figure>
<img src="/media/20261012184429/jianpu-ties-before-after.png" alt="The first three measures of The Entertainer in Jianpu: on OSMD 1.9.7 without ties, on OSMD 2.2.1 with arcs over the tied numbers" width="598" height="507" loading="lazy" decoding="async">
<figcaption>The opening of Scott Joplin’s The Entertainer</figcaption>
</figure>

Articulations and ornaments are new as well: staccatos, accents, fermatas, trills, mordents and turns sit above the numbers, stacked the way Jianpu writes them. A staccato is a small wedge, since a dot above a number already means an octave up. Until now, Jianpu drew none of them:

<figure>
<img src="/media/20261012190738/jianpu-articulations-before-after.png" alt="Measures 200 to 202 of the cello part of Haydn's Sinfonia Concertante in Jianpu: on OSMD 1.9.7 without the trill, the accent and the staccatos, on OSMD 2.2.1 with a trill sign over an accent and staccato wedges above the numbers" width="772" height="279" loading="lazy" decoding="async">
<figcaption>Haydn’s Sinfonia Concertante, cello part, measures 200 to 202</figcaption>
</figure>

<figure>
<img src="/media/20261012190736/jianpu-turns-before-after.png" alt="Measures 2 to 4 of the piano part of Mozart's An Chloe in Jianpu: on OSMD 1.9.7 without the turns, on OSMD 2.2.1 with two turns above their numbers and one between two notes" width="558" height="268" loading="lazy" decoding="async">
<figcaption>Mozart’s An Chloe, piano part, measures 2 to 4</figcaption>
</figure>

Each voice keeps one line per measure. Tuplets sit right at the numbers of their notes, with slurs around them, and a voice’s consecutive tuplets line up. A lower voice’s articulations and tuplets go below its numbers, like in classical notation. Before, the dashes of a long note could run through another voice’s numbers, 28 times in 7 of our test samples, and tuplet brackets ran into each other and into slurs:

<figure>
<img src="/media/20261012184423/jianpu-voices-before-after.png" alt="Measure 37 of Beethoven's Moonlight Sonata in Jianpu: on OSMD 1.9.7 the dashes of the left hand's whole notes run through the triplets and two tuplet brackets overlap, on OSMD 2.2.1 each voice is on a line of its own, the tuplet brackets are at their numbers and line up, and the slur goes over them" width="479" height="488" loading="lazy" decoding="async">
<figcaption>Beethoven’s Moonlight Sonata, measure 37</figcaption>
</figure>

Also new or fixed:

-   A long note gets one dash per beat, so a dotted whole note is 3 – – – – -. It used to get a single dash.
-   Several measures of rest in a row are written out, one measure of 0s each, and a multi-measure rest from the MusicXML file is drawn as a bar with its number of measures above it. Both used to be a single measure of 0s. `JianpuAutoGenerateMultipleRestMeasures = true` draws rests in a row as such a bar, too.
-   Notes under an 8va bracket show their octave with dots only, as Jianpu is usually written. With the bracket on top, the octave was counted twice. `JianpuDrawOctaveShifts = true` brings the brackets back.
-   Chord symbols are drawn above their numbers (they ended up in the top left corner of the page), two-note tremolos between their numbers, hidden notes (`print-object="no"`) stay hidden, and B♭ and B major melodies are no longer written an octave too low.

## Playback, transposition and colors

The Jianpu build includes our [audio player](/music-xml-audio-player/), so the cursor follows the numbers while the score plays, and the player’s newer features work in Jianpu too, like a count-in and WAV or MP3 export. The [Jianpu demo](/demos/jianpu-demo/) plays now as well, which the 2024 version didn’t.

Transposing is where movable do pays off. Move the Clementi up a whole tone and classical notation redraws every note. In Jianpu, 1 = C becomes 1 = D, and every number and dot stays put. That’s new, too: until now, transposing a Jianpu score changed the key but got the numbers wrong.

<figure>
<img src="/media/20261005150548/jianpu-transposed-1-equals-d-1024x869.png" alt="The Clementi opening in Jianpu transposed up a whole tone: the key reads 1 = D and the numbers are unchanged" width="543" height="461" loading="lazy" decoding="async">
<figcaption>Transposed up a whole tone: only the key changes</figcaption>
</figure>

```ts
osmd.TransposeCalculator = new opensheetmusicdisplay.IntervalTransposeCalculator(); // keeps the spelling: ♭6 stays ♭6
osmd.Sheet.Transpose = 2; // semitones
osmd.updateGraphic();
osmd.render();
```

The `IntervalTransposeCalculator` came with [OSMD 2.2.0](/blog/osmd-2-2-0-released/). With the default calculator, the A♭ in measure 3 becomes an A♯ instead of a B♭, which Jianpu then writes as #5 instead of ♭6.

Colors work as in classical notation: from the MusicXML, or from your code before or after rendering. A sponsor asked for this, and it’s what a practice app needs to mark notes as played right or wrong:

```ts
for (const gNote of osmd.cursor.GNotesUnderCursor()) {
  gNote.setColor("#1a9e3f"); // number, octave dots, accidental and dashes
}
```

<figure>
<img src="/media/20261005150621/jianpu-coloring-practice-feedback-1024x606.png" alt="Jianpu numbers colored green and red with setColor(), the way a practice app marks right and wrong notes" width="598" height="354" loading="lazy" decoding="async">
<figcaption>Notes colored with setColor()</figcaption>
</figure>

And if your app jumps to a note on click: `GetNearestNote()` finds the Jianpu numbers now. Before the fix, it found the right note for 3 of 13 numbers in one of our tests.

## What doesn’t work yet

-   Jianpu is on for the whole score or not at all. A Jianpu line above a piano staff, as in many Chinese vocal scores, isn’t supported yet.
-   Single-note tremolos aren’t drawn in Jianpu yet, nor are cross-staff slurs and the tuplet marks of cross-staff tuplets.
-   The switch, `JianpuAlwaysUsed`, may still change.

If you read Jianpu every day, you’ll spot things we don’t. Tell us on [Discord](https://osmd.org/discord).

## How to get Jianpu for OSMD

Jianpu is a sponsor feature. [Sponsor OSMD on GitHub](https://github.com/sponsors/opensheetmusicdisplay) from $14 a month, fill in the [sponsor sign-up form](/github-sponsor-sign-up/), and we’ll add you to our sponsor repository, osmd-extended. The Jianpu build is on its `feat/jianpu` branch (version `2.2.1-audio-jianpu`).

Want to see it first? Open the [Jianpu demo](/demos/jianpu-demo/), press play, and flip the Jianpu/Classical switch in the side panel.

Your sponsorship pays for work like this. We could not do it without you 🙂
