import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay';

const osmd = new OpenSheetMusicDisplay('score', {
  // Every render draws new SVG elements: this runs after each one,
  // also after the renders autoResize starts.
  onRender: () => {
    for (const note of document.querySelectorAll('#score .vf-stavenote')) {
      note.addEventListener('click', () => note.classList.toggle('selected'));
    }
  },
});
await osmd.load('my-score.musicxml');
osmd.render();
