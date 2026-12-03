---
title: Opzioni
navTitle: Opzioni
seoTitle: "Opzioni di OSMD: layout, pagine, hook"
description: "Imposta le opzioni di OpenSheetMusicDisplay alla creazione o dopo con setOptions(): formati di pagina, layout compatti, modalità scura e l’hook onRender di OSMD 3.0."
sourceHash: 7697486dd0ac
---

# Opzioni

Il secondo argomento del costruttore accetta le opzioni. La maggior parte cambia il modo in cui lo spartito viene impaginato e disegnato:

<osmd-sample name="options/options.js"></osmd-sample>

`drawingParameters` sceglie un preset: `default`, `compact`, `compacttight` (compatto con margini più piccoli) e qualcun altro. `pageFormat` accetta `A3_P`, `A4_P`, `A5_P`, `A6_P` e `Letter_P`, ognuno anche con `_L` per l’orizzontale; il predefinito, `Endless`, è una sola pagina lunga quanto la musica. Con il backend SVG, ogni pagina è un elemento `<svg>`.

L’elenco completo è `IOSMDOptions` nel [riferimento API](https://opensheetmusicdisplay.github.io/classdoc/interfaces/IOSMDOptions.html), ogni opzione con il suo valore predefinito.

## Cambiare le opzioni più tardi

<osmd-sample name="options/set-options.js"></osmd-sample>

`setOptions()` accetta lo stesso oggetto del costruttore e cambia solo ciò che gli passi; il prossimo `render()` lo mostra. Alcune opzioni funzionano solo se vengono impostate prima di `load()`, tra cui `renderSingleHorizontalStaffline` (l’intero spartito su una riga) e il colore predefinito delle teste delle note: lo dicono le loro descrizioni nel riferimento API.

## Fare qualcosa dopo ogni render

<osmd-sample name="options/on-render.js"></osmd-sample>

Un render sostituisce gli elementi SVG, quindi i colori e gli event listener che hai aggiunto poi non ci sono più. Dopo una tua chiamata a `render()` sai quando succede, ma OSMD disegna anche da solo: con `autoResize` quando la larghezza cambia, e mentre disegna uno spartito a blocchi. `onRender`, nuovo in OSMD 3.0, viene eseguito dopo ognuno di questi. Riceve `{ incremental, done }`: se è stato disegnato un blocco, e se ora lo spartito intero è disegnato.

## Regole di incisione

Per un controllo più fine, `osmd.EngravingRules` contiene i numeri che usa l’impaginazione, come `PageLeftMargin`, nelle unità di OSMD (10 pixel con zoom 1). OSMD 3.0 ha rimosso 64 regole che non avevano effetto ([pull request 2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)): se il tuo codice ne imposta una, TypeScript te lo segnala dopo l’aggiornamento.
