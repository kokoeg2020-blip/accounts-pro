/* =====================================================================
   نظام إدارة الحسابات والمبيعات — النواة
   ===================================================================== */
'use strict';

const KEY = 'accountspro.v1';
const SESS = 'accountspro.sess';
const DEN = [200, 100, 50, 20, 10, 5, 1];
const CURRENCY = 'ج.م';
const DEFAULT_EXP = ['إيجار', 'مرتبات', 'كهرباء وماء', 'نقل ومواصلات', 'مشتريات', 'صيانة', 'أخرى'];
const ALL_SCREENS = ['invoices', 'debts', 'clients', 'treasury', 'counter', 'expenses', 'settings'];

const IC = {
  clients: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13A4 4 0 0 1 19 7a4 4 0 0 1-3 3.87"/></svg>',
  invoices: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>',
  treasury: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18"/><circle cx="12" cy="15" r="2.2"/><path d="M7 6V4h10v2"/></svg>',
  counter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>',
  expenses: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h13a3 3 0 0 1 3 3v1"/><path d="M3 7v10a2 2 0 0 0 2 2h14"/><path d="M21 13H9a2 2 0 0 0 0 4h12z"/><path d="M6 3v4"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.5-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4.6a2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 1 1 0 4z"/></svg>',
  debts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3h13a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4z"/><path d="M4 3a2 2 0 0 0-2 2v0a2 2 0 0 0 2 2h13"/><path d="M8 11h7M8 15h4"/></svg>',
  logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18"/><rect x="5" y="12" width="3" height="6" rx="1"/><rect x="10.5" y="8" width="3" height="10" rx="1"/><rect x="16" y="4" width="3" height="14" rx="1"/></svg>'
};


/* ------------------------- أيقونات SVG ------------------------- */
const svgI = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
const ICONS = {
  phone: svgI('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8.1 9.5a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/>'),
  whatsapp: svgI('<path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.5L3.2 20.8l1.8-4.7a8.4 8.4 0 1 1 15.5-4.5z"/><path d="M9.2 8.6c.3 2.7 2.5 4.9 5.2 5.2l.9-1.3 1.6.8v1.3c0 .6-.5 1-1.1.9-4.2-.5-7.1-3.4-7.6-7.6-.1-.6.3-1.1.9-1.1h1.3l.8 1.6z"/>'),
  file: svgI('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>'),
  edit: svgI('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  trash: svgI('<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>'),
  print: svgI('<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>'),
  search: svgI('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>'),
  close: svgI('<path d="M18 6L6 18M6 6l12 12"/>'),
  calc: svgI('<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8"/><path d="M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h4"/>'),
  moon: svgI('<path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.6 6.6 0 0 0 9.8 9.8z"/>'),
  sun: svgI('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>'),
  down: svgI('<path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M4 21h16"/>'),
  up: svgI('<path d="M12 21V9"/><path d="M7 13l5-5 5 5"/><path d="M4 3h16"/>'),
  plus: svgI('<path d="M12 5v14M5 12h14"/>'),
  wallet: svgI('<rect x="2" y="6" width="20" height="14" rx="3"/><path d="M2 10h20"/><circle cx="17" cy="15" r="1.3"/>'),
  menu: svgI('<path d="M4 6h16M4 12h16M4 18h16"/>'),
  lock: svgI('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),
  logout: svgI('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>'),
  chart: svgI('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  check: svgI('<path d="M20 6L9 17l-5-5"/>')
};

/* ------------------------- أدوات مساعدة ------------------------- */
const N = v => { const n = Number(String(v ?? '').replace(/[^\d.\-]/g, '')); return isFinite(n) ? n : 0; };
const R2 = v => Math.round(N(v) * 100) / 100;
const fm = v => R2(v).toLocaleString('en-US', { maximumFractionDigits: 2 });
const money = v => fm(v) + ' ' + CURRENCY;
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad = n => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const fd = s => { if (!s) return ''; const p = String(s).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : s; };
const fdShort = s => { if (!s) return ''; const p = String(s).split('-'); return p.length === 3 ? p[2] + '/' + p[1] : s; };
const nowStamp = () => { const d = new Date(); return fd(today()) + ' - ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
const DAYNAMES = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const dayName = s => { if (!s) return ''; const d = new Date(s + 'T00:00:00'); return isNaN(d) ? '' : DAYNAMES[d.getDay()]; };
const monthStart = d => { const x = new Date(d); return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-01'; };
const monthEnd = d => { const x = new Date(d); const e = new Date(x.getFullYear(), x.getMonth() + 1, 0); return e.getFullYear() + '-' + pad(e.getMonth() + 1) + '-' + pad(e.getDate()); };
const inR = (d, r) => !!d && d >= r[0] && d <= r[1];

/* تطبيع عربي للبحث: يتجاهل الهمزات والتشكيل والتاء المربوطة */
function normAr(s) {
  return String(s == null ? '' : s)
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function normPhone(p) {
  let s = String(p ?? '').replace(/[^\d+]/g, '');
  if (!s) return '';
  if (s.startsWith('+')) s = s.slice(1);
  if (s.startsWith('00')) s = s.slice(2);
  if (s.startsWith('20')) return s;
  if (s.startsWith('0')) return '20' + s.slice(1);
  if (s.length === 10 && s.startsWith('1')) return '20' + s;
  return s;
}
const waLink = (phone, text) => {
  const p = normPhone(phone);
  if (!p) return '';
  return 'https://wa.me/' + p + (text ? '?text=' + encodeURIComponent(text) : '');
};
const telLink = phone => 'tel:' + String(phone ?? '').replace(/[^\d+]/g, '');

/* ------------------------- الحالة والتخزين ------------------------- */
function defaults() {
  return {
    v: 3,
    settings: {
      company: { name: '', phone: '', addr: '', email: '', logo: '', footer: 'شكراً لتعاملكم معنا' },
      theme: { primary: '#0f2347', accent: '#d4a843', mode: 'light', style: 'soft' },
      expTypes: DEFAULT_EXP.slice(),
      opening: 0,
      requireLogin: false
    },
    clients: [], invoices: [], expenses: [], counts: [], moves: [], users: [],
    seq: { inv: 0 }
  };
}

let memOnly = false;
let D = defaults();

function normalize(x) {
  const d = defaults();
  if (!x || typeof x !== 'object') return d;
  const s = Object.assign({}, d.settings, x.settings || {});
  s.company = Object.assign({}, d.settings.company, (x.settings || {}).company || {});
  s.theme = Object.assign({}, d.settings.theme, (x.settings || {}).theme || {});
  if (!Array.isArray(s.expTypes) || !s.expTypes.length) s.expTypes = DEFAULT_EXP.slice();
  d.settings = s;
  ['clients', 'invoices', 'expenses', 'counts', 'moves', 'users'].forEach(k => { d[k] = Array.isArray(x[k]) ? x[k] : []; });
  d.seq = Object.assign({ inv: 0 }, x.seq || {});
  d.clients.forEach(c => {
    c.id = c.id || uid();
    c.phone = c.phone || ''; c.wa = c.wa || ''; c.addr = c.addr || ''; c.notes = c.notes || '';
  });
  d.invoices.forEach(i => {
    i.id = i.id || uid();
    i.items = Array.isArray(i.items) ? i.items : [];
    i.mode = i.mode || (i.items.length ? 'detailed' : 'total');
  });
  return d;
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return normalize(JSON.parse(raw));
  } catch (e) { memOnly = true; }
  return defaults();
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(D));
    memOnly = false;
  } catch (e) {
    memOnly = true;
    toast('⚠ تعذر الحفظ على هذا المتصفح — صدّر نسخة احتياطية', 'err');
  }
  const net = $('#net');
  if (net) { net.textContent = memOnly ? 'بدون حفظ' : 'محفوظ'; net.className = 'pill ' + (memOnly ? 'bad' : 'ok'); }
}

/* هل البيانات فاضية تماماً؟ (تُستخدم حتى لا تمسح نسخة احتياطية سليمة) */
function dataIsEmpty(x) {
  if (!x || typeof x !== 'object') return true;
  const n = k => (Array.isArray(x[k]) ? x[k].length : 0);
  return (n('clients') + n('invoices') + n('expenses') + n('moves') + n('counts') + n('users')) === 0;
}

function dailyBackup() {
  try {
    const mark = localStorage.getItem(KEY + '.lastbak');
    if (mark === today()) return;
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    let obj = null;
    try { obj = JSON.parse(raw); } catch (e) { return; }
    /* لا تكتب فوق النسخة السليمة إذا كانت البيانات الحالية فاضية */
    if (dataIsEmpty(obj)) return;
    localStorage.setItem(KEY + '.bak', raw);
    localStorage.setItem(KEY + '.lastbak', today());
  } catch (e) { /* تجاهل */ }
}

/* معلومات النسخة اليومية المحفوظة (أو null إن لم توجد) */
function backupInfo() {
  try {
    const raw = localStorage.getItem(KEY + '.bak');
    if (!raw) return null;
    const d = normalize(JSON.parse(raw));
    if (dataIsEmpty(d)) return null;
    return {
      raw,
      at: localStorage.getItem(KEY + '.lastbak') || '',
      clients: d.clients.length,
      invoices: d.invoices.length,
      expenses: d.expenses.length,
      company: (d.settings.company || {}).name || ''
    };
  } catch (e) { return null; }
}

/* استعادة النسخة اليومية */
async function restoreDailyBackup() {
  const info = backupInfo();
  if (!info) return toast('لا توجد نسخة يومية محفوظة', 'err');
  const cur = { clients: D.clients.length, invoices: D.invoices.length };
  const ok = await confirmBox(
    'سيتم استبدال البيانات الحالية (عملاء: <b>' + cur.clients + '</b> — فواتير: <b>' + cur.invoices + '</b>) ' +
    'بالنسخة المحفوظة (عملاء: <b>' + info.clients + '</b> — فواتير: <b>' + info.invoices + '</b>' +
    (info.at ? ' — بتاريخ ' + fd(info.at) : '') + '). متابعة؟', { ok: 'استعادة النسخة' });
  if (!ok) return;
  try { localStorage.setItem(KEY, info.raw); }
  catch (e) { return toast('تعذر الحفظ على هذا المتصفح', 'err'); }
  D = load();
  if (!restoreSession()) { showLogin(); return; }
  applyTheme();
  paintChrome();
  renderNav();
  showApp();
  route();
  toast('تمت استعادة النسخة اليومية', 'ok');
}

/* ------------------------- المستخدمون والصلاحيات ------------------------- */
let CU = null; // المستخدم الحالي

const ADMIN_PERMS = () => ({ screens: ALL_SCREENS.slice(), edit: true, del: true });

function allPerms() { return ADMIN_PERMS(); }

function permsOf(u) {
  if (!u) return { screens: [], edit: false, del: false };
  if (u.role === 'admin') return allPerms();
  const p = u.perms || {};
  return {
    screens: Array.isArray(p.screens) ? p.screens.filter(x => ALL_SCREENS.includes(x)) : ['clients', 'invoices'],
    edit: p.edit !== false,
    del: p.del !== false
  };
}
const can = what => {
  if (!CU) return false;
  if (CU.role === 'admin') return true;
  const p = permsOf(CU);
  if (what === 'edit') return p.edit;
  if (what === 'del') return p.del;
  return p.screens.includes(what);
};
const canSee = screen => !!CU && (CU.role === 'admin' || permsOf(CU).screens.includes(screen));

function firstAllowed() {
  const order = ['invoices', 'debts', 'clients', 'treasury', 'counter', 'expenses', 'settings'];
  return order.find(s => canSee(s)) || 'invoices';
}

function setSession(u) {
  CU = u;
  try {
    if (u) localStorage.setItem(SESS, u.id);
    else localStorage.removeItem(SESS);
  } catch (e) { /* تجاهل */ }
}

function restoreSession() {
  if (!D.settings.requireLogin) { CU = { id: 'owner', name: 'المدير', role: 'admin', local: true }; return true; }
  let id = null;
  try { id = localStorage.getItem(SESS); } catch (e) { }
  const u = id ? D.users.find(x => x.id === id) : null;
  if (u) { CU = u; return true; }
  return false;
}

/* ------------------------- الإشعارات والنوافذ ------------------------- */
let toastT = null;
function toast(msg, kind) {
  const t = $('#toast');
  t.textContent = msg;
  t.className = 'toast show' + (kind ? ' ' + kind : '');
  clearTimeout(toastT);
  toastT = setTimeout(() => { t.className = 'toast'; }, 2400);
}

function modal(opts) {
  const root = $('#modalRoot');
  const mask = document.createElement('div');
  mask.className = 'mask' + (opts.center ? ' center-mask' : '');
  const sheet = document.createElement('div');
  sheet.className = 'sheet';
  sheet.innerHTML =
    '<div class="sheet-h"><h2>' + esc(opts.title || '') + '</h2>' +
    '<button class="icon-btn" type="button" data-x>' + ICONS.close + '</button></div>' +
    '<div class="sheet-b">' + (opts.body || '') + '</div>' +
    (opts.footer === null ? '' : '<div class="sheet-f">' + (opts.footer || '') + '</div>');
  mask.appendChild(sheet);
  root.appendChild(mask);
  const close = () => { if (mask.parentNode) mask.parentNode.removeChild(mask); document.body.style.overflow = ''; };
  mask.addEventListener('click', e => { if (e.target === mask && opts.dismiss !== false) close(); });
  sheet.querySelector('[data-x]').onclick = close;
  document.body.style.overflow = 'hidden';
  if (typeof opts.onOpen === 'function') opts.onOpen(sheet, close);
  return { el: sheet, close, mask };
}

function confirmBox(msg, opts) {
  opts = opts || {};
  return new Promise(resolve => {
    const m = modal({
      title: opts.title || 'تأكيد',
      center: true,
      body: '<p style="margin:6px 0 4px;font-size:14.5px">' + msg + '</p>',
      footer: '<button class="btn ghost" data-no type="button">' + (opts.cancel || 'إلغاء') + '</button>' +
        '<button class="btn ' + (opts.danger === false ? 'primary' : 'r') + '" data-yes type="button">' + (opts.ok || 'تأكيد') + '</button>',
      onOpen: (el, close) => {
        el.querySelector('[data-no]').onclick = () => { close(); resolve(false); };
        el.querySelector('[data-yes]').onclick = () => { close(); resolve(true); };
      }
    });
    m.mask.addEventListener('click', e => { if (e.target === m.mask) resolve(false); });
  });
}

function promptBox(title, label, def) {
  return new Promise(resolve => {
    const m = modal({
      title: title, center: true,
      body: '<label>' + esc(label || '') + '</label><input id="pbVal" value="' + esc(def || '') + '">',
      footer: '<button class="btn ghost" data-c type="button">إلغاء</button><button class="btn primary" data-s type="button">حفظ</button>',
      onOpen: (el, close) => {
        const inp = el.querySelector('#pbVal');
        setTimeout(() => { inp.focus(); inp.select(); }, 80);
        const done = () => { const v = inp.value; close(); resolve(v); };
        el.querySelector('[data-c]').onclick = () => { close(); resolve(null); };
        el.querySelector('[data-s]').onclick = done;
        inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); done(); } };
      }
    });
    m.mask.addEventListener('click', e => { if (e.target === m.mask) resolve(null); });
  });
}

/* ------------------------- الفترة الزمنية ------------------------- */
let PER = { mode: 'month', date: today(), to: today() };

function range() {
  const d = PER.date || today();
  if (PER.mode === 'all') return ['0000-01-01', '9999-12-31'];
  if (PER.mode === 'day') return [d, d];
  if (PER.mode === 'month') return [monthStart(d), monthEnd(d)];
  if (PER.mode === 'year') return [d.slice(0, 4) + '-01-01', d.slice(0, 4) + '-12-31'];
  return [d, PER.to || d];
}

function periodDatesHTML(p) {
  if (PER.mode === 'all') return '<span class="note">يعرض كل الحركات والفواتير بدون فلترة زمنية</span>';
  if (PER.mode === 'year') {
    const y = (PER.date || today()).slice(0, 4);
    const cur = new Date().getFullYear();
    let opts = '';
    for (let i = cur + 1; i >= cur - 8; i--) opts += '<option value="' + i + '"' + (String(i) === y ? ' selected' : '') + '>' + i + '</option>';
    return '<select id="' + p + 'Year" style="width:auto;min-width:110px;padding:7px 10px">' + opts + '</select>';
  }
  if (PER.mode === 'month') {
    const ym = (PER.date || today()).slice(0, 7);
    return '<input type="month" id="' + p + 'Month" value="' + esc(ym) + '">';
  }
  let h = '<input type="date" id="' + p + 'Date" value="' + esc(PER.date) + '">';
  if (PER.mode === 'custom') {
    h += '<span class="note">إلى</span><input type="date" id="' + p + 'To" value="' + esc(PER.to) + '">';
  }
  return h;
}

function periodUI(idPrefix) {
  const p = idPrefix || 'p';
  const m = PER.mode;
  const btns = [['day', 'اليوم'], ['month', 'الشهر'], ['year', 'السنة'], ['custom', 'مخصص'], ['all', 'الكل']]
    .map(([k, l]) => '<button type="button" data-pm="' + k + '" class="' + (m === k ? 'on' : '') + '">' + l + '</button>').join('');
  return '<div class="period no-print"><div class="seg" id="' + p + 'Seg">' + btns + '</div>' +
    '<div class="dates" id="' + p + 'Dates">' + periodDatesHTML(p) + '</div></div>';
}

function wirePeriod(prefix, rerender) {
  const p = prefix || 'p';
  const seg = document.getElementById(p + 'Seg');
  const dates = document.getElementById(p + 'Dates');
  if (!seg || !dates) return;

  const wireDates = () => {
    dates.innerHTML = periodDatesHTML(p);
    const dEl = document.getElementById(p + 'Date');
    if (dEl) dEl.onchange = () => { PER.date = dEl.value || today(); rerender(); };
    const mEl = document.getElementById(p + 'Month');
    if (mEl) mEl.onchange = () => { PER.date = (mEl.value || today().slice(0, 7)) + '-01'; rerender(); };
    const yEl = document.getElementById(p + 'Year');
    if (yEl) yEl.onchange = () => { PER.date = yEl.value + '-01-01'; rerender(); };
    const tEl = document.getElementById(p + 'To');
    if (tEl) tEl.onchange = () => {
      PER.to = tEl.value || today();
      if (PER.to < PER.date) { PER.to = PER.date; tEl.value = PER.date; }
      rerender();
    };
  };

  seg.querySelectorAll('[data-pm]').forEach(b => {
    b.onclick = () => {
      PER.mode = b.dataset.pm;
      if (PER.mode === 'custom' && (!PER.to || PER.to < PER.date)) PER.to = PER.date;
      seg.querySelectorAll('[data-pm]').forEach(x => x.classList.toggle('on', x === b));
      wireDates();
      rerender();
    };
  });
  wireDates();
}

function periodLabel() {
  const r = range();
  if (PER.mode === 'all') return 'كل الفترات';
  if (PER.mode === 'day') return fd(r[0]) + ' (' + dayName(r[0]) + ')';
  if (PER.mode === 'month') return 'شهر ' + fd(r[0]).slice(3);
  if (PER.mode === 'year') return 'سنة ' + r[0].slice(0, 4);
  return 'من ' + fd(r[0]) + ' إلى ' + fd(r[1]);
}

/* ------------------------- التنقل ------------------------- */
const NAV = [
  { id: 'invoices', label: 'الفواتير', icon: IC.invoices },
  { id: 'debts', label: 'المديونيات', icon: IC.debts },
  { id: 'clients', label: 'العملاء', icon: IC.clients },
  { id: 'treasury', label: 'الخزنة', icon: IC.treasury },
  { id: 'counter', label: 'سجل العد', icon: IC.counter },
  { id: 'expenses', label: 'المصروفات', icon: IC.expenses },
  { id: 'settings', label: 'الإعدادات', icon: IC.settings }
];

function navHTML(cls) {
  return NAV.filter(n => canSee(n.id))
    .map(n => '<a href="#/' + n.id + '" data-nav="' + n.id + '" class="' + (cls || '') + '">' + n.icon + '<span>' + n.label + '</span></a>')
    .join('');
}

function renderNav() {
  const sn = $('#sideNav'); const bn = $('#bottomNav');
  if (sn) sn.innerHTML = navHTML();
  if (bn) bn.innerHTML = navHTML();
}

function paintChrome() {
  const co = D.settings.company;
  const name = co.name || 'شركتي للتجارة';
  $('#sideName').textContent = name;
  $('#companyLine').textContent = [co.phone, co.addr].filter(Boolean).join(' · ') || 'إدارة الحسابات والمبيعات';
  const logo = co.logo || '';
  ['#sideLogo', '#topLogo'].forEach(sel => {
    const el = $(sel);
    if (!el) return;
    if (logo) { el.src = logo; el.classList.remove('hidden'); }
    else { el.classList.add('hidden'); }
  });
  const u = $('#sideUser');
  if (u && CU) {
    u.innerHTML = '<div class="av">' + esc((CU.name || 'م').trim().charAt(0)) + '</div><div><b style="display:block;font-size:12.5px">' + esc(CU.name || '') +
      '</b><span style="font-size:11px;opacity:.8">' + (CU.role === 'admin' ? 'مدير' : 'مندوب') + '</span></div>';
  }
  const lb = $('#logoutBtn'), lb2 = $('#logoutBtn2');
  const showLogout = !!D.settings.requireLogin;
  if (lb) lb.classList.toggle('hidden', !showLogout);
  if (lb2) lb2.classList.toggle('hidden', !showLogout);
}

function setTitle(t) { const el = $('#pageTitle'); if (el) el.textContent = t; }

function go(hash) { location.hash = hash; }

function route() {
  const h = (location.hash || '').replace(/^#\/?/, '');
  const parts = h.split('/').filter(Boolean);
  const scr = parts[0] || '';
  const view = $('#view');
  $('#side').classList.remove('open');
  $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === scr));
  if (!scr) { go('#/' + firstAllowed()); return; }
  let guard = { invoices: 'invoices', debts: 'debts', clients: 'clients', treasury: 'treasury', counter: 'counter', expenses: 'expenses', settings: 'settings', print: 'invoices' }[scr];
  if (scr === 'print' && parts[1] === 'debt') guard = 'debts';
  if (scr === 'print' && parts[1] === 'debts') guard = 'debts';
  if (guard && !canSee(guard)) {
    setTitle('غير مصرح');
    view.innerHTML = '<div class="card"><div class="empty"><span class="big">🔒</span>لا تملك صلاحية الوصول لهذه الشاشة</div></div>';
    return;
  }
  try {
    if (scr === 'clients') return V.clients(view, parts);
    if (scr === 'invoices') return V.invoices(view, parts);
    if (scr === 'debts') return V.debts(view, parts);
    if (scr === 'print') return V.print(view, parts);
    if (scr === 'treasury') return V.treasury(view, parts);
    if (scr === 'counter') return V.counter(view, parts);
    if (scr === 'expenses') return V.expenses(view, parts);
    if (scr === 'settings') return V.settings(view, parts);
  } catch (err) {
    view.innerHTML = '<div class="card"><h2>حدث خطأ</h2><p class="note">' + esc(err && err.message || err) + '</p><button class="btn ghost" onclick="location.reload()">إعادة التحميل</button></div>';
    console.error(err);
    return;
  }
  go('#/' + firstAllowed());
}

