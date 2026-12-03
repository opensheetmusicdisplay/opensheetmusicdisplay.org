---
title: Opcje
navTitle: Opcje
seoTitle: "Opcje OSMD: układ, strony, hooki"
description: Ustaw opcje OpenSheetMusicDisplay przy tworzeniu instancji albo później przez setOptions(), od formatów stron i zwartego układu po tryb ciemny i hook onRender z OSMD 3.0.
sourceHash: 7697486dd0ac
---

# Opcje

Drugi argument konstruktora przyjmuje opcje. Większość z nich zmienia sposób, w jaki partytura jest układana i rysowana:

<osmd-sample name="options/options.js"></osmd-sample>

`drawingParameters` wybiera gotowy zestaw: `default`, `compact`, `compacttight` (compact z mniejszymi marginesami) i kilka innych. `pageFormat` przyjmuje `A3_P`, `A4_P`, `A5_P`, `A6_P` i `Letter_P`, każdy także z `_L` dla orientacji poziomej; wartość domyślna, `Endless`, to jedna strona tak długa jak muzyka. Z backendem SVG każda strona to jeden element `<svg>`.

Pełna lista to `IOSMDOptions` w [dokumentacji API](https://opensheetmusicdisplay.github.io/classdoc/interfaces/IOSMDOptions.html), każda opcja z wartością domyślną.

## Zmiana opcji później

<osmd-sample name="options/set-options.js"></osmd-sample>

`setOptions()` przyjmuje ten sam obiekt co konstruktor i zmienia tylko to, co mu przekażesz; następne `render()` pokazuje zmianę. Kilka opcji działa tylko wtedy, gdy ustawisz je przed `load()`, wśród nich `renderSingleHorizontalStaffline` (cała partytura w jednej linii) i domyślny kolor główek nut: mówią o tym ich opisy w dokumentacji API.

## Coś do zrobienia po każdym renderowaniu

<osmd-sample name="options/on-render.js"></osmd-sample>

Renderowanie zastępuje elementy SVG, więc dodane przez ciebie kolory i listenery zdarzeń potem znikają. Po własnym wywołaniu `render()` wiesz, kiedy to następuje, ale OSMD renderuje też samo: z `autoResize`, gdy zmienia się szerokość, i wtedy, gdy rysuje partyturę porcjami. `onRender`, nowość w OSMD 3.0, działa po każdym z tych renderowań. Dostaje `{ incremental, done }`: czy narysowano kolejną porcję, i czy cała partytura jest już narysowana.

## Reguły składu nut

Dla dokładniejszej kontroli `osmd.EngravingRules` przechowuje liczby, których używa układ, na przykład `PageLeftMargin`, w jednostkach OSMD (10 pikseli przy powiększeniu 1). OSMD 3.0 usunęło 64 reguły, które nic nie zmieniały ([pull request 2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)): jeśli twój kod ustawia którąś z nich, TypeScript powie ci o tym po aktualizacji.
