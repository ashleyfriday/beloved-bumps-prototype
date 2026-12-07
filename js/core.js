/* =========================================================
   Core: router, shared state, shared components
   ========================================================= */
const $app = document.getElementById('app');
const screen = document.getElementById('screen');

/* Shared prototype state (survives navigation inside a session) */
const S = {
  dateIdx: 0,                       // chosen antenatal course dates
  consult: { 1: null, 2: null },    // chosen consultation slot per consult
  gender: 'girl',
  checklist: { home: false, skin: true, questions: false },
  flipped: {}                       // journey weeks left on their back side (until reload)
};

/* Service rates (one place to change prices) */
const PRICE = {
  continuity: 'S$1,305',   // Continuity Care Pathway
  parenthood: 'S$1,345',   // Preparing for Parenthood
  course4: 'S$825',        // 4-Week Course + Postnatal
  course2: 'S$620',        // 2-Week Course
  csection: 'S$620',       // C-Section Course + Lactation
  activeBirth: 'S$260',    // Active birth
  privateAntenatal: 'S$475',
  privateCsection: 'S$475'
};
/* Package savings shown on package cards */
const SAVE = {
  continuity: 'Save S$196 · 15% off',
  parenthood: 'Save S$202 · 15% off'
};

const ico = (c, x = '') => `<i class="fa-solid ${c} ${x}" aria-hidden="true"></i>`;
const icb = (c, x = '') => `<i class="fa-brands ${c} ${x}" aria-hidden="true"></i>`;
const PT = 'pt-[calc(max(16px,env(safe-area-inset-top))+14px)]';

/* ---------- Router ---------- */
const routes = {};
let cleanup = null;
let prevPath = null, prevKeep = false;
const route = (path, def) => (routes[path] = def);

