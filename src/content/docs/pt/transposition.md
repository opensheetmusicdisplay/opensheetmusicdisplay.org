---
title: Transposição
navTitle: Transposição
seoTitle: "Transponha MusicXML no navegador"
description: Transponha partituras com o OpenSheetMusicDisplay por semitons, inteiras ou um instrumento, com a calculadora de intervalos que escreve as notas conforme o novo tom.
sourceHash: 705c0ab87c5a
---

# Transposição

O OSMD transpõe uma partitura carregada por um número de semitons. Antes ele precisa de uma calculadora de transposição; sem ela, `Transpose` não faz nada. Partindo de uma partitura já renderizada (veja [Primeiros passos](/docs/)):

<osmd-sample name="transposition/transpose.js"></osmd-sample>

`render()` aplica a mudança: não é preciso carregar a partitura de novo nem chamar `updateGraphic()`. Números negativos transpõem para baixo.

`IntervalTransposeCalculator` ([pull request 1770](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1770)) transpõe por intervalo, de modo que as notas são escritas de acordo com o novo tom: um lá sustenido em dó maior vira sol sustenido em si bemol maior, não lá bemol. A `TransposeCalculator` mais antiga continua lá. As duas fazem parte do OSMD público, sob a licença BSD-3 dele.

## Um instrumento

<osmd-sample name="transposition/instrument.js"></osmd-sample>

O `Transpose` de um instrumento se soma ao da partitura: depois dos 3 semitons para cima acima e destes 2 para baixo, a primeira nota da escala, um dó, é desenhada como ré bemol. Use isso para uma parte de uma partitura maior, por exemplo um clarinete em si bemol, escrito um tom acima do som real (`Transpose = 2`).

## Várias partituras em uma página

No OSMD 3.0, cada instância tem a sua própria calculadora ([pull request 2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)). Até a 2.3.1, a calculadora era compartilhada por todos os OSMD da página: definir uma em uma partitura também a definia nas outras.
