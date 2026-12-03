---
title: "OSMD Audio Player upgraded!"
date: 2021-11-24T15:29:28Z
modified: 2024-07-04T20:19:18Z
author: "marin"
categories:
  - "Announcement"
  - "Developers"
  - "Features"
tags: []
description: "We released the OSMD MusicXML audio player almost a year ago. Our usual focus is improving OSMD in general (the latest version 1.3.0."
image: "/media/20240204221520/Audio-player-upgrade-blog.png"
imageAlt: "Audio player upgrade, next to an orange loudspeaker icon"
wpId: 3539
guid: "https://opensheetmusicdisplay.org/?p=3539"
---

We released the **[OSMD MusicXML audio player](/music-xml-audio-player/)** almost a year ago. Our usual focus is improving OSMD in general (the **[latest version 1.3.0.](/blog/osmd-version-1-3-0/)** just got released), but this time it was the audio player’s turn to upgrade.

## New playback function

Our brand new function `playFromMs()` starts the playback from a certain time in the sheet (in milliseconds).

For example, osmd.PlaybackManager.playFromMs(5000) starts playback 5 seconds from the start, or at least the next closest timestamp to that.

This upgrade was always on our radar, but after getting a new bunch of member requests, we knew we had to put it further up in our list of priorities. It was time to turn on the development assembly line, and we started to work on it right away. Community feedback is a vital piece of the OSMD development roadmap.

There’s also a new function `getTimestampFromMs()` if you just want to turn milliseconds into OSMD’s timing system.

### Critical bugfixing

Bugfixing is always a priority, and we found a critical bug where it would play multiple notes on starting the playback from a cursor position (like the end of the sheet): It was playing notes that started before the current cursor position.

<figure>
<video controls preload="none" width="1400" height="692" src="/media/20240204221520/osmd_playback_start_bug.mp4"></video>
<figcaption>Playback starting bug</figcaption>
</figure>

This is now fixed:

<figure>
<video controls preload="none" width="1386" height="792" src="/media/20240204221520/osmd_fixed_playback_start_bug.mp4"></video>
<figcaption>Playback bug fixed</figcaption>
</figure>

We also introduced a new option called “PlayAlreadyStartedNotesFromCursorPosition”, to also play notes like the half note chord in the example.

<figure>
<video controls preload="none" width="1366" height="586" src="/media/20240204221520/osmd_option_PlayAlreadyStartedNotes.mp4"></video>
<figcaption><code>PlayAlreadyStartedNotes </code>option</figcaption>
</figure>

To use it, just set `osmd.EngravingRules.PlayAlreadyStartedNotesFromCursorPosition` to true. This plays the notes that should still be continuing at the cursor position like the whole notes in the image below.

<figure>
<img src="/media/20240204221520/image-4.png" alt="osmd audio player bug fixed" width="227" height="444" loading="lazy" decoding="async">
<figcaption>new <code>PlayAlreadyStartedNotesFromCursorPosition</code> option</figcaption>
</figure>

## Looking back on the OSMD audio player

It’s been almost a year since we released the audio player, and the community response really elevated us. Currently, digital sheet music developers all over the world are using it on their music projects.

We are happy about the progress with the audio player especially with the recent updates, and there are almost no open issues in our audio player repository, which suggests that our users aren’t in high need for specific improvements right now. But of course, there are always things we want to improve, and we will continue fine tuning the player and adding new features.

### Let’s stay in touch

Other than new upgrades and plugins we’re very busy with making new content and screencasts about OSMD and sheet music in general. Join our **[Discord channel](http://osmd.org/discord)** to meet other sheet music devs or showcase your projects. You can also [**become a sponsor**](http://osmd.org/sponsor) to get exclusive goodies and early releases to our builds like the audio player, or just try the **[OSMD demos](/demos/)**.
