/* Journey navigator (This week / Future week / Month view) */
(function () {
let active = false;
/* ---------- Data ---------- */
const TODAY_WEEK = 26;
const MIN_WEEK = 25, MAX_WEEK = 27;                    // only these weeks can be opened for now (full range: 1 to 42)
const isOpen = w => w >= MIN_WEEK && w <= MAX_WEEK;
const WEEK26_START = new Date(2026, 10, 9);            // Mon 9 Nov 2026 = start of week 26
const TODAY = new Date(2026, 10, 12);                  // Thu 12 Nov 2026
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const MON_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

// Days that have content (dots in the month view)
const DOTS = new Set(['2026-11-12','2026-11-21','2026-11-23','2026-11-28','2026-12-21']);
const EVENTS = {
  '2026-11': [
    { icon: 'fa-heart-pulse', title: 'Glucose test video', meta: 'Thu 12 · Usually 24–28 weeks', week: 26 },
    { icon: 'fa-comments',    title: 'Coffee mornings',    meta: 'Sat 21 · 10 am · Free to join', week: 27 }
  ],
  '2026-12': [
    { icon: 'fa-book-open',   title: 'Antenatal course: birth class', meta: 'Mon 21 · Session 1', week: 32 }
  ]
};

const NO_CONTENT = new Set([24, 30]);                  // weeks without a dot in the strip

// Tile building blocks: [icon, tint, title, sub]
const T = {
  glucose:  ['fa-heart-pulse',   'bg-sun',      'Glucose test',   '3-min video', false, 'data-toast="Opens video"'],
  courses:  ['fa-calendar-check','bg-sky',      'Courses',        'View all',    false, 'data-go="#/listing"'],
  midwife:  ['fa-whatsapp fa-brands', 'bg-rose', 'Ask a midwife', 'On WhatsApp'],
  resources:['fa-book-open',     'bg-olive',    'Resources',      '2 new',       false, 'data-toast="Opens resources"'],
  labour:   ['fa-book-open',     'bg-sun',      'Labour stages',  '5-min video'],
  booklet:  ['fa-lock',          'bg-sky',      'Course booklet', 'Opens once booked', true],
  kicks:    ['fa-heart-pulse',   'bg-olive',    'Baby’s kicks',   'Read more'],
  read:     ['fa-book-open',     'bg-olive',    'Read more',      '4-min read'],
  video:    ['fa-heart-pulse',   'bg-sun',      'Watch',          '3-min video']
};

// Per-week content. Weeks 26 and 32 come straight from the design; the rest follow the same pattern.
const WEEKS = {
  23: { t: 'Feeling baby move',        s: 'Flutters become kicks around now.',            b: 'Read more',      tiles: [T.read, T.midwife, T.video, T.resources] },
  24: { t: 'Glucose test window opens',s: 'Usually offered between 24 and 28 weeks.',     b: 'Watch the video',tiles: [T.glucose, T.midwife, T.read, T.resources] },
  25: { t: 'Sleep and back comfort',   s: 'Simple positions that help you rest.',         b: 'See tips',       tiles: [T.read, T.midwife, T.video, T.resources] },
  26: { t: 'Book your antenatal course', s: 'Courses start at 32 weeks and usually fill by 28.', b: 'View Course', go: '#/an/course',
        front: { t: 'Time to book your antenatal programme', s: 'Your partner may feel the kicks now. Programmes start at 32 weeks and often fill by 28, so now is a good time to book yours.', b: 'View course' },
        tiles: [T.glucose, T.courses, T.midwife, T.resources] },
  27: { t: 'Plan your hospital tour',  s: 'Many units run tours from now on.',            b: 'Find a tour',    tiles: [T.read, T.courses, T.midwife, T.resources] },
  28: { t: 'Third trimester begins',   s: 'What changes, and what to look out for.',      b: 'Read more',      tiles: [T.read, T.courses, T.midwife, T.resources] },
  29: { t: 'Start your hospital bag',  s: 'A short checklist to work through slowly.',    b: 'See checklist',  tiles: [T.read, T.courses, T.midwife, T.resources] },
  30: { t: 'Think about birth preferences', s: 'Talk it through with your midwife.',      b: 'Start notes',    tiles: [T.read, T.courses, T.midwife, T.resources] },
  31: { t: 'Your antenatal course is close', s: 'Get your questions ready.',              b: 'View course', go: '#/an/course', tiles: [T.labour, T.booklet, T.midwife, T.resources] },
  32: { t: 'Your antenatal course starts', s: 'Session 1: the birth class', b: 'View class',
        tiles: [T.labour, T.booklet, T.midwife, T.kicks] },
  33: { t: 'Session 2: pain relief',   s: 'Options explained, no pressure.',              b: 'View class',     tiles: [T.labour, T.booklet, T.midwife, T.kicks] },
  34: { t: 'Session 3: after the birth', s: 'Feeding, sleep and your first week.',        b: 'View class',     tiles: [T.labour, T.booklet, T.midwife, T.kicks] },
  35: { t: 'Pack and prepare',         s: 'Final bag check and car seat fitting.',        b: 'See checklist',  tiles: [T.read, T.booklet, T.midwife, T.kicks] }
};
function weekContent(n) {
  return WEEKS[n] || { t: `Week ${n}`, s: 'Your cards for this week.', b: 'Read more', tiles: [T.read, T.courses, T.midwife, T.resources] };
}

// Card front photos: week 26 gets the first one, neighbouring weeks cycle through the rest. [file, focal point]
const PHOTOS = [['week-a', '50% 40%'], ['week-b', '55% 50%'], ['week-d', '50% 50%'], ['week-c', '45% 50%']];
const photoFor = n => PHOTOS[(((n - TODAY_WEEK) % PHOTOS.length) + PHOTOS.length) % PHOTOS.length];

/* ---------- Date helpers ---------- */
const pad = n => String(n).padStart(2, '0');
const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
const dayKey = d => `${keyOf(d)}-${pad(d.getDate())}`;
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const weekStart = n => addDays(WEEK26_START, (n - TODAY_WEEK) * 7);
const weekOf = d => TODAY_WEEK + Math.round((addDays(d, -((d.getDay() + 6) % 7)) - WEEK26_START) / 604800000);
function rangeLabel(n) {
  const a = weekStart(n), b = addDays(a, 6);
  const A = `${a.getDate()}`, B = `${b.getDate()} ${MON_SHORT[b.getMonth()]}`;
  return a.getMonth() === b.getMonth() ? `${A}–${B}` : `${A} ${MON_SHORT[a.getMonth()]} – ${B}`;
}
function badgeFor(n) {
  const d = n - TODAY_WEEK;
  if (d === 0) return { text: 'This week', cls: 'bg-ink text-inverse' };
  const txt = d === 1 ? 'Next week' : d === -1 ? 'Last week' : d > 0 ? `In ${d} weeks` : `${-d} weeks ago`;
  return { text: txt, cls: 'bg-surface text-ink-2' };
}

/* ---------- State ---------- */
const state = {
  view: 'journey',      // journey | month
  week: TODAY_WEEK,
  fade: false,          // cross-fade on the next render (for non-adjacent jumps)
  month: new Date(2026, 10, 1)
};

/* ---------- Templates ---------- */
const icon = (cls, extra = '') => `<i class="fa-solid ${cls} ${extra}" aria-hidden="true"></i>`;

function tile([ic, tint, title, sub, locked, attrs = '']) {
  const faIcon = ic.includes('fa-brands') ? ic : `fa-solid ${ic}`;
  return `
    <button type="button" ${attrs} class="flex min-w-0 flex-1 flex-col items-start gap-2 rounded-2xl bg-surface p-3.5 text-left transition active:scale-[.98]">
      <span class="flex size-10 items-center justify-center rounded-full ${tint} text-[18px] text-ink"><i class="${faIcon}" aria-hidden="true"></i></span>
      <span class="text-[15px] font-semibold leading-[1.4]">${title}</span>
      <span class="text-xs leading-[1.4] ${locked ? 'text-ink-3' : 'text-ink'}">${sub}</span>
    </button>`;
}

function hero(n, c) {
  const d = n - TODAY_WEEK;
  if (d === 0) {
    return `
    <section class="flex flex-col gap-2 rounded-[22px] bg-olive-soft p-[18px]">
      <h2 class="text-xl font-semibold leading-[1.3] tracking-[-0.1px]">${c.t}</h2>
      <p class="text-[15px] leading-[1.45]">${c.s}</p>
      <button type="button" ${c.go ? `data-go="${c.go}"` : ''} class="mt-1 flex h-11 w-full items-center justify-center rounded-2xl bg-olive text-[17px] font-semibold transition active:scale-[.98]">${c.b}</button>
    </section>`;
  }
  const [bg, btn] = d < 0 ? ['bg-sky-soft', 'bg-sky'] : ['bg-sun-soft', 'bg-sun'];
  return `
    <section class="flex flex-col gap-1.5 rounded-[18px] ${bg} p-3.5">
      <h2 class="text-[17px] font-semibold leading-[1.3]">${c.t}</h2>
      <p class="text-[13px] font-medium leading-[1.3]">${c.s}</p>
      <button type="button" class="mt-1 flex h-10 w-full items-center justify-center rounded-2xl ${btn} text-[17px] font-semibold transition active:scale-[.98]">${c.b}</button>
    </section>`;
}

/* Week card: photo front by default, flips to the week's details */
function weekCard(n) {
  const on = !!S.flipped[n];
  return `<div class="flip ${on ? 'is-flipped' : ''}" data-card="${n}"><div class="flip-inner">${cardFront(n, on)}${cardBack(n, on)}</div></div>`;
}

const badge = (text, cls) => `<span class="rounded-full px-2.5 py-[5px] text-[11px] font-semibold uppercase leading-[1.3] tracking-[.04em] ${cls}">${text}</span>`;

function cardFront(n, flipped) {
  const c = weekContent(n), f = c.front || c, [file, focus] = photoFor(n);
  return `
  <article class="face front relative flex min-h-[534px] flex-col gap-3 overflow-hidden rounded-[28px] border border-line bg-ink p-[18px] text-inverse shadow-card" ${flipped ? 'inert' : ''}>
    <img src="img/${file}.jpg" alt="" draggable="false" class="pointer-events-none absolute inset-0 size-full object-cover" style="object-position:${focus}" />
    <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(30,28,25,.25)_0%,rgba(30,28,25,0)_30%,rgba(30,28,25,.15)_50%,rgba(30,28,25,.88)_100%)]"></div>
    <header class="relative flex items-center gap-2">
      ${badge(badgeFor(n).text, 'bg-raised text-ink')}
      <span class="text-xs leading-[1.4]">${rangeLabel(n)}</span>
    </header>
    <div class="relative mt-auto flex flex-col gap-1.5 px-1 pt-2">
      <h2 class="text-xl font-semibold leading-[1.3] tracking-[-0.1px]">${f.t}</h2>
      <p class="text-[15px] leading-[1.45]">${f.s}</p>
    </div>
    <div class="relative flex flex-col gap-2">
      ${c.go ? `<button type="button" data-go="${c.go}" class="flex h-11 w-full items-center justify-center rounded-2xl bg-olive text-[17px] font-semibold text-ink transition active:scale-[.98]">${f.b}</button>` : ''}
      <button type="button" data-flip class="flex h-11 w-full items-center justify-center rounded-2xl border-[1.5px] border-white/55 bg-white/[.12] text-[17px] font-semibold transition active:scale-[.98]">Learn about week ${n}</button>
    </div>
  </article>`;
}

function cardBack(n, flipped) {
  const c = weekContent(n), b = badgeFor(n);
  const t = c.tiles;
  return `
  <article class="face back flex flex-col gap-3 overflow-hidden rounded-[28px] border border-line bg-raised p-[18px] shadow-card" ${flipped ? '' : 'inert'}>
    <header class="flex items-center gap-2">
      ${badge(b.text, b.cls)}
      <span class="flex-1 text-xs leading-[1.4] text-ink-3">${rangeLabel(n)}</span>
      <button type="button" data-flip aria-label="Flip back" class="flex size-8 items-center justify-center rounded-full bg-surface text-[14px] transition active:scale-95">${icon('fa-rotate-left')}</button>
    </header>
    ${hero(n, c)}
    <div class="flex flex-1 gap-2">${tile(t[0])}${tile(t[1])}</div>
    <div class="flex flex-1 gap-2">${tile(t[2])}${tile(t[3])}</div>
  </article>`;
}

function weekStrip(n) {
  let out = '';
  for (let w = n - 3; w <= n + 3; w++) {
    if (w < 1 || w > 42) { out += `<div class="w-[47.67px] shrink-0"></div>`; continue; }
    const sel = w === n;
    const dot = !NO_CONTENT.has(w);
    out += `
    <button type="button" data-week="${w}" aria-label="Week ${w}" ${sel ? 'aria-current="true"' : ''} ${isOpen(w) ? '' : 'disabled'}
      class="flex h-11 min-w-11 ${sel ? '' : 'w-[47.67px]'} shrink-0 flex-col items-center gap-1 pt-1 disabled:cursor-default">
      <span class="flex h-8 min-w-8 items-center justify-center rounded-2xl text-[15px] font-semibold leading-[1.4] whitespace-nowrap ${sel ? 'bg-ink px-2.5 text-inverse' : 'px-2 text-ink-3'}">${sel ? 'Wk ' + w : w}</span>
      <span class="size-1 rounded-full ${dot ? (sel ? 'bg-ink' : 'bg-muted') : ''}"></span>
    </button>`;
  }
  return `<nav aria-label="Weeks" class="flex h-11 items-center justify-center overflow-hidden">${out}</nav>`;
}

function journeyView() {
  const n = state.week, away = n !== TODAY_WEEK;
  return `
  <div class="flex min-h-dvh flex-col pb-[120px] pt-[max(16px,env(safe-area-inset-top))]">
    <header class="flex items-center gap-2 px-6 pt-3">
      <h1 class="min-w-0 flex-1 text-2xl font-medium leading-tight tracking-[-0.01em]">${TODAY_WEEK} weeks pregnant</h1>
      <button type="button" id="open-month" aria-label="Open calendar" class="flex size-10 items-center justify-center rounded-full bg-surface text-[17px] transition active:scale-95">
        <span id="cal-icon">${icon(away ? 'fa-calendar-check' : 'fa-calendar-days')}</span>
      </button>
      <button type="button" aria-label="Notifications" class="flex size-10 items-center justify-center rounded-full bg-surface text-[17px] transition active:scale-95">
        ${icon('fa-bell')}
      </button>
    </header>

    <div id="stage" class="relative mx-8 mt-[14px] select-none ${state.fade ? 'animate-fade' : ''}" style="touch-action: pan-y">
      <div id="track" class="relative will-change-transform">
        ${slot('prev', n - 1)}
        <div data-slot="cur" class="relative will-change-transform">${weekCard(n)}${veil(0)}</div>
        ${slot('next', n + 1)}
      </div>
    </div>

    <div id="strip-wrap" class="mt-7 px-6">${weekStrip(n)}</div>
    <div id="chip-wrap" class="mt-3 flex h-[42px] justify-center">${backChip(n)}</div>
  </div>`;
}

/* Neighbour cards are real cards under a "veil" that looks like the blank peek card at rest
   and fades away as you drag, so the swipe reveals the next week continuously. */
function veil(o) {
  return `<div class="veil pointer-events-none absolute inset-0 rounded-[28px] border border-line bg-surface" style="opacity:${o}"></div>`;
}
function slot(kind, w) {
  if (!isOpen(w)) return '';
  const side = kind === 'prev' ? 'right-[calc(100%+20px)]' : 'left-[calc(100%+20px)]';
  return `<div data-slot="${kind}" aria-hidden="true" class="absolute top-0 w-full cursor-pointer overflow-hidden [&>.flip]:pointer-events-none rounded-[28px] will-change-transform ${side}" style="transform:scale(.94)">${weekCard(w)}${veil(1)}</div>`;
}
function backChip(n) {
  return n === TODAY_WEEK ? '' : `<button type="button" id="back-today" class="flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[15px] leading-[1.45] text-inverse transition active:scale-95">
    ${n > TODAY_WEEK ? icon('fa-chevron-left', 'text-[11px]') : ''} Back to week ${TODAY_WEEK} ${n < TODAY_WEEK ? icon('fa-chevron-right', 'text-[11px]') : ''}</button>`;
}

function monthView() {
  const y = state.month.getFullYear(), m = state.month.getMonth();
  const first = new Date(y, m, 1);
  const gridStart = addDays(first, -((first.getDay() + 6) % 7));
  const last = new Date(y, m + 1, 0);
  const rows = Math.ceil(((last - gridStart) / 86400000 + 1) / 7);

  let grid = '';
  for (let r = 0; r < rows; r++) {
    const start = addDays(gridStart, r * 7);
    const wk = weekOf(start), sel = wk === state.week;
    let cells = '';
    for (let i = 0; i < 7; i++) {
      const d = addDays(start, i), inMonth = d.getMonth() === m;
      const isToday = d.getTime() === TODAY.getTime();
      const dot = DOTS.has(dayKey(d));
      const numCls = isToday ? 'bg-white font-semibold text-ink'
        : sel ? 'text-inverse'
        : inMonth ? 'text-ink' : 'text-ink-3';
      cells += `
      <div class="flex min-w-0 flex-1 flex-col items-center gap-[3px]">
        <span class="flex size-[26px] items-center justify-center rounded-[13px] text-[15px] leading-[1.45] ${numCls}">${d.getDate()}</span>
        <span class="size-[5px] rounded-full ${dot ? (sel ? 'bg-white' : 'bg-ink') : ''}"></span>
      </div>`;
    }
    grid += `
    <button type="button" data-week="${wk}" aria-label="Week ${wk}, ${rangeLabel(wk)}" ${isOpen(wk) ? '' : 'disabled'}
      class="flex h-[50px] w-full items-center overflow-hidden rounded-[14px] px-1.5 text-left transition enabled:active:scale-[.99] disabled:cursor-default ${sel ? 'bg-ink' : 'border border-line bg-raised'}">
      <span class="flex h-[30px] w-[34px] shrink-0 items-center text-[13px] font-medium text-ink-3">${wk}</span>
      ${cells}
    </button>`;
  }

  const events = EVENTS[keyOf(state.month)] || [];
  const list = events.length
    ? events.map(e => `
      <button type="button" data-week="${e.week}" ${isOpen(e.week) ? '' : 'disabled'} class="flex w-full items-center gap-3 px-3.5 py-3 text-left disabled:cursor-default">
        ${icon(e.icon, 'w-5 text-center text-[17px]')}
        <span class="flex min-w-0 flex-1 flex-col gap-0.5">
          <span class="text-[15px] leading-[1.45]">${e.title}</span>
          <span class="text-xs leading-[1.4] text-ink-3">${e.meta}</span>
        </span>
        ${isOpen(e.week) ? icon('fa-chevron-right', 'text-[13px]') : ''}
      </button>`).join('')
    : `<p class="px-3.5 py-4 text-[15px] text-ink-3">Nothing planned this month.</p>`;

  const wd = ['M','T','W','T','F','S','S'].map(d =>
    `<span class="flex min-w-0 flex-1 items-center justify-center text-[11px] font-semibold uppercase leading-[1.3] tracking-[.04em] text-ink-3">${d}</span>`).join('');

  return `
  <div class="animate-fade flex min-h-dvh flex-col gap-4 px-6 pb-12 pt-[calc(max(16px,env(safe-area-inset-top))+12px)]">
    <header class="flex items-center gap-2">
      <button type="button" id="month-back" aria-label="Back to journey" class="flex size-10 items-center justify-center rounded-full bg-white text-[17px] transition active:scale-95">${icon('fa-chevron-left')}</button>
      <h1 class="min-w-0 flex-1 text-2xl font-medium leading-tight tracking-[-0.01em]">${MONTHS[m]} ${y}</h1>
      <button type="button" id="prev-month" aria-label="Previous month" class="flex size-9 items-center justify-center rounded-full bg-surface text-[15px] transition active:scale-95">${icon('fa-chevron-left')}</button>
      <button type="button" id="next-month" aria-label="Next month" class="flex size-9 items-center justify-center rounded-full bg-surface text-[15px] transition active:scale-95">${icon('fa-chevron-right')}</button>
    </header>

    <p class="text-[13px] font-medium leading-[1.3] text-ink-2">Tap a week to see its cards. Week numbers on the left.</p>

    <section class="flex flex-col gap-1" aria-label="Month grid">
      <div class="flex h-6 items-center px-1.5">
        <span class="w-[34px] shrink-0 text-xs text-ink-3">Wk</span>${wd}
      </div>
      ${grid}
    </section>

    <h2 class="mt-1 text-[17px] font-semibold leading-[1.3]">This month</h2>
    <div class="-mt-1 overflow-hidden rounded-[18px] border border-line bg-raised px-0.5 py-1">${list}</div>
  </div>`;
}

/* ---------- Render + events ---------- */
const app = document.getElementById('screen');

function html() {
  return (state.view === 'month' ? monthView() : journeyView()) + (state.view === 'month' ? '' : tabBar('journey'));
}
function render() {
  if (!active) return;
  const body = html();
  state.fade = false;
  app.innerHTML = body;
  window.scrollTo(0, 0);
  layoutStage();
}

/* ---------- Week carousel: finger-following drag + eased settle ---------- */
const EASE = 'cubic-bezier(.22,.9,.28,1)';
let W = 0, busy = false, drag = null, dragged = false, nat = {}, raf = 0, pendingX = 0;

const $stage = () => document.getElementById('stage');
const $slot = k => $stage()?.querySelector(`[data-slot="${k}"]`);

/* Neighbours are clipped to the current card's height at rest; remember their natural heights for the settle. */
function layoutStage() {
  const cur = $slot('cur'); if (!cur) return;
  const h = cur.offsetHeight; nat = { cur: h };
  for (const k of ['prev', 'next']) {
    const el = $slot(k); if (!el) continue;
    el.querySelectorAll('button').forEach(b => (b.tabIndex = -1));
    el.style.height = 'auto'; nat[k] = el.offsetHeight; el.style.height = h + 'px';
  }
}

function paint(x, dur = 0) {
  const track = document.getElementById('track'); if (!track) return;
  const p = Math.min(1, Math.abs(x) / W || 0);
  const tf = dur ? `transform ${dur}ms ${EASE}` : 'none';
  const op = dur ? `opacity ${dur}ms ${EASE}` : 'none';
  const enter = x < 0 ? 'next' : 'prev';
  track.style.transition = tf;
  track.style.transform = `translate3d(${x}px,0,0)`;
  const set = (k, scale, veil) => {
    const el = $slot(k); if (!el) return;
    el.style.transition = tf;
    el.style.transform = `scale(${scale})`;
    const v = el.querySelector('.veil'); v.style.transition = op; v.style.opacity = veil;
  };
  set('cur', 1 - 0.06 * p, p);
  set('prev', enter === 'prev' ? 0.94 + 0.06 * p : 0.94, enter === 'prev' ? 1 - p : 1);
  set('next', enter === 'next' ? 0.94 + 0.06 * p : 0.94, enter === 'next' ? 1 - p : 1);
}

function settle(target, fromX = 0, velocity = 1) {
  busy = true;
  const toX = -target * W;
  const dur = Math.round(Math.min(380, Math.max(200, Math.abs(toX - fromX) / Math.max(Math.abs(velocity), 0.9))));
  paint(toX, dur);

  if (target !== 0) {
    const newWeek = state.week + target;
    const kind = target > 0 ? 'next' : 'prev';
    const stage = $stage(), entering = $slot(kind);
    // Ease the stage + entering card to the new card's height so the strip below glides rather than jumps.
    stage.style.height = nat.cur + 'px'; void stage.offsetHeight;
    stage.style.transition = `height ${dur}ms ${EASE}`; stage.style.height = nat[kind] + 'px';
    entering.style.transition += `, height ${dur}ms ${EASE}`; entering.style.height = nat[kind] + 'px';
    // Update the chrome immediately so it feels instant.
    document.getElementById('strip-wrap').innerHTML = weekStrip(newWeek);
    document.getElementById('chip-wrap').innerHTML = backChip(newWeek);
    document.getElementById('cal-icon').innerHTML = icon(newWeek !== TODAY_WEEK ? 'fa-calendar-check' : 'fa-calendar-days');
  }
  setTimeout(() => {
    busy = false;
    if (target !== 0) { state.week += target; state.view = 'journey'; render(); }
  }, dur + 30);
}

function slideBy(d) {
  if (busy || state.view !== 'journey') return;
  const n = state.week + d;
  if (n < MIN_WEEK || n > MAX_WEEK) return;
  W = $stage().offsetWidth + 20;
  settle(d, 0, 1);
}

function goWeek(n) {
  n = Math.max(MIN_WEEK, Math.min(MAX_WEEK, n));
  if (n === state.week || busy) return;
  if (state.view === 'journey' && Math.abs(n - state.week) === 1) return slideBy(n - state.week);
  state.week = n; state.view = 'journey'; state.fade = true;
  render();
}

app.addEventListener('click', e => {
  if (!active) return;
  if (dragged) { dragged = false; e.preventDefault(); e.stopPropagation(); return; }
  if (busy) return;
  const slotEl = e.target.closest('[data-slot]');
  if (slotEl && slotEl.dataset.slot !== 'cur') return slideBy(slotEl.dataset.slot === 'next' ? 1 : -1);

  const t = e.target.closest('button'); if (!t || t.disabled) return;

  if (t.dataset.week) {
    const n = +t.dataset.week;
    if (state.view === 'month') { state.week = n; state.view = 'journey'; state.fade = true; return render(); }
    return goWeek(n);
  }
  switch (t.id) {
    case 'back-today': return goWeek(TODAY_WEEK);
    case 'open-month':
      state.month = new Date(weekStart(state.week).getFullYear(), addDays(weekStart(state.week), 3).getMonth(), 1);
      state.view = 'month'; return render();
    case 'month-back': state.view = 'journey'; return render();
    case 'prev-month': state.month = new Date(state.month.getFullYear(), state.month.getMonth() - 1, 1); return render();
    case 'next-month': state.month = new Date(state.month.getFullYear(), state.month.getMonth() + 1, 1); return render();
  }
});

app.addEventListener('pointerdown', e => {
  if (!active || busy || state.view !== 'journey' || !e.target.closest('#stage')) return;
  dragged = false;
  W = $stage().offsetWidth + 20;
  drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, active: false, x: 0, samples: [] };
});

app.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.active) {
    const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
    if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; }   // vertical scroll wins
    if (Math.abs(dx) < 6) return;
    drag.active = true; drag.x0 = e.clientX;                                         // no jump on activation
    try { $stage().setPointerCapture(e.pointerId); } catch {}
  }
  let x = e.clientX - drag.x0;
  const blocked = (x > 0 && !$slot('prev')) || (x < 0 && !$slot('next'));
  if (blocked) x *= 0.3;                                                              // rubber band at the ends
  x = Math.max(-W, Math.min(W, x));
  drag.x = x;
  const now = performance.now();
  drag.samples.push({ x: e.clientX, t: now });
  while (drag.samples.length > 2 && now - drag.samples[0].t > 100) drag.samples.shift();
  pendingX = x;
  if (!raf) raf = requestAnimationFrame(() => { raf = 0; paint(pendingX); });
});

