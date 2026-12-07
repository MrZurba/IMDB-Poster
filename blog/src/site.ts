import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type Kind = Post['data']['type'];

export const SITE = {
  title: 'هوامش',
  tagline: 'ما يبقى بعد إطفاء الشاشة وإغلاق الكتاب',
  description: 'مدونة شخصية لقراءات سينمائية ومراجعات كتب وأفكار عامة.',
  // ضع هنا رابط نموذج الاشتراك من Buttondown أو غيره لإظهار قسم النشرة البريدية
  newsletterAction: '',
};

export const KIND: Record<Kind, string> = {
  film: 'قراءة سينمائية',
  book: 'مراجعة كتاب',
  idea: 'أفكار',
  cross: 'تقاطعات',
};

export const SECTIONS = [
  { slug: 'cinema', title: 'سينما', type: 'film', desc: 'قراءات في الأفلام: ما تقوله الصورة حين يصمت الحوار.' },
  { slug: 'books', title: 'كتب', type: 'book', desc: 'مراجعات لكتب قرأتها ببطء، مع ما علّمت عليه.' },
  { slug: 'ideas', title: 'أفكار', type: 'idea', desc: 'ملاحظات حرة عن المشاهدة والقراءة والحياة بينهما.' },
  { slug: 'crossings', title: 'تقاطعات', type: 'cross', desc: 'حين يلتقي كتاب بفيلم: الرواية في مقابل اقتباسها.' },
] as const;

export const sectionOf = (t: Kind) => SECTIONS.find((s) => s.type === t)!;

/** Prefix an internal path with the configured base (needed on GitHub Pages). */
export const url = (path = '/') => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

export const postUrl = (p: Post) => url(`/posts/${p.id}/`);
export const tagUrl = (t: string) => url(`/tags/${encodeURIComponent(t)}/`);

export const minutesLabel = (n: number) =>
  n === 1 ? 'دقيقة واحدة' : n === 2 ? 'دقيقتان' : n <= 10 ? `${n} دقائق` : `${n} دقيقة`;

const fmt = new Intl.DateTimeFormat('ar-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });
export const formatDate = (d: Date) => fmt.format(d);

export const readingMinutes = (p: Post) =>
  Math.max(1, Math.round(((p.body ?? '') + (p.data.spoiler ?? '')).split(/\s+/).length / 180));

export async function getPosts() {
  const all = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
