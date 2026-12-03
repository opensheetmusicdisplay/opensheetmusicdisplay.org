---
title: 选项
navTitle: 选项
seoTitle: "OSMD 选项：排版、页面、钩子"
description: 在创建 OpenSheetMusicDisplay 时或之后用 setOptions() 设置它的选项，从页面格式和紧凑排版，到深色模式和 OSMD 3.0 的 onRender 钩子。
sourceHash: 7697486dd0ac
---

# 选项

构造函数的第二个参数接受选项。其中大多数会改变乐谱的排版和绘制方式：

<osmd-sample name="options/options.js"></osmd-sample>

`drawingParameters` 选择一个预设：`default`、`compact`、`compacttight`（边距更小的 compact）以及其他几个。`pageFormat` 接受 `A3_P`、`A4_P`、`A5_P`、`A6_P` 和 `Letter_P`，每个都可以改用 `_L` 表示横向；默认值 `Endless` 是一张与音乐等长的页面。使用 SVG 后端时，每一页是一个 `<svg>` 元素。

完整列表见 [API 参考](https://opensheetmusicdisplay.github.io/classdoc/interfaces/IOSMDOptions.html)中的 `IOSMDOptions`，每个选项都附有默认值。

## 之后再修改选项

<osmd-sample name="options/set-options.js"></osmd-sample>

`setOptions()` 接受与构造函数相同的对象，只修改你传入的部分；下一次 `render()` 会显示修改结果。有几个选项只有在 `load()` 之前设置才会生效，其中包括 `renderSingleHorizontalStaffline`（整份乐谱排在一行）和默认的符头颜色：API 参考中它们的说明会注明这一点。

## 每次渲染后执行操作

<osmd-sample name="options/on-render.js"></osmd-sample>

一次渲染会替换 SVG 元素，所以你添加的颜色和事件监听器之后都会消失。调用你自己的 `render()` 之后，你知道这件事何时发生，但 OSMD 也会自行渲染：开启 `autoResize` 时宽度一变就会渲染，分批绘制乐谱时也会渲染。OSMD 3.0 新增的 `onRender` 会在每次渲染之后运行。它会收到 `{ incremental, done }`：是否绘制了一批，以及整份乐谱现在是否已全部绘制。

## 制谱规则

如需更精细的控制，`osmd.EngravingRules` 保存着排版所用的数值，例如 `PageLeftMargin`，单位是 OSMD 的单位（缩放为 1 时为 10 像素）。OSMD 3.0 移除了 64 条不起作用的规则（[pull request 2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)）：如果你的代码设置了其中某一条，更新后 TypeScript 会提示你。
