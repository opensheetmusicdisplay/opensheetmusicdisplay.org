---
title: OSMD 新网站：离开 WordPress，在 GitHub 上公开
seoTitle: OSMD 新网站：在 GitHub 上公开
description: 我们为什么离开 WordPress，新的 OSMD 网站又带来了什么：在 GitHub 上公开的网站、为 OSMD 3.0 编写的文档、十种语言，以及通过 pull request 加入的项目展示。
imageAlt: 新的 OSMD 首页：标题“Sheet music for your web app, straight from MusicXML.”旁边是由 OSMD 实时渲染的克莱门蒂小奏鸣曲。
sourceHash: e61cb3815a8d
---

OSMD 有了新网站。旧网站在 WordPress 上运行了多年：本博客最早的文章发表于 2016 年 3 月，2021 年 7 月网站还换过一次新外观。

WordPress 对我们来说已经不够快了。所以我们用 Astro 搭建了一个由静态页面组成的新网站，并把演示和 39 篇博客文章都搬了过来，地址还是你熟悉的那些。

然后我们更进一步，把网站本身也公开了。每个页面、每篇指南，以及检查它们的测试，都在 [GitHub 上的一个仓库](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay.org)里，任何人都可以阅读。这让参与变得很容易。用 OSMD 做了项目？给我们看看：你的项目只需一个 pull request 就能加入项目展示。发现了错误，或者哪里的译文读起来别扭？用同样的方式提交修正。

下面是其他新变化。

## 为 OSMD 3.0 编写的文档

[OSMD 3.0.0](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/releases/tag/3.0.0) 自 11 月 21 日起已在 npm 上发布，[文档](/docs/)也以它为准。文档从第一份乐谱讲起，接着为你提供 React、Vue、Angular 和 Svelte 的组件，再讲到光标、选项、移调和无需浏览器在 Node.js 中渲染，还附有一段放进 `AGENTS.md`、供你的编程助手使用的说明。凡是 2.3.1 的行为有所不同的地方，页面上都会注明。准备升级？[常见问题](/docs/faq/#what-changes-when-i-upgrade-from-2x-to-30)列出了你的代码中可能需要修改的地方。

指南中的每个代码示例都是一个文件，我们的 CI 会针对 npm 上发布的 opensheetmusicdisplay 包运行这些文件。12 月 3 日，全部 23 项检查都在 3.0.0 上通过；如果某次发布让某个示例出错，下一次运行就会变红。

## 首页上的实时乐谱

首页现在展示的就是 OSMD 本身：一首实时渲染的克莱门蒂小奏鸣曲，你可以缩放它，也可以把它转换成盲文乐谱。播放按钮旁边直接标明了这是赞助者功能：播放功能在 OSMD Extended 里，也就是我们的赞助者版本，npm 包里没有。我们宁愿你在安装之前就知道这一点。

现在四个演示都集中在[演示](/demos/)这一个页面上：[赞助者演示](/demos/sponsors-ts-demo/)、[简谱演示](/demos/jianpu-demo/)、[盲文乐谱演示](/demos/braille/)，以及 GitHub Pages 上的[公开版演示](https://opensheetmusicdisplay.github.io/demo/)。README 和论坛帖子里指向它们的旧链接依然有效。你的订阅阅读器所用的 `/feed/` 也一样。

## OSMD 与同类库对比，每一项都有来源

我们一再被问到该选哪个库。[OSMD 与同类库对比](/compare/)在 13 个对比项上把 OSMD 与 VexFlow、Verovio、alphaTab 和 abcjs 并排比较：输入格式、排版、播放、盲文乐谱、许可证、无头渲染、指法谱、简谱等。

五个库中有一个是我们维护的，所以你完全有理由保持怀疑。正因如此，每一项都链接到该项目自己的文档或代码，页面也直接写明了其他库领先的地方：alphaTab 绘制简谱和提供播放都是免费的，abcjs 也免费提供播放，而在 OSMD 中，这两项都属于赞助者版本。如果你维护的是另外四个库之一，并且发现某一项有误，请写信告诉我们，我们会在一周内修正。

## 十种语言，包括文档

网站现已提供英语、德语、西班牙语、葡萄牙语、法语、意大利语、波兰语、中文、日语和韩语版本，涵盖文档和常见问题、对比、演示、项目展示、关于我们，以及赞助、定制开发和社区页面。法律页面仍为英文，博客的大部分内容也一样。每份译文都记录了它依据的是哪个英文版本；英文更新了而译文没有跟上时，我们的测试就会失败。

这些译文最初是 AI 草稿。如果其中有你的语言，而某句话读起来别扭，[社区页面](/community/)介绍了如何提交修正。

## 还缺什么

赞助页面上的公司许可还没有在线结账；在它开放之前，我们会应要求发送发票。另外，赞助者墙还在等待它的第一个 Logo。Music Developer 等级起即可展示 Logo。

## 给我们看看你的作品

如果你的应用或网站用 OSMD 渲染乐谱，我们很想在[项目展示](/showcase/)中看到它。目前它收录了十二个项目，分为学习、练习和研究三类。研究类目前只有一个条目，作曲和无障碍类还一个都没有。我们最想听到的，正是来自这些方向的消息。

[这里介绍如何添加你的项目](/showcase/submit/)：一个 Markdown 文件、一张截图和你的 Logo，以 pull request 的形式提交。构建会检查各个字段，我们会试用你的项目并在 pull request 中回复，通常还会附上一两条测试时得到的建议。你会得到一个页面，上面有指向你项目的链接。没有 GitHub 账号？写信至 support@opensheetmusicdisplay.org，我们替你提交。

希望你喜欢这个新网站 🙂
