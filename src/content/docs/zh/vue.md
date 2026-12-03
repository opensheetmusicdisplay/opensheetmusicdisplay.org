---
title: 在 Vue 中使用 OSMD
navTitle: Vue
seoTitle: "在 Vue 3 中使用 OSMD：乐谱组件"
description: 一个用 OpenSheetMusicDisplay 渲染 MusicXML 的 Vue 3 单文件组件，在乐谱改变或组件卸载时用 destroy() 清理。
sourceHash: bd0dced2f950
---

# 在 Vue 中使用 OSMD

一个 `watchEffect` 就涵盖了乐谱的整个生命周期：为元素创建 OSMD，加载并渲染，然后在清理函数中销毁它。

<osmd-sample name="vue/ScoreView.vue"></osmd-sample>

像使用其他组件一样使用它：`<ScoreView url="/scores/my-score.musicxml" />`。

设置 `flush: 'post'` 后，effect 会在 Vue 把组件的元素放进页面之后运行。`props.url` 改变时它会再次运行，Vue 会在此之前调用清理函数，并在组件卸载时再调用一次。[`useTemplateRef`](https://vuejs.org/api/composition-api-helpers.html#usetemplateref) 需要 Vue 3.5 或更新版本。

像上面那样，把实例保存在一个普通变量中。如果组件中的其他代码需要它，请把它放进 [`shallowRef`](https://vuejs.org/api/reactivity-advanced.html#shallowref)，而不是 `ref`：`ref` 会让整个乐谱对象变成深层响应式。

## destroy() 做了什么

`osmd.destroy()` 是 OSMD 3.0 的新方法。它会中止仍在进行中的 `load()`，释放已加载的乐谱，移除 OSMD 的 resize observer，把 OSMD 的页面和光标从元素中移除，并结束这个实例。我们的 CI 用 Vue 自己的编译器编译这个组件，显示一份乐谱，切换到第二份，再卸载，然后检查它创建的每个 OSMD 实例都已销毁，页面上也没有留下任何 OSMD 元素。

文件仍在加载时 `url` 发生改变，会在文件到达之前销毁那个实例：它的 `load()` 会以 `AbortError` 被拒绝，而 `catch` 会放过这个错误。

## 调整尺寸

开启 `autoResize`（默认开启）时，OSMD 3.0 用 ResizeObserver 监视元素的宽度，并在宽度停止变化 200 毫秒后重新排版乐谱。高度变化，比如手机地址栏的滑入滑出，不会让乐谱重绘。元素隐藏时（关闭的 `v-show`、未显示的标签页）调用的 `render()` 会被跳过，等元素有了宽度，乐谱才会绘制。

## 在 OSMD 2.3.1 上

3.0 之前没有 `destroy()`。在 2.3.1 上，最接近的是 `dispose()`：它会移除 OSMD 的监听器，但会把绘制的内容留在元素中。
