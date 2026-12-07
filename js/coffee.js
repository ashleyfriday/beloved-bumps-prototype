/* =========================================================
   Coffee mornings (from "Coffee morning" in Learn more)
   ========================================================= */
const COFFEE_STEPS = [
  ['bg-sun', 'Check in &amp; weigh your baby', 'We’ll weigh your baby and check in on how things are going — feeding, sleep, settling, anything on your mind.'],
  ['bg-sky', 'Talk to our midwives', 'Ask the questions you’ve been putting off. Our midwives and IBCLC are there for open Q&amp;A — not a rushed five-minute appointment.'],
  ['bg-rose', 'Connect with other parents', 'The floor mats come out, the babies explore, and the parents talk. Many of our closest parent friendships started here.'],
  ['bg-olive', 'Have an actual coffee', 'Tea and coffee provided. Because you deserve a hot drink that you finish while it’s still hot.']
];

const COFFEE_REASONS = [
  'Feeding questions — latch, supply, pumping, introducing a bottle',
  'Weight checks and growth concerns',
  'Sleep and settling — what’s normal, what to try',
  'Recovery questions — physical, emotional, or both',
  'Getting out of the house for the first time',
  'Company — and somewhere to be on a Tuesday morning'
];

route('/coffee', { mount: mountTour, html: () => {
  const from = location.hash.split('from=')[1] === 'cc' ? 'Continuity of Care' : 'Antenatal courses';
  return `
  <div class="min-h-dvh pb-[120px]">
  ${topbar(from, { wa: true })}
  <div class="flex flex-col gap-5 px-6 pt-2">
    <section class="flex flex-col gap-2">
      <h1 class="text-[26px] font-medium leading-[1.22] tracking-[-0.26px]">Coffee mornings with the midwives</h1>
      <p class="text-[15px] leading-[1.45]">A free weekly drop-in for new parents, every Tuesday. Part child health clinic, part playdate — and completely free.</p>
    </section>

    <ul class="flex flex-wrap gap-1.5">${[['bg-sun', 'Free to attend'], ['bg-sky', 'Babies 0–8 months'], ['bg-rose', 'Midwives &amp; IBCLC on hand']].map(([tint, t]) => `
      <li class="rounded-full ${tint} px-2.5 py-[5px] text-xs font-medium leading-[1.3]">${t}</li>`).join('')}
    </ul>

    <img src="img/coffee.jpg" alt="Mums and babies on play mats at a coffee morning" class="h-[220px] w-full rounded-[20px] bg-surface object-cover" style="object-position:50% 55%" />

    <div class="flex items-center gap-3 rounded-2xl bg-sky/45 p-3.5">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-raised text-[15px]">${ico('fa-heart')}</span>
      <span class="flex min-w-0 flex-col gap-0.5"><span class="text-[15px] font-semibold leading-[1.35]">Always free. No catch.</span><span class="text-[13px] leading-[1.4] text-ink-2">Open to everyone — no course booking required. Just turn up.</span></span>
    </div>

    <section class="flex flex-col gap-2.5">
      <h2 class="text-xl font-medium leading-[1.25] tracking-[-0.2px]">Not just a coffee morning. A weekly lifeline.</h2>
      ${['Coffee Mornings with the Midwives exists for the days when you have a question you can’t Google, a feeding challenge that keeps coming back, or you just need to be somewhere that isn’t your living room.',
         'We run it every Tuesday morning at our Redhill studio. Bring your baby, bring a friend, and bring your questions — our midwife team is there to answer them in person.',
         'Think of it as a child health clinic with a playdate atmosphere. No appointments, no fees, no clinical waiting room.']
        .map(t => `<p class="text-[14px] leading-[1.5] text-ink-2">${t}</p>`).join('')}
    </section>

    <div class="flex items-center justify-between gap-3">
      <h2 class="text-[17px] font-semibold leading-[1.3]">What happens when you arrive</h2>
      <span class="shrink-0 text-[13px] font-medium text-ink-2">4 steps</span>
    </div>
    <div id="tour-track" class="no-scrollbar relative -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6">
      ${COFFEE_STEPS.map(([tint, t, s], i) => `
      <article class="flex min-h-[226px] w-[250px] shrink-0 snap-start flex-col gap-2 rounded-[22px] border border-line bg-raised p-[18px]">
        <span class="mb-1 flex size-10 items-center justify-center rounded-full ${tint} text-[15px] font-semibold">0${i + 1}</span>
        <h3 class="text-base font-semibold leading-[1.35]">${t}</h3>
        <p class="text-[13px] leading-[1.45] text-ink-2">${s}</p>
      </article>`).join('')}
    </div>
    <div class="flex justify-center gap-1.5" aria-hidden="true">${COFFEE_STEPS.map((_, i) =>
      `<span data-tour-dot class="h-1.5 rounded-full transition-all ${i ? 'w-1.5 bg-line' : 'w-[18px] bg-ink'}"></span>`).join('')}
    </div>

    <section class="flex flex-col gap-3.5 rounded-[24px] bg-ink px-5 py-[22px] text-page">
      <h2 class="text-[22px] font-medium leading-[1.25] tracking-[-0.22px]">You don’t need a reason to come.</h2>
      <p class="text-[13px] leading-[1.5] text-page/75">Coffee Mornings is for any parent in the first months with a new baby. You don’t need to be a Beloved Bumps member, and you don’t need a specific problem to bring.</p>
      <p class="text-[13px] font-semibold leading-[1.5]">That said — some common reasons people come back each week:</p>
      <ul class="flex flex-col gap-3">${COFFEE_REASONS.map(r => `
        <li class="flex gap-3 text-[14px] leading-[1.4]">${ico('fa-check', 'mt-0.5 w-5 shrink-0 text-center text-[15px] text-rose')}<span>${r}</span></li>`).join('')}
      </ul>
    </section>

    <figure class="flex flex-col gap-3.5 rounded-[24px] border border-line bg-raised px-5 py-[22px]">
      <div class="flex items-center justify-between">
        <span class="${tourLabel} text-ink-2">From a parent</span>
        <span class="flex size-9 items-center justify-center rounded-full bg-rose/35 text-[28px] font-medium leading-none text-[#d973a6]" aria-hidden="true">“</span>
      </div>
      <blockquote class="text-lg font-medium leading-[1.45] tracking-[-0.09px]">It was the first time I left the house without feeling panicked. I had a question about feeding and within five minutes I had an answer and a coffee in my hand.</blockquote>
      <figcaption class="flex items-center gap-3 border-t border-line pt-3.5">
        <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-rose text-[17px]">${ico('fa-user')}</span>
        <span class="flex flex-col gap-0.5 leading-[1.35]"><span class="text-[14px] font-semibold">Beloved Bumps parent</span><span class="text-xs text-ink-2">Coffee Mornings regular</span></span>
      </figcaption>
    </figure>

    <section class="flex flex-col gap-3 rounded-[24px] bg-sun p-5">
      <h2 class="text-2xl font-medium leading-[1.25] tracking-[-0.24px]">Come this Tuesday</h2>
      <p class="text-[14px] leading-[1.45]">Registration is preferred so we can staff appropriately — but if you just need to get out of the house, walk-ins are always welcome.</p>
      ${btnLight('Ask us a question first')}
    </section>
  </div>
  </div>
  ${ctaBar(btnDark('Register for a session'))}`;
} });
