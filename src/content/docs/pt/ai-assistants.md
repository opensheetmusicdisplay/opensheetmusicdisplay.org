---
title: OSMD e assistentes de código
navTitle: Assistentes de código
seoTitle: "OSMD com Claude Code, Cursor e Copilot"
description: Um trecho para o AGENTS.md do seu projeto que ensina Claude Code, Cursor, Copilot e outros assistentes a escrever código para o OSMD 3.0, além de llms.txt e Context7.
sourceHash: fca77be1bb31
---

# OSMD e assistentes de código

Um assistente de código escreve código para o OSMD com base no que leu no treinamento, e isso foi escrito para o OSMD 1.x e 2.x: a 3.0 é nova. Então ele chama `dispose()` onde a 3.0 tem `destroy()`, define uma transposição que não faz nada sem uma calculadora ou procura uma API de reprodução que o OSMD público não tem. Alguns kilobytes no seu repositório resolvem a maior parte disso.

## Um trecho para o AGENTS.md

O [agents-snippet.md](/agents-snippet.md) traz cerca de 6 KB de notas para o `AGENTS.md` do seu projeto (ou o `CLAUDE.md`, ou o arquivo de regras do seu editor): carregar e renderizar, o padrão de componente com `destroy()`, as armadilhas destes guias e do [FAQ](/docs/faq/), onde está a documentação e o que é grátis e o que não é. Na pasta do seu projeto, acrescente o trecho com `curl -sL https://opensheetmusicdisplay.org/agents-snippet.md >> AGENTS.md`, ou abra o arquivo e copie o que precisar.

Cada bloco de código nele é um arquivo dos exemplos que a nossa CI roda contra o pacote publicado, os mesmos arquivos que estes guias mostram. O trecho é gerado a partir deles, então baixe de novo depois de uma nova versão do OSMD.

Por que um arquivo no seu repositório: o assistente o lê toda vez, enquanto uma ferramenta ou uma skill só é chamada quando o assistente se lembra dela. Na [avaliação da Vercel](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals) de um agente com APIs novas do Next.js, um índice de documentação de 8 KB no `AGENTS.md` passou em todas as tarefas; uma skill passou em 53%, o mesmo que nenhuma documentação.

## Quando o código gerado não funciona

Confira estes pontos primeiro; o trecho traz cada um deles.

- `render()` chamado antes de `load()` terminar. `load()` é assíncrono.
- `osmd.zoom` em minúsculas, ou um novo `Zoom` sem um `render()` depois.
- `osmd.Sheet.Transpose` definido sem `osmd.TransposeCalculator`: nada acontece.
- Um componente que nunca chama `destroy()`: a instância antiga mantém a partitura carregada e o resize observer dela.
- No Node.js, um import nomeado do pacote: é um build CommonJS, veja [Renderizar no Node.js](/docs/node/).

## llms.txt e Context7

O [llms.txt](/llms.txt) lista cada página deste site com a sua descrição, para os assistentes que procuram por ele. Se o seu assistente tem o servidor MCP do [Context7](https://context7.com/), o OSMD está lá como `/opensheetmusicdisplay/opensheetmusicdisplay`, lido do branch `develop` do repositório.

## Grátis e OSMD Extended

Tudo no trecho roda no OSMD público, grátis sob BSD-3. O player de áudio, a exportação de áudio, o jianpu e o OSMD Native são do OSMD Extended, a [versão dos patrocinadores](/sponsor/), e o trecho avisa isso ao assistente.
