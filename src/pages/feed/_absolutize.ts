/**
 * Every relative address in the attributes of the real elements of a post's HTML made absolute (href, src,
 * poster, and each address of a srcset). Only text inside a tag is touched: a code sample that shows
 * `src="/a.png"` as plain text (its `<` and `>` are escaped, so it never forms a tag) stays as written.
 */
const TAG = /<[a-zA-Z][\w:-]*(?:\s+[^\s"'<>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*\s*\/?>/g;
const ATTR = /(\s)(href|src|poster|srcset)(\s*=\s*)("([^"]*)"|'([^']*)')/g;

export function absolutize(html: string, base: string): string {
  const one = (v: string) => (/^(mailto:|tel:|data:|[a-z][a-z0-9+.-]*:)/i.test(v) ? v : new URL(v, base).href);
  const fix = (name: string, value: string) =>
    name === 'srcset'
      ? value
          .split(',')
          .map((c) => {
            const [u, ...d] = c.trim().split(/\s+/);
            return [one(u), ...d].join(' ');
          })
          .join(', ')
      : one(value);
  return html.replace(TAG, (tag) =>
    tag.replace(ATTR, (_m, sp: string, name: string, eq: string, quoted: string, dq?: string, sq?: string) => {
      const q = quoted[0];
      return `${sp}${name}${eq}${q}${fix(name.toLowerCase(), dq ?? sq ?? '')}${q}`;
    }),
  );
}
