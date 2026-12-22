import { es } from './es';
import { en } from './en';

export type Lang = 'es' | 'en';
export type Page = '' | 'ultima-zona' | 'icepresenter' | 'riftbastion';
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const texts = (lang: Lang) => (lang === 'en' ? en : es);
/** Spanish lives at the root, English under /en/. */
export const url = (lang: Lang, page: Page = '') => `${base}/${lang === 'en' ? 'en/' : ''}${page ? `${page}/` : ''}`;
export const langPaths = () => [
  { params: { lang: undefined }, props: { lang: 'es' as Lang } },
  { params: { lang: 'en' }, props: { lang: 'en' as Lang } },
];
