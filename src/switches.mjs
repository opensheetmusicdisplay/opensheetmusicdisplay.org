/**
 * Parts of the site that are built only while switched on. Plain JavaScript, so the pages, the
 * whole-site checks (scripts/site-server.mjs) and the tests read the same value.
 *
 * aiDemo: the AI accompaniment demo (/demos/ai-accompaniment/). Off: its page is not built and
 * /demos/ doesn't list it. The Worker has its own switch, the variable AI_DEMO in wrangler.jsonc
 * (on only when exactly "on"); while it is off, every address under /demos/ai-accompaniment/
 * answers the site's 404. README, "The AI accompaniment demo switch", says how to turn both on.
 */
export const switches = {
  aiDemo: false,
};
