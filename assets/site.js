{
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const load = el => el.querySelectorAll('img[loading]').forEach(i => i.loading = 'eager');

  // Swiping, arrows, small pictures and the arrow keys all move the same scrolling strip.
  // The strip of websites stops at its ends, the game pictures (.loop) start over.
  document.querySelectorAll('.show').forEach(show => {
    const track = show.querySelector('.track'), slides = [...track.children], thumbs = [...show.querySelectorAll('.thumbs button')], now = show.querySelector('.now'), [prev, next] = show.querySelectorAll('.arrows button'), loop = show.classList.contains('loop');
    const place = i => Math.min(slides[i].offsetLeft - slides[0].offsetLeft, track.scrollWidth - track.clientWidth); // the last slide may stop at the right edge
    const nearest = () => slides.reduce((best, _, i) => Math.abs(place(i) - track.scrollLeft) < Math.abs(place(best) - track.scrollLeft) ? i : best, 0);
    let at = 0, wait;
    const mark = i => {
      at = i; thumbs.forEach((t, n) => n === at ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'));
      if (!loop) { prev.setAttribute('aria-disabled', at === 0); next.setAttribute('aria-disabled', at === slides.length - 1); }
      const text = `${at + 1} / ${slides.length}`; if (now.dataset.at !== text) { now.dataset.at = text; const b = document.createElement('b'); b.textContent = text; now.replaceChildren(...slides[at].dataset.c ? [slides[at].dataset.c + '\u2002'] : [], b); }
    };
    const go = i => { i = loop ? (i + slides.length) % slides.length : Math.max(0, Math.min(i, slides.length - 1)); load(show); track.scrollTo({ left: place(i), behavior: calm.matches || Math.abs(i - at) > 1 ? 'instant' : 'smooth' }); mark(i); };
    show.onpointerenter = () => load(show);
    prev.onclick = () => go(at - 1); next.onclick = () => go(at + 1); thumbs.forEach((t, i) => t.onclick = () => go(i));
    show.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(at + d); } });
    track.addEventListener('scroll', () => { clearTimeout(wait); wait = setTimeout(() => mark(nearest()), 120); });
    // A link to a slide (the pictures in the first screen, or an address ending with #nd) opens that slide.
    slides.forEach((s, i) => s.id && document.querySelectorAll(`a[href="#${s.id}"]`).forEach(a => a.onclick = e => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); go(i); track.focus({ preventScroll: true }); show.scrollIntoView(); }));
    mark(nearest()); const asked = slides.findIndex(s => s.id && '#' + s.id === location.hash); if (asked > 0) go(asked);
    new ResizeObserver(() => track.scrollTo({ left: place(at), behavior: 'instant' })).observe(track);
  });

  document.getElementById('copy').onclick = async ev => {
    const b = ev.currentTarget, was = b.textContent;
    try { await navigator.clipboard.writeText(b.dataset.mail); b.textContent = b.dataset.ok; } catch { b.textContent = b.dataset.no; }
    setTimeout(() => b.textContent = was, 1800);
  };
}
