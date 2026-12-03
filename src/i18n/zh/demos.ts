/** The demos overview in 简体中文 (original: src/i18n/en/demos.ts). AI draft, native review pending. */
import type en from '../en/demos';

export default {
  "title": "演示",
  "seoTitle": "演示：MusicXML 的渲染、播放与盲文",
  "description": "OpenSheetMusicDisplay 的在线演示：公开版的库、带播放和音频导出功能的 OSMD Extended、简谱（数字记谱法），以及盲文乐谱。",
  "kicker": "演示",
  "h1": "安装之前，先试一试。",
  "lead": "每个演示都在你的浏览器中用真实的 MusicXML 运行 OSMD。想不写代码就打开你自己的文件？{tools} 正是为此而做的。",
  "caption": "穆齐奥·克莱门蒂，C 大调小奏鸣曲，作品 36 第 1 号。",
  "listH2": "四个演示",
  "listLead": "<strong>免费</strong>指公开版 OSMD。<strong>OSMD Extended</strong> 是我们的赞助者获得的版本：{sponsor}。",
  "sponsorLink": "如何获得",
  "free": "免费",
  "githubPages": "（GitHub Pages）",
  "extendedLabel": "OSMD Extended：",
  "freeLabel": "免费：",
  "demos": {
    "public": {
      "title": "公开版演示",
      "text": "公开版 OSMD，与 npm 上的版本一致。",
      "free": "示例乐谱或你自己的文件、缩放、页面尺寸、深色模式、光标、移调（也可按音程移调）、PDF 导出、盲文乐谱、调试框。"
    },
    "sponsors": {
      "title": "赞助者演示",
      "text": "在公开版演示的基础上，加上 OSMD Extended 新增的全部功能。这个演示可以听。",
      "extended": "播放，带速度、节拍器、混音器、预备拍、循环和力度；WAV 和 MP3 导出；批注（抢先体验）。",
      "free": "公开版演示中的全部功能。"
    },
    "jianpu": {
      "title": "简谱演示",
      "text": "赞助者演示，外加一个在简谱和五线谱之间切换的开关。",
      "extended": "简谱，可播放。"
    },
    "braille": {
      "title": "盲文乐谱演示",
      "text": "把任意 MusicXML 文件显示为盲文乐谱，并附一张解释每个符号的表格。",
      "free": "盲文乐谱，支持歌词、仿真（facsimile）、小节对齐（bar-over-bar）和合奏格式。"
    }
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'be5805fc05b9';
