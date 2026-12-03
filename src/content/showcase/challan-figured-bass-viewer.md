---
name: Challan viewer
url: https://miy2.com/challan-viewer/index.html
tagline: A small web page that renders twelve four-part settings from "Challan 380" and plays them back with a choice of sounds.
# Captured from the public Challan viewer page on 2026-12-02, with "Challan 380 - 1" loaded.
image: ../../assets/showcase/challan-figured-bass-viewer.png
imageAlt: The Challan viewer with "Challan 380 - 1" loaded, rendered by OSMD. Four staves in 3/4 with three sharps, the upper three in C clefs and the lowest in bass clef, and a green cursor on the first beat. Menus for the piece and the instrument and a Play/Stop button sit above.
categories: [learning]
uses: [rendering, cursor, playback]
platforms: [web]
openSource: false
maker:
  name: Kazuya Miyashita
  url: https://miy2.com/
added: 2026-12-02
# The page answered on 2026-12-02 and its bundle includes OSMD Extended. Pressing Play that day
# started playback: the audio context ran and the cursor moved through the score.
lastChecked: 2026-12-02
---

## About

The Challan viewer is a single page on Kazuya Miyashita's personal site. One menu picks one of twelve numbered pieces from "Challan 380", a second picks the sound (string ensemble, piano, church organ, choir or synth pad), and Play/Stop plays the piece. Each one is written in four voices, the upper three in C clefs.

Kazuya Miyashita is a programmer and musician who studied composition and now works as a web engineer.

## How it uses OSMD

OSMD renders the selected MusicXML file, and its cursor marks the position in the score. The page ships OSMD Extended 1.7.1, the sponsors' build, and plays the music with its playback.
