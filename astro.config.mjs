import { defineConfig } from 'astro/config';

// 正式網址：https://coachchou.com（DNS 在 Cloudflare，網站放在 GitHub Pages）。
// 要暫時改回 GitHub 預設網址時，把 SITE 設成 https://gohiei.github.io、BASE 設成 /coachchou。
export default defineConfig({
  site: process.env.SITE || 'https://coachchou.com',
  base: process.env.BASE || '/',
  output: 'static',
});
