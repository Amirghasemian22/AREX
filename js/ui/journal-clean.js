/* AREX V9.8.0 — ui/journal-clean: a calm trade journal. Only what a trader needs for every trade is visible (account, symbol, direction, time,
   entry/SL/TP/exit, lots, result, setup, short note). Everything else lives in 3 collapsed groups; duplicated widgets are hidden.
   Existing nodes are MOVED (ids and listeners stay), nothing is deleted from the data model. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id), qs = (s, r) => (r || document).querySelector(s);
  const fa = () => { try { return (state.language || 'fa') === 'fa'; } catch (e) { return true; } };
  const cell = id => { const e = $(id); return e ? (e.closest('.form-grid > div') || e.parentElement) : null; };
  function fold(id, title, open) { const d = document.createElement('details'); d.className = 'arex-fold'; d.id = id; if (open) d.open = true; const s = document.createElement('summary'); s.textContent = title; d.appendChild(s); return d; }

  function cleanForm(form) {
    const grid = qs('.form-grid', form); if (!grid || !$('trxLots')) return false;
    // 1) the essential fields, in trading order, in ONE grid (lots joins the main grid)
    ['trSymbol', 'trDir', 'trDate', 'trTime', 'trEntry', 'trSl', 'trTp', 'trExit', 'trxLots', 'trR', 'trUsd', 'trSetup'].forEach(id => { const c = cell(id); if (c) grid.appendChild(c); });
    const slo = cell('trSlOrig'); if (slo) slo.style.display = 'none';                       // the original stop is tracked automatically now
    // 2) live RR / R / P&L line right under the essentials
    const prev = $('trxPreview'); if (prev) grid.insertAdjacentElement('afterend', prev);
    // 3) everything optional -> "more details"
    const adv = $('trAdvanced'), v2 = $('trV98');
    if (adv && v2) { const sum = qs('summary', adv); if (sum && fa()) { sum.removeAttribute('data-i18n'); sum.removeAttribute('data-v9'); sum.textContent = 'جزئیات بیشتر: هزینه‌ها، تایم‌فریم، MAE/MFE، بستن‌های جزئی، احساسات'; } adv.classList.add('arex-fold'); const t = qs('.arex-trv98-title', v2); if (t) t.style.display = 'none'; v2.classList.add('arex-trv98-in'); adv.appendChild(v2); const hide = $('trxPreview'); }
    // 4) rules + mistakes, 5) screenshots -> collapsed groups
    const labels = [...form.querySelectorAll(':scope > .field-lbl')], rl = labels.find(l => /چک‌لیست پایبندی/.test(l.textContent)), ml = labels.find(l => /اشتباهات این معامله/.test(l.textContent)), sl = labels.find(l => /اسکرین‌شات/.test(l.textContent));
    const anchor = form.querySelector(':scope > .modal-actions');
    if (rl && $('trRulesBox') && ml && $('trMistakeChips')) { const f = fold('arexFoldQuality', '✅ پایبندی به قوانین و 🏷️ اشتباهات', false); [rl, $('trRulesBox'), ml, $('trMistakeChips')].forEach(n => f.appendChild(n)); form.insertBefore(f, anchor); }
    if (sl && qs('.shot-pair', form)) { const f = fold('arexFoldShots', '📷 اسکرین‌شات ورود و خروج (اختیاری)', false); f.appendChild(sl); f.appendChild(qs('.shot-pair', form)); form.insertBefore(f, anchor); }
    const note = $('trNote'); if (note) { note.rows = 2; const nl = $('trNoteLabel'); if (nl && fa()) nl.textContent = 'یادداشت کوتاه (چرا وارد شدی؟)'; }
    // a losing trade invites the mistake tags automatically
    const open = () => { const r = parseFloat($('trR').value), u = parseFloat($('trUsd').value), pv = $('trxPreview') ? $('trxPreview').innerText : ''; if (r < 0 || u < 0 || /\-\s?[\d۰-۹.]+R|R\s?-|-\$/.test(pv)) { const q = $('arexFoldQuality'); if (q) q.open = true; } };
    ['trR', 'trUsd', 'trExit'].forEach(id => { const e = $(id); if (e) e.addEventListener('input', () => setTimeout(open, 50)); });
    return true;
  }
  function cleanPage(v) {
    // risk calculator: collapsed
    const calc = $('riskCalcMount_trade'); if (calc && !$('arexCalcWrap')) { const f = fold('arexCalcWrap', '🧮 محاسبه‌ی حجم (لات)', false); calc.parentNode.insertBefore(f, calc); f.appendChild(calc); }
    // the performance card duplicates the dashboard/analytics: replaced by a one-line strip
    const stats = qs('.arex-trade-stats', v) || [...v.querySelectorAll(':scope > .card')][1]; if (stats && !stats.classList.contains('arex-trade-stats')) stats.classList.add('arex-trade-stats');
    const hist = qs('.arex-trade-history', v) || qs('.arex-journal-history', v); if (!hist) return;
    if (!$('arexJStrip')) { const s = document.createElement('div'); s.id = 'arexJStrip'; s.className = 'arex-j-strip'; hist.insertBefore(s, hist.firstChild.nextSibling); }
    hist.querySelectorAll('*').forEach(e => { if (e.children.length === 0 && /معامله‌ها را جست‌وجو و فیلتر کن/.test(e.textContent)) e.style.display = 'none'; });
    // filters: search always visible, the rest behind one button
    const filters = qs('.arex-journal-filters', hist); if (filters && !$('arexJfBtn')) { filters.classList.add('arex-jf-collapsed'); const b = document.createElement('button'); b.type = 'button'; b.id = 'arexJfBtn'; b.className = 'btn ghost arex-jf-btn'; b.textContent = '⚙️ فیلتر'; b.addEventListener('click', () => { filters.classList.toggle('arex-jf-collapsed'); b.classList.toggle('on', !filters.classList.contains('arex-jf-collapsed')); }); filters.insertAdjacentElement('beforebegin', b); }
    // imports -> one small menu
    const csv = $('openImportBtn'), mt = $('arexImportMtBtn'); if ((csv || mt) && !$('arexJMenuBtn')) {
      const wrap = document.createElement('div'); wrap.className = 'arex-j-menu'; wrap.innerHTML = '<button type="button" id="arexJMenuBtn" class="btn ghost" aria-haspopup="true">⋯ ورود / خروج داده</button><div class="arex-j-pop" hidden></div>';
      const pop = wrap.lastChild, add = (t, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.addEventListener('click', () => { pop.hidden = true; fn(); }); pop.appendChild(b); };
      add('⬇️ ایمپورت MT4/MT5', () => { const x = $('arexImportMtBtn'); x && x.click(); }); add('📄 ایمپورت CSV', () => { const x = $('openImportBtn'); x && x.click(); }); add('📤 خروجی CSV / گزارش', () => window.arexOpenReview && arexOpenReview('report'));
      const host = (csv || mt).parentNode; host.insertBefore(wrap, csv || mt); [csv, mt].forEach(x => { if (x) x.style.display = 'none'; });
      $('arexJMenuBtn').addEventListener('click', e => { e.stopPropagation(); pop.hidden = !pop.hidden; }); document.addEventListener('click', () => { pop.hidden = true; });
    }
  }
  function strip() {
    const el = $('arexJStrip'); if (!el || typeof state === 'undefined') return; const fa = arexFmt.fa, all = state.trades || [], num = v => { const n = parseFloat(v); return Number.isFinite(n) ? n : null; };
    const since = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10), tr = all.filter(t => String(t.date) >= since && (num(t.r) !== null || num(t.usd) !== null));
    const w = tr.filter(t => (num(t.r) !== null ? num(t.r) > 0 : num(t.usd) > 0)).length, R = tr.reduce((a, t) => a + (num(t.r) || 0), 0), U = tr.reduce((a, t) => a + (num(t.usd) || 0), 0);
    el.innerHTML = tr.length ? `<span>۳۰ روز اخیر:</span><b>${fa(tr.length)} معامله</b><span>وین‌ریت <b>${fa(Math.round(w / tr.length * 100))}٪</b></span><span class="${R < 0 ? 'neg' : 'pos'}"><b>${fa(R.toFixed(1))}R</b></span><span class="${U < 0 ? 'neg' : 'pos'}"><b>${arexFmt.money(U)}</b></span><button type="button" class="btn ghost" data-go="analytics">تحلیل کامل ←</button>` : '<span class="muted">هنوز معامله‌ای در ۳۰ روز اخیر ثبت نشده.</span>';
    const g = el.querySelector('[data-go]'); if (g) g.onclick = () => goView('analytics');
  }
  function mount() {
    const v = $('view-trades'); if (!v) return; const form = qs('.arex-trade-form', v) || [...v.querySelectorAll(':scope > .card')][0]; if (!form) return;
    if (!form.dataset.clean) { if (cleanForm(form)) form.dataset.clean = '1'; } if (!v.dataset.cleanPage) { cleanPage(v); if ($('arexCalcWrap')) v.dataset.cleanPage = '1'; } strip();
  }
  document.addEventListener('arex:view', e => { if (e.detail.name === 'trades') { mount(); strip(); } });
  setTimeout(mount, 900); setTimeout(mount, 2500); setInterval(() => { const v = $('view-trades'); if (v && v.classList.contains('active') && !document.hidden) strip(); }, 4000);
})();
