---
title: "Nowa strona OSMD: bez WordPress i publiczna w serwisie GitHub"
seoTitle: "Nowa strona OSMD: publiczna na GitHub"
description: "Dlaczego odeszliśmy od WordPress i co daje nowa strona OSMD: strona publiczna na GitHub, dokumentacja OSMD 3.0, dziesięć języków i realizacje zgłaszane pull requestem."
imageAlt: "Nowa strona główna OSMD: nagłówek „Sheet music for your web app, straight from MusicXML.” obok sonatiny Clementiego, renderowanej na żywo przez OSMD."
sourceHash: e61cb3815a8d
---

OSMD ma nową stronę. Stara przez lata działała na WordPress: najstarszy wpis na tym blogu pochodzi
z marca 2016, a w lipcu 2021 strona dostała nowy wygląd.

WordPress przestał być dla nas wystarczająco szybki. Zbudowaliśmy więc nowy serwis ze statycznych
stron generowanych w Astro i przenieśliśmy do niego demo oraz 39 wpisów z bloga, pod adresy, które
znasz.

Potem poszliśmy o krok dalej i upubliczniliśmy sam serwis. Każda strona, każdy przewodnik i testy,
które je sprawdzają, są w [jednym repozytorium w serwisie GitHub](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org)
i każdy może je przeczytać. Dzięki temu łatwo się włączyć. Masz projekt zbudowany na OSMD? Pokaż go
nam: twój projekt może trafić na listę realizacji jednym pull requestem. Widzisz błąd albo
tłumaczenie, które brzmi nie tak? Wyślij poprawkę w ten sam sposób.

Oto pozostałe nowości.

## Dokumentacja napisana dla OSMD 3.0

[OSMD 3.0.0](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0)
jest w npm od 21 listopada, a [dokumentacja](/docs/) opisuje właśnie tę wersję. Zaczyna się od
pierwszej partytury, potem daje ci komponent dla React, Vue, Angular i Svelte, kursor, opcje,
transpozycję, renderowanie w Node.js bez przeglądarki oraz fragment do pliku `AGENTS.md` twojego
asystenta programowania. Tam, gdzie 2.3.1 zachowuje się inaczej, strona o tym mówi. Aktualizujesz?
[FAQ](/docs/faq/#what-changes-when-i-upgrade-from-2x-to-30) wymienia, co może wymagać zmian w twoim
kodzie.

Każdy przykład kodu w przewodnikach to plik, który nasze CI uruchamia na pakiecie
opensheetmusicdisplay prosto z npm. Wszystkie 23 testy przeszły 3 grudnia z wersją 3.0.0, a jeśli
jakieś wydanie zepsuje przykład, następny przebieg zaświeci się na czerwono.

## Partytura na żywo na stronie głównej

Strona główna pokazuje teraz samo OSMD: sonatinę Clementiego, renderowaną na żywo, którą możesz
powiększać i zamieniać na brajlowski zapis nutowy. Tuż przy przycisku „Odtwórz” odtwarzanie jest
oznaczone jako funkcja dla sponsorów: jest w OSMD Extended, wersji dla naszych sponsorów, a pakiet
npm go nie ma. Wolimy, żeby to było jasne, zanim zainstalujesz.

Cztery demo są teraz na jednej stronie, [Demo](/demos/): [demo dla sponsorów](/demos/sponsors-ts-demo/),
[demo jianpu](/demos/jianpu-demo/), [demo zapisu brajlowskiego](/demos/braille/) i
[demo publiczne](https://opensheetmusicdisplay.github.io/demo/) na GitHub Pages. Stare linki do
nich, w plikach README i wątkach na forach, nadal działają. Tak samo działa `/feed/` dla twojego
czytnika kanałów.

## OSMD na tle innych, ze źródłem w każdej komórce

Ciągle słyszymy pytanie, którą bibliotekę wybrać. Strona [OSMD na tle innych](/compare/) zestawia
OSMD z VexFlow, Verovio, alphaTab i abcjs w 13 wierszach: formaty wejściowe, układ, odtwarzanie,
brajlowski zapis nutowy, licencja, renderowanie w trybie headless, tabulatury, jianpu (zapis
cyfrowy) i inne.

Jedną z pięciu utrzymujemy sami, więc masz wszelkie powody do nieufności. Dlatego każda komórka
prowadzi do dokumentacji lub kodu samego projektu, a strona otwarcie mówi, w czym inni nas
wyprzedzają: alphaTab rysuje jianpu i odtwarza za darmo, abcjs odtwarza za darmo, a w OSMD jedno i
drugie jest w wersji dla sponsorów. Jeśli utrzymujesz jedną z pozostałych czterech bibliotek i jakaś
komórka jest błędna, napisz do nas, a poprawimy ją w ciągu tygodnia.

## Dziesięć języków, razem z dokumentacją

Strona jest dostępna po angielsku, niemiecku, hiszpańsku, portugalsku, francusku, włosku, polsku,
chińsku, japońsku i koreańsku: dokumentacja i FAQ, porównanie, demo, realizacje, strona „O nas” oraz
strony o sponsoringu, oprogramowaniu na zamówienie i społeczności. Strony prawne pozostają po
angielsku, podobnie jak większość bloga. Każde tłumaczenie zapisuje, z której wersji angielskiej
powstało, a nasze testy kończą się błędem, gdy angielski tekst się zmieni, a tłumaczenie nie.

Tłumaczenia powstały jako szkice AI. Jeśli jedno z nich jest w twoim języku i jakieś zdanie brzmi
nie tak, [strona społeczności](/community/) wyjaśnia, jak przesłać poprawkę.

## Czego jeszcze brakuje

Licencja firmowa na stronie sponsoringu nie ma jeszcze zakupu online; zanim ruszy, na prośbę
wysyłamy fakturę. A ściana sponsorów czeka na swoje pierwsze logo. Logo pojawia się tam od pakietu
Music Developer.

## Pokaż nam swój projekt

Jeśli twoja aplikacja albo strona renderuje nuty za pomocą OSMD, chętnie zobaczymy ją wśród
[realizacji](/showcase/). Dziś lista obejmuje dwanaście projektów w kategoriach: nauka, ćwiczenia i
badania. W badaniach jest na razie jeden projekt, w komponowaniu i dostępności nie ma żadnego. To
tam najbardziej czekamy na wiadomość od ciebie.

[Oto, jak dodać swój projekt](/showcase/submit/): jeden plik Markdown, zrzut ekranu i twoje logo,
wysłane jako pull request. Build sprawdza pola, a my testujemy twój projekt i odpowiadamy w pull
requeście, często z jedną czy dwiema wskazówkami z testów. Dostajesz stronę z linkiem do swojego
projektu. Nie masz konta GitHub? Napisz na support@opensheetmusicdisplay.org, a zgłosimy go za
ciebie.

Mamy nadzieję, że nowa strona ci się spodoba 🙂
