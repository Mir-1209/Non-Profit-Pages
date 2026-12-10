/**
 * Single source of truth for organization-wide facts, links and numbers.
 * Everything here comes from GCL's official institutional profile — update
 * it here and every page follows.
 */

export const site = {
  name: 'Global Capital League',
  short: 'GCL',
  founder: 'Mirzo Abdulloev',
  founded: 2023,
  url: 'https://gcl-tm67.vercel.app',
  positioning: "One of Asia's largest youth-led financial literacy nonprofits.",
  philosophy: 'Money is a behavior. We teach it.',
  mission: 'Financial education without barriers.',
  legacy: 'Giving young people the opportunity to shape the world.',
  description:
    "Global Capital League (GCL) is one of Asia's largest youth-led financial literacy nonprofits — free financial education for 2,400+ young people across 14+ countries, Tajikistan's first Economics Olympiad, and research into the behavior behind money.",

  /** One inbox for everything. */
  email: 'globalcapitalleague@gmail.com',

  /**
   * Paste a hosted donation page here (Stripe Payment Link, Givebutter, Donorbox…).
   * While empty, every "Donate" button opens an email instead.
   */
  donateUrl: '',

  /** Optional hosted volunteer / chapter application form (Google Form, Tally…). */
  applyUrl: '',

  /** Leave a link empty to hide that network everywhere on the site. */
  social: {
    instagram: '',
    linkedin: '',
    telegram: '',
    youtube: '',
    tiktok: '',
  } as Record<string, string>,
} as const;

/** The four defining achievements. */
export const facts = {
  youth: { value: 2400, display: '2,400+', label: 'Young people educated', note: 'Direct educational reach — not impressions' },
  countries: { value: 14, display: '14+', label: 'Countries reached', note: 'International educational presence' },
  olympiad: { display: 'First', label: 'Economics Olympiad in Tajikistan', note: 'National academic milestone' },
  free: { display: 'Free', label: 'Financial education', note: 'Including remote and underserved regions' },
} as const;

/** Years since GCL was founded (2023) — updates itself every year. */
export const yearsActive = Math.max(1, new Date().getFullYear() - site.founded);

export const boilerplate =
  "Global Capital League (GCL) is one of Asia's largest youth-led financial literacy nonprofits. Founded by Mirzo Abdulloev, the organization has provided free financial education to more than 2,400 young people across 14+ countries, organized Tajikistan's first Economics Olympiad, and conducted research into cognitive biases, logical fallacies, and cultural influences on financial behavior. Through culturally adapted education, international chapters, and outreach to underserved communities, GCL works to expand access to financial and economic knowledge while creating opportunities for young people to lead lasting societal change.";

export function mailto(subject?: string, body?: string) {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const q = params.toString().replace(/\+/g, '%20');
  return `mailto:${site.email}${q ? `?${q}` : ''}`;
}

export const donateHref = site.donateUrl || mailto('Supporting Global Capital League');
export const applyHref = site.applyUrl || mailto('Joining Global Capital League', 'Name:\nCountry:\nHow I would like to contribute (teaching, research, curriculum, chapters, technology…):');

export const nav = [
  { href: '/', label: 'Home', note: '00' },
  { href: '/about', label: 'About', note: '01' },
  { href: '/research', label: 'Research', note: '02' },
  { href: '/olympiad', label: 'Olympiad', note: '03' },
  { href: '/chapters', label: 'Chapters', note: '04' },
  { href: '/team', label: 'Team', note: '05' },
  { href: '/press', label: 'Press', note: '06' },
  { href: '/get-involved', label: 'Get involved', note: '07' },
] as const;
