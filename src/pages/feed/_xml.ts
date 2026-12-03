/** The feed's escaping. A post's text may hold anything; the feed must stay well-formed XML 1.0. */
/** Characters XML 1.0 forbids (C0 controls but tab, newline and carriage return, and U+FFFE/U+FFFF): a post that has one must not make the feed malformed. */
// eslint-disable-next-line no-control-regex
const FORBIDDEN = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g;
export const clean = (s: string) => s.replace(FORBIDDEN, '');
export const esc = (s: string) => clean(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** CDATA, with a `]]>` inside the text split over two sections. */
export const cdata = (s: string) => `<![CDATA[${clean(s).replace(/\]\]>/g, ']]]]><![CDATA[>')}]]>`;
