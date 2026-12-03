/** The home page in 简体中文 (original: src/i18n/en/home.ts). AI draft, native review pending. */
import type en from '../en/home';

export default {
  "seoTitle": "在浏览器中渲染 MusicXML 乐谱",
  "description": "OSMD 是开源的 TypeScript 库，可在浏览器和 Node.js 中把 MusicXML 渲染成乐谱。基于 BSD-3 许可免费使用，自 2016 年起在维也纳维护。",
  "kicker": "开源 · MusicXML · TypeScript",
  "h1": "直接从 MusicXML 为你的 Web 应用渲染乐谱。",
  "lead": "OpenSheetMusicDisplay（OSMD）在浏览器和 Node.js 中渲染 MusicXML。它基于 BSD-3 许可免费使用，构建在 VexFlow 之上，自 2016 年起由我们在维也纳维护。本页上的乐谱就是实时运行的 OSMD：缩放和盲文转换都免费，点击播放则能听到 OSMD Extended，即赞助者获得的版本。",
  "ctaStart": "开始使用",
  "ctaDemos": "查看演示",
  "caption": "穆齐奥·克莱门蒂，C 大调小奏鸣曲，作品 36 第 1 号，第一乐章。",
  "hero": {
    "version": "版本 {version}，发布于 {date}",
    "star": "在 GitHub 上加星标",
    "stars": { "other": "{count} 个星标" }
  },
  "stats": {
    "npm": "npm 下载量（最近 30 天）",
    "stars": "GitHub 星标",
    "contributors": "贡献者",
    "sponsors": "GitHub 赞助者",
    "version": "当前版本",
    "released": "发布于 {date}"
  },
  "trusted": {
    "h2": "他们信赖 OSMD",
    "own": "我们自己的项目"
  },
  "start": {
    "kicker": "开始使用",
    "h2": "七行代码，渲染你的第一份乐谱。",
    "text": "从 npm 安装，给 OSMD 一个容器和一个 MusicXML 文件，然后渲染。它适用于 React、Vue、Angular、Svelte，也可以不用任何框架，并自带 TypeScript 类型。",
    "guide": "阅读指南",
    "api": "API 参考",
    "terminal": "终端"
  },
  "free": {
    "kicker": "免费开源",
    "h2": "十年积累的制谱疑难处理，免费给你用。",
    "text": "以下内容都在 npm 包中，采用 BSD-3 许可。每张卡片都链接到一个你今天就能看到它运行的地方。",
    "items": {
      "render": {
        "title": "MusicXML 转乐谱",
        "text": "加载 .musicxml 或压缩的 .mxl，得到能随可用宽度重新排版的 SVG。可在浏览器中运行，也可在 Node.js 中无头渲染，用于预览和打印。",
        "link": "本页顶部的乐谱"
      },
      "braille": {
        "title": "盲文乐谱",
        "text": "把同一个文件转换成盲文乐谱，供盲人和视障读者使用。公开版 OSMD 从 2.1.1 版起就支持。",
        "link": "点击上方乐谱上的盲文按钮"
      },
      "transpose": {
        "title": "按音程移调",
        "text": "按半音移调，或按音程移调，让拼写跟随新调：下移一个全音时，C 大调中的升 A 会变成升 G，而不是降 A。",
        "link": "在公开演示中试试"
      },
      "pedals": {
        "title": "踏板记号",
        "text": "Ped. 记号、踏板线以及两者组合，跨行连续绘制，并避开谱表下方的符杠。",
        "link": "在公开演示中选择“OSMD Function Test - Pedals”"
      },
      "wavy": {
        "title": "波浪线",
        "text": "颤音线从主音开始，而不是从它前面的装饰音开始，并跨行继续延伸。",
        "link": "在公开演示中选择“OSMD Function Test - Ornaments”"
      },
      "cursor": {
        "title": "光标与颜色",
        "text": "逐个音符地浏览乐谱，并通过代码或文件为音符、符干和符头着色。",
        "link": "公开演示中“Cursor controls”下的 Show 和 Next"
      }
    }
  },
  "sponsor": {
    "kicker": "面向赞助者",
    "h2": "赞助者让 OSMD 持续发展，也能得到更多。",
    "text": "OSMD 之所以免费，是因为有公司和开发者赞助它。赞助者可以获得 OSMD Extended，即包含以下功能的版本，以及编写代码的团队提供的支持。公司可以购买公司许可，按年计费，并开具发票。",
    "cta": "赞助等级与公司许可",
    "items": {
      "playback": {
        "title": "播放",
        "text": "播放、暂停、速度、节拍器、循环，以及可为每个声部单独调节音量的混音器，光标随音乐移动。点击上方的播放即可试听。"
      },
      "export": {
        "title": "音频导出",
        "text": "在浏览器中将乐谱导出为 WAV 或 MP3，使用与播放器相同的音色。"
      },
      "jianpu": {
        "title": "简谱",
        "text": "面向中国及亚洲各地读者的数字记谱法，在 OSMD Extended 的独立版本中提供。"
      },
      "annotations": {
        "title": "批注（抢先体验）",
        "text": "在乐谱上添加评论和符号，按图层保存为文件并重新加载。版面变化时，每条批注都会留在它所在的拍上。"
      },
      "native": {
        "title": "OSMD Native",
        "text": "在 React Native、iOS（Swift）和 Android（Kotlin）应用中使用 OSMD。"
      }
    }
  },
  "showcase": {
    "kicker": "用 OSMD 打造",
    "h2": "大家用它做了什么。",
    "all": "所有项目",
    "noteBefore": "用 OSMD 做了项目？",
    "noteLink": "通过 pull request 添加",
    "noteAfter": "：我们会审核、测试，并在上线前给你建议。"
  },
  "wall": {
    "kicker": "赞助者",
    "h2": "让 OSMD 持续发展的赞助者。",
    "label": "带 Logo 的赞助者",
    "link": "全部赞助者"
  },
  "custom": {
    "kicker": "定制开发",
    "h2": "需要 OSMD 做得更多？OSMD 由我们维护。",
    "text": "我们清楚 OSMD 的边界在哪里，也知道如何拓展它。企业委托我们开发定制功能、集成、性能优化、移动应用、播放功能，以及根据乐谱检查演奏的练习反馈。",
    "cta": "介绍你的项目"
  },
  "community": {
    "kicker": "社区",
    "h2": "提问、解答，以及接下来的计划。",
    "discord": {
      "title": "Discord",
      "text": "向团队和其他开发者提问，分享你的作品，第一时间了解新版本。"
    },
    "github": {
      "title": "GitHub",
      "text": "报告渲染有误的乐谱，阅读代码，提交 pull request。"
    },
    "contribute": {
      "title": "参与贡献",
      "text": "把你的项目加入项目展示，翻译本网站，或者解决一个 issue。"
    },
    "updates": {
      "h3": "最新动态",
      "all": "全部文章"
    }
  },
  "compare": {
    "kicker": "对比",
    "h2": "OSMD、VexFlow、Verovio、alphaTab、abcjs。",
    "link": "查看带来源的完整对比",
    "text": "有五个开源库可以在浏览器中绘制乐谱，各自面向不同的任务。这里列出最大的差异；完整对比中的每一项都链接到该项目自己的文档。",
    "caption": "OSMD 与 VexFlow、Verovio、alphaTab 和 abcjs 的对比（简版）",
    "rows": {
      "input": "读取 MusicXML",
      "layout": "从文件自动排版整份乐谱",
      "playback": "带光标的音频播放",
      "braille": "盲文乐谱",
      "license": "许可证"
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'ffa6ccd109fb';
