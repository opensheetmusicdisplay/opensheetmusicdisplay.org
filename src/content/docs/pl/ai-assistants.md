---
title: OSMD i asystenci programowania
navTitle: Asystenci programowania
seoTitle: "OSMD z Claude Code, Cursor i Copilot"
description: Fragment do pliku AGENTS.md w twoim projekcie, który mówi Claude Code, Cursor, Copilot i innym asystentom, jak pisać kod dla OSMD 3.0, plus llms.txt i Context7.
sourceHash: fca77be1bb31
---

# OSMD i asystenci programowania

Asystent programowania pisze kod OSMD na podstawie tego, co przeczytał podczas treningu, a to powstało dla OSMD 1.x i 2.x: wersja 3.0 jest nowa. Dlatego wywołuje `dispose()` tam, gdzie 3.0 ma `destroy()`, ustawia transpozycję, która bez kalkulatora nic nie robi, albo sięga po API odtwarzania, którego publiczne OSMD nie ma. Kilka kilobajtów w twoim repozytorium naprawia większość tych problemów.

## Fragment do AGENTS.md

[agents-snippet.md](/agents-snippet.md) zawiera około 6 KB notatek do pliku `AGENTS.md` w twoim projekcie (albo `CLAUDE.md`, albo pliku z regułami twojego edytora): wczytywanie i renderowanie, wzorzec komponentu z `destroy()`, pułapki opisane w tych przewodnikach i w [FAQ](/docs/faq/), gdzie jest dokumentacja oraz co jest za darmo, a co nie. W folderze projektu dopisz go poleceniem `curl -sL https://opensheetmusicdisplay.org/agents-snippet.md >> AGENTS.md` albo otwórz plik i skopiuj to, czego potrzebujesz.

Każdy blok kodu w nim to plik z przykładów, które nasze CI uruchamia na opublikowanym pakiecie, te same pliki, które pokazują te przewodniki. Fragment powstaje z tych plików, więc pobierz go ponownie po każdym wydaniu OSMD.

Dlaczego plik w repozytorium: asystent czyta go za każdym razem, a narzędzie albo skill zostaje wywołane tylko wtedy, gdy asystent o nim pomyśli. W [ewaluacji Vercel](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals), w której agent pracował z nowymi API Next.js, indeks dokumentacji o rozmiarze 8 KB w `AGENTS.md` zaliczył każde zadanie; skill zaliczył 53%, tyle samo co brak jakiejkolwiek dokumentacji.

## Gdy wygenerowany kod nie działa

Najpierw sprawdź te punkty; fragment opisuje każdy z nich.

- `render()` wywołane, zanim `load()` się zakończyło. `load()` jest asynchroniczne.
- `osmd.zoom` małymi literami albo nowa wartość `Zoom` bez `render()` po niej.
- `osmd.Sheet.Transpose` ustawione bez `osmd.TransposeCalculator`: nic się nie dzieje.
- Komponent, który nigdy nie wywołuje `destroy()`: stara instancja zachowuje wczytaną partyturę i obserwator rozmiaru.
- W Node.js import nazwany z pakietu: to build CommonJS, zobacz [Renderowanie w Node.js](/docs/node/).

## llms.txt i Context7

[llms.txt](/llms.txt) wymienia każdą stronę tego serwisu z jej opisem, dla asystentów szukających tego pliku. Jeśli twój asystent ma serwer MCP [Context7](https://context7.com/), OSMD jest tam jako `/opensheetmusicdisplay/opensheetmusicdisplay`, czytane z gałęzi `develop` repozytorium.

## Za darmo i OSMD Extended

Wszystko we fragmencie działa na publicznym OSMD, za darmo na licencji BSD-3. Odtwarzacz audio, eksport audio, jianpu i OSMD Native to OSMD Extended, [wersja dla sponsorów](/sponsor/), i fragment mówi o tym asystentowi.
