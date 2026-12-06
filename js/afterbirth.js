/* =========================================================
   After birth · postpartum options walkthrough
   congratulations → setup → stories → home → guides → path → day sheet
   ========================================================= */

const abPage = (inner, tab) => page(inner, tab, 'ab');
const avatar = (l, cls = '') => `<span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#8a8477] text-[13px] font-medium text-white ${cls}">${l}</span>`;
const msgRow = (sub = 'On WhatsApp · 8 am to 8 pm', title = 'Message a midwife') => `
  <button type="button" class="mx-6 mt-5 flex w-[calc(100%-48px)] items-center gap-3 rounded-2xl border border-line bg-raised p-3.5 text-left">
    <span class="flex -space-x-2"><span class="flex size-9 items-center justify-center rounded-full border-2 border-raised bg-[#5b564c] text-[13px] text-white">M</span><span class="flex size-9 items-center justify-center rounded-full border-2 border-raised bg-surface text-[13px]">L</span></span>
    <span class="min-w-0 flex-1"><span class="block text-[15px] font-semibold leading-[1.3]">${title}</span><span class="block text-xs text-ink-2">${sub}</span></span>${ico('fa-chevron-right', 'text-[14px]')}
  </button>`;

/* ---- 1. Congratulations ---- */
const confetti = [[44, 96, 8, 'full'], [175, 88, 6, 'full'], [330, 112, 10, 'full'], [28, 182, 6, 'full'], [137, 210, 5, 'full'], [305, 242, 8, 'full'], [372, 300, 6, 'full'],
                  [101, 150, 12, 'bar'], [255, 155, 12, 'bar'], [352, 195, 12, 'bar'], [60, 255, 12, 'bar']];