function endDrag(e, cancelled) {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag; drag = null;
  if (!d.active) return;
  if (raf) { cancelAnimationFrame(raf); raf = 0; }
  dragged = true; setTimeout(() => (dragged = false), 80);
  const first = d.samples[0], last = d.samples[d.samples.length - 1];
  const vx = last && first && last.t > first.t ? (last.x - first.x) / (last.t - first.t) : 0;   // px per ms
  const dir = d.x < 0 ? 1 : -1;
  const hasNext = dir > 0 ? !!$slot('next') : !!$slot('prev');
  const flick = Math.abs(vx) > 0.4 && Math.sign(vx) === Math.sign(d.x);
  const commit = !cancelled && hasNext && (Math.abs(d.x) > W * 0.28 || flick);
  settle(commit ? dir : 0, d.x, vx);
}
app.addEventListener('pointerup', e => endDrag(e, false));
app.addEventListener('pointercancel', e => endDrag(e, true));

/* Arrow keys for desktop */
document.addEventListener('keydown', e => {
  if (!active || state.view !== 'journey') return;
  if (e.key === 'ArrowLeft') slideBy(-1);
  if (e.key === 'ArrowRight') slideBy(1);
});

route('/journey', {
  html,
  mount() { active = true; busy = false; setTimeout(layoutStage, 0); return () => { active = false; }; }
});
})();
