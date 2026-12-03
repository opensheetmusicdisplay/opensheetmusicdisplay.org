---
title: OSMD 入门
navTitle: 入门
seoTitle: "入门：在 JavaScript 中使用 MusicXML"
description: 从 npm 安装 OpenSheetMusicDisplay，加载 MusicXML 文件，并在浏览器中把它渲染成乐谱，用不用打包工具都可以。这里的每个代码块都在我们的 CI 中运行。
sourceHash: 03cba66ce99d
---

# 入门

OSMD 读取 MusicXML 文件，并把它作为乐谱以 SVG 的形式绘制到你页面上的一个元素中。安装它，给它一个元素，加载并渲染：渲染第一份乐谱只需要这些。

## 安装

<osmd-sample name="getting-started/install.sh"></osmd-sample>

## 你的第一份乐谱

页面需要一个供 OSMD 绘制的元素。使用 Vite 这样的打包工具时：

<osmd-sample name="getting-started/index.html"></osmd-sample>

然后加载一个 MusicXML 文件并渲染：

<osmd-sample name="getting-started/score.js"></osmd-sample>

`load()` 接受 URL、MusicXML 字符串、XML 文档或 `Blob`，文件可以是 `.musicxml`、`.xml` 或压缩的 `.mxl`。文件无法读取时，它返回的 promise 会被拒绝，并附带说明原因的错误。请从 Web 服务器加载文件：大多数浏览器不允许以 `file://` 打开的页面请求其他文件。

`render()` 按元素的宽度排版乐谱。开启 `autoResize`（默认开启）时，这个宽度一变，OSMD 就会重新排版。在 OSMD 3.0 中，它监视的是元素本身，所以打开的侧边栏或切换显示的标签页也算在内；在 2.3.1 及之前的版本中，它监听的是窗口。

## 不用打包工具

这个包还包含一个浏览器构建 `build/opensheetmusicdisplay.min.js`，它会定义 `window.opensheetmusicdisplay`：

<osmd-sample name="getting-started/no-bundler.html"></osmd-sample>

如果网站有人依赖，请在地址中固定版本（`opensheetmusicdisplay@{osmd.latest}`），或者自己托管这个文件。

## 缩放

<osmd-sample name="getting-started/zoom.js"></osmd-sample>

大写 Z 的 `Zoom` 缩放音符，`render()` 随后重新排版乐谱：设为 0.8 时，每一行能容纳 1.25 倍的音乐，所以你得到的是每行更多的小节，而不是一张更小的图片。在 3.0 中，加载另一份乐谱时缩放保持不变；在 2.3.1 及之前的版本中，`load()` 会把它重置为 1。

## 接下来

- 适用于 [React](/docs/react/)、[Vue](/docs/vue/)、[Angular](/docs/angular/) 或 [Svelte](/docs/svelte/) 的乐谱组件。
- [光标](/docs/cursor/)、[选项](/docs/options/)、[移调](/docs/transposition/)，以及不用浏览器、[在 Node.js 中渲染](/docs/node/)。
- 由 OSMD 源代码生成的 [API 参考](https://opensheetmusicdisplay.github.io/classdoc/)。
- [开发者常问的问题](/docs/faq/)：速度、VexFlow 版本、哪些内容还不能渲染。
- 遇到问题？在 [Discord](https://discord.gg/Vmj8qSuWau) 上提问，或者附上 MusicXML 文件[提交 issue](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues)。
