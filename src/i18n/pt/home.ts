/** The home page in português (Brasil) (original: src/i18n/en/home.ts). AI draft, native review pending. */
import type en from '../en/home';

export default {
  "seoTitle": "Partituras MusicXML no navegador",
  "description": "OSMD é a biblioteca de código aberto em TypeScript que transforma MusicXML em partituras no navegador e no Node.js. Grátis sob BSD-3, mantida em Viena desde 2016.",
  "kicker": "Código aberto · MusicXML · TypeScript",
  "h1": "Partituras para o seu app web, direto do MusicXML.",
  "lead": "O OpenSheetMusicDisplay (OSMD) desenha MusicXML no navegador e no Node.js. É grátis sob a licença BSD-3, feito sobre o VexFlow, e nós o mantemos em Viena desde 2016. A partitura desta página é o OSMD rodando ao vivo: dê zoom e converta para braille de graça, ou clique em Tocar para ouvir o OSMD Extended, a versão que nossos patrocinadores recebem.",
  "ctaStart": "Começar",
  "ctaDemos": "Ver as demos",
  "caption": "Muzio Clementi, Sonatina em dó maior, op. 36 nº 1, primeiro movimento.",
  "hero": {
    "version": "Versão {version}, lançada em {date}",
    "star": "Dar uma estrela no GitHub",
    "stars": { "zero": "{count} estrelas", "one": "{count} estrela", "other": "{count} estrelas" }
  },
  "stats": {
    "npm": "downloads no npm, últimos 30 dias",
    "stars": "estrelas no GitHub",
    "contributors": "contribuidores",
    "sponsors": "patrocinadores no GitHub",
    "version": "versão atual",
    "released": "lançada em {date}"
  },
  "trusted": {
    "h2": "Quem confia no OSMD",
    "own": "Nossos próprios projetos"
  },
  "start": {
    "kicker": "Começar",
    "h2": "Sua primeira partitura em sete linhas.",
    "text": "Instale pelo npm, indique ao OSMD um contêiner e um arquivo MusicXML e desenhe. Funciona com React, Vue, Angular, Svelte ou sem framework, e já vem com os tipos do TypeScript.",
    "guide": "Ler o guia",
    "api": "Referência da API",
    "terminal": "terminal"
  },
  "free": {
    "kicker": "Grátis e de código aberto",
    "h2": "Dez anos de casos especiais de editoração, grátis para você.",
    "text": "Tudo desta lista está no pacote do npm, sob a licença BSD-3. Cada cartão leva a um lugar onde você já pode ver funcionando.",
    "items": {
      "render": {
        "title": "De MusicXML para partitura",
        "text": "Carregue .musicxml ou .mxl compactado e receba um SVG que se ajusta à largura disponível. No navegador, ou sem navegador no Node.js, para prévias e impressão.",
        "link": "A partitura no topo desta página"
      },
      "braille": {
        "title": "Musicografia braille",
        "text": "Converta o mesmo arquivo em musicografia braille para pessoas cegas ou com baixa visão. O OSMD público faz isso desde a versão 2.1.1.",
        "link": "Clique em Braille na partitura acima"
      },
      "transpose": {
        "title": "Transposição por intervalo",
        "text": "Transponha por semitons, ou por intervalo para que a grafia siga o novo tom: um tom abaixo, um lá♯ em dó maior vira sol♯, não lá♭.",
        "link": "Experimente na demo pública"
      },
      "pedals": {
        "title": "Marcações de pedal",
        "text": "Sinais Ped., linhas de pedal e os dois juntos, continuando depois das quebras de sistema e sem colidir com as barras de ligação abaixo da pauta.",
        "link": "Escolha “OSMD Function Test - Pedals” na demo pública"
      },
      "wavy": {
        "title": "Linhas onduladas",
        "text": "Linhas de trinado que começam na nota principal, e não numa nota de ornamento antes dela, e continuam depois das quebras de sistema.",
        "link": "Escolha “OSMD Function Test - Ornaments” na demo pública"
      },
      "cursor": {
        "title": "Cursor e cores",
        "text": "Percorra a partitura nota por nota e pinte notas, hastes e cabeças de nota pelo seu código ou pelo arquivo.",
        "link": "Show e Next em “Cursor controls” na demo pública"
      }
    }
  },
  "sponsor": {
    "kicker": "Para patrocinadores",
    "h2": "Patrocinadores mantêm o OSMD vivo e recebem mais dele.",
    "text": "O OSMD é grátis porque empresas e desenvolvedores o patrocinam. Patrocinadores recebem o OSMD Extended, nossa versão com as funções abaixo, além de suporte de quem escreve o código. Empresas podem escolher uma licença empresarial, cobrada anualmente, com fatura.",
    "cta": "Níveis de patrocínio e licença empresarial",
    "items": {
      "playback": {
        "title": "Reprodução",
        "text": "Tocar, pausar, andamento, metrônomo, loops e um mixer com volume para cada parte, com o cursor acompanhando a música. Clique em Tocar acima para ouvir."
      },
      "export": {
        "title": "Exportação de áudio",
        "text": "Salve uma partitura como WAV ou MP3, gerada no navegador com os mesmos sons do player."
      },
      "jianpu": {
        "title": "Jianpu",
        "text": "Notação numérica para leitores na China e em toda a Ásia, em uma versão própria do OSMD Extended."
      },
      "annotations": {
        "title": "Anotações (acesso antecipado)",
        "text": "Comentários e símbolos na partitura, em camadas que você salva e carrega como arquivos. Cada um continua preso ao seu tempo do compasso quando o layout muda."
      },
      "native": {
        "title": "OSMD Native",
        "text": "OSMD em apps com React Native, iOS (Swift) e Android (Kotlin)."
      }
    }
  },
  "showcase": {
    "kicker": "Feito com OSMD",
    "h2": "O que as pessoas constroem com ele.",
    "all": "Todos os projetos",
    "noteBefore": "Construiu algo com o OSMD?",
    "noteLink": "Adicione com um pull request",
    "noteAfter": ": nós revisamos, testamos e enviamos sugestões antes de publicar."
  },
  "wall": {
    "kicker": "Patrocinadores",
    "h2": "Os patrocinadores que mantêm o OSMD vivo.",
    "label": "Patrocinadores com logo",
    "link": "Todos os patrocinadores"
  },
  "custom": {
    "kicker": "Desenvolvimento sob medida",
    "h2": "Precisa que o OSMD faça mais? Nós o mantemos.",
    "text": "Sabemos onde estão os limites do OSMD e como movê-los. Empresas nos contratam para funções sob medida, integrações, desempenho, apps móveis, reprodução e feedback de estudo que compara o que um músico toca com a partitura.",
    "cta": "Conte sobre o seu projeto"
  },
  "community": {
    "kicker": "Comunidade",
    "h2": "Perguntas, respostas e o que vem por aí.",
    "discord": {
      "title": "Discord",
      "text": "Pergunte à equipe e a outros desenvolvedores, mostre o que você constrói e saiba das novas versões primeiro."
    },
    "github": {
      "title": "GitHub",
      "text": "Relate uma partitura que aparece errada, leia o código, envie um pull request."
    },
    "contribute": {
      "title": "Contribuir",
      "text": "Adicione seu projeto à página de projetos, traduza este site ou resolva um issue."
    },
    "updates": {
      "h3": "Novidades recentes",
      "all": "Todos os posts"
    }
  },
  "compare": {
    "kicker": "Comparativo",
    "h2": "OSMD, VexFlow, Verovio, alphaTab, abcjs.",
    "link": "Comparativo completo com fontes",
    "text": "Cinco bibliotecas de código aberto desenham partituras no navegador, cada uma feita para uma tarefa diferente. Aqui estão as maiores diferenças; o comparativo completo liga cada dado à documentação do próprio projeto.",
    "caption": "OSMD comparado com VexFlow, Verovio, alphaTab e abcjs, versão curta",
    "rows": {
      "input": "Lê MusicXML",
      "layout": "Diagrama uma partitura inteira a partir de um arquivo",
      "playback": "Reprodução com cursor",
      "braille": "Musicografia braille",
      "license": "Licença"
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'ffa6ccd109fb';
