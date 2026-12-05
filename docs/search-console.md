# 登錄 Google Search Console

讓 Google 更快收錄網站，並看到大家用什麼關鍵字搜尋到網站。只需要做一次，約 10 分鐘。

1. 用管理網站的 Google 帳號打開 [Google Search Console](https://search.google.com/search-console)。
2. 按「新增資源」，選右邊的 **網址前置字元**，輸入 `https://gohiei.github.io/coachchou/`。
3. 驗證方式選 **HTML 標記**，會拿到一行 `<meta name="google-site-verification" content="……">`。把 `content` 裡那串字傳給維護網站的人（或請 Claude）加到網站上，發布後回到 Search Console 按「驗證」。
4. 驗證成功後，左邊選單「Sitemap」，輸入 `sitemap.xml`，按「提交」。

網站還在 `gohiei.github.io/coachchou/` 底下時，搜尋引擎不會讀到我們的 robots.txt（它只看網域根目錄），所以第 4 步一定要做。改用自訂網域後就不受這個限制。

## 在地搜尋

「台中 兒童桌球」這類搜尋，影響最大的是兩館的 **Google 商家檔案**：營業時間正確、照片多、持續有新評論、回覆評論。商家檔案的「網站」欄位記得填上本站網址。