const V = {};

/* ------------------------- السمة ------------------------- */
const PRESETS = [
  { name: 'كحلي وذهبي', p: '#0f2347', a: '#d4a843' },
  { name: 'أخضر زمردي', p: '#0f5132', a: '#d9b44a' },
  { name: 'أزرق ملكي', p: '#12275c', a: '#4fa3e3' },
  { name: 'بنفسجي', p: '#3b1e5a', a: '#c79bf0' },
  { name: 'عنابي', p: '#5c1220', a: '#e0a458' },
  { name: 'رمادي فحمي', p: '#263238', a: '#7fd1ae' },
  { name: 'تركواز', p: '#0b4f5c', a: '#ffce6b' }
];

function hexToRgb(hex) {
  let h = String(hex || '#000').trim().replace('#', '');
  if (h.length === 3) h = h.split('').map(c => c + c).join('');
  const num = parseInt(h.slice(0, 6), 16);
  if (!isFinite(num)) return { r: 15, g: 35, b: 71 };
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

/* pct موجب يفتّح، سالب يغمّق */
function shade(hex, pct) {
  try {
    const { r, g, b } = hexToRgb(hex);
    const f = v => pct >= 0
      ? Math.round(v + (255 - v) * pct / 100)
      : Math.round(v * (1 + pct / 100));
    return '#' + [f(r), f(g), f(b)].map(x => Math.max(0, Math.min(255, x)).toString(16).padStart(2, '0')).join('');
  } catch (e) { return hex; }
}

/* لون النص المناسب فوق لون الخلفية */
function readableOn(hex) {
  const { r, g, b } = hexToRgb(hex);
  const lin = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const L = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return L > 0.45 ? '#12151c' : '#ffffff';
}

function applyTheme() {
  const t = D.settings.theme || {};
  const p = t.primary || '#0f2347';
  const a = t.accent || '#d4a843';
  const root = document.documentElement;
  const pr = hexToRgb(p), ar = hexToRgb(a);
  root.style.setProperty('--p', p);
  root.style.setProperty('--p2', shade(p, 18));
  root.style.setProperty('--p3', shade(p, -18));
  root.style.setProperty('--on-p', readableOn(p));
  root.style.setProperty('--acc', a);
  root.style.setProperty('--acc2', shade(a, 18));
  root.style.setProperty('--acc3', shade(a, -18));
  root.style.setProperty('--on-acc', readableOn(a));
  root.style.setProperty('--ring', 'rgba(' + ar.r + ',' + ar.g + ',' + ar.b + ',0.25)');
  root.style.setProperty('--p-ring', 'rgba(' + pr.r + ',' + pr.g + ',' + pr.b + ',0.22)');
  root.style.setProperty('--acc-soft', 'rgba(' + ar.r + ',' + ar.g + ',' + ar.b + ',0.14)');
  root.setAttribute('data-theme', t.mode === 'dark' ? 'dark' : 'light');
  root.setAttribute('data-style', t.style === 'flat' ? 'flat' : 'soft');
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.setAttribute('content', p);
  const tb = $('#themeBtn');
  if (tb) tb.innerHTML = t.mode === 'dark' ? ICONS.sun : ICONS.moon;
}
/* =====================================================================
   العملاء
   ===================================================================== */
const invPaid = i => N(i.cash) + N(i.wallet);
const invRem = i => R2(N(i.total) - N(i.disc) - invPaid(i));
const invItemsTotal = i => (i.items || []).reduce((a, it) => a + N(it.qty) * N(it.price), 0);
const clientById = id => D.clients.find(c => c.id === id);
const clientName = id => { const c = clientById(id); return c ? c.name : '⚠ عميل محذوف'; };
const invoicesOf = id => D.invoices.filter(i => i.clientId === id);
const clientDebt = id => Math.max(0, clientBalance(id));
const clientSales = id => invoicesOf(id).reduce((a, i) => a + N(i.total), 0);

function clientLabel(c) {
  const dup = D.clients.filter(x => x.name === c.name).length > 1;
  return dup && c.phone ? c.name + ' — ' + c.phone : c.name;
}

/* ---------------- شاشة العملاء ---------------- */
V.clients = function (view, parts) {
  setTitle('العملاء');
  const sel = new Set();
  let q = '';

  view.innerHTML =
    '<div class="card">' +
    '<div class="searchbox"><span class="si">' + ICONS.search + '</span><input id="cq" placeholder="بحث فوري بالاسم أو الهاتف أو العنوان..." autocomplete="off"></div>' +
    '<div class="row" style="margin-top:10px">' +
    (can('edit') ? '<button class="btn primary" id="addC" type="button">+ عميل جديد</button>' : '') +
    '<button class="btn ghost" id="bulkC" type="button">' + ICONS.whatsapp + ' رسالة واتساب جماعية</button>' +
    '<button class="btn ghost" id="selAll" type="button">تحديد الكل</button>' +
    (can('del') ? '<button class="btn r" id="delSel" type="button" disabled>' + ICONS.trash + ' حذف المحدد</button>' : '') +
    '</div>' +
    '<div class="note" id="cCount" style="margin-top:8px"></div>' +
    '</div>' +
    '<div class="list" id="cList"></div>';

  const list = $('#cList');
  const countEl = $('#cCount');

  function filtered() {
    const t = normAr(q);
    const arr = D.clients.slice().sort((a, b) => String(a.name).localeCompare(String(b.name), 'ar'));
    if (!t) return arr;
    return arr.filter(c => normAr(c.name + ' ' + c.phone + ' ' + c.wa + ' ' + c.addr + ' ' + c.notes).includes(t));
  }

  function draw() {
    const arr = filtered();
    countEl.textContent = 'عدد العملاء: ' + D.clients.length + (q ? ' — نتائج البحث: ' + arr.length : '') + ' — محدد: ' + sel.size;
    const ds = $('#delSel');
    if (ds) ds.disabled = sel.size === 0;
    if (!arr.length) {
      list.innerHTML = '<div class="card"><div class="empty">' +
        (D.clients.length ? 'لا يوجد عميل مطابق لبحثك' : 'لا يوجد عملاء بعد. اضغط «+ عميل جديد» أو استورد قائمة عملائك من الإعدادات') + '</div></div>';
      return;
    }
    list.innerHTML = arr.map(c => {
      const debt = clientDebt(c.id);
      const cnt = invoicesOf(c.id).length;
      return '<div class="item' + (sel.has(c.id) ? ' sel' : '') + '" data-id="' + c.id + '">' +
        '<div class="crow">' +
        '<input type="checkbox" data-chk="' + c.id + '"' + (sel.has(c.id) ? ' checked' : '') + ' aria-label="تحديد">' +
        '<div class="av">' + esc(String(c.name || '؟').trim().charAt(0)) + '</div>' +
        '<div class="grow">' +
        '<div class="nm">' + esc(c.name) + (debt > 0 ? ' <span class="badge bad">مديونية ' + fm(debt) + '</span>' : '') + '</div>' +
        '<div class="meta">' +
        (c.phone ? '<span>' + esc(c.phone) + '</span>' : '') +
        (c.addr ? '<span>' + esc(c.addr) + '</span>' : '') +
        '<span>' + cnt + ' فاتورة</span>' +
        '</div></div></div>' +
        '<div class="actions">' +
        (c.phone ? '<a class="icon-btn" href="' + telLink(c.phone) + '" title="اتصال">' + ICONS.phone + '</a>' : '') +
        ((c.wa || c.phone) ? '<a class="icon-btn" target="_blank" rel="noopener" href="' + waLink(c.wa || c.phone, '') + '" title="واتساب">' + ICONS.whatsapp + '</a>' : '') +
        '<button class="icon-btn" data-st="' + c.id + '" type="button" title="كشف حساب">' + ICONS.file + '</button>' +
        (can('edit') ? '<button class="icon-btn" data-ed="' + c.id + '" type="button" title="تعديل">' + ICONS.edit + '</button>' : '') +
        (can('del') ? '<button class="icon-btn" data-del="' + c.id + '" type="button" title="حذف">' + ICONS.trash + '</button>' : '') +
        '</div></div>';
    }).join('');

    list.querySelectorAll('[data-chk]').forEach(chk => {
      chk.onchange = () => {
        if (chk.checked) sel.add(chk.dataset.chk); else sel.delete(chk.dataset.chk);
        draw();
      };
    });
    list.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => clientForm(b.dataset.ed));
    list.querySelectorAll('[data-del]').forEach(b => b.onclick = () => delClient(b.dataset.del, draw));
    list.querySelectorAll('[data-st]').forEach(b => b.onclick = () => statement(b.dataset.st));
  }

  $('#cq').oninput = e => { q = e.target.value; draw(); };
  $('#selAll').onclick = () => {
    const arr = filtered();
    const allIn = arr.every(c => sel.has(c.id));
    if (allIn) arr.forEach(c => sel.delete(c.id)); else arr.forEach(c => sel.add(c.id));
    draw();
  };
  if ($('#addC')) $('#addC').onclick = () => clientForm();
  $('#bulkC').onclick = () => bulkWhatsApp(Array.from(sel));
  if ($('#delSel')) $('#delSel').onclick = async () => {
    if (!can('del')) return toast('لا تملك صلاحية الحذف', 'err');
    const ids = Array.from(sel).filter(id => clientById(id));
    if (!ids.length) return toast('حدد عملاء أولاً (الخانات بجانب الأسماء)', 'err');
    const withInv = ids.filter(id => invoicesOf(id).length).length;
    const ok = await confirmBox('سيتم حذف <b>' + ids.length + ' عميل</b> نهائياً' +
      (withInv ? ' — و' + withInv + ' منهم لديهم فواتير ستبقى محفوظة في سجلات الفواتير والخزنة' : '') +
      '. هل تريد المتابعة؟', { ok: 'حذف المحدد' });
    if (!ok) return;
    D.clients = D.clients.filter(c => !sel.has(c.id));
    sel.clear();
    save(); draw();
    toast('تم حذف ' + ids.length + ' عميل', 'ok');
  };

  draw();
};

/* ---------------- نموذج عميل ---------------- */
function clientForm(id) {
  if (!can('edit')) return toast('لا تملك صلاحية التعديل', 'err');
  const c = id ? clientById(id) : null;
  const m = modal({
    title: c ? 'تعديل بيانات العميل' : 'عميل جديد',
    body:
      '<label>اسم العميل *</label><input id="fName" value="' + esc(c ? c.name : '') + '" placeholder="مثال: أحمد محمد">' +
      '<div class="field-row"><div><label>رقم الهاتف</label><input id="fPhone" inputmode="tel" value="' + esc(c ? c.phone : '') + '" placeholder="01xxxxxxxxx"></div>' +
      '<div><label>رقم الواتساب</label><input id="fWa" inputmode="tel" value="' + esc(c ? c.wa : '') + '" placeholder="نفس الهاتف إن تُرك فارغاً"></div></div>' +
      '<label>العنوان</label><input id="fAddr" value="' + esc(c ? c.addr : '') + '" placeholder="القرية / الشارع">' +
      '<label>ملاحظات</label><textarea id="fNotes" placeholder="أي ملاحظات عن العميل">' + esc(c ? c.notes : '') + '</textarea>',
    footer: '<button class="btn ghost" data-cancel type="button">إلغاء</button><button class="btn primary" data-save type="button">حفظ</button>',
    onOpen: (el, close) => {
      el.querySelector('[data-cancel]').onclick = close;
      el.querySelector('[data-save]').onclick = async () => {
        const name = el.querySelector('#fName').value.trim();
        if (!name) { toast('اكتب اسم العميل', 'err'); return; }
        const phone = el.querySelector('#fPhone').value.trim();
        const wa = el.querySelector('#fWa').value.trim();
        const addr = el.querySelector('#fAddr').value.trim();
        const notes = el.querySelector('#fNotes').value.trim();
        const dup = D.clients.find(x => x.name === name && x.id !== (c ? c.id : ''));
        if (dup && !(await confirmBox('يوجد عميل آخر بنفس الاسم: <b>' + esc(name) + '</b>. هل تريد الحفظ على أي حال؟', { ok: 'حفظ' }))) return;
        if (c) Object.assign(c, { name, phone, wa, addr, notes });
        else D.clients.push({ id: uid(), name, phone, wa, addr, notes, created: today() });
        save(); close(); route(); toast(c ? 'تم تحديث بيانات العميل' : 'تمت إضافة العميل', 'ok');
      };
    }
  });
  return m;
}

async function delClient(id, cb) {
  if (!can('del')) return toast('لا تملك صلاحية الحذف', 'err');
  const c = clientById(id); if (!c) return;
  const n = invoicesOf(id).length;
  const ok = await confirmBox('سيتم حذف العميل <b>' + esc(c.name) + '</b>' + (n ? ' مع بياناته فقط — فواتيره (' + n + ') ستبقى محفوظة في السجلات' : '') + '. هل تريد المتابعة؟', { ok: 'حذف العميل' });
  if (!ok) return;
  D.clients = D.clients.filter(x => x.id !== id);
  save(); if (cb) cb(); else route();
  toast('تم حذف العميل', 'ok');
}

/* ---------------- كشف حساب ---------------- */
function statement(id) {
  const c = clientById(id); if (!c) return;
  const invs = invoicesOf(id).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const tot = invs.reduce((a, i) => a + N(i.total), 0);
  const disc = invs.reduce((a, i) => a + N(i.disc), 0);
  const paid = invs.reduce((a, i) => a + invPaid(i), 0);
  const rem = R2(tot - disc - paid);
  const rows = invs.map(i => '<tr><td>' + fd(i.date) + '</td><td>' + esc(i.no || '') + '</td><td>' + fm(i.total) + '</td><td>' + fm(i.disc) + '</td><td>' + fm(invPaid(i)) + '</td><td class="' + (invRem(i) > 0 ? 'neg' : 'pos') + '">' + fm(invRem(i)) + '</td></tr>').join('');
  modal({
    title: 'كشف حساب — ' + c.name,
    body:
      '<div class="note" style="margin-bottom:8px">' + [c.phone, c.addr].filter(Boolean).map(esc).join(' · ') + '</div>' +
      '<div class="kpis">' +
      '<div class="kpi"><span>عدد الفواتير</span><b>' + invs.length + '</b></div>' +
      '<div class="kpi b"><span>إجمالي المبيعات</span><b>' + fm(tot) + '</b></div>' +
      '<div class="kpi g"><span>المسدد</span><b>' + fm(paid) + '</b></div>' +
      '<div class="kpi r"><span>المتبقي</span><b>' + fm(rem) + '</b></div>' +
      '</div>' +
      (invs.length ? '<div class="tbl-wrap"><table><thead><tr><th>التاريخ</th><th>الفاتورة</th><th>الإجمالي</th><th>خصم</th><th>المدفوع</th><th>المتبقي</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
        : '<div class="empty">لا توجد فواتير لهذا العميل</div>'),
    footer: '<button class="btn ghost" data-x2 type="button">إغلاق</button>' + ((c.wa || c.phone) ? '<a class="btn g" target="_blank" rel="noopener" href="' + waLink(c.wa || c.phone, 'كشف حساب ' + c.name + ': إجمالي ' + fm(tot) + ' — المتبقي ' + fm(rem)) + '">إرسال ملخص واتساب</a>' : ''),
    onOpen: (el, close) => { el.querySelector('[data-x2]').onclick = close; }
  });
}

/* ---------------- واتساب جماعي ---------------- */
function bulkWhatsApp(ids) {
  if (!ids.length) return toast('حدد عملاء أولاً (الخانات بجانب الأسماء)', 'err');
  const targets = ids.map(clientById).filter(Boolean).filter(c => c.wa || c.phone);
  const skipped = ids.length - targets.length;
  const m = modal({
    title: 'رسالة واتساب جماعية (' + targets.length + ' عميل)',
    body:
      '<label>نص الرسالة</label>' +
      '<textarea id="bwText" placeholder="مثال: أهلاً {الاسم}، نود تذكيركم بموعد السداد...">أهلاً {الاسم}،</textarea>' +
      '<div class="note">اكتب {الاسم} داخل الرسالة ليتم استبدالها باسم كل عميل تلقائياً.</div>' +
      (skipped ? '<div class="note warnc" style="margin-top:6px">' + skipped + ' عميل بدون رقم واتساب وسيتم تخطيه.</div>' : '') +
      '<div id="bwList" style="margin-top:12px"></div>',
    footer: '<button class="btn ghost" data-cancel type="button">إلغاء</button><button class="btn primary" data-prep type="button">تجهيز الرسائل</button>',
    onOpen: (el, close) => {
      el.querySelector('[data-cancel]').onclick = close;
      el.querySelector('[data-prep]').onclick = () => {
        const tpl = el.querySelector('#bwText').value;
        if (!tpl.trim()) { toast('اكتب نص الرسالة', 'err'); return; }
        const list = el.querySelector('#bwList');
        list.innerHTML = '<h3>اضغط «فتح» لكل عميل لإرسال الرسالة</h3>' + targets.map((c, idx) => {
          const txt = tpl.replace(/\{الاسم\}/g, c.name).replace(/\{name\}/g, c.name);
          return '<div class="item"><div class="crow"><div class="av">' + (idx + 1) + '</div><div class="grow"><div class="nm">' + esc(c.name) + '</div>' +
            '<div class="meta">' + esc(c.wa || c.phone) + '</div></div>' +
            '<a class="btn g sm" target="_blank" rel="noopener" href="' + waLink(c.wa || c.phone, txt) + '">فتح</a></div></div>';
        }).join('') +
          '<div class="note" style="margin-top:8px">ملاحظة: واتساب يفتح محادثة كل عميل منفصلة — اضغط إرسال داخل واتساب لكل رسالة.</div>';
        list.scrollIntoView({ behavior: 'smooth' });
      };
    }
  });
  return m;
}
/* =====================================================================
   الفواتير
   ===================================================================== */
function nextInvNo() {
  D.seq.inv = N(D.seq.inv) + 1;
  return 'INV-' + String(D.seq.inv).padStart(5, '0');
}

V.invoices = function (view, parts) {
  setTitle('الفواتير');
  let q = '';

  view.innerHTML =
    '<div class="card">' +
    '<div class="card-h"><h2>ملخص الفواتير</h2><span class="badge acc" id="pLbl"></span></div>' +
    periodUI('inv') +
    '<div class="kpis" id="invKpi"></div>' +
    '</div>' +
    '<div class="card">' +
    '<div class="row" style="margin-bottom:8px">' +
    (can('edit') ? '<button class="btn primary" id="addInv" type="button">+ فاتورة جديدة</button>' : '') +
    '</div>' +
    '<div class="searchbox"><span class="si">' + ICONS.search + '</span><input id="iq" placeholder="بحث فوري باسم العميل أو رقم الفاتورة..." autocomplete="off"></div>' +
    '</div>' +
    '<div class="list" id="invList"></div>';

  const kpi = $('#invKpi');
  const list = $('#invList');

  function draw() {
    const r = range();
    const inRange = D.invoices.filter(i => inR(i.date, r));
    const sum = k => inRange.reduce((a, i) => a + N(i[k]), 0);
    const paid = inRange.reduce((a, i) => a + invPaid(i), 0);
    const rem = inRange.reduce((a, i) => a + invRem(i), 0);
    $('#pLbl').textContent = periodLabel();
    kpi.innerHTML =
      '<div class="kpi"><span>إجمالي الفواتير</span><b>' + fm(sum('total')) + '</b><span class="sub">' + CURRENCY + '</span></div>' +
      '<div class="kpi g"><span>التحصيل النقدي</span><b>' + fm(sum('cash')) + '</b><span class="sub">' + CURRENCY + '</span></div>' +
      '<div class="kpi g"><span>الكاش</span><b>' + fm(sum('wallet')) + '</b><span class="sub">' + CURRENCY + '</span></div>' +
      '<div class="kpi r"><span>المتبقي</span><b>' + fm(rem) + '</b><span class="sub">' + CURRENCY + '</span></div>' +
      '<div class="kpi b"><span>الخصومات</span><b>' + fm(sum('disc')) + '</b><span class="sub">' + CURRENCY + '</span></div>' +
      '<div class="kpi"><span>عدد الفواتير</span><b>' + inRange.length + '</b><span class="sub">المسدد ' + fm(paid) + '</span></div>';

    const t = normAr(q);
    let arr = D.invoices.slice().sort((a, b) => (String(b.date) + (b.no || '')).localeCompare(String(a.date) + (a.no || '')));
    arr = arr.filter(i => inR(i.date, r));
    if (t) arr = arr.filter(i => normAr((i.no || '') + ' ' + clientName(i.clientId)).includes(t));

    if (!arr.length) {
      list.innerHTML = '<div class="card"><div class="empty">' +
        (D.invoices.length ? 'لا توجد فواتير في هذه الفترة أو مطابقة للبحث' : 'لا توجد فواتير بعد. اضغط «+ فاتورة جديدة»') + '</div></div>';
      return;
    }
    list.innerHTML = arr.map(i => {
      const rem = invRem(i);
      const mode = i.mode === 'detailed' ? 'مفصلة' : 'إجمالية';
      return '<div class="item">' +
        '<div class="crow">' +
        '<div class="grow"><div class="nm">' + esc(clientName(i.clientId)) + ' <span class="badge">' + mode + '</span>' +
        (rem > 0 ? ' <span class="badge bad">متبقي ' + fm(rem) + '</span>' : ' <span class="badge ok">مسددة</span>') + '</div>' +
        '<div class="meta"><span>' + fd(i.date) + '</span><span>' + esc(i.no || '') + '</span>' +
        '<span>نقدي ' + fm(i.cash) + '</span><span>كاش ' + fm(i.wallet) + '</span>' +
        (N(i.disc) ? '<span>خصم ' + fm(i.disc) + '</span>' : '') + '</div></div>' +
        '<div class="amt">' + fm(i.total) + '<span class="note" style="font-weight:400"> ' + CURRENCY + '</span></div></div>' +
        '<div class="payrow">' +
        payChip(i, 'cash', 'نقدي') +
        payChip(i, 'wallet', 'كاش') +
        payChip(i, 'disc', 'خصم') +
        '</div>' +
        '<div class="actions">' +
        '<button class="icon-btn" data-pr="' + i.id + '" type="button" title="طباعة">' + ICONS.print + '</button>' +
        (can('edit') ? '<button class="icon-btn" data-ed="' + i.id + '" type="button" title="تعديل">' + ICONS.edit + '</button>' : '') +
        (can('del') ? '<button class="icon-btn" data-del="' + i.id + '" type="button" title="حذف">' + ICONS.trash + '</button>' : '') +
        '<button class="icon-btn wa" data-wa="' + i.id + '" type="button" title="إرسال الفاتورة على واتساب">' + ICONS.whatsapp + '</button>' +
        '</div></div>';
    }).join('');

    list.querySelectorAll('[data-pr]').forEach(b => b.onclick = () => go('#/print/' + b.dataset.pr));
    list.querySelectorAll('[data-wa]').forEach(b => b.onclick = () => sendInvoiceWhatsApp(b.dataset.wa));
    list.querySelectorAll('[data-pay]').forEach(b => b.onclick = () => quickInvoiceAmount(b.dataset.pay, b.dataset.f, draw));
    list.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => invoiceForm(b.dataset.ed, draw));
    list.querySelectorAll('[data-del]').forEach(b => b.onclick = () => delInvoice(b.dataset.del, draw));
  }

  wirePeriod('inv', () => { draw(); });
  $('#iq').oninput = e => { q = e.target.value; draw(); };
  if ($('#addInv')) $('#addInv').onclick = () => invoiceForm(null, draw);
  draw();
};

