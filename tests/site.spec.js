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
  const ALL = { aid: 'AIDemija', len: 'Kalėdų lenktynės', nd: 'Nested Dreams', rec: 'Receptura', cut: 'TinyCutOpus', rush: 'Dodgeball Rush', crowd: 'Stadium Crowd' };
  // what is really in view, not only what the counter says
  const shown = (page, id) => page.evaluate(id => { const s = document.querySelector(`#${id} .stage`).getBoundingClientRect(), all = [...document.querySelectorAll(`#${id} .track li`)].filter(l => l.offsetWidth), i = all.findIndex(l => Math.abs(l.getBoundingClientRect().left - s.left) < 3); return `${all[i]?.dataset.c} ${i + 1} / ${all.length}`; }, id);
  const agree = async (page, id, text) => { await expect.poll(() => shown(page, id)).toContain(text); await expect.poll(async () => (await page.locator(`#${id} .now`).textContent()).replace(/\s+/g, ' ')).toBe(await shown(page, id)); };
  for (const width of [390, 1280]) for (const [id, name] of Object.entries(ALL)) test(`${name}: every picture can be reached at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 }); await page.goto('/index.html'); await expect(page.locator(`#${id} h3`)).toHaveText(name);
    const n = await page.locator(`#${id} .track li:visible`).count(); expect(n).toBeGreaterThan(1); const seen = new Set();
    for (let i = 1; i <= n; i++) { await agree(page, id, ` ${i} / ${n}`); seen.add(await shown(page, id)); await page.locator(`#${id} .next`).click(); }
    await agree(page, id, ` 1 / ${n}`); expect(seen.size).toBe(n);
  });
  test('one slideshow does not move another', async ({ page }) => { await page.goto('/index.html'); await page.click('#len .next'); await agree(page, 'len', '2 / 4'); await agree(page, 'aid', '1 / 4'); await agree(page, 'rush', '1 / 6'); });
  test('changing the window size keeps the picture', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 }); await page.goto('/index.html'); await page.click('#aid .next'); await agree(page, 'aid', 'Kursų sąrašas 2 / 4');
    for (const [w, h, t] of [[1000, 700, '2 / 4'], [390, 800, '2 / 3'], [1280, 1000, '2 / 4']]) { await page.setViewportSize({ width: w, height: h }); await agree(page, 'aid', 'Kursų sąrašas ' + t); }
  });
  test('pictures in the first screen lead to their projects', async ({ page }) => {
    await page.goto('/index.html'); const links = await page.locator('.pile a').evaluateAll(a => a.map(x => [x.getAttribute('href').slice(1), x.querySelector('img').alt])); expect(links.length).toBe(4); for (const [id, alt] of links) expect(ALL[id]).toBe(alt);
    await page.locator('.pile a[href="#len"]').click({ position: { x: 40, y: 150 } }); await expect(page.locator('#len h3')).toBeInViewport();
  });
  test('phones get phone screenshots', async ({ page }) => {
    const src = () => page.locator('#aid .track img').first().evaluate(async i => { await i.decode(); return i.currentSrc; });
    await page.setViewportSize({ width: 390, height: 800 }); await page.goto('/index.html'); expect(await src()).toContain('aid-1m.webp'); await page.setViewportSize({ width: 1280, height: 800 }); await page.reload(); expect(await src()).toContain('aid-1.webp');
  });
  test('without JavaScript every project is still visible', async ({ browser, baseURL }) => {
    const c = await browser.newContext({ javaScriptEnabled: false, baseURL }), p = await c.newPage(); await p.goto('/index.html'); for (const id in ALL) await expect(p.locator(`#${id} .track img`).first()).toBeVisible(); await expect(p.locator('.arrows:visible, .thumbs:visible')).toHaveCount(0); await c.close();
  });
  for (const url of ['/index.html', '/en/index.html']) test(`${url}: every picture loads and has its real proportions`, async ({ page }) => {
    await page.goto(url); const bad = await page.evaluate(async () => { const out = []; for (const i of document.images) { i.loading = 'eager'; i.hidden = false; await i.decode().catch(() => out.push('broken ' + i.src)); if (Math.abs(i.naturalWidth / i.naturalHeight - i.getAttribute('width') / i.getAttribute('height')) > .02) out.push('size ' + i.src); if (!i.alt && !i.closest('.thumbs') && !i.matches('.ball')) out.push('no alt ' + i.src); } return out; }); expect(bad).toEqual([]);
  });
  test('game slideshow: arrows, thumbnails, keys and swiping agree', async ({ page }) => {
    await page.goto('/index.html'); const at = () => page.locator('#rush .track').evaluate(t => Math.round(t.scrollLeft / t.clientWidth)), cur = () => page.locator('#rush .thumbs button').evaluateAll(b => b.findIndex(x => x.hasAttribute('aria-current')));
    const both = async n => { await expect.poll(at).toBe(n); await expect.poll(cur).toBe(n); };
    await page.click('#rush .next'); await both(1); await page.click('#rush .prev'); await both(0); await page.click('#rush .prev'); await both(5); await page.click('#rush .next'); await both(0); await page.click('#rush .thumbs button >> nth=3'); await both(3); await page.keyboard.press('ArrowRight'); await both(4);
    await page.locator('#rush .track').evaluate(t => t.scrollTo({ left: 2 * t.clientWidth, behavior: 'instant' })); await both(2);
  });
});
