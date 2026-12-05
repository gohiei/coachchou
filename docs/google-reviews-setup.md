# Google 地圖評論設定說明

首頁的「家長評價」會顯示兩間教室在 Google 地圖上的星等、評論數與最多 5 則評論。

**運作方式**：Google 的條款不允許把評論複製存檔，所以網站不存評論，而是訪客打開首頁、捲到「家長評價」時，才由訪客的瀏覽器即時向 Google 取得。一次只載入一間教室，按另一間的按鈕才載入另一間。

還沒設定、或 Google 那邊暫時取不到資料時，區塊會改顯示 `src/data/site.ts` 裡手動寫的星等摘要，以及「看 Google 評論」的連結，網站不會壞。

整個設定只需要做一次，大約 20～30 分鐘。需要一張信用卡綁定 Google 帳單（正常使用量在免費額度內，見最後的「費用」）。

> Google Cloud 的選單名稱偶爾會改版，如果找不到下面寫的名稱，找意思相近的項目即可。

## 一、建立 Google Cloud 專案

1. 用要管理網站的 Google 帳號登入 [Google Cloud Console](https://console.cloud.google.com/)。
2. 畫面最上方點「選取專案」→「新增專案」，名稱可以填「coachchou」，按「建立」。
3. 建好後確認最上方顯示的是這個專案。

## 二、綁定帳單

Google 地圖的 API 一定要綁帳單才能用，即使用量都在免費額度內。

1. 左上選單 ☰ →「帳單」。
2. 依畫面「連結帳單帳戶」或「建立帳單帳戶」，填信用卡資料。
3. **建議順手設預算提醒**：帳單 →「預算與快訊」→「建立預算」，金額填 **1 美元**，門檻保留 50%、90%、100%。超過時 Google 會寄信給你。

## 三、啟用兩個 API

到 ☰ →「API 和服務」→「程式庫」，分別搜尋並按「啟用」：

1. **Maps JavaScript API**（在網頁裡載入 Google 地圖的程式）
2. **Places API (New)**（取得星等與評論；注意要選有「(New)」的那個）

## 四、建立金鑰並加上限制

1. ☰ →「API 和服務」→「憑證」→「建立憑證」→「API 金鑰」。
2. 建好後點進這把金鑰（或按「編輯 API 金鑰」），名稱改成「coachchou 網站」。
3. **應用程式限制**選「網站」，加入這兩行（每行按一次「新增」）：
   ```
   https://coachchou.com/*
   https://www.coachchou.com/*
   ```
   之後如果換網域，也要把新網域加進來。
4. **API 限制**選「限制金鑰」，只勾 **Maps JavaScript API** 和 **Places API (New)**。
5. 按「儲存」，複製金鑰（`AIza` 開頭的一串字）。

這把金鑰會出現在網頁原始碼裡，這是 Google 瀏覽器金鑰的正常用法。因為上面限制了「只能從 coachchou.com、只能用這兩個 API」，別人拿去也無法在其他網站使用。

## 五、設定每日用量上限（確保不會被收費）

1. ☰ →「API 和服務」→「已啟用的 API 和服務」→ 點 **Places API (New)** →「配額與系統限制」（或 ☰ →「Google 地圖平台」→「配額」）。
2. 找到 **GetPlaceRequest per day**（每日 GetPlace 要求數），勾選後按「編輯配額」，填 **30**，送出。
3. 同一頁的 **GetPlaceRequest per minute**（每分鐘）也可以順手設成 **10**，避免短時間被大量呼叫。

為什麼是 30：每月免費 1,000 次，除以 31 天約 32 次，設 30 就算每天都用滿也不會超過免費額度。用完當天的額度後，後來的訪客只會看到「看 Google 評論」的連結，隔天自動恢復。之後如果流量變大、願意付一點費用，再把數字調高即可。

## 六、找兩間教室的 Place ID

1. 打開 Google 的 [Place ID Finder](https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder)。
2. 在地圖上方的搜尋框輸入 **周教練 桌球教室本部**，從下拉選單點選正確的地點。
3. 地圖上會跳出資訊框，複製 **Place ID**（`ChIJ` 開頭）。這是**精誠教室**。
4. 再搜尋 **周教練桌球教室河南分部**，複製它的 Place ID。這是**河南教室**。

## 七、加到 GitHub

1. 到 repo 的 **Settings → Secrets and variables → Actions**，切到 **Variables** 分頁（不是 Secrets）。
2. 按 **New repository variable**，新增這三個：

   | Name | Value |
   | --- | --- |
   | `GOOGLE_MAPS_BROWSER_KEY` | 第四步的金鑰 |
   | `PLACE_ID_JINGCHENG` | 精誠教室的 Place ID |
   | `PLACE_ID_HENAN` | 河南教室的 Place ID |

3. 到 **Actions → Build and deploy → Run workflow**，手動重新發布一次。完成後打開網站首頁，捲到「家長評價」就會看到評論。

## 費用

- 星等與評論屬於 Google 的「Place Details Enterprise + Atmosphere」計費項目，**每月前 1,000 次免費**，超過後每 1,000 次 25 美元（2026 年 12 月 Google 價目表）。
- 每位訪客捲到「家長評價」算 1 次，按另一間教室再算 1 次；同一頁面內切回來不會重算。
- 第五步設了每日 30 次上限，所以每月最多約 930 次，不會超過免費額度。預算提醒是第二道保險。
- 如果常常一到下午就用完當天額度（評論區變成只剩連結），代表流量變大了，可以再討論要調高上限，或改成按按鈕才載入。
- 只載入 Maps JavaScript API、不顯示地圖，不會產生地圖費用。

## 疑難排解

- **區塊只顯示連結、沒有評論**：用瀏覽器開發者工具的 Console 看錯誤訊息。常見原因：
  - `RefererNotAllowedMapError`：第四步的網站網址沒填對。
  - `ApiNotActivatedMapError` 或 Places 相關錯誤：第三步的 API 沒啟用。
  - `BillingNotEnabledMapError`：帳單沒綁好。
- **教室名稱或地點換了**：重做第六步，更新 GitHub 的 Variables，再手動執行一次 workflow。
