---
tagline: Um player web para pesquisa musical que coloca gravações, MIDI, partituras e resultados de análise em uma única linha do tempo alinhada.
imageAlt: O trackswitch com uma gravação da canção "Gefrorne Tränen" de Schubert. A partitura para voz e piano é renderizada pelo OSMD com o primeiro compasso destacado em laranja, acima da forma de onda da gravação.
sourceHash: 7d8da7e4f148
---

## Sobre

O trackswitch é um player de áudio para a web, feito para apresentar resultados de pesquisa musical. Ele carrega versões relacionadas de uma peça (gravações de áudio, MIDI, partituras, resultados de análise) e deixa quem ouve alternar entre elas sem parar a reprodução. Gravações que estão em linhas do tempo diferentes podem ser alinhadas, de modo que avançar em uma move todas as outras visualizações para o ponto correspondente.

Ele vem do AudioLabs Erlangen e foi apresentado pela primeira vez na Web Audio Conference, em Londres, em 2017. O código tem licença MIT e está no npm como `trackswitch`, e o site tem um Player Builder que monta um player com os seus próprios arquivos.

## Como usa o OSMD

A visualização da partitura renderiza uma partitura MusicXML com o OSMD. Durante a reprodução, o cursor do OSMD destaca o compasso atual e a partitura rola junto com a gravação; clicar em um compasso leva a reprodução para aquele trecho. A captura de tela é o próprio tutorial Score Following do projeto, com uma interpretação do Schubert Winterreise Dataset.
