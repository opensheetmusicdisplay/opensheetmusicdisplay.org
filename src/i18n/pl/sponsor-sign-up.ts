/** The sponsor sign-up in polski (original: src/i18n/en/sponsor-sign-up.ts). AI draft, native review pending. */
import type en from '../en/sponsor-sign-up';

export default {
  "title": "Zgłoszenie sponsora",
  "seoTitle": "Zgłoszenie sponsora z GitHub Sponsors",
  "description": "Sponsorujesz OSMD w serwisie GitHub? Podaj nazwy użytkownika GitHub i Discord oraz e-mail, a dodamy cię do repozytorium sponsorów i kanału sponsorów na serwerze Discord.",
  "kicker": "Sponsorzy",
  "h1": "Dziękujemy za sponsorowanie OSMD.",
  "lead": "Napisz nam, kim jesteś w serwisie GitHub i na serwerze Discord, a dodamy cię do repozytorium sponsorów z OSMD Extended i do kanału sponsorów. GitHub nie pozwala nam pisać do sponsorów, więc kontaktujemy się z tobą przez e-mail.",
  "notYet": "Jeszcze nie sponsorujesz? {sponsorLink}, potem zostań sponsorem w {githubSponsors} i wróć tutaj.",
  "sponsor": "Zobacz, co dostają sponsorzy",
  "githubSponsors": "GitHub Sponsors",
  "h2": "Zgłoś się",
  "closed": "Formularz nie jest jeszcze otwarty. Do tego czasu napisz na {email} i podaj nazwę użytkownika GitHub, nazwę użytkownika Discord, jeśli ją masz, oraz adres e-mail, na który mamy pisać.",
  "errors": {
    "turnstile": "Ochrona przed spamem nie przepuściła zgłoszenia. Spróbuj ponownie; jeśli to się powtarza, napisz do nas.",
    "github": "Podaj nazwę użytkownika GitHub: litery, cyfry i pojedyncze łączniki, maksymalnie 39 znaków.",
    "email": "Podaj adres e-mail, na który możemy pisać.",
    "discord": "Ta nazwa użytkownika Discord jest dłuższa, niż pozwala Discord. Sprawdź ją albo zostaw pole puste.",
    "rate": "Z twojej sieci przyszło w ostatnich minutach zbyt wiele zgłoszeń. Odczekaj dziesięć minut i spróbuj ponownie."
  },
  "legend": "Dane sponsora",
  "github": "Nazwa użytkownika GitHub",
  "githubHelp": "Twoje konto osobiste: to je zapraszamy do repozytorium. Jeśli sponsoruje twoja organizacja, podaj konto osoby, która używa kodu.",
  "discord": "Nazwa użytkownika Discord",
  "optional": "(opcjonalnie)",
  "discordHelp": "Do kanału sponsorów. Nie ma cię jeszcze na naszym serwerze Discord? {discordLink} albo zostaw to pole puste.",
  "discordLink": "Dołącz",
  "email": "E-mail",
  "honeypot": "Zostaw to pole puste",
  "submit": "Zgłoś się",
  "privacyNote": "Przechowujemy te dane, aby zarządzać twoim dostępem, i wysyłamy je e-mailem do naszej skrzynki wsparcia. {privacy}",
  "privacy": "Polityka prywatności",
  "sent": {
    "title": "Zgłoszenie przyjęte",
    "description": "Dziękujemy za zgłoszenie się jako sponsor OSMD. Dodamy cię do repozytorium sponsorów i do kanału sponsorów na serwerze Discord.",
    "h1": "Dziękujemy, mamy twoje zgłoszenie.",
    "text": "Ktoś z nas sprawdzi twój sponsoring i doda cię do repozytorium sponsorów w serwisie GitHub oraz do kanału sponsorów na serwerze Discord. Wypatruj zaproszenia z serwisu GitHub w swojej skrzynce. Pytania w międzyczasie: {email}."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '527e3dfd692c';
