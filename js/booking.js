/* =========================================================
   Launcher + Package booking + Antenatal course booking
   + "already booked" view flows
   ========================================================= */

const page = (inner, tab = 'journey', ctx = '') =>
  `<div class="min-h-dvh pb-[130px]">${inner}</div>${tabBar(tab, ctx)}`;

/* ---------- Launcher ---------- */
const LAUNCH = [
  ['My journey', 'Journey Navigator', 'fa-person-pregnant', 'bg-sun', '#/journey'],
  ['Service listing', 'Find a service', 'fa-magnifying-glass', 'bg-sky', '#/listing'],
  ['Care package', 'Continuity of Care', 'fa-shield-heart', 'bg-rose', '#/cc/package'],
  ['Antenatal class', '4-week course', 'fa-book-open', 'bg-olive', '#/an/course'],
  ['My package', 'After booking', 'fa-calendar-check', 'bg-rose', '#/cc/booked'],
  ['After birth', 'Postpartum options', 'fa-baby', 'bg-olive', '#/ab/start']
];
route('/', {
  html: () => `
  <div class="flex min-h-dvh flex-col px-6 pb-8 pt-[calc(max(16px,env(safe-area-inset-top))+42px)]">
    <h1 class="text-center text-2xl font-medium leading-tight tracking-[-0.01em]">Beloved Bumps</h1>
    <p class="text-center text-[15px] leading-[1.45]">User Testing Prototypes</p>
    <nav class="mt-9 flex flex-col gap-3">
      ${LAUNCH.map(([t, m, ic, tint, href]) => `
      <a href="${href}" class="flex h-20 items-center gap-3.5 rounded-2xl bg-surface p-4 transition active:scale-[.985]">
        <span class="flex size-10 shrink-0 items-center justify-center rounded-full ${tint} text-[18px]">${ico(ic)}</span>
        <span class="min-w-0 flex-1"><span class="block text-[15px] font-semibold leading-[1.4]">${t}</span><span class="block text-xs leading-[1.4]">${m}</span></span>
        ${ico('fa-chevron-right', 'text-[14px]')}
      </a>`).join('')}
    </nav>
    <p class="mt-auto pt-10 text-center text-[15px] leading-[1.45]">© Beloved Bumps. All rights reserved</p>
  </div>`
});

/* ---------- Shared bits for service pages ---------- */
const reviewsCard = (title = 'Not sure?', from = 'an') => `
  <button type="button" data-go="#/reviews?from=${from}" class="transition active:scale-[.99] mx-6 mt-4 flex w-[calc(100%-48px)] items-center gap-3 rounded-2xl border border-line bg-raised p-3.5 text-left">
    <span class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sun text-[16px]">${ico('fa-star')}</span>
    <span class="min-w-0 flex-1"><span class="block text-[15px] font-semibold leading-[1.4]">${title}</span><span class="block text-xs leading-[1.4] text-ink-3">Hear from other parents</span></span>
    ${ico('fa-chevron-right', 'text-[13px] text-ink-3')}
  </button>`;

const learnMore = (from = 'an') => `
  <div class="mt-6 flex items-baseline justify-between px-6"><h2 class="text-[17px] font-semibold">Learn more</h2><button type="button" data-go="#/learn" class="text-[13px] text-ink-2 transition active:opacity-60">View more</button></div>
  <div class="mt-3 grid grid-cols-2 gap-2.5 px-6">
    ${[['fa-book-open', 'bg-sky', 'Course tour', `#/tour?from=${from}`], ['fa-comments', 'bg-rose', 'Coffee morning', `#/coffee?from=${from}`]].map(([ic, tint, t, href]) => `
    <button type="button" data-go="${href}" class="flex h-[102px] flex-col justify-between rounded-2xl bg-surface p-3.5 text-left transition active:scale-[.98]">
      <span class="flex size-10 items-center justify-center rounded-full ${tint} text-[16px]">${ico(ic)}</span>
      <span class="text-[15px] font-semibold leading-[1.3]">${t}</span></button>`).join('')}
  </div>`;

/* ---------- Learn more (from the Learn more section on course and package pages) ---------- */
const LEARN = [
  ['fa-comments', 'bg-rose', 'Coffee morning', 'Sat 21 Nov, 10 am'],
  ['fa-envelope', 'bg-sky', 'Course Handbook', 'Free download'],
  ['fa-whatsapp fa-brands', 'bg-olive', 'Parent community', 'WhatsApp group'],
  ['fa-phone', 'bg-sun', 'Talk to a midwife', 'Free 15-min call']
];
route('/learn', { html: () => `
  <div class="flex min-h-dvh flex-col gap-4 px-6 pb-12 ${PT}">
    <header class="flex items-center gap-2.5">${backBtn('!size-9 !text-[15px]')}<span class="min-w-0 flex-1 text-[13px] font-medium leading-[1.3] text-ink-2">Learn more</span></header>
    <button type="button" data-go="#/tour" class="group flex h-[117px] w-full items-center justify-center gap-6 rounded-[24px] bg-ink px-4 text-left transition active:scale-[.98]">
      <span class="flex size-12 shrink-0 items-center justify-center rounded-full bg-raised text-[17px] transition group-active:scale-90">${ico('fa-play', 'ml-0.5')}</span>
      <span class="flex w-[191px] flex-col gap-1 leading-[1.4]"><span class="text-[15px] font-semibold text-inverse">Quick course tour</span><span class="text-xs text-ink-3">4 min</span></span>
    </button>
    <div class="grid grid-cols-2 gap-2.5">
      ${LEARN.map(([ic, tint, t, s], i) => `
      <button type="button" ${t === 'Coffee morning' ? 'data-go="#/coffee"' : ''} class="rise flex flex-col items-start gap-2.5 rounded-2xl bg-surface p-4 text-left transition active:scale-[.98]" style="animation-delay:${.04 + i * .05}s">
        <span class="flex size-10 items-center justify-center rounded-full ${tint} text-[17px]"><i class="${ic.includes('fa-brands') ? ic : 'fa-solid ' + ic}" aria-hidden="true"></i></span>
        <span class="text-[15px] font-semibold leading-[1.4]">${t}</span>
        <span class="text-xs leading-[1.4] text-ink-3">${s}</span>
      </button>`).join('')}
    </div>
  </div>` });

