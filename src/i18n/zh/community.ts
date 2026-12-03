/** The community page in 简体中文 (original: src/i18n/en/community.ts). AI draft, native review pending. */
import type en from '../en/community';

export default {
  "title": "社区",
  "seoTitle": "社区：Discord、GitHub、项目展示",
  "description": "用 OpenSheetMusicDisplay 做开发的人在这里交流：在 Discord 提问，在 GitHub 提交 issue 和 pull request，在项目展示中展示完成的项目，还可以翻译本网站。",
  "kicker": "社区",
  "h1": "用 OSMD 做开发的人在这里相聚。",
  "lead": "一个问题、一份渲染有误的乐谱、一个你完成的项目、本网站上一句你能用自己的语言说得更好的话：这里告诉你它们各自该去哪里。",
  "contributors": {
    "other": "已有 {count} 人在 GitHub 上为 OSMD 贡献过代码。"
  },
  "stars": {
    "other": "仓库共有 {count} 个星标。"
  },
  "discord": {
    "h2": "在 Discord 上提问",
    "text": "获得解答最快的途径，回答可能来自我们，也可能来自上周刚解决过同样问题的人。请带上 MusicXML 片段和你渲染时用的选项。赞助者有自己的频道。",
    "cta": "加入 Discord"
  },
  "github": {
    "h2": "在 GitHub 上与我们合作",
    "lead": "这个库、它的 issue 和 pull request 都在同一个公开仓库里。",
    "issues": {
      "title": "报告渲染有误的乐谱",
      "text": "提交一个 issue，附上 MusicXML 文件和截图。一个真实的文件比任何描述都更能说明问题。",
      "cta": "提交 issue"
    },
    "discussions": {
      "title": "公开提问",
      "text": "GitHub Discussions 有用于使用问题的 Q&A 分类，以及用于展示你作品的“Show and tell”分类。那里的回答会一直能被搜索到，方便下一个人。",
      "cta": "前往 Discussions"
    },
    "firstIssue": {
      "title": "动手修复",
      "text": "标记为“good first issue”的 issue 规模小、描述清楚，是熟悉代码的好入口。开始较大的改动之前，请先在 Discord 上问一下，我们好给你指出合适的位置。",
      "cta": "适合新手的 issue"
    }
  },
  "showcase": {
    "h2": "展示你的作品",
    "text": "把你的项目加入项目展示：在一个 pull request 中提交一个 Markdown 文件和一张截图。我们会试用你的项目，并在 pull request 中回复。",
    "cta": "如何提交",
    "browse": "查看项目展示"
  },
  "translate": {
    "h2": "翻译本网站",
    "text": "除英语外，我们正在把本网站翻译成九种语言。这些译文最初是 AI 草稿，每一种都需要母语者检查。如果其中有你的语言，一个修正译文的 pull request 就能帮到每一位说这种语言的读者。文本都是普通的 TypeScript 文件，每种语言一个文件夹，并附有简短的指南和术语表。",
    "cta": "阅读翻译指南"
  },
  "sponsor": {
    "h2": "赞助 OSMD",
    "text": "如果 OSMD 为你的公司节省了时间，赞助可以支付它的维护。赞助者可获得 OSMD Extended，即带有音频播放器的版本。",
    "cta": "赞助 OSMD"
  },
  "newsletter": {
    "h2": "新闻通讯",
    "text": "OSMD 发布新版本或项目展示中有新项目时，我们会发一封邮件给你。订阅表单在每个页面的底部。",
    "cta": "前往订阅表单",
    "more": "获知新版本的其他途径：",
    "watch": "在 GitHub 上：对仓库点击 Watch，选择 Custom，再勾选 Releases。",
    "feed": "在你的订阅阅读器中：版本发布的订阅源。",
    "discord": "在 Discord 上，我们会在那里发布消息。"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '71b5b2c5c5d1';
