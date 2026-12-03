/** The frame of the demo pages in Deutsch (original: src/i18n/en/demo.ts). AI draft, native review pending. */
import type en from '../en/demo';
import { forms } from '../format.ts';

export default {
  "kicker": "Demos",
  "free": "Kostenlos",
  "openFullScreen": "Im Vollbild öffnen",
  "getExtended": "OSMD Extended bekommen",
  "goodToKnow": "Gut zu wissen",
  "params": {
    "h2": "Link zu deiner eigenen Partitur",
    "text": "Parameter in der Adresse dieser Seite gehen an die Demo. Setz die Adresse der Datei zwischen <code>openUrl=</code> und <code>&amp;endUrl</code>; ihr Server muss die Anfrage von dieser Website erlauben (CORS).",
    "all": forms({
      "one": "Der {count} Parameter",
      "other": "Alle {count} Parameter"
    }),
    "list": {
      "openUrl": "eine MusicXML-Datei zum Laden: ihre Adresse, dann &endUrl",
      "zoom": "zwischen 0.1 und 5, 1 ist 100 %",
      "darkMode": "Dark Mode an (beliebiger Wert)",
      "compactMode": "1: das kompakte Layout",
      "backendType": "svg (Standard) oder canvas",
      "pageFormat": "eine Seitengröße wie A4_P oder Letter_L; standardmäßig Endless",
      "pageWidth": "mit pageHeight: deine eigene Seitengröße",
      "pageHeight": "mit pageWidth: deine eigene Seitengröße",
      "pageBackgroundColor": "eine Hex-Farbe ohne das #",
      "singleHorizontalStaffline": "1: alle Takte in einer Zeile",
      "horizontalScrolling": "1: seitwärts scrollen",
      "measureRangeStart": "der erste Takt, der gezeichnet wird",
      "measureRangeEnd": "der letzte Takt, der gezeichnet wird",
      "embedded": "eingebetteter Modus, für die vier show…Control-Parameter",
      "showControls": "0: keine Bedienelemente (eingebettet)",
      "showZoomControl": "0: keine Zoom-Knöpfe (eingebettet)",
      "showPageFormatControl": "0: kein Menü für die Seitengröße (eingebettet)",
      "showExportPdfControl": "0: kein PDF-Knopf (eingebettet)",
      "showHeader": "0: keine Titelleiste",
      "showVersionHeader": "0: keine Versionszeile",
      "overflow": "hidden, auto, scroll oder visible: wie die Seite scrollt",
      "debugControls": "0: keine Debug-Bedienelemente",
      "braille": "1: mit der Braille-Notenschrift sichtbar starten",
      "dynamics": "1: die Einstellungen zur Dynamik bei der Wiedergabe zeigen"
    }
  },
  "controls": {
    "sample": "Beispiel",
    "openFile": "Datei öffnen…",
    "zoom": "Zoom",
    "zoomOut": "Verkleinern",
    "zoomIn": "Vergrößern",
    "staffNotation": "Notenschrift",
    "darkScore": "Dunkle Partitur",
    "playback": "Wiedergabe",
    "loading": "Die Demo wird geladen…",
    "noscript": "Die Demo braucht JavaScript, und das ist in diesem Browser aus. Mit JavaScript läuft die Demo auch auf ihrer eigenen Seite:",
    "cursor": {
      "summary": "Cursor",
      "show": "Zeigen",
      "hide": "Ausblenden",
      "previous": "Zurück",
      "next": "Weiter",
      "reset": "Zurücksetzen",
      "follow": "Cursor folgen",
      "incremental": "Schrittweise darstellen (beim Scrollen laden)",
      "hint": "Wenn die Partitur den Fokus hat, bewegen die Pfeiltasten links und rechts den Cursor."
    },
    "page": {
      "summary": "Seite und Export",
      "size": "Seitengröße",
      "pdf": "PDF erstellen",
      "wav": "WAV exportieren",
      "mp3": "MP3 exportieren"
    },
    "pageSizes": {
      "endless": "Endlos",
      "a3p": "A3 hoch",
      "a3l": "A3 quer",
      "a4p": "A4 hoch",
      "a4l": "A4 quer",
      "a5p": "A5 hoch",
      "a5l": "A5 quer",
      "letterP": "Letter hoch",
      "letterL": "Letter quer"
    },
    "transpose": {
      "summary": "Transponieren",
      "semitones": "Halbtöne",
      "button": "Transponieren",
      "interval": "Notenschreibung behalten (nach Intervall transponieren)"
    },
    "countIn": {
      "summary": "Einzähler",
      "before": "Einzähler vor der Wiedergabe",
      "metronome": "Lautstärke des Metronoms",
      "cursor": "Den Cursor der Wiedergabeposition während des Einzählers zeigen"
    },
    "dynamics": {
      "summary": "Dynamik (Wiedergabe)",
      "play": "Dynamik aus dem XML abspielen",
      "perNote": "Dynamik pro Note bevorzugen",
      "normalize": "Dynamik normalisieren",
      "perceptual": "Wahrgenommene Dynamik (dB)"
    },
    "loop": {
      "summary": "Schleife",
      "measures": "Takte",
      "from": "Von",
      "to": "bis",
      "times": "Mal",
      "pause": "Pause (s)",
      "ramp": "Tempo steigern (BPM)",
      "start": "Start",
      "end": "Ende",
      "step": "Schritt",
      "set": "Schleife setzen",
      "clear": "Schleife löschen",
      "countIn": "Einzähler vor jeder Wiederholung",
      "alternate": "Dynamik aus dem XML bei jeder Wiederholung abwechselnd an und aus"
    },
    "annotations": {
      "summary": "Annotationen (Vorabversion)",
      "start": "Annotationsmodus",
      "stop": "Annotationen beenden"
    },
    "braille": {
      "summary": "Braille-Notenschrift",
      "show": "Braille-Notenschrift zeigen (unter der Partitur)",
      "printed": "Die gedruckte Partitur zeigen (über der Braille-Schrift)",
      "lyrics": "Liedtext in Braille",
      "facsimile": "Faksimile-Modus",
      "barOverBar": "Takt über Takt (Tasteninstrumente)",
      "ensemble": "Ensemble (Instrumentenkürzel)"
    },
    "debug": {
      "summary": "Debug",
      "boxes": "Begrenzungsrahmen",
      "rerender": "Neu darstellen",
      "clear": "Leeren"
    },
    "boxes": {
      "none": "Keine",
      "all": "Alle",
      "VexFlowMeasure": "Takte",
      "VexFlowGraphicalNote": "Grafische Noten",
      "VexFlowVoiceEntry": "Stimmeinträge",
      "VexFlowStaffEntry": "Notenzeileneinträge",
      "GraphicalLabel": "Beschriftungen",
      "VexFlowStaffLine": "Notenzeilen",
      "SystemLine": "Taktstriche",
      "StaffLineActivitySymbol": "Aktivitätssymbole",
      "VexFlowContinuousDynamicExpression": "Dynamikangaben"
    }
  },
  "client": {
    "score": "Partitur: Die Pfeiltasten links und rechts bewegen den Cursor",
    "braille": "Braille-Notenschrift",
    "volume": "Lautstärke",
    "play": "Abspielen",
    "pause": "Pause",
    "mute": "{name} stumm",
    "muteButton": "Stumm",
    "colour": "Farbe",
    "layers": "Ebenen",
    "unfinished": "Die Demo wurde nicht fertig geladen. Lade die Seite neu oder öffne sie im Vollbild.",
    "failed": "Die Demo konnte nicht geladen werden. Lade die Seite neu oder öffne sie im Vollbild."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '11b4536d6b76';
