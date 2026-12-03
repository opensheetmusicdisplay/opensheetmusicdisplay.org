---
title: 在 React 中使用 OSMD
navTitle: React
seoTitle: "在 React 中使用 OSMD：乐谱组件"
description: 一个用 OpenSheetMusicDisplay 渲染 MusicXML 的 React 组件，用 destroy() 清理，切换乐谱或页面后不留任何残余。已在 StrictMode 下测试。
sourceHash: f9df6d917bb9
---

# 在 React 中使用 OSMD

一个 effect 就能搞定一切：为元素创建 OSMD，加载并渲染，然后在清理函数中销毁它。

<osmd-sample name="react/ScoreView.jsx"></osmd-sample>

像使用其他组件一样使用它：`<ScoreView url="/scores/my-score.musicxml" />`。`url` 改变时，React 先运行清理函数，销毁旧实例，然后用一个新实例再次运行 effect。

## destroy() 做了什么

`osmd.destroy()` 是 OSMD 3.0 的新方法，专为组件而设计。它会中止仍在进行中的 `load()`，释放已加载的乐谱，移除 OSMD 的 resize observer，把 OSMD 的页面和光标从元素中移除，并结束这个实例。元素中属于你自己的内容会保留。我们的 CI 在 StrictMode 下挂载这个组件，切换到第二份乐谱，再卸载它，然后检查它创建的每个 OSMD 实例都已销毁，页面上也没有留下任何 OSMD 元素。

## StrictMode 与 catch

在开发环境中，StrictMode 会把每个 effect 运行两次：挂载、清理、再挂载。第一个实例在它的文件到达之前就被销毁了，所以它的 `load()` 会以 `AbortError` 被拒绝，而 `catch` 会放过这个错误。文件仍在加载时 `url` 发生改变，结果也一样。在 OSMD 2.3.1 及之前的版本中，第二次挂载可能会在同一个元素中留下两份乐谱；3.0 的 `render()` 会移除前一个实例留在那里的页面。

## 调整尺寸

开启 `autoResize`（默认开启）时，OSMD 3.0 用 ResizeObserver 监视元素的宽度，并在宽度停止变化 200 毫秒后重新排版乐谱。只有宽度才算数，所以手机地址栏的滑入滑出不会让乐谱重绘。元素隐藏时（未显示的标签页、`display: none`）调用的 `render()` 会被跳过，等元素有了宽度，乐谱才会绘制。

## Next.js

这个组件使用了 hooks，所以在 App Router 中，它的文件顶部需要加上 [`'use client'`](https://nextjs.org/docs/app/api-reference/directives/use-client)。effect 不会在服务器上运行，在服务器上导入 OSMD 也是安全的：只有在你创建实例时，它才会访问 DOM。

## 在 OSMD 2.3.1 上

3.0 之前没有 `destroy()`。在 2.3.1 上，最接近的是 `dispose()`：它会移除 OSMD 的监听器，但会把绘制的内容留在元素中。
