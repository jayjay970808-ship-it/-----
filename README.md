# 模考智慧分析與腦力激盪（純前端示範）

此專案為純前端的模考成績分析與討論平台示範，使用 CDN 套件與 GUN.js 作為前端即時儲存。主要目標為示範功能與 TDD 流程。

快速啟動

1. 在專案根目錄啟動簡單靜態伺服器（任一方式）：

   - 使用 Node.js 的 http-server：

     ```powershell
     npx http-server . -p 8080
     ```

   - 或者使用 VSCode 的 Live Server 外掛。

2. 開啟瀏覽器並訪問 `http://localhost:8080/index.html`。

執行測試

1. 啟動靜態伺服器後，開啟 `http://localhost:8080/tests/analysis.test.html`。
2. 測試使用 Mocha + Chai（CDN），會在頁面上顯示結果。

開發流程（建議）

- 先在 `lib/analysis.js` 撰寫分析邏輯，並在 `tests/analysis.test.html` 補上單元測試。
- 使用 TDD：先寫測試、再實作，確保行為符合 PRD。

檔案說明

- `index.html` — 應用入口，引用 CDN
- `styles.css` — 樣式
- `app.js` — Vue 應用與主要 UI
- `lib/analysis.js` — 分析邏輯（可覆寫/擴充）
- `tests/analysis.test.html` — Mocha 測試頁面
- `PRD.md`, `AGENTS.md` — 需求與交接文件
