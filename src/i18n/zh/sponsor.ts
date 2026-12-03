/** The sponsor page in 简体中文 (original: src/i18n/en/sponsor.ts). AI draft, native review pending. */
import type en from '../en/sponsor';

export default {
  "seoTitle": "赞助 OSMD，获得 OSMD Extended",
  "description": "赞助者资助 OpenSheetMusicDisplay，并获得 OSMD Extended：播放、音频导出、简谱、批注和 OSMD Native。公司按年购买许可，凭发票付款。",
  "hero": {
    "kicker": "赞助 OSMD",
    "h1": "让 OSMD 继续免费，也获得不免费的那部分。",
    "sponsors": {
      "other": "OSMD 之所以免费，是因为目前有 {count} 位赞助者（公司和开发者）在 GitHub 上赞助它。"
    },
    "lead": "每一笔赞助都用于支持开发。每月 {price_enthusiast} 起，你还能获得 OSMD Extended，也就是播放本页乐谱的那个版本。",
    "ctaSponsor": "在 GitHub 上赞助",
    "ctaLicense": "面向公司的许可",
    "caption": "穆齐奥·克莱门蒂，C 大调小奏鸣曲，作品 36 第 1 号。点击播放，即可听到 OSMD Extended。"
  },
  "features": {
    "kicker": "OSMD Extended",
    "h2": "赞助者能获得什么",
    "intro": "OSMD Extended 就是公开版 OSMD 加上下面这些部分。它来自 GitHub 上的赞助者仓库，为公开版 OSMD 编写的代码无需修改即可在它上面运行。",
    "items": [
      {
        "title": "播放",
        "text": "上方的乐谱就是用它播放的：播放、暂停、速度和节拍器，光标随音乐移动。音色在你点击播放时才加载，不会提前加载。",
        "note": "在上方试试"
      },
      {
        "title": "音频导出（WAV、MP3）",
        "text": "在浏览器中把乐谱的播放导出为 WAV 或 MP3 文件，使用与播放器相同的乐器音色。MP3 编码器只在有人导出时才加载。",
        "note": ""
      },
      {
        "title": "简谱",
        "text": "由同一个 MusicXML 文件渲染出数字记谱，并可播放。它位于赞助者仓库中单独的一个分支上。",
        "note": ""
      },
      {
        "title": "批注",
        "text": "叠加在乐谱上的评论和符号，按图层组织，可保存为 XML 文件并重新加载，并有菜单用来添加和编辑。",
        "note": "抢先体验"
      },
      {
        "title": "OSMD Native",
        "text": "在原生应用中使用 OSMD：适用于 React Native、iOS（Swift）和 Android（Kotlin 和 Compose）的库。",
        "note": ""
      }
    ],
    "free": "在公开版 OSMD 中对所有人免费：踏板记号、波浪线、按音程移调和盲文乐谱（上方乐谱上的盲文按钮）。"
  },
  "tiers": {
    "h2": "赞助等级",
    "note": "按月支付，以美元计，通过 GitHub Sponsors 进行。每个等级都包含前面各等级的内容。信息取自 GitHub（{date}）。",
    "perMonth": "/ 月",
    "cta": "在 GitHub 上选择等级",
    "signupBefore": "已经在赞助了？",
    "signupLink": "在这里登记",
    "signupAfter": "，以便我们把你加入仓库和 Discord 上的赞助者频道。",
    "enthusiast": {
      "name": "Music Enthusiast",
      "forWhom": "个人开发者",
      "perks": [
        "OSMD Extended：播放、音频导出（WAV、MP3）、简谱、批注（抢先体验）和 OSMD Native（React Native、iOS、Android）",
        "GitHub 上的赞助者仓库，你可以在那里提交 issue",
        "Discord 上的赞助者频道",
        "你的名字出现在本网站上（如果你愿意）",
        "一件 OSMD T 恤、贴纸，以及一张来自维也纳的明信片"
      ]
    },
    "generous": {
      "name": "Generous Enthusiast",
      "forWhom": "想多支持一些的开发者",
      "perks": ["你的名字以慷慨支持者的身份出现在本网站上（如果你愿意）"]
    },
    "developer": {
      "name": "Music Developer",
      "forWhom": "用 OSMD 开发产品的小团队",
      "perks": ["Discord 上的开发者聊天频道", "你的 Logo 出现在本网站上，并附链接"]
    },
    "business": {
      "name": "Business / Agency",
      "forWhom": "需要我们的开发者直接提供支持的公司和开发服务商",
      "perks": [
        "每月 1.5 小时由我们的开发者通过视频通话提供的支持",
        "你自己的 Discord 私密支持频道",
        "优先修复你的 bug",
        "本网站上带链接的大尺寸 Logo"
      ]
    },
    "maestro": {
      "name": "Maestro",
      "forWhom": "基于 OSMD 开发产品的公司",
      "perks": ["每月 3 小时视频通话支持（未用完的时长不会转入下月）", "了解 OSMD 的路线图，并对其优先级发表意见"]
    },
    "fund": {
      "name": "Developer Fund",
      "forWhom": "需要 OSMD 随自己一起成长的公司",
      "perks": ["专门用于满足你的项目需求的开发时间", "我们的开发者定期提供一对一支持"]
    }
  },
  "license": {
    "kicker": "面向公司",
    "h2": "OSMD Extended 许可",
    "text": "公司以许可的形式购买 OSMD Extended，按年计费，并开具发票（普通商业发票，不是增值税发票）。你获得的 OSMD Extended 与各赞助等级中包含的相同。",
    "button": "在线结账即将开放",
    "until": "在线结账开放之前，我们会应要求发送发票："
  },
  "wall": {
    "h2": "我们的赞助者",
    "count": {
      "other": "目前有 {count} 位赞助者在 GitHub 上支持 OSMD。"
    },
    "text": "从 Music Developer 等级起，赞助者的 Logo 会带链接显示在本页；从 Business / Agency 等级起，显示大尺寸 Logo。",
    "label": "带 Logo 的赞助者",
    "empty": "Music Developer 等级（每月 {price_developer}）起的赞助者，其带链接的 Logo 会显示在这里。",
    "asOf": "数据取自 GitHub Sponsors（{date}）。"
  },
  "names": {
    "h3": "公开的赞助者",
    "intro": "在 GitHub 上公开赞助 OSMD 的所有赞助者，不分等级，每个名字都链接到其 GitHub 个人主页。"
  },
  "custom": {
    "h2": "赞助等级不够用？",
    "text": "OSMD 还没有的功能，或者需要在某个日期前完成的集成：我们以项目的形式为你开发，范围固定，并提供书面估算。",
    "cta": "定制开发"
  },
  "faq": {
    "h2": "公司常问的问题",
    "items": [
      {
        "q": "赞助者能获得什么？",
        "a": "每月 {price_enthusiast} 起：GitHub 上赞助者仓库中的 OSMD Extended，以及 Discord 上的赞助者频道。更高的等级还包括开发者聊天频道、视频通话支持时长、优先修复你的 bug，以及在本页展示你的 Logo。",
        "link": "",
        "linkText": ""
      },
      {
        "q": "我们可以在自己的产品中发布 OSMD Extended 吗？",
        "a": "赞助让你可以访问赞助者仓库及其中的版本。在商业产品中发布 OSMD Extended 的条款需要与我们商定：请写信至 {email}。",
        "link": "",
        "linkText": ""
      },
      {
        "q": "可以凭发票付款吗？",
        "a": "通过 GitHub Sponsors 赞助时，由 GitHub 向你收费并发送收据。如需发票，请选择公司许可：在其在线结账开放之前，写信至 {email}，我们会给你发送发票。这里的发票是普通的商业发票（invoice），不是中国的增值税发票。",
        "link": "",
        "linkText": ""
      },
      {
        "q": "如何取消？",
        "a": "GitHub 上的赞助可以随时在你的赞助设置中取消。公司许可请写信至 {email}。",
        "link": "",
        "linkText": ""
      },
      {
        "q": "赞助或许可结束后会怎样？",
        "a": "赞助或许可结束时，访问权限也随之结束：包括赞助者仓库、它的更新以及 Discord 上的赞助者频道。在 GitHub 上取消的赞助会保持有效，直到你的下一个账单日，然后结束。",
        "link": "https://docs.github.com/zh/billing/how-tos/pay-third-parties/cancel-sponsorship",
        "linkText": "GitHub 文档：取消赞助"
      },
      {
        "q": "赞助者在哪里报告 bug？",
        "a": "从第一个等级起，在 GitHub 上的赞助者仓库中提交 issue。我们在那里回复。公开版 OSMD 的 bug 请提交到它的公开 issue 跟踪器。",
        "link": "https://github.com/opensheetmusicdisplay/opensheetmusicdisplay/issues",
        "linkText": "公开版 OSMD 的 issue"
      },
      {
        "q": "赞助之后如何获得访问权限？",
        "a": "填写简短的登记表，提供你的 GitHub 用户名、Discord 用户名和一个邮箱地址。我们会把你加入仓库和赞助者频道。",
        "link": "/github-sponsor-sign-up/",
        "linkText": "赞助者登记"
      }
    ]
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '8731b5c35cf2';
