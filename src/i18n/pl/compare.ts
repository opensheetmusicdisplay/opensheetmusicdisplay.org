/** The comparison in polski (original: src/i18n/en/compare.ts). AI draft, native review pending. */
import type en from '../en/compare';

export default {
  "title": "OSMD na tle innych",
  "seoTitle": "OSMD a VexFlow, Verovio, alphaTab, abcjs",
  "description": "OpenSheetMusicDisplay w porównaniu z VexFlow, Verovio, alphaTab i abcjs: formaty, układ, odtwarzanie, brajl, licencja i kiedy co wybrać. Każda komórka ze źródłem.",
  "kicker": "OSMD na tle innych",
  "h1": "Pięć bibliotek rysuje nuty w przeglądarce. Która pasuje?",
  "lead": "OSMD, VexFlow, Verovio, alphaTab i abcjs rozwiązują różne problemy. Jedną z tych bibliotek utrzymujemy sami, dlatego każda komórka poniżej prowadzi do dokumentacji lub kodu danego projektu. Coś jest błędne lub nieaktualne? Napisz na {email}, a poprawimy to w ciągu tygodnia.",
  "table": {
    "caption": "OSMD w porównaniu z VexFlow, Verovio, alphaTab i abcjs",
    "criterion": "Kryterium",
    "source": "źródło",
    "sourceLabel": "Źródło dla {library}, {row}",
    "checked": "(sprawdzono {date})",
    "note": "Każdą komórkę sprawdzono {date} dla {versions}, chyba że podano przy niej inną datę. Pobrania: npm, od {start} do {end}; gwiazdki: GitHub, odczytane {asOf}. „Nie znaleziono” oznacza, że nic nie ma w dokumentacji projektu ani w wynikach wyszukiwania w kodzie jego domyślnej gałęzi (do wyszukiwania w kodzie GitHub wymaga zalogowania). Każdą komórkę sprawdzamy ponownie co kwartał."
  },
  "rows": {
    "input": {
      "label": "Formaty wejściowe",
      "cells": {
        "osmd": "MusicXML, skompresowany .mxl",
        "vexflow": "Bez importu plików: nuty zapisujesz przez jego API w JavaScript albo w tekście EasyScore, a jego dokumentacja mówi, że EasyScore nie dodaje importu MusicXML",
        "verovio": "MEI (natywnie), MusicXML w tym .mxl, Humdrum, ABC, Plaine & Easie, CMME, MuseData, EsAC",
        "alphatab": "Guitar Pro od 3 do 8, MusicXML w tym .mxl, Capella .capx, tekst alphaTex",
        "abcjs": "Tylko tekst ABC"
      }
    },
    "layout": {
      "label": "Tworzy układ całej partytury",
      "cells": {
        "osmd": "Automatyczne łamanie linii, systemów i stron; po zmianie rozmiaru układa partyturę od nowa (autoResize, domyślnie włączone)",
        "vexflow": "Pięciolinie i takty budujesz w kodzie. Od wersji 5.1 opcjonalny Sheet zawija zbudowane przez ciebie takty w rzędy o zadanej szerokości",
        "verovio": "Automatyczne łamanie stron i systemów (opcja breaks, domyślnie \"auto\"); po zmianie rozmiaru lub powiększenia wywołaj redoLayout()",
        "alphatab": "Układ stronicowy, poziomy i parchment; przelicza układ, gdy zmienia się szerokość kontenera",
        "abcjs": "Łamanie linii według źródła ABC albo automatyczne z wrap; responsywność: \"resize\" dopasowuje do szerokości"
      }
    },
    "playback": {
      "label": "Odtwarzanie dźwięku z kursorem",
      "cells": {
        "osmd": "W wersji dla sponsorów (OSMD Extended), od pakietu GitHub Sponsors za {price_enthusiast}. Publiczne OSMD ma API kursora wizualnego, bez dźwięku.",
        "vexflow": "Nie znaleziono",
        "verovio": "Brak wbudowanego; generuje MIDI i mapę czasu (timemap) dla twojego własnego odtwarzacza",
        "alphatab": "Za darmo i wbudowane: syntezator SoundFont, kursor przesuwany co miarę taktu, pętle, synchronizacja z własnym audio lub wideo",
        "abcjs": "Za darmo i wbudowane: syntezator i callbacki kursora"
      }
    },
    "braille": {
      "label": "Brajlowski zapis nutowy",
      "cells": {
        "osmd": "Tak, publicznie od 2.1.1: BANA Music Braille Code 2015, wynik w Unicode",
        "vexflow": "Nie znaleziono",
        "verovio": "Nie znaleziono",
        "alphatab": "Nie znaleziono",
        "abcjs": "Nie znaleziono"
      }
    },
    "license": {
      "label": "Licencja",
      "cells": {
        "osmd": "BSD-3-Clause: aplikacje o zamkniętym kodzie OK, zachowaj informację o licencji",
        "vexflow": "MIT: aplikacje o zamkniętym kodzie OK, zachowaj informację o licencji",
        "verovio": "LGPL-3.0-only: aplikacje o zamkniętym kodzie OK, jeśli Verovio jest osobną, wymienialną biblioteką; zmiany w Verovio są udostępniane",
        "alphatab": "MPL-2.0: aplikacje o zamkniętym kodzie OK, zmienione pliki alphaTab pozostają otwarte. Wyrenderowane partytury mają mały dopisek „♪ alphaTab.net”, który projekt prosi zostawić widoczny, a projekt planuje przejść na licencję z klauzulą o uznaniu autorstwa (CPAL-1.0 lub podobną).",
        "abcjs": "MIT: aplikacje o zamkniętym kodzie OK, zachowaj informację o licencji"
      }
    },
    "output": {
      "label": "Wynik",
      "cells": {
        "osmd": "SVG (domyślnie) lub Canvas w przeglądarce; SVG lub PNG na serwerze; brajlowski zapis nutowy jako tekst Unicode",
        "vexflow": "SVG, Canvas; PNG lub PDF w Node; od 5.1 eksport SVG z symbolami jako ścieżkami, który nie wymaga fontów",
        "verovio": "SVG, MIDI, MEI, Humdrum, Plaine & Easie, mapa czasu JSON",
        "alphatab": "SVG, Canvas, PNG (alphaSkia); eksportuje Guitar Pro 7+, alphaTex, MIDI i audio",
        "abcjs": "SVG, plik MIDI, WAV"
      }
    },
    "runtime": {
      "label": "Język i środowisko",
      "cells": {
        "osmd": "TypeScript i JavaScript; rysuje za pomocą poprawionej wersji VexFlow 1.2.93",
        "vexflow": "TypeScript i JavaScript, przeglądarka i Node",
        "verovio": "C++20; JavaScript przez WebAssembly; wiązania dla Python, Java, Swift i Go; wiersz poleceń",
        "alphatab": "Jeden rdzeń w TypeScript, kompilowany też do .NET oraz do Kotlin (Android)",
        "abcjs": "JavaScript"
      }
    },
    "headless": {
      "label": "Headless, na serwerze",
      "cells": {
        "osmd": "Node z jsdom: SVG albo PNG z @napi-rs/canvas",
        "vexflow": "Node z jsdom i node-canvas (PNG, PDF)",
        "verovio": "Node (WebAssembly), Python, C++, wiersz poleceń",
        "alphatab": "Node (SVG; PNG przez alphaSkia); .NET i Android przez Skia",
        "abcjs": "Nieudokumentowane; FAQ każe w aplikacjach renderowanych na serwerze uruchamiać go po stronie klienta"
      }
    },
    "tabs": {
      "label": "Tabulatura gitarowa",
      "cells": {
        "osmd": "Tak, z MusicXML",
        "vexflow": "Tak (TabStave, TabNote)",
        "verovio": "Tak: tabulatura gitarowa i lutniowa (francuska, włoska), z MEI 5.1 i z MusicXML",
        "alphatab": "Tak, to jedna z głównych funkcji: tabulatura gitarowa, basowa i perkusyjna",
        "abcjs": "Tak, generowana z nut: gitara (E A D G H E), skrzypce i mandolina (G D A E)"
      }
    },
    "jianpu": {
      "label": "Jianpu (zapis cyfrowy)",
      "cells": {
        "osmd": "Tylko w wersji dla sponsorów",
        "vexflow": "Nie znaleziono",
        "verovio": "Nie znaleziono",
        "alphatab": "Tak, za darmo (showNumbered, od 1.4)",
        "abcjs": "Nie znaleziono"
      }
    },
    "editing": {
      "label": "Edycja",
      "cells": {
        "osmd": "Nie, to renderer; kolory i widoczność można zmieniać w kodzie",
        "vexflow": "Nie: to API do rysowania; jego dokumentacja mówi, że EasyScore nie dodaje edytowalnego modelu partytury",
        "verovio": "Eksperymentalne API edytora i prototyp edytora",
        "alphatab": "Brak interfejsu do edycji; model danych zmieniasz w kodzie albo edytujesz tekst alphaTex",
        "abcjs": "Tak, jako tekst ABC: wbudowany edytor z renderowaniem na żywo; nuty można przeciągać"
      }
    },
    "maintainer": {
      "label": "Kto utrzymuje",
      "cells": {
        "osmd": "PhonicScore, firma technologii muzycznych z Wiednia; GitHub Sponsors",
        "vexflow": "Ron Yeh i Rodrigo Vilar; twórca, w 2010 roku: Mohit Muthanna Cheppudira",
        "verovio": "RISM Digital Center, infrastruktura badawcza finansowana przez Szwajcarską Narodową Fundację Nauki",
        "alphatab": "Daniel Kuschny, przeważnie samodzielnie, obok pracy na pełen etat; alphaTab nie przyjmuje płatności ani darowizn",
        "abcjs": "Paul Rosen i Gregory Dyke; GitHub Sponsors"
      }
    }
  },
  "downloads": {
    "label": "Pobrania z npm tygodniowo · gwiazdki w serwisie GitHub",
    "vexflow": "{downloads} · {stars} (vexflow/vexflow; oryginalne 0xfe/vexflow ma {original})"
  },
  "findingsH2": "Co się wyróżnia",
  "findings": [
    "Spośród tych pięciu tylko OSMD tworzy brajlowski zapis nutowy. Jest w publicznym OSMD, za darmo, od wersji 2.1.1.",
    "alphaTab rysuje jianpu i odtwarza dźwięk, obie rzeczy za darmo, a abcjs odtwarza za darmo. W OSMD jedno i drugie jest w wersji dla sponsorów.",
    "OSMD rysuje za pomocą poprawionej wersji VexFlow 1.2.93, nie za pomocą VexFlow 5. Dlaczego, wyjaśnia pierwsze pytanie poniżej.",
    "Liczba pobrań VexFlow z npm nie mówi, którą wersję VexFlow ludzie wybierają: do wersji 2.3.1 każda instalacja OSMD pobierała VexFlow 1.2.93 jako zależność, więc wiele z tych pobrań to pobrania samego OSMD. VexFlow zawsze był wewnątrz builda OSMD; od wersji 3.0 nie instaluje się już razem z nim."
  ],
  "bestFitH2": "Kiedy co wybrać",
  "bestFit": {
    "osmd": "Masz MusicXML i chcesz, żeby układ powstał automatycznie, w przeglądarce albo na serwerze, z brajlowskim zapisem nutowym, na licencji BSD-3. Odtwarzanie, jianpu i OSMD Native dla React Native, iOS i Android są w wersji dla sponsorów.",
    "vexflow": "Generujesz zapis nutowy w kodzie i chcesz samodzielnie umieścić każdy element.",
    "verovio": "Twoje źródła to MEI lub Humdrum, potrzebujesz potoków przetwarzania w języku Python lub C++ albo wydajesz edycje naukowe i edycje muzyki dawnej.",
    "alphatab": "Pracujesz z plikami Guitar Pro i tabulaturami, chcesz bezpłatnego wbudowanego odtwarzania albo jianpu lub budujesz natywne aplikacje .NET albo Android, a dopisek, o który prosi projekt, pasuje do twojej aplikacji.",
    "abcjs": "Twoja muzyka istnieje jako tekst ABC (folk, melodie tradycyjne, śpiewniki), a twoi użytkownicy ją wpisują."
  },
  "questionsH2": "Pytania",
  "questions": [
    {
      "q": "Dlaczego OSMD rysuje za pomocą poprawionej wersji VexFlow 1.2.93?",
      "a": "Nowsze wersje VexFlow rozmieszczają nuty szerzej: w naszych testach wiele partytur wygląda gorzej i zajmuje więcej miejsca. VexFlow 5 wymaga też fontu muzycznego wczytywanego w czasie działania i na razie nie daje OSMD wyraźnych korzyści, a przejście oznacza przeniesienie naszych zmian do 39 jego plików. Dlatego zostajemy przy naszej poprawionej wersji 1.2.93. <a href=\"{faq}#why-does-osmd-draw-with-a-patched-vexflow-1293\">Dłuższa odpowiedź</a>."
    },
    {
      "q": "MusicXML czy MEI?",
      "a": "Większość programów do zapisu nut eksportuje MusicXML, w tym MuseScore, Finale, Sibelius i Dorico. MEI służy głównie do edycji naukowych: jeśli masz źródła w MEI, wybierz Verovio. <a href=\"{faq}#musicxml-or-mei\">Dłuższa odpowiedź</a>."
    },
    {
      "q": "Hostowany odtwarzacz zamiast biblioteki?",
      "a": "Flat i Soundslice to usługi: osadzasz ich odtwarzacz, twoje partytury są na ich platformie, a płacisz od użytkownika. Biblioteka działa w twojej aplikacji, na twoich plikach, a jej kod możesz czytać i zmieniać. <a href=\"{faq}#a-hosted-player-instead-of-a-library\">Dłuższa odpowiedź</a>."
    },
    {
      "q": "Synchronizacja z audio i wideo?",
      "a": "Wbudowana w alphaTab. W OSMD przesuwasz kursor według zegara własnego odtwarzacza, korzystając ze znaczników czasu i tempa, które OSMD odczytuje z partytury; OSMD Extended, wersja dla sponsorów, ma własny odtwarzacz audio. <a href=\"{faq}#can-i-sync-osmd-with-my-own-audio-video-or-midi\">Dłuższa odpowiedź</a>."
    }
  ],
  "faqMore": "Więcej w {link}.",
  "faqLink": "FAQ dla programistów",
  "servicesH2": "Usługi hostowane, nie biblioteki",
  "servicesLead": "Jeśli wolisz osadzić hostowany odtwarzacz, niż dołączać bibliotekę, te firmy sprzedają hostowany odtwarzacz nut. Twoje partytury i twoi użytkownicy są wtedy na ich platformie.",
  "services": {
    "flat": "Hostowana przeglądarka i edytor do osadzenia, rozliczane według liczby unikalnych użytkowników w miesiącu; bezpłatne REST API dla partytur przechowywanych we Flat; oraz OMR, które zamienia pliki PDF i zdjęcia w MusicXML lub MIDI.",
    "soundslice": "Hostowany odtwarzacz z zapisem nutowym zsynchronizowanym z wideo, licencjonowany serwisom edukacyjnym według liczby unikalnych użytkowników w miesiącu (100 USD miesięcznie za pierwszych 200, 50 centów za każdego kolejnego, stan na 21 listopada 2026)."
  },
  "maintainersH2": "Dla opiekunów projektów: powiedz nam, gdzie się mylimy",
  "maintainers": "Jeśli utrzymujesz VexFlow, Verovio, alphaTab lub abcjs, a któraś komórka jest błędna lub nieaktualna, napisz na {email}. Poprawimy ją w ciągu tygodnia, na podstawie źródła, które nam wskażesz."
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'c857a9b45350';
