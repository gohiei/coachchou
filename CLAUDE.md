# 周教練桌球教室網站

Astro 純靜態網站，push 到 `main` 就會自動發布到 https://coachchou.com。沒有後端。

## 新增教練動態文章

- 在 `src/content/posts/` 新增一個 `.md` 檔，一篇一個。欄位與範例見 [README.md](README.md) 的「新增教練文章」。
- **不要**把文章寫進 `src/pages/news/index.astro`，也不要改 `src/pages/news/all/`。排序、最新 5 篇、分頁和網站地圖都會自動更新。
- 不要刪除舊文章，也不要改已發布文章的檔名或 `anchor`，否則分享出去的連結會失效。
- 影片放 `public/videos/`，執行 `node scripts/make-posters.mjs` 產生同檔名的 `.jpg` 封面。照片先轉 WebP、縮到需要的尺寸再放進 `public/images/`。
- 同一篇也發在 Threads 時要填 `threadsCode`，動態牆才不會重複顯示。
- `src/data/threads.json` 和 `public/threads-media/` 由 GitHub Actions 自動更新，不要手動改。

## 其他內容

- 課程、教室地址與時段、聯絡方式、比賽成績、家長評價：改 `src/data/site.ts`。
- 不顯示課程價格，只說明方案。
- 改樣式或新增頁面前先讀 [DESIGN.md](DESIGN.md)。

## 送出前

執行 `npm run build`，確認建置成功。文章欄位寫錯時建置會失敗，並指出是哪個檔案。
