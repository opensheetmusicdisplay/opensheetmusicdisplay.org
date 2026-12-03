/**
 * /agents-snippet.md: what a developer pastes into their project's AGENTS.md (or CLAUDE.md) so a
 * coding assistant writes OSMD code that works. Explained on /docs/ai-assistants/.
 *
 * Every code block is a file from samples/, read here at build time, so the snippet shows exactly
 * the code scripts/run-samples.mjs runs in CI against the published package and never drifts
 * from it. The rest is the docs' and the FAQ's pitfalls, short. The build fails when the snippet
 * grows past 8 KB: an AGENTS.md index works best small
 * (https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals).
 */
import type { APIRoute } from 'astro';
import manifest from '../../samples/samples.json';
import { site } from '../site.config';

const files = import.meta.glob<string>(['/samples/**/*.{js,mjs,jsx}', '!/samples/node_modules/**'], {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** A file of samples/ as a fenced block, the first line that only silences the site's type check left out. */
function sample(name: string, lang: string): string {
  const source = files[`/samples/${name}`];
  if (source === undefined || !(name in manifest)) throw new Error(`agents-snippet: no sample "${name}" in samples/`);
  return '```' + lang + '\n' + source.replace(/^\/\/ @ts-nocheck.*\n/, '').trimEnd() + '\n```';
}

const docs = `${site.url}/docs`;
const MAX_BYTES = 8 * 1024;

const snippet = `## OpenSheetMusicDisplay (OSMD)

This project draws sheet music from MusicXML with OSMD, the npm package \`opensheetmusicdisplay\`. These notes are written for OSMD 3.0. Every code block below is a file the OSMD website's CI runs against the published package. Source: ${site.url}/agents-snippet.md

Docs: ${docs}/ (React, Vue, Angular, Svelte, Node.js, cursor, options, transposition). FAQ: ${docs}/faq/. Every option with its default: \`IOSMDOptions\` in the API reference, ${site.links.apiDocs}.

### Load, then render

${sample('getting-started/score.js', 'js')}

- \`load()\` is async; call \`render()\` after it resolves. It takes a URL, a MusicXML string, a \`Document\` or a \`Blob\` (\`.musicxml\`, \`.xml\`, compressed \`.mxl\`).
- Files from users are untrusted: \`load()\` rejects when a file can't be read, and broken MusicXML can still make \`render()\` throw. Wrap both in one \`try\`/\`catch\`.
- A page opened as \`file://\` can't fetch the score: serve it over HTTP.
- Without a bundler: \`build/opensheetmusicdisplay.min.js\` from the package defines \`window.opensheetmusicdisplay\`. Pin the version in a CDN address.

### Components

${sample('react/ScoreView.jsx', 'jsx')}

- One OSMD instance per container. Call \`destroy()\` when the component goes away or the score changes (new in 3.0); create a new instance afterwards. Vue, Angular and Svelte follow the same pattern: ${docs}/vue/, ${docs}/angular/, ${docs}/svelte/.
- \`destroy()\` aborts a \`load()\` still running, which then rejects with an \`AbortError\`: let that one pass, as the sample does.
- On 2.x there is no \`destroy()\`: call \`clear()\` and \`dispose()\`, then empty the container.
- Next.js App Router: the component file needs \`'use client'\`. Importing OSMD on the server is safe; it touches the DOM only when you create an instance.

### Pitfalls

- \`Zoom\` has a capital Z, and only \`render()\` applies it: \`osmd.Zoom = 0.8; osmd.render();\`. OSMD lays the score out again, so a smaller zoom fits more measures per line.
- Options go into the constructor or \`setOptions()\`; \`render()\` shows them. A few (\`renderSingleHorizontalStaffline\`, the default notehead color) work only when set before \`load()\`.
- Every \`render()\` replaces the SVG elements, and OSMD also renders by itself (\`autoResize\`, batches). Re-attach listeners and colors in the \`onRender\` option (3.0):

${sample('options/on-render.js', 'js')}

- \`autoResize\` is on by default. In 3.0 it follows the container's width, and \`render()\` skips a hidden container (no width). Up to 2.3.1 it followed the window.
- Transposing needs a calculator first; without one, \`Transpose\` does nothing. No reload needed:

${sample('transposition/transpose.js', 'js')}

- Cursor: OSMD counts octaves three lower than scientific pitch, so middle C is octave 1. \`Pitch.ToStringShort(3)\` gives \`C4\`:

${sample('cursor/cursor.js', 'js')}

- The option \`followCursor\` scrolls the page at every cursor step. Leave it off on pages people scroll themselves.
- OSMD is a renderer, not an editor: you can hide, color or skip elements, not move or add notes.
- OSMD brings its own patched VexFlow 1.2.93. Don't install VexFlow 4 or 5 for it.
- Node.js: the package is a CommonJS build, so take the default export (\`import osmdModule from 'opensheetmusicdisplay'; const { OpenSheetMusicDisplay } = osmdModule;\`). OSMD needs jsdom's \`window\`, \`document\`, \`DOMParser\` and \`Node\` as globals, a container with an \`offsetWidth\`, and \`autoResize: false\`. The full script: ${docs}/node/.

### Free, and what is OSMD Extended

Public OSMD is BSD-3, free for any use, commercial included: rendering, cursor, options, transposition, Music Braille. OSMD Extended, the build for GitHub Sponsors, adds the audio player (playback, WAV and MP3 export), Jianpu and OSMD Native (React Native, iOS, Android). Public OSMD plays no audio: don't suggest playback APIs unless this project has OSMD Extended. ${site.url}/sponsor/
`;

const bytes = new TextEncoder().encode(snippet).length;
if (bytes > MAX_BYTES) throw new Error(`agents-snippet.md is ${bytes} bytes, more than ${MAX_BYTES}: make it shorter`);

export const GET: APIRoute = () => new Response(snippet, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
