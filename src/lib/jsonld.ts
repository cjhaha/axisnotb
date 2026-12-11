import site from '../site.config';
import { absoluteUrl, socialLinks } from './utils';

/** 사이트 전체에 들어가는 구조화 데이터 (Person + WebSite). 이메일은 일부러 넣지 않음 */
export function siteJsonLd() {
  const sameAs = socialLinks().map((s) => s.href);
  const image = site.ogImage ? absoluteUrl(site.ogImage) : undefined;
  const home = absoluteUrl('/');

  const person = {
    '@type': site.schemaType,
    '@id': `${home}#person`,
    name: site.name,
    description: site.description,
    url: home,
    image,
    jobTitle: site.jobTitle || undefined,
    sameAs: sameAs.length ? sameAs : undefined,
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${home}#website`,
    name: site.name,
    url: home,
    inLanguage: site.lang,
    description: site.description,
    author: { '@id': `${home}#person` },
  };

  return { '@context': 'https://schema.org', '@graph': [person, website] };
}
