/**
 * The frame of the three demo pages that run a demo build in the page (/demos/sponsors-ts-demo/,
 * /demos/jianpu-demo/, /demos/braille/), in English: the head and foot of the page
 * (src/components/demos/DemoPage.astro), the URL parameters (DemoParams.astro, params.ts), and our
 * controls around the build's script (InPageDemo.astro, in-page-demo.ts). Each page's own words
 * are in demo-<name>.ts. Each language gets the same file under src/i18n/<lang>/demo.ts, typed
 * against this one with `satisfies` (rules: src/i18n/README.md).
 *
 * Left as they are, in every language: the parameter names (openUrl, zoom ...), "Skyline" and
 * "Bottomline" (OSMD's debug options of those names), and what the build's script writes itself
 * (the sample names, "OSMD Version", its error messages, the playback panel's labels).
 * Strings with markup keep it: <code> stays as it is. {count}, {name} are filled in by the page.
 * `client.mute` (a mute button's name) must contain `client.muteButton` (the word on the button)
 * as a whole word, so the name a screen reader hears holds the word a speech user says (WCAG
 * 2.5.3; axe compares whole words: "stummschalten" does not contain "Stumm").
 */
import { forms } from '../format.ts';

export default {
  "kicker": "Demos",
  "free": "Free",
  "openFullScreen": "Open full screen",
  "getExtended": "Get OSMD Extended",
  "goodToKnow": "Good to know",
  "params": {
    "h2": "Link to your own score",
    "text": "Parameters on this page's address go to the demo. Put the file's address between <code>openUrl=</code> and <code>&amp;endUrl</code>; its server has to allow the request from this site (CORS).",
    "all": forms({
      "one": "The {count} parameter",
      "other": "All {count} parameters"
    }),
    "list": {
      "openUrl": "a MusicXML file to load: its address, then &endUrl",
      "zoom": "between 0.1 and 5, 1 is 100%",
      "darkMode": "dark mode on (any value)",
      "compactMode": "1: the compact layout",
      "backendType": "svg (the default) or canvas",
      "pageFormat": "a page size such as A4_P or Letter_L; Endless by default",
      "pageWidth": "with pageHeight: your own page size",
      "pageHeight": "with pageWidth: your own page size",
      "pageBackgroundColor": "a hex color without the #",
      "singleHorizontalStaffline": "1: all measures on one line",
      "horizontalScrolling": "1: scroll sideways",
      "measureRangeStart": "the first measure to draw",
      "measureRangeEnd": "the last measure to draw",
      "embedded": "embedded mode, for the four show…Control parameters",
      "showControls": "0: no controls (embedded)",
      "showZoomControl": "0: no zoom buttons (embedded)",
      "showPageFormatControl": "0: no page size menu (embedded)",
      "showExportPdfControl": "0: no PDF button (embedded)",
      "showHeader": "0: no title bar",
      "showVersionHeader": "0: no version line",
      "overflow": "hidden, auto, scroll or visible: how the page scrolls",
      "debugControls": "0: no debug controls",
      "braille": "1: start with the Music Braille score shown",
      "dynamics": "1: show the playback dynamics settings"
    }
  },
  "controls": {
    "sample": "Sample",
    "openFile": "Open file…",
    "zoom": "Zoom",
    "zoomOut": "Zoom out",
    "zoomIn": "Zoom in",
    "staffNotation": "Staff notation",
    "darkScore": "Dark score",
    "playback": "Playback",
    "loading": "Loading the demo…",
    "noscript": "The demo needs JavaScript, which is off in this browser. With it on, the demo also runs on its own page:",
    "cursor": {
      "summary": "Cursor",
      "show": "Show",
      "hide": "Hide",
      "previous": "Previous",
      "next": "Next",
      "reset": "Reset",
      "follow": "Follow cursor",
      "incremental": "Incremental rendering (load on scroll)",
      "hint": "With the score focused, the left and right arrow keys move the cursor."
    },
    "page": {
      "summary": "Page and export",
      "size": "Page size",
      "pdf": "Create PDF",
      "wav": "Export WAV",
      "mp3": "Export MP3"
    },
    "pageSizes": {
      "endless": "Endless",
      "a3p": "A3 portrait",
      "a3l": "A3 landscape",
      "a4p": "A4 portrait",
      "a4l": "A4 landscape",
      "a5p": "A5 portrait",
      "a5l": "A5 landscape",
      "letterP": "Letter portrait",
      "letterL": "Letter landscape"
    },
    "transpose": {
      "summary": "Transpose",
      "semitones": "Semitones",
      "button": "Transpose",
      "interval": "Keep note spelling (transpose by interval)"
    },
    "countIn": {
      "summary": "Count-in",
      "before": "Count-in before playback",
      "metronome": "Metronome volume",
      "cursor": "Show the playback position cursor during the count-in"
    },
    "dynamics": {
      "summary": "Dynamics (playback)",
      "play": "Play XML dynamics",
      "perNote": "Prefer per-note dynamics",
      "normalize": "Normalize dynamics",
      "perceptual": "Perceptual dynamics (dB)"
    },
    "loop": {
      "summary": "Playback loop",
      "measures": "Measures",
      "from": "From",
      "to": "to",
      "times": "Times",
      "pause": "Pause (s)",
      "ramp": "Tempo ramp (BPM)",
      "start": "Start",
      "end": "End",
      "step": "Step",
      "set": "Set loop",
      "clear": "Clear loop",
      "countIn": "Count-in before each repetition",
      "alternate": "Alternate XML dynamics on and off each repetition"
    },
    "annotations": {
      "summary": "Annotations (early access)",
      "start": "Annotations mode",
      "stop": "Stop annotations"
    },
    "braille": {
      "summary": "Music Braille",
      "show": "Show Music Braille (below the score)",
      "printed": "Show the printed score (above the braille)",
      "lyrics": "Braille lyrics",
      "facsimile": "Facsimile mode",
      "barOverBar": "Bar-over-bar (keyboard)",
      "ensemble": "Ensemble (instrument abbreviations)"
    },
    "debug": {
      "summary": "Debug",
      "boxes": "Bounding boxes",
      "rerender": "Re-render",
      "clear": "Clear"
    },
    "boxes": {
      "none": "None",
      "all": "All",
      "VexFlowMeasure": "Measures",
      "VexFlowGraphicalNote": "Graphical notes",
      "VexFlowVoiceEntry": "Voice entries",
      "VexFlowStaffEntry": "Staff entries",
      "GraphicalLabel": "Labels",
      "VexFlowStaffLine": "Staff lines",
      "SystemLine": "System lines",
      "StaffLineActivitySymbol": "Activity symbols",
      "VexFlowContinuousDynamicExpression": "Dynamic expressions"
    }
  },
  "client": {
    "score": "Score: the left and right arrow keys move the cursor",
    "braille": "Music Braille",
    "volume": "Volume",
    "play": "Play",
    "pause": "Pause",
    "mute": "Mute {name}",
    "muteButton": "Mute",
    "colour": "Colour",
    "layers": "Layers",
    "unfinished": "The demo did not finish loading. Reload the page, or open it full screen.",
    "failed": "The demo could not be loaded. Reload the page, or open it full screen."
  }
};
