# 數理閱卷室 · 中學數學（必修部分）AI 改卷與類題練習工具

專為香港中學數學必修部分（初中中一至中三、高中 HKDSE 必修部分中四至中六）設計的通用 AI 改卷與類似題目閉環練習系統，支援**教師與學生分權帳戶管理**及**學校 Google Drive 自動同步**。

## 核心功能

- **教師與學生分權登入系統**：
  - **教師帳戶**：管理全校學生帳戶（單個新增、從 Excel 貼上**批量建立全班帳戶**並下載帳號密碼表 CSV、重設密碼、停用／刪除帳戶）、檢視**全班與個別學生統計數據**、匯出 Excel CSV、設定 AI 引擎及學校 Google Drive 同步。
  - **學生帳戶**：登入後自動鎖定班別／學號／姓名（無需重複輸入，防亂填與防冒充）；無法進入教師設定或查看他人成績；擁有獨立個人錯題本與 A4 PDF 匯出，並可自行更改密碼。
  - **防濫用限流保護**：自動節流學生端 AI 呼叫頻率（每分鐘上限 6 次、每小時 45 次），保障老師 Gemini API 配額。
- **通用 AI 改卷與學生自對 Marking Scheme 雙模式**：
  - 內置香港中學數學必修 26 個課程課題與示範題庫，支援**自訂文字／LaTeX 題目**及**多頁手寫答卷相片**（自動壓縮、支援手機拍照與 `Ctrl+V` 貼圖）。
  - 支援 **AI 視覺逐行批改（M/A 分）** 及零 API 費用的 **學生自對 Marking Scheme 勾選計分**。
- **雙重驗算「類似題目」閉環練習**：
  - 批改後一鍵生成**鞏固基礎**、**同級類題**或**進階挑戰**全新變形題，經獨立 `temperature: 0` 二次驗算確保答案準確，頂部追蹤「練習鏈進度」。
- **一鍵匯出 A4 PDF 錯題本與 PWA 支援**：
  - 支援匯出單題／練習鏈／個人未滿分錯題本 A4 PDF（完整保留繁體中文與 KaTeX 公式排版＋學生訂正留白線）。
  - 內置 `manifest.webmanifest`，學生可於手機／iPad「加入主畫面」當 App 使用。
- **學校 Google Drive 自動同步與免費版重啟自動還原**：
  - 透過 [google-apps-script/Code.gs](./google-apps-script/Code.gs) 自動維護 3 張工作表：`作答明細`、`全班錯題統計`、`學生帳戶備份`。即使 Render 免費版休眠重啟，系統亦會自動從學校 Google Drive 還原學生帳戶與作答紀錄！

## 部署到 Render 建議環境變數（Environment Variables）

| 變數名稱 | 說明 |
| --- | --- |
| `TEACHER_USERNAME` | 教師登入帳號（預設 `teacher`） |
| `TEACHER_PASSWORD` | 教師登入密碼（**強烈建議自訂**，未設定時預設 `math2026`） |
| `SESSION_SECRET` | 登入簽章密鑰（`render.yaml` 會自動生成） |
| `SCHOOL_NAME` | 選填，自訂標題前綴（例如 `YCKMC`） |
| `GEMINI_API_KEY` | Google Gemini API Key |
| `GDRIVE_WEBHOOK_URL` | 學校 Google Apps Script `/exec` 網址 |
| `GDRIVE_SECRET` | 選填，與 `Code.gs` 內 `SECRET_TOKEN` 一致 |

## 本機啟動

需要 Node.js 18 或以上版本（零外部套件依賴）：

```bash
npm start
```
