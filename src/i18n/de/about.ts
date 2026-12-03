/** The about page in Deutsch (original: src/i18n/en/about.ts). AI draft, native review pending. */
import type en from '../en/about';

export default {
  "title": "Über uns",
  "seoTitle": "Über OSMD: Team, Geschichte, Lizenzen",
  "description": "Wer OpenSheetMusicDisplay macht: PhonicScore in Wien, seit 2012 Notensoftware und seit 2016 OSMD. Das Team, die Förderung durch netidee, Lizenzen, Kontakt.",
  "kicker": "Über uns",
  "h1": "Wir machen OSMD in Wien.",
  "lead": "OpenSheetMusicDisplay kommt von der PhonicScore GmbH, einer kleinen Firma für Musiksoftware. Unseren ersten Notenleser haben wir 2012 gebaut, OSMD 2016 begonnen: damit die nächste Person, die eine Noten-App baut, keinen MusicXML-Renderer von Grund auf schreiben muss.",
  "toc": {
    "label": "Auf dieser Seite",
    "team": "Team",
    "history": "Geschichte",
    "netidee": "netidee",
    "licenses": "Lizenzen",
    "contact": "Kontakt"
  },
  "team": {
    "h2": "Wer es macht",
    "text": "Wir sitzen in Wien, das Team von PhonicScore arbeitet aus Österreich, Indien und den USA. Vier von uns wirst du wahrscheinlich treffen:",
    "people": {
      "simon": {
        "name": "Simon Schmid",
        "role": "Leitender Entwickler und Support für Entwickler:innen, mit den meisten Commits in OSMD."
      },
      "thomas": {
        "name": "Thomas Buchstätter",
        "role": "CEO von PhonicScore. Dein Ansprechpartner für das Sponsoring von OSMD und für Auftragsentwicklung."
      },
      "paul": {
        "name": "Paul Deny",
        "role": "Baut OSMD Native: Bibliotheken für React Native, iOS (Swift) und Android (Kotlin und Compose), Teil dessen, was Sponsor:innen bekommen."
      },
      "justin": {
        "name": "Justin Litten",
        "role": "Arbeitet am Zuhören für OSMD, das bald kommt: Es hört, was du spielst, und vergleicht es mit den Noten, die du schon hast."
      }
    },
    "github": "GitHub-Profil",
    "contributors": "Dazu alle, die auf GitHub Code beigetragen haben: bisher {contributors}.",
    "contributorsLink": "Alle Beitragenden ansehen"
  },
  "history": {
    "h2": "Geschichte",
    "items": [
      { "year": "2012", "text": "PhonicScore wird in Wien gegründet und baut seinen ersten Notenleser." },
      { "year": "2016", "text": "Wir beginnen OpenSheetMusicDisplay auf GitHub, gefördert von netidee. Matthias Uiberacker entwirft die Architektur. Die Noten zeichnet VexFlow, das OSMD bis heute als gepatchtes VexFlow 1.2.93 mitliefert." },
      { "year": "2019", "text": "netidee fördert den Audio-Player von OSMD: Wiedergabe mit einem Cursor, der der Musik folgt." },
      { "year": "2020", "text": "OSMD kommt im Dezember zu GitHub Sponsors. Sponsor:innen bekommen den Audio-Player vorab." },
      { "year": "2021", "text": "OSMD for WordPress geht auf WordPress.org online: Noten auf einer WordPress-Seite, ohne Code zu schreiben." },
      { "year": "2025", "text": "netidee fördert OSMD Braille, damit blinde und sehbehinderte Musiker:innen Noten im Browser lesen können." },
      { "year": "2026", "text": "Die Ausgabe in Braille-Notenschrift kommt im Juli in das öffentliche OSMD, kostenlos unter BSD-3 wie der Rest der Bibliothek." }
    ]
  },
  "netidee": {
    "h2": "Förderung durch netidee",
    "text": "netidee, das Förderprogramm der Internet Privatstiftung Austria, fördert Projekte, die das offene Internet in Österreich stärken. Es hat den Start von OSMD 2016 bezahlt, den Audio-Player in seiner Ausschreibung 2019 und OSMD Braille in der Ausschreibung 2025. Ohne diese erste Förderung wäre OSMD heute ein viel kleineres Projekt.",
    "post": "Unser Beitrag zur Förderung von OSMD Braille",
    "audioPlayer": "Das Projekt Audio-Player bei netidee",
    "braille": "Das Projekt OSMD Braille bei netidee"
  },
  "licenses": {
    "h2": "Lizenzen",
    "lead": "Kurz gesagt: OSMD ist für jeden Zweck kostenlos, auch kommerziell und in Closed-Source-Software. OSMD Extended, die Version für Sponsor:innen, ist nicht Open Source. Die Einzelheiten:",
    "osmd": {
      "h3": "OpenSheetMusicDisplay: BSD-3-Clause",
      "text": "Copyright PhonicScore. Du darfst OSMD in jedem Produkt verwenden, ändern und ausliefern. Behalte den Copyright-Vermerk und den Lizenztext beim Quellcode, gib beide in der Dokumentation eines Programms wieder, das du verbreitest, und wirb nicht ohne unsere Zustimmung mit unserem Namen für dein Produkt.",
      "link": "Die Lizenzdatei"
    },
    "vexflow": {
      "h3": "VexFlow: MIT",
      "text": "OSMD zeichnet seine Noten mit gepatchtem VexFlow 1.2.93. VexFlow steht unter der MIT-Lizenz; unsere Patches liegen im OSMD-Repository.",
      "link": "Die Lizenz von VexFlow",
      "patches": "Unsere Patches"
    },
    "extended": {
      "h3": "OSMD Extended: für Sponsor:innen",
      "text": "OSMD Extended ist das öffentliche OSMD plus die Erweiterungen von PhonicScore für Sponsor:innen, etwa der Audio-Player. Es ist nicht Open Source. Sponsor:innen nutzen es zu den Bedingungen in der Lizenzdatei des Sponsoren-Repositorys, und der Quellcode darf nicht weitergegeben werden. Die Bedingungen für OSMD Extended in einem kommerziellen Produkt vereinbarst du mit uns: Schreib an support@opensheetmusicdisplay.org. Was aus dem öffentlichen OSMD kommt, bleibt unter BSD-3. Die Live-Partitur auf dieser Website läuft mit dieser Version.",
      "link": "Was Sponsor:innen bekommen"
    },
    "sounds": {
      "h3": "Instrumentenklänge",
      "text": "Die Samples der Live-Partitur stammen aus midi-js-soundfonts von Benjamin Gleitzman: Klavier und Metronom aus Musyng Kite (CC BY-SA 3.0), das Schlagzeug aus FluidR3_GM von Frank Wen (CC BY 3.0).",
      "link": "Quellen und Lizenzen der Klangdateien"
    },
    "fonts": {
      "h3": "Schriften",
      "text": "Poppins für Überschriften, Inter für Text und Anonymous Pro für Code, alle unter der SIL Open Font License 1.1 und von dieser Website ausgeliefert.",
      "link": "Die SIL Open Font License"
    },
    "sponsorAccess": "Du suchst als Sponsor:in deinen Zugang zu OSMD Extended? Er kommt über GitHub:",
    "sponsorAccessLink": "so funktioniert das Sponsoring"
  },
  "contact": {
    "h2": "Kontakt",
    "items": {
      "usage": { "label": "Eine Frage zur Verwendung von OSMD", "text": "Frag auf Discord oder in GitHub Discussions, dort findet auch die nächste Person die Antwort." },
      "bug": { "label": "Eine Partitur, die falsch dargestellt wird", "text": "Eröffne ein GitHub-Issue und hänge die MusicXML-Datei an." },
      "business": { "label": "Sponsoring, Lizenzen, Auftragsentwicklung, Presse", "text": "Schreib uns oder nutze das Formular für Auftragsentwicklung." }
    },
    "discord": "Discord",
    "discussions": "GitHub Discussions",
    "issues": "Ein Issue eröffnen",
    "form": "Das Formular für Auftragsentwicklung",
    "company": "PhonicScore GmbH, Wien.",
    "imprint": "Firmendaten im Impressum"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'e1b4c65906e6';
