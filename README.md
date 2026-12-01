# 2027 Song's Yearly Plan

1년을 한 장에 보는 개인용 연간 달력. 일정, To-do list(반복 포함), 메모, 기분, D-day, 연간·월별 목표, 월말 회고.

## 파일

| 파일 | 내용 |
|---|---|
| `index.html` | 달력 화면과 기능 전부 |
| `sync.js` | Firebase 로그인과 동기화 |
| `firebase-config.js` | Firebase 웹 앱 설정값 (`null`이면 이 기기에만 저장) |
| `firestore.rules` | Firestore 보안 규칙 (본인만 읽기·쓰기) |

## 데이터 저장 방식

- Google로 로그인하면 Firestore의 `users/{uid}` 문서 하나에 전체 데이터가 JSON으로 저장된다.
- 각 기기에도 localStorage로 사본을 둔다.
- 코드를 고쳐서 다시 올려도 Firestore 데이터는 그대로 남는다. 저장 형식을 바꾸는 수정은 `index.html`의 `normalize()`에서 예전 데이터를 새 형식으로 옮겨야 한다.
- 큰 수정 전에는 화면 위 **Backup**으로 백업 파일을 받아 둔다.

## Firebase 설정 (처음 한 번)

1. Firebase 콘솔에서 프로젝트 만들기 (Spark 무료 요금제)
2. Authentication > Sign-in method > Google 사용 설정
3. Authentication > 설정 > 승인된 도메인에 GitHub Pages 주소(`<아이디>.github.io`) 추가
4. Firestore Database 만들기 (위치 `asia-northeast3`, 프로덕션 모드) 후 `firestore.rules` 내용을 규칙 탭에 붙여넣고 게시
5. 프로젝트 설정 > 웹 앱 추가 > `firebaseConfig` 값을 `firebase-config.js`에 넣기

## 배포

GitHub 저장소 Settings > Pages > Deploy from a branch > `main` / `(root)`.

## 아이콘

앱 아이콘: Calendar icon by Freepik from flaticon.com
