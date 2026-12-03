/** The sponsor sign-up in français (original: src/i18n/en/sponsor-sign-up.ts). AI draft, native review pending. */
import type en from '../en/sponsor-sign-up';

export default {
  "title": "Inscription des sponsors",
  "seoTitle": "Inscription des sponsors GitHub",
  "description": "Vous sponsorisez OSMD sur GitHub ? Laissez vos noms GitHub et Discord et votre e-mail : nous vous ajoutons au dépôt des sponsors et à leur salon Discord.",
  "kicker": "Sponsors",
  "h1": "Merci de sponsoriser OSMD.",
  "lead": "Dites-nous qui vous êtes sur GitHub et sur Discord, et nous vous ajoutons au dépôt des sponsors avec OSMD Extended et au salon des sponsors. GitHub ne nous permet pas d’écrire aux sponsors, votre e-mail est donc notre moyen de vous joindre.",
  "notYet": "Pas encore sponsor ? {sponsorLink}, puis sponsorisez sur {githubSponsors} et revenez ici.",
  "sponsor": "Voyez ce que reçoivent les sponsors",
  "githubSponsors": "GitHub Sponsors",
  "h2": "Inscription",
  "closed": "Le formulaire n’est pas encore ouvert. En attendant, écrivez à {email} avec votre nom GitHub, votre nom Discord si vous en avez un, et l’adresse e-mail que nous devons utiliser.",
  "errors": {
    "turnstile": "La vérification anti-spam n’a pas abouti. Réessayez ; si elle échoue encore, écrivez-nous.",
    "github": "Indiquez un nom GitHub : lettres, chiffres et traits d’union simples, 39 caractères au maximum.",
    "email": "Indiquez une adresse e-mail à laquelle nous pouvons écrire.",
    "discord": "Ce nom Discord est plus long que ce que Discord autorise. Vérifiez-le, ou laissez le champ vide.",
    "rate": "Trop d’inscriptions depuis votre réseau ces dernières minutes. Attendez dix minutes et réessayez."
  },
  "legend": "Vos informations de sponsor",
  "github": "Nom GitHub",
  "githubHelp": "Votre compte personnel : c’est lui que nous invitons dans le dépôt. Si c’est votre organisation qui sponsorise, indiquez le compte de la personne qui utilise le code.",
  "discord": "Nom Discord",
  "optional": "(facultatif)",
  "discordHelp": "Pour le salon des sponsors. Pas encore sur notre Discord ? {discordLink}, ou laissez ce champ vide.",
  "discordLink": "Rejoignez-le",
  "email": "E-mail",
  "honeypot": "Laissez ce champ vide",
  "submit": "S’inscrire",
  "privacyNote": "Nous conservons ces informations pour gérer votre accès et les envoyons par e-mail à notre boîte de support. {privacy}",
  "privacy": "Politique de confidentialité",
  "sent": {
    "title": "Inscription reçue",
    "description": "Merci de vous être inscrit comme sponsor d’OSMD. Nous vous ajoutons au dépôt des sponsors et au salon des sponsors sur Discord.",
    "h1": "Merci, nous avons bien reçu votre inscription.",
    "text": "L’un de nous vérifie votre sponsoring et vous ajoute au dépôt des sponsors sur GitHub et au salon des sponsors sur Discord. Surveillez l’invitation de GitHub dans votre boîte mail. Une question d’ici là : {email}."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '527e3dfd692c';
