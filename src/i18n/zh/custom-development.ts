/**
 * The custom development page in 简体中文 (original: src/i18n/en/custom-development.ts). AI draft,
 * native review pending. The form's option values stay English: the route reads them.
 */
import type en from '../en/custom-development';

export default {
  "seoTitle": "OSMD 团队提供的定制开发",
  "title": "定制开发",
  "description": "OpenSheetMusicDisplay 的维护团队为你开发 OSMD 目前还做不到的：记谱功能、集成、速度、移动应用、播放功能和练习反馈。",
  "kicker": "定制开发",
  "h1": "OSMD 由我们维护。委托我们开发它目前还做不到的事。",
  "lead": "联系我们的公司大多已经在用 OSMD，并且碰到了瓶颈：一个记谱上的边界情况、一份渲染太慢的乐谱、一个还没有人做过的功能。我们是维也纳的 {company}，自 2016 年起就是 OSMD 背后的团队，基于 OSMD 做开发就是我们的日常工作。",
  "cta": "介绍你的项目",
  "offers": {
    "h2": "我们为企业开发什么",
    "items": [
      {
        "title": "OSMD 缺少的功能",
        "text": "你的产品需要的某个记谱元素、某条排版规则、某种导出。我们直接在 OSMD 自己的代码中实现；如果它对所有人都有用，就会并入 OSMD 本身，这样你就不必维护一份打了补丁的副本。"
      },
      {
        "title": "集成",
        "text": "把 OSMD 放进你的 React、Vue 或 Angular 应用、Web Component，或者放在服务器上，用 Node.js 在没有浏览器的情况下渲染图片。我们根据你的数据、你的布局和你的用户所用的设备进行适配。"
      },
      {
        "title": "性能",
        "text": "我们用你真实的乐谱做性能分析，修复慢的地方。公开版 OSMD 最近的一项修复：在 Firefox 中隐藏再显示一份测试乐谱的全部 2945 个音符，耗时从 5.2 秒降到 10 毫秒（{link}）。"
      },
      {
        "title": "移动应用",
        "text": "以乐谱为核心的 iOS 和 Android 应用。我们从 2015 年起就发布自己的应用；OSMD Native 是赞助者版本的一部分，把 OSMD 带到 React Native、iOS 和 Android 项目中。"
      },
      {
        "title": "播放",
        "text": "OSMD Extended（赞助者版本）中的音频播放器在播放乐谱时让光标跟随，并能导出 WAV 和 MP3。我们按你的音色和界面对它进行调整。"
      },
      {
        "title": "练习反馈",
        "text": "一款在有人演奏时聆听，并对照其面前的乐谱检查每个音的音高和节奏的应用。它把演奏与已有的 MusicXML 进行比较，不会根据音频写出乐谱。"
      }
    ],
    "linkLabel": "pull request #1879"
  },
  "cases": {
    "h2": "我们做过的四个项目",
    "intro": "下面是我们为四家客户开发的内容。",
    "factsLabel": "数据一览",
    "items": [
      {
        "label": "为数字乐谱服务商 OKTAV",
        "title": "钢琴曲库的初学者版本，由 AI 智能体编写",
        "text": "这家服务商希望为它的钢琴作品提供更简单的版本，而不必逐首手工改编。我们开发了一个 AI 智能体，它读取 MusicXML 乐谱，逐小节写出一个更简单的版本：旋律保留，和声遵循原作，并且遵守该服务对初学者曲目的规则，例如选用升降号少的调、不用连音符、每只手同时最多三个音。编辑可以在运行过程中介入。OSMD 把原版和简化版并排显示，并可以播放两者。",
        "facts": ["智能体使用的 36 个 MusicXML 工具", "每个结果导出前都要通过的 11 项检查", "228 个自动化测试"]
      },
      {
        "label": "为音乐教育应用 MyGroove",
        "title": "针对学生演奏的反馈，覆盖六种乐器",
        "text": "学生跟着乐谱演奏，应用会告诉他们哪些音演奏对了。从 2022 年起，我们一直在开发它背后的识别技术：它聆听键盘、鼓、贝斯、吉他、人声和打击乐，并把听到的内容与乐谱逐音比较。针对鼓、打击乐和吉他，我们训练了自己的模型；2025 年又加入了 flam（鼓的装饰音击法）。",
        "facts": ["6 种乐器", "始于 2022 年", "鼓、打击乐和吉他使用我们自己训练的模型"]
      },
      {
        "label": "为香港音乐公司 Parsons Music",
        "title": "从同一份 MusicXML 得到简谱",
        "text": "客户需要简谱（数字记谱），而且要来自同一批为他们提供五线谱的 MusicXML 文件。我们把它做进了 OSMD：用数字表示音级，用圆点表示八度，用减时线（下划线）表示八分和十六分音符，调号写作“1 = C”，奏法记号标在数字上方，并通过赞助者版本的音频播放器播放。它是 OSMD Extended 的一部分，所以每位赞助者也都有。",
        "facts": ["2024 年起包含在 OSMD Extended 中", "34 份用于检验其制谱的测试乐谱"]
      },
      {
        "label": "为管乐团数字乐谱服务商 MARSCHPAT",
        "title": "墨水屏阅读器上的管乐分谱",
        "text": "MARSCHPAT 管理乐团的乐谱，并把每位乐手的分谱显示在墨水屏阅读器、平板或手机上。2020 年，我们为它开发了渲染：针对管乐优化的排版，以及把 MusicXML 渲染成最终图片的功能，适用于各种尺寸的墨水屏阅读器以及手机和平板，每份分谱都按显示它的屏幕调整。我们还针对管乐调整了播放，包括演奏法和音色，让指挥和乐手在准备时就能听到作品。"
      }
    ]
  },
  "process": {
    "h2": "项目如何进行",
    "steps": [
      {
        "title": "你联系我们",
        "text": "写几行就够了：你在做什么、OSMD 哪里不够用、你的时间安排。我们会在两个工作日内回复。"
      },
      {
        "title": "与开发者通话",
        "text": "和你交谈的是编写 OSMD 的人，而不是销售团队。我们会一起看你的乐谱和代码。"
      },
      {
        "title": "书面的范围和估算",
        "text": "分成若干步骤，每一步都有自己的成果，你可以在任何一步之后停下来。"
      }
    ]
  },
  "form": {
    "h2": "介绍你的项目",
    "promise": "我们会在两个工作日内通过邮件回复。",
    "orEmail": "更喜欢用邮件？请写信至 {email}。",
    "closed": "表单尚未开放。在此之前，请写信至 {email}：我们会在两个工作日内回复。",
    "noscript": "此表单需要 JavaScript 来进行垃圾信息检查。如果不使用 JavaScript，请写信至 {email}。",
    "required": "除标明“可选”的字段外，所有字段均为必填。",
    "firstName": "名",
    "lastName": "姓",
    "email": "邮箱",
    "confirmEmail": "再次输入邮箱",
    "message": "你想开发什么？",
    "messageHint": "你的产品是做什么的、OSMD 哪里不够用、一份能说明问题的乐谱（给链接也可以）。最多 5000 个字符。",
    "optional": "（可选）",
    "choose": "请选择",
    "projectType": "项目类型",
    "projectTypes": [
      { "value": "feature", "label": "OSMD 缺少的功能" },
      { "value": "integration", "label": "集成到我们的产品中" },
      { "value": "performance", "label": "性能" },
      { "value": "mobile", "label": "移动应用" },
      { "value": "playback", "label": "播放或音频导出" },
      { "value": "practice", "label": "练习反馈" },
      { "value": "other", "label": "其他" }
    ],
    "timeline": "时间安排",
    "timelines": [
      { "value": "asap", "label": "尽快" },
      { "value": "quarter", "label": "三个月内" },
      { "value": "later", "label": "以后" },
      { "value": "unsure", "label": "尚未确定" }
    ],
    "spamCheck": "垃圾信息检查（Cloudflare Turnstile）",
    "spamCheckFailed": "垃圾信息检查无法启动，因此无法发送此表单。这可能是内容拦截器造成的：请允许 challenges.cloudflare.com 并重新加载页面，或写信至 {email}。",
    "send": "发送",
    "sendWaits": "上方的垃圾信息检查显示勾号后，才能发送。",
    "privacy": "你发送的内容我们只用于回复你。详见{link}。",
    "privacyLink": "隐私政策",
    "restored": "你填写的内容仍保留在表单中。",
    "errors": {
      "turnstile": "未发送任何内容：垃圾信息检查尚未完成。请等它显示勾号，再点击发送。",
      "1": "未发送任何内容：可能是必填字段为空、邮箱地址看起来不完整、消息超过 5000 个字符，或垃圾信息检查未通过。请检查表单后重新发送。",
      "mismatch": "未发送任何内容：两次输入的邮箱地址不一致。请检查后重新发送。",
      "rate": "未发送任何内容：最近十分钟内我们已从你的网络连接收到五条消息。请十分钟后再试，或写信至 {email}。"
    }
  },
  "sent": {
    "title": "你的消息已发送",
    "description": "感谢你介绍你的项目。我们会在两个工作日内通过邮件回复。",
    "h1": "谢谢，我们已收到你的消息。",
    "text": "我们会在两个工作日内通过邮件回复。在此期间，可以看看{link}。",
    "link": "其他人用 OSMD 做了什么"
  },
  "hireUs": {
    "h2": "需要 OSMD 做得更多？OSMD 由我们维护。",
    "text": "我们是 OSMD 背后的团队。企业委托我们开发 OSMD 缺少的功能，以及集成、移动应用和练习反馈。",
    "cta": "告诉我们你的需求"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '0448874283b7';
