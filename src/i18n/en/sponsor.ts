/**
 * The sponsor page (/sponsor/), in English. Each language gets the same file under
 * src/i18n/<lang>/sponsor.ts, typed against this one with `satisfies` (rules:
 * src/i18n/README.md). The page fills in {date}, {email}, and {price_<tier id>} with that tier's
 * price as src/i18n/format.ts prints it for the language, the same form the tier cards use: never
 * type a price into a sentence. Entries made with forms() hold a sentence with the sponsor count
 * in it, {count}, in the plural forms the language needs (src/i18n/format.ts).
 *
 * The tiers are GitHub's (src/data/sponsor-tiers.ts has the prices and the date they were read);
 * tier names stay as GitHub has them. Every OSMD Extended feature named here is backed by code in
 * the sponsors' repository.
 */
import { forms } from '../format.ts';

export default {
  "seoTitle": "Sponsor OSMD and get OSMD Extended",
  "description": "Sponsors fund OpenSheetMusicDisplay and get OSMD Extended: playback, audio export, Jianpu, annotations and OSMD Native. Companies license it yearly, with an invoice.",
  "hero": {
    "kicker": "Sponsor OSMD",
    "h1": "Keep OSMD free, and get the parts that aren't.",
    "sponsors": forms({
      "one": "OSMD is free because {count} company or developer sponsors it on GitHub right now.",
      "other": "OSMD is free because {count} companies and developers sponsor it on GitHub right now."
    }),
    "lead": "Every sponsorship pays for development. From {price_enthusiast} a month it also gets you OSMD Extended, the build that plays the score on this page.",
    "ctaSponsor": "Sponsor on GitHub",
    "ctaLicense": "License for companies",
    "caption": "Muzio Clementi, Sonatina in C major, Op. 36 No. 1. Press Play to hear OSMD Extended."
  },
  "features": {
    "kicker": "OSMD Extended",
    "h2": "What sponsors get",
    "intro": "OSMD Extended is public OSMD plus the parts below. It comes from the sponsors' repository on GitHub, and code written for public OSMD runs on it unchanged.",
    "items": [
      {
        "title": "Playback",
        "text": "The score above plays through it: play, pause, tempo and metronome, with a cursor that follows the music. The sounds load when you press Play, not before.",
        "note": "Try it above"
      },
      {
        "title": "Audio export (WAV, MP3)",
        "text": "Turn a score's playback into a WAV or MP3 file in the browser, with the instruments the player uses. The MP3 encoder loads only when someone exports.",
        "note": ""
      },
      {
        "title": "Jianpu",
        "text": "Numbered musical notation from the same MusicXML file, with playback. It is on its own branch of the sponsors' repository.",
        "note": ""
      },
      {
        "title": "Annotations",
        "text": "Comments and symbols on top of the score, in layers you save and load as XML files, with a menu to add and edit them.",
        "note": "Early access"
      },
      {
        "title": "OSMD Native",
        "text": "OSMD in native apps: libraries for React Native, iOS (Swift) and Android (Kotlin and Compose).",
        "note": ""
      }
    ],
    "free": "Free for everyone in public OSMD: pedal marks, wavy lines, transposing by interval and Music Braille (the Braille button on the score above)."
  },
  "tiers": {
    "h2": "Tiers",
    "note": "Monthly, in US dollars, through GitHub Sponsors. Each tier includes the ones before it. As on GitHub on {date}.",
    "perMonth": "/ month",
    "cta": "Choose a tier on GitHub",
    "signupBefore": "Already sponsoring?",
    "signupLink": "Sign up here",
    "signupAfter": " so we can add you to the repository and to the sponsor channel on Discord.",
    "enthusiast": {
      "name": "Music Enthusiast",
      "forWhom": "Individual developers",
      "perks": [
        "OSMD Extended: playback, audio export (WAV, MP3), Jianpu, annotations (early access) and OSMD Native (React Native, iOS, Android)",
        "The sponsors' repository on GitHub, where you file issues",
        "The sponsor channel on Discord",
        "Your name on this website, if you like",
        "An OSMD T-shirt, stickers and a postcard from Vienna"
      ]
    },
    "generous": {
      "name": "Generous Enthusiast",
      "forWhom": "Developers who want to give more",
      "perks": ["Your name as a generous supporter on this website, if you like"]
    },
    "developer": {
      "name": "Music Developer",
      "forWhom": "Small teams building a product with OSMD",
      "perks": ["The developer chat on Discord", "Your logo, linked, on this website"]
    },
    "business": {
      "name": "Business / Agency",
      "forWhom": "Companies and agencies that want direct support from our developers",
      "perks": [
        "1.5 hours of support a month from our developers, by video call",
        "Your own private support channel on Discord",
        "Priority for your bug fixes",
        "A large linked logo on this website"
      ]
    },
    "maestro": {
      "name": "Maestro",
      "forWhom": "Companies building on OSMD",
      "perks": ["3 hours of support a month by video call (unused hours don't carry over)", "A look at the OSMD roadmap, and a say in its priorities"]
    },
    "fund": {
      "name": "Developer Fund",
      "forWhom": "Companies that need OSMD to grow with them",
      "perks": ["Development time dedicated to what your projects need", "Regular one-on-one support from our developers"]
    }
  },
  "license": {
    "kicker": "For companies",
    "h2": "The OSMD Extended license",
    "text": "Companies buy OSMD Extended as a license, billed yearly, with an invoice. You get the same OSMD Extended the tiers include.",
    "button": "Checkout coming soon",
    "until": "Until the checkout opens, we send an invoice on request:"
  },
  "wall": {
    "h2": "Our sponsors",
    "count": forms({
      "one": "{count} sponsor supports OSMD on GitHub today.",
      "other": "{count} sponsors support OSMD on GitHub today."
    }),
    "text": "From the Music Developer tier up, a sponsor's logo is on this page with a link; from Business / Agency up, a large one.",
    "label": "Sponsors with a logo",
    "empty": "Sponsors on the Music Developer tier ({price_developer} a month) or any tier above it get their linked logo here.",
    "asOf": "Read from GitHub Sponsors on {date}."
  },
  "names": {
    "h3": "Public sponsors",
    "intro": "Everyone who sponsors OSMD publicly on GitHub, at any tier, with a link to their GitHub profile."
  },
  "custom": {
    "h2": "Need more than a tier?",
    "text": "A feature OSMD doesn't have yet, or an integration you need by a certain date: we build it for you as a project, with a fixed scope and an estimate in writing.",
    "cta": "Custom development"
  },
  "faq": {
    "h2": "Questions companies ask",
    "items": [
      {
        "q": "What do sponsors get?",
        "a": "From {price_enthusiast} a month: OSMD Extended in the sponsors' repository on GitHub, and the sponsor channel on Discord. Higher tiers add the developer chat, support hours by video call, priority for your bugs and your logo on this page.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "May we ship OSMD Extended in our product?",
        "a": "A sponsorship gives you access to the sponsors' repository and its builds. The terms for shipping OSMD Extended in a commercial product are agreed with us: write to {email}.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "Can we pay by invoice?",
        "a": "On GitHub Sponsors, GitHub bills you and sends the receipts. For an invoice, take the company license: until its checkout opens, write to {email} and we send you one.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "How do we cancel?",
        "a": "A sponsorship you cancel on GitHub, any time, in your sponsorship settings. For the company license, write to {email}.",
        "link": "",
        "linkText": ""
      },
      {
        "q": "What happens when a sponsorship or license ends?",
        "a": "Access ends when the sponsorship or license ends: the sponsors' repository, its updates and the sponsor channels on Discord. A sponsorship you cancel on GitHub stays active until your next billing date and ends then.",
        "link": "https://docs.github.com/en/billing/how-tos/pay-third-parties/cancel-sponsorship",
        "linkText": "Canceling a sponsorship, in GitHub's docs"
      },
      {
        "q": "Where do sponsors report bugs?",
        "a": "As issues in the sponsors' repository on GitHub, from the first tier on. We answer there. Bugs in public OSMD go to its public issue tracker.",
        "link": "https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues",
        "linkText": "Public OSMD issues"
      },
      {
        "q": "How do we get access after sponsoring?",
        "a": "Fill in the short sign-up form with your GitHub name, your Discord name and an email address. We add you to the repository and to the sponsor channel.",
        "link": "/github-sponsor-sign-up/",
        "linkText": "Sponsor sign-up"
      }
    ]
  }
};
