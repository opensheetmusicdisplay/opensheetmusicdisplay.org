/** The custom development page in Deutsch (original: src/i18n/en/custom-development.ts). AI draft, native review pending. */
import type en from '../en/custom-development';

export default {
  "seoTitle": "Auftragsentwicklung vom OSMD-Team",
  "title": "Auftragsentwicklung",
  "description": "Wir pflegen OpenSheetMusicDisplay und bauen, was OSMD noch nicht kann: Notationsfunktionen, Integrationen, Performance, mobile Apps, Wiedergabe und Feedback beim Üben.",
  "kicker": "Auftragsentwicklung",
  "h1": "Wir pflegen OSMD. Beauftrage uns mit dem, was es noch nicht kann.",
  "lead": "Die meisten Firmen, die uns schreiben, nutzen OSMD schon und sind an eine Grenze gestoßen: ein Sonderfall der Notation, ein Stück, das zu langsam rendert, eine Funktion, die noch niemand gebaut hat. Wir sind {company} in Wien, das Team hinter OSMD seit 2016, und auf OSMD aufzubauen ist unser Tagesgeschäft.",
  "cta": "Projekt beschreiben",
  "offers": {
    "h2": "Was wir für Firmen bauen",
    "items": [
      {
        "title": "Funktionen, die OSMD fehlen",
        "text": "Ein Notationselement, eine Layoutregel, ein Export, den dein Produkt braucht. Wir bauen es direkt in den Code von OSMD, und wenn es allen hilft, fließt es in OSMD selbst ein, damit du keine gepatchte Kopie pflegen musst."
      },
      {
        "title": "Integrationen",
        "text": "OSMD in deiner React-, Vue- oder Angular-App, in einer Web Component oder auf einem Server, der in Node.js ohne Browser Bilder rendert. Wir passen es an deine Daten, dein Layout und die Geräte deiner Nutzer:innen an."
      },
      {
        "title": "Performance",
        "text": "Wir messen mit deinen echten Noten und beheben, was langsam ist. Ein aktueller Fix im öffentlichen OSMD: Alle 2 945 Noten einer Testpartitur in Firefox aus- und wieder einzublenden, ging von 5,2 Sekunden auf 10 Millisekunden zurück ({link})."
      },
      {
        "title": "Mobile Apps",
        "text": "Apps für iOS und Android, bei denen Noten im Mittelpunkt stehen. Eigene bringen wir seit 2015 heraus, und OSMD Native, Teil des Sponsoren-Builds, bringt OSMD in Projekte mit React Native, iOS und Android."
      },
      {
        "title": "Wiedergabe",
        "text": "Der Audio-Player in OSMD Extended, dem Sponsoren-Build, spielt die Noten ab, während ein Cursor mitläuft, und exportiert WAV und MP3. Wir passen ihn an deine Klänge und deine Oberfläche an."
      },
      {
        "title": "Feedback beim Üben",
        "text": "Eine App hört zu, während jemand spielt, und prüft jede Note an der Partitur, nach der gespielt wird: Tonhöhe und Timing. Die App vergleicht das Spiel mit vorhandenem MusicXML; aus Audio schreibt sie keine Noten."
      }
    ],
    "linkLabel": "Pull Request #1879"
  },
  "cases": {
    "h2": "Vier Projekte, die wir gebaut haben",
    "intro": "Hier steht, was wir für vier unserer Kund:innen gebaut haben.",
    "factsLabel": "In Zahlen",
    "items": [
      {
        "label": "Für OKTAV, einen Anbieter digitaler Noten",
        "title": "Einsteigerfassungen für einen Klavierkatalog, geschrieben von einem KI-Agenten",
        "text": "Der Anbieter wollte leichtere Fassungen seiner Klavierstücke, ohne jedes einzeln von Hand zu arrangieren. Wir haben einen KI-Agenten gebaut, der eine MusicXML-Partitur liest und eine einfachere schreibt, Takt für Takt: Die Melodie bleibt, die Harmonik folgt dem Original, und die Regeln des Anbieters für Einsteigerstücke gelten, etwa Tonarten mit wenigen Vorzeichen, keine N-tolen und höchstens drei gleichzeitige Töne pro Hand. Jemand aus der Redaktion kann während eines Durchlaufs eingreifen. OSMD zeigt das Original und die einfachere Fassung nebeneinander und spielt beide ab.",
        "facts": ["36 MusicXML-Werkzeuge, mit denen der Agent arbeitet", "11 Prüfungen, die jedes Ergebnis vor dem Export bestehen muss", "228 automatisierte Tests"]
      },
      {
        "label": "Für MyGroove, eine App zum Musiklernen",
        "title": "Feedback zu dem, was Schüler:innen spielen, auf sechs Instrumenten",
        "text": "Die Schüler:innen spielen nach Noten mit, und die App sagt ihnen, welche Noten sie richtig gespielt haben. Seit 2022 bauen wir die Erkennung dahinter, die Keyboard, Schlagzeug, Bass, Gitarre, Gesang und Percussion hört und das Gehörte Note für Note mit der Partitur vergleicht. Für Schlagzeug, Percussion und Gitarre haben wir eigene Modelle trainiert, und 2025 kamen Flams dazu.",
        "facts": ["6 Instrumente", "Seit 2022", "Eigene Modelle für Schlagzeug, Percussion und Gitarre"]
      },
      {
        "label": "Für Parsons Music, ein Musikunternehmen in Hongkong",
        "title": "Jianpu aus demselben MusicXML",
        "text": "Gebraucht wurde Jianpu, also Ziffernnotation, aus denselben MusicXML-Dateien, aus denen schon die Noten im Fünfliniensystem kommen. Wir haben Jianpu in OSMD eingebaut: Ziffern für die Tonstufen, Punkte für die Oktave, Unterstriche für Achtel und Sechzehntel, die Tonart als „1 = C“, Artikulationen über den Ziffern und Wiedergabe über den Audio-Player der Sponsor:innen. Es ist Teil von OSMD Extended, also haben es auch alle Sponsor:innen.",
        "facts": ["Seit 2024 in OSMD Extended", "34 Testpartituren für den Notensatz"]
      },
      {
        "label": "Für MARSCHPAT, digitale Noten für die Blasmusik",
        "title": "Blasmusik-Stimmen auf E-Ink-Readern",
        "text": "MARSCHPAT verwaltet die Noten eines Musikvereins und zeigt allen Musiker:innen ihre Stimme auf einem E-Ink-Reader, einem Tablet oder einem Smartphone. 2020 haben wir das Rendering dafür gebaut: ein Layout, das auf Blasmusik abgestimmt ist, und MusicXML, das zu fertigen Bildern wurde, für E-Ink-Reader verschiedener Größen und für Smartphones und Tablets, jede Stimme passend für den Bildschirm, auf dem sie erschien. Außerdem haben wir die Wiedergabe auf Blasmusik abgestimmt, auf ihre Artikulationen und Klänge, damit Dirigent:in und Musiker:innen ein Stück beim Vorbereiten hören konnten."
      }
    ]
  },
  "process": {
    "h2": "Wie ein Projekt abläuft",
    "steps": [
      {
        "title": "Du schreibst uns",
        "text": "Ein paar Zeilen reichen: was du baust, wo OSMD an Grenzen stößt, dein Zeitplan. Wir antworten innerhalb von zwei Arbeitstagen."
      },
      {
        "title": "Ein Gespräch mit den Entwickler:innen",
        "text": "Du sprichst mit den Leuten, die OSMD schreiben, nicht mit einem Vertriebsteam. Wir sehen uns deine Noten und deinen Code gemeinsam an."
      },
      {
        "title": "Umfang und Aufwandsschätzung, schriftlich",
        "text": "Aufgeteilt in Schritte, jeder mit eigenem Ergebnis, damit du nach jedem aufhören kannst."
      }
    ]
  },
  "form": {
    "h2": "Erzähl uns von deinem Projekt",
    "promise": "Wir antworten innerhalb von zwei Arbeitstagen per E-Mail.",
    "orEmail": "Lieber per E-Mail? Schreib an {email}.",
    "closed": "Das Formular ist noch nicht offen. Bis dahin schreib an {email}: Wir antworten innerhalb von zwei Arbeitstagen.",
    "noscript": "Dieses Formular braucht JavaScript für seine Spam-Prüfung. Ohne JavaScript schreib an {email}.",
    "required": "Alle Felder sind Pflicht, außer sie sind als optional markiert.",
    "firstName": "Vorname",
    "lastName": "Nachname",
    "email": "E-Mail",
    "confirmEmail": "E-Mail wiederholen",
    "message": "Was willst du bauen?",
    "messageHint": "Was dein Produkt macht, wo OSMD an Grenzen stößt, ein Stück, an dem man es sieht (ein Link reicht). Bis zu 5 000 Zeichen.",
    "optional": "(optional)",
    "choose": "Bitte wählen",
    "projectType": "Art des Projekts",
    "projectTypes": [
      { "value": "feature", "label": "Eine Funktion, die OSMD fehlt" },
      { "value": "integration", "label": "Integration in unser Produkt" },
      { "value": "performance", "label": "Performance" },
      { "value": "mobile", "label": "Eine mobile App" },
      { "value": "playback", "label": "Wiedergabe oder Audio-Export" },
      { "value": "practice", "label": "Feedback beim Üben" },
      { "value": "other", "label": "Etwas anderes" }
    ],
    "timeline": "Zeitrahmen",
    "timelines": [
      { "value": "asap", "label": "So bald wie möglich" },
      { "value": "quarter", "label": "Innerhalb von drei Monaten" },
      { "value": "later", "label": "Später" },
      { "value": "unsure", "label": "Noch nicht entschieden" }
    ],
    "spamCheck": "Spam-Prüfung (Cloudflare Turnstile)",
    "spamCheckFailed": "Die Spam-Prüfung konnte nicht starten, deshalb lässt sich dieses Formular nicht senden. Das kann an einem Content-Blocker liegen: Erlaube challenges.cloudflare.com und lade die Seite neu, oder schreib an {email}.",
    "send": "Senden",
    "sendWaits": "Senden geht, sobald die Spam-Prüfung oben ein Häkchen zeigt.",
    "privacy": "Wir verwenden, was du schickst, nur, um dir zu antworten. Mehr dazu in der {link}.",
    "privacyLink": "Datenschutzerklärung",
    "restored": "Was du eingegeben hast, steht noch im Formular.",
    "errors": {
      "turnstile": "Es wurde nichts gesendet: Die Spam-Prüfung war noch nicht fertig. Warte, bis sie ein Häkchen zeigt, und drück dann noch einmal auf Senden.",
      "1": "Es wurde nichts gesendet: Ein Pflichtfeld war leer, die E-Mail-Adresse sieht unvollständig aus, die Nachricht ist länger als 5 000 Zeichen oder die Spam-Prüfung hat abgelehnt. Prüf das Formular und schick es noch einmal.",
      "mismatch": "Es wurde nichts gesendet: Die beiden E-Mail-Adressen stimmen nicht überein. Prüf sie und schick das Formular noch einmal.",
      "rate": "Es wurde nichts gesendet: Von deiner Verbindung kamen in den letzten zehn Minuten fünf Nachrichten. Versuch es in zehn Minuten noch einmal oder schreib an {email}."
    }
  },
  "sent": {
    "title": "Nachricht gesendet",
    "description": "Danke für deine Nachricht zu deinem Projekt. Wir antworten innerhalb von zwei Arbeitstagen per E-Mail.",
    "h1": "Danke, deine Nachricht ist bei uns.",
    "text": "Wir antworten innerhalb von zwei Arbeitstagen per E-Mail. Sieh dir bis dahin an, {link}.",
    "link": "was andere mit OSMD gebaut haben"
  },
  "hireUs": {
    "h2": "OSMD soll mehr können? Wir pflegen es.",
    "text": "Wir sind das Team hinter OSMD. Firmen beauftragen uns mit Funktionen, die OSMD fehlen, mit Integrationen, mobilen Apps und Feedback beim Üben.",
    "cta": "Sag uns, was du brauchst"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '0448874283b7';
