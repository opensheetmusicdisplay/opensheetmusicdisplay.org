/** The about page in 简体中文 (original: src/i18n/en/about.ts). AI draft, native review pending. */
import type en from '../en/about';

export default {
  "title": "关于我们",
  "seoTitle": "关于 OSMD：团队、历史、许可证",
  "description": "谁在开发 OpenSheetMusicDisplay：维也纳的 PhonicScore，自 2012 年起开发乐谱软件，自 2016 年起开发 OSMD。团队、netidee 资助、许可证和联系方式。",
  "kicker": "关于我们",
  "h1": "我们在维也纳开发 OSMD。",
  "lead": "OpenSheetMusicDisplay 由 PhonicScore GmbH 开发，这是一家小型音乐软件公司。我们在 2012 年做出了第一个乐谱阅读器，并在 2016 年启动了 OSMD，好让下一个开发乐谱应用的人不必从零编写 MusicXML 渲染器。",
  "toc": {
    "label": "本页内容",
    "team": "团队",
    "history": "历史",
    "netidee": "netidee",
    "licenses": "许可证",
    "contact": "联系方式"
  },
  "team": {
    "h2": "谁在开发它",
    "text": "我们的总部在维也纳，PhonicScore 的团队成员分布在奥地利、印度和美国。你最可能打交道的是我们中的这四位：",
    "people": {
      "simon": {
        "name": "Simon Schmid",
        "role": "首席开发者，负责开发者支持，OSMD 的大部分提交都出自他手。"
      },
      "thomas": {
        "name": "Thomas Buchstätter",
        "role": "PhonicScore 的 CEO。想赞助 OSMD 或委托定制开发，就找他。"
      },
      "paul": {
        "name": "Paul Deny",
        "role": "开发 OSMD Native：适用于 React Native、iOS（Swift）和 Android（Kotlin 和 Compose）的库，属于赞助者获得的内容。"
      },
      "justin": {
        "name": "Justin Litten",
        "role": "负责 OSMD 即将推出的聆听功能：它听你演奏，并与你已有的乐谱进行比较。"
      }
    },
    "github": "GitHub 个人主页",
    "contributors": "以及所有在 GitHub 上贡献过代码的人：目前共 {contributors} 位。",
    "contributorsLink": "查看所有贡献者"
  },
  "history": {
    "h2": "历史",
    "items": [
      { "year": "2012", "text": "PhonicScore 在维也纳成立，并做出了第一个乐谱阅读器。" },
      { "year": "2016", "text": "我们在 GitHub 上启动 OpenSheetMusicDisplay，获得 netidee 的资助。Matthias Uiberacker 设计了它的架构。它用 VexFlow 绘制音符；OSMD 至今随附的仍是打过补丁的 VexFlow 1.2.93。" },
      { "year": "2019", "text": "netidee 资助 OSMD 音频播放器：带有随音乐移动的光标的播放功能。" },
      { "year": "2020", "text": "OSMD 于 12 月加入 GitHub Sponsors。赞助者可以抢先体验音频播放器。" },
      { "year": "2021", "text": "OSMD for WordPress 在 WordPress.org 上线：无需编写代码，就能在 WordPress 页面中显示乐谱。" },
      { "year": "2025", "text": "netidee 资助 OSMD Braille，让盲人和视障音乐人也能读到浏览器中的乐谱。" },
      { "year": "2026", "text": "7 月，盲文乐谱输出进入公开版 OSMD，和库的其他部分一样，基于 BSD-3 许可免费使用。" }
    ]
  },
  "netidee": {
    "h2": "netidee 的资助",
    "text": "netidee 是奥地利互联网基金会的资助计划，资助那些加强奥地利开放互联网的项目。它资助了 2016 年 OSMD 的启动、2019 年征集中的音频播放器，以及 2025 年征集中的 OSMD Braille。没有最初那笔资助，OSMD 今天会是一个小得多的项目。",
    "post": "我们关于 OSMD Braille 资助的文章",
    "audioPlayer": "netidee 上的音频播放器项目（德语）",
    "braille": "netidee 上的 OSMD Braille 项目（德语）"
  },
  "licenses": {
    "h2": "许可证",
    "lead": "简而言之：OSMD 可免费用于任何用途，包括商业用途和闭源用途。OSMD Extended，即赞助者版本，不是开源软件。详情如下：",
    "osmd": {
      "h3": "OpenSheetMusicDisplay：BSD-3-Clause",
      "text": "版权归 PhonicScore 所有。你可以在任何产品中使用、修改和发布 OSMD。请随源代码保留版权声明和许可证文本，在你分发的二进制文件的文档中复述它们，并且未经我们事先同意，不得使用我们的名称来推广你的产品。",
      "link": "许可证文件"
    },
    "vexflow": {
      "h3": "VexFlow：MIT",
      "text": "OSMD 用打过补丁的 VexFlow 1.2.93 绘制音符。VexFlow 采用 MIT 许可证；我们的补丁在 OSMD 仓库中。",
      "link": "VexFlow 的许可证",
      "patches": "我们的补丁"
    },
    "extended": {
      "h3": "OSMD Extended：面向赞助者",
      "text": "OSMD Extended 是公开版 OSMD 加上 PhonicScore 为赞助者开发的附加功能，例如音频播放器。它不是开源软件。赞助者依照赞助者仓库中许可证文件的条款使用它，其源代码不得转交他人。在商业产品中发布 OSMD Extended 的条款需要与我们商定：请写信至 support@opensheetmusicdisplay.org。来自公开版 OSMD 的部分仍采用 BSD-3 许可。本网站上的实时乐谱运行的就是这个版本。",
      "link": "赞助者能获得什么"
    },
    "sounds": {
      "h3": "乐器音色",
      "text": "实时乐谱的采样来自 Benjamin Gleitzman 的 midi-js-soundfonts：钢琴和节拍器来自 Musyng Kite（CC BY-SA 3.0），打击乐来自 Frank Wen 的 FluidR3_GM（CC BY 3.0）。",
      "link": "音色文件的来源和许可证"
    },
    "fonts": {
      "h3": "字体",
      "text": "标题使用 Poppins，正文使用 Inter，代码使用 Anonymous Pro，均采用 SIL Open Font License 1.1，并由本网站自行提供。",
      "link": "SIL Open Font License"
    },
    "sponsorAccess": "作为赞助者，想获得 OSMD Extended 的访问权限？它通过 GitHub 提供：",
    "sponsorAccessLink": "赞助如何运作"
  },
  "contact": {
    "h2": "联系方式",
    "items": {
      "usage": { "label": "关于使用 OSMD 的问题", "text": "在 Discord 或 GitHub Discussions 上提问，这样下一个人也能找到答案。" },
      "bug": { "label": "渲染有误的乐谱", "text": "提交一个 GitHub issue，并附上 MusicXML 文件。" },
      "business": { "label": "赞助、许可、定制开发、媒体", "text": "写信给我们，或者使用定制开发的表单。" }
    },
    "discord": "Discord",
    "discussions": "GitHub Discussions",
    "issues": "提交 issue",
    "form": "定制开发表单",
    "company": "PhonicScore GmbH，维也纳。",
    "imprint": "公司信息见法律声明"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'e1b4c65906e6';
