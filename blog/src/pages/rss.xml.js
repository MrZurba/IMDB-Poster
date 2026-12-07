import rss from '@astrojs/rss';
import { SITE, KIND, getPosts } from '../site';

export async function GET(context) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const posts = await getPosts();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.excerpt,
      pubDate: p.data.date,
      categories: [KIND[p.data.type], ...p.data.tags],
      link: `${base}/posts/${p.id}/`,
    })),
    customData: '<language>ar</language>',
  });
}
