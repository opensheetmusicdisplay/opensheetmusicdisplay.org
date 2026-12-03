# Korean glossary additions (ko)

Terms chosen where `src/i18n/README.md`'s glossary is silent. Wave 1's choices (저장소, 후원 등급,
기업 라이선스, 결제 페이지, 해지, 접근 권한, 얼리 액세스, 영업일, 통합, 오선보, 빔, 기둥, "…" straight
quotes) stand; this file adds wave 2. One line each: English, chosen, rejected.

Register: 합니다체 for statements, -세요 / -주세요 for requests, -나요 / -가요 for questions. "We" is
저희; the reader's company is 귀사 only where the English means a company (custom development,
compare questions); otherwise the reader is addressed without a pronoun ("내 파일", "직접").

## Product and project words

- patched VexFlow 1.2.93: 패치한 VexFlow 1.2.93 (rejected: 수정판, 포크; never "fork")
- sponsors' build: 후원자용 빌드 (rejected: 스폰서 빌드)
- public OSMD: 공개 OSMD (rejected: 무료 OSMD: "free" is a separate word)
- sponsors' repository: 후원자 저장소 (as wave 1)
- live score: 실시간 악보 (rejected: 라이브 악보)
- showcase entry page title "built with OSMD": OSMD로 만든 프로젝트 (as the showcase index)
- How it uses OSMD (showcase heading): OSMD 활용 방식 (rejected: OSMD 사용법: reads as a how-to)
- listening (Justin's feature): 듣기 기능 (rejected: 청취, 음성 인식)
- None found (compare cell): 찾지 못함 (rejected: 없음: claims more than the English)
- criterion (table header): 항목 (rejected: 기준: fine, but 항목 is shorter at 320 px)
- maintained by: 관리 주체 (rejected: 유지 관리자)
- closed-source: 비공개 소스 (rejected: 클로즈드 소스)
- keep the notice: 고지 유지 (rejected: 저작권 표시 유지: longer)
- attribution clause: 저작자 표시 조항 (rejected: 귀속 조항)
- scholarly editions: 학술판 (rejected: 학술 에디션)
- early music: 고음악 (rejected: 초기 음악)
- hosted player / service: 호스팅 플레이어 / 서비스 (rejected: 클라우드 플레이어)
- unique users a month: 월간 고유 사용자 수 (rejected: 월간 순 사용자)
- the long answer (link to the FAQ): 자세한 답변 (rejected: 긴 답변: literal)

## Code and docs words

- render (verb): 렌더링하다 (rejected: 그리다, used only where the English says "draw")
- draw: 그리다
- lay out / reflow: 배치하다 / 다시 배치하다 (rejected: 레이아웃하다)
- line, system and page breaks: 줄, 단, 페이지 나눔 (rejected: 줄 바꿈: means a text line break)
- headless: 헤드리스 (rejected: 화면 없는)
- instance: 인스턴스; destroy: 제거하다 (rejected: 파괴하다: literal, odd in Korean docs)
- cleanup (React, Vue): 정리(cleanup) 함수 (the English term once in brackets, then 정리 함수)
- reject / resolve (a promise): 거부되다 / 완료되다 (rejected: 리젝트: transliteration)
- throw: 예외를 던지다
- resize observer: 리사이즈 옵저버 (rejected: 크기 변경 감시자)
- named import / default export: 이름 있는 import / 기본 내보내기
- standalone component (Angular): 독립형(standalone) 컴포넌트
- ahead of time (compile): AOT 컴파일 (rejected: 사전 컴파일: less familiar to Angular users)
- bounding boxes: 경계 상자 (rejected: 바운딩 박스)
- incremental rendering: 점진적 렌더링
- engraving rules (EngravingRules): 사보 규칙 (glossary: engraving = 사보)
- untrusted (files): 신뢰할 수 없는 (rejected: 비신뢰)
- breaking change: 호환성이 깨지는 변경 (rejected: 브레이킹 체인지)
- deprecated: 지원 중단된
- snippet: 스니펫

## Music words

- count-in: 예비 박 (rejected: 카운트인)
- dynamics: 셈여림 (rejected: 다이내믹: loanword, less precise)
- loop (playback): 반복 재생 (as wave 1's home page)
- staff / staves: 보표 (rejected: 오선: the five lines, not the staff as a unit)
- system: 단 (glossary row "across system breaks": 단이 바뀌어도)
- measure: 마디
- clef: 음자리표 (C음자리표, 낮은음자리표)
- whole tone / semitone: 온음 / 반음
- concert pitch: 실음 (rejected: 콘서트 피치)
- slur across staves: 보표를 넘나드는 이음줄
- notehead: 음표 머리 (as wave 1's home page)
- repeats / first and second endings: 도돌이표 / 1번·2번 괄호
- pickup measure: 못갖춘마디
- sight reading: 초견
- lead sheet: 리드 시트; backing track: 반주 트랙
- Music Braille, bar-over-bar: 점자 악보, 마디 대 마디(bar-over-bar) (the format's English name kept once in brackets)
- facsimile mode: 팩시밀리 모드
- staff notation: 오선보 (as wave 1)
- Advent: 대림 시기; songbook: 성가집 (Vivifica, Catholic context)
- OMR / optical music recognition: 광학 악보 인식(OMR)
- audio transcription (PlaySheet's own feature, where the English says so): 오디오 채보(transcription)
- spaced repetition: 간격 반복

## Units and punctuation

- Ranges in tables: 7~13 (rejected: "7 to 13" as 7에서 13: too long in a cell)
- Page sizes: A4 세로 / A4 가로 (portrait / landscape); Endless as a menu item: 무한, as a parameter value: Endless
- Bare page-size and option values stay English (Endless, A4_P, svg, canvas)
