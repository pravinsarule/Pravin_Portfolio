import { siteUrl } from '../data/portfolioData';

export default function sitemap() {
  const routes = ['', '/about', '/project', '/certification', '/resume', '/contact'];
  const now = new Date().toISOString();

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}

