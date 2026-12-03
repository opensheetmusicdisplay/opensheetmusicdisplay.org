---
title: 在 Svelte 中使用 OSMD
navTitle: Svelte
seoTitle: "在 Svelte 5 中使用 OSMD：乐谱组件"
description: 一个在 $effect 中用 OpenSheetMusicDisplay 渲染 MusicXML 的 Svelte 5 组件，在乐谱改变或组件销毁时用 destroy() 清理。
sourceHash: 5b5d673f0573
---

# 在 Svelte 中使用 OSMD

Svelte 5 的 `$effect` 和 OSMD 很搭：为元素创建 OSMD，加载并渲染，然后返回一个销毁它的函数。

<osmd-sample name="svelte/ScoreView.svelte"></osmd-sample>

像使用其他组件一样使用它：`<ScoreView url="/scores/my-score.musicxml" />`。

[`$effect`](https://svelte.dev/docs/svelte/$effect) 在组件进入页面之后运行，所以那时 `container` 已经绑定好了。`url` 改变时它会再次运行，它返回的函数会在此之前运行，也会在组件销毁时运行。effect 在服务端渲染期间不会运行，所以在 SvelteKit 中，OSMD 只在浏览器中运行。

## destroy() 做了什么

`osmd.destroy()` 是 OSMD 3.0 的新方法。它会中止仍在进行中的 `load()`，释放已加载的乐谱，移除 OSMD 的 resize observer，把 OSMD 的页面和光标从元素中移除，并结束这个实例。我们的 CI 用 Svelte 自己的编译器编译这个组件，显示一份乐谱，切换到第二份，再卸载，然后检查它创建的每个 OSMD 实例都已销毁，页面上也没有留下任何 OSMD 元素。

文件仍在加载时 `url` 发生改变，会在文件到达之前销毁那个实例：它的 `load()` 会以 `AbortError` 被拒绝，而 `catch` 会放过这个错误。

## 调整尺寸

开启 `autoResize`（默认开启）时，OSMD 3.0 用 ResizeObserver 监视元素的宽度，并在宽度停止变化 200 毫秒后重新排版乐谱。高度变化，比如手机地址栏的滑入滑出，不会让乐谱重绘。元素隐藏时（未显示的标签页、`display: none`）调用的 `render()` 会被跳过，等元素有了宽度，乐谱才会绘制。

## 在 OSMD 2.3.1 上

3.0 之前没有 `destroy()`。在 2.3.1 上，最接近的是 `dispose()`：它会移除 OSMD 的监听器，但会把绘制的内容留在元素中。
