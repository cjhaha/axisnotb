/**
 * ============================================================
 *  사이트 설정 파일 — 이름·설명·주소·SEO 정보는 여기서 고칩니다.
 * ============================================================
 *  - 책·음악·장소·오늘의 문장은 src/content.ts 에서 고칩니다.
 *  - 값이 없는 항목은 빈 문자열('')로 두면 화면과 SEO 태그에서 자동으로 빠집니다.
 */

const siteConfig = {
  /* ---------- 기본 정보 ---------- */
  name: 'axisnotb',
  /** 짧은 한 줄 소개 */
  tagline: '아끼는 책, 음악, 장소.',
  /** 검색 결과에 표시될 설명 (80~160자 권장) */
  description:
    '아끼는 책, 음악, 장소를 한 줄씩 소개하는 개인 홈페이지입니다. 첫 화면의 문장은 날마다 하나씩 바뀌고, 그 아래에 책·음악·장소 목록이 짧은 설명과 함께 이어집니다.',
  /** 실제 주소 (끝에 / 없이) */
  url: 'https://axisnotb.com',
  /** 사용자 도메인이므로 '/' 그대로 */
  base: '/',
  lang: 'ko',
  locale: 'ko_KR',

  /* ---------- 디자인 ---------- */
  /** 대표 색상 (링크·강조색, 밝은 화면 기준). 어두운 화면 색은 global.css 의 --acc 에 있음 */
  primaryColor: '#2f45a8',

  /* ---------- 구조화 데이터 (검색엔진용) ---------- */
  /** 개인 홈페이지이므로 Person */
  schemaType: 'Person' as const,
  jobTitle: '',

  /* ---------- 연락처 ---------- */
  contact: {
    /**
     * 이메일은 수집 프로그램을 피하려고 조각으로 나눠 두고 화면에서만 합칩니다.
     * [아이디, 도메인] → 아이디@도메인. HTML·JSON-LD·llms.txt 에는 그대로 적지 않습니다.
     */
    emailParts: ['cjhaha', 'gmail.com'] as [string, string],
  },

  /* ---------- SNS (없는 건 빈 문자열) ---------- */
  social: {
    instagram: '',
    youtube: '',
    github: '',
  },

  /* ---------- 하단 문구 ---------- */
  footerNote: '2026',

  /* ---------- 방문 통계 ---------- */
  /** Cloudflare Web Analytics 토큰. 비우면 스크립트를 넣지 않음 */
  cloudflareAnalyticsToken: 'e535ecffa77f490b95700a487e896bbd',

  /* ---------- 검색엔진 소유 확인 ---------- */
  verification: {
    /** 네이버 서치어드바이저 → 사이트 등록 → HTML 태그의 content 값 */
    naver: '',
    /** 구글 서치콘솔 → URL 접두어 → HTML 태그의 content 값 */
    google: '',
  },

  /* ---------- 공유 이미지 ---------- */
  /** public 폴더에 넣은 1200x630 이미지 경로 (예: '/og-image.jpg'). 없으면 '' */
  ogImage: '',

  /* ---------- 메뉴 (한 페이지 안의 구역으로 이동) ---------- */
  nav: [
    { label: '책', href: '/#books' },
    { label: '음악', href: '/#music' },
    { label: '장소', href: '/#places' },
  ],
};

export default siteConfig;

/* ---------- SNS 표시 이름 (수정 불필요) ---------- */
export const socialLabels: Record<keyof typeof siteConfig.social, string> = {
  instagram: '인스타그램',
  youtube: '유튜브',
  github: 'GitHub',
};
