---
tagline: 바이올린 연주자는 iPhone이나 iPad에서 악보를 읽으며 어느 현과 어느 손가락을 쓸지 볼 수 있습니다.
imageAlt: iPad에 띄운 브람스의 자장가. 음표 아래에 현 이름과 손가락 번호가 있습니다. 선택한 E4는 D현 1번 손가락으로 표시되어 있습니다.
sourceHash: b1510414a40b
---

## 소개

Violin Spark는 바이올린 연주자가 보표 위의 음표를 악기의 손가락 위치와 연결하도록 돕습니다. 음표를 탭하면 음높이, 현, 손가락이 함께 표시됩니다. 브람스의 자장가를 띄운 iPad 스크린샷에서 강조된 E4는 D현 1번 손가락으로 연주합니다. 이 앱은 App Store에 "Violin Fingering: Sheet Music"이라는 이름으로 등록되어 있습니다.

## OSMD 활용 방식

OpenSheetMusicDisplay 2.1.2는 MusicXML 악보를 SVG로 사보합니다. Violin Spark는 배치가 끝날 때마다 각 그래픽 음표에서 `AbsolutePosition.x`를 읽습니다. 이 좌표로 별도의 SVG 레이어에서 현과 손가락을 음표 머리 아래 가운데에 맞추고, OSMD의 보표 경계로 라벨이 악보 기호와 겹치지 않게 합니다. 연주자가 확대하거나 마디가 다음 줄로 넘어가도 라벨은 정렬된 상태를 유지합니다.

앱은 MusicXML에 적힌 운지를 그대로 유지하고, 운지가 표시되지 않은 음표에는 지원하는 바이올린 음역 안에서 현과 손가락을 제안합니다. [주석이 달린 "Scarborough Fair" 발췌](https://a442.org/#osmd)에서 라벨을 켜고 끌 수 있습니다.
