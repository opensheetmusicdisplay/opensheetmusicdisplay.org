---
title: Kursor
navTitle: Kursor
seoTitle: "Kursor OSMD: przejdź przez partyturę"
description: Pokaż kursor OpenSheetMusicDisplay, przesuwaj go nuta po nucie, odczytuj nuty pod nim i przejdź całą partyturę, z nazwami dźwięków, których oczekuje twoja aplikacja.
sourceHash: 1fecd109ad90
---

# Kursor

Kursor zaznacza pozycję w partyturze: jeden moment w czasie (timestamp), ze wszystkimi nutami i pauzami, które zaczynają się w nim w dowolnej partii. To właśnie jego przesuwa aplikacja do ćwiczeń, gdy ktoś gra, i to za nim podąża odtwarzacz. Zacznij od wyrenderowanej partytury (zobacz [Pierwsze kroki](/docs/)):

<osmd-sample name="cursor/cursor.js"></osmd-sample>

`show()` rysuje kursor na jego pozycji, `next()` i `previous()` przesuwają go o jeden moment, `reset()` cofa go na początek, a `hide()` usuwa go ze strony. `NotesUnderCursor()` zwraca nuty na bieżącej pozycji, łącznie z pauzami, które odróżnisz za pomocą `isRest()`.

OSMD numeruje oktawy o trzy niżej niż notacja naukowa (scientific pitch notation): środkowe C to oktawa 1. `Pitch.ToStringShort(3)` dodaje te 3, więc dostajesz nazwy, których używa większość innych programów, `C4` dla środkowego C.

## Przejście przez całą partyturę

<osmd-sample name="cursor/walk.js"></osmd-sample>

`cursor.Iterator` wie, gdzie jest kursor: `EndReached` po ostatnim momencie, `CurrentMeasureIndex` liczony od 0. Dla gamy C-dur w dwóch taktach skrypt wypisuje od `1 C4` do `2 C5`.

## Przewijanie za kursorem

Opcja `followCursor` przewija stronę przy każdym ruchu tak, by kursor był na środku widoku, także wtedy, gdy wciąż jest widoczny. Na stronie, którą ludzie przewijają sami, gdy kursor się porusza (odtwarzacz, widok do ćwiczeń w telefonie), ściąga to stronę z powrotem przy każdej nucie. Tam zostaw ją wyłączoną i przewijaj stronę we własnym kodzie dopiero wtedy, gdy kursor wychodzi poza widok: `osmd.cursor.cursorElement` to element obrazka kursora, który zmierzysz za pomocą `getBoundingClientRect()`.

## Więcej niż jeden kursor

Opcja `cursorsOptions` przyjmuje listę, jeden wpis na kursor, każdy z polem `type` (0: nuty, 1: cienka linia na lewo od nich, 3: cały takt i inne), `color`, `alpha` oraz informacją, czy `followCursor` za nim podąża. `osmd.cursors` przechowuje je wszystkie; `osmd.cursor` to pierwszy z nich.
