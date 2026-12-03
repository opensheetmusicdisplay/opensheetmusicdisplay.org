/** The sponsor sign-up in 简体中文 (original: src/i18n/en/sponsor-sign-up.ts). AI draft, native review pending. */
import type en from '../en/sponsor-sign-up';

export default {
  "title": "赞助者登记",
  "seoTitle": "GitHub 赞助者登记",
  "description": "在 GitHub 上赞助 OSMD？留下你的 GitHub 用户名、Discord 用户名和邮箱，我们会把你加入赞助者仓库和 Discord 上的赞助者频道。",
  "kicker": "赞助者",
  "h1": "感谢你赞助 OSMD。",
  "lead": "告诉我们你在 GitHub 和 Discord 上的用户名，我们会把你加入包含 OSMD Extended 的赞助者仓库，以及赞助者频道。GitHub 不允许我们给赞助者发消息，所以我们要通过你的邮箱联系你。",
  "notYet": "还不是赞助者？{sponsorLink}，然后在 {githubSponsors} 上赞助，再回到这里。",
  "sponsor": "看看赞助者能获得什么",
  "githubSponsors": "GitHub Sponsors",
  "h2": "登记",
  "closed": "表单尚未开放。在开放之前，请写信至 {email}，告诉我们你的 GitHub 用户名、你的 Discord 用户名（如果有），以及我们应该使用的邮箱。",
  "errors": {
    "turnstile": "垃圾信息检查没有通过。请再试一次；如果一直失败，请写信给我们。",
    "github": "请填写 GitHub 用户名：字母、数字和单个连字符，最多 39 个字符。",
    "email": "请填写一个我们可以写信联系的邮箱地址。",
    "discord": "这个 Discord 用户名超出了 Discord 允许的长度。请检查一下，或者留空。",
    "rate": "最近几分钟内来自你所在网络的登记过多。请等待十分钟后再试。"
  },
  "legend": "你的赞助者信息",
  "github": "GitHub 用户名",
  "githubHelp": "你的个人账号：我们会邀请它加入仓库。如果是你的组织在赞助，请填写使用代码的那个人的账号。",
  "discord": "Discord 用户名",
  "optional": "（可选）",
  "discordHelp": "用于赞助者频道。还没有加入我们的 Discord？{discordLink}，或者留空。",
  "discordLink": "立即加入",
  "email": "电子邮箱",
  "honeypot": "此项请留空",
  "submit": "登记",
  "privacyNote": "我们保存这些信息，用于管理你的访问权限，并把它们发送到我们的支持邮箱。{privacy}",
  "privacy": "隐私政策",
  "sent": {
    "title": "已收到你的登记",
    "description": "感谢你登记为 OSMD 赞助者。我们会把你加入赞助者仓库和 Discord 上的赞助者频道。",
    "h1": "谢谢，我们已收到你的登记。",
    "text": "我们的一位同事会核实你的赞助，并把你加入 GitHub 上的赞助者仓库和 Discord 上的赞助者频道。请留意邮箱中来自 GitHub 的邀请。在此期间如有问题：{email}。"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '527e3dfd692c';
