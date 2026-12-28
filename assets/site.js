{
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const load = el => el.querySelectorAll('img[loading]').forEach(i => i.loading = 'eager');

  // One slideshow per project. Swiping, arrows, small pictures and the arrow keys all move the same scrolling strip.
  document.querySelectorAll('.show').forEach(show => {
    const track = show.querySelector('.track'), thumbs = [...show.querySelectorAll('.thumbs button')], now = show.querySelector('.now'); let at = 0, wait;
    const slides = () => [...track.children].filter(li => getComputedStyle(li).display !== 'none'); // the "on a phone" picture is left out on phones
    const mark = i => {
      const all = slides(); at = Math.max(0, Math.min(i, all.length - 1));
      thumbs.forEach((t, n) => n === at ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'));
      const text = `${at + 1} / ${all.length}`; if (now.dataset.at !== text) { now.dataset.at = text; const b = document.createElement('b'); b.textContent = text; now.replaceChildren(all[at].dataset.c, ' ', b); }
    };
    const go = i => { const n = slides().length; i = (i + n) % n; load(show); track.scrollTo({ left: i * track.clientWidth, behavior: calm.matches || Math.abs(i - at) > 1 ? 'instant' : 'smooth' }); mark(i); };
    show.onpointerenter = () => load(show);
    show.querySelector('.prev').onclick = () => go(at - 1); show.querySelector('.next').onclick = () => go(at + 1); thumbs.forEach((t, i) => t.onclick = () => go(i));
    show.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(at + d); } });
    track.addEventListener('scroll', () => { clearTimeout(wait); wait = setTimeout(() => mark(Math.round(track.scrollLeft / track.clientWidth)), 120); });
    new ResizeObserver(() => { mark(at); track.scrollTo({ left: at * track.clientWidth, behavior: 'instant' }); }).observe(track);
  });

  document.getElementById('copy').onclick = async ev => {
    const b = ev.currentTarget, was = b.textContent;
    try { await navigator.clipboard.writeText(b.dataset.mail); b.textContent = b.dataset.ok; } catch { b.textContent = b.dataset.no; }
    setTimeout(() => b.textContent = was, 1800);
  };
}
