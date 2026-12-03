---
title: 在 Angular 中使用 OSMD
navTitle: Angular
seoTitle: "在 Angular 中使用 OSMD：乐谱组件"
description: 一个带 signal 输入的 Angular 独立组件，用 OpenSheetMusicDisplay 渲染 MusicXML，并在乐谱改变或组件销毁时调用 destroy()。
sourceHash: c236eb80a193
---

# 在 Angular 中使用 OSMD

一个带 signal 输入的独立组件。`afterRenderEffect` 在视图存在之后创建 OSMD，加载并渲染，然后在它的清理函数中销毁 OSMD。

<osmd-sample name="angular/score-view.component.ts"></osmd-sample>

把 `ScoreView` 加入使用它的组件的 `imports`，然后：`<score-view url="/scores/my-score.musicxml" />`。

[`afterRenderEffect`](https://angular.dev/api/core/afterRenderEffect) 在 Angular 渲染完视图之后运行，所以那时 `#container` 元素已经存在。`url()` 改变时它会再次运行；传给 `onCleanup` 的函数会在此之前运行，也会在组件销毁时运行。after-render effect 在服务端渲染期间不会运行，所以 OSMD 只在浏览器中运行。

## destroy() 做了什么

`osmd.destroy()` 是 OSMD 3.0 的新方法。它会中止仍在进行中的 `load()`，释放已加载的乐谱，移除 OSMD 的 resize observer，把 OSMD 的页面和光标从元素中移除，并结束这个实例。我们的 CI 用 Angular 自己的编译器对这个组件进行预先（AOT）编译，开启严格模式和严格模板检查，然后显示一份乐谱，切换到第二份，再销毁组件，并检查它创建的每个 OSMD 实例都已销毁，页面上也没有留下任何 OSMD 元素。

文件仍在加载时 `url` 发生改变，会在文件到达之前销毁那个实例：它的 `load()` 会以 `AbortError` 被拒绝，而 `catch` 会放过这个错误。

## 调整尺寸

开启 `autoResize`（默认开启）时，OSMD 3.0 用 ResizeObserver 监视元素的宽度，并在宽度停止变化 200 毫秒后重新排版乐谱。高度变化，比如手机地址栏的滑入滑出，不会让乐谱重绘。元素隐藏时（未显示的标签页、`display: none`）调用的 `render()` 会被跳过，等元素有了宽度，乐谱才会绘制。

## 在 OSMD 2.3.1 上

3.0 之前没有 `destroy()`。在 2.3.1 上，最接近的是 `dispose()`：它会移除 OSMD 的监听器，但会把绘制的内容留在元素中。
