# 마술 모음

[웹에서 바로 열기](https://serotonin-1207.github.io/card-magic-collection/) · [21장의 예언 체험](https://serotonin-1207.github.io/card-magic-collection/#lab21)

![마술 모음](store/share.jpg)

트럼프 마술 98종, 화투 마술 96종, 동전·숫자·생활 도구 마술 300종, 모두 494종을 애니메이션 공연으로 보고 비법을 단계별로 배우는 앱입니다. 아이폰과 안드로이드에서 홈 화면에 설치해 쓰는 PWA이며, 설치 후에는 인터넷 없이 열립니다.

## 기능

- **마술 탐색**에서는 이름·준비물·기술로 검색하고 도구, 난이도, 분류를 조합해 고를 수 있습니다. 추천순, 쉬운순, 연습 시간순, 이름순 정렬과 사진·설명 목록 전환을 지원합니다.
- **오늘의 추천**에서 매일 바뀌는 공연과 초보·수학·심리·손기술 추천, 최근 본 마술을 확인할 수 있습니다.
- **3D 무대**에서 494가지 마술의 공연과 단계별 비법을 봅니다. 작품마다 카메라 높이와 동작을 설정했고, 손목부터 손가락 마디까지 순서대로 움직입니다. 장면을 그대로 두고 2D로 전환할 수 있고 WebGL이 없으면 2D로 열립니다.
- **3D 해설**에서는 작품별 관찰 포인트를 읽고, 무대를 드래그하거나 각도 버튼으로 시점을 돌리고, 75%에서 250%까지 확대·축소할 수 있습니다. 재생 막대를 움직이면 선택한 동작에서 멈춥니다.
- **공연 보기**: 비법 표시 없이 관객 시점으로 재생합니다. 재생 막대를 움직이면 원하는 장면에서 멈춥니다.
- **비법 배우기**: 단계별 설명, 금색 점선으로 표시한 숨은 카드, 요령, 자주 하는 실수, 멘트를 제공합니다.
- **체험**: 앱이 마술사가 되는 21장의 예언, 쿠르스칼 카운트, 화투 생각한 달 맞히기입니다.
- **내 연습**: 저장한 마술과 연습 체크를 모아 보고 마지막으로 본 비법 단계에서 이어 배울 수 있습니다. 연속 학습 일수와 시작한 마술의 평균 진도도 확인할 수 있습니다. 비법 최고 도달 단계가 진도의 60%, 연습 체크가 40%를 차지합니다. 마지막으로 본 단계는 복습해도 진도가 줄지 않게 따로 기억합니다. 기록은 이 기기에만 저장됩니다.

## 실행과 검증

저장소에는 빌드한 3D 모듈이 포함되어 있습니다. 소스 수정 후에는 `npm ci`와 `npm run build:3d`로 갱신한 뒤 폴더를 정적 서버로 띄웁니다.

```bash
python -m http.server 5173
```

```bash
node tests/verify-tricks.mjs
```

위 검증은 수학 원리를 시뮬레이션하고, 공연 화면에 비법 표시가 없는지와 프레임 무결성을 확인합니다. `tests/frames.html`은 모든 장면을 펼쳐 눈으로 점검하는 페이지입니다.

Python Playwright와 Chromium이 설치된 환경에서는 서버 실행 중 `python tests/browser-smoke.py`로 반응형 화면과 검색, 체험, 이어 배우기, 오프라인 동작을 점검합니다.

사진과 글꼴, 3D까지 포함한 단일 HTML 파일은 아래 명령으로 만듭니다. 설치 및 서비스 워커는 정적 서버 버전에서만 동작합니다.

```bash
node scripts/build-preview.mjs magic-preview.html
```

## 폴더

| 경로 | 내용 |
| --- | --- |
| `assets/` | 표지 사진, 4×4 마술 사진 시트, 제목용 고운바탕 글꼴 및 라이선스 |
| `js/logic.js` | 마술의 수학과 절차 |
| `js/tricks.js` | 트럼프 마술 내용과 장면, 장면 도구 |
| `js/tricks-more.js`, `js/tricks-more2.js` | 트럼프 마술 추가분 |
| `js/tricks-hwatu.js`, `js/tricks-hwatu2.js` | 화투 마술 |
| `js/tricks-props.js` | 동전, 숫자·마음, 생활 도구 마술 (소품은 `stage.js`가 그림) |
| `js/deck-art.js` | 공연과 3D에서 함께 쓰는 카드 원화, 뒷면 문양, 벨벳 테이블 |
| `js/stage.js` | 카드·소품 그리기와 재생 |
| `js/app.js` | 화면과 이동, 저장 |
| `src/core3d.js` | 3D 장면의 카드 상태 계산 (테스트에서도 사용) |
| `src/scenes3d.js`, `src/scenes3d-more.js` | 손으로 짠 3D 장면 |
| `js/kf.js`, `src/kfscene.js` | 키프레임 형식: 장면 순서 하나로 2D와 3D를 함께 만듦. 새 마술은 이 형식으로 `js/tricks-kf*.js`에 적는다 |
| `js/tricks-kf1.js` ~ `js/tricks-kf38.js` | 키프레임 마술 1~38차분 |
| `src/performance.js` | 공연과 비법 프레임에서 입체 무대, 조명, 소품 동작 생성 |
| `src/card3d.js` | 공연 및 해설용 입체 카드와 화투 원화 |
| `src/props3d.js` | 3D 소품 (동전, 주사위, 컵, 손 등) |
| `src/proto3d.js` | three.js 3D 화면. `npm run build:3d`로 `js/proto3d.js`에 묶음 |
| `tests/scenes3d.html` | 3D 장면을 한 화면에 펼쳐 보는 점검 페이지 |
| `sw.js` | 오프라인 지원. 앱 파일을 추가하면 `SHELL` 목록과 `VERSION`을 함께 고칩니다 |
| `src/icon.svg`, `scripts/make_icons.py` | 웹 아이콘 생성 (Playwright Chromium 필요) |
| `scripts/make_android_assets.py` | 같은 SVG로 웹, Android 아이콘과 시작 화면 및 스토어 그래픽 생성 |
| `scripts/count-tricks.mjs` | 마술 수를 세어 스토어 문구·README·그래픽 문구의 숫자를 맞춤 |
| `scripts/build-preview.mjs` | 한 파일짜리 미리보기 페이지 생성 |

## 설치하려면

설치에는 HTTPS 주소가 필요합니다. 이 폴더를 GitHub Pages 같은 정적 호스팅에 올린 뒤 주소를 휴대폰에서 엽니다.

- **아이폰**: Safari → 공유 → 홈 화면에 추가
- **안드로이드**: Chrome → 메뉴(⋮) → 앱 설치

iOS 앱스토어에 올리려면 Mac 또는 클라우드 빌드와 Apple 개발자 계정이 필요합니다.

## Play 스토어용 빌드

Android 앱은 Capacitor로 웹 파일을 앱 안에 넣어 만듭니다. Android Studio의 JDK와 SDK가 필요합니다.

```bash
npm run sync
```

그다음 `android` 폴더에서 빌드합니다. 새 버전을 올릴 때는 `android/app/build.gradle`의 `versionCode`를 1 올리고 `versionName`을 바꿉니다.

```bash
gradlew.bat bundleRelease
```

결과물은 `android/app/build/outputs/bundle/release/app-release.aab`입니다. 서명 정보 `android/keystore.properties`는 저장소에 올리지 않습니다. 스토어 입력 문구와 설문 답변은 `store/listing-ko.md`, 그래픽은 `store/`에 있습니다.