/* ---------------- إدخال مبلغ بنافذة ---------------- */
function askAmount(title, current, allowZero) {
  return new Promise(resolve => {
    let val = current === undefined || current === null ? '' : String(current);
    const m = modal({
      title: title,
      center: true,
      body: '<label>المبلغ (' + CURRENCY + ')</label><input id="amVal" inputmode="decimal" value="' + esc(val) + '" style="font-size:20px;text-align:center;font-weight:700">' +
        '<div class="note" style="margin-top:8px">اكتب المبلغ ثم اضغط حفظ — اكتب 0 للإلغاء.</div>',
      footer: '<button class="btn ghost" data-c type="button">إلغاء</button><button class="btn primary" data-s type="button">حفظ</button>',
      onOpen: (el, close) => {
        const inp = el.querySelector('#amVal');
        setTimeout(() => { inp.focus(); inp.select(); }, 80);
        const done = () => {
          const v = N(inp.value);
          if (!allowZero && v <= 0) { toast('أدخل مبلغاً أكبر من صفر', 'err'); return; }
          close(); resolve(R2(v));
        };
        el.querySelector('[data-s]').onclick = done;
        el.querySelector('[data-c]').onclick = () => { close(); resolve(null); };
        inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); done(); } };
      }
    });
    m.mask.addEventListener('click', e => { if (e.target === m.mask) resolve(null); });
  });
}

/* ---------------- نموذج الفاتورة ---------------- */
function invoiceForm(id, after) {
  if (!can('edit')) return toast('لا تملك صلاحية الإضافة أو التعديل', 'err');
  const inv = id ? D.invoices.find(x => x.id === id) : null;
  const st = {
    mode: inv ? inv.mode : 'detailed',
    clientId: inv ? inv.clientId : '',
    date: inv ? inv.date : today(),
    items: inv && inv.items && inv.items.length ? inv.items.map(x => ({ name: x.name, qty: x.qty, price: x.price })) : [{ name: '', qty: 1, price: '' }],
    totalInput: inv ? inv.total : '',
    disc: inv ? N(inv.disc) : 0,
    cash: inv ? N(inv.cash) : 0,
    wallet: inv ? N(inv.wallet) : 0,
    note: inv ? (inv.note || '') : ''
  };
  const newNo = inv ? inv.no : 'INV-' + String(N(D.seq.inv) + 1).padStart(5, '0');

  const m = modal({
    title: (inv ? 'تعديل الفاتورة ' + esc(inv.no || '') : 'فاتورة جديدة'),
    body:
      '<div class="seg" id="fmMode"><button type="button" data-m="detailed">فاتورة مفصلة</button><button type="button" data-m="total">فاتورة إجمالية</button></div>' +
      '<div class="field-row" style="margin-top:6px"><div><label>تاريخ الفاتورة *</label><input type="date" id="fmDate" value="' + esc(st.date) + '"></div>' +
      '<div><label>رقم الفاتورة</label><input id="fmNo" value="' + esc(newNo) + '" readonly style="opacity:.75"></div></div>' +
      '<label>العميل *</label>' +
      '<div style="position:relative"><input id="fmClient" placeholder="اكتب حرفاً من اسم العميل..." autocomplete="off">' +
      '<div id="fmSug" class="hidden" style="position:absolute;z-index:5;inset-inline:0;top:100%;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:var(--sh2);max-height:230px;overflow-y:auto;margin-top:4px"></div></div>' +
      '<div id="fmItemsWrap"></div>' +
      '<div id="fmTotals" style="margin-top:8px"></div>' +
      '<div class="field-row three" id="fmPays" style="margin-top:4px"></div>' +
      '<label>ملاحظات</label><input id="fmNote" value="' + esc(st.note) + '" placeholder="ملاحظة على الفاتورة (اختياري)">' +
      '<div class="note" id="fmRem" style="margin-top:10px;font-weight:700"></div>',
    footer: '<button class="btn ghost" data-cancel type="button">إلغاء</button><button class="btn primary" data-save type="button">حفظ الفاتورة</button>' +
      '<button class="btn g" data-savepr type="button">حفظ وطباعة</button>',
    onOpen: (el, close) => {
      const q = s => el.querySelector(s);
      const clientInput = q('#fmClient');
      const sug = q('#fmSug');

      /* نوع الفاتورة */
      function drawMode() {
        el.querySelectorAll('#fmMode button').forEach(b => b.classList.toggle('on', b.dataset.m === st.mode));
        drawItems();
      }
      el.querySelectorAll('#fmMode button').forEach(b => b.onclick = () => { st.mode = b.dataset.m; drawMode(); drawTotals(); });

      /* العملاء */
      clientInput.value = st.clientId ? clientLabel(clientById(st.clientId) || { name: '' }) : '';
      function showSug() {
        const t = normAr(clientInput.value);
        let arr = D.clients.slice();
        if (t) arr = arr.filter(c => normAr(c.name + ' ' + c.phone).includes(t));
        arr = arr.slice(0, 40);
        if (!arr.length) {
          sug.innerHTML = '<div class="empty" style="padding:12px">لا يوجد عميل مطابق — أضِفه من شاشة العملاء</div>';
        } else {
          sug.innerHTML = arr.map(c => '<div data-cid="' + c.id + '" style="padding:9px 12px;border-bottom:1px solid var(--line);cursor:pointer;font-size:13.5px">' +
            '<b>' + esc(c.name) + '</b>' + (c.phone ? ' <span class="note">' + esc(c.phone) + '</span>' : '') +
            (c.addr ? ' <span class="note">· ' + esc(c.addr) + '</span>' : '') + '</div>').join('');
          sug.querySelectorAll('[data-cid]').forEach(d => d.onclick = () => {
            st.clientId = d.dataset.cid;
            clientInput.value = clientLabel(clientById(st.clientId));
            sug.classList.add('hidden');
          });
        }
        sug.classList.remove('hidden');
      }
      clientInput.onfocus = showSug;
      clientInput.oninput = () => { st.clientId = ''; showSug(); };
      clientInput.onblur = () => setTimeout(() => sug.classList.add('hidden'), 180);

      /* الأصناف */
      function drawItems() {
        const w = q('#fmItemsWrap');
        if (st.mode !== 'detailed') {
          w.innerHTML = '<label>إجمالي الفاتورة *</label><input id="fmTotal" inputmode="decimal" value="' + esc(st.totalInput) + '" placeholder="0" style="font-size:18px;font-weight:700;text-align:center">';
          const t = q('#fmTotal');
          t.oninput = () => { st.totalInput = t.value; drawTotals(); };
          return;
        }
        w.innerHTML = '<label>أصناف الفاتورة</label>' +
          '<div class="tbl-wrap"><table><thead><tr><th style="min-width:120px">اسم الصنف</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th><th></th></tr></thead><tbody>' +
          st.items.map((it, idx) => '<tr>' +
            '<td style="padding:4px"><input data-i="' + idx + '" data-f="name" value="' + esc(it.name) + '" placeholder="الصنف" style="padding:7px;font-size:13.5px"></td>' +
            '<td style="padding:4px"><input data-i="' + idx + '" data-f="qty" inputmode="decimal" value="' + esc(it.qty) + '" style="padding:7px;width:64px;text-align:center;font-size:13.5px"></td>' +
            '<td style="padding:4px"><input data-i="' + idx + '" data-f="price" inputmode="decimal" value="' + esc(it.price) + '" style="padding:7px;width:84px;text-align:center;font-size:13.5px"></td>' +
            '<td style="padding:4px;font-weight:700">' + fm(N(it.qty) * N(it.price)) + '</td>' +
            '<td style="padding:4px"><button class="icon-btn" data-rm="' + idx + '" type="button" style="width:32px;height:32px">' + ICONS.close + '</button></td>' +
            '</tr>').join('') + '</tbody></table></div>' +
          '<button class="btn ghost sm" id="fmAddItem" type="button" style="margin-top:8px">+ إضافة صنف</button>';
        w.querySelectorAll('input[data-i]').forEach(inp => {
          inp.oninput = () => {
            const i = +inp.dataset.i;
            st.items[i][inp.dataset.f] = inp.value;
            if (inp.dataset.f !== 'name') {
              const row = inp.closest('tr');
              row.children[3].textContent = fm(N(st.items[i].qty) * N(st.items[i].price));
            }
            drawTotals();
          };
        });
        w.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => {
          st.items.splice(+b.dataset.rm, 1);
          if (!st.items.length) st.items.push({ name: '', qty: 1, price: '' });
          drawItems(); drawTotals();
        });
        q('#fmAddItem').onclick = () => { st.items.push({ name: '', qty: 1, price: '' }); drawItems(); drawTotals(); };
      }

      /* الإجماليات والمدفوعات */
      function calcTotal() {
        if (st.mode === 'detailed') return R2(st.items.reduce((a, it) => a + N(it.qty) * N(it.price), 0));
        return R2(N(st.totalInput));
      }
      function drawTotals() {
        const total = calcTotal();
        const rem = R2(total - N(st.disc) - N(st.cash) - N(st.wallet));
        q('#fmTotals').innerHTML =
          '<div class="count-total"><span>إجمالي الفاتورة</span><span>' + fm(total) + ' ' + CURRENCY + '</span></div>';
        q('#fmPays').innerHTML =
          tile('التحصيل النقدي', 'cash', st.cash) +
          tile('الكاش', 'wallet', st.wallet) +
          tile('الخصم', 'disc', st.disc);
        q('#fmPays').querySelectorAll('[data-tile]').forEach(b => b.onclick = async () => {
          const k = b.dataset.tile;
          const v = await askAmount('تسجيل ' + b.dataset.lbl, st[k], true);
          if (v === null) return;
          st[k] = v; drawTotals();
        });
        q('#fmRem').innerHTML = 'المتبقي بعد الخصم والمدفوعات: <span class="' + (rem > 0 ? 'neg' : 'pos') + '">' + fm(rem) + ' ' + CURRENCY + '</span>';
      }
      function tile(lbl, k, v) {
        return '<div><label>' + lbl + '</label><button class="btn ' + (N(v) ? 'acc' : 'ghost') + ' block" type="button" data-tile="' + k + '" data-lbl="' + lbl + '" style="justify-content:space-between">' +
          '<span style="font-size:12px;opacity:.85">' + (N(v) ? 'تعديل' : 'تسجيل') + '</span><span style="font-weight:800">' + fm(v) + '</span></button></div>';
      }

      /* الحفظ */
      function collect() {
        if (!st.clientId) { toast('اختر العميل من القائمة', 'err'); return null; }
        if (!q('#fmDate').value) { toast('اكتب تاريخ الفاتورة', 'err'); return null; }
        st.date = q('#fmDate').value;
        st.note = q('#fmNote').value.trim();
        const total = calcTotal();
        if (total <= 0) { toast('إجمالي الفاتورة يجب أن يكون أكبر من صفر', 'err'); return null; }
        const items = st.mode === 'detailed'
          ? st.items.filter(it => String(it.name).trim() || N(it.price)).map(it => ({ name: String(it.name).trim(), qty: N(it.qty) || 1, price: N(it.price) }))
          : [];
        return { clientId: st.clientId, date: st.date, mode: st.mode, items, total, disc: R2(st.disc), cash: R2(st.cash), wallet: R2(st.wallet), note: st.note };
      }
      async function doSave(thenPrint) {
        const data = collect(); if (!data) return;
        const rem = R2(data.total - data.disc - data.cash - data.wallet);
        if (rem < 0 && !(await confirmBox('المدفوع + الخصم أكبر من إجمالي الفاتورة (المتبقي ' + fm(rem) + ' ' + CURRENCY + '). هل تريد الحفظ على أي حال؟', { ok: 'حفظ' }))) return;
        let target;
        if (inv) {
          Object.assign(inv, data);
          target = inv;
        } else {
          target = Object.assign({ id: uid(), no: nextInvNo(), created: new Date().toISOString() }, data);
          D.invoices.push(target);
        }
        save(); close();
        toast(inv ? 'تم تحديث الفاتورة' : 'تم حفظ الفاتورة ' + target.no, 'ok');
        if (thenPrint) go('#/print/' + target.id);
        else if (after) after(); else route();
      }
      q('[data-cancel]').onclick = close;
      q('[data-save]').onclick = () => doSave(false);
      q('[data-savepr]').onclick = () => doSave(true);

      drawMode();
      drawTotals();
    }
  });
  return m;
}

/* ---------------- أزرار التحصيل والخصم السريعة ---------------- */
function payChip(inv, field, label) {
  const v = N(inv[field]);
  return '<button class="chip ' + field + (v ? ' has' : '') + '" type="button" data-pay="' + inv.id + '" data-f="' + field + '"' +
    (can('edit') ? '' : ' disabled') + ' title="' + label + ' — اضغط للتسجيل">' +
    '<span class="cl">' + label + '</span><span class="cv">' + (v ? fm(v) : '+') + '</span></button>';
}

/* حقل مبلغ بلا قائمة اقتراحات المتصفح: اسم ومعرّف عشوائيان في كل فتح + autocomplete=off */
function rndTag() { return Math.random().toString(36).slice(2, 9); }
function amtClean(v) {
  let t = String(v == null ? '' : v)
    .replace(/[\u0660-\u0669]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[\u06F0-\u06F9]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[^\d.]/g, '');
  const i = t.indexOf('.');
  if (i >= 0) t = t.slice(0, i + 1) + t.slice(i + 1).replace(/\./g, '');
  return t;
}

function amountDialog(opts) {
  return new Promise(resolve => {
    const cur = N(opts.current);
    let mode = opts.mode || 'set';
    const m = modal({
      title: opts.title,
      center: true,
      body:
        '<div class="count-total" style="margin-bottom:10px"><span>المسجل حالياً</span><span>' + fm(cur) + ' ' + CURRENCY + '</span></div>' +
        (opts.allowAdd
          ? '<div class="seg" id="amMode" style="width:100%;margin-bottom:6px">' +
            '<button type="button" data-m="add" style="flex:1">إضافة للمسجل</button>' +
            '<button type="button" data-m="set" style="flex:1">تعيين المبلغ</button></div>'
          : '') +
        '<label style="margin-top:8px">المبلغ (' + CURRENCY + ')</label>' +
        '<input data-amt="1" id="amVal_' + rndTag() + '" name="amt_' + rndTag() + '" type="text" inputmode="decimal" ' +
        'autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" ' +
        'value="" placeholder="0" style="font-size:20px;text-align:center;font-weight:700">' +
        '<div class="duebox">' +
          '<div class="duerow"><span>المستحق على الفاتورة</span><b>' + fm(N(opts.due)) + ' ' + CURRENCY + '</b></div>' +
          '<div class="duerow after" id="amAfter" hidden><span>المتبقي بعد هذا المبلغ</span><b id="amAfterVal">—</b></div>' +
        '</div>' +
        '<div class="note" id="amHint" style="margin-top:6px;text-align:center"></div>',
      footer: '<button class="btn ghost" data-c type="button">إلغاء</button><button class="btn primary" data-s type="button">تسجيل</button>',
      onOpen: (el, close) => {
        const inp = el.querySelector('[data-amt]');
        const hint = el.querySelector('#amHint');
        const paint = () => {
          if (opts.allowAdd) {
            el.querySelectorAll('#amMode button').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
          }
          const raw = inp.value.trim();
          hint.textContent = opts.hint || '';
          const row = el.querySelector('#amAfter');
          if (!raw) { row.hidden = true; return; }
          const v = N(raw);
          const eff = (mode === 'add' && opts.allowAdd) ? R2(cur + v) : R2(v);
          const after = R2(N(opts.due) - (eff - cur));
          row.hidden = false;
          row.classList.toggle('over', after < 0);
          row.firstElementChild.textContent = after < 0 ? 'يتجاوز المستحق بـ' : 'المتبقي بعد هذا المبلغ';
          el.querySelector('#amAfterVal').textContent = fm(Math.abs(after)) + ' ' + CURRENCY;
        };
        if (opts.allowAdd) {
          el.querySelectorAll('#amMode button').forEach(b => b.onclick = () => { mode = b.dataset.m; paint(); });
        }
        inp.oninput = () => { const c = amtClean(inp.value); if (c !== inp.value) inp.value = c; paint(); };
        setTimeout(() => inp.focus(), 90);
        paint();
        const done = () => {
          if (!inp.value.trim()) { toast('اكتب المبلغ', 'err'); return; }
          const v = R2(N(inp.value));
          if (v < 0) { toast('المبلغ غير صحيح', 'err'); return; }
          if (v === 0 && mode !== 'set') { toast('اكتب مبلغاً أكبر من صفر', 'err'); return; }
          close();
          resolve({ mode: opts.allowAdd ? mode : 'set', value: v });
        };
        el.querySelector('[data-s]').onclick = done;
        el.querySelector('[data-c]').onclick = () => { close(); resolve(null); };
        inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); done(); } };
      }
    });
    m.mask.addEventListener('click', e => { if (e.target === m.mask) resolve(null); });
  });
}

async function quickInvoiceAmount(id, field, cb) {
  if (!can('edit')) return toast('لا تملك صلاحية التعديل', 'err');
  const inv = D.invoices.find(x => x.id === id);
  if (!inv) return;
  const cur = N(inv[field]);
  const titles = { cash: 'تحصيل نقدي', wallet: 'تحصيل كاش', disc: 'خصم على الفاتورة' };
  const hints = {
    cash: 'يُضاف للتحصيل النقدي والخزنة فوراً.',
    wallet: 'يُضاف للكاش ورصيد المحفظة فوراً.',
    disc: 'الخصم يُخفَّض به المتبقي على الفاتورة.'
  };
  const res = await amountDialog({
    title: titles[field],
    current: cur,
    due: invRem(inv),
    mode: field === 'disc' ? 'set' : 'add',
    allowAdd: cur > 0 && field !== 'disc',
    hint: hints[field]
  });
  if (!res) return;
  const next = res.mode === 'add' ? R2(cur + res.value) : R2(res.value);
  const old = N(inv[field]);
  inv[field] = next;
  const rem = invRem(inv);
  if (rem < 0) {
    const ok = await confirmBox('المدفوع + الخصم أكبر من إجمالي الفاتورة (المتبقي ' + fm(rem) + ' ' + CURRENCY + '). هل تريد الحفظ على أي حال؟', { ok: 'حفظ' });
    if (!ok) { inv[field] = old; return; }
  }
  save();
  if (cb) cb(); else route();
  toast((field === 'disc' ? 'تم تسجيل الخصم: ' : 'تم تسجيل ' + (field === 'cash' ? 'التحصيل النقدي: ' : 'الكاش: ')) + fm(next) + ' ' + CURRENCY, 'ok');
}

/* ---------------- إرسال الفاتورة على واتساب ---------------- */
function invoiceWaText(inv) {
  const co = D.settings.company || {};
  const c = clientById(inv.clientId);
  const L = [];
  L.push('فاتورة ' + (inv.no || ''));
  if (c) L.push('العميل: ' + c.name);
  L.push('التاريخ: ' + fd(inv.date));
  L.push('الإجمالي: ' + fm(inv.total) + ' ' + CURRENCY);
  if (N(inv.disc)) L.push('الخصم: ' + fm(inv.disc) + ' ' + CURRENCY);
  L.push('المدفوع نقدي: ' + fm(inv.cash) + ' ' + CURRENCY);
  L.push('المدفوع كاش: ' + fm(inv.wallet) + ' ' + CURRENCY);
  L.push('المتبقي: ' + fm(invRem(inv)) + ' ' + CURRENCY);
  L.push('');
  L.push(co.name || 'شركتي للتجارة');
  if (co.phone) L.push('هاتف: ' + co.phone);
  if (co.addr) L.push(co.addr);
  return L.join('\n');
}

function sendInvoiceWhatsApp(id) {
  const inv = D.invoices.find(x => x.id === id);
  if (!inv) return;
  const c = clientById(inv.clientId);
  const phone = c ? (c.wa || c.phone) : '';
  const text = invoiceWaText(inv);
  if (!phone) {
    modal({
      title: 'لا يوجد رقم واتساب',
      center: true,
      body: '<p style="margin:4px 0 10px;font-size:14.5px">' +
        (c ? 'العميل <b>' + esc(c.name) + '</b> ليس له رقم هاتف أو واتساب مسجّل.'
           : 'عميل هذه الفاتورة غير موجود في قائمة العملاء.') +
        '</p><div class="note">أضف رقم الواتساب في بطاقة العميل ثم أعد المحاولة.</div>',
      footer: (c ? '<button class="btn ghost" data-copy type="button">نسخ نص الفاتورة</button>' +
        '<button class="btn primary" data-edit type="button">فتح بطاقة العميل</button>'
        : '<button class="btn ghost" data-copy type="button">نسخ نص الفاتورة</button><button class="btn primary" data-x3 type="button">إغلاق</button>'),
      onOpen: (el, close) => {
        const cp = el.querySelector('[data-copy]');
        if (cp) cp.onclick = () => copyText(text);
        const ed = el.querySelector('[data-edit]');
        if (ed) ed.onclick = () => { close(); clientForm(c.id); };
        const x3 = el.querySelector('[data-x3]');
        if (x3) x3.onclick = close;
      }
    });
    return;
  }
  const url = waLink(phone, text);
  const w = window.open(url, '_blank');
  if (!w) {
    modal({
      title: 'فتح واتساب',
      center: true,
      body: '<p class="note" style="margin:4px 0 10px">المتصفح منع الفتح التلقائي. اضغط الزر لفتح واتساب مع نص الفاتورة.</p>',
      footer: '<a class="btn g" target="_blank" rel="noopener" href="' + url + '">فتح واتساب</a>'
    });
    return;
  }
  toast('تم تجهيز رسالة الفاتورة على واتساب', 'ok');
}

