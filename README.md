# KT디지털인재장학생 스타일가이드

KT디지털인재장학생 통합 운영 플랫폼의 디자인 기준과 컴포넌트 문서입니다. 서비스 코드에서 색, 컴포넌트, 아이콘을 직접 불러와 그리기 때문에 서비스와 어긋나지 않습니다.

- 사이트: https://minhakim02.github.io/kt-dtalent-styleguide/
- 서비스 코드: https://github.com/kt-dtalent-platform/frontend

## 무엇이 들어 있나

| 묶음 | 페이지 | 글이 있는 파일 |
| --- | --- | --- |
| 소개 | 소개, 디자인 원칙 | `src/pages/Guides.tsx` |
| 기본 요소 | 색, 글자, 간격과 레이아웃, 모서리와 면, 상호작용 상태, 아이콘, 모션 | `src/pages/Foundations.tsx` |
| 컴포넌트 | 버튼, 입력 항목, 데이터 테이블, 대화상자, 페이지 제목과 상단 바 등 13개 | `src/pages/Components.tsx` |
| 패턴 | 알림 고르기, 저장과 제출, 목록, 엑셀 일괄 등록, 임시 비밀번호 전달 | `src/pages/Guides.tsx` |
| 글쓰기 | 화면 문구, 오류 문구 | `src/pages/Guides.tsx` |

## 서비스 코드와 연결되는 방식

| 무엇 | 어디서 |
| --- | --- |
| 색, 글자, 간격, 모서리, 그림자, 모션 값 | 프론트 레포 `design/tokens.json` |
| 버튼, 배지, 표, 대화상자 같은 컴포넌트 | 프론트 레포 `src/components` |
| 아이콘 목록 | 프론트 레포에서 `lucide-react`로 불러온 아이콘을 빌드할 때 모음 |
| 설명 글 | 이 레포 `src/pages` |
| 파비콘 | 프론트 레포 `public/favicon.png`, `apple-touch-icon.png`를 빌드할 때 복사 |
| 실제 화면 캡처 | 이 레포 `public/screens`. 프론트 개발 서버의 목업 데이터로 찍은 그림이라, 화면이 크게 바뀌면 다시 찍어 바꿉니다. 목록 화면(list.webp)은 번호 위치(`Guides.tsx`의 `marks` top %)도 함께 맞춥니다 |

빌드할 때 `scripts/fetch-frontend.mjs`가 프론트 레포 main을 `.frontend`에 받아 옵니다. 프론트에서 토큰이나 컴포넌트를 고치면 다음 빌드에 그대로 반영됩니다. 사이트 맨 아래에 어느 프론트 커밋으로 그렸는지 표시됩니다.

## 폴더

```
src/
  main.tsx           주소와 페이지를 연결
  nav.ts             왼쪽 메뉴 (묶음, 페이지 이름, 주소)
  pages/             설명 글. Foundations, Components, Guides 세 파일
  docs/
    Doc.tsx          글 조각: DocPage, Section, Rules, RuleTable, UseWhen, Preview, Specimen, Code
    Layout.tsx       왼쪽 메뉴와 위 줄
    Toc.tsx          오른쪽 목차
    motion.ts        화면에 들어올 때 움직임
    tokens.ts        프론트의 tokens.json을 읽는 곳
  styles.css         프론트 index.css를 불러오고, 문서에만 쓰는 스타일을 더함
scripts/
  fetch-frontend.mjs 프론트 main을 .frontend에 받음
  check-tokens.mjs   글이 가리키는 토큰이 프론트에 있는지 확인
  spa-fallback.mjs   주소로 바로 들어와도 열리게 404.html을 복사
.github/workflows/deploy.yml  GitHub Pages 배포
.frontend/           자동으로 받는 프론트 코드. 커밋하지 않음
```

## 글 고치기

### 글만 고칠 때

