# oss-week12-Shift-Left-Test

[![CI](https://github.com/lee12sen/oss-week12-Shift-Left-Test/actions/workflows/test.yml/badge.svg)](https://github.com/lee12sen/oss-week12-Shift-Left-Test/actions/workflows/test.yml)

Jest 단위 테스트, TDD, GitHub Actions CI로 진행한 Shift-Left 테스트 자동화 실습 (12주차 과제)

## 과제 결과 요약

| 과제 | 요건 | 결과 |
|---|---|---|
| Task 01 단위 테스트 | Jest 테스트, 커버리지 80% 이상, GitHub Actions CI | 테스트 8개, 커버리지 100%, CI 자동 실행 |
| Task 02 TDD Todo App | Red-Green-Refactor, CRUD 5개 이상, 커밋에 단계 표시 | CRUD 6개, 테스트 16개, 커밋 `test` → `feat` → `refactor` |

전체 결과: **테스트 24개 통과, 커버리지 100%** (Statements / Branches / Functions / Lines)

## 프로젝트 구조

```
src/
  sum.js          # Task 01: 계산 함수 (sum, multiply, divide, 입력 검증)
  todo.js         # Task 02: Todo App (TDD로 구현)
tests/
  sum.test.js
  todo.test.js
.github/workflows/
  test.yml        # GitHub Actions CI
```

## Task 01: 단위 테스트

`src/sum.js`의 함수를 Jest로 테스트합니다.

| 함수 | 테스트 내용 |
|---|---|
| `sum` | 정상 덧셈, 음수, 숫자가 아닌 입력이면 `TypeError` |
| `multiply` | 정상 곱셈, 0 곱하기 |
| `divide` | 정상 나눗셈, 소수 결과(`toBeCloseTo`), 0으로 나누면 에러 |

`package.json`의 `coverageThreshold`로 커버리지가 80% 아래로 떨어지면 테스트가 실패하도록 설정했습니다. 예외 테스트를 빼고 실행하면 Branch 커버리지가 66.66%로 떨어져서 실패하는 것도 확인했습니다.

```bash
npx jest --coverage -t "^(?!.*throws).*$"
# Jest: Coverage for branches (66.66%) does not meet "global" threshold (80%)
```

## Task 02: TDD Todo App

`createTodoList()`가 돌려주는 Todo 목록의 기능을 Red-Green-Refactor 순서로 구현했습니다.

| 기능 | CRUD | 설명 |
|---|---|---|
| `addTodo(title)` | Create | 할 일 추가 (id 자동 증가) |
| `getTodos()` | Read | 전체 목록 조회 (복사본 반환) |
| `getTodoById(id)` | Read | id로 하나 조회 (없으면 `undefined`) |
| `updateTodo(id, title)` | Update | 제목 수정 (없는 id면 에러) |
| `toggleTodo(id)` | Update | 완료 여부 전환 (없는 id면 에러) |
| `deleteTodo(id)` | Delete | 삭제 (없는 id면 에러) |

### TDD 사이클과 커밋 규칙

| 단계 | 하는 일 | 커밋 접두사 |
|---|---|---|
| 🔴 Red | 실패하는 테스트를 먼저 작성 | `test:` |
| 🟢 Green | 테스트를 통과하는 최소한의 코드 작성 | `feat:` |
| 🔵 Refactor | 동작은 그대로 두고 코드 개선 | `refactor:` |

### Refactor 내역

| 커밋 | 내용 |
|---|---|
| `refactor: use id counter instead of array length in addTodo` | 삭제 후 id가 중복되지 않도록 `nextId` 카운터 사용 |
| `refactor: extract findTodo helper` | 중복된 id 검색 로직을 헬퍼로 분리 |
| `refactor: extract getTodoOrThrow helper for update and toggle` | "찾고, 없으면 에러" 로직을 헬퍼로 분리 |

전체 TDD 기록은 [커밋 내역](https://github.com/lee12sen/oss-week12-Shift-Left-Test/commits/main)에서 볼 수 있습니다.

## 실행 방법

```bash
npm install
npm test               # 테스트 실행
npm run test:coverage  # 테스트와 커버리지 측정
```

커버리지 HTML 리포트는 `coverage/lcov-report/index.html`에 생성됩니다.

## CI (GitHub Actions)

`main` 브랜치에 push하거나 PR을 올리면 [.github/workflows/test.yml](.github/workflows/test.yml)이 자동으로 실행됩니다.

1. Node.js 20 설치
2. `npm ci`로 의존성 설치
3. `npm run test:coverage`로 테스트와 커버리지 검사 (80% 미만이면 실패)
4. 커버리지 리포트를 `coverage-report` 아티팩트로 업로드

실행 결과: [GitHub Actions](https://github.com/lee12sen/oss-week12-Shift-Left-Test/actions)

## 사용 기술

- Node.js 20
- Jest 30
- Babel (ES Module 문법 사용)
- GitHub Actions
