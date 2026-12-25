---
tagline: "Estude piano no navegador: o app espera a nota certa, com partitura ou notas que caem e um teclado MIDI ou na tela."
imageAlt: A visualização “Notes” do NoteCascade com o tema de abertura de Für Elise em uma só linha, as notas tocadas em verde, um cursor vermelho nas duas notas seguintes e, embaixo, um teclado de piano que mostra quais teclas pressionar.
sourceHash: d887e39248d7
---

## Sobre

O NoteCascade é um app para estudar piano que roda no navegador. Você abre uma peça da biblioteca dele ou o seu próprio arquivo MIDI ou MusicXML, e o app espera até você pressionar a tecla certa. Você pode estudar uma mão só, repetir os compassos que escolher, mudar o andamento ou tocar com um metrônomo, que marca as notas adiantadas, atrasadas e perdidas.

Cada peça tem duas visualizações: a partitura e, para quem ainda não lê partitura, notas que caem sobre um teclado. O app funciona com um teclado MIDI no Chrome ou no Edge, com as teclas na tela ou com as letras de um teclado de computador.

A biblioteca e os seus próprios arquivos MIDI e MusicXML são grátis e abrem sem conta. Transformar fotos e páginas de PDF de partituras em notas exige uma conta e consome créditos.

## Como usa o OSMD

O OSMD desenha a partitura enquanto você toca. O NoteCascade escreve cada peça como MusicXML, o OSMD a renderiza como página ou como uma única linha horizontal, e o cursor do OSMD fica nas próximas notas a tocar. As notas tocadas mudam de cor por meio das notas gráficas.

Quando uma peça é carregada, o app percorre a partitura uma vez com o cursor do OSMD e guarda onde cada nota está desenhada. Com o metrônomo ligado, a linha se move embaixo de uma marca fixa, e o NoteCascade desloca as notas renderizadas para que a mesma duração ocupe a mesma largura.

## Trabalhando com o OSMD

O cursor e o seu iterador nos deram tudo de que precisávamos para relacionar as notas desenhadas com as notas da peça. Uma opção para espaçar as notas proporcionalmente à duração ajudaria apps em que a partitura rola seguindo um relógio.