`src/pages`에서 해당 `DocPage`를 찾아 문장을 고칩니다. 글에는 토큰 이름만 쓰고 값(#C7CAD1, 560px 같은)은 쓰지 않습니다. 값은 표와 견본이 `tokens.json`에서 자동으로 보여 주므로, 글에 값을 적어 두면 나중에 어긋납니다.

글에는 규칙만 씁니다. 바꾼 이유와 날짜는 프론트 레포의 PR과 팀 노션에 있습니다.

### 새 페이지를 만들 때

1. `src/pages`의 알맞은 파일에 `DocPage`를 쓰는 함수를 만듭니다. 같은 파일의 다른 페이지를 복사하면 쉽습니다.
2. `src/main.tsx`에 주소와 함수를 연결합니다.
3. `src/nav.ts`에 메뉴 이름과 주소를 더합니다.

컴포넌트 예시는 `@fe/components/...`로 프론트의 실제 컴포넌트를 불러와 그립니다. 같은 모양을 새로 그리지 않습니다.

## 프론트가 바뀌었을 때

| 바뀐 것 | 사이트에 자동 반영 | 할 일 |
| --- | --- | --- |
| 토큰 값 | 예 | 없음 |
| 토큰 설명(`usage`) | 예 | 설명이 낡았으면 프론트 `design/tokens.json`을 고침 |
| 색 토큰 추가 | 예, 단 아래 묶음에 들어갈 때만 | `Foundations.tsx`의 `colorGroups`에 이름이 맞는 묶음이 있는지 확인. 어느 묶음에도 안 맞으면 색 페이지에 나오지 않음 |
| 토큰 삭제, 이름 변경 | 아니오 | `npm run check`가 어느 줄인지 알려 줌. `src/pages`에서 이름을 고침 |
| 컴포넌트 삭제, props 변경 | 아니오. 빌드가 실패함 | `Components.tsx`의 예시를 고침 |
| 새 컴포넌트 | 아니오 | 위의 "새 페이지를 만들 때" |
| 컴포넌트가 새 npm 패키지를 씀 | 아니오 | 이 레포 `package.json`에도 같은 버전을 더함 |
| 디자인 규칙 변경(폭, 메뉴, 색 쓰임 등) | 아니오 | 해당 글을 고침 |

## 배포

GitHub Actions(`.github/workflows/deploy.yml`)가 GitHub Pages에 올립니다.

- 이 레포 main에 올릴 때
- 매일 새벽 4시(한국 시간). 프론트에서 바뀐 것을 따라갑니다
- Actions 탭의 deploy → Run workflow

빌드가 실패하면 이전 사이트가 그대로 남습니다.

### 배포가 안 될 때

Actions 탭에서 실패한 실행을 열고 빨간 단계의 로그를 봅니다.

| 증상 | 원인 | 해결 |
| --- | --- | --- |
| build 단계에서 `Could not resolve`, `is not exported` 오류 | 프론트에서 지우거나 이름을 바꾼 컴포넌트를 글이 불러옴 | 로그에 나온 파일의 import와 예시를 고침 |
| build 단계에서 패키지를 찾지 못함 | 프론트 컴포넌트가 새 npm 패키지를 씀 | `npm install 패키지@버전`으로 더함 |
| build 단계에서 "프론트에 없는 토큰" | 글이 지워진 토큰 이름을 가리킴 | 안내된 줄의 이름을 고침 |
| `configure-pages`에서 실패 | Pages가 꺼져 있음 | 레포 Settings → Pages → Source를 GitHub Actions로 |
| 사이트는 열리는데 한 페이지만 하얗게 비어 있음 | 글이 없는 값을 읽음 | 브라우저 콘솔의 오류 줄을 보고 해당 페이지 코드를 고침 |

사이트를 열면 콘솔에 `fonts/kt/KTfont-Medium.woff2` 404가 뜹니다. KT 서체 파일은 재단 자료라 이 레포에 없어서 생기는 것이고, 같은 굵기의 Pretendard로 대신 보입니다. 정상입니다.

## 내 컴퓨터에서 보기

Node 22 이상이 필요합니다.

```bash
npm install
npm run dev
```

프론트 레포를 내 컴퓨터에서 고치면서 바로 보려면 그 폴더를 지정합니다.

```bash
FRONTEND_DIR=../frontend npm run dev
```

| 명령 | 하는 일 |
| --- | --- |
| `npm run dev` | 프론트를 받고 개발 서버를 켬 |
| `npm run build` | 프론트를 받고, 토큰 확인 후 배포용으로 만듦 |
| `npm run check` | 글이 가리키는 토큰이 프론트에 있는지만 확인 |
| `npm run preview` | 만들어진 결과를 열어 봄 |

## 이 레포에 올리지 않는 것

- KT 서체 파일: 재단 자료입니다.
- KT 디자인 시스템 원본 자료: KT 저작권이라 분석할 때만 보고 올리지 않습니다.
- 재단 로고와 디인재 캐릭터 원본은 프론트 레포의 것을 불러 쓰고, 이 레포에 따로 두지 않습니다.

## 주소를 바꿀 때

레포 이름이 `kt-dtalent-styleguide`로 같으면 사이트 주소의 뒷부분은 그대로입니다. 이름을 바꾸면 `vite.config.ts`의 `base`와 이 문서의 사이트 주소를 같이 바꿉니다.
