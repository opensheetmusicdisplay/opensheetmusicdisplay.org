---
name: NoteCascade
url: https://notecascade.com/
tagline: Piano practice in the browser that waits for the right note, with sheet music or falling notes and a MIDI or on-screen keyboard.
image: ../../assets/showcase/notecascade.png
imageAlt: NoteCascade's Notes view with the opening theme of Für Elise on one line, the played notes in green, a red cursor on the next two notes and a piano keyboard below that shows which keys to press.
logo: ../../assets/showcase/notecascade-logo.png
categories: [practice, learning]
uses: [rendering, cursor, coloring]
platforms: [web]
openSource: false
maker:
  name: NoteCascade
  url: https://notecascade.com/about/
submittedBy: vicseogit
added: 2026-12-24
lastChecked: 2026-12-24
---

## About

NoteCascade is a piano practice app that runs in the browser. You open a piece from its library or your own MIDI or MusicXML file, and the app waits until you press the right key. You can practice one hand, repeat chosen bars, change the tempo or play with a metronome, which marks early, late and missed notes.

Every piece has two views: sheet music, and notes falling onto a keyboard for people who do not read music yet. It works with a MIDI keyboard in Chrome or Edge, with the keys on the screen or with the letters of a computer keyboard.

The library and your own MIDI and MusicXML files are free and open without an account. Turning photos and PDF pages of sheet music into notes needs an account and uses credits.

## How it uses OSMD

OSMD draws the sheet music while you play. NoteCascade writes each piece as MusicXML, OSMD renders it as a page or as a single horizontal line, and OSMD's cursor stands on the notes to play next. Played notes change color through the graphical notes.

When a piece loads, the app walks OSMD's cursor through the score once and remembers where every note is drawn. With the metronome on, the line moves under a fixed mark, and NoteCascade shifts the rendered notes so that equal time takes equal width.

## Working with OSMD

The cursor and its iterator gave us everything we needed to connect the drawn notes with the notes of the piece. An option to space notes in proportion to time would help apps where the sheet scrolls with a clock.
