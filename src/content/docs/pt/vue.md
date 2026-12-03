---
title: OSMD com Vue
navTitle: Vue
seoTitle: "OSMD com Vue 3: um componente"
description: Um single-file component do Vue 3 que renderiza MusicXML com o OpenSheetMusicDisplay e limpa tudo com destroy() quando a partitura muda ou o componente é desmontado.
sourceHash: bd0dced2f950
---

# OSMD com Vue

Um `watchEffect` cuida da vida inteira de uma partitura: cria o OSMD para o elemento, carrega e renderiza, e o destrói na função de limpeza.

<osmd-sample name="vue/ScoreView.vue"></osmd-sample>

Use como qualquer componente: `<ScoreView url="/scores/my-score.musicxml" />`.

Com `flush: 'post'`, o effect roda depois que o Vue colocou o elemento do componente na página. Ele roda de novo quando `props.url` muda, e o Vue chama a limpeza antes disso e mais uma vez quando o componente é desmontado. [`useTemplateRef`](https://vuejs.org/api/composition-api-helpers.html#usetemplateref) precisa do Vue 3.5 ou mais novo.

Guarde a instância em uma variável comum, como acima. Se outro código do componente precisar dela, coloque-a em um [`shallowRef`](https://vuejs.org/api/reactivity-advanced.html#shallowref) em vez de um `ref`: um `ref` deixaria o objeto inteiro da partitura profundamente reativo.

## O que destroy() faz

`osmd.destroy()` é novo no OSMD 3.0. Ele cancela um `load()` ainda em andamento, libera a partitura carregada, remove o resize observer do OSMD, tira as páginas e o cursor do OSMD do elemento e encerra a instância. Nossa CI compila este componente com o compilador do próprio Vue, mostra uma partitura, troca para uma segunda e desmonta, depois confere se cada instância do OSMD criada foi destruída e se nenhum elemento do OSMD ficou na página.

Uma `url` que muda enquanto um arquivo ainda está carregando destrói essa instância antes de o arquivo chegar: o `load()` dela é rejeitado com um `AbortError`, que o `catch` deixa passar.

## Redimensionamento

Com `autoResize` ativado (o padrão), o OSMD 3.0 observa a largura do elemento com um ResizeObserver e refaz o layout da partitura 200 ms depois que a largura parou de mudar. Mudanças de altura, como a barra de endereço de um celular aparecendo e sumindo, não redesenham a partitura. Um `render()` enquanto o elemento está oculto (um `v-show` desligado, uma aba que não está visível) é ignorado, e a partitura é desenhada assim que o elemento tiver largura.

## No OSMD 2.3.1

Antes da 3.0 não existe `destroy()`. Na 2.3.1, o mais próximo é `dispose()`: ele remove os listeners do OSMD, mas deixa o desenho no elemento.
