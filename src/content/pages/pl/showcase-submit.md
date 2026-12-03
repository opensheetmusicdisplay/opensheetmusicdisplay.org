---
title: Dodaj swój projekt do realizacji
seoTitle: "Dodaj swój projekt do realizacji OSMD"
description: Jak jednym pull requestem dodać aplikację, stronę albo projekt badawczy do realizacji OpenSheetMusicDisplay, co sprawdzamy i co dostajesz w zamian.
sourceHash: f3b1f6b62006
---

# Dodaj swój projekt

Realizacje są w repozytorium tej strony w serwisie GitHub. Twój wpis to jeden plik Markdown, zrzut ekranu i twoje logo, wysłane jako pull request. Czytamy go, testujemy twój projekt i odpowiadamy w pull requeście.

## Czego potrzebujesz

- Projektu, który **działa i jest publiczny**: strony internetowej, aplikacji w sklepie albo repozytorium, które inni mogą uruchomić.
- **OSMD widocznego w działaniu**: zrzutu ekranu z nutami OSMD na ekranie, o szerokości co najmniej 1000 px. Trafi na stronę twojego projektu.
- **Twojego logo**, do karty w realizacjach i na stronie głównej: SVG albo PNG o wysokości co najmniej 192 px, czytelnego na białym tle. Bez logo karta pokazuje tylko nazwę i opis projektu.
- Konta GitHub. Nie masz konta? Napisz na [support@opensheetmusicdisplay.org](mailto:support@opensheetmusicdisplay.org), a dodamy projekt za ciebie.

## Trzy kroki

1. W repozytorium skopiuj `src/content/showcase/_template.md` do `src/content/showcase/your-project.md` (małe litery, łączniki).
2. Wypełnij pola, napisz kilka akapitów, a zrzut ekranu i logo umieść w `src/assets/showcase/`.
3. Otwórz pull request. Build sprawdza każde pole i rozmiar obrazu; czerwony wynik testu powie ci, co poprawić.

Wszystko to zrobisz w przeglądarce: przycisk „Add file” w serwisie GitHub tworzy plik w twoim własnym forku i proponuje otwarcie pull requesta.

## Co sprawdzamy

- Czy projekt działa i korzysta z OSMD tak, jak mówi wpis.
- Czy tekst opisuje projekt, a nie jest reklamą, i czy nie twierdzi o OSMD niczego, czego nie potwierdza kod.
- Czy wpis da się zrozumieć bez logowania.

## Co dostajesz

- Stronę pod adresem `opensheetmusicdisplay.org/showcase/your-project/` z linkiem do twojego projektu.
- Krótką recenzję od zespołu OSMD: wskazówki dotyczące opcji układu, wydajności albo dostępności, które zauważyliśmy podczas testów.
- Wpis o twoim projekcie na naszych kanałach, jeśli chcesz.

Projekty, które sponsorują OSMD, mają odznakę Sponsor i są pierwsze w swojej kategorii. Sprawdzamy linki; projekt, który przestaje działać, znika z realizacji.
