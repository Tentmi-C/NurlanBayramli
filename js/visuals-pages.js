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
  const PHOTOS = {
    library: [['assets/images/national-library-visit.jpg', 'Two students and a library representative holding books about the Azerbaijan National Library', 'At the Azerbaijan National Library, with copies of the library’s book.']],
    juhuri: [['assets/images/juhuri-1.jpg', 'Nurlan standing in front of an event banner', 'From the Juhuri AI project.']],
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
    const COLORS = { net: '#1e7671', transport: '#a62639', pack: '#d9981f', fee: '#7a4b48', spoil: '#c25b66', delay: '#535c7c' };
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
          seg.style.background = view === 'net' ? COLORS[k] : '#9cc0dd';
          seg.style.borderLeftColor = view === 'net' ? '#fff' : '#9cc0dd';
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
        ${chip('book', 'Farm ledger', '#1e7671')}${chip('calc', 'Excel cost calculator', '#3b55a5')}${chip('chart', 'Seasonal cash-flow template', '#7a4b48')}
        ${chip('check', 'Buyer comparison', '#d9981f')}${chip('pen', 'Worked examples', '#a62639')}${chip('doc', 'Results &amp; limitations report', '#535c7c')}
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
    corners.forEach((c, k) => { const n = corners[(k + 1) % 4]; for (let i = 1; i <= 4; i++) { const t = i / 5, px = c[0] + (n[0] - c[0]) * t, py = c[1] + (n[1] - c[1]) * t; edge.push(buta(200 + (px - 200) * .915, 200 + (py - 200) * .915, rot[k], .5, '#e9b13b')); } });
    const petals = Array.from({ length: 8 }, (_, i) => `<ellipse cx="200" cy="170" rx="9" ry="22" fill="#c25b66" transform="rotate(${i * 45} 200 200)"/>`).join('');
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
            <linearGradient id="kg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a62639"/><stop offset="1" stop-color="#5e1422"/></linearGradient>
            <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
            <filter id="ks" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#5e1422" flood-opacity=".28"/></filter>
          </defs>
          <polygon points="200,12 388,200 200,388 12,200" fill="url(#kg2)" filter="url(#ks)"/>
          <polygon points="200,46 354,200 200,354 46,200" fill="url(#kg1)"/>
          <polygon points="200,56 344,200 200,344 56,200" fill="none" stroke="#d9981f" stroke-width="1.6"/>
          <polygon points="200,28 372,200 200,372 28,200" fill="none" stroke="#e9b13b" stroke-width="1" stroke-dasharray="2 5"/>
          ${edge.join('')}
          ${buta(122, 200, -30, 1.4, '#c25b66')}${buta(278, 200, 150, 1.4, '#c25b66')}${buta(200, 120, 60, 1.15, '#d9981f')}${buta(200, 280, 240, 1.15, '#d9981f')}
          ${petals}<circle cx="200" cy="200" r="11" fill="#d9981f"/><circle cx="200" cy="200" r="5" fill="#fffaf0"/>
          <polygon points="200,12 388,200 200,388 12,200" fill="url(#sheen)" opacity=".5" transform="rotate(-18 200 200)"/>
          ${hs.map((p, i) => `<g class="vz-hot" data-i="${i}" role="button" tabindex="0" aria-label="${p.t}" transform="translate(${p.x} ${p.y})"><circle class="pulse" r="14" fill="#7c1b2c" opacity=".35"/><circle class="dot" r="14"/><text y="4.5">${i + 1}</text></g>`).join('')}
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
    const a = $('[data-idea="regional-archive"]'), f = $('[data-idea="historical-fitness"]');
    if (a) a.append(archiveIllus());
    if (f) f.append(fitnessIllus());
  };

  function archiveIllus() {
    const books = ['#c25b66', '#3b55a5', '#d9981f', '#1e7671'].map((c, i) => `<rect x="${44 + (i % 2) * 8}" y="${160 - i * 26}" width="${96 - (i % 2) * 8}" height="22" rx="4" fill="${c}"/><rect x="${52 + (i % 2) * 8}" y="${167 - i * 26}" width="28" height="3" rx="1.5" fill="#fff" opacity=".6"/>`).join('');
    return h(`<div class="vz-illus"><svg viewBox="0 0 600 220" role="img" aria-label="Illustration: old books are scanned and become a searchable online collection">
      ${books}
      <path d="M154 120h50" stroke="#8d97b5" stroke-width="2" stroke-dasharray="4 5" fill="none"/><path d="M200 113l8 7-8 7" stroke="#8d97b5" stroke-width="2" fill="none" stroke-linecap="round"/>
      <rect x="226" y="56" width="132" height="112" rx="0" fill="#fff" stroke="#d5dae6" stroke-width="2"/>
      <rect x="262" y="72" width="60" height="80" rx="4" fill="#f6ecda" stroke="#e0cfae"/>
      <path d="M270 90h44M270 102h44M270 114h30M270 126h38" stroke="#b9a37a" stroke-width="3" stroke-linecap="round"/>
      <g class="vz-scan"><rect x="236" y="70" width="112" height="4" rx="2" fill="#3b55a5" opacity=".9"/><rect x="236" y="62" width="112" height="20" fill="#3b55a5" opacity=".12"/></g>
      <path d="M368 120h34" stroke="#8d97b5" stroke-width="2" stroke-dasharray="4 5" fill="none"/><path d="M398 113l8 7-8 7" stroke="#8d97b5" stroke-width="2" fill="none" stroke-linecap="round"/>
      <rect x="418" y="40" width="160" height="140" rx="0" fill="#fff" stroke="#d5dae6" stroke-width="2"/>
      <path d="M418 54a14 14 0 0114-14h132a14 14 0 0114 14v12H418z" fill="#eaf0fc"/><circle cx="436" cy="53" r="4" fill="#a62639"/><circle cx="450" cy="53" r="4" fill="#d9981f"/><circle cx="464" cy="53" r="4" fill="#1e7671"/>
      <rect x="432" y="76" width="132" height="18" rx="0" fill="#f1f4fa"/><circle cx="445" cy="85" r="4" fill="none" stroke="#535c7c" stroke-width="1.6"/>
      ${[0, 1, 2].map(i => `<rect x="432" y="${104 + i * 24}" width="20" height="18" rx="3" fill="${['#c25b66', '#3b55a5', '#1e7671'][i]}" opacity=".85"/><rect x="460" y="${106 + i * 24}" width="${96 - i * 14}" height="5" rx="2.5" fill="#cfd6e6"/><rect x="460" y="${115 + i * 24}" width="${60 - i * 6}" height="4" rx="2" fill="#e3e8f2"/>`).join('')}
      <text x="94" y="206" text-anchor="middle" font-size="11" fill="#535c7c" class="mono">REGIONAL BOOKS</text><text x="292" y="206" text-anchor="middle" font-size="11" fill="#535c7c" class="mono">DIGITIZE</text><text x="498" y="206" text-anchor="middle" font-size="11" fill="#535c7c" class="mono">DISCOVER</text>
    </svg></div>`);
  }

  function fitnessIllus() {
    const d = 'M30 170 C110 170 110 70 190 80 C270 90 250 170 330 150 C400 132 380 50 460 56 C520 60 540 110 572 96';
    const node = h(`<div class="vz-illus"><svg viewBox="0 0 600 220" role="img" aria-label="Illustration: a winding campaign route that advances as exercise milestones are reached">
      <path class="route-bg" d="${d}" fill="none" stroke="#d4dcef" stroke-width="10" stroke-linecap="round"/>
      <path class="route" d="${d}" fill="none" stroke="#3b55a5" stroke-width="10" stroke-linecap="round"/>
      <g class="flags"></g>
      <g class="runner"><circle r="16" fill="#fff" stroke="#3b55a5" stroke-width="3"/><circle r="6" fill="#3b55a5"/></g>
    </svg>
    <div class="vz-illus-ctl"><div class="vz-range"><label>Imagined training progress <output>0 min</output></label><input type="range" min="0" max="100" value="0" aria-label="Imagined training progress"></div>
      <p class="vz-note" style="margin-top:.7rem"><b>Concept sketch.</b> Exercise milestones could move a user through an interactive account of a historical campaign.</p></div></div>`);
    const path = $('.route', node), runner = $('.runner', node), flags = $('.flags', node), inp = $('input', node), out = $('output', node);
    let len = 600; try { len = path.getTotalLength(); } catch (e) { }
    path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
    const upd = () => {
      const v = +inp.value / 100, p = path.getPointAtLength(len * v);
      path.style.strokeDashoffset = len * (1 - v); runner.setAttribute('transform', `translate(${p.x} ${p.y})`);
      $$('.fl', flags).forEach(g => { const on = v >= +g.dataset.m - .001; g.querySelector('circle').setAttribute('stroke', on ? '#1e7671' : '#d5dae6'); g.querySelector('circle').setAttribute('fill', on ? '#dcedeb' : '#fff'); g.querySelector('text').setAttribute('fill', on ? '#155652' : '#535c7c'); });
      out.textContent = Math.round(v * 60) + ' min'; setRange(inp);
    };
    const build = () => {
      try { len = path.getTotalLength(); } catch (e) { }
      path.style.strokeDasharray = len;
      flags.innerHTML = [0.2, 0.4, 0.6, 0.8, 1].map((m, i) => { const p = path.getPointAtLength(len * m); return `<g class="fl" data-m="${m}" transform="translate(${p.x} ${p.y})"><circle r="12" fill="#fff" stroke="#d5dae6" stroke-width="2"/><text y="4" text-anchor="middle" font-size="11" font-weight="700" fill="#535c7c">${i + 1}</text></g>`; }).join('');
      upd();
    };
    inp.addEventListener('input', upd);
    requestAnimationFrame(build);
    return node;
  }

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
    seen(ba, () => { $$('.bar', ba).forEach(b => b.style.width = b.dataset.w + '%'); $$('b[data-to]', ba).forEach(n => { n.textContent = n.dataset.to; }); });

    /* 4 · hours */
    const weeks = Array.from({ length: 18 }, (_, i) => `<i style="--d:${i * 45}ms"><em>${i + 1}</em></i>`).join('');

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
          <rect width="360" height="220" rx="0" fill="#1f5a3a"/>
          <g class="crowd"></g>
          <g fill="none" stroke="#f4efe0" stroke-width="1.6" opacity=".8"><rect x="50" y="36" width="260" height="148" rx="3"/><line x1="180" y1="36" x2="180" y2="184"/><circle cx="180" cy="110" r="22"/></g>
          <g class="pl"><circle cx="160" cy="112" r="7" fill="#3b55a5" stroke="#fff" stroke-width="1.5"/><circle cx="176" cy="104" r="7" fill="#a62639" stroke="#fff" stroke-width="1.5"/></g>
          <path d="M163 110 L172 106" stroke="#fff" stroke-width="2" stroke-dasharray="2 2"/>
          <circle cx="198" cy="132" r="7" fill="#17214b" stroke="#e9b13b" stroke-width="2"/>
          <text x="198" y="152" font-size="8" fill="#f4efe0" text-anchor="middle" font-family="DM Mono,monospace">REFEREE</text>
          <g class="flag"><rect x="52" y="38" width="20" height="12" rx="2" fill="#3b55a5"/></g>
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
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rx = 168 + (i % 3) * 6, ry = 100 + (i % 3) * 5; dots.push(`<circle cx="${180 + rx * Math.cos(a)}" cy="${110 + ry * Math.sin(a)}" r="${2.2 + st.c * .7}" fill="${st.t === 'home' ? '#3b55a5' : st.t === 'away' ? '#a62639' : '#f4efe0'}" opacity=".85"/>`); }
      crowd.innerHTML = dots.join('');
      $('#tpc', sc).textContent = ['Quiet', 'Loud', 'Roaring'][st.c];
      setRange($('#tpci', sc));
      $('.flag rect', sc).setAttribute('fill', st.t === 'home' ? '#3b55a5' : st.t === 'away' ? '#a62639' : '#d5dae6');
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
      ['Crowd Pressure', 'Whether crowd noise and spectators’ reactions influence refereeing decisions.', 'wave', '#a62639'],
      ['Team Loyalty', 'Whether individuals make more favorable decisions toward teams they support.', 'star', '#3b55a5'],
      ['Authority Bias', 'Whether a player’s reputation or perceived status affects judgment.', 'user', '#d9981f'],
      ['Herd Mentality', 'Whether exposure to other participants’ decisions influences independent judgment.', 'net', '#7a4b48'],
      ['Situational Bias', 'Whether the match score, remaining time and importance of a match affect decision-making.', 'chart', '#1e7671']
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
      ['Nurlan', 'Co-Creator & Research Lead', 'Research methodology and statistical analysis', ['Formulating research questions and hypotheses', 'Designing controlled behavioral experiments', 'Establishing experimental variables and control groups', 'Developing statistical methodology', 'Analyzing collected data and interpreting behavioral patterns', 'Preparing research reports and conclusions'], '#1e7671'],
      ['Ilyas', 'Co-Creator & Technical Lead', 'Website and database development', ['Developing the website and participant interface', 'Building interactive football simulation systems', 'Implementing experimental randomization', 'Developing database infrastructure', 'Ensuring secure and reliable data collection', 'Building the public research dashboard'], '#3b55a5'],
      ['Leyli', 'Co-Creator & Sports Research Lead', 'Sports scenarios and participant recruitment', ['Designing realistic football scenarios', 'Researching official refereeing regulations', 'Ensuring the sporting accuracy of experiments', 'Recruiting participants', 'Coordinating outreach to schools and sports communities', 'Collecting participant feedback to improve the experiments'], '#d9981f']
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
    const vs = h(`<section class="vz vz-rv in vz-tp-quote"><div class="vz-eyebrow">Long-term vision</div>
      <blockquote>When we watch a sporting event, are we judging what actually happened, or what we want to believe happened?</blockquote>
      <p>The Twelfth Player aims to grow into an independent experimental research platform on human judgment in competitive settings. Future experiments may cover basketball, tennis and combat sports, and the platform could serve referees, sports academies and behavioral science students.</p></section>`);
    out.append(vs);

    /* team + hours */
    return out;
  };

  /* ======================================================================
     PROJECTS · filter chips
     ====================================================================== */
  M['projects.html'] = function () {
    const key = new URLSearchParams(location.search).get('project'); if (!key) return;
    const v = $('.studio-viewer'); if (!v) return;
    if (PHOTOS[key]) v.after(h(`<section class="block"><div class="strip strip-n${PHOTOS[key].length}">${PHOTOS[key].map(p => `<figure class="photo"><img src="${p[0]}" alt="${p[1]}" loading="lazy"><figcaption>${p[2]}</figcaption></figure>`).join('')}</div></section>`));
    if (PROJECT_VIZ[key]) v.after(PROJECT_VIZ[key]());
  };

  /* ======================================================================
     RESEARCH pages: results from the paper
     ====================================================================== */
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
    const R = V.research, body = $('.page-content'), hs = $$('.page-content h2');
    body.prepend(R.hindsightHero(), researchStats());
    if (hs[1]) hs[1].before(V.regimeSim());
    if (hs[2]) hs[2].before(R.modelCards());
    const stack = h('<div class="vz-after"></div>');
    stack.append(R.calibration(), R.basel(), R.mechanism(), R.crisisCalm(), R.robustness());
    prose().appendChild(stack);
  };
  M['research.html'] = function () {
    const a = $('#slot-hindsight'), b = $('#slot-exposure');
    if (a) a.append(V.research.hindsightHero());
    if (b) b.append(V.exposureMap());
  };

  /* ---------- run ---------- */
  const plOrig = M['portfolio-lab.html'];
  M['portfolio-lab.html'] = function () {
    if (plOrig) plOrig();
    const pair = $('.vz-pair'); if (pair) pair.after(videoCard());
  };
  /* long case studies get a list of their sections beside the text */
  function contents() {
    const body = $('.page-content.case'); if (!body || $('.two-col', body)) return;
    const hs = $$('h2, .vz-title', body).filter(x => !x.closest('aside'));
    if (hs.length < 4) return;
    const used = new Set();
    const nav = h('<nav class="contents" aria-label="On this page"><strong>On this page</strong></nav>');
    hs.forEach(x => {
      let s = x.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'part';
      while (used.has(s)) s += '-2';
      used.add(s);
      const target = x.matches('h2') ? x : x.closest('.vz') || x; if (!target.id) target.id = s;
      nav.append(h(`<a class="${x.matches('h2') ? '' : 'sub'}" href="#${target.id}">${x.textContent}</a>`));
    });
    body.classList.add('has-contents'); body.prepend(nav);
    if ('IntersectionObserver' in window) {
      const as = $$('a', nav);
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) as.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-15% 0px -75% 0px' });
      as.forEach(a => { const n = document.getElementById(a.hash.slice(1)); if (n) io.observe(n); });
    }
  }

  window.__vzRun();
  contents();
})();
