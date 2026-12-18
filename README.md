# y-hue34 포트폴리오

- 저장소 https://github.com/y-hue34/codyssey-portfolio-1-1
- GitHub Pages https://y-hue34.github.io/codyssey-portfolio-1-1/

순수 HTML, CSS, JavaScript로 만든 반응형 자기소개 웹페이지입니다. GitHub 공개 저장소를 API로 불러와 프로젝트 카드를 표시합니다.

## 실행

VS Code에서 이 폴더를 열고 Live Server 확장으로 `index.html`을 실행하세요.

## 구성

- `index.html` 시맨틱 페이지와 문의 폼
- `css/style.css` 모바일 우선 스타일과 테마
- `js/main.js` 이벤트, 상태 렌더링, API, 입력 검증
- `images/profile.svg` 프로필 일러스트
- `screenshots/` 화면 캡처

## 동작

- 768px부터 메뉴를 펼쳐 표시하고 1024px부터 데스크톱 간격을 적용합니다.
- 스크롤 60px부터 헤더 배경을 바꾸고 300px부터 맨 위 버튼을 표시합니다.
- Intersection Observer 임계값은 0.2입니다.
- 테마는 localStorage에 저장합니다. 저장된 설정이 없으면 시스템 테마를 따릅니다.
- GitHub API 오류에는 재시도 버튼을 표시합니다. 공개 저장소 중 포크와 보관된 저장소는 제외합니다.
- 문의 폼은 입력 검증과 확인 메시지를 제공합니다. 실제 이메일 전송은 연결되어 있지 않습니다.

## 배포

1. 이 폴더의 내용을 GitHub 저장소 루트에 올립니다.
2. Settings → Pages → Build and deployment → Source에서 GitHub Actions를 선택합니다.
3. main 브랜치에 push하거나 Actions의 Deploy portfolio to GitHub Pages를 실행합니다.
4. Pages에 표시된 URL에서 사이트를 확인합니다.

## 스크린샷

아래 캡처는 로컬 페이지에서 촬영했습니다. 데스크톱은 1200px, 모바일은 390px 폭의 미리보기입니다.

### 데스크톱
![데스크톱 화면](screenshots/desktop.png)

### 모바일
![모바일 화면](screenshots/mobile.png)

### 다크 모드
![다크 모드 화면](screenshots/dark.png)

## 구현 설명

- 시맨틱 태그로 탐색, 본문, 각 섹션과 카드, 바닥글의 역할을 구분했습니다.
- 메뉴는 한 방향 배치에 적합한 Flexbox, 프로젝트 카드는 열과 행을 함께 배치하는 Grid를 사용합니다.
- `querySelector`로 요소를 찾고 `addEventListener`로 클릭, 입력, 제출, 스크롤을 연결합니다.
- 테마 클릭은 상태를 바꾸고 데이터 속성을 갱신합니다. 폼 입력은 검증 결과와 오류 문구를 갱신합니다.
- `async/await`와 `fetch`로 저장소를 받아 상태에 따라 화면을 바꿉니다. 구조분해로 저장소 속성을 꺼내고 `map`으로 카드 HTML을 만듭니다. `filter`로 포크와 보관된 저장소를 제외합니다.
