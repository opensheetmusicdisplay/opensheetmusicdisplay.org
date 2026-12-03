# OSMD Extended build (the sponsors' playback engine)

`opensheetmusicdisplay.min.js` here is **OSMD Extended 3.0.0**: PhonicScore's OSMD build with
audio playback, which GitHub sponsors get, and the engine the WordPress premium add-on bundles.
It is built from the sponsors' repository at its 3.0.0 release, which contains public OSMD 3.0.0
(braille included); `osmd.Version` reads `3.0.0-audio-extended`. The live score
(`src/components/ScoreDemo.astro`) loads it so visitors can hear sponsor playback (play, cursor,
tempo, metronome).

Proprietary, © PhonicScore. The OSMD Extended license allows this minified build in a website,
and in a public repository; its source never goes into this repository.

| | |
|---|---|
| Release | OSMD Extended 3.0.0, the release that corresponds to public OSMD 3.0.0 |
| Built | 2026-12-03, Node 26.13.1 / npm 11.20.0, in a fresh clone outside this repository: `npm install --ignore-scripts`, `npm run prebuild`, `npm run build:webpack` |
| SHA-256 | `5507ea761f514f903220ac31b316bb4fde5a9f17bc6423a1d704d3b128fb9fb4` (1,864,907 bytes) |
| License file | `opensheetmusicdisplay.min.js.LICENSE.txt`, SHA-256 `34aef6d60e0f42991fc4dedf9fe95c61ec01af06b0aeb1baff6aa162e65c0fe7` (4,549 bytes) |
| Check | `grep -c audioSession opensheetmusicdisplay.min.js` gives 1: `playDummySound()` sets the iOS audio session to "playback" |

The webpack build emits more than these two files (lazy chunks, `osmd-annotations-menu.min.js`
for annotation mode, a demo). The live score uses rendering, braille and playback only, so they
are not copied.

The player's API the demo uses (`PlaybackManager`, `BasicAudioPlayer.SoundfontInstrumentOptions`,
`LinearTimingSource`, `BrailleConverter`, `playDummySound()`) is the same as in 2.3.1.

What 3.0 changed that the demo's script meets: `autoResize` follows the container's width instead
of the window's (the demo turns it off and reflows from its own ResizeObserver), `render()` skips a
container without width and logs a warning (the demo doesn't call it then), and the zoom stays when
another score loads (the demo loads one score and sets the zoom before every render).

**Update:** in a scratch folder outside this repository, build the sponsors' repository at the
new release as above, copy `build/opensheetmusicdisplay.min.js` and its `.LICENSE.txt` here, and
update this table. Play the hero once in Chromium and WebKit afterwards.
