# Instagram 整合設定指南

網站已經設定好要顯示 `@goodie_guanyin` 的 Instagram 貼文。

## 🚀 快速說明

目前網站會嘗試自動載入 Instagram 貼文，但由於 Instagram 的限制，可能需要額外設定。

## 📋 兩種整合方式

### 方案一：使用第三方服務（目前使用）

網站目前使用第三方代理服務來獲取 Instagram 資料，這個方法：
- ✅ 不需要 API token
- ✅ 設定簡單
- ⚠️ 可能不穩定（依賴第三方服務）
- ⚠️ 可能有使用限制

### 方案二：使用 Instagram Basic Display API（推薦用於正式環境）

這是 Instagram 官方的解決方案，更穩定可靠。

#### 設定步驟：

1. **前往 Facebook Developers**
   - 網址：https://developers.facebook.com/
   - 登入你的 Facebook 帳號

2. **建立應用程式**
   - 點選「我的應用程式」→「建立應用程式」
   - 選擇「消費者」類型
   - 填寫應用程式名稱（例如：Goodie Guanyin Website）

3. **新增 Instagram Basic Display**
   - 在應用程式控制台中
   - 點選「新增產品」
   - 找到「Instagram Basic Display」並點選「設定」

4. **建立 Instagram 應用程式**
   - 填寫必要資訊：
     - Valid OAuth Redirect URIs: `https://yourdomain.com/`
     - Deauthorize Callback URL: `https://yourdomain.com/`
     - Data Deletion Request URL: `https://yourdomain.com/deletion`

5. **新增 Instagram 測試者**
   - 在「角色」→「Instagram 測試者」中
   - 新增你的 Instagram 帳號 `@goodie_guanyin`
   - 到 Instagram 設定中接受邀請

6. **產生 Access Token**
   - 在「Basic Display」設定中
   - 點選「產生權杖」
   - 複製產生的 Access Token

7. **更新網站設定**
   - 開啟 `src/main.js`
   - 找到這行：
     ```javascript
     const INSTAGRAM_ACCESS_TOKEN = 'YOUR_INSTAGRAM_ACCESS_TOKEN';
     ```
   - 替換成你的 Access Token：
     ```javascript
     const INSTAGRAM_ACCESS_TOKEN = '你的_ACCESS_TOKEN';
     ```

8. **儲存並重新載入**
   - 儲存檔案
   - 網站會自動重新載入並顯示你的 Instagram 貼文

## 🔄 Access Token 更新

Instagram Basic Display API 的 Access Token 有效期限為 60 天，到期前需要更新：

1. 使用長期權杖（推薦）
2. 定期更新 Access Token
3. 使用自動更新腳本

詳細說明：https://developers.facebook.com/docs/instagram-basic-display-api/guides/long-lived-access-tokens

## 📝 目前狀態

- ✅ Instagram 帳號：`@goodie_guanyin`
- ✅ 顯示數量：9 則貼文
- ✅ 排序方式：按時間新到舊
- ✅ 點擊可直接前往 Instagram 查看完整貼文

## 🎨 自訂設定

在 `src/main.js` 中可以調整：

```javascript
const INSTAGRAM_CONFIG = {
  username: 'goodie_guanyin',  // Instagram 帳號
  limit: 9,                     // 顯示貼文數量（建議 6-12）
};
```

## ❓ 常見問題

**Q: 為什麼看不到 Instagram 貼文？**
A: 可能是第三方服務暫時無法使用，建議設定官方 API。

**Q: Access Token 過期怎麼辦？**
A: 需要重新產生並更新到 `src/main.js` 中。

**Q: 可以顯示其他人的 Instagram 嗎？**
A: 只能顯示你擁有權限的帳號，或公開帳號（使用第三方服務）。

## 🔗 相關連結

- [Instagram Basic Display API 文件](https://developers.facebook.com/docs/instagram-basic-display-api)
- [Facebook Developers Console](https://developers.facebook.com/)
- [@goodie_guanyin Instagram](https://www.instagram.com/goodie_guanyin/)

---

如有任何問題，歡迎參考官方文件或尋求技術支援！
