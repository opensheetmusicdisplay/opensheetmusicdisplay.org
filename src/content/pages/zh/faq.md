---
title: 开发者关于 OSMD 的常见问题
seoTitle: "OSMD 常见问题：速度、VexFlow、限制、React"
description: "OSMD 的渲染速度、为什么用打过补丁的 VexFlow 1.2.93 绘制、还不能做什么、用户上传的文件、React 和 Vue、移调、缩放、音视频同步。"
sourceHash: 1d71420a7ba8
---

# 开发者常问的问题

由维护 OSMD 的团队解答。针对 OSMD 3.0 编写，并于 2026 年 11 月 21 日对照已发布的 3.0.0 核对过；2.x 行为不同的地方，答案中会注明。没找到你的问题？请在 [Discord](https://discord.gg/Vmj8qSuWau) 上提问。

## OSMD 渲染有多快？

<!-- speed-table:start (measured with benchmarks/run.mjs; the rows come from `node run.mjs --summary <results file> --html`) -->

测量于 2026 年 11 月 21 日，使用 npm 上的 OSMD 3.0.0，在 Google Chrome 158（无头模式）中运行，机器为搭载 Apple M3 Pro 的 MacBook Pro（12 核，36 GB，macOS 27，接通电源）。页面为 A4 纵向，宽 1000 px。“读取”指文件已下载后的 `load()`，“渲染”指 `render()`。共五个全新的浏览器会话，每个会话先进行两轮预热，再对每份乐谱测量十轮：每个单元格是这 50 次运行的中位数，单位为毫秒，括号中是最快和最慢的一次。

<!-- An HTML table, not Markdown: on a phone it scrolls inside itself, and tabindex lets a keyboard scroll it. -->
<table tabindex="0">
<caption class="sr-only">四份乐谱的读取和渲染时间，OSMD 3.0.0，Apple M3 Pro 上的 Chrome 158，测量于 2026 年 11 月 21 日</caption>
<thead>
<tr><th>乐谱</th><th align="right">小节</th><th align="right">页数</th><th align="right">读取（毫秒）</th><th align="right">渲染（毫秒）</th><th align="right">合计（毫秒）</th></tr>
</thead>
<tbody>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/MuzioClementi_SonatinaOpus36No1_Part1.xml">克莱门蒂，小奏鸣曲作品 36 第 1 号，第一乐章</a></td><td align="right">38</td><td align="right">2</td><td align="right">9（7 至 13）</td><td align="right">19（13 至 23）</td><td align="right">28（21 至 33）</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/Dichterliebe01.xml">舒曼，《诗人之恋》第 1 首</a></td><td align="right">27</td><td align="right">3</td><td align="right">16（13 至 20）</td><td align="right">24（19 至 30）</td><td align="right">41（33 至 47）</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ScottJoplin_The_Entertainer.xml">乔普林，《艺人》（The Entertainer）</a></td><td align="right">92</td><td align="right">6</td><td align="right">34（30 至 43）</td><td align="right">38（32 至 43）</td><td align="right">73（65 至 83）</td></tr>
<tr><td><a href="https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/blob/3.0.0/test/data/ActorPreludeSample.xml">Lee Actor，Prelude to a Tragedy（管弦乐，22 个声部）</a></td><td align="right">41</td><td align="right">24</td><td align="right">77（70 至 88）</td><td align="right">149（139 至 193）</td><td align="right">226（210 至 267）</td></tr>
</tbody>
</table>

这些乐谱是 OSMD 仓库中的测试文件；Actor 的前奏曲是其中最大的一份。页面打开后的第一份乐谱会慢一些，因为 Chrome 正在编译 OSMD 的代码：以克莱门蒂的小奏鸣曲为例，读取和渲染合计约 90 毫秒，而不是 28 毫秒。预热轮次排除的就是这部分。用同样方法测量的 OSMD 2.3.1，渲染时间与这些中位数相差不到 1 毫秒，读取则要多花 8% 到 11% 的时间。这些时间只适用于这台笔记本电脑；[测量程序和每一次运行的数据](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org/tree/main/benchmarks)都在本网站的仓库中，你可以在自己的机器上测量。

<!-- speed-table:end -->

手机更慢：在我们早先的测量中，耗时是两到三倍。从 OSMD 2.0 起，防止符号相互碰撞的 skyline 改为用几何方法计算，而不再从 canvas 中读回，这让渲染平均快了 1.8 倍，视乐谱不同最多快 4 倍。

对于长乐谱，请先显示一部分：`renderNext()` 绘制下一批小节并返回绘制到了哪里，`enableIncrementalRenderingOnScroll()` 会在用户滚动时调用它，而选项 `drawFromMeasureNumber` 和 `drawUpToMeasureNumber` 只绘制一段小节范围。

## 为什么 OSMD 用打过补丁的 VexFlow 1.2.93 绘制？

因为对 OSMD 来说，较新的版本目前画得并不更好，而迁移的代价很大。

VexFlow 4 和 5 带来了新的排版器（formatter），会把音符排得更宽。在我们的测试中，许多乐谱用它之后看起来更差，也更占地方，这意味着更多的谱表系统和更多的页面。VexFlow 5 还用页面在运行时加载的音乐字体来绘制符号，比如 Bravura 或其他 SMuFL 字体。任何 SMuFL 字体都可以用，这是实实在在的优点，但字体必须在绘制第一个音符之前就已就绪。VexFlow 1.2.93 把符号以轮廓的形式写在代码里（Gonville 字体，我们至今仍然最喜欢它）。

此外还有我们的补丁。OSMD 3.0.0 修改了 VexFlow 1.2.93 的 39 个源文件（`src/VexFlowPatch`，在构建 OSMD 之前覆盖到 VexFlow 的源代码上），迁移就意味着要把这些修改逐一移植过去。从一个基于 VexFlow 4 的分支可以看出这项工作有多大：[pull request #1139](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1139)。

所以我们继续使用打过补丁的 1.2.93，并修复在其中发现的问题。等到较新的 VexFlow 能给 OSMD 带来明显的好处时，我们会重新评估。

你可能会看到这样一个数字：VexFlow 每周的 npm 下载量中，有很多是 1.2.93 版。这并不能说明人们选择的是哪个 VexFlow，因为在 2.3.1 及之前的版本中，每次安装 OSMD 都会把 VexFlow 1.2.93 作为依赖一并下载。VexFlow 一直都包含在 OSMD 的构建中；自 3.0 起，它不再随 OSMD 一起安装（[pull request #2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)）。

## OSMD 还不能做什么？

几乎所有常见的 MusicXML 都能渲染。截至 2026 年 11 月 21 日，还缺少的有：

- 一些特殊的打击乐符头（[issue #1588](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues/1588)，也列在 [README 的限制说明](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay#limitations)中）。
- 踏板记号可以渲染，无论是踏板线还是踏板符号，但还不会读取持音踏板（sostenuto），而且 OSMD Extended 中的音频播放器不会播放踏板。

OSMD 是渲染器，不是编辑器：你可以在代码中隐藏元素、为元素着色或跳过元素，但不能移动或添加音符。波浪线、两个音符之间的震音和跨谱表的连线是在 OSMD 2.0 中加入的。发现渲染有误的乐谱？请[提交 issue](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues) 并附上文件。

## 我可以加载用户上传的文件吗？

可以，但要把它们当作不可信的文件。`load()` 接受 URL、字符串、`Document` 或 `Blob`（`File` 也是一种，比如来自 `<input type="file">` 的文件），文件无法读取时，它的 promise 会以 `Error` 被拒绝：格式错误的 XML（附带解析器给出的行号和列号）、不是 MusicXML 的文件、损坏的 `.mxl`。一个 XML 有效但 MusicXML 有错的文件仍可能通过 `load()`，并让 `render()` 抛出异常。两者都要捕获：

```js
try {
  await osmd.load(file);
  osmd.render();
} catch (error) {
  showError(`We can't show this file: ${error.message}`);
}
```

OSMD 针对恶意文件的防护只涵盖两种情况：让页面卡死（`<duration>` 或 `<divisions>` 中有几百位的数字）和耗尽内存（极大的 `<staves>`、`<staff-lines>` 或 `<tremolo>` 值）。两者都是在 3.0 中加入的（[pull request #2008](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2008)、[#2009](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2009)）；在 2.x 中，`load()` 中的某些错误是直接抛出的，而不是让 promise 被拒绝（[#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)）。

## 如何在 React、Vue 或其他单页应用中使用 OSMD？

每个容器创建一个实例，组件移除时调用 `osmd.destroy()`。它会中止仍在运行的 `load()`，释放乐谱，移除 OSMD 的监听器和它自己的元素，容器中的其余内容则保持不变：

```js
// React
useEffect(() => {
  const osmd = new OpenSheetMusicDisplay(containerRef.current);
  osmd.load(url).then(() => osmd.render()).catch((error) => {
    if (error.name !== "AbortError") { // destroy() aborted the load: not an error
      console.error(error);
    }
  });
  return () => osmd.destroy();
}, [url]);
```

在 Vue 中，请在创建 OSMD 的那个 effect 的清理函数中调用 `osmd.destroy()`，Vue 指南就是这样做的：组件卸载时 Vue 也会运行这个清理函数，所以不需要 `onUnmounted`。调用 `destroy()` 之后，这个实例就结束了：要再次显示乐谱，请创建一个新实例。开启 `autoResize`（默认开启）时，OSMD 3.0 只在容器的宽度改变时重新渲染，而不是窗口的宽度：只有高度改变不会让乐谱重绘。`render()` 会跳过隐藏的容器。

`destroy()` 是 3.0 的新方法（[pull request #1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)）。在 2.x 中，请调用 `osmd.clear()` 和 `osmd.dispose()`，然后自己清空容器。

## 可以为乐谱移调吗？

可以，公开版 OSMD 就能做到。先设置移调计算器，再设置半音数，然后渲染：

```js
import { OpenSheetMusicDisplay, IntervalTransposeCalculator } from "opensheetmusicdisplay";

osmd.TransposeCalculator = new IntervalTransposeCalculator();
osmd.Sheet.Transpose = 3; // up a minor third
osmd.render();
```

`IntervalTransposeCalculator` 把每个音符移动相同的音程，就像 MuseScore 的“半音移调”（transpose chromatically），所以调外音会保持它的功能。默认的 `TransposeCalculator` 只计算半音数，并按新调号拼写每个音符：C 大调中的 A#，下移一个全音到降 B 大调后，会变成 Ab，而不是 G#。在 3.0 中，每个 OSMD 实例都有自己的计算器；在 2.x 中，页面上的所有实例共用同一个计算器（[pull request #2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)）。

## 如何缩放？

```js
osmd.Zoom = 0.8; // 80 %
osmd.render();
```

大写 Z 的 `Zoom`，之后调用 `render()`：OSMD 会重新排版乐谱，所以缩放比例越小，一行能放下的小节越多。在 3.0 中，加载另一份乐谱时缩放保持不变；在 2.3.1 及之前的版本中，`load()` 会把它重置为 1。

## 可以给音符着色作为反馈吗，比如红色和绿色？

可以。要立即改变，请直接修改音符的 SVG 元素：`osmd.cursor.GNotesUnderCursor()` 给出光标下的音符，每个音符的 `getSVGGElement()` 给出它的绘制元素。Wiki 页面 [Exploring the Demo](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/wiki/Exploring-the-Demo) 展示了具体做法。要为整份乐谱着色，请使用选项 `coloringMode`、`defaultColorNotehead` 和 `colorStemsLikeNoteheads`，然后渲染。光标会逐个音符地遍历乐谱，所以你始终知道当前是哪些音符。

在虚拟键盘上点亮琴键的功能没有内置；这是一个很好的入门项目，也可以作为[定制开发](/custom-development/)来做。

## 可以让 OSMD 与我自己的音频、视频或 MIDI 同步吗？

不能开箱即用，但 OSMD 提供了你需要的东西。光标的迭代器知道它在乐谱中的位置和当时的速度：`osmd.cursor.Iterator.CurrentEnrolledTimestamp`（以全音符为单位，反复记号已展开）和 `CurrentBpm`。每当你的播放器的时钟越过下一个音符，就用 `osmd.cursor.next()` 移动光标。[stringsync](https://github.com/stringsync/stringsync) 就曾用这种方式，配合较早版本的 OSMD 同步音频和视频。

OSMD Extended，即[赞助者版本](/sponsor/)，有一个光标随音乐移动的音频播放器。如果你需要内置的音视频同步，alphaTab 有这个功能：见 [OSMD 与同类库对比](/compare/)。监听 MIDI 键盘或麦克风，并把演奏的内容与乐谱进行比较，属于[定制开发](/custom-development/)。

## 用托管播放器代替库？

Flat 和 Soundslice 把乐谱作为服务出售。你把它们的播放器嵌入你的页面，你的乐谱存放在它们的平台上，并按每月打开播放器的用户数付费。你无需自己开发，就能获得播放功能，使用 Soundslice 时还能获得与视频同步的乐谱。

像 OSMD 这样的库运行在你的应用内部，处理你自己的文件，愿意的话也可以离线运行，而且你可以阅读和修改它的每一行代码。播放器要你围绕它自己构建。哪种更合适，取决于乐谱是你产品的一项功能，还是产品本身。这些服务及其价格见 [OSMD 与同类库对比](/compare/)。

## 音频播放器需要多少内存？

乐谱中的每件乐器都需要占用内存来加载音色，所以请在用户点击播放时再加载音色，而不是在页面打开时加载。

## 可以替换音频播放器的声音引擎吗？

在 OSMD Extended 中可以：实现 `IAudioPlayer` 接口（`playSound`、`stopSound`、`loadSoundFont` 等几个方法），并把它传给 `PlaybackManager` 的构造函数。默认播放器使用 SoundFont 采样。

## OSMD 能处理反复、D.C.、D.S. 和 coda 吗？

能。排版会绘制它们，OSMD Extended 的音频播放器会按顺序播放反复和跳转，光标也会跟着走。

## 可以把乐谱显示成一条无限长的行，或者分页显示吗？

一行：在加载乐谱之前传入选项 `renderSingleHorizontalStaffline: true`。OSMD 让一行最多 32,767 像素宽（`EngravingRules.SheetMaximumWidth`，即 Canvas 的尺寸上限），所以很长的乐谱会接着排到第二行。

分页：设置选项 `pageFormat`，例如 `"A4_P"` 或 `"Letter_L"`。OSMD 会把页面纵向堆叠；要并排显示两页，请自己摆放它们的 SVG。

## 可以在乐谱读取之后、绘制之前修改它吗？

可以：实现 `IAfterSheetReadingModule` 的模块会在读取之后、渲染之前拿到乐谱。其他大多数修改都通过选项（`IOSMDOptions`）和 `EngravingRules` 完成。

## 从 2.x 升级到 3.0 会有什么变化？

3.0 之所以是主版本，是因为 API 有变化；它还带来了 31 项 bug 修复，其中很多与排版有关。大多数应用无需任何改动就能升级。可能需要改动的地方：

- 64 条不起作用的 `EngravingRules` 已移除，例如 `BeamWidth` 和 `StemMinLength`：请删除设置它们的代码行（[pull request #2015](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2015)）。
- 移调计算器、符号工厂和力度音量表属于每个实例，而不再属于整个页面（[#2002](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2002)、[#2006](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2006)）。
- OSMD 通过自己名为“OSMD”的 logger 记录日志：`setLogLevel()` 不再修改 loglevel 的根 logger，也不再写入 `localStorage`（[#2003](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2003)）。
- OSMD 不再把 `last()`、`contains()` 和 `clear()` 添加到 `Array.prototype` 上（[#2001](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2001)）。
- 已弃用的成员已移除，其中包括 WebGL skyline 选项（[#2005](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2005)）。
- 安装 OSMD 不再会安装 `vexflow` 和 `loglevel`，它们本来就包含在它的构建中：如果你的应用自己导入了其中之一，请把它加入你自己的 `package.json`（[#2025](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/2025)）。
- 一个 `load()` 如果被另一个 `load()`、`clear()` 或 `dispose()` 取代，就会以 `AbortError` 被拒绝，而不是正常完成，所以它的 `.then(() => osmd.render())` 不会运行（[#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)）。
- 针对 XML 字符串或文档的错误会让 `load()` 的 promise 被拒绝，而不是直接抛出，并且错误信息是新的（[#1990](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1990)）。
- `load()` 和 `clear()` 会保留 `osmd.Zoom`，而不是把它重置为 1（[#1999](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1999)）。
- `render()` 只从容器中移除 OSMD 自己的页面，所以你放在其中的元素会保留；开启 `autoResize` 时，OSMD 跟随的是容器的宽度，而不只是窗口的宽度（[#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)）。
- 新增：`destroy()` 和选项 `onRender`（[#1992](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/pull/1992)）。

[3.0.0 的发布说明](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0)列出了每一项破坏性变更和 bug 修复。

## 可以在商业的闭源应用中使用 OSMD 吗？

可以。OSMD 采用 BSD-3-Clause 许可证：可以在任何地方使用，但要保留许可证声明。OSMD Extended，即赞助者版本，有它自己的条款，详见[赞助页面](/sponsor/)。

## MusicXML 还是 MEI？

MusicXML 是记谱软件之间交换乐谱的格式：MuseScore、Finale、Sibelius 和 Dorico 都能导出它。MEI（来自 Music Encoding Initiative）是一种为学术版本设计的 XML 格式：它可以记录来源、异文和编辑决策，而 MusicXML 没有对应的元素。

OSMD 读取 MusicXML 和压缩的 `.mxl`。如果你的来源是 MEI 或 Humdrum，Verovio 更合适；它也能读取 MusicXML。见 [OSMD 与同类库对比](/compare/)。
