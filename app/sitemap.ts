import type { MetadataRoute } from 'next';
import { absoluteUrl } from '../lib/paths';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['/', '/services/', '/fees/', '/tax-dates/', '/contact/'];
  return routes.flatMap(path => {
    const url = absoluteUrl(path);
    return url ? [{ url, lastModified: new Date() }] : [];
  });
}
