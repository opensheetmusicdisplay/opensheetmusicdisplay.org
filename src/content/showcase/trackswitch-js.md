---
name: trackswitch
url: https://audiolabs.github.io/trackswitch.js/
tagline: A web player for music research that puts recordings, MIDI, sheet music and analysis results on one aligned timeline.
# Captured from trackswitch's public "Score Following" tutorial on 2026-12-02.
image: ../../assets/showcase/trackswitch-js.png
imageAlt: trackswitch with a recording of Schubert's song "Gefrorne Tränen". The voice and piano score is rendered by OSMD with the first measure highlighted in orange, above the waveform of the recording.
categories: [research]
uses: [rendering, cursor]
platforms: [web]
openSource: true
repo: https://github.com/audiolabs/trackswitch.js
maker:
  name: AudioLabs Erlangen
  url: https://www.audiolabs-erlangen.de/
added: 2026-12-02
# The demo site and the repository answered on 2026-12-02; the score view renders with OSMD.
lastChecked: 2026-12-02
---

## About

trackswitch is an audio player for the web, built to present results in music research. It loads related versions of a piece (audio recordings, MIDI, sheet music, analysis results) and lets listeners switch between them without stopping playback. Recordings that live on different timelines can be aligned, so seeking in one moves every other view to the matching place.

It comes from AudioLabs Erlangen and was first presented at the Web Audio Conference in London in 2017. The code is MIT licensed and on npm as `trackswitch`, and the site has a Player Builder that assembles a player from your own files.

## How it uses OSMD

The sheet music view renders a MusicXML score with OSMD. During playback, OSMD's cursor highlights the current measure and the score scrolls along with the recording; clicking a measure seeks to that passage. The screenshot is the project's own Score Following tutorial, with a performance from the Schubert Winterreise Dataset.
