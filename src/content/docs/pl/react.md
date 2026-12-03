---
title: OSMD w React
navTitle: React
seoTitle: "OSMD w React: komponent partytury"
description: "Komponent React, który renderuje MusicXML przez OpenSheetMusicDisplay i sprząta przez destroy(): zmiana partytury lub strony nic nie zostawia. Testowany w StrictMode."
sourceHash: f9df6d917bb9
---

# OSMD w React

Jeden efekt robi wszystko: tworzy OSMD dla elementu, wczytuje i renderuje partyturę, a w funkcji czyszczącej niszczy instancję.

<osmd-sample name="react/ScoreView.jsx"></osmd-sample>

Używasz go jak każdego komponentu: `<ScoreView url="/scores/my-score.musicxml" />`. Gdy zmienia się `url`, React najpierw uruchamia funkcję czyszczącą, która niszczy starą instancję, a potem ponownie efekt, z nową.

## Co robi destroy()

`osmd.destroy()` jest nowością w OSMD 3.0, stworzoną z myślą o komponentach. Przerywa `load()`, które jeszcze trwa, zwalnia wczytaną partyturę, usuwa obserwator rozmiaru OSMD, wyjmuje strony i kursor OSMD z elementu i kończy instancję. Wszystko, co należy do ciebie, zostaje w elemencie. Nasze CI montuje ten komponent w StrictMode, przełącza go na drugą partyturę i odmontowuje, a potem sprawdza, czy każda utworzona instancja OSMD została zniszczona i czy na stronie nie został żaden element OSMD.

## StrictMode i catch

W trybie deweloperskim StrictMode uruchamia każdy efekt dwa razy: montowanie, czyszczenie, montowanie. Pierwsza instancja zostaje zniszczona, zanim dotrze jej plik, więc jej `load()` zostaje odrzucone z błędem `AbortError`, a `catch` przepuszcza właśnie ten błąd. Tak samo kończy się zmiana `url` w trakcie wczytywania pliku. Do OSMD 2.3.1 drugie montowanie mogło zostawić dwie partytury w tym samym elemencie; w wersji 3.0 `render()` usuwa strony, które zostawiła tam poprzednia instancja.

## Zmiana rozmiaru

Z włączoną opcją `autoResize` (domyślnie) OSMD 3.0 obserwuje szerokość elementu przez ResizeObserver i układa partyturę od nowa 200 ms po tym, jak szerokość przestała się zmieniać. Liczy się tylko szerokość, więc pasek adresu w telefonie, który się chowa i pojawia, nie powoduje ponownego rysowania partytury. `render()` wywołane, gdy element jest ukryty (niepokazywana karta, `display: none`), jest pomijane, a partytura zostaje narysowana, gdy tylko element ma szerokość.

## Next.js

Komponent używa hooków, więc w App Router jego plik potrzebuje na początku dyrektywy [`'use client'`](https://nextjs.org/docs/app/api-reference/directives/use-client). Efekty nie działają na serwerze, a import OSMD jest tam bezpieczny: OSMD sięga do DOM dopiero wtedy, gdy tworzysz instancję.

## W OSMD 2.3.1

Przed wersją 3.0 nie ma `destroy()`. W 2.3.1 najbliżej jest `dispose()`: usuwa listenery OSMD, ale zostawia rysunek w elemencie.
