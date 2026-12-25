import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/config';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
 return ['', 'privacy/', 'terms/', 'status/'].map(path => ({url:siteUrl+'/'+path}));
}
