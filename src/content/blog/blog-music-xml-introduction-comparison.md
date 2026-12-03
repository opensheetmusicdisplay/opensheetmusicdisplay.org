---
title: "What is MusicXML? The format explained, vs MIDI and MEI"
seoTitle: "What is MusicXML? Format, MIDI and MEI"
date: 2021-07-01T13:51:58Z
modified: 2026-11-21T14:00:00Z
author: "justin"
categories:
  - "Knowledge Hub"
tags: []
description: "MusicXML is the open format notation programs use to exchange sheet music. How a file is built, .musicxml vs .mxl, and how it differs from MIDI and MEI."
image: "/media/20240204221525/OSMD-BLOG-COVER-1.png"
imageAlt: "Introduction to MusicXML: a sheet of paper with notes on a staff"
wpId: 2184
guid: "http://osmd.osmd.cloud/?p=2184"
handEdited: true
---

*First published on July 1, 2021. Rewritten on November 21, 2026: a short answer up front, file types, MusicXML vs MIDI, and corrected examples.*

## What is MusicXML?

MusicXML is an open XML format for sheet music. It stores what the page says (notes with their spelling, rhythms, clefs, keys, slurs, lyrics) so a score can move from one notation program to another. The [MusicXML 4.0 specification](https://www.w3.org/2021/06/musicxml40/) of June 2021, the current version, counts over 250 applications that support it.

We read MusicXML every day: it is the input of OpenSheetMusicDisplay (OSMD), our open-source library that renders sheet music in the browser. This post covers how a MusicXML file is built, the patterns that confuse newcomers, and how MusicXML compares with MIDI and with MEI.

## Who maintains MusicXML

Michael Good, often called the inventor of MusicXML, is still the editor of its specification ([his site](https://michaelgood.info/)). The [W3C Music Notation Community Group](https://www.w3.org/community/music-notation/) publishes it, together with SMuFL, the layout standard for music fonts. The 4.0 report calls MusicXML "a standard open format for exchanging digital sheet music"; it is a community group report, not a formal W3C Standard.

The same group is drafting [MNX](https://mnx.formats.music/docs/), which its docs call "the next generation of MusicXML". MNX is JSON instead of XML and is still a work in progress, so MusicXML is the format to use today.

## .musicxml, .mxl and .xml files

MusicXML comes in two forms ([the spec's tutorial on compressed files](https://www.w3.org/2021/06/musicxml40/tutorial/compressed-mxl-files/)):

- **.musicxml** is plain XML, readable in any text editor. Older files often end in .xml.
- **.mxl** is a zip archive: the MusicXML file inside, plus `META-INF/container.xml`, which says which file in the archive is the score. Much smaller.

OSMD loads either one: `load()` recognizes a zip and unpacks it before parsing ([`OpenSheetMusicDisplay.ts`](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/2.3.1/src/OpenSheetMusicDisplay/OpenSheetMusicDisplay.ts), [`Mxl.ts`](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/2.3.1/src/Common/FileIO/Mxl.ts)).

## What a MusicXML file looks like

MusicXML is a markup language: a hierarchy of elements, readable by people as well as programs. If you have written HTML, this will look familiar. One note:

```xml
<note>
    <pitch>
        <step>C</step>
        <octave>4</octave>
    </pitch>
    <duration>4</duration>
    <type>whole</type>
</note>
```

The pitch is split into a step (C) and an octave (4); an `<alter>` element would add a sharp or flat. `<type>` is the note value as it is drawn, `<duration>` its length in time. More on duration below.

### Part-wise and time-wise

Sheet music has a hierarchy, but no single top. Is a score made of parts (instruments) that contain measures, or of measures that contain parts? MusicXML allows both: `<score-partwise>` lists each part with all its measures, `<score-timewise>` lists each measure with all its parts. Both describe the same music.

These two videos show the same short score read both ways:

<figure>
<video controls preload="none" width="1162" height="274" src="/media/20240204221538/Partwise_1.mp4"></video>
<figcaption>Reading a part-wise score: part by part, each with its measures in order.</figcaption>
</figure>

<figure>
<video controls preload="none" width="1162" height="274" src="/media/20240204221537/Timewise_1.mp4"></video>
<figcaption>Reading a time-wise score: measure by measure, each with all its parts.</figcaption>
</figure>

Part-wise is what you find in the wild: notation programs export it, and it is what the rest of this post uses. OSMD reads part-wise files only ([the check in `load()`](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/2.3.1/src/OpenSheetMusicDisplay/OpenSheetMusicDisplay.ts)). If you ever meet a time-wise file, the MusicXML project ships a stylesheet that converts it, [`timepart.xsl`](https://github.com/w3c/musicxml/blob/gh-pages/schema/timepart.xsl).

### A complete part-wise example

```xml
<score-partwise>
    ...score header: title, part list
    <part id="P1">
        <measure number="1">
            <attributes>
                <divisions>1</divisions>
                <key>
                    <fifths>0</fifths>
                </key>
                <time>
                    <beats>4</beats>
                    <beat-type>4</beat-type>
                </time>
                <clef>
                    <sign>G</sign>
                    <line>2</line>
                </clef>
            </attributes>
            <note>
                <pitch>
                    <step>C</step>
                    <octave>4</octave>
                </pitch>
                <duration>4</duration>
                <type>whole</type>
            </note>
            ...other notes
        </measure>
        ...other measures
    </part>
    ...other parts
</score-partwise>
```

Everything a score needs is here: key signature, time signature and clef sit in the measure's `<attributes>`, because they belong to a measure and can change in any measure. The measure sits in a `<part>`, roughly one instrument. Then come the notes. That is the whole idea of part-wise MusicXML: part by part, measure by measure, note by note.

MusicXML is explicit and prefers elements to attributes, which makes files long but easy to read.

MusicXML itself draws nothing. Like HTML needs a browser, MusicXML needs a program that turns elements into engraved sheet music: a notation program, or a library such as OSMD in a web page. Download this example and open it in any notation program: [WholeNoteExample.musicxml](/media/2021/07/WholeNoteExample-1.musicxml).

## Patterns that confuse newcomers

The MusicXML specification documents every element, so we won't repeat it. Two patterns trip up almost everyone who reads MusicXML for the first time.

### Slurs, beams, pedals: elements that span notes

Anything that covers a range of notes is written as a start and a stop. Here are all three in one snippet:

```xml
<direction placement="below">
  <direction-type>
    <pedal type="start" line="yes"/>
  </direction-type>
</direction>
<note>
  <pitch>
    <step>G</step>
    <octave>4</octave>
  </pitch>
  <duration>1</duration>
  <voice>1</voice>
  <type>eighth</type>
  <stem>up</stem>
  <beam number="1">begin</beam>
  <notations>
    <slur type="start" placement="below" number="1"/>
  </notations>
</note>
<note>
  <pitch>
    <step>A</step>
    <octave>4</octave>
  </pitch>
  <duration>1</duration>
  <voice>1</voice>
  <type>eighth</type>
  <stem>up</stem>
  <beam number="1">end</beam>
  <notations>
    <slur type="stop" number="1"/>
  </notations>
</note>
<direction placement="below">
  <direction-type>
    <pedal type="stop" line="yes"/>
  </direction-type>
</direction>
```

**Beams** sit on the note itself. The text says where the beam begins and ends; `number` tells beams apart when there are several (a sixteenth has two):

```xml
<beam number="1">begin</beam>
...
<beam number="1">end</beam>
```

**Slurs** sit in the note's `<notations>`. Here start and stop are the `type` attribute, and `number` again tells overlapping slurs apart. `placement` (above or below) works on many other elements too:

```xml
<notations>
  <slur type="start" placement="below" number="1"/>
</notations>
...
<notations>
  <slur type="stop" number="1"/>
</notations>
```

**Pedal marks** belong to no single note: they affect everything in the staff while they last. So they are a `<direction>` between the notes, placed just before the note where the pedal goes down and just after the one where it comes up. They need no number, since one staff never has two pedal lines at once.

Download this example: [LineExample.musicxml](/media/2021/07/LineExample.musicxml).

### The backup element: voices and staves

`<backup>` (and its sibling `<forward>`) is how MusicXML writes several voices on one staff, or several staves in one part. It moves the reading position back in time by its duration:

```xml
<backup>
  <duration>4</duration>
</backup>
```

Durations are counted in divisions. Each part says how many divisions make a quarter note, with `<divisions>`, and every `<duration>` is a whole number of those ([the spec explains it with MIDI in mind](https://www.w3.org/2021/06/musicxml40/tutorial/midi-compatible-part/)). The tutorial's own example uses 24, so that triplet eighths and sixteenths both come out whole. In our examples `<divisions>` is 1, so a duration is simply a number of quarter notes, and the backup above goes back four quarter notes: one 4/4 measure.

#### Two voices on one staff

```xml
<measure number="1">
  <attributes>
    <divisions>1</divisions>
    ...
  </attributes>
  <note>
    <pitch>
      <step>A</step>
      <octave>4</octave>
    </pitch>
    <duration>2</duration>
    <voice>1</voice>
    <type>half</type>
    <stem>up</stem>
  </note>
  <note>
    <rest/>
    <duration>2</duration>
    <voice>1</voice>
    <type>half</type>
  </note>
  <backup>
    <duration>4</duration>
  </backup>
  <note>
    <pitch>
      <step>F</step>
      <octave>4</octave>
    </pitch>
    <duration>2</duration>
    <voice>2</voice>
    <type>half</type>
    <stem>down</stem>
  </note>
  <note>
    <rest/>
    <duration>2</duration>
    <voice>2</voice>
    <type>half</type>
  </note>
</measure>
```

The first two notes are voice 1 and fill the measure. The backup goes back four quarter notes, to the start of the measure, so voice 2 begins at the same moment as voice 1:

<figure>
<img src="/media/2021/07/BackupRead.gif" alt="Animation of a 4/4 measure being read: voice 1 is drawn, the backup jumps to the start of the measure, then voice 2 is drawn below it" width="954" height="374" loading="lazy" decoding="async">
</figure>

#### Two staves in one part

A piano part works the same way. The attributes say how many staves there are and give each its clef, and each note names its staff:

```xml
<measure number="1">
  <attributes>
    <divisions>1</divisions>
    <staves>2</staves>
    <clef number="1">
      <sign>G</sign>
      <line>2</line>
    </clef>
    <clef number="2">
      <sign>F</sign>
      <line>4</line>
    </clef>
  </attributes>
  <note>
    <pitch>
      <step>A</step>
      <octave>4</octave>
    </pitch>
    <duration>2</duration>
    <voice>1</voice>
    <type>half</type>
    <stem>up</stem>
    <staff>1</staff>
  </note>
  <note>
    <rest/>
    <duration>2</duration>
    <voice>1</voice>
    <type>half</type>
    <staff>1</staff>
  </note>
  <backup>
    <duration>4</duration>
  </backup>
  <note>
    <pitch>
      <step>G</step>
      <octave>3</octave>
    </pitch>
    <duration>2</duration>
    <voice>5</voice>
    <type>half</type>
    <stem>up</stem>
    <staff>2</staff>
  </note>
  <note>
    <rest/>
    <duration>2</duration>
    <voice>5</voice>
    <type>half</type>
    <staff>2</staff>
  </note>
</measure>
```

The backup does exactly what it did before. Combine both and you get two staves with two voices each: [VoiceStaffExample.musicxml](/media/2021/07/VoiceStaffExample.musicxml).

## MusicXML vs MIDI

People often ask which one to use. They store different things.

[MIDI](https://midi.org/standard-midi-files-specification) records a performance: which key went down, when, how hard, and when it came up. MusicXML records notation: what a musician reads. The difference shows in the smallest detail. In the words of the MusicXML tutorial, "In MIDI, a pitch is represented by a single number", so G sharp and A flat are the same key. MusicXML stores step, alter and octave, so the spelling survives ([tutorial](https://www.w3.org/2021/06/musicxml40/tutorial/midi-compatible-part/)).

- **MIDI** stores a performance: note on, note off, velocity, timing. One number per pitch. Good for playing back, for sequencers, and for recording what someone played.
- **MusicXML** stores notation: notes, rests, rhythms as written, clefs, keys, slurs, lyrics. Step, alter and octave per pitch, so G♯ and A♭ stay different. Good for moving a score between notation programs and for rendering sheet music.

So: to play music, or to capture what someone played, MIDI. To keep a score a musician can read, MusicXML. MusicXML borrows MIDI's way of counting time in divisions, and a MusicXML file can carry sound information for playback too.

## MusicXML vs MEI

The most important alternative for storing notation is [MEI](https://music-encoding.org/) (Music Encoding Initiative). MEI is also XML, and it can encode the same music, but its aim differs. The [MEI website](https://music-encoding.org/about/) says it encodes "information about the notation and its intellectual content in a structured and systematic way", including notation systems beyond common Western notation.

In practice MEI has many more elements for metadata and the structure of a work (sections, verses, sources, watermarks), and it is at home in scholarly editions, for example [Beethovens Werkstatt](https://beethovens-werkstatt.de/). MusicXML has what it takes to recreate a score faithfully and pass it on.

The same two notes in both formats:

### MusicXML

```xml
<score-partwise>
  ...score header
  <part id="P1">
    <measure number="1">
      <attributes>
        <divisions>96</divisions>
        <key>
          <fifths>0</fifths>
        </key>
        <time>
          <beats>4</beats>
          <beat-type>4</beat-type>
        </time>
        <clef>
          <sign>G</sign>
          <line>2</line>
        </clef>
      </attributes>
      <note>
        <pitch>
          <step>E</step>
          <octave>5</octave>
        </pitch>
        <duration>48</duration>
        <voice>1</voice>
        <type>eighth</type>
        <beam number="1">begin</beam>
        <notations>
          <slur number="1" placement="above" type="start"/>
        </notations>
      </note>
      <note>
        <pitch>
          <step>F</step>
          <octave>5</octave>
        </pitch>
        <duration>48</duration>
        <voice>1</voice>
        <type>eighth</type>
        <beam number="1">end</beam>
        <notations>
          <slur number="1" placement="above" type="stop"/>
        </notations>
      </note>
    </measure>
  </part>
</score-partwise>
```

### MEI

```xml
<mei>
  ... MEI header (metadata)
  <score>
    <scoreDef meter.count="4" meter.unit="4" meter.sym="common" key.sig="0" key.mode="major">
      <staffGrp symbol="brace" bar.thru="true">
        <staffDef n="1" clef.line="2" clef.shape="G" key.sig="0" lines="5">
          <label>Voice</label>
          <labelAbbr>Voice</labelAbbr>
        </staffDef>
      </staffGrp>
    </scoreDef>
    <section>
      <measure n="1">
        <staff n="1">
          <layer n="1">
            <beam>
              <note xml:id="d16531e298" pname="e" oct="5" dur="8"/>
              <note xml:id="d16531e316" pname="f" oct="5" dur="8"/>
            </beam>
          </layer>
        </staff>
        <slur tstamp="0" curvedir="above" startid="#d16531e298" endid="#d16531e316" staff="1" tstamp2="0m+1"/>
      </measure>
      ...
    </section>
  </score>
</mei>
```

What differs:

| MusicXML | MEI |
|---|---|
| Clef, key and time signature are elements at the start of the measure | The staff definition, with clef, key and time signature, comes first and is matched to staves later by number (`n`) |
| Parts and measures are the base structure | Staves and staff groups are the base structure |
| Few structural elements | Structural elements such as `section` and `layer` |
| Pitch, duration, key and time are elements | Pitch, duration, key and time are attributes |
| A beam is "begin" and "end" on the notes it spans | A `beam` element contains the notes it spans |
| A slur is a start and a stop on its first and last note | A slur comes at the end of the measure and points to its notes by id |

MusicXML is easier for people to read, since it doesn't abbreviate names; files get larger, which the compressed `.mxl` form makes up for. MEI wins where scores are queried, linked and cataloged by their metadata. For exchanging sheet music between programs, MusicXML is the format almost everything speaks, while MEI usually has to be converted (Sibelius has an [MEI plugin](https://github.com/music-encoding/sibmei)).

For rendering in the browser this decides the library: MEI is what [Verovio](https://book.verovio.org/toolkit-reference/input-formats.html) reads natively, and MusicXML is what OSMD is built for. Our [comparison of five libraries](/compare/) shows which reads what.

## Show MusicXML in a web page

With OSMD, a MusicXML file becomes sheet music in a few lines. This is the code from our [getting started guide](/docs/), which our CI runs against the published npm package:

```js
import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay';

const osmd = new OpenSheetMusicDisplay('score', {
  autoResize: true,
  backend: 'svg',
});
await osmd.load('my-score.musicxml');
osmd.render();
```

`load()` takes a URL, a MusicXML string, an XML document or a file, `.musicxml`, `.xml` or `.mxl`. Try it with one of the three example files above, or with your own score in our [demos](/demos/).

Questions about a MusicXML file that renders strangely? Ask on our [Discord](https://discord.gg/Vmj8qSuWau) or [open an issue](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) with the file attached.
