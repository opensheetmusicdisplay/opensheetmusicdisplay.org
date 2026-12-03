/** The custom development page in português (Brasil) (original: src/i18n/en/custom-development.ts). AI draft, native review pending. */
import type en from '../en/custom-development';

export default {
  "seoTitle": "Desenvolvimento sob medida da equipe OSMD",
  "title": "Desenvolvimento sob medida",
  "description": "A equipe que mantém o OpenSheetMusicDisplay cria o que o OSMD ainda não faz: funções de notação, integrações, velocidade, apps móveis, reprodução e feedback de estudo.",
  "kicker": "Desenvolvimento sob medida",
  "h1": "Mantemos o OSMD. Contrate nossa equipe para construir o que ele ainda não faz.",
  "lead": "A maioria das empresas que nos escrevem já usa o OSMD e esbarrou em um limite: um caso especial de notação, uma partitura que demora demais para renderizar, uma função que ninguém construiu. Somos a {company}, em Viena, a equipe por trás do OSMD desde 2016, e construir sobre ele é o nosso trabalho do dia a dia.",
  "cta": "Conte sobre o seu projeto",
  "offers": {
    "h2": "O que construímos para empresas",
    "items": [
      {
        "title": "Funções que faltam no OSMD",
        "text": "Um elemento de notação, uma regra de layout, uma exportação de que o seu produto precisa. Construímos no próprio código do OSMD e, quando ajuda a todos, vai para o próprio OSMD, assim você não precisa manter uma cópia modificada."
      },
      {
        "title": "Integrações",
        "text": "O OSMD no seu app React, Vue ou Angular, em um web component ou em um servidor que gera imagens no Node.js, sem navegador. Adaptamos tudo aos seus dados, ao seu layout e aos dispositivos dos seus usuários."
      },
      {
        "title": "Desempenho",
        "text": "Medimos o desempenho com as suas partituras reais e corrigimos o que está lento. Uma correção recente no OSMD público: ocultar e mostrar todas as 2.945 notas de uma partitura de teste no Firefox passou de 5,2 segundos para 10 milissegundos ({link})."
      },
      {
        "title": "Apps móveis",
        "text": "Apps para iOS e Android com partituras no centro. Lançamos os nossos próprios desde 2015, e o OSMD Native, parte da versão dos patrocinadores, leva o OSMD a projetos React Native, iOS e Android."
      },
      {
        "title": "Reprodução",
        "text": "O player de áudio do OSMD Extended, a versão dos patrocinadores, toca a partitura enquanto um cursor a acompanha, e exporta WAV e MP3. Nós o adaptamos aos seus sons e à sua interface."
      },
      {
        "title": "Feedback de estudo",
        "text": "Um app que escuta enquanto alguém toca e confere cada nota, em altura e em tempo, com a partitura que a pessoa tem à frente. Ele compara a execução com um MusicXML existente; não escreve partituras a partir do áudio."
      }
    ],
    "linkLabel": "pull request #1879"
  },
  "cases": {
    "h2": "Quatro projetos que construímos",
    "intro": "O que construímos para quatro dos nossos clientes está abaixo.",
    "factsLabel": "Em números",
    "items": [
      {
        "label": "Para a OKTAV, um serviço digital de partituras",
        "title": "Versões para iniciantes de um catálogo de piano, escritas por um agente de IA",
        "text": "O serviço queria versões mais fáceis das suas peças para piano sem fazer o arranjo de cada uma à mão. Construímos um agente de IA que lê uma partitura MusicXML e escreve uma mais simples, um compasso por vez: a melodia fica, a harmonia segue o original e as regras do serviço para peças de iniciantes são respeitadas, como tonalidades com poucos acidentes, nenhuma quiáltera e no máximo três notas ao mesmo tempo em cada mão. Um editor pode intervir durante a execução. O OSMD mostra o original e a versão mais simples lado a lado e toca as duas.",
        "facts": ["36 ferramentas de MusicXML com que o agente trabalha", "11 verificações pelas quais cada resultado passa antes da exportação", "228 testes automatizados"]
      },
      {
        "label": "Para o MyGroove, um app de educação musical",
        "title": "Feedback sobre o que os alunos tocam, em seis instrumentos",
        "text": "Os alunos tocam acompanhando a partitura, e o app mostra quais notas eles acertaram. Desde 2022 construímos o reconhecimento por trás disso: ele escuta teclado, bateria, baixo, guitarra, voz e percussão e compara o que ouve com a partitura, nota por nota. Para bateria, percussão e guitarra treinamos nossos próprios modelos, e em 2025 adicionamos os flams.",
        "facts": ["6 instrumentos", "Desde 2022", "Modelos próprios para bateria, percussão e guitarra"]
      },
      {
        "label": "Para a Parsons Music, uma empresa de música em Hong Kong",
        "title": "Jianpu a partir do mesmo MusicXML",
        "text": "O cliente precisava de jianpu, a notação numérica, a partir dos mesmos arquivos MusicXML que lhe dão a notação em pauta. Construímos isso no OSMD: números para os graus da escala, pontos para a oitava, sublinhados para colcheias e semicolcheias, a tonalidade como \"1 = C\", articulações acima dos números e reprodução pelo player de áudio dos patrocinadores. Faz parte do OSMD Extended, então todo patrocinador também tem acesso a ele.",
        "facts": ["No OSMD Extended desde 2024", "34 partituras de teste para a editoração"]
      },
      {
        "label": "Para a MARSCHPAT, partituras digitais para bandas",
        "title": "Partes de banda em leitores E-Ink",
        "text": "A MARSCHPAT gerencia as partituras de uma banda e mostra a cada músico a sua parte em um leitor E-Ink, um tablet ou um celular. Em 2020, construímos a renderização para isso: um layout pensado para música de banda, e MusicXML transformado em imagens finais para leitores E-Ink de vários tamanhos e para celulares e tablets, cada parte ajustada à tela em que aparecia. Também ajustamos a reprodução para música de banda, suas articulações e sons, para que regente e músicos pudessem ouvir uma peça enquanto a preparavam."
      }
    ]
  },
  "process": {
    "h2": "Como funciona um projeto",
    "steps": [
      {
        "title": "Você nos escreve",
        "text": "Poucas linhas bastam: o que você constrói, onde o OSMD não dá conta, o seu prazo. Respondemos em até dois dias úteis."
      },
      {
        "title": "Uma chamada com os desenvolvedores",
        "text": "Você fala com as pessoas que escrevem o OSMD, não com uma equipe de vendas. Olhamos juntos as suas partituras e o seu código."
      },
      {
        "title": "Escopo e estimativa, por escrito",
        "text": "Divididos em etapas, cada uma com o seu próprio resultado, para que você possa parar depois de qualquer uma delas."
      }
    ]
  },
  "form": {
    "h2": "Conte sobre o seu projeto",
    "promise": "Respondemos em até dois dias úteis, por e-mail.",
    "orEmail": "Prefere e-mail? Escreva para {email}.",
    "closed": "O formulário ainda não está aberto. Enquanto isso, escreva para {email}: respondemos em até dois dias úteis.",
    "noscript": "Este formulário precisa de JavaScript para a verificação antispam. Sem JavaScript, escreva para {email}.",
    "required": "Todos os campos são obrigatórios, exceto os marcados como opcionais.",
    "firstName": "Nome",
    "lastName": "Sobrenome",
    "email": "E-mail",
    "confirmEmail": "Repita o e-mail",
    "message": "O que você quer construir?",
    "messageHint": "O que o seu produto faz, onde o OSMD não dá conta, uma partitura que mostre isso (um link serve). Até 5.000 caracteres.",
    "optional": "(opcional)",
    "choose": "Escolha uma opção",
    "projectType": "Tipo de projeto",
    "projectTypes": [
      { "value": "feature", "label": "Uma função que falta no OSMD" },
      { "value": "integration", "label": "Integração no nosso produto" },
      { "value": "performance", "label": "Desempenho" },
      { "value": "mobile", "label": "Um app móvel" },
      { "value": "playback", "label": "Reprodução ou exportação de áudio" },
      { "value": "practice", "label": "Feedback de estudo" },
      { "value": "other", "label": "Outra coisa" }
    ],
    "timeline": "Prazo",
    "timelines": [
      { "value": "asap", "label": "O quanto antes" },
      { "value": "quarter", "label": "Em até três meses" },
      { "value": "later", "label": "Mais tarde" },
      { "value": "unsure", "label": "Ainda não decidimos" }
    ],
    "spamCheck": "Verificação antispam (Cloudflare Turnstile)",
    "spamCheckFailed": "A verificação antispam não conseguiu iniciar, então este formulário não pode ser enviado. Um bloqueador de conteúdo pode causar isso: permita challenges.cloudflare.com e recarregue a página, ou escreva para {email}.",
    "send": "Enviar",
    "sendWaits": "O botão Enviar funciona assim que a verificação antispam acima mostrar o sinal de visto (✓).",
    "privacy": "Usamos o que você enviar apenas para responder a você. Mais informações na {link}.",
    "privacyLink": "política de privacidade",
    "restored": "O que você digitou continua no formulário.",
    "errors": {
      "turnstile": "Nada foi enviado: a verificação antispam ainda não tinha terminado. Espere até ela mostrar o sinal de visto (✓) e clique em Enviar de novo.",
      "1": "Nada foi enviado: um campo obrigatório estava vazio, o endereço de e-mail parece incompleto, a mensagem tem mais de 5.000 caracteres ou a verificação antispam recusou o envio. Confira o formulário e envie de novo.",
      "mismatch": "Nada foi enviado: os dois endereços de e-mail são diferentes. Confira e envie de novo.",
      "rate": "Nada foi enviado: recebemos cinco mensagens da sua conexão nos últimos dez minutos. Tente de novo daqui a dez minutos ou escreva para {email}."
    }
  },
  "sent": {
    "title": "Mensagem enviada",
    "description": "Obrigado pela mensagem sobre o seu projeto. Respondemos em até dois dias úteis, por e-mail.",
    "h1": "Obrigado, recebemos a sua mensagem.",
    "text": "Respondemos em até dois dias úteis, por e-mail. Enquanto isso, veja {link}.",
    "link": "o que outras pessoas construíram com o OSMD"
  },
  "hireUs": {
    "h2": "Precisa que o OSMD faça mais? Nós o mantemos.",
    "text": "Somos a equipe por trás do OSMD. Empresas nos contratam para funções que faltam no OSMD, integrações, apps móveis e feedback de estudo.",
    "cta": "Diga do que você precisa"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '0448874283b7';
