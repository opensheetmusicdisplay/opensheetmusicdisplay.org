/** The showcase index in português (Brasil) (original: src/i18n/en/showcase.ts). AI draft, native review pending. */
import type en from '../en/showcase';

export default {
  "title": "Feito com OSMD",
  "seoTitle": "Feito com OSMD: apps e sites",
  "description": "Apps de ensino de música, ferramentas de estudo e outros projetos que mostram partituras MusicXML com o OpenSheetMusicDisplay (OSMD). Adicione o seu com um pull request.",
  "kicker": "Projetos",
  "h1": "Feito com OSMD.",
  "lead": "Apps e sites que mostram as suas partituras com o OSMD. Cada um tem uma página própria aqui: o que ele faz e quais partes do OSMD usa. Projetos que patrocinam o OSMD levam um selo e aparecem primeiro na sua categoria.",
  "categories": {
    "learning": "Aprendizado",
    "practice": "Prática",
    "publishing": "Publicação",
    "composition": "Composição",
    "research": "Pesquisa",
    "accessibility": "Acessibilidade",
    "tools": "Ferramentas"
  },
  "add": {
    "h2": "Adicione o seu com um pull request.",
    "text": "Um arquivo Markdown e uma captura de tela no repositório deste site. O build confere os campos, nós testamos o seu projeto e respondemos no pull request, muitas vezes com uma ou duas dicas dos nossos testes.",
    "steps": [
      "Copie o arquivo de modelo na pasta showcase do repositório do site.",
      "Preencha o arquivo e adicione uma captura de tela em que as partituras do OSMD apareçam.",
      "Abra o pull request. Não tem conta no GitHub? Escreva para nós e nós abrimos o pull request para você."
    ],
    "cta": "Como enviar",
    "repo": "O repositório do site"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'fe711d334306';
