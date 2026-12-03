# 周教練桌球教室網站

用 [Astro](https://astro.build/) 產生的純靜態網站，發布在 GitHub Pages。

「教練動態」區塊顯示教練 Threads（@tabletennischou）的最新貼文。貼文由 GitHub Actions 每小時抓取一次後重新建置網站，網頁本身不呼叫 Threads，也沒有後端。設定方式見 [docs/threads-setup.md](docs/threads-setup.md)。

## 本機開發

```bash
npm install
npm run dev
```

要在本機抓真實貼文：

```bash
THREADS_ACCESS_TOKEN=<權杖> npm run fetch:threads
```

## 檔案說明

- `src/pages/index.astro`：首頁（課程介紹、教練動態、聯絡方式）
- `src/components/ThreadsFeed.astro`：動態牆
- `src/data/threads.json`：抓下來的貼文（由 workflow 自動更新）
- `scripts/fetch-threads.mjs`：抓貼文與圖片
- `scripts/refresh-token.mjs`：續期 Threads 權杖
- `.github/workflows/deploy.yml`：每小時抓貼文、建置、發布
- `.github/workflows/refresh-token.yml`：每月續期權杖
