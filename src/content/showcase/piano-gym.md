---
name: Piano Gym
url: https://pianogym.com/
tagline: Flash cards with spaced repetition for piano and music theory, practiced on real sheet music with a MIDI piano in the browser.
# Captured from Piano Gym's public demo ("Play Sheet Music") on 2026-11-21.
image: ../../assets/showcase/piano-gym.png
imageAlt: Piano Gym's sheet music flash card, a two-measure piano exercise in quarter notes rendered by OSMD, with fields for the measures to play, tempo and a metronome above it.
logo: ../../assets/showcase/piano-gym-logo.png
categories: [learning, practice]
uses: [rendering]
platforms: [web]
openSource: false
maker:
  name: Logan Knecht
  country: US
added: 2021-12-10
# pianogym.com answered on 2026-11-21 and its app bundle includes OSMD.
lastChecked: 2026-11-21
quote:
  text: With OSMD we're able to render the specific sections to practice! Without OSMD flash card review would be impossibly difficult!
  by: Logan, founder of Piano Gym
---

## About

Piano Gym combines playing the piano with flash cards. You connect a piano with MIDI over USB or Bluetooth, enroll in a school, and Piano Gym schedules your reviews with spaced repetition. Flash card types include playing sheet music, rhythms and music theory questions.

Teachers can create their own schools with courses, lessons and flash card sets, upload any MusicXML file as material, and follow their learners' progress on a dashboard. Piano Gym is free and asks for support on Patreon. It runs in desktop browsers; mobile support is announced as coming.

## How it uses OSMD

Piano Gym renders the sheet music of every flash card with OSMD. Rendering a chosen range of measures is the feature the project needed: each card shows exactly the section to practice.
