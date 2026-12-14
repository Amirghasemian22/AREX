# AREX V9.8.0

[![Version 9.8.0](https://img.shields.io/badge/version-9.8.0-00B8D9?style=for-the-badge)](https://github.com/Amirghasemian22/AREX)
![PWA](https://img.shields.io/badge/Platform-Web%20App%20%7C%20PWA-243B59?style=for-the-badge)

**AREX — دستیار شخصی معامله‌گر.** ژورنال معاملات، مدیریت ریسک، قوانین استراتژی، روان‌شناسی، تقویم اقتصادی و یک دستیار هوشمند که از داده‌های خودت (ژورنال، استراتژی، ریسک، اخبار) راهنمایی می‌کند.

🚀 [Open AREX](https://amirghasemian22.github.io/AREX/) · 🐛 [Issues](https://github.com/Amirghasemian22/AREX/issues)

## Features
- **Dashboard & Daily Roadmap** — وضعیت امروز، سقف‌های ریسک و قدم بعدی.
- **Trade Journal** — ثبت کامل معامله، R-multiple، اشتباهات، اسکرین‌شات.
- **Risk Management** — محاسبه‌ی حجم پوزیشن (گردکردن لات به پایین، ریسک واقعی)، سقف روزانه/کل، Prop-Firm guard.
- **Strategy & Rules** — پایگاه دانش قوانین نسخه‌دار و Pre-Trade Gate.
- **AREX Brain (assistant)** — دستیار local-first: بدون سرور هم از داده‌های سایت پاسخ می‌دهد، هشدار داخل سایت می‌سازد، مرور هفتگی تولید می‌کند؛ با وصل‌کردن AI Worker پاسخ‌های عمومی‌تر هم می‌دهد.
- **Accounts & ledger** — demo/live/prop, deposits & withdrawals, real-balance equity curve.
- **Full trade form** — lots, commission & swap, timeframe, open/close time, partial closes, setup quality, MAE/MFE, automatic RR / R / P&L.
- **Advanced analytics** — Sharpe/Sortino, Monte-Carlo risk of ruin, MAE/MFE.
- **Market & alerts** — watchlist, price alerts, market reaction after news (needs the Worker).
- **Review center** — trade replay, screenshot annotation, locked weekly plan, monthly professional report, CSV/JSON export.
- **MT4/MT5 import** — HTML/CSV statements and an optional MT5 EA that pushes closed trades.
- **Economic Calendar & Sessions** — رویدادهای مهم و سشن‌های بازار (با ساعت بازار فارکس مطابق DST نیویورک).
- **Analytics, Psychology, Goals, Backtest, Prop-firm tracker.**
- **Mobile-first PWA** — نوار پایین، topbar فشرده، نصب روی گوشی، کار آفلاین برای پوسته‌ی برنامه.
- **Local data + Google Drive backup** (`appDataFolder`).

## Run locally
```bash
git clone https://github.com/Amirghasemian22/AREX.git && cd AREX
python3 -m http.server 8000      # then open http://localhost:8000/
node --test tests/*.test.js      # unit tests
node scripts/release-gate.js     # static release gate
```
`?arex-test=1` (فقط روی localhost) ورود آزمایشی محلی را فعال می‌کند و روی دامنه‌ی منتشرشده غیرفعال است.

## Cloudflare Workers
See [DEPLOY_AND_TEST_FA.md](DEPLOY_AND_TEST_FA.md). `arex-ai-worker.js` و `arex-edge-worker.js` فقط با Google access token معتبر (audience = OAuth Client ID پروژه) پاسخ می‌دهند.

## Disclaimer
AREX ابزار ژورنال و مدیریت معامله است؛ کارگزار یا مشاور مالی نیست و سود تضمین نمی‌کند. معامله‌گری ریسک از دست دادن سرمایه دارد.

Author: Amir Ghasemian Moghadam · [@Amirghasemian22](https://github.com/Amirghasemian22)
