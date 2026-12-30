/** The comparison in Deutsch (original: src/i18n/en/compare.ts). AI draft, native review pending. */
import type en from '../en/compare';

export default {
  "title": "OSMD im Vergleich",
  "seoTitle": "OSMD vs. VexFlow, Verovio, alphaTab & Co.",
  "description": "OpenSheetMusicDisplay im Vergleich mit VexFlow, Verovio, alphaTab und abcjs: Formate, Layout, Wiedergabe, Braille, Lizenz und wann welche passt. Jede Zelle mit Quelle.",
  "kicker": "OSMD im Vergleich",
  "h1": "Fünf Bibliotheken zeichnen Noten im Browser. Welche passt?",
  "lead": "OSMD, VexFlow, Verovio, alphaTab und abcjs lösen verschiedene Probleme. Eine davon pflegen wir selbst, darum verlinkt jede Zelle unten die Dokumentation oder den Code des jeweiligen Projekts. Etwas ist falsch oder veraltet? Schreib an {email}, wir korrigieren es innerhalb einer Woche.",
  "table": {
    "caption": "OSMD im Vergleich mit VexFlow, Verovio, alphaTab und abcjs",
    "criterion": "Kriterium",
    "source": "Quelle",
    "sourceLabel": "Quelle für {library}, {row}",
    "checked": "(geprüft am {date})",
    "note": "Jede Zelle geprüft am {date} mit {versions}, sofern sie kein anderes Datum zeigt. Downloads: npm, {start} bis {end}; Sterne: GitHub, abgelesen am {asOf}. „Nichts gefunden“ heißt: nichts in der Dokumentation des Projekts und nichts bei einer Codesuche in seinem Standard-Branch (GitHub verlangt für die Codesuche eine Anmeldung). Wir prüfen jede Zelle jedes Quartal neu."
  },
  "rows": {
    "input": {
      "label": "Eingabeformate",
      "cells": {
        "osmd": "MusicXML, komprimiertes .mxl",
        "vexflow": "Kein Dateiimport: Du schreibst die Noten mit seiner JavaScript-API oder als EasyScore-Text, und laut Dokumentation bringt EasyScore keinen MusicXML-Import",
        "verovio": "MEI (nativ), MusicXML inkl. .mxl, Humdrum, ABC, Plaine & Easie, CMME, MuseData, EsAC",
        "alphatab": "Guitar Pro 3 bis 8, MusicXML inkl. .mxl, Capella .capx, alphaTex-Text",
        "abcjs": "Nur ABC-Text"
      }
    },
    "layout": {
      "label": "Setzt eine ganze Partitur",
      "cells": {
        "osmd": "Automatische Zeilen-, System- und Seitenumbrüche; setzt die Partitur bei Größenänderung neu (autoResize, standardmäßig an)",
        "vexflow": "Du baust Notensysteme und Takte im Code. Seit 5.1 verteilt ein optionales Sheet die gebauten Takte auf Zeilen fester Breite",
        "verovio": "Automatische Seiten- und Systemumbrüche (Option breaks, standardmäßig \"auto\"); nach einer Größen- oder Zoomänderung redoLayout() aufrufen",
        "alphatab": "Seiten-, horizontales und Pergament-Layout; bricht neu um, wenn sich die Breite des Containers ändert",
        "abcjs": "Zeilenumbrüche aus dem ABC-Quelltext oder automatisch mit wrap; responsiv: \"resize\" passt an die Breite an"
      }
    },
    "playback": {
      "label": "Audiowiedergabe mit Cursor",
      "cells": {
        "osmd": "In der Version für Sponsor:innen (OSMD Extended), ab der GitHub-Sponsors-Stufe für {price_enthusiast}. Das öffentliche OSMD hat eine API für einen sichtbaren Cursor, kein Audio.",
        "vexflow": "Nichts gefunden",
        "verovio": "Nicht eingebaut; gibt MIDI und eine Timemap für deinen eigenen Player aus",
        "alphatab": "Kostenlos und eingebaut: SoundFont-Synthesizer, Cursor pro Schlag, Schleifen, Synchronisation mit eigenem Audio oder Video",
        "abcjs": "Kostenlos und eingebaut: Synthesizer und Callbacks für den Cursor"
      }
    },
    "braille": {
      "label": "Braille-Notenschrift",
      "cells": {
        "osmd": "Ja, öffentlich seit 2.1.1: BANA Music Braille Code 2015, Ausgabe als Unicode",
        "vexflow": "Nichts gefunden",
        "verovio": "Nichts gefunden",
        "alphatab": "Nichts gefunden",
        "abcjs": "Nichts gefunden"
      }
    },
    "license": {
      "label": "Lizenz",
      "cells": {
        "osmd": "BSD-3-Clause: Closed-Source-Apps erlaubt, Hinweis behalten",
        "vexflow": "MIT: Closed-Source-Apps erlaubt, Hinweis behalten",
        "verovio": "LGPL-3.0-only: Closed-Source-Apps erlaubt, wenn Verovio eine eigene, austauschbare Bibliothek bleibt; Änderungen an Verovio werden geteilt",
        "alphatab": "MPL-2.0: Closed-Source-Apps erlaubt, geänderte alphaTab-Dateien bleiben offen. Gesetzte Partituren tragen einen kleinen Vermerk \"♪ alphaTab.net\", den das Projekt sichtbar zu lassen bittet, und es plant den Wechsel zu einer Lizenz mit Namensnennungsklausel (CPAL-1.0 oder ähnlich).",
        "abcjs": "MIT: Closed-Source-Apps erlaubt, Hinweis behalten"
      }
    },
    "output": {
      "label": "Ausgabe",
      "cells": {
        "osmd": "SVG (Standard) oder Canvas im Browser; SVG oder PNG auf einem Server; Braille-Notenschrift als Unicode-Text",
        "vexflow": "SVG, Canvas; PNG oder PDF in Node; seit 5.1 ein SVG-Export mit den Symbolen als Pfade, ganz ohne Schriften",
        "verovio": "SVG, MIDI, MEI, Humdrum, Plaine & Easie, JSON-Timemap",
        "alphatab": "SVG, Canvas, PNG (alphaSkia); exportiert Guitar Pro 7+, alphaTex, MIDI und Audio",
        "abcjs": "SVG, MIDI-Datei, WAV"
      }
    },
    "runtime": {
      "label": "Sprache und Laufzeit",
      "cells": {
        "osmd": "TypeScript und JavaScript; zeichnet mit einem gepatchten VexFlow 1.2.93",
        "vexflow": "TypeScript und JavaScript, Browser und Node",
        "verovio": "C++20; JavaScript über WebAssembly; Anbindungen für Python, Java, Swift und Go; Kommandozeile",
        "alphatab": "Ein Kern in TypeScript, auch nach .NET und nach Kotlin für Android übersetzt",
        "abcjs": "JavaScript"
      }
    },
    "headless": {
      "label": "Headless, auf einem Server",
      "cells": {
        "osmd": "Node mit jsdom: SVG, oder PNG mit @napi-rs/canvas",
        "vexflow": "Node mit jsdom und node-canvas (PNG, PDF)",
        "verovio": "Node (WebAssembly), Python, C++, Kommandozeile",
        "alphatab": "Node (SVG; PNG über alphaSkia); .NET und Android über Skia",
        "abcjs": "Nicht dokumentiert; laut FAQ soll es in serverseitig gerenderten Apps im Client laufen"
      }
    },
    "tabs": {
      "label": "Gitarrentabulatur",
      "cells": {
        "osmd": "Ja, aus MusicXML",
        "vexflow": "Ja (TabStave, TabNote)",
        "verovio": "Ja: Gitarren- und Lautentabulatur (französisch, italienisch), aus MEI 5.1 und aus MusicXML",
        "alphatab": "Ja, eine Kernfunktion: Tabulatur für Gitarre, Bass und Schlagzeug",
        "abcjs": "Ja, aus den Noten erzeugt: Gitarre (E A D G H E), Violine und Mandoline (G D A E)"
      }
    },
    "jianpu": {
      "label": "Jianpu (Ziffernnotation)",
      "cells": {
        "osmd": "Nur in der Version für Sponsor:innen",
        "vexflow": "Nichts gefunden",
        "verovio": "Nichts gefunden",
        "alphatab": "Ja, kostenlos (showNumbered, seit 1.4)",
        "abcjs": "Nichts gefunden"
      }
    },
    "editing": {
      "label": "Bearbeiten",
      "cells": {
        "osmd": "Nein, es ist ein Renderer; Farben und Sichtbarkeit lassen sich im Code ändern",
        "vexflow": "Nein: eine Zeichen-API; laut Dokumentation bringt EasyScore kein bearbeitbares Partiturmodell",
        "verovio": "Experimentelle Editor-API und ein Editor-Prototyp",
        "alphatab": "Keine Oberfläche zum Bearbeiten; das Datenmodell im Code ändern oder alphaTex-Text bearbeiten",
        "abcjs": "Ja, als ABC-Text: ein eingebauter Editor mit Live-Darstellung; Noten lassen sich ziehen"
      }
    },
    "maintainer": {
      "label": "Gepflegt von",
      "cells": {
        "osmd": "PhonicScore, einer Musiktechnologie-Firma in Wien; GitHub Sponsors",
        "vexflow": "Ron Yeh und Rodrigo Vilar; 2010 geschaffen von Mohit Muthanna Cheppudira",
        "verovio": "RISM Digital Center, einer Forschungsinfrastruktur, finanziert vom Schweizerischen Nationalfonds",
        "alphatab": "Daniel Kuschny, größtenteils allein neben einem Vollzeitjob; alphaTab nimmt weder Bezahlung noch Spenden an",
        "abcjs": "Paul Rosen und Gregory Dyke; GitHub Sponsors"
      }
    }
  },
  "downloads": {
    "label": "npm-Downloads pro Woche · GitHub-Sterne",
    "vexflow": "{downloads} · {stars} (vexflow/vexflow; das ursprüngliche 0xfe/vexflow hat {original})"
  },
  "findingsH2": "Was auffällt",
  "findings": [
    "Von den fünf schreibt nur OSMD Braille-Notenschrift. Das steckt im öffentlichen OSMD, kostenlos, seit 2.1.1.",
    "alphaTab zeichnet Jianpu und spielt ab, beides kostenlos, und abcjs spielt kostenlos ab. In OSMD gehört beides zur Version für Sponsor:innen.",
    "OSMD zeichnet mit einem gepatchten VexFlow 1.2.93, nicht mit VexFlow 5. Die erste Frage unten erklärt, warum.",
    "Die npm-Downloads von VexFlow sagen nichts darüber, welche VexFlow-Version Leute wählen: Bis 2.3.1 hat jede Installation von OSMD VexFlow 1.2.93 als Abhängigkeit mitgeladen, viele dieser Downloads kommen also von OSMD selbst. VexFlow steckte schon immer im Build von OSMD; seit 3.0 wird es nicht mehr mitinstalliert."
  ],
  "bestFitH2": "Wann welche passt",
  "bestFit": {
    "osmd": "Du hast MusicXML und willst es automatisch setzen lassen, im Browser oder auf einem Server, mit Braille-Notenschrift, unter BSD-3. Wiedergabe, Jianpu und OSMD Native für React Native, iOS und Android gibt es in der Version für Sponsor:innen.",
    "vexflow": "Du erzeugst Notation im Code und willst jedes Element selbst platzieren.",
    "verovio": "Deine Quellen sind MEI oder Humdrum, du brauchst Pipelines in Python oder C++, oder du veröffentlichst wissenschaftliche Editionen und Alte Musik.",
    "alphatab": "Du arbeitest mit Guitar-Pro-Dateien und Tabs, willst kostenlose eingebaute Wiedergabe oder Jianpu, oder baust native Apps für .NET oder Android, und der Vermerk, um den es bittet, passt zu deiner App.",
    "abcjs": "Deine Musik liegt als ABC-Text vor (Folk, traditionelle Melodien, Liederbücher), und deine Nutzer:innen tippen sie ein."
  },
  "questionsH2": "Fragen",
  "questions": [
    {
      "q": "Warum zeichnet OSMD mit einem gepatchten VexFlow 1.2.93?",
      "a": "Neuere VexFlow-Versionen setzen die Noten weiter auseinander: In unseren Tests sehen viele Partituren schlechter aus und brauchen mehr Platz. VexFlow 5 braucht außerdem eine zur Laufzeit geladene Notenschrift und bringt OSMD noch keinen klaren Gewinn, während ein Umstieg bedeutet, unsere Änderungen an 39 seiner Dateien zu übertragen. Darum bleiben wir bei unserem gepatchten 1.2.93. <a href=\"{faq}#why-does-osmd-draw-with-a-patched-vexflow-1293\">Die ausführliche Antwort</a>."
    },
    {
      "q": "MusicXML oder MEI?",
      "a": "Die meisten Notationsprogramme exportieren MusicXML, darunter MuseScore, Finale, Sibelius und Dorico. MEI wird vor allem für wissenschaftliche Editionen verwendet: Mit MEI-Quellen nimm Verovio. <a href=\"{faq}#musicxml-or-mei\">Die ausführliche Antwort</a>."
    },
    {
      "q": "Ein gehosteter Player statt einer Bibliothek?",
      "a": "Flat und Soundslice sind Dienste: Du bettest ihren Player ein, deine Partituren liegen auf ihrer Plattform, und du zahlst pro Nutzer:in. Eine Bibliothek läuft in deiner App, mit deinen Dateien, und du kannst ihren Code lesen und ändern. <a href=\"{faq}#a-hosted-player-instead-of-a-library\">Die ausführliche Antwort</a>."
    },
    {
      "q": "Synchron zu Audio und Video?",
      "a": "In alphaTab eingebaut. Mit OSMD bewegst du den Cursor nach der Uhr deines eigenen Players, mit den Zeitstempeln und dem Tempo, die OSMD aus der Partitur liest; OSMD Extended, die Version für Sponsor:innen, hat einen eigenen Audio-Player. <a href=\"{faq}#can-i-sync-osmd-with-my-own-audio-video-or-midi\">Die ausführliche Antwort</a>."
    }
  ],
  "faqMore": "Mehr in den {link}.",
  "faqLink": "Fragen von Entwickler:innen",
  "servicesH2": "Gehostete Dienste, keine Bibliotheken",
  "servicesLead": "Wenn du lieber einen gehosteten Player einbettest als eine Bibliothek auszuliefern: Diese verkaufen einen gehosteten Player für Noten. Deine Partituren und deine Nutzer:innen sind auf ihrer Plattform zu Hause.",
  "services": {
    "flat": "Ein gehosteter Viewer und Editor zum Einbetten, abgerechnet nach der Zahl der Personen, die ihn im Monat nutzen; eine kostenlose REST-API für Partituren, die bei Flat liegen; und OMR, das PDFs und Fotos in MusicXML oder MIDI umwandelt.",
    "soundslice": "Ein gehosteter Player mit Notation synchron zum Video, für Bildungsseiten lizenziert nach der Zahl der Personen, die ihn im Monat nutzen (100 US-Dollar im Monat für die ersten 200, 50 Cent für jede weitere, Stand 21. 11. 2026)."
  },
  "maintainersH2": "Für Maintainer: Sag uns, wo wir falschliegen",
  "maintainers": "Wenn du VexFlow, Verovio, alphaTab oder abcjs pflegst und eine Zelle falsch oder veraltet ist, schreib an {email}. Wir korrigieren es innerhalb einer Woche, mit der Quelle, die du uns nennst."
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'c857a9b45350';
