// robots.txt：允許所有搜尋引擎收錄，並告訴它網站地圖的位置。
// 搜尋引擎只讀網域根目錄的 robots.txt，所以網站必須放在網域根目錄（BASE = '/'）才會生效。
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const sitemap = new URL(base + 'sitemap.xml', site).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