/* ---------- Not sure? · Hear from other parents ---------- */
const STORIES_V = [
  ['bg-rose', 'fa-person-pregnant', 'Mother interview', '4:12', '“I stopped dreading the birth”', 'Mei · first baby'],
  ['bg-sky', 'fa-comments', 'Couple interview', '3:05', '“Dev finally knew how to help”', 'Ananya & Dev · first baby'],
  ['bg-olive', 'fa-baby', 'Mother interview', '5:40', '“Feeding was what I needed most”', 'Sarah · second baby'],
  ['bg-sun', 'fa-user-doctor', 'From our midwives', '2:30', 'What we cover in 4 Saturdays', 'Midwife Joanne']
];
const REVIEWS = [
  { n: 'Meera K.', a: 'M', c: 'bg-rose', who: 'First baby · 34 weeks at the course', when: '2 weeks ago', tags: 'first',
    t: 'I was scared of the birth and didn’t know what to ask. By week two I had a plan and real questions for my doctor. The midwife never made us feel silly.', v: 'March' },
  { n: 'James T.', a: 'J', c: 'bg-sky', who: 'Partner · first baby', when: '1 month ago', tags: 'first partners feeding',
    t: 'I went because my wife asked me to. I left knowing what to actually do in labour, and how to help at 3 am with feeding. Worth every Saturday.', v: 'February' },
  { n: 'Aisha R.', a: 'A', c: 'bg-olive', who: 'Second baby', when: '2 months ago', tags: 'feeding',
    t: 'My first birth was a blur. This time the feeding session alone was worth it. Small group, lots of time for our questions.', v: 'January' }
];
const reviewChip = (key, label, count, on) => `
  <button type="button" data-rfilter="${key}" aria-pressed="${on}" class="flex items-center gap-1.5 rounded-full border border-line bg-raised px-3.5 py-2 text-[13px] leading-none transition active:scale-95 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:font-semibold aria-pressed:text-inverse">
    ${label}${count ? `<span class="text-xs font-normal text-line">${count}</span>` : ''}</button>`;
