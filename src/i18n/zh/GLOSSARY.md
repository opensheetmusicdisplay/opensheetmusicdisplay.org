# Chinese (zh) glossary additions

Terms the shared glossary in `src/i18n/README.md` leaves open, as chosen for the zh pages. One line
each: English, chosen, rejected, why. Wave 1 terms (sponsor page, custom development, community,
showcase) are in the wave 1 check sheet; the ones a later worker most needs are repeated here.

## Repeated from wave 1

- sponsors' repository: 赞助者仓库 (not 赞助者代码库): 仓库 is what Chinese GitHub users say.
- public OSMD: 公开版 OSMD (not 开源版 OSMD): mirrors "public"; Extended is the other build.
- the sponsors' build: 赞助者版本 (not 赞助版构建): 构建 reads as a CI artefact.
- early access: 抢先体验 (not 早期访问).
- sign up (sponsor form): 登记 / 登记表 (not 注册): 注册 implies creating an account.
- logo: Logo (not 标志, 徽标). home.ts `wall.label` now says Logo too.
- GitHub UI labels (Watch, Add file, Releases, Q&A): kept in English, as GitHub shows them.

## Wave 2

- license (open-source, BSD-3, MIT, the about page's section, the FAQ): 许可证 (not 许可, 授权): 开源许可证 is the standard term; 许可 stays for the company license (公司许可) as in wave 1.
- "under BSD-3": 采用 BSD-3 许可证 / 基于 BSD-3 许可免费使用 (home.ts form) (not 在 BSD-3 下).
- patched VexFlow 1.2.93: 打过补丁的 VexFlow 1.2.93 (not 修改版, never 分叉 next to VexFlow; 分支 next to VexFlow only where the English says "fork" or "branch", as in the FAQ's branch on VexFlow 4).
- "None found" (comparison): 未找到 (not 无, 没有): keeps the hedge, it was searched for and not found.
- closed-source apps OK: 可用于闭源应用 (not 允许闭源): states what the license allows, nothing more.
- keep the notice: 需保留声明 (not 需署名): the BSD/MIT duty is the notice, not attribution in the UI.
- credit (alphaTab's "♪ alphaTab.net"): 署名 (not 版权标识).
- attribution clause: 署名条款.
- render / renderer: 渲染 / 渲染器 (not 呈现).
- lay out / layout (of a score): 排版 (not 布局) for the score; 布局 only for alphaTab's layout modes and a page.
- line, system and page breaks: 换行、换系统、换页 (not 系统换行): 系统 alone for "system" where the text separates it from a line.
- headless: 无头 / 无头运行 / 无头渲染 (not headless in English).
- cursor: 光标 (not 游标).
- timestamp (cursor position): 时间点 in prose, `Timestamp` in code (not 时间戳 in prose, which reads as a Unix time). The FAQ's "timestamps and tempo" for sync is 时间戳: there it is the value you read.
- count-in: 预备拍 (not 前奏拍, 倒数).
- dynamics (playback): 力度 (not 动态).
- loop: 循环 / 循环播放.
- tempo ramp: 速度递增 (not 渐快): the control raises the BPM each repetition, not an accelerando in the score.
- semitones / halftones: 半音 / 半音数.
- transpose by interval: 按音程移调; spelling (of a note): 拼写 (not 写法).
- page sizes portrait / landscape: 纵向 / 横向 (not 竖版 / 横版).
- Endless (page size label): 无限长 (not 无尽); the parameter value stays `Endless`.
- bounding boxes (debug): 边界框 (not 包围盒).
- SystemLine (debug box): 系统小节线; StaffLine: 谱表行 (not 谱线, which is one of the five lines).
- facsimile (Braille format): 仿真（facsimile）; bar-over-bar: 小节对齐（bar-over-bar）: no settled Chinese term, the English stays beside it.
- tablature: 指法谱 (not 六线谱): the rows cover bass, lute, violin and drums too.
- fiddle (abcjs tab): fiddle, beside 小提琴 for violin.
- Jianpu: 简谱, with 数字记谱法 where the English says "numbered notation".
- optical music recognition: 光学乐谱识别 (OMR) (not 乐谱扫描).
- transcription (PlaySheet's audio feature, English says so): 音频转录; nowhere else.
- lead sheet: 主旋律谱（lead sheet） (not 简谱, which is Jianpu).
- backing track: 伴奏音轨.
- flash cards / spaced repetition: 闪卡 / 间隔重复.
- sight reading: 视奏.
- ear training: 练耳.
- Advent: 将临期 (Catholic usage, not 降临节).
- setlist: 歌单.
- coding assistant: 编程助手 (not 代码助手); agent: 智能体; skill (assistant): skill.
- snippet (agents-snippet.md): 说明 / 一段说明 (not 代码片段): it is mostly prose.
- resize observer (as a thing OSMD holds): resize observer (English); the API name ResizeObserver stays.
- effect / cleanup (React, Vue): effect / 清理函数.
- bundler: 打包工具 (not 打包器).
- promise rejected: promise 被拒绝 (not 被驳回).
- maintainer: 维护者.
- Questions developers ask (FAQ title, docs frame): 开发者常问的问题; footer keeps 常见问题.
- How OSMD compares (title and links to /compare/): OSMD 与同类库对比.
- Made by / Listed since (showcase facts): 制作者 / 收录时间.
- "a new home" (404 page, old addresses): 新的归宿.
