# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 작업 규칙

- 이 사이트는 axisnotb.com이며, GitHub Pages로 배포한다.
- 책, 음악, 장소를 간단히 소개하는 개인 홈페이지다.
- 설명과 답변은 한국어로 한다.
- 모바일 화면에서도 잘 보이게 만든다. 화면을 바꿀 때는 600px 이하 모바일 레이아웃도 함께 확인한다.
- 파일을 지우거나 main에 push하기 전에는 반드시 사용자에게 먼저 확인한다.
- 작업이 끝나면 무엇을 바꿨는지 짧게 요약한다.

## What this is

A one-page personal site (axisnotb.com): a daily rotating quote at the top, then short lists of favourite books, music and places. Plain static HTML/CSS/JS with no build step, package manager, tests or linter. `CNAME` points the custom domain at GitHub Pages, so pushing to the default branch is the deploy.

To preview, open `index.html` in a browser, or serve the folder (for example `python -m http.server`) and open `http://localhost:8000`.

## Structure

The site is split into content and presentation on purpose:

- `content.js` holds only data: the global arrays `QUOTES`, `BOOKS`, `MUSIC` and `PLACES`. The site owner edits it by hand (likely in the GitHub web editor), guided by the Korean comment at the top of the file. Keep that comment accurate, keep the format one item per line, and don't add logic here.
- `index.html` holds all CSS and the rendering script inline. It loads `content.js` with a plain `<script>` tag and reads those globals.

How the rendering works (in the inline script at the bottom of `index.html`):

- **Lists:** each item is `{t, b, l}` (title, by/artist/city, optional one-line note). `render(k)` shows the first `LIMIT` (3) items, and a "더보기"/"접기" button shows or hides the rest. To add a section you need a new array in `content.js`, an entry in both `data` and `lists`, a `<section class="part" id=...>` with a matching `<ul>` and a `.more` button with `data-k`, and a nav link.
- **Featured quote:** picked by the visitor's local date (`day % QUOTES.length`), so it changes once a day. `type` is `quote` or `lyric`; the renderer also supports `type:"photo"` with a `src` field, which is not documented in `content.js` yet.
- **Email:** the footer address is put together from pieces in JS to keep it out of the raw HTML. Don't write the address out literally anywhere in the markup.
- **Mobile (≤600px):** a different layout. The header is hidden, scroll-snap gives one full-screen card per section, and an IntersectionObserver adds `.active` to the section in view to highlight it. Desktop uses a sticky header with nav highlighting from a second observer.
- All user data goes through `esc()` before it is put into `innerHTML`.

## Conventions

- The design notes at the top of the `<style>` block (voice, palette, type, layout) are the design brief. Stay within them: the colours are set as `light-dark()` custom properties, and the fonts are Hahmlet for display and IBM Plex Sans KR for text.
- The site's text, the code comments and the commit messages are in Korean.
- The Cloudflare Web Analytics beacon at the end of `<body>` is intentional.
