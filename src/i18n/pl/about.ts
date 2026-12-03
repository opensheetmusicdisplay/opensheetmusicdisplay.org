/** The about page in polski (original: src/i18n/en/about.ts). AI draft, native review pending. */
import type en from '../en/about';

export default {
  "title": "O nas",
  "seoTitle": "O OSMD: zespół, historia, licencje",
  "description": "Kto tworzy OpenSheetMusicDisplay: PhonicScore z Wiednia, oprogramowanie do nut od 2012 roku, OSMD od 2016. Zespół, finansowanie z netidee, licencje, kontakt.",
  "kicker": "O nas",
  "h1": "Tworzymy OSMD w Wiedniu.",
  "lead": "OpenSheetMusicDisplay tworzy PhonicScore GmbH, mała firma, która robi oprogramowanie muzyczne. Pierwszy czytnik nut zbudowaliśmy w 2012 roku, a OSMD zaczęliśmy w 2016, żeby następna osoba budująca aplikację z nutami nie musiała pisać renderera MusicXML od zera.",
  "toc": {
    "label": "Na tej stronie",
    "team": "Zespół",
    "history": "Historia",
    "netidee": "netidee",
    "licenses": "Licencje",
    "contact": "Kontakt"
  },
  "team": {
    "h2": "Kto go tworzy",
    "text": "Nasza siedziba jest w Wiedniu, a zespół PhonicScore pracuje z Austrii, Indii i USA. Czworo z nas najpewniej spotkasz:",
    "people": {
      "simon": {
        "name": "Simon Schmid",
        "role": "Główny programista i wsparcie dla programistów, autor większości commitów w OSMD."
      },
      "thomas": {
        "name": "Thomas Buchstätter",
        "role": "CEO PhonicScore. Z nim rozmawiasz o sponsorowaniu OSMD i o oprogramowaniu na zamówienie."
      },
      "paul": {
        "name": "Paul Deny",
        "role": "Buduje OSMD Native: biblioteki dla React Native, iOS (Swift) i Android (Kotlin i Compose), część tego, co dostają sponsorzy."
      },
      "justin": {
        "name": "Justin Litten",
        "role": "Pracuje nad słuchaniem dla OSMD, które pojawi się wkrótce: słyszy, co grasz, i porównuje to z nutami, które już masz."
      }
    },
    "github": "Profil w serwisie GitHub",
    "contributors": "A do tego wszyscy, którzy dodali kod w serwisie GitHub, do tej pory: {contributors}.",
    "contributorsLink": "Zobacz wszystkich współtwórców"
  },
  "history": {
    "h2": "Historia",
    "items": [
      { "year": "2012", "text": "W Wiedniu powstaje PhonicScore i buduje swój pierwszy czytnik nut." },
      { "year": "2016", "text": "Zaczynamy OpenSheetMusicDisplay w serwisie GitHub, z finansowaniem od netidee. Matthias Uiberacker projektuje jego architekturę. Nuty rysuje biblioteka VexFlow, którą OSMD do dziś dołącza jako poprawioną wersję VexFlow 1.2.93." },
      { "year": "2019", "text": "netidee finansuje odtwarzacz audio OSMD: odtwarzanie z kursorem, który podąża za muzyką." },
      { "year": "2020", "text": "W grudniu OSMD dołącza do GitHub Sponsors. Sponsorzy dostają wczesny dostęp do odtwarzacza audio." },
      { "year": "2021", "text": "OSMD for WordPress trafia do WordPress.org: nuty na stronie WordPress bez pisania kodu." },
      { "year": "2025", "text": "netidee finansuje OSMD Braille, aby nuty w przeglądarce mogli czytać niewidomi i słabowidzący muzycy." },
      { "year": "2026", "text": "W lipcu brajlowski zapis nutowy trafia do publicznego OSMD, za darmo na licencji BSD-3, jak cała reszta biblioteki." }
    ]
  },
  "netidee": {
    "h2": "Finansowanie z netidee",
    "text": "netidee, program grantowy Internet Foundation Austria, finansuje projekty, które wzmacniają otwarty internet w Austrii. Opłacił start OSMD w 2016 roku, odtwarzacz audio w naborze z 2019 roku i OSMD Braille w naborze z 2025 roku. Bez tego pierwszego grantu OSMD byłoby dziś dużo mniejszym projektem.",
    "post": "Nasz wpis o grancie na OSMD Braille",
    "audioPlayer": "Projekt odtwarzacza audio w serwisie netidee (po niemiecku)",
    "braille": "Projekt OSMD Braille w serwisie netidee (po niemiecku)"
  },
  "licenses": {
    "h2": "Licencje",
    "lead": "W skrócie: OSMD można używać za darmo w dowolnym celu, także komercyjnie i w oprogramowaniu o zamkniętym kodzie. OSMD Extended, wersja dla sponsorów, nie jest open source. Szczegóły:",
    "osmd": {
      "h3": "OpenSheetMusicDisplay: BSD-3-Clause",
      "text": "Prawa autorskie: PhonicScore. Możesz używać OSMD, zmieniać je i dystrybuować w dowolnym produkcie. Zachowaj informację o prawach autorskich i tekst licencji razem z kodem źródłowym, umieść je w dokumentacji wersji binarnej, którą dystrybuujesz, i nie promuj swojego produktu naszą nazwą, nie pytając nas wcześniej.",
      "link": "Plik licencji"
    },
    "vexflow": {
      "h3": "VexFlow: MIT",
      "text": "OSMD rysuje nuty za pomocą poprawionej wersji VexFlow 1.2.93. VexFlow jest na licencji MIT; nasze poprawki są w repozytorium OSMD.",
      "link": "Licencja VexFlow",
      "patches": "Nasze poprawki"
    },
    "extended": {
      "h3": "OSMD Extended: dla sponsorów",
      "text": "OSMD Extended to publiczne OSMD z dodatkami PhonicScore dla sponsorów, takimi jak odtwarzacz audio. Nie jest open source. Sponsorzy używają go na warunkach z pliku licencji w repozytorium sponsorów, a jego kodu źródłowego nie wolno przekazywać dalej. Warunki dystrybucji OSMD Extended w produkcie komercyjnym ustala się z nami: napisz na support@opensheetmusicdisplay.org. Części pochodzące z publicznego OSMD pozostają na licencji BSD-3. Partytura na żywo na tej stronie działa na tej wersji.",
      "link": "Co dostają sponsorzy"
    },
    "sounds": {
      "h3": "Brzmienia instrumentów",
      "text": "Sample partytury na żywo pochodzą z midi-js-soundfonts autorstwa Benjamina Gleitzmana: fortepian i metronom z Musyng Kite (CC BY-SA 3.0), perkusja z FluidR3_GM autorstwa Franka Wena (CC BY 3.0).",
      "link": "Źródła i licencje plików dźwiękowych"
    },
    "fonts": {
      "h3": "Fonty",
      "text": "Poppins w nagłówkach, Inter w tekście i Anonymous Pro w kodzie, wszystkie na licencji SIL Open Font License 1.1 i serwowane z tej strony.",
      "link": "SIL Open Font License"
    },
    "sponsorAccess": "Szukasz swojego dostępu do OSMD Extended jako sponsor? Dostajesz go przez GitHub:",
    "sponsorAccessLink": "jak działa sponsoring"
  },
  "contact": {
    "h2": "Kontakt",
    "items": {
      "usage": { "label": "Pytanie o używanie OSMD", "text": "Zapytaj na serwerze Discord albo w GitHub Discussions, gdzie odpowiedź znajdzie też następna osoba." },
      "bug": { "label": "Partytura, która renderuje się błędnie", "text": "Otwórz zgłoszenie (issue) w serwisie GitHub i dołącz plik MusicXML." },
      "business": { "label": "Sponsoring, licencje, oprogramowanie na zamówienie, prasa", "text": "Napisz do nas albo użyj formularza oprogramowania na zamówienie." }
    },
    "discord": "Discord",
    "discussions": "GitHub Discussions",
    "issues": "Otwórz zgłoszenie",
    "form": "Formularz oprogramowania na zamówienie",
    "company": "PhonicScore GmbH, Wiedeń.",
    "imprint": "Dane firmy w nocie prawnej"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'e1b4c65906e6';