route('/ab/start', { bg: 'sun', html: () => `
  <div class="relative flex min-h-dvh flex-col px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[calc(max(16px,env(safe-area-inset-top))+150px)]">
    ${confetti.map(([x, y, s, k]) => k === 'full'
      ? `<span aria-hidden="true" class="absolute rounded-full bg-ink animate-fade" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px"></span>`
      : `<span aria-hidden="true" class="absolute rounded-sm bg-white/50" style="left:${x}px;top:${y}px;width:${s}px;height:6px;transform:rotate(${x % 40 - 20}deg)"></span>`).join('')}
    <div class="mx-auto flex size-[88px] items-center justify-center rounded-full bg-raised text-[34px] animate-pop">${ico('fa-heart')}</div>
    <h1 class="mt-8 text-center text-2xl font-medium tracking-[-0.01em]">Congratulations, Priya!</h1>
    <p class="mx-auto mt-3 max-w-[320px] text-center text-[15px] leading-[1.5]">Welcome, little one. Tell us a little about your baby, so we can show you the right things at the right time.</p>
    <div class="mt-8 grid grid-cols-2 gap-3" role="radiogroup">
      ${[['boy', 'It’s a boy'], ['girl', 'It’s a girl']].map(([v, l]) => `
      <button type="button" role="radio" data-radio="gender" data-val="${v}" aria-checked="${S.gender === v}"
        class="group flex h-[130px] flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-raised text-[15px] font-semibold transition aria-checked:border-ink">
        <span class="flex size-6 items-center justify-center rounded-full border border-line group-aria-checked:border-ink"><span class="dot hidden size-4 rounded-full bg-ink group-aria-checked:block"></span></span>${l}</button>`).join('')}
    </div>
    <div class="mt-auto pt-10">${btnLight('Continue', 'data-go="#/ab/setup"')}${linkBtn('Skip for now', 'data-go="#/ab/setup"').replace('text-ink-2', 'text-ink')}</div>
  </div>` });

/* ---- 2. Setup (3 second countdown) ---- */
route('/ab/setup', {
  html: () => `
  <div class="flex min-h-dvh flex-col items-center px-6 pt-[calc(max(16px,env(safe-area-inset-top))+130px)]">
    <div class="relative size-[152px]">
      <svg viewBox="0 0 152 152" class="size-full -rotate-90"><circle cx="76" cy="76" r="70" fill="none" stroke="#ece4d4" stroke-width="8"/>
        <circle id="ring" cx="76" cy="76" r="70" fill="none" stroke="#1e1c19" stroke-width="8" stroke-linecap="round" stroke-dasharray="440" stroke-dashoffset="0" style="transition:stroke-dashoffset 1s linear"/></svg>
      <div class="absolute inset-0 flex flex-col items-center justify-center"><span id="count" class="text-[34px] font-medium leading-none">3</span><span class="mt-1 text-xs text-ink-3">seconds</span></div>
    </div>
    <h1 class="mt-10 text-center text-2xl font-medium leading-tight tracking-[-0.01em]">Setting up your postnatal care</h1>
    <p class="mt-3 max-w-[330px] text-center text-[15px] leading-[1.45] text-ink-2">We’re moving your plan from pregnancy to recovery. This takes a few seconds.</p>
    <ul class="mt-8 w-full rounded-[20px] border border-line bg-raised p-4">
      ${['Moving your plan to recovery', 'Adding baby care guides for week 1', 'Adding reminders for your 6-week check'].map((t, i) => `
      <li data-step="${i}" class="group flex items-center gap-3 py-2 text-[15px]">
        <span class="step-dot flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-line text-[11px] text-inverse transition-colors duration-300">${ico('fa-check', 'hidden')}</span>
        <span class="step-text text-ink-3 transition-colors duration-300">${t}</span></li>`).join('')}
    </ul>
  </div>`,
  mount() {
    let n = 3;
    const ring = document.getElementById('ring'), count = document.getElementById('count');
    const paint = () => {
      count.textContent = Math.max(n, 0);
      ring.style.strokeDashoffset = 440 * (1 - n / 3);
      document.querySelectorAll('[data-step]').forEach((li, i) => {
        const done = i < 4 - n;
        const dot = li.querySelector('.step-dot');
        dot.classList.toggle('bg-ink', done); dot.classList.toggle('border-ink', done); dot.classList.toggle('animate-pop', done);
        dot.firstElementChild.classList.toggle('hidden', !done);
        li.querySelector('.step-text').classList.toggle('font-semibold', done);
        li.querySelector('.step-text').classList.toggle('text-ink-3', !done);
        li.querySelector('.step-text').classList.toggle('text-ink', done);
      });
    };
    setTimeout(paint, 30);
    const id = setInterval(() => {
      n--; paint();
      if (n <= 0) { clearInterval(id); setTimeout(() => location.replace('#/ab/story/1'), 450); }
    }, 1000);
    return () => clearInterval(id);
  }
});

/* ---- 3. Story screens ---- */
const STORIES = [
  { h: 'Your baby’s here. Now we look after you both.', p: 'One step at a time, with Mandy close by.' },
  { h: 'Every day feels different. You’ll know what’s normal.', p: 'And if something isn’t, Mandy is one message away.' },
  { h: 'We’ll look after you too.', p: 'Mandy and specialists we trust, when you need them.', last: true }
];
STORIES.forEach((s, i) => route(`/ab/story/${i + 1}`, { bg: 'sun', html: () => `
  <div class="relative flex min-h-dvh flex-col px-4 pb-[max(24px,env(safe-area-inset-bottom))] pt-[calc(max(8px,env(safe-area-inset-top))+8px)]">
    <div class="flex gap-1.5">${STORIES.map((_, j) => `<span class="h-[3px] flex-1 overflow-hidden rounded-full bg-white/50"><span class="block h-full bg-ink ${j < i ? 'w-full' : j === i ? 'w-full origin-left animate-fill' : 'w-0'}"></span></span>`).join('')}</div>
    <div class="mt-3 flex items-center gap-2.5"><span class="flex size-8 items-center justify-center rounded-full bg-surface text-[11px] font-medium">BB</span>
      <span><span class="block text-xs font-medium leading-[1.2]">Beloved Bumps</span><span class="block text-[11px] leading-[1.2]">Postnatal companion</span></span></div>
    ${s.last ? '' : `<button type="button" data-replace="#/ab/story/${i + 2}" aria-label="Next" class="absolute inset-0 top-20"></button>`}
    ${i > 0 ? `<button type="button" data-replace="#/ab/story/${i}" aria-label="Previous" class="absolute bottom-24 left-0 top-20 w-1/4"></button>` : ''}
    <div class="pointer-events-none relative mt-[88px] px-3">
      <h1 class="text-[36px] font-medium leading-[1.2] tracking-[-0.015em]">${s.h}</h1>
      <p class="mt-4 text-[15px] leading-[1.45] ${s.last ? 'max-w-[300px]' : ''}">${s.p}</p>
      ${s.last ? `<div class="pointer-events-auto mt-12 flex gap-4">${[['Midwife', 'bg-surface'], ['Lactation', 'bg-[#8b8576]'], ['Physio', 'bg-[#8b8576]'], ['Mood', 'bg-[#8b8576]']].map(([l, c]) =>
        `<span class="flex w-14 flex-col items-center gap-1.5 text-[11px]"><span class="size-14 rounded-full border border-ink/20 ${c}"></span>${l}</span>`).join('')}</div>` : ''}
    </div>
    <div class="relative mt-auto px-1 text-center">${s.last
      ? `<button type="button" data-replace="#/ab/home" class="flex h-14 w-full items-center justify-center rounded-2xl bg-surface text-[15px] font-semibold transition active:scale-[.98]">See your plan</button>`
      : `<p class="pointer-events-none text-[13px] font-semibold">Tap to continue ${ico('fa-arrow-right', 'text-[11px]')}</p>`}</div>
  </div>` }));

/* ---- 4. Home ---- */
/* "For your first days": tall guide cards, 232 × 300 as in the wireframe */
const FIRST_DAYS = [
  { ic: 'fa-user-plus', badge: 'bg-surface', card: 'border border-line bg-raised', t: 'Support person guide to the first 72 hours', a: 'Read more', m: '5-min read' },
  { ic: 'fa-shield-heart', badge: 'bg-rose', card: 'border border-line bg-raised', t: '6 warning signs', a: 'Read more', m: 'For you and Meera' },
  { ic: 'fa-person-breastfeeding', badge: 'bg-olive', card: 'border border-line bg-raised', t: 'A good start to breastfeeding', a: 'Watch', m: '4-min video' },
  { ic: 'fa-car-side', badge: 'bg-surface', card: 'border border-line bg-raised', t: 'Car seat safety', a: 'Read more', m: 'By PramFox' }
];
const guideCard = g => `
  <button type="button" class="flex h-[300px] w-[232px] shrink-0 snap-start flex-col items-start gap-3 rounded-[24px] p-5 text-left shadow-[0_10px_24px_rgba(13,27,42,.1)] transition active:scale-[.98] ${g.card}">
    <span class="flex size-10 items-center justify-center rounded-full ${g.badge} text-[17px]">${ico(g.ic)}</span>
    <span class="mt-auto text-2xl font-medium leading-[1.25] tracking-[-0.01em]">${g.t}</span>
    <span class="flex w-full items-center gap-2"><span class="text-[13px] font-medium leading-[1.3]">${g.a}</span><span class="flex-1 text-right text-xs leading-[1.4] ${g.dark ? '' : 'text-ink-3'}">${g.m}</span></span>
  </button>`;

/* "Your care areas": each area is a basket with its guides tucked in as folders */
const CARE_AREAS = [
  { t: 'Your body', s: 'Bleeding, stitches and after-pains', tag: 'Day 1 · 5 guides', href: '#/ab/body', items: [['fa-heart-pulse', 'bg-olive'], ['fa-shield-heart', 'bg-rose']] },
  { t: 'Your feeding', s: 'First feeds and latch', items: [['fa-heart', 'bg-sky']] },
  { t: 'Your feelings', s: 'Baby blues and rest', tag: '3 new guides', items: [['fa-comments', 'bg-rose'], ['fa-lightbulb', 'bg-sky']] },
  { t: 'Your baby', s: 'Sleep, nappies and bath time', items: [['fa-baby', 'bg-sun']] }
];
/* folder spots inside the basket, from the wireframe: [left, top, width, height, rotate] */
/* Paper folder colours: [back + tab, front flap] */
const FOLDER_TINT = {
  'bg-olive': ['#cdd39f', '#e1e5c6'], 'bg-rose': ['#f0bfdc', '#f8dcec'],
  'bg-sky': ['#c3d2ee', '#dde6f6'], 'bg-sun': ['#f3d97f', '#fbeab0']
};
/* Where folders stand in the basket, kept fully inside it: [left %, top px, rotate deg] */
const FOLDER_SPOTS = { 1: [[27, 12, 3]], 2: [[10, 14, -6], [45, 10, 5]] };
const basket = a => {
  return `
  <button type="button" ${a.href ? `data-go="${a.href}"` : ''} class="basket" aria-label="${a.t}: ${a.s}">
    <span class="basket-art" aria-hidden="true">
      <span class="basket-inside"></span>
      ${a.items.map(([ic, tint], i) => {
        const [l, t, r] = FOLDER_SPOTS[a.items.length][i], [back, flap] = FOLDER_TINT[tint];
        return `<span class="folder" style="left:${l}%;top:${t}px;rotate:${r}deg;--i:${i};--back:${back};--flap:${flap}">
          <span class="folder-paper"><span></span><span></span></span>
          <span class="folder-flap"><span class="flex size-[26px] items-center justify-center rounded-full ${tint} text-[12px]">${ico(ic)}</span></span></span>`;
      }).join('')}
      <span class="basket-rim"></span>
      <span class="basket-body">${'<span></span>'.repeat(6)}</span>
    </span>
    <span class="mt-2.5 flex flex-col items-start gap-1 px-0.5">
      <span class="text-[17px] font-semibold leading-[1.3]">${a.t}</span>
      <span class="text-xs leading-[1.4] text-ink-2">${a.s}</span>
      ${a.tag ? `<span class="mt-1 rounded-full bg-surface px-2 py-[3px] text-xs leading-[1.4] text-ink-2">${a.tag}</span>` : ''}
    </span>
  </button>`;
};
/* Mandy's message: typing dots first, then the message, once per visit to the prototype */
function mountMandy() {
  const typing = document.getElementById('mandy-typing'), msg = document.getElementById('mandy-msg');
  if (!typing || !msg) return;
  S.mandySeen = true;
  const wait = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1600;
  const t = setTimeout(() => {
    typing.classList.add('typing-out');
    msg.classList.remove('invisible'); msg.classList.add('msg-in');
    setTimeout(() => typing.remove(), 250);
  }, wait);
  return () => clearTimeout(t);
}
function mountDays() {
  const row = document.getElementById('days'), dots = [...document.querySelectorAll('#days-pager > span')];
  if (!row) return;
  const step = 232 + 12;
  const paint = () => {
    const i = Math.min(dots.length - 1, Math.round(row.scrollLeft / step));
    dots.forEach((d, j) => { d.classList.toggle('w-[18px]', j === i); d.classList.toggle('bg-ink', j === i); d.classList.toggle('w-1.5', j !== i); d.classList.toggle('bg-surface', j !== i); });
  };
  row.addEventListener('scroll', paint, { passive: true });
  return () => row.removeEventListener('scroll', paint);
}

route('/ab/home', { mount: () => { const a = mountDays(), b = mountMandy(); return () => { a && a(); b && b(); }; }, html: () => abPage(`
  <header class="flex items-start justify-between px-6 ${PT}">
    <div><h1 class="text-2xl font-medium leading-tight tracking-[-0.01em]">Hi Priya</h1><p class="mt-1 text-xs text-ink-2">Tue 23 Mar · Day 1 · still in hospital</p></div>
    <div class="flex gap-2"><button type="button" aria-label="Calendar" class="flex size-10 items-center justify-center rounded-full bg-sun text-[16px]">${ico('fa-calendar-check')}</button>
      <button type="button" aria-label="Notifications" class="flex size-10 items-center justify-center rounded-full bg-sky text-[16px]">${ico('fa-bell')}</button></div>
  </header>
  <div class="mt-6 flex items-start gap-3 px-6">${avatar('M')}
    <div class="relative min-w-0 flex-1">
      ${S.mandySeen ? '' : `<div id="mandy-typing" class="absolute left-0 top-0 flex items-center gap-1 rounded-2xl rounded-tl-md bg-surface px-4 py-3.5" aria-label="Mandy is typing">
        <span class="typing-dot"></span><span class="typing-dot" style="animation-delay:.15s"></span><span class="typing-dot" style="animation-delay:.3s"></span></div>`}
      <div id="mandy-msg" class="rounded-2xl rounded-tl-md bg-surface p-3.5 ${S.mandySeen ? '' : 'invisible'}">
        <p class="text-xs"><span class="font-semibold">Mandy</span> <span class="text-ink-3">Your midwife · 9:12 am</span></p>
        <p class="mt-1.5 text-[15px] leading-[1.45]">Congratulations, Priya! Today is for resting, feeding and getting to know Meera. I’ll visit you once you’re home.</p>
        <button type="button" data-go="#/ab/day1" class="mt-3 rounded-full bg-ink px-4 py-2.5 text-[15px] font-semibold text-inverse transition active:scale-95">Book home visit</button></div></div></div>

  <h2 class="mt-6 px-6 text-[17px] font-semibold leading-[1.3]">For your first days</h2>
  <div id="days" class="no-scrollbar mt-2 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-6 px-6 pb-3.5 pt-1">
    ${FIRST_DAYS.map(guideCard).join('')}
  </div>
  <div id="days-pager" class="flex justify-center gap-1.5">${FIRST_DAYS.map((_, i) => `<span class="h-1.5 rounded-[3px] transition-all duration-300 ${i ? 'w-1.5 bg-surface' : 'w-[18px] bg-ink'}"></span>`).join('')}</div>

  <h2 class="mt-6 text-center text-[17px] font-semibold leading-[1.3]">Your care areas</h2>
  <div class="mt-3 grid grid-cols-2 gap-x-3 gap-y-5 px-6">${CARE_AREAS.map(basket).join('')}</div>
  ${msgRow()}`, 'home') });

/* ---- 5. Your body (guides) ---- */
const ring = (pct, done) => `
  <span class="relative flex size-12 shrink-0 items-center justify-center rounded-full" style="background:conic-gradient(#1f9e8c ${pct}%, #d9d1c0 0)">
    <span class="size-[40px] rounded-full bg-ink"></span>${done ? `<span class="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-mint text-[10px] text-white">${ico('fa-check')}</span>` : ''}</span>`;
route('/ab/body', { html: () => abPage(`
  <header class="flex items-center gap-3 px-6 pb-3 ${PT}">${backBtn('!size-9 !text-[15px]')}<span class="text-[13px] font-medium text-ink-2">Home</span></header>
  <section class="mx-6 rounded-[24px] bg-sun p-5">
    <span class="flex size-10 items-center justify-center rounded-full bg-sky text-[16px]">${ico('fa-heart-pulse')}</span>
    <h1 class="mt-3 text-[28px] font-medium leading-tight tracking-[-0.01em]">Your body</h1>
    <p class="mt-2 text-[15px] leading-[1.45]">What’s common in your first days, and when to message Mandy.</p>
    <div class="mt-4 flex items-center gap-3"><span class="h-1 flex-1 overflow-hidden rounded-full bg-white/50"><span class="block h-full w-1/3 rounded-full bg-mint"></span></span><span class="text-xs">1 done · 2 started</span></div>
  </section>
  <h2 class="mt-6 px-6 text-xl font-semibold leading-tight">Continue</h2><p class="px-6 text-[13px] text-ink-2">Pick up where you left off.</p>
  <div class="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-6">
    ${[['Video · 0:45', 'Getting up safely and your first wee', 'Halfway · 0:22 left', 50, true], ['Slides · 2 min', 'Caring for your stitches', '1 of 4 slides · 2 min left', 25, false]].map(([tag, t, s, p, play]) => `
    <article class="w-[190px] shrink-0 sm:w-[190px]"><div class="relative flex h-[110px] items-center justify-center overflow-hidden rounded-xl bg-sun">
      <span class="absolute left-2 top-2 rounded-full bg-raised px-2.5 py-1 text-xs">${tag}</span>
      ${play ? `<span class="flex size-10 items-center justify-center rounded-full bg-rose text-[13px]">${ico('fa-play', 'ml-0.5')}</span>` : ''}
      <span class="absolute inset-x-0 bottom-0 h-1 bg-white/50"><span class="block h-full bg-mint" style="width:${p}%"></span></span></div>
      <h3 class="mt-2 text-[15px] font-semibold leading-[1.3]">${t}</h3><p class="mt-0.5 text-xs text-mint">${s}</p></article>`).join('')}
  </div>
  <h2 class="mt-6 px-6 text-[17px] font-semibold">All guides for your body</h2>
  <div class="mx-6 mt-3 flex flex-col gap-2">
    ${[['Bleeding and after-pains', 'Read · Done', 100, true], ['Getting up safely and your first wee', 'Video · Halfway, 0:22 left', 50, false], ['Caring for your stitches', 'Slides · 1 of 4 seen', 25, false],
       ['After-pains: what helps', 'Read · 2 min', 0, false], ['When to call your midwife', 'Read · 1 min', 0, false]].map(([t, s, p, d]) => `
    <button type="button" class="flex items-center gap-3 rounded-2xl border border-line bg-raised p-3 text-left transition active:scale-[.99]">
      ${ring(p, d)}<span class="min-w-0 flex-1"><span class="block text-[15px] font-semibold leading-[1.3]">${t}</span><span class="block text-xs ${p > 0 && !d ? 'text-mint' : 'text-ink-2'}">${s}</span></span></button>`).join('')}
  </div>
  ${msgRow('On WhatsApp · 8 am to 8 pm', 'Not sure if it’s normal? Message Mandy')}`, 'home') });

/* ---- 6. First-week path ---- */
const OFF = 141;                                     // path coordinates come from the 402 × 2010 design frame
const NODES = [
  { id: 'birth', cx: 290, y: 202, ic: 'fa-baby', state: 'done', day: 'Birth · Mon 22 Mar', title: 'Meera’s here' },
  { id: 'd1', cx: 112, y: 398, ic: 'fa-hospital', state: 'today', day: 'Today · Day 1', title: 'Your first 24 hours', sub: 'In hospital · rest and first feeds' },
  { id: 'd2', cx: 290, y: 594, ic: 'fa-house', state: 'next', day: 'Day 2 · Wed 24 Mar', title: 'Going home', sub: 'Tell us when you’re home' },
  { id: 'd3', cx: 112, y: 790, ic: 'fa-user-doctor', state: 'next', day: 'Day 3 · Thu 25 Mar', title: 'Mandy’s first home visit', sub: '10 am · at home' },
  { id: 'd4', cx: 290, y: 986, ic: 'fa-glass-water', state: 'next', day: 'Day 4 · Fri 26 Mar', title: 'Your milk comes in', sub: 'Feeding guide · 4 min' },
  { id: 'd5', cx: 112, y: 1182, ic: 'fa-hand-holding-heart', state: 'next', day: 'Day 5 · Sat 27 Mar', title: 'Is feeding working?', sub: 'Laura’s lactation visit' },
  { id: 'd6', cx: 290, y: 1378, ic: 'fa-heart-crack', state: 'next', day: 'Day 6 · Sun 28 Mar', title: 'Teary? That’s common', sub: 'Baby blues guide' },
  { id: 'd7', cx: 112, y: 1574, ic: 'fa-star', state: 'next', day: 'Day 7 · Mon 29 Mar', title: 'One week together', sub: 'Your day 7 check-in' }
];
function pathSvg() {
  const R = 28; let segs = '';
  NODES.slice(0, -1).forEach((a, i) => {
    const b = NODES[i + 1], y1 = a.y + 112 - OFF - 6, y2 = b.y - OFF + 6, m = (y1 + y2) / 2, dir = b.cx < a.cx ? -1 : 1;
    const d = `M${a.cx} ${y1} V${m - R} Q${a.cx} ${m} ${a.cx + dir * R} ${m} H${b.cx - dir * R} Q${b.cx} ${m} ${b.cx} ${m + R} V${y2}`;
    segs += `<path d="${d}" fill="none" stroke="${i === 0 ? '#8a8477' : '#e8dfcc'}" stroke-width="26" stroke-linecap="round"/>`;
  });
  return `<svg class="absolute inset-0" width="402" height="1900" viewBox="0 0 402 1900" aria-hidden="true">${segs}</svg>`;
}
function pathNode(n) {
  const top = n.y - OFF, left = n.cx - 56, right = n.cx > 201;
  const done = n.state === 'done', today = n.state === 'today';
  const ringCol = done ? 'bg-[#8a8477]' : 'bg-[#e8dfcc]';
  const labelBox = right ? 'left-6 w-[190px] text-right items-end' : 'left-[186px] w-[190px] text-left items-start';
  const dim = n.state === 'next';
  return `
  <div class="absolute" style="top:${top}px;left:${left}px;width:112px;height:112px">
    ${today ? `<svg viewBox="0 0 112 112" class="absolute inset-0 -rotate-90"><circle cx="56" cy="56" r="50" fill="none" stroke="#ece4d4" stroke-width="12"/><circle cx="56" cy="56" r="50" fill="none" stroke="#1e1c19" stroke-width="12" stroke-linecap="round" stroke-dasharray="314" stroke-dashoffset="210"/></svg>`
           : `<span class="absolute inset-0 rounded-full ${ringCol}"></span>`}
    <span class="absolute inset-3 flex items-center justify-center rounded-full bg-raised text-[28px] ${dim ? 'text-ink-3' : ''}">${ico(n.ic)}</span>
    ${done ? `<span class="absolute right-0 top-1 flex size-7 items-center justify-center rounded-full bg-ink text-[12px] text-inverse">${ico('fa-check')}</span>` : ''}
  </div>
  <div class="absolute flex flex-col gap-0.5 ${labelBox}" style="top:${top + 20}px">
    <span class="text-xs ${today ? 'text-ink-2' : 'text-ink-3'}">${n.day}</span>
    <span class="text-[17px] font-semibold leading-[1.3] ${dim ? 'text-ink-2' : ''}">${n.title}</span>
    ${n.sub ? `<span class="text-xs ${today ? 'text-ink-2' : 'text-ink-3'}">${n.sub}</span>` : ''}
    ${today ? `<button type="button" data-go="#/ab/day1" class="mt-2 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-inverse transition active:scale-95">Open</button>` : ''}
  </div>
  ${today ? `<span class="absolute rounded-full bg-surface px-3 py-1.5 text-xs" style="top:${top + 112}px;left:${n.cx - 49}px">You are here</span>` : ''}`;
}
const pathPage = () => `
  <div class="min-h-dvh pb-[160px]">
    <header class="bg-raised px-6 pb-3 ${PT}"><h1 class="text-2xl font-medium leading-tight tracking-[-0.01em]">Meera · 1 day old</h1><p class="mt-0.5 text-[13px] text-ink-3">Your first week together</p></header>
    <div class="relative mx-auto h-[1740px] w-[402px] max-w-full overflow-hidden">${pathSvg()}${NODES.map(pathNode).join('')}
      <span class="absolute left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-line bg-raised px-4 py-2 text-[13px]" style="top:${1778 - OFF}px">Week 2 onwards ${ico('fa-chevron-down', 'text-[11px]')}</span></div>
  </div>
  <div class="pointer-events-none fixed inset-x-0 bottom-0 z-10 mx-auto h-[130px] max-w-[430px] bg-gradient-to-t from-page from-60% to-transparent"></div>
  ${tabBar('journey', 'ab')}`;
route('/ab/path', { html: pathPage });

/* ---- 7. Day 1 sheet over the path ---- */
/* Day 1 care areas: same baskets as Home, with the guides for day 1 */
const DAY1_AREAS = [
  { t: 'Your body', s: 'Bleeding, after-pains, your first wee and more', tag: '4 guides', href: '#/ab/body', items: [['fa-heart-pulse', 'bg-olive'], ['fa-shield-heart', 'bg-rose']] },
  { t: 'Your feeding', s: 'First feeds, however you feed', tag: '2 guides', items: [['fa-heart', 'bg-sky']] },
  { t: 'Your mind', s: 'Big feelings in the first 72 hours', tag: '1 guide', items: [['fa-comments', 'bg-rose']] },
  { t: 'Your baby', s: 'Her first nappies, how she sleeps and keeping her warm', tag: '3 guides', items: [['fa-baby', 'bg-sun'], ['fa-moon', 'bg-sky']] }
];
route('/ab/day1', { keepScroll: true, html: () => {
  const c = S.checklist, n = Object.values(c).filter(Boolean).length;
  const item = (key, t, s, btn) => `
    <div class="flex items-start gap-3 p-3.5 ${c[key] ? 'bg-surface' : ''}">
      <button type="button" data-do="check:${key}" aria-label="Toggle ${t}" aria-pressed="${c[key]}" class="group mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-line bg-raised text-[11px] text-white transition active:scale-90 aria-pressed:border-ink aria-pressed:bg-[#8a8477]"><i class="fa-solid fa-check hidden group-aria-pressed:inline"></i></button>
      <div class="min-w-0"><p class="text-[15px] font-semibold leading-[1.3] ${c[key] ? 'text-ink-3' : ''}">${t}</p><p class="text-xs text-ink-2 ${c[key] ? 'text-ink-3' : ''}">${s}</p>${btn && !c[key] ? btn : ''}</div></div>`;
  return pathPage() + `
  <div class="fixed inset-y-0 left-1/2 z-30 w-full max-w-[430px] -translate-x-1/2">
    <button type="button" data-back aria-label="Close" class="absolute inset-0 animate-scrim bg-ink/55"></button>
    <section role="dialog" aria-modal="true" class="absolute inset-x-0 bottom-0 top-[70px] animate-sheet overflow-y-auto rounded-t-[28px] bg-page px-6 pb-12 pt-3 shadow-card">
      <div class="mx-auto mb-4 h-1 w-10 rounded-full bg-line"></div>
      <div class="flex items-center gap-3">
        <span class="relative flex size-12 shrink-0 items-center justify-center rounded-full" style="background:conic-gradient(#1e1c19 ${(n / 3) * 100}%, #e8dfcc 0)"><span class="flex size-[38px] items-center justify-center rounded-full bg-raised text-[15px]">${ico('fa-hospital')}</span></span>
        <div><span class="rounded-full bg-ink px-2.5 py-1 text-[11px] text-inverse">Today · Day 1 · Tue 23 Mar</span><h1 class="mt-1.5 text-2xl font-medium leading-tight tracking-[-0.01em]">Your first 24 hours</h1></div></div>

      <article class="mt-5 rounded-[20px] bg-ink p-4 text-inverse">
        <div class="flex items-center gap-2.5">${avatar('M', '!size-8')}<p class="text-xs"><span class="font-semibold">Mandy</span> · your midwife<br /><span class="text-muted">Today, 8:30 am</span></p></div>
        <p class="mt-3 text-[17px] font-semibold leading-[1.35]">Congratulations, Priya. Today your only jobs are rest and feeds. How are you feeling right now?</p>
        <div class="mt-3 flex flex-wrap gap-2">${['I’m OK', 'Sore', 'Worried about feeding', 'Just tired'].map(l => `
          <button type="button" data-chip="mood" data-mode="single" aria-pressed="false" class="rounded-full border border-white/60 px-3.5 py-2 text-[13px] transition active:scale-95 aria-pressed:bg-raised aria-pressed:text-ink">${l}</button>`).join('')}</div></article>

      <div class="mt-6 flex items-end justify-between"><div><h2 class="text-[17px] font-semibold leading-tight">Today, you could</h2><p class="text-xs text-ink-2">Small things. They fill your ring.</p></div>
        <span class="flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-xs"><span class="size-3.5 rounded-full border-[3px] border-ink"></span>${n} of 3</span></div>
      <div class="mt-3 divide-y divide-line overflow-hidden rounded-[20px] border border-line bg-raised">
        ${item('home', 'Tell us when you’re home', 'So Mandy can book her first visit', `<button type="button" data-do="check:home" class="mt-2 flex items-center gap-2 rounded-full bg-ink px-3.5 py-2 text-[13px] font-semibold text-inverse">${ico('fa-house', 'text-[11px]')} I’m home</button>`)}
        ${item('skin', 'Skin to skin after a feed', 'It helps you both settle')}
        ${item('questions', 'Write 2 questions for your team', 'Ask them before you leave hospital', `<button type="button" data-do="check:questions" class="mt-2 rounded-full bg-surface px-3.5 py-2 text-[13px] font-semibold">Add questions</button>`)}
      </div>

      <h2 class="mt-6 text-[17px] font-semibold">Your care areas</h2><p class="text-xs text-ink-2">What to read on day 1, for each of you</p>
      <div class="mt-3 grid grid-cols-2 gap-x-3 gap-y-5">${DAY1_AREAS.map(basket).join('')}</div>
      <button type="button" class="mt-4 flex w-full items-center gap-3 rounded-2xl border border-line bg-raised p-3.5 text-left">
        <span class="flex -space-x-2"><span class="flex size-9 items-center justify-center rounded-full border-2 border-raised bg-[#5b564c] text-[13px] text-white">M</span><span class="flex size-9 items-center justify-center rounded-full border-2 border-raised bg-surface text-[13px]">L</span></span>
        <span class="min-w-0 flex-1"><span class="block text-[15px] font-semibold leading-[1.3]">Message a midwife</span><span class="block text-xs text-ink-2">On WhatsApp · 8 am to 8 pm</span></span>${ico('fa-chevron-right', 'text-[14px]')}</button>
    </section>
  </div>`;
} });

document.addEventListener('click', e => {
  const b = e.target.closest('[data-do^="check:"]'); if (!b) return;
  const k = b.dataset.do.split(':')[1];
  S.checklist[k] = !S.checklist[k];
  const sc = document.querySelector('[role="dialog"]')?.scrollTop || 0;
  show();
  document.querySelectorAll('.animate-sheet,.animate-scrim').forEach(el => el.classList.remove('animate-sheet', 'animate-scrim'));
  const d = document.querySelector('[role="dialog"]'); if (d) d.scrollTop = sc;
  // Only the box just ticked gets the little pop
  if (S.checklist[k]) document.querySelector(`button[aria-pressed][data-do="check:${k}"]`)?.classList.add('animate-pop');
});
