---
tagline: "Ćwicz grę na fortepianie w przeglądarce: aplikacja czeka na właściwą nutę. Nuty na pięciolinii lub spadające, klawiatura MIDI lub ekranowa."
imageAlt: Widok „Notes” w NoteCascade z początkowym tematem Für Elise w jednej linii, zagranymi nutami na zielono, czerwonym kursorem na dwóch następnych nutach i klawiaturą fortepianu poniżej, która pokazuje, które klawisze nacisnąć.
sourceHash: d887e39248d7
---

## O projekcie

NoteCascade to aplikacja do ćwiczenia gry na fortepianie, która działa w przeglądarce. Otwierasz utwór z jej biblioteki albo własny plik MIDI lub MusicXML, a aplikacja czeka, aż naciśniesz właściwy klawisz. Możesz ćwiczyć jedną rękę, powtarzać wybrane takty, zmieniać tempo albo grać z metronomem, który zaznacza nuty zagrane za wcześnie lub za późno oraz pominięte.

Każdy utwór ma dwa widoki: nuty na pięciolinii oraz, dla osób, które jeszcze nie czytają nut, nuty spadające na klawiaturę. Aplikacja działa z klawiaturą MIDI w Chrome lub Edge, z klawiszami na ekranie albo z literami na klawiaturze komputera.

Biblioteka oraz własne pliki MIDI i MusicXML są za darmo i otwierają się bez zakładania konta. Odczytywanie nut ze zdjęć i stron PDF wymaga konta i zużywa kredyty.

## Jak korzysta z OSMD

OSMD rysuje nuty, gdy grasz. NoteCascade zapisuje każdy utwór jako MusicXML, OSMD renderuje go jako stronę albo jako jedną poziomą linię, a kursor OSMD stoi na nutach, które trzeba zagrać jako następne. Zagrane nuty zmieniają kolor poprzez nuty graficzne.

Podczas wczytywania utworu aplikacja raz przeprowadza kursor OSMD przez partyturę i zapamiętuje, gdzie narysowana jest każda nuta. Przy włączonym metronomie linia przesuwa się pod nieruchomym znacznikiem, a NoteCascade przesuwa wyrenderowane nuty tak, aby równym odcinkom czasu odpowiadała równa szerokość.

## Praca z OSMD

Kursor i jego iterator dały nam wszystko, co było potrzebne, aby powiązać narysowane nuty z nutami utworu. Opcja rozmieszczania nut proporcjonalnie do czasu pomogłaby aplikacjom, w których nuty przewijają się według zegara.
