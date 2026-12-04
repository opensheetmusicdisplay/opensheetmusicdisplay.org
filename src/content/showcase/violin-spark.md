---
name: Violin Spark
url: https://a442.org/
tagline: Violinists can see which string and finger to use as they read a score on iPhone or iPad.
image: ../../assets/showcase/violin-spark.png
imageAlt: Brahms’ Lullaby on iPad, with string names and finger numbers beneath the notes. The selected E4 is marked as first finger on the D string.
logo: ../../assets/showcase/violin-spark-logo.png
categories: [learning, practice]
uses: [rendering]
platforms: [ios]
openSource: false
maker:
  name: Hongpeng Chen
  url: https://a442.org/
submittedBy: yuukiLike
added: 2026-12-04
lastChecked: 2026-12-04
---

## About

Violin Spark helps violinists connect notes on the staff to finger positions on the instrument. Tap a note to see its pitch, string and finger together. In the iPad screenshot of *Brahms’ Lullaby*, the highlighted E4 is played with the first finger on the D string. The app is listed as *Violin Fingering: Sheet Music* in the App Store.

## How it uses OSMD

OpenSheetMusicDisplay 2.1.2 engraves MusicXML scores as SVG. After each layout, Violin Spark reads `AbsolutePosition.x` from each graphical note. It uses that coordinate to center the string and finger under the notehead in a separate SVG layer, and OSMD’s staff bounds to keep the labels clear of the notation. The labels stay aligned when the player zooms in or a measure moves to the next line.

The app keeps fingerings written into the MusicXML and suggests a string and finger for unmarked notes within the violin’s supported range. You can switch the labels on and off in the [annotated excerpt from *Scarborough Fair*](https://a442.org/#osmd).
