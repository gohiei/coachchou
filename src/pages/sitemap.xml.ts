// 網站地圖：列出所有頁面，讓 Google 知道要收錄哪些網址。
// 不放 lastmod：網站每小時重建，日期天天變會讓 Google 不信任這個欄位。
// 新增頁面時，記得也加到 site.ts 的 nav（這裡依 nav 產生）；全部文章的分頁會自動列入。
import type { APIRoute } from 'astro';
import { nav } from '../data/site';
import { getPosts, listPath, PAGE_SIZE } from '../data/posts';

export const GET: APIRoute = async ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const listPages = Math.ceil((await getPosts()).length / PAGE_SIZE);
  const paths = [...nav.map((n) => n.href), ...Array.from({ length: listPages }, (_, i) => listPath(i + 1))];
  const urls = paths
    .map((path) => {
      const loc = new URL(base + path, site).href;
      return `  <url><loc>${loc}</loc></url>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
