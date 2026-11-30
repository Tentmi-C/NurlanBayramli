/* ==========================================================================
   Visual layer, part 2: case studies, ideas, experience, leadership, about,
   home and contact. Runs after site.js and visuals.js.
   ========================================================================== */
(function () {
  'use strict';
  const V = window.__vz; if (!V) return;
  const { $, $$, h, seen, stats, card, setRange, afterBanner, prose, modules, reduce, clamp, file, countUp } = V;
  const M = modules;

  /* ---------- small helpers ---------- */
  const afterColumns = node => { const tc = $('.page-content > .two-col'); if (tc) tc.after(node); else prose().appendChild(node); };
  const hideOriginal = el => { if (el) el.classList.add('vz-sr'); };
  const S = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
  const ICON = {
    doc: S('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>'),
    pen: S('<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>'),
    star: S('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
    folder: S('<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>'),
    user: S('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4-6.5 8-6.5s7 2 8 6.5"/>', 'width="22" height="22"'),
    book: S('<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5M9 7h6"/>'),
    calc: S('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M8 16h2M12 16h2"/>'),
    wave: S('<path d="M3 12h2M7 7v10M11 4v16M15 8v8M19 10v4"/>'),
    news: S('<path d="M4 5h13v14H6a2 2 0 01-2-2z"/><path d="M17 9h3v8a2 2 0 01-2 2M7 9h7M7 13h7M7 16h4"/>'),
    code: S('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'),
    chart: S('<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>'),
    net: S('<circle cx="12" cy="12" r="2.6"/><circle cx="5" cy="6" r="1.8"/><circle cx="19" cy="6" r="1.8"/><circle cx="5" cy="18" r="1.8"/><circle cx="19" cy="18" r="1.8"/><path d="M6.4 7.2l3.6 3.4M17.6 7.2L14 10.6M6.4 16.8l3.6-3.4M17.6 16.8L14 13.4"/>', 'width="22" height="22"'),
    check: S('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'),
    briefcase: S('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>')
  };
  const chip = (ic, label, color) => `<div class="vz-chip"><span class="vz-ico" style="color:${color}">${ICON[ic]}</span><span>${label}</span></div>`;
  const dayPos = x => 12 + x / 391 * 76; // Sep 12 2025 = day 0 … Oct 8 2026 = day 391

  /* Proportional timeline on a dark card */
  function timelineCard({ eyebrow, title, sub, items }) {
    const node = card({ eyebrow, title, sub, cls: 'vz-dark', body: `<div class="vz-tl" aria-hidden="true"><div class="vz-tl-line"><i></i></div>${items.map(it => `
      <div class="vz-tl-node ${it.up ? 'up' : 'down'}" style="left:${it.pos}%"><i></i><div class="lab">${it.date}<b>${it.title}</b><small>${it.sub}</small></div></div>`).join('')}</div>` });
    const line = $('.vz-tl-line i', node);
    seen(node, () => { line.style.width = '100%'; line.style.height = '100%'; }, .3);
    return node;
  }


  /* ======================================================================
     IMAGERY FIXES (photos that belong to other projects) and LIVE LINKS
     ====================================================================== */
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg>';
  function fixImagery() {
    // Harvest: these two files show a school-council campaign, not the project.
    $$('a[href*="harvest.html"] img').forEach(i => { i.src = 'assets/images/harvest-cover.svg'; i.alt = 'Illustration of a scale comparing an advertised price with what a farmer keeps'; });
    // Research thumbnail used a slide from a different project.
    $$('a[href*="regime.html"] img').forEach(i => { i.src = 'assets/images/regime-cover.svg'; i.alt = 'Chart illustration: risk forecasts and the hindsight premium'; });
    if (file === 'harvest.html') {
      $$('.image-first-wall').forEach(e => e.remove());
      const img = $('.case-banner img');
      if (img) { img.src = 'assets/images/harvest-cover.svg'; img.alt = 'Illustration of a scale comparing an advertised price with what a farmer keeps'; const fc = $('.case-banner figcaption'); if (fc) fc.textContent = 'Illustration: the advertised price versus what remains'; }
    }
  }
  function linkBar(items) {
    return h(`<div class="vz-links vz-rv">${items.map((it, i) => `<a href="${it[1]}" target="_blank" rel="noopener" class="${i === 0 ? 'primary' : ''}">${it[0]}${ARROW}</a>`).join('')}</div>`);
  }
  function videoCard() {
    const node = card({
      eyebrow: 'On television', title: 'PortfolioLab AI: the TV presentation',
      body: `<div class="vz-video"><button type="button" class="frame" aria-label="Play the PortfolioLab AI television presentation"><img src="https://i.ytimg.com/vi/Vgywex-TbBs/hqdefault.jpg" alt="" loading="lazy"><span class="play"></span></button></div>
        <div class="vz-links" style="margin:1rem 0 0"><a href="https://youtu.be/Vgywex-TbBs?si=k0npIQ1Tm7GsR5uB" target="_blank" rel="noopener">Watch on YouTube${ARROW}</a></div>`
    });
    $('.frame', node).addEventListener('click', () => {
      const w = $('.vz-video', node);
      w.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/Vgywex-TbBs?autoplay=1&rel=0" title="PortfolioLab AI television presentation" allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    });
    return node;
  }
  const LIVE = {
    'unimatch.html': [['Open the UniMatch demo', 'https://unimatch-mvp.onrender.com']],
    'portfolio-lab.html': [['Open PortfolioLab AI', 'https://portfoliolab-navy.vercel.app'], ['Watch the TV presentation', 'https://youtu.be/Vgywex-TbBs?si=k0npIQ1Tm7GsR5uB'], ['Source code', 'https://github.com/MYRADhub/portfoliolab-ai']]
  };
  const LIVE_NOTES = {
    aramizda: [['Open Aramızda', 'https://aramizda-ten.vercel.app/']],
    juhuri: [['Open Juhuri AI', 'https://juhuriai.online']]
  };
  const PHOTOS = {
    library: [['assets/images/national-library-visit.jpg', 'Two students and a library representative holding books about the Azerbaijan National Library', 'At the Azerbaijan National Library, with copies of the library’s book.']],
    juhuri: [
      ['assets/images/juhuri-2.jpg', 'Five students standing in a row in front of an event banner', 'From the Juhuri AI project.'],
      ['assets/images/juhuri-1.jpg', 'A student standing in front of an event banner', 'From the Juhuri AI project.'],
      ['assets/images/juhuri-4.jpg', 'Five students standing in a row in front of an event banner, portrait view', 'From the Juhuri AI project.'],
      ['assets/images/juhuri-3.jpg', 'Five students standing in a row in front of an event banner, full-length portrait view', 'From the Juhuri AI project.']
    ],
    sat: [['assets/images/sat-teaching-1.jpg', 'Two students talking beside a wall sign reading “Think Big”', 'From the SAT grammar project.'], ['assets/images/sat-teaching-2.jpg', 'Students gathered in a school hall, several raising their hands, with a presentation on a screen', 'From the SAT grammar project.']]
  };

  /* ======================================================================
     FROM HARVEST TO PROFIT
     ====================================================================== */
  M['harvest.html'] = function () {
    afterBanner(stats([
      { to: 30, pre: '~', label: 'farmers reached', cls: 's-green' },
      { to: 5, label: 'households in the first pilot', cls: '' },
      { to: 6, label: 'months of monthly follow-up', cls: 's-violet' },
      { text: '1st', label: 'place · Qusar bootcamp 2026', cls: 's-amber' },
      { to: 5000, pre: 'AZN ', label: 'individual prize each', cls: 's-warm' }
    ]));
    const wrap = h('<div class="vz-after"></div>');
    wrap.append(buyerCompare(), toolkit(), harvestTimeline());
    const ex = $('.page-content > .folio-exercise');
    if (ex) ex.before(wrap); else $('.page-content').appendChild(wrap);
  };

  function buyerCompare() {
    const COLORS = { net: '#4f9a82', transport: '#e0745f', pack: '#d9a441', fee: '#8a74d6', spoil: '#cf5b6e', delay: '#7b8aa6' };
    const NAMES = { net: 'You keep', transport: 'Transport', pack: 'Packaging', fee: 'Market fee', spoil: 'Rejected / spoiled', delay: 'Waiting to be paid' };
    const buyers = [
      { key: 'A', name: 'Buyer A', tag: 'Higher advertised price', price: 1.20, transport: .10, pack: .06, fee: .08, rej: 12, days: 30 },
      { key: 'B', name: 'Buyer B', tag: 'Lower advertised price', price: 1.05, transport: .03, pack: .02, fee: 0, rej: 4, days: 7 }
    ];
    const calc = b => { const spoil = b.price * b.rej / 100, delay = b.price * 0.001 * b.days; return { spoil, delay, net: b.price - b.transport - b.pack - b.fee - spoil - delay }; };
    const node = card({
      eyebrow: 'Interactive · the idea behind the toolkit',
      title: 'Which buyer leaves the farmer more?',
      sub: 'A headline price is only the start. Costs and delays take their share. Flip between the two views, then change the assumptions for Buyer A.',
      body: `
      <div style="display:flex;flex-wrap:wrap;gap:.8rem;align-items:center;margin-bottom:1rem">
        <div class="vz-seg" role="group" aria-label="View">
          <button type="button" data-v="ad" aria-pressed="false">What the buyer advertises</button>
          <button type="button" data-v="net" aria-pressed="true">What actually remains</button>
        </div>
      </div>
      <div class="vz-buyers">${buyers.map(b => `
        <div class="vz-buyer" data-b="${b.key}">
          <h4>${b.name}<span class="vz-tag">${b.tag}</span></h4>
          <div class="vz-stack" aria-hidden="true"><i data-k="net"></i><i data-k="transport"></i><i data-k="pack"></i><i data-k="fee"></i><i data-k="spoil"></i><i data-k="delay"></i></div>
          <div class="vz-legend-row">${Object.keys(NAMES).map(k => `<span data-lg="${k}"><em style="background:${COLORS[k]}"></em>${NAMES[k]}</span>`).join('')}</div>
          <div class="vz-keep"><b>0.00</b><small></small></div>
        </div>`).join('')}</div>
      <div class="vz-verdict" aria-live="polite"></div>
      <div class="vz-sliders">
        <div class="vz-range"><label>Buyer A · rejected or spoiled <output data-o="rej">12%</output></label><input type="range" min="0" max="30" value="12" data-s="rej" aria-label="Buyer A rejected or spoiled share"></div>
        <div class="vz-range"><label>Buyer A · days until payment <output data-o="days">30 days</output></label><input type="range" min="0" max="60" value="30" data-s="days" aria-label="Buyer A payment delay in days"></div>
      </div>
      <p class="vz-note"><b>Made-up numbers for illustration</b> (AZN per kg). They show the logic of comparing net proceeds, not real quotations from the project. Waiting is priced at 0.1% of the price per day.</p>`
    });
    const els = $$('.vz-buyer', node), verdict = $('.vz-verdict', node);
    let view = 'net';
    function paint() {
      const res = buyers.map(b => ({ b, ...calc(b) }));
      els.forEach((el, i) => {
        const { b, spoil, delay, net } = res[i];
        const parts = { net, transport: b.transport, pack: b.pack, fee: b.fee, spoil, delay };
        $$('.vz-stack i', el).forEach(seg => {
          const k = seg.dataset.k; seg.style.flexGrow = Math.max(parts[k], 0.0001);
          seg.style.background = view === 'net' ? COLORS[k] : '#8fb0f5';
          seg.style.borderLeftColor = view === 'net' ? '#fff' : '#8fb0f5';
        });
        $('.vz-stack', el).style.width = (b.price / 1.3 * 100) + '%';
        $$('[data-lg]', el).forEach(l => l.style.opacity = view === 'ad' ? 0 : (parts[l.dataset.lg] > 0.0005 ? 1 : .25));
        $('.vz-keep b', el).textContent = (view === 'net' ? net : b.price).toFixed(2);
        $('.vz-keep small', el).textContent = view === 'net' ? `AZN / kg after costs · advertised ${b.price.toFixed(2)}` : 'AZN / kg advertised, before any deductions';
      });
      const a = res[0].net, bb = res[1].net, diff = Math.abs(a - bb);
      els.forEach((el, i) => el.classList.toggle('win', view === 'net' && res[i].net > res[1 - i].net));
      if (view === 'ad') { verdict.classList.remove('alert'); verdict.innerHTML = `On advertised price alone, <b>Buyer A</b> looks better by <b>${(buyers[0].price - buyers[1].price).toFixed(2)} AZN/kg</b>. Now switch to what actually remains.`; }
      else { verdict.classList.toggle('alert', a < bb); verdict.innerHTML = Math.abs(a - bb) < 0.005 ? 'The two buyers leave the farmer about the same.' : `<b>${a > bb ? 'Buyer A' : 'Buyer B'}</b> leaves the farmer <b>${diff.toFixed(2)} AZN/kg</b> more${a > bb ? ' — lower costs and spoilage have won back the gap.' : ', even though the other buyer advertises a higher price.'}`; }
    }
    $$('[data-v]', node).forEach(bn => bn.addEventListener('click', () => { view = bn.dataset.v; $$('[data-v]', node).forEach(o => o.setAttribute('aria-pressed', String(o === bn))); paint(); }));
    $$('input[data-s]', node).forEach(inp => { setRange(inp); inp.addEventListener('input', () => { const k = inp.dataset.s; buyers[0][k] = +inp.value; $(`[data-o=${k}]`, node).textContent = k === 'rej' ? inp.value + '%' : inp.value + ' days'; setRange(inp); paint(); }); });
    paint();
    return node;
  }

  function toolkit() {
    return card({
      eyebrow: 'What the farmers received',
      title: 'A six-part toolkit in Azerbaijani',
      sub: 'Developed with farming households, then tested in workshops and monthly follow-ups. Farid Azizov led development and testing of the ledger, calculator and cash-flow tools.',
      body: `<div class="vz-chip-grid">
        ${chip('book', 'Farm ledger', '#4f9a82')}${chip('calc', 'Excel cost calculator', '#5f86e0')}${chip('chart', 'Seasonal cash-flow template', '#8a74d6')}
        ${chip('check', 'Buyer comparison', '#d9a441')}${chip('pen', 'Worked examples', '#e0745f')}${chip('doc', 'Results &amp; limitations report', '#7b8aa6')}
      </div>`
    });
  }

  function harvestTimeline() {
    return timelineCard({
      eyebrow: 'Recognition and milestones', title: 'From a bootcamp to first place', sub: 'September 2025 to October 2026.',
      items: [
        { pos: dayPos(0), up: true, date: 'Sep 12–13, 2025', title: 'Precision-agriculture bootcamp', sub: 'Shamakhi' },
        { pos: dayPos(24), up: false, date: 'Oct 6, 2025', title: 'Ministry of Agriculture startup meeting', sub: 'Baku' },
        { pos: dayPos(336), up: true, date: 'Aug 14–15, 2026', title: 'First place', sub: 'Qusar bootcamp · AZN 5,000 each' },
        { pos: dayPos(391), up: false, date: 'Oct 8, 2026', title: 'Letter of appraisal', sub: 'Agrarian Innovation Center' }
      ]
    });
  }

  /* ======================================================================
     I TIE MYSELF
     ====================================================================== */
  M['tie-myself.html'] = function () {
    const wrap = h('<div class="vz-after"></div>');
    wrap.append(kelaghayi(), tieProcess());
    afterColumns(wrap);
  };

  function kelaghayi() {
    const buta = (x, y, r, s, fill) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0,-20 C13,-20 20,-8 16,6 C12,19 -4,24 -13,15 C-5,15 -1,9 -3,3 C-5,-5 -9,-13 0,-20Z" fill="${fill}"/><circle cx="2" cy="-3" r="3" fill="#fff" opacity=".85"/></g>`;
    const corners = [[200, 12], [388, 200], [200, 388], [12, 200]], rot = [135, 225, 315, 45], edge = [];
    corners.forEach((c, k) => { const n = corners[(k + 1) % 4]; for (let i = 1; i <= 4; i++) { const t = i / 5, px = c[0] + (n[0] - c[0]) * t, py = c[1] + (n[1] - c[1]) * t; edge.push(buta(200 + (px - 200) * .915, 200 + (py - 200) * .915, rot[k], .5, '#f1c76b')); } });
    const petals = Array.from({ length: 8 }, (_, i) => `<ellipse cx="200" cy="170" rx="9" ry="22" fill="#c9506f" transform="rotate(${i * 45} 200 200)"/>`).join('');
    const hs = [
      { x: 132, y: 128, t: 'Uncut silk', d: 'Specialists stressed keeping the silk’s integrity, so the concept looks for a way to fasten without cutting or altering the fabric.' },
      { x: 282, y: 262, t: 'Natural drape', d: 'The scarf should still fall and fold the way tradition intends, so any fastening has to stay light and smooth.' },
      { x: 200, y: 46, t: 'Discreet fastening', d: 'The idea: a smooth, non-invasive way to secure the scarf, so wearing it does not depend on tying it by hand.' },
      { x: 324, y: 136, t: 'Cultural appearance', d: 'Borders and motifs carry meaning. Adapt how it fastens, not what it represents.' }
    ];
    const node = card({
      eyebrow: 'Concept illustration · tap the numbers',
      title: 'Adapt how it fastens, not what it means',
      sub: 'A stylised kəlağayı, the traditional Azerbaijani silk scarf. Each numbered point marks a design principle the team heard from specialists.',
      body: `<div class="vz-kela">
        <svg class="vz-float" viewBox="0 0 400 400" role="img" aria-label="Stylised illustration of a kəlağayı silk scarf with four numbered design points">
          <defs>
            <linearGradient id="kg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f3e3c8"/></linearGradient>
            <linearGradient id="kg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a73a57"/><stop offset="1" stop-color="#6e2036"/></linearGradient>
            <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
            <filter id="ks" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#6e2036" flood-opacity=".28"/></filter>
          </defs>
          <polygon points="200,12 388,200 200,388 12,200" fill="url(#kg2)" filter="url(#ks)"/>
          <polygon points="200,46 354,200 200,354 46,200" fill="url(#kg1)"/>
          <polygon points="200,56 344,200 200,344 56,200" fill="none" stroke="#d9a441" stroke-width="1.6"/>
          <polygon points="200,28 372,200 200,372 28,200" fill="none" stroke="#f1c76b" stroke-width="1" stroke-dasharray="2 5"/>
          ${edge.join('')}
          ${buta(122, 200, -30, 1.4, '#c9506f')}${buta(278, 200, 150, 1.4, '#c9506f')}${buta(200, 120, 60, 1.15, '#d9a441')}${buta(200, 280, 240, 1.15, '#d9a441')}
          ${petals}<circle cx="200" cy="200" r="11" fill="#d9a441"/><circle cx="200" cy="200" r="5" fill="#fffaf0"/>
          <polygon points="200,12 388,200 200,388 12,200" fill="url(#sheen)" opacity=".5" transform="rotate(-18 200 200)"/>
          ${hs.map((p, i) => `<g class="vz-hot" data-i="${i}" role="button" tabindex="0" aria-label="${p.t}" transform="translate(${p.x} ${p.y})"><circle class="pulse" r="14" fill="#8f2f4a" opacity=".35"/><circle class="dot" r="14"/><text y="4.5">${i + 1}</text></g>`).join('')}
        </svg>
        <div class="vz-hotlist">${hs.map((p, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}"><i>${i + 1}</i><strong>${p.t}</strong><span>${p.d}</span></button>`).join('')}</div>
      </div>
      <div class="vz-tags"><span class="vz-tag is-warm">Not a medical device</span><span class="vz-tag">No clinical claims</span><span class="vz-tag is-blue">Practice on UNESCO list since 2014 · not an endorsement of this project</span></div>`
    });
    const pts = $$('.vz-hot', node), btns = $$('.vz-hotlist button', node);
    const pick = i => { pts.forEach((p, k) => p.classList.toggle('on', k === i)); btns.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); };
    pts.forEach(p => { p.addEventListener('click', () => pick(+p.dataset.i)); p.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(+p.dataset.i); } }); });
    btns.forEach(b => b.addEventListener('click', () => pick(+b.dataset.i)));
    pick(0);
    return node;
  }

  function tieProcess() {
    const steps = [
      ['Challenge', 'A practical problem', 'Women experiencing fatigue, limited movement or skin sensitivity during cancer treatment may find tying a scarf difficult.'],
      ['Textile context', 'Study the material', 'The team studied the silk and the tradition around it: how the kəlağayı is worn and what it represents.'],
      ['Concept', 'A fastening idea', 'A discreet mechanism that supports more independent wear while preserving the scarf’s natural appearance.'],
      ['Prototype', 'Build a physical version', 'A physical prototype made the idea tangible enough to show to specialists.'],
      ['Specialist feedback', 'Listen to experts', 'Feedback stressed uncut silk and natural drape, pointing toward a smooth, non-invasive fastening.'],
      ['User testing', 'Planned next step', 'Voluntary, consent-based testing of independent fastening, comfort, stability, material compatibility, washability and cultural appearance. Not yet done.']
    ];
    const node = card({
      eyebrow: 'Development process', title: 'From a practical challenge to a prototype', sub: 'Select a step. The final step is still ahead.',
      body: `<div class="vz-steps" style="--n:${steps.length}">${steps.map((s, i) => `<button type="button" class="vz-step ${i === 5 ? 'planned' : 'done'}" aria-pressed="${i === 0}" data-i="${i}"><i>${i + 1}</i><span>${s[0]}</span></button>`).join('')}</div>
      <div class="vz-panel" aria-live="polite"></div>
      <div class="vz-tags"><span class="vz-tag is-green">Outreach &amp; collaboration: Nurlan</span><span class="vz-tag is-amber">Further development planned</span></div>`
    });
    const panel = $('.vz-panel', node), bs = $$('.vz-step', node);
    function show(i) { bs.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); const s = steps[i]; panel.innerHTML = `<b>${s[1]}</b><p>${s[2]}</p>`; panel.style.animation = 'none'; void panel.offsetWidth; panel.style.animation = ''; }
    bs.forEach((b, i) => b.addEventListener('click', () => show(i)));
    show(0);
    return node;
  }

  /* ======================================================================
     UNIMATCH
     ====================================================================== */
  M['unimatch.html'] = function () {
    afterBanner(linkBar(LIVE['unimatch.html']));
    const wrap = h('<div class="vz-after"></div>');
    wrap.append(unimatchFlow());
    afterColumns(wrap);
  };

  function unimatchFlow() {
    const arrow = '<div class="arr" aria-hidden="true"><svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 15h22M19 8l7 7-7 7"/></svg></div>';
    const node = card({
      eyebrow: 'Conceptual workflow',
      title: 'AI organizes the evidence. People make the decision.',
      sub: 'How UniMatch is designed to fit into an admissions review.',
      body: `<div class="vz-flow">
        <div class="vz-col" aria-label="Application materials">
          <div class="box">${ICON.doc}Academic records</div><div class="box">${ICON.pen}Essays</div><div class="box">${ICON.star}Extracurricular activities</div><div class="box">${ICON.folder}Supporting materials</div>
        </div>${arrow}
        <div class="vz-ai"><h4>${ICON.net} AI-assisted organization</h4>
          <ol><li>Sort evidence into a consistent structure</li><li>Generate standardized insights</li><li>Keep a transparent review record</li></ol></div>${arrow}
        <div class="vz-human"><h4>${ICON.user} Human reviewer decides</h4>
          <p class="hp">Admissions staff weigh the evidence, add judgment and make the final decision.</p></div>
      </div>
      <div class="vz-toggle-row">
        <button type="button" class="vz-btn" data-toggle>What if AI decided alone?</button>
        <span class="vz-tag is-blue">Tested with university admissions staff</span>
        <span class="vz-tag is-amber">Product in development</span>
      </div>
      <p class="vz-note">Workflow diagram, not a product screenshot. UniMatch is described as a developing product, not an established commercially deployed platform.</p>`
    });
    const human = $('.vz-human', node), hp = $('.hp', node), btn = $('[data-toggle]', node);
    let ai = false;
    btn.addEventListener('click', () => {
      ai = !ai; human.classList.toggle('ai-only', ai);
      hp.textContent = ai ? 'Not the goal. UniMatch is built so AI assists reviewers rather than replacing human judgment.' : 'Admissions staff weigh the evidence, add judgment and make the final decision.';
      btn.textContent = ai ? 'Put the reviewer back' : 'What if AI decided alone?';
    });
    return node;
  }

  /* ======================================================================
     IDEAS
     ====================================================================== */
  M['ideas.html'] = function () {
    const a = $('#digital-archive'), f = $('#historical-fitness'), s = $('#spark');
    if (a) a.prepend(archiveIllus());
    if (f) f.prepend(fitnessIllus());
    if (s) s.append(sparkIllus());
  };

  function archiveIllus() {
    const books = ['#c9506f', '#5f86e0', '#d9a441', '#4f9a82'].map((c, i) => `<rect x="${44 + (i % 2) * 8}" y="${160 - i * 26}" width="${96 - (i % 2) * 8}" height="22" rx="4" fill="${c}"/><rect x="${52 + (i % 2) * 8}" y="${167 - i * 26}" width="28" height="3" rx="1.5" fill="#fff" opacity=".6"/>`).join('');
    return h(`<div class="vz-illus"><svg viewBox="0 0 600 220" role="img" aria-label="Illustration: old books are scanned and become a searchable online collection">
      ${books}
      <path d="M154 120h50" stroke="#9aa6c3" stroke-width="2" stroke-dasharray="4 5" fill="none"/><path d="M200 113l8 7-8 7" stroke="#9aa6c3" stroke-width="2" fill="none" stroke-linecap="round"/>
      <rect x="226" y="56" width="132" height="112" rx="14" fill="#fff" stroke="#c9d3ea" stroke-width="2"/>
      <rect x="262" y="72" width="60" height="80" rx="4" fill="#f6ecda" stroke="#e0cfae"/>
      <path d="M270 90h44M270 102h44M270 114h30M270 126h38" stroke="#b9a37a" stroke-width="3" stroke-linecap="round"/>
      <g class="vz-scan"><rect x="236" y="70" width="112" height="4" rx="2" fill="#5f86e0" opacity=".9"/><rect x="236" y="62" width="112" height="20" fill="#5f86e0" opacity=".12"/></g>
      <path d="M368 120h34" stroke="#9aa6c3" stroke-width="2" stroke-dasharray="4 5" fill="none"/><path d="M398 113l8 7-8 7" stroke="#9aa6c3" stroke-width="2" fill="none" stroke-linecap="round"/>
      <rect x="418" y="40" width="160" height="140" rx="14" fill="#fff" stroke="#c9d3ea" stroke-width="2"/>
      <path d="M418 54a14 14 0 0114-14h132a14 14 0 0114 14v12H418z" fill="#eaf0fc"/><circle cx="436" cy="53" r="4" fill="#e0745f"/><circle cx="450" cy="53" r="4" fill="#d9a441"/><circle cx="464" cy="53" r="4" fill="#4f9a82"/>
      <rect x="432" y="76" width="132" height="18" rx="9" fill="#f1f4fa"/><circle cx="445" cy="85" r="4" fill="none" stroke="#7b8aa6" stroke-width="1.6"/>
      ${[0, 1, 2].map(i => `<rect x="432" y="${104 + i * 24}" width="20" height="18" rx="3" fill="${['#c9506f', '#5f86e0', '#4f9a82'][i]}" opacity=".85"/><rect x="460" y="${106 + i * 24}" width="${96 - i * 14}" height="5" rx="2.5" fill="#cfd6e6"/><rect x="460" y="${115 + i * 24}" width="${60 - i * 6}" height="4" rx="2" fill="#e3e8f2"/>`).join('')}
      <text x="94" y="206" text-anchor="middle" font-size="11" fill="#6b7280" class="mono">REGIONAL BOOKS</text><text x="292" y="206" text-anchor="middle" font-size="11" fill="#6b7280" class="mono">DIGITIZE</text><text x="498" y="206" text-anchor="middle" font-size="11" fill="#6b7280" class="mono">DISCOVER</text>
    </svg></div>`);
  }

  function fitnessIllus() {
    const d = 'M30 170 C110 170 110 70 190 80 C270 90 250 170 330 150 C400 132 380 50 460 56 C520 60 540 110 572 96';
    const node = h(`<div class="vz-illus"><svg viewBox="0 0 600 220" role="img" aria-label="Illustration: a winding campaign route that advances as exercise milestones are reached">
      <path class="route-bg" d="${d}" fill="none" stroke="#d4dcef" stroke-width="10" stroke-linecap="round"/>
      <path class="route" d="${d}" fill="none" stroke="#5f86e0" stroke-width="10" stroke-linecap="round"/>
      <g class="flags"></g>
      <g class="runner"><circle r="16" fill="#fff" stroke="#5f86e0" stroke-width="3"/><circle r="6" fill="#5f86e0"/></g>
    </svg>
    <div class="vz-illus-ctl"><div class="vz-range"><label>Imagined training progress <output>0 min</output></label><input type="range" min="0" max="100" value="0" aria-label="Imagined training progress"></div>
      <p class="vz-note" style="margin-top:.7rem"><b>Concept sketch.</b> Exercise milestones could move a user through an interactive account of a historical campaign.</p></div></div>`);
    const path = $('.route', node), runner = $('.runner', node), flags = $('.flags', node), inp = $('input', node), out = $('output', node);
    let len = 600; try { len = path.getTotalLength(); } catch (e) { }
    path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
    const upd = () => {
      const v = +inp.value / 100, p = path.getPointAtLength(len * v);
      path.style.strokeDashoffset = len * (1 - v); runner.setAttribute('transform', `translate(${p.x} ${p.y})`);
      $$('.fl', flags).forEach(g => { const on = v >= +g.dataset.m - .001; g.querySelector('circle').setAttribute('stroke', on ? '#4f9a82' : '#c4cde3'); g.querySelector('circle').setAttribute('fill', on ? '#dcefe7' : '#fff'); g.querySelector('text').setAttribute('fill', on ? '#2f6b57' : '#7b8aa6'); });
      out.textContent = Math.round(v * 60) + ' min'; setRange(inp);
    };
    const build = () => {
      try { len = path.getTotalLength(); } catch (e) { }
      path.style.strokeDasharray = len;
      flags.innerHTML = [0.2, 0.4, 0.6, 0.8, 1].map((m, i) => { const p = path.getPointAtLength(len * m); return `<g class="fl" data-m="${m}" transform="translate(${p.x} ${p.y})"><circle r="12" fill="#fff" stroke="#c4cde3" stroke-width="2"/><text y="4" text-anchor="middle" font-size="11" font-weight="700" fill="#7b8aa6">${i + 1}</text></g>`; }).join('');
      upd();
    };
    inp.addEventListener('input', upd);
    requestAnimationFrame(build);
    return node;
  }

  function sparkIllus() {
    const person = (x, y, c, o = 1, dash = '') => `<g transform="translate(${x} ${y})" opacity="${o}"><circle r="22" fill="#fff" stroke="${c}" stroke-width="2.5" ${dash}/><circle cy="-4" r="6" fill="${c}"/><path d="M-11 12c2-8 20-8 22 0" fill="${c}"/></g>`;
    return h(`<div class="vz-illus" style="margin-top:1.4rem"><svg viewBox="0 0 600 200" role="img" aria-label="Illustration: a team of four, with one member stepping into a coordination role shortly before the deadline">
      <path d="M40 160h520" stroke="#cfd7ea" stroke-width="4" stroke-linecap="round"/>
      <path d="M40 160h330" stroke="#5f86e0" stroke-width="4" stroke-linecap="round"/>
      <path d="M370 160h190" stroke="#4f9a82" stroke-width="4" stroke-linecap="round"/>
      <circle cx="370" cy="160" r="8" fill="#fff" stroke="#e0745f" stroke-width="3"/>
      <rect x="548" y="144" width="22" height="32" rx="4" fill="#fff" stroke="#171a22" stroke-width="2"/><path d="M552 154h14M552 160h14M552 166h8" stroke="#171a22" stroke-width="1.6"/>
      <text x="40" y="192" font-size="10.5" class="mono" fill="#6b7280">START</text><text x="370" y="192" text-anchor="middle" font-size="10.5" class="mono" fill="#6b7280">1–2 WEEKS BEFORE</text><text x="559" y="192" text-anchor="middle" font-size="10.5" class="mono" fill="#6b7280">DEADLINE</text>
      ${person(90, 78, '#5f86e0')}${person(160, 70, '#5f86e0')}${person(230, 84, '#9aa6c3', .5, 'stroke-dasharray="4 4"')}
      <text x="230" y="124" text-anchor="middle" font-size="10" fill="#8a93a6" class="mono">LEAD DISENGAGES</text>
      <g transform="translate(420 76)"><circle r="31" fill="#dcefe7" stroke="#4f9a82" stroke-width="3"/><circle cy="-5" r="8" fill="#4f9a82"/><path d="M-14 15c3-10 25-10 28 0" fill="#4f9a82"/></g>
      <path d="M262 62c40-26 96-26 126 4" fill="none" stroke="#4f9a82" stroke-width="2.4" stroke-dasharray="4 5"/><path d="M382 60l8 7-10 3" fill="none" stroke="#4f9a82" stroke-width="2.4" stroke-linecap="round"/>
      <text x="420" y="130" text-anchor="middle" font-size="12" fill="#2f6b57" font-weight="700">Nurlan coordinates</text>
      <text x="40" y="30" font-size="11" fill="#6b7280" class="mono">TEAM OF FOUR · AI EDUCATION PROPOSAL</text>
    </svg></div>`);
  }

  /* ======================================================================
     EXPERIENCE
     ====================================================================== */
  M['experience.html'] = function () {
    const dp = $('.dark-panel');
    const tl = timelineCard({
      eyebrow: 'Institutional milestones', title: 'Thirteen months of learning inside institutions', sub: 'From a farming bootcamp to a conference stage.',
      items: [
        { pos: dayPos(0), up: true, date: 'Sep 2025', title: 'Precision-agriculture bootcamp', sub: 'Agrarian Innovation Center · Shamakhi' },
        { pos: dayPos(24), up: false, date: 'Oct 2025', title: 'Startup meeting', sub: 'Ministry of Agriculture · Baku' },
        { pos: dayPos(336), up: true, date: 'Aug 2026', title: 'First place', sub: 'Agrarian Innovation Center · Qusar' },
        { pos: dayPos(391), up: false, date: 'Oct 2026', title: 'EYBA Autumn Conference', sub: 'Invited youth speaker · Baku' }
      ]
    });
    if (dp) { dp.before(tl); hideOriginal(dp); }
    const bse = $('#bse-card');
    if (bse) {
      const w = card({
        eyebrow: 'Commerce Department', title: 'Thirteen weeks, July 3 – September 30, 2026',
        body: `<div class="vz-weeks">${Array.from({ length: 13 }, (_, i) => `<i style="transition-delay:${i * 70}ms" title="Week ${i + 1}"></i>`).join('')}</div>
        <div class="vz-weeks-lbl"><span>Jul 3</span><span>Week 7</span><span>Sep 30</span></div>
        <div class="vz-tags"><span class="vz-tag is-blue">Corporate outreach</span><span class="vz-tag is-blue">Event organization</span><span class="vz-tag is-blue">Market research</span><span class="vz-tag">Not trading or investment management</span></div>`
      });
      w.style.margin = '1.4rem 0 0'; bse.append(w);
      const weeks = $('.vz-weeks', w); seen(w, () => weeks.classList.add('in'));
    }
    const other = $$('section.prose', $('.page-content')).pop();
    if (other) {
      const c = h(`<div class="vz-chip-grid vz-rv" style="margin:1.2rem 0">${chip('briefcase', 'Baku Stock Exchange', '#5f86e0')}${chip('briefcase', 'ABB', '#e0745f')}${chip('briefcase', 'McDonald’s', '#d9a441')}</div>`);
      const hd = $('h2', other); (hd || other).after(c);
    }
  };

  /* ======================================================================
     LEADERSHIP
     ====================================================================== */
  M['leadership.html'] = function () {
    const cols = $$('.page-content > .two-col');
    if (cols[0]) {
      const club = card({
        eyebrow: 'How the club runs', title: 'A place to explore history beyond the curriculum',
        body: `<div class="vz-cycle">
          <div><b>1</b>Recruit members</div><div><b>2</b>Plan meetings</div><div><b>3</b>Select readings</div><div><b>4</b>Lead discussion</div><div><b>5</b>Present &amp; interpret</div></div>
          <div style="margin-top:1.3rem"><div class="vz-ribbon-lbl"><span>Participants · approximately 11–20 reported</span></div>
          <div class="vz-dots" style="grid-template-columns:repeat(20,1fr);max-width:640px;margin-top:.5rem">${Array.from({ length: 20 }, (_, i) => `<i style="transition-delay:${i * 40}ms;background:${i >= 11 ? '#c9d6f3' : '#5f86e0'}"></i>`).join('')}</div></div>`
      });
      club.style.margin = '1.4rem 0'; cols[0].after(club);
      const dots = $('.vz-dots', club); seen(club, () => dots.classList.add('in'));
    }
    if (cols[1]) {
      const topics = ['Personal information', 'Passwords', 'Verification codes', 'Bank-card details', 'Suspicious links', 'Online fraud', 'Privacy', 'When to seek adult support'];
      const ey = card({
        eyebrow: 'European Young Bar Association · Oct 8–11, 2026', title: 'Two student voices, chosen from 28 schools',
        sub: '“Digital Safety Begins in Childhood”, presented by Nurlan and Jamal Naghizade after a selection process involving representatives from 28 schools across Azerbaijan.',
        body: `<div class="vz-dots" style="grid-template-columns:repeat(14,1fr)">${Array.from({ length: 28 }, (_, i) => `<i class="${i === 8 || i === 19 ? 'me' : ''}" style="transition-delay:${i * 35}ms"></i>`).join('')}</div>
        <p class="vz-note"><b>28 schools</b> · the two highlighted dots mark the presenters; positions are decorative.</p>
        <div class="vz-ribbon-lbl" style="margin-top:1.1rem"><span>Topics covered</span></div>
        <div class="vz-tags" style="margin-top:.4rem">${topics.map((t, i) => `<span class="vz-tag ${i % 3 === 0 ? 'is-blue' : i % 3 === 1 ? 'is-green' : ''}">${t}</span>`).join('')}</div>`
      });
      ey.style.margin = '1.4rem 0'; cols[1].after(ey);
      const dots = $('.vz-dots', ey); seen(ey, () => dots.classList.add('in'));
    }
  };

  /* ======================================================================
     ABOUT
     ====================================================================== */
  M['about.html'] = function () {
    const er = $('.about-education-visual .education-route');
    if (er) {
      const X0 = 2016, X1 = 2026.4, W = 800, pad = 24, x = y => pad + (y - X0) / (X1 - X0) * (W - pad * 2);
      const bars = [
        { a: 2016, b: 2020, lane: 0, t: 'Baku', s: 'School-Lyceum No. 6', c: '#5f86e0' },
        { a: 2019, b: 2020, lane: 1, t: 'Mingachevir', s: '', c: '#d9a441' },
        { a: 2020, b: 2024, lane: 0, t: 'Baku', s: 'School-Lyceum No. 6', c: '#5f86e0' },
        { a: 2024, b: 2026.3, lane: 0, t: 'Landau', s: 'Grade 11', c: '#4f9a82' }
      ];
      const svg = `<svg viewBox="0 0 ${W} 165" role="img" aria-label="Timeline of schools from 2016 to now">
        ${[2016, 2018, 2020, 2022, 2024, 2026].map(y => `<line x1="${x(y)}" x2="${x(y)}" y1="10" y2="124" stroke="#e7e9ee" stroke-dasharray="3 5"/><text x="${x(y)}" y="150" text-anchor="middle" font-size="12" fill="#8a93a6" class="mono">${y}</text>`).join('')}
        ${bars.map((b, i) => { const yy = 14 + b.lane * 54, w = x(b.b) - x(b.a) - 3, narrow = w < 110; return `<g class="bar" style="opacity:0;transform:translateY(8px);transition:opacity .7s ${i * .15}s,transform .7s ${i * .15}s"><rect x="${x(b.a)}" y="${yy}" width="${w}" height="44" rx="12" fill="${b.c}"/>${narrow ? `<text x="${x(b.b) + 10}" y="${yy + 19}" font-size="13" font-weight="700" fill="#7b5a14">${b.t}</text><text x="${x(b.b) + 10}" y="${yy + 35}" font-size="10.5" fill="#8a93a6">School No. 10 · 2019–2020</text>` : `<text x="${x(b.a) + 14}" y="${yy + 19}" font-size="13" font-weight="700" fill="#fff">${b.t}</text><text x="${x(b.a) + 14}" y="${yy + 35}" font-size="10.5" fill="#fff" opacity=".9">${b.s}</text>`}</g>`; }).join('')}
      </svg>`;
      const rt = h(`<div class="vz vz-rv" style="margin:1rem 0 1.4rem"><div class="vz-eyebrow">Schools over time</div>${svg}</div>`);
      er.before(rt);
      seen(rt, () => $$('.bar', rt).forEach(b => { b.style.opacity = 1; b.style.transform = 'none'; }));
    }
    const st = $('.about-stats .stats');
    if (st) {
      const ring = (max, label, color) => {
        const r = 52, C = 2 * Math.PI * r;
        return `<div class="vz-ring"><svg viewBox="0 0 132 132"><circle cx="66" cy="66" r="${r}" fill="none" stroke="#eef1f7" stroke-width="12"/><circle class="arc" cx="66" cy="66" r="${r}" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round" transform="rotate(-90 66 66)" style="--len:${C.toFixed(1)}"/><text x="66" y="64" text-anchor="middle" font-size="26" font-weight="600" fill="#171a22" letter-spacing="-1" class="num">0</text><text x="66" y="84" text-anchor="middle" font-size="11" fill="#8a93a6" class="mono">OF ${max}</text></svg><span>${label}</span></div>`;
      };
      const vals = [1480, 760, 720], maxes = [1600, 800, 800];
      const rings = h(`<div class="vz-rings vz-rv">${ring(1600, 'SAT superscore', '#5f86e0')}${ring(800, 'SAT mathematics', '#4f9a82')}${ring(800, 'SAT reading &amp; writing', '#d9a441')}</div>`);
      st.before(rings); hideOriginal(st);
      $$('.vz-ring', rings).forEach((r, i) => { const C = 2 * Math.PI * 52; r.style.setProperty('--off', (C * (1 - vals[i] / maxes[i])).toFixed(1)); });
      seen(rings, () => $$('.vz-ring', rings).forEach((r, i) => {
        r.classList.add('in'); const t = r.querySelector('.num'), t0 = performance.now();
        if (reduce) { t.textContent = vals[i]; return; }
        const tick = n => { const p = clamp((n - t0) / 1500, 0, 1); t.textContent = Math.round(vals[i] * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      }));
    }
  };

  /* ======================================================================
     HOME
     ====================================================================== */
  M['index.html'] = function () {
    const row = $('.about-preview .lens-row');
    if (row) {
      const L = [
        ['Economics', 'How choices work', 'Markets, incentives, risk and the forces that connect individual decisions to larger systems.', '#5f86e0', 'cx="140" cy="140"'],
        ['History', 'How we got here', 'Stories, institutions and turning points that still shape the way societies think and act.', '#d9a441', 'cx="220" cy="140"'],
        ['Philosophy', 'What matters', 'Questions about responsibility, fairness and what we mean when we call something progress.', '#4f9a82', 'cx="180" cy="208"']
      ];
      const venn = h(`<div class="vz-venn vz-rv">
        <svg viewBox="0 0 360 330" role="img" aria-label="Three overlapping circles: economics, history and philosophy">
          ${L.map((l, i) => `<g class="c c${i}" data-i="${i}"><circle ${l[4]} r="92" fill="${l[3]}" fill-opacity=".34" stroke="${l[3]}" stroke-width="2"/></g>`).join('')}
          <text x="104" y="116" font-size="14" font-weight="700" fill="#243b78" text-anchor="middle" pointer-events="none">Economics</text>
          <text x="256" y="116" font-size="14" font-weight="700" fill="#7b5a14" text-anchor="middle" pointer-events="none">History</text>
          <text x="180" y="266" font-size="14" font-weight="700" fill="#2f6b57" text-anchor="middle" pointer-events="none">Philosophy</text>
          <circle cx="180" cy="168" r="24" fill="#fff" stroke="#171a22" stroke-width="1.5" pointer-events="none"/><text x="180" y="165" font-size="9" text-anchor="middle" font-weight="700" fill="#171a22" class="mono" pointer-events="none">ONE</text><text x="180" y="176" font-size="8" text-anchor="middle" font-weight="700" fill="#171a22" class="mono" pointer-events="none">CURIOSITY</text>
        </svg>
        <div class="vz-venn-list">${L.map((l, i) => `<button type="button" data-i="${i}" style="--c:${l[3]}"><strong>0${i + 1} · ${l[0]}: ${l[1]}</strong><span>${l[2]}</span></button>`).join('')}</div>
      </div>`);
      row.before(venn); hideOriginal(row);
      const set = i => { venn.classList.remove('hov-0', 'hov-1', 'hov-2'); $$('.vz-venn-list button', venn).forEach((b, k) => b.classList.toggle('on', k === i)); if (i !== null) venn.classList.add('hov-' + i); };
      $$('.vz-venn-list button', venn).forEach(b => { const i = +b.dataset.i; b.addEventListener('mouseenter', () => set(i)); b.addEventListener('focus', () => set(i)); b.addEventListener('mouseleave', () => set(null)); b.addEventListener('blur', () => set(null)); });
      $$('.c', venn).forEach(c => { const i = +c.dataset.i; c.addEventListener('mouseenter', () => set(i)); c.addEventListener('mouseleave', () => set(null)); });
    }
    projectFilter($('.work-preview .notebook-grid'));
  };

  /* ======================================================================
     PROJECT VISUALS · FeeLens (purchase-schedules) and Rehabilitation
     ====================================================================== */
  const PROJECT_VIZ = {};

  PROJECT_VIZ['purchase-schedules'] = function () {
    const out = h('<div class="vz-after"></div>');

    /* 1 · headline numbers (all from the Common App entry; computed ones are labelled) */
    out.append(stats([
      { to: 350, label: 'beginners taught' },
      { text: '84 → 266', sm: 1, label: 'correct answers · unfamiliar scenarios', cls: 's-green' },
      { to: 90, label: 'hours · 5 h × 18 weeks (computed)', cls: 's-amber' },
      { to: 2, label: 'languages · bilingual tool', cls: 's-violet' }
    ]));

    /* 2 · journey */
    const steps = [
      ['Build', 'A bilingual investment simulator using ABB brokerage fees and historical prices.', 'calc'],
      ['Test', 'Compared purchase schedules across different starting dates.', 'chart'],
      ['Discover', 'Batching purchases did not consistently improve returns.', 'star'],
      ['Redesign', 'Rebuilt the tool to visualize fees versus market-entry timing.', 'pen'],
      ['Teach', 'Taught 350 beginners with the redesigned tool.', 'user']
    ];
    const tl = card({ eyebrow: 'The project arc · 11th grade', title: 'From a calculator to a classroom',
      sub: 'A surprising result changed what the tool was for.', body: `<ol class="vz-fl-steps">${steps.map((s, i) => `
        <li style="--d:${i * 110}ms"><span class="n">${i + 1}</span><span class="i">${ICON[s[2]]}</span><b>${s[0]}</b><p>${s[1]}</p></li>`).join('')}</ol>` });
    out.append(tl);

    /* 3 · before / after */
    const ba = card({ eyebrow: 'Learning outcome', title: 'Correct answers to unfamiliar investment scenarios',
      sub: 'Before and after teaching with the redesigned tool.',
      body: `<div class="vz-fl-ba">
        <div class="row"><span class="l">Before</span><div class="track"><i class="bar a" data-w="${84 / 266 * 100}"></i></div><b data-to="84">0</b></div>
        <div class="row"><span class="l">After</span><div class="track"><i class="bar b" data-w="100"></i></div><b data-to="266">0</b></div>
        <div class="delta"><div><b>+182</b><span>more correct responses</span></div><div><b>≈3.2×</b><span>266 ÷ 84</span></div><div><b>+217%</b><span>increase</span></div></div>
      </div><p class="vz-note"><b>Computed</b> from the two reported counts. The entry does not give the number of questions asked, so no percentage-correct is claimed.</p>` });
    out.append(ba);
    seen(ba, () => { $$('.bar', ba).forEach(b => b.style.width = b.dataset.w + '%'); $$('b[data-to]', ba).forEach(n => { const to = +n.dataset.to, t0 = performance.now(); (function k(t) { const p = clamp((t - t0) / 1300, 0, 1); n.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1 && !reduce) requestAnimationFrame(k); else n.textContent = to; })(t0); }); });

    /* 4 · hours */
    const weeks = Array.from({ length: 18 }, (_, i) => `<i style="--d:${i * 45}ms"><em>${i + 1}</em></i>`).join('');
    const hrs = card({ eyebrow: 'Time invested', title: '5 hours a week for 18 weeks',
      sub: 'Each tile is one week of work: 5 hours × 18 weeks = 90 hours.', body: `<div class="vz-fl-weeks">${weeks}</div>` });
    out.append(hrs); seen(hrs, () => hrs.classList.add('go'));

    /* 5 · illustrative fees vs entry-timing explorer */
    const PATHS = {
      rise: ['Rising market', [100, 102, 105, 107, 110, 113, 115, 118, 121, 124, 127, 130]],
      fall: ['Falling market', [100, 97, 95, 92, 90, 88, 85, 83, 81, 79, 77, 75]],
      dip: ['Dip and recovery', [100, 94, 88, 84, 82, 85, 90, 96, 101, 106, 110, 114]]
    };
    const NS = [1, 2, 3, 4, 6, 12];
    const sim = card({ eyebrow: 'Interactive · illustrative', title: 'Fees versus market-entry timing',
      sub: 'Split one budget into more purchases and you pay more fees, but you enter the market at different prices. Move the sliders and switch the market to see why batching does not always win.',
      body: `<div class="vz-fl-ctl">
        <div class="vz-seg" role="group" aria-label="Market path">${Object.keys(PATHS).map((k, i) => `<button type="button" data-k="${k}" aria-pressed="${i === 0}">${PATHS[k][0]}</button>`).join('')}</div>
        <div class="vz-fl-sl">
          <div class="vz-range"><label>Budget <output id="fb"></output></label><input type="range" id="fbi" min="200" max="3000" step="100" value="1200"></div>
          <div class="vz-range"><label>Fixed fee per trade <output id="ff"></output></label><input type="range" id="ffi" min="0" max="10" step="0.5" value="3"></div>
          <div class="vz-range"><label>Percentage fee <output id="fp"></output></label><input type="range" id="fpi" min="0" max="1.5" step="0.05" value="0.3"></div>
        </div></div>
        <div class="vz-fl-chart" aria-live="polite"></div>
        <div class="vz-fl-read"></div>
        <p class="vz-note"><b>Illustrative only.</b> The prices are made-up 12-month paths and the fees are set by the sliders. They are not real ABB fees, real prices or the results of the original study. Purchases are spread evenly over the year; "1" means everything is bought in month 1.</p>` });
    out.append(sim);
    let path = 'rise';
    const q = s => $(s, sim), money = v => v.toLocaleString('en-US', { maximumFractionDigits: 0 });
    function run() {
      const B = +q('#fbi').value, F = +q('#ffi').value, P = +q('#fpi').value / 100, px = PATHS[path][1];
      q('#fb').textContent = money(B); q('#ff').textContent = F.toFixed(1); q('#fp').textContent = (P * 100).toFixed(2) + '%';
      ['#fbi', '#ffi', '#fpi'].forEach(s => setRange(q(s)));
      const rows = NS.map(n => {
        const per = B / n, fee = F + P * per; let units = 0, spend = 0;
        for (let i = 0; i < n; i++) { const m = Math.min(11, Math.floor(i * 12 / n)); units += Math.max(0, per - fee) / px[m]; spend += px[m]; }
        return { n, fees: fee * n, units, avg: spend / n };
      });
      const best = rows.reduce((a, b) => b.units > a.units ? b : a), base = rows[0].units, max = best.units;
      q('.vz-fl-chart').innerHTML = rows.map(r => `<div class="r ${r === best ? 'best' : ''}"><span class="n">${r.n}×</span>
        <div class="t"><i style="width:${Math.max(4, r.units / max * 100)}%"></i></div>
        <span class="v">${r.units.toFixed(2)} units<small>fees ${money(r.fees)}</small></span></div>`).join('');
      const gain = (best.units / base - 1) * 100;
      q('.vz-fl-read').innerHTML = best.n === 1
        ? `<b>Best here: buy once.</b> Extra purchases only add fees in a ${PATHS[path][0].toLowerCase()}.`
        : `<b>Best here: ${best.n} purchases</b>, ${gain.toFixed(1)}% more units than buying once. Change the market or the fees and the answer can flip.`;
    }
    $$('input', sim).forEach(i => i.addEventListener('input', run));
    $$('.vz-seg button', sim).forEach(b => b.addEventListener('click', () => { path = b.dataset.k; $$('.vz-seg button', sim).forEach(o => o.setAttribute('aria-pressed', String(o === b))); run(); }));
    run();
    return out;
  };

  PROJECT_VIZ['rehabilitation'] = function () {
    const out = h('<div class="vz-after"></div>');
    out.append(stats([
      { to: 6, label: 'European countries compared' },
      { to: 5, label: 'years of data', cls: 's-green' },
      { text: '10 → 13', sm: 1, label: 'evaluation criteria', cls: 's-amber' },
      { to: 3, label: 'measures added', cls: 's-violet' }
    ]));
    const added = ['Sustained employment', 'Household income', 'Reliance on social assistance'];
    const cells = Array.from({ length: 13 }, (_, i) => i < 10 ? `<i class="o" style="--d:${i * 40}ms"><em>${i + 1}</em></i>` : `<i class="n" style="--d:${i * 40}ms"><em>${i + 1}</em></i>`).join('');
    const fw = card({ eyebrow: 'Applied economics · 2024–2025', title: 'Widening what “success” means',
      sub: 'An EU-supported rehabilitation reform project tracked ten criteria. After comparing the data, I proposed three outcome measures that look past the programme itself.',
      body: `<div class="vz-seg" role="group" aria-label="Framework version"><button type="button" aria-pressed="false" data-v="0">Original · 10</button><button type="button" aria-pressed="true" data-v="1">Proposed · 13</button></div>
        <div class="vz-rh-grid on">${cells}</div>
        <ul class="vz-rh-add">${added.map((a, i) => `<li><span>${11 + i}</span>${a}</li>`).join('')}</ul>` });
    out.append(fw);
    $$('.vz-seg button', fw).forEach(b => b.addEventListener('click', () => { $$('.vz-seg button', fw).forEach(o => o.setAttribute('aria-pressed', String(o === b))); const on = b.dataset.v === '1'; $('.vz-rh-grid', fw).classList.toggle('on', on); $('.vz-rh-add', fw).classList.toggle('off', !on); }));
    seen(fw, () => fw.classList.add('go'));

    const cols = ['Country 1', 'Country 2', 'Country 3', 'Country 4', 'Country 5', 'Country 6'];
    const mx = card({ eyebrow: 'Evidence base', title: '6 countries × 5 years = 30 country-years',
      sub: 'Each dot is one country in one year of the comparison. Hover to highlight a country.',
      body: `<div class="vz-rh-mx">${cols.map((c, r) => `<div class="r" tabindex="0"><span>${c}</span>${[1, 2, 3, 4, 5].map(y => `<i style="--d:${(r * 5 + y) * 25}ms" title="${c} · year ${y}"></i>`).join('')}</div>`).join('')}<div class="ax"><span></span>${[1, 2, 3, 4, 5].map(y => `<em>Yr ${y}</em>`).join('')}</div></div>
        <p class="vz-note">Countries are not named here; the grid shows the structure of the comparison, not its results.</p>` });
    out.append(mx); seen(mx, () => mx.classList.add('go'));
    return out;
  };

  PROJECT_VIZ['twelfth-player'] = function () {
    const out = h('<div class="vz-after"></div>');
    const tag = h('<div class="vz-tp-tag vz-rv"><span>Same game.</span> <span>Same incident.</span> <em>Different judgment.</em></div>'); out.append(tag);
    out.append(stats([
      { to: 3, label: 'co-creators · Nurlan, Ilyas, Leyli' },
      { to: 5, label: 'behavioral biases investigated', cls: 's-green' },
      { to: 300, pre: '≥ ', label: 'participants · planned target', cls: 's-amber' },
      { to: 3000, pre: '≥ ', label: 'sporting judgments · planned target', cls: 's-violet' }
    ]));

    /* interactive scene: same foul, different context */
    const sc = card({ eyebrow: 'Interactive · the idea behind the study', title: 'The same foul, three different contexts',
      sub: 'A referee sees an identical challenge. What changes is everything around it. Switch three of the five factors the project studies and watch the scene change; the challenge itself never does.',
      body: `<div class="vz-tp">
        <div class="vz-tp-ctl">
          <div class="vz-range"><label>Crowd pressure <output id="tpc">Quiet</output></label><input type="range" id="tpci" min="0" max="2" step="1" value="0"></div>
          <div><div class="vz-tp-l">Team loyalty</div><div class="vz-seg" role="group" aria-label="Team loyalty"><button type="button" data-t="neutral" aria-pressed="true">Neutral</button><button type="button" data-t="home" aria-pressed="false">Home side</button><button type="button" data-t="away" aria-pressed="false">Away side</button></div></div>
          <div><div class="vz-tp-l">Match context</div><div class="vz-seg" role="group" aria-label="Match context"><button type="button" data-m="early" aria-pressed="true">Early, 0–0</button><button type="button" data-m="late" aria-pressed="false">Late, 1–1</button><button type="button" data-m="final" aria-pressed="false">Final minute, trailing</button></div></div>
        </div>
        <div class="vz-tp-scene"><svg viewBox="0 0 360 220" role="img" aria-label="A football pitch with a challenge and a referee, surrounded by a crowd">
          <rect width="360" height="220" rx="14" fill="#1f5a3a"/>
          <g class="crowd"></g>
          <g fill="none" stroke="#f4efe0" stroke-width="1.6" opacity=".8"><rect x="50" y="36" width="260" height="148" rx="3"/><line x1="180" y1="36" x2="180" y2="184"/><circle cx="180" cy="110" r="22"/></g>
          <g class="pl"><circle cx="160" cy="112" r="7" fill="#5f86e0" stroke="#fff" stroke-width="1.5"/><circle cx="176" cy="104" r="7" fill="#e0745f" stroke="#fff" stroke-width="1.5"/></g>
          <path d="M163 110 L172 106" stroke="#fff" stroke-width="2" stroke-dasharray="2 2"/>
          <circle cx="198" cy="132" r="7" fill="#171a22" stroke="#e8c46a" stroke-width="2"/>
          <text x="198" y="152" font-size="8" fill="#f4efe0" text-anchor="middle" font-family="DM Mono,monospace">REFEREE</text>
          <g class="flag"><rect x="52" y="38" width="20" height="12" rx="2" fill="#5f86e0"/></g>
          <text class="clock" x="308" y="30" font-size="11" fill="#f4efe0" text-anchor="end" font-family="DM Mono,monospace" font-weight="500"></text>
        </svg>
        <div class="vz-tp-cap"><b>Same challenge.</b> <span class="msg"></span></div></div></div>
        <p class="vz-note"><b>Illustrative.</b> This shows the logic of the design, not results: in a controlled scenario one factor changes while the football situation stays fixed.</p>` });
    out.append(sc);
    const st = { c: 0, t: 'neutral', m: 'early' };
    const CROWD = ['Quiet stands', 'Loud stands', 'Roaring, hostile stands'];
    const crowd = $('.crowd', sc);
    function paint() {
      const n = [10, 34, 70][st.c], dots = [];
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rx = 168 + (i % 3) * 6, ry = 100 + (i % 3) * 5; dots.push(`<circle cx="${180 + rx * Math.cos(a)}" cy="${110 + ry * Math.sin(a)}" r="${2.2 + st.c * .7}" fill="${st.t === 'home' ? '#5f86e0' : st.t === 'away' ? '#e0745f' : '#f4efe0'}" opacity=".85"/>`); }
      crowd.innerHTML = dots.join('');
      $('#tpc', sc).textContent = ['Quiet', 'Loud', 'Roaring'][st.c];
      setRange($('#tpci', sc));
      $('.flag rect', sc).setAttribute('fill', st.t === 'home' ? '#5f86e0' : st.t === 'away' ? '#e0745f' : '#cfd5df');
      $('.clock', sc).textContent = { early: "12' · 0–0", late: "78' · 1–1", final: "90+3' · trailing" }[st.m];
      $('.msg', sc).textContent = `${CROWD[st.c]}, ${{ neutral: 'no side to favour', home: 'the crowd backing the home side', away: 'the crowd backing the visitors' }[st.t]}, ${{ early: 'early in a goalless match', late: 'late in a level match', final: 'in the final minute with one team trailing' }[st.m]}. The question: does the decision change?`;
    }
    $('#tpci', sc).addEventListener('input', e => { st.c = +e.target.value; paint(); });
    $$('.vz-seg', sc).forEach(g => $$('button', g).forEach(b => b.addEventListener('click', () => { $$('button', g).forEach(o => o.setAttribute('aria-pressed', String(o === b))); if (b.dataset.t) st.t = b.dataset.t; if (b.dataset.m) st.m = b.dataset.m; paint(); })));
    paint();

    /* research pipeline + design maths */
    const flow = [['Question', 'Do crowd pressure, team loyalty and match context bias refereeing decisions?', 'star'], ['Scenarios', 'Develop controlled football scenarios.', 'pen'], ['Design', 'Experimental design led by me.', 'net'], ['Statistics', 'Statistical methodology to measure the influence of each factor.', 'chart']];
    const fl = card({ eyebrow: 'Research method', title: 'From a question to a measurable design',
      sub: 'I lead the experimental design, the scenarios and the statistical methodology.',
      body: `<ol class="vz-fl-steps vz-tp-steps">${flow.map((s, i) => `<li style="--d:${i * 110}ms"><span class="n">${i + 1}</span><span class="i">${ICON[s[2]]}</span><b>${s[0]}</b><p>${s[1]}</p></li>`).join('')}</ol>
      <div class="vz-tp-math"><div class="vz-tp-l">Why scenarios must be controlled <span>(illustration)</span></div>
        <div class="vz-tp-fac"><label><input type="checkbox" checked> Crowd pressure</label><label><input type="checkbox" checked> Team loyalty</label><label><input type="checkbox" checked> Match context</label></div>
        <div class="vz-tp-cells"></div><p class="vz-sub vz-tp-txt"></p></div>` });
    out.append(fl);
    const cells = $('.vz-tp-cells', fl), cb = $$('.vz-tp-fac input', fl);
    function cellsPaint() {
      const k = cb.filter(c => c.checked).length, n = Math.pow(2, k);
      cells.innerHTML = Array.from({ length: n }, (_, i) => `<i style="--d:${i * 14}ms"></i>`).join('');
      $('.vz-tp-txt', fl).textContent = k ? `If each of ${k} factor${k > 1 ? 's' : ''} has two levels (e.g. low and high), a fully crossed design needs ${n} scenario versions. Controlling them one by one is what lets the analysis separate their effects.` : 'With no factor varied there is only one scenario, so nothing can be compared.';
    }
    cb.forEach(c => c.addEventListener('change', cellsPaint)); cellsPaint();

    /* five biases */
    const BIAS = [
      ['Crowd Pressure', 'Whether crowd noise and spectators’ reactions influence refereeing decisions.', 'wave', '#e0745f'],
      ['Team Loyalty', 'Whether individuals make more favorable decisions toward teams they support.', 'star', '#5f86e0'],
      ['Authority Bias', 'Whether a player’s reputation or perceived status affects judgment.', 'user', '#d9a441'],
      ['Herd Mentality', 'Whether exposure to other participants’ decisions influences independent judgment.', 'net', '#8a74d6'],
      ['Situational Bias', 'Whether the match score, remaining time and importance of a match affect decision-making.', 'chart', '#4f9a82']
    ];
    const bz = card({ eyebrow: 'Research objectives', title: 'Five categories of behavioral bias', sub: 'Choose a bias to see the question the project asks about it.',
      body: `<div class="vz-tp-bias"><div class="tabs" role="tablist">${BIAS.map((b, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-i="${i}" style="--c:${b[3]}"><span class="ic">${ICON[b[2]]}</span><span>${b[0]}</span></button>`).join('')}</div>
      <div class="pane" aria-live="polite"></div></div>` });
    out.append(bz);
    const bp = $('.pane', bz);
    function showBias(i) { const b = BIAS[i]; bp.style.setProperty('--c', b[3]); bp.innerHTML = `<small>Bias ${i + 1} of 5</small><b>${b[0]}</b><p>${b[1]}</p>`; $$('.tabs button', bz).forEach((x, k) => x.setAttribute('aria-selected', String(k === i))); }
    $$('.tabs button', bz).forEach(b => b.addEventListener('click', () => showBias(+b.dataset.i))); showBias(0);

    /* how the platform works */
    const how = [
      ['Realistic scenario', 'Animated football incidents: penalties, fouls, handballs and other controversial moments.', 'play'],
      ['Random assignment', 'Each participant is randomly assigned to an experimental condition. The incident is identical; the context differs.', 'net'],
      ['Decision + confidence', 'Participants make the refereeing call and rate how confident they are.', 'check'],
      ['Anonymous data', 'Responses are collected anonymously and analyzed statistically.', 'chart'],
      ['Debrief', 'Afterwards, participants get an educational explanation of the biases under study.', 'book']
    ];
    const hw = card({ eyebrow: 'Planned platform', title: 'How an experiment would work',
      sub: 'One group might hear neutral crowd noise; another watches the same incident with spectators demanding a penalty.',
      body: `<ol class="vz-fl-steps vz-tp-how">${how.map((s, i) => `<li style="--d:${i * 100}ms"><span class="n">${i + 1}</span><span class="i">${s[2] === 'play' ? S('<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>') : ICON[s[2]]}</span><b>${s[0]}</b><p>${s[1]}</p></li>`).join('')}</ol>` });
    out.append(hw);

    /* six sections of the site */
    const SITE = [
      ['Homepage', 'Mission, research objectives and founding team, with an invitation to take part.'],
      ['Experiment Laboratory', 'Animated 2D football simulations, randomized conditions, decisions and confidence ratings.'],
      ['Personal Bias Profile', 'An exploratory comparison with aggregate responses. Not a validated psychological assessment.'],
      ['Research Dashboard', 'Public view of responses, group differences, measured effects, sample sizes and statistics.'],
      ['Open Research Center', 'Hypotheses, methodology, analysis, anonymized datasets and reports as they become available.'],
      ['About the Team', 'The three co-creators, their responsibilities, motivations and contributions.']
    ];
    const sb = card({ eyebrow: 'Website structure', title: 'Six sections, one research platform', sub: 'The platform is planned; this is its structure.',
      body: `<div class="vz-tp-site">${SITE.map((x, i) => `<div style="--d:${i * 70}ms"><span>0${i + 1}</span><b>${x[0]}</b><p>${x[1]}</p></div>`).join('')}</div>` });
    out.append(sb);

    /* team */
    const TEAM = [
      ['Nurlan', 'Co-Creator & Research Lead', 'Research methodology and statistical analysis', ['Formulating research questions and hypotheses', 'Designing controlled behavioral experiments', 'Establishing experimental variables and control groups', 'Developing statistical methodology', 'Analyzing collected data and interpreting behavioral patterns', 'Preparing research reports and conclusions'], '#4f9a82'],
      ['Ilyas', 'Co-Creator & Technical Lead', 'Website and database development', ['Developing the website and participant interface', 'Building interactive football simulation systems', 'Implementing experimental randomization', 'Developing database infrastructure', 'Ensuring secure and reliable data collection', 'Building the public research dashboard'], '#5f86e0'],
      ['Leyli', 'Co-Creator & Sports Research Lead', 'Sports scenarios and participant recruitment', ['Designing realistic football scenarios', 'Researching official refereeing regulations', 'Ensuring the sporting accuracy of experiments', 'Recruiting participants', 'Coordinating outreach to schools and sports communities', 'Collecting participant feedback to improve the experiments'], '#d9a441']
    ];
    const tm = card({ eyebrow: 'Founding team', title: 'Three co-creators, three responsibilities', sub: 'Select a person to see what they own.',
      body: `<div class="vz-tp-team2"><div class="tabs">${TEAM.map((t, i) => `<button type="button" aria-pressed="${i === 0}" data-i="${i}" style="--c:${t[4]}"><span class="av">${t[0][0]}</span><span><b>${t[0]}</b><small>${t[1]}</small></span></button>`).join('')}</div><div class="pane"></div></div>` });
    out.append(tm);
    const tpn = $('.pane', tm);
    function showTeam(i) { const t = TEAM[i]; tpn.style.setProperty('--c', t[4]); tpn.innerHTML = `<small>${t[1]}</small><b>${t[2]}</b><ul>${t[3].map(x => `<li>${x}</li>`).join('')}</ul>`; $$('.tabs button', tm).forEach((x, k) => x.setAttribute('aria-pressed', String(k === i))); }
    $$('.tabs button', tm).forEach(b => b.addEventListener('click', () => showTeam(+b.dataset.i))); showTeam(0);

    /* methodology */
    const mt = card({ eyebrow: 'Research methodology', title: 'Randomized controlled online experiments',
      sub: 'Participants are assigned to control and experimental conditions, so the effect of each contextual variable can be isolated.',
      body: `<div class="vz-tp-meth"><div><div class="vz-tp-l">Data collected</div><div class="chips">${['Refereeing decisions', 'Confidence ratings', 'Response times', 'Self-reported football knowledge', 'Team preferences', 'Assigned conditions'].map(x => `<span>${x}</span>`).join('')}</div></div>
        <div><div class="vz-tp-l">Statistical analysis may include</div><div class="chips g">${['Chi-squared tests', 'Logistic regression', 'Effect-size estimation', 'Confidence intervals'].map(x => `<span>${x}</span>`).join('')}</div><p class="vz-sub">With adjustments for repeated observations from individual participants.</p></div>
        <div><div class="vz-tp-l">Principles</div><div class="chips a">${['Transparency', 'Voluntary participation', 'Informed consent', 'Data privacy', 'Reproducibility', 'Hypotheses documented before data collection', 'Findings published whether or not they support the hypotheses'].map(x => `<span>${x}</span>`).join('')}</div></div></div>` });
    out.append(mt);

    /* targets */
    const TG = [[300, '≥ ', 'participants to recruit'], [3000, '≥ ', 'individual sporting judgments'], [10, '', 'controlled football scenarios'], [5, '', 'bias categories investigated']];
    const tg = card({ eyebrow: 'Initial project targets', title: 'What the project aims to deliver', sub: 'These are planned objectives, not completed achievements.',
      body: `<div class="vz-tp-tg">${TG.map(t => `<div><b data-to="${t[0]}" data-pre="${t[1]}">0</b><span>${t[2]}</span></div>`).join('')}</div>
      <ul class="vz-tp-do"><li>Publish an independent research report</li><li>Release an anonymized research dataset</li><li>Establish an interactive public research dashboard</li></ul>
      <p class="vz-note"><b>Planned.</b> Targets, not results.</p>` });
    out.append(tg); seen(tg, () => $$('b[data-to]', tg).forEach(countUp));

    /* roadmap */
    const RD = [['Foundation', 'Research hypotheses, methodology, visual identity and website architecture.'], ['Development', 'Interactive simulations, randomization systems, participant interfaces and database.'], ['Pilot testing', 'Preliminary experiments; find methodological weaknesses and improve scenarios.'], ['Data collection', 'Recruit through schools, universities, football communities and social media.'], ['Analysis', 'Statistical analysis, behavioral patterns and evaluation of hypotheses.'], ['Publication', 'Research report, anonymized dataset, methodology and public dashboard.']];
    const rm = card({ eyebrow: 'Development roadmap', title: 'Six phases from hypothesis to publication',
      body: `<ol class="vz-tp-road">${RD.map((r, i) => `<li style="--d:${i * 90}ms"><span class="n">${i + 1}</span><div><b>${r[0]}</b><p>${r[1]}</p></div></li>`).join('')}</ol>` });
    out.append(rm);

    /* stack + vision */
    const TS = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'SVG', 'Canvas', 'Framer Motion', 'Supabase', 'Python', 'SciPy', 'Pandas', 'Statsmodels', 'Recharts', 'Vercel', 'GitHub'];
    const sk = card({ eyebrow: 'Technology stack', title: 'Built for football analytics and statistics',
      body: `<div class="chips vz-tp-stack">${TS.map(x => `<span>${x}</span>`).join('')}</div>` });
    out.append(sk);
    const vs = h(`<section class="vz vz-rv vz-tp-quote"><div class="vz-eyebrow">Long-term vision</div>
      <blockquote>When we watch a sporting event, are we judging what actually happened, or what we want to believe happened?</blockquote>
      <p>The Twelfth Player aims to grow into an independent experimental research platform on human judgment in competitive settings. Future experiments may cover basketball, tennis and combat sports, and the platform could serve referees, sports academies and behavioral science students.</p></section>`);
    out.append(vs);

    /* team + hours */
    const hrs = card({ eyebrow: 'Time', title: '3 hours a week for 5 weeks',
      sub: 'My Common App entry: 3.0 hours per week, 5.0 weeks per year. Each tile is one week: 3 × 5 = 15 hours (computed).',
      body: `<div class="vz-fl-weeks vz-tp-weeks">${Array.from({ length: 5 }, (_, i) => `<i style="--d:${i * 90}ms"><em>wk ${i + 1}<br>3 h</em></i>`).join('')}</div>` });
    out.append(hrs); seen(hrs, () => hrs.classList.add('go'));
    return out;
  };

  /* ======================================================================
     PROJECTS · filter chips
     ====================================================================== */
  M['projects.html'] = function () {
    projectFilter($('#notebook'));
    const key = new URLSearchParams(location.search).get('project'); if (!key) return;
    const intro = $('.studio-intro');
    if (PROJECT_VIZ[key]) { const v = $('.studio-viewer'); if (v) v.after(PROJECT_VIZ[key]()); }
    if (intro && LIVE_NOTES[key]) {
      const hrefs = LIVE_NOTES[key].map(x => x[1].replace(/\/$/, ''));
      const dup = $$('a', $('.studio-intro')).some(a => hrefs.includes(a.href.replace(/\/$/, '')));
      const bar = linkBar(LIVE_NOTES[key]); if (!dup) intro.after(bar);
    }
    if (PHOTOS[key]) {
      const viewer = $('.studio-viewer'); if (!viewer) return;
      const fig = h(`<section class="vz vz-rv vz-photo"><div class="vz-eyebrow">From the project</div>
        <div class="${PHOTOS[key].length > 1 ? 'row' : ''}">${PHOTOS[key].map(p => `<figure><img src="${p[0]}" alt="${p[1]}" loading="lazy"><figcaption>${p[2]}</figcaption></figure>`).join('')}</div></section>`);
      viewer.after(fig);
    }
  };

  function projectFilter(grid) {
    if (!grid) return;
    const cards = $$('.notebook-card', grid); if (!cards.length) return;
    const text = c => ($('.notebook-label small', c) || c).textContent;
    const sets = [
      ['All', () => true],
      ['Research', c => /research|finance|quantitative|economics/i.test(text(c))],
      ['Technology & AI', c => /\bAI\b|technology|product|language|digital/i.test(text(c))],
      ['Community & culture', c => /community|cultural|education|leader|peer|relationship|heritage|history|collection/i.test(text(c))],
      ['Concepts', c => /concept/i.test(text(c))]
    ];
    const bar = h(`<div class="vz-filter" role="group" aria-label="Filter projects">${sets.map((s, i) => `<button type="button" aria-pressed="${i === 0}" data-i="${i}">${s[0].replace('&', '&amp;')}<small>${cards.filter(s[1]).length}</small></button>`).join('')}</div>`);
    grid.before(bar);
    bar.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', bar).forEach(o => o.setAttribute('aria-pressed', String(o === b)));
      const f = sets[+b.dataset.i][1];
      cards.forEach(c => { const ok = f(c); c.classList.toggle('vz-hide', !ok); if (ok) { c.classList.remove('vz-pop'); void c.offsetWidth; c.classList.add('vz-pop'); } });
    });
  }

  /* ======================================================================
     PROJECT LINKS (contact.html) · icons on the link cards
     ====================================================================== */
  M['contact.html'] = function () {
    const box = $('.folio-resources'); if (!box) return;
    const tpl = $('a', box);
    const add = (label, text, url) => { if (!tpl || $$('a', box).some(a => a.href.replace(/\/$/, '') === url.replace(/\/$/, ''))) return; const c = tpl.cloneNode(true); const ico = $('.vz-ico', c); if (ico) ico.remove(); c.href = url; c.target = '_blank'; c.rel = 'noopener'; $('small', c).textContent = label; $('strong', c).textContent = text + ' ↗'; box.append(c); };
    add('Aramızda', 'Open the relationship-support platform', 'https://aramizda-ten.vercel.app/');
    add('PortfolioLab AI', 'Watch the TV presentation', 'https://youtu.be/Vgywex-TbBs?si=k0npIQ1Tm7GsR5uB');
    const map = [[/unimatch/i, 'check', '#5f86e0'], [/analysis tool/i, 'net', '#4f9a82'], [/source code/i, 'code', '#7b8aa6'], [/financial-risk|research code/i, 'chart', '#8a74d6'], [/juhuri/i, 'wave', '#e0745f'], [/library|newspaper/i, 'news', '#d9a441'], [/aram/i, 'user', '#8a74d6'], [/tv presentation/i, 'wave', '#e0745f']];
    $$('a', box).forEach(a => {
      if ($('.vz-ico', a)) return;
      const hit = map.find(m => m[0].test(a.textContent)); if (!hit) return;
      a.prepend(h(`<span class="vz-ico" style="color:${hit[2]}">${ICON[hit[1]]}</span>`));
    });
  };

  /* ======================================================================
     RESEARCH pages: real results from the paper, no unrelated photos
     ====================================================================== */
  function cleanResearchPhotos() {
    $$('.image-first-wall').forEach(e => e.remove());
    $$('.case-banner').forEach(e => e.remove());
    $$('.page-content .gallery > div').forEach(d => { if ($('img', d)) d.remove(); });
  }
  function researchStats() {
    return stats([
      { text: '14.6–15.3%', sm: 1, label: 'lower quantile loss at 95% VaR' },
      { text: '20.5–27.1%', sm: 1, label: 'lower quantile loss at 99% VaR', cls: 's-violet' },
      { to: 5283, label: 'forecast days · S&P 500', cls: 's-green' },
      { text: '21 yrs', label: '2005–2025 · four equity indices', cls: 's-amber' },
      { to: 25, label: 'automated tests in the codebase', cls: 's-warm' }
    ]);
  }
  M['regime.html'] = function () {
    const R = V.research; cleanResearchPhotos();
    const nav = $('.page-content .folio-contents');
    const top = h('<div class="vz-after"></div>'); top.append(R.hindsightHero(), researchStats());
    if (nav) nav.after(top); else $('.page-content').prepend(top);
    const hs = $$('.page-content h2');
    if (hs[1]) hs[1].before(V.regimeSim());
    if (hs[2]) hs[2].before(R.modelCards());
    const stack = h('<div class="vz-after"></div>');
    stack.append(R.calibration(), R.basel(), R.mechanism(), R.crisisCalm(), R.robustness());
    const gal = $('.gallery', prose());
    if (gal) gal.before(stack); else prose().appendChild(stack);
  };
  M['research.html'] = function () {
    const R = V.research; cleanResearchPhotos();
    const nav = $('.page-content .folio-contents');
    const top = h('<div class="vz-after"></div>'); top.append(R.hindsightHero(), researchStats());
    if (nav) nav.after(top); else $('.page-content').prepend(top);
    const hs = $$('.page-content h2'), by = re => hs.find(x => re.test(x.textContent));
    const stack = h('<div class="vz-after"></div>'); stack.append(R.calibration(), R.mechanism(), R.robustness());
    const diff = by(/different stocks/i);
    const gal = $('.gallery', prose());
    if (gal) gal.before(stack); else if (diff) diff.closest('section, .prose, div').before(stack);
    const mr = by(/what the reported results/i); if (mr) mr.before(R.modelCards());
    const tw = by(/three ways/i); if (tw) tw.before(V.regimeSim());
    // PortfolioLab section keeps its own visuals (added by the portfolio module's helpers)
    const ev = by(/early evidence/i);
    if (ev) { const co = ev.parentNode.querySelector('.callout'); const n = V.evidenceBars(); co ? co.before(n) : ev.after(n); }
    if (diff) diff.before(V.exposureMap());
  };

  /* ---------- run ---------- */
  function reveal() {
    const els = $$('.vz-rv:not(.in)');
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
    els.forEach(e => io.observe(e));
  }
  const plOrig = M['portfolio-lab.html'];
  M['portfolio-lab.html'] = function () {
    if (plOrig) plOrig();
    afterBanner(linkBar(LIVE['portfolio-lab.html']));
    const pair = $('.vz-pair'); if (pair) pair.after(videoCard());
  };
  /* ---------- site-wide polish (subtle) ---------- */
  function polish() {
    // thin reading-progress line
    const bar = h('<div class="vz-progress" aria-hidden="true"><i></i></div>'); document.body.appendChild(bar);
    const fill = bar.firstElementChild; let tick = false;
    const upd = () => { tick = false; const d = document.documentElement, max = d.scrollHeight - innerHeight; fill.style.transform = `scaleX(${max > 0 ? clamp(scrollY / max, 0, 1) : 0})`; top.classList.toggle('on', scrollY > 700); };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    // back-to-top
    const top = h('<button type="button" class="vz-top" aria-label="Back to top"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>');
    top.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })); document.body.appendChild(top); upd();
    // project cards fade in as the grid scrolls into view
    $$('.notebook-grid .notebook-card').forEach((c, i) => { c.classList.add('vz-card-in'); c.style.setProperty('--i', i % 6); });
    // next / previous project on a project page
    try {
      const key = new URLSearchParams(location.search).get('project');
      if (key && typeof fieldNotes !== 'undefined') {
        const i = fieldNotes.findIndex(n => n[0] === key);
        if (i > -1) {
          const nx = fieldNotes[(i + 1) % fieldNotes.length], pv = fieldNotes[(i - 1 + fieldNotes.length) % fieldNotes.length];
          const nav = h(`<nav class="vz-pn" aria-label="More projects"><a href="projects.html?project=${pv[0]}"><small>← Previous</small><strong>${pv[1]}</strong></a><a class="r" href="projects.html?project=${nx[0]}"><small>Next →</small><strong>${nx[1]}</strong></a></nav>`);
          const back = $('.text-link, .folio-exercise'); const host = $('.page-content') || document.body; host.appendChild(nav);
        }
      }
    } catch (e) { /* optional */ }
  }

  polish();
  fixImagery();
  window.__vzRun();
  reveal();
  setTimeout(() => $$('.vz-rv').forEach(e => e.classList.add('in')), 6000); // safety net
})();
