/** The home page in Deutsch (original: src/i18n/en/home.ts). AI draft, native review pending. */
import type en from '../en/home';

export default {
  "seoTitle": "MusicXML-Noten im Browser rendern",
  "description": "OSMD ist die Open-Source-Bibliothek in TypeScript, die MusicXML im Browser und in Node.js als Noten rendert. Frei unter BSD-3, gepflegt in Wien seit 2016.",
  "kicker": "Open Source · MusicXML · TypeScript",
  "h1": "Noten für deine Web-App, direkt aus MusicXML.",
  "lead": "OpenSheetMusicDisplay (OSMD) rendert MusicXML im Browser und in Node.js. Frei unter BSD-3, gebaut auf VexFlow, und seit 2016 von uns in Wien gepflegt. Die Noten auf dieser Seite sind OSMD, live: Zoomen und Braille kosten nichts, und mit Abspielen hörst du OSMD Extended, den Build für unsere Sponsor:innen.",
  "ctaStart": "Loslegen",
  "ctaDemos": "Demos ansehen",
  "caption": "Muzio Clementi, Sonatine in C-Dur, op. 36 Nr. 1, erster Satz.",
  "hero": {
    "version": "Version {version}, erschienen am {date}",
    "star": "GitHub-Stern geben",
    "stars": { "one": "{count} Stern", "other": "{count} Sterne" }
  },
  "stats": {
    "npm": "npm-Downloads, letzte 30 Tage",
    "stars": "Sterne auf GitHub",
    "contributors": "Mitwirkende",
    "sponsors": "Sponsor:innen auf GitHub",
    "version": "aktuelle Version",
    "released": "erschienen am {date}"
  },
  "trusted": {
    "h2": "Sie vertrauen auf OSMD",
    "own": "Unsere eigenen Projekte"
  },
  "start": {
    "kicker": "Loslegen",
    "h2": "Deine ersten Noten in sieben Zeilen.",
    "text": "Von npm installieren, OSMD einen Container und eine MusicXML-Datei geben, rendern. Das klappt mit React, Vue, Angular, Svelte oder ganz ohne Framework, und die TypeScript-Typen sind dabei.",
    "guide": "Zur Anleitung",
    "api": "API-Referenz",
    "terminal": "Terminal"
  },
  "free": {
    "kicker": "Frei und Open Source",
    "h2": "Zehn Jahre Notensatz-Sonderfälle, für dich kostenlos.",
    "text": "Alles in dieser Liste steckt im npm-Paket, unter BSD-3. Jede Karte führt zu einer Stelle, an der du es heute schon laufen siehst.",
    "items": {
      "render": {
        "title": "MusicXML zu Noten",
        "text": ".musicxml oder komprimiertes .mxl laden und SVG bekommen, das sich der verfügbaren Breite anpasst. Im Browser oder headless in Node.js, für Vorschauen und Druck.",
        "link": "Die Noten oben auf dieser Seite"
      },
      "braille": {
        "title": "Braille-Notenschrift",
        "text": "Dieselbe Datei als Braille-Notenschrift für blinde und sehbehinderte Menschen. Das öffentliche OSMD kann das seit Version 2.1.1.",
        "link": "Drück oben in den Noten auf Braille"
      },
      "transpose": {
        "title": "Transponieren nach Intervall",
        "text": "Um Halbtöne transponieren, oder nach Intervall, damit die Schreibweise der neuen Tonart folgt: einen Ganzton tiefer wird aus einem Ais in C-Dur ein Gis, kein As.",
        "link": "In der öffentlichen Demo ausprobieren"
      },
      "pedals": {
        "title": "Pedalzeichen",
        "text": "Ped.-Zeichen, Pedallinien und beides zusammen, über Systemumbrüche hinweg fortgesetzt, ohne mit Balken unter dem System zu kollidieren.",
        "link": "„OSMD Function Test - Pedals“ in der öffentlichen Demo wählen"
      },
      "wavy": {
        "title": "Wellenlinien",
        "text": "Trillerlinien, die an der Hauptnote beginnen statt an einer Vorschlagsnote davor, und über Systemumbrüche weiterlaufen.",
        "link": "„OSMD Function Test - Ornaments“ in der öffentlichen Demo wählen"
      },
      "cursor": {
        "title": "Cursor und Farben",
        "text": "Note für Note durch das Stück gehen und Noten, Hälse und Notenköpfe einfärben, aus deinem Code oder aus der Datei.",
        "link": "Show und Next unter „Cursor controls“ in der öffentlichen Demo"
      }
    }
  },
  "sponsor": {
    "kicker": "Für Sponsor:innen",
    "h2": "Sponsor:innen halten OSMD am Leben und bekommen mehr davon.",
    "text": "OSMD ist kostenlos, weil Firmen und Entwickler:innen es sponsern. Sponsor:innen bekommen OSMD Extended, unseren Build mit den Funktionen unten, und Support von den Leuten, die den Code schreiben. Firmen können eine Firmenlizenz nehmen, jährlich abgerechnet, mit Rechnung.",
    "cta": "Sponsor-Stufen und Firmenlizenz",
    "items": {
      "playback": {
        "title": "Wiedergabe",
        "text": "Abspielen, Pause, Tempo, Metronom, Schleifen und ein Mixer mit eigener Lautstärke für jede Stimme, der Cursor läuft mit. Drück oben auf Abspielen und hör es dir an."
      },
      "export": {
        "title": "Audio-Export",
        "text": "Ein Stück als WAV oder MP3 speichern, im Browser gerendert, mit denselben Klängen wie der Player."
      },
      "jianpu": {
        "title": "Jianpu",
        "text": "Ziffernnotation für Leser:innen in China und ganz Asien, in einem eigenen Build von OSMD Extended."
      },
      "annotations": {
        "title": "Annotationen (Early Access)",
        "text": "Kommentare und Symbole in den Noten, in Ebenen, die du als Dateien speicherst und lädst. Jede bleibt auf ihrer Zählzeit, wenn sich das Layout ändert."
      },
      "native": {
        "title": "OSMD Native",
        "text": "OSMD in Apps mit React Native, iOS (Swift) und Android (Kotlin)."
      }
    }
  },
  "showcase": {
    "kicker": "Gebaut mit OSMD",
    "h2": "Was andere damit bauen.",
    "all": "Alle Projekte",
    "noteBefore": "Etwas mit OSMD gebaut?",
    "noteLink": "Trag es per Pull Request ein",
    "noteAfter": ": Wir prüfen es, testen es und schicken dir Vorschläge, bevor es online geht."
  },
  "wall": {
    "kicker": "Sponsor:innen",
    "h2": "Die Sponsor:innen, die OSMD am Laufen halten.",
    "label": "Sponsor:innen mit Logo",
    "link": "Alle Sponsor:innen"
  },
  "custom": {
    "kicker": "Auftragsentwicklung",
    "h2": "OSMD soll mehr können? Wir pflegen es.",
    "text": "Wir wissen, wo OSMD an Grenzen stößt und wie man sie verschiebt. Firmen beauftragen uns mit eigenen Funktionen, Integrationen, Performance, mobilen Apps, Wiedergabe und Feedback beim Üben, das das Spiel mit den Noten vergleicht.",
    "cta": "Projekt beschreiben"
  },
  "community": {
    "kicker": "Community",
    "h2": "Fragen, Antworten und was als Nächstes kommt.",
    "discord": {
      "title": "Discord",
      "text": "Frag das Team und andere Entwickler:innen, zeig, was du baust, erfahr als Erste:r von Releases."
    },
    "github": {
      "title": "GitHub",
      "text": "Melde Noten, die falsch aussehen, lies den Code, schick einen Pull Request."
    },
    "contribute": {
      "title": "Mitmachen",
      "text": "Projekt im Showcase eintragen, diese Seite übersetzen oder ein Issue lösen."
    },
    "updates": {
      "h3": "Neu im Blog",
      "all": "Alle Beiträge"
    }
  },
  "compare": {
    "kicker": "OSMD im Vergleich",
    "h2": "OSMD, VexFlow, Verovio, alphaTab, abcjs.",
    "link": "Ganzer Vergleich mit Quellen",
    "text": "Fünf Open-Source-Bibliotheken zeichnen Noten im Browser, jede für eine andere Aufgabe. Hier die größten Unterschiede; der ganze Vergleich verlinkt jede Angabe auf die Doku des jeweiligen Projekts.",
    "caption": "OSMD im Vergleich mit VexFlow, Verovio, alphaTab und abcjs, Kurzfassung",
    "rows": {
      "input": "Liest MusicXML",
      "layout": "Setzt ein ganzes Stück aus einer Datei",
      "playback": "Wiedergabe mit Cursor",
      "braille": "Braille-Notenschrift",
      "license": "Lizenz"
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'ffa6ccd109fb';
