import type { APIRoute } from 'astro';
import { SITE } from '../site';

// Production lets crawlers in and points them at the sitemap. Deploy previews and branch deploys
// also carry a noindex tag (Seo.astro), so they stay out of search results.
export const GET: APIRoute = () =>
  new Response(
    SITE.indexable
      ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE.siteUrl}/sitemap-index.xml\n`
      : 'User-agent: *\nDisallow: /\n',
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
