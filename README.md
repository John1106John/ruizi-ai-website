# Ruizi.AI 公司網站

睿子資訊工作室（Ruizi.AI）官方網站。Next.js 15 + Tailwind + next-intl，雙語（繁中 / 英文）。

## 開發

```bash
npm install
npm run dev
```

打開 <http://localhost:3000>，會自動導向 `/zh-TW`。

## 結構

```
src/
├── app/
│   ├── [locale]/        # 雙語頁面
│   │   ├── layout.tsx
│   │   └── page.tsx     # 單頁 (Hero / Products / About / Contact)
│   ├── not-found.tsx
│   └── globals.css
├── components/          # Header / Hero / Products / About / Contact / Footer
├── i18n/                # routing.ts, request.ts, navigation.ts
└── middleware.ts        # next-intl 中介層
messages/
├── en.json
└── zh-TW.json
```

## 修改文案

只動 `messages/zh-TW.json` 與 `messages/en.json`，不要直接改元件。

## 部署 Vercel

```bash
npm i -g vercel
vercel
```

第一次會問幾個問題（專案名 / scope），全部接受預設即可。完成後會給一個 `*.vercel.app` 的網址，可以填回 Startup World Cup 報名表的 Company Website 欄位。

要綁自有網域（例如 `ruizi.ai`），到 Vercel Dashboard → Domains 加入即可。
