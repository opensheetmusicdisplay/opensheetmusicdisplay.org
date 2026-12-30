---
title: Pytania programistów o OSMD
seoTitle: "FAQ OSMD: szybkość, VexFlow, React"
description: "Jak szybko renderuje OSMD, dlaczego rysuje z poprawioną wersją VexFlow 1.2.93, czego jeszcze nie robi, pliki od użytkowników, React i Vue, transpozycja, zoom, audio."
sourceHash: 1d71420a7ba8
---

# Pytania programistów

Odpowiada zespół, który utrzymuje OSMD. Napisane dla OSMD 3.0 i sprawdzone z wydaną wersją 3.0.0 21 listopada 2026; tam, gdzie 2.x zachowuje się inaczej, odpowiedź o tym mówi. Brakuje jakiegoś pytania? Zadaj je na serwerze [Discord](https://discord.gg/Vmj8qSuWau).

## Jak szybko renderuje OSMD?

<!-- speed-table:start (measured with benchmarks/run.mjs; the rows come from `node run.mjs --summary <results file> --html`) -->

Zmierzone 21 listopada 2026 z OSMD 3.0.0 z npm, w przeglądarce Google Chrome 158 (headless) na MacBooku Pro z Apple M3 Pro (12 rdzeni, 36 GB, macOS 27, zasilanie z sieci). Strony A4 w pionie o szerokości 1000 px. Wczytanie to `load()` z już pobranym plikiem, renderowanie to `render()`. Pięć świeżych sesji przeglądarki, każda z dwiema rundami rozgrzewkowymi, a potem dziesięcioma mierzonymi rundami każdej partytury: każda komórka to mediana z tych 50 przebiegów w milisekundach, w nawiasie najszybszy i najwolniejszy przebieg.

<!-- An HTML table, not Markdown: on a phone it scrolls inside itself, and tabindex lets a keyboard scroll it. -->
<table tabindex="0">
<caption class="sr-only">Czasy wczytania i renderowania czterech partytur, OSMD 3.0.0, Chrome 158 na Apple M3 Pro, zmierzone 21 listopada 2026</caption>
<thead>
<tr><th>Partytura</th><th align="right">Takty</th><th align="right">Strony</th><th align="right">Wczytanie, ms</th><th align="right">Renderowanie, ms</th><th align="right">Razem, ms</th></tr>
</thead>
<tbody>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/MuzioClementi_SonatinaOpus36No1_Part1.xml">Clementi, Sonatina op. 36 nr 1, część I</a></td><td align="right">38</td><td align="right">2</td><td align="right">9 (od 7 do 13)</td><td align="right">19 (od 13 do 23)</td><td align="right">28 (od 21 do 33)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/Dichterliebe01.xml">Schumann, Dichterliebe nr 1</a></td><td align="right">27</td><td align="right">3</td><td align="right">16 (od 13 do 20)</td><td align="right">24 (od 19 do 30)</td><td align="right">41 (od 33 do 47)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ScottJoplin_The_Entertainer.xml">Joplin, The Entertainer</a></td><td align="right">92</td><td align="right">6</td><td align="right">34 (od 30 do 43)</td><td align="right">38 (od 32 do 43)</td><td align="right">73 (od 65 do 83)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ActorPreludeSample.xml">Lee Actor, Prelude to a Tragedy (orkiestra, 22 partie)</a></td><td align="right">41</td><td align="right">24</td><td align="right">77 (od 70 do 88)</td><td align="right">149 (od 139 do 193)</td><td align="right">226 (od 210 do 267)</td></tr>
</tbody>
</table>

Partytury to pliki testowe z repozytorium OSMD; preludium Actora jest z nich największe. Pierwsza partytura po otwarciu strony trwa dłużej, bo Chrome kompiluje wtedy kod OSMD: około 90 ms zamiast 28 ms dla sonatiny Clementiego, wczytanie i renderowanie razem. Właśnie to pomijają rundy rozgrzewkowe. OSMD 2.3.1, zmierzone w ten sam sposób, renderuje z dokładnością do milisekundy tak samo jak te mediany, a wczytuje o 8 do 11 % dłużej. Czasy dotyczą tego laptopa; [program pomiarowy i każdy przebieg](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org/tree/main/benchmarks) są w repozytorium tej strony, więc możesz zmierzyć to na własnym komputerze.

<!-- speed-table:end -->

Telefony są wolniejsze: w naszych wcześniejszych pomiarach trwało to dwa do trzech razy dłużej. Od OSMD 2.0 linie skyline, które chronią symbole przed nachodzeniem na siebie, są obliczane geometrycznie, zamiast być odczytywane z powrotem z elementu canvas. Dzięki temu renderowanie przyspieszyło średnio 1,8 raza, a zależnie od partytury nawet 4 razy.

Przy długich partyturach pokaż coś od razu: `renderNext()` rysuje następną porcję taktów i zwraca, dokąd doszło, `enableIncrementalRenderingOnScroll()` wywołuje je podczas przewijania, a opcje `drawFromMeasureNumber` i `drawUpToMeasureNumber` rysują tylko wybrany zakres taktów.

## Dlaczego OSMD rysuje z poprawioną wersją VexFlow 1.2.93?

Bo dla OSMD nowsze wersje na razie nie rysują lepiej, a przejście na nie dużo kosztuje.

VexFlow 4 i 5 mają nowy formatter, który rozstawia nuty szerzej. W naszych testach wiele partytur wygląda z nim gorzej i zajmuje więcej miejsca, czyli więcej systemów i więcej stron. VexFlow 5 rysuje też swoje symbole fontem muzycznym, który strona wczytuje w czasie działania: Bravura albo innym fontem SMuFL. Działa każdy font SMuFL, co jest realną zaletą, ale font musi być dostępny, zanim zostanie narysowana pierwsza nuta. VexFlow 1.2.93 ma swoje symbole zapisane jako kontury w kodzie (font Gonville, który nadal lubimy najbardziej).

Do tego dochodzą nasze poprawki. OSMD 3.0.0 zmienia 39 plików źródłowych VexFlow 1.2.93 (`src/VexFlowPatch`, kopiowane na źródła VexFlow przed zbudowaniem OSMD), a przejście oznacza przeniesienie każdej z tych zmian. Gałąź na VexFlow 4 pokazuje, jak daleko to sięga: [pull request #1139](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1139).

Dlatego zostajemy przy naszej poprawionej wersji 1.2.93 i naprawiamy to, co w niej znajdziemy. Przyjrzymy się sprawie ponownie, gdy nowszy VexFlow da OSMD wyraźną korzyść.

Liczba, na którą możesz trafić: duża część cotygodniowych pobrań VexFlow z npm to wersja 1.2.93. Niewiele to mówi o tym, którą wersję VexFlow ludzie wybierają, bo do wersji 2.3.1 każda instalacja OSMD pobierała VexFlow 1.2.93 jako zależność. VexFlow zawsze był wewnątrz builda OSMD; od wersji 3.0 nie instaluje się już razem z nim ([pull request #2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)).

## Czego OSMD jeszcze nie robi?

Renderuje się prawie cały typowy MusicXML. Czego brakuje, według stanu na 21 listopada 2026:

- Niektórych specjalnych główek nut perkusyjnych ([zgłoszenie #1588](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues/1588), także w [ograniczeniach opisanych w README](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay#limitations)).
- Oznaczenia pedału się renderują, zarówno linie, jak i znaki, ale pedał sostenuto nie jest jeszcze wczytywany, a odtwarzacz audio w OSMD Extended nie odtwarza pedałów.

OSMD to renderer, a nie edytor: w kodzie możesz ukrywać, kolorować albo pomijać elementy, ale nie przesuwać ani nie dodawać nut. Linie faliste, tremola między dwiema nutami i łuki przechodzące między pięcioliniami pojawiły się w OSMD 2.0. Masz partyturę, która renderuje się błędnie? [Otwórz zgłoszenie](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) i dołącz plik.

## Czy mogę wczytywać pliki przesłane przez użytkowników?

Tak, ale traktuj je jako niezaufane. `load()` przyjmuje URL, ciąg znaków, `Document` albo `Blob` (`File` z `<input type="file">` też nim jest), a jego promise jest odrzucany z `Error`, gdy pliku nie da się odczytać: niepoprawny XML (z wierszem i kolumną od parsera), plik, który nie jest MusicXML, uszkodzony `.mxl`. Plik, który jest poprawnym XML, ale uszkodzonym MusicXML, może mimo to przejść przez `load()` i sprawić, że `render()` rzuci wyjątek. Przechwytuj oba przypadki:

```js
try {
  await osmd.load(file);
  osmd.render();
} catch (error) {
  showError(`We can't show this file: ${error.message}`);
}
```

Zabezpieczenia OSMD przed złośliwymi plikami obejmują tylko dwie rzeczy: zawieszenie strony (liczby o setkach cyfr w `<duration>` lub `<divisions>`) i wyczerpanie pamięci (ogromna wartość `<staves>`, `<staff-lines>` lub `<tremolo>`). Oba pojawiły się w 3.0 ([pull request #2008](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2008), [#2009](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2009)); w 2.x niektóre błędy w `load()` były rzucane jako wyjątek zamiast odrzucać promise ([#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)).

## Jak używać OSMD w React, Vue albo innej aplikacji jednostronicowej?

Twórz jedną instancję na kontener i wywołuj `osmd.destroy()`, gdy komponent znika. Ta metoda przerywa `load()`, które jeszcze trwa, zwalnia partyturę, usuwa listenery OSMD i jego własne elementy, a resztę kontenera zostawia w spokoju:

```js
// React
useEffect(() => {
  const osmd = new OpenSheetMusicDisplay(containerRef.current);
  osmd.load(url).then(() => osmd.render()).catch((error) => {
    if (error.name !== "AbortError") { // destroy() aborted the load: not an error
      console.error(error);
    }
  });
  return () => osmd.destroy();
}, [url]);
```

W Vue wywołaj `osmd.destroy()` w funkcji czyszczącej efektu, który tworzy OSMD, tak jak w przewodniku po Vue: Vue wywołuje tę funkcję czyszczącą także przy odmontowywaniu komponentu, więc `onUnmounted` nie jest potrzebne. Po `destroy()` instancja jest zakończona: aby znowu pokazać partyturę, utwórz nową. Z `autoResize` (domyślnie włączonym) OSMD 3.0 renderuje ponownie tylko wtedy, gdy zmienia się szerokość kontenera, a nie okna: sama zmiana wysokości nie powoduje ponownego rysowania partytury. `render()` pomija ukryty kontener.

`destroy()` jest nowością w 3.0 ([pull request #1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)). W 2.x wywołaj `osmd.clear()` i `osmd.dispose()`, a potem samodzielnie opróżnij kontener.

## Czy mogę transponować partyturę?

Tak, w publicznym OSMD. Ustaw kalkulator transpozycji, potem liczbę półtonów, a następnie renderuj:

```js
import { OpenSheetMusicDisplay, IntervalTransposeCalculator } from "opensheetmusicdisplay";

osmd.TransposeCalculator = new IntervalTransposeCalculator();
osmd.Sheet.Transpose = 3; // up a minor third
osmd.render();
```

`IntervalTransposeCalculator` przesuwa każdą nutę o ten sam interwał, jak „transpose chromatically” w MuseScore, więc nuta spoza tonacji zachowuje swoją funkcję. Domyślny `TransposeCalculator` liczy tylko półtony i zapisuje każdą nutę według nowych znaków przykluczowych: ais w C-dur, przetransponowane o cały ton w dół do B-dur, staje się as zamiast gis. W 3.0 każda instancja OSMD ma własny kalkulator; w 2.x jeden kalkulator był wspólny dla wszystkich instancji na stronie ([pull request #2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)).

## Jak powiększać?

```js
osmd.Zoom = 0.8; // 80 %
osmd.render();
```

`Zoom` przez wielkie Z, a po nim `render()`: OSMD na nowo układa partyturę, więc przy mniejszym powiększeniu w jednej linii mieści się więcej taktów. W 3.0 powiększenie zostaje, gdy wczytujesz inną partyturę; do wersji 2.3.1 `load()` ustawiało je z powrotem na 1.

## Czy mogę kolorować nuty, żeby dać informację zwrotną, np. na czerwono i zielono?

Tak. Do natychmiastowych zmian zmieniaj bezpośrednio element SVG nuty: `osmd.cursor.GNotesUnderCursor()` zwraca nuty pod kursorem, a `getSVGGElement()` każdej z nich jej rysunek. Strona wiki [Exploring the Demo](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Exploring-the-Demo) pokazuje, jak to zrobić. Aby pokolorować całą partyturę, użyj opcji `coloringMode`, `defaultColorNotehead` i `colorStemsLikeNoteheads`, a potem renderuj. Kursor przechodzi przez partyturę nuta po nucie, więc zawsze wiesz, które nuty są aktualne.

Podświetlanie klawiszy na wirtualnej klawiaturze nie jest wbudowane; to dobry pierwszy projekt albo zlecenie w ramach [oprogramowania na zamówienie](/custom-development/).

## Czy mogę zsynchronizować OSMD z własnym audio, wideo albo MIDI?

Nie od ręki, ale OSMD daje ci to, czego potrzebujesz. Iterator kursora wie, gdzie stoi w partyturze i w jakim tempie: `osmd.cursor.Iterator.CurrentEnrolledTimestamp` (w całych nutach, z rozpisanymi powtórzeniami) i `CurrentBpm`. Przesuwaj kursor przez `osmd.cursor.next()` za każdym razem, gdy zegar twojego odtwarzacza minie następną nutę. [stringsync](https://github.com/stringsync/stringsync) synchronizował w ten sposób audio i wideo ze starszym OSMD.

OSMD Extended, [wersja dla sponsorów](/sponsor/), ma odtwarzacz audio, którego kursor podąża za muzyką. Jeśli potrzebujesz wbudowanej synchronizacji audio i wideo, ma ją alphaTab: zobacz [OSMD na tle innych](/compare/). Słuchanie klawiatury MIDI albo mikrofonu i porównywanie tego, co zostało zagrane, z partyturą to [oprogramowanie na zamówienie](/custom-development/).

## Hostowany odtwarzacz zamiast biblioteki?

Flat i Soundslice sprzedają nuty jako usługę. Osadzasz ich odtwarzacz na swojej stronie, twoje partytury są na ich platformie, a płacisz według liczby użytkowników, którzy otwierają go w danym miesiącu. Dostajesz odtwarzanie, a w Soundslice także nuty zsynchronizowane z wideo, bez budowania czegokolwiek z tego samodzielnie.

Biblioteka taka jak OSMD działa wewnątrz twojej aplikacji, na twoich własnych plikach, jeśli chcesz, to offline, i możesz przeczytać i zmienić każdą jej linijkę. Odtwarzacz budujesz wokół niej samodzielnie. Co pasuje lepiej, zależy od tego, czy nuty są funkcją twojego produktu, czy samym produktem. Usługi i ich ceny znajdziesz na stronie [OSMD na tle innych](/compare/).

## Ile pamięci potrzebuje odtwarzacz audio?

Brzmienia zajmują pamięć dla każdego instrumentu w partyturze, więc wczytuj je, gdy użytkownik naciśnie Odtwórz, a nie przy otwarciu strony.

## Czy mogę zastąpić silnik dźwiękowy odtwarzacza audio?

W OSMD Extended tak: zaimplementuj interfejs `IAudioPlayer` (`playSound`, `stopSound`, `loadSoundFont` i kilka innych) i przekaż go do konstruktora `PlaybackManager`. Domyślny odtwarzacz używa sampli SoundFont.

## Czy OSMD obsługuje powtórzenia, D.C., D.S. i codę?

Tak. Układ je rysuje, a odtwarzacz audio OSMD Extended odtwarza powtórzenia i skoki we właściwej kolejności, a kursor podąża za muzyką.

## Czy mogę pokazać partyturę jako jedną nieskończoną linię albo jako strony?

Jedna linia: przekaż opcję `renderSingleHorizontalStaffline: true`, zanim wczytasz partyturę. OSMD utrzymuje linię o szerokości najwyżej 32 767 pikseli (`EngravingRules.SheetMaximumWidth`, limit rozmiaru elementu canvas), więc bardzo długa partytura jest kontynuowana w drugiej linii.

Strony: ustaw opcję `pageFormat`, na przykład `"A4_P"` albo `"Letter_L"`. OSMD układa strony jedna pod drugą; aby pokazać dwie obok siebie, samodzielnie rozmieść ich elementy SVG.

## Czy mogę zmienić partyturę po wczytaniu, zanim zostanie narysowana?

Tak: moduł implementujący `IAfterSheetReadingModule` dostaje partyturę po wczytaniu i przed renderowaniem. Większość innych zmian przeprowadza się przez opcje (`IOSMDOptions`) i `EngravingRules`.

## Co się zmienia przy przejściu z 2.x na 3.0?

3.0 to wersja główna z powodu zmian w API; przynosi też 31 poprawek błędów, wiele z nich w układzie. Większość aplikacji aktualizuje się bez żadnych zmian. Co może ich wymagać:

- Usunięto 64 `EngravingRules`, które nie miały żadnego efektu, na przykład `BeamWidth` i `StemMinLength`: usuń linijki, które je ustawiają ([pull request #2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)).
- Kalkulator transpozycji, fabryka symboli i tabela głośności dynamiki należą do każdej instancji, a nie do całej strony ([#2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002), [#2006](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2006)).
- OSMD loguje przez własny logger o nazwie „OSMD”: `setLogLevel()` nie zmienia już głównego loggera loglevel ani nie zapisuje do `localStorage` ([#2003](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2003)).
- OSMD nie dodaje już `last()`, `contains()` i `clear()` do `Array.prototype` ([#2001](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2001)).
- Usunięto przestarzałe elementy API, wśród nich opcje skyline dla WebGL ([#2005](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2005)).
- Instalacja OSMD nie instaluje już `vexflow` i `loglevel`, które i tak są wewnątrz jego builda: jeśli twoja aplikacja sama importuje któryś z nich, dodaj go do własnego `package.json` ([#2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)).
- `load()`, które zastąpi inne `load()`, `clear()` albo `dispose()`, jest odrzucane z `AbortError` zamiast się rozwiązać, więc jego `.then(() => osmd.render())` się nie wykonuje ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).
- Błędy dla ciągu XML albo dokumentu odrzucają promise `load()` zamiast być rzucane jako wyjątek, z nowymi komunikatami ([#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)).
- `load()` i `clear()` zachowują `osmd.Zoom` zamiast ustawiać je z powrotem na 1 ([#1999](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1999)).
- `render()` usuwa z kontenera tylko własne strony OSMD, więc twoje elementy w nim zostają; z `autoResize` OSMD śledzi szerokość kontenera, a nie tylko okna ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).
- Nowe: `destroy()` i opcja `onRender` ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).

[Informacje o wydaniu 3.0.0](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0) wymieniają każdą zmianę niezgodną wstecz i poprawki błędów.

## Czy mogę używać OSMD w komercyjnej aplikacji o zamkniętym kodzie?

Tak. OSMD jest na licencji BSD-3-Clause: używaj go wszędzie, zachowaj informację o licencji. OSMD Extended, wersja dla sponsorów, ma własne warunki, opisane na [stronie sponsoringu](/sponsor/).

## MusicXML czy MEI?

MusicXML to format, w którym programy do zapisu nutowego wymieniają się danymi: MuseScore, Finale, Sibelius i Dorico eksportują go wszystkie. MEI (od Music Encoding Initiative) to format XML stworzony do wydań naukowych: może zapisywać źródła, warianty i decyzje edytorskie, dla których MusicXML nie ma elementów.

OSMD wczytuje MusicXML i skompresowany `.mxl`. Jeśli twoje źródła to MEI lub Humdrum, lepiej pasuje Verovio; ono również wczytuje MusicXML. Zobacz [OSMD na tle innych](/compare/).
