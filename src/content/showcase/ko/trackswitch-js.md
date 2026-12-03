---
tagline: 녹음, MIDI, 악보, 분석 결과를 하나의 정렬된 타임라인에 올려놓는 음악 연구용 웹 플레이어.
imageAlt: 슈베르트의 가곡 "Gefrorne Tränen" 녹음을 띄운 trackswitch. OSMD가 렌더링한 성악과 피아노 악보에서 첫 마디가 주황색으로 강조되어 있고, 그 아래에 녹음의 파형이 있습니다.
sourceHash: 7d8da7e4f148
---

## 소개

trackswitch는 음악 연구 결과를 발표하기 위해 만든 웹용 오디오 플레이어입니다. 한 곡의 관련된 여러 버전(오디오 녹음, MIDI, 악보, 분석 결과)을 불러오고, 듣는 사람이 재생을 멈추지 않고 그 사이를 전환할 수 있게 합니다. 서로 다른 타임라인에 있는 녹음들을 정렬할 수 있어서, 한 곳에서 위치를 옮기면 다른 모든 보기도 해당 위치로 함께 이동합니다.

AudioLabs Erlangen에서 만들었고, 2017년 런던의 Web Audio Conference에서 처음 발표되었습니다. 코드는 MIT 라이선스이며 npm에 `trackswitch`로 올라 있고, 사이트에는 자신의 파일로 플레이어를 조립해 주는 Player Builder가 있습니다.

## OSMD 활용 방식

악보 보기는 MusicXML 악보를 OSMD로 렌더링합니다. 재생하는 동안 OSMD의 커서가 현재 마디를 강조하고, 악보가 녹음에 맞춰 스크롤됩니다. 마디를 클릭하면 그 구간으로 이동합니다. 스크린샷은 Schubert Winterreise Dataset의 연주를 쓴 프로젝트 자체의 Score Following 튜토리얼입니다.