function currentPath() {
  const h = location.hash.replace(/^#/, '') || '/';
  return h.split('?')[0] || '/';
}

function show() {
  const path = currentPath();
  const r = routes[path] || routes['/'];
  if (cleanup) { try { cleanup(); } catch {} cleanup = null; }
  $app.classList.toggle('bg-sun', r.bg === 'sun');
  $app.classList.toggle('bg-page', r.bg !== 'sun');
  document.documentElement.style.background = r.bg === 'sun' ? '#f5d66e' : '#f6efe2';
  document.getElementById('exit').classList.toggle('hidden', path === '/');
  screen.innerHTML = r.html();
  // Soft fade between screens; stay still when a sheet opens/closes over the same page or the page re-renders itself
  const quiet = path === prevPath || r.keepScroll || prevKeep;
  screen.classList.remove('screen-in');
  if (!quiet) { void screen.offsetWidth; screen.classList.add('screen-in'); }
  prevPath = path; prevKeep = !!r.keepScroll;
  if (!r.keepScroll) window.scrollTo(0, 0);
  if (r.mount) cleanup = r.mount() || null;
}
window.addEventListener('hashchange', show);

/* ---------- Shared components ---------- */
const backBtn = (extra = '') =>
  `<button type="button" data-back aria-label="Back" class="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface text-[17px] transition active:scale-95 ${extra}">${ico('fa-chevron-left')}</button>`;
const waBtn = () =>
  `<button type="button" aria-label="Chat on WhatsApp" class="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface text-[20px] transition active:scale-95">${icb('fa-whatsapp')}</button>`;

function topbar(title, { wa = false } = {}) {
  return `
  <header class="flex items-center gap-3 px-6 pb-3 ${PT}">
    ${backBtn()}
    <span class="min-w-0 flex-1 truncate text-[13px] font-medium text-ink-2">${title}</span>
    ${wa ? waBtn() : ''}
  </header>`;
}

/* Tab bar. ctx 'ab' = after-birth (Home + Journey are real), default = pregnancy flows */
function tabBar(active, ctx = '') {
  const tabs = [
    ['home', 'Home', 'fa-house', ctx === 'ab' ? '#/ab/home' : '#/stub/home'],
    ['journey', 'Journey', 'fa-heart-pulse', ctx === 'ab' ? '#/ab/path' : '#/journey'],
    ['book', 'Book', 'fa-calendar-check', '#/listing'],
    ['library', 'Library', 'fa-book-open', '#/stub/library'],
    ['me', 'Me', 'fa-user', '#/stub/me']
  ];
  return `
  <nav aria-label="Main" class="fixed bottom-[max(16px,env(safe-area-inset-bottom))] left-1/2 z-20 flex h-[72px] w-[min(370px,calc(100%-32px))] -translate-x-1/2 items-center rounded-[36px] border-t border-line bg-ink px-3 shadow-card">
    ${tabs.map(([id, label, ic, href]) => `
      <button type="button" data-go="${href}" ${active === id ? 'aria-current="page"' : ''}
        class="flex min-w-0 flex-1 flex-col items-center gap-1 transition active:scale-90 ${active === id ? 'text-inverse' : 'text-muted'}">
        <i class="fa-solid ${ic} text-[19px] leading-[22px]" aria-hidden="true"></i>
        <span class="text-xs leading-[1.4]">${label}</span>
      </button>`).join('')}
  </nav>`;
}

/* Choice chip. pressed state is aria-pressed so Tailwind aria-* variants style it. */
function chip(label, pressed = false, group = 'g', mode = 'single') {
  return `<button type="button" data-chip="${group}" data-mode="${mode}" aria-pressed="${pressed}"
    class="group inline-flex items-center gap-1.5 rounded-full border border-line bg-raised px-4 py-2.5 text-[15px] leading-none transition active:scale-95 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-inverse">
    <i class="fa-solid fa-check hidden text-[11px] group-aria-pressed:inline" aria-hidden="true"></i>${label}</button>`;
}
const chips = (group, items, selected, mode = 'single') =>
  `<div class="flex flex-wrap gap-2">${items.map(l => chip(l, [].concat(selected).includes(l), group, mode)).join('')}</div>`;

/* Radio card (sheets) */
function radioCard(group, val, checked, title, sub) {
  return `<button type="button" role="radio" data-radio="${group}" data-val="${val}" aria-checked="${checked}"
    class="group flex w-full items-start gap-3 rounded-2xl border border-line bg-raised p-4 text-left transition aria-checked:border-2 aria-checked:p-[15px]">
    <span class="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-line bg-raised group-aria-checked:border-2 group-aria-checked:border-ink">
      <span class="dot hidden size-2.5 rounded-full bg-ink group-aria-checked:block"></span></span>
    <span class="min-w-0"><span class="block text-[15px] font-semibold leading-[1.4]">${title}</span>
    <span class="block text-[13px] leading-[1.4] text-ink-2">${sub}</span></span></button>`;
}

/* Bottom sheet with scrim. close = hash to go to when dismissed. */
function sheet(inner, close = 'back') {
  return `
  <div class="fixed inset-y-0 left-1/2 z-30 w-full max-w-[430px] -translate-x-1/2">
    <button type="button" ${close === 'back' ? 'data-back' : `data-go="${close}"`} aria-label="Close" class="absolute inset-0 animate-scrim bg-ink/70"></button>
    <section role="dialog" aria-modal="true" class="absolute inset-x-0 bottom-0 animate-sheet rounded-t-[28px] bg-raised px-6 pb-[max(34px,env(safe-area-inset-bottom))] pt-3 shadow-card">
      <div class="mx-auto mb-4 h-1 w-10 rounded-full bg-line"></div>
      ${inner}
    </section>
  </div>`;
}

const btnDark = (label, attrs = '') =>
  `<button type="button" ${attrs} class="flex h-14 w-full items-center justify-center rounded-2xl bg-ink text-[17px] font-semibold text-inverse transition active:scale-[.98]">${label}</button>`;
const btnLight = (label, attrs = '') =>
  `<button type="button" ${attrs} class="flex h-14 w-full items-center justify-center rounded-2xl border border-line bg-raised text-[17px] font-semibold transition active:scale-[.98]">${label}</button>`;
const linkBtn = (label, attrs = '') =>
  `<button type="button" ${attrs} class="mx-auto block px-4 py-3 text-[15px] font-semibold text-ink-2">${label}</button>`;

/* Rows used inside beige info boxes */
const infoRow = (ic, title, sub) => `
  <div class="flex items-start gap-3.5">
    <span class="mt-0.5 flex w-5 shrink-0 justify-center text-[16px]">${ico(ic)}</span>
    <span class="min-w-0"><span class="block text-[15px] leading-[1.4]">${title}</span>${sub ? `<span class="block text-xs leading-[1.4] text-ink-3">${sub}</span>` : ''}</span>
  </div>`;

/* Short message above the tab bar. Lives on <body> so screen re-renders don't remove it. */
let toastTimer;
function toast(message) {
  let el = document.getElementById('toast');
  if (!el) {
    document.body.insertAdjacentHTML('beforeend', `<div id="toast" role="status" class="pointer-events-none fixed inset-x-0 bottom-[calc(112px+env(safe-area-inset-bottom))] z-40 flex justify-center px-6 transition-opacity duration-200 opacity-0"><span class="rounded-full bg-ink px-4 py-2.5 text-[15px] leading-[1.45] text-inverse shadow-card"></span></div>`);
    el = document.getElementById('toast');
    void el.offsetWidth;                              // so the first one fades in too
  }
  el.firstElementChild.textContent = message;
  el.classList.remove('opacity-0');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('opacity-0'), 2000);
}
addEventListener('hashchange', () => document.getElementById('toast')?.classList.add('opacity-0'));

