// 網站地圖：列出所有頁面，讓 Google 知道要收錄哪些網址。
// 新增頁面時，記得也加到 site.ts 的 nav（這裡依 nav 產生）。
import type { APIRoute } from 'astro';
import { nav } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const today = new Date().toISOString().slice(0, 10);
  const urls = nav
    .map((n) => {
      const loc = new URL(base + n.href, site).href;
      return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod></url>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
