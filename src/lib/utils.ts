import site from '../site.config';

/** base 경로를 붙인 내부 링크. 예) url('/#books') → '/#books' 또는 '/repo/#books' */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** 도메인까지 포함한 전체 주소 */
export function absoluteUrl(path = '/'): string {
  return new URL(url(path), site.url).href;
}

/** 값이 채워진 SNS 링크만 */
export function socialLinks(): { key: keyof typeof site.social; href: string }[] {
  return (Object.entries(site.social) as [keyof typeof site.social, string][])
    .filter(([, href]) => href)
    .map(([key, href]) => ({ key, href }));
}
