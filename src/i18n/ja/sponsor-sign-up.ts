/** The sponsor sign-up in 日本語 (original: src/i18n/en/sponsor-sign-up.ts). AI draft, native review pending. */
import type en from '../en/sponsor-sign-up';

export default {
  "title": "スポンサー登録",
  "seoTitle": "GitHubスポンサーの登録",
  "description": "GitHubでOSMDのスポンサーになりましたか？　GitHubの名前、Discordの名前、メールアドレスを入力すると、スポンサー向けリポジトリとDiscordのスポンサーチャンネルに追加します。",
  "kicker": "スポンサー",
  "h1": "OSMDのスポンサーになっていただき、ありがとうございます。",
  "lead": "GitHubとDiscordでのお名前を教えてください。OSMD Extendedのあるスポンサー向けリポジトリと、スポンサーチャンネルに追加します。GitHubではスポンサーにメッセージを送れないため、ご連絡はメールでお送りします。",
  "notYet": "まだスポンサーではありませんか？　{sponsorLink}。そのうえで{githubSponsors}でスポンサーになり、このページに戻ってきてください。",
  "sponsor": "スポンサーが受けられるものを見る",
  "githubSponsors": "GitHub Sponsors",
  "h2": "登録",
  "closed": "フォームはまだ公開していません。それまでは、GitHubの名前、Discordの名前（お持ちの場合）、連絡に使うメールアドレスを書いて、{email}までお送りください。",
  "errors": {
    "turnstile": "スパム対策のチェックを通過できませんでした。もう一度お試しください。何度やってもうまくいかない場合は、私たちにご連絡ください。",
    "github": "GitHubの名前を入力してください：英字、数字、単独のハイフンで、39文字以内です。",
    "email": "連絡のつくメールアドレスを入力してください。",
    "discord": "このDiscordの名前は、Discordで使える長さを超えています。確認するか、空欄のままにしてください。",
    "rate": "直近数分間に、お使いのネットワークからの登録が多すぎます。10分待ってから、もう一度お試しください。"
  },
  "legend": "スポンサー情報",
  "github": "GitHubの名前",
  "githubHelp": "個人のアカウントを入力してください。そのアカウントをリポジトリに招待します。組織でスポンサーになっている場合は、コードを使う人のアカウントを入力してください。",
  "discord": "Discordの名前",
  "optional": "（任意）",
  "discordHelp": "スポンサーチャンネル用です。まだ私たちのDiscordに参加していませんか？　{discordLink}か、空欄のままにしてください。",
  "discordLink": "参加する",
  "email": "メールアドレス",
  "honeypot": "この欄は空欄のままにしてください",
  "submit": "登録する",
  "privacyNote": "入力いただいた情報は、アクセスの管理のために保存し、私たちのサポート用の受信箱にメールで送ります。{privacy}",
  "privacy": "プライバシーポリシー",
  "sent": {
    "title": "登録を受け付けました",
    "description": "OSMDのスポンサー登録、ありがとうございます。スポンサー向けリポジトリと、Discordのスポンサーチャンネルに追加します。",
    "h1": "ありがとうございます。登録を受け付けました。",
    "text": "担当者がスポンサーシップを確認し、GitHubのスポンサー向けリポジトリとDiscordのスポンサーチャンネルに追加します。GitHubからの招待メールが届くので、ご確認ください。それまでのご質問は{email}までどうぞ。"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '527e3dfd692c';
