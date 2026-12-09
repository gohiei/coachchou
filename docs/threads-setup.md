# Threads 動態牆設定說明

網站是純靜態網頁。GitHub Actions 每小時用權杖檢查一次 @tabletennischou 的貼文，有新貼文（或刪文、改文字）才重新建置網站並發布到 GitHub Pages，沒變動就不重建。權杖只存在 GitHub Secrets，不會出現在程式碼或網頁上。

整個設定只需要做一次，大約 15～20 分鐘。

> Meta 後台的選單名稱偶爾會改版，如果找不到下面寫的名稱，找意思相近的項目即可。

## 一、建立 Meta App（由管理網站的人操作）

1. 到 [Meta for Developers](https://developers.facebook.com/apps/) 登入，按「建立應用程式」。
2. 使用案例選 **Access the Threads API（存取 Threads API）**。
3. App 名稱可以填「周教練網站」，其他依畫面完成建立。
4. 在「使用案例 → Access the Threads API → 自訂」裡確認已勾選 `threads_basic` 權限。這是唯一需要的權限。

不需要送 Meta 審核：讀取「測試者自己的貼文」不需要進階存取權限。

## 二、把教練帳號加為測試者

1. 在 App 後台的「應用程式角色 → 角色」，新增 **Threads Tester**，輸入 `tabletennischou`。
2. 由教練（或能登入 @tabletennischou 的人）打開 Threads：**設定 → 帳號 → 網站權限 → 邀請**，接受邀請。

## 三、產生長效權杖

1. 回到 App 後台的「Access the Threads API → 設定」，找到 **User Token Generator（用戶權杖產生器）**，對 @tabletennischou 按「產生權杖」，用該帳號登入授權。
2. 複製產生的權杖。**不要貼到聊天、Email 或任何文件裡**，下一步直接存進 GitHub。

產生器給的若是短效權杖（1 小時），可以在自己電腦的終端機換成 60 天的長效權杖：

```bash
curl -s "https://graph.threads.com/access_token?grant_type=th_exchange_token&client_secret=<App 密鑰>&access_token=<短效權杖>"
```

App 密鑰在「應用程式設定 → 基本資料」。回傳結果裡的 `access_token` 就是長效權杖。

## 四、GitHub 設定

到 repo 的 **Settings**：

1. **Pages**：Source 選 **GitHub Actions**。
2. **Secrets and variables → Actions → New repository secret**，新增兩個：
   - `THREADS_ACCESS_TOKEN`：第三步的長效權杖。
   - `SECRETS_PAT`：給每月自動續期用的 GitHub 金鑰，做法如下。

### 建立 SECRETS_PAT

1. 到 GitHub 個人 **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**。
2. Repository access 只選 `coachchou`。
3. Permissions 只開 **Secrets：Read and write**，其他都不要開。
4. 到期日可以設最長，並在行事曆記下到期前更換。

## 五、確認運作

1. 到 repo 的 **Actions → Build and deploy → Run workflow** 手動跑一次。
2. 成功後網站的「教練動態」會出現最新貼文。
3. 之後每小時自動檢查，有新貼文才更新；每月 1 日會自動續期權杖。

## 出問題時

- **Actions 顯示「Threads 貼文抓取失敗」**：網站會繼續顯示上次的貼文。最常見的原因是權杖過期（超過 60 天沒有續期），重做第三步並更新 `THREADS_ACCESS_TOKEN` 即可。
- **Refresh Threads token 失敗**：檢查 `SECRETS_PAT` 是否過期或權限不足。
- 只會顯示公開貼文；轉發別人的貼文不會顯示。
