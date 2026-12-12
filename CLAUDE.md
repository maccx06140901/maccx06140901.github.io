# CLAUDE.md — Max Chyn 個人網站

這份檔案是給 Claude Code 的專案說明。每次開始工作前先讀完，做任何決定都以這裡為準；跟這份檔案衝突的需求，先問我。

## 1. 專案目標

- 這是我（覃家璿 Max Chyn，資工系大三）的個人 portfolio 網站，寒假（2026-27）完成第一版。
- 主要讀者：實習 / 工作的面試官和 HR、教授。他們只會花大約 30 秒掃過首頁。
- 首頁要讓人一眼看到：我是誰、會什麼、做過什麼、怎麼聯絡我。
- 技術定位還沒定，**以專案為主**，不要在文案裡替我貼「embedded 工程師」「AI 工程師」之類的標籤。
- 網站要解決的問題：履歷上的一行字證明不了能力，所以專案頁要講清楚 problem → approach → challenges → result，以及**我負責哪一部分**。

## 2. Tech Stack

- **Framework**：Astro（最新穩定版），`output: 'static'`
- **樣式**：Tailwind CSS v4（透過 `@tailwindcss/vite`，不使用 `tailwind.config.js`）
- **互動元件**：React islands（`@astrojs/react`），只在真的需要互動時使用（例如 dark mode toggle、專案篩選），並用 `client:visible` / `client:idle`，避免 `client:load`
- **內容**：Astro Content Collections + Markdown/MDX，frontmatter 用 zod schema 驗證
- **語言**：TypeScript（strict）
- **部署**：GitHub Pages，用官方 `withastro/action` 的 GitHub Actions workflow
- **Package manager**：npm（除非我另外指定）

不要在沒問過我的情況下加入新的 framework、CSS library、UI kit 或大型 dependency。

## 3. 頁面（第一版）

| 頁面 | 路徑 | 內容 |
|---|---|---|
| Home / About | `/` | 名字、一句話介紹、技能、精選專案（2–3 個）、聯絡方式 |
| Projects | `/projects`、`/projects/[slug]` | 專案卡片列表 + 每個專案的詳細頁 |
| Blog / Notes | `/blog`、`/blog/[slug]` | 技術筆記；沒有文章時顯示簡潔的空狀態，不要放假文章 |
| Resume | `/resume` | 簡短摘要 + PDF 下載連結 |
| 404 | `/404` | 雙語 |

## 4. 中英雙語（i18n）

- 使用 Astro 內建 i18n routing。
- Locales：`zh-tw`（預設，不加 prefix，在 `/`）、`en`（`/en/...`）。
- 每頁都要有語言切換，切換後停在對應頁面，不要跳回首頁。
- UI 字串集中放在 `src/i18n/`（例如 `ui.ts`），不要寫死在 component 裡。
- 內容檔案路徑：`src/content/projects/{zh-tw,en}/<slug>.md`、`src/content/blog/{zh-tw,en}/<slug>.md`，同一篇的兩種語言使用相同的 slug。
- Blog 文章可以只有一種語言；缺翻譯時，列表上標示語言，不要自動機翻。
- 正確設定 `<html lang>` 和 `hreflang` alternate links。
- 中文文案裡的英文技術名詞保留英文（例如 microcontroller、legal move、interrupt），不要硬翻。

## 5. Content Schema

Projects frontmatter（zod schema 以此為準，可以補充但不要刪欄位）：

```yaml
title: string
summary: string          # 一句話，卡片上使用
date: date               # 完成或最後更新日期
tags: string[]           # 例如 [embedded, PIC18F4520, C]
role: string             # 我在專案中負責的部分
team: boolean            # 是否為團隊專案
featured: boolean        # 是否顯示在首頁
status: 'completed' | 'in-progress'
cover: image             # 放在 src/assets/，使用 astro:assets 的 <Image />
repo?: url
demo?: url
```

Blog frontmatter：`title`、`description`、`date`、`tags`、`draft`（`draft: true` 不出現在 production build）。

## 6. 設計

- 風格：**現代卡片式**，乾淨、留白充足；專案以卡片呈現（封面圖、標題、summary、tags）。
- 動畫：只用細微的 hover / transition（例如卡片微微上浮），尊重 `prefers-reduced-motion`。
- 支援 light / dark mode，預設跟隨系統，可手動切換並記住選擇（localStorage，讀寫包 try/catch）。
- Mobile-first，必須 responsive；手機版優先檢查。
- 字型：中文搭配系統字型或 Noto Sans TC，英文使用 Inter 之類的 sans-serif；字型自架或使用 `font-display: swap`。
- 顏色和間距放在 `src/styles/global.css` 的 Tailwind `@theme` tokens，不要到處寫任意值。

## 7. 品質要求