function copyText(txt) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => toast('تم نسخ نص الفاتورة', 'ok'), () => toast('تعذر النسخ', 'err'));
      return;
    }
  } catch (e) { /* تجاهل */ }
  const ta = document.createElement('textarea');
  ta.value = txt;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); toast('تم نسخ نص الفاتورة', 'ok'); } catch (e) { toast('تعذر النسخ', 'err'); }
  ta.remove();
}

async function delInvoice(id, cb) {
  if (!can('del')) return toast('لا تملك صلاحية الحذف', 'err');
  const i = D.invoices.find(x => x.id === id); if (!i) return;
  const ok = await confirmBox('سيتم حذف الفاتورة <b>' + esc(i.no || '') + '</b> للعميل <b>' + esc(clientName(i.clientId)) + '</b> بقيمة <b>' + fm(i.total) + ' ' + CURRENCY + '</b>، وسيتم خصم مبالغها من الخزنة. هل تريد المتابعة؟', { ok: 'حذف الفاتورة' });
  if (!ok) return;
  D.invoices = D.invoices.filter(x => x.id !== id);
  save(); if (cb) cb(); else route();
  toast('تم حذف الفاتورة', 'ok');
}

/* ---------------- معاينة وطباعة ---------------- */
V.print = function (view, parts) {
  if (parts[1] === 'debts') return printDebtsList(view);
  if (parts[1] === 'debt') return printClientStatement(view, parts[2]);
  const inv = D.invoices.find(x => x.id === parts[1]);
  setTitle('طباعة الفاتورة');
  if (!inv) { view.innerHTML = '<div class="card"><div class="empty">الفاتورة غير موجودة</div></div>'; return; }
  const co = D.settings.company;
  const c = clientById(inv.clientId) || { name: 'عميل محذوف' };
  const items = inv.items || [];
  const total = N(inv.total);
  const rem = invRem(inv);
  const rows = items.map((it, idx) => '<tr><td>' + (idx + 1) + '</td><td style="text-align:start">' + esc(it.name) + '</td><td>' + fm(it.qty) + '</td><td>' + fm(it.price) + '</td><td>' + fm(N(it.qty) * N(it.price)) + '</td></tr>').join('');

  view.innerHTML =
    '<div class="row no-print" style="margin-bottom:12px">' +
    '<button class="btn ghost" type="button" id="bk">↩ رجوع</button>' +
    '<button class="btn primary" type="button" id="prn">' + ICONS.print + ' طباعة / حفظ PDF</button>' +
    '</div>' +
    '<div class="print-sheet" id="sheet">' +
    '<div class="ph">' +
    (co.logo ? '<img src="' + co.logo + '" alt="logo">' : '') +
    '<div class="tt"><h1>' + esc(co.name || 'شركتي للتجارة') + '</h1>' +
    '<div class="note">' + [co.phone, co.addr, co.email].filter(Boolean).map(esc).join(' · ') + '</div></div>' +
    '<div class="invno"><b>فاتورة</b><span class="note">' + esc(inv.no || '') + '</span><div class="note">' + fd(inv.date) + '</div></div>' +
    '</div>' +
    '<div class="pinfo">' +
    '<div><b>العميل:</b> ' + esc(c.name) + '</div>' +
    '<div><b>الهاتف:</b> ' + esc(c.phone || '—') + '</div>' +
    '<div><b>العنوان:</b> ' + esc(c.addr || '—') + '</div>' +
    '<div><b>نوع الفاتورة:</b> ' + (inv.mode === 'detailed' ? 'مفصلة' : 'إجمالية') + '</div>' +
    '</div>' +
    (items.length
      ? '<table><thead><tr><th>#</th><th>الصنف</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr></thead><tbody>' + rows + '</tbody></table>'
      : '<table><thead><tr><th>البيان</th><th>المبلغ</th></tr></thead><tbody><tr><td style="text-align:start">إجمالي الفاتورة</td><td>' + fm(total) + '</td></tr></tbody></table>') +
    '<div style="margin-top:14px">' +
    '<div class="tot"><span>إجمالي الفاتورة</span><b>' + fm(total) + ' ' + CURRENCY + '</b></div>' +
    (N(inv.disc) ? '<div class="tot"><span>الخصم</span><b>− ' + fm(inv.disc) + ' ' + CURRENCY + '</b></div>' : '') +
    '<div class="tot"><span>المدفوع نقدي</span><b>' + fm(inv.cash) + ' ' + CURRENCY + '</b></div>' +
    '<div class="tot"><span>المدفوع كاش</span><b>' + fm(inv.wallet) + ' ' + CURRENCY + '</b></div>' +
    '<div class="tot big"><span>المتبقي</span><b>' + fm(rem) + ' ' + CURRENCY + '</b></div>' +
    '</div>' +
    (inv.note ? '<div class="note" style="margin-top:12px">ملاحظات: ' + esc(inv.note) + '</div>' : '') +
    '<div class="sign"><span>توقيع المستلم: .......................</span><span>' + esc(co.footer || '') + '</span></div>' +
    '</div>';

  $('#bk').onclick = () => history.length > 1 ? history.back() : go('#/invoices');
  $('#prn').onclick = () => window.print();
};
/* =====================================================================
   الخزنة + عداد العملة + سجل العد
   ===================================================================== */
const countTotal = c => DEN.reduce((a, d) => a + d * N((c.d || {})[d]), 0);

/* كل الحركات المالية (مشتقة من الفواتير والمصروفات والحركات اليدوية) */
function allMoves() {
  const out = [];
  D.invoices.forEach(i => {
    const nm = clientName(i.clientId) + ' — ' + (i.no || '');
    if (N(i.cash)) out.push({ key: 'inv:' + i.id + ':cash', kind: 'cash', date: i.date, amount: N(i.cash), label: nm, src: 'inv', invId: i.id, field: 'cash' });
    if (N(i.wallet)) out.push({ key: 'inv:' + i.id + ':wallet', kind: 'wallet', date: i.date, amount: N(i.wallet), label: nm, src: 'inv', invId: i.id, field: 'wallet' });
    if (N(i.disc)) out.push({ key: 'inv:' + i.id + ':disc', kind: 'disc', date: i.date, amount: N(i.disc), label: nm, src: 'inv', invId: i.id, field: 'disc' });
  });
  D.expenses.forEach(e => out.push({
    key: 'exp:' + e.id, kind: 'expense', date: e.date, amount: N(e.amount),
    label: (e.type || 'مصروف') + (e.note ? ' — ' + e.note : ''), src: 'exp', expId: e.id, payFrom: e.payFrom || 'cash'
  }));
  D.moves.forEach(v => out.push({
    key: 'mv:' + v.id, kind: 'manual', dir: v.dir, date: v.date, amount: N(v.amount),
    label: v.note || (v.dir === 'in' ? 'إيداع يدوي' : 'سحب يدوي'), src: 'move', moveId: v.id
  }));
  return out.sort((a, b) => (String(b.date) + b.key).localeCompare(String(a.date) + a.key));
}

function drawerBalance() {
  let b = N(D.settings.opening);
  allMoves().forEach(m => {
    if (m.kind === 'cash') b += m.amount;
    else if (m.kind === 'expense' && (m.payFrom || 'cash') === 'cash') b -= m.amount;
    else if (m.kind === 'manual') b += (m.dir === 'in' ? m.amount : -m.amount);
  });
  return R2(b);
}

function walletBalance() {
  let b = 0;
  allMoves().forEach(m => {
    if (m.kind === 'wallet') b += m.amount;
    else if (m.kind === 'expense' && m.payFrom === 'wallet') b -= m.amount;
  });
  return R2(b);
}

/* المتوقع في الدرج خلال فترة (بدون الرصيد الافتتاحي) */
function expectedCash(r) {
  let b = 0;
  allMoves().forEach(m => {
    if (!inR(m.date, r)) return;
    if (m.kind === 'cash') b += m.amount;
    else if (m.kind === 'expense' && (m.payFrom || 'cash') === 'cash') b -= m.amount;
    else if (m.kind === 'manual') b += (m.dir === 'in' ? m.amount : -m.amount);
  });
  return R2(b);
}

const KIND_LABEL = { cash: 'تحصيل نقدي', wallet: 'كاش', disc: 'خصم', expense: 'مصروف', manual: 'حركة يدوية' };

V.treasury = function (view, parts) {
  setTitle('الخزنة');
  let filter = 'all';

  view.innerHTML =
    '<div class="hero"><div class="ic">' + IC.treasury + '</div><div><div class="lbl">الرصيد الحالي في الخزنة</div>' +
    '<div class="big" id="tBal">—</div><div class="lbl" id="tBalSub"></div></div></div>' +
    '<div class="card">' +
    '<div class="card-h"><h2>ملخص الحركة</h2><span class="badge acc" id="tLbl"></span></div>' +
    periodUI('tr') +
    '<div class="kpis" id="tKpi"></div>' +
    '<button class="btn primary block" id="cntBtn" type="button">' + ICONS.calc + ' عداد العملة — عدّ النقدية</button>' +
    '</div>' +
    '<div class="card">' +
    '<div class="card-h"><h2>سجل الحركات المالية</h2>' +
    '<button class="btn ghost sm" id="addMove" type="button">+ حركة يدوية</button></div>' +
    '<div class="seg" id="kSeg" style="margin-bottom:10px">' +
    '<button type="button" data-k="all" class="on">الكل</button><button type="button" data-k="cash">نقدي</button>' +
    '<button type="button" data-k="wallet">كاش</button><button type="button" data-k="disc">خصومات</button>' +
    '<button type="button" data-k="expense">مصروفات</button><button type="button" data-k="manual">يدوية</button></div>' +
    '<div class="list" id="tList"></div></div>';

  function draw() {
    const r = range();
    const mv = allMoves().filter(m => inR(m.date, r));
    const sum = k => mv.filter(m => m.kind === k).reduce((a, m) => a + m.amount, 0);
    const expCash = mv.filter(m => m.kind === 'expense' && (m.payFrom || 'cash') === 'cash').reduce((a, m) => a + m.amount, 0);
    const expWal = mv.filter(m => m.kind === 'expense' && m.payFrom === 'wallet').reduce((a, m) => a + m.amount, 0);

    $('#tBal').textContent = fm(drawerBalance()) + ' ' + CURRENCY;
    $('#tBalSub').textContent = 'رصيد المحفظة (كاش): ' + fm(walletBalance()) + ' ' + CURRENCY +
      ' · الافتتاحي: ' + fm(D.settings.opening);
    $('#tLbl').textContent = periodLabel();
    $('#tKpi').innerHTML =
      '<div class="kpi g"><span>التحصيل النقدي</span><b>' + fm(sum('cash')) + '</b></div>' +
      '<div class="kpi g"><span>الكاش</span><b>' + fm(sum('wallet')) + '</b></div>' +
      '<div class="kpi b"><span>الخصومات</span><b>' + fm(sum('disc')) + '</b></div>' +
      '<div class="kpi r"><span>المصروفات</span><b>' + fm(expCash + expWal) + '</b></div>' +
      '<div class="kpi"><span>صافي حركة الفترة</span><b>' + fm(sum('cash') - expCash) + '</b><span class="sub">نقدي − مصروفات نقدية</span></div>';

    const rows = mv.filter(m => filter === 'all' || m.kind === filter);
    const list = $('#tList');
    if (!rows.length) {
      list.innerHTML = '<div class="empty">لا توجد حركات مالية في هذه الفترة</div>';
      return;
    }
    list.innerHTML = rows.slice(0, 400).map(m => {
      const neg = m.kind === 'expense' || m.kind === 'disc' || (m.kind === 'manual' && m.dir === 'out');
      const badge = m.kind === 'expense' ? 'bad' : m.kind === 'disc' ? 'warn' : m.kind === 'manual' ? 'acc' : 'ok';
      const extra = m.kind === 'expense' ? (m.payFrom === 'wallet' ? ' · من المحفظة' : ' · من الدرج') : '';
      return '<div class="item"><div class="crow"><div class="grow"><div class="nm"><span class="badge ' + badge + '">' + KIND_LABEL[m.kind] + '</span> ' +
        esc(m.label) + '</div><div class="meta"><span>' + fd(m.date) + '</span><span>' + dayName(m.date) + '</span>' + esc(extra) + '</div></div>' +
        '<div class="amt ' + (neg ? 'neg' : 'pos') + '">' + (neg ? '− ' : '+ ') + fm(m.amount) + '</div></div>' +
        '<div class="actions">' +
        (can('edit') ? '<button class="icon-btn" data-mv-ed="' + m.key + '" type="button" title="تعديل">' + ICONS.edit + '</button>' : '') +
        (can('del') ? '<button class="icon-btn" data-mv-del="' + m.key + '" type="button" title="حذف">' + ICONS.trash + '</button>' : '') +
        '</div></div>';
    }).join('');

    list.querySelectorAll('[data-mv-ed]').forEach(b => b.onclick = () => editMove(b.dataset.mvEd, draw));
    list.querySelectorAll('[data-mv-del]').forEach(b => b.onclick = () => delMove(b.dataset.mvDel, draw));
  }

  wirePeriod('tr', draw);
  $('#kSeg').querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
    filter = b.dataset.k;
    $('#kSeg').querySelectorAll('[data-k]').forEach(x => x.classList.toggle('on', x === b));
    draw();
  });
  $('#cntBtn').onclick = () => counterModal(draw);
  $('#addMove').onclick = () => manualMoveForm(null, draw);
  draw();
};

/* ---------------- تعديل / حذف حركة ---------------- */
function moveByKey(key) { return allMoves().find(m => m.key === key); }

async function editMove(key, cb) {
  const m = moveByKey(key); if (!m) return;
  if (m.src === 'inv') return invoiceForm(m.invId, cb);
  if (m.src === 'exp') return expenseForm(m.expId, cb);
  return manualMoveForm(m.moveId, cb);
}

async function delMove(key, cb) {
  if (!can('del')) return toast('لا تملك صلاحية الحذف', 'err');
  const m = moveByKey(key); if (!m) return;
  if (m.src === 'inv') {
    const inv = D.invoices.find(x => x.id === m.invId); if (!inv) return;
    const ok = await confirmBox('سيتم إلغاء مبلغ <b>' + fm(m.amount) + ' ' + CURRENCY + '</b> (' + KIND_LABEL[m.kind] + ') من الفاتورة <b>' + esc(inv.no) + '</b>. الفاتورة نفسها ستبقى. متابعة؟', { ok: 'حذف الحركة' });
    if (!ok) return;
    inv[m.field] = 0; save(); if (cb) cb(); toast('تم حذف الحركة من الخزنة', 'ok');
  } else if (m.src === 'exp') {
    const e = D.expenses.find(x => x.id === m.expId); if (!e) return;
    const ok = await confirmBox('سيتم حذف المصروف <b>' + fm(m.amount) + ' ' + CURRENCY + '</b> نهائياً. متابعة؟', { ok: 'حذف المصروف' });
    if (!ok) return;
    D.expenses = D.expenses.filter(x => x.id !== m.expId); save(); if (cb) cb(); toast('تم حذف المصروف', 'ok');
  } else {
    const ok = await confirmBox('سيتم حذف الحركة اليدوية <b>' + fm(m.amount) + ' ' + CURRENCY + '</b>. متابعة؟', { ok: 'حذف' });
    if (!ok) return;
    D.moves = D.moves.filter(x => x.id !== m.moveId); save(); if (cb) cb(); toast('تم حذف الحركة', 'ok');
  }
}

function manualMoveForm(id, cb) {
  if (!can('edit')) return toast('لا تملك صلاحية التعديل', 'err');
  const v = id ? D.moves.find(x => x.id === id) : null;
  modal({
    title: v ? 'تعديل حركة يدوية' : 'حركة يدوية على الخزنة',
    body:
      '<label>نوع الحركة</label><div class="seg" id="mmDir">' +
      '<button type="button" data-d="in">إيداع / إضافة</button><button type="button" data-d="out">سحب / صرف</button></div>' +
      '<div class="field-row"><div><label>التاريخ</label><input type="date" id="mmDate" value="' + esc(v ? v.date : today()) + '"></div>' +
      '<div><label>المبلغ (' + CURRENCY + ')</label><input id="mmAmt" inputmode="decimal" value="' + (v ? N(v.amount) : '') + '"></div></div>' +
      '<label>البيان</label><input id="mmNote" value="' + esc(v ? v.note : '') + '" placeholder="مثال: رصيد افتتاحي / سحب شخصي">',
    footer: '<button class="btn ghost" data-c type="button">إلغاء</button><button class="btn primary" data-s type="button">حفظ</button>',
    onOpen: (el, close) => {
      let dir = v ? v.dir : 'in';
      const paint = () => el.querySelectorAll('#mmDir button').forEach(b => b.classList.toggle('on', b.dataset.d === dir));
      el.querySelectorAll('#mmDir button').forEach(b => b.onclick = () => { dir = b.dataset.d; paint(); });
      paint();
      el.querySelector('[data-c]').onclick = close;
      el.querySelector('[data-s]').onclick = () => {
        const date = el.querySelector('#mmDate').value || today();
        const amount = N(el.querySelector('#mmAmt').value);
        const note = el.querySelector('#mmNote').value.trim();
        if (amount <= 0) { toast('أدخل مبلغاً صحيحاً', 'err'); return; }
        if (v) Object.assign(v, { date, amount, note, dir });
        else D.moves.push({ id: uid(), date, amount, note, dir, created: new Date().toISOString() });
        save(); close(); if (cb) cb(); else route();
        toast('تم حفظ الحركة', 'ok');
      };
    }
  });
}

/* ---------------- عداد العملة ---------------- */
function counterModal(after) {
  if (!can('edit')) return toast('لا تملك صلاحية تسجيل العد', 'err');
  const st = { date: today(), d: {} };
  DEN.forEach(k => st.d[k] = 0);
  const m = modal({
    title: 'عداد العملة المصرية',
    body:
      '<div class="field-row"><div><label>تاريخ العد</label><input type="date" id="cnDate" value="' + today() + '"></div>' +
      '<div><label>ملاحظة</label><input id="cnNote" placeholder="اختياري"></div></div>' +
      '<div class="den-list" id="cnList"></div>' +
      '<div class="count-total"><span>المجموع الفعلي</span><span id="cnTotal">0</span></div>' +
      '<div class="diffbox" id="cnDiff"></div>',
    footer: '<button class="btn ghost" data-c type="button">إغلاق</button><button class="btn primary" data-p type="button">ترحيل عملية العد</button>',
    onOpen: (el, close) => {
      el.querySelector('#cnList').innerHTML = DEN.map(k =>
        '<div class="den"><span class="dname">' + k + ' جنيه</span>' +
        '<input class="dn" data-d="' + k + '" inputmode="numeric" value="" placeholder="0">' +
        '<span class="dsum" data-s="' + k + '">0</span></div>').join('');
      const upd = () => {
        const dt = el.querySelector('#cnDate').value || today();
        DEN.forEach(k => {
          const inp = el.querySelector('.dn[data-d="' + k + '"]');
          st.d[k] = N(inp.value);
          el.querySelector('[data-s="' + k + '"]').textContent = fm(k * st.d[k]);
        });
        const tot = DEN.reduce((a, k) => a + k * st.d[k], 0);
        el.querySelector('#cnTotal').textContent = fm(tot) + ' ' + CURRENCY;
        const exp = expectedCash([dt, dt]);
        const diff = R2(tot - exp);
        const box = el.querySelector('#cnDiff');
        if (tot === 0) {
          box.className = 'diffbox';
          box.innerHTML = 'المتوقع في الدرج (تحصيل نقدي ' + fd(dt) + '): <b>' + fm(exp) + ' ' + CURRENCY +
            '</b><br><span class="note">أدخل عدد الأوراق المعدودة لمقارنتها</span>';
        } else {
          box.className = 'diffbox ' + (diff === 0 ? 'ok' : diff < 0 ? 'bad' : 'warn');
          box.innerHTML = 'المتوقع في الدرج (تحصيل نقدي ' + fd(dt) + '): <b>' + fm(exp) + ' ' + CURRENCY + '</b><br>' +
            (diff === 0 ? 'مطابق تماماً ✔' : diff < 0 ? 'عجز: <b>' + fm(Math.abs(diff)) + ' ' + CURRENCY + '</b>' : 'زيادة: <b>' + fm(diff) + ' ' + CURRENCY + '</b>');
        }
      };
      el.querySelectorAll('.dn').forEach(i => i.oninput = upd);
      el.querySelector('#cnDate').onchange = upd;
      el.querySelector('[data-c]').onclick = close;
      el.querySelector('[data-p]').onclick = () => {
        const dt = el.querySelector('#cnDate').value || today();
        const tot = DEN.reduce((a, k) => a + k * N(st.d[k]), 0);
        if (!tot) { toast('أدخل عدد الأوراق لكل فئة', 'err'); return; }
        const exp = expectedCash([dt, dt]);
        D.counts.push({
          id: uid(), date: dt, d: Object.assign({}, st.d), note: el.querySelector('#cnNote').value.trim(),
          expected: exp, actual: R2(tot), diff: R2(tot - exp), at: new Date().toISOString()
        });
        save(); close();
        toast('تم ترحيل عملية العد إلى سجل العد', 'ok');
        if (after) after(); else route();
      };
      upd();
    }
  });
  return m;
}

