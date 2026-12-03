---
tagline: Zagraj utwór z nut jednym palcem. Każde naciśnięcie klawisza odtwarza kolejną nutę lub akord z pliku MusicXML.
imageAlt: EasyPlay28 z przykładową partyturą, czterogłosowym chorałem Bacha „Aus meines Herzens Grunde”, wyrenderowaną przez OSMD. Zielony kursor zaznacza akord zagrany ostatnim naciśnięciem klawisza; nad partyturą są elementy sterujące plikiem, strojem, widokiem, głośnością i powiększeniem.
sourceHash: 8e29947a632f
---

## O projekcie

EasyPlay28 pozwala zagrać partyturę, nie wiedząc, gdzie leżą nuty. Wczytaj plik MusicXML albo zostaw chorał Bacha, który otwiera się na starcie, a potem naciskaj dowolny klawisz albo stukaj w partyturę: każde naciśnięcie odtwarza kolejną nutę lub akord, który brzmi, dopóki nie puścisz. Ty grasz rytm, partytura podaje wysokości dźwięków. Strzałki przesuwają do tyłu i do przodu, a w ustawieniach są strój, głośność, powiększenie, widok strony lub widok poziomy oraz skok do dowolnego taktu.

Michael Chu stworzył EasyPlay28 jako jeden z ponumerowanej serii eksperymentów EasyPlay. Kod źródłowy jest publiczny w serwisie GitHub, bez licencji. Aplikacja działa w przeglądarce.

## Jak korzysta z OSMD

OSMD renderuje partyturę, a kursor OSMD steruje grą: każde naciśnięcie klawisza przesuwa kursor do następnego akordu, odczytuje nuty pod nim i przekazuje ich wysokości do własnego generatora dźwięku EasyPlay. Strona zawiera wersję deweloperską OSMD 1.7.4.
