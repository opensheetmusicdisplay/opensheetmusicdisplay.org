---
title: "OpenSheetMusicDisplay 2.2.1 Released: 66 Bug Fixes, Smarter Dynamics & Cleaner Slurs"
seoTitle: "OSMD 2.2.1: 66 bug fixes, dynamics, slurs"
date: 2026-10-12T13:06:00Z
modified: 2026-10-13T20:32:18Z
author: "sschmid"
categories:
  - "Announcement"
  - "New Release"
  - "Typescript"
tags: []
description: "OSMD 2.2.1 brings 66 bug fixes: dynamics read from note notations, slurs clear of articulations, staggered voices, and re-renders that match the first render."
image: "/media/20261013222343/osmd-221.png"
imageAlt: "New release: 2.2.1, out now"
wpId: 4394
guid: "https://opensheetmusicdisplay.org/?p=4394"
handEdited: true
---

OpenSheetMusicDisplay (OSMD) 2.2.1 is here, and while it’s a point release, it packs a serious punch: 66 bug fixes alongside several new engraving options. Released on October 12, 2026, this update sharpens how OSMD reads and lays out dynamics, slurs, articulations, lyrics, ties, and multi-voice passages — and it fixes several cases where re-rendering or `renderNext()` gave a different result than a fresh render.

## What’s New in OSMD 2.2.1

Here are the highlights worth upgrading for:

-   A new `EngravingRules.VexFlowTextFontFamily` sets the font family for the texts VexFlow renders in its own fonts (rehearsal marks, metronome marks, D.C., tab numbers).
-   Slurs no longer run into the staccatos, accents, fermatas, fingerings or ornaments at their ends — accents and fermatas now go outside the slur, with the slur at the note.
-   Dynamics written in a note’s `<notations>` are now read (71 of the 97 dynamics in a Haydn sample were previously missing). Dynamics, wedges and words are placed at their exact offsets, and neighboring dynamics and wedges line up at one height.
-   Notes of two or three voices a second apart are staggered correctly. Where voices share a staff, articulations and ties go on the stem side, and fingerings are centered on their own notes.
-   Re-rendering after a resize or zoom change no longer drifts from the first render, and `renderNext()` now works for sheets with several pages.

Two changes you may notice — each with an option to switch back: percussion parts keep the staff lines given in the MusicXML (`EngravingRules.PercussionKeepXMLStafflineCount`), and a verse number now stands left of the first lyric of its verse (`EngravingRules.LyricsVerseNumberLeftOfLyric`).

<figure>
<img src="/media/20261013223210/percussion-staff-lines_2.2.0_vs_2.2.1-1.png" alt="A percussion part whose MusicXML gives five staff lines: one line in OSMD 2.2.0, five lines in OSMD 2.2.1" width="875" height="570" loading="lazy" decoding="async">
</figure>

## Using the New Engraving Options

All of them are set on `osmd.EngravingRules` before rendering (`RelinkLyricWordsAcrossVoices` before loading). Three are on by default, so you only need them to get the 2.2.0 behavior back:

```ts
import { OpenSheetMusicDisplay } from "opensheetmusicdisplay";

const osmd = new OpenSheetMusicDisplay("container");

// New in 2.2.1: the font family for the texts VexFlow renders in its own fonts
// (rehearsal marks, metronome marks, D.C., tab numbers). Default: VexFlow's fonts
osmd.EngravingRules.VexFlowTextFontFamily = "Times New Roman";

// On by default since 2.2.1. Set them to false for the 2.2.0 behavior:
// percussion staves with few note positions on one line, whatever the MusicXML's staff lines
osmd.EngravingRules.PercussionKeepXMLStafflineCount = false;
// the verse number at the note, and the first lyric right of it
osmd.EngravingRules.LyricsVerseNumberLeftOfLyric = false;
// no dashes between syllables that alternate between voices (read when loading)
osmd.EngravingRules.RelinkLyricWordsAcrossVoices = false;

await osmd.load(musicXml);
osmd.render();
```

## Slurs That Clear the Marks at Their Ends

Slurs used to start or end on the staccatos, accents and fermatas of their first and last notes. Now staccatos and tenutos go between the note and the slur, while accents, marcatos and fermatas go outside it, with the slur at the note, as in Elaine Gould’s _Behind Bars_ (pp. 121–122, 188–189). Slurs also keep clear of the fingerings and ornaments at their ends, and start and end beyond the beam on the stem side of beamed notes.

