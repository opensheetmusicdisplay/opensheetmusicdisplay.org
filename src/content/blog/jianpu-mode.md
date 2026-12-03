---
title: "Jianpu mode now in early access for Sponsors (Numbered Musical Notation)!"
seoTitle: "Jianpu mode in early access for sponsors"
date: 2024-07-21T12:19:15Z
modified: 2024-09-13T21:25:35Z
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
description: "Jianpu notation, also called Numbered Musical Notation, is a simplified musical notation that uses numbers instead of the 5 stafflines, clefs, noteheads and so on."
image: "/media/20240721141907/osmd-jianpu.png"
imageAlt: "New sponsor release: Jianpu, out now"
wpId: 4064
guid: "https://opensheetmusicdisplay.org/?p=4064"
handEdited: true
---

Jianpu notation, also called Numbered Musical Notation, is a simplified musical notation that uses numbers instead of the 5 stafflines, clefs, noteheads and so on. It originated in China, but is used in many countries in the world, including Japan and the US. It is especially popular and in demand in Asian countries for education, traditional instruments or choral and folk music.

OSMD now has a setting to enable Jianpu mode, in which any MusicXML file is rendered in Jianpu notation instead of classical western notation. This is now available in early access for [OSMD sponsors](https://github.com/sponsors/opensheetmusicdisplay), so please feel free to give us feedback. We have already worked with some Asian partners to improve early versions of our renderer, so we feel like it is already in a very solid state.

## Here is an example of a Jianpu score, Muzio Clementi’s Sonatina Op. 36 No. 3:

<figure>
<img src="/media/20240721141301/1-1024x450.png" alt="" width="1024" height="450" loading="lazy" decoding="async">
</figure>

## Here is the classical version/notation:

<figure>
<img src="/media/20240721141324/classic-notation-1024x452.png" alt="" width="1735" height="765" loading="lazy" decoding="async">
</figure>

You can try out the OSMD Jianpu Demo here:\
[https://opensheetmusicdisplay.org/demos/jianpu-demo/](/demos/jianpu-demo/)\
(Audio playback not included, but is included in the sponsor repository)

You can switch between both versions at the push of a button, basically:

```ts
osmd.EngravingRules.JianpuAlwaysUsed = true;
osmd.render();
```

And as on the main branch of our sponsor repository, this comes with full audio playback functionality, where the cursor moves along with the playback. This works mainly in the browser, though it’s also possible to implement it in mobile apps.

[OSMD-Jianpu is available now in early access for sponsors](https://github.com/sponsors/opensheetmusicdisplay) on the feat/jianpu branch in the sponsor repository.

By becoming a monthly sponsor, you get access to the audio player and Jianpu display, and support the development team also for general improvements to OSMD. We could not do it without you 🙂
