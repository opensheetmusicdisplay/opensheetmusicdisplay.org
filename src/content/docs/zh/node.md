---
title: 在 Node.js 中渲染
navTitle: Node.js，无需浏览器
seoTitle: "在 Node.js 中把 MusicXML 转为 SVG 或 PNG"
description: 用 OpenSheetMusicDisplay、jsdom 和 @napi-rs/canvas，在服务器上或构建步骤中把 MusicXML 渲染成 SVG 或 PNG 乐谱，无需浏览器。
sourceHash: d9ded2c85189
---

# 在 Node.js 中渲染

OSMD 绘制到 DOM 中，而 [jsdom](https://github.com/jsdom/jsdom) 在 Node.js 中提供了 DOM。这对 SVG 来说就够了；要输出 PNG，jsdom 会用 [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas) 绘制它的 canvas。不需要浏览器，也不需要 Puppeteer：

<osmd-sample name="node/install.sh"></osmd-sample>

<osmd-sample name="node/render.mjs"></osmd-sample>

`node render.mjs my-score.musicxml my-score.svg` 会写出一个 SVG，`… my-score.png` 则写出一个 PNG。我们的 CI 在每次改动时都会以这两种方式运行这个脚本。

## 脚本必须做的事

- **整体导入这个包。** npm 包是 CommonJS 构建，所以在 Node.js 中 `import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay'` 会失败：请取默认导出，再从中读取 `OpenSheetMusicDisplay`。打包工具会替你处理具名导入。
- **给 OSMD 提供浏览器中的那些名称。** 它会把 `window`、`document`、`DOMParser` 和 `Node` 当作全局变量来查找。OSMD 自己的图像生成器（为视觉回归测试渲染测试乐谱）还设置了另外几个（[`generateImages_browserless.mjs`](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/Util/generateImages_browserless.mjs)）。
- **给元素一个宽度。** jsdom 不做任何布局，所以每个元素的宽度都是 0 像素。OSMD 3.0 会跳过对没有宽度的元素的 `render()`；2.3.1 则会每行只放一个小节。`offsetWidth` 是排版乐谱所依据的宽度，单位为像素。
- **保持 `autoResize` 关闭。** 这里没有可以调整大小的窗口。

没有 @napi-rs/canvas 时，jsdom 的 `<canvas>` 只是一个普通元素，PNG 会失败，而 SVG 仍然可用。OSMD 的图像生成器在升级到 jsdom 31 时改用了它（[pull request 1981](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1981)），现在它生成的 PNG 和浏览器中的渲染效果一样。

设置了 `pageFormat`（见[选项](/docs/options/)）时，一份乐谱会有多页：每页一个 `<svg>` 或 `<canvas>`，按顺序排列。
