import { SITE_NAME, content, paths, type Locale } from '../data/content';
import { getPosts, postPath } from './blog';

const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };
const escapeXml = (value: string) => value.replace(/[&<>"']/g, (char) => entities[char]);

export async function rssResponse(locale: Locale, site: URL | undefined): Promise<Response> {
  if (!site) throw new Error('RSS needs `site` in astro.config.mjs');
  const { blog } = content[locale];
  const url = (path: string) => new URL(path, site).href;
  const items = (await getPosts(locale)).map((post) => `
    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${url(postPath(post))}</link>
      <guid isPermaLink="true">${url(postPath(post))}</guid>
      <description>${escapeXml(post.data.description)}</description>
      <pubDate>${post.data.date.toUTCString()}</pubDate>
    </item>`).join('');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${blog.title} — ${SITE_NAME}`)}</title>
    <link>${url(paths[locale].blog)}</link>
    <description>${escapeXml(blog.description)}</description>
    <language>${locale}</language>
    <atom:link href="${url(paths[locale].rss)}" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>
`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