- Lighthouse（mobile）Performance、Accessibility、Best Practices、SEO 都要 ≥ 95。
- 圖片一律經過 `astro:assets` 優化，並寫有意義的 `alt`（雙語）。
- 每頁都有 `<title>`、meta description、Open Graph / Twitter card（含 OG image）、canonical。
- 產生 `sitemap.xml`（`@astrojs/sitemap`）和 `robots.txt`。
- 語意化 HTML、鍵盤可以操作、顏色對比符合 WCAG AA。
- `npm run build` 和 `astro check` 必須沒有 error 才能 commit。

## 8. 安全規則（必須遵守）

- **絕對不要 commit 任何 secret**（API key、token、密碼）。需要時使用 `.env`，並確認 `.env*` 已加進 `.gitignore`。
- 不要在網站上放手機、住址、學號等個資。
- 沒經過我同意，不要加入任何第三方 script（analytics、留言系統、廣告、tracking pixel）。
- 外部連結加 `rel="noopener noreferrer"`。
- 不要使用 `set:html` 或 `dangerouslySetInnerHTML` 處理非信任內容。
- 開啟 Dependabot（`.github/dependabot.yml`），npm 每週檢查。

## 9. 個人資料

- 名字：覃家璿 / Max Chyn
- GitHub：maccx06140901（https://github.com/maccx06140901）
- Instagram：maccx
- Email：maxchynkb24@gmail.com（顯示時做基本的 spam 防護，例如用 JS 組合或 CSS 反轉，不要以純文字 `mailto:` 直接寫在 HTML 裡）
- LinkedIn：`<TODO: 若有>`
- Resume PDF：`public/resume/resume-zh.pdf`、`public/resume/resume-en.pdf`（`<TODO: 由我提供，上傳前移除手機與住址>`）

所有個人資料集中在 `src/config/site.ts`，component 從這裡讀取，不要散落各處。

## 10. 專案清單（初始內容）

1. **NCKU Chess Game**：repo 為 https://github.com/CoolRanger/ChessCardBattle（我是 contributor，不在我的帳號下）。成大資訊系大二選修「視窗程式設計」期末專案，三人團隊，類似卡牌對戰的西洋棋遊戲（Unity 6 + C#）。我負責全部的遊戲規則與卡牌設計、美術（卡牌圖示、棋子，目前是 AI 生成的暫時素材）、debug。專案頁已寫好（`src/content/projects/*/ncku-chess-game.md`），截圖與 demo `<TODO: 由我提供>`。
2. **微算機期末專案：PIC18F4520 智慧西洋棋盤**（團隊專案，`status: in-progress`）
   - 會顯示 legal moves 的西洋棋盤，壓克力棋盤，以磁鐵感測棋子位置；棋子照常用手移動，保留一般下棋的體驗。
   - 我負責 **hardware** 的部分。
   - 感測方式、最終成果、照片和 demo 影片 `<TODO: 完成後補上>`。

撰寫專案文案的原則：不要誇大，不確定的細節留 `TODO` 問我。

## 11. 專案結構（預期）

```
src/
  assets/            # 需要優化的圖片
  components/        # .astro 元件；互動元件為 .tsx
  config/site.ts     # 個人資料、社群連結
  content/
    projects/{zh-tw,en}/
    blog/{zh-tw,en}/
  content.config.ts  # collections + zod schema
  i18n/              # UI 字串、helper
  layouts/
  pages/             # 含 en/ 子資料夾
public/
  resume/
.github/workflows/deploy.yml
```

## 12. 部署

- GitHub Pages，透過 GitHub Actions 部署（repo Settings → Pages → Source 選 GitHub Actions）。
- Repo 名稱：`maccx06140901.github.io`（user site，網址 `https://maccx06140901.github.io/`，不需要 `base`）。內部連結仍統一經過 `src/lib/paths.ts` 的 `withBase()`，萬一之後需要 `base` 只改 `astro.config` 即可。
- 之後會綁 custom domain（可能是 Student Pack 的 .me）。綁定時再加 `public/CNAME` 並更新 `site`，現在先不要加。

## 13. 工作方式

- 做較大的改動（新頁面、架構調整、新 dependency）之前，**先提出 plan，等我確認再動手**。
- 一次做一個功能，做完跑 `npm run build`，通過後再 commit。
- Commit message 用英文，遵循 Conventional Commits（`feat:`、`fix:`、`docs:`、`style:`、`refactor:`、`chore:`）。
- 跟我溝通用中文，英文技術名詞保留英文，不要用 emoji。
- 不確定的事情（文案、設計選擇、個人資料）直接問我，不要猜。

## 14. 常用指令

```bash
npm run dev        # 本機開發 http://localhost:4321
npm run build      # production build
npm run preview    # 預覽 build 結果
npx astro check    # 型別與 Astro 檢查
```

## 15. 開發順序（寒假計畫）

1. 專案初始化：Astro + Tailwind + React + TypeScript strict、i18n 設定、GitHub Actions 部署（先上線空殼）
2. Layout、導覽列、footer、語言切換、dark mode
3. Content collections + Projects 頁面（列表 + 詳細頁）
4. Home / About
5. Resume 頁、Blog 頁（含空狀態）、404
6. SEO、OG image、sitemap、Lighthouse 調整
7. 填入真實內容，最後綁 domain
