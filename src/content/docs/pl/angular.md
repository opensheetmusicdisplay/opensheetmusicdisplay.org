---
title: OSMD w Angular
navTitle: Angular
seoTitle: "OSMD w Angular: komponent partytury"
description: Samodzielny komponent Angular z wejściem signal, który renderuje MusicXML przez OpenSheetMusicDisplay i wywołuje destroy(), gdy zmienia się partytura lub komponent znika.
sourceHash: c236eb80a193
---

# OSMD w Angular

Samodzielny (standalone) komponent z wejściem typu signal. `afterRenderEffect` tworzy OSMD, gdy tylko istnieje widok, wczytuje i renderuje partyturę, a w swojej funkcji czyszczącej niszczy instancję.

<osmd-sample name="angular/score-view.component.ts"></osmd-sample>

Dodaj `ScoreView` do `imports` komponentu, który go używa, a potem: `<score-view url="/scores/my-score.musicxml" />`.

[`afterRenderEffect`](https://angular.dev/api/core/afterRenderEffect) działa po tym, jak Angular wyrenderuje widok, więc element `#container` już istnieje. Uruchamia się ponownie, gdy zmienia się `url()`; funkcja przekazana do `onCleanup` działa przed tym i wtedy, gdy komponent jest niszczony. Efekty po renderowaniu nie działają podczas renderowania po stronie serwera, więc OSMD działa tylko w przeglądarce.

## Co robi destroy()

`osmd.destroy()` jest nowością w OSMD 3.0. Przerywa `load()`, które jeszcze trwa, zwalnia wczytaną partyturę, usuwa obserwator rozmiaru OSMD, wyjmuje strony i kursor OSMD z elementu i kończy instancję. Nasze CI kompiluje ten komponent z wyprzedzeniem (AOT) własnym kompilatorem Angular, w trybie strict i ze ścisłym sprawdzaniem szablonów, potem pokazuje partyturę, przełącza na drugą i niszczy komponent, a na koniec sprawdza, czy każda utworzona instancja OSMD została zniszczona i czy na stronie nie został żaden element OSMD.

Zmiana `url` w trakcie wczytywania pliku niszczy tę instancję, zanim plik dotrze: jej `load()` zostaje odrzucone z błędem `AbortError`, który `catch` przepuszcza.

## Zmiana rozmiaru

Z włączoną opcją `autoResize` (domyślnie) OSMD 3.0 obserwuje szerokość elementu przez ResizeObserver i układa partyturę od nowa 200 ms po tym, jak szerokość przestała się zmieniać. Zmiany wysokości, na przykład pasek adresu w telefonie, który się chowa i pojawia, nie powodują ponownego rysowania partytury. `render()` wywołane, gdy element jest ukryty (niepokazywana karta, `display: none`), jest pomijane, a partytura zostaje narysowana, gdy tylko element ma szerokość.

## W OSMD 2.3.1

Przed wersją 3.0 nie ma `destroy()`. W 2.3.1 najbliżej jest `dispose()`: usuwa listenery OSMD, ale zostawia rysunek w elemencie.
