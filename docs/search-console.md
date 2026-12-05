# 登錄 Google Search Console

讓 Google 更快收錄網站，並看到大家用什麼關鍵字搜尋到網站。只需要做一次，約 10 分鐘。

1. 用管理網站的 Google 帳號打開 [Google Search Console](https://search.google.com/search-console)。
2. 按「新增資源」。網域在 Cloudflare，建議選左邊的 **網域**，輸入 `coachchou.com`，照畫面把一筆 TXT 記錄加到 Cloudflare 的 DNS，回來按「驗證」，就完成了（不需要改網站）。
   - 若選右邊的 **網址前置字元**，就輸入 `https://coachchou.com/`，再做第 3 步。
3. （只有選「網址前置字元」才需要）驗證方式選 **HTML 標記**，會拿到一行 `<meta name="google-site-verification" content="……">`。把 `content` 裡那串字傳給維護網站的人（或請 Claude）加到網站上，發布後回到 Search Console 按「驗證」。
4. 驗證成功後，左邊選單「Sitemap」，輸入 `sitemap.xml`，按「提交」。

robots.txt 也會告訴搜尋引擎 sitemap 的位置，但主動提交可以讓 Google 更快收錄。

## 在地搜尋

「台中 兒童桌球」這類搜尋，影響最大的是兩館的 **Google 商家檔案**：營業時間正確、照片多、持續有新評論、回覆評論。商家檔案的「網站」欄位記得填上本站網址。
