/* ==========================================================================
   Visual layer: adds illustrations, charts and interactive explainers on top
   of the content already rendered by site.js. Nothing here changes the
   existing text — it only inserts visuals next to it.
   ========================================================================== */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const file = location.pathname.split('/').pop() || 'index.html';
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  let uid = 0; const id = p => `${p}${++uid}`;

  /* Run a callback once the node scrolls into view */
  function seen(node, fn, threshold = 0.25) {
    if (reduce || !('IntersectionObserver' in window)) { fn(); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); fn(); } }), { threshold });
    io.observe(node);
  }
  /* Animated number: <b data-to="15" data-suf="%" data-dec="0"> */
  function countUp(node) {
    const to = parseFloat(node.dataset.to), dec = +(node.dataset.dec || 0);
    const pre = node.dataset.pre || '', suf = node.dataset.suf || '';
    const fmt = v => pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US')) + suf;
    if (reduce) { node.textContent = fmt(to); return; }
    const t0 = performance.now(), dur = 1300;
    (function tick(t) {
      const p = clamp((t - t0) / dur, 0, 1), e = 1 - Math.pow(1 - p, 3);
      node.textContent = fmt(to * e);
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  function stats(items) {
    const el = h(`<div class="vz-stats vz-rv">${items.map(s => `
      <div class="vz-stat ${s.cls || ''}"><b class="${s.sm ? 'sm' : ''}" ${s.to !== undefined ? `data-to="${s.to}" data-dec="${s.dec || 0}" data-pre="${s.pre || ''}" data-suf="${s.suf || ''}"` : ''}>${s.text || '0'}</b><span>${s.label}</span></div>`).join('')}</div>`);
    seen(el, () => { el.classList.add('in'); $$('b[data-to]', el).forEach(countUp); });
    return el;
  }
  function card({ eyebrow, title, sub, cls = '' , body = '' }) {
    return h(`<section class="vz vz-rv ${cls}">
      <div class="vz-head"><div><div class="vz-eyebrow">${eyebrow || ''}</div><div class="vz-title" role="heading" aria-level="3">${title}</div>${sub ? `<p class="vz-sub">${sub}</p>` : ''}</div></div>${body}</section>`);
  }
  function setRange(input) { input.style.setProperty('--p', ((input.value - input.min) / (input.max - input.min) * 100) + '%'); }

  /* Place a node: before the Nth section heading, or after a reference element */
  const prose = () => $('.page-content .prose') || $('.page-content');
  function beforeHeading(n, node) {
    const hs = $$('h2', prose());
    if (hs[n]) hs[n].parentNode.insertBefore(node, hs[n]); else prose().appendChild(node);
  }
  function afterBanner(node) {
    const pc = $('.page-content'); if (!pc) return;
    const ref = $('.case-banner', pc) || $('.folio-contents', pc);
    if (ref) ref.after(node); else pc.prepend(node);
  }

  /* Seeded random for repeatable "illustrative" data */
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  const modules = {};

  /* ======================================================================
     RESEARCH  ·  Look-ahead bias
     ====================================================================== */
  modules['regime.html'] = function () {
    afterBanner(stats([
      { to: 15, suf: '%', label: 'lower reported error · 95% VaR', cls: '' },
      { text: '20–27%', label: 'lower reported error · 99% VaR', cls: 's-violet' },
      { to: 4, label: 'equity indices tested', cls: 's-green' },
      { text: '1990–2025', label: 'daily price coverage', cls: 's-amber' },
      { to: 25, label: 'automatic tests in the repo', cls: 's-warm' }
    ]));
    // Simulator sits before "Model design"
    beforeHeading(1, regimeSim());
    // Information ribbons + result bars sit before "Reported findings"
    beforeHeading(2, modelCards());
    const bars = findingBars();
    const hs = $$('h2', prose()); // after the 3rd section's text, before the gallery
    const gal = $('.gallery', prose());
    if (gal) gal.before(bars); else prose().appendChild(bars);
  };

  function regimeSim() {
    const N = 260, CALM = 0.7, TURB = 2.1, SEED = 6;
    const R = rng(SEED);
    const reg = Array.from({ length: N }, (_, i) => ((i >= 58 && i < 96) || (i >= 150 && i < 186) || (i >= 224 && i < 246)) ? 1 : 0);
    const gauss = () => { let u = 0, v; while (!u) u = R(); v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    const ret = reg.map(g => (g ? TURB : CALM) * gauss());
    let s2 = CALM * CALM; const honest = [], informed = [];
    for (let i = 0; i < N; i++) {
      honest.push(-1.645 * Math.sqrt(s2));
      informed.push(-1.645 * (reg[i] ? TURB : CALM));
      s2 = 0.94 * s2 + 0.06 * ret[i] * ret[i];
    }
    const W = 760, H = 300, pad = { l: 38, r: 10, t: 14, b: 26 }, YM = 7;
    const x = i => pad.l + (i / (N - 1)) * (W - pad.l - pad.r);
    const y = v => pad.t + (1 - (v + YM) / (2 * YM)) * (H - pad.t - pad.b);
    const breach = arr => ret.map((r, i) => r < arr[i] ? i : -1).filter(i => i >= 0);
    const bH = breach(honest), bI = breach(informed);

    const bands = (() => { let out = '', s = null; reg.forEach((g, i) => { if (g && s === null) s = i; if ((!g || i === N - 1) && s !== null) { out += `<rect x="${x(s)}" y="${pad.t}" width="${x(i) - x(s)}" height="${H - pad.t - pad.b}" fill="#f7d9d2" opacity=".55"/>`; s = null; } }); return out; })();
    const line = arr => arr.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
    const retPath = ret.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
    const grid = [-6, -3, 0, 3, 6].map(v => `<line x1="${pad.l}" x2="${W - pad.r}" y1="${y(v)}" y2="${y(v)}" stroke="#e7e9ee" ${v === 0 ? '' : 'stroke-dasharray="3 5"'}/><text x="${pad.l - 8}" y="${y(v) + 4}" text-anchor="end" font-size="10" fill="#8a93a6" class="mono">${v}%</text>`).join('');
    const cid = id('c');
    const node = card({
      eyebrow: 'Interactive · illustrative simulation',
      title: 'See how peeking at the future flatters a risk model',
      sub: 'Daily returns switch between calm and turbulent periods (pink bands). A 95% Value-at-Risk line should be broken about 1 day in 20. Switch the model and watch where it gets surprised.',
      cls: 'vz-sim',
      body: `
      <div class="controls">
        <div class="vz-seg" role="group" aria-label="Choose model">
          <button type="button" data-m="honest" aria-pressed="true">Honest · past data only</button>
          <button type="button" data-m="informed" aria-pressed="false">Future-informed</button>
        </div>
        <div class="vz-range"><label>Today <output>day 130</output></label><input type="range" min="20" max="${N - 1}" value="130" aria-label="Today in the simulation"></div>
        <button type="button" class="vz-btn" data-play>▶ Play</button>
      </div>
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Simulated daily returns with a Value-at-Risk line">
        <defs><clipPath id="${cid}"><rect class="clip" x="${pad.l}" y="0" width="${W}" height="${H}"/></clipPath>
        <pattern id="${cid}h" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#f4f6fb"/><line x1="0" y1="0" x2="0" y2="8" stroke="#dfe4ef" stroke-width="3"/></pattern></defs>
        ${grid}${bands}
        <path d="${retPath}" fill="none" stroke="#9aa5bd" stroke-width="1.2"/>
        <g clip-path="url(#${cid})">
          <path class="var-h" d="${line(honest)}" fill="none" stroke="#5f86e0" stroke-width="2.4" stroke-linejoin="round"/>
          <path class="var-i" d="${line(informed)}" fill="none" stroke="#4f9a82" stroke-width="2.4" stroke-linejoin="round" style="display:none"/>
        </g>
        <rect class="hide" x="${x(130)}" y="${pad.t}" width="${W - pad.r - x(130)}" height="${H - pad.t - pad.b}" fill="url(#${cid}h)" opacity=".92"/>
        <line class="cursor" x1="${x(130)}" x2="${x(130)}" y1="${pad.t}" y2="${H - pad.b}" stroke="#171a22" stroke-width="1.5"/>
        <text class="cursor-lbl mono" x="${x(130)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#171a22">TODAY</text>
        <text class="hide-lbl mono" x="${(x(130) + W - pad.r) / 2}" y="${H / 2}" text-anchor="middle" font-size="11" fill="#7c8599">FUTURE · hidden from the honest model</text>
        <g class="dots-h">${bH.map(i => `<circle data-i="${i}" cx="${x(i)}" cy="${y(ret[i])}" r="4.2" fill="#e0745f" stroke="#fff" stroke-width="1.5"/>`).join('')}</g>
        <g class="dots-i" style="display:none">${bI.map(i => `<circle data-i="${i}" cx="${x(i)}" cy="${y(ret[i])}" r="4.2" fill="#e0745f" stroke="#fff" stroke-width="1.5"/>`).join('')}</g>
      </svg>
      <div class="legend"><span><i style="background:#9aa5bd;height:2px"></i>Daily return</span><span><i style="background:#f7d9d2"></i>Turbulent regime</span><span><i class="lg" style="background:#5f86e0;height:3px"></i><em class="lgt" style="font-style:normal">95% VaR line (honest)</em></span><span><i style="background:#e0745f;border-radius:50%;width:10px;height:10px"></i>VaR breached</span></div>
      <div class="vz-score">
        <div class="sc-h on"><b>0</b><span>Honest · breaches so far</span></div>
        <div class="sc-i"><b>${bI.length}</b><span>Future-informed · breaches (full run)</span></div>
        <div><b>~${Math.round(N * 0.05)}</b><span>Expected at 95% (5% of ${N} days)</span></div>
      </div>
      <p class="vz-note"><b>Illustrative only.</b> Synthetic returns from a simple two-regime model, not the study’s data or results. The honest line uses only past returns; the informed line is told the true regime in advance.</p>`
    });
    const svg = $('svg', node), clip = $('.clip', svg), range = $('input', node), out = $('output', node);
    const vh = $('.var-h', svg), vi = $('.var-i', svg), dh = $('.dots-h', svg), di = $('.dots-i', svg);
    const hide = $('.hide', svg), hideLbl = $('.hide-lbl', svg), cur = $('.cursor', svg), curLbl = $('.cursor-lbl', svg);
    const scH = $('.sc-h', node), scI = $('.sc-i', node), lg = $('.lg', node), lgt = $('.lgt', node);
    let mode = 'honest', t = 130, timer = null;
    function draw() {
      const informed = mode === 'informed';
      vh.style.display = informed ? 'none' : ''; vi.style.display = informed ? '' : 'none';
      dh.style.display = informed ? 'none' : ''; di.style.display = informed ? '' : 'none';
      lg.style.background = informed ? '#4f9a82' : '#5f86e0'; lgt.textContent = informed ? '95% VaR line (future-informed)' : '95% VaR line (honest)';
      range.disabled = informed; range.style.opacity = informed ? .35 : 1;
      cur.style.display = hide.style.display = hideLbl.style.display = curLbl.style.display = informed ? 'none' : '';
      const cx = x(t);
      clip.setAttribute('width', informed ? W : cx - pad.l);
      [cur].forEach(l => { l.setAttribute('x1', cx); l.setAttribute('x2', cx); });
      curLbl.setAttribute('x', cx); hide.setAttribute('x', cx); hide.setAttribute('width', W - pad.r - cx);
      hideLbl.setAttribute('x', (cx + W - pad.r) / 2); hideLbl.style.display = (informed || W - pad.r - cx < 190) ? 'none' : '';
      $$('circle', dh).forEach(c => c.style.display = +c.dataset.i <= t ? '' : 'none');
      const seenH = bH.filter(i => i <= t).length;
      scH.querySelector('b').textContent = informed ? bH.length : seenH;
      scH.querySelector('span').textContent = informed ? 'Honest · breaches (full run)' : 'Honest · breaches so far';
      scH.classList.toggle('on', !informed); scI.classList.toggle('on', informed);
      out.textContent = 'day ' + t; setRange(range);
    }
    $$('[data-m]', node).forEach(b => b.addEventListener('click', () => {
      mode = b.dataset.m; $$('[data-m]', node).forEach(o => o.setAttribute('aria-pressed', String(o === b))); draw();
    }));
    range.addEventListener('input', () => { t = +range.value; stop(); draw(); });
    const play = $('[data-play]', node);
    function stop() { if (timer) { clearInterval(timer); timer = null; play.textContent = '▶ Play'; } }
    play.addEventListener('click', () => {
      if (timer) { stop(); return; }
      if (mode !== 'honest') { mode = 'honest'; $$('[data-m]', node).forEach(o => o.setAttribute('aria-pressed', String(o.dataset.m === 'honest'))); }
      if (t >= N - 2) t = 20;
      play.textContent = '❚❚ Pause';
      timer = setInterval(() => { t = Math.min(N - 1, t + 2); range.value = t; if (t >= N - 1) stop(); draw(); }, 40);
    });
    draw(); setRange(range);
    return node;
  }

  function modelCards() {
    const rows = [
      { name: 'Honest HMM', note: 'Fits its parameters and spots regimes using only data available at the time.', fit: [1, 0, 0], reg: [1, 1, 0], c: '#4f9a82', tag: ['is-green', 'No future information'] },
      { name: 'Future-trained HMM', note: 'Parameters are estimated using future data, but regimes are still detected as they unfold.', fit: [1, 1, 1], reg: [1, 1, 0], c: '#d9a441', tag: ['is-amber', 'Leaks into the fit'] },
      { name: 'Retrospective HMM', note: 'Also uses future data to label which regime was active — the most flattering backtest.', fit: [1, 1, 1], reg: [1, 1, 1], c: '#e0745f', tag: ['is-warm', 'Leaks everywhere'] }
    ];
    const ribbon = (a, c) => `<div class="vz-ribbon" style="--c:${c}">${['Past', 'Today', 'Future'].map((l, i) => `<span class="${a[i] ? 'on' : ''}">${l}</span>`).join('')}</div>`;
    const node = card({
      eyebrow: 'Three configurations compared',
      title: 'What each model is allowed to know',
      sub: 'The study separates what a model uses to fit its parameters from what it uses to decide which regime the market is in.',
      body: `<div class="vz-info-strip">${rows.map(r => `
        <div class="vz-info-row">
          <h4>${r.name}</h4>
          <div class="vz-ribbon-lbl"><span>Fitting parameters</span></div>${ribbon(r.fit, r.c)}
          <div class="vz-ribbon-lbl"><span>Identifying regimes</span></div>${ribbon(r.reg, r.c)}
          <p>${r.note}</p><div class="vz-tags"><span class="vz-tag ${r.tag[0]}">${r.tag[1]}</span></div>
        </div>`).join('')}</div>
        <div class="vz-tags"><span class="vz-tag">Benchmarks: historical simulation</span><span class="vz-tag">Benchmarks: GARCH-t</span></div>`
    });
    return node;
  }

  function findingBars() {
    const node = card({
      eyebrow: 'Reported results',
      title: 'How much better did the future-informed models look?',
      sub: 'Reduction in reported forecast error, compared with the honest approach. The honest HMM, by contrast, did not outperform GARCH-t.',
      body: `<div class="vz-bars">
        <div class="vz-bar"><div class="vz-bar-top"><b>95% Value-at-Risk</b><em>≈ 15% lower error</em></div><div class="vz-track"><div class="vz-fill" data-w="15" style="--c:#5f86e0"></div></div></div>
        <div class="vz-bar"><div class="vz-bar-top"><b>99% Value-at-Risk</b><em>20–27% lower error</em></div><div class="vz-track"><div class="vz-fill" data-w="20" style="--c:#8a74d6"></div><div class="vz-fill" data-w="27" style="--c:#8a74d6;opacity:.35"></div></div></div>
      </div>
      <p class="vz-note">Bar length = reported reduction (scale 0–30%). The lighter segment shows the top of the 20–27% range. Takeaway: <b>part of the apparent skill is information leakage</b>, mostly from knowing which regime was active.</p>`
    });
    seen(node, () => $$('.vz-fill', node).forEach(f => { f.style.width = (f.dataset.w / 30 * 100) + '%'; }));
    return node;
  }

  /* ======================================================================
     RESEARCH  ·  PortfolioLab
     ====================================================================== */
  modules['portfolio-lab.html'] = function () {
    afterBanner(stats([
      { to: 503, label: 'S&P 500 companies analysed' },
      { to: 2000, label: 'random ten-stock portfolios', cls: 's-green' },
      { to: 11, label: 'measurable economic forces', cls: 's-violet' },
      { text: '−0.03', label: 'sector count vs force count', cls: 's-warm' },
      { to: 0.28, dec: 2, label: 'median rank correlation w/ signals', cls: 's-amber' }
    ]));
    const pair = h('<div class="vz-pair"></div>');
    pair.append(exposureMap(), evidenceBars());
    const tc = $('.page-content > .two-col');
    if (tc) tc.after(pair); else prose().appendChild(pair);
  };

  function exposureMap() {
    const sectors = [
      ['Technology', [0, 1, 3]], ['Energy', [1, 2]], ['Financials', [0]],
      ['Industrials', [1, 2, 3]], ['Consumer', [1, 2]], ['Utilities', [0, 3]]
    ];
    const forces = ['Interest rates', 'Oil & energy prices', 'Chinese demand', 'AI investment'];
    const W = 560, rowH = 52, top = 18, sx = 0, sw = 168, fx = 392, fw = 168;
    const sy = i => top + i * rowH, fy = i => top + 18 + i * (rowH * 6 / 4 - 8);
    let edges = '', k = 0;
    sectors.forEach(([n, fs], si) => fs.forEach(fi => {
      const x1 = sx + sw, y1 = sy(si) + 20, x2 = fx, y2 = fy(fi) + 14;
      edges += `<path class="edge" data-s="${si}" data-f="${fi}" d="M${x1},${y1} C${x1 + 90},${y1} ${x2 - 90},${y2} ${x2},${y2}"/>`;
    }));
    const H = top + sectors.length * rowH;
    const node = card({
      eyebrow: 'Interactive · conceptual diagram',
      title: 'Different sectors, same underlying risks',
      sub: 'Tap sectors to build a portfolio. The right-hand column shows four of the economic forces PortfolioLab maps — and which ones several of your sectors lean on at once.',
      cls: 'vz-map',
      body: `
      <svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Sectors and economic forces">
        ${edges}
        ${sectors.map(([n], i) => `<g class="node" data-s="${i}" role="button" tabindex="0" aria-pressed="false"><rect x="${sx}" y="${sy(i)}" width="${sw}" height="40" rx="12"/><text x="${sx + sw / 2}" y="${sy(i) + 25}" text-anchor="middle" font-size="14" font-weight="600" fill="#171a22">${n}</text></g>`).join('')}
        ${forces.map((n, i) => `<g class="force" data-f="${i}"><circle class="halo" cx="${fx + 22}" cy="${fy(i) + 14}" r="30"/><circle class="core" cx="${fx + 22}" cy="${fy(i) + 14}" r="15"/><text x="${fx + 48}" y="${fy(i) + 19}" font-size="14" font-weight="600" fill="#171a22">${n}</text></g>`).join('')}
      </svg>
      <div class="vz-verdict" aria-live="polite">Pick two or more sectors to see which forces they share.</div>
      <div class="vz-tags"><button class="vz-btn" type="button" data-all>Try a “diversified” mix</button><button class="vz-btn" type="button" data-clear>Clear</button></div>
      <p class="vz-note"><b>Illustrative mapping</b> to explain the idea — not PortfolioLab’s actual scores. The real analysis scores 503 companies across 11 forces.</p>`
    });
    const sel = new Set(); const verdict = $('.vz-verdict', node);
    const nodes = $$('.node', node), fnodes = $$('.force', node), es = $$('.edge', node);
    function update() {
      const cnt = [0, 0, 0, 0];
      sel.forEach(si => sectors[si][1].forEach(f => cnt[f]++));
      nodes.forEach(n => { const on = sel.has(+n.dataset.s); n.classList.toggle('on', on); n.setAttribute('aria-pressed', on); });
      es.forEach(e => e.classList.toggle('on', sel.has(+e.dataset.s)));
      fnodes.forEach(f => { const c = cnt[+f.dataset.f]; f.classList.toggle('hit', c > 0); f.classList.toggle('shared', c > 1); });
      const hit = cnt.filter(c => c > 0).length, shared = cnt.filter(c => c > 1).length;
      if (sel.size === 0) { verdict.classList.remove('alert'); verdict.textContent = 'Pick two or more sectors to see which forces they share.'; }
      else if (sel.size === 1) { verdict.classList.remove('alert'); verdict.innerHTML = `One sector so far, touching <b>${hit}</b> of these forces. Add another to compare.`; }
      else { verdict.classList.toggle('alert', shared > 0); verdict.innerHTML = `<b>${sel.size} sectors</b>, but only <b>${hit} distinct forces</b> — and <b>${shared}</b> of them are shared by two or more sectors. More labels do not always mean more diversification.`; }
    }
    const toggle = si => { sel.has(si) ? sel.delete(si) : sel.add(si); update(); };
    nodes.forEach(n => { n.addEventListener('click', () => toggle(+n.dataset.s)); n.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(+n.dataset.s); } }); });
    $('[data-clear]', node).addEventListener('click', () => { sel.clear(); update(); });
    $('[data-all]', node).addEventListener('click', () => { sel.clear(); [0, 1, 3, 5].forEach(i => sel.add(i)); update(); });
    return node;
  }

  function evidenceBars() {
    const node = card({
      eyebrow: 'Early evidence, with limits',
      title: 'Promising — but not yet over the bar',
      sub: 'The project set its own threshold in advance. Here is how the reported results compare.',
      body: `<div class="vz-bars">
        <div class="vz-bar"><div class="vz-bar-top"><b>Share of stock-return differences explained</b><em>scores 15.5% · sectors 13.2%</em></div>
          <div class="vz-track"><div class="vz-fill" data-w="15.5" style="--c:#4f9a82"></div></div>
          <div class="vz-track" style="margin-top:.45rem"><div class="vz-fill" data-w="13.2" style="--c:#b9c6e6"></div></div>
          <div class="legend" style="display:flex;gap:1rem;font:500 .62rem/1 var(--vz-mono);letter-spacing:.06em;text-transform:uppercase;color:#6b7280"><span>● Economic-force scores</span><span style="color:#8aa0cf">● Sector classification</span></div></div>
        <div class="vz-bar"><div class="vz-bar-top"><b>Days the scores beat sector classification</b><em>55% vs 60% threshold</em></div>
          <div class="vz-track" style="margin-top:1.1rem"><div class="vz-fill" data-w="55" style="--c:#d9a441"></div><div class="vz-mark" style="left:60%"><span>Target 60%</span></div></div></div>
      </div>
      <p class="vz-note">Bars on a 0–100% scale for the second chart, 0–20% for the first. Human-scoring comparisons and a randomized study of investor decisions are still <b>future validation work</b>.</p>`
    });
    seen(node, () => $$('.vz-fill', node).forEach((f, i) => { const sc = i < 2 ? 20 : 100; f.style.width = (f.dataset.w / sc * 100) + '%'; }));
    return node;
  }

  window.__vz = { regimeSim, modelCards, findingBars, exposureMap, evidenceBars, $, $$, h, seen, countUp, stats, card, setRange, rng, id, beforeHeading, afterBanner, prose, modules, file, reduce, clamp };
  window.__vzRun = function () { try { if (modules[file]) modules[file](); } catch (e) { console.error('[visuals]', e); } };
})();
