/**
 * Everything that differs between sites lives here, with astro.config.mjs
 * (site + llms), src/styles/global.css and the favicons in public/.
 */
export const site = {
  name: 'OpenSheetMusicDisplay',
  shortName: 'OSMD',
  legalName: 'PhonicScore GmbH',
  url: 'https://opensheetmusicdisplay.org',
  supportEmail: 'support@opensheetmusicdisplay.org',
  defaultLocale: 'en',
  twitter: '@phonicscore',
  /**
   * The site is live, so this is off: a page carries noindex only when it asks
   * for it (the missing-page answer, the forms' thank-you pages, the newsletter's
   * confirmed page). true puts noindex on every page again (Layout.astro), for
   * a site that isn't public yet. The workers.dev address keeps its noindex
   * either way (public/_headers). tests/launch.test.mjs pins the launched state.
   */
  prelaunch: false,
  links: {
    github: 'https://github.com/opensheetmusicdisplay/opensheetmusicdisplay',
    npm: 'https://www.npmjs.com/package/opensheetmusicdisplay',
    sponsors: 'https://github.com/sponsors/opensheetmusicdisplay',
    discord: 'https://discord.gg/Vmj8qSuWau',
    apiDocs: 'https://opensheetmusicdisplay.github.io/classdoc/',
    wiki: 'https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki',
    publicDemo: 'https://opensheetmusicdisplay.github.io/demo/',
    issues: 'https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues',
    /** This site's own repository, where showcase entries arrive as pull requests. */
    siteRepo: 'https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org',
    wordpress: 'https://osmd-wp.com/',
    tools: 'https://musicxml.tools/',
    phonicscore: 'https://phonicscore.com/',
    netidee: 'https://www.netidee.at/',
  },
  analytics: {
    usermavenKey: import.meta.env.PUBLIC_USERMAVEN_KEY ?? '',
    isProduction: import.meta.env.PUBLIC_SITE_ENV === 'production',
  },
} as const;

/** The languages live in src/i18n/locales.ts; re-exported for older imports. */
export type { Locale } from './i18n/locales';
