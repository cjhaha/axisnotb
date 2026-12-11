import type { APIRoute } from 'astro';
import { absoluteUrl } from '../lib/utils';

// 모든 검색엔진·AI 크롤러 허용. 막고 싶은 봇이 있으면 아래에 추가하세요.
// 예) User-agent: GPTBot\nDisallow: /
export const GET: APIRoute = () => {
  const body = `User-agent: *
Allow: /

Sitemap: ${absoluteUrl('/sitemap-index.xml')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
