---
title: OSMD et les assistants de code
navTitle: Assistants de code
seoTitle: "OSMD avec Claude Code, Cursor, Copilot"
description: "Un extrait pour l’AGENTS.md de votre projet qui dit à Claude Code, Cursor, Copilot et aux autres assistants comment écrire du code OSMD 3.0, plus llms.txt et Context7."
sourceHash: fca77be1bb31
---

# OSMD et les assistants de code

Un assistant de code écrit du code OSMD d’après ce qu’il a lu pendant son entraînement, et c’était écrit pour OSMD 1.x et 2.x : la 3.0 est nouvelle. Il appelle donc `dispose()` là où la 3.0 a `destroy()`, règle une transposition qui ne fait rien sans calculateur, ou cherche une API de lecture qu’OSMD public n’a pas. Quelques kilo-octets dans votre dépôt corrigent l’essentiel.

## Un extrait pour AGENTS.md

[agents-snippet.md](/agents-snippet.md) contient environ 6 Ko de notes pour le fichier `AGENTS.md` de votre projet (ou `CLAUDE.md`, ou le fichier de règles de votre éditeur) : charger et afficher, le modèle de composant avec `destroy()`, les pièges décrits dans ces guides et dans la [FAQ](/docs/faq/), où se trouve la documentation, et ce qui est gratuit ou non. Depuis le dossier de votre projet, ajoutez-le avec `curl -sL https://opensheetmusicdisplay.org/agents-snippet.md >> AGENTS.md`, ou ouvrez-le et copiez ce dont vous avez besoin.

Chaque bloc de code qu’il contient est un fichier des exemples que notre CI exécute avec le paquet publié, les mêmes fichiers que montrent ces guides. L’extrait est construit à partir d’eux : récupérez-le de nouveau après chaque version d’OSMD.

Pourquoi un fichier dans votre dépôt : l’assistant le lit à chaque fois, alors qu’un outil ou une skill n’est appelé que quand l’assistant y pense. Dans [l’évaluation de Vercel](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals) d’un agent sur de nouvelles API de Next.js, un index de documentation de 8 Ko dans `AGENTS.md` a réussi toutes les tâches ; une skill en a réussi 53 %, autant que sans aucune documentation.

## Quand le code généré ne fonctionne pas

Vérifiez d’abord ces points ; l’extrait les contient tous.

- `render()` appelé avant que `load()` soit résolu. `load()` est asynchrone.
- `osmd.zoom` en minuscules, ou un nouveau `Zoom` sans `render()` après.
- `osmd.Sheet.Transpose` réglé sans `osmd.TransposeCalculator` : il ne se passe rien.
- Un composant qui n’appelle jamais `destroy()` : l’ancienne instance garde sa partition chargée et son observateur de redimensionnement.
- Dans Node.js, un import nommé depuis le paquet : c’est un build CommonJS, voir [Rendu dans Node.js](/docs/node/).

## llms.txt et Context7

[llms.txt](/llms.txt) liste chaque page de ce site avec sa description, pour les assistants qui le cherchent. Si votre assistant dispose du serveur MCP [Context7](https://context7.com/), OSMD s’y trouve sous `/opensheetmusicdisplay/opensheetmusicdisplay`, lu depuis la branche `develop` du dépôt.

## Gratuit et OSMD Extended

Tout ce que contient l’extrait fonctionne avec OSMD public, gratuit sous BSD-3. Le lecteur audio, l’export audio, le jianpu et OSMD Native font partie d’OSMD Extended, la [version des sponsors](/sponsor/), et l’extrait le dit à l’assistant.
