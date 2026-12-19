import type { APIRoute } from 'astro';
import { getPosts, getQuotes } from '@/lib/api';
import { buildQuoteSlugMap } from '@/lib/slugs';
import { SITE_URL, CATEGORIES } from '@/config/seo';

export const prerender = false;

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

/**
 * Dynamic sitemap.
 *
 * The old version was a hardcoded array of 13 URLs — any article published
 * through the admin dashboard was invisible to Google until someone edited
 * this file by hand. It also used the non-www host, so every entry pointed at
 * a 307 redirect. Both problems are fixed here: URLs are generated from
 * SITE_URL and articles are pulled live from Supabase.
 */
export const GET: APIRoute = async () => {
  const today = new Date().toISOString().split('T')[0];
  const [posts, quotes] = await Promise.all([getPosts(), getQuotes()]);

  const staticPages: SitemapEntry[] = [
    { loc: `${SITE_URL}/`, lastmod: today, changefreq: 'daily', priority: '1.0' },
    { loc: `${SITE_URL}/edits`, lastmod: today, changefreq: 'daily', priority: '0.9' },
    { loc: `${SITE_URL}/quotes`, lastmod: today, changefreq: 'daily', priority: '0.8' },
    { loc: `${SITE_URL}/about`, lastmod: today, changefreq: 'yearly', priority: '0.6' },
    { loc: `${SITE_URL}/privacy`, lastmod: today, changefreq: 'yearly', priority: '0.5' },
    { loc: `${SITE_URL}/contact`, lastmod: today, changefreq: 'yearly', priority: '0.5' }
  ];

  const categoryPages: SitemapEntry[] = CATEGORIES.map((c) => ({
    loc: `${SITE_URL}/edits/category/${c.slug}`,
    lastmod: today,
    changefreq: 'weekly' as const,
    priority: '0.85'
  }));

  const articlePages: SitemapEntry[] = posts.map((p) => ({
    loc: `${SITE_URL}/edits/${p.slug}`,
    lastmod: (p.updated_at || p.created_at || new Date().toISOString()).split('T')[0],
    changefreq: 'monthly' as const,
    priority: '0.8'
  }));

  const quoteSlugs = buildQuoteSlugMap(quotes);
  const quotePages: SitemapEntry[] = quotes.map((q) => ({
    loc: `${SITE_URL}/quotes/${quoteSlugs.get(q.id)}`,
    lastmod: (q.created_at || new Date().toISOString()).split('T')[0],
    changefreq: 'yearly' as const,
    priority: '0.6'
  }));

  // De-duplicate by loc in case a post slug ever collides with a static route.
  const seen = new Set<string>();
  const all = [...staticPages, ...categoryPages, ...articlePages, ...quotePages].filter((u) => {
    if (seen.has(u.loc)) return false;
    seen.add(u.loc);
    return true;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml.trim(), {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=1800, s-maxage=1800'
    }
  });
};
