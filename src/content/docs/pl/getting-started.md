---
title: Pierwsze kroki z OSMD
navTitle: Pierwsze kroki
seoTitle: "Pierwsze kroki: MusicXML w JavaScript"
description: Zainstaluj OpenSheetMusicDisplay z npm, wczytaj plik MusicXML i wyrenderuj go jako nuty w przeglądarce, z bundlerem lub bez. Każdy blok kodu tutaj działa w naszym CI.
sourceHash: 03cba66ce99d
---

# Pierwsze kroki

OSMD czyta plik MusicXML i rysuje go jako nuty w elemencie twojej strony, w formacie SVG. Zainstaluj, wskaż element, wczytaj i wyrenderuj: tylko tyle potrzeba do pierwszej partytury.

## Instalacja

<osmd-sample name="getting-started/install.sh"></osmd-sample>

## Twoja pierwsza partytura

Strona potrzebuje elementu, w którym OSMD będzie rysować. Z bundlerem takim jak Vite:

<osmd-sample name="getting-started/index.html"></osmd-sample>

Potem wczytaj plik MusicXML i wyrenderuj go:

<osmd-sample name="getting-started/score.js"></osmd-sample>

`load()` przyjmuje adres URL, tekst MusicXML, dokument XML albo `Blob`, z plików `.musicxml`, `.xml` lub skompresowanych `.mxl`. Gdy pliku nie da się odczytać, jego promise zostaje odrzucony z błędem, który podaje przyczynę. Wczytuj plik z serwera WWW: większość przeglądarek nie pozwala stronie otwartej jako `file://` pobierać innych plików.

`render()` układa partyturę na szerokość jej elementu. Z opcją `autoResize`, domyślnie włączoną, OSMD układa ją od nowa, gdy ta szerokość się zmienia. W OSMD 3.0 obserwuje sam element, więc liczy się też otwierany panel boczny albo pokazywana karta; do wersji 2.3.1 nasłuchiwało zmian rozmiaru okna.

## Bez bundlera

Pakiet zawiera też build dla przeglądarki, `build/opensheetmusicdisplay.min.js`, który definiuje `window.opensheetmusicdisplay`:

<osmd-sample name="getting-started/no-bundler.html"></osmd-sample>

Na stronie, na której ludzie polegają, przypnij wersję w adresie (`opensheetmusicdisplay@{osmd.latest}`) albo serwuj plik z własnego serwera.

## Powiększenie

<osmd-sample name="getting-started/zoom.js"></osmd-sample>

`Zoom` z wielkim Z skaluje nuty, a `render()` układa partyturę od nowa: przy 0.8 w każdej linii mieści się 1,25 raza więcej muzyki, więc dostajesz więcej taktów w linii, a nie mniejszy obrazek. W wersji 3.0 powiększenie zostaje, gdy wczytujesz inną partyturę; do wersji 2.3.1 `load()` przywracało je do 1.

## Co dalej

- Komponent partytury dla [React](/docs/react/), [Vue](/docs/vue/), [Angular](/docs/angular/) albo [Svelte](/docs/svelte/).
- [Kursor](/docs/cursor/), [opcje](/docs/options/), [transpozycja](/docs/transposition/) i [renderowanie w Node.js](/docs/node/) bez przeglądarki.
- [Dokumentacja API](https://opensheetmusicdisplay.github.io/classdoc/), generowana z kodu źródłowego OSMD.
- [Pytania programistów](/docs/faq/): szybkość, wersja VexFlow, czego OSMD jeszcze nie renderuje.
- Coś nie działa? Zapytaj na serwerze [Discord](https://discord.gg/Vmj8qSuWau) albo [otwórz zgłoszenie](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) z dołączonym plikiem MusicXML.
