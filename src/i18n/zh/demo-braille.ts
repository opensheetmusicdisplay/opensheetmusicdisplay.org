/** The Music Braille demo in 简体中文 (original: src/i18n/en/demo-braille.ts). AI draft, native review pending. */
import type en from '../en/demo-braille';

export default {
  "title": "盲文乐谱演示",
  "seoTitle": "盲文乐谱演示：MusicXML 转盲文",
  "description": "把任意 MusicXML 文件显示为盲文乐谱，上方是印刷乐谱，并附一张解释每个盲文符号的表格。在公开版 OpenSheetMusicDisplay 中免费提供。",
  "heading": "盲文乐谱演示",
  "demoLabel": "盲文乐谱演示",
  "intro": [
    "把任意 MusicXML 文件显示为盲文乐谱，位于印刷乐谱下方，并附一张用文字解释每个盲文符号的表格。在公开版 OSMD 中免费提供。"
  ],
  "notes": [
    "盲文选项位于演示设置中的<em>盲文乐谱</em>下：显示或隐藏印刷乐谱、盲文歌词、仿真模式、用于键盘音乐的小节对齐格式、带乐器缩写的合奏乐谱。",
    "用<em>打开文件…</em>加载你自己的 MusicXML。",
    "<a href=\"{guide}\">盲文乐谱用户指南</a>解释了各种格式以及它们适合谁。"
  ]
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '4f121988b3c3';
