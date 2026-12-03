---
title: OSMD com React
navTitle: React
seoTitle: "OSMD com React: um componente"
description: "Um componente React que renderiza MusicXML com o OpenSheetMusicDisplay e limpa com destroy(): trocar de partitura ou de página não deixa rastro. Testado em StrictMode."
sourceHash: f9df6d917bb9
---

# OSMD com React

Um único effect faz tudo: cria o OSMD para o elemento, carrega e renderiza, e o destrói na função de limpeza.

<osmd-sample name="react/ScoreView.jsx"></osmd-sample>

Use como qualquer componente: `<ScoreView url="/scores/my-score.musicxml" />`. Quando `url` muda, o React roda primeiro a limpeza, que destrói a instância antiga, e depois o effect de novo, com uma nova.

## O que destroy() faz

`osmd.destroy()` é novo no OSMD 3.0, feito para componentes. Ele cancela um `load()` ainda em andamento, libera a partitura carregada, remove o resize observer do OSMD, tira as páginas e o cursor do OSMD do elemento e encerra a instância. O que for seu dentro do elemento continua lá. Nossa CI monta este componente em StrictMode, troca para uma segunda partitura e o desmonta, depois confere se cada instância do OSMD criada foi destruída e se nenhum elemento do OSMD ficou na página.

## StrictMode e o catch

Em desenvolvimento, o StrictMode roda cada effect duas vezes: monta, limpa, monta. A primeira instância é destruída antes de o arquivo chegar, então o `load()` dela é rejeitado com um `AbortError`, e o `catch` deixa esse passar. Uma `url` que muda enquanto um arquivo ainda está carregando termina do mesmo jeito. Até o OSMD 2.3.1, a segunda montagem podia deixar duas partituras no mesmo elemento; o `render()` da 3.0 remove as páginas que uma instância anterior deixou ali.

## Redimensionamento

Com `autoResize` ativado (o padrão), o OSMD 3.0 observa a largura do elemento com um ResizeObserver e refaz o layout da partitura 200 ms depois que a largura parou de mudar. Só a largura conta, então a barra de endereço de um celular aparecendo e sumindo não redesenha a partitura. Um `render()` enquanto o elemento está oculto (uma aba que não está visível, `display: none`) é ignorado, e a partitura é desenhada assim que o elemento tiver largura.

## Next.js

O componente usa hooks, então no App Router o arquivo dele precisa de [`'use client'`](https://nextjs.org/docs/app/api-reference/directives/use-client) no topo. Effects não rodam no servidor, e importar o OSMD lá é seguro: ele só mexe no DOM quando você cria uma instância.

## No OSMD 2.3.1

Antes da 3.0 não existe `destroy()`. Na 2.3.1, o mais próximo é `dispose()`: ele remove os listeners do OSMD, mas deixa o desenho no elemento.
