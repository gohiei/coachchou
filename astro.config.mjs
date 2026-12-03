import { defineConfig } from 'astro/config';

// GitHub Pages 網址：https://<帳號>.github.io/<repo>/
// 之後改用自訂網域時，把 SITE 設成網域、BASE 設成 '/' 即可。
export default defineConfig({
  site: process.env.SITE || 'https://gohiei.github.io',
  base: process.env.BASE || '/coachchou',
  output: 'static',
});
