---
title: OSMD w Svelte
navTitle: Svelte
seoTitle: "OSMD w Svelte 5: komponent partytury"
description: Komponent Svelte 5, który renderuje MusicXML za pomocą OpenSheetMusicDisplay w $effect i sprząta po sobie przez destroy(), gdy zmienia się partytura lub komponent znika.
sourceHash: 5b5d673f0573
---

# OSMD w Svelte

`$effect` ze Svelte 5 dobrze pasuje do OSMD: utwórz OSMD dla elementu, wczytaj i wyrenderuj partyturę, a potem zwróć funkcję, która niszczy instancję.

<osmd-sample name="svelte/ScoreView.svelte"></osmd-sample>

Używasz go jak każdego komponentu: `<ScoreView url="/scores/my-score.musicxml" />`.

[`$effect`](https://svelte.dev/docs/svelte/$effect) działa, gdy komponent jest już na stronie, więc `container` jest wtedy powiązany. Uruchamia się ponownie, gdy zmienia się `url`, a zwrócona funkcja działa przed tym i wtedy, gdy komponent jest niszczony. Efekty nie działają podczas renderowania po stronie serwera, więc w SvelteKit OSMD działa tylko w przeglądarce.

## Co robi destroy()

`osmd.destroy()` jest nowością w OSMD 3.0. Przerywa `load()`, które jeszcze trwa, zwalnia wczytaną partyturę, usuwa obserwator rozmiaru OSMD, wyjmuje strony i kursor OSMD z elementu i kończy instancję. Nasze CI kompiluje ten komponent własnym kompilatorem Svelte, pokazuje partyturę, przełącza na drugą i odmontowuje komponent, a potem sprawdza, czy każda utworzona instancja OSMD została zniszczona i czy na stronie nie został żaden element OSMD.

Zmiana `url` w trakcie wczytywania pliku niszczy tę instancję, zanim plik dotrze: jej `load()` zostaje odrzucone z błędem `AbortError`, który `catch` przepuszcza.

## Zmiana rozmiaru

Z włączoną opcją `autoResize` (domyślnie) OSMD 3.0 obserwuje szerokość elementu przez ResizeObserver i układa partyturę od nowa 200 ms po tym, jak szerokość przestała się zmieniać. Zmiany wysokości, na przykład pasek adresu w telefonie, który się chowa i pojawia, nie powodują ponownego rysowania partytury. `render()` wywołane, gdy element jest ukryty (niepokazywana karta, `display: none`), jest pomijane, a partytura zostaje narysowana, gdy tylko element ma szerokość.

## W OSMD 2.3.1

Przed wersją 3.0 nie ma `destroy()`. W 2.3.1 najbliżej jest `dispose()`: usuwa listenery OSMD, ale zostawia rysunek w elemencie.
