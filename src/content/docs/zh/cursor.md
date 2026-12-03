---
title: 光标
navTitle: 光标
seoTitle: "OSMD 光标：逐步浏览乐谱"
description: 显示 OpenSheetMusicDisplay 的光标，逐个音符地移动它，读取光标下方的音符，遍历整份乐谱，并且使用的是你的应用所期望的音名。
sourceHash: 1fecd109ad90
---

# 光标

光标标记乐谱中的一个位置：一个时间点，以及所有声部中从这个时间点开始的每个音符或休止符。练习应用在有人演奏时移动的就是它，播放器跟随的也是它。从一份已渲染的乐谱开始（见[入门](/docs/)）：

<osmd-sample name="cursor/cursor.js"></osmd-sample>

`show()` 在光标所在位置绘制光标，`next()` 和 `previous()` 把它移动一个时间点，`reset()` 让它回到开头，`hide()` 把它从页面上移除。`NotesUnderCursor()` 给出当前位置的音符，包括休止符，可以用 `isRest()` 区分。

OSMD 的八度编号比科学音高记号法低三个：中央 C 是第 1 八度。`Pitch.ToStringShort(3)` 会加上 3，所以你得到的是大多数其他软件使用的音名，中央 C 为 `C4`。

## 遍历整份乐谱

<osmd-sample name="cursor/walk.js"></osmd-sample>

`cursor.Iterator` 知道光标在哪里：越过最后一个时间点后 `EndReached` 为真，`CurrentMeasureIndex` 从 0 开始计数。对于一个占两个小节的 C 大调音阶，它会输出从 `1 C4` 到 `2 C5` 的内容。

## 跟随滚动

选项 `followCursor` 会在光标每次移动时滚动页面，让光标位于视图中央，即使光标仍然可见也会滚动。如果页面在光标移动时还需要用户自己滚动（播放器、手机上的练习视图），它每到一个音符就会把页面拉回去。这种情况下，请关闭它，只在光标离开视图时自己滚动：`osmd.cursor.cursorElement` 是光标的图像元素，你可以用 `getBoundingClientRect()` 测量它。

## 多个光标

选项 `cursorsOptions` 接受一个列表，每个光标一项，每项都有一个 `type`（0：音符，1：音符左侧的一条细线，3：整个小节，还有更多），一个 `color`，一个 `alpha`，以及 `followCursor` 是否跟随它。`osmd.cursors` 保存所有光标；`osmd.cursor` 是第一个。