route('/reviews', { html: () => {
  const from = (location.hash.split('from=')[1] || 'an') === 'cc' ? 'Continuity of Care' : 'Antenatal course';
  return `
  <div class="flex flex-col gap-7 px-6 pb-[max(24px,env(safe-area-inset-bottom))] ${PT}">
    <header class="flex items-center gap-3">${backBtn()}<span class="min-w-0 flex-1 truncate text-[15px] font-semibold text-ink-2">${from}</span></header>

    <section class="flex flex-col gap-2">
      <h1 class="text-2xl font-medium leading-[1.2]">Hear from other parents</h1>
      <p class="text-[15px] leading-[1.45] text-ink-2">Real stories from parents who did the 4-week course. Have a watch, have a read, take your time.</p>
    </section>

    <section class="flex flex-col gap-3.5">
      <div class="flex items-end justify-between gap-3"><h2 class="text-[17px] font-semibold leading-[1.3]">Watch their stories</h2><button type="button" class="text-[13px] font-medium text-ink-2 transition active:opacity-60">See all</button></div>
      <div class="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-6 px-6">
        ${STORIES_V.map(([bg, ic, tag, dur, t, who], i) => `
        <button type="button" class="group flex w-[200px] shrink-0 snap-start flex-col gap-2 text-left">
          <span class="relative flex size-[200px] items-center justify-center overflow-hidden rounded-[20px] ${bg} transition group-active:scale-[.98]">
            <i class="fa-solid ${ic} text-[96px] text-ink/15" aria-hidden="true"></i>
            <span class="absolute flex size-[52px] items-center justify-center rounded-full bg-raised text-[18px] shadow-card transition duration-300 group-hover:scale-105 group-active:scale-90">${ico('fa-play', 'ml-1')}</span>
            <span class="absolute left-3 top-3 rounded-[10px] bg-raised px-2 py-1 text-[11px] font-semibold">${tag}</span>
            <span class="absolute bottom-3 left-3 rounded-[10px] bg-ink/85 px-2 py-1 text-[11px] font-semibold text-inverse">${dur}</span>
          </span>
          <span class="text-[15px] font-semibold leading-[1.3]">${t}</span>
          <span class="text-xs text-[#7a7366]">${who}</span>
        </button>`).join('')}
      </div>
    </section>

    <section class="flex flex-col gap-3.5">
      <div class="flex items-end justify-between gap-3"><h2 class="text-[17px] font-semibold leading-[1.3]">What parents wrote</h2><span class="text-[13px] font-medium text-ink-2">Most recent</span></div>
      <div class="flex flex-wrap gap-2">${reviewChip('all', 'All', '212', true)}${reviewChip('first', 'First baby')}${reviewChip('partners', 'Partners')}${reviewChip('feeding', 'Feeding')}</div>
      ${REVIEWS.map(r => `
      <article data-tags="${r.tags}" class="review flex flex-col gap-3 rounded-2xl border border-line bg-raised p-4">
        <div class="flex items-center gap-3"><span class="flex size-10 shrink-0 items-center justify-center rounded-full ${r.c} text-[15px] font-semibold">${r.a}</span>
          <span class="min-w-0 flex-1"><span class="block text-[15px] font-semibold">${r.n}</span><span class="mt-0.5 block text-xs text-[#7a7366]">${r.who}</span></span></div>
        <div class="flex items-center gap-2"><span class="flex gap-0.5 text-[13px]" aria-label="5 out of 5 stars">${ico('fa-star').repeat(5)}</span><span class="text-xs text-[#7a7366]">${r.when}</span></div>
        <p class="text-[14px] leading-[1.5]">${r.t}</p>
        <p class="flex items-center gap-1.5 text-xs text-[#7a7366]">${ico('fa-circle-check', 'text-[13px] text-[#7d8a3f]')}Verified booking · Took the ${r.v} course</p>
      </article>`).join('')}
      <button type="button" class="flex h-14 w-full items-center justify-center rounded-2xl border-[1.5px] border-line bg-raised text-[17px] font-semibold transition active:scale-[.98]">Read all 32 reviews</button>
    </section>

    <button type="button" class="flex h-[72px] w-full items-center gap-3 rounded-2xl border border-line bg-raised py-3.5 pl-3.5 pr-3 text-left transition active:scale-[.99]">
      <span class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sun text-[20px]">${icb('fa-whatsapp')}</span>
      <span class="min-w-0 flex-1 leading-[1.4]"><span class="block text-[15px] font-semibold">Still not sure?</span><span class="block text-xs text-ink-3">Chat to a midwife on WhatsApp. Free, no pressure.</span></span>
      ${ico('fa-chevron-right', 'text-[13px] text-ink-3')}</button>
  </div>`;
} });
/* Review filters: show matching reviews, softly */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-rfilter]'); if (!b) return;
  const k = b.dataset.rfilter;
  document.querySelectorAll('[data-rfilter]').forEach(c => c.setAttribute('aria-pressed', c === b));
  document.querySelectorAll('.review').forEach(r => {
    const show = k === 'all' || r.dataset.tags.split(' ').includes(k);
    r.hidden = !show;
    if (show) { r.classList.remove('rise'); void r.offsetWidth; r.classList.add('rise'); }
  });
});

/* Yellow service card that can flip to "What's included" */
function flipCard({ eyebrow, title, desc, meta, bottom, cta, ctaAttrs, includes, flipTitle = 'What’s included', video = true }) {
  return `
  <div class="flip mx-6">
    <div class="flip-inner">
      <div class="face flex min-h-[364px] flex-col rounded-[28px] bg-sun p-5">
        <p class="text-[11px] font-semibold uppercase leading-[1.3] tracking-[.04em]">${eyebrow}</p>
        <h1 class="mt-1 text-2xl font-medium leading-tight tracking-[-0.01em]">${title}</h1>
        <p class="mt-2 text-[15px] leading-[1.45]">${desc}</p>
        <p class="mt-auto pt-5 text-xs leading-[1.4]">${meta}</p>
        <hr class="my-3 border-ink/20" />
        ${bottom}
        <div class="mt-4">${btnLight(cta, ctaAttrs)}</div>
        <button type="button" data-flip class="mx-auto mt-4 text-[15px] font-semibold">What’s included</button>
      </div>
      <div class="face back flex min-h-[364px] flex-col rounded-[28px] bg-sun p-5" aria-hidden="false">
        <div class="flex items-start justify-between"><h2 class="text-2xl font-medium leading-tight">${flipTitle}</h2>
          <button type="button" data-flip class="flex items-center gap-1.5 pt-1.5 text-[13px]">${ico('fa-rotate-right', 'text-[11px]')} Flip back</button></div>
        <ul class="mt-4 flex flex-col gap-3">${includes.map(i => `<li class="flex items-start gap-3 text-[15px] leading-[1.4]">${ico('fa-check', 'mt-0.5 text-[17px]')}<span>${i}</span></li>`).join('')}</ul>
        ${video ? `<div class="mt-auto flex items-center gap-4 py-5 pl-3">
          <span class="flex size-12 shrink-0 items-center justify-center rounded-full bg-raised text-[15px]">${ico('fa-play', 'ml-0.5')}</span>
          <span><span class="block text-[15px] font-semibold leading-[1.3]">Why one midwife team</span><span class="block text-xs">Sarah, midwife · 0:45</span></span></div>` : '<div class="mt-auto"></div>'}
        ${btnLight(cta, ctaAttrs)}
      </div>
    </div>
  </div>`;
}
const priceLine = (t = PRICE.continuity) => `<p class="text-2xl font-medium leading-tight">${t}</p>`;

