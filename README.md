# 2027 Song's Yearly Plan

1년을 한 장에 보는 개인용 연간 달력.

- 사이트: https://nhd3794-cloud.github.io/2027yearly-plan/
- 데이터: Firebase 프로젝트 `yearly-plan-aa95a` (무료 Spark 요금제)

## 기능

### 맨 위 줄
- **2027** 글자: 누르면 어디서든 연간 보기로 돌아감
- **로그인 상태:** Google 로그인, 초록 점 + Synced면 저장 연결됨, Sign out
- **Backup:** 전체 데이터를 파일로 받거나 텍스트로 복사, 파일·텍스트로 복원
- **다크 모드 버튼:** 처음엔 기기 설정을 따르고, 누르면 라이트/다크 고정
- **검색:** 일정, 할 일, 반복 할 일, 메모, D-day, 공휴일, 생일을 한 번에 검색. 결과를 누르면 그 날짜가 열림

### Today 줄
- 오늘 날짜와 시간이 실시간으로 바뀌고, 자정이 지나면 다음 날로 넘어감
- 오늘 일정·공휴일·생일 칩
- **To-do list:** + 로 추가, 체크, 끌어서 순서 바꾸기, 두 줄 넘으면 ⋯로 펼치기, ↻ Repeating으로 반복 할 일 추가
- **못 한 할 일 넘기기:** 지난 날짜에 체크 안 한 게 있으면 "Move to today"로 오늘로 옮기기

### 2027 Goals / D-day
- **Goals:** + 로 추가, 체크, 끌어서 순서 바꾸기, 한 줄 넘으면 ⋯로 펼치기
- **D-day:** + 로 추가
  - Count down: D-11 → D-day → D+3
  - Count days: 시작일을 Day 1로 세기
  - 칩을 누르면 수정·삭제, 끌어서 순서 바꾸기, 한 줄 넘으면 ⋯

### 카테고리 필터
- 6가지 색 + Holidays + Birthdays
- 누른 것만 보이고 여러 개 선택 가능, Show all로 전체
- 색 이름은 일정 창에서 직접 바꿀 수 있음

### 연간 달력 (12개월 × 31일)
- 일요일·공휴일은 빨강, 토요일은 파랑, 주말은 회색 칸, 월요일 앞 세로선으로 주 구분
- 요일 표시: 평소엔 월·수·일만, Monthly goal을 접으면 전부
- 오늘 날짜 강조, 메모 있는 날은 작은 점, 기분은 칸 색으로 표시
- **공휴일 자동 표시:** 2027 월력요항 기준, 노동절·제헌절·대체공휴일 7일 포함
- **가족 생일 4개:** 핑크 띠, 음력 생일은 2027년 양력으로 변환
- **일정 추가:** 여러 날을 끌어서 선택
- 일정은 날짜를 가로지르는 띠로 보이고, 달을 넘는 일정도 이어져 보임
- 칸 높이는 고정: 하루에 3줄까지만 보이고 나머지는 날짜 패널에서 확인
- 보이는 순서: 공휴일 → 생일 → 일정 순서(위에 있는 것부터)
- 오른쪽 **Monthly goal** 칸: 접었다 펼 수 있음

### 일정 창
- 제목, 시작·종료일, 시간(선택), 카테고리 색, 완료 체크, 삭제

### 날짜를 누르면 열리는 패널
- 날짜와 **음력 날짜**, ‹ › 로 전날·다음날 이동
- 같은 날짜를 한 번 더 누르거나 × 를 누르면 닫힘
- **Mood:** 표정 5가지 (Great, Good, Okay, Sad, Angry), 다시 누르면 해제
- **Events:** 공휴일·생일·D-day·일정 목록, 일정 완료 체크, + D-day, + Add event
- 일정은 끌어서 순서 바꾸기. 안 바꾸면 시간 있는 것(이른 순) → 추가한 순. 위에 있는 일정이 연간 화면에 먼저 보임
- **To-do list:**
  - 추가, 체크, 끌어서 순서 바꾸기
  - → 로 다음 날로 미루기, 달력 칸에 끌어다 놓으면 그 날짜로 이동
  - Alt + 방향키로 순서 이동
- **Memo**
- **Photo:** 하루 한 장 (로그인해야 사용 가능)
  - + Add photo로 올리면 긴 쪽 1280px JPEG로 자동으로 줄여서 저장 (원본 크기 상관없음)
  - 사진을 누르면 크게 보기, Change로 바꾸기, Remove를 두 번 눌러 지우기
  - 사진은 패널을 열 때만 불러와서 달력 속도에 영향 없음
  - 맥 크롬에서 HEIC 사진이 안 열리면 사파리로 올리기 (아이폰·아이패드에서는 자동으로 JPEG로 바뀜)