/* ---------------- سجل العد ---------------- */
V.counter = function (view, parts) {
  setTitle('سجل عد العملة');
  view.innerHTML =
    '<div class="card">' +
    '<div class="card-h"><h2>سجل عمليات العد</h2><span class="badge acc" id="cnLbl"></span></div>' +
    periodUI('cn') +
    '<div class="kpis" id="cnKpi"></div>' +
    '<button class="btn primary block" id="cnNew" type="button">' + ICONS.calc + ' عملية عد جديدة</button>' +
    '</div>' +
    '<div class="list" id="cnLog"></div>';

  function draw() {
    const r = range();
    const arr = D.counts.filter(c => inR(c.date, r)).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const totAct = arr.reduce((a, c) => a + N(c.actual), 0);
    const lastDiff = arr.length ? N(arr[0].diff) : 0;
    const deficits = arr.filter(c => N(c.diff) < 0);
    $('#cnLbl').textContent = periodLabel();
    $('#cnKpi').innerHTML =
      '<div class="kpi"><span>عدد العمليات</span><b>' + arr.length + '</b></div>' +
      '<div class="kpi b"><span>إجمالي المعدود</span><b>' + fm(totAct) + '</b></div>' +
      '<div class="kpi ' + (lastDiff === 0 ? 'g' : lastDiff < 0 ? 'r' : '') + '"><span>فرق آخر عملية</span><b>' + fm(lastDiff) + '</b></div>' +
      '<div class="kpi r"><span>عمليات بها عجز</span><b>' + deficits.length + '</b></div>';

    const log = $('#cnLog');
    if (!arr.length) {
      log.innerHTML = '<div class="card"><div class="empty">لا توجد عمليات عد مرحّلة في هذه الفترة</div></div>';
      return;
    }
    log.innerHTML = arr.map(c => {
      const diff = N(c.diff);
      const cls = diff === 0 ? 'ok' : diff < 0 ? 'bad' : 'warn';
      const txt = diff === 0 ? 'مطابق ✔' : diff < 0 ? 'عجز ' + fm(Math.abs(diff)) : 'زيادة ' + fm(diff);
      const dens = DEN.filter(k => N((c.d || {})[k])).map(k => k + ' × ' + N(c.d[k]) + ' = ' + fm(k * N(c.d[k]))).join(' • ');
      return '<div class="item">' +
        '<div class="crow">' +
        '<div class="grow"><div class="nm">' + fd(c.date) + ' <span class="note">' + dayName(c.date) + '</span>' +
        (c.note ? ' <span class="badge">' + esc(c.note) + '</span>' : '') + '</div>' +
        '<div class="meta"><span>المعدود: ' + fm(c.actual) + '</span><span>المتوقع: ' + fm(c.expected) + '</span></div></div>' +
        '<div class="badge ' + cls + '">' + txt + '</div>' +
        (can('del') ? '<button class="icon-btn" data-cdel="' + c.id + '" type="button" title="حذف">' + ICONS.trash + '</button>' : '') +
        '</div>' +
        (dens ? '<div class="note" style="line-height:1.8">' + esc(dens) + '</div>' : '') +
        '</div>';
    }).join('');
    log.querySelectorAll('[data-cdel]').forEach(b => b.onclick = async () => {
      const ok = await confirmBox('سيتم حذف عملية العد هذه من السجل. متابعة؟', { ok: 'حذف' });
      if (!ok) return;
      D.counts = D.counts.filter(x => x.id !== b.dataset.cdel);
      save(); draw(); toast('تم حذف عملية العد', 'ok');
    });
  }

  wirePeriod('cn', draw);
  $('#cnNew').onclick = () => counterModal(draw);
  draw();
};
/* =====================================================================
   المصروفات
   ===================================================================== */
V.expenses = function (view, parts) {
  setTitle('المصروفات');
  view.innerHTML =
    '<div class="card">' +
    '<div class="card-h"><h2>ملخص المصروفات</h2><span class="badge acc" id="exLbl"></span></div>' +
    periodUI('ex') +
    '<div class="kpis" id="exKpi"></div>' +
    '<button class="btn primary block" id="addEx" type="button">+ مصروف جديد</button>' +
    '</div>' +
    '<div class="card"><div class="card-h"><h2>سجل المصروفات</h2></div><div class="list" id="exList"></div></div>';

  function draw() {
    const r = range();
    const arr = D.expenses.filter(e => inR(e.date, r)).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const tot = arr.reduce((a, e) => a + N(e.amount), 0);
    const cash = arr.filter(e => (e.payFrom || 'cash') === 'cash').reduce((a, e) => a + N(e.amount), 0);
    const wal = arr.filter(e => e.payFrom === 'wallet').reduce((a, e) => a + N(e.amount), 0);
    $('#exLbl').textContent = periodLabel();
    $('#exKpi').innerHTML =
      '<div class="kpi r"><span>إجمالي المصروفات</span><b>' + fm(tot) + '</b><span class="sub">' + CURRENCY + '</span></div>' +
      '<div class="kpi"><span>عدد المصروفات</span><b>' + arr.length + '</b></div>' +
      '<div class="kpi b"><span>مدفوع من الدرج</span><b>' + fm(cash) + '</b></div>' +
      '<div class="kpi b"><span>مدفوع من المحفظة</span><b>' + fm(wal) + '</b></div>';

    const list = $('#exList');
    if (!arr.length) {
      list.innerHTML = '<div class="empty">لا توجد مصروفات في هذه الفترة</div>';
      return;
    }
    list.innerHTML = arr.map(e =>
      '<div class="item"><div class="crow"><div class="grow"><div class="nm">' + esc(e.type || 'مصروف') +
      ' <span class="badge">' + ((e.payFrom || 'cash') === 'cash' ? 'من الدرج' : 'من المحفظة') + '</span>' +
      (e.clientId ? ' <span class="badge bad">على حساب ' + esc(clientName(e.clientId)) + '</span>' : '') + '</div>' +
      '<div class="meta"><span>' + fd(e.date) + '</span>' + (e.note ? '<span>' + esc(e.note) + '</span>' : '') + '</div></div>' +
      '<div class="amt neg">− ' + fm(e.amount) + '</div></div>' +
      '<div class="actions">' +
      (can('edit') ? '<button class="icon-btn" data-ed="' + e.id + '" type="button" title="تعديل">' + ICONS.edit + '</button>' : '') +
      (can('del') ? '<button class="icon-btn" data-del="' + e.id + '" type="button" title="حذف">' + ICONS.trash + '</button>' : '') +
      '</div></div>').join('');

    list.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => expenseForm(b.dataset.ed, draw));
    list.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
      if (!can('del')) return toast('لا تملك صلاحية الحذف', 'err');
      const e = D.expenses.find(x => x.id === b.dataset.del); if (!e) return;
      const ok = await confirmBox('سيتم حذف المصروف <b>' + esc(e.type || '') + '</b> بقيمة <b>' + fm(e.amount) + ' ' + CURRENCY + '</b> وإعادته لرصيد الخزنة. متابعة؟', { ok: 'حذف' });
      if (!ok) return;
      D.expenses = D.expenses.filter(x => x.id !== e.id);
      save(); draw(); toast('تم حذف المصروف', 'ok');
    });
  }

  wirePeriod('ex', draw);
  $('#addEx').onclick = () => expenseForm(null, draw);
  draw();
};

function expenseForm(id, cb) {
  if (!can('edit')) return toast('لا تملك صلاحية الإضافة أو التعديل', 'err');
  const e = id ? D.expenses.find(x => x.id === id) : null;
  const types = D.settings.expTypes.length ? D.settings.expTypes : DEFAULT_EXP;
  modal({
    title: e ? 'تعديل المصروف' : 'مصروف جديد',
    body:
      '<label>بند / اسم المصروف *</label><input id="exName" value="' + esc(e ? (e.note || '') : '') + '" placeholder="مثال: إيجار المحل — شهر ديسمبر">' +
      '<div class="field-row"><div><label>الفئة</label><select id="exType">' +
      types.map(t => '<option' + (e && e.type === t ? ' selected' : '') + '>' + esc(t) + '</option>').join('') +
      '</select></div>' +
      '<div><label>المبلغ (' + CURRENCY + ') *</label><input id="exAmt" inputmode="decimal" value="' + (e ? N(e.amount) : '') + '" placeholder="0"></div></div>' +
      '<div class="field-row"><div><label>التاريخ</label><input type="date" id="exDate" value="' + esc(e ? e.date : today()) + '"></div>' +
      '<div><label>طريقة الدفع</label><select id="exPay"><option value="cash"' + (e && e.payFrom === 'wallet' ? '' : ' selected') + '>نقدي من الدرج</option>' +
      '<option value="wallet"' + (e && e.payFrom === 'wallet' ? ' selected' : '') + '>من المحفظة (كاش)</option></select></div></div>' +
      '<label>على حساب عميل (اختياري)</label><select id="exClient"><option value="">— بدون —</option>' +
      D.clients.slice().sort((a, b) => String(a.name).localeCompare(String(b.name), 'ar'))
        .map(c => '<option value="' + c.id + '"' + (e && e.clientId === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>').join('') +
      '</select>' +
      '<div class="note" style="margin-top:-4px">اختر عميلاً إذا كان المصروف على حسابه (يُضاف إلى مديونيته ويظهر في كشف حسابه).</div>' +
      '<label>ملاحظات إضافية</label><input id="exNote" value="' + esc(e ? (e.desc || '') : '') + '" placeholder="اختياري">',
    footer: '<button class="btn ghost" data-c type="button">إلغاء</button><button class="btn primary" data-s type="button">حفظ</button>',
    onOpen: (el, close) => {
      el.querySelector('[data-c]').onclick = close;
      el.querySelector('[data-s]').onclick = () => {
        const note = el.querySelector('#exName').value.trim();
        const amount = N(el.querySelector('#exAmt').value);
        if (!note) { toast('اكتب اسم / بند المصروف', 'err'); return; }
        if (amount <= 0) { toast('أدخل مبلغاً صحيحاً', 'err'); return; }
        const data = {
          date: el.querySelector('#exDate').value || today(),
          type: el.querySelector('#exType').value,
          amount: R2(amount),
          payFrom: el.querySelector('#exPay').value,
          note: note,
          clientId: el.querySelector('#exClient').value || '',
          desc: el.querySelector('#exNote').value.trim()
        };
        if (e) Object.assign(e, data);
        else D.expenses.push(Object.assign({ id: uid(), created: new Date().toISOString() }, data));
        save(); close(); if (cb) cb(); else route();
        toast(e ? 'تم تحديث المصروف' : 'تم حفظ المصروف', 'ok');
      };
    }
  });
}
/* =====================================================================
   الإعدادات
   ===================================================================== */
const APP_VERSION = '1.0.8';

function pickFile(accept, cb) {
  const inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = accept;
  inp.onchange = () => { const f = inp.files[0]; if (f) cb(f); };
  inp.click();
}

function pickLogo(cb) {
  pickFile('image/*', f => {
    const r = new FileReader();
    r.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 420;
        const s = Math.min(1, max / Math.max(img.width, img.height));
        const cv = document.createElement('canvas');
        cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        cb(cv.toDataURL('image/png'));
      };
      img.onerror = () => toast('تعذر قراءة الصورة', 'err');
      img.src = r.result;
    };
    r.readAsDataURL(f);
  });
}

V.settings = function (view, parts) {
  setTitle('الإعدادات');
  const co = D.settings.company;
  const th = D.settings.theme;
  const bk = backupInfo();

  view.innerHTML =
    /* هوية الشركة */
    '<div class="card">' +
    '<div class="card-h"><h2>هوية الشركة</h2></div>' +
    '<div class="row" style="align-items:center;gap:12px">' +
    (co.logo ? '<img class="logo-prev" id="logoPrev" src="' + co.logo + '" alt="logo">' : '<div class="logo-prev" id="logoPrev" style="display:grid;place-items:center;color:var(--mut)">' + ICONS.chart + '</div>') +
    '<div class="actions">' +
    '<button class="btn ghost sm" id="upLogo" type="button">رفع شعار الشركة</button>' +
    (co.logo ? '<button class="btn ghost sm" id="rmLogo" type="button">حذف الشعار</button>' : '') +
    '</div></div>' +
    '<label>اسم الشركة</label><input id="coName" value="' + esc(co.name) + '" placeholder="اسم شركتك كما سيظهر في الفواتير">' +
    '<div class="field-row"><div><label>رقم الهاتف</label><input id="coPhone" value="' + esc(co.phone) + '" inputmode="tel"></div>' +
    '<div><label>البريد الإلكتروني</label><input id="coEmail" value="' + esc(co.email) + '" inputmode="email"></div></div>' +
    '<label>العنوان</label><input id="coAddr" value="' + esc(co.addr) + '">' +
    '<label>عبارة أسفل الفاتورة</label><input id="coFooter" value="' + esc(co.footer) + '" placeholder="شكراً لتعاملكم معنا">' +
    '<button class="btn primary" id="saveCo" type="button" style="margin-top:12px">حفظ بيانات الشركة</button>' +
    '</div>' +

    /* المظهر */
    '<div class="card">' +
    '<div class="card-h"><h2>المظهر والتصميم</h2></div>' +
    '<label>ثيمات جاهزة</label>' +
    '<div class="swatches" id="presets">' + PRESETS.map((p, i) =>
      '<div class="sw' + (th.primary === p.p ? ' on' : '') + '" data-p="' + i + '" title="' + p.name + '" style="background:linear-gradient(135deg,' + p.p + ',' + p.a + ')"></div>').join('') + '</div>' +
    '<div class="field-row" style="margin-top:10px">' +
    '<div><label>اللون الأساسي</label><input type="color" id="colP" value="' + esc(th.primary) + '" style="height:44px;padding:4px"></div>' +
    '<div><label>اللون المميز</label><input type="color" id="colA" value="' + esc(th.accent) + '" style="height:44px;padding:4px"></div>' +
    '</div>' +
    '<label>الوضع</label><div class="seg" id="modeSeg">' +
    '<button type="button" data-m="light" class="' + (th.mode !== 'dark' ? 'on' : '') + '">نهاري</button>' +
    '<button type="button" data-m="dark" class="' + (th.mode === 'dark' ? 'on' : '') + '">ليلي</button></div>' +
    '<label>نمط التصميم</label><div class="seg" id="styleSeg">' +
    '<button type="button" data-s="soft" class="' + (th.style !== 'flat' ? 'on' : '') + '">عصري (حواف دائرية)</button>' +
    '<button type="button" data-s="flat" class="' + (th.style === 'flat' ? 'on' : '') + '">مبسّط (حواف حادة)</button></div>' +
    '</div>' +

    /* الخزنة والمصروفات */
    '<div class="card">' +
    '<div class="card-h"><h2>إعدادات الخزنة</h2></div>' +
    '<label>الرصيد الافتتاحي للخزنة (' + CURRENCY + ')</label>' +
    '<input id="opening" inputmode="decimal" value="' + N(D.settings.opening) + '">' +
    '<div class="note">يُضاف إلى رصيد الخزنة الحالي. اتركه صفراً إذا بدأت من الآن.</div>' +
    '<label style="margin-top:14px">أنواع / فئات المصروفات</label>' +
    '<div class="list" id="expTypes">' + D.settings.expTypes.map((t, i) =>
      '<div class="item"><div class="crow"><div class="grow"><b>' + esc(t) + '</b></div>' +
      '<button class="icon-btn" data-ren="' + i + '" type="button" title="تعديل">' + ICONS.edit + '</button>' +
      '<button class="icon-btn" data-rmt="' + i + '" type="button" title="حذف">' + ICONS.trash + '</button></div></div>').join('') + '</div>' +
    '<div class="row" style="margin-top:8px"><input id="newType" placeholder="نوع مصروف جديد" style="flex:2">' +
    '<button class="btn ghost" id="addType" type="button" style="flex:1">+ إضافة</button></div>' +
    '</div>' +

    /* البيانات */
    '<div class="card">' +
    '<div class="card-h"><h2>البيانات والنسخ الاحتياطي</h2></div>' +
    '<div class="note" style="margin-bottom:8px">البيانات محفوظة على جهازك فقط. صدّر نسخة احتياطية بشكل دوري.</div>' +
    '<div class="row">' +
    '<button class="btn primary" id="expAll" type="button">' + ICONS.down + ' نسخة احتياطية كاملة (JSON)</button>' +
    '<button class="btn ghost" id="impAll" type="button">' + ICONS.up + ' استعادة نسخة احتياطية</button>' +
    '</div>' +
    '<div class="row" style="margin-top:8px">' +
    '<button class="btn ghost" id="impOld" type="button">استيراد من التطبيق القديم</button>' +
    '</div>' +
    (bk
      ? '<div class="row" style="margin-top:8px;align-items:center">' +
        '<button class="btn ghost" id="resBak" type="button">↺ استعادة النسخة اليومية</button>' +
        '<span class="note">نسخة محفوظة' + (bk.at ? ' بتاريخ ' + fd(bk.at) : '') + ' — ' + bk.clients + ' عميل، ' + bk.invoices + ' فاتورة</span>' +
        '</div>'
      : '<div class="note" style="margin-top:8px">لا توجد نسخة يومية محفوظة بعد — تُحفظ نسخة تلقائياً مرة كل يوم عند فتح التطبيق.</div>') +
    '</div>' +

    /* العملاء استيراد وتصدير */
    '<div class="card">' +
    '<div class="card-h"><h2>استيراد وتصدير العملاء</h2></div>' +
    '<label>تصدير قائمة العملاء</label>' +
    '<div class="row">' +
    '<button class="btn ghost sm" data-exp="xlsx" type="button">Excel (XLSX)</button>' +
    '<button class="btn ghost sm" data-exp="csv" type="button">CSV</button>' +
    '<button class="btn ghost sm" data-exp="vcf" type="button">VCF / vCard</button>' +
    '<button class="btn ghost sm" data-exp="json" type="button">JSON</button>' +
    '</div>' +
    '<label style="margin-top:14px">استيراد عملاء من ملف</label>' +
    '<div class="row"><button class="btn primary" id="impClients" type="button">' + ICONS.up + ' اختيار ملف (Excel / CSV / VCF / JSON)</button></div>' +
    '<div class="note" style="margin-top:6px">سيتم عرض معاينة للبيانات ومطابقة الحقول قبل الاستيراد.</div>' +
    '</div>' +

    /* المستخدمون */
    '<div class="card">' +
    '<div class="card-h"><h2>المستخدمون والصلاحيات</h2>' +
    '<button class="btn ghost sm" id="addUser" type="button">' + ICONS.plus + ' مستخدم</button></div>' +
    '<div class="row" style="align-items:center;justify-content:space-between;background:var(--card2);border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-bottom:10px">' +
    '<div><b style="font-size:13.5px">تفعيل تسجيل الدخول</b><div class="note">عند التفعيل سيُطلب اسم مستخدم وكلمة مرور عند فتح التطبيق</div></div>' +
    '<label style="margin:0;display:flex;align-items:center;gap:6px"><input type="checkbox" id="reqLogin"' + (D.settings.requireLogin ? ' checked' : '') + '> مفعّل</label>' +
    '</div>' +
    '<div class="list" id="usersList"></div>' +
    '<div class="note" style="margin-top:10px">رمز استعادة الوصول: <b style="letter-spacing:2px;color:var(--p2)">' + esc(D.settings.recovery || '—') + '</b> — احتفظ به؛ تستخدمه من شاشة الدخول إذا نسيت كلمة المرور.</div>' +
    '</div>' +

    /* عن التطبيق */
    '<div class="card">' +
    '<div class="card-h"><h2>عن التطبيق</h2></div>' +
    '<div class="note">نظام إدارة الحسابات والمبيعات — الإصدار ' + APP_VERSION + '</div>' +
    '<div class="note" id="dataInfo"></div>' +
    '<div class="row" style="margin-top:10px">' +
    '<button class="btn ghost sm" id="installHint" type="button">تثبيت التطبيق على الشاشة الرئيسية</button>' +
    (CU && CU.role === 'admin' ? '<button class="btn r sm" id="wipe" type="button">مسح كل البيانات</button>' : '') +
    '</div></div>';

  /* ------- هوية الشركة ------- */
  const saveCo = () => {
    D.settings.company = {
      name: $('#coName').value.trim(),
      phone: $('#coPhone').value.trim(),
      email: $('#coEmail').value.trim(),
      addr: $('#coAddr').value.trim(),
      footer: $('#coFooter').value.trim(),
      logo: D.settings.company.logo || ''
    };
    save(); paintChrome(); toast('تم حفظ بيانات الشركة', 'ok');
  };
  $('#saveCo').onclick = saveCo;
  $('#upLogo').onclick = () => pickLogo(data => {
    D.settings.company.logo = data; save(); paintChrome(); route(); toast('تم حفظ الشعار', 'ok');
  });
  if ($('#rmLogo')) $('#rmLogo').onclick = async () => {
    if (!await confirmBox('سيتم حذف شعار الشركة من التطبيق والفواتير. متابعة؟', { ok: 'حذف الشعار' })) return;
    D.settings.company.logo = ''; save(); paintChrome(); route(); toast('تم حذف الشعار', 'ok');
  };

  /* ------- المظهر ------- */
  const setTheme = (patch) => {
    D.settings.theme = Object.assign({}, D.settings.theme, patch);
    save(); applyTheme();
  };
  $('#presets').querySelectorAll('[data-p]').forEach(sw => sw.onclick = () => {
    const p = PRESETS[+sw.dataset.p];
    setTheme({ primary: p.p, accent: p.a });
    $$('#presets .sw').forEach(x => x.classList.toggle('on', x === sw));
    $('#colP').value = p.p; $('#colA').value = p.a;
    toast('تم تطبيق ثيم ' + p.name, 'ok');
  });
  $('#colP').oninput = e => setTheme({ primary: e.target.value });
  $('#colA').oninput = e => setTheme({ accent: e.target.value });
  $('#modeSeg').querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
    setTheme({ mode: b.dataset.m });
    $('#modeSeg').querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b));
  });
  $('#styleSeg').querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
    setTheme({ style: b.dataset.s });
    $('#styleSeg').querySelectorAll('[data-s]').forEach(x => x.classList.toggle('on', x === b));
  });

  /* ------- الخزنة ------- */
  $('#opening').onchange = e => { D.settings.opening = R2(N(e.target.value)); save(); toast('تم حفظ الرصيد الافتتاحي', 'ok'); };
  $('#addType').onclick = () => {
    const v = $('#newType').value.trim();
    if (!v) return;
    if (D.settings.expTypes.includes(v)) return toast('هذا النوع موجود بالفعل', 'err');
    D.settings.expTypes.push(v); save(); route(); toast('تمت إضافة النوع', 'ok');
  };
  $('#expTypes').querySelectorAll('[data-ren]').forEach(b => b.onclick = async () => {
    const i = +b.dataset.ren;
    const cur = D.settings.expTypes[i];
    const nv = await promptBox('تعديل فئة المصروفات', 'اسم الفئة الجديد', cur);
    if (nv === null) return;
    const v = String(nv).trim(); if (!v) return;
    D.settings.expTypes[i] = v;
    D.expenses.forEach(e => { if (e.type === cur) e.type = v; });
    save(); route(); toast('تم تعديل الفئة وتحديث المصروفات القديمة', 'ok');
  });
  $('#expTypes').querySelectorAll('[data-rmt]').forEach(b => b.onclick = async () => {
    const i = +b.dataset.rmt;
    const cur = D.settings.expTypes[i];
    const ok = await confirmBox('سيتم حذف فئة <b>' + esc(cur) + '</b> من القائمة (المصروفات القديمة تبقى كما هي). متابعة؟', { ok: 'حذف' });
    if (!ok) return;
    D.settings.expTypes.splice(i, 1); save(); route(); toast('تم حذف الفئة', 'ok');
  });

  /* ------- البيانات ------- */
  $('#expAll').onclick = () => exportBackup();
  $('#impAll').onclick = () => pickFile('.json,application/json', f => readText(f, txt => {
    let obj = null;
    try { obj = JSON.parse(txt); } catch (e) { return toast('ملف غير صالح', 'err'); }
    if (!obj || (!obj.clients && !obj.customers)) return toast('هذا ليس ملف نسخة احتياطية صالحاً', 'err');
    restoreBackup(obj);
  }));
  const resBak = $('#resBak');
  if (resBak) resBak.onclick = () => restoreDailyBackup();
  $('#impOld').onclick = () => pickFile('.json,application/json', f => readText(f, txt => {
    let obj = null;
    try { obj = JSON.parse(txt); } catch (e) { return toast('ملف غير صالح', 'err'); }
    if (!obj || !Array.isArray(obj.customers)) return toast('هذا ليس ملف النسخة القديمة', 'err');
    importOldApp(obj);
  }));
  $$('[data-exp]').forEach(b => b.onclick = () => exportClients(b.dataset.exp));
  $('#impClients').onclick = () => pickFile('.xlsx,.csv,.txt,.vcf,.json,application/json,text/csv', f => importClientsFile(f));

  /* ------- المستخدمون ------- */
  $('#reqLogin').onchange = e => {
    const on = e.target.checked;
    if (on && !D.users.length) {
      e.target.checked = false;
      toast('أضف مستخدماً واحداً على الأقل قبل تفعيل تسجيل الدخول', 'err');
      return;
    }
    D.settings.requireLogin = on; save();
    toast(on ? 'تم تفعيل تسجيل الدخول' : 'تم إلغاء تسجيل الدخول', 'ok');
  };
  $('#addUser').onclick = () => userForm(null);
  drawUsers();

  const di = $('#dataInfo');
  if (di) {
    const bytes = (() => { try { return new Blob([JSON.stringify(D)]).size; } catch (e) { return 0; } })();
    di.textContent = 'العملاء: ' + D.clients.length + ' · الفواتير: ' + D.invoices.length + ' · المصروفات: ' + D.expenses.length +
      ' · عمليات العد: ' + D.counts.length + ' · حجم البيانات: ' + (bytes / 1024).toFixed(0) + ' كيلوبايت';
  }
  $('#installHint').onclick = () => installHint();
  if ($('#wipe')) $('#wipe').onclick = async () => {
    if (!await confirmBox('سيتم مسح <b>كل</b> البيانات (عملاء، فواتير، خزنة، مصروفات، إعدادات). لا يمكن التراجع. هل صدّرت نسخة احتياطية؟', { ok: 'مسح نهائي' })) return;
    if (!await confirmBox('تأكيد أخير: مسح كل البيانات نهائياً؟', { ok: 'نعم، امسح' })) return;
    D = defaults(); save(); applyTheme(); paintChrome(); route(); toast('تم مسح كل البيانات', 'ok');
  };
};

