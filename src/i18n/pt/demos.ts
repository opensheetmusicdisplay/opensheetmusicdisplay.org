/** The demos overview in português (Brasil) (original: src/i18n/en/demos.ts). AI draft, native review pending. */
import type en from '../en/demos';

export default {
  "title": "Demos",
  "seoTitle": "Demos: desenhe, toque e leia em braille",
  "description": "Demos ao vivo do OpenSheetMusicDisplay: a biblioteca pública, o OSMD Extended com reprodução e exportação de áudio, a notação numérica jianpu e a musicografia braille.",
  "kicker": "Demos",
  "h1": "Experimente antes de instalar.",
  "lead": "Cada demo roda o OSMD no seu navegador com MusicXML de verdade. Quer abrir o seu próprio arquivo sem escrever código? É para isso que existe o {tools}.",
  "caption": "Muzio Clementi, Sonatina em dó maior, op. 36 nº 1.",
  "listH2": "Quatro demos",
  "listLead": "<strong>Grátis</strong> é o OSMD público. <strong>OSMD Extended</strong> é a versão que nossos patrocinadores recebem: {sponsor}.",
  "sponsorLink": "como conseguir",
  "free": "Grátis",
  "githubPages": "(GitHub Pages)",
  "extendedLabel": "OSMD Extended: ",
  "freeLabel": "Grátis: ",
  "demos": {
    "public": {
      "title": "Demo pública",
      "text": "O OSMD público, como está no npm.",
      "free": "exemplos ou o seu próprio arquivo, zoom, tamanhos de página, modo escuro, cursor, transposição (também por intervalo), exportação em PDF, musicografia braille, caixas de depuração."
    },
    "sponsors": {
      "title": "Demo para patrocinadores",
      "text": "Tudo o que o OSMD Extended acrescenta à demo pública. Esta você pode ouvir.",
      "extended": "reprodução com andamento, metrônomo, mixer, contagem inicial, loops e dinâmica; exportação em WAV e MP3; anotações (acesso antecipado).",
      "free": "tudo o que a demo pública tem."
    },
    "jianpu": {
      "title": "Demo de jianpu",
      "text": "A demo para patrocinadores com uma chave para alternar entre a notação numérica jianpu e a notação em pauta.",
      "extended": "jianpu, com reprodução."
    },
    "braille": {
      "title": "Demo de musicografia braille",
      "text": "Qualquer arquivo MusicXML em musicografia braille, com uma tabela que explica cada sinal.",
      "free": "musicografia braille com letra, nos formatos fac-símile, compasso sobre compasso e conjunto."
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'be5805fc05b9';
