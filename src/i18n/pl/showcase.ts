/**
 * The showcase index and the category labels on showcase cards in polski (original:
 * src/i18n/en/showcase.ts). AI draft, native review pending. The entries stay English.
 */
import type en from '../en/showcase';

export default {
  "title": "Zbudowane na OSMD",
  "seoTitle": "Zbudowane na OSMD: aplikacje i strony",
  "description": "Aplikacje do nauki muzyki, narzędzia do ćwiczeń i inne projekty, które wyświetlają nuty z MusicXML za pomocą OpenSheetMusicDisplay (OSMD). Dodaj swój przez pull request.",
  "kicker": "Realizacje",
  "h1": "Zbudowane na OSMD.",
  "lead": "Aplikacje i strony, które wyświetlają nuty za pomocą OSMD. Każdy projekt ma tu własną stronę: co robi i z których części OSMD korzysta. Projekty, które sponsorują OSMD, mają odznakę i są pierwsze w swojej kategorii.",
  "categories": {
    "learning": "Nauka",
    "practice": "Ćwiczenia",
    "publishing": "Wydawanie nut",
    "composition": "Komponowanie",
    "research": "Badania",
    "accessibility": "Dostępność",
    "tools": "Narzędzia"
  },
  "add": {
    "h2": "Dodaj swój projekt przez pull request.",
    "text": "Jeden plik Markdown i zrzut ekranu w repozytorium tej strony. Build sprawdza pola, a my testujemy twój projekt i odpowiadamy w pull requeście, często z jedną czy dwiema wskazówkami z testów.",
    "steps": [
      "Skopiuj plik szablonu z folderu showcase w repozytorium strony.",
      "Wypełnij go i dodaj zrzut ekranu, na którym widać nuty wyrenderowane przez OSMD.",
      "Otwórz pull request. Nie masz konta GitHub? Napisz do nas, a zgłosimy go za ciebie."
    ],
    "cta": "Jak zgłosić projekt",
    "repo": "Repozytorium strony"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'fe711d334306';
