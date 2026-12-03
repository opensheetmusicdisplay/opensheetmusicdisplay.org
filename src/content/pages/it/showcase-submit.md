---
title: Aggiungi il tuo progetto alla pagina Progetti
seoTitle: "Aggiungi il tuo progetto creato con OSMD"
description: Come inserire la tua app, il tuo sito o un progetto di ricerca nella pagina Progetti di OpenSheetMusicDisplay con una pull request, cosa controlliamo e cosa ottieni.
sourceHash: f3b1f6b62006
---

# Aggiungi il tuo progetto

La pagina Progetti vive nel repository di questo sito su GitHub. La tua scheda è un file Markdown, uno screenshot e il tuo logo, inviati come pull request. La leggiamo, proviamo il tuo progetto e rispondiamo nella pull request.

## Cosa ti serve

- Un progetto **online e pubblico**: un sito web, un’app in uno store o un repository che le persone possono eseguire.
- **OSMD visibilmente all’opera**: uno screenshot in cui lo spartito di OSMD è sullo schermo, largo almeno 1000 px. Va nella pagina del tuo progetto.
- **Il tuo logo**, per la tua scheda nella pagina Progetti e nella home page: SVG, o PNG alto almeno 192 px, leggibile su sfondo bianco. Senza logo, la scheda mostra solo il nome e la descrizione del progetto.
- Un account GitHub. Non ce l’hai? Scrivi a [support@opensheetmusicdisplay.org](mailto:support@opensheetmusicdisplay.org) e lo aggiungiamo noi per te.

## Tre passi

1. Nel repository, copia `src/content/showcase/_template.md` in `src/content/showcase/your-project.md` (minuscole, trattini).
2. Compila i campi, scrivi qualche paragrafo e metti il tuo screenshot e il tuo logo in `src/assets/showcase/`.
3. Apri la pull request. La build controlla ogni campo e le dimensioni dell’immagine; un controllo rosso ti dice cosa correggere.

Puoi fare tutto questo nel browser: il pulsante "Add file" di GitHub crea il file nel tuo fork e ti propone di aprire la pull request.

## Cosa controlliamo

- Che funzioni e che usi OSMD come dice la scheda.
- Che il testo descriva il progetto, senza essere un discorso di vendita, e non affermi nulla su OSMD che il codice non confermi.
- Che niente richieda un login per essere capito.

## Cosa ottieni

- Una pagina su `opensheetmusicdisplay.org/showcase/your-project/` con un link al tuo progetto.
- Una breve revisione dal team di OSMD: opzioni di impaginazione, consigli su prestazioni o accessibilità che abbiamo notato durante i test.
- Un post sul tuo progetto nei nostri canali, se lo desideri.

I progetti che sponsorizzano OSMD hanno un badge Sponsor e compaiono per primi nella loro categoria. Controlliamo i link; un progetto che va offline esce dalla pagina Progetti.