/* ---------- Care package (Continuity of Care) ---------- */
const ccPackagePage = () => page(`
  ${topbar('Packages', { wa: true })}
  ${flipCard({
    eyebrow: 'Package', title: 'Continuity of Care',
    desc: 'The same midwife team for you from pregnancy to your first weeks at home.',
    meta: 'Course, 2 consultations, home visits, WhatsApp support',
    bottom: priceLine(), cta: 'Book now', ctaAttrs: 'data-go="#/cc/pay"',
    includes: ['4-week antenatal course, with Arjun', '2 virtual consultations, 45 min each', 'Midwife and lactation home visits']
  })}
  ${reviewsCard('Not sure?', 'cc')}
  ${learnMore('cc')}`);

const payRows = rows => `<div class="flex flex-col gap-3 rounded-2xl bg-surface p-4">${rows.map(([ic, t]) => `
  <div class="flex items-center gap-3 text-[15px]">${ico(ic, 'w-5 text-center text-[16px]')}<span>${t}</span></div>`).join('')}</div>`;
const paySheet = (title, label, rows, btn, attrs, close, total) => sheet(`
  <h2 class="text-xl font-semibold leading-tight">${title}</h2>
  <p class="mt-3 text-[13px] text-ink-2">${label}</p>
  <div class="mt-2">${payRows(rows)}</div>
  <div class="mt-4 flex items-baseline justify-between border-t border-line pt-3"><span class="text-[13px] font-semibold text-ink-2">Total</span><span class="text-xl font-semibold">${total}</span></div>
  <div class="mt-4">${btnDark(btn, attrs)}</div>
  ${linkBtn('Other ways to pay')}`, close);

route('/cc/package', { html: ccPackagePage });
route('/cc/pay', {
  keepScroll: true,
  html: () => ccPackagePage() + paySheet('Continuity of Care', 'Your package',
    [['fa-user-plus', 'For Priya and Arjun'], ['fa-calendar-days', 'From now until 6 weeks after birth'], ['fa-circle-check', 'Plan each service from your journey']],
    'PayNOW', 'data-replace="#/cc/success"', 'back', PRICE.continuity)
});

function successPage({ title, text, rows, primary, secondary }) {
  return `
  <div class="flex min-h-dvh flex-col px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[calc(max(16px,env(safe-area-inset-top))+60px)]">
    <div class="mx-auto flex size-[72px] items-center justify-center rounded-full bg-ink text-[26px] text-inverse animate-pop">${ico('fa-check')}</div>
    <h1 class="rise mt-6 text-center text-[28px] font-medium leading-tight tracking-[-0.01em]">${title}</h1>
    <p class="rise mx-auto mt-3 max-w-[320px] text-center text-[15px] leading-[1.45] text-ink-2" style="animation-delay:.08s">${text}</p>
    <div class="rise mt-6 flex flex-col gap-5 rounded-[20px] bg-surface p-5" style="animation-delay:.16s">${rows.map(([ic, t, s]) => infoRow(ic, t, s)).join('')}</div>
    <div class="mt-auto flex flex-col gap-3 pt-8">${primary}${secondary}</div>
  </div>`;
}
route('/cc/success', { html: () => successPage({
  title: 'Payment successful',
  text: 'Welcome to Continuity of Care. Your midwife team will message you within 1 working day.',
  rows: [['fa-calendar-days', 'Add your details', '3 quick questions · about 1 minute'],
         ['fa-comments', 'Choose your course dates', '4-week antenatal course · included'],
         ['fa-user-doctor', 'Book your first consultation', '1 of 2 · virtual, 45 min']],
  primary: btnDark('Add your details', 'data-go="#/cc/details"'),
  secondary: btnLight('Back to your journey', 'data-go="#/journey"')
}) });

/* Step header with segmented progress */
function stepHeader(label, step = 0, total = 4) {
  return `
  <header class="px-6 ${PT}">
    <div class="flex items-center gap-3">${backBtn('!size-9 !text-[15px]')}<span class="text-[13px] font-medium text-ink-2">${label}</span></div>
    <div class="mt-3 flex gap-1.5">${Array.from({ length: total }, (_, i) => `<span class="h-1 flex-1 overflow-hidden rounded-full bg-ink/10">${i < step ? `<span class="block h-full rounded-full bg-ink ${i === step - 1 ? 'seg-fill' : ''}"></span>` : ''}</span>`).join('')}</div>
  </header>`;
}
const ctaBar = inner => `
  <div class="fixed inset-x-0 bottom-0 z-10 mx-auto max-w-[430px] bg-gradient-to-t from-page from-70% to-transparent px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-8">${inner}</div>`;
const q = t => `<h2 class="mt-5 mb-2.5 text-[15px] font-semibold leading-[1.35]">${t}</h2>`;
const qs = t => `<h2 class="mt-5 mb-2 text-[13px] font-medium text-ink-2">${t}</h2>`;
const insurer = () => `
  <div class="flex h-14 items-center gap-3 rounded-2xl border border-line bg-raised px-4">${ico('fa-shield-halved', 'text-[16px] text-ink-3')}<input aria-label="Insurer" value="AIA" class="min-w-0 flex-1 bg-transparent text-[15px] outline-none" /></div>`;
const cover = () => chips('cover', ['Delivery only', 'Some support', 'Full journey', 'Not sure', 'No cover'], 'Some support');

