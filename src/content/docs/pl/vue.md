---
title: OSMD w Vue
navTitle: Vue
seoTitle: "OSMD w Vue 3: komponent partytury"
description: Jednoplikowy komponent Vue 3, który renderuje MusicXML przez OpenSheetMusicDisplay i sprząta przez destroy(), gdy zmienia się partytura lub komponent jest odmontowany.
sourceHash: bd0dced2f950
---

# OSMD w Vue

Jeden `watchEffect` obejmuje całe życie partytury: tworzy OSMD dla elementu, wczytuje i renderuje partyturę, a w funkcji czyszczącej niszczy instancję.

<osmd-sample name="vue/ScoreView.vue"></osmd-sample>

Używasz go jak każdego komponentu: `<ScoreView url="/scores/my-score.musicxml" />`.

Z `flush: 'post'` efekt działa dopiero wtedy, gdy Vue umieści element komponentu na stronie. Uruchamia się ponownie, gdy zmienia się `props.url`, a Vue wywołuje funkcję czyszczącą przed tym i jeszcze raz, gdy komponent jest odmontowywany. [`useTemplateRef`](https://vuejs.org/api/composition-api-helpers.html#usetemplateref) wymaga Vue 3.5 lub nowszego.

Trzymaj instancję w zwykłej zmiennej, jak powyżej. Jeśli potrzebuje jej inny kod w komponencie, umieść ją w [`shallowRef`](https://vuejs.org/api/reactivity-advanced.html#shallowref), a nie w `ref`: `ref` uczyniłby cały obiekt partytury głęboko reaktywnym.

## Co robi destroy()

`osmd.destroy()` jest nowością w OSMD 3.0. Przerywa `load()`, które jeszcze trwa, zwalnia wczytaną partyturę, usuwa obserwator rozmiaru OSMD, wyjmuje strony i kursor OSMD z elementu i kończy instancję. Nasze CI kompiluje ten komponent własnym kompilatorem Vue, pokazuje partyturę, przełącza na drugą i odmontowuje komponent, a potem sprawdza, czy każda utworzona instancja OSMD została zniszczona i czy na stronie nie został żaden element OSMD.

Zmiana `url` w trakcie wczytywania pliku niszczy tę instancję, zanim plik dotrze: jej `load()` zostaje odrzucone z błędem `AbortError`, który `catch` przepuszcza.

## Zmiana rozmiaru

Z włączoną opcją `autoResize` (domyślnie) OSMD 3.0 obserwuje szerokość elementu przez ResizeObserver i układa partyturę od nowa 200 ms po tym, jak szerokość przestała się zmieniać. Zmiany wysokości, na przykład pasek adresu w telefonie, który się chowa i pojawia, nie powodują ponownego rysowania partytury. `render()` wywołane, gdy element jest ukryty (wyłączony `v-show`, niepokazywana karta), jest pomijane, a partytura zostaje narysowana, gdy tylko element ma szerokość.

## W OSMD 2.3.1

Przed wersją 3.0 nie ma `destroy()`. W 2.3.1 najbliżej jest `dispose()`: usuwa listenery OSMD, ale zostawia rysunek w elemencie.
