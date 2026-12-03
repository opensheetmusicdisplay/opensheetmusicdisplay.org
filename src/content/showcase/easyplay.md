---
name: EasyPlay28
url: https://michaelcchu.github.io/easyplay28/
tagline: Play a piece from its sheet music with one finger. Every key press sounds the next note or chord of a MusicXML file.
# Captured from the public EasyPlay28 page on 2026-12-02, after "Click to begin" and six key presses,
# with the sample score it opens with.
image: ../../assets/showcase/easyplay.png
imageAlt: EasyPlay28 with its sample score, Bach's four-part chorale "Aus meines Herzens Grunde", rendered by OSMD. A green cursor marks the chord the last key press played; controls for file, tuning, view, volume and zoom sit above the score.
categories: [practice]
uses: [rendering, cursor]
platforms: [web]
openSource: false
repo: https://github.com/michaelcchu/easyplay28
maker:
  name: Michael Chu
  url: https://github.com/michaelcchu
added: 2026-12-02
# The page answered on 2026-12-02 and loads OSMD from its own copy of the bundle.
lastChecked: 2026-12-02
---

## About

EasyPlay28 lets you play a score without knowing where the notes are. Load a MusicXML file, or keep the Bach chorale it opens with, then press any key or tap the score: each press sounds the next note or chord, and it rings until you let go. You play the rhythm, the score supplies the pitches. The arrow keys step back and forward, and there are settings for tuning, volume, zoom, a page or horizontal view, and a jump to any measure.

Michael Chu built it as one of a numbered series of EasyPlay experiments. Its source is public on GitHub, without a licence. It runs in the browser.

## How it uses OSMD

OSMD renders the score, and OSMD's cursor drives the playing: each key press moves the cursor to the next chord, reads the notes under it and hands their pitches to EasyPlay's own sound generator. The page ships a development build of OSMD 1.7.4.
