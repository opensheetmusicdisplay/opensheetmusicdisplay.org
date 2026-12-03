---
title: Renderizar no Node.js
navTitle: Node.js, sem navegador
seoTitle: "MusicXML para SVG ou PNG no Node.js"
description: Renderize partituras de MusicXML para SVG ou PNG em um servidor ou em uma etapa de build com o OpenSheetMusicDisplay, jsdom e @napi-rs/canvas, sem navegador.
sourceHash: d9ded2c85189
---

# Renderizar no Node.js

O OSMD desenha em um DOM, e o [jsdom](https://github.com/jsdom/jsdom) oferece um no Node.js. Isso basta para SVG; para PNG, o jsdom desenha o canvas dele com o [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas). Sem navegador, sem Puppeteer:

<osmd-sample name="node/install.sh"></osmd-sample>

<osmd-sample name="node/render.mjs"></osmd-sample>

`node render.mjs my-score.musicxml my-score.svg` grava um SVG, `… my-score.png` um PNG. Nossa CI roda este script a cada mudança, dos dois jeitos.

## O que o script precisa fazer

- **Importar o pacote inteiro.** O pacote do npm é um build CommonJS, então no Node.js `import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay'` falha: pegue o export padrão e leia `OpenSheetMusicDisplay` dele. Bundlers cuidam do import nomeado para você.
- **Dar ao OSMD os nomes do navegador.** Ele procura `window`, `document`, `DOMParser` e `Node` como globais. O gerador de imagens do próprio OSMD, que renderiza as partituras de teste para os testes de regressão visual, define mais alguns ([`generateImages_browserless.mjs`](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/Util/generateImages_browserless.mjs)).
- **Dar uma largura ao elemento.** O jsdom não faz layout de nada, então todo elemento tem 0 pixel de largura. O OSMD 3.0 ignora um `render()` em um elemento sem largura; a 2.3.1 colocava um compasso em cada linha. `offsetWidth` é a largura em pixels para a qual a partitura é diagramada.
- **Deixar `autoResize` desligado.** Não há janela para redimensionar.

Sem o @napi-rs/canvas, o `<canvas>` do jsdom é um elemento comum e o PNG falha, enquanto o SVG continua funcionando. O gerador de imagens do OSMD passou a usá-lo com o jsdom 31 ([pull request 1981](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1981)), e os PNGs dele agora saem iguais aos do navegador.

Com `pageFormat` definido (veja [Opções](/docs/options/)), uma partitura tem várias páginas: um `<svg>` ou `<canvas>` para cada uma, em ordem.
