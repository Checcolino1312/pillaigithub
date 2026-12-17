import { SITE } from '@/lib/site';
import { SEO } from '@/lib/seo';

export default function sitemap() {
  return [
    {
      url: `${SITE.url}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      images: [`${SITE.url}${SEO.image.url}`],
    },
    {
      url: `${SITE.url}/llms.txt`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];
}
