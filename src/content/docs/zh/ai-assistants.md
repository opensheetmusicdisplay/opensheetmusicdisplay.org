---
title: OSMD 与编程助手
navTitle: 编程助手
seoTitle: "OSMD 搭配 Claude Code、Cursor、Copilot"
description: 一段放进你项目 AGENTS.md 的说明，告诉 Claude Code、Cursor、Copilot 等编程助手如何编写 OSMD 3.0 代码，另有 llms.txt 和 Context7。
sourceHash: fca77be1bb31
---

# OSMD 与编程助手

编程助手根据训练时读到的内容编写 OSMD 代码，而那些内容是为 OSMD 1.x 和 2.x 写的：3.0 是新版本。所以它会在 3.0 应该用 `destroy()` 的地方调用 `dispose()`，设置一个没有计算器就不起作用的移调，或者去调用公开版 OSMD 并没有的播放 API。在你的仓库里放几 KB 的内容，就能解决其中大部分问题。

## 一段用于 AGENTS.md 的说明

[agents-snippet.md](/agents-snippet.md) 包含约 6 KB 的说明，供你放进项目的 `AGENTS.md`（或 `CLAUDE.md`，或你的编辑器的规则文件）：加载与渲染、使用 `destroy()` 的组件模式、这些指南和[常见问题](/docs/faq/)中提到的陷阱、文档在哪里，以及哪些免费、哪些不免费。在你的项目文件夹中，用 `curl -sL https://opensheetmusicdisplay.org/agents-snippet.md >> AGENTS.md` 把它追加进去，或者打开它，复制你需要的部分。

其中的每个代码块都是一个示例文件，我们的 CI 会针对已发布的包运行这些示例，这些指南展示的也是同样的文件。这段说明是由它们生成的，所以 OSMD 发布新版本后请重新获取。

为什么要放一个文件在你的仓库里：助手每次都会读取它，而工具或 skill 只有在助手想到它时才会被调用。在 [Vercel 的评估](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals)中，一个智能体在新的 Next.js API 上接受测试，放在 `AGENTS.md` 中的 8 KB 文档索引通过了所有任务；skill 的通过率为 53%，和完全没有文档时一样。

## 生成的代码不能运行时

先检查这些；这段说明里每一项都有。

- 在 `load()` 完成之前就调用了 `render()`。`load()` 是异步的。
- 使用了小写的 `osmd.zoom`，或者设置了新的 `Zoom` 之后没有调用 `render()`。
- 设置了 `osmd.Sheet.Transpose`，却没有设置 `osmd.TransposeCalculator`：什么也不会发生。
- 组件从不调用 `destroy()`：旧实例会一直保留它加载的乐谱和它的 resize observer。
- 在 Node.js 中从这个包具名导入：它是 CommonJS 构建，见[在 Node.js 中渲染](/docs/node/)。

## llms.txt 与 Context7

[llms.txt](/llms.txt) 列出了本网站的每个页面及其说明，供会查找它的助手使用。如果你的助手接入了 [Context7](https://context7.com/) MCP 服务器，OSMD 在那里的名称是 `/opensheetmusicdisplay/opensheetmusicdisplay`，内容读取自仓库的 `develop` 分支。

## 免费版与 OSMD Extended

这段说明中的一切都可以在公开版 OSMD 上运行，基于 BSD-3 许可免费使用。音频播放器、音频导出、简谱和 OSMD Native 属于 OSMD Extended，即[赞助者版本](/sponsor/)，这段说明也会如实告诉助手。
