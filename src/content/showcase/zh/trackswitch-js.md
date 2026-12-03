---
tagline: 一款用于音乐研究的网页播放器，把录音、MIDI、乐谱和分析结果放在同一条对齐的时间轴上。
imageAlt: trackswitch 打开着舒伯特的艺术歌曲“Gefrorne Tränen”的一段录音。人声与钢琴的乐谱由 OSMD 渲染，第一小节以橙色高亮，下方是这段录音的波形。
sourceHash: 7d8da7e4f148
---

## 关于 trackswitch

trackswitch 是一款网页音频播放器，用来展示音乐研究的成果。它会加载同一首乐曲的相关版本（音频录音、MIDI、乐谱、分析结果），让听众在它们之间切换而不必停止播放。位于不同时间轴上的录音可以对齐，因此在其中一个里跳转，其他所有视图都会移到对应的位置。

它来自 AudioLabs Erlangen，2017 年在伦敦的 Web Audio Conference 上首次发布。代码采用 MIT 许可证，以 `trackswitch` 的名称发布在 npm 上，网站上还有一个 Player Builder，可以用你自己的文件组装一个播放器。

## 如何使用 OSMD

乐谱视图用 OSMD 渲染 MusicXML 乐谱。播放时，OSMD 的光标高亮当前小节，乐谱随录音滚动；点击一个小节就会跳到那一段。截图来自这个项目自己的 Score Following 教程，使用的是 Schubert Winterreise Dataset 中的一段演绎。
