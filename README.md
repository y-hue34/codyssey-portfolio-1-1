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

### 시맨틱 태그 선택 기준

| 태그 | 사용 이유 |
| --- | --- |
| `header` | 사이트 상단의 로고와 탐색 영역을 묶습니다. |
| `nav` | 섹션으로 이동하는 링크를 탐색 영역으로 식별합니다. |
| `main` | 반복되는 탐색과 바닥글을 제외한 페이지의 핵심 내용을 표시합니다. |
| `section` | 소개, 기술, 프로젝트, 연락을 제목이 있는 주제별 영역으로 나눕니다. |
| `article` | 각 저장소 카드를 독립적으로 읽을 수 있는 내용으로 표시합니다. |
| `footer` | 저작권과 GitHub 링크를 페이지 끝에 모읍니다. |

### 이벤트 연결과 상태 관리

`addEventListener`를 사용해 HTML의 구조와 JavaScript의 동작을 분리했습니다. 인라인 `onclick`을 피하면 마크업을 수정할 때 동작 코드가 흩어지지 않아 유지보수가 쉽습니다. 같은 요소에 여러 리스너를 연결할 수도 있습니다. 메뉴는 이벤트 위임을 사용해 부모 메뉴에서 클릭을 받고 `closest('a')`로 링크를 찾습니다. 링크가 추가되어도 리스너를 다시 연결할 필요 없이 메뉴를 닫습니다.

`state` 객체에 테마, 메뉴 열림 여부, 프로젝트 요청 상태를 모았습니다. 이벤트에서 상태를 바꾸고 렌더 함수가 그 값을 읽으므로 화면이 어떤 조건에서 바뀌는지 추적하기 쉽습니다.

| 이벤트 | 상태 변화 | 화면 변화 |
| --- | --- | --- |
| 테마 버튼 클릭 | `state.theme` 전환 및 localStorage 저장 | `data-theme` 변경으로 색상 갱신 |
| 메뉴 버튼 클릭 | `state.menuOpen` 전환 | `active` 클래스와 `aria-expanded` 갱신 |
| GitHub 요청 | `state.projects`가 loading, success, error, empty 중 하나로 변경 | 상태 문구, 카드 또는 재시도 버튼 표시 |
| 폼 입력과 제출 | 필드 값에 따라 검증 결과 변경 | 오류 문구와 입력 상태 갱신, 성공 시 확인 메시지 표시 |

스크롤 60px부터 헤더에 `scrolled` 클래스를 적용하고 300px부터 맨 위 버튼을 표시합니다. 화면에 섹션의 20%가 들어오면 관찰자가 `pending` 클래스를 제거합니다. 폼은 제출 시 모든 필드를 검사하고, 이후 입력할 때 오류를 다시 검사해 올바르면 지웁니다.

### 모바일 우선 설계

기본 CSS는 좁은 화면에서 메뉴를 접고 내용을 세로로 배치합니다. 작은 화면에서 읽기 쉬운 구성을 먼저 정하면 넓은 화면에서는 필요한 배치만 추가할 수 있습니다. `min-width: 768px`에서 탐색과 소개를 펼치고, `1024px`에서 여백을 늘립니다. 프로젝트 카드는 Grid의 `auto-fit`과 `minmax`로 가용 폭에 맞춰 배치합니다.

`map`은 저장소 객체마다 카드 HTML을 만들고, `filter`는 포크와 보관된 저장소를 목록에서 제외합니다. API 오류가 나면 재시도 버튼을 보여 주며, 목록이 비면 빈 상태 문구를 표시합니다.
