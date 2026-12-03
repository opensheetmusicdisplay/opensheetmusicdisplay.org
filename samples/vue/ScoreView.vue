<script setup>
import { useTemplateRef, watchEffect } from 'vue';
import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay';

const props = defineProps({ url: { type: String, required: true } });
const container = useTemplateRef('container');

watchEffect(
  (onCleanup) => {
    const osmd = new OpenSheetMusicDisplay(container.value);
    osmd
      .load(props.url)
      .then(() => osmd.render())
      .catch((error) => {
        // AbortError: url changed, or the component unmounted, before the file arrived
        if (error.name !== 'AbortError') console.error(error);
      });
    onCleanup(() => osmd.destroy());
  },
  { flush: 'post' }, // after the component's DOM exists
);
</script>

<template>
  <div ref="container"></div>
</template>
