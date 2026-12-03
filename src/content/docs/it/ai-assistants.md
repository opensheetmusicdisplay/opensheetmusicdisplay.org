---
title: OSMD e gli assistenti AI
navTitle: Assistenti per il codice
seoTitle: "OSMD con Claude Code, Cursor e Copilot"
description: Uno snippet per l’AGENTS.md del tuo progetto che spiega a Claude Code, Cursor, Copilot e altri assistenti come scrivere codice per OSMD 3.0, più llms.txt e Context7.
sourceHash: fca77be1bb31
---

# OSMD e gli assistenti AI

Un assistente di programmazione scrive codice OSMD in base a ciò che ha letto durante l’addestramento, e quello era scritto per OSMD 1.x e 2.x: la 3.0 è nuova. Così chiama `dispose()` dove la 3.0 ha `destroy()`, imposta una trasposizione che senza calcolatore non fa nulla, o cerca un’API di riproduzione che l’OSMD pubblico non ha. Pochi kilobyte nel tuo repository risolvono quasi tutto.

## Uno snippet per AGENTS.md

[agents-snippet.md](/agents-snippet.md) contiene circa 6 KB di note per l’`AGENTS.md` del tuo progetto (o il `CLAUDE.md`, o il file di regole del tuo editor): caricare e disegnare, lo schema del componente con `destroy()`, le trappole descritte in queste guide e nelle [FAQ](/docs/faq/), dove si trova la documentazione, e cosa è gratis e cosa no. Dalla cartella del tuo progetto, aggiungilo in fondo con `curl -sL https://opensheetmusicdisplay.org/agents-snippet.md >> AGENTS.md`, oppure aprilo e copia ciò che ti serve.

Ogni blocco di codice al suo interno è un file degli esempi che la nostra CI esegue sul pacchetto pubblicato, gli stessi file che mostrano queste guide. Lo snippet è generato da quei file, quindi scaricalo di nuovo dopo una nuova versione di OSMD.

Perché un file nel tuo repository: l’assistente lo legge ogni volta, mentre un tool o una skill vengono chiamati solo quando all’assistente vengono in mente. Nella [valutazione di Vercel](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals) di un agente sulle nuove API di Next.js, un indice della documentazione di 8 KB in `AGENTS.md` ha superato ogni compito; una skill ne ha superato il 53%, come nessuna documentazione.

## Quando il codice generato non funziona

Controlla prima questi punti; lo snippet li contiene tutti.

- `render()` chiamato prima che `load()` sia risolto. `load()` è asincrono.
- `osmd.zoom` in minuscolo, o un nuovo `Zoom` senza un `render()` dopo.
- `osmd.Sheet.Transpose` impostato senza `osmd.TransposeCalculator`: non succede nulla.
- Un componente che non chiama mai `destroy()`: la vecchia istanza mantiene lo spartito caricato e il suo resize observer.
- In Node.js, un import con nome dal pacchetto: è una build CommonJS, vedi [Rendering in Node.js](/docs/node/).

## llms.txt e Context7

[llms.txt](/llms.txt) elenca ogni pagina di questo sito con la sua descrizione, per gli assistenti che lo cercano. Se il tuo assistente ha il server MCP di [Context7](https://context7.com/), OSMD si trova lì come `/opensheetmusicdisplay/opensheetmusicdisplay`, letto dal branch `develop` del repository.

## Gratis e OSMD Extended

Tutto ciò che c’è nello snippet funziona con l’OSMD pubblico, gratuito con licenza BSD-3. Il lettore audio, l’esportazione audio, il jianpu e OSMD Native sono OSMD Extended, la [versione per gli sponsor](/sponsor/), e lo snippet lo dice all’assistente.
