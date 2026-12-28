const { test, expect } = require('@playwright/test');

const pages = ['/index.html', '/en/index.html'];

for (const width of [360, 1280]) test(`every page opens without errors or sideways scroll at ${width}px`, async ({ page }) => {
  const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  page.on('response', r => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  await page.setViewportSize({ width, height: 800 });
  for (const url of pages) { await page.goto(url); expect(await page.evaluate(() => document.documentElement.scrollWidth), url).toBeLessThanOrEqual(width); expect(await page.locator('body').innerText()).not.toMatch(/undefined|NaN|\[object/); }
  expect(errors).toEqual([]);
});

test.describe('main page', () => {
  for (const [url, lang] of [['/index.html', 'lt'], ['/en/index.html', 'en']]) test(`${lang}: local links and images exist`, async ({ page, request }) => {
    await page.goto(url); expect(await page.locator('html').getAttribute('lang')).toBe(lang);
    const urls = await page.evaluate(() => [...document.querySelectorAll('a[href],img')].map(x => x.href || x.src).filter(u => u.startsWith(location.origin)).map(u => u.split('#')[0]));
    for (const u of new Set(urls)) expect((await request.get(u)).status(), u).toBe(200);
    for (const u of await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href')).filter(h => h !== '#'))) await expect(page.locator(u)).toHaveCount(1);
  });
  test('language links lead to each other', async ({ page }) => {
    await page.goto('/index.html'); await page.click('.lang'); await expect(page.locator('h1')).toContainText('I make websites and games'); await page.click('.lang'); await expect(page.locator('h1')).toContainText('Kuriu svetaines');
  });
  test('the email link is addressed and pre-filled', async ({ page }) => {
    await page.goto('/index.html'); const href = await page.locator('.reach .btn').first().getAttribute('href');
    expect(href).toContain('mailto:' + await page.locator('.mail').first().innerText()); expect(decodeURIComponent(href)).toContain('Iki kada reikėtų:');
  });
});

test.describe('main page, projects', () => {
  const WEB = { aid: 'AIDemija', len: 'Kalėdų lenktynės', nd: 'Nested Dreams', cut: 'TinyCutOpus', num: 'Numora' }, GAMES = { rush: 'Dodgeball Rush', crowd: 'Stadium Crowd' };
  const count = (page, id) => page.locator(`#${id} .now b`).textContent();
  // is this slide really in view from edge to edge, not only according to the counter?
  const inView = (page, id) => page.locator('#' + id).evaluate(l => { const r = l.getBoundingClientRect(); return r.left >= -1 && r.right <= innerWidth + 1; });
  for (const width of [390, 820, 1280, 1920]) test(`websites: one strip, arrows reach every project and stop at the ends at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 }); await page.goto('/index.html'); const ids = Object.keys(WEB), next = page.locator('#darbai .next'), prev = page.locator('#darbai .prev');
    await expect(page.locator('#darbai h3')).toHaveText(Object.values(WEB)); await expect(prev).toHaveAttribute('aria-disabled', 'true');
    const left = await page.locator('#darbai h2').evaluate(h => h.getBoundingClientRect().left);
    for (let i = 0; i < ids.length; i++) {
      await expect.poll(() => count(page, 'darbai')).toBe(`${i + 1} / 5`); await expect.poll(() => inView(page, ids[i])).toBe(true);
      if (i < ids.length - 1) { await expect.poll(async () => Math.abs((await page.locator('#' + ids[i]).boundingBox()).x - left)).toBeLessThan(3); await next.click(); }
    }
    await expect(next).toHaveAttribute('aria-disabled', 'true'); await next.click({ force: true }); await page.waitForTimeout(200); expect(await count(page, 'darbai')).toBe('5 / 5');
    await prev.click(); await expect.poll(() => count(page, 'darbai')).toBe('4 / 5');
  });
  for (const width of [390, 820, 1280, 1920]) test(`websites: only one whole slide is shown, nothing is cut at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 }); await page.goto('/index.html'); const heights = new Set();
    for (let i = 0; i < 5; i++) {
      await expect.poll(() => count(page, 'darbai')).toBe(`${i + 1} / 5`); await expect.poll(() => page.locator('#darbai .track').evaluate((t, i) => Math.abs(t.children[i].getBoundingClientRect().left - t.getBoundingClientRect().left) < 1, i)).toBe(true); // it has stopped moving
      const r = await page.locator('#darbai .track').evaluate(async t => { const b = t.getBoundingClientRect(), part = [...t.children].filter(l => { const r = l.getBoundingClientRect(); return r.right > b.left + 1 && r.left < b.right - 1; }), s = part[0].getBoundingClientRect(); part[0].querySelectorAll('img').forEach(i => i.loading = 'eager'); await Promise.all([...part[0].querySelectorAll('img')].filter(i => i.offsetWidth).map(i => i.decode()));
        return { shown: part.length, cut: [...part[0].querySelectorAll('img,h3,p,a')].filter(x => x.offsetWidth).filter(x => { const r = x.getBoundingClientRect(); return r.left < s.left || r.right > s.right || r.top < s.top || r.bottom > s.bottom; }).length, height: Math.round(s.height) }; });
      expect(r.shown).toBe(1); expect(r.cut).toBe(0); heights.add(r.height); if (i < 4) await page.click('#darbai .next');
    }
    expect(heights.size).toBe(1); await expect(page.locator('#darbai .now')).toBeVisible();
  });
  test('websites: swiping moves the counter', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 }); await page.goto('/index.html');
    await page.locator('#darbai .track').evaluate(t => t.scrollTo({ left: 2 * (t.children[1].offsetLeft - t.children[0].offsetLeft), behavior: 'instant' })); await expect.poll(() => count(page, 'darbai')).toBe('3 / 5'); await expect.poll(() => inView(page, 'nd')).toBe(true);
  });
  for (const width of [390, 1280]) for (const [id, name] of Object.entries(GAMES)) test(`${name}: every picture can be reached at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 }); await page.goto('/index.html'); await expect(page.locator(`#${id} h3`)).toHaveText(name); const n = await page.locator(`#${id} .track li`).count();
    const at = () => page.locator(`#${id} .track`).evaluate(t => { const s = t.getBoundingClientRect().left; return [...t.children].findIndex(l => Math.abs(l.getBoundingClientRect().left - s) < 3); });
    for (let i = 0; i <= n; i++) { await expect.poll(at).toBe(i % n); await expect.poll(() => count(page, id)).toBe(`${i % n + 1} / ${n}`); await page.locator(`#${id} .next`).click(); }
  });
  test('changing the window size keeps the project', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 }); await page.goto('/index.html'); for (let k = 0; k < 2; k++) await page.click('#darbai .next'); await expect.poll(() => inView(page, 'nd')).toBe(true);
    for (const [width, height] of [[1000, 700], [390, 800], [1280, 1000]]) { await page.setViewportSize({ width, height }); await expect.poll(() => inView(page, 'nd')).toBe(true); expect(await count(page, 'darbai')).toBe('3 / 5'); }
  });
  test('pictures in the first screen lead to their projects', async ({ page }) => {
    await page.goto('/index.html'); const links = await page.locator('.pile a').evaluateAll(a => a.map(x => [x.getAttribute('href').slice(1), x.querySelector('img').alt])); expect(links.length).toBe(4); for (const [id, alt] of links) expect({ ...WEB, ...GAMES }[id]).toBe(alt);
    for (const id of ['nd', 'len', 'aid']) { await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await page.locator(`.pile a[href="#${id}"]`).click({ position: { x: 30, y: 120 } }); await expect(page.locator(`#${id} h3`)).toBeInViewport(); await expect.poll(() => inView(page, id)).toBe(true); await expect.poll(() => count(page, 'darbai')).toBe(`${Object.keys(WEB).indexOf(id) + 1} / 5`); }
  });
  test('an address with a project name opens that project', async ({ page }) => { await page.goto('/en/index.html#cut'); await expect.poll(() => count(page, 'darbai')).toBe('4 / 5'); await expect.poll(() => inView(page, 'cut')).toBe(true); });
  test('without JavaScript every project is still there', async ({ browser, baseURL }) => {
    const c = await browser.newContext({ javaScriptEnabled: false, baseURL }), p = await c.newPage(); await p.goto('/index.html'); for (const id of [...Object.keys(WEB), ...Object.keys(GAMES)]) await expect(p.locator(`#${id} img`).first()).toBeVisible(); await expect(p.locator('.arrows:visible, .thumbs:visible')).toHaveCount(0); await c.close();
  });
  for (const url of ['/index.html', '/en/index.html']) test(`${url}: every picture loads and has its real proportions`, async ({ page }) => {
    await page.goto(url); const bad = await page.evaluate(async () => { const out = []; for (const i of document.images) { i.loading = 'eager'; i.hidden = false; await i.decode().catch(() => out.push('broken ' + i.src)); if (Math.abs(i.naturalWidth / i.naturalHeight - i.getAttribute('width') / i.getAttribute('height')) > .02) out.push('size ' + i.src); if (!i.alt && !i.closest('.thumbs') && !i.matches('.ball, .small, .second')) out.push('no alt ' + i.src); } return out; }); expect(bad).toEqual([]);
  });
  test('game slideshow: arrows, thumbnails, keys and swiping agree', async ({ page }) => {
    await page.goto('/index.html'); const at = () => page.locator('#rush .track').evaluate(t => Math.round(t.scrollLeft / t.clientWidth)), cur = () => page.locator('#rush .thumbs button').evaluateAll(b => b.findIndex(x => x.hasAttribute('aria-current')));
    const both = async n => { await expect.poll(at).toBe(n); await expect.poll(cur).toBe(n); };
    await page.click('#rush .next'); await both(1); await page.click('#rush .prev'); await both(0); await page.click('#rush .prev'); await both(5); await page.click('#rush .next'); await both(0); await page.click('#rush .thumbs button >> nth=3'); await both(3); await page.keyboard.press('ArrowRight'); await both(4);
    await page.locator('#rush .track').evaluate(t => t.scrollTo({ left: 2 * t.clientWidth, behavior: 'instant' })); await both(2);
  });
});
