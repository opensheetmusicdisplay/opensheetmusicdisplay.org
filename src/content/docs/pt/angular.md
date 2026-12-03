---
title: OSMD com Angular
navTitle: Angular
seoTitle: "OSMD com Angular: um componente"
description: Componente Angular standalone com signal input que renderiza MusicXML com o OpenSheetMusicDisplay e chama destroy() quando a partitura muda ou o componente sai de cena.
sourceHash: c236eb80a193
---

# OSMD com Angular

Um componente standalone com um signal input. Um `afterRenderEffect` cria o OSMD assim que a view existe, carrega e renderiza, e o destrói na função de limpeza.

<osmd-sample name="angular/score-view.component.ts"></osmd-sample>

Adicione `ScoreView` aos `imports` do componente que o usa e depois: `<score-view url="/scores/my-score.musicxml" />`.

[`afterRenderEffect`](https://angular.dev/api/core/afterRenderEffect) roda depois que o Angular renderizou a view, então o elemento `#container` já está lá. Ele roda de novo quando `url()` muda; a função passada para `onCleanup` roda antes disso e quando o componente é destruído. Effects pós-renderização não rodam durante a renderização no servidor, então o OSMD só roda no navegador.

## O que destroy() faz

`osmd.destroy()` é novo no OSMD 3.0. Ele cancela um `load()` ainda em andamento, libera a partitura carregada, remove o resize observer do OSMD, tira as páginas e o cursor do OSMD do elemento e encerra a instância. Nossa CI compila este componente antecipadamente (ahead of time) com o compilador do próprio Angular, em modo estrito e com verificação estrita de templates, depois mostra uma partitura, troca para uma segunda e destrói o componente, e confere se cada instância do OSMD criada foi destruída e se nenhum elemento do OSMD ficou na página.

Uma `url` que muda enquanto um arquivo ainda está carregando destrói essa instância antes de o arquivo chegar: o `load()` dela é rejeitado com um `AbortError`, que o `catch` deixa passar.

## Redimensionamento

Com `autoResize` ativado (o padrão), o OSMD 3.0 observa a largura do elemento com um ResizeObserver e refaz o layout da partitura 200 ms depois que a largura parou de mudar. Mudanças de altura, como a barra de endereço de um celular aparecendo e sumindo, não redesenham a partitura. Um `render()` enquanto o elemento está oculto (uma aba que não está visível, `display: none`) é ignorado, e a partitura é desenhada assim que o elemento tiver largura.

## No OSMD 2.3.1

Antes da 3.0 não existe `destroy()`. Na 2.3.1, o mais próximo é `dispose()`: ele remove os listeners do OSMD, mas deixa o desenho no elemento.
