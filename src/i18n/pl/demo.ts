/**
 * The frame of the demo pages in polski (original: src/i18n/en/demo.ts). AI draft, native review
 * pending. The parameter count has the forms Polish needs (one, few, many), picked with
 * Intl.PluralRules (src/i18n/format.ts).
 */
import type en from '../en/demo';
import { forms } from '../format.ts';

export default {
  "kicker": "Demo",
  "free": "Za darmo",
  "openFullScreen": "Otwórz na pełnym ekranie",
  "getExtended": "Zdobądź OSMD Extended",
  "goodToKnow": "Dobrze wiedzieć",
  "params": {
    "h2": "Link do własnej partytury",
    "text": "Parametry w adresie tej strony trafiają do demo. Wstaw adres pliku między <code>openUrl=</code> a <code>&amp;endUrl</code>; jego serwer musi zezwalać na żądania z tej strony (CORS).",
    "all": forms({
      "one": "{count} parametr",
      "few": "Wszystkie {count} parametry",
      "many": "Wszystkich {count} parametrów",
      "other": "Wszystkie {count} parametry"
    }),
    "list": {
      "openUrl": "plik MusicXML do wczytania: jego adres, potem &endUrl",
      "zoom": "od 0.1 do 5, 1 to 100%",
      "darkMode": "tryb ciemny włączony (dowolna wartość)",
      "compactMode": "1: układ kompaktowy",
      "backendType": "svg (domyślnie) albo canvas",
      "pageFormat": "rozmiar strony, np. A4_P albo Letter_L; domyślnie Endless",
      "pageWidth": "razem z pageHeight: własny rozmiar strony",
      "pageHeight": "razem z pageWidth: własny rozmiar strony",
      "pageBackgroundColor": "kolor szesnastkowy bez znaku #",
      "singleHorizontalStaffline": "1: wszystkie takty w jednej linii",
      "horizontalScrolling": "1: przewijanie w bok",
      "measureRangeStart": "pierwszy rysowany takt",
      "measureRangeEnd": "ostatni rysowany takt",
      "embedded": "tryb osadzony, dla czterech parametrów show…Control",
      "showControls": "0: bez elementów sterujących (tryb osadzony)",
      "showZoomControl": "0: bez przycisków powiększenia (tryb osadzony)",
      "showPageFormatControl": "0: bez menu rozmiaru strony (tryb osadzony)",
      "showExportPdfControl": "0: bez przycisku PDF (tryb osadzony)",
      "showHeader": "0: bez paska tytułu",
      "showVersionHeader": "0: bez wiersza z wersją",
      "overflow": "hidden, auto, scroll albo visible: jak przewija się strona",
      "debugControls": "0: bez elementów debugowania",
      "braille": "1: na starcie widać brajlowski zapis nutowy",
      "dynamics": "1: pokaż ustawienia dynamiki odtwarzania"
    }
  },
  "controls": {
    "sample": "Przykład",
    "openFile": "Otwórz plik…",
    "zoom": "Powiększenie",
    "zoomOut": "Pomniejsz",
    "zoomIn": "Powiększ",
    "staffNotation": "Zapis na pięciolinii",
    "darkScore": "Ciemna partytura",
    "playback": "Odtwarzanie",
    "loading": "Ładowanie demo…",
    "noscript": "Demo wymaga języka JavaScript, który jest wyłączony w tej przeglądarce. Po jego włączeniu demo działa też na osobnej stronie:",
    "cursor": {
      "summary": "Kursor",
      "show": "Pokaż",
      "hide": "Ukryj",
      "previous": "Wstecz",
      "next": "Dalej",
      "reset": "Resetuj",
      "follow": "Podążaj za kursorem",
      "incremental": "Renderowanie przyrostowe (wczytywanie przy przewijaniu)",
      "hint": "Gdy partytura ma fokus, strzałki w lewo i w prawo przesuwają kursor."
    },
    "page": {
      "summary": "Strona i eksport",
      "size": "Rozmiar strony",
      "pdf": "Utwórz PDF",
      "wav": "Eksportuj WAV",
      "mp3": "Eksportuj MP3"
    },
    "pageSizes": {
      "endless": "Ciągła",
      "a3p": "A3 pionowo",
      "a3l": "A3 poziomo",
      "a4p": "A4 pionowo",
      "a4l": "A4 poziomo",
      "a5p": "A5 pionowo",
      "a5l": "A5 poziomo",
      "letterP": "Letter pionowo",
      "letterL": "Letter poziomo"
    },
    "transpose": {
      "summary": "Transpozycja",
      "semitones": "Półtony",
      "button": "Transponuj",
      "interval": "Zachowaj pisownię nut (transpozycja o interwał)"
    },
    "countIn": {
      "summary": "Odliczanie",
      "before": "Odliczanie przed odtwarzaniem",
      "metronome": "Głośność metronomu",
      "cursor": "Pokazuj kursor pozycji odtwarzania podczas odliczania"
    },
    "dynamics": {
      "summary": "Dynamika (odtwarzanie)",
      "play": "Odtwarzaj dynamikę z XML",
      "perNote": "Preferuj dynamikę poszczególnych nut",
      "normalize": "Normalizuj dynamikę",
      "perceptual": "Dynamika percepcyjna (dB)"
    },
    "loop": {
      "summary": "Pętla odtwarzania",
      "measures": "Takty",
      "from": "Od",
      "to": "do",
      "times": "Powtórzenia",
      "pause": "Pauza (s)",
      "ramp": "Narastanie tempa (BPM)",
      "start": "Początek",
      "end": "Koniec",
      "step": "Krok",
      "set": "Ustaw pętlę",
      "clear": "Usuń pętlę",
      "countIn": "Odliczanie przed każdym powtórzeniem",
      "alternate": "Przy każdym powtórzeniu na przemian włączaj i wyłączaj dynamikę z XML"
    },
    "annotations": {
      "summary": "Adnotacje (wczesny dostęp)",
      "start": "Tryb adnotacji",
      "stop": "Zakończ adnotacje"
    },
    "braille": {
      "summary": "Brajlowski zapis nutowy",
      "show": "Pokaż brajlowski zapis nutowy (pod partyturą)",
      "printed": "Pokaż partyturę drukowaną (nad brajlem)",
      "lyrics": "Tekst utworu w brajlu",
      "facsimile": "Tryb faksymile",
      "barOverBar": "Takt nad taktem (instrumenty klawiszowe)",
      "ensemble": "Zespół (skróty nazw instrumentów)"
    },
    "debug": {
      "summary": "Debugowanie",
      "boxes": "Ramki ograniczające",
      "rerender": "Renderuj ponownie",
      "clear": "Wyczyść"
    },
    "boxes": {
      "none": "Brak",
      "all": "Wszystkie",
      "VexFlowMeasure": "Takty",
      "VexFlowGraphicalNote": "Nuty graficzne",
      "VexFlowVoiceEntry": "Wpisy głosów",
      "VexFlowStaffEntry": "Wpisy pięciolinii",
      "GraphicalLabel": "Etykiety",
      "VexFlowStaffLine": "Pięciolinie",
      "SystemLine": "Linie systemów",
      "StaffLineActivitySymbol": "Symbole aktywności",
      "VexFlowContinuousDynamicExpression": "Oznaczenia dynamiki"
    }
  },
  "client": {
    "score": "Partytura: strzałki w lewo i w prawo przesuwają kursor",
    "braille": "Brajlowski zapis nutowy",
    "volume": "Głośność",
    "play": "Odtwórz",
    "pause": "Pauza",
    "mute": "Wycisz {name}",
    "muteButton": "Wycisz",
    "colour": "Kolor",
    "layers": "Warstwy",
    "unfinished": "Demo nie wczytało się do końca. Odśwież stronę albo otwórz ją na pełnym ekranie.",
    "failed": "Nie udało się wczytać demo. Odśwież stronę albo otwórz ją na pełnym ekranie."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '11b4536d6b76';
