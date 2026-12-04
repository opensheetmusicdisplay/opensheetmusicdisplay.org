---
tagline: I violinisti vedono quale corda e quale dito usare mentre leggono uno spartito su iPhone o iPad.
imageAlt: La Ninna nanna di Brahms su iPad, con i nomi delle corde e i numeri di diteggiatura sotto le note. La nota E4 selezionata è indicata come primo dito sulla corda di re.
sourceHash: b1510414a40b
---

## Il progetto

Violin Spark aiuta i violinisti a collegare le note sul pentagramma alle posizioni delle dita sullo strumento. Tocca una nota per vederne insieme altezza, corda e dito. Nello screenshot su iPad della *Ninna nanna di Brahms*, l’E4 evidenziato si suona con il primo dito sulla corda di re. Nell’App Store l’app si chiama *Violin Fingering: Sheet Music*.

## Come usa OSMD

OpenSheetMusicDisplay 2.1.2 incide gli spartiti MusicXML in SVG. Dopo ogni impaginazione, Violin Spark legge `AbsolutePosition.x` da ogni nota grafica. Usa quella coordinata per centrare corda e dito sotto la testa della nota in un livello SVG separato, e i limiti dei pentagrammi di OSMD per tenere le etichette lontane dalla notazione. Le etichette restano allineate quando si ingrandisce la vista o una battuta passa alla riga successiva.

L’app mantiene le diteggiature scritte nel MusicXML e suggerisce una corda e un dito per le note senza diteggiatura entro l’estensione del violino supportata. Puoi attivare e disattivare le etichette nel [passaggio annotato di *Scarborough Fair*](https://a442.org/#osmd).
