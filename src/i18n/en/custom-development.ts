/**
 * The custom development page (/custom-development/), its thank-you page and the "hire us" block
 * for docs and demo pages (src/components/HireUs.astro), in English. Each language gets the same
 * file under src/i18n/<lang>/custom-development.ts (rules: src/i18n/README.md).
 *
 * The form's option values (`value`) are what the form sends and what worker/routes/contact.ts
 * reads: translate the labels, never the values. The route puts the English labels into the mail.
 * `form.optional` carries its own brackets, in the form the language writes them: (optional),
 * （任意）. The page puts the family name field first in Chinese, Japanese and Korean.
 *
 * Every claim here has a source, listed in the pull request that added it. All four case studies
 * name their clients: OKTAV (written in capitals, as the company writes it), MyGroove, Parsons
 * Music and MARSCHPAT (in capitals, as its logo writes it). MyGroove is a former client: its text
 * describes finished work, in the past tense and without years. The texts claim nothing
 * beyond what the pull requests' sources back. A case study may leave out `facts`; the page then
 * shows no "In numbers" box for it.
 * Practice feedback compares playing with an existing score; nothing here turns audio into sheet
 * music.
 */
export default {
  "seoTitle": "Custom development by the OSMD team",
  "title": "Custom development",
  "description": "The team that maintains OpenSheetMusicDisplay builds what OSMD can't do yet: notation features, integrations, speed, mobile apps, playback and practice feedback.",
  "kicker": "Custom development",
  "h1": "We maintain OSMD. Hire us to build what it can't do yet.",
  "lead": "Most companies that write to us already use OSMD and have hit a wall: a notation edge case, a score that renders too slowly, a feature nobody has built. We are {company} in Vienna, the team behind OSMD since 2016, and building on it is our day job.",
  "cta": "Tell us about your project",
  "offers": {
    "h2": "What we build for companies",
    "items": [
      {
        "title": "Features OSMD lacks",
        "text": "A notation element, a layout rule, an export your product needs. We build it in OSMD's own code, and when it helps everyone it goes into OSMD itself, so you don't maintain a patched copy."
      },
      {
        "title": "Integrations",
        "text": "OSMD in your React, Vue or Angular app, in a web component, or on a server that renders images in Node.js without a browser. We fit it to your data, your layout and your users' devices."
      },
      {
        "title": "Performance",
        "text": "We profile your real scores and fix what is slow. A recent fix in public OSMD: hiding and showing all 2,945 notes of a test score in Firefox went from 5.2 seconds to 10 milliseconds ({link})."
      },
      {
        "title": "Mobile apps",
        "text": "iOS and Android apps with sheet music at their core. We have shipped our own since 2015, and OSMD Native, part of the sponsors' build, brings OSMD to React Native, iOS and Android projects."
      },
      {
        "title": "Playback",
        "text": "The audio player in OSMD Extended, the sponsors' build, plays the score while a cursor follows it, and exports WAV and MP3. We adapt it to your sounds and your interface."
      },
      {
        "title": "Practice feedback",
        "text": "An app that listens while someone plays and checks each note against the score in front of them, pitch and timing. It compares playing with existing MusicXML; it doesn't write sheet music from audio."
      }
    ],
    "linkLabel": "pull request #1879"
  },
  "cases": {
    "h2": "Four projects we built",
    "intro": "Here is what we built for four clients.",
    "factsLabel": "In numbers",
    "items": [
      {
        "label": "For OKTAV, a digital sheet music service",
        "title": "Beginner versions of a piano catalog, written by an AI agent",
        "text": "The service wanted easier versions of its piano pieces without arranging each one by hand. We built an AI agent that reads a MusicXML score and writes a simpler one, one measure at a time: the melody stays, the harmony follows the original, and the service's rules for beginner pieces hold, such as key signatures with few sharps or flats, no tuplets and at most three notes at once per hand. An editor can step in during a run. OSMD shows the original and the simpler version side by side and plays both.",
        "facts": ["36 MusicXML tools the agent works with", "11 checks every result passes before export", "228 automated tests"]
      },
      {
        "label": "For MyGroove, a music education app",
        "title": "Feedback on what students play, on six instruments",
        "text": "Students play along with sheet music, and the app tells them which notes they got right. We built the recognition behind it: it listens to keys, drums, bass, guitar, voice and percussion and compares what it hears with the score, note by note. For drums, percussion and guitar we trained our own models, and later we added flams.",
        "facts": ["6 instruments", "Our own models for drums, percussion and guitar"]
      },
      {
        "label": "For Parsons Music, a music company in Hong Kong",
        "title": "Jianpu from the same MusicXML",
        "text": "The client needed Jianpu, numbered notation, from the same MusicXML files that give them staff notation. We built it into OSMD: numbers for the scale degrees, dots for the octave, underlines for eighths and sixteenths, the key as \"1 = C\", articulations above the numbers, and playback through the sponsors' audio player. It is part of OSMD Extended, so every sponsor has it too.",
        "facts": ["In OSMD Extended since 2024", "34 test scores for its engraving"]
      },
      {
        "label": "For MARSCHPAT, digital sheet music for wind bands",
        "title": "Wind band parts on E-Ink readers",
        "text": "MARSCHPAT manages a band's sheet music and shows every player their part on an E-Ink reader, a tablet or a phone. In 2020 we built the rendering for it: a layout tuned for wind band music, and MusicXML turned into finished images for E-Ink readers of different sizes and for phones and tablets, each part fitted to the screen it was shown on. We also tuned the playback for wind band music, its articulations and sounds, so conductor and players could hear a piece while preparing it."
      }
    ]
  },
  "process": {
    "h2": "How a project runs",
    "steps": [
      {
        "title": "You write to us",
        "text": "A few lines are enough: what you build, where OSMD falls short, your timeline. We answer within two working days."
      },
      {
        "title": "A call with the developers",
        "text": "You talk to the people who write OSMD, not a sales team. We look at your scores and your code together."
      },
      {
        "title": "A scope and an estimate, in writing",
        "text": "Split into steps, each with its own result, so you can stop after any of them."
      }
    ]
  },
  "form": {
    "h2": "Tell us about your project",
    "promise": "We answer within two working days, by email.",
    "orEmail": "Prefer email? Write to {email}.",
    "closed": "The form isn't open yet. Until it is, write to {email}: we answer within two working days.",
    "noscript": "This form needs JavaScript for its spam check. Without JavaScript, write to {email}.",
    "required": "All fields are required unless they say optional.",
    "firstName": "First name",
    "lastName": "Last name",
    "email": "Email",
    "confirmEmail": "Email again",
    "message": "What do you want to build?",
    "messageHint": "What your product does, where OSMD falls short, a score that shows it (a link is fine). Up to 5,000 characters.",
    "optional": "(optional)",
    "choose": "Choose one",
    "projectType": "Project type",
    "projectTypes": [
      { "value": "feature", "label": "A feature OSMD lacks" },
      { "value": "integration", "label": "Integration into our product" },
      { "value": "performance", "label": "Performance" },
      { "value": "mobile", "label": "A mobile app" },
      { "value": "playback", "label": "Playback or audio export" },
      { "value": "practice", "label": "Practice feedback" },
      { "value": "other", "label": "Something else" }
    ],
    "timeline": "Timeline",
    "timelines": [
      { "value": "asap", "label": "As soon as possible" },
      { "value": "quarter", "label": "Within three months" },
      { "value": "later", "label": "Later" },
      { "value": "unsure", "label": "Not decided yet" }
    ],
    "spamCheck": "Spam check (Cloudflare Turnstile)",
    "spamCheckFailed": "The spam check couldn't start, so this form can't be sent. A content blocker can cause this: allow challenges.cloudflare.com and reload the page, or write to {email}.",
    "send": "Send",
    "sendWaits": "Send works once the spam check above shows a tick.",
    "privacy": "We use what you send only to answer you. More in the {link}.",
    "privacyLink": "privacy policy",
    "restored": "What you typed is still in the form.",
    "errors": {
      "turnstile": "Nothing was sent: the spam check hadn't finished. Wait until it shows a tick, then press Send again.",
      "1": "Nothing was sent: a required field was empty, the email address looks incomplete, the message is longer than 5,000 characters, or the spam check said no. Check the form and send it again.",
      "mismatch": "Nothing was sent: the two email addresses differ. Check them and send again.",
      "rate": "Nothing was sent: we got five messages from your connection in the last ten minutes. Try again in ten minutes, or write to {email}."
    }
  },
  "sent": {
    "title": "Message sent",
    "description": "Thanks for your message about your project. We answer within two working days, by email.",
    "h1": "Thanks, we have your message.",
    "text": "We answer within two working days, by email. In the meantime, see {link}.",
    "link": "what others built with OSMD"
  },
  "hireUs": {
    "h2": "Need OSMD to do more? We maintain it.",
    "text": "We are the team behind OSMD. Companies hire us for the features OSMD lacks, for integrations, mobile apps and practice feedback.",
    "cta": "Tell us what you need"
  }
};
