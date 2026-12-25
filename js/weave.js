/* ==========================================================================
   The weave: every project has a 13 × 13 stepped motif, drawn the way a flat
   weave builds a picture, one knot at a time. The same motif appears on the
   home-page runner, in the project list and at the top of the project page.
   Colours: 1 = main thread, 2 = second thread, 3 = accent thread.
   ========================================================================== */
window.Weave = (function () {
  'use strict';
  const DYE = {
    madder: '#a62639', indigo: '#22336f', weld: '#e9b13b', teal: '#1e7671',
    sky: '#9cc0dd', walnut: '#5a3230', wool: '#f6eedc', rose: '#d98a86', night: '#17214b'
  };
  /* ground, thread 1, thread 2, thread 3 */
  const PALETTES = {
    indigo: ['indigo', 'wool', 'weld', 'rose'],
    madder: ['madder', 'wool', 'weld', 'night'],
    teal: ['teal', 'wool', 'weld', 'night'],
    walnut: ['walnut', 'weld', 'wool', 'sky'],
    weld: ['weld', 'night', 'madder', 'wool'],
    sky: ['sky', 'night', 'madder', 'wool']
  };

  const mirror = rows => rows.map(r => r + r.slice(0, 6).split('').reverse().join(''));       // 7 → 13 wide
  const quad = rows => { const m = mirror(rows); return m.concat(m.slice(0, 6).reverse()); }; // 7 × 7 → 13 × 13
  const plot = fn => Array.from({ length: 13 }, (_, y) => Array.from({ length: 13 }, (_, x) => fn(x, y) || '.').join(''));

  const MOTIFS = {
    // prices falling through a Value-at-Risk line
    regime: [
      '.............', '1............', '11.......1...', '111.....111..', '.111...11.11.', '..111.11...11',
      '...1111.....1', '....11.......', '2222232222222', '....33.......', '.....3.......', '.............', '.............'],
    // separate holdings joined by shared forces
    'portfolio-lab': quad(['..2....', '.222...', '22322..', '.222.1.', '..2.1.1', '...1.11', '....113']),
    // an ear of wheat
    harvest: mirror(['......2', '.....22', '...2.22', '...22.1', '.2..221', '.22...1', '..22.21', '.2..221', '.22...1', '..22.21', '....221', '......1', '.....11']),
    // a scarf, folded and fastened
    'tie-myself': mirror(['.....11', '...1111', '..11122', '.111222', '.112223', '.112233', '.111222', '..11122', '...1111', '....133', '..11133', '.111.11', '11.....']),
    // an application, reviewed
    unimatch: [
      '1111111111...', '1........1...', '1.222222.1...', '1........1...', '1.222222.1...', '1........1.33', '1.222....133.',
      '1........33..', '1.33....33...', '1..33..33....', '1...3333.1...', '1....33..1...', '1111111111...'],
    // a front page
    library: [
      '1111111111111', '1222222222221', '1222222222221', '1...........1', '1.3333.1111.1', '1.3333......1', '1.3333.1111.1',
      '1...........1', '1.1111.1111.1', '1...........1', '1.1111.1111.1', '1...........1', '1111111111111'],
    // shapes that follow a rule
    mathroutes: [
      '.111.....2...', '11111...222..', '11111...222..', '11111..22222.', '.111...22222.', '.............', '.............',
      '33333....111.', '33333...11111', '33333...11111', '33333...11111', '33333....111.', '.............'],
    // a voice
    juhuri: plot((x, y) => { const a = [1, 0, 3, 0, 5, 0, 6, 0, 4, 0, 5, 0, 2][x]; return x % 2 === 0 && Math.abs(y - 6) <= a ? (Math.abs(y - 6) <= 1 ? '3' : x % 4 ? '2' : '1') : 0; }),
    // two people and what is between them
    aramizda: plot((x, y) => { const a = Math.abs(x - 4) + Math.abs(y - 6) <= 4, b = Math.abs(x - 8) + Math.abs(y - 6) <= 4; return a && b ? '3' : a ? '1' : b ? '2' : 0; }),
    // steps to an open door
    rehabilitation: [
      '.........222.', '.........222.', '.........232.', '.........222.', '.......11111.', '.......11111.', '.....1111111.',
      '.....1111111.', '...111111111.', '...111111111.', '.11111111111.', '.11111111111.', '.............'],
    // a semicolon
    sat: [
      '.............', '.....111.....', '.....111.....', '.....111.....', '.............', '.............', '.....222.....',
      '.....222.....', '.....222.....', '......22.....', '.....22......', '....22.......', '.............'],
    // an open book
    maaseh: mirror(['......3', '.....3.', '......3', '.......', '111....', '11111.1', '1222111', '1111221', '1222111', '1111221', '1222111', '1111111', '..11111']),
    // coins, stacked by purchase
    'purchase-schedules': [
      '..........33.', '.............', '.........111.', '.........222.', '.........111.', '.....111.222.', '.....222.111.',
      '.....111.222.', '.111.222.111.', '.222.111.222.', '.111.222.111.', '.222.111.222.', '.............'],
    // a pitch
    'twelfth-player': quad(['1111111', '1.....1', '1.....1', '1.....1', '11...22', '21..2.1', '21..2.3']),
    // the eight-pointed star
    spark: quad(['......1', '.....11', '..11111', '..11122', '..11222', '.112233', '1122333']),
    // catalogue drawers
    'regional-archive': plot((x, y) => (x % 4 === 0 || y % 4 === 0) ? '1' : (y % 4 === 2 && x % 4 === 2) ? '3' : (((x >> 2) + (y >> 2)) % 2 ? '2' : 0)),
    // a route over a ridge
    'historical-fitness': [
      '.........3...', '.........333.', '.........333.', '.........3...', '........121..', '...1...12221.', '..121.1222221',
      '.12221222.222', '1222222.22222', '222222.222222', '22.22.2222222', '2.2..22222222', '.............'],
    // a share certificate
    'early-finance': quad(['1111111', '1.....2', '1.2..22', '1....23', '1...2.3', '1..2..3', '122.333']),
    // two speakers: the ram's-horn pair
    'history-club': mirror(['.1111..', '11..11.', '1....1.', '1.22.1.', '1..2.11', '11.2..1', '.222..1', '......1', '.....11', '....113', '...1133', '...1111', '.......']),
    // the weaver's date
    date: [
      '.............', '...111.111...', '.....1.1.1...', '...111.1.1...', '...1...1.1...', '...111.111...', '.............',
      '...222.222...', '.....2.2.....', '...222.222...', '...2...2.2...', '...222.222...', '.............']
  };

  function runs(rows, fill) {
    let out = '';
    rows.forEach((row, y) => {
      let x = 0;
      while (x < row.length) {
        const c = row[x]; let n = 1;
        while (row[x + n] === c) n++;
        if (c !== '.') out += `<rect x="${x + 1}" y="${y + 1}" width="${n}" height="1" fill="${fill[+c]}"/>`;
        x += n;
      }
    });
    return out;
  }
  function svg(id, dye = 'indigo', cls = 'motif') {
    const p = PALETTES[dye].map(k => DYE[k]);
    return `<svg class="${cls}" viewBox="0 0 15 15" shape-rendering="crispEdges" aria-hidden="true" focusable="false"><rect width="15" height="15" fill="${p[0]}"/>${runs(MOTIFS[id] || MOTIFS.spark, p)}</svg>`;
  }
  return { svg, DYE, PALETTES, MOTIFS };
})();
