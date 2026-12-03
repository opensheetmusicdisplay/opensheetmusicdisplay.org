// The rules of scripts/check-urls.mjs, with the Worker injected so tests can prove them: what an
// address must answer, and when a failure may be excused as "waits for <who>".
//
// An answer is excused only when it is exactly the expected 301 and what is missing is the page it
// points at (or its #fragment), or when the address itself is 404 and is the page someone else
// builds. A wrong target, a wrong fragment, a chain, or any other status is a failure, whatever
// waits-for.json says.

const split = (value) => {
  const [rest, fragment = ''] = value.split('#');
  const [path, query = ''] = rest.split('?');
  return { path, query, fragment };
};

/** Does `location` (what the Worker sent) say `want` (what the decision expects) for `address`? A query string of the address may be passed on; the #fragment must be the same. */
export function sameTarget(location, want, address) {
  const l = split(location);
  const w = split(want);
  const a = split(address);
  return l.path === w.path && l.fragment === w.fragment && (l.query === w.query || l.query === a.query);
}

const missing = (got, want, keys) => ({ ok: false, missing: keys, got, want });
const fail = (got, want) => ({ ok: false, got, want });
const show = (res) => `${res.status}${res.headers.location ? ` -> ${res.headers.location}` : ''}`;

/**
 * Checks one address against its decision.
 * `site.request(path)` answers { status, headers (lower-case), body }; `pageHas(path, id)` says whether a page has the id;
 * `offsite(url)` (only with --online) answers a status.
 * Returns { ok: true } or { ok: false, got, want } for a failure, or with `missing: [keys]` when the one thing wrong is a page that does not exist yet.
 */
export async function checkAddress({ address, decision }, { request, pageHas, offsite }) {
  const res = await request(address);
  const got = show(res);
  const a = decision.action;
  if (a === 'none') return { ok: true, skipped: true, got };
  if (a === 'keep' || a === 'file') return res.status === 200 ? { ok: true, got } : res.status === 404 ? missing(got, '200', [address.split('?')[0]]) : fail(got, '200');
  if (a === 'gone') {
    const status = decision.status ?? 410; // 410 for what the Worker answers as gone; 404 for an address the site simply does not have (decisions.mjs, UNUSED_IMAGE_PAGE)
    return res.status === status ? { ok: true, got } : fail(got, String(status));
  }

  let want = a === 'redirect' ? decision.to : null;
  if (a === 'media') {
    if (res.status === 200) return { ok: true, got };
    if (res.status === 404) return missing(got, '200 or one 301 to a file that answers 200', [address.split('?')[0]]);
    if (res.status !== 301) return fail(got, '200 or one 301 to a file that answers 200');
    want = res.headers.location;
  }
  if (res.status !== 301) return fail(got, `301 -> ${want}`);
  const location = res.headers.location ?? '';
  if (!sameTarget(location, want, address)) return fail(got, `301 -> ${want}`);

  if (!location.startsWith('/')) {
    if (offsite) {
      const status = await offsite(location);
      if (status !== 200) return fail(`${got} (that answers ${status})`, '301 -> a page that answers 200');
    }
    return { ok: true, got, offsite: true };
  }
  const { path: targetPath, fragment } = split(location);
  const next = await request(targetPath);
  if (next.status === 404) return missing(`${got}, and ${targetPath} answers 404`, `301 -> a page that answers 200`, [targetPath]);
  if (next.status !== 200) return fail(`${got}, and ${targetPath} answers ${show(next)} (a chain, or a broken page)`, '301 -> a page that answers 200');
  if (fragment && !(await pageHas(targetPath, fragment))) return missing(`${got}, but ${targetPath} has no id="${fragment}"`, `an anchor #${fragment}`, [`${targetPath}#${fragment}`]);
  return { ok: true, got };
}

/** The waits-for entry that excuses a missing page: its match is the address, a prefix ending in *, or `kind` is the entry's kind. */
export function findWait(waits, keys, entry) {
  return waits.find((w) => (w.kind ? w.kind === entry.kind : keys.some((k) => (w.match.endsWith('*') ? k.startsWith(w.match.slice(0, -1)) : k === w.match))));
}
