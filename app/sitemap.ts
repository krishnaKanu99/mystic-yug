import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', 'services', 'case-studies', 'about', 'pricing', 'blog', 'contact'];
  return routes.map((r) => ({
    url: `${SITE.url}/${r ? r + '/' : ''}`,
    changeFrequency: r === 'blog' ? 'weekly' : 'monthly',
    priority: r === '' ? 1 : 0.7,
  }));
}
