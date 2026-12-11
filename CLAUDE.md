# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 작업 규칙

- 이 사이트는 axisnotb.com이며, GitHub Actions로 빌드해 GitHub Pages에 배포한다.
- 책, 음악, 장소를 간단히 소개하는 개인 홈페이지다.
- 설명과 답변은 한국어로 한다.
- 모바일 화면에서도 잘 보이게 만든다. 화면을 바꿀 때는 600px 이하 모바일 레이아웃도 함께 확인한다 (폭 375px 기준, 가로 스크롤·겹침·44px 미만 터치 영역이 없는지).
- 파일을 지우거나 main에 push하기 전에는 반드시 사용자에게 먼저 확인한다.
- 작업이 끝나면 무엇을 바꿨는지 짧게 요약한다.
- 수정한 뒤 `npm run build`가 통과하는지 확인한다.

## What this is

A one-page personal site (axisnotb.com): a daily rotating quote at the top, then short lists of favourite books, music and places. It is built with Astro from the shared template in `C:\dev\site-template` (static output, `site.config.ts`, SEO tags, sitemap/robots/llms.txt, Actions deploy), but keeps its own one-page design instead of the template's pages.

- `npm run dev` — preview at http://localhost:4321
- `npm run build` — build to `dist/`
- Deploy: pushing to `main` runs `.github/workflows/deploy.yml`. The repo's Settings → Pages → Source must be "GitHub Actions". `public/CNAME` carries the custom domain.

## Structure

```
src/site.config.ts        사이트 설정: 이름, 설명, URL, 대표색, 이메일 조각, SNS, 하단 문구, 통계 토큰, 인증 코드, 메뉴
src/content.ts            콘텐츠: QUOTES, BOOKS, MUSIC, PLACES (사이트 주인이 GitHub 웹에서 직접 고침)
src/layouts/BaseLayout.astro  SEO 태그·JSON-LD·폰트·Header·Footer·Cloudflare 통계
src/components/           Header(로고+구역 메뉴), Footer(하단 문구+이메일)
src/pages/index.astro     한 페이지 홈: 오늘의 문장 + 구역 목록 + 동작 스크립트
src/pages/404.astro, robots.txt.ts, llms.txt.ts
src/lib/utils.ts          url() 내부 링크 헬퍼, socialLinks()
src/lib/jsonld.ts         Person + WebSite 구조화 데이터
src/styles/global.css     모든 스타일 (맨 위 디자인 노트 포함)
public/                   CNAME, favicon.svg, 이미지
```

- `content.ts` holds only data. Keep the Korean comment at the top accurate, keep one item per line, and don't add logic there. Each list item is `{t, b, l}` (title, by/artist/city, one-line note). Quotes have `type` `quote`, `lyric` or `photo` (with `src`).
- Site-specific values (name, colours, email, tokens, nav) go in `site.config.ts`, not hard-coded in pages or components.

How `index.astro` works:

- **Lists** are rendered at build time. All items are in the HTML; those past `LIMIT` (3) get `hidden`, and the "더보기"/"접기" button toggles them. To add a section: a new array in `content.ts`, an entry in `sections` in `index.astro`, in `nav` in `site.config.ts`, and in `sections` in `llms.txt.ts`.
- **Featured quote** is chosen in the browser by the visitor's local date (`day % QUOTES.length`), so it changes once a day. The client script imports `QUOTES` (bundled by Astro) and builds the DOM with `textContent`, not `innerHTML`.
- **Email:** `site.config.ts` stores it as `emailParts`; the footer joins the pieces in JS. Don't write the full address literally in markup, JSON-LD or llms.txt.
- **Mobile (≤600px):** on the home page (`body.home`) the header is hidden, scroll-snap gives one full-screen card per section, and an IntersectionObserver adds `.active` to the section in view. Desktop uses a sticky header with nav highlighting from a second observer. Other pages (404) keep the header on mobile.

## Conventions

- The design notes at the top of `src/styles/global.css` (voice, palette, type, layout) are the design brief. Stay within them: colours are `light-dark()` custom properties (the accent's light value comes from `primaryColor`), and the fonts are Hahmlet for display and IBM Plex Sans KR for text, loaded from Google Fonts in `BaseLayout`.
- Internal links use `url('/path/')`.
- The site's text, the code comments and the commit messages are in Korean.
- The Cloudflare Web Analytics beacon (token in `site.config.ts`) is intentional.
