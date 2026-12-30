/** The comparison in português (Brasil) (original: src/i18n/en/compare.ts). AI draft, native review pending. */
import type en from '../en/compare';

export default {
  "title": "Como o OSMD se compara",
  "seoTitle": "OSMD, VexFlow, Verovio, alphaTab e abcjs",
  "description": "O OpenSheetMusicDisplay comparado com VexFlow, Verovio, alphaTab e abcjs: formatos, layout, reprodução, braille, licença, quando escolher qual. Cada célula cita a fonte.",
  "kicker": "Como o OSMD se compara",
  "h1": "Cinco bibliotecas desenham partituras no navegador. Qual delas serve?",
  "lead": "OSMD, VexFlow, Verovio, alphaTab e abcjs resolvem problemas diferentes. Nós mantemos uma delas, por isso cada célula abaixo leva à documentação ou ao código do próprio projeto. Encontrou algo errado ou desatualizado? Escreva para {email} e corrigimos em até uma semana.",
  "table": {
    "caption": "OSMD comparado com VexFlow, Verovio, alphaTab e abcjs",
    "criterion": "Critério",
    "source": "fonte",
    "sourceLabel": "Fonte para {library}, {row}",
    "checked": "(conferido em {date})",
    "note": "Cada célula foi conferida em {date} com {versions}, a não ser que mostre outra data. Downloads: npm, de {start} a {end}; estrelas: GitHub, lidas em {asOf}. “Nada encontrado” quer dizer nada na documentação do projeto nem numa busca no código do branch padrão (o GitHub pede login para buscar no código). Conferimos cada célula de novo a cada trimestre."
  },
  "rows": {
    "input": {
      "label": "Formatos de entrada",
      "cells": {
        "osmd": "MusicXML, .mxl compactado",
        "vexflow": "Sem importação de arquivos: você escreve as notas com a API JavaScript dele ou com texto EasyScore, e a documentação diz que o EasyScore não traz importação de MusicXML",
        "verovio": "MEI (nativo), MusicXML inclusive .mxl, Humdrum, ABC, Plaine & Easie, CMME, MuseData, EsAC",
        "alphatab": "Guitar Pro 3 a 8, MusicXML inclusive .mxl, Capella .capx, texto alphaTex",
        "abcjs": "Só texto ABC"
      }
    },
    "layout": {
      "label": "Diagrama uma partitura inteira",
      "cells": {
        "osmd": "Quebras de linha, de sistema e de página automáticas; refaz o layout quando o tamanho muda (autoResize, ativado por padrão)",
        "vexflow": "Você monta pautas e compassos no código. Desde a 5.1, um Sheet opcional distribui os compassos que você montou em linhas de largura definida",
        "verovio": "Quebras de página e de sistema automáticas (opção breaks, \"auto\" por padrão); chame redoLayout() depois de mudar o tamanho ou o zoom",
        "alphatab": "Layouts de página, horizontal e parchment; refaz o layout quando o contêiner muda de largura",
        "abcjs": "Quebras de linha vindas do código ABC, ou automáticas com wrap; responsivo: \"resize\" ajusta à largura"
      }
    },
    "playback": {
      "label": "Reprodução de áudio com cursor",
      "cells": {
        "osmd": "Na versão dos patrocinadores (OSMD Extended), a partir do nível de {price_enthusiast} do GitHub Sponsors. O OSMD público tem uma API de cursor visual, sem áudio.",
        "vexflow": "Nada encontrado",
        "verovio": "Nada embutido; gera MIDI e um timemap para o seu próprio player",
        "alphatab": "Grátis e embutida: sintetizador SoundFont, cursor por batida, loop, sincronia com o seu próprio áudio ou vídeo",
        "abcjs": "Grátis e embutida: sintetizador e callbacks de cursor"
      }
    },
    "braille": {
      "label": "Musicografia braille",
      "cells": {
        "osmd": "Sim, no OSMD público desde a 2.1.1: BANA Music Braille Code 2015, saída em Unicode",
        "vexflow": "Nada encontrado",
        "verovio": "Nada encontrado",
        "alphatab": "Nada encontrado",
        "abcjs": "Nada encontrado"
      }
    },
    "license": {
      "label": "Licença",
      "cells": {
        "osmd": "BSD-3-Clause: apps de código fechado OK, mantenha o aviso",
        "vexflow": "MIT: apps de código fechado OK, mantenha o aviso",
        "verovio": "LGPL-3.0-only: apps de código fechado OK com o Verovio como biblioteca separada e substituível; alterações no Verovio são compartilhadas",
        "alphatab": "MPL-2.0: apps de código fechado OK, arquivos do alphaTab alterados continuam abertos. As partituras desenhadas levam um pequeno crédito \"♪ alphaTab.net\" que o projeto pede para manter visível, e ele planeja mudar para uma licença com cláusula de atribuição (CPAL-1.0 ou parecida).",
        "abcjs": "MIT: apps de código fechado OK, mantenha o aviso"
      }
    },
    "output": {
      "label": "Saída",
      "cells": {
        "osmd": "SVG (padrão) ou Canvas no navegador; SVG ou PNG em um servidor; musicografia braille como texto Unicode",
        "vexflow": "SVG, Canvas; PNG ou PDF no Node; desde a 5.1, uma exportação SVG com os símbolos como paths, sem precisar de fontes",
        "verovio": "SVG, MIDI, MEI, Humdrum, Plaine & Easie, timemap em JSON",
        "alphatab": "SVG, Canvas, PNG (alphaSkia); exporta Guitar Pro 7+, alphaTex, MIDI e áudio",
        "abcjs": "SVG, arquivo MIDI, WAV"
      }
    },
    "runtime": {
      "label": "Linguagem e ambiente",
      "cells": {
        "osmd": "TypeScript e JavaScript; desenha com um VexFlow 1.2.93 com patches",
        "vexflow": "TypeScript e JavaScript, navegador e Node",
        "verovio": "C++20; JavaScript via WebAssembly; bindings para Python, Java, Swift e Go; linha de comando",
        "alphatab": "Um único núcleo em TypeScript, também compilado para .NET e para Kotlin no Android",
        "abcjs": "JavaScript"
      }
    },
    "headless": {
      "label": "Headless, em um servidor",
      "cells": {
        "osmd": "Node com jsdom: SVG, ou PNG com @napi-rs/canvas",
        "vexflow": "Node com jsdom e node-canvas (PNG, PDF)",
        "verovio": "Node (WebAssembly), Python, C++, linha de comando",
        "alphatab": "Node (SVG; PNG via alphaSkia); .NET e Android via Skia",
        "abcjs": "Não documentado; o FAQ diz para rodá-lo no cliente em apps renderizados no servidor"
      }
    },
    "tabs": {
      "label": "Tablatura de guitarra",
      "cells": {
        "osmd": "Sim, a partir do MusicXML",
        "vexflow": "Sim (TabStave, TabNote)",
        "verovio": "Sim: tablatura de guitarra e de alaúde (francesa, italiana), a partir do MEI 5.1 e do MusicXML",
        "alphatab": "Sim, uma função central: tablatura de guitarra, baixo e bateria",
        "abcjs": "Sim, gerada a partir das notas: guitarra (E A D G B E), violino e bandolim (G D A E)"
      }
    },
    "jianpu": {
      "label": "Jianpu (notação numérica)",
      "cells": {
        "osmd": "Só na versão dos patrocinadores",
        "vexflow": "Nada encontrado",
        "verovio": "Nada encontrado",
        "alphatab": "Sim, grátis (showNumbered, desde a 1.4)",
        "abcjs": "Nada encontrado"
      }
    },
    "editing": {
      "label": "Edição",
      "cells": {
        "osmd": "Não, é um renderizador; cores e visibilidade podem ser alteradas no código",
        "vexflow": "Não: uma API de desenho; a documentação diz que o EasyScore não traz um modelo de partitura editável",
        "verovio": "API de edição experimental e um protótipo de editor",
        "alphatab": "Sem interface de edição; altere o modelo de dados no código ou edite o texto alphaTex",
        "abcjs": "Sim, como texto ABC: um editor embutido com renderização ao vivo; as notas podem ser arrastadas"
      }
    },
    "maintainer": {
      "label": "Mantido por",
      "cells": {
        "osmd": "PhonicScore, uma empresa de tecnologia musical em Viena; GitHub Sponsors",
        "vexflow": "Ron Yeh e Rodrigo Vilar; criado por Mohit Muthanna Cheppudira em 2010",
        "verovio": "RISM Digital Center, uma infraestrutura de pesquisa financiada pela Swiss National Science Foundation",
        "alphatab": "Daniel Kuschny, quase sempre sozinho, ao lado de um emprego em tempo integral; o alphaTab não aceita pagamentos nem doações",
        "abcjs": "Paul Rosen e Gregory Dyke; GitHub Sponsors"
      }
    }
  },
  "downloads": {
    "label": "Downloads no npm por semana · estrelas no GitHub",
    "vexflow": "{downloads} · {stars} (vexflow/vexflow; o original 0xfe/vexflow tem {original})"
  },
  "findingsH2": "O que chama a atenção",
  "findings": [
    "Das cinco, só o OSMD gera musicografia braille. Ela está no OSMD público, grátis, desde a 2.1.1.",
    "O alphaTab desenha jianpu e reproduz áudio, as duas coisas de graça, e o abcjs reproduz áudio de graça. No OSMD, as duas coisas estão na versão dos patrocinadores.",
    "O OSMD desenha com um VexFlow 1.2.93 com patches, não com o VexFlow 5. A primeira pergunta abaixo explica por quê.",
    "Os downloads do VexFlow no npm não indicam qual versão do VexFlow as pessoas escolhem: até a 2.3.1, cada instalação do OSMD baixava o VexFlow 1.2.93 como dependência, então muitos desses downloads são do próprio OSMD. O VexFlow sempre veio dentro do build do OSMD; desde a 3.0, não é mais instalado junto."
  ],
  "bestFitH2": "Quando escolher qual",
  "bestFit": {
    "osmd": "Você tem MusicXML e quer o layout feito automaticamente, no navegador ou em um servidor, com musicografia braille, sob BSD-3. Reprodução, jianpu e OSMD Native para React Native, iOS e Android vêm com a versão dos patrocinadores.",
    "vexflow": "Você gera a notação no código e quer posicionar cada elemento por conta própria.",
    "verovio": "Suas fontes são MEI ou Humdrum, você precisa de pipelines em Python ou C++ ou publica edições acadêmicas e de música antiga.",
    "alphatab": "Você trabalha com arquivos do Guitar Pro e tablaturas, quer reprodução embutida ou jianpu de graça ou cria apps nativos em .NET ou Android, e o crédito que ele pede combina com o seu app.",
    "abcjs": "Sua música existe como texto ABC (folk, músicas tradicionais, cancioneiros) e seus usuários a digitam."
  },
  "questionsH2": "Perguntas",
  "questions": [
    {
      "q": "Por que o OSMD desenha com um VexFlow 1.2.93 com patches?",
      "a": "O VexFlow mais novo espaça mais as notas: nos nossos testes, muitas partituras ficam piores e ocupam mais espaço. O VexFlow 5 também precisa de uma fonte musical carregada em tempo de execução e ainda não traz um ganho claro para o OSMD, enquanto uma mudança significaria portar nossas alterações para 39 arquivos dele. Por isso continuamos no nosso 1.2.93 com patches. <a href=\"{faq}#why-does-osmd-draw-with-a-patched-vexflow-1293\">A resposta completa</a>."
    },
    {
      "q": "MusicXML ou MEI?",
      "a": "A maioria dos programas de notação exporta MusicXML, entre eles MuseScore, Finale, Sibelius e Dorico. O MEI é usado principalmente em edições acadêmicas: com fontes em MEI, escolha o Verovio. <a href=\"{faq}#musicxml-or-mei\">A resposta completa</a>."
    },
    {
      "q": "Um player hospedado em vez de uma biblioteca?",
      "a": "Flat e Soundslice são serviços: você incorpora o player deles, suas partituras ficam na plataforma deles e você paga por usuário. Uma biblioteca roda no seu app, com os seus arquivos, e você pode ler e alterar o código dela. <a href=\"{faq}#a-hosted-player-instead-of-a-library\">A resposta completa</a>."
    },
    {
      "q": "Sincronia com áudio e vídeo?",
      "a": "Embutida no alphaTab. Com o OSMD, você move o cursor pelo relógio do seu próprio player, usando os tempos e o andamento que o OSMD lê da partitura; o OSMD Extended, a versão dos patrocinadores, tem um player de áudio próprio. <a href=\"{faq}#can-i-sync-osmd-with-my-own-audio-video-or-midi\">A resposta completa</a>."
    }
  ],
  "faqMore": "Mais no {link}.",
  "faqLink": "FAQ para desenvolvedores",
  "servicesH2": "Serviços hospedados, não bibliotecas",
  "servicesLead": "Se você prefere incorporar um player hospedado a distribuir uma biblioteca, estes vendem um player hospedado para partituras. Suas partituras e seus usuários ficam na plataforma deles.",
  "services": {
    "flat": "Um visualizador e editor hospedado que você incorpora, cobrado pelo número de usuários únicos por mês; uma API REST grátis para partituras guardadas no Flat; e OMR que transforma PDFs e fotos em MusicXML ou MIDI.",
    "soundslice": "Um player hospedado com notação sincronizada com vídeo, licenciado para sites de ensino pelo número de usuários únicos por mês (US$ 100 por mês pelos primeiros 200 e 50 centavos de dólar por cada usuário a mais, em 21/11/2026)."
  },
  "maintainersH2": "Mantenedores: digam onde erramos",
  "maintainers": "Se você mantém o VexFlow, o Verovio, o alphaTab ou o abcjs e uma célula está errada ou desatualizada, escreva para {email}. Corrigimos em até uma semana, com a fonte que você indicar."
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'c857a9b45350';
