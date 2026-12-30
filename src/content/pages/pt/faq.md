---
title: Perguntas de desenvolvedores sobre o OSMD
seoTitle: "FAQ do OSMD: velocidade, VexFlow, React"
description: "A velocidade do OSMD, por que ele desenha com um VexFlow 1.2.93 com patches, o que ainda não faz, uploads, React e Vue, transposição, zoom, sincronia com áudio e vídeo."
sourceHash: 1d71420a7ba8
---

# Perguntas de desenvolvedores

Respondidas pela equipe que mantém o OSMD. Escrito para o OSMD 3.0 e conferido com a versão 3.0.0 publicada em 21 de novembro de 2026; onde a 2.x se comporta de outro jeito, a resposta diz. Sentiu falta de uma pergunta? Pergunte no [Discord](https://discord.gg/Vmj8qSuWau).

## Qual é a velocidade do OSMD?

<!-- speed-table:start (measured with benchmarks/run.mjs; the rows come from `node run.mjs --summary <results file> --html`) -->

Medido em 21 de novembro de 2026 com o OSMD 3.0.0 do npm, no Google Chrome 158 (headless), em um MacBook Pro com Apple M3 Pro (12 núcleos, 36 GB, macOS 27, ligado na tomada). Páginas A4 retrato com 1000 px de largura. Leitura é `load()` com o arquivo já baixado, renderização é `render()`. Cinco sessões novas do navegador, cada uma com duas rodadas de aquecimento e depois dez rodadas medidas de cada partitura: cada célula é a mediana dessas 50 execuções em milissegundos, com a execução mais rápida e a mais lenta entre parênteses.

<!-- An HTML table, not Markdown: on a phone it scrolls inside itself, and tabindex lets a keyboard scroll it. -->
<table tabindex="0">
<caption class="sr-only">Tempos de leitura e renderização de quatro partituras, OSMD 3.0.0, Chrome 158 em um Apple M3 Pro, medidos em 21 de novembro de 2026</caption>
<thead>
<tr><th>Partitura</th><th align="right">Compassos</th><th align="right">Páginas</th><th align="right">Leitura, ms</th><th align="right">Renderização, ms</th><th align="right">Total, ms</th></tr>
</thead>
<tbody>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/MuzioClementi_SonatinaOpus36No1_Part1.xml">Clementi, Sonatina op. 36 nº 1, primeiro movimento</a></td><td align="right">38</td><td align="right">2</td><td align="right">9 (7 a 13)</td><td align="right">19 (13 a 23)</td><td align="right">28 (21 a 33)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/Dichterliebe01.xml">Schumann, Dichterliebe nº 1</a></td><td align="right">27</td><td align="right">3</td><td align="right">16 (13 a 20)</td><td align="right">24 (19 a 30)</td><td align="right">41 (33 a 47)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ScottJoplin_The_Entertainer.xml">Joplin, The Entertainer</a></td><td align="right">92</td><td align="right">6</td><td align="right">34 (30 a 43)</td><td align="right">38 (32 a 43)</td><td align="right">73 (65 a 83)</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ActorPreludeSample.xml">Lee Actor, Prelude to a Tragedy (orquestra, 22 partes)</a></td><td align="right">41</td><td align="right">24</td><td align="right">77 (70 a 88)</td><td align="right">149 (139 a 193)</td><td align="right">226 (210 a 267)</td></tr>
</tbody>
</table>

As partituras são arquivos de teste do repositório do OSMD; o prelúdio de Actor é o maior deles. A primeira partitura depois que a página abre demora mais, enquanto o Chrome compila o código do OSMD: cerca de 90 ms em vez de 28 ms para a sonatina de Clementi, leitura e renderização juntas. É isso que as rodadas de aquecimento deixam de fora. O OSMD 2.3.1, medido do mesmo jeito, renderiza com diferença de até um milissegundo dessas medianas e leva de 8 a 11 % mais tempo para ler. Os tempos valem para este notebook; o [programa de medição e cada execução](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org/tree/main/benchmarks) estão no repositório deste site, então você pode medir na sua própria máquina.

<!-- speed-table:end -->

Celulares são mais lentos: de duas a três vezes mais tempo nas nossas medições anteriores. Desde o OSMD 2.0, as skylines que evitam que os símbolos colidam são calculadas geometricamente, em vez de lidas de volta de um canvas, o que deixou a renderização 1,8 vez mais rápida em média e até 4 vezes, dependendo da partitura.

Em partituras longas, mostre algo logo: `renderNext()` desenha o próximo lote de compassos e retorna até onde chegou, `enableIncrementalRenderingOnScroll()` o chama enquanto o usuário rola a página, e as opções `drawFromMeasureNumber` e `drawUpToMeasureNumber` desenham só um intervalo de compassos.

## Por que o OSMD desenha com um VexFlow 1.2.93 com patches?

Porque, para o OSMD, as versões mais novas ainda não desenham melhor, e a mudança custa caro.

O VexFlow 4 e o 5 trazem um novo formatador que espaça mais as notas. Nos nossos testes, muitas partituras ficam piores com ele e ocupam mais espaço, o que significa mais sistemas e mais páginas. O VexFlow 5 também desenha seus símbolos com uma fonte musical que a página carrega em tempo de execução, a Bravura ou outra fonte SMuFL. Qualquer fonte SMuFL funciona, uma vantagem real, mas a fonte precisa estar lá antes de a primeira nota ser desenhada. O VexFlow 1.2.93 traz seus símbolos como contornos no próprio código (a fonte Gonville, que ainda é a nossa preferida).

E há os nossos patches. O OSMD 3.0.0 altera 39 arquivos-fonte do VexFlow 1.2.93 (`src/VexFlowPatch`, copiados por cima do código do VexFlow antes do build do OSMD), e uma mudança significa portar cada uma dessas alterações. Um branch sobre o VexFlow 4 mostra até onde isso vai: [pull request #1139](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1139).

Por isso continuamos no nosso 1.2.93 com patches e corrigimos o que encontramos nele. Vamos olhar de novo quando um VexFlow mais novo trouxer um ganho claro para o OSMD.

Um número que você pode encontrar: muitos dos downloads semanais do VexFlow no npm são da versão 1.2.93. Isso diz pouco sobre qual VexFlow as pessoas escolhem, porque até a 2.3.1 cada instalação do OSMD baixava o VexFlow 1.2.93 como dependência. O VexFlow sempre veio dentro do build do OSMD; desde a 3.0, não é mais instalado junto ([pull request #2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)).

## O que o OSMD ainda não faz?

Quase todo MusicXML comum é renderizado. O que falta, em 21 de novembro de 2026:

- Algumas cabeças de nota especiais de percussão ([issue #1588](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues/1588), também nas [limitações do README](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay#limitations)).
- As marcações de pedal são renderizadas, tanto linhas quanto sinais, mas o pedal tonal (sostenuto) ainda não é lido, e o player de áudio do OSMD Extended não toca os pedais.

O OSMD é um renderizador, não um editor: você pode ocultar, colorir ou pular elementos no código, mas não mover nem adicionar notas. Linhas onduladas, trêmolos entre duas notas e ligaduras entre pautas chegaram no OSMD 2.0. Encontrou uma partitura que aparece errada? [Abra um issue](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) e anexe o arquivo.

## Posso carregar arquivos que meus usuários enviam?

Pode, mas trate-os como não confiáveis. `load()` aceita uma URL, uma string, um `Document` ou um `Blob` (um `File` vindo de um `<input type="file">` é um deles), e a promise é rejeitada com um `Error` quando o arquivo não pode ser lido: XML malformado (com a linha e a coluna do parser), um arquivo que não é MusicXML, um `.mxl` corrompido. Um arquivo que é XML válido, mas MusicXML defeituoso, ainda pode passar por `load()` e fazer `render()` lançar uma exceção. Capture os dois casos:

```js
try {
  await osmd.load(file);
  osmd.render();
} catch (error) {
  showError(`We can't show this file: ${error.message}`);
}
```

As proteções do OSMD contra arquivos maliciosos cobrem só duas coisas: travar a página (números com centenas de dígitos em um `<duration>` ou `<divisions>`) e esgotar a memória (um valor enorme em `<staves>`, `<staff-lines>` ou `<tremolo>`). As duas chegaram na 3.0 ([pull request #2008](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2008), [#2009](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2009)); na 2.x, alguns erros em `load()` eram lançados em vez de rejeitados ([#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)).

## Como uso o OSMD com React, Vue ou outro single-page app?

Crie uma instância por contêiner e chame `osmd.destroy()` quando o componente sair de cena. Ele cancela um `load()` que ainda está rodando, libera a partitura, remove os listeners do OSMD e os elementos dele e não mexe no resto do contêiner:

```js
// React
useEffect(() => {
  const osmd = new OpenSheetMusicDisplay(containerRef.current);
  osmd.load(url).then(() => osmd.render()).catch((error) => {
    if (error.name !== "AbortError") { // destroy() aborted the load: not an error
      console.error(error);
    }
  });
  return () => osmd.destroy();
}, [url]);
```

No Vue, chame `osmd.destroy()` na função de limpeza do effect que cria o OSMD, como faz o guia sobre Vue: o Vue executa essa limpeza também quando o componente é desmontado, então `onUnmounted` não é necessário. Depois de `destroy()`, a instância está encerrada: crie uma nova para mostrar uma partitura de novo. Com `autoResize` (ativado por padrão), o OSMD 3.0 só renderiza de novo quando a largura do contêiner muda, não a da janela: uma mudança só de altura não redesenha a partitura. `render()` ignora um contêiner oculto.

`destroy()` é novo na 3.0 ([pull request #1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)). Na 2.x, chame `osmd.clear()` e `osmd.dispose()` e depois esvazie o contêiner você mesmo.

## Posso transpor uma partitura?

Pode, no OSMD público. Defina uma calculadora de transposição, depois o número de semitons, depois renderize:

```js
import { OpenSheetMusicDisplay, IntervalTransposeCalculator } from "opensheetmusicdisplay";

osmd.TransposeCalculator = new IntervalTransposeCalculator();
osmd.Sheet.Transpose = 3; // up a minor third
osmd.render();
```

`IntervalTransposeCalculator` move cada nota pelo mesmo intervalo, como o "transpor cromaticamente" do MuseScore, de modo que uma nota fora do tom mantém a sua função. A `TransposeCalculator` padrão só conta semitons e escreve cada nota pela nova armadura de clave: um lá♯ em dó maior, transposto um tom abaixo para si bemol maior, vira lá♭ em vez de sol♯. Na 3.0, cada instância do OSMD tem a sua própria calculadora; na 2.x, uma calculadora era compartilhada por todas as instâncias da página ([pull request #2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)).

## Como dou zoom?

```js
osmd.Zoom = 0.8; // 80 %
osmd.render();
```

`Zoom` com Z maiúsculo, seguido de `render()`: o OSMD refaz o layout da partitura, então um zoom menor cabe mais compassos em uma linha. Na 3.0 o zoom continua quando você carrega outra partitura; até a 2.3.1, `load()` o voltava para 1.

## Posso colorir notas para dar feedback, como vermelho e verde?

Pode. Para mudanças instantâneas, altere diretamente o elemento SVG de uma nota: `osmd.cursor.GNotesUnderCursor()` devolve as notas embaixo do cursor, e o `getSVGGElement()` de cada uma devolve o desenho dela. A página da wiki [Exploring the Demo](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Exploring-the-Demo) mostra como. Para colorir a partitura inteira, use as opções `coloringMode`, `defaultColorNotehead` e `colorStemsLikeNoteheads` e depois renderize. O cursor percorre a partitura nota por nota, então você sempre sabe quais notas são as atuais.

Acender teclas em um teclado virtual não vem pronto; é um bom primeiro projeto, ou um trabalho de [desenvolvimento sob medida](/custom-development/).

## Posso sincronizar o OSMD com o meu próprio áudio, vídeo ou MIDI?

Não de fábrica, mas o OSMD dá o que você precisa. O iterador do cursor sabe onde está na partitura e em que andamento: `osmd.cursor.Iterator.CurrentEnrolledTimestamp` (em semibreves, com as repetições desdobradas) e `CurrentBpm`. Mova o cursor com `osmd.cursor.next()` sempre que o relógio do seu player passar pela próxima nota. O [stringsync](https://github.com/stringsync/stringsync) sincronizava áudio e vídeo desse jeito com um OSMD mais antigo.

O OSMD Extended, a [versão dos patrocinadores](/sponsor/), tem um player de áudio cujo cursor acompanha a música. Se você precisa de sincronia com áudio e vídeo já embutida, o alphaTab tem: veja [como o OSMD se compara](/compare/). Ouvir um teclado MIDI ou um microfone e comparar o que é tocado com a partitura é [desenvolvimento sob medida](/custom-development/).

## Um player hospedado em vez de uma biblioteca?

Flat e Soundslice vendem partituras como serviço. Você incorpora o player deles na sua página, suas partituras ficam na plataforma deles e você paga pelo número de usuários que o abrem a cada mês. Você ganha reprodução e, com o Soundslice, notação sincronizada com vídeo, sem construir nada disso.

Uma biblioteca como o OSMD roda dentro do seu app, com os seus próprios arquivos, offline se você quiser, e você pode ler e alterar cada linha dela. Você constrói o player em volta dela. Qual serve melhor depende de as partituras serem uma função do seu produto ou o produto em si. Os serviços e os preços deles estão em [como o OSMD se compara](/compare/).

## Quanta memória o player de áudio precisa?

Os sons custam memória para cada instrumento da partitura, então carregue-os quando o usuário clicar em Tocar, não quando a página abrir.

## Posso trocar o motor de som do player de áudio?

No OSMD Extended, pode: implemente a interface `IAudioPlayer` (`playSound`, `stopSound`, `loadSoundFont` e mais alguns métodos) e passe-a para o construtor do `PlaybackManager`. O player padrão usa amostras SoundFont.

## O OSMD lida com repetições, D.C., D.S. e coda?

Sim. O layout as desenha, e o player de áudio do OSMD Extended toca as repetições e os saltos na ordem certa, com o cursor acompanhando.

## Posso mostrar a partitura como uma linha contínua, ou como páginas?

Uma linha: passe a opção `renderSingleHorizontalStaffline: true` antes de carregar a partitura. O OSMD limita uma linha a 32.767 pixels de largura (`EngravingRules.SheetMaximumWidth`, o limite de tamanho do Canvas), então uma partitura muito longa continua em uma segunda linha.

Páginas: defina a opção `pageFormat`, por exemplo `"A4_P"` ou `"Letter_L"`. O OSMD empilha as páginas na vertical; para mostrar duas lado a lado, posicione os SVGs delas você mesmo.

## Posso alterar uma partitura depois que ela é lida e antes de ser desenhada?

Pode: um módulo que implementa `IAfterSheetReadingModule` recebe a partitura depois da leitura e antes da renderização. A maioria das outras mudanças passa pelas opções (`IOSMDOptions`) e por `EngravingRules`.

## O que muda quando atualizo da 2.x para a 3.0?

A 3.0 é uma versão major por causa de mudanças na API; ela também traz 31 correções de bugs, muitas delas no layout. A maioria dos apps atualiza sem nenhuma mudança. O que pode precisar de uma:

- 64 `EngravingRules` que não tinham efeito saíram, por exemplo `BeamWidth` e `StemMinLength`: remova as linhas que as definem ([pull request #2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)).
- A calculadora de transposição, a fábrica de símbolos e a tabela de volume das dinâmicas pertencem a cada instância, e não à página inteira ([#2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002), [#2006](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2006)).
- O OSMD registra os logs pelo seu próprio logger, chamado "OSMD": `setLogLevel()` não muda mais o logger raiz do loglevel nem grava em `localStorage` ([#2003](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2003)).
- O OSMD não acrescenta mais `last()`, `contains()` e `clear()` a `Array.prototype` ([#2001](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2001)).
- Membros obsoletos foram removidos, entre eles as opções de skyline com WebGL ([#2005](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2005)).
- Instalar o OSMD não instala mais `vexflow` e `loglevel`, que de qualquer forma vêm dentro do build dele: se o seu app importa um deles diretamente, adicione-o ao seu próprio `package.json` ([#2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)).
- Um `load()` substituído por outro `load()`, `clear()` ou `dispose()` é rejeitado com um `AbortError` em vez de ser resolvido, então o `.then(() => osmd.render())` dele não roda ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).
- Erros com uma string ou um documento XML rejeitam a promise de `load()` em vez de serem lançados, com mensagens novas ([#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)).
- `load()` e `clear()` mantêm `osmd.Zoom` em vez de voltá-lo para 1 ([#1999](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1999)).
- `render()` remove do contêiner só as páginas do próprio OSMD, então os seus elementos que estão nele continuam; com `autoResize`, o OSMD acompanha a largura do contêiner, não só a da janela ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).
- Novidades: `destroy()` e a opção `onRender` ([#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)).

As [notas da versão 3.0.0](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0) listam cada mudança incompatível e as correções de bugs.

## Posso usar o OSMD em um app comercial de código fechado?

Pode. O OSMD é BSD-3-Clause: use em qualquer lugar e mantenha o aviso de licença. O OSMD Extended, a versão dos patrocinadores, tem termos próprios, explicados na [página de patrocínio](/sponsor/).

## MusicXML ou MEI?

MusicXML é o formato que os programas de notação trocam entre si: MuseScore, Finale, Sibelius e Dorico exportam todos nele. MEI (da Music Encoding Initiative) é um formato XML feito para edições acadêmicas: ele pode registrar fontes, variantes e decisões editoriais, para as quais o MusicXML não tem elementos.

O OSMD lê MusicXML e `.mxl` compactado. Se as suas fontes estão em MEI ou Humdrum, o Verovio serve melhor; ele também lê MusicXML. Veja [como o OSMD se compara](/compare/).