route('/cc/details', { html: () => `
  <div class="min-h-dvh pb-32">
    ${stepHeader('Your details', 4, 4)}
    <div class="px-6">
      <h1 class="mt-4 text-2xl font-medium leading-tight">Your details</h1>
      <p class="mt-1.5 text-[15px] leading-[1.45] text-ink-2">You’re in. Just a few things we don’t know yet.</p>
      ${q('Is this your first pregnancy?')}${chips('first', ['Yes', 'No'], 'Yes')}
      ${qs('Who is your insurer?')}${insurer()}
      ${q('What does your maternity cover include?')}${cover()}
    </div>
  </div>${ctaBar(btnDark('Save my details', 'data-replace="#/cc/booked"'))}` });

/* ---------- Already-booked view flow: package ---------- */
route('/cc/booked', { html: () => page(`
  ${topbar('Package', { wa: true })}
  ${flipCard({
    eyebrow: 'Your package · Active', title: 'Continuity of Care',
    desc: 'The same midwife team for you and Arjun, from pregnancy to your first weeks at home.',
    meta: 'Bought 12 Nov · 1 of 6 services planned',
    bottom: startsLine('Sat 19 Dec', 'in 5 wks'), cta: 'View my package', ctaAttrs: 'data-go="#/cc/my"',
    includes: ['4-week antenatal course, with Arjun', '2 virtual consultations, 45 min each', 'Midwife and lactation home visits']
  })}
  ${reviewsCard('Mothers love beloved bumps', 'cc')}
  ${learnMore('cc')}`) });

const segs = (n, done = 0) => `<div class="flex gap-1.5">${Array.from({ length: n }, (_, i) => `<span class="h-1 flex-1 rounded-full ${i < done ? 'bg-ink' : 'bg-ink/15'}"></span>`).join('')}</div>`;
const SLOTS = ['Thu 26 Nov, 10 am', 'Sat 28 Nov, 2 pm'];
const myPackage = () => {
  const consultTile = (n, tint) => {
    const v = S.consult[n];
    return `<button type="button" data-go="#/cc/consult/${n}" class="flex h-[132px] flex-col justify-between rounded-2xl bg-surface p-3.5 text-left transition active:scale-[.98]">
      <span class="flex size-9 items-center justify-center rounded-full ${tint} text-[14px]">${ico(v !== null ? 'fa-check' : 'fa-comments')}</span>
      <span><span class="block text-[15px] font-semibold leading-[1.3]">Consult ${n} of 2</span>
      <span class="mt-1.5 block text-xs ${v !== null ? 'font-medium' : ''}">${v !== null ? 'Booked · ' + SLOTS[v] : 'Book now'}</span></span></button>`;
  };
  const locked = (t, tint) => `<div class="flex h-[98px] flex-col justify-between rounded-2xl bg-surface p-3.5 opacity-60"><span class="flex size-9 items-center justify-center rounded-full ${tint} text-[14px] text-ink-2">${ico('fa-lock')}</span><span><span class="block text-[15px] font-semibold leading-[1.3]">${t}</span><span class="block text-xs">Unlocks after birth</span></span></div>`;
  return page(`
  ${topbar('Course')}
  <div class="px-6">
    <h1 class="text-2xl font-medium leading-tight tracking-[-0.01em]">Continuity of Care</h1>
    <p class="mt-1 text-[15px] text-ink-2">With Laura (midwife) · Redhill studio</p>
    <section class="mt-4 rounded-[24px] bg-sun p-4">
      <p class="text-xs">4-week antenatal course</p>
      <h2 class="mt-2 text-[28px] font-medium leading-tight tracking-[-0.01em]">1 · The birth</h2>
      <p class="mt-1.5 text-[13px] font-semibold">Sat 19 Dec · 9 am · Redhill studio</p>
      <div class="mt-3">${segs(4, 0).replace(/bg-ink\/15/g, 'bg-white/45')}</div>
      <div class="mt-3 flex items-center justify-between"><span class="text-xs">0 of 4 done</span>
        <button type="button" data-go="#/course" class="rounded-xl bg-raised px-4 py-2.5 text-[15px] font-semibold">View course</button></div>
    </section>
    <div class="mt-2 grid grid-cols-2 gap-2">${consultTile(1, 'bg-sun')}${consultTile(2, 'bg-sky')}</div>
    <button type="button" data-go="#/coffee?from=cc" class="mt-2 flex w-full items-center gap-3 rounded-2xl border border-line bg-raised p-3.5 text-left">
      <span class="flex size-9 items-center justify-center rounded-full bg-rose text-[14px]">${ico('fa-heart')}</span>
      <span><span class="block text-[15px] font-semibold leading-[1.3]">Coffee mornings</span><span class="block text-xs text-ink-2">Every week · drop in</span></span></button>
    <div class="mt-2 grid grid-cols-2 gap-2">${locked('Midwife home visit', 'bg-olive')}${locked('Lactation visit', 'bg-sun')}</div>
  </div>`);
};
route('/cc/my', { html: myPackage });
route('/cc/consult/1', { keepScroll: true, html: () => consultSheet(1) });
route('/cc/consult/2', { keepScroll: true, html: () => consultSheet(2) });
function consultSheet(n) {
  const cur = S.consult[n] ?? 0;
  return myPackage() + sheet(`
    <h2 class="text-xl font-semibold leading-tight">Virtual consultation ${n} of 2</h2>
    <p class="mt-3 mb-2 text-[13px] text-ink-2">Choose a time</p>
    <div class="flex flex-col gap-2.5" role="radiogroup">${SLOTS.map((s, i) => radioCard('consult', i, i === cur, s, 'Video call · 45 min · birth planning')).join('')}</div>
    <div class="mt-4 flex items-center justify-between border-t border-line pt-3"><span class="text-[13px] font-semibold text-ink-2">Price</span><span class="text-[17px] font-semibold">Included in your package</span></div>
    <div class="mt-3">${btnDark('Confirm my consultation', `data-do="consult:${n}"`)}</div>`);
}

