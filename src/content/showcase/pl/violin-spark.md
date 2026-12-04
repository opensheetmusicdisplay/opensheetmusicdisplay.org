---
tagline: Skrzypkowie widzą, której struny i którego palca użyć, gdy czytają partyturę na iPhone lub iPad.
imageAlt: „Kołysanka Brahmsa” na tablecie iPad, z nazwami strun i numerami palców pod nutami. Wybrane E4 jest oznaczone jako pierwszy palec na strunie D.
sourceHash: b1510414a40b
---

## O projekcie

Violin Spark pomaga skrzypkom powiązać nuty na pięciolinii z położeniem palców na instrumencie. Stuknij w nutę, żeby zobaczyć naraz jej wysokość, strunę i palec. Na zrzucie ekranu z *Kołysanką Brahmsa* na tablecie iPad podświetlone E4 gra się pierwszym palcem na strunie D. W App Store aplikacja nosi nazwę *Violin Fingering: Sheet Music*.

## Jak korzysta z OSMD

OpenSheetMusicDisplay 2.1.2 składa partytury MusicXML jako SVG. Po każdym obliczeniu układu Violin Spark odczytuje `AbsolutePosition.x` z każdej nuty graficznej. Tej współrzędnej używa, by wyśrodkować strunę i palec pod główką nuty w osobnej warstwie SVG, a granic pięciolinii z OSMD, by oznaczenia nie nachodziły na zapis nutowy. Oznaczenia pozostają wyrównane, gdy grający powiększa widok albo takt przechodzi do następnej linii.

Aplikacja zachowuje palcowanie zapisane w MusicXML, a dla nut bez palcowania, w obsługiwanej przez nią skali skrzypiec, proponuje strunę i palec. Oznaczenia możesz włączać i wyłączać we [fragmencie *Scarborough Fair* z adnotacjami](https://a442.org/#osmd).
