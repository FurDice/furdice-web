# furdice.com

FurDice 홈페이지. [Astro](https://astro.build)로 만든 완전 정적 사이트이며, GitHub Actions로 빌드해 GitHub Pages에 배포합니다.

## 명령

| 명령 | 설명 |
|---|---|
| `npm install` | 의존성 설치 |
| `npm run dev` | 개발 서버 (http://localhost:4321) |
| `npm run build` | `dist/`에 정적 HTML 생성 |
| `npm run check:links` | 빌드 결과 점검 (필수 파일, 깨진 링크, 템플릿 잔재, www 주소) |
| `npm run preview` | 빌드 결과 미리보기 |

## 구조

- `src/data/games.ts` — 게임 목록. 게임 추가는 여기에 항목 하나와 `src/assets/games/`에 아이콘 하나. 홈에 크게 보일 게임 하나에 `featured: true`. 화면 사진은 `src/assets/games/<slug>/`에 언어별로 둔다. "게임" 메뉴와 목록, 게임 페이지(`/games/<slug>/`)는 게임 수와 상관없이 항상 있다.
- `src/data/site.ts` — 문의 주소, 언어, **개인정보 처리방침 시행일**(`policyEffectiveDate`).
- `src/data/ui.ts` — 화면 문구 (en / ko / ja).
- `src/policy/` — 개인정보 처리방침. 영어(`PolicyEn.astro`)가 원본, 한국어·일본어는 같은 내용으로 맞춘다. 섹션 제목은 `sections.ts`.
- `public/` — 그대로 복사되는 파일: `app-ads.txt`, `CNAME`, `robots.txt`, 예전 주소(`privacy.html`, `games.html`) 안내 페이지.
- `stubs/furdice.github.io/` — 예전 `furdice.github.io` 저장소에 넣을 안내 페이지와 `app-ads.txt`.
- 글꼴(Do Hyeon, M PLUS Rounded 1c)은 `@fontsource` 꾸러미로 사이트에 직접 담는다. 바깥 글꼴 서버를 부르지 않는다.

## URL

대표 주소는 `https://furdice.com` (www 없음). 영어는 루트, 한국어 `/ko/`, 일본어 `/ja/`.

- `/`, `/games/`, `/games/<slug>/`, `/privacy/`
