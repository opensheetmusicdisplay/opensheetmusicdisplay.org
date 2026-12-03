---
tagline: Odtwarzacz webowy do badań nad muzyką, który umieszcza nagrania, MIDI, nuty i wyniki analiz na jednej wspólnej, wyrównanej osi czasu.
imageAlt: trackswitch z nagraniem pieśni Schuberta „Gefrorne Tränen”. Partytura na głos i fortepian jest wyrenderowana przez OSMD, z pierwszym taktem podświetlonym na pomarańczowo, nad wykresem fali dźwiękowej nagrania.
sourceHash: 7d8da7e4f148
---

## O projekcie

trackswitch to odtwarzacz audio dla przeglądarki, zbudowany do prezentowania wyników badań nad muzyką. Wczytuje powiązane wersje utworu (nagrania audio, MIDI, nuty, wyniki analiz) i pozwala słuchaczom przełączać się między nimi bez zatrzymywania odtwarzania. Nagrania o różnych osiach czasu można wyrównać, więc przewinięcie jednego przenosi każdy inny widok w odpowiadające mu miejsce.

Projekt pochodzi z AudioLabs Erlangen, a po raz pierwszy zaprezentowano go na konferencji Web Audio Conference w Londynie w 2017 roku. Kod jest na licencji MIT i jest dostępny w npm jako `trackswitch`, a strona projektu ma Player Builder, który składa odtwarzacz z twoich własnych plików.

## Jak korzysta z OSMD

Widok nut renderuje partyturę MusicXML za pomocą OSMD. Podczas odtwarzania kursor OSMD podświetla bieżący takt, a partytura przewija się razem z nagraniem; kliknięcie taktu przenosi odtwarzanie do tego fragmentu. Zrzut ekranu pochodzi z samouczka projektu „Score Following”, z wykonaniem ze zbioru Schubert Winterreise Dataset.
