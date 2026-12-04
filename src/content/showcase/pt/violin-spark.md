---
tagline: Violinistas podem ver qual corda e qual dedo usar enquanto leem uma partitura no iPhone ou iPad.
imageAlt: Canção de Ninar de Brahms no iPad, com os nomes das cordas e os números dos dedos embaixo das notas. A nota E4 selecionada está marcada como primeiro dedo na corda ré.
sourceHash: b1510414a40b
---

## Sobre

O Violin Spark ajuda violinistas a relacionar as notas da pauta com as posições dos dedos no instrumento. Toque em uma nota para ver juntos a altura, a corda e o dedo dela. Na captura de tela do iPad com a *Canção de Ninar de Brahms*, o E4 destacado é tocado com o primeiro dedo na corda ré. Na App Store, o app aparece como *Violin Fingering: Sheet Music*.

## Como usa o OSMD

O OpenSheetMusicDisplay 2.1.2 faz a editoração de partituras MusicXML em SVG. Depois de cada layout, o Violin Spark lê `AbsolutePosition.x` de cada nota gráfica. Ele usa essa coordenada para centralizar a corda e o dedo embaixo da cabeça de nota em uma camada SVG separada, e os limites das pautas do OSMD para manter os rótulos longe da notação. Os rótulos continuam alinhados quando quem toca aumenta o zoom ou um compasso passa para a linha seguinte.

O app mantém os dedilhados escritos no MusicXML e, dentro da extensão do violino que ele abrange, sugere uma corda e um dedo para as notas sem dedilhado. Você pode ligar e desligar os rótulos no [trecho anotado de *Scarborough Fair*](https://a442.org/#osmd).
