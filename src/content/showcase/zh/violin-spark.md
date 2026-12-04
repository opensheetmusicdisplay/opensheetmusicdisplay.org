---
tagline: 小提琴手在 iPhone 或 iPad 上读谱时，可以看到该用哪根弦、哪个手指。
imageAlt: iPad 上的《勃拉姆斯摇篮曲》，音符下方标有弦名和指法数字。选中的 E4 标为 D 弦一指。
sourceHash: b1510414a40b
---

## 关于 Violin Spark

Violin Spark 帮助小提琴手把谱表上的音符与乐器上的指位对应起来。点一下音符，就能同时看到它的音高、弦和手指。在《勃拉姆斯摇篮曲》的 iPad 截图中，高亮的 E4 用 D 弦一指演奏。这款应用在 App Store 中的名称是“Violin Fingering: Sheet Music”。

## 如何使用 OSMD

OpenSheetMusicDisplay 2.1.2 将 MusicXML 乐谱制谱为 SVG。每次排版之后，Violin Spark 从每个图形音符读取 `AbsolutePosition.x`。它用这个坐标在单独的 SVG 图层中把弦和手指居中放在符头下方，并用 OSMD 的谱表边界让这些标签避开乐谱符号。演奏者放大乐谱，或者某个小节移到下一行时，标签仍然保持对齐。

这款应用保留 MusicXML 中写好的指法，并在所支持的小提琴音域内，为没有标指法的音符建议弦和手指。你可以在[带标注的“Scarborough Fair”片段](https://a442.org/#osmd)中打开或关闭这些标签。
