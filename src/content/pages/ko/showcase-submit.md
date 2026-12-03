---
title: 사례에 프로젝트 추가하기
seoTitle: "OSMD로 만든 프로젝트에 추가하기"
description: pull request 하나로 앱, 사이트, 연구 프로젝트를 OpenSheetMusicDisplay 사례에 올리는 방법, 저희가 확인하는 것, 그리고 받게 되는 것.
sourceHash: f3b1f6b62006
---

# 프로젝트 추가하기

사례는 GitHub에 있는 이 사이트의 저장소에 있습니다. 항목 하나는 Markdown 파일 하나, 스크린샷, 로고로 이루어지며 pull request로 보내 주시면 됩니다. 저희가 읽어 보고, 프로젝트를 직접 써 본 뒤, pull request에서 답변드립니다.

## 필요한 것

- **실제로 공개되어 운영 중인** 프로젝트: 웹사이트, 스토어에 있는 앱, 또는 누구나 실행할 수 있는 저장소.
- **OSMD가 눈에 보이게 동작하는 모습**: OSMD의 악보가 화면에 나오는 너비 1000 px 이상의 스크린샷. 프로젝트 페이지에 실립니다.
- **로고**: 사례와 홈페이지의 프로젝트 카드에 쓰입니다. SVG, 또는 높이 192 px 이상의 PNG로, 흰 배경에서 잘 보여야 합니다. 로고가 없으면 카드에는 프로젝트 이름과 설명만 나옵니다.
- GitHub 계정. 계정이 없으신가요? [support@opensheetmusicdisplay.org](mailto:support@opensheetmusicdisplay.org)로 연락 주시면 대신 추가해 드립니다.

## 세 단계

1. 저장소에서 `src/content/showcase/_template.md`를 `src/content/showcase/your-project.md`(소문자, 하이픈)로 복사하세요.
2. 항목을 채우고 몇 문단을 쓴 뒤, 스크린샷과 로고를 `src/assets/showcase/`에 넣으세요.
3. pull request를 여세요. 빌드가 모든 항목과 이미지 크기를 검사하며, 빨간색 검사 결과가 무엇을 고쳐야 하는지 알려 줍니다.

이 모든 작업을 브라우저에서 할 수 있습니다: GitHub의 "Add file" 버튼이 내 포크에 파일을 만들고 pull request를 열지 물어봅니다.

## 저희가 확인하는 것

- 프로젝트가 실행되고, 항목에 적힌 대로 OSMD를 쓰는지.
- 글이 판매 홍보가 아니라 프로젝트를 설명하는지, 그리고 코드로 뒷받침되지 않는 OSMD에 대한 주장이 없는지.
- 로그인하지 않아도 내용을 이해할 수 있는지.

## 받게 되는 것

- 프로젝트로 연결되는 링크가 있는 `opensheetmusicdisplay.org/showcase/your-project/` 페이지.
- OSMD 팀의 짧은 리뷰: 테스트하면서 발견한 레이아웃 옵션, 성능, 접근성 팁.
- 원하시면 저희 채널에 프로젝트 소개 글.

OSMD를 후원하는 프로젝트에는 후원자 배지가 붙고 각 카테고리에서 맨 앞에 나옵니다. 저희가 링크를 확인하며, 서비스를 중단한 프로젝트는 사례에서 내려갑니다.
