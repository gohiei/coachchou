# 周教練桌球教室網站

用 [Astro](https://astro.build/) 產生的純靜態網站，發布在 GitHub Pages。

「教練動態」區塊顯示教練 Threads（@tabletennischou）的最新貼文。貼文由 GitHub Actions 每小時檢查一次，有新貼文才重新抓取並建置網站，網頁本身不呼叫 Threads，也沒有後端。設定方式見 [docs/threads-setup.md](docs/threads-setup.md)。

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
- `src/content/posts/`：教練自己的文章，一篇一個 `.md` 檔
- `src/pages/news/`：教練動態（最新 5 篇 + Threads）與全部文章（每頁 10 篇，篇數在 `src/data/posts.ts` 調整）
- `src/data/threads.json`：抓下來的貼文（由 workflow 自動更新）
- `scripts/fetch-threads.mjs`：抓貼文與圖片
- `scripts/refresh-token.mjs`：續期 Threads 權杖
- `scripts/check-threads.mjs`：排程用的輕量檢查，比對最新貼文是否有變
- `.github/workflows/deploy.yml`：每小時檢查貼文，有新貼文或 push 時才建置、發布
- `.github/workflows/refresh-token.yml`：每月續期權杖

## 修改網站內容

課程、教室地址與時段、聯絡方式、比賽成績、家長評價都在 `src/data/site.ts`。
標 `TODO` 的是還需要教練確認的暫定內容，網站上會用黃色虛線框「待補」標出來。

## 新增教練文章

在 `src/content/posts/` 新增一個 `.md` 檔，不用改任何頁面。教練動態頁會自動顯示最新 5 篇，其餘在「全部文章」。

檔名用 `日期-英文代號.md`，例如 `2027-01-05-training.md`。同一天有多篇時在日期後加數字，數字大的排前面，例如 `2027-01-05-2-award.md`。

```markdown
---
title: "文章標題"
date: 2027-01-05
videos:
  - src: videos/training-2027-01-05.mp4
    label: "影片內容的簡短說明"
tags: ["周教練桌球教室", "扎根基本功"]
threadsCode: Dhhj7sDjCVx
---

第一段文字。

第二段文字，[官方 LINE 預約體驗課](https://line.me/R/ti/p/@gpe6635w)。
```

- 除了 `title` 和 `date`，其他欄位都可以省略。
- 影片放 `public/videos/`，並執行 `node scripts/make-posters.mjs` 產生同檔名的 `.jpg` 封面。
- 放照片時把 `videos` 換成 `image`，填 `src`、`alt`、`width`、`height`；橫式的時間表加上 `wide: true` 會放大到整個寬度。
- `threadsCode` 是同一篇 Threads 貼文網址 `/post/` 後面的代碼，填了動態牆就不會重複顯示。
- 分享單篇的連結是 `https://coachchou.com/news/#檔名（不含 .md）`，文章移到後面的分頁時會自動轉過去。舊文章用 `anchor` 保留原本的代號，發布後檔名和 `anchor` 都不要改。
