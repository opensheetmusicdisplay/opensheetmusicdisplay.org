---
name: ScrollPlayer
url: https://scrollplayer.com/
tagline: Plays a musician's own backing tracks together with their MusicXML lead sheets, in setlists, and takes song requests from listeners.
# No screenshot: the sheet music is only on screen after signing in.
logo: ../../assets/showcase/scrollplayer-logo.png
categories: [practice, tools]
uses: [rendering, cursor, transposition]
platforms: [web]
openSource: false
maker:
  name: Can Do Web Solutions, LLC
added: 2026-12-02
# scrollplayer.com answered on 2026-12-02 and its app bundle includes OSMD.
lastChecked: 2026-12-02
---

## About

ScrollPlayer is a web app for musicians who play over their own accompaniment. You upload MP3 backing tracks and the MusicXML lead sheets that go with them, sort the songs into setlists and play through a set, with the lead sheet following the track. Listeners can sign in, pick a musician and request a song, which moves it up in that musician's queue.

It started as a tool for its maker's own gigs. Back on the horn after twenty years and playing over self-made tracks at a weekly jam, the maker wanted the backing track and the lead sheet on one device, played in order, with a way to change key in the middle of a set. The tutorial walks through pickup measures, repeats, first and second endings, codas and transposing. ScrollPlayer runs in the browser and needs an account, as a trial or a subscription.

## How it uses OSMD

ScrollPlayer renders the lead sheets with OSMD, moves OSMD's cursor along with the backing track, and transposes with OSMD's transposition. It ships OSMD 1.1.0.