/* ------- قائمة المستخدمين ------- */
function drawUsers() {
  const el = document.getElementById('usersList');
  if (!el) return;
  if (!D.users.length) {
    el.innerHTML = '<div class="empty">لا يوجد مستخدمون بعد. أضف حساباً للمندوبين وحدد صلاحيات كل حساب.</div>';
    return;
  }
  el.innerHTML = D.users.map(u =>
    '<div class="item"><div class="crow"><div class="av">' + esc(String(u.name || '؟').charAt(0)) + '</div>' +
    '<div class="grow"><div class="nm">' + esc(u.name) + ' <span class="badge ' + (u.role === 'admin' ? 'acc' : '') + '">' + (u.role === 'admin' ? 'مدير' : 'مندوب') + '</span></div>' +
    '<div class="meta"><span>@' + esc(u.username) + '</span><span>' +
    (u.role === 'admin' ? 'كل الصلاحيات' : (u.perms && u.perms.screens || []).length + ' شاشة') + '</span></div></div>' +
    '<div class="actions"><button class="icon-btn" data-ued="' + u.id + '" type="button">' + ICONS.edit + '</button>' +
    '<button class="icon-btn" data-udel="' + u.id + '" type="button">' + ICONS.trash + '</button></div></div></div>').join('');
  el.querySelectorAll('[data-ued]').forEach(b => b.onclick = () => userForm(b.dataset.ued));
  el.querySelectorAll('[data-udel]').forEach(b => b.onclick = async () => {
    const u = D.users.find(x => x.id === b.dataset.udel); if (!u) return;
    if (D.users.filter(x => x.role === 'admin').length <= 1 && u.role === 'admin') return toast('يجب أن يبقى حساب مدير واحد على الأقل', 'err');
    if (!await confirmBox('سيتم حذف حساب <b>' + esc(u.name) + '</b>. متابعة؟', { ok: 'حذف الحساب' })) return;
    D.users = D.users.filter(x => x.id !== u.id);
    if (!D.users.length) D.settings.requireLogin = false;
    save(); route(); toast('تم حذف الحساب', 'ok');
  });
}

const SCREEN_LABELS = { clients: 'العملاء', invoices: 'الفواتير', treasury: 'الخزنة', counter: 'سجل العد', expenses: 'المصروفات', settings: 'الإعدادات' };

function userForm(id) {
  const u = id ? D.users.find(x => x.id === id) : null;
  const p = u ? permsOf(u) : { screens: ['clients', 'invoices'], edit: true, del: false };
  modal({
    title: u ? 'تعديل المستخدم' : 'مستخدم جديد',
    body:
      '<label>الاسم</label><input id="uName" value="' + esc(u ? u.name : '') + '" placeholder="اسم المندوب">' +
      '<div class="field-row"><div><label>اسم المستخدم (للدخول)</label><input id="uUser" value="' + esc(u ? u.username : '') + '" autocomplete="off" placeholder="مثال: ahmed"></div>' +
      '<div><label>كلمة المرور</label><input id="uPass" value="' + esc(u ? u.pass : '') + '" autocomplete="off" placeholder="••••"></div></div>' +
      '<label>نوع الحساب</label><div class="seg" id="uRole">' +
      '<button type="button" data-r="admin">مدير (كل الصلاحيات)</button><button type="button" data-r="rep">مندوب (صلاحيات محددة)</button></div>' +
      '<div id="uPerms"><label>الشاشات المسموحة</label>' +
      ALL_SCREENS.map(s => '<label style="display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:600;color:var(--txt);margin:6px 0">' +
        '<input type="checkbox" data-sc="' + s + '"' + (p.screens.includes(s) ? ' checked' : '') + '> ' + SCREEN_LABELS[s] + '</label>').join('') +
      '<label style="display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:600;color:var(--txt);margin:10px 0">' +
      '<input type="checkbox" data-allow="edit"' + (p.edit ? ' checked' : '') + '> السماح بالإضافة والتعديل</label>' +
      '<label style="display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:600;color:var(--txt);margin:6px 0">' +
      '<input type="checkbox" data-allow="del"' + (p.del ? ' checked' : '') + '> السماح بالحذف</label>' +
      '</div>',
    footer: '<button class="btn ghost" data-c type="button">إلغاء</button><button class="btn primary" data-s type="button">حفظ</button>',
    onOpen: (el, close) => {
      let role = u ? u.role : 'rep';
      const paint = () => {
        el.querySelectorAll('#uRole button').forEach(b => b.classList.toggle('on', b.dataset.r === role));
        el.querySelector('#uPerms').style.display = role === 'admin' ? 'none' : 'block';
      };
      el.querySelectorAll('#uRole button').forEach(b => b.onclick = () => { role = b.dataset.r; paint(); });
      paint();
      el.querySelector('[data-c]').onclick = close;
      el.querySelector('[data-s]').onclick = () => {
        const name = el.querySelector('#uName').value.trim();
        const username = el.querySelector('#uUser').value.trim();
        const pass = el.querySelector('#uPass').value.trim();
        if (!name) return toast('اكتب الاسم', 'err');
        if (!username) return toast('اكتب اسم المستخدم', 'err');
        if (!pass) return toast('اكتب كلمة المرور', 'err');
        if (D.users.some(x => x.username === username && x.id !== (u ? u.id : ''))) return toast('اسم المستخدم مستخدم بالفعل', 'err');
        const screens = ALL_SCREENS.filter(s => { const c = el.querySelector('[data-sc="' + s + '"]'); return c && c.checked; });
        const perms = {
          screens,
          edit: el.querySelector('[data-allow="edit"]').checked,
          del: el.querySelector('[data-allow="del"]').checked
        };
        const data = { name, username, pass, role, perms };
        if (u) Object.assign(u, data);
        else D.users.push(Object.assign({ id: uid(), created: new Date().toISOString() }, data));
        save(); close(); route(); toast(u ? 'تم تحديث المستخدم' : 'تمت إضافة المستخدم', 'ok');
      };
    }
  });
}

function installHint() {
  modal({
    title: 'تثبيت التطبيق على الهاتف',
    body: '<ol style="padding-inline-start:18px;font-size:14px;line-height:2">' +
      '<li>افتح رابط التطبيق في متصفح <b>Chrome</b> على الهاتف.</li>' +
      '<li>اضغط قائمة النقاط الثلاث أعلى المتصفح.</li>' +
      '<li>اختر <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>.</li>' +
      '<li>سيفتح التطبيق بعدها كتطبيق مستقل، ويعمل بدون إنترنت.</li></ol>' +
      '<div class="note">على الآيفون: Safari ← زر المشاركة ← «إضافة إلى الشاشة الرئيسية».</div>'
  });
}
/* =====================================================================
   الاستيراد والتصدير (JSON / CSV / VCF / XLSX) + النسخ الاحتياطي
   ===================================================================== */

