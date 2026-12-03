/**
 * The build-time fetch of src/data/stats.ts and src/data/compare.ts: five seconds at most, a plain
 * client name, and, when the build has one, GitHub's token.
 *
 * GitHub allows 60 unauthenticated requests an hour per address, and CI runners share addresses, so
 * the numbers would often fall back. CI hands the workflow's own `github.token` to the build as
 * GITHUB_TOKEN (.github/workflows/ci.yml): no secret anyone sets. The token goes to api.github.com
 * and to no other host (npm gets none), is never logged (errors name the address and the status
 * only) and is dropped by fetch itself on a redirect to another origin. A token GitHub refuses
 * (401) is not a reason to lose the numbers: the same request is sent once more without it.
 */
const TIMEOUT_MS = 5000;
const TOKEN_HOST = 'api.github.com';

export function requestHeaders(url: string, token = process.env.GITHUB_TOKEN): Record<string, string> {
  const headers: Record<string, string> = { 'User-Agent': 'opensheetmusicdisplay.org build' };
  if (token && new URL(url).hostname === TOKEN_HOST) headers.Authorization = `Bearer ${token}`;
  return headers;
}

/** A successful response, or an error that names the address and the status. */
export async function fetchApi(url: string): Promise<Response> {
  const send = (headers: Record<string, string>) => fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS), headers });
  const headers = requestHeaders(url);
  let res = await send(headers);
  if (res.status === 401 && headers.Authorization) res = await send(requestHeaders(url, ''));
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res;
}
