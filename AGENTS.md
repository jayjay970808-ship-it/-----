# AGENTS — 專案開發與交接指南

版本：0.1
日期：2025-10-13

目的：
這份檔案用於記錄目前專案的目標、設計決策、開發進度與如何繼續開發。任何接手的 AI 或開發者只要閱讀本檔即可快速上手。

## 專案簡述
- 名稱（暫定）：模考智慧分析與腦力激盪
- 類型：純前端 web 應用（使用 CDN 套件），資料儲存與即時同步使用 GUN.js
- 主要功能：成績輸入 → 規則式分析 → 建議/讀書計畫；聊天室（問題/回答/按讚/排序）

## 目前目標與優先級
1. 完成 `PRD.md`（產品需求規格） — Done
2. 建立前端骨架與表單 — Next
3. 用 TDD 實作分析邏輯與測試 — Next
4. 實作 GUN.js 聊天室與按讚功能 — Later

## 開發者環境與套件（建議）
- 使用瀏覽器直接開發，可用 Live Server 或簡單 HTTP 靜態伺服器
- 依賴（均用 CDN）：
  - Vue 3 (or React 可選，目前範例先用 Vue CDN)
  - GUN.js
  - Chart.js（視覺化成績/甘特圖）
  - Mocha + Chai（測試，透過 CDN）

## 專案檔案說明（預期）
- `index.html` — 入口檔，包含 CDN 引入與基本路由
- `styles.css` — 全域樣式
- `app.js` — 應用初始化、Vue components 與 GUN 初始化
- `lib/analysis.js` — 分析函式（單元測試目標）
- `tests/analysis.test.html` — 測試 runner（Mocha+Chai 若使用 CDN，建議用 html runner）
- `PRD.md` — 產品需求規格
- `AGENTS.md` — 本檔案

## 如何接手（步驟）
1. 閱讀 `PRD.md` 了解需求與驗收標準。
2. 啟動靜態伺服器（例如 `npx http-server` 或 VSCode Live Server）並打開 `index.html`。
3. 測試分析函式：打開 `tests/analysis.test.html`，應會顯示 Mocha 測試結果。
4. 如需修改資料結構，更新 `PRD.md` 的資料結構草案並同步到 GUN key 設計。

## 開發紀錄（Changelog）
- 2025-10-13：建立 `PRD.md` 與 `AGENTS.md`（初版）

## 設計決策備註
- 為了快速部署與簡單上手，所有套件均使用 CDN 引入，且不依賴任何後端。
- 導入 GUN.js 的好處：P2P 與前端資料持久化，方便聊天室與離線使用；限制：GUN 在某些網路下可能無法完全同步。

## 待辦（小結）
- 建立前端骨架（index.html, styles.css, app.js）
- 建立 `lib/analysis.js` 並以 TDD 撰寫測試
- 實作聊天室（GUN）與 UI 元件

---

如果你是接手的 AI：
1. 先讀 `PRD.md`，確認驗收標準。
2. 在變更資料結構前，先在 `AGENTS.md` 註明變更理由與 migration 策略。

聯絡：專案維護者（見 PRD）
