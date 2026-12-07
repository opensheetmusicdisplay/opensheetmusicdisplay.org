---
title: "Novo site do OSMD: fora do WordPress e público no GitHub"
seoTitle: "Novo site do OSMD: público no GitHub"
description: "Por que deixamos o WordPress e o que traz o novo site do OSMD, público no GitHub: documentação para o OSMD 3.0, dez idiomas e uma página de projetos via pull request."
imageAlt: "A nova página inicial do OSMD: o título “Sheet music for your web app, straight from MusicXML.” ao lado da sonatina de Clementi, renderizada ao vivo pelo OSMD."
sourceHash: e61cb3815a8d
---

O site do OSMD é novo. O antigo rodou por anos no WordPress: o post mais antigo deste blog é de março de 2016, e o site ganhou um visual novo em julho de 2021.

O WordPress já não era rápido o bastante para nós. Então construímos um site novo, com páginas estáticas feitas com o Astro, e trouxemos junto as demos e 39 posts do blog, nos endereços que você conhece.

Depois fomos um passo além e tornamos público o próprio site. Cada página, cada guia e os testes que os verificam estão em [um único repositório no GitHub](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org), para qualquer pessoa ler. Assim fica fácil participar. Construiu algo com o OSMD? Mostre para a gente: o seu projeto pode entrar na página de projetos com um pull request. Achou um erro ou uma tradução que soa estranha? Envie uma correção do mesmo jeito.

Veja o que mais há de novo.

## Documentação escrita para o OSMD 3.0

O [OSMD 3.0.0](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0) está no npm desde 21 de novembro, e a [documentação](/docs/) acompanha essa versão. Ela começa com uma primeira partitura e depois traz um componente para React, Vue, Angular e Svelte, o cursor, as opções, a transposição, a renderização no Node.js sem navegador e um trecho para o `AGENTS.md` do seu assistente de código. Onde a 2.3.1 se comporta de outro jeito, a página diz. Vai atualizar? O [FAQ](/docs/faq/#what-changes-when-i-upgrade-from-2x-to-30) lista o que pode precisar de uma mudança no seu código.

Cada exemplo de código dos guias é um arquivo que a nossa CI roda contra o pacote opensheetmusicdisplay do jeito que está no npm. Em 3 de dezembro, todas as 23 verificações passaram contra a 3.0.0, e, se uma versão quebrar um exemplo, a próxima execução fica vermelha.

## Uma partitura ao vivo na página inicial

A página inicial agora mostra o próprio OSMD: uma sonatina de Clementi, renderizada ao vivo, que você pode ampliar, reduzir e converter para musicografia braille. Logo ao lado do botão Tocar, está indicado que é uma função para patrocinadores: a reprodução está no OSMD Extended, a versão dos nossos patrocinadores, e o pacote do npm não a inclui. Preferimos que você saiba disso antes de instalar.

As quatro demos agora ficam juntas em uma página, [Demos](/demos/): a [demo para patrocinadores](/demos/sponsors-ts-demo/), a [demo de jianpu](/demos/jianpu-demo/), a [demo de musicografia braille](/demos/braille/) e a [demo pública](https://opensheetmusicdisplay.github.io/demo/) no GitHub Pages. Links antigos para elas, em READMEs e tópicos de fóruns, continuam funcionando. O `/feed/` também, para o seu leitor de feeds.

## Como o OSMD se compara, com uma fonte em cada célula

Sempre nos perguntam qual biblioteca escolher. A página [Como o OSMD se compara](/compare/) coloca o OSMD ao lado de VexFlow, Verovio, alphaTab e abcjs em 13 linhas: formatos de entrada, layout, reprodução, musicografia braille, licença, renderização sem navegador, tablatura, jianpu (notação numérica) e mais.

Nós mantemos uma das cinco, então você tem todos os motivos para desconfiar. Por isso cada célula leva à documentação ou ao código do próprio projeto, e por isso a página diz com todas as letras onde os outros estão à frente: o alphaTab desenha jianpu e reproduz áudio, as duas coisas de graça; o abcjs reproduz áudio de graça, e no OSMD as duas coisas estão na versão dos patrocinadores. Se você mantém uma das outras quatro e uma célula está errada, escreva para nós e corrigimos em até uma semana.

## Dez idiomas, documentação incluída

O site está em inglês, alemão, espanhol, português, francês, italiano, polonês, chinês, japonês e coreano: a documentação e o FAQ, o comparativo, as demos, a página de projetos, “Sobre” e as páginas de patrocínio, desenvolvimento sob medida e comunidade. As páginas legais continuam em inglês, assim como a maior parte do blog. Cada tradução registra a partir de qual versão em inglês foi feita, e os nossos testes falham quando o inglês avança sem ela.

As traduções começaram como rascunhos feitos por IA. Se uma delas está no seu idioma e uma frase soa estranha, a [página da comunidade](/community/) explica como enviar uma correção.

## O que ainda falta

A licença empresarial na página de patrocínio ainda não tem compra on-line; até ela abrir, enviamos uma fatura mediante pedido. E o mural de patrocinadores aguarda o seu primeiro logotipo. Os logotipos aparecem a partir do nível Music Developer.

## Mostre para a gente o que você construiu

Se o seu app ou site renderiza partituras com o OSMD, adoraríamos vê-lo na [página de projetos](/showcase/). Hoje ela lista doze projetos, agrupados em aprendizado, prática e pesquisa. Pesquisa tem uma entrada até agora; composição e acessibilidade, nenhuma. É aí que mais gostaríamos de ter notícias suas.

[Veja como adicionar o seu](/showcase/submit/): um arquivo Markdown, uma captura de tela e o seu logotipo, enviados como pull request. O build confere os campos, e nós testamos o seu projeto e respondemos no pull request, muitas vezes com uma ou duas dicas dos nossos testes. Você recebe uma página com um link para o seu projeto. Não tem conta no GitHub? Escreva para support@opensheetmusicdisplay.org e nós adicionamos para você.

Esperamos que você goste do novo site 🙂