/* ---------- View course (shared by both booked flows) ---------- */
const classCard = (t, d, tint, ic, tag, active) => `
  <button type="button" ${active ? 'data-go="#/course/session1"' : ''} class="flex h-[190px] flex-col rounded-[20px] ${active ? 'bg-surface' : 'border border-line bg-raised'} p-3.5 text-left transition active:scale-[.98]">
    <span class="flex items-start justify-between"><span class="flex size-10 items-center justify-center rounded-full ${tint} text-[16px]">${ico(ic)}</span>
      <span class="rounded-full bg-raised px-2.5 py-1 text-xs ${active ? '' : 'border border-line'}">${tag}</span></span>
    <span class="mt-auto"><span class="block text-[15px] font-semibold leading-[1.35]">${t}</span><span class="mt-1 block text-xs text-ink-2">${d}</span></span></button>`;
route('/course', { html: () => page(`
  ${topbar('Course')}
  <div class="px-6">
    <h1 class="text-2xl font-medium leading-tight tracking-[-0.01em]">4-week antenatal course</h1>
    <p class="mt-1 text-[15px] text-ink-2">With Laura (midwife) · Redhill studio</p>
    <p class="mt-4 line-clamp-3 text-[15px] leading-[1.45] text-ink-2">Four Saturday sessions for you and your partner, from birth to your first weeks at home. Each session builds on the last, so they open one at a time as the course goes on.</p>
    <button type="button" class="mt-4 flex w-full items-center gap-3 rounded-2xl border border-line bg-raised p-3.5 text-left">
      <span class="flex size-10 items-center justify-center rounded-full bg-sun text-[16px]">${ico('fa-book-open')}</span>
      <span><span class="block text-[15px] font-semibold leading-[1.3]">Before you start</span><span class="block text-xs text-ink-2">Booklet · 24 pages</span></span></button>
    <h2 class="mt-5 mb-3 text-[17px] font-semibold">Classes</h2>
    <div class="grid grid-cols-2 gap-2.5">
      ${classCard('The birth', 'Sat 26 Dec · 9 am', 'bg-sky', 'fa-calendar-days', 'in 3 wks', true)}
      ${classCard('When things change', 'Sat 26 Dec · 9 am', 'bg-rose', 'fa-lock', 'Locked', false)}
      ${classCard('Your newborn', 'Sat 2 Jan · 9 am', 'bg-olive', 'fa-lock', 'Locked', false)}
      ${classCard('Recovery and feeding', 'Sat 9 Jan · 9 am', 'bg-sun', 'fa-lock', 'Locked', false)}
    </div>
  </div>`) });

route('/course/session1', { html: () => `
  <div class="min-h-dvh pb-[130px]">
    ${topbar('Session 1 of 4')}
    <div class="px-6">
      <h1 class="text-2xl font-medium leading-tight tracking-[-0.01em]">The birth</h1>
      <div class="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[15px] font-semibold">
        <span class="flex items-center gap-1.5">${ico('fa-calendar-days', 'text-[14px]')} Sat 19 Dec</span>
        <span class="flex items-center gap-1.5">${ico('fa-clock', 'text-[14px]')} 9 am</span>
        <span class="flex items-center gap-1.5">${ico('fa-location-dot', 'text-[14px]')} Redhill studio</span></div>
      <p class="mt-3 line-clamp-3 text-[15px] leading-[1.45] text-ink-2">Laura walks you and your partner through labour, from the first signs to meeting your baby. You’ll learn how to tell labour has started, when to go to hospital and how to cope.</p>
      <h2 class="mt-5 mb-2.5 text-[17px] font-semibold">Before class</h2>
      <button type="button" class="flex w-full items-center gap-3 rounded-2xl border border-line bg-raised p-3.5 text-left transition active:scale-[.99]">
        <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface text-[16px]">${ico('fa-calendar-check')}</span>
        <span class="min-w-0 flex-1"><span class="block text-[15px] font-semibold leading-[1.3]">Watch the birth video</span><span class="block text-xs text-ink-2">12 min · before Sat 19 Dec</span></span>${ico('fa-chevron-right', 'text-[15px]')}</button>
      <div class="mt-2.5 flex w-full items-center gap-3 rounded-2xl border border-line bg-raised p-3.5 opacity-80">
        <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-sun text-[16px]">${ico('fa-calendar-days')}</span>
        <span><span class="block text-[15px] leading-[1.3]">Pack for class</span><span class="block text-xs text-ink-2">Water bottle, cushion, your partner</span></span></div>
      <h2 class="mt-6 mb-3 text-[17px] font-semibold">Covered in class</h2>
      <ul class="flex flex-col gap-3">${['The stages of labour', 'When to go to hospital', 'Breathing, positions and pain relief'].map(t => `<li class="flex items-center gap-3 text-[15px]">${ico('fa-check', 'text-[17px]')}${t}</li>`).join('')}</ul>
      <h2 class="mt-6 mb-3 text-[17px] font-semibold">After class</h2>
      <div class="grid grid-cols-2 gap-2.5">${[['Course video', 'bg-sky'], ['Course notes', 'bg-rose']].map(([t, tint]) => `
        <div class="flex h-[132px] flex-col justify-between rounded-2xl border border-line bg-raised p-3.5 opacity-60"><span class="flex size-10 items-center justify-center rounded-full ${tint} text-[16px] text-ink-2">${ico('fa-lock')}</span>
        <span><span class="block text-[15px] font-semibold leading-[1.3]">${t}</span><span class="block text-xs text-ink-2">Unlocks after class</span></span></div>`).join('')}</div>
    </div>
  </div>${tabBar('journey')}` });

