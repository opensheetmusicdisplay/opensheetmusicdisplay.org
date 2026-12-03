---
title: Adicione seu projeto à página de projetos
seoTitle: "Adicione seu projeto ao Feito com OSMD"
description: Como incluir o seu app, site ou projeto de pesquisa na página de projetos do OpenSheetMusicDisplay com um único pull request, o que conferimos e o que você recebe.
sourceHash: f3b1f6b62006
---

# Adicione seu projeto

A página de projetos fica no repositório deste site no GitHub. A sua entrada é um arquivo Markdown, uma captura de tela e o seu logotipo, enviados como pull request. Nós lemos, testamos o seu projeto e respondemos no próprio pull request.

## Do que você precisa

- Um projeto **no ar e público**: um site, um app em uma loja ou um repositório que as pessoas possam rodar.
- **O OSMD trabalhando à vista**: uma captura de tela em que as partituras do OSMD aparecem na tela, com pelo menos 1000 px de largura. Ela vai para a página do seu projeto.
- **O seu logotipo**, para o seu cartão na página de projetos e na página inicial: SVG, ou PNG com pelo menos 192 px de altura, que fique legível sobre fundo branco. Sem logotipo, o cartão mostra só o nome e a descrição do projeto.
- Uma conta no GitHub. Não tem conta? Escreva para [support@opensheetmusicdisplay.org](mailto:support@opensheetmusicdisplay.org) e nós adicionamos para você.

## Três passos

1. No repositório, copie `src/content/showcase/_template.md` para `src/content/showcase/your-project.md` (minúsculas, hifens).
2. Preencha os campos, escreva alguns parágrafos e coloque a sua captura de tela e o seu logotipo em `src/assets/showcase/`.
3. Abra o pull request. O build confere cada campo e o tamanho da imagem; uma verificação vermelha diz o que corrigir.

Você pode fazer tudo isso no navegador: o botão "Add file" do GitHub cria o arquivo no seu próprio fork e oferece a abertura do pull request.

## O que conferimos

- Que o projeto roda e usa o OSMD do jeito que a entrada diz.
- Que o texto descreve o projeto, sem tom de propaganda, e não afirma nada sobre o OSMD que o código não comprove.
- Que nada nele exige login para ser entendido.

## O que você recebe

- Uma página em `opensheetmusicdisplay.org/showcase/your-project/` com um link para o seu projeto.
- Uma revisão curta da equipe do OSMD: opções de layout e dicas de desempenho ou de acessibilidade que notamos durante os testes.
- Um post sobre o seu projeto nos nossos canais, se você quiser.

Projetos que patrocinam o OSMD levam um selo de patrocinador e aparecem primeiro na sua categoria. Conferimos os links; um projeto que sai do ar sai da página de projetos.
