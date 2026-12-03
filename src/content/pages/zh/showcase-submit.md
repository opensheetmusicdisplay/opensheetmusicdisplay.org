---
title: 把你的项目加入项目展示
seoTitle: "把你的项目加入“用 OSMD 打造”"
description: 如何通过一个 pull request，把你的应用、网站或研究项目列入 OpenSheetMusicDisplay 的项目展示，我们会检查什么，以及你能得到什么。
sourceHash: f3b1f6b62006
---

# 添加你的项目

项目展示位于本网站在 GitHub 上的仓库中。你的条目就是一个 Markdown 文件、一张截图和你的 Logo，以 pull request 的形式提交。我们会阅读它，试用你的项目，并在 pull request 中回复。

## 你需要准备

- 一个**已上线且公开**的项目：一个网站、一款应用商店里的应用，或者一个别人可以运行的仓库。
- **能看到 OSMD 在工作**：一张屏幕上显示着 OSMD 乐谱的截图，宽度至少 1000 px。它会放在你项目的页面上。
- **你的 Logo**，用于你在项目展示和首页上的卡片：SVG，或者高度至少 192 px 的 PNG，在白色背景上清晰可辨。没有 Logo 时，卡片只显示你项目的名称和简介。
- 一个 GitHub 账号。没有账号？写信至 [support@opensheetmusicdisplay.org](mailto:support@opensheetmusicdisplay.org)，我们替你添加。

## 三个步骤

1. 在仓库中，把 `src/content/showcase/_template.md` 复制为 `src/content/showcase/your-project.md`（小写，用连字符分隔）。
2. 填写各个字段，写几段文字，并把你的截图和 Logo 放进 `src/assets/showcase/`。
3. 提交 pull request。构建会检查每个字段和图片尺寸；红色的检查结果会告诉你需要修改什么。

这些都可以在浏览器中完成：GitHub 的“Add file”按钮会在你自己的 fork 中创建文件，并提示你提交 pull request。

## 我们会检查什么

- 它能运行，并且按条目所说的方式使用 OSMD。
- 文字是在介绍项目，而不是推销，并且没有任何代码无法支持的关于 OSMD 的说法。
- 不需要登录就能看懂其中的任何内容。

## 你能得到什么

- 一个位于 `opensheetmusicdisplay.org/showcase/your-project/` 的页面，附有指向你项目的链接。
- OSMD 团队的简短评审：我们在测试时发现的排版选项、性能或无障碍方面的建议。
- 如果你愿意，我们会在我们的渠道上发一篇介绍你项目的帖子。

赞助 OSMD 的项目带有赞助者徽章，并排在所属分类的最前面。我们会检查链接；下线的项目会从项目展示中移除。