/* ---------- Antenatal course booking ---------- */
const DATES = [
  { t: 'Sat 30 Jan to Sat 20 Feb', s: '4 Saturdays, 9 am to 12 pm · weeks 32 to 35', short: '4 Saturdays · 9 am to 12 pm', time: '9 am' },
  { t: 'Sun 31 Jan to Sun 21 Feb', s: '4 Sundays, 2 pm to 5 pm · weeks 32 to 35', short: '4 Sundays · 2 pm to 5 pm', time: '2 pm' }
];
const anCoursePage = () => page(`
  ${topbar('Antenatal course', { wa: true })}
  ${flipCard({
    eyebrow: 'Starts from week 32', title: '4-week antenatal course',
    desc: 'A 4-week course for you and Arjun. Birth, feeding and the first weeks at home.',
    meta: '4 Saturdays · BB Studio',
    bottom: priceLine(PRICE.course4), cta: 'Book now', ctaAttrs: 'data-go="#/an/dates"',
    includes: ['4 sessions with Laura, your midwife', 'Course booklet and class videos', 'Your partner, Arjun, joins free'], video: false
  })}
  ${reviewsCard()}
  ${learnMore()}`);
route('/an/course', { html: anCoursePage });
route('/an/dates', { keepScroll: true, html: () => anCoursePage() + sheet(`
  <h2 class="text-xl font-semibold leading-tight">4-week antenatal course</h2>
  <p class="mt-3 mb-2 text-[13px] text-ink-2">Choose your dates</p>
  <div class="flex flex-col gap-2.5" role="radiogroup">${DATES.map((d, i) => radioCard('dates', i, i === S.dateIdx, d.t, d.s)).join('')}</div>
  <div class="mt-4 flex items-baseline justify-between border-t border-line pt-3"><span class="text-[13px] font-semibold text-ink-2">Total</span><span class="text-xl font-semibold">${PRICE.course4}</span></div>
  <div class="mt-4">${btnDark('Continue', 'data-replace="#/an/pay"')}</div>`) });
route('/an/pay', { keepScroll: true, html: () => anCoursePage() + paySheet('4-week antenatal course', 'Your booking',
  [['fa-calendar-days', `${DATES[S.dateIdx].t} · ${DATES[S.dateIdx].time}`], ['fa-location-dot', 'BB Studio, Redhill'], ['fa-user-plus', 'For Priya and Arjun']],
  'PayNow', 'data-replace="#/an/success"', 'back', PRICE.course4) });
route('/an/success', { html: () => successPage({
  title: 'Payment successful',
  text: 'You’re booked. Now a few questions so your midwife can get ready. It takes about 3 minutes.',
  rows: [['fa-calendar-days', DATES[S.dateIdx].t, DATES[S.dateIdx].short],
         ['fa-location-dot', 'BB Studio, Redhill', 'Bring a cushion and a water bottle'],
         ['fa-user-plus', 'Arjun gets an invite', 'Course details and the class chat']],
  primary: btnDark('Add your details', 'data-go="#/an/step1"'),
  secondary: btnLight('I’ll do this later', 'data-replace="#/an/booked"')
}) });

const step = (n, label, title, intro, body, next, btn = 'Continue') => ({ html: () => `
  <div class="min-h-dvh pb-36">
    ${stepHeader(`Step ${n} of 4 · ${label}`, n, 4)}
    <div class="px-6"><h1 class="mt-4 text-2xl font-medium leading-tight">${title}</h1>${intro ? `<p class="mt-1.5 text-[15px] leading-[1.45] text-ink-2">${intro}</p>` : ''}${body}</div>
  </div>${ctaBar(btnDark(btn, `data-go="${next}"`))}` });

route('/an/step1', step(1, 'Your details', 'Your details', 'You’re booked. Just a few things we don’t know yet.',
  `${qs('Who is your insurer?')}${insurer()}${q('What does your maternity cover include?')}${cover()}`, '#/an/step2'));
route('/an/step2', step(2, 'Your health', 'Your health', 'So your midwife can tailor the course to you.', `
  ${q('Any ongoing health conditions?')}${chips('cond', ['None', 'Diabetes', 'High blood pressure', 'Other'], 'None')}
  ${q('Anything about this pregnancy? Choose all that apply.')}${chips('preg', ['None', 'Fertility treatment', 'Previous loss', 'Over 35', 'Twins or more', 'Gestational diabetes', 'Pre-eclampsia', 'High blood pressure', 'Placenta previa', 'Other'], ['Gestational diabetes'], 'multi')}
  <div class="mt-6 flex items-center justify-between gap-4"><div><p class="text-[15px] font-semibold leading-[1.3]">Planning traditional confinement?</p><p class="text-[13px] text-ink-2">We’ll plan your support around it.</p></div>
    <button type="button" role="switch" aria-checked="true" aria-label="Traditional confinement" class="group relative h-8 w-14 shrink-0 rounded-full bg-line transition aria-checked:bg-ink"><span class="absolute left-1 top-1 size-6 rounded-full bg-raised shadow transition duration-300 ease-[cubic-bezier(.3,1.35,.5,1)] group-aria-checked:translate-x-6"></span></button></div>`, '#/an/step3'));
