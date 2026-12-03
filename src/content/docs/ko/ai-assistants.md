---
title: OSMD와 코딩 어시스턴트
navTitle: 코딩 어시스턴트
seoTitle: "Claude Code, Cursor, Copilot과 OSMD"
description: Claude Code, Cursor, Copilot 등 코딩 어시스턴트에게 OSMD 3.0 코드 작성법을 알려 주는 프로젝트 AGENTS.md용 스니펫, 그리고 llms.txt와 Context7.
sourceHash: fca77be1bb31
---

# OSMD와 코딩 어시스턴트

코딩 어시스턴트는 학습할 때 읽은 내용으로 OSMD 코드를 쓰는데, 그 내용은 OSMD 1.x와 2.x용입니다: 3.0은 새 버전입니다. 그래서 3.0에 `destroy()`가 있는데도 `dispose()`를 호출하거나, 계산기 없이는 아무 효과가 없는 조옮김을 설정하거나, 공개 OSMD에 없는 재생 API를 찾습니다. 저장소에 몇 킬로바이트만 넣으면 대부분 해결됩니다.

## AGENTS.md용 스니펫

[agents-snippet.md](/agents-snippet.md)에는 프로젝트의 `AGENTS.md`(또는 `CLAUDE.md`, 편집기의 규칙 파일)에 넣을 약 6 KB 분량의 메모가 들어 있습니다: 불러오기와 렌더링, `destroy()`를 쓰는 컴포넌트 패턴, 이 가이드와 [FAQ](/docs/faq/)에 나오는 함정, 문서의 위치, 무엇이 무료이고 무엇이 아닌지. 프로젝트 폴더에서 `curl -sL https://opensheetmusicdisplay.org/agents-snippet.md >> AGENTS.md`로 덧붙이거나, 파일을 열어 필요한 부분만 복사하세요.

그 안의 모든 코드 블록은 저희 CI가 배포된 패키지로 실행하는 샘플 파일이며, 이 가이드에 나오는 것과 같은 파일입니다. 스니펫은 그 파일들로 만들어지므로, OSMD가 새로 릴리스되면 다시 받아 오세요.

왜 저장소 안의 파일일까요: 어시스턴트는 그 파일을 매번 읽지만, 도구나 스킬은 어시스턴트가 떠올릴 때만 호출됩니다. 에이전트가 새 Next.js API를 다루는 [Vercel의 평가](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals)에서 `AGENTS.md`에 넣은 8 KB 문서 색인은 모든 과제를 통과했고, 스킬은 53%를 통과해 문서가 전혀 없을 때와 같았습니다.

## 생성된 코드가 동작하지 않을 때

먼저 다음을 확인하세요. 스니펫에 모두 들어 있습니다.

- `load()`가 끝나기 전에 `render()`를 호출했습니다. `load()`는 비동기입니다.
- 소문자 `osmd.zoom`을 썼거나, 새 `Zoom`을 설정한 뒤 `render()`를 호출하지 않았습니다.
- `osmd.TransposeCalculator` 없이 `osmd.Sheet.Transpose`를 설정했습니다: 아무 일도 일어나지 않습니다.
- 컴포넌트가 `destroy()`를 호출하지 않습니다: 이전 인스턴스가 불러온 악보와 리사이즈 옵저버를 계속 붙들고 있습니다.
- Node.js에서 패키지를 이름 있는 import로 가져왔습니다: CommonJS 빌드이므로 [Node.js에서 렌더링하기](/docs/node/)를 보세요.

## llms.txt와 Context7

[llms.txt](/llms.txt)는 이 사이트의 모든 페이지를 설명과 함께 나열하며, 이 파일을 찾는 어시스턴트를 위한 것입니다. 어시스턴트에 [Context7](https://context7.com/) MCP 서버가 있다면, OSMD는 저장소의 `develop` 브랜치에서 읽어 온 `/opensheetmusicdisplay/opensheetmusicdisplay`로 그곳에 있습니다.

## 무료와 OSMD Extended

스니펫의 모든 내용은 BSD-3 라이선스로 무료인 공개 OSMD에서 동작합니다. 오디오 플레이어, 오디오 내보내기, 숫자보, OSMD Native는 [후원자용 빌드](/sponsor/)인 OSMD Extended이며, 스니펫도 어시스턴트에게 그렇게 알려 줍니다.
