---
title: "OpenSheetMusicDisplay 2.3.0 Released: ~13% Faster Rendering with Dramatically Less Memory"
seoTitle: "OSMD 2.3.0: 13% faster, much less memory"
date: 2026-11-07T23:02:00Z
modified: 2026-11-09T13:30:57Z
author: "sschmid"
categories:
  - "Announcement"
  - "New Release"
  - "Typescript"
tags: []
description: "OSMD 2.3.0 renders scores about 13% faster with much less memory, and adds hidden notes, better engraving, guitar tab rhythms and a leaner SVG output."
image: "/media/20261109140812/osmd-2-3-0.png"
imageAlt: "New release: 2.3.0, out now"
wpId: 4445
guid: "https://opensheetmusicdisplay.org/?p=4445"
handEdited: true
---

OpenSheetMusicDisplay (OSMD) 2.3.0 is here, and it is faster while using much less memory. This release packs a huge set of 116 improvements: 88 bug fixes, 14 new features, and 14 performance improvements. Read on for the highlights, the changes you may notice, and what SVG-savvy developers need to update.

## Highlights

### Faster, with much less memory

Scores render about 13% faster (median) than with OSMD 2.2.1: 12-15% in Chrome, 12% in Firefox, 22-23% in Node (jsdom), and even the first render on a page — before anything is compiled — is about 5% faster, while loading a score is 2-5% slower. This is on top of the ~10% gained in OSMD 2.2.0 and the ~40% of OSMD 2.1.2.

At the same time, OSMD needs 8-19% less memory in Chrome and 25-43% less in Node, more for larger scores — and memory is now released. Calling `clear()` frees the rendering (e.g. 10 MB instead of 344 MB stay in memory for a large orchestral score in Node). The new `osmd.dispose()` also removes OSMD’s listeners on the window for an instance you no longer need. In Chromium-based browsers, OSMD keeps a small rendering alive so that a sheet rendered after `clear()` is as fast as the one before (option `keepWarm`, `osmd.KeepWarm`, default `"auto"`), which takes at most 11 MB of memory.

### Hidden notes and voices

