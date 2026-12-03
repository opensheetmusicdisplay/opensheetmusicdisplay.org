/** The sponsor sign-up in español (original: src/i18n/en/sponsor-sign-up.ts). AI draft, native review pending. */
import type en from '../en/sponsor-sign-up';

export default {
  "title": "Registro de patrocinadores",
  "seoTitle": "Registro de patrocinadores de GitHub",
  "description": "¿Patrocinas OSMD en GitHub? Déjanos tu usuario de GitHub, tu usuario de Discord y tu correo, y te añadimos al repositorio y al canal de patrocinadores en Discord.",
  "kicker": "Patrocinadores",
  "h1": "Gracias por patrocinar OSMD.",
  "lead": "Dinos quién eres en GitHub y en Discord, y te añadimos al repositorio de los patrocinadores con OSMD Extended y al canal de patrocinadores. GitHub no nos deja escribir a los patrocinadores, así que tu correo es la forma de contactarte.",
  "notYet": "¿Todavía no patrocinas OSMD? {sponsorLink}, luego patrocina en {githubSponsors} y vuelve aquí.",
  "sponsor": "Mira qué reciben los patrocinadores",
  "githubSponsors": "GitHub Sponsors",
  "h2": "Regístrate",
  "closed": "El formulario todavía no está abierto. Mientras tanto, escribe a {email} con tu usuario de GitHub, tu usuario de Discord si tienes uno y el correo que debemos usar.",
  "errors": {
    "turnstile": "El control antispam no se completó. Inténtalo de nuevo; si sigue fallando, escríbenos.",
    "github": "Indica un usuario de GitHub: letras, números y guiones sueltos, hasta 39 caracteres.",
    "email": "Indica una dirección de correo a la que podamos escribir.",
    "discord": "Ese usuario de Discord es más largo de lo que Discord permite. Revísalo o deja el campo vacío.",
    "rate": "Demasiados registros desde tu red en los últimos minutos. Espera diez minutos e inténtalo de nuevo."
  },
  "legend": "Tus datos de patrocinador",
  "github": "Usuario de GitHub",
  "githubHelp": "Tu cuenta personal: es la que invitamos al repositorio. Si patrocina tu organización, indica la cuenta de la persona que usa el código.",
  "discord": "Usuario de Discord",
  "optional": "(opcional)",
  "discordHelp": "Para el canal de patrocinadores. ¿Todavía no estás en nuestro Discord? {discordLink}, o deja esto vacío.",
  "discordLink": "Únete",
  "email": "Correo electrónico",
  "honeypot": "Deja esto vacío",
  "submit": "Registrarme",
  "privacyNote": "Guardamos estos datos para gestionar tu acceso y los enviamos por correo a nuestra bandeja de soporte. {privacy}",
  "privacy": "Política de privacidad",
  "sent": {
    "title": "Registro recibido",
    "description": "Gracias por registrarte como patrocinador de OSMD. Te añadimos al repositorio de los patrocinadores y al canal de patrocinadores en Discord.",
    "h1": "Gracias, recibimos tu registro.",
    "text": "Alguien de nuestro equipo comprueba tu patrocinio y te añade al repositorio de los patrocinadores en GitHub y al canal de patrocinadores en Discord. Busca la invitación de GitHub en tu correo. Si tienes preguntas mientras tanto: {email}."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '527e3dfd692c';
