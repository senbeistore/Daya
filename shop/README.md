# 仙貝 下單頁＋後台統計

- `index.html`：客人下單頁（點顏色加件數、送出訂單）
- `admin.html`：後台，即時統計（款式、顏色件數、買家明細、收款勾選、CSV）
- `products.js`：款式／價格／顏色，改這個檔即可
- `firebase-config.js`：Firebase 設定與管理員 Gmail
- `firestore.rules`：資料庫規則（客人只能新增訂單，只有管理員能讀）

## Google 表單模式（客人按送出直接進後台，免複製）

1. 建立 Google 表單，兩個「簡答／段落」題目，標題分別為「名稱」「訂單」。
2. 表單「回覆」→ 連結到試算表；試算表「檔案 → 分享 → 發布到網路」，選該工作表與 CSV，取得連結。
3. 表單右上 ⋮ →「取得預先填入的連結」，兩題各填 A、B，取得連結，從中找出 `entry.數字`。
4. 把表單 `formResponse` 網址、兩個 entry、CSV 連結填進 `order-config.js`。

## 預設用法（免設定，LINE 貼上）

1. 客人在 `index.html` 選款，按「產生訂單，傳到 LINE」，用 LINE 傳到你的群組。
2. 你把群組裡的訂單訊息整段複製，貼到 `admin.html` 按「統計」，即可看到款式、顏色件數與買家明細（重複單號自動略過）。
3. 貼上的內容只存在你這支瀏覽器，不會上傳。

## 進階：即時後台（需 Firebase，可選）

填好 `firebase-config.js` 後，客人按送出會直接寫入資料庫，後台登入後即時更新，不必貼訊息。

## 設定步驟（一次性）

1. [Firebase 主控台](https://console.firebase.google.com) 建立專案。
2. Build → Firestore Database → 建立資料庫（正式模式）。
3. Build → Authentication → 登入方式 → 啟用 Google；Settings → 授權網域 加入 `senbeistore.github.io`。
4. 專案設定 → 你的應用程式 → 新增網頁應用程式，把 SDK 設定貼進 `firebase-config.js`，並填入 `ADMIN_EMAIL`。
5. Firestore → 規則：貼上 `firestore.rules`（把 `YOUR_EMAIL@gmail.com` 換成同一個信箱）→ 發布。
6. 推到 GitHub，Settings → Pages 選分支啟用。
   - 客人連結：`https://senbeistore.github.io/<repo>/`
   - 後台連結：`https://senbeistore.github.io/<repo>/admin.html`

## 備註

- 金額後台一律以 `products.js` 的價格計算，客人端寫入的金額不採用。
- 不能直接雙擊開啟檔案（瀏覽器會擋 ES module），需透過 GitHub Pages 或本機 `python3 -m http.server`。
