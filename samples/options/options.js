import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay';

const osmd = new OpenSheetMusicDisplay('score', {
  drawingParameters: 'compacttight', // less space around the music
  drawTitle: false,
  drawPartNames: false,
  pageFormat: 'A4_P', // A4 pages, portrait; the default is one endless page
  pageBackgroundColor: '#FFFFFF',
});
await osmd.load('my-score.musicxml');
osmd.render();
