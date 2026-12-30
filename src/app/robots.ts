import type { MetadataRoute } from 'next';
import { isLive, SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return isLive
    ? { rules: { userAgent: '*', allow: '/', disallow: ['/shop/admin', '/shop/cart', '/shop/checkout', '/shop/order/', '/api/'] }, sitemap: `${SITE_URL}/sitemap.xml` }
    : { rules: { userAgent: '*', disallow: '/' } };
}
