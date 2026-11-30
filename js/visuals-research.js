/* ==========================================================================
   Research visualisations. Every number in here comes from the paper
   "Does Look-Ahead Bias Fake Good Risk Forecasts?" (tables I, II, IV, V,
   the crisis/calm split and the robustness suite).
   ========================================================================== */
(function () {
  'use strict';
  const V = window.__vz; if (!V) return;
  const { $, $$, h, seen, card, setRange, reduce } = V;

  const IDX = ['S&P 500', 'FTSE 100', 'Nikkei 225', 'DAX'];
  const COL = { A: '#4f9a82', B: '#d9a441', C: '#e0745f', HS: '#9aa5bd', G: '#5f86e0', L95: '#5f86e0', L99: '#8a74d6' };
  const f1 = v => (Math.round(v * 10) / 10).toFixed(1);

  /* ---------- generic grouped column chart (HTML + CSS, animates on update) ---------- */
  function groupChart({ groups, series, min = 0, max = 100, ticks, unit = '%', height = 300, valFmt }) {
    const pos = v => ((v - min) / (max - min)) * 100;
    const root = h(`<div class="vz-cc" style="--ch:${height}px">
      <div class="vz-cc-axis">${ticks.map(t => `<span style="bottom:${pos(t)}%">${t}${unit}</span>`).join('')}</div>
      <div class="vz-cc-plot">${ticks.map(t => `<i class="vz-cc-grid ${t === 0 ? 'zero' : ''}" style="bottom:${pos(t)}%"></i>`).join('')}
        <div class="vz-cc-groups">${groups.map(g => `<div class="vz-cc-g"><div class="vz-cc-bars">${series.map((s, si) => `
          <div class="vz-cc-bar" tabindex="0" style="--c:${s.color}"><i class="fill"></i><i class="ci"></i><b class="val"></b></div>`).join('')}</div>
          <div class="vz-cc-lab">${g}</div></div>`).join('')}</div>
      </div></div>`);
    const bars = $$('.vz-cc-bar', root);
    function set(data) { // data[g][s] = {v, lo, hi, sig, tip}
      let k = 0;
      data.forEach(row => row.forEach(d => {
        const el = bars[k++]; const z = pos(0);
        el.style.setProperty('--b', z + '%');
        el.style.setProperty('--hh', Math.max(pos(d.v) - z, 0.4) + '%');
        const hasCI = d.lo !== undefined;
        el.classList.toggle('has-ci', hasCI);
        if (hasCI) { el.style.setProperty('--lo', pos(d.lo) + '%'); el.style.setProperty('--ch2', (pos(d.hi) - pos(d.lo)) + '%'); }
        el.style.setProperty('--top', (hasCI ? pos(d.hi) : pos(d.v)) + '%');
        el.querySelector('.val').textContent = (valFmt ? valFmt(d) : f1(d.v) + unit) + (d.sig ? '*' : '');
        el.setAttribute('aria-label', d.tip || ''); el.title = d.tip || '';
      }));
    }
    const legend = h(`<div class="vz-cc-legend">${series.map(s => `<span><i style="background:${s.color}"></i>${s.name}</span>`).join('')}</div>`);
    return { root, set, legend };
  }
  const animateIn = el => seen(el, () => requestAnimationFrame(() => el.classList.add('in')), .2);

  /* ======================================================================
     1 · The hindsight premium (hero chart, replaces the photo)
     ====================================================================== */
  const T2 = { // Table II: [mean, lo, hi, sig]
    C: { 95: [[15.3, 11.8, 18.5, 1], [14.6, 11.7, 17.4, 1], [15.0, 12.0, 17.9, 1], [14.7, 12.0, 17.4, 1]], 99: [[20.5, 13.1, 27.1, 1], [23.4, 17.6, 28.9, 1], [24.2, 18.5, 28.7, 1], [27.1, 21.6, 31.9, 1]] },
    Cmild: { 95: [[13.2, 9.7, 16.2, 1], [12.8, 10.0, 15.4, 1], [12.8, 9.9, 15.6, 1], [13.1, 10.5, 15.6, 1]], 99: [[19.2, 11.7, 25.8, 1], [21.8, 16.0, 27.3, 1], [22.3, 16.3, 27.1, 1], [25.6, 20.0, 30.5, 1]] },
    B: { 95: [[2.1, -1.2, 4.9, 0], [1.3, -1.0, 3.4, 0], [2.3, -0.4, 4.9, 0], [1.5, -1.2, 4.3, 0]], 99: [[4.2, -4.0, 10.7, 0], [6.7, 0.5, 12.5, 0], [8.6, 1.1, 14.6, 1], [10.1, 3.0, 16.4, 1]] }
  };
  const VERS = {
    C: { btn: 'Total hindsight (C vs A)', note: 'Full-sample parameters <b>and</b> smoothed regimes. Every interval excludes zero, in every market and at both levels.' },
    Cmild: { btn: 'Smoothed, shifted 1 day (C-mild vs A)', note: 'Pushing the smoothed state forward one day looks “less direct”, yet it keeps <b>85–89%</b> of the 95% premium and <b>92–95%</b> of the 99% premium.' },
    B: { btn: 'Parameters only (B vs A)', note: 'Full-sample parameters alone add little at 95% (1.3–2.3%, never significant). At 99% the gain is larger, but B also trains on a longer history, so it is not a pure measure of parameter leakage.' }
  };
  function hindsightHero() {
    const ch = groupChart({ groups: IDX, series: [{ name: '95% VaR', color: COL.L95 }, { name: '99% VaR', color: COL.L99 }], min: -5, max: 35, ticks: [0, 10, 20, 30], height: 300 });
    const node = card({
      eyebrow: 'The headline result · from the paper’s Table II',
      title: 'How much better does hindsight make the same model look?',
      sub: 'Percentage reduction in quantile loss versus the honest real-time model (Version A), 2005–2025. Whiskers are 95% moving-block bootstrap intervals. Choose which kind of hindsight to compare.',
      cls: 'vz-hero',
      body: `<div class="vz-seg" role="group" aria-label="Which comparison">${Object.keys(VERS).map((k, i) => `<button type="button" data-k="${k}" aria-pressed="${i === 0}">${VERS[k].btn}</button>`).join('')}</div>
        <div class="vz-cc-wrap"></div><div class="vz-verdict" aria-live="polite" style="margin-top:.4rem"></div>
        <p class="vz-note">* = unadjusted Diebold–Mariano p &lt; 0.05, as marked in the paper. Hover or focus a bar for the exact interval.</p>`
    });
    $('.vz-cc-wrap', node).append(ch.root, ch.legend);
    const verdict = $('.vz-verdict', node);
    function show(k) {
      $$('[data-k]', node).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
      ch.set(IDX.map((n, i) => [95, 99].map(l => { const d = T2[k][l][i]; return { v: d[0], lo: d[1], hi: d[2], sig: d[3], tip: `${n}, ${l}% VaR: ${f1(d[0])}% (95% CI ${f1(d[1])} to ${f1(d[2])})` }; })));
      verdict.innerHTML = VERS[k].note;
    }
    $$('[data-k]', node).forEach(b => b.addEventListener('click', () => show(b.dataset.k)));
    show('C'); animateIn(ch.root);
    return node;
  }

  /* ======================================================================
     2 · Four information sets (Versions A, B, C, C-mild)
     ====================================================================== */
  function modelCards() {
    const rows = [
      { n: 'Version A', t: 'Honest rolling HMM', d: 'Refit every 21 days on a rolling 1,000-day window. Regimes are filtered using returns only up to yesterday.', fit: [1, 0, 0], reg: [1, 1, 0], c: COL.A, tag: ['is-green', 'Real-time'] },
      { n: 'Version B', t: 'Future-trained HMM', d: 'Parameters estimated once on the full 1990–2025 sample, but regimes still filtered sequentially.', fit: [1, 1, 1], reg: [1, 1, 0], c: COL.B, tag: ['is-amber', 'Parameters leak'] },
      { n: 'Version C', t: 'Retrospective HMM', d: 'Full-sample parameters and smoothed probabilities: later returns help label earlier regimes.', fit: [1, 1, 1], reg: [1, 1, 1], c: COL.C, tag: ['is-warm', 'Leaks everywhere'] },
      { n: 'Version C-mild', t: 'Smoothed, projected a day', d: 'Smoothed probability for t − 1 is projected forward. Less direct, but still conditions on the full sample.', fit: [1, 1, 1], reg: [1, 1, 1], c: '#c9617a', tag: ['is-warm', 'Still leaks'] }
    ];
    const rib = (a, c) => `<div class="vz-ribbon" style="--c:${c}">${['Past', 'Today', 'Future'].map((l, i) => `<span class="${a[i] ? 'on' : ''}">${l}</span>`).join('')}</div>`;
    return card({
      eyebrow: 'Four information sets compared',
      title: 'What each version is allowed to know',
      sub: 'The experiment changes only what information reaches the model: the data used to fit its parameters, and the data used to decide which regime the market is in. Benchmarks: historical simulation and GARCH(1,1)-t.',
      body: `<div class="vz-info-strip c4">${rows.map(r => `<div class="vz-info-row"><div class="vz-eyebrow" style="margin-bottom:.3rem">${r.n}</div><h4>${r.t}</h4>
        <div class="vz-ribbon-lbl"><span>Fitting parameters</span></div>${rib(r.fit, r.c)}
        <div class="vz-ribbon-lbl"><span>Identifying regimes</span></div>${rib(r.reg, r.c)}
        <p>${r.d}</p><div class="vz-tags"><span class="vz-tag ${r.tag[0]}">${r.tag[1]}</span></div></div>`).join('')}</div>`
    });
  }

  /* ======================================================================
     3 · Calibration and loss (S&P 500, Table I)
     ====================================================================== */
  const T1 = [ // name, colour, breach95, breach99, loss95, loss99
    ['A · Honest rolling HMM', COL.A, 5.70, 1.95, 0.1379, 0.0463],
    ['B · Future-trained HMM', COL.B, 5.96, 1.82, 0.1351, 0.0444],
    ['C · Retrospective HMM', COL.C, 4.49, 1.00, 0.1168, 0.0368],
    ['Historical simulation', COL.HS, 5.49, 1.78, 0.1459, 0.0491],
    ['GARCH(1,1)-t', COL.G, 6.78, 1.78, 0.1256, 0.0368]
  ];
  function calibration() {
    let metric = 'breach', level = 95;
    const node = card({
      eyebrow: 'S&P 500 · 2005–2025 · 5,283 forecast days · paper’s Table I',
      title: 'Look calibrated, or be calibrated?',
      sub: 'How often each method’s Value-at-Risk line is broken, and how much quantile loss it racks up.',
      body: `<div class="controls" style="display:flex;flex-wrap:wrap;gap:.7rem 1rem;margin-bottom:1rem">
          <div class="vz-seg" role="group" aria-label="Metric"><button data-m="breach" type="button" aria-pressed="true">Breach rate</button><button data-m="loss" type="button" aria-pressed="false">Quantile loss</button></div>
          <div class="vz-seg" role="group" aria-label="VaR level"><button data-l="95" type="button" aria-pressed="true">95% VaR</button><button data-l="99" type="button" aria-pressed="false">99% VaR</button></div></div>
        <div class="vz-hb"></div><div class="vz-verdict" aria-live="polite"></div>`
    });
    const box = $('.vz-hb', node), verdict = $('.vz-verdict', node);
    function paint() {
      const col = metric === 'breach' ? (level === 95 ? 2 : 3) : (level === 95 ? 4 : 5);
      const max = metric === 'breach' ? (level === 95 ? 8 : 2.4) : (level === 95 ? 0.16 : 0.055);
      const target = metric === 'breach' ? level === 95 ? 5 : 1 : null;
      const fmt = v => metric === 'breach' ? v.toFixed(2) + '%' : v.toFixed(4);
      box.innerHTML = `<div class="vz-hbrows">${T1.map((r, ri) => `<div class="vz-hbrow"><span class="n">${r[0]}</span><div class="vz-track"><div class="vz-fill" style="--c:${r[1]};--w:${(r[col] / max * 100).toFixed(1)}%"></div>${target ? `<div class="vz-mark" style="left:${target / max * 100}%">${ri === 0 ? `<span>${target}% target</span>` : ''}</div>` : ''}</div><b>${fmt(r[col])}</b></div>`).join('')}</div>`;
      requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('in')));
      box.classList.remove('in'); void box.offsetWidth; requestAnimationFrame(() => box.classList.add('in'));
      if (metric === 'breach' && level === 99) { verdict.classList.add('alert'); verdict.innerHTML = 'Honest A breaches on <b>1.95%</b> of days, nearly twice the 1% target, and is rejected by Kupiec (p &lt; 0.001). Version C hits <b>1.00%</b> (p = 0.981), so it <em>looks</em> perfectly calibrated, yet it still fails Christoffersen’s independence test (p = 0.008): its breaches cluster in 2008, 2020 and 2022.'; }
      else if (metric === 'breach') { verdict.classList.remove('alert'); verdict.innerHTML = 'At 95%, breach rates run from <b>4.49%</b> (Version C) to <b>6.78%</b> (GARCH-t) against a 5% target. Hindsight pulls Version C below the target line.'; }
      else if (level === 95) { verdict.classList.remove('alert'); verdict.innerHTML = 'Lower is better. Hindsight cuts the HMM’s loss from <b>0.1379</b> to <b>0.1168</b>, the 15.3% premium. The honest HMM is beaten by GARCH(1,1)-t (0.1256) but beats historical simulation (0.1459).'; }
      else { verdict.classList.remove('alert'); verdict.innerHTML = 'Lower is better. Version C’s 0.0368 matches GARCH(1,1)-t at this precision, but only because it uses hindsight. The honest model sits at <b>0.0463</b>.'; }
    }
    $$('[data-m]', node).forEach(b => b.addEventListener('click', () => { metric = b.dataset.m; $$('[data-m]', node).forEach(o => o.setAttribute('aria-pressed', String(o === b))); paint(); }));
    $$('[data-l]', node).forEach(b => b.addEventListener('click', () => { level = +b.dataset.l; $$('[data-l]', node).forEach(o => o.setAttribute('aria-pressed', String(o === b))); paint(); }));
    paint();
    return node;
  }

  /* ======================================================================
     4 · Basel traffic light (Table IV)
     ====================================================================== */
  const T4 = [[60.3, 64.8, 83.9, 55.7, 48.7], [67.5, 71.7, 93.2, 49.0, 60.3], [63.5, 75.5, 94.8, 58.6, 65.0], [64.6, 68.9, 86.2, 53.1, 74.8]];
  function basel() {
    const names = ['A · Honest', 'B · Future-trained', 'C · Retrospective', 'Historical sim.', 'GARCH-t'], cols = [COL.A, COL.B, COL.C, COL.HS, COL.G];
    const ch = groupChart({ groups: IDX, series: names.map((n, i) => ({ name: n, color: cols[i] })), min: 0, max: 100, ticks: [0, 25, 50, 75, 100], height: 280 });
    ch.set(T4.map((row, gi) => row.map((v, si) => ({ v, tip: `${IDX[gi]}, ${names[si]}: green zone in ${v}% of 250-day windows` }))));
    const node = card({
      eyebrow: 'Regulatory backtest · historical Basel traffic light · paper’s Table IV',
      title: 'Hindsight makes a risk model look safer to regulators',
      sub: 'Share of rolling 250-day windows spent in the green zone (0–4 breaches at 99% VaR). A higher bar looks better, which is exactly why leaked information is a problem.',
      body: `<div class="vz-cc-wrap"></div>
        <div class="vz-score">
          <div class="on"><b>60–68%</b><span>Honest A · green-zone windows</span></div>
          <div class="on"><b>84–95%</b><span>Version C · green-zone windows</span></div>
          <div><b>7.0–14.0%</b><span>Honest A · red-zone windows</span></div>
          <div><b>3.28 → 3.12</b><span>Illustrative S&amp;P multiplier, A → C</span></div></div>
        <p class="vz-note">The multipliers are illustrative historical figures, not actual bank capital requirements. Rolling windows overlap, so these are diagnostics rather than independent capital decisions.</p>`
    });
    $('.vz-cc-wrap', node).append(ch.root, ch.legend); animateIn(ch.root);
    return node;
  }

  /* ======================================================================
     5 · Where the hindsight premium hides (Table V + schematic)
     ====================================================================== */
  function mechanism() {
    const node = card({
      eyebrow: 'Mechanism · paper’s Table V',
      title: 'A small slice of time carries most of the bias',
      sub: 'The 20 trading days after a regime switch are only about a fifth of the sample, yet they generate more than half of the hindsight premium.',
      body: `<div class="vz-split">
          <div><div class="vz-split-l"><b>Share of forecast days</b><em>S&amp;P 500 · 22.4% (range 21–24% across indices)</em></div>
            <div class="vz-track tall"><div class="vz-fill" style="--c:#e0745f;--w:22.4%"></div></div></div>
          <div><div class="vz-split-l"><b>Share of the hindsight premium</b><em>S&amp;P 500 · 58.2% (range 51–69% across indices)</em></div>
            <div class="vz-track tall"><div class="vz-fill" style="--c:#e0745f;--w:58.2%"></div></div></div></div>
        <div class="vz-score" style="margin-top:1.2rem">
          <div><b>25–39%</b><span>Local premium near switches</span></div><div><b>7–22%</b><span>Local premium elsewhere</span></div>
          <div><b>1–3 days</b><span>Median detection delay</span></div><div><b>5.8–13.7</b><span>Mean delay in days (long right tail)</span></div></div>
        <div class="vz-lag"><div class="vz-eyebrow" style="margin:1.4rem 0 .5rem">Schematic · why the honest model lags</div>
          <div class="controls" style="display:flex;flex-wrap:wrap;gap:.7rem 1.2rem;align-items:center;margin-bottom:.6rem">
            <div class="vz-range" style="flex:1;min-width:220px"><label>Detection delay <output>3 days</output></label><input type="range" min="0" max="15" value="3" aria-label="Detection delay in days"></div>
            <div class="vz-seg"><button type="button" data-d="2">Median (≈2)</button><button type="button" data-d="8">S&amp;P 500 mean (≈8)</button></div></div>
          <div class="vz-cc-legend" style="justify-content:flex-start;margin-bottom:.3rem"><span><i style="background:#e0745f"></i>Retrospective (smoothed): knows at once</span><span><i style="background:#4f9a82"></i>Honest (filtered): catches up later</span></div><svg viewBox="0 0 560 190" role="img" aria-label="Schematic of a regime onset: the smoothed probability jumps immediately, the filtered probability catches up after a delay">
            <rect class="win" x="0" y="20" width="0" height="130" fill="#f7d9d2" opacity=".5"/>
            <line x1="40" x2="540" y1="150" y2="150" stroke="#cfd7ea"/><line x1="40" x2="540" y1="85" y2="85" stroke="#e1e6f0" stroke-dasharray="4 5"/>
            <text x="34" y="89" text-anchor="end" font-size="10" fill="#8a93a6" class="mono">0.5</text>
            <path class="gap" d="" fill="#e0745f" opacity=".28"/>
            <path class="ret" d="" fill="none" stroke="#e0745f" stroke-width="3"/><path class="hon" d="" fill="none" stroke="#4f9a82" stroke-width="3"/>
            <line class="sw" x1="0" x2="0" y1="20" y2="150" stroke="#171a22" stroke-dasharray="3 4"/>
            <text class="swl mono" y="168" font-size="10" text-anchor="middle" fill="#171a22">SWITCH</text>
            
          </svg>
          <p class="vz-note">Schematic, not data. The pink band is the 20 trading days after the switch. The red area is the stretch where the honest model still treats a storm as calm, so its VaR is too low and breaches cluster.</p></div>`
    });
    const svg = $('svg', node), rng = $('input', node), out = $('output', node);
    const X = d => 40 + (d + 10) / 40 * 500, Y = p => 150 - p * 130;
    function draw() {
      const d = +rng.value; out.textContent = d + (d === 1 ? ' day' : ' days'); setRange(rng);
      let ret = '', hon = '', gap = '';
      const pts = []; for (let t = -10; t <= 30; t += .5) { const r = 1 / (1 + Math.exp(-6 * t)); const hh = d === 0 ? r : 1 / (1 + Math.exp(-(t - d) * 0.9)); pts.push([t, r, hh]); }
      ret = pts.map(([t, r], i) => (i ? 'L' : 'M') + X(t).toFixed(1) + ',' + Y(r).toFixed(1)).join('');
      hon = pts.map(([t, , hh], i) => (i ? 'L' : 'M') + X(t).toFixed(1) + ',' + Y(hh).toFixed(1)).join('');
      gap = ret + pts.slice().reverse().map(([t, , hh]) => 'L' + X(t).toFixed(1) + ',' + Y(hh).toFixed(1)).join('') + 'Z';
      $('.ret', svg).setAttribute('d', ret); $('.hon', svg).setAttribute('d', hon); $('.gap', svg).setAttribute('d', gap);
      $('.win', svg).setAttribute('x', X(0)); $('.win', svg).setAttribute('width', X(20) - X(0));
      $('.sw', svg).setAttribute('x1', X(0)); $('.sw', svg).setAttribute('x2', X(0)); $('.swl', svg).setAttribute('x', X(0));
    }
    rng.addEventListener('input', draw);
    $$('[data-d]', node).forEach(b => b.addEventListener('click', () => { rng.value = b.dataset.d; draw(); }));
    draw(); $$('.vz-fill', node).forEach(f => { f.parentNode.classList.add('vz-grow'); }); animateIn($('.vz-split', node));
    return node;
  }

  /* ======================================================================
     6 · Crisis vs calm (S&P 500)
     ====================================================================== */
  function crisisCalm() {
    const data = { 95: [[{ v: 24.2 }, { v: 9.9 }], [{ v: 3, approx: 1 }, { v: 17.4 }]], 99: [[{ v: 51.7 }, { v: 10.9 }], [{ v: 3, approx: 1 }, { v: 25.9 }]] };
    const ch = groupChart({ groups: ['Crisis periods · 554 days', 'Calm periods · 4,729 days'], series: [{ name: 'GARCH(1,1)-t vs Honest A', color: COL.G }, { name: 'Version C (hindsight) vs Honest A', color: COL.C }], min: 0, max: 60, ticks: [0, 20, 40, 60], height: 260, valFmt: d => (d.approx ? '≈' : '') + f1(d.v) + '%' });
    const node = card({
      eyebrow: 'S&P 500 · reduction in quantile loss versus Honest A',
      title: 'When does hindsight help? Mostly when nothing is happening',
      sub: 'Crises: Sep 2008–Jun 2009, mid-Feb–Jun 2020 and all of 2022. In crises GARCH(1,1)-t dominates. In calm periods hindsight wins by tightening VaR just before a downturn and loosening it promptly afterwards.',
      body: `<div class="vz-seg" role="group" aria-label="VaR level" style="margin-bottom:.8rem"><button type="button" data-l="95" aria-pressed="true">95% VaR</button><button type="button" data-l="99" aria-pressed="false">99% VaR</button></div><div class="vz-cc-wrap"></div>
        <p class="vz-note">GARCH-t’s calm-period gain is reported as “roughly 3%” in the paper, so it is drawn as ≈3%.</p>`
    });
    $('.vz-cc-wrap', node).append(ch.root, ch.legend);
    const show = l => { $$('[data-l]', node).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.l === l))); ch.set(data[l].map((row, gi) => row.map((d, si) => ({ v: d.v, approx: d.approx, tip: `${gi ? 'Calm' : 'Crisis'}, ${l}% VaR, ${si ? 'Version C' : 'GARCH-t'}: ${d.approx ? '≈' : ''}${d.v}% lower loss than Honest A` })))); };
    $$('[data-l]', node).forEach(b => b.addEventListener('click', () => show(+b.dataset.l)));
    show(95); animateIn(ch.root);
    return node;
  }

  /* ======================================================================
     7 · Does it hold up? Robustness suite
     ====================================================================== */
  function robustness() {
    const rows = [
      ['Baseline (1,000-day window, 2 regimes)', [15.3, 15.3], [20.5, 20.5]],
      ['500-day window', [15.6, 15.6], [21.9, 21.9]],
      ['1,500-day window', [15.9, 15.9], [21.5, 21.5]],
      ['Other random seeds (10, 20, 30, 40)', [15.2, 15.8], [20.4, 20.6]],
      ['Three regimes instead of two', [19.8, 19.8], [29.7, 29.7]],
      ['Fat-tailed empirical emissions (4 indices)', [14.2, 14.7], [21.2, 25.4]],
      ['Independent statsmodels re-implementation', [15.8, 15.8], [21.6, 21.6]]
    ];
    const P = v => (v / 35 * 100).toFixed(2);
    const node = card({
      eyebrow: 'Robustness suite · paper’s Table VI',
      title: 'Does the finding survive when the setup changes?',
      sub: 'The hindsight premium (C vs A) under seven alternative choices. Dots show the S&P 500 result; bars span ranges where several runs were reported.',
      body: `<div class="vz-rob"><div class="vz-rob-head"><span></span><div class="vz-rob-axis">${[0, 10, 20, 30].map(t => `<em style="left:${P(t)}%">${t}%</em>`).join('')}</div></div>
        ${rows.map(r => `<div class="vz-rob-row"><span class="n">${r[0]}</span><div class="vz-rob-plot">${[0, 10, 20, 30].map(t => `<i style="left:${P(t)}%"></i>`).join('')}
          ${[[r[1], COL.L95, '95%'], [r[2], COL.L99, '99%']].map(([[a, b], c, l]) => `<span class="rng" style="left:${P(a)}%;width:${Math.max(P(b) - P(a), 0)}%;--c:${c}"></span><span class="dot" style="left:${P(a)}%;--c:${c}" title="${l} VaR: ${a}${b !== a ? '–' + b : ''}%"></span>${b !== a ? `<span class="dot" style="left:${P(b)}%;--c:${c}" title="${l} VaR: ${b}%"></span>` : ''}`).join('')}</div></div>`).join('')}</div>
        <div class="vz-legend-row" style="margin-top:.9rem"><span><em style="background:${COL.L95}"></em>95% VaR</span><span><em style="background:${COL.L99}"></em>99% VaR</span></div>
        <div class="vz-tags"><span class="vz-tag is-green">Positive in all 32 index × period × level cells</span><span class="vz-tag is-blue">31 of 32 intervals exclude zero</span></div>
        <p class="vz-note">Subperiods: 2005–09, 2010–14, 2015–19 and 2020–25. The premium peaks in 2020–25 at 37.1% (DAX) and 35.8% (FTSE 100) at 99% VaR. Three regimes raise the S&amp;P 500 premium, which may reflect retrospective labelling getting easier while real-time detection gets harder.</p>`
    });
    seen(node, () => node.classList.add('in'));
    return node;
  }

  V.research = { hindsightHero, modelCards, calibration, basel, mechanism, crisisCalm, robustness };
})();
