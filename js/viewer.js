// Full-screen viewer: click or tap a screenshot to see it whole, fitted to the screen.
// The arrows (or arrow keys, or a swipe) step through the other screenshots of the same
// game; the cross, Esc, or a tap on the picture or the dark backdrop closes it.
// Index thumbnails open too, by pointer only: they repeat screenshots shown further down,
// so they don't add a stop to the keyboard tab order.
(() => {
  const SHOTS = '.shot';
  const THUMBS = '.ix-thumb img';
  const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const dlg = document.createElement('dialog');
  dlg.className = 'viewer';
  dlg.setAttribute('aria-label', 'Screenshot');
  dlg.innerHTML =
    `<button class="viewer-btn viewer-close" type="button" aria-label="Close">${icon('M6 6l12 12M18 6L6 18')}</button>` +
    '<img class="viewer-img" alt="">' +
    `<button class="viewer-btn viewer-prev" type="button" aria-label="Previous screenshot">${icon('M15 5l-7 7 7 7')}</button>` +
    `<button class="viewer-btn viewer-next" type="button" aria-label="Next screenshot">${icon('M9 5l7 7-7 7')}</button>` +
    '<p class="viewer-count small" aria-live="polite"></p>';
  document.body.append(dlg);
  const img = dlg.querySelector('.viewer-img');
  const prev = dlg.querySelector('.viewer-prev');
  const next = dlg.querySelector('.viewer-next');
  const count = dlg.querySelector('.viewer-count');

  let list = [];
  let at = 0;
  let opener = null;

  function show(i) {
    at = (i + list.length) % list.length;
    const src = list[at];
    img.src = src.currentSrc || src.src;
    img.alt = src.alt || '';
    count.textContent = list.length > 1 ? `${at + 1} / ${list.length}` : '';
  }

  function open(el) {
    const group = el.closest('.ship, .game, .index') || document.body;
    list = [...group.querySelectorAll(el.matches(THUMBS) ? THUMBS : SHOTS)];
    opener = el;
    const many = list.length > 1;
    prev.hidden = !many;
    next.hidden = !many;
    show(list.indexOf(el));
    document.documentElement.classList.add('viewer-open');
    dlg.showModal();
  }

  // Close with a short fade (the CSS fades the backdrop and the picture out on .closing).
  // Without motion, or if the fade never reports its end, it closes at once.
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let closeTimer = 0;
  function finishClose() {
    clearTimeout(closeTimer);
    dlg.removeEventListener('animationend', onFadeEnd);
    dlg.classList.remove('closing');
    if (dlg.open) dlg.close();
  }
  function onFadeEnd(e) {
    if (e.target === dlg) finishClose();
  }
  function closeViewer() {
    if (!dlg.open || dlg.classList.contains('closing')) return;
    if (still.matches) {
      dlg.close();
      return;
    }
    dlg.classList.add('closing');
    dlg.addEventListener('animationend', onFadeEnd);
    closeTimer = setTimeout(finishClose, 300);
  }
  // Esc: fade out too, instead of the browser's instant close.
  dlg.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeViewer();
  });

  dlg.addEventListener('close', () => {
    dlg.classList.remove('closing');
    document.documentElement.classList.remove('viewer-open');
    img.removeAttribute('src');
    if (opener && opener.isConnected && opener.tabIndex >= 0) opener.focus({ preventScroll: true });
    opener = null;
  });

  // Make the screenshots work as buttons for keyboard and screen-reader users.
  for (const el of document.querySelectorAll(SHOTS)) {
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', `View full screen: ${el.alt}`);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(el);
      }
    });
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest(`${SHOTS}, ${THUMBS}`);
    if (el && dlg.open && dlg.classList.contains('closing')) finishClose();
    if (el && !dlg.open) open(el);
  });

  // Any click in the viewer closes it (the picture, the backdrop, the cross), except the arrows
  // and the click a browser may send at the end of a swipe.
  let swiped = false;
  dlg.addEventListener('click', () => {
    if (swiped) {
      swiped = false;
      return;
    }
    closeViewer();
  });
  prev.addEventListener('click', (e) => { e.stopPropagation(); show(at - 1); });
  next.addEventListener('click', (e) => { e.stopPropagation(); show(at + 1); });

  dlg.addEventListener('keydown', (e) => {
    if (list.length < 2) return;
    if (e.key === 'ArrowLeft') show(at - 1);
    else if (e.key === 'ArrowRight') show(at + 1);
  });

  // Swipe left or right on a touch screen to step through.
  let sx = null;
  let sy = 0;
  dlg.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    sx = e.clientX;
    sy = e.clientY;
  });
  dlg.addEventListener('pointerup', (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx;
    const dy = e.clientY - sy;
    sx = null;
    if (list.length > 1 && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      swiped = true;
      setTimeout(() => { swiped = false; }, 400);
      show(dx < 0 ? at + 1 : at - 1);
    }
  });
})();
