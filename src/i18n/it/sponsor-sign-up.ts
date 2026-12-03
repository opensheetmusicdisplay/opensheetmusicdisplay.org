/** The sponsor sign-up in italiano (original: src/i18n/en/sponsor-sign-up.ts). AI draft, native review pending. */
import type en from '../en/sponsor-sign-up';

export default {
  "title": "Registrazione degli sponsor",
  "seoTitle": "Registrazione degli sponsor GitHub",
  "description": "Sponsorizzi OSMD su GitHub? Lasciaci nome GitHub, nome Discord ed email: ti aggiungiamo al repository degli sponsor e al canale degli sponsor su Discord.",
  "kicker": "Sponsor",
  "h1": "Grazie per il tuo sostegno a OSMD.",
  "lead": "Dicci chi sei su GitHub e su Discord, e ti aggiungiamo al repository degli sponsor con OSMD Extended e al canale degli sponsor. GitHub non ci permette di scrivere agli sponsor, quindi la tua email è il modo in cui ti raggiungiamo.",
  "notYet": "Non sei ancora sponsor? {sponsorLink}, poi sponsorizza su {githubSponsors} e torna qui.",
  "sponsor": "Guarda cosa ricevono gli sponsor",
  "githubSponsors": "GitHub Sponsors",
  "h2": "Registrati",
  "closed": "Il modulo non è ancora aperto. Fino ad allora, scrivi a {email} con il tuo nome GitHub, il tuo nome Discord se ne hai uno e l’email che dobbiamo usare.",
  "errors": {
    "turnstile": "Il controllo antispam non è andato a buon fine. Riprova; se continua a non funzionare, scrivici.",
    "github": "Indica un nome GitHub: lettere, cifre e trattini singoli, fino a 39 caratteri.",
    "email": "Indica un indirizzo email a cui possiamo scrivere.",
    "discord": "Questo nome Discord è più lungo di quanto Discord consenta. Controllalo, oppure lascia il campo vuoto.",
    "rate": "Troppe registrazioni dalla tua rete negli ultimi minuti. Aspetta dieci minuti e riprova."
  },
  "legend": "I tuoi dati di sponsor",
  "github": "Nome GitHub",
  "githubHelp": "Il tuo account personale: lo invitiamo al repository. Se a sponsorizzare è la tua organizzazione, indica l’account della persona che usa il codice.",
  "discord": "Nome Discord",
  "optional": "(facoltativo)",
  "discordHelp": "Per il canale degli sponsor. Non sei ancora sul nostro Discord? {discordLink}, oppure lascia vuoto questo campo.",
  "discordLink": "Entra",
  "email": "Email",
  "honeypot": "Lascia vuoto questo campo",
  "submit": "Registrati",
  "privacyNote": "Conserviamo questi dati per gestire il tuo accesso e li inviamo per email alla nostra casella di supporto. {privacy}",
  "privacy": "Informativa sulla privacy",
  "sent": {
    "title": "Registrazione ricevuta",
    "description": "Grazie per esserti registrato come sponsor di OSMD. Ti aggiungiamo al repository degli sponsor e al canale degli sponsor su Discord.",
    "h1": "Grazie, abbiamo ricevuto la tua registrazione.",
    "text": "Uno di noi verifica la tua sponsorizzazione e ti aggiunge al repository degli sponsor su GitHub e al canale degli sponsor su Discord. Tieni d’occhio la posta per l’invito di GitHub. Per domande nel frattempo: {email}."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '527e3dfd692c';
