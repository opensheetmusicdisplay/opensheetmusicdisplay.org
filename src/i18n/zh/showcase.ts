/** The showcase index in 简体中文 (original: src/i18n/en/showcase.ts). AI draft, native review pending. */
import type en from '../en/showcase';

export default {
  "title": "用 OSMD 打造",
  "seoTitle": "用 OSMD 打造的应用和网站",
  "description": "用 OpenSheetMusicDisplay（OSMD）显示 MusicXML 乐谱的音乐学习应用、练习工具和其他项目。通过 pull request 添加你的项目。",
  "kicker": "项目展示",
  "h1": "用 OSMD 打造。",
  "lead": "用 OSMD 显示乐谱的应用和网站。每个项目在这里都有自己的页面：介绍它做什么，以及用到了 OSMD 的哪些部分。赞助 OSMD 的项目带有徽章，并排在所属分类的最前面。",
  "categories": {
    "learning": "学习",
    "practice": "练习",
    "publishing": "出版",
    "composition": "作曲",
    "research": "研究",
    "accessibility": "无障碍",
    "tools": "工具"
  },
  "add": {
    "h2": "通过 pull request 添加你的项目。",
    "text": "在本网站的仓库中提交一个 Markdown 文件和一张截图。构建会检查各个字段，我们会试用你的项目并在 pull request 中回复，通常还会附上一两条测试时得到的建议。",
    "steps": [
      "复制本网站仓库中 showcase 文件夹里的模板文件。",
      "填写它，并添加一张能看到 OSMD 乐谱的截图。",
      "提交 pull request。没有 GitHub 账号？写信给我们，我们替你提交。"
    ],
    "cta": "如何提交",
    "repo": "本网站的仓库"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'fe711d334306';