### 반복 할 일
- 기간(From / Until)과 요일 선택, Every day / Weekdays / Weekends 한 번에 고르기
- 날짜마다 따로 완료 체크
- 이름을 누르면 설정 수정, 전체 달성률 표시
- 삭제할 때 "그날만" / "그날 포함 이후 전부" 선택, 지난 기록은 남음

### 월 확대 화면 (월 이름 클릭)
- 일반 월간 달력 모양, 일정 띠에 시간 표시, 표정 얼굴, 사진 있는 날은 카메라 표시, 메모 미리보기
- 맨 위 그달 **Goal** (연간 화면 Monthly goal과 같은 내용)
- **Habits this month:** 반복 할 일 달성률 막대
- **Monthly review:** 월말 회고
- ‹ › 로 달 이동, Year view / 2027 / Esc로 돌아가기

### 바탕화면 위젯 (Übersicht)
- 화면 위 **Widget** → Create widget link → Download widget file → Übersicht 위젯 폴더에 `today-todo.jsx` 넣기
- 오늘 To-do를 보여주고 15초마다 새로고침
- Übersicht에서 클릭 단축키를 설정하면 위젯에서 바로 체크 가능 (달력이 열려 있거나 다음에 열 때 반영)
- 위젯은 비밀 링크로 앞으로 14일치 To-do만 읽음. 링크가 걱정되면 Make a new link로 바꾸거나 Turn off

### 아이폰·아이패드 위젯 (Scriptable)
- 화면 위 **Widget** → iPhone / iPad · Copy widget code → Scriptable 앱에서 새 스크립트에 붙여넣기 → 홈 화면에 Scriptable 위젯 추가 후 그 스크립트 선택
- 오늘 To-do를 보여주고, 오른쪽 아래에 마지막으로 받아온 시각(Updated HH:MM) 표시
- 보기 전용. 위젯을 누르면 달력 사이트가 열림. 새로고침 간격은 iOS가 정함

### 저장과 기타
- 로그인하면 Firebase에 자동 저장되고, 노트북·휴대폰에서 같은 데이터가 보임
- 각 기기에도 사본이 남음
- Esc는 창 → 패널 → 월 화면 순서로 닫힘
- 휴대폰 화면 크기 대응
- 앱 아이콘 (독/홈 화면용)

## 파일

| 파일 | 내용 |
|---|---|
| `index.html` | 달력 화면과 기능 전부 |
| `sync.js` | Firebase 로그인과 동기화 |
| `firebase-config.js` | Firebase 웹 앱 설정값 (`null`이면 이 기기에만 저장) |
| `firestore.rules` | Firestore 보안 규칙 (본인만 읽기·쓰기) |
| `manifest.webmanifest`, `*.png` | 앱 이름과 아이콘 |
| `widget/today-todo.jsx` | Übersicht 위젯 원본 (사이트가 비밀키를 넣어서 내려줌) |
| `widget/scriptable.js` | 아이폰·아이패드 Scriptable 위젯 원본 |

## 데이터 저장 방식

- Google로 로그인하면 Firestore의 `users/{uid}` 문서 하나에 전체 데이터가 JSON으로 저장된다.
- 각 기기에도 localStorage로 사본을 둔다.
- 사진은 날짜마다 `users/{uid}/photos/{날짜}` 문서에 따로 저장된다 (문서 한도 1 MiB, 무료 저장 한도 1 GiB 기준 몇 천 장). 전체 데이터에는 사진이 있는 날짜만 적힌다.
- 코드를 고쳐서 다시 올려도 Firestore 데이터는 그대로 남는다. 저장 형식을 바꾸는 수정은 `index.html`의 `normalize()`에서 예전 데이터를 새 형식으로 옮겨야 한다.
- 큰 수정 전에는 화면 위 **Backup**으로 백업 파일을 받아 둔다. 백업 파일에는 사진이 들어가지 않는다.

## Firebase 설정 (처음 한 번)

1. Firebase 콘솔에서 프로젝트 만들기 (Spark 무료 요금제)
2. Authentication > Sign-in method > Google 사용 설정
3. Authentication > 설정 > 승인된 도메인에 GitHub Pages 주소(`<아이디>.github.io`) 추가
4. Firestore Database 만들기 (위치 `asia-northeast3`, 프로덕션 모드) 후 `firestore.rules` 내용을 규칙 탭에 붙여넣고 게시 (규칙 파일이 바뀌면 다시 붙여넣기)
5. 프로젝트 설정 > 웹 앱 추가 > `firebaseConfig` 값을 `firebase-config.js`에 넣기

## 배포

GitHub 저장소 Settings > Pages > Deploy from a branch > `main` / `(root)`.

## 아이콘

앱 아이콘: Calendar icon by Freepik from flaticon.com
