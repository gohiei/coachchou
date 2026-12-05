// robots.txt：允許所有搜尋引擎收錄，並告訴它網站地圖的位置。
// 注意：搜尋引擎只讀網域根目錄的 robots.txt。網站還在 gohiei.github.io/coachchou/ 底下時這個檔案不會被讀到，
// 改用自訂網域（BASE 設成 '/'）後才會生效；在那之前請到 Google Search Console 直接提交 sitemap.xml。
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const sitemap = new URL(base + 'sitemap.xml', site).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
