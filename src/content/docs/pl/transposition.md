---
title: Transpozycja
navTitle: Transpozycja
seoTitle: "Transpozycja MusicXML w przeglądarce"
description: Transponuj nuty za pomocą OpenSheetMusicDisplay o półtony, całą partyturę albo jeden instrument, z kalkulatorem interwałów, który zapisuje nuty zgodnie z nową tonacją.
sourceHash: 705c0ab87c5a
---

# Transpozycja

OSMD transponuje wczytaną partyturę o podaną liczbę półtonów. Najpierw potrzebuje kalkulatora transpozycji; bez niego `Transpose` nic nie robi. Zaczynając od wyrenderowanej partytury (zobacz [Pierwsze kroki](/docs/)):

<osmd-sample name="transposition/transpose.js"></osmd-sample>

`render()` stosuje zmianę: nie trzeba ponownie wczytywać partytury ani wywoływać `updateGraphic()`. Liczby ujemne transponują w dół.

`IntervalTransposeCalculator` ([pull request 1770](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1770)) transponuje o interwał, więc nuty są zapisane zgodnie z nową tonacją: ais w C-dur staje się gis w B-dur, a nie as. Starszy `TransposeCalculator` nadal jest dostępny. Oba są częścią publicznego OSMD, na jego licencji BSD-3.

## Jeden instrument

<osmd-sample name="transposition/instrument.js"></osmd-sample>

`Transpose` instrumentu dodaje się do transpozycji partytury: po 3 półtonach w górę powyżej i tych 2 w dół pierwsza nuta gamy, c, jest rysowana jako des. Używaj tego dla jednej partii większej partytury, na przykład dla klarnetu in B, zapisywanego o cały ton wyżej, niż brzmi (`Transpose = 2`).

## Kilka partytur na jednej stronie

W OSMD 3.0 każda instancja ma własny kalkulator ([pull request 2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)). Do wersji 2.3.1 kalkulator był wspólny dla wszystkich instancji OSMD na stronie: ustawienie go dla jednej partytury ustawiało go też dla pozostałych.