route('/an/step3', step(3, 'Feeding', 'Feeding your baby', '', `
  ${q('How do you plan to feed your baby?')}${chips('feed', ['Breastfeeding', 'Expressed milk', 'Formula', 'Mixed', 'Not sure yet'], 'Breastfeeding')}
  <div class="mt-4 flex items-start gap-3 rounded-2xl bg-surface p-4 text-[15px] leading-[1.4] text-ink-2">${ico('fa-circle-info', 'mt-0.5 text-[16px]')}<span>Two more questions, because you chose breastfeeding.</span></div>
  ${q('Any conditions that could affect breastfeeding?')}${chips('bfc', ['None', 'Thyroid', 'PCOS', 'Diabetes', 'Other'], 'None')}
  ${q('Any breast surgery, procedures or concerns?')}${chips('bfs', ['None', 'Inverted nipples', 'Breast surgery', 'Past mastitis', 'Other'], 'None')}`, '#/an/step4'));
const freq = ['Not at all', 'Some days', 'Most days', 'Every day', 'Prefer not to say'];
route('/an/step4', step(4, 'How you’re doing', 'How are you doing?', '', `
  ${q('Has anyone in your family been treated for their mental health?')}${chips('mh', ['No', 'Yes, me', 'Yes, family', 'Not sure', 'Prefer not to say'], 'No')}
  ${q('In the past 2 weeks, have you felt down or hopeless?')}${chips('down', freq, 'Not at all')}
  ${q('And nervous, anxious or on edge?')}${chips('edge', freq, 'Some days')}
  <div class="mt-5 flex items-center gap-3 rounded-2xl bg-surface p-4 text-[15px] text-ink-2">${ico('fa-lock', 'text-[15px]')}Only your midwife sees these answers.</div>`, '#/an/booked', 'Send to my midwife'));
/* last step opens a success sheet over the form instead of navigating, so the answers stay as chosen behind it */
routes['/an/step4'].html = (orig => () => orig().replace('data-go="#/an/booked"', 'data-do="sent"'))(routes['/an/step4'].html);
/* every way out replaces history, so Back from "booked" doesn't re-open the form */
const sentSheet = () => sheet(`
  <div class="mx-auto flex size-[72px] items-center justify-center rounded-full bg-ink text-[26px] text-inverse animate-pop">${ico('fa-check')}</div>
  <h2 class="mt-4 text-center text-2xl font-medium leading-tight tracking-[-0.01em]">Your session is booked</h2>
  <p class="mx-auto mt-2 max-w-[300px] text-center text-[15px] leading-[1.45] text-ink-2">The information you shared is saved. Only your midwife sees it.</p>
  <div class="mt-5 rounded-[20px] bg-surface p-4">${infoRow('fa-calendar-days', DATES[S.dateIdx].t, `${DATES[S.dateIdx].short} · BB Studio`)}</div>
  <div class="mt-5">${btnDark('View my course', 'data-replace="#/an/booked"')}</div>`, '#/an/booked').replace('data-go="#/an/booked"', 'data-replace="#/an/booked"');

const startsLine = (date, countdown) => `<div class="flex items-center justify-between gap-3">${priceLine(`Starts ${date}`)}<span class="shrink-0 rounded-full bg-raised px-2.5 py-[5px] text-xs font-semibold leading-[1.3]">${countdown}</span></div>`;
route('/an/booked', { html: () => page(`
  ${topbar('Antenatal courses', { wa: true })}
  ${flipCard({
    eyebrow: 'Your course · Booked', title: '4-week antenatal course',
    desc: 'A 4-week course for you and Arjun. Birth, feeding and the first weeks at home.',
    meta: `${DATES[S.dateIdx].t.replace(' to ', ' to ')} · ${DATES[S.dateIdx].time} · BB Studio`,
    bottom: startsLine(DATES[S.dateIdx].t.split(' to ')[0], 'in 3 wks'), cta: 'View my course', ctaAttrs: 'data-go="#/course"',
    includes: ['4 sessions with Laura, your midwife', 'Course booklet and class videos', 'Your partner, Arjun, joins free'], video: false
  })}
  ${reviewsCard('Mothers love beloved bumps')}
  ${learnMore()}`) });

/* ---------- Stub tabs ---------- */
['home', 'library', 'me'].forEach(id => route(`/stub/${id}`, { html: () => `
  <div class="flex min-h-dvh flex-col items-center justify-center gap-3 px-8 pb-[120px] text-center">
    <h1 class="text-2xl font-medium capitalize">${id}</h1>
    <p class="text-[15px] text-ink-3">Not part of this prototype yet.</p>
    ${btnLight('Back to prototypes', 'data-go="#/"').replace('w-full', 'w-auto px-6')}
  </div>${tabBar(id)}` }));

/* Actions */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-do]'); if (!b) return;
  const [act, arg] = b.dataset.do.split(':');
  if (act === 'sent') screen.insertAdjacentHTML('beforeend', sentSheet());
  if (act === 'consult') {
    const sel = document.querySelector('[data-radio="consult"][aria-checked="true"]');
    S.consult[arg] = sel ? +sel.dataset.val : 0;
    location.replace('#/cc/my');
  }
});
