/** The comparison in 简体中文 (original: src/i18n/en/compare.ts). AI draft, native review pending. */
import type en from '../en/compare';

export default {
  "title": "OSMD 与同类库对比",
  "seoTitle": "OSMD 与 VexFlow、Verovio、alphaTab 等",
  "description": "OpenSheetMusicDisplay 与 VexFlow、Verovio、alphaTab 和 abcjs 的对比：格式、排版、播放、盲文乐谱、许可证，以及何时选哪个。每一项都链接到来源。",
  "kicker": "OSMD 与同类库对比",
  "h1": "有五个库可以在浏览器中绘制乐谱。哪一个适合你？",
  "lead": "OSMD、VexFlow、Verovio、alphaTab 和 abcjs 解决的是不同的问题。我们自己维护其中之一，所以下表的每一项都链接到该项目自己的文档或代码。发现有误或过时的内容？请写信至 {email}，我们会在一周内更正。",
  "table": {
    "caption": "OSMD 与 VexFlow、Verovio、alphaTab 和 abcjs 的对比",
    "criterion": "对比项",
    "source": "来源",
    "sourceLabel": "{library} 的来源：{row}",
    "checked": "（核对于 {date}）",
    "note": "除非某一项标有其他日期，每一项都于 {date} 依据 {versions} 核对。下载量：npm，{start} 至 {end}；星标：GitHub，读取于 {asOf}。“未找到”表示在该项目的文档中和在其默认分支的代码搜索中都没有找到（GitHub 的代码搜索需要登录）。我们每个季度重新核对每一项。"
  },
  "rows": {
    "input": {
      "label": "输入格式",
      "cells": {
        "osmd": "MusicXML、压缩的 .mxl",
        "vexflow": "不能导入文件：你用它的 JavaScript API 或 EasyScore 文本编写音符，其文档说明 EasyScore 并不提供 MusicXML 导入",
        "verovio": "MEI（原生）、MusicXML（含 .mxl）、Humdrum、ABC、Plaine & Easie、CMME、MuseData、EsAC",
        "alphatab": "Guitar Pro 3 至 8、MusicXML（含 .mxl）、Capella .capx、alphaTex 文本",
        "abcjs": "仅 ABC 文本"
      }
    },
    "layout": {
      "label": "排版整份乐谱",
      "cells": {
        "osmd": "自动换行、换系统和换页；尺寸变化时重新排版（autoResize，默认开启）",
        "vexflow": "你在代码中构建谱表和小节。自 5.1 起，可选的 Sheet 会把你构建的小节按设定的宽度排成多行",
        "verovio": "自动换页和换系统（选项 breaks，默认为“auto”）；尺寸或缩放改变后需调用 redoLayout()",
        "alphatab": "页面、横向和 parchment 布局；容器宽度变化时重新排版",
        "abcjs": "按 ABC 源文本换行，或用 wrap 自动换行；响应式：“resize”会适应宽度"
      }
    },
    "playback": {
      "label": "带光标的音频播放",
      "cells": {
        "osmd": "在赞助者版本（OSMD Extended）中提供，从 GitHub Sponsors 的 {price_enthusiast} 等级起。公开版 OSMD 有可视光标的 API，没有音频。",
        "vexflow": "未找到",
        "verovio": "没有内置；输出 MIDI 和 timemap，供你自己的播放器使用",
        "alphatab": "免费且内置：SoundFont 合成器、节拍光标、循环播放，可与你自己的音频或视频同步",
        "abcjs": "免费且内置：合成器和光标回调"
      }
    },
    "braille": {
      "label": "盲文乐谱",
      "cells": {
        "osmd": "是，自 2.1.1 起在公开版中提供：BANA Music Braille Code 2015，Unicode 输出",
        "vexflow": "未找到",
        "verovio": "未找到",
        "alphatab": "未找到",
        "abcjs": "未找到"
      }
    },
    "license": {
      "label": "许可证",
      "cells": {
        "osmd": "BSD-3-Clause：可用于闭源应用，需保留声明",
        "vexflow": "MIT：可用于闭源应用，需保留声明",
        "verovio": "LGPL-3.0-only：把 Verovio 作为独立、可替换的库时，可用于闭源应用；对 Verovio 所做的修改需要共享出来",
        "alphatab": "MPL-2.0：可用于闭源应用，修改过的 alphaTab 文件保持开放。渲染出的乐谱带有一个小小的“♪ alphaTab.net”署名，该项目请你让它保持可见；它还计划改用带署名条款的许可证（CPAL-1.0 或类似许可证）。",
        "abcjs": "MIT：可用于闭源应用，需保留声明"
      }
    },
    "output": {
      "label": "输出",
      "cells": {
        "osmd": "浏览器中为 SVG（默认）或 Canvas；服务器上为 SVG 或 PNG；盲文乐谱输出为 Unicode 文本",
        "vexflow": "SVG、Canvas；在 Node 中可输出 PNG 或 PDF；自 5.1 起提供把符号转为路径的 SVG 导出，无需字体",
        "verovio": "SVG、MIDI、MEI、Humdrum、Plaine & Easie、JSON timemap",
        "alphatab": "SVG、Canvas、PNG（alphaSkia）；可导出 Guitar Pro 7+、alphaTex、MIDI 和音频",
        "abcjs": "SVG、MIDI 文件、WAV"
      }
    },
    "runtime": {
      "label": "语言与运行环境",
      "cells": {
        "osmd": "TypeScript 和 JavaScript；用打过补丁的 VexFlow 1.2.93 绘制",
        "vexflow": "TypeScript 和 JavaScript，浏览器和 Node",
        "verovio": "C++20；通过 WebAssembly 支持 JavaScript；Python、Java、Swift 和 Go 绑定；命令行",
        "alphatab": "同一个 TypeScript 核心，也编译为 .NET 版本和面向 Android 的 Kotlin 版本",
        "abcjs": "JavaScript"
      }
    },
    "headless": {
      "label": "无头运行，在服务器上",
      "cells": {
        "osmd": "Node 加 jsdom：输出 SVG，或配合 @napi-rs/canvas 输出 PNG",
        "vexflow": "Node 加 jsdom 和 node-canvas（PNG、PDF）",
        "verovio": "Node（WebAssembly）、Python、C++、命令行",
        "alphatab": "Node（SVG；通过 alphaSkia 输出 PNG）；.NET 和 Android 通过 Skia",
        "abcjs": "文档中没有说明；其 FAQ 建议在服务端渲染的应用中把它放在客户端运行"
      }
    },
    "tabs": {
      "label": "吉他指法谱",
      "cells": {
        "osmd": "是，来自 MusicXML",
        "vexflow": "是（TabStave、TabNote）",
        "verovio": "是：吉他和鲁特琴指法谱（法式、意式），来自 MEI 5.1 和 MusicXML",
        "alphatab": "是，核心功能：吉他、贝斯和鼓的指法谱",
        "abcjs": "是，由音符生成：吉他（E A D G B E）、小提琴和曼陀林（G D A E）"
      }
    },
    "jianpu": {
      "label": "简谱（数字记谱法）",
      "cells": {
        "osmd": "仅在赞助者版本中提供",
        "vexflow": "未找到",
        "verovio": "未找到",
        "alphatab": "是，免费（showNumbered，自 1.4 起）",
        "abcjs": "未找到"
      }
    },
    "editing": {
      "label": "编辑",
      "cells": {
        "osmd": "否，它是渲染器；可以在代码中更改颜色和可见性",
        "vexflow": "否：它是绘图 API；其文档说明 EasyScore 并不提供可编辑的乐谱模型",
        "verovio": "实验性的编辑器 API 和一个编辑器原型",
        "alphatab": "没有编辑界面；可在代码中修改数据模型，或编辑 alphaTex 文本",
        "abcjs": "是，以 ABC 文本的形式：内置编辑器，实时渲染；音符可以拖动"
      }
    },
    "maintainer": {
      "label": "维护者",
      "cells": {
        "osmd": "PhonicScore，维也纳的一家音乐科技公司；GitHub Sponsors",
        "vexflow": "Ron Yeh 和 Rodrigo Vilar；由 Mohit Muthanna Cheppudira 于 2010 年创建",
        "verovio": "RISM Digital Center，一个由瑞士国家科学基金会资助的研究基础设施",
        "alphatab": "Daniel Kuschny，基本上是他一个人在全职工作之余维护；alphaTab 不接受付费或捐赠",
        "abcjs": "Paul Rosen 和 Gregory Dyke；GitHub Sponsors"
      }
    }
  },
  "downloads": {
    "label": "每周 npm 下载量 · GitHub 星标",
    "vexflow": "{downloads} · {stars}（vexflow/vexflow；最初的 0xfe/vexflow 有 {original}）"
  },
  "findingsH2": "值得注意的地方",
  "findings": [
    "在这五个库中，只有 OSMD 能输出盲文乐谱。它在公开版 OSMD 中，免费，自 2.1.1 起提供。",
    "alphaTab 绘制简谱和提供播放都是免费的，abcjs 免费提供播放。在 OSMD 中，这两项都属于赞助者版本。",
    "OSMD 用打过补丁的 VexFlow 1.2.93 绘制，而不是 VexFlow 5。下面第一个问题解释了原因。",
    "VexFlow 的 npm 下载量并不能说明人们选择的是哪个 VexFlow 版本：在 2.3.1 及之前的版本中，每次安装 OSMD 都会把 VexFlow 1.2.93 作为依赖一并下载，所以这些下载中有很多其实来自 OSMD 本身。VexFlow 一直都包含在 OSMD 的构建中；自 3.0 起，它不再随 OSMD 一起安装。"
  ],
  "bestFitH2": "何时选择哪一个",
  "bestFit": {
    "osmd": "你有 MusicXML，希望在浏览器或服务器上自动排版，需要盲文乐谱，并且要 BSD-3 许可。播放、简谱，以及面向 React Native、iOS 和 Android 的 OSMD Native，随赞助者版本提供。",
    "vexflow": "你在代码中生成记谱，并希望自己摆放每一个元素。",
    "verovio": "你的来源是 MEI 或 Humdrum，你需要 Python 或 C++ 处理流程，或者你出版学术版本和早期音乐版本。",
    "alphatab": "你使用 Guitar Pro 文件和指法谱，想要免费的内置播放或简谱，或者开发原生 .NET 或 Android 应用，并且它要求的署名适合你的应用。",
    "abcjs": "你的音乐以 ABC 文本的形式存在（民间音乐、传统曲调、歌本），并由你的用户输入。"
  },
  "questionsH2": "问题",
  "questions": [
    {
      "q": "为什么 OSMD 用打过补丁的 VexFlow 1.2.93 绘制？",
      "a": "较新的 VexFlow 把音符排得更宽：在我们的测试中，许多乐谱看起来更差，也更占地方。VexFlow 5 还需要在运行时加载音乐字体，目前对 OSMD 也没有明显的好处，而迁移意味着要把我们的修改移植到它的 39 个文件中。所以我们继续使用打过补丁的 1.2.93。<a href=\"{faq}#why-does-osmd-draw-with-a-patched-vexflow-1293\">详细解答</a>。"
    },
    {
      "q": "MusicXML 还是 MEI？",
      "a": "大多数记谱软件都能导出 MusicXML，其中包括 MuseScore、Finale、Sibelius 和 Dorico。MEI 主要用于学术版本：如果你的来源是 MEI，请选择 Verovio。<a href=\"{faq}#musicxml-or-mei\">详细解答</a>。"
    },
    {
      "q": "用托管播放器代替库？",
      "a": "Flat 和 Soundslice 是服务：你嵌入它们的播放器，你的乐谱存放在它们的平台上，并按用户付费。库在你的应用中运行，处理你自己的文件，你可以阅读和修改它的代码。<a href=\"{faq}#a-hosted-player-instead-of-a-library\">详细解答</a>。"
    },
    {
      "q": "音频和视频同步？",
      "a": "alphaTab 内置了这个功能。使用 OSMD 时，你根据自己播放器的时钟移动光标，并利用 OSMD 从乐谱中读取的时间戳和速度；OSMD Extended，即赞助者版本，有自己的音频播放器。<a href=\"{faq}#can-i-sync-osmd-with-my-own-audio-video-or-midi\">详细解答</a>。"
    }
  ],
  "faqMore": "更多内容见{link}。",
  "faqLink": "开发者常见问题",
  "servicesH2": "托管服务，而不是库",
  "servicesLead": "如果你更愿意嵌入托管播放器，而不是随应用发布一个库，下面这些服务出售用于乐谱的托管播放器。你的乐谱和你的用户都在它们的平台上。",
  "services": {
    "flat": "一个可嵌入的托管查看器和编辑器，按每月独立用户数计费；一个免费的 REST API，用于存储在 Flat 上的乐谱；以及把 PDF 和照片转换为 MusicXML 或 MIDI 的 OMR（光学乐谱识别）。",
    "soundslice": "一个乐谱与视频同步的托管播放器，按每月独立用户数授权给教育网站（2026-11-21 的价格：前 200 位用户每月 100 美元，之后每位 50 美分）。"
  },
  "maintainersH2": "维护者：请告诉我们哪里写错了",
  "maintainers": "如果你维护 VexFlow、Verovio、alphaTab 或 abcjs，并发现某一项有误或已过时，请写信至 {email}。我们会在一周内根据你提供的来源进行更正。"
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'c857a9b45350';