/* ---------- Global event delegation ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button, a, [data-go], [data-back]');
  if (!t) return;
  // Scrim tap: let the sheet glide down before navigating away
  const dialog = t.getAttribute('aria-label') === 'Close' && t.nextElementSibling;
  if (dialog && dialog.getAttribute('role') === 'dialog' && !t.dataset.closing) {
    e.preventDefault();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { t.dataset.closing = 1; return t.click(); }
    t.dataset.closing = 1;
    t.classList.remove('animate-scrim'); dialog.classList.remove('animate-sheet');
    void dialog.offsetWidth;
    t.classList.add('scrim-out'); dialog.classList.add('sheet-out');
    setTimeout(() => t.click(), 240);
    return;
  }
  if (t.hasAttribute('data-back')) { e.preventDefault(); return history.length > 1 ? history.back() : (location.hash = '#/'); }
  if (t.dataset.replace) { location.replace(t.dataset.replace); return; }
  if (t.dataset.go) { location.hash = t.dataset.go; return; }
  if (t.dataset.toast) return toast(t.dataset.toast);

  if (t.dataset.flip !== undefined) {
    const card = t.closest('.flip'), flipped = card.classList.toggle('is-flipped');
    card.querySelectorAll('.face').forEach(f => (f.inert = f.classList.contains('back') !== flipped));  // hidden side can't be focused
    if (card.dataset.card) S.flipped[card.dataset.card] = flipped;
    return;
  }

  if (t.dataset.chip) {
    if (t.dataset.mode === 'single') {
      document.querySelectorAll(`[data-chip="${t.dataset.chip}"]`).forEach(c => c.setAttribute('aria-pressed', c === t));
    } else {
      t.setAttribute('aria-pressed', t.getAttribute('aria-pressed') !== 'true');
    }
    return;
  }
  if (t.dataset.radio) {
    document.querySelectorAll(`[data-radio="${t.dataset.radio}"]`).forEach(c => c.setAttribute('aria-checked', c === t));
    if (t.dataset.radio === 'dates') S.dateIdx = +t.dataset.val;
    if (t.dataset.radio === 'gender') S.gender = t.dataset.val;
    return;
  }
  if (t.getAttribute('role') === 'switch') { t.setAttribute('aria-checked', t.getAttribute('aria-checked') !== 'true'); return; }
});

/* Tapping status-bar area exit pill is a normal link (#/). */
