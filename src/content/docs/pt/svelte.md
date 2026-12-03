---
title: OSMD com Svelte
navTitle: Svelte
seoTitle: "OSMD com Svelte 5: um componente"
description: Um componente Svelte 5 que renderiza MusicXML com o OpenSheetMusicDisplay em um $effect e limpa tudo com destroy() quando a partitura muda ou o componente sai de cena.
sourceHash: 5b5d673f0573
---

# OSMD com Svelte

O `$effect` do Svelte 5 combina bem com o OSMD: crie o OSMD para o elemento, carregue e renderize, e retorne uma função que o destrói.

<osmd-sample name="svelte/ScoreView.svelte"></osmd-sample>

Use como qualquer componente: `<ScoreView url="/scores/my-score.musicxml" />`.

O [`$effect`](https://svelte.dev/docs/svelte/$effect) roda assim que o componente está na página, então `container` já está vinculado nesse momento. Ele roda de novo quando `url` muda, e a função que ele retorna roda antes disso e quando o componente é destruído. Effects não rodam durante a renderização no servidor, então no SvelteKit o OSMD só roda no navegador.

## O que destroy() faz

`osmd.destroy()` é novo no OSMD 3.0. Ele cancela um `load()` ainda em andamento, libera a partitura carregada, remove o resize observer do OSMD, tira as páginas e o cursor do OSMD do elemento e encerra a instância. Nossa CI compila este componente com o compilador do próprio Svelte, mostra uma partitura, troca para uma segunda e desmonta, depois confere se cada instância do OSMD criada foi destruída e se nenhum elemento do OSMD ficou na página.

Uma `url` que muda enquanto um arquivo ainda está carregando destrói essa instância antes de o arquivo chegar: o `load()` dela é rejeitado com um `AbortError`, que o `catch` deixa passar.

## Redimensionamento

Com `autoResize` ativado (o padrão), o OSMD 3.0 observa a largura do elemento com um ResizeObserver e refaz o layout da partitura 200 ms depois que a largura parou de mudar. Mudanças de altura, como a barra de endereço de um celular aparecendo e sumindo, não redesenham a partitura. Um `render()` enquanto o elemento está oculto (uma aba que não está visível, `display: none`) é ignorado, e a partitura é desenhada assim que o elemento tiver largura.

## No OSMD 2.3.1

Antes da 3.0 não existe `destroy()`. Na 2.3.1, o mais próximo é `dispose()`: ele remove os listeners do OSMD, mas deixa o desenho no elemento.
