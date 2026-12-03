---
title: "OSMD Starts the year with a new update"
date: 2022-02-01T12:09:47Z
modified: 2024-07-04T20:19:17Z
author: "marin"
categories:
  - "Announcement"
  - "Developers"
  - "Features"
tags: []
description: "Rendering Music XML just got on a new level. The new 1.4.1. version is packed with cool new features like single instrument transposition, chord symbol coloring"
image: "/media/20240204221519/NEW-OSMD-UPDATE-1.4.5.-HORIZONTAL.png"
imageAlt: "OSMD version 1.4.5. released, next to an icon of two music notes under level bars"
wpId: 3670
guid: "https://opensheetmusicdisplay.org/?p=3670"
---

Rendering Music XML just got on a new level. The new 1.4.1. version is packed with cool new features like single instrument transposition, chord symbol coloring, staggering option, etc. In this post, we’ll give you a breakdown list of all key updates.

## Behind the release

On the 14th of January we had a minor update release. Over the past few weeks, our focus was on small bug fixing, while that was done a lot of spicy new updates were brewing in the background.

## Improved rendering of Music XML

The ongoing mission of OSMD is to make the best sheet music development tool library for the browser. Although it’s constantly updated, there’s always more to be done.  In this last sprint, we tackled displaying Music XML but also took down some critical bugs.

### 1\. Single instrument transposition

Devs can now transpose individual instruments instead of the entire sheet (all instruments)

<figure>
<img src="/media/20240204221520/transposition-before.png" alt="" width="988" height="353" loading="lazy" decoding="async">
<figcaption>Single Instrument Transpose – before</figcaption>
</figure>

<figure>
<img src="/media/20240204221519/transposition-after-1024x118.png" alt="" width="1024" height="118" loading="lazy" decoding="async">
<figcaption>Single Instrument Transpose – after</figcaption>
</figure>

### 2\. Coloring for Chord Symbols

Every chord symbol on the sheet can now have its own coloring

<figure>
<img src="/media/20240204221519/chord-coloring-1024x99.png" alt="" width="1024" height="99" loading="lazy" decoding="async">
<figcaption>Coloring for Chord Symbols<br></figcaption>
</figure>

### 3\. Added Staggering option for same location whole notes

Whole notes that are on the same line/close together can now be staggered, and rendered correctly (e.g. two different voices sharing a staffline).

<figure>
<img src="/media/20240204221519/staggering.png" alt="" width="1010" height="310" loading="lazy" decoding="async">
<figcaption>Add Staggering option for same location whole notes – before</figcaption>
</figure>

<figure>
<img src="/media/20240204221519/staggering-after.png" alt="" width="354" height="190" loading="lazy" decoding="async">
<figcaption>Add Staggering option for same location whole notes – after</figcaption>
</figure>

<figure>
<img src="/media/20240204221519/staggering-2.png" alt="" width="348" height="118" loading="lazy" decoding="async">
</figure>

### 4\. API Updates for OSMD devs

Now you can store TransposedPitch on Note, as well as add get SVG helper methods. The SVG helper methods basically allow developers to now get access to the specific individual sheet music elements rendered on the page. Notes, noteheads, key signatures, time signatures, etc. They can be accessed and manipulated. It was implemented mostly to be able to individually color them, but it can be used for many different purposes (hiding them, changing their position, getting their position/height, and so on). Also, the TransposedPitch is stored on each note so devs know the original pitch and the transposed pitch.

<figure>
<img src="/media/20240204221519/api-updates-1024x158.png" alt="" width="1024" height="158" loading="lazy" decoding="async">
</figure>

### 6\. Setting large max width for single line rendering enabled

This is a specific use-case (we always listen to the community). A developer wanted to render a scrolling long single line of music for their app. Increasing the max-width enabled that.

### 7\. Developer SVG update pack

This is related to d above – Now that more elements are grouped together and have classes, they can be accessed by developers and manipulated.

### 8\. Priority bug fixing

Better rendering, fixing overlapped elements, wrong positions, etc.

<figure>
<img src="/media/20240204221519/bug-fixes-wedge-rendering-before.png" alt="" width="491" height="441" loading="lazy" decoding="async">
<figcaption>Wedge rendering fixes – before</figcaption>
</figure>

<figure>
<img src="/media/20240204221519/bug-fixes-wedge-rendering.-after.png" alt="" width="498" height="485" loading="lazy" decoding="async">
<figcaption>Wedge rendering fixes – after</figcaption>
</figure>

<figure>
<img src="/media/20240204221519/slash-note-fix-before.png" alt="" width="364" height="135" loading="lazy" decoding="async">
<figcaption>Slash Grace note fix – before</figcaption>
</figure>

<figure>
<img src="/media/20240204221519/slash-note-fix-after.png" alt="" width="358" height="137" loading="lazy" decoding="async">
<figcaption>Slash Grace note fix – after</figcaption>
</figure>

<figure>
<img src="/media/20240204221519/clef-rendering-fix-beftre-1024x314.png" alt="" width="1024" height="314" loading="lazy" decoding="async">
<figcaption>Slash Grace note fix – before</figcaption>
</figure>

<figure>
<img src="/media/20240204221519/clef-rendering-fix-after-1024x309.png" alt="" width="1024" height="309" loading="lazy" decoding="async">
<figcaption>Slash Grace note fix – after</figcaption>
</figure>

### Let’s stay in touch

Other than new upgrades and plugins we’re very busy with making new content and screencasts about OSMD and sheet music in general. Join our **[Discord channel](http://osmd.org/discord)** to meet other sheet music devs or showcase your projects. You can also [**become a sponsor**](http://osmd.org/sponsor) to get exclusive goodies and early releases to our builds like the audio player, or just try the **[OSMD demos](/demos/)**.
