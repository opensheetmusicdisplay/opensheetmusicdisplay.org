/** The sponsor sign-up in 한국어 (original: src/i18n/en/sponsor-sign-up.ts). AI draft, native review pending. */
import type en from '../en/sponsor-sign-up';

export default {
  "title": "후원자 등록",
  "seoTitle": "GitHub 후원자 등록",
  "description": "GitHub에서 OSMD를 후원하고 계신가요? GitHub 이름, Discord 이름, 이메일을 남겨 주시면 후원자 저장소와 Discord의 후원자 채널에 추가해 드립니다.",
  "kicker": "후원자",
  "h1": "OSMD를 후원해 주셔서 감사합니다.",
  "lead": "GitHub와 Discord에서 쓰는 이름을 알려 주시면, OSMD Extended가 있는 후원자 저장소와 후원자 채널에 추가해 드립니다. GitHub에서는 저희가 후원자에게 메시지를 보낼 수 없으므로, 이메일로 연락드립니다.",
  "notYet": "아직 후원자가 아니신가요? {sponsorLink}. 그다음 {githubSponsors}에서 후원하고 이곳으로 돌아오세요.",
  "sponsor": "후원자가 받는 것을 확인하세요",
  "githubSponsors": "GitHub Sponsors",
  "h2": "등록하기",
  "closed": "양식은 아직 열리지 않았습니다. 열리기 전까지는 GitHub 이름, Discord 이름(있다면), 저희가 연락할 이메일 주소를 적어 {email} 주소로 보내 주세요.",
  "errors": {
    "turnstile": "스팸 확인을 통과하지 못했습니다. 다시 시도해 주세요. 계속 실패하면 저희에게 메일을 보내 주세요.",
    "github": "GitHub 이름을 입력해 주세요: 영문자, 숫자, 하나씩 떨어진 하이픈으로 최대 39자입니다.",
    "email": "저희가 메일을 보낼 수 있는 이메일 주소를 입력해 주세요.",
    "discord": "Discord에서 허용하는 길이보다 긴 Discord 이름입니다. 확인하시거나 칸을 비워 두세요.",
    "rate": "최근 몇 분 동안 같은 네트워크에서 등록이 너무 많았습니다. 10분 기다린 뒤 다시 시도해 주세요."
  },
  "legend": "후원자 정보",
  "github": "GitHub 이름",
  "githubHelp": "개인 계정을 적어 주세요. 이 계정을 저장소에 초대합니다. 조직이 후원하는 경우에는 코드를 사용하는 사람의 계정을 적어 주세요.",
  "discord": "Discord 이름",
  "optional": "(선택)",
  "discordHelp": "후원자 채널용입니다. 아직 저희 Discord에 없으신가요? {discordLink}. 또는 이 칸을 비워 두세요.",
  "discordLink": "참여하세요",
  "email": "이메일",
  "honeypot": "이 칸은 비워 두세요",
  "submit": "등록하기",
  "privacyNote": "이 정보는 접근 권한을 관리하기 위해 저장하며, 저희 지원 메일함으로 보냅니다. {privacy}",
  "privacy": "개인정보 처리방침",
  "sent": {
    "title": "등록 접수 완료",
    "description": "OSMD 후원자로 등록해 주셔서 감사합니다. 후원자 저장소와 Discord의 후원자 채널에 추가해 드립니다.",
    "h1": "감사합니다. 등록을 받았습니다.",
    "text": "저희 중 한 명이 후원 내역을 확인하고 GitHub의 후원자 저장소와 Discord의 후원자 채널에 추가해 드립니다. 메일함에서 GitHub의 초대 메일을 확인해 주세요. 그동안 궁금한 점은 {email} 주소로 보내 주세요."
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '527e3dfd692c';
