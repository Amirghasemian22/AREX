const CACHE_VERSION = 'v9-8-0-brain-mobile-2026-11-10';
const CACHE_NAME = 'arex-' + CACHE_VERSION;
const APP_SHELL = [
  './',
  './index.html',
  './js/ui/tradeform-ux-phase16.js',
  './arex-reference-ui.css',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './arex-glass-wallpaper.jpg',
  './auth-client.js',
  './fx_widget.js',
  './js/core/util.js',
  './js/core/ui-quality.js',
  './js/core/account-storage-policy.js',
  './js/core/account-local-storage.js',
  './js/core/analytics.js',
  './js/core/daily-learning.js',
  './js/core/mistake-trends.js',
  './js/core/trade-lifecycle.js',
  './js/core/trade-audit.js',
  './js/core/diagnostic-repair.js',
  './js/core/repair-history.js',
  './js/core/repair-recovery.js',
  './js/core/save-reliability.js',
  './js/core/propguard.js',
  './js/core/errors.js',
  './js/core/alert-engine.js',
  './js/core/quality.js',
  './js/core/migrate.js',
  './js/core/backup-safety.js',
  './js/core/cloud-sync.js',
  './js/core/runtime-verification.js',
  './js/core/importer.js',
  './js/core/riskstate.js',
  './js/core/strategykb.js',
  './js/core/ruleaudit.js',
  './js/core/pretrade.js',
  './js/ui/analytics.js',
  './js/i18n/v9.js',
  './js/ui/propguard.js',
  './js/ui/import.js',
  './js/ui/tradeform.js',
  './js/ui/strategy.js',
  './js/ui/pretrade.js',
  './js/core/extended.js',
  './js/core/ohlc-backtest.js',
  './js/ui/workspace.js',
  './js/ui/mobile-shell.js',
  './js/ui/shell.js',
  './js/ui/workspace.css',
  './js/core/brain.js',
  './js/core/tradecalc.js',
  './js/core/ledger.js',
  './js/core/quant.js',
  './js/core/mt5.js',
  './js/core/report.js',
  './js/ui/views.js',
  './js/ui/trade-form-v2.js',
  './js/ui/accounts.js',
  './js/ui/quant-ui.js',
  './js/ui/kb-client.js',
  './js/core/marketday.js',
  './js/ui/marketday-ui.js',
  './js/ui/dashboard-v2.js',
  './js/ui/checkin.js',
  './js/ui/journal-clean.js',
  './js/ui/sync-merge.js',
  './js/ui/lock.js',
  './js/core/merge.js',
  './js/core/prop.js',
  './js/core/behavior.js',
  './js/ui/import-ui.js',
  './js/ui/market.js',
  './js/ui/reviewcenter.js',
  './js/ui/onboarding.js',
  './tools/AREX_Exporter.mq5',
  './js/ui/brain-ui.js',
  './arex-mobile.css'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
    // Activate the new shell after every required asset has downloaded successfully.
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return; // never intercept cross-origin (fonts, Drive API, price API...)

  const isNavigation = event.request.mode === 'navigate' || url.pathname.endsWith('index.html') || url.pathname.endsWith('/');

  if (isNavigation) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          return res;
        })
        .catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  // The login module must stay in sync with index.html. Prefer the deployed file,
  // then fall back to a cache entry only when offline.
  if (url.pathname.endsWith('/auth-client.js')) {
    event.respondWith(fetch(event.request).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE_NAME).then((c) => c.put('./auth-client.js', copy)); }
      return res;
    }).catch(() => caches.match('./auth-client.js', {ignoreSearch:true})));
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).catch(() => cached))
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const view = (event.notification.data && event.notification.data.view) || '';
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if ('focus' in c) { c.postMessage({ type: 'AREX_GO', view }); return c.focus(); } }
    return self.clients.openWindow('./index.html' + (view ? '?go=' + view : ''));
  }));
});
