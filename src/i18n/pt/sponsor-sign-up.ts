/** The sponsor sign-up in português (Brasil) (original: src/i18n/en/sponsor-sign-up.ts). AI draft, native review pending. */
import type en from '../en/sponsor-sign-up';

export default {
  "title": "Cadastro de patrocinadores",
  "seoTitle": "Cadastro de patrocinadores do GitHub",
  "description": "Patrocina o OSMD no GitHub? Deixe seu nome no GitHub, seu nome no Discord e seu e-mail, e adicionamos você ao repositório e ao canal de patrocinadores no Discord.",
  "kicker": "Patrocinadores",
  "h1": "Obrigado por patrocinar o OSMD.",
  "lead": "Diga quem você é no GitHub e no Discord, e adicionamos você ao repositório dos patrocinadores, com o OSMD Extended, e ao canal de patrocinadores. O GitHub não nos deixa enviar mensagens aos patrocinadores, então é pelo seu e-mail que falamos com você.",
  "notYet": "Ainda não é patrocinador? {sponsorLink}, depois patrocine pelo {githubSponsors} e volte aqui.",
  "sponsor": "Veja o que os patrocinadores recebem",
  "githubSponsors": "GitHub Sponsors",
  "h2": "Cadastro",
  "closed": "O formulário ainda não está aberto. Até lá, escreva para {email} com o seu nome no GitHub, o seu nome no Discord, se tiver, e o e-mail que devemos usar.",
  "errors": {
    "turnstile": "A verificação antispam não passou. Tente de novo; se continuar falhando, escreva para nós.",
    "github": "Informe um nome do GitHub: letras, números e hifens simples, com até 39 caracteres.",
    "email": "Informe um endereço de e-mail para o qual possamos escrever.",
    "discord": "Esse nome do Discord é mais longo do que o Discord permite. Confira o nome ou deixe o campo vazio.",
    "rate": "Cadastros demais vindos da sua rede nos últimos minutos. Espere dez minutos e tente de novo."
  },
  "legend": "Seus dados de patrocinador",
  "github": "Nome no GitHub",
  "githubHelp": "Sua conta pessoal: é ela que convidamos para o repositório. Se quem patrocina é a sua organização, informe a conta da pessoa que usa o código.",
  "discord": "Nome no Discord",
  "optional": "(opcional)",
  "discordHelp": "Para o canal de patrocinadores. Ainda não está no nosso Discord? {discordLink} ou deixe este campo vazio.",
  "discordLink": "Entre nele",
  "email": "E-mail",
  "honeypot": "Deixe este campo vazio",
  "submit": "Cadastrar",
  "privacyNote": "Guardamos estes dados para gerenciar o seu acesso e os enviamos por e-mail para a nossa caixa de suporte. {privacy}",
  "privacy": "Política de privacidade",
  "sent": {
    "title": "Cadastro recebido",
    "description": "Obrigado por se cadastrar como patrocinador do OSMD. Adicionamos você ao repositório dos patrocinadores e ao canal de patrocinadores no Discord.",
    "h1": "Obrigado, recebemos o seu cadastro.",
    "text": "Alguém da equipe confere o seu patrocínio e adiciona você ao repositório dos patrocinadores no GitHub e ao canal de patrocinadores no Discord. Fique de olho no convite do GitHub no seu e-mail. Dúvidas até lá: {email}."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '527e3dfd692c';