<figure>
<img src="/media/20261013223210/slurs-at-marks_2.2.0_vs_2.2.1-1.png" alt="OSMD 2.2.0 above OSMD 2.2.1: in 2.2.0 the slurs start and end on their accents and run into the fermata; in 2.2.1 the accents and the fermata are outside the slurs, and the staccato inside" width="1661" height="684" loading="lazy" decoding="async">
</figure>

## Articulations: Marks at the Stem End for Shared Staves

When two parts share a staff, articulations without an explicit placement now go to the stem end instead of landing on the other voice’s note head — following Elaine Gould’s _Behind Bars_ (pp. 117–118). Previously, an accent above an A4 could land on a C5’s head between the voices.

<figure>
<img src="/media/20261013223211/articulations-two-voices-stem-end_2.2.0_vs_2.2.1-1.png" alt="Two voices sharing a staff, OSMD 2.2.0 above OSMD 2.2.1: in 2.2.0 the accents and staccatos are hidden on the other voice's note heads; in 2.2.1 each mark is at the stem end of its note" width="2174" height="668" loading="lazy" decoding="async">
</figure>

In a drum part, the hi-hat’s accents were drawn between the voices, under the x note heads inside the staff; now they are above the beams:

<figure>
<img src="/media/20261013223210/articulations-two-voices-drums_2.2.0_vs_2.2.1-1.png" alt="A drum part, OSMD 2.2.0 above OSMD 2.2.1: in 2.2.0 the hi-hat accents sit under the x note heads inside the staff, between the voices; in 2.2.1 they are above the beams" width="1600" height="720" loading="lazy" decoding="async">
</figure>

## Correctly Staggered Voices a Second Apart

When two voices sit a second apart, OSMD now makes room in the spacing for a staggered note, so the next note doesn’t run into it and a tie from it keeps its length.

<figure>
<img src="/media/20261013223211/stagger-room-in-spacing_2.2.0_vs_2.2.1-1.png" alt="OSMD 2.2.0 above OSMD 2.2.1: in 2.2.0 the notes moved aside touch the next note and their ties are short; in 2.2.1 they have room and their ties are full length" width="2374" height="640" loading="lazy" decoding="async">
</figure>

A related fix staggers a dotted upper note instead of the lower note a second below, which used to cover its dot.

<figure>
<img src="/media/20261013223210/stagger-dotted-upper-note_2.2.0_vs_2.2.1-1.png" alt="OSMD 2.2.0 above OSMD 2.2.1: in 2.2.0 the lower note is moved onto the dot of the upper note; in 2.2.1 the dotted upper note is moved aside with its dot" width="1676" height="576" loading="lazy" decoding="async">
</figure>

And in a real score, measure 4 of Peter Cornelius’ _Christbaum_:

<figure>
<img src="/media/20261013223210/stagger-dotted-upper-note_christbaum-m4_2.2.0_vs_2.2.1-1.png" alt="Cornelius, Christbaum, measure 4, OSMD 2.2.0 next to OSMD 2.2.1: in 2.2.0 the G4 covers the dot of the A4 above it; in 2.2.1 the dotted chord is moved aside and the G4 stays on the beat" width="848" height="274" loading="lazy" decoding="async">
</figure>

## Smarter Dynamics and Expressions

Dynamics written in a note’s `<notations>` (instead of in a `<direction>`) are now read and drawn at the note with their own placement: OSMD used to skip them. Dynamics and wedge starts are placed at their offset in divisions rather than being scaled by the preceding note’s length, and close dynamics now align at exactly one height, with wedges pointing at the middle of their neighbors’ letters, e.g. “p” and the crescendo wedge here:

<figure>
<img src="/media/20261012181556/dynamics-aligned-with-wedge_haydn-m55_2.2.0_vs_2.2.1-1024x562.png" alt="" width="1024" height="562" loading="lazy" decoding="async">
</figure>

In the cello part of Haydn’s Sinfonia Concertante, one of OSMD’s test samples, 71 of the 97 dynamics were missing, e.g. in measures 67–75:

