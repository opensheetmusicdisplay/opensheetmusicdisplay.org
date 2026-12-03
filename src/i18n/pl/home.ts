/** The home page in polski (original: src/i18n/en/home.ts). AI draft, native review pending. */
import type en from '../en/home';

export default {
  "seoTitle": "Renderowanie nut MusicXML w przeglądarce",
  "description": "OSMD to biblioteka open source w TypeScript, która renderuje MusicXML jako nuty w przeglądarce i w Node.js. Bezpłatna na licencji BSD-3, utrzymywana w Wiedniu od 2016 r.",
  "kicker": "Open source · MusicXML · TypeScript",
  "h1": "Nuty w twojej aplikacji webowej, prosto z MusicXML.",
  "lead": "OpenSheetMusicDisplay (OSMD) renderuje MusicXML w przeglądarce i w Node.js. To bezpłatna biblioteka na licencji BSD-3, oparta na VexFlow, którą od 2016 roku utrzymujemy w Wiedniu. Partyturę na tej stronie renderuje OSMD na żywo: powiększanie i zapis brajlowski są za darmo, a po kliknięciu „Odtwórz” usłyszysz OSMD Extended, wersję dla naszych sponsorów.",
  "ctaStart": "Zacznij",
  "ctaDemos": "Zobacz demo",
  "caption": "Muzio Clementi, Sonatina C-dur op. 36 nr 1, część I.",
  "hero": {
    "version": "Wersja {version}, wydana {date}",
    "star": "Daj gwiazdkę w serwisie GitHub",
    "stars": { "one": "{count} gwiazdka", "few": "{count} gwiazdki", "many": "{count} gwiazdek", "other": "{count} gwiazdki" }
  },
  "stats": {
    "npm": "pobrania z npm, ostatnie 30 dni",
    "stars": "gwiazdki w serwisie GitHub",
    "contributors": "współtwórcy",
    "sponsors": "sponsorzy w serwisie GitHub",
    "version": "aktualna wersja",
    "released": "wydana {date}"
  },
  "trusted": {
    "h2": "Zaufali OSMD",
    "own": "Nasze własne projekty"
  },
  "start": {
    "kicker": "Pierwsze kroki",
    "h2": "Twoja pierwsza partytura w siedmiu linijkach.",
    "text": "Zainstaluj z npm, przekaż OSMD kontener i plik MusicXML, wyrenderuj. Działa z React, Vue, Angular, Svelte albo zupełnie bez frameworka i zawiera własne typy TypeScript.",
    "guide": "Przeczytaj przewodnik",
    "api": "Dokumentacja API",
    "terminal": "terminal"
  },
  "free": {
    "kicker": "Open source, za darmo",
    "h2": "Dziesięć lat przypadków brzegowych w składzie nut, za darmo dla ciebie.",
    "text": "Wszystko z tej listy jest w pakiecie npm, na licencji BSD-3. Każda karta prowadzi do miejsca, w którym już dziś zobaczysz to w działaniu.",
    "items": {
      "render": {
        "title": "Z MusicXML na nuty",
        "text": "Wczytaj plik .musicxml lub skompresowany .mxl i otrzymaj SVG, które dopasowuje się do dostępnej szerokości. W przeglądarce albo w trybie headless w Node.js, do podglądów i druku.",
        "link": "Partytura na górze tej strony"
      },
      "braille": {
        "title": "Brajlowski zapis nutowy",
        "text": "Zamień ten sam plik na brajlowski zapis nutowy dla osób niewidomych i słabowidzących. Publiczne OSMD robi to od wersji 2.1.1.",
        "link": "Kliknij „Brajl” przy partyturze powyżej"
      },
      "transpose": {
        "title": "Transpozycja o interwał",
        "text": "Transponuj o półtony albo o interwał, aby pisownia odpowiadała nowej tonacji: o cały ton w dół ais w C-dur staje się gis, a nie as.",
        "link": "Wypróbuj w publicznym demo"
      },
      "pedals": {
        "title": "Oznaczenia pedału",
        "text": "Znaki Ped., linie pedału i jedno z drugim, kontynuowane w kolejnym systemie i niekolidujące z belkami pod pięciolinią.",
        "link": "Wybierz „OSMD Function Test - Pedals” w publicznym demo"
      },
      "wavy": {
        "title": "Linie faliste",
        "text": "Linie trylu, które zaczynają się przy nucie głównej, a nie przy przednutce przed nią, i biegną dalej w kolejnym systemie.",
        "link": "Wybierz „OSMD Function Test - Ornaments” w publicznym demo"
      },
      "cursor": {
        "title": "Kursor i kolory",
        "text": "Przechodź przez partyturę nuta po nucie i koloruj nuty, laski i główki nut z poziomu kodu albo pliku.",
        "link": "Show i Next w sekcji „Cursor controls” w publicznym demo"
      }
    }
  },
  "sponsor": {
    "kicker": "Dla sponsorów",
    "h2": "Sponsorzy utrzymują OSMD przy życiu i dostają więcej możliwości.",
    "text": "OSMD jest za darmo, bo firmy i programiści sponsorują projekt. Sponsorzy dostają OSMD Extended, naszą wersję z opisanymi niżej funkcjami, oraz wsparcie od osób, które piszą ten kod. Firmy mogą wybrać licencję firmową, rozliczaną rocznie, z fakturą.",
    "cta": "Pakiety sponsorskie i licencja firmowa",
    "items": {
      "playback": {
        "title": "Odtwarzanie",
        "text": "Odtwarzanie, pauza, tempo, metronom, pętle i mikser z osobną głośnością dla każdej partii, a kursor podąża za muzyką. Kliknij „Odtwórz” powyżej, aby posłuchać."
      },
      "export": {
        "title": "Eksport audio",
        "text": "Zapisz partyturę jako WAV lub MP3, wygenerowaną w przeglądarce z tymi samymi brzmieniami, których używa odtwarzacz."
      },
      "jianpu": {
        "title": "Jianpu",
        "text": "Cyfrowy zapis nutowy dla czytelników w Chinach i w całej Azji, w osobnej wersji OSMD Extended."
      },
      "annotations": {
        "title": "Adnotacje (wczesny dostęp)",
        "text": "Komentarze i symbole na partyturze, w warstwach, które zapisujesz i wczytujesz jako pliki. Każdy element zostaje na swojej mierze taktu, gdy zmienia się układ."
      },
      "native": {
        "title": "OSMD Native",
        "text": "OSMD w aplikacjach React Native, iOS (Swift) i Android (Kotlin)."
      }
    }
  },
  "showcase": {
    "kicker": "Zbudowane na OSMD",
    "h2": "Co ludzie z nim budują.",
    "all": "Wszystkie projekty",
    "noteBefore": "Masz projekt zbudowany na OSMD?",
    "noteLink": "Dodaj go przez pull request",
    "noteAfter": ": sprawdzimy go, przetestujemy i prześlemy ci sugestie, zanim pojawi się na stronie."
  },
  "wall": {
    "kicker": "Sponsorzy",
    "h2": "Sponsorzy, dzięki którym OSMD się rozwija.",
    "label": "Sponsorzy z logo",
    "link": "Wszyscy sponsorzy"
  },
  "custom": {
    "kicker": "Oprogramowanie na zamówienie",
    "h2": "OSMD ma potrafić więcej? To my się nim opiekujemy.",
    "text": "Wiemy, gdzie leżą granice możliwości OSMD i jak je przesuwać. Firmy zlecają nam własne funkcje, integracje, optymalizację wydajności, aplikacje mobilne, odtwarzanie oraz informację zwrotną podczas ćwiczeń, która porównuje to, co gra muzyk, z partyturą.",
    "cta": "Opowiedz nam o swoim projekcie"
  },
  "community": {
    "kicker": "Społeczność",
    "h2": "Pytania, odpowiedzi i zapowiedzi.",
    "discord": {
      "title": "Discord",
      "text": "Pytaj zespół i innych programistów, pokazuj, co tworzysz, i najszybciej dowiaduj się o nowych wydaniach."
    },
    "github": {
      "title": "GitHub",
      "text": "Zgłoś partyturę, która renderuje się błędnie, przejrzyj kod, wyślij pull request."
    },
    "contribute": {
      "title": "Współtwórz",
      "text": "Dodaj swój projekt do listy realizacji, przetłumacz tę stronę albo napraw zgłoszony problem."
    },
    "updates": {
      "h3": "Ostatnie wpisy",
      "all": "Wszystkie wpisy"
    }
  },
  "compare": {
    "kicker": "OSMD na tle innych",
    "h2": "OSMD, VexFlow, Verovio, alphaTab, abcjs.",
    "link": "Pełne porównanie ze źródłami",
    "text": "Pięć bibliotek open source rysuje nuty w przeglądarce, każda stworzona do innego zadania. Oto największe różnice; w pełnym porównaniu każda komórka prowadzi do dokumentacji danego projektu.",
    "caption": "OSMD w porównaniu z VexFlow, Verovio, alphaTab i abcjs, wersja skrócona",
    "rows": {
      "input": "Wczytuje MusicXML",
      "layout": "Tworzy układ całej partytury z pliku",
      "playback": "Odtwarzanie dźwięku z kursorem",
      "braille": "Brajlowski zapis nutowy",
      "license": "Licencja"
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'ffa6ccd109fb';
