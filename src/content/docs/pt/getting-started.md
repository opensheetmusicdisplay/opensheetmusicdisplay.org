---
title: Primeiros passos com o OSMD
navTitle: Primeiros passos
seoTitle: "Primeiros passos: MusicXML em JavaScript"
description: Instale o OpenSheetMusicDisplay pelo npm, carregue um arquivo MusicXML e mostre a partitura no navegador, com ou sem bundler. Cada bloco de código aqui roda na nossa CI.
sourceHash: 03cba66ce99d
---

# Primeiros passos

O OSMD lê um arquivo MusicXML e o desenha como partitura dentro de um elemento da sua página, em SVG. Instale, indique um elemento, carregue e renderize: é tudo de que a primeira partitura precisa.

## Instalação

<osmd-sample name="getting-started/install.sh"></osmd-sample>

## Sua primeira partitura

A página precisa de um elemento onde o OSMD vai desenhar. Com um bundler como o Vite:

<osmd-sample name="getting-started/index.html"></osmd-sample>

Depois carregue um arquivo MusicXML e renderize:

<osmd-sample name="getting-started/score.js"></osmd-sample>

`load()` aceita uma URL, uma string de MusicXML, um documento XML ou um `Blob`, de arquivos `.musicxml`, `.xml` ou `.mxl` compactados. Quando o arquivo não pode ser lido, a promise é rejeitada com um erro que diz por quê. Carregue o arquivo de um servidor web: a maioria dos navegadores não deixa uma página aberta como `file://` pedir outros arquivos.

`render()` faz o layout da partitura para a largura do elemento. Com `autoResize`, que vem ativado por padrão, o OSMD refaz o layout quando essa largura muda. No OSMD 3.0 ele observa o próprio elemento, então uma barra lateral que abre ou uma aba que aparece também contam; até a 2.3.1 ele escutava a janela.

## Sem bundler

O pacote também traz um build para o navegador, `build/opensheetmusicdisplay.min.js`, que define `window.opensheetmusicdisplay`:

<osmd-sample name="getting-started/no-bundler.html"></osmd-sample>

Para um site do qual as pessoas dependem, fixe a versão no endereço (`opensheetmusicdisplay@{osmd.latest}`) ou sirva o arquivo você mesmo.

## Zoom

<osmd-sample name="getting-started/zoom.js"></osmd-sample>

`Zoom` com Z maiúsculo muda a escala das notas, e `render()` refaz o layout da partitura: em 0.8, cada linha tem espaço para 1,25 vez mais música, então você ganha mais compassos por linha, e não uma imagem menor. Na 3.0 o zoom continua definido quando você carrega outra partitura; até a 2.3.1, `load()` o voltava para 1.

## Próximos passos

- Um componente de partitura para [React](/docs/react/), [Vue](/docs/vue/), [Angular](/docs/angular/) ou [Svelte](/docs/svelte/).
- [O cursor](/docs/cursor/), [as opções](/docs/options/), [a transposição](/docs/transposition/) e [renderizar no Node.js](/docs/node/) sem navegador.
- [A referência da API](https://opensheetmusicdisplay.github.io/classdoc/), gerada a partir do código-fonte do OSMD.
- [Perguntas de desenvolvedores](/docs/faq/): velocidade, a versão do VexFlow, o que ainda não é renderizado.
- Travou? Pergunte no [Discord](https://discord.gg/Vmj8qSuWau) ou [abra um issue](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) com o arquivo MusicXML anexado.
