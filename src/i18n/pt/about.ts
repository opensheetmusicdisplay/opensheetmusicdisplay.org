/** The about page in português (Brasil) (original: src/i18n/en/about.ts). AI draft, native review pending. */
import type en from '../en/about';

export default {
  "title": "Sobre",
  "seoTitle": "Sobre o OSMD: equipe, história, licenças",
  "description": "Quem faz o OpenSheetMusicDisplay: a PhonicScore, em Viena, que cria software de partituras desde 2012 e o OSMD desde 2016. Equipe, apoio do netidee, licenças, contato.",
  "kicker": "Sobre",
  "h1": "Nós fazemos o OSMD em Viena.",
  "lead": "O OpenSheetMusicDisplay é feito pela PhonicScore GmbH, uma pequena empresa de software musical. Criamos nosso primeiro leitor de partituras em 2012 e começamos o OSMD em 2016, para que a próxima pessoa que criar um app de partituras não precise escrever um renderizador de MusicXML do zero.",
  "toc": {
    "label": "Nesta página",
    "team": "Equipe",
    "history": "História",
    "netidee": "netidee",
    "licenses": "Licenças",
    "contact": "Contato"
  },
  "team": {
    "h2": "Quem faz o OSMD",
    "text": "Nossa base é Viena, e a equipe da PhonicScore trabalha da Áustria, da Índia e dos EUA. Quatro de nós você provavelmente vai conhecer:",
    "people": {
      "simon": {
        "name": "Simon Schmid",
        "role": "Desenvolvedor líder e suporte a desenvolvedores, com a maioria dos commits do OSMD."
      },
      "thomas": {
        "name": "Thomas Buchstätter",
        "role": "CEO da PhonicScore. A pessoa com quem falar sobre patrocinar o OSMD ou sobre desenvolvimento sob medida."
      },
      "paul": {
        "name": "Paul Deny",
        "role": "Constrói o OSMD Native: bibliotecas para React Native, iOS (Swift) e Android (Kotlin e Compose), parte do que os patrocinadores recebem."
      },
      "justin": {
        "name": "Justin Litten",
        "role": "Trabalha na escuta para o OSMD, que chega em breve: ela ouve o que você toca e compara com a partitura que você já tem."
      }
    },
    "github": "Perfil no GitHub",
    "contributors": "E todas as pessoas que contribuíram com código no GitHub: até agora, {contributors}.",
    "contributorsLink": "Ver todos os contribuidores"
  },
  "history": {
    "h2": "História",
    "items": [
      { "year": "2012", "text": "A PhonicScore é fundada em Viena e cria seu primeiro leitor de partituras." },
      { "year": "2016", "text": "Começamos o OpenSheetMusicDisplay no GitHub, com apoio do netidee. Matthias Uiberacker projeta a arquitetura. Ele desenha as notas com o VexFlow, que o OSMD ainda distribui como VexFlow 1.2.93 com patches." },
      { "year": "2019", "text": "O netidee financia o player de áudio do OSMD: reprodução com um cursor que acompanha a música." },
      { "year": "2020", "text": "O OSMD entra no GitHub Sponsors em dezembro. Os patrocinadores recebem acesso antecipado ao player de áudio." },
      { "year": "2021", "text": "O OSMD for WordPress entra no ar no WordPress.org: partituras em uma página do WordPress sem escrever código." },
      { "year": "2025", "text": "O netidee financia o OSMD Braille, para tornar as partituras no navegador legíveis para músicos cegos e com deficiência visual." },
      { "year": "2026", "text": "A saída em musicografia braille chega ao OSMD público em julho, grátis sob BSD-3 como o resto da biblioteca." }
    ]
  },
  "netidee": {
    "h2": "Apoio do netidee",
    "text": "O netidee, o programa de fomento da Internet Foundation Austria, financia projetos que fortalecem a internet aberta na Áustria. Ele pagou o início do OSMD em 2016, o player de áudio no edital de 2019 e o OSMD Braille no edital de 2025. Sem esse primeiro apoio, o OSMD seria hoje um projeto bem menor.",
    "post": "Nosso post sobre o apoio ao OSMD Braille",
    "audioPlayer": "O projeto do player de áudio no netidee (em alemão)",
    "braille": "O projeto OSMD Braille no netidee (em alemão)"
  },
  "licenses": {
    "h2": "Licenças",
    "lead": "A versão curta: o OSMD é grátis para qualquer uso, inclusive comercial e em código fechado. O OSMD Extended, a versão dos patrocinadores, não é de código aberto. Os detalhes:",
    "osmd": {
      "h3": "OpenSheetMusicDisplay: BSD-3-Clause",
      "text": "Copyright PhonicScore. Você pode usar, alterar e distribuir o OSMD em qualquer produto. Mantenha o aviso de copyright e o texto da licença junto com o código-fonte, reproduza os dois na documentação de um binário que você distribuir e não use nosso nome para promover seu produto sem nos perguntar antes.",
      "link": "O arquivo da licença"
    },
    "vexflow": {
      "h3": "VexFlow: MIT",
      "text": "O OSMD desenha as notas com o VexFlow 1.2.93 com patches. O VexFlow tem licença MIT; nossos patches estão no repositório do OSMD.",
      "link": "A licença do VexFlow",
      "patches": "Nossos patches"
    },
    "extended": {
      "h3": "OSMD Extended: para patrocinadores",
      "text": "O OSMD Extended é o OSMD público mais os acréscimos da PhonicScore para patrocinadores, como o player de áudio. Ele não é de código aberto. Os patrocinadores o usam nos termos do arquivo de licença do repositório dos patrocinadores, e o código-fonte dele não pode ser repassado. As condições para distribuir o OSMD Extended em um produto comercial são combinadas com a gente: escreva para support@opensheetmusicdisplay.org. As partes que vêm do OSMD público continuam sob BSD-3. A partitura ao vivo deste site roda essa versão.",
      "link": "O que os patrocinadores recebem"
    },
    "sounds": {
      "h3": "Sons de instrumentos",
      "text": "As amostras da partitura ao vivo vêm do midi-js-soundfonts, de Benjamin Gleitzman: o piano e o metrônomo do Musyng Kite (CC BY-SA 3.0), a percussão do FluidR3_GM, de Frank Wen (CC BY 3.0).",
      "link": "Fontes e licenças dos arquivos de som"
    },
    "fonts": {
      "h3": "Fontes",
      "text": "Poppins para títulos, Inter para o texto e Anonymous Pro para código, todas sob a SIL Open Font License 1.1 e servidas por este site.",
      "link": "A SIL Open Font License"
    },
    "sponsorAccess": "Procurando o seu acesso ao OSMD Extended como patrocinador? Ele vem pelo GitHub:",
    "sponsorAccessLink": "como funciona o patrocínio"
  },
  "contact": {
    "h2": "Contato",
    "items": {
      "usage": { "label": "Uma pergunta sobre como usar o OSMD", "text": "Pergunte no Discord ou no GitHub Discussions, onde a próxima pessoa também encontra a resposta." },
      "bug": { "label": "Uma partitura que aparece errada", "text": "Abra um issue no GitHub e anexe o arquivo MusicXML." },
      "business": { "label": "Patrocínio, licenças, desenvolvimento sob medida, imprensa", "text": "Escreva para nós ou use o formulário de desenvolvimento sob medida." }
    },
    "discord": "Discord",
    "discussions": "GitHub Discussions",
    "issues": "Abrir um issue",
    "form": "O formulário de desenvolvimento sob medida",
    "company": "PhonicScore GmbH, Viena.",
    "imprint": "Dados da empresa nas informações legais"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'e1b4c65906e6';
