import type { APIRoute } from 'astro';
import site from '../site.config';
import { BOOKS, MUSIC, PLACES, type Item } from '../content';
import { absoluteUrl, socialLinks } from '../lib/utils';

/**
 * llms.txt — AI 검색엔진(ChatGPT, Claude, Perplexity 등)이 사이트를 이해하도록 돕는 요약 파일.
 * site.config.ts 와 content.ts 값으로 자동 생성됩니다. 구역을 추가하면 아래 sections 에도 추가하세요.
 */
const sections: { title: string; id: string; items: Item[] }[] = [
  { title: '책', id: 'books', items: BOOKS },
  { title: '음악', id: 'music', items: MUSIC },
  { title: '장소', id: 'places', items: PLACES },
];

export const GET: APIRoute = () => {
  const lines: string[] = [`# ${site.name}`, '', `> ${site.description}`, ''];

  for (const s of sections) {
    lines.push(`## [${s.title}](${absoluteUrl(`/#${s.id}`)})`, '');
    lines.push(...s.items.map((x) => `- ${x.t} — ${x.b}${x.l ? `: ${x.l}` : ''}`), '');
  }

  const socials = socialLinks();
  if (socials.length) lines.push('## 외부 링크', '', ...socials.map((s) => `- ${s.href}`), '');

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
