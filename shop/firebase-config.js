// 貼上 Firebase 主控台「專案設定 → 一般 → 你的應用程式 → SDK 設定」的內容。
// 這些值可以公開，真正的保護在 firestore.rules。
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID",
};

// 只有這個 Google 帳號能開後台（要與 firestore.rules 裡的信箱一致）
export const ADMIN_EMAIL = "YOUR_EMAIL@gmail.com";
