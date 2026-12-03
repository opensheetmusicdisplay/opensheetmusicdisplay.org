// The share cards' look, for the kit (astro.config.mjs) and for the Chinese, Japanese and Korean
// cards drawn again after the build (scripts/share-cards.mjs): OSMD orange, the braces in white,
// Poppins over Inter. canvaskit needs TTF, not woff2: Fontsource's Latin and Latin Extended subsets
// merged (scripts/make-card-fonts.py). Build time only: these files never reach a visitor.
export const ogImages = {
  background: ['#ff6600', '#eb6101', '#b34700'],
  logo: './src/assets/og-mark.svg',
  siteName: { text: 'OpenSheetMusicDisplay', font: './src/assets/fonts/poppins-latin-700.ttf' },
  title: { font: './src/assets/fonts/poppins-latin-700.ttf', color: '#ffffff' },
  text: { font: './src/assets/fonts/inter-latin-400.ttf', color: '#fff3eb' },
};
