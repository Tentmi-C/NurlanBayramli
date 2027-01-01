/* ==========================================================================
   Document viewer: opens the files listed in DOCS (site.js) on the page.
   PDFs are shown as page images from assets/documents/pages/, so they look the
   same in every browser. Photos are shown as they are. The original file is
   never changed, and every document links to it.
   To add a document: put the file in assets/documents/, add it to DOCS, add its
   page shapes (height / width) to SHAPES and, for a PDF, save each page as
   assets/documents/pages/<file name>-<page>.webp
   For the Documents page, list it in DOC_GROUPS (site.js) and save a small first page
   as assets/documents/thumbs/<file name>.webp
   Without this script, or without <dialog>, the links open the original file.
   ========================================================================== */
(function () {
  'use strict';
  const SHAPES = {
    regime: Array(13).fill(1.294), abb: [1.435], aztech: [1.415], bse: [1.413], mcdonalds: [1.415], eyba: [1.495, 1.425], judo: [1.415, 1.415], regatta: [1.414],
    aztuAward: [1.333], aztuCertificate: [.75], cesd: [.707], harvest: [1.413, 1.413], tie: [1.372, 1.372], beu: [1.413], nsu: [1.478], library: [1.305],
    autism: [1.415, 1.415], landau: [1.415], english: [1.415], maths: [1.511, 1.526], aliyev: [1.295]
  };
  // photos taken at an angle: the viewer shows a squared-up version and links to the photo it came with
  const SQUARED = { cesd: 'cesd-economics-competition-certificate-1.webp' };
  const DIR = 'assets/documents/', HASH = '#view-', ZOOMS = [1, 1.5, 2, 3];
  if (typeof HTMLDialogElement !== 'function' || !HTMLDialogElement.prototype.showModal) return;

  const keyOf = file => Object.keys(DOCS).find(k => DOCS[k][0] === file && SHAPES[k]);
  const keyFromHash = () => { const k = location.hash.startsWith(HASH) ? location.hash.slice(HASH.length) : ''; return Object.prototype.hasOwnProperty.call(SHAPES, k) && DOCS[k] ? k : ''; };
  const isPdf = k => /\.pdf$/.test(DOCS[k][0]);
  const pageSrc = (k, n) => SQUARED[k] ? `${DIR}pages/${SQUARED[k]}` : isPdf(k) ? `${DIR}pages/${DOCS[k][0].slice(0, -4)}-${n}.webp` : DIR + DOCS[k][0];

  const box = document.createElement('dialog');
  box.className = 'viewer'; box.setAttribute('aria-labelledby', 'viewer-title');
  box.innerHTML = `<div class="viewer-bar">
      <div class="viewer-name"><h2 id="viewer-title"></h2><p></p></div>
      <div class="viewer-tools">
        <div class="viewer-pages" role="group" aria-label="Pages"><button type="button" data-do="prev" aria-label="Previous page"><span aria-hidden="true">←</span></button><label><span class="sr">Go to page</span><select></select></label><button type="button" data-do="next" aria-label="Next page"><span aria-hidden="true">→</span></button></div>
        <div class="viewer-zoom" role="group" aria-label="Size"><button type="button" data-do="out" aria-label="Smaller"><span aria-hidden="true">−</span></button><output aria-live="polite"></output><button type="button" data-do="in" aria-label="Larger"><span aria-hidden="true">+</span></button></div>
        <a class="viewer-file" target="_blank" rel="noopener"></a>
      </div>
      <button type="button" class="viewer-close" data-do="close">Close</button>
    </div>
    <div class="viewer-scroll" tabindex="0" role="region"><div class="viewer-sheets"></div></div>`;
  document.body.append(box);

  const $ = s => box.querySelector(s);
  const scroll = $('.viewer-scroll'), sheets = $('.viewer-sheets'), pick = $('select'), level = $('output');
  const btn = name => $(`[data-do="${name}"]`);
  let key = '', page = 1, zoom = 0, from = null;

  // aria-disabled keeps the button in reach, so focus is not lost at the last page
  const off = (b, yes) => b.setAttribute('aria-disabled', String(yes));
  function mark() {
    const total = SHAPES[key].length;
    pick.value = String(page); off(btn('prev'), page <= 1); off(btn('next'), page >= total);
    level.textContent = Math.round(ZOOMS[zoom] * 100) + '%'; off(btn('out'), zoom === 0); off(btn('in'), zoom === ZOOMS.length - 1);
  }
  const topOf = el => el.getBoundingClientRect().top - scroll.getBoundingClientRect().top + scroll.scrollTop;
  function goTo(n) {
    page = Math.min(Math.max(n, 1), SHAPES[key].length);
    scroll.scrollTop = page === 1 ? 0 : topOf(sheets.children[page - 1]) - 12; mark();
  }
  function setZoom(n) {
    n = Math.min(Math.max(n, 0), ZOOMS.length - 1); if (n === zoom) return;
    // keep the same spot of the page in the middle of the window
    const el = sheets.children[page - 1], r = el.getBoundingClientRect(), s = scroll.getBoundingClientRect();
    const fx = (s.left + s.width / 2 - r.left) / r.width, fy = (s.top + s.height / 2 - r.top) / r.height;
    zoom = n; sheets.style.setProperty('--zoom', ZOOMS[zoom]);
    const q = el.getBoundingClientRect();
    scroll.scrollLeft += q.left + fx * q.width - (s.left + s.width / 2); scroll.scrollTop += q.top + fy * q.height - (s.top + s.height / 2); mark();
  }
  // the current page is the one that crosses the middle of the window
  scroll.addEventListener('scroll', () => {
    if (!key) return;
    const s = scroll.getBoundingClientRect(), mid = s.top + s.height / 2; let n = 1;
    Array.from(sheets.children).forEach((el, i) => { if (el.getBoundingClientRect().top <= mid) n = i + 1; });
    if (n !== page) { page = n; mark(); }
  }, { passive: true });

  function open(k) {
    const [file, title, who, when] = DOCS[k], total = SHAPES[k].length, kind = isPdf(k) ? 'PDF' : 'photo';
    key = k; page = 1; zoom = 0; sheets.style.setProperty('--zoom', 1);
    $('#viewer-title').textContent = title; $('.viewer-name p').textContent = `${who}, ${when}`;
    scroll.setAttribute('aria-label', `${title}, ${total} ${total > 1 ? 'pages' : 'page'}`);
    const a = $('.viewer-file'); a.href = DIR + file; a.innerHTML = SQUARED[k] ? 'Photo <span>before straightening</span>' : `Original <span>${kind}</span>`;
    $('.viewer-pages').hidden = total < 2;
    pick.innerHTML = SHAPES[k].map((s, i) => `<option value="${i + 1}">${i + 1} of ${total}</option>`).join('');
    sheets.innerHTML = SHAPES[k].map((s, i) => `<div class="viewer-sheet${s < 1 ? ' wide' : ''}" style="aspect-ratio:1/${s}"><img src="${pageSrc(k, i + 1)}" alt="" decoding="async"${i ? ' loading="lazy"' : ''}></div>`).join('');
    sheets.querySelectorAll('img').forEach((img, i) => {
      img.alt = total > 1 ? `${title}, page ${i + 1} of ${total}` : title;
      img.addEventListener('error', () => { const p = document.createElement('p'); p.innerHTML = `This page could not be shown here. <a href="${DIR + file}" target="_blank" rel="noopener">Open the original ${kind}</a>`; img.replaceWith(p); });
    });
    mark();
    if (!box.open) { document.documentElement.classList.add('viewing'); box.showModal(); }
    scroll.scrollTop = scroll.scrollLeft = 0; scroll.focus({ preventScroll: true });
  }
  // Escape, the Close button and the browser's Back button all end here
  box.addEventListener('close', () => {
    document.documentElement.classList.remove('viewing'); key = ''; sheets.innerHTML = '';
    if (location.hash.startsWith(HASH)) { if (history.state && history.state.viewer) history.back(); else history.replaceState(null, '', location.pathname + location.search); }
    if (from && from.isConnected) from.focus({ preventScroll: true }); from = null;
  });
  const sync = () => { const k = keyFromHash(); if (k) { if (k !== key) open(k); } else if (box.open) box.close(); };
  window.addEventListener('popstate', sync);

  // a plain click opens the viewer; ctrl, shift or middle click still open the file
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href^="' + DIR + '"]'); if (!a || box.contains(a)) return;
    const k = keyOf(a.getAttribute('href').slice(DIR.length)); if (!k) return;
    e.preventDefault(); from = a; history.pushState({ viewer: true }, '', HASH + k); open(k);
  });
  box.addEventListener('click', e => {
    const b = e.target.closest('[data-do]'); if (!b || b.getAttribute('aria-disabled') === 'true') return;
    ({ prev: () => goTo(page - 1), next: () => goTo(page + 1), out: () => setZoom(zoom - 1), in: () => setZoom(zoom + 1), close: () => box.close() })[b.dataset.do]();
  });
  pick.addEventListener('change', () => goTo(+pick.value));
  box.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target === pick) return;
    const wide = scroll.scrollWidth > scroll.clientWidth + 1;
    const act = { '+': () => setZoom(zoom + 1), '=': () => setZoom(zoom + 1), '-': () => setZoom(zoom - 1), '0': () => setZoom(0), Home: () => goTo(1), End: () => goTo(SHAPES[key].length) }[e.key]
      || (!wide && { ArrowLeft: () => goTo(page - 1), ArrowRight: () => goTo(page + 1) }[e.key]);
    if (act) { e.preventDefault(); act(); }
  });
  sync();
})();
