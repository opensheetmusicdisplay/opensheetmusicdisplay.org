---
title: OSMD in Vue
navTitle: Vue
seoTitle: "OSMD in Vue 3: eine Partitur-Komponente"
description: Eine Single-File-Komponente für Vue 3, die MusicXML mit OpenSheetMusicDisplay darstellt und mit destroy() aufräumt, wenn die Partitur wechselt oder sie ausgehängt wird.
sourceHash: bd0dced2f950
---

# OSMD in Vue

Ein `watchEffect` umfasst das ganze Leben einer Partitur: OSMD für das Element erzeugen, laden und darstellen, und die Instanz im Cleanup zerstören.

<osmd-sample name="vue/ScoreView.vue"></osmd-sample>

Verwende sie wie jede Komponente: `<ScoreView url="/scores/my-score.musicxml" />`.

Mit `flush: 'post'` läuft der Effect, nachdem Vue das Element der Komponente in die Seite gesetzt hat. Er läuft erneut, wenn sich `props.url` ändert, und Vue ruft das Cleanup davor auf und noch einmal, wenn die Komponente ausgehängt wird. [`useTemplateRef`](https://vuejs.org/api/composition-api-helpers.html#usetemplateref) braucht Vue 3.5 oder neuer.

Halte die Instanz in einer einfachen Variablen, wie oben. Wenn anderer Code in der Komponente sie braucht, leg sie in ein [`shallowRef`](https://vuejs.org/api/reactivity-advanced.html#shallowref) statt in ein `ref`: Ein `ref` würde das ganze Partitur-Objekt tief reaktiv machen.

## Was destroy() tut

`osmd.destroy()` ist neu in OSMD 3.0. Es bricht ein `load()` ab, das noch läuft, gibt die geladene Partitur frei, entfernt den Resize-Observer von OSMD, nimmt die Seiten und den Cursor von OSMD aus dem Element und beendet die Instanz. Unsere CI kompiliert diese Komponente mit dem Compiler von Vue selbst, zeigt eine Partitur, wechselt zu einer zweiten und hängt die Komponente aus, dann prüft sie, dass jede OSMD-Instanz, die sie erzeugt hat, zerstört ist und kein Element von OSMD auf der Seite übrig bleibt.

Ändert sich `url`, während eine Datei noch lädt, wird diese Instanz zerstört, bevor die Datei ankommt: Ihr `load()` wird mit einem `AbortError` abgelehnt, den der `catch` durchlässt.

## Größenänderungen

Mit `autoResize` an (der Standard) beobachtet OSMD 3.0 die Breite des Elements mit einem ResizeObserver und setzt die Partitur 200 ms, nachdem sich die Breite nicht mehr ändert, neu. Änderungen der Höhe, etwa wenn die Adressleiste eines Handys ein- und ausfährt, zeichnen die Partitur nicht neu. Ein `render()`, während das Element verborgen ist (ein `v-show`, das aus ist, ein Tab, der nicht gezeigt wird), wird übersprungen, und die Partitur wird gezeichnet, sobald das Element eine Breite hat.

## Mit OSMD 2.3.1

Vor 3.0 gibt es kein `destroy()`. In 2.3.1 kommt `dispose()` dem am nächsten: Es entfernt die Listener von OSMD, lässt die Zeichnung aber im Element.