/* ---------- أدوات عامة ---------- */
function readText(file, cb) {
  const r = new FileReader();
  r.onload = () => cb(String(r.result || ''));
  r.onerror = () => toast('تعذر قراءة الملف', 'err');
  r.readAsText(file, 'utf-8');
}
function readBuf(file, cb) {
  const r = new FileReader();
  r.onload = () => cb(r.result);
  r.onerror = () => toast('تعذر قراءة الملف', 'err');
  r.readAsArrayBuffer(file);
}
function download(name, content, mime) {
  const blob = content instanceof Blob ? content : new Blob([content], { type: mime || 'application/octet-stream' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}
const fileStamp = () => today().replace(/-/g, '') + '-' + pad(new Date().getHours()) + pad(new Date().getMinutes());

/* ---------- نسخة احتياطية كاملة ---------- */
function exportBackup() {
  const out = Object.assign({}, D, { _app: 'accounts-pro', _version: APP_VERSION, _exported: new Date().toISOString() });
  download('نسخة-احتياطية-' + fileStamp() + '.json', JSON.stringify(out, null, 1), 'application/json');
  toast('تم تنزيل النسخة الاحتياطية', 'ok');
}

async function restoreBackup(obj) {
  const n = {
    clients: (obj.clients || obj.customers || []).length,
    invoices: (obj.invoices || []).length,
    expenses: (obj.expenses || []).length
  };
  const ok = await confirmBox('سيتم <b>استبدال</b> كل البيانات الحالية ببيانات النسخة: ' + n.clients + ' عميل، ' + n.invoices + ' فاتورة، ' + n.expenses + ' مصروف. متابعة؟', { ok: 'استعادة' });
  if (!ok) return;
  D = normalize(obj);
  save(); applyTheme(); paintChrome(); route();
  toast('تمت استعادة النسخة الاحتياطية', 'ok');
}

/* ---------- استيراد من التطبيق القديم ---------- */
async function importOldApp(o) {
  const ok = await confirmBox('سيتم استيراد بيانات التطبيق القديم: <b>' + (o.customers || []).length + ' عميل، ' +
    (o.invoices || []).length + ' فاتورة، ' + (o.expenses || []).length + ' مصروف، ' + (o.counts || []).length +
    ' عملية عد</b>. ستُضاف إلى البيانات الحالية. متابعة؟', { ok: 'استيراد' });
  if (!ok) return;

  const map = {};
  (o.customers || []).forEach(c => {
    const name = String(c.name || '').trim();
    if (!name) return;
    const phone = String(c.phone || '').trim();
    let ex = D.clients.find(x => x.name === name && (x.phone || '') === phone);
    if (!ex) {
      ex = { id: uid(), name, phone, wa: phone, addr: String(c.addr || '').trim(), notes: String(c.notes || '').trim(), created: today() };
      D.clients.push(ex);
    }
    if (c.code) map[c.code] = ex.id;
  });

  const payByInv = {};
  (o.payments || []).forEach(p => {
    const k = p.inv;
    payByInv[k] = payByInv[k] || { cash: 0, wallet: 0 };
    if (p.kind === 'cash') payByInv[k].cash += N(p.amt);
    else if (p.kind === 'wallet') payByInv[k].wallet += N(p.amt);
  });

  let maxSeq = N(D.seq.inv);
  (o.invoices || []).forEach(i => {
    const clientId = map[i.cust] || (D.clients.find(c => c.name === String(i.cust || '').trim()) || {}).id;
    if (!clientId) return;
    const pay = payByInv[i.id] || { cash: 0, wallet: 0 };
    const no = i.no || '';
    const m = /(\d+)/.exec(no);
    if (m) maxSeq = Math.max(maxSeq, N(m[1]));
    if (D.invoices.some(x => x.no && no && x.no === no)) return;
    D.invoices.push({
      id: uid(), no: no || ('INV-' + String(++maxSeq).padStart(5, '0')),
      clientId, date: i.date || today(), mode: 'total', items: [],
      total: R2(N(i.total)), disc: R2(N(i.disc)),
      cash: R2(N(i.cash) + pay.cash), wallet: R2(N(i.wallet) + pay.wallet),
      note: 'مستوردة من النسخة القديمة', created: new Date().toISOString()
    });
  });
  D.seq.inv = maxSeq;

  (o.expenses || []).forEach(e => {
    D.expenses.push({
      id: uid(), date: e.date || today(), type: e.type || 'أخرى', amount: R2(N(e.amount)),
      payFrom: 'cash', note: e.desc || e.note || 'مصروف مستورد', created: new Date().toISOString()
    });
  });

  (o.counts || []).forEach(c => {
    const dt = c.date || today();
    const actual = R2(DEN.reduce((a, d) => a + d * N((c.d || {})[d]), 0));
    const exp = expectedCash([dt, dt]);
    D.counts.push({ id: uid(), date: dt, d: c.d || {}, note: c.note || 'مستوردة', expected: exp, actual, diff: R2(actual - exp), at: new Date().toISOString() });
  });

  const os = o.settings || {};
  if (!D.settings.company.name && os.name) D.settings.company.name = os.name;
  if (!D.settings.company.phone && os.phone) D.settings.company.phone = os.phone;
  if (!D.settings.company.addr && os.addr) D.settings.company.addr = os.addr;
  if (os.note && !D.settings.company.footer) D.settings.company.footer = os.note;
  if (!N(D.settings.opening) && N(os.opening)) D.settings.opening = R2(N(os.opening));
  if (Array.isArray(o.expTypes) && o.expTypes.length) {
    o.expTypes.forEach(t => { if (!D.settings.expTypes.includes(t)) D.settings.expTypes.push(t); });
  }

  save(); applyTheme(); paintChrome(); route();
  toast('تم استيراد بيانات التطبيق القديم', 'ok');
}

/* ---------- تصدير العملاء ---------- */
const CLIENT_COLS = [
  ['name', 'الاسم'], ['phone', 'الهاتف'], ['wa', 'الواتساب'], ['addr', 'العنوان'], ['notes', 'ملاحظات']
];

function exportClients(fmt) {
  const list = D.clients.slice().sort((a, b) => String(a.name).localeCompare(String(b.name), 'ar'));
  if (!list.length) return toast('لا يوجد عملاء للتصدير', 'err');
  const base = 'عملاء-' + fileStamp();
  if (fmt === 'json') {
    const out = list.map(c => ({ name: c.name, phone: c.phone || '', wa: c.wa || '', addr: c.addr || '', notes: c.notes || '' }));
    download(base + '.json', JSON.stringify({ app: 'accounts-pro', type: 'clients', clients: out }, null, 1), 'application/json');
  } else if (fmt === 'csv') {
    const rows = [CLIENT_COLS.map(c => c[1])].concat(list.map(c => CLIENT_COLS.map(k => c[k[0]] || '')));
    download(base + '.csv', '\uFEFF' + rows.map(r => r.map(csvCell).join(',')).join('\r\n'), 'text/csv;charset=utf-8');
  } else if (fmt === 'vcf') {
    const v = list.map(c => {
      const L = ['BEGIN:VCARD', 'VERSION:3.0', 'FN:' + vesc(c.name), 'N:' + vesc(c.name) + ';;;;'];
      if (c.phone) L.push('TEL;TYPE=CELL:' + String(c.phone).replace(/[^\d+]/g, ''));
      if (c.wa && c.wa !== c.phone) L.push('TEL;TYPE=CELL:' + String(c.wa).replace(/[^\d+]/g, ''));
      if (c.addr) L.push('ADR;TYPE=HOME:;;' + vesc(c.addr) + ';;;;');
      if (c.notes) L.push('NOTE:' + vesc(c.notes));
      L.push('END:VCARD');
      return L.join('\r\n');
    }).join('\r\n');
    download(base + '.vcf', v, 'text/vcard;charset=utf-8');
  } else {
    const rows = list.map(c => [c.name, c.phone || '', c.wa || '', c.addr || '', c.notes || '']);
    download(base + '.xlsx', xlsxBlob(CLIENT_COLS.map(c => c[1]), rows, 'العملاء'),
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  }
  toast('تم تصدير ' + list.length + ' عميل', 'ok');
}

function csvCell(v) {
  const s = String(v == null ? '' : v);
  return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
const vesc = s => String(s == null ? '' : s).replace(/([,;\\])/g, '\\$1').replace(/\r?\n/g, '\\n');

/* ---------- استيراد العملاء ---------- */
function importClientsFile(file) {
  const name = (file.name || '').toLowerCase();
  if (name.endsWith('.xlsx')) {
    readBuf(file, buf => {
      parseXlsx(buf).then(rows => {
        if (!rows.length) return toast('الملف فارغ', 'err');
        openMapping(rows);
      }).catch(err => toast('تعذر قراءة ملف Excel: ' + err.message, 'err'));
    });
  } else if (name.endsWith('.vcf') || name.endsWith('.vcard')) {
    readText(file, txt => openContactsPreview(parseVcf(txt), 'VCF'));
  } else if (name.endsWith('.json')) {
    readText(file, txt => {
      let o = null;
      try { o = JSON.parse(txt); } catch (e) { return toast('ملف JSON غير صالح', 'err'); }
      let arr = [];
      if (Array.isArray(o)) arr = o;
      else if (Array.isArray(o.clients)) arr = o.clients;
      else if (Array.isArray(o.customers)) arr = o.customers;
      else if (o && typeof o === 'object') arr = [o];
      const list = arr.map(c => ({
        name: c.name || c['الاسم'] || '', phone: c.phone || c.tel || c['الهاتف'] || '',
        wa: c.wa || c.whatsapp || c['الواتساب'] || '', addr: c.addr || c.address || c['العنوان'] || '',
        notes: c.notes || c.note || c['ملاحظات'] || ''
      })).filter(c => c.name || c.phone);
      openContactsPreview(list, 'JSON');
    });
  } else {
    readText(file, txt => {
      const rows = parseCsv(txt);
      if (!rows.length) return toast('الملف فارغ', 'err');
      openMapping(rows);
    });
  }
}

function parseCsv(txt) {
  txt = String(txt || '').replace(/^\uFEFF/, '');
  const first = txt.split(/\r?\n/)[0] || '';
  const delim = (first.match(/\t/g) || []).length >= (first.match(/;/g) || []).length && first.includes('\t') ? '\t'
    : first.includes(';') && !first.includes(',') ? ';' : ',';
  const rows = [];
  let row = [], cell = '', q = false;
  for (let i = 0; i < txt.length; i++) {
    const ch = txt[i];
    if (q) {
      if (ch === '"') { if (txt[i + 1] === '"') { cell += '"'; i++; } else q = false; }
      else cell += ch;
    } else if (ch === '"') q = true;
    else if (ch === delim) { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (ch !== '\r') cell += ch;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(x => String(x).trim() !== ''));
}

function parseVcf(txt) {
  const cards = String(txt || '').replace(/\r\n[ \t]/g, '').split(/END:VCARD/i);
  const out = [];
  cards.forEach(card => {
    if (!/BEGIN:VCARD/i.test(card)) return;
    const o = { name: '', phone: '', wa: '', addr: '', notes: '' };
    const tels = [];
    card.split(/\r?\n/).forEach(line => {
      const idx = line.indexOf(':');
      if (idx < 0) return;
      const key = line.slice(0, idx).toUpperCase();
      const val = line.slice(idx + 1).replace(/\\n/g, ' ').replace(/\\,/g, ',').trim();
      if (key === 'FN') o.name = val;
      else if (key.startsWith('N') && !o.name) o.name = val.split(';').filter(Boolean).join(' ');
      else if (key.startsWith('TEL')) tels.push(val);
      else if (key.startsWith('ADR')) o.addr = val.split(';').filter(Boolean).join(' ');
      else if (key.startsWith('NOTE')) o.notes = val;
    });
    if (tels.length) { o.phone = tels[0]; if (tels[1]) o.wa = tels[1]; }
    if (o.name || o.phone) out.push(o);
  });
  return out;
}

const HEADER_HINTS = {
  name: ['اسم', 'الاسم', 'name', 'client', 'عميل', 'العميل'],
  phone: ['هاتف', 'موبايل', 'تليفون', 'phone', 'mobile', 'tel', 'رقم'],
  wa: ['واتس', 'whats', 'wa'],
  addr: ['عنوان', 'address', 'addr', 'قرية', 'منطقة', 'city'],
  notes: ['ملاحظ', 'note', 'comment', 'بيان']
};

function guessCol(headers, key) {
  const hints = HEADER_HINTS[key] || [];
  for (let i = 0; i < headers.length; i++) {
    const h = String(headers[i] || '').toLowerCase();
    if (hints.some(x => h.includes(String(x).toLowerCase()))) return i;
  }
  return -1;
}

/* معاينة ومطابقة أعمدة (CSV / XLSX) */
function openMapping(rows) {
  const headers = rows[0].map((h, i) => String(h || '').trim() || ('عمود ' + (i + 1)));
  const data = rows.slice(1).filter(r => r.some(x => String(x || '').trim()));
  if (!data.length) return toast('لم يتم العثور على صفوف بيانات بعد العنوان', 'err');
  const fields = CLIENT_COLS;
  const sel = (k, lbl, req) => {
    const g = guessCol(headers, k);
    return '<div><label>' + lbl + (req ? ' *' : '') + '</label><select data-map="' + k + '">' +
      '<option value="-1">— بدون —</option>' +
      headers.map((h, i) => '<option value="' + i + '"' + (i === g ? ' selected' : '') + '>' + esc(h) + '</option>').join('') +
      '</select></div>';
  };
  const m = modal({
    title: 'مطابقة الحقول (' + data.length + ' صف)',
    body:
      '<div class="note" style="margin-bottom:8px">طابق كل حقل بالعمود المناسب من ملفك.</div>' +
      fields.map(f => sel(f[0], f[1], f[0] === 'name')).join('') +
      '<label style="margin-top:14px">عند وجود عميل مكرر (نفس الاسم والهاتف)</label>' +
      '<select id="dupMode"><option value="skip">تخطيه</option><option value="update">تحديث بياناته</option><option value="add">إضافته كعميل جديد</option></select>' +
      '<div class="tbl-wrap" style="margin-top:12px;max-height:200px"><table><thead><tr>' + headers.slice(0, 5).map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' +
      data.slice(0, 5).map(r => '<tr>' + headers.slice(0, 5).map((h, i) => '<td>' + esc(r[i] || '') + '</td>').join('') + '</tr>').join('') +
      '</tbody></table></div>',
    footer: '<button class="btn ghost" data-c type="button">إلغاء</button><button class="btn primary" data-ok type="button">استيراد</button>',
    onOpen: (el, close) => {
      el.querySelector('[data-c]').onclick = close;
      el.querySelector('[data-ok]').onclick = () => {
        const map = {};
        el.querySelectorAll('[data-map]').forEach(s => map[s.dataset.map] = +s.value);
        if (map.name < 0 && map.phone < 0) return toast('اختر عمود الاسم أو الهاتف على الأقل', 'err');
        const dupMode = el.querySelector('#dupMode').value;
        const list = data.map(r => {
          const o = {};
          fields.forEach(f => { o[f[0]] = map[f[0]] >= 0 ? String(r[map[f[0]]] || '').trim() : ''; });
          return o;
        }).filter(o => o.name || o.phone);
        close();
        applyClientImport(list, dupMode);
      };
    }
  });
  return m;
}

/* معاينة جهات الاتصال (VCF / JSON) */
function openContactsPreview(list, source) {
  list = (list || []).filter(c => c.name || c.phone);
  if (!list.length) return toast('لم يتم العثور على عملاء في الملف', 'err');
  modal({
    title: 'معاينة الاستيراد (' + source + ') — ' + list.length + ' عميل',
    body:
      '<div class="note" style="margin-bottom:8px">راجع أول 10 صفوف قبل الاستيراد.</div>' +
      '<div class="tbl-wrap" style="max-height:280px"><table><thead><tr><th>الاسم</th><th>الهاتف</th><th>العنوان</th></tr></thead><tbody>' +
      list.slice(0, 10).map(c => '<tr><td>' + esc(c.name) + '</td><td>' + esc(c.phone) + '</td><td>' + esc(c.addr || '') + '</td></tr>').join('') +
      '</tbody></table></div>' +
      '<label style="margin-top:14px">عند وجود عميل مكرر</label>' +
      '<select id="dupMode"><option value="skip">تخطيه</option><option value="update">تحديث بياناته</option><option value="add">إضافته كعميل جديد</option></select>',
    footer: '<button class="btn ghost" data-c type="button">إلغاء</button><button class="btn primary" data-ok type="button">استيراد ' + list.length + ' عميل</button>',
    onOpen: (el, close) => {
      el.querySelector('[data-c]').onclick = close;
      el.querySelector('[data-ok]').onclick = () => {
        const mode = el.querySelector('#dupMode').value;
        close();
        applyClientImport(list, mode);
      };
    }
  });
}

function applyClientImport(list, dupMode) {
  let added = 0, updated = 0, skipped = 0;
  list.forEach(c => {
    const name = String(c.name || '').trim();
    const phone = String(c.phone || '').trim();
    if (!name && !phone) return;
    const nm = name || phone;
    const dup = D.clients.find(x => (x.name === nm && (x.phone || '') === phone) || (phone && x.phone === phone && phone.length > 6));
    if (dup) {
      if (dupMode === 'skip') { skipped++; return; }
      if (dupMode === 'update') {
        dup.name = nm;
        if (phone) dup.phone = phone;
        if (c.wa) dup.wa = c.wa;
        if (c.addr) dup.addr = c.addr;
        if (c.notes) dup.notes = c.notes;
        updated++;
        return;
      }
    }
    D.clients.push({
      id: uid(), name: nm, phone, wa: c.wa || '', addr: c.addr || '', notes: c.notes || '', created: today()
    });
    added++;
  });
  save(); route();
  toast('تم الاستيراد: ' + added + ' جديد، ' + updated + ' محدّث، ' + skipped + ' متخطى', 'ok');
}

/* =====================================================================
   XLSX — قراءة وكتابة بدون مكتبات خارجية
   ===================================================================== */
function crc32(u8) {
  let c, crc = 0xFFFFFFFF;
  for (let i = 0; i < u8.length; i++) {
    c = (crc ^ u8[i]) & 0xFF;
    for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xEDB88320 : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function zipStore(files) {
  const enc = new TextEncoder();
  const parts = [];
  const central = [];
  let offset = 0;
  const now = new Date();
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2);
  const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  files.forEach(f => {
    const nameB = enc.encode(f.name);
    const data = typeof f.data === 'string' ? enc.encode(f.data) : f.data;
    const crc = crc32(data);
    const lh = new Uint8Array(30 + nameB.length);
    const dv = new DataView(lh.buffer);
    dv.setUint32(0, 0x04034b50, true);
    dv.setUint16(4, 20, true);
    dv.setUint16(6, 0x0800, true);
    dv.setUint16(8, 0, true);
    dv.setUint16(10, dosTime, true);
    dv.setUint16(12, dosDate, true);
    dv.setUint32(14, crc, true);
    dv.setUint32(18, data.length, true);
    dv.setUint32(22, data.length, true);
    dv.setUint16(26, nameB.length, true);
    dv.setUint16(28, 0, true);
    lh.set(nameB, 30);
    parts.push(lh, data);
    const ch = new Uint8Array(46 + nameB.length);
    const cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameB.length, true);
    cv.setUint32(42, offset, true);
    ch.set(nameB, 46);
    central.push(ch);
    offset += lh.length + data.length;
  });
  const cdSize = central.reduce((a, c) => a + c.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, offset, true);
  return new Blob(parts.concat(central, [eocd]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

const colLetter = n => { let s = ''; n = n + 1; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
const colIndex = ref => { const m = /^([A-Z]+)/i.exec(String(ref || 'A1')); if (!m) return 0; let n = 0; for (const ch of m[1].toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64); return n - 1; };
const xmlEsc = s => String(s == null ? '' : s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

function xlsxBlob(header, rows, sheetName) {
  const all = [header].concat(rows);
  const sheetRows = all.map((r, ri) => {
    const cells = r.map((v, ci) => {
      const ref = colLetter(ci) + (ri + 1);
      if (typeof v === 'number' && isFinite(v)) return '<c r="' + ref + '"><v>' + v + '</v></c>';
      return '<c r="' + ref + '" t="inlineStr"><is><t xml:space="preserve">' + xmlEsc(v) + '</t></is></c>';
    }).join('');
    return '<row r="' + (ri + 1) + '">' + cells + '</row>';
  }).join('');
  const files = [
    {
      name: '[Content_Types].xml', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
        '<Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
        '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'
    },
    {
      name: '_rels/.rels', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'
    },
    {
      name: 'xl/workbook.xml', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
        '<sheets><sheet name="' + xmlEsc(sheetName || 'Sheet1') + '" sheetId="1" r:id="rId1"/></sheets></workbook>'
    },
    {
      name: 'xl/_rels/workbook.xml.rels', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>'
    },
    {
      name: 'xl/worksheets/sheet1.xml', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' + sheetRows + '</sheetData></worksheet>'
    }
  ];
  return zipStore(files);
}

async function inflateRaw(data) {
  if (typeof DecompressionStream === 'undefined') throw new Error('هذا المتصفح لا يدعم قراءة Excel — استخدم CSV');
  const ds = new DecompressionStream('deflate-raw');
  const stream = new Blob([data]).stream().pipeThrough(ds);
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function unzip(buf) {
  const u8 = new Uint8Array(buf);
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  let eocd = -1;
  const min = Math.max(0, u8.length - 66000);
  for (let i = u8.length - 22; i >= min; i--) { if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; } }
  if (eocd < 0) throw new Error('ملف غير صالح');
  const count = dv.getUint16(eocd + 10, true);
  let off = dv.getUint32(eocd + 16, true);
  const out = {};
  const dec = new TextDecoder();
  for (let i = 0; i < count; i++) {
    if (dv.getUint32(off, true) !== 0x02014b50) break;
    const method = dv.getUint16(off + 10, true);
    const csize = dv.getUint32(off + 20, true);
    const nlen = dv.getUint16(off + 28, true);
    const elen = dv.getUint16(off + 30, true);
    const clen = dv.getUint16(off + 32, true);
    const lho = dv.getUint32(off + 42, true);
    const name = dec.decode(u8.subarray(off + 46, off + 46 + nlen));
    const lnlen = dv.getUint16(lho + 26, true);
    const lelen = dv.getUint16(lho + 28, true);
    const start = lho + 30 + lnlen + lelen;
    const data = u8.subarray(start, start + csize);
    out[name] = method === 0 ? data : await inflateRaw(data);
    off += 46 + nlen + elen + clen;
  }
  return out;
}

async function parseXlsx(buf) {
  const files = await unzip(buf);
  const dec = new TextDecoder();
  const shared = [];
  if (files['xl/sharedStrings.xml']) {
    const doc = new DOMParser().parseFromString(dec.decode(files['xl/sharedStrings.xml']), 'application/xml');
    Array.from(doc.getElementsByTagName('si')).forEach(si => {
      let t = '';
      Array.from(si.getElementsByTagName('t')).forEach(x => { t += x.textContent || ''; });
      shared.push(t);
    });
  }
  let sheetPath = 'xl/worksheets/sheet1.xml';
  if (files['xl/_rels/workbook.xml.rels']) {
    try {
      const rd = new DOMParser().parseFromString(dec.decode(files['xl/_rels/workbook.xml.rels']), 'application/xml');
      const rels = Array.from(rd.getElementsByTagName('Relationship'));
      const r = rels.find(x => /worksheet/.test(x.getAttribute('Type') || ''));
      if (r) {
        let t = r.getAttribute('Target') || '';
        t = t.replace(/^\//, '').replace(/^xl\//, '');
        if (files['xl/' + t]) sheetPath = 'xl/' + t;
      }
    } catch (e) { /* تجاهل */ }
  }
  const sheetXml = files[sheetPath] || files['xl/worksheets/sheet1.xml'];
  if (!sheetXml) throw new Error('لا توجد ورقة بيانات');
  const doc = new DOMParser().parseFromString(dec.decode(sheetXml), 'application/xml');
  const rows = [];
  Array.from(doc.getElementsByTagName('row')).forEach(row => {
    const cells = [];
    Array.from(row.getElementsByTagName('c')).forEach(c => {
      const ref = c.getAttribute('r') || '';
      const idx = colIndex(ref);
      const t = c.getAttribute('t');
      let val = '';
      if (t === 's') {
        const v = c.getElementsByTagName('v')[0];
        val = v ? (shared[N(v.textContent)] || '') : '';
      } else if (t === 'inlineStr') {
        const is = c.getElementsByTagName('is')[0];
        val = is ? (is.textContent || '') : '';
      } else {
        const v = c.getElementsByTagName('v')[0];
        val = v ? v.textContent : '';
      }
      cells[idx] = val;
    });
    rows.push(cells);
  });
  return rows.filter(r => r.some(x => String(x || '').trim() !== ''));
}
/* =====================================================================
   المديونيات — كشف حساب العملاء (مدين / دائن)
   كل الحركات مشتقة من الفواتير والمصروفات المرتبطة بالعميل — لا حساب مزدوج
   ===================================================================== */

/* دفتر حركة العميل: فاتورة (مدين) ثم خصم/تحصيل نقدي/كاش (دائن) والمصروفات على حسابه (مدين) */
function clientLedger(id) {
  const rows = [];
  invoicesOf(id).forEach(i => {
    const no = i.no || '';
    rows.push({ key: 'inv:' + i.id, kind: 'invoice', date: i.date, label: 'فاتورة ' + no, debit: N(i.total), credit: 0, invId: i.id, seq: 0 });
    if (N(i.disc)) rows.push({ key: 'inv:' + i.id + ':disc', kind: 'disc', date: i.date, label: 'خصم على الفاتورة ' + no, debit: 0, credit: N(i.disc), invId: i.id, field: 'disc', seq: 1 });
    if (N(i.cash)) rows.push({ key: 'inv:' + i.id + ':cash', kind: 'cash', date: i.date, label: 'تحصيل نقدي — ' + no, debit: 0, credit: N(i.cash), invId: i.id, field: 'cash', seq: 2 });
    if (N(i.wallet)) rows.push({ key: 'inv:' + i.id + ':wallet', kind: 'wallet', date: i.date, label: 'تحصيل كاش — ' + no, debit: 0, credit: N(i.wallet), invId: i.id, field: 'wallet', seq: 3 });
  });
  D.expenses.filter(e => e.clientId === id).forEach(e => {
    rows.push({
      key: 'exp:' + e.id, kind: 'expense', date: e.date,
      label: 'على حساب العميل — ' + (e.type || 'مصروف') + (e.note ? ': ' + e.note : ''),
      debit: N(e.amount), credit: 0, expId: e.id, seq: 0
    });
  });
  return rows.sort((a, b) => String(a.date).localeCompare(String(b.date)) || a.seq - b.seq || String(a.key).localeCompare(String(b.key)));
}

/* الرصيد بإشارة: موجب = مدين (عليه)، سالب = دائن (له) */
function clientBalance(id) {
  return R2(clientLedger(id).reduce((a, r) => a + N(r.debit) - N(r.credit), 0));
}

function ledgerWithBalance(id) {
  let run = 0;
  return clientLedger(id).map(r => {
    run = R2(run + N(r.debit) - N(r.credit));
    return Object.assign({}, r, { run });
  });
}

function clientLastMove(id) {
  const l = clientLedger(id);
  return l.length ? l[l.length - 1].date : '';
}

function debtTotals() {
  let debit = 0, credit = 0, dcount = 0, ccount = 0;
  D.clients.forEach(c => {
    const b = clientBalance(c.id);
    if (b > 0) { debit += b; dcount++; }
    else if (b < 0) { credit -= b; ccount++; }
  });
  return { debit: R2(debit), credit: R2(credit), net: R2(debit - credit), dcount, ccount };
}

const LEDGER_BADGE = {
  invoice: ['فاتورة', 'acc'], disc: ['خصم', 'warn'], cash: ['تحصيل نقدي', 'ok'],
  wallet: ['كاش', 'ok'], expense: ['على الحساب', 'bad']
};

function reminderText(c, bal) {
  const co = D.settings.company || {};
  const L = ['أهلاً ' + (c.name || '') + '،', 'تذكير بسيط بحسابكم: المتبقي ' + fm(bal) + ' ' + CURRENCY + '.', 'شكراً لتعاملكم معنا.'];
  if (co.name) L.push(co.name);
  if (co.phone) L.push(co.phone);
  return L.join('\n');
}

/* ---------------- شاشة المديونيات ---------------- */
V.debts = function (view, parts) {
  if (parts && parts[1]) return debtStatement(view, parts[1]);
  setTitle('المديونيات');
  let q = '', side = 'all';

  view.innerHTML =
    '<div class="hero"><div class="ic">' + IC.debts + '</div><div style="min-width:0">' +
    '<div class="lbl">إجمالي المديونيات عند العملاء</div>' +
    '<div class="big" id="dTot">—</div>' +
    '<div class="lbl" id="dSub"></div></div></div>' +
    '<div class="card">' +
    '<div class="card-h"><h2>حركة الفترة</h2><span class="badge acc" id="dLbl"></span></div>' +
    periodUI('db') +
    '<div class="kpis" id="dKpi"></div>' +
    '</div>' +
    '<div class="card">' +
    '<div class="card-h"><h2>أرصدة العملاء</h2><span class="badge acc" id="dCnt"></span></div>' +
    '<div class="seg" id="dSeg" style="margin-bottom:10px">' +
    '<button type="button" data-s="all" class="on">الكل</button>' +
    '<button type="button" data-s="debit">مدين</button>' +
    '<button type="button" data-s="credit">دائن</button></div>' +
    '<div class="searchbox"><span class="si">' + ICONS.search + '</span><input id="dq" placeholder="بحث بالاسم أو الهاتف..." autocomplete="off"></div>' +
    '<div class="row" style="margin-top:10px">' +
    '<button class="btn ghost" id="dPrint" type="button">' + ICONS.print + ' طباعة قائمة المديونيات</button>' +
    '</div>' +
    '<div class="note" style="margin-top:8px">الأرصدة المعروضة هي المستحق الحالي لكل عميل — فلتر الفترة يخص حركة الفترة فقط.</div>' +
    '</div>' +
    '<div class="list" id="dList"></div>';

  function draw() {
    const tt = debtTotals();
    $('#dTot').textContent = fm(tt.debit) + ' ' + CURRENCY;
    $('#dSub').textContent = 'دائنون: ' + fm(tt.credit) + ' ' + CURRENCY + ' · الصافي: ' + fm(tt.net) + ' ' + CURRENCY;
    $('#dCnt').textContent = tt.dcount + ' مدين · ' + tt.ccount + ' دائن';
    $('#dLbl').textContent = periodLabel();

    const r = range();
    let newDebt = 0, collected = 0, discs = 0;
    D.clients.forEach(c => {
      clientLedger(c.id).forEach(x => {
        if (!inR(x.date, r)) return;
        if (x.kind === 'invoice' || x.kind === 'expense') newDebt += N(x.debit);
        if (x.kind === 'cash' || x.kind === 'wallet') collected += N(x.credit);
        if (x.kind === 'disc') discs += N(x.credit);
      });
    });
    $('#dKpi').innerHTML =
      '<div class="kpi r"><span>مديونية جديدة</span><b>' + fm(newDebt) + '</b><span class="sub">فواتير ومصروفات على الحساب</span></div>' +
      '<div class="kpi g"><span>تحصيل خلال الفترة</span><b>' + fm(collected) + '</b><span class="sub">نقدي + كاش</span></div>' +
      '<div class="kpi b"><span>خصومات</span><b>' + fm(discs) + '</b></div>' +
      '<div class="kpi"><span>صافي حركة الفترة</span><b>' + fm(R2(newDebt - collected - discs)) + '</b><span class="sub">جديد − تحصيل − خصم</span></div>';

    const t = normAr(q);
    const arr = D.clients
      .map(c => ({ c, bal: clientBalance(c.id), inv: invoicesOf(c.id).length }))
      .filter(x => x.bal !== 0)
      .filter(x => side === 'all' || (side === 'debit' ? x.bal > 0 : x.bal < 0))
      .filter(x => !t || normAr(x.c.name + ' ' + x.c.phone + ' ' + x.c.wa + ' ' + x.c.addr).includes(t))
      .sort((a, b) => Math.abs(b.bal) - Math.abs(a.bal));

    const list = $('#dList');
    if (!arr.length) {
      list.innerHTML = '<div class="card"><div class="empty"><span class="big">✓</span>' +
        (D.clients.length ? (side === 'credit' ? 'لا يوجد عملاء دائنون' : side === 'debit' ? 'لا يوجد عملاء مدينون' : 'كل الحسابات مسددة — لا مديونيات') : 'لا يوجد عملاء بعد') +
        '</div></div>';
      return;
    }
    list.innerHTML = arr.map(({ c, bal, inv }) => {
      const debit = bal > 0;
      const last = clientLastMove(c.id);
      const phone = c.wa || c.phone;
      return '<div class="item" data-id="' + c.id + '">' +
        '<div class="crow">' +
        '<div class="av">' + esc(String(c.name || '؟').trim().charAt(0)) + '</div>' +
        '<div class="grow">' +
        '<div class="nm">' + esc(c.name) + ' <span class="badge ' + (debit ? 'bad' : 'ok') + '">' + (debit ? 'مدين' : 'دائن') + '</span></div>' +
        '<div class="meta">' +
        (c.phone ? '<span>' + esc(c.phone) + '</span>' : '') +
        '<span>' + inv + ' فاتورة</span>' +
        (last ? '<span>آخر حركة ' + fd(last) + '</span>' : '') +
        '</div></div>' +
        '<div class="amt ' + (debit ? 'neg' : 'pos') + '">' + fm(Math.abs(bal)) + '</div>' +
        '</div>' +
        '<div class="actions">' +
        (debit && can('edit') ? '<button class="btn sm primary" data-collect="' + c.id + '" type="button">تحصيل</button>' : '') +
        '<button class="btn sm ghost" data-st="' + c.id + '" type="button">كشف الحساب</button>' +
        (phone ? '<a class="icon-btn wa" target="_blank" rel="noopener" href="' + waLink(phone, reminderText(c, Math.abs(bal))) + '" title="تذكير واتساب">' + ICONS.whatsapp + '</a>' : '') +
        '<button class="icon-btn" data-pr="' + c.id + '" type="button" title="طباعة كشف الحساب">' + ICONS.print + '</button>' +
        '</div></div>';
    }).join('');

    list.querySelectorAll('[data-collect]').forEach(b => b.onclick = () => collectClient(b.dataset.collect, draw));
    list.querySelectorAll('[data-st]').forEach(b => b.onclick = () => go('#/debts/' + b.dataset.st));
    list.querySelectorAll('[data-pr]').forEach(b => b.onclick = () => go('#/print/debt/' + b.dataset.pr));
  }

  $('#dq').oninput = e => { q = e.target.value; draw(); };
  $('#dSeg').querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
    side = b.dataset.s;
    $('#dSeg').querySelectorAll('[data-s]').forEach(x => x.classList.toggle('on', x === b));
    draw();
  });
  $('#dPrint').onclick = () => go('#/print/debts');
  wirePeriod('db', draw);
  draw();
};

/* ---------------- كشف حساب عميل ---------------- */
function debtStatement(view, id) {
  const c = clientById(id);
  setTitle('كشف حساب');
  if (!c) {
    view.innerHTML = '<div class="card"><div class="empty"><span class="big">⚠</span>العميل غير موجود</div>' +
      '<button class="btn ghost block" type="button" onclick="location.hash=\'#/debts\'">↩ رجوع للمديونيات</button></div>';
    return;
  }

  view.innerHTML =
    '<div class="row no-print" style="margin-bottom:10px">' +
    '<button class="btn ghost" id="dbk" type="button">↩ رجوع</button>' +
    (can('edit') ? '<button class="btn primary" id="dcol" type="button">تحصيل</button>' : '') +
    '<button class="btn ghost" id="dpr" type="button">' + ICONS.print + ' طباعة</button>' +
    (can('edit') ? '<button class="btn ghost" id="ded" type="button">' + ICONS.edit + ' تعديل</button>' : '') +
    '</div>' +
    '<div class="hero"><div class="ic">' + IC.clients + '</div><div style="min-width:0">' +
    '<div class="lbl">' + esc(c.name) + '</div>' +
    '<div class="big" id="dbBig">—</div>' +
    '<div class="lbl" id="dbSub"></div></div></div>' +
    '<div class="card"><div class="card-h"><h2>ملخص الحساب</h2><span class="badge acc" id="dbLbl"></span></div>' +
    periodUI('db2') +
    '<div class="kpis" id="dbKpi"></div></div>' +
    '<div class="card"><div class="card-h"><h2>حركة الحساب</h2><span class="note" id="dbCnt"></span></div>' +
    '<div class="list" id="dbList"></div></div>';

  function draw() {
    const all = ledgerWithBalance(id);
    const bal = clientBalance(id);
    $('#dbBig').textContent = fm(Math.abs(bal)) + ' ' + CURRENCY;
    $('#dbSub').textContent = (bal > 0 ? 'مدين — مطلوب من العميل' : bal < 0 ? 'دائن — له رصيد عندنا' : 'الحساب مسدد بالكامل') +
      ([c.phone, c.addr].filter(Boolean).length ? ' · ' + [c.phone, c.addr].filter(Boolean).join(' · ') : '');
    $('#dbLbl').textContent = periodLabel();

    const r = range();
    const inP = all.filter(x => inR(x.date, r));
    const sumD = k => inP.filter(x => x.kind === k).reduce((a, x) => a + N(x.debit) + N(x.credit), 0);
    $('#dbKpi').innerHTML =
      '<div class="kpi b"><span>إجمالي الفواتير</span><b>' + fm(sumD('invoice')) + '</b></div>' +
      '<div class="kpi r"><span>على الحساب (مصروفات)</span><b>' + fm(sumD('expense')) + '</b></div>' +
      '<div class="kpi g"><span>المحصل</span><b>' + fm(R2(sumD('cash') + sumD('wallet'))) + '</b><span class="sub">نقدي + كاش</span></div>' +
      '<div class="kpi"><span>الخصومات</span><b>' + fm(sumD('disc')) + '</b></div>' +
      '<div class="kpi ' + (bal > 0 ? 'r' : 'g') + '"><span>الرصيد الحالي</span><b>' + fm(Math.abs(bal)) + '</b><span class="sub">' + (bal > 0 ? 'مدين' : bal < 0 ? 'دائن' : 'مسدد') + '</span></div>';

    $('#dbCnt').textContent = inP.length + ' حركة' + (PER.mode === 'all' ? '' : ' في الفترة');

    const list = $('#dbList');
    if (!inP.length) {
      list.innerHTML = '<div class="empty">لا توجد حركات على هذا الحساب في الفترة المحددة</div>';
      return;
    }
    list.innerHTML = inP.slice().reverse().map(x => {
      const b = LEDGER_BADGE[x.kind] || ['حركة', ''];
      const isDebit = N(x.debit) > 0;
      return '<div class="item">' +
        '<div class="crow">' +
        '<div class="grow">' +
        '<div class="nm"><span class="badge ' + b[1] + '">' + b[0] + '</span> ' + esc(x.label) + '</div>' +
        '<div class="meta"><span>' + fd(x.date) + '</span><span>الرصيد بعدها: ' + fm(Math.abs(x.run)) + ' ' + (x.run > 0 ? 'مدين' : x.run < 0 ? 'دائن' : '') + '</span></div>' +
        '</div>' +
        '<div class="amt ' + (isDebit ? 'neg' : 'pos') + '" dir="ltr">' + (isDebit ? '+ ' : '− ') + fm(isDebit ? x.debit : x.credit) + '</div>' +
        '</div>' +
        '<div class="actions">' +
        (can('edit') ? '<button class="icon-btn" data-led-ed="' + x.key + '" type="button" title="تعديل">' + ICONS.edit + '</button>' : '') +
        (can('del') ? '<button class="icon-btn" data-led-del="' + x.key + '" type="button" title="حذف">' + ICONS.trash + '</button>' : '') +
        '</div></div>';
    }).join('');

    list.querySelectorAll('[data-led-ed]').forEach(b => b.onclick = () => editLedgerRow(b.dataset.ledEd, draw));
    list.querySelectorAll('[data-led-del]').forEach(b => b.onclick = () => delLedgerRow(b.dataset.ledDel, draw));
  }

  $('#dbk').onclick = () => go('#/debts');
  $('#dpr').onclick = () => go('#/print/debt/' + id);
  $('#ded').onclick = () => clientForm(id);
  const col = $('#dcol');
  if (col) col.onclick = () => collectClient(id, draw);
  wirePeriod('db2', draw);
  draw();
}

/* ---------------- تعديل وحذف حركة من الكشف ---------------- */
function editLedgerRow(key, cb) {
  const invId = key.startsWith('inv:') ? key.split(':')[1] : '';
  const field = key.split(':')[2] || '';
  if (invId && field) return quickInvoiceAmount(invId, field, cb);
  if (invId) return invoiceForm(invId, cb);
  if (key.startsWith('exp:')) return expenseForm(key.slice(4), cb);
}

async function delLedgerRow(key, cb) {
  if (!can('del')) return toast('لا تملك صلاحية الحذف', 'err');
  const parts = key.split(':');
  if (parts[0] === 'inv' && parts[2]) {
    const inv = D.invoices.find(x => x.id === parts[1]);
    if (!inv) return;
    const field = parts[2];
    const label = field === 'cash' ? 'التحصيل النقدي' : field === 'wallet' ? 'الكاش' : 'الخصم';
    const ok = await confirmBox('سيتم إلغاء ' + label + ' بمبلغ <b>' + fm(inv[field]) + ' ' + CURRENCY + '</b> من الفاتورة <b>' + esc(inv.no || '') + '</b>. متابعة؟', { ok: 'إلغاء المبلغ' });
    if (!ok) return;
    inv[field] = 0;
    save(); if (cb) cb(); else route();
    toast('تم إلغاء ' + label, 'ok');
    return;
  }
  if (parts[0] === 'inv') return delInvoice(parts[1], cb);
  if (parts[0] === 'exp') {
    const e = D.expenses.find(x => x.id === parts[1]);
    if (!e) return;
    const ok = await confirmBox('سيتم حذف المصروف <b>' + esc(e.type || '') + '</b> بقيمة <b>' + fm(e.amount) + ' ' + CURRENCY + '</b>. متابعة؟', { ok: 'حذف' });
    if (!ok) return;
    D.expenses = D.expenses.filter(x => x.id !== e.id);
    save(); if (cb) cb(); else route();
    toast('تم حذف المصروف', 'ok');
  }
}

/* ---------------- تحصيل من العميل ---------------- */
function collectClient(id, cb) {
  if (!can('edit')) return toast('لا تملك صلاحية التعديل', 'err');
  const c = clientById(id);
  if (!c) return;
  const due = clientBalance(id);
  if (due <= 0) return toast('لا يوجد مستحق على هذا العميل', 'err');
  let mode = 'cash';
  modal({
    title: 'تحصيل من ' + c.name,
    center: true,
    body:
      '<div class="duebox">' +
      '<div class="duerow"><span>المستحق على العميل</span><b>' + fm(due) + ' ' + CURRENCY + '</b></div>' +
      '<div class="duerow after" id="clAfter" hidden><span>المتبقي بعد هذا المبلغ</span><b id="clAfterVal">—</b></div>' +
      '</div>' +
      '<div class="seg" id="clMode" style="width:100%;margin:10px 0 6px">' +
      '<button type="button" data-m="cash" class="on" style="flex:1">تحصيل نقدي</button>' +
      '<button type="button" data-m="wallet" style="flex:1">كاش (محفظة)</button></div>' +
      '<label>المبلغ (' + CURRENCY + ')</label>' +
      '<input data-amt="1" id="clVal_' + rndTag() + '" name="clv_' + rndTag() + '" type="text" inputmode="decimal" ' +
      'autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" ' +
      'value="" placeholder="0" style="font-size:20px;text-align:center;font-weight:700">' +
      '<div class="note" id="clHint" style="margin-top:6px;text-align:center">يُوزَّع المبلغ على أقدم الفواتير غير المسددة ويدخل الخزنة فوراً.</div>',
    footer: '<button class="btn ghost" data-c type="button">إلغاء</button><button class="btn primary" data-s type="button">تحصيل</button>',
    onOpen: (el, close) => {
      const inp = el.querySelector('[data-amt]');
      const row = el.querySelector('#clAfter');
      const paint = () => {
        const raw = inp.value.trim();
        if (!raw) { row.hidden = true; return; }
        const after = R2(due - N(raw));
        row.hidden = false;
        row.classList.toggle('over', after < 0);
        row.firstElementChild.textContent = after < 0 ? 'أكثر من المستحق بـ' : 'المتبقي بعد هذا المبلغ';
        el.querySelector('#clAfterVal').textContent = fm(Math.abs(after)) + ' ' + CURRENCY;
      };
      el.querySelectorAll('#clMode button').forEach(b => b.onclick = () => {
        mode = b.dataset.m;
        el.querySelectorAll('#clMode button').forEach(x => x.classList.toggle('on', x === b));
      });
      inp.oninput = () => { const v = amtClean(inp.value); if (v !== inp.value) inp.value = v; paint(); };
      setTimeout(() => inp.focus(), 90);
      const done = async () => {
        const v = R2(N(inp.value));
        if (v <= 0) { toast('اكتب المبلغ', 'err'); return; }
        if (v > due) {
          const ok = await confirmBox('المبلغ أكبر من المستحق (<b>' + fm(due) + ' ' + CURRENCY + '</b>). سيتم تسجيل <b>' + fm(due) + ' ' + CURRENCY + '</b> فقط. متابعة؟', { ok: 'تحصيل' });
          if (!ok) return;
        }
        close();
        const res = applyCollection(id, Math.min(v, due), mode);
        if (cb) cb(); else route();
        if (res.touched) toast('تم تحصيل ' + fm(res.amount) + ' ' + CURRENCY + ' على ' + res.touched + ' فاتورة', 'ok');
      };
      el.querySelector('[data-s]').onclick = done;
      el.querySelector('[data-c]').onclick = () => { close(); };
      inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); done(); } };
    }
  });
}

/* توزيع مبلغ التحصيل على أقدم الفواتير غير المسددة */
function applyCollection(id, amount, field) {
  let left = R2(amount);
  const invs = invoicesOf(id).filter(i => invRem(i) > 0).sort((a, b) => String(a.date).localeCompare(String(b.date)));
  let touched = 0, done = 0;
  invs.forEach(i => {
    if (left <= 0) return;
    const take = R2(Math.min(invRem(i), left));
    if (take <= 0) return;
    i[field] = R2(N(i[field]) + take);
    left = R2(left - take);
    done = R2(done + take);
    touched++;
  });
  save();
  return { touched, amount: done };
}

/* ---------------- طباعة كشف حساب عميل ---------------- */
function printClientStatement(view, id) {
  const c = clientById(id);
  setTitle('طباعة كشف حساب');
  if (!c) { view.innerHTML = '<div class="card"><div class="empty">العميل غير موجود</div></div>'; return; }
  const co = D.settings.company || {};
  const led = ledgerWithBalance(id);
  const bal = clientBalance(id);
  const totD = R2(led.reduce((a, x) => a + N(x.debit), 0));
  const totC = R2(led.reduce((a, x) => a + N(x.credit), 0));
  const rows = led.map(x => '<tr><td>' + fd(x.date) + '</td><td style="text-align:start">' + esc(x.label) + '</td>' +
    '<td>' + (N(x.debit) ? fm(x.debit) : '—') + '</td><td>' + (N(x.credit) ? fm(x.credit) : '—') + '</td>' +
    '<td>' + fm(x.run) + '</td></tr>').join('');

  view.innerHTML =
    '<div class="row no-print" style="margin-bottom:12px">' +
    '<button class="btn ghost" type="button" id="bk">↩ رجوع</button>' +
    '<button class="btn primary" type="button" id="prn">' + ICONS.print + ' طباعة / PDF</button>' +
    '</div>' +
    '<div class="print-sheet" id="sheet">' +
    '<div class="ph">' +
    (co.logo ? '<img src="' + co.logo + '" alt="logo">' : '') +
    '<div class="tt"><h1>' + esc(co.name || 'شركتي للتجارة') + '</h1>' +
    '<div class="note">' + [co.phone, co.addr, co.email].filter(Boolean).map(esc).join(' · ') + '</div></div>' +
    '<div class="invno"><b>كشف حساب</b><span class="note">' + fd(today()) + '</span></div>' +
    '</div>' +
    '<div class="pinfo">' +
    '<div><b>العميل:</b> ' + esc(c.name) + '</div>' +
    '<div><b>الهاتف:</b> ' + esc(c.phone || '—') + '</div>' +
    '<div><b>العنوان:</b> ' + esc(c.addr || '—') + '</div>' +
    '<div><b>عدد الحركات:</b> ' + led.length + '</div>' +
    '</div>' +
    (led.length
      ? '<table><thead><tr><th>التاريخ</th><th>البيان</th><th>مدين</th><th>دائن</th><th>الرصيد</th></tr></thead><tbody>' + rows + '</tbody></table>'
      : '<div class="note">لا توجد حركات على هذا الحساب</div>') +
    '<div style="margin-top:14px">' +
    '<div class="tot"><span>إجمالي المدين</span><b>' + fm(totD) + ' ' + CURRENCY + '</b></div>' +
    '<div class="tot"><span>إجمالي الدائن</span><b>' + fm(totC) + ' ' + CURRENCY + '</b></div>' +
    '<div class="tot big"><span>' + (bal >= 0 ? 'المتبقي على العميل (مدين)' : 'رصيد العميل لدينا (دائن)') + '</span><b>' + fm(Math.abs(bal)) + ' ' + CURRENCY + '</b></div>' +
    '</div>' +
    '<div class="sign"><span>توقيع العميل: .......................</span><span>' + esc(co.footer || '') + '</span></div>' +
    '</div>';

  $('#bk').onclick = () => go('#/debts/' + id);
  $('#prn').onclick = () => window.print();
}

/* ---------------- طباعة قائمة المدينين والدائنين ---------------- */
function printDebtsList(view) {
  setTitle('طباعة المديونيات');
  const co = D.settings.company || {};
  const arr = D.clients.map(c => ({ c, bal: clientBalance(c.id), inv: invoicesOf(c.id).length }))
    .filter(x => x.bal !== 0)
    .sort((a, b) => Math.abs(b.bal) - Math.abs(a.bal));
  const deb = arr.filter(x => x.bal > 0);
  const cre = arr.filter(x => x.bal < 0);
  const sumDeb = R2(deb.reduce((a, x) => a + x.bal, 0));
  const sumCre = R2(cre.reduce((a, x) => a + Math.abs(x.bal), 0));

  const section = (title, rows, sign) => rows.length
    ? '<h3 style="margin:16px 0 6px;font-size:15px">' + title + ' (' + rows.length + ')</h3>' +
      '<table><thead><tr><th>#</th><th>العميل</th><th>الهاتف</th><th>فواتير</th><th>' + (sign > 0 ? 'مدين' : 'دائن') + '</th></tr></thead><tbody>' +
      rows.map((x, i) => '<tr><td>' + (i + 1) + '</td><td style="text-align:start">' + esc(x.c.name) + '</td><td>' + esc(x.c.phone || '—') + '</td>' +
        '<td>' + x.inv + '</td><td>' + fm(Math.abs(x.bal)) + '</td></tr>').join('') +
      '</tbody><tfoot><tr><td colspan="4">الإجمالي</td><td>' + fm(sign > 0 ? sumDeb : sumCre) + '</td></tr></tfoot></table>'
    : '<div class="note" style="margin-top:10px">لا يوجد</div>';

  view.innerHTML =
    '<div class="row no-print" style="margin-bottom:12px">' +
    '<button class="btn ghost" type="button" id="bk">↩ رجوع</button>' +
    '<button class="btn primary" type="button" id="prn">' + ICONS.print + ' طباعة / PDF</button>' +
    '</div>' +
    '<div class="print-sheet" id="sheet">' +
    '<div class="ph">' +
    (co.logo ? '<img src="' + co.logo + '" alt="logo">' : '') +
    '<div class="tt"><h1>' + esc(co.name || 'شركتي للتجارة') + '</h1>' +
    '<div class="note">' + [co.phone, co.addr, co.email].filter(Boolean).map(esc).join(' · ') + '</div></div>' +
    '<div class="invno"><b>قائمة المديونيات</b><span class="note">' + fd(today()) + '</span></div>' +
    '</div>' +
    section('عملاء مدينون', deb, 1) +
    section('عملاء دائنون (لهم رصيد)', cre, -1) +
    '<div style="margin-top:16px">' +
    '<div class="tot"><span>إجمالي المديونيات (مدين)</span><b>' + fm(sumDeb) + ' ' + CURRENCY + '</b></div>' +
    '<div class="tot"><span>إجمالي أرصدة الدائنين</span><b>' + fm(sumCre) + ' ' + CURRENCY + '</b></div>' +
    '<div class="tot big"><span>الصافي</span><b>' + fm(R2(sumDeb - sumCre)) + ' ' + CURRENCY + '</b></div>' +
    '</div>' +
    '<div class="sign"><span>توقيع المسؤول: .......................</span><span>' + esc(co.footer || '') + '</span></div>' +
    '</div>';

  $('#bk').onclick = () => go('#/debts');
  $('#prn').onclick = () => window.print();
}
/* =====================================================================
   التشغيل
   ===================================================================== */
function showLogin() {
  const co = D.settings.company;
  $('#shell').classList.add('hidden');
  const lg = $('#login');
  lg.classList.remove('hidden');
  const lgLogo = $('#loginLogo');
  lgLogo.innerHTML = co.logo ? '<img src="' + co.logo + '" alt="logo">' : ICONS.chart;
  $('#loginTitle').textContent = co.name || 'نظام إدارة الحسابات والمبيعات';
  $('#loginSub').textContent = 'سجّل الدخول للمتابعة';
  $('#loginErr').textContent = '';
  $('#loginUser').value = '';
  $('#loginPass').value = '';
}

function showApp() {
  $('#login').classList.add('hidden');
  $('#shell').classList.remove('hidden');
  paintChrome();
  renderNav();
  if (!location.hash || location.hash === '#/' || location.hash === '#') go('#/' + firstAllowed());
  else route();
}

function doLogin() {
  const u = $('#loginUser').value.trim();
  const p = $('#loginPass').value;
  const user = D.users.find(x => (x.username || '').toLowerCase() === u.toLowerCase() && String(x.pass) === String(p));
  if (!user) {
    $('#loginErr').textContent = 'اسم المستخدم أو كلمة المرور غير صحيحة';
    return;
  }
  setSession(user);
  showApp();
  toast('مرحباً ' + user.name, 'ok');
}

function logout() {
  setSession(null);
  CU = null;
  showLogin();
}

function wireChrome() {
  const tb = $('#themeBtn');
  if (tb) tb.onclick = () => {
    const dark = D.settings.theme.mode === 'dark';
    D.settings.theme.mode = dark ? 'light' : 'dark';
    save(); applyTheme();
  };
  const mb = $('#menuBtn');
  if (mb) { mb.innerHTML = ICONS.menu; mb.onclick = () => $('#side').classList.toggle('open'); }
  const lb2 = $('#logoutBtn2');
  if (lb2) lb2.innerHTML = ICONS.logout;
  ['#logoutBtn', '#logoutBtn2'].forEach(sel => {
    const b = $(sel);
    if (b) b.onclick = async () => {
      if (!await confirmBox('تسجيل الخروج من التطبيق؟', { ok: 'خروج' })) return;
      logout();
    };
  });
  window.addEventListener('hashchange', route);
  const setNet = () => {
    const el = $('#net');
    if (!el) return;
    if (!navigator.onLine) { el.textContent = 'بدون إنترنت'; el.className = 'pill bad'; }
    else { el.textContent = memOnly ? 'بدون حفظ' : 'متصل'; el.className = 'pill ' + (memOnly ? 'bad' : 'ok'); }
  };
  window.addEventListener('online', setNet);
  window.addEventListener('offline', setNet);
  setNet();
}

function boot() {
  D = load();
  dailyBackup();
  if (!D.settings.recovery) { D.settings.recovery = String(Math.random()).slice(2, 8).toUpperCase(); save(); }
  applyTheme();
  wireChrome();
  const ok = restoreSession();
  if (ok && CU) showApp(); else showLogin();

  const lf = $('#loginForm');
  if (lf) lf.onsubmit = e => { e.preventDefault(); doLogin(); };
  const rec = $('#recoverBtn');
  if (rec) rec.onclick = async () => {
    const code = await promptBox('استعادة الوصول', 'اكتب رمز الاستعادة (تجده في الإعدادات > المستخدمون)', '');
    if (code === null) return;
    if (String(code).trim().toUpperCase() !== String(D.settings.recovery || '').toUpperCase()) {
      $('#loginErr').textContent = 'رمز الاستعادة غير صحيح';
      return;
    }
    const admin = D.users.find(x => x.role === 'admin') || D.users[0];
    if (!admin) { $('#loginErr').textContent = 'لا يوجد حساب مدير'; return; }
    setSession(admin);
    showApp();
    toast('تم الدخول بحساب المدير', 'ok');
  };

  /* Service Worker — العمل بدون إنترنت */
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').then(reg => {
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            toast('تم تحديث التطبيق — أغلق التطبيق وأعد فتحه مرة أو مرتين', 'ok');
          }
        });
      });
    }).catch(() => { });
  }
}

document.addEventListener('DOMContentLoaded', boot);
