/**
 * The sponsor page in polski (original: src/i18n/en/sponsor.ts). AI draft, native review pending.
 * The sentences with the sponsor count have the forms Polish needs (one, few, many), picked
 * with Intl.PluralRules (src/i18n/format.ts); "ma … sponsora/sponsorów" keeps the verb the same
 * for every number.
 */
import type en from '../en/sponsor';

export default {
  "seoTitle": "Sponsoruj OSMD i otrzymaj OSMD Extended",
  "description": "Sponsorzy finansują OpenSheetMusicDisplay i dostają OSMD Extended: odtwarzanie, eksport audio, jianpu, adnotacje i OSMD Native. Firmy kupują licencję rocznie, z fakturą.",
  "hero": {
    "kicker": "Sponsoruj OSMD",
    "h1": "Pomóż utrzymać OSMD za darmo i dostań to, co darmowe nie jest.",
    "sponsors": {
      "one": "OSMD jest za darmo, bo w serwisie GitHub ma w tej chwili {count} sponsora.",
      "few": "OSMD jest za darmo, bo w serwisie GitHub ma w tej chwili {count} sponsorów: firmy i programistów.",
      "many": "OSMD jest za darmo, bo w serwisie GitHub ma w tej chwili {count} sponsorów: firmy i programistów.",
      "other": "OSMD jest za darmo, bo w serwisie GitHub ma w tej chwili {count} sponsorów: firmy i programistów."
    },
    "lead": "Każdy sponsoring opłaca rozwój. Od {price_enthusiast} miesięcznie dostajesz też OSMD Extended, wersję, która odtwarza partyturę na tej stronie.",
    "ctaSponsor": "Sponsoruj w serwisie GitHub",
    "ctaLicense": "Licencja dla firm",
    "caption": "Muzio Clementi, Sonatina C-dur op. 36 nr 1. Kliknij „Odtwórz”, żeby usłyszeć OSMD Extended."
  },
  "features": {
    "kicker": "OSMD Extended",
    "h2": "Co dostają sponsorzy",
    "intro": "OSMD Extended to publiczne OSMD z dodatkami opisanymi poniżej. Pochodzi z repozytorium sponsorów w serwisie GitHub, a kod napisany dla publicznego OSMD działa w nim bez zmian.",
    "items": [
      {
        "title": "Odtwarzanie",
        "text": "Tak gra partytura powyżej: odtwarzanie, pauza, tempo i metronom, z kursorem, który podąża za muzyką. Brzmienia wczytują się dopiero po kliknięciu „Odtwórz”, nie wcześniej.",
        "note": "Wypróbuj powyżej"
      },
      {
        "title": "Eksport audio (WAV, MP3)",
        "text": "Zamień odtwarzanie partytury w plik WAV lub MP3, w przeglądarce, z tymi samymi instrumentami, których używa odtwarzacz. Koder MP3 wczytuje się dopiero wtedy, gdy ktoś eksportuje.",
        "note": ""
      },
      {
        "title": "Jianpu",
        "text": "Cyfrowy zapis nutowy z tego samego pliku MusicXML, z odtwarzaniem. Jest w osobnej gałęzi repozytorium sponsorów.",
        "note": ""
      },
      {
        "title": "Adnotacje",
        "text": "Komentarze i symbole nałożone na partyturę, w warstwach, które zapisujesz i wczytujesz jako pliki XML, z menu do ich dodawania i edycji.",
        "note": "Wczesny dostęp"
      },
      {
        "title": "OSMD Native",
        "text": "OSMD w aplikacjach natywnych: biblioteki dla React Native, iOS (Swift) i Android (Kotlin i Compose).",
        "note": ""
      }
    ],
    "free": "Za darmo dla wszystkich w publicznym OSMD: oznaczenia pedału, linie faliste, transpozycja o interwał i brajlowski zapis nutowy (przycisk „Brajl” przy partyturze powyżej)."
  },
  "tiers": {
    "h2": "Pakiety",
    "note": "Miesięcznie, w dolarach amerykańskich, przez GitHub Sponsors. Każdy pakiet obejmuje wszystko z poprzednich. Według serwisu GitHub, stan na {date}.",
    "perMonth": "/ miesiąc",
    "cta": "Wybierz pakiet w serwisie GitHub",
    "signupBefore": "Już sponsorujesz?",
    "signupLink": "Zgłoś się tutaj",
    "signupAfter": ", abyśmy mogli dodać cię do repozytorium i do kanału sponsorów na serwerze Discord.",
    "enthusiast": {
      "name": "Music Enthusiast",
      "forWhom": "Indywidualni programiści",
      "perks": [
        "OSMD Extended: odtwarzanie, eksport audio (WAV, MP3), jianpu, adnotacje (wczesny dostęp) i OSMD Native (React Native, iOS, Android)",
        "Repozytorium sponsorów w serwisie GitHub, w którym zgłaszasz problemy",
        "Kanał sponsorów na serwerze Discord",
        "Twoje nazwisko na tej stronie, jeśli chcesz",
        "Koszulka OSMD, naklejki i pocztówka z Wiednia"
      ]
    },
    "generous": {
      "name": "Generous Enthusiast",
      "forWhom": "Programiści, którzy chcą dać więcej",
      "perks": ["Twoje nazwisko na tej stronie wśród hojnych wspierających, jeśli chcesz"]
    },
    "developer": {
      "name": "Music Developer",
      "forWhom": "Małe zespoły, które budują produkt na OSMD",
      "perks": ["Czat dla programistów na serwerze Discord", "Twoje logo z linkiem na tej stronie"]
    },
    "business": {
      "name": "Business / Agency",
      "forWhom": "Firmy i agencje, które chcą bezpośredniego wsparcia od naszych programistów",
      "perks": [
        "1,5 godziny wsparcia miesięcznie od naszych programistów, przez wideorozmowę",
        "Własny prywatny kanał wsparcia na serwerze Discord",
        "Priorytet dla poprawek twoich błędów",
        "Duże logo z linkiem na tej stronie"
      ]
    },
    "maestro": {
      "name": "Maestro",
      "forWhom": "Firmy, które budują na OSMD",
      "perks": ["3 godziny wsparcia miesięcznie przez wideorozmowę (niewykorzystane godziny nie przechodzą na następny miesiąc)", "Wgląd w plan rozwoju OSMD i wpływ na jego priorytety"]
    },
    "fund": {
      "name": "Developer Fund",
      "forWhom": "Firmy, które potrzebują, by OSMD rosło razem z nimi",
      "perks": ["Czas programistów poświęcony temu, czego potrzebują twoje projekty", "Regularne wsparcie indywidualne od naszych programistów"]
    }
  },
  "license": {
    "kicker": "Dla firm",
    "h2": "Licencja OSMD Extended",
    "text": "Firmy kupują OSMD Extended jako licencję rozliczaną rocznie, z fakturą. Dostajesz to samo OSMD Extended, które obejmują pakiety.",
    "button": "Zakup online już wkrótce",
    "until": "Zanim ruszy zakup online, na prośbę wysyłamy fakturę:"
  },
  "wall": {
    "h2": "Nasi sponsorzy",
    "count": {
      "one": "Dziś OSMD ma w serwisie GitHub {count} sponsora.",
      "few": "Dziś OSMD ma w serwisie GitHub {count} sponsorów.",
      "many": "Dziś OSMD ma w serwisie GitHub {count} sponsorów.",
      "other": "Dziś OSMD ma w serwisie GitHub {count} sponsorów."
    },
    "text": "Od pakietu Music Developer logo sponsora jest na tej stronie z linkiem, od Business / Agency duże logo.",
    "label": "Sponsorzy z logo",
    "empty": "Sponsorzy od pakietu Music Developer ({price_developer} miesięcznie) mają tutaj swoje logo z linkiem.",
    "asOf": "Według GitHub Sponsors, stan na {date}."
  },
  "names": {
    "h3": "Sponsorzy publiczni",
    "intro": "Wszyscy, którzy publicznie sponsorują OSMD w serwisie GitHub, w dowolnym pakiecie, z linkiem do profilu."
  },
  "custom": {
    "h2": "Potrzebujesz więcej, niż daje pakiet?",
    "text": "Funkcja, której OSMD jeszcze nie ma, albo integracja potrzebna na konkretny termin: budujemy to dla ciebie jako projekt, z ustalonym zakresem i pisemną wyceną.",
    "cta": "Zleć nam projekt"
  },
  "faq": {
    "h2": "Pytania, które zadają firmy",
    "items": [
      {
        "q": "Co dostają sponsorzy?",
        "a": "Od {price_enthusiast} miesięcznie: OSMD Extended w repozytorium sponsorów w serwisie GitHub oraz kanał sponsorów na serwerze Discord. Wyższe pakiety dodają czat dla programistów, godziny wsparcia przez wideorozmowę, priorytet dla twoich błędów i twoje logo na tej stronie.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Czy możemy dystrybuować OSMD Extended w naszym produkcie?",
        "a": "Sponsoring daje dostęp do repozytorium sponsorów i udostępnianych w nim wersji. Warunki dystrybucji OSMD Extended w produkcie komercyjnym ustala się z nami: napisz na {email}.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Czy możemy zapłacić na fakturę?",
        "a": "W GitHub Sponsors rozlicza cię GitHub i to GitHub wysyła potwierdzenia płatności. Jeśli potrzebujesz faktury, wybierz licencję firmową: dopóki nie ruszy jej zakup online, napisz na {email}, a wyślemy ci fakturę.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Jak zrezygnować?",
        "a": "Sponsoring anulujesz w serwisie GitHub w dowolnej chwili, w ustawieniach swojego sponsoringu. W przypadku licencji firmowej napisz na {email}.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Co się dzieje, gdy kończy się sponsoring lub licencja?",
        "a": "Dostęp kończy się wraz z końcem sponsoringu lub licencji: do repozytorium sponsorów, jego aktualizacji i kanałów sponsorów na serwerze Discord. Sponsoring anulowany w serwisie GitHub pozostaje aktywny do najbliższej daty rozliczenia i wtedy się kończy.",
        "link": "https://docs.github.com/en/billing/how-tos/pay-third-parties/cancel-sponsorship",
        "linkText": "Anulowanie sponsoringu w dokumentacji GitHub (po angielsku)"
      },
      {
        "q": "Gdzie sponsorzy zgłaszają błędy?",
        "a": "Jako zgłoszenia (issues) w repozytorium sponsorów w serwisie GitHub, już od pierwszego pakietu. Tam odpowiadamy. Błędy publicznego OSMD trafiają do jego publicznego systemu zgłoszeń.",
        "link": "https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues",
        "linkText": "Zgłoszenia publicznego OSMD"
      },
      {
        "q": "Jak uzyskać dostęp po rozpoczęciu sponsoringu?",
        "a": "Wypełnij krótki formularz: nazwa użytkownika GitHub, nazwa użytkownika Discord i adres e-mail. Dodajemy cię do repozytorium i do kanału sponsorów.",
        "link": "/github-sponsor-sign-up/",
        "linkText": "Formularz dla sponsorów"
      }
    ]
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '8731b5c35cf2';