<figure>
<img src="/media/20261013223211/dynamics-in-notations_haydn_2.2.0_vs_2.2.1-1.png" alt="Haydn, Sinfonia Concertante, cello part, measures 67 to 75, OSMD 2.2.0 above OSMD 2.2.1: 2.2.0 shows none of the dynamics, 2.2.1 shows f, mf and mf to p" width="2394" height="752" loading="lazy" decoding="async">
</figure>

## Chord Symbols Placed Where They Belong

Chord symbols now align to what is actually under them where they are drawn. A chord symbol that isn’t over a note no longer lifts the whole row above the clef, and with `ChordSymbolYAlignmentScope "measure"` they no longer climb from measure to measure.

<figure>
<img src="/media/20261013223210/chord-symbols-not-over-notes_2.2.0_vs_2.2.1-1.png" alt="Chord symbols over whole rests, OSMD 2.2.0 next to OSMD 2.2.1: 2.2.0 leaves a gap as high as the clef between the chord symbols and the staff; 2.2.1 places them just above the staff" width="1376" height="434" loading="lazy" decoding="async">
</figure>

(If you prefer the larger distance, increase `EngravingRules.ChordSymbolYOffset` (default 0.1, in staff spaces): 1.4 gives the distance of OSMD 2.2.0 in the example above. Since 2.2.1, the staff makes room for a larger offset, so words, rehearsal marks and voltas no longer end up on the chord symbols.)

## Lyrics, Ties, and More

-   **Lyrics:** dashes are drawn for words whose syllables alternate between voices (closed-score SATB), lyrics with line breaks start on the line of their verse, and lyrics stay clear of accidentals and stems under the start of a word.
-   **Ties:** each tie between tied notes is drawn once (not several times when four or more are tied), ties curve on the stem side where two parts share a staff, and ties across a system break keep their given direction.
-   **Coloring and hiding:** `setColor()` and `setVisible()` now also apply to the slides and glissandi starting at a note (`applyToGlissandi`) and to the H and P labels of hammer-ons and pull-offs, and `setVisible(false)` hides both parts of a tie across a system break.
-   **Octave brackets:** chord symbols, dynamics and words now go outside an octave bracket (8va), with the bracket closer to the notes.
-   **Glissando:** a glissando now draws into the next system across a courtesy key or time signature instead of stopping rendering with an error.
-   **Transposing:** E# in F# major and D# minor is spelled like the key signature, and note spellings are kept when transposing by octaves. Two new `IntervalTransposeCalculator` options: `SimpleChordSymbolSpelling` (on by default) spells transposed chord symbols the way lead sheets do, e.g. Emaj7 instead of Fbmaj7, and `AvoidDoubleAccidentals` (off by default) avoids double sharps and flats in the notes (see [Transposing](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Transposing) in the wiki).

## Reliable Re-rendering and Incremental Rendering

Re-rendering, e.g. after a resize or zoom change, no longer drifts from a fresh render where it did in 2.2.0: the beams of unison notes in two voices, the height of chord symbols not over a note, and the dots of dotted rests, which crept up a staff space with each render. `renderNext()` now renders sheets with several pages, finishes with `RenderSingleHorizontalStaffline` for a single staff and across system breaks, and draws measure repeats, wedges, octave shifts, glissandi and lyric extenders like `render()`.

## Improved Visual Regression Tests

The visual regression tooling got better too: it now writes crops of the exact regions of the sheets that changed, and `diff/diffs.txt` lists the changed samples and names the branch, commit and subject of the blessed and current renders being compared (see [Testing](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Testing) in the wiki).

<figure>
<img src="/media/20261013223210/visual-regression-crop-example-1.png" alt="A crop written by npm run test:visual: the changed region of a test sample, blessed (develop) next to current (a pull request), with the change outlined in red" width="1276" height="414" loading="lazy" decoding="async">
</figure>

## Upgrade Today

OSMD 2.2.1 is a low-risk, high-reward upgrade for anyone rendering MusicXML in the browser. Grab it from [npm](https://www.npmjs.com/package/opensheetmusicdisplay) or the [GitHub release page](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/2.2.1), and read the full [changelog](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/develop/CHANGELOG.md) for every fix. Thanks to [kawato3](https://github.com/kawato3), [isc](https://github.com/isc), [gifflet](https://github.com/gifflet), [dotkebi](https://github.com/dotkebi) and [mitchi-0719](https://github.com/mitchi-0719) (first contribution!) for their contributions via pull requests!
