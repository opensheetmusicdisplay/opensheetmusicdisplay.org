# Notice

This repository holds the website opensheetmusicdisplay.org. The site's own code, text,
pictures and translations are © PhonicScore, all rights reserved: this repository grants no
licence for them.

The table below lists what is not the site's own work, or comes with terms of its own: where it
is, where it comes from, and on what terms it is here. npm packages are not listed:
`package.json` and `package-lock.json` name them and their licences (also the ones in
`samples/`, `benchmarks/` and `scripts/wp-export/`).

## Logos and pictures of others

Seven rows below are logos, screenshots and pictures of other people, projects and companies.
They belong to their owners. We show them to name their owners, or because the old site showed
them. They are not under any licence from us, and this repository passes no right to them on to
you. If one of them is yours and you want it gone, write to us and we take it out.

| What | Where in the tree | From | Terms |
|---|---|---|---|
| Instrument sounds of the live score (piano, woodblock, percussion) | `public/soundfonts/` | midi-js-soundfonts by Benjamin Gleitzman (Musyng Kite) and Paul Rosen's copy (FluidR3_GM by Frank Wen) | CC BY-SA 3.0 (Musyng Kite) and CC BY 3.0 (FluidR3_GM): `public/soundfonts/LICENSE.txt` |
| Poppins Bold and Inter Regular, Latin subsets and the share cards' versions of them | `scripts/card-fonts-base/`, `src/assets/fonts/*.ttf` | The Poppins Project Authors and The Inter Project Authors, through Fontsource | SIL Open Font License 1.1: `scripts/card-fonts-base/LICENSE.txt`, `src/assets/fonts/LICENSE.txt` |
| Share card fonts for Chinese, Japanese and Korean | `src/assets/fonts/cards/` | Poppins and Inter as above, merged with Noto Sans SC, JP and KR (Adobe, from google/fonts) | SIL Open Font License 1.1: `src/assets/fonts/cards/LICENSE.txt` |
| lamejs 1.2.1, the MP3 encoder | `public/demos/ai-accompaniment/lame.min.js` | the npm package lamejs (github.com/zhuker/lamejs), a port of LAME | LGPL-3.0: `public/demos/ai-accompaniment/LICENSE.txt` |
| OSMD Extended 3.0.0, minified build | `src/vendor/osmd-extended/` | PhonicScore, the sponsors' build | Proprietary, © PhonicScore; its licence allows this minified build in a website and in a public repository: `src/vendor/osmd-extended/README.md`. Notices of the libraries bundled in it: `opensheetmusicdisplay.min.js.LICENSE.txt` beside it |
| The old site's three demo builds: scripts, styles, icons | `public/wp-content/uploads/sites/2/`, except `samples/` and `fonts/` | the old WordPress site, mirrored byte for byte | PhonicScore's own builds, © PhonicScore. The sponsors' build (`ts-gh-sponsors-demo/`) and the Jianpu build (`ts-jianpu-demo/`) are OSMD Extended, on the same terms as the row above. Notices of the libraries bundled in them: the seven `*.min.js.LICENSE.txt` files beside the bundles |
| Gonville music font | `fonts/` in `ts-gh-sponsors-demo/` and `ts-jianpu-demo/` | Simon Tatham's Gonville, the font VexFlow 1.2.93 names ("This library makes use of Simon Tatham's awesome font - Gonville.", its `src/header.js`) and ships as glyph data; the files here are Gonville 0.1.9313 | The TTF and WOFF files' own copyright field reads "No copyright is claimed on this font file."; VexFlow 1.2.93's glyph file says the same. No licence is named in either |
| Sample scores of the demo builds (259 files under 123 names) | `samples/` in the three demo builds | 210 files (90 names) are files of `test/data` in the public OSMD repository at 3.0.0: 82 byte for byte, 128 different only in their line endings. The other 49: 37 files under 32 names that `test/data` doesn't have (most are Jianpu tests and annotation examples), and 12 whose name is there with other content. 42 of the 49 have no `<rights>` line; the other seven read "Copyright © 2002 Recordare LLC" (two), "© 2004 Polygames. All Rights Reserved.", "public domain", "2020 2021", "Copyright ©", and one names its source on musescore.com | The 210: as in the OSMD repository, whose licence is BSD-3-Clause (its `LICENSE`, "Copyright 2019 PhonicScore"); the repository says nothing about its test data in particular. The other 49: no terms in the tree |
| Clementi, Sonatina op. 36 no. 1, first movement (MusicXML) | `public/scores/clementi-sonatina-op36-1.musicxml` | the same file as `test/data/MuzioClementi_SonatinaOpus36No1_Part1.xml` in the public OSMD repository at 3.0.0. Its `<identification>` holds only `<creator type="composer">Muzio Clementi</creator>`. The composition was published in 1797 | As in the OSMD repository: BSD-3-Clause (its `LICENSE`, "Copyright 2019 PhonicScore") |
| Showcase logos and screenshots | `src/assets/showcase/` | logos: each project, at the `url` of its entry in `src/content/showcase/`; screenshots: captured by us from each project's public pages | Their owners': see [Logos and pictures of others](#logos-and-pictures-of-others) |
| Client logos | `src/assets/clients/` | each client; one is the favicon of the client's site | Their owners': see [Logos and pictures of others](#logos-and-pictures-of-others) |
| Team pictures on About | `src/assets/team/` | each person's GitHub profile picture | Their owners': see [Logos and pictures of others](#logos-and-pictures-of-others) |
| netidee logo (the funding credit in the footer) | `src/assets/netidee-logo.svg` | netidee; the file's source is not recorded in the tree | Shown as the funding credit that netidee's terms ask for |
| Icons of PracticeBird and Sawti, PhonicScore's apps | `src/assets/own/` | `icon-512.png` of practicebird.com and sawti.app | PhonicScore's own, all rights reserved |
| Pictures, videos and files of the old blog posts | `public/media/`, except the three rows below | the old WordPress site's media library; no source or licence recorded there | Their owners': see [Logos and pictures of others](#logos-and-pictures-of-others) |
| Video poster frames | `public/media/video-posters/` | YouTube's thumbnails (i.ytimg.com) | Their owners': see [Logos and pictures of others](#logos-and-pictures-of-others) |
| Images from GitHub | `public/media/github/`, `public/media/ext/` | user-images.githubusercontent.com and github.com/user-attachments | Their owners': see [Logos and pictures of others](#logos-and-pictures-of-others) |
| Photo of the Martin Prager Integrationspreis, in the post on OSMD LowVision | `public/media/blog/osmd-lowvision/martin-prager-integrationspreis.jpg` | netidee Förderungen on Flickr, album "netidee Community Camp 2026" (taken 2026-11-25), made smaller and without its metadata | netidee's ("All rights reserved" on Flickr), credited under the photo: see [Logos and pictures of others](#logos-and-pictures-of-others) |

Nine of the 17 minified bundles in the demo builds point to a `.LICENSE.txt` that is not there
yet (a tenth, `osmd-braille-demo/661.min.js`, points to none): the next build of the demos
brings the missing files.

Something of yours is here and should not be? Write to support@opensheetmusicdisplay.org.
