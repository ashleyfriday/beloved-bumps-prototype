/* =========================================================
   Service listing (need-based categorisation)
   ========================================================= */

const pkgMini = (eyebrow, title, desc, href, { w = 'w-[300px]', h = '' } = {}) => `
  <button type="button" ${href ? `data-go="${href}"` : ''} class="flex ${w} ${h} shrink-0 snap-start flex-col rounded-[24px] bg-sun p-4 text-left transition active:scale-[.985]">
    <span class="text-[10px] font-semibold uppercase leading-[1.3] tracking-[.04em]">${eyebrow}</span>
    <span class="mt-1 text-2xl font-medium leading-tight tracking-[-0.01em]">${title}</span>
    <span class="mt-2 text-[13px] leading-[1.4]">${desc}</span>
    <span class="mt-auto"><hr class="my-3 border-ink/20" />
    <span class="flex items-baseline justify-between"><span class="text-[15px] font-semibold">S$ ___</span><span class="text-xs">Save S$ ___</span></span></span>
  </button>`;

const NEEDS = [
  ['Pregnancy and birth prep', '8 courses & classes', 'fa-book-open', 'bg-sun', '#/listing/prep'],
  ['Caring for a newborn', '4 classes & visits', 'fa-baby', 'bg-sky'],
  ['Feeding', '3 visits & a pack', 'fa-heart', 'bg-rose'],
  ['Postnatal Care', '5 visits & packs', 'fa-user-doctor', 'bg-olive'],
  ['Mum and bub', '7 classes & packs', 'fa-calendar-days', 'bg-sun'],
  ['Milestone boosters', '3 options', 'fa-comments', 'bg-sky'],
  ['For your helper', '3 courses & classes', 'fa-user-plus', 'bg-rose'],
  ['Meet other parents', 'Coffee Morning · weekly', 'fa-calendar-check', 'bg-olive']
];

route('/listing', { html: () => page(`
  <h1 class="px-6 text-2xl font-medium leading-tight tracking-[-0.01em] ${PT}">Book a service</h1>
  <label class="mx-6 mt-4 flex h-12 items-center gap-3 rounded-2xl border border-line bg-raised px-4">${ico('fa-magnifying-glass', 'text-[15px] text-ink-3')}
    <input type="search" placeholder="Search classes, visits, packages" class="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-ink-3" /></label>

  <div class="mt-6 flex items-baseline justify-between px-6"><h2 class="text-[17px] font-semibold">Packages</h2><button type="button" class="text-[13px]">See all 7</button></div>
  <div class="no-scrollbar mt-3 flex snap-x snap-mandatory gap-2.5 overflow-x-auto scroll-px-6 px-6 pb-1">
    ${pkgMini('Package · Pregnancy to 6 weeks', 'Continuity of Care', 'One midwife from pregnancy to six weeks after birth.', '#/cc/package', { h: 'h-[190px]' })}
    ${pkgMini('Package · From 32 weeks', 'Preparing for Parenthood', 'Antenatal course, active birth workshop and first aid.', '#/listing/prep', { h: 'h-[190px]' })}
  </div>

  <h2 class="mt-6 px-6 text-[17px] font-semibold">What do you need help with?</h2>
  <div class="mt-3 grid grid-cols-2 gap-2.5 px-6">
    ${NEEDS.map(([t, s, ic, tint, href]) => `
    <button type="button" ${href ? `data-go="${href}"` : ''} class="flex min-h-[112px] flex-col rounded-2xl bg-surface p-3.5 text-left transition active:scale-[.98]">
      <span class="flex size-10 items-center justify-center rounded-full ${tint} text-[16px]">${ico(ic)}</span>
      <span class="mt-3 text-[15px] font-semibold leading-[1.3]">${t}</span><span class="mt-1 text-xs leading-[1.4] text-ink-2">${s}</span></button>`).join('')}
  </div>

  <section class="mx-6 mt-4 rounded-[20px] border border-line bg-raised p-4">
    <div class="flex items-start gap-3"><span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-sun text-[16px]">${ico('fa-comments')}</span>
      <span><span class="block text-[15px] font-semibold leading-[1.3]">Not sure what you need?</span><span class="mt-1 block text-[13px] leading-[1.4] text-ink-2">A free 15-minute call or WhatsApp chat with a midwife.</span></span></div>
    <button type="button" class="mt-3 flex h-12 w-full items-center justify-center rounded-2xl border border-line bg-raised text-[15px] font-semibold transition active:scale-[.98]">Talk to a midwife</button>
  </section>`, 'book') });

const PRODUCTS = [
  ['4-week course', 'From 32 weeks', 'Redhill or East Coast', 'fa-book-open', '#/an/course'],
  ['2-week course', 'From 32 weeks', 'Redhill or East Coast', 'fa-book-open'],
  ['C- section Course', 'Planned C-section', '', 'fa-book-open'],
  ['C-Section class', 'The day and after', '', 'fa-person-pregnant'],
  ['Active Birth Class', 'From 36 weeks', '', 'fa-person-pregnant'],
  ['Private Antenatal class', 'Just the two of you', '', 'fa-person-pregnant']
];
route('/listing/prep', { html: () => page(`
  <header class="flex items-center gap-3 px-6 pb-3 ${PT}">${backBtn()}<span class="text-[13px] font-medium text-ink-2">Book a service</span></header>
  <div class="px-6">
    <h1 class="text-2xl font-medium leading-tight tracking-[-0.01em]">Getting ready for birth</h1>
    <p class="mt-2 text-[15px] leading-[1.45] text-ink-2">Courses and classes to feel ready for labour, birth and the first days. Most start from 32 weeks.</p>
    <h2 class="mt-5 mb-3 text-[17px] font-semibold">Best value</h2>
    ${pkgMini('Package · From 32 weeks', 'Preparing for Parenthood', '4-week Antenatal course, Active Birth workshop and Infant & Child First Aid, for less than booking them apart.', '', { w: 'w-full', h: 'min-h-[190px]' })}
    <div class="mt-5 mb-3 flex items-baseline justify-between"><h2 class="text-[17px] font-semibold">Or book one at a time</h2><span class="text-xs">7</span></div>
    <div class="grid grid-cols-2 gap-2.5">
      ${PRODUCTS.map(([t, a, b, ic, href]) => `
      <button type="button" ${href ? `data-go="${href}"` : ''} class="overflow-hidden rounded-2xl border border-line bg-raised text-left transition active:scale-[.98]">
        <span class="flex h-[96px] items-center justify-center bg-surface text-[22px]">${ico(ic)}</span>
        <span class="block p-3"><span class="block text-[15px] font-semibold leading-[1.3]">${t}</span>
        <span class="mt-1 block text-xs leading-[1.4] text-ink-2">${a}</span>${b ? `<span class="block text-xs leading-[1.4] text-ink-2">${b}</span>` : ''}
        <span class="mt-1 block text-xs font-semibold">From S$ ___</span></span></button>`).join('')}
    </div>
    <button type="button" class="mt-2.5 flex w-full items-center gap-3 rounded-2xl border border-line bg-raised p-3 text-left">
      <span class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sun text-[16px]">${ico('fa-lightbulb')}</span>
      <span class="min-w-0 flex-1"><span class="block text-[15px] font-semibold leading-[1.3]">TENS Hire</span><span class="block text-xs text-ink-2">For labour · pick up from Redhill</span></span>
      <span class="text-xs font-semibold">S$ ___</span>${ico('fa-chevron-right', 'text-[13px] text-ink-3')}</button>
  </div>`, 'book') });
