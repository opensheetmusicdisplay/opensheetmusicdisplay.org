<script>
  import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay';

  let { url } = $props();
  let container;

  $effect(() => {
    const osmd = new OpenSheetMusicDisplay(container);
    osmd
      .load(url)
      .then(() => osmd.render())
      .catch((error) => {
        // AbortError: url changed, or the component unmounted, before the file arrived
        if (error.name !== 'AbortError') console.error(error);
      });
    return () => osmd.destroy();
  });
</script>

<div bind:this={container}></div>
