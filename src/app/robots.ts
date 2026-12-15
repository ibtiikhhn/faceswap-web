import type { MetadataRoute } from 'next';
import { absoluteUrl, publicIndexingEnabled } from '@/lib/seo';
export default function robots(): MetadataRoute.Robots {
  // Public pages remain crawlable so crawlers can read staging's noindex metadata.
  // Payload serves public article images under the API prefix.
  return { rules: { userAgent: '*', allow: ['/', '/api/media/file/'], disallow: ['/api/', '/admin/'] },
    ...(publicIndexingEnabled() ? { sitemap: absoluteUrl('/sitemap.xml') } : {}) };
}
