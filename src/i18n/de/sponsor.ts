/** The sponsor page in Deutsch (original: src/i18n/en/sponsor.ts). AI draft, native review pending. */
import type en from '../en/sponsor';

export default {
  "seoTitle": "OSMD sponsern, OSMD Extended bekommen",
  "description": "Wer OpenSheetMusicDisplay sponsert, bekommt OSMD Extended: Wiedergabe, Audio-Export, Jianpu, Annotationen und OSMD Native. Für Firmen: Jahreslizenz mit Rechnung.",
  "hero": {
    "kicker": "OSMD sponsern",
    "h1": "Halte OSMD kostenlos und hol dir die Teile, die es nicht sind.",
    "sponsors": {
      "one": "OSMD ist kostenlos, weil es gerade {count} Firma oder Entwickler:in auf GitHub sponsert.",
      "other": "OSMD ist kostenlos, weil es gerade {count} Firmen und Entwickler:innen auf GitHub sponsern."
    },
    "lead": "Jedes Sponsoring finanziert die Entwicklung. Ab {price_enthusiast} im Monat bekommst du außerdem OSMD Extended, den Build, der die Noten auf dieser Seite abspielt.",
    "ctaSponsor": "Auf GitHub sponsern",
    "ctaLicense": "Lizenz für Firmen",
    "caption": "Muzio Clementi, Sonatine in C-Dur, op. 36 Nr. 1. Drück auf Abspielen, um OSMD Extended zu hören."
  },
  "features": {
    "kicker": "OSMD Extended",
    "h2": "Was Sponsor:innen bekommen",
    "intro": "OSMD Extended ist das öffentliche OSMD plus die Teile unten. Es kommt aus dem Sponsoren-Repository auf GitHub, und Code, der für das öffentliche OSMD geschrieben ist, läuft darauf unverändert.",
    "items": [
      {
        "title": "Wiedergabe",
        "text": "Die Noten oben laufen darüber: Abspielen, Pause, Tempo und Metronom, mit einem Cursor, der der Musik folgt. Die Klänge laden erst, wenn du auf Abspielen drückst.",
        "note": "Oben ausprobieren"
      },
      {
        "title": "Audio-Export (WAV, MP3)",
        "text": "Mach aus der Wiedergabe eines Stücks eine WAV- oder MP3-Datei, im Browser, mit denselben Instrumenten wie der Player. Der MP3-Encoder lädt erst, wenn jemand exportiert.",
        "note": ""
      },
      {
        "title": "Jianpu",
        "text": "Ziffernnotation aus derselben MusicXML-Datei, mit Wiedergabe. Jianpu liegt auf einem eigenen Branch des Sponsoren-Repositorys.",
        "note": ""
      },
      {
        "title": "Annotationen",
        "text": "Kommentare und Symbole über den Noten, in Ebenen, die du als XML-Dateien speicherst und lädst, mit einem Menü zum Hinzufügen und Bearbeiten.",
        "note": "Early Access"
      },
      {
        "title": "OSMD Native",
        "text": "OSMD in nativen Apps: Bibliotheken für React Native, iOS (Swift) und Android (Kotlin und Compose).",
        "note": ""
      }
    ],
    "free": "Für alle kostenlos im öffentlichen OSMD: Pedalzeichen, Wellenlinien, Transponieren nach Intervall und Braille-Notenschrift (der Braille-Button in den Noten oben)."
  },
  "tiers": {
    "h2": "Sponsor-Stufen",
    "note": "Monatlich, in US-Dollar, über GitHub Sponsors. Jede Stufe enthält alle davor. Stand auf GitHub vom {date}.",
    "perMonth": "/ Monat",
    "cta": "Stufe auf GitHub wählen",
    "signupBefore": "Du sponserst schon?",
    "signupLink": "Hier anmelden",
    "signupAfter": ", damit wir dich ins Repository und in den Sponsorenkanal auf Discord aufnehmen.",
    "enthusiast": {
      "name": "Music Enthusiast",
      "forWhom": "Einzelne Entwickler:innen",
      "perks": [
        "OSMD Extended: Wiedergabe, Audio-Export (WAV, MP3), Jianpu, Annotationen (Early Access) und OSMD Native (React Native, iOS, Android)",
        "Das Sponsoren-Repository auf GitHub, in dem du Issues meldest",
        "Der Sponsorenkanal auf Discord",
        "Dein Name auf dieser Website, wenn du magst",
        "Ein OSMD-T-Shirt, Sticker und eine Postkarte aus Wien"
      ]
    },
    "generous": {
      "name": "Generous Enthusiast",
      "forWhom": "Entwickler:innen, die mehr geben wollen",
      "perks": ["Dein Name unter den großzügigen Unterstützer:innen auf dieser Website, wenn du magst"]
    },
    "developer": {
      "name": "Music Developer",
      "forWhom": "Kleine Teams, die ein Produkt mit OSMD bauen",
      "perks": ["Der Entwickler-Chat auf Discord", "Dein Logo mit Link auf dieser Website"]
    },
    "business": {
      "name": "Business / Agency",
      "forWhom": "Firmen und Agenturen, die direkten Support von unseren Entwickler:innen wollen",
      "perks": [
        "1,5 Stunden Support im Monat von unseren Entwickler:innen, per Videocall",
        "Ein eigener privater Support-Kanal auf Discord",
        "Priorität für deine Bugfixes",
        "Ein großes Logo mit Link auf dieser Website"
      ]
    },
    "maestro": {
      "name": "Maestro",
      "forWhom": "Firmen, die auf OSMD aufbauen",
      "perks": ["3 Stunden Support im Monat per Videocall (nicht genutzte Stunden werden nicht in den nächsten Monat übertragen)", "Einblick in die OSMD-Roadmap und Mitsprache bei ihren Prioritäten"]
    },
    "fund": {
      "name": "Developer Fund",
      "forWhom": "Firmen, für die OSMD mitwachsen muss",
      "perks": ["Entwicklungszeit, die ganz dem gehört, was deine Projekte brauchen", "Regelmäßiger Eins-zu-eins-Support von unseren Entwickler:innen"]
    }
  },
  "license": {
    "kicker": "Für Firmen",
    "h2": "Die Lizenz für OSMD Extended",
    "text": "Firmen kaufen OSMD Extended als Lizenz, jährlich abgerechnet, mit Rechnung. Du bekommst dasselbe OSMD Extended, das in den Sponsor-Stufen enthalten ist.",
    "button": "Online-Kauf folgt bald",
    "until": "Bis der Online-Kauf startet, schicken wir auf Anfrage eine Rechnung:"
  },
  "wall": {
    "h2": "Unsere Sponsor:innen",
    "count": {
      "one": "{count} Sponsor:in unterstützt OSMD heute auf GitHub.",
      "other": "{count} Sponsor:innen unterstützen OSMD heute auf GitHub."
    },
    "text": "Ab der Stufe Music Developer steht das Logo von Sponsor:innen mit Link auf dieser Seite, ab Business / Agency ein großes.",
    "label": "Sponsor:innen mit Logo",
    "empty": "Sponsor:innen ab der Stufe Music Developer ({price_developer} im Monat) bekommen hier ihr Logo mit Link.",
    "asOf": "Abgerufen von GitHub Sponsors am {date}."
  },
  "names": {
    "h3": "Öffentliche Sponsor:innen",
    "intro": "Alle, die OSMD auf GitHub öffentlich sponsern, in jeder Stufe, mit einem Link zu ihrem GitHub-Profil."
  },
  "custom": {
    "h2": "Du brauchst mehr als eine Stufe?",
    "text": "Eine Funktion, die OSMD noch nicht hat, oder eine Integration, die du bis zu einem bestimmten Termin brauchst: Wir bauen das für dich als Projekt, mit festem Umfang und einer schriftlichen Aufwandsschätzung.",
    "cta": "Auftragsentwicklung"
  },
  "faq": {
    "h2": "Was Firmen uns fragen",
    "items": [
      {
        "q": "Was bekommen Sponsor:innen?",
        "a": "Ab {price_enthusiast} im Monat: OSMD Extended im Sponsoren-Repository auf GitHub und den Sponsorenkanal auf Discord. Höhere Stufen bringen dazu den Entwickler-Chat, Support-Stunden per Videocall, Priorität für deine Bugs und dein Logo auf dieser Seite.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Dürfen wir OSMD Extended in unserem Produkt ausliefern?",
        "a": "Ein Sponsoring gibt dir Zugang zum Sponsoren-Repository und seinen Builds. Die Bedingungen, unter denen du OSMD Extended in einem kommerziellen Produkt auslieferst, vereinbarst du mit uns: Schreib an {email}.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Können wir auf Rechnung zahlen?",
        "a": "Bei GitHub Sponsors berechnet dir GitHub das Sponsoring und schickt die Zahlungsbelege. Wenn du eine Rechnung brauchst, nimm die Firmenlizenz: Bis der Online-Kauf startet, schreib an {email}, dann schicken wir dir eine.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Wie kündigen wir?",
        "a": "Ein Sponsoring kündigst du jederzeit auf GitHub, in deinen Sponsoring-Einstellungen. Für die Firmenlizenz schreib an {email}.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Was passiert, wenn ein Sponsoring oder eine Lizenz endet?",
        "a": "Der Zugang endet, wenn das Sponsoring oder die Lizenz endet: zum Sponsoren-Repository, zu seinen Updates und zu den Sponsorenkanälen auf Discord. Ein Sponsoring, das du auf GitHub kündigst, bleibt bis zu deinem nächsten Abrechnungsdatum aktiv und endet dann.",
        "link": "https://docs.github.com/de/billing/how-tos/pay-third-parties/cancel-sponsorship",
        "linkText": "Sponsoring kündigen, in der GitHub-Dokumentation"
      },
      {
        "q": "Wo melden Sponsor:innen Bugs?",
        "a": "Als Issues im Sponsoren-Repository auf GitHub, ab der ersten Stufe. Wir antworten dort. Bugs im öffentlichen OSMD gehören in seinen öffentlichen Issue-Tracker.",
        "link": "https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues",
        "linkText": "Issues im öffentlichen OSMD"
      },
      {
        "q": "Wie bekommen wir nach dem Sponsern Zugang?",
        "a": "Füll das kurze Anmeldeformular aus, mit deinem GitHub-Namen, deinem Discord-Namen und einer E-Mail-Adresse. Wir nehmen dich ins Repository und in den Sponsorenkanal auf.",
        "link": "/github-sponsor-sign-up/",
        "linkText": "Anmeldung für Sponsor:innen"
      }
    ]
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '8731b5c35cf2';
