---
tagline: Toque uma peça a partir da partitura com um dedo só. Cada tecla pressionada soa a próxima nota ou o próximo acorde de um arquivo MusicXML.
imageAlt: EasyPlay28 com a partitura de exemplo, o coral a quatro vozes de Bach "Aus meines Herzens Grunde", renderizado pelo OSMD. Um cursor verde marca o acorde que a última tecla tocou; acima da partitura ficam controles de arquivo, afinação, visualização, volume e zoom.
sourceHash: 8e29947a632f
---

## Sobre

O EasyPlay28 deixa você tocar uma partitura sem saber onde ficam as notas. Carregue um arquivo MusicXML, ou fique com o coral de Bach com que ele abre, e pressione qualquer tecla ou toque na partitura: cada toque soa a próxima nota ou o próximo acorde, que continua soando até você soltar. Você toca o ritmo, a partitura fornece as alturas. As setas andam para trás e para a frente, e há configurações de afinação, volume, zoom, visualização em página ou na horizontal e um salto para qualquer compasso.

Michael Chu o criou como parte de uma série numerada de experimentos EasyPlay. O código-fonte é público no GitHub, sem licença. Ele roda no navegador.

## Como usa o OSMD

O OSMD renderiza a partitura, e o cursor do OSMD comanda a execução: cada tecla pressionada move o cursor para o próximo acorde, lê as notas embaixo dele e passa as alturas para o gerador de som do próprio EasyPlay. A página traz um build de desenvolvimento do OSMD 1.7.4.
