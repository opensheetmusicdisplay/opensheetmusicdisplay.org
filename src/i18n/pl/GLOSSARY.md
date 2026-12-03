# Polish glossary (pl)

Terms chosen where `src/i18n/README.md` is silent, one line each: English | chosen | rejected (why).
Form of address: ty, never a gendered form for the reader (no "zbudowałeś/aś", "sam/sama": use
present or future tense, the imperative, "samodzielnie" or a noun). Quotes „…”. Product names stay
undeclined ("w serwisie GitHub", "na serwerze Discord", "w React", "z VexFlow"); places and people
decline as usual.

## Site and product

- patched VexFlow 1.2.93 | poprawiona wersja VexFlow 1.2.93 | łatana, spatchowana (jargon; never „fork”)
- the sponsors' build (OSMD Extended) | wersja dla sponsorów | build sponsorów (as `home.ts`)
- build (OSMD's npm bundle, the site build) | build (builda, w buildzie) | kompilat, paczka (developers' word)
- ship (a product) | dystrybuować | wbudować, używać (the narrower legal meaning)
- closed-source | o zamkniętym kodzie | closed source (plain Polish)
- keep the notice (licences) | zachowaj informację o licencji | zachowaj nagłówek
- credit (alphaTab's „♪ alphaTab.net”) | dopisek | atrybucja (plain word)
- attribution clause | klauzula o uznaniu autorstwa | klauzula atrybucji
- None found (comparison cells) | Nie znaleziono | Brak (says what the search found)
- source (table link) | źródło |
- hosted (service, player) | hostowany | w chmurze (narrower than the English)
- maintainer (of another project) | opiekun projektu; verb „utrzymywać” | maintainer
- Questions developers ask (FAQ title, docs nav) | Pytania programistów | Pytania od deweloperów (ungendered plural, matches the FAQ's h1)
- guides (docs nav) | przewodniki | poradniki, instrukcje
- Docs (kicker, 404 link) | Dokumentacja | Docs
- release | wydanie | release
- release notes | informacje o wydaniu | notatki do wydania
- major version | wersja główna | wersja major
- breaking change | zmiana niezgodna wstecz | breaking change
- sign-up (sponsors) | zgłoszenie; button „Zgłoś się” | rejestracja (there is no account)
- GitHub name / Discord name | nazwa użytkownika GitHub / Discord | nick (as `sponsor.ts`)
- spam check | ochrona przed spamem | weryfikacja antyspamowa (as wave 1)
- Made by / From / Runs on / Listed since (showcase facts) | Twórca / Kraj / Działa na / Na liście od |
- Uses OSMD for (showcase facts) | Używane funkcje OSMD (nominative list) | Używa OSMD do (the genitive list read badly with „OSMD Native”)
- {name}, built with OSMD (entry title) | {name}: projekt zbudowany na OSMD | {name}, zbudowane na OSMD (a project name has no gender; the noun carries it)
- About (showcase heading) | O projekcie | O {nazwa} (the name would need declining)
- How it uses OSMD | Jak korzysta z OSMD | Jak używa OSMD

- free (adjective) | bezpłatny („bezpłatna aplikacja”, „bezpłatne REST API”); as a label or predicate „za darmo” | darmowy (two words for one concept)
- sheet music / score / measure / staff | nuty / partytura / takt / pięciolinia | nutki, zapis (for sheet music), miara (for measure)
- rendering / drawing | renderowanie (render) / rysowanie (draw), as the English verbs | wyświetlanie
- playback / player | odtwarzanie / odtwarzacz | playback
- semitone | półton („co półton”, „o półtony”) | pół tonu
- dashes (in a file name) | łączniki | myślniki (a dash is another sign)
- issue (link text, FAQ) | zgłoszenie #1588 | issue #1588 (as everywhere else; „zgłoszenie (issue)” where the English word helps)
- a method call's gender | neuter, like OSMD itself: „`load()` zostaje odrzucone”, „`load()` przywracało”, „`render()` wywołane” | masculine forms mixed in
- "On OSMD 2.3.1" (guide headings) | W OSMD 2.3.1 | OSMD 2.3.1 alone

## Demos

- demo (plural too) | demo (indeclinable) | dema
- Free (label) | Za darmo | Bezpłatnie (as `ui.ts`)
- Open full screen | Otwórz na pełnym ekranie | Pełny ekran
- sample (score in the menu) | przykład | sample (the sound samples stay „sample”, as `ui.ts`)
- staff notation | zapis na pięciolinii | notacja pięciolinowa
- count-in | odliczanie | przedtakt (a pickup measure is „przedtakt”)
- tempo ramp | narastanie tempa | rampa tempa
- page sizes | A4 pionowo / poziomo; Endless = „Ciągła” in the menu (the URL value stays Endless) | portret, pejzaż
- bounding boxes | ramki ograniczające | bounding boxy
- bar-over-bar (braille) | takt nad taktem | bar-over-bar
- lyrics | tekst utworu | słowa, tekst piosenki
- facsimile mode | tryb faksymile |
- Mute {name} / Mute | Wycisz {name} / Wycisz (the button's word inside the name, WCAG 2.5.3) |
- beat cursor (alphaTab) | kursor przesuwany co miarę taktu | kursor beatów

## Guides and FAQ

- Install (heading) | Instalacja | Zainstaluj (noun headings throughout)
- instance | instancja | egzemplarz
- cleanup function | funkcja czyszcząca | cleanup
- destroy / unmount / mount | niszczyć / odmontowywać / montowanie | usuwać / demontować
- listener | listener (listenery) | nasłuchiwacz
- promise (rejects / throws) | promise jest odrzucany / rzuca wyjątek | obietnica
- in batches (incremental rendering) | porcjami, kolejna porcja | partiami („partia” is also an instrument part)
- timestamp (cursor) | moment w czasie (timestamp) on first use, then „moment”; FAQ: znacznik czasu | znacznik czasowy
- resize observer | obserwator rozmiaru (ResizeObserver stays as the API name) |
- standalone component (Angular) | samodzielny (standalone) komponent | komponent standalone
- preset | gotowy zestaw | preset
- landscape (page format) | orientacja pozioma | pejzaż
- Engraving rules (heading) | Reguły składu nut | Zasady grawerowania (glossary: engraving = skład nut)
- skylines | linie skyline | kontury górne (OSMD's own term, also in option names)
- formatter (VexFlow) | formatter | moduł formatujący
- canvas | element canvas | płótno
- untrusted / hostile files | niezaufane / złośliwe pliki | wrogie
- deprecated members | przestarzałe elementy API | członkowie
- key signature | znaki przykluczowe | sygnatura
- slurs across staves | łuki przechodzące między pięcioliniami | ligatury
- scientific pitch notation | notacja naukowa (scientific pitch notation) | notacja Helmholtza (a different system)
- note names | ais, gis, as, des; B-dur; klarnet in B | A sharp, B flat (Polish names, as `home.ts`)
- Not out of the box | nie od ręki | nie od razu po instalacji
- warm-up rounds / harness (benchmarks) | rundy rozgrzewkowe / program pomiarowy | uprząż
- skill / coding assistant | skill / asystent programowania | umiejętność (product term)
- snippet | fragment | snippet

## Showcase entries

- web app | aplikacja webowa | aplikacja internetowa
- sight reading | gra a vista (one term in every entry) | czytanie nut a vista, czytanie z kartki
- spaced repetition | powtórki rozłożone w czasie | SRS
- flash cards | fiszki | karty
- lead sheet | nuty typu lead sheet | rozpiska
- first/second endings | volty | zakończenia
- pickup measure | przedtakt | anakruza
- backing track | podkład | backing track
- setlist / jam | setlista / jam | lista utworów
- waveform | wykres fali dźwiękowej | przebieg
- digital piano | pianino cyfrowe | fortepian cyfrowy (the instrument taught stays „fortepian”, as `home.ts`)
- moment in the Mass | część mszy | moment mszy
- iPhone, iPad and Android apps | aplikacje na iPhone, iPad i Android | na iPhone'a, iPada (names undeclined)
- fork (GitHub, showcase submit only) | fork | rozwidlenie (GitHub's own term; never for VexFlow)
