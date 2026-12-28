// The rules of scripts/deploy.mjs, without wrangler, so tests can prove them.

/** The version with all the traffic, or null when the traffic is split. */
export function liveVersion(status) {
  const [only, ...others] = status.versions ?? [];
  return only && !others.length && only.percentage === 100 ? only.version_id : null;
}

/** The names under `vars` in wrangler.jsonc. A comment or a string may hold braces, so read it token by token. */
export function configVarNames(jsonc) {
  const plain = jsonc.replace(/"(?:\\.|[^"\\])*"|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (part) => (part[0] === '"' ? part : ''));
  return Object.keys(JSON.parse(plain.replace(/,(\s*[}\]])/g, '$1')).vars ?? {});
}

/**
 * What is wrong with the new version's bindings, by name, never with a value. A binding may be new,
 * and a variable that wrangler.jsonc names may have a new value; everything else must be as live.
 */
export function bindingProblems(live, next, configVars) {
  const found = new Map(next.map((binding) => [binding.name, binding]));
  const problems = [];
  for (const was of live) {
    const is = found.get(was.name);
    if (!is) problems.push(`${was.name} (${was.type}) is missing`);
    else if (is.type !== was.type) problems.push(`${was.name} is ${is.type}, live it is ${was.type}`);
    else if (was.type === 'd1' && (is.database_id ?? is.id) !== (was.database_id ?? was.id)) problems.push(`${was.name} is another database`);
    else if (was.type === 'plain_text' && is.text !== was.text && !configVars.includes(was.name)) problems.push(`${was.name} has another value, and wrangler.jsonc does not name it`);
  }
  return problems;
}

const asset = (html) => html.match(/\/_astro\/[^"' >]+\.css/)?.[0];

/** Asks a site for a few addresses; `home` is the build's home page. Returns what is wrong. */
export async function smokeProblems(origin, home, ask = fetch) {
  const problems = [];
  const get = async (path, want, test) => {
    try {
      const res = await ask(new URL(path, origin), { redirect: 'manual', headers: { 'accept-language': 'en' }, signal: AbortSignal.timeout(15_000) });
      const body = await res.text();
      if (res.status !== want) problems.push(`${path}: ${res.status} instead of ${want}`);
      else if (test && !test(body)) problems.push(`${path}: not this build's page`);
    } catch (error) {
      problems.push(`${path}: ${error.message}`);
    }
  };
  const css = asset(home);
  await Promise.all([
    get('/', 200, (body) => Boolean(css) && body.includes(css)),
    get('/de/', 200, (body) => body.includes('lang="de"')),
    get('/docs/faq/', 200),
    get('/feed/', 200, (body) => body.includes('<rss')),
    ...(css ? [get(css, 200)] : []),
    get('/no-such-page-deploy-check/', 404),
  ]);
  return problems;
}
