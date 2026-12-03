/** The community page in português (Brasil) (original: src/i18n/en/community.ts). AI draft, native review pending. */
import type en from '../en/community';

export default {
  "title": "Comunidade",
  "seoTitle": "Comunidade: Discord, GitHub, projetos",
  "description": "Onde se encontra quem constrói com o OpenSheetMusicDisplay: Discord para perguntas, GitHub para issues e pull requests, projetos prontos e traduções deste site.",
  "kicker": "Comunidade",
  "h1": "Onde se encontram as pessoas que constroem com o OSMD.",
  "lead": "Uma pergunta, uma partitura que aparece errada, um projeto que você terminou, uma frase deste site que você diria melhor no seu idioma: aqui você vê para onde levar cada um deles.",
  "contributors": {
    "zero": "{count} pessoas contribuíram com código para o OSMD no GitHub.",
    "one": "{count} pessoa contribuiu com código para o OSMD no GitHub.",
    "other": "{count} pessoas contribuíram com código para o OSMD no GitHub."
  },
  "stars": {
    "zero": "O repositório tem {count} estrelas.",
    "one": "O repositório tem {count} estrela.",
    "other": "O repositório tem {count} estrelas."
  },
  "discord": {
    "h2": "Pergunte no Discord",
    "text": "O caminho mais rápido para uma resposta, nossa ou de alguém que resolveu o mesmo problema na semana passada. Traga o trecho de MusicXML e as opções com que você renderiza. Patrocinadores têm um canal próprio.",
    "cta": "Entrar no Discord"
  },
  "github": {
    "h2": "Trabalhe com a gente no GitHub",
    "lead": "A biblioteca, os issues e os pull requests ficam em um único repositório público.",
    "issues": {
      "title": "Relate uma partitura que aparece errada",
      "text": "Abra um issue com o arquivo MusicXML e uma captura de tela. Um arquivo real nos diz mais do que qualquer descrição.",
      "cta": "Abrir um issue"
    },
    "discussions": {
      "title": "Pergunte em público",
      "text": "O GitHub Discussions tem uma categoria Q&A para dúvidas de uso e \"Show and tell\" para o que você construiu. As respostas ficam lá, fáceis de encontrar para a próxima pessoa.",
      "cta": "Ir para o Discussions"
    },
    "firstIssue": {
      "title": "Corrija algo",
      "text": "Issues com o rótulo \"good first issue\" são pequenos e bem descritos, um bom jeito de entrar no código. Pergunte no Discord antes de começar algo grande, para que possamos indicar o lugar certo.",
      "cta": "Ver os good first issues"
    }
  },
  "showcase": {
    "h2": "Mostre o que você construiu",
    "text": "Adicione o seu projeto à página de projetos: um arquivo Markdown e uma captura de tela em um pull request. Testamos o seu projeto e respondemos no pull request.",
    "cta": "Como enviar",
    "browse": "Ver os projetos"
  },
  "translate": {
    "h2": "Traduza este site",
    "text": "Estamos traduzindo este site para nove idiomas além do inglês. As traduções começaram como rascunhos feitos por IA, e cada uma precisa da revisão de um falante nativo. Se uma delas é o seu idioma, um pull request com correções ajuda todos os leitores que o falam. Os textos são arquivos TypeScript simples, uma pasta por idioma, com um guia curto e um glossário.",
    "cta": "Ler o guia de tradução"
  },
  "sponsor": {
    "h2": "Patrocine o OSMD",
    "text": "Se o OSMD economiza tempo para a sua empresa, o patrocínio paga a manutenção dele. Patrocinadores recebem o OSMD Extended, a versão com o player de áudio.",
    "cta": "Patrocinar o OSMD"
  },
  "newsletter": {
    "h2": "Newsletter",
    "text": "Um e-mail quando houver uma nova versão do OSMD ou um projeto novo na página Projetos. O formulário de inscrição fica no fim de cada página.",
    "cta": "Ir para o formulário",
    "more": "Outras formas de ficar sabendo das novas versões:",
    "watch": "No GitHub: clique em Watch no repositório, escolha Custom e depois Releases.",
    "feed": "No seu leitor de feeds: o feed de novas versões.",
    "discord": "No Discord, onde publicamos as novidades."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '71b5b2c5c5d1';
