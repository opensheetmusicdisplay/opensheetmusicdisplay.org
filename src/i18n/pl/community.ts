/**
 * The community page in polski (original: src/i18n/en/community.ts). AI draft, native review
 * pending. The sentences with a number have the forms Polish needs (one, few, many), picked with
 * Intl.PluralRules (src/i18n/format.ts).
 */
import type en from '../en/community';

export default {
  "title": "Społeczność",
  "seoTitle": "Społeczność: Discord, GitHub, realizacje",
  "description": "Tu spotykają się ludzie budujący na OpenSheetMusicDisplay: Discord do pytań, GitHub do zgłoszeń i pull requestów, realizacje dla gotowych projektów i tłumaczenia strony.",
  "kicker": "Społeczność",
  "h1": "Tu spotykają się ludzie, którzy budują na OSMD.",
  "lead": "Pytanie, partytura, która renderuje się błędnie, ukończony projekt, zdanie na tej stronie, które w twoim języku brzmiałoby lepiej: oto, gdzie trafia każde z nich.",
  "contributors": {
    "one": "{count} osoba dodała kod do OSMD w serwisie GitHub.",
    "few": "{count} osoby dodały kod do OSMD w serwisie GitHub.",
    "many": "{count} osób dodało kod do OSMD w serwisie GitHub.",
    "other": "{count} osoby dodało kod do OSMD w serwisie GitHub."
  },
  "stars": {
    "one": "Repozytorium ma {count} gwiazdkę.",
    "few": "Repozytorium ma {count} gwiazdki.",
    "many": "Repozytorium ma {count} gwiazdek.",
    "other": "Repozytorium ma {count} gwiazdki."
  },
  "discord": {
    "h2": "Pytaj na serwerze Discord",
    "text": "Najszybsza droga do odpowiedzi, od nas albo od kogoś, kto w zeszłym tygodniu rozwiązał ten sam problem. Dołącz fragment MusicXML i opcje, z którymi renderujesz. Sponsorzy mają własny kanał.",
    "cta": "Dołącz do serwera Discord"
  },
  "github": {
    "h2": "Pracuj z nami w serwisie GitHub",
    "lead": "Biblioteka, jej zgłoszenia i pull requesty są w jednym publicznym repozytorium.",
    "issues": {
      "title": "Zgłoś partyturę, która renderuje się błędnie",
      "text": "Otwórz zgłoszenie (issue) z plikiem MusicXML i zrzutem ekranu. Prawdziwy plik mówi nam więcej niż jakikolwiek opis.",
      "cta": "Otwórz zgłoszenie"
    },
    "discussions": {
      "title": "Pytaj publicznie",
      "text": "W GitHub Discussions jest kategoria Q&A na pytania o użycie oraz „Show and tell” do pokazywania własnych projektów. Odpowiedzi zostają tam i następna osoba może je wyszukać.",
      "cta": "Przejdź do Discussions"
    },
    "firstIssue": {
      "title": "Napraw coś",
      "text": "Zgłoszenia z etykietą „good first issue” są małe i dobrze opisane, to dobry początek pracy z kodem. Zanim zaczniesz coś dużego, zapytaj na serwerze Discord, a wskażemy ci właściwe miejsce.",
      "cta": "Zgłoszenia „good first issue”"
    }
  },
  "showcase": {
    "h2": "Pokaż swój projekt",
    "text": "Dodaj swój projekt do realizacji: jeden plik Markdown i zrzut ekranu w pull requeście. Testujemy twój projekt i odpowiadamy w pull requeście.",
    "cta": "Jak zgłosić projekt",
    "browse": "Zobacz realizacje"
  },
  "translate": {
    "h2": "Przetłumacz tę stronę",
    "text": "Tłumaczymy tę stronę na dziewięć języków oprócz angielskiego. Tłumaczenia powstały jako szkice AI i każde wymaga sprawdzenia przez rodzimego użytkownika języka. Jeśli jeden z nich to twój język, pull request z poprawkami pomoże każdemu czytelnikowi, który nim mówi. Teksty to zwykłe pliki TypeScript, jeden folder na język, z krótkim przewodnikiem i słowniczkiem.",
    "cta": "Przeczytaj przewodnik dla tłumaczy"
  },
  "sponsor": {
    "h2": "Sponsoruj OSMD",
    "text": "Jeśli OSMD oszczędza czas twojej firmy, sponsoring opłaca jego utrzymanie. Sponsorzy dostają OSMD Extended, wersję z odtwarzaczem audio.",
    "cta": "Sponsoruj OSMD"
  },
  "newsletter": {
    "h2": "Newsletter",
    "text": "E-mail, gdy pojawi się nowe wydanie OSMD albo nowy projekt w Realizacjach. Formularz zapisu jest na dole każdej strony.",
    "cta": "Przejdź do formularza",
    "more": "Inne sposoby, by dowiedzieć się o nowych wydaniach:",
    "watch": "W serwisie GitHub: kliknij Watch przy repozytorium, wybierz Custom, a potem Releases.",
    "feed": "W czytniku kanałów: kanał z wydaniami.",
    "discord": "Na serwerze Discord, gdzie publikujemy nowości."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '71b5b2c5c5d1';
