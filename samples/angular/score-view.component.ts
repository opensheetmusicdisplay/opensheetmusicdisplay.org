import { Component, ElementRef, afterRenderEffect, input, viewChild } from '@angular/core';
import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay';

@Component({
  selector: 'score-view',
  template: '<div #container></div>',
})
export class ScoreView {
  readonly url = input.required<string>();
  private readonly container = viewChild.required<ElementRef<HTMLDivElement>>('container');

  constructor() {
    afterRenderEffect((onCleanup) => {
      const osmd = new OpenSheetMusicDisplay(this.container().nativeElement);
      osmd
        .load(this.url())
        .then(() => osmd.render())
        .catch((error: Error) => {
          // AbortError: url changed, or the component was destroyed, before the file arrived
          if (error.name !== 'AbortError') console.error(error);
        });
      onCleanup(() => osmd.destroy());
    });
  }
}