Notes and rests hidden in the score (`print-object="no"`) can now be shown in light gray, for example for teaching or proofreading: use the new option `drawHiddenNotes: true` and color `hiddenNotesColor` ([#402](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues/402)). Voices can be hidden too (`Voice.Visible = false`), with the other voices laid out as if they weren’t there, or keeping the full score’s layout (`EngravingRules.HiddenVoicesKeepLayout`).

<figure>
<img src="/media/20261109115351/hidden-notes_drawHiddenNotes.png" alt="A piano score with hidden notes: by default they are not drawn, with drawHiddenNotes: true they appear in light gray" width="1894" height="920" loading="lazy" decoding="async">
<figcaption>Hidden notes</figcaption>
</figure>

<figure>
<img src="/media/20261109115354/hidden-voices_alto.png" alt="A hymn with all four voices, and the same hymn with the alto hidden: the soprano alone on the upper staff, laid out as if the alto weren't there" width="1990" height="1320" loading="lazy" decoding="async">
<figcaption>Voices</figcaption>
</figure>

```ts
// Show hidden notes in light gray, e.g. for teaching or proofreading
const osmd = new OpenSheetMusicDisplay("container", {
  drawHiddenNotes: true,
  hiddenNotesColor: "#AAAAAA", // optional, the default is a light gray
});

// Hide a voice while keeping the full score's layout
osmd.EngravingRules.HiddenVoicesKeepLayout = true; // before load()
await osmd.load(url);
osmd.Sheet.Instruments[0].Voices[1].Visible = false;
osmd.render();
```

### Engraving

**Part groups** get the symbol given in the MusicXML (brace, bracket, square bracket, line or none), and a bracket reaches the last staff of its group.

<figure>
<img src="/media/20261109115358/part-group-symbols_2.2.1_vs_2.3.0.png" alt="A violin and piano group: in OSMD 2.2.1 the bracket ends at the piano's upper staff and the brace overlaps it, in OSMD 2.3.0 the bracket reaches the lower staff and the brace stands left of it" width="1432" height="569" loading="lazy" decoding="async">
<figcaption>Part groups</figcaption>
</figure>

**Pedals** draw their Ped. sign before the line, also pedals that start with `type="resume"`, as MuseScore writes them, and their lines continue across system breaks.

<figure>
<img src="/media/20261109115401/pedal-sign-and-resume_2.2.1_vs_2.3.0-scaled.png" alt="Pedals starting with type resume: missing in the first two measures in OSMD 2.2.1, drawn with the Ped. sign and lines in OSMD 2.3.0" width="2560" height="506" loading="lazy" decoding="async">
<figcaption>Pedals</figcaption>
</figure>

**Chords split between the staves**, e.g. between a pianist’s hands, are drawn with each note on its own staff, instead of all on the staff of the first note with many ledger lines.

<figure>
<img src="/media/20261109115348/chord-notes-on-other-staff_2.2.1_vs_2.3.0.png" alt="A piano chord split between the hands: in OSMD 2.2.1 all notes are on the upper staff with many ledger lines, in OSMD 2.3.0 each note is on its own staff" width="2380" height="559" loading="lazy" decoding="async">
<figcaption>Chords</figcaption>
</figure>

**Slurs** end past accidentals instead of running through them, and go over measure numbers.

<figure>
<img src="/media/20261109115404/slurs-past-accidentals_2.2.1_vs_2.3.0.png" alt="Slurs ending at notes with accidentals: through the accidentals in OSMD 2.2.1, past them in OSMD 2.3.0" width="1295" height="680" loading="lazy" decoding="async">
<figcaption>Slurs</figcaption>
</figure>

**Words and dynamics** at the same time stay on one line (“piu f”, “p dolce”).

<figure>
<img src="/media/20261109115413/words-and-dynamics_2.2.1_vs_2.3.0.png" alt="Words and dynamics at the same note: the words under the dynamic in OSMD 2.2.1, on one line with it in OSMD 2.3.0" width="2151" height="764" loading="lazy" decoding="async">
<figcaption>Words and dynamics</figcaption>
</figure>

**Multiple rest measures** end at rehearsal marks, double barlines and pause bars.

<figure>
<img src="/media/20261109115356/multirest-at-barlines_2.2.1_vs_2.3.0.png" alt="Rest measures with double barlines: one 8-measure rest over the barlines in OSMD 2.2.1, four 2-measure rests divided at the barlines in OSMD 2.3.0" width="1220" height="540" loading="lazy" decoding="async">
<figcaption>Multiple rest measures, pause bars</figcaption>
</figure>

**Additive time signatures** like 2+2+3/8 are drawn as written.

<figure>
<img src="/media/20261109115416/additive-time-signatures_2.2.1_vs_2.3.0.png" alt="Additive time signatures: drawn as 7/8 in OSMD 2.2.1, as 2+2+3/8 and 3+2+2/8 in OSMD 2.3.0" width="2194" height="400" loading="lazy" decoding="async">
<figcaption>Time signatures</figcaption>
</figure>

Also:

-   Crossed voices are set slightly apart instead of in one column, where a stem seemed to include both notes.
-   A courtesy key signature at the end of a system is drawn in its staff’s clef, and all staves of a system end at the same position.
-   A clef change in the middle of a measure is kept when its staff has no note at that time.
-   In narrow containers, part names give way instead of pushing the first measure past the end of the staff.
-   Metronome marks keep all their dots, and MusicXML colors with an alpha value are read correctly.

### Guitar tabs

TAB notes can show their rhythm with stems, flags, beams and dots (set `EngravingRules.TabRhythmRendered = true`), bends are labeled by their interval (“1/2”, “Full”, “1 1/2”), and slides on chords are drawn on their own strings.

<figure>
<img src="/media/20261109115410/tab-rhythm_TabRhythmRendered.png" alt="Guitar tabs without rhythm by default, and with stems, flags and dots with TabRhythmRendered = true" width="1678" height="1257" loading="lazy" decoding="async">
<figcaption>Guitar tabs</figcaption>
</figure>

<figure>
<img src="/media/20261109115406/tab-bend-labels_2.2.1_vs_2.3.0.png" alt="Multiple bends in a guitar tab: labeled 1/4 each in OSMD 2.2.1, by their total interval 1/2 and Full in OSMD 2.3.0" width="1310" height="586" loading="lazy" decoding="async">
<figcaption>Bends</figcaption>
</figure>

### Playback data

Repeats are played once per lyric verse and as often as `<repeat times>` says, endings on all their passes (“1, 3”), “a tempo” and “Tempo I” return to the earlier tempo, and `<sound tempo>` values keep their fraction — for example for the playback of the OSMD audio player.

### Loading

MXL files starting with a byte order mark and MusicXML strings without the `<?xml ...?>` declaration now load.

### Partial rendering and API

-   `renderNext()` now respects `drawFromMeasureNumber` and `drawUpToMeasureNumber`, and wedges, pedals, octave shifts and trills cut off by that range are drawn like at a system break.
-   `render()` applies a changed transposition without `updateGraphic()`.
-   `getClickedObjectOfType()` and `GetClickableLabel()` find objects and labels at a position, e.g. a lyric or the title, and the new `GraphicalNote.isVisible()` tells whether a note is visible.
-   The cursor’s `nextMeasure()` and `previousMeasure()` no longer skip measures.

## Changes you may notice

-   **The SVG output is leaner and easier to style** (17-31% fewer elements, new groups and `osmd-` classes, unique ids). If your code or CSS selects OSMD’s SVG elements, some ids and classes changed — see the SVG section below.
-   Chord symbols keep a minimum distance to the staff, by default 1.5 units above it, e.g. over a whole rest (`EngravingRules.ChordSymbolMinimumBaselineAboveStaff`, was 0.6).
-   The WebGL skyline backend is removed: it was always slower than the default geometric calculation. With it, the optional dependency `gl` is gone, which removes 62 of the 80 packages npm installed with OSMD. The class `WebGLSkyBottomLineBatchCalculatorBackend` is removed too; its rules and option are deprecated and have no effect.
-   Methods that OSMD never called and that didn’t work are removed: `VoiceEntry.createVoiceEntriesForOrnament()`, `KeyInstruction.getAlterationForPitch()`, and `updateWithBoundingBoxRecursively()`, `resetSkyLineInRange()` and `resetBottomLineInRange()` of `SkyBottomLineCalculator`.

## SVG output: smaller, easier to style, unique ids

OSMD 2.3.0 writes a leaner and more consistent SVG. If your app styles or selects OSMD’s SVG elements with CSS or code, check the breaking changes below; everything else works as before.

### Smaller

The SVG of a score has 17-31% fewer elements and a third fewer attributes, which saves memory and rendering time:

-   A note’s head, stem and flag, and a beam, are drawn without a group around each when the group would hold a single element; that element gets the group’s class and id instead, e.g. `<path class="vf-notehead">` instead of `<g class="vf-notehead"><path></g>`. Empty modifier groups are left out (PR [#1864](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1864)). For the previous structure, set `osmd.EngravingRules.SVGMergeSingleChildGroups = false`.
-   Style attributes that only repeat the SVG default are left out; the root `<svg>` sets them once (PR [#1865](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1865)).
-   Path coordinates are rounded to 2 decimals (PR [#1862](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1862)).

### Easier to select and style

-   **Groups like VexFlow 5:** a measure’s staff lines are in a `g.vf-stave`, whose stroke colors them (PR [#1868](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1868)); each barline has the class `vf-stavebarline` and each tuplet `vf-tuplet` (PR [#1872](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1872)), each ornament with its accidental marks `vf-ornament` (PR [#1878](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1878)), on a group or, where there is only one shape, on the shape itself; voltas, repetitions, rehearsal marks, octave brackets, pedals and wavy lines are in groups named after their VexFlow class, e.g. `g.vf-volta` (PR [#1877](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1877)).
-   **Classes naming what an element shows,** with the prefix `osmd-` (PR [#1874](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1874)), e.g. `g.vf-text.osmd-title`. The prefix keeps OSMD’s elements from being styled unintentionally by general CSS rules of the page. Labels include `osmd-title`, `osmd-subtitle`, `osmd-composer`, `osmd-lyrics`, `osmd-words`, `osmd-tempo`, `osmd-dynamic`, `osmd-chord-symbol` and `osmd-fingering`; lines include `osmd-slur`, `osmd-wedge`, `osmd-extender` and `osmd-tremolo`; groups include `osmd-staffline` and `osmd-multi`.
-   **Unique ids** for measures, staff lines, tremolos and buzz rolls (PRs [#1875](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1875), [#1876](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1876)), and the new `GraphicalMeasure.getSVGGElement()`, the group a measure was drawn into (PR [#1870](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1870)).
-   A note’s stem, beams, ledger lines, ties, slurs and glissandi are found in its own sheet’s drawing, also in a shadow root (web components) or outside the document (PR [#1879](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1879)).

```ts
// The staff lines of the second staff's first measure in red
osmd.GraphicSheet.MeasureList[0][1]
  .getSVGGElement()
  ?.querySelector(".vf-stave")
  ?.setAttribute("stroke", "#FF0000");
```

### Breaking changes: what to update

Several OSMD instances on a page give their elements the same ids, so look ids up in the instance’s container (or use `getSVGGElement()`). All indices are counted from 0. The key id and class changes from 2.2.1 to 2.3.0:

-   **Measure group:** `id="12"` (the measure number, in every staff) becomes `osmd-m<measure index>-<staff index>`; measure 12 without a pickup is `osmd-m11-0`, `osmd-m11-1`, selectable with `[id^="osmd-m11-"]`.
-   **Staffline group:** `Piano (right)0-1` becomes `osmd-staffline<system index>-<staff index>`; select the second staff in all systems with `[id^="osmd-staffline"][id$="-1"]`.
-   **Tremolo strokes:** `vf-tremoloBetweenNotes-<measure number>-<staff number>-<n>` becomes `osmd-trem<measure index>-<staff index>-<n>`.
-   **Buzz roll:** `vf-buzzRoll<n>` becomes `osmd-buzz<measure index>-<staff index>-<n>`.
-   **Classes:** `lyrics`, `dash`, `measure-number`, `staffline`, `multi` become `osmd-lyrics`, `osmd-dash`, `osmd-measure-number`, `osmd-staffline`, `osmd-multi`.

The `vf-` classes don’t change, but some elements moved into new groups, so selectors that relied on the old structure stop matching: use `.vf-stave path` for staff lines (PR [#1868](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1868)), `.vf-stavebarline` for barlines (PR [#1872](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1872)), and `.vf-notehead` (not `.vf-notehead path`) with the default merge rule (PR [#1864](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1864)). For example, CSS that hid the measure numbers and colored the lyrics:

```ts
/* 2.2.1 */
.measure-number { display: none; }
.lyrics text { fill: #555; }

/* 2.3.0 */
.osmd-measure-number { display: none; }
.osmd-lyrics text { fill: #555; }
```

## For OSMD developers

-   `npm test` now runs on Vitest instead of karma, about twice as fast (`TEST_LOW_MEMORY=1` for machines with little free RAM).
-   The visual regression tests now cover pages taller than 32767 px, and no longer run out of memory with many changed large images.

## Thanks to our contributors

[@sschmidTU](https://github.com/sschmidTU/) has done most of the work as usual, working on this release day and night for weeks.\
But we also had many great external contributions.

Thanks to [@dotkebi](https://github.com/dotkebi), [@kawato3](https://github.com/kawato3), [@Pantman](https://github.com/Pantman), [@snowyukitty](https://github.com/snowyukitty), [@xvlcekp](https://github.com/xvlcekp), [@4321ba](https://github.com/4321ba) and [@isc](https://github.com/isc) for their contributions via pull requests, and a warm welcome to [@Pantman](https://github.com/Pantman), [@snowyukitty](https://github.com/snowyukitty), [@xvlcekp](https://github.com/xvlcekp) and [@4321ba](https://github.com/4321ba) on their first contributions!

You can read the full changelog and download OSMD 2.3.0 from the [official GitHub release page](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/2.3.0).
