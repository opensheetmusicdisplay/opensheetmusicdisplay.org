/** The sponsor sign-up in Deutsch (original: src/i18n/en/sponsor-sign-up.ts). AI draft, native review pending. */
import type en from '../en/sponsor-sign-up';

export default {
  "title": "Anmeldung für Sponsor:innen",
  "seoTitle": "Anmeldung für GitHub-Sponsor:innen",
  "description": "Du sponserst OSMD auf GitHub? Hinterlass GitHub-Name, Discord-Name und E-Mail-Adresse, und wir nehmen dich ins Sponsoren-Repository und in den Discord-Kanal auf.",
  "kicker": "Sponsor:innen",
  "h1": "Danke, dass du OSMD sponserst.",
  "lead": "Sag uns, wer du auf GitHub und Discord bist, und wir nehmen dich ins Sponsoren-Repository mit OSMD Extended und in den Sponsoren-Kanal auf. GitHub lässt uns Sponsor:innen keine Nachrichten schicken, darum erreichen wir dich über deine E-Mail-Adresse.",
  "notYet": "Noch nicht Sponsor:in? {sponsorLink}, dann sponsere auf {githubSponsors} und komm hierher zurück.",
  "sponsor": "Sieh dir an, was Sponsor:innen bekommen",
  "githubSponsors": "GitHub Sponsors",
  "h2": "Anmelden",
  "closed": "Das Formular ist noch nicht offen. Bis dahin schreib bitte an {email}, mit deinem GitHub-Namen, deinem Discord-Namen, falls du einen hast, und der E-Mail-Adresse, die wir verwenden sollen.",
  "errors": {
    "turnstile": "Die Spam-Prüfung hat nicht geklappt. Bitte versuch es noch einmal; wenn es weiter nicht klappt, schreib uns.",
    "github": "Bitte gib einen GitHub-Namen an: Buchstaben, Ziffern und einzelne Bindestriche, bis zu 39 Zeichen.",
    "email": "Bitte gib eine E-Mail-Adresse an, an die wir schreiben können.",
    "discord": "Dieser Discord-Name ist länger, als Discord erlaubt. Bitte prüf ihn oder lass das Feld leer.",
    "rate": "Zu viele Anmeldungen aus deinem Netzwerk in den letzten Minuten. Bitte warte zehn Minuten und versuch es dann noch einmal."
  },
  "legend": "Deine Angaben als Sponsor:in",
  "github": "GitHub-Name",
  "githubHelp": "Dein persönliches Konto: Wir laden es ins Repository ein. Wenn deine Organisation sponsert, gib das Konto der Person an, die den Code verwendet.",
  "discord": "Discord-Name",
  "optional": "(optional)",
  "discordHelp": "Für den Sponsoren-Kanal. Noch nicht auf unserem Discord? {discordLink}, oder lass das Feld leer.",
  "discordLink": "Tritt bei",
  "email": "E-Mail-Adresse",
  "honeypot": "Leer lassen",
  "submit": "Anmelden",
  "privacyNote": "Wir speichern diese Angaben, um deinen Zugang zu verwalten, und schicken sie per E-Mail an unser Support-Postfach. {privacy}",
  "privacy": "Datenschutzerklärung",
  "sent": {
    "title": "Anmeldung erhalten",
    "description": "Danke für deine Anmeldung als Sponsor:in von OSMD. Wir nehmen dich ins Sponsoren-Repository und den Sponsoren-Kanal auf Discord auf.",
    "h1": "Danke, deine Anmeldung ist da.",
    "text": "Jemand von uns prüft dein Sponsoring und nimmt dich ins Sponsoren-Repository auf GitHub und in den Sponsoren-Kanal auf Discord auf. Achte in deinem Postfach auf die Einladung von GitHub. Fragen bis dahin: {email}."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '527e3dfd692c';
