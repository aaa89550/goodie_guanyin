# 🌤 Goodie Guanyin - 手作風格個人品牌網站

一個充滿手作拼貼風格的個人品牌網站，靈感來自學生手工海報與剪貼簿美學。

## ✨ 特色

- 🎨 **手作拼貼風格** - 紙張陰影、手繪邊框、膠帶裝飾
- 🌤 **天空藍配色** - 溫暖友善的配色方案
- 📷 **Instagram 整合** - 展示最新的 IG 貼文
- 📱 **響應式設計** - 支援各種裝置尺寸
- ⚡ **現代化技術** - Vite + Tailwind CSS

## 🎨 設計風格

### 配色方案

- **天空藍系**: `#CFE8F9` / `#8EC5E8` / `#5DA9D6`
- **雲白背景**: `#F8FBFF` / `#F2F5F7`
- **手作紙張色**: `#FAF7F2` / `#EFE8DC`
- **草地綠**: `#6E9F63` / `#3E6B3F`
- **溫暖人物色**: `#D8C3A5` / `#8B6F56` / `#F1B98A`

### 視覺元素

- 藍天白雲背景
- 紙張剪裁拼貼佈局
- 手寫或手繪風格字體
- 略帶不完美的佈局保持手作感
- 混合照片剪貼與塗鴉裝飾
- 柔和的陰影效果
- 圓形貼紙與膠帶元素

## 🚀 快速開始

### 安裝依賴

```bash
npm install
```

### 啟動開發伺服器

```bash
npm run dev
```

網站將在 `http://localhost:3000` 啟動。

### 建置生產版本

```bash
npm run build
```

建置後的檔案會在 `dist/` 資料夾中。

### 預覽建置結果

```bash
npm run preview
```

## 📷 Instagram 整合設定

網站支援兩種方式顯示 Instagram 貼文：

### 方案一：使用 Instagram Basic Display API（推薦）

1. 前往 [Facebook Developers](https://developers.facebook.com/)
2. 建立應用程式並設定 Instagram Basic Display
3. 取得 Access Token
4. 在 `src/main.js` 中替換 `YOUR_INSTAGRAM_ACCESS_TOKEN`

```javascript
const INSTAGRAM_CONFIG = {
  accessToken: '你的_ACCESS_TOKEN',
  limit: 6,
};
```

### 方案二：使用靜態展示

如果還沒設定 API，網站會自動顯示靜態預覽內容。你可以在 `src/main.js` 的 `loadStaticInstagramPosts()` 函數中自訂展示內容。

## 🛠 自訂設定

### 修改個人資訊

編輯 [index.html](index.html) 中的以下部分：

- **網站標題**: `<title>` 標籤
- **關於我**: `#about` 區塊
- **作品集**: `#works` 區塊
- **聯絡方式**: `#contact` 區塊中的連結

### 調整顏色

所有顏色都定義在 [tailwind.config.js](tailwind.config.js) 中，可以輕鬆修改：

```javascript
colors: {
  sky: {
    light: "#CFE8F9",
    DEFAULT: "#8EC5E8",
    deep: "#5DA9D6",
  },
  // ... 其他顏色
}
```

### 新增特效

在 [src/style.css](src/style.css) 中已定義多種手作風格的 CSS class：

- `.paper-card` - 紙張卡片效果
- `.handmade-border` - 手繪邊框
- `.tape` - 膠帶裝飾
- `.sticker` - 貼紙效果
- `.cloud-bg` - 雲朵背景
- `.doodle-line` - 手繪線條

## 📁 專案結構

```
goodie_guanyin/
├── index.html              # 主頁面
├── src/
│   ├── style.css          # 樣式表（含 Tailwind）
│   └── main.js            # JavaScript 功能
├── package.json           # 專案設定
├── tailwind.config.js     # Tailwind 設定
├── postcss.config.js      # PostCSS 設定
├── vite.config.js         # Vite 設定
└── README.md              # 說明文件
```

## 🌟 功能清單

- [x] 響應式設計
- [x] 手作拼貼風格
- [x] 天空藍配色系統
- [x] Instagram 整合
- [x] 平滑捲動
- [x] 手機選單
- [x] 視差效果
- [ ] 深色模式（可選）
- [ ] 多語言支援（可選）

## 📝 授權

© 2026 Goodie Guanyin. All rights reserved.

---

Made with ❤️ and ✂️