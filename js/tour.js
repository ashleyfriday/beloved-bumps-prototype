/* =========================================================
   Course tour (from "Course tour" in Learn more)
   ========================================================= */
const TOUR_HIGHLIGHTS = [
  ['fa-clock', 'bg-sun', '10 hours', 'of hands-on teaching'],
  ['fa-lightbulb', 'bg-sky', 'Every session', 'includes interactive activities and hands-on demonstrations'],
  ['fa-user-plus', 'bg-rose', '2 adults per booking', 'Partners included']
];

const TOUR_SESSIONS = [
  { t: 'The Birth Class', c: 'bg-sky',
    learn: ['Signs of labour', 'Stages of labour', 'When to go to hospital', 'Managing contractions', 'Pain relief in Singapore', 'Partner support'],
    act: 'Diaphragmatic breathing on birth balls → guided visualisation anchor · Partner debrief' },
  { t: 'Assisting in Birth', c: 'bg-rose',
    learn: ['Pregnancy red flags', 'Induction of labour', 'Assisted vaginal birth', 'Planned vs emergency CS', 'Other birth outcomes', 'Birth planning', 'Advocacy framework'],
    act: 'Fear mapping · CS walkthrough simulation · Birth wishes &amp; advocacy activity' },
  { t: 'The Baby Class', c: 'bg-olive',
    learn: ['First 24–72 hrs', 'Hospital to home', 'Midwife &amp; Lactation Home Visit support', 'Breastfeeding 101', 'Colostrum harvesting', 'All feeding types'],
    act: 'Baby care stations — nappy, cord care, swaddle, safe sleep, bath · Feeding positions practice (breast, bottle, paced feeding) · Colostrum harvesting demonstration' },
  { t: 'Path into Parenthood', c: 'bg-sun',
    learn: ['Matrescence', 'Mental health &amp; wellbeing', 'Physical recovery', 'Pelvic floor', 'Return to intimacy', 'Building your village', 'Postnatal support in SG'],
    act: 'Matrescence reflection · Mental health and wellbeing discussion · Postnatal plan — couples activity · Social mixer' }
];

const TOUR_ALWAYS = [
  [ico('fa-user-plus'), 'bg-sky', 'Partners as co-participants', 'Every activity is designed for couples. Partners leave with practical skills and a clear role — not just as a support person.'],
  [ico('fa-comments'), 'bg-rose', 'Social time', 'Built into every session. The connections you make in class often become your postnatal support network.'],
  [ico('fa-location-dot'), 'bg-sun', 'Singapore-specific', 'Hospital numbers, local guidelines, SG-specific pain relief options, and what to ask for at your hospital.'],
  [icb('fa-whatsapp'), 'bg-olive', 'WhatsApp access', 'Direct line to our midwife team after the course — for questions that come up between sessions and after birth.']
];

const TOUR_INCLUDED = [
  '1 virtual midwife consultation (optional)',
  'Complimentary midwife home visit (valued at $220)',
  '3 social events (ladies lunch, dad’s night, couples dinner)',
  'WhatsApp support from our midwives',
  'Unlimited coffee mornings with the midwives',
  '$50 off Active Birth Workshop',
  '10% off First Aid for Parents',
  '2 free pre or postnatal fitness class passes at Train with Be.',
  'Oma Yoga trial pack — 3 classes for $45, plus discounted pack pricing after',
  'Course booklet &amp; online resources'
];

const tourLabel = 'text-[11px] font-semibold uppercase leading-[1.3] tracking-[.04em]';

const tourSession = (s, i) => `
  <article class="flex min-h-[470px] w-[296px] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border border-line bg-raised">
    <div class="flex flex-col gap-2.5 ${s.c} p-[18px]">
      <div class="flex items-center justify-between">
        <span class="rounded-full bg-raised px-2.5 py-1 ${tourLabel}">Session ${i + 1}</span>
        <span class="text-xs font-medium">2.5 hrs</span>
      </div>
      <h3 class="text-xl font-medium leading-[1.25] tracking-[-0.2px]">${s.t}</h3>
    </div>
    <div class="flex flex-1 flex-col gap-2 px-[18px] py-4">
      <p class="${tourLabel} text-ink-2">You’ll learn</p>
      <ul class="flex flex-col gap-2">${s.learn.map(l => `
        <li class="flex gap-2.5 text-[14px] leading-[1.4]"><span class="mt-[7px] size-1.5 shrink-0 rounded-full ${s.c}"></span>${l}</li>`).join('')}
      </ul>
    </div>
    <div class="flex flex-col gap-1 bg-surface px-[18px] py-3.5">
      <p class="${tourLabel}">Activities</p>
      <p class="text-[13px] leading-[1.45] text-ink-2">${s.act}</p>
    </div>
  </article>`;

/* Pager dots follow the sessions carousel */
function mountTour() {
  const track = document.getElementById('tour-track');
  const dots = [...document.querySelectorAll('[data-tour-dot]')];
  const sync = () => {
    const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;   // last card can't reach the left edge on wide screens
    const i = atEnd ? dots.length - 1 : Math.round(track.scrollLeft / step);
    dots.forEach((d, j) => {
      d.classList.toggle('w-[18px]', j === i); d.classList.toggle('bg-ink', j === i);
      d.classList.toggle('w-1.5', j !== i); d.classList.toggle('bg-line', j !== i);
    });
  };
  track.addEventListener('scroll', sync, { passive: true });
}

route('/tour', { mount: mountTour, html: () => {
  const from = location.hash.split('from=')[1] === 'cc' ? 'Continuity of Care' : 'Antenatal course';
  return `
  <div class="min-h-dvh pb-[120px]">
  ${topbar(from, { wa: true })}
  <div class="flex flex-col gap-5 px-6 pt-2">
    <section class="flex flex-col gap-2">
      <p class="${tourLabel}">Course tour</p>
      <h1 class="text-[26px] font-medium leading-[1.22] tracking-[-0.26px]">What you’ll cover across the 4-week course</h1>
    </section>

    <ul class="flex flex-col gap-2">${TOUR_HIGHLIGHTS.map(([ic, tint, t, s]) => `
      <li class="flex items-center gap-3.5 rounded-2xl border border-line bg-raised p-3.5">
        <span class="flex size-10 shrink-0 items-center justify-center rounded-full ${tint} text-[17px]">${ico(ic)}</span>
        <span class="flex min-w-0 flex-col gap-0.5"><span class="text-[15px] font-semibold leading-[1.35]">${t}</span><span class="text-[13px] leading-[1.4] text-ink-2">${s}</span></span>
      </li>`).join('')}
    </ul>

    <section class="flex flex-col gap-3">
      <button type="button" aria-label="Play the video course tour, 2 minutes 30" class="group relative h-[200px] w-full overflow-hidden rounded-[20px] bg-surface">
        <img src="img/tour.jpg" alt="" class="absolute inset-0 size-full object-cover" style="object-position:50% 24%" />
        <span class="absolute left-1/2 top-1/2 flex size-[60px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-raised text-[19px] shadow-card transition group-active:scale-90">${ico('fa-play', 'ml-1')}</span>
        <span class="absolute bottom-3 right-3 rounded-full bg-ink/80 px-2 py-[3px] text-xs font-semibold leading-[1.3] text-inverse">2:30</span>
      </button>
      <div class="flex flex-col gap-0.5">
        <h2 class="text-[17px] font-semibold leading-[1.3]">Take the video course tour</h2>
        <p class="text-[13px] leading-[1.4] text-ink-2">See the Redhill studio and what a class looks like, with Laura (midwife).</p>
      </div>
    </section>

    <div class="flex items-center justify-between gap-3">
      <h2 class="text-[17px] font-semibold leading-[1.3]">Session by session</h2>
      <span class="text-[13px] font-medium text-ink-2">4 × 2.5 hrs</span>
    </div>
    <div id="tour-track" class="no-scrollbar relative -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6">
      ${TOUR_SESSIONS.map(tourSession).join('')}
    </div>
    <div class="flex justify-center gap-1.5" aria-hidden="true">${TOUR_SESSIONS.map((_, i) =>
      `<span data-tour-dot class="h-1.5 rounded-full transition-all ${i ? 'w-1.5 bg-line' : 'w-[18px] bg-ink'}"></span>`).join('')}
    </div>

    <section class="flex flex-col gap-4 rounded-[24px] bg-ink px-5 py-[22px] text-page">
      <div class="flex flex-col gap-1">
        <h2 class="text-[22px] font-medium leading-[1.25] tracking-[-0.22px]">In every class, always</h2>
        <p class="text-[13px] leading-[1.4] text-page/70">Regardless of which format you choose</p>
      </div>
      <ul class="flex flex-col divide-y divide-page/15">${TOUR_ALWAYS.map(([ic, tint, t, s]) => `
        <li class="flex gap-3.5 py-4 first:pt-0 last:pb-0">
          <span class="flex size-9 shrink-0 items-center justify-center rounded-full ${tint} text-[16px] text-ink">${ic}</span>
          <span class="flex min-w-0 flex-col gap-1"><span class="text-[15px] font-semibold leading-[1.35]">${t}</span><span class="text-[13px] leading-[1.45] text-page/75">${s}</span></span>
        </li>`).join('')}
      </ul>
    </section>

    <section class="flex flex-col items-start gap-2.5 rounded-[24px] bg-sun p-5">
      <span class="rounded-full bg-raised px-2.5 py-[5px] ${tourLabel}">Most comprehensive</span>
      <h2 class="text-2xl font-medium leading-[1.25] tracking-[-0.24px]">4-Week Course + Postnatal</h2>
      <p class="text-xs leading-[1.4]">4 × 2.5 hrs · Saturdays or Midweek · Redhill</p>
      <p class="text-[15px] leading-[1.45]">Our most interactive offering. Four weekly sessions with hands-on simulations, partner activities, and social time built into every class. Includes three social events and the community that stays with you long after birth.</p>
      <p class="flex items-center gap-2 text-[13px] font-semibold leading-[1.4]">${ico('fa-clock', 'text-[15px]')}Recommended from 28–32 weeks</p>
      <div class="h-px w-full bg-surface"></div>
      <p class="${tourLabel}">Included</p>
      <ul class="flex flex-col gap-2.5">${TOUR_INCLUDED.map(l => `
        <li class="flex gap-2.5 text-[14px] leading-[1.4]">${ico('fa-check', 'mt-0.5 w-[18px] shrink-0 text-center text-[14px]')}<span>${l}</span></li>`).join('')}
      </ul>
    </section>
  </div>
  </div>
  ${ctaBar(btnDark('Book now', 'data-go="#/an/dates"'))}`;
} });
