// node render.mjs my-score.musicxml my-score.svg   (or my-score.png)
import { readFile, writeFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import osmdModule from 'opensheetmusicdisplay';

const { OpenSheetMusicDisplay } = osmdModule; // the package is a CommonJS build
const [input, output] = process.argv.slice(2);
const png = output.endsWith('.png');

// OSMD draws into a DOM: jsdom provides one, @napi-rs/canvas its canvas for PNG.
const { window } = new JSDOM('<!DOCTYPE html><div id="score"></div>');
Object.assign(globalThis, {
  window,
  document: window.document,
  DOMParser: window.DOMParser,
  Node: window.Node,
});
const container = window.document.getElementById('score');
// jsdom doesn't lay out pages: tell OSMD how wide the score is, in pixels.
Object.defineProperty(container, 'offsetWidth', { value: 1200 });

const osmd = new OpenSheetMusicDisplay(container, {
  autoResize: false,
  backend: png ? 'canvas' : 'svg',
});
await osmd.load(await readFile(input, 'utf8'));
osmd.render();

if (png) {
  const canvas = container.querySelector('canvas');
  const base64 = canvas.toDataURL('image/png').split(',')[1];
  await writeFile(output, Buffer.from(base64, 'base64'));
} else {
  const svg = container.querySelector('svg');
  svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  await writeFile(output, svg.outerHTML);
}
