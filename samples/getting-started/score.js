import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay';

const osmd = new OpenSheetMusicDisplay('score', {
  autoResize: true,
  backend: 'svg',
});
await osmd.load('my-score.musicxml');
osmd.render();
