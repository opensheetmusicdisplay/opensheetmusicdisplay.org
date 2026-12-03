---
name: Halbestunde
url: https://halbestunde.com/
tagline: Scan sheet music from a photo or PDF, then hear it played on the instrument you pick, slow it down and practice along.
# Captured from the web app's public sample score (app.halbestunde.com, "Use sample", instrument
# Piano, then app.halbestunde.com/demo-score) on 2026-12-02, without signing up.
image: ../../assets/showcase/halbestunde.png
imageAlt: Halbestunde's web app with the sample score, Beethoven's Für Elise for piano, rendered by OSMD with the cursor on the first note and a toolbar for playback, keyboard, volume, tempo, transposing, measures and metronome above it.
logo: ../../assets/showcase/halbestunde-logo.png
categories: [practice, learning, tools]
uses: [rendering, cursor, playback, transposition]
platforms: [web, ios, android]
openSource: false
maker:
  name: Halbestunde GmbH
  url: https://halbestunde.com/about/
added: 2026-12-02
lastChecked: 2026-12-02
sponsor: true
---

## About

Halbestunde turns printed sheet music into something you can play along with. You scan a page or upload a PDF or photo, Halbestunde's own optical music recognition reads the notes, and the app plays the piece on the instrument you pick. The web app offers more than 25, among them piano, organ, guitar, strings, woodwinds, brass and voice.

You follow the notes on screen (pianists also on a virtual keyboard), transpose to another key, lower the tempo, practice one hand at a time and record yourself to share with a teacher. A gallery holds hundreds of songs graded by difficulty, and the web app exports your score as MusicXML, MIDI or PDF. Halbestunde runs on the web and as apps for iPhone, iPad and Android.

## How it uses OSMD

The web app at app.halbestunde.com draws the score with OSMD Extended, the sponsors' build. Playback runs on OSMD Extended's player, OSMD's cursor follows the music, and transposing uses OSMD's transposition. The screenshot shows the sample score that anyone can open in the web app without an account.
