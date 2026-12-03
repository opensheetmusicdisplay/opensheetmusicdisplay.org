---
title: "Version 0.5.0 released"
date: 2018-09-07T19:37:35Z
modified: 2024-07-04T20:19:23Z
author: "bukaznik"
categories:
  - "Uncategorized"
tags: []
description: "OSMD 0.5.0 draws slurs, ornaments, grace notes, quarter tones, clef changes, dynamics and tempo marks, and fixes voltas and time symbols."
image: "/media/20240204221602/050.jpg"
imageAlt: "A selfie of the smiling OSMD team in the office, with a 0.5.0 badge and two raised hands"
wpId: 632
guid: "http://osmd.osmd.cloud/2018/09/07/version-0-5-0-released/"
handEdited: true
---

Late-summer release comes with many new features and bugfixes.

Good news for all music enthusiasts and web devs: we skipped vacation this year in order to ship version 0.5.0 of OpenSheetMusicDisplay just before summer comes to an end. By a great effort from the team we proudly present many new features:

-   Draw Slurs, calculated by OSMD as Bezier curves
-   Display Ornaments: Trills, Turns, etc.
-   Display Grace Notes, can be slurred
-   Display Quarter Tones, Triple sharps and flats
-   Display In-Measure Clefs (clef changes)
-   Add Note Head Shapes (Percussion: Slash, Triangle, Diamond, X)
-   Lyrics: Draw LyricsExtends (\_), eliminate overlap between lyrics
-   Lyrics: Left-Alignment by default, center-alignment still supported
-   Display Dynamics (f, p, sf, etc), Tempo expressions (adagio etc)

Not to mention all the bugs that were fixed:

-   Draw repetition endings correctly with Vexflow Voltas
-   Display Common/Alla Breve time symbols instead of numbers, fix key signature without mode
-   Reduce number of dashes between lyrics for a better look
-   Use new Vexflow version 1.2.85 which fixes many rerendering bugs

But this is not all. Check out a complete list of new features and bug fixes of release 0.5.0 on GitHub:\
[https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/develop/CHANGELOG.md](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/develop/CHANGELOG.md)

Give it a try, and play around with the demo:\
[https://opensheetmusicdisplay.github.io/demo/](https://opensheetmusicdisplay.github.io/demo/)
