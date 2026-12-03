/** The frame of a showcase entry in 简体中文 (original: src/i18n/en/showcase-entry.ts). AI draft, native review pending. */
import type en from '../en/showcase-entry';

export default {
  "title": "{name}：用 OSMD 打造",
  "facts": {
    "maker": "制作者",
    "country": "来自",
    "platforms": "运行平台",
    "uses": "用 OSMD 实现",
    "source": "源代码",
    "added": "收录时间"
  },
  "source": {
    "open": "开源",
    "public": "公开，无许可证",
    "closed": "闭源"
  },
  "platforms": {
    "web": "Web",
    "ios": "iOS",
    "android": "Android",
    "desktop": "桌面",
    "node": "Node.js"
  },
  "uses": {
    "rendering": "渲染",
    "cursor": "光标",
    "coloring": "着色",
    "transposition": "移调",
    "braille": "盲文乐谱",
    "headless": "无头渲染",
    "playback": "播放",
    "jianpu": "简谱",
    "native": "OSMD Native",
    "annotations": "批注"
  },
  "visit": "访问 {name}",
  "outdated": "这是你的项目，并且有内容已过时？{pr}，或写信至 {email}。",
  "pr": "提交 pull request"
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = 'b4d512740b14';
