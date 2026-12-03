---
title: Opções
navTitle: Opções
seoTitle: "Opções do OSMD: layout, páginas, hooks"
description: Defina as opções do OpenSheetMusicDisplay ao criá-lo ou depois com setOptions(), de formatos de página e layouts compactos ao modo escuro e ao hook onRender do OSMD 3.0.
sourceHash: 7697486dd0ac
---

# Opções

O segundo argumento do construtor recebe as opções. A maioria delas muda como a partitura é diagramada e desenhada:

<osmd-sample name="options/options.js"></osmd-sample>

`drawingParameters` escolhe uma predefinição: `default`, `compact`, `compacttight` (compacto com margens menores) e mais algumas. `pageFormat` aceita `A3_P`, `A4_P`, `A5_P`, `A6_P` e `Letter_P`, cada um também com `_L` para paisagem; o padrão, `Endless`, é uma única página tão longa quanto a música. Com o backend SVG, cada página é um elemento `<svg>`.

A lista completa é `IOSMDOptions` na [referência da API](https://opensheetmusicdisplay.github.io/classdoc/interfaces/IOSMDOptions.html), cada opção com o seu valor padrão.

## Mudar opções depois

<osmd-sample name="options/set-options.js"></osmd-sample>

`setOptions()` aceita o mesmo objeto que o construtor e muda só o que você passar; o próximo `render()` mostra a mudança. Algumas opções só funcionam se forem definidas antes de `load()`, entre elas `renderSingleHorizontalStaffline` (a partitura inteira em uma linha) e a cor padrão das cabeças de nota: as descrições delas na referência da API dizem isso.

## Fazer algo depois de cada renderização

<osmd-sample name="options/on-render.js"></osmd-sample>

Uma renderização substitui os elementos SVG, então as cores e os event listeners que você adicionou somem depois dela. Depois da sua própria chamada a `render()` você sabe quando isso acontece, mas o OSMD também renderiza sozinho: com `autoResize`, quando a largura muda, e enquanto desenha uma partitura em lotes. `onRender`, novo no OSMD 3.0, roda depois de cada uma dessas renderizações. Ele recebe `{ incremental, done }`: se um lote foi desenhado e se a partitura inteira já está desenhada.

## Regras de editoração

Para um controle mais fino, `osmd.EngravingRules` guarda os números que o layout usa, como `PageLeftMargin`, nas unidades do OSMD (10 pixels com zoom 1). O OSMD 3.0 removeu 64 regras que não tinham efeito ([pull request 2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)): se o seu código define uma delas, o TypeScript avisa depois da atualização.
