/**
 * The sponsor sign-up (/github-sponsor-sign-up/, src/components/pages/SponsorSignUp.astro) and its
 * thanks page (/github-sponsor-sign-up/sent/, SponsorSignUpSent.astro), in English. Each language
 * has the same file under src/i18n/<lang>/sponsor-sign-up.ts (rules: src/i18n/README.md).
 * Variables: {sponsorLink} and {githubSponsors} in `notYet`, {discordLink} in `discordHelp`,
 * {email} and {privacy} become links; the words of each link are the key of the same name
 * without "Link" where there is one. "GitHub", "Discord", "OSMD Extended" and "GitHub Sponsors"
 * are names: keep them.
 */
export default {
  "title": "Sponsor sign-up",
  "seoTitle": "GitHub sponsor sign-up",
  "description": "Sponsoring OSMD on GitHub? Leave your GitHub name, Discord name and email, and we add you to the sponsors' repository and the sponsor channel on Discord.",
  "kicker": "Sponsors",
  "h1": "Thanks for sponsoring OSMD.",
  "lead": "Tell us who you are on GitHub and Discord, and we add you to the sponsors' repository with OSMD Extended and to the sponsor channel. GitHub doesn't let us message sponsors, so your email is how we reach you.",
  "notYet": "Not a sponsor yet? {sponsorLink}, then sponsor on {githubSponsors} and come back here.",
  "sponsor": "See what sponsors get",
  "githubSponsors": "GitHub Sponsors",
  "h2": "Sign up",
  "closed": "The form isn't open yet. Until it is, please write to {email} with your GitHub name, your Discord name if you have one, and the email we should use.",
  "errors": {
    "turnstile": "The spam check didn't go through. Please try again; if it keeps failing, write to us.",
    "github": "Please give a GitHub name: letters, digits and single hyphens, up to 39 characters.",
    "email": "Please give an email address we can write to.",
    "discord": "That Discord name is longer than Discord allows. Please check it, or leave the field empty.",
    "rate": "Too many sign-ups from your network in the last minutes. Please wait ten minutes and try again."
  },
  "legend": "Your sponsor details",
  "github": "GitHub name",
  "githubHelp": "Your personal account: we invite it to the repository. If your organization sponsors, give the account of the person who uses the code.",
  "discord": "Discord name",
  "optional": "(optional)",
  "discordHelp": "For the sponsor channel. Not on our Discord yet? {discordLink}, or leave this empty.",
  "discordLink": "Join it",
  "email": "Email",
  "honeypot": "Leave this empty",
  "submit": "Sign up",
  "privacyNote": "We store these details to manage your access and mail them to our support inbox. {privacy}",
  "privacy": "Privacy policy",
  "sent": {
    "title": "Sign-up received",
    "description": "Thanks for signing up as an OSMD sponsor. We add you to the sponsors' repository and the sponsor channel on Discord.",
    "h1": "Thanks, we have your sign-up.",
    "text": "One of us checks your sponsorship and adds you to the sponsors' repository on GitHub and to the sponsor channel on Discord. Watch for GitHub's invitation in your mail. Questions in the meantime: {email}."
  }
};
