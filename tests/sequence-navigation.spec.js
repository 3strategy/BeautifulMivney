const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const site = path.join(__dirname, '..', '_site');
const androidSequences = require('./fixtures/android-sequences.json');
const lessons = fs.readdirSync(path.join(site, 'modelim'))
  .filter(name => /^\d\d-/.test(name)).sort();
let server, base;
test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
test.beforeAll(async () => {
  server = http.createServer((req, res) => {
    let file = path.join(site, decodeURIComponent(req.url.split('?')[0]));
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) { res.writeHead(404).end(); return; }
    res.setHeader('Content-Type', file.endsWith('.js') ? 'application/javascript' :
      file.endsWith('.css') ? 'text/css' : 'text/html');
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
test.afterAll(async () => { await new Promise(resolve => server.close(resolve)); });
test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => route.request().url().startsWith(base)
    ? route.continue() : route.abort());
});
async function open(page, index = 1) {
  await page.goto(`${base}/modelim/${lessons[index]}`);
  await readingSurface(page);
}
async function readingSurface(page) {
  await page.waitForLoadState('load');
  await page.locator('main').waitFor();
  // A plain reading surface within the actual lesson, clear of navigation links.
  await page.evaluate(() => {
    document.querySelector('#swipe-test-surface')?.remove();
    const surface = document.createElement('div');
    surface.id = 'swipe-test-surface';
    surface.textContent = 'Reading surface';
    surface.style.cssText = 'position:fixed;top:260px;left:35px;width:320px;height:180px;background:white;z-index:9999';
    document.querySelector('main').append(surface);
  });
}
async function swipe(page, from, to, { cancel = false, multi = false } = {}) {
  const session = await page.context().newCDPSession(page);
  const points = (x, y) => [{ x, y, id: 1 }, ...(multi ? [{ x: x + 20, y: y + 30, id: 2 }] : [])];
  await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: points(...from) });
  for (let step = 1; step <= 8; step++) {
    await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints:
      points(from[0] + (to[0] - from[0]) * step / 8, from[1] + (to[1] - from[1]) * step / 8) });
  }
  await session.send('Input.dispatchTouchEvent', { type: cancel ? 'touchCancel' : 'touchEnd', touchPoints: [] });
  await session.detach();
}

test('all 14 built lessons tag the correct neighbors, including boundaries', async ({ page }) => {
  expect(lessons).toHaveLength(14);
  for (let i = 0; i < lessons.length; i++) {
    await page.goto(`${base}/modelim/${lessons[i]}`);
    for (const [direction, neighbor] of [['prev', i - 1], ['next', i + 1]]) {
      const links = page.locator(`main a[data-sequence-nav="${direction}"]`);
      const arrow = page.locator(`[data-navbar-sequence="${direction}"]`);
      if (neighbor < 0 || neighbor >= lessons.length) {
        await expect(links).toHaveCount(0);
        await expect(arrow).not.toHaveAttribute('href');
      } else {
        await expect(links).toHaveCount(2);
        const destination = `/modelim/${lessons[neighbor].replace('.html', '')}`;
        for (const link of await links.all()) {
          await expect(link).toHaveAttribute('href', destination);
        }
        await expect(arrow).toHaveAttribute('href', base + destination);
      }
    }
    await expect(page.locator('script[src$="/assets/js/sequence-navigation.js"]')).toHaveCount(1);
  }
});

async function scrollPastHeading(page) {
  await page.locator('main').evaluate(main => {
    main.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
}

const { collectcircles, sqlite, rtdb } = androidSequences.chains;
const englishCircles = collectcircles.map(url => url.replace('/CollectCircles/', '/CollectCircles/en/'));
for (const [name, chain, index, nextLabel, previousLabel] of [
  ['CollectCircles Hebrew', collectcircles, 1, 'לשיעור הבא', 'לשיעור הקודם'],
  ['CollectCircles English', englishCircles, 1, 'Next lesson', 'Previous lesson'],
  ['SQLite', sqlite, 5, 'לשיעור הבא', 'לשיעור הקודם'],
  ['RTDB', rtdb, 1, 'לשיעור הבא', 'לשיעור הקודם'],
]) {
  test(`${name}: navbar arrows follow the lesson links after scrolling`, async ({ page }) => {
    const chapter = base + chain[index];
    const title = page.locator('.navbar-page-title');
    const next = title.getByRole('link', { name: nextLabel });
    const previous = title.getByRole('link', { name: previousLabel });
    await page.goto(chapter);
    await expect(title).toBeHidden();
    await scrollPastHeading(page);
    await expect(title).toBeVisible();
    await expect(next).toBeVisible();
    await expect(previous).toHaveAttribute('href', base + chain[index - 1]);
    expect((await next.boundingBox()).x).toBeLessThan((await previous.boundingBox()).x);
    await next.click();
    await expect(page).toHaveURL(url => url.pathname.replace(/\/$/, '') === chain[index + 1]);

    await scrollPastHeading(page);
    await expect(previous).toBeVisible();
    await previous.evaluate(link => link.focus({ preventScroll: true }));
    await expect(previous).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(url => url.pathname.replace(/\/$/, '') === chain[index]);
  });
}

for (const [name, chain] of Object.entries(androidSequences.chains)) {
  test(`${name}: the main swipe route is reciprocal`, async () => {
    for (let i = 0; i < chain.length; i++) {
      expect(androidSequences.pages[chain[i]]).toEqual({
        prev: chain[i - 1] || null, next: chain[i + 1] || null,
      });
    }
  });
}

test('Grade 11 Android navbar reveals the title and navigates all ten lessons after scrolling', async ({ page }) => {
  const chain = androidSequences.chains.basics;
  const title = page.locator('.navbar-page-title');
  const label = title.locator('span');
  const previous = title.getByRole('link', { name: 'לשיעור הקודם' });
  const next = title.getByRole('link', { name: 'לשיעור הבא' });
  await page.goto(base + chain[0]);
  for (let i = 0; i < chain.length; i++) {
    await page.waitForLoadState('load');
    await expect(title).toBeHidden();
    await scrollPastHeading(page);
    await expect(label).toBeVisible();
    await expect(label).toHaveText(await page.locator('.intro-header h1').innerText());
    await expect(title.getByRole('link')).toHaveCount(i === 0 || i === chain.length - 1 ? 1 : 2);
    const { x } = await label.boundingBox();
    if (i > 0) {
      await expect(previous).toHaveAttribute('href', base + chain[i - 1]);
      expect((await previous.boundingBox()).x).toBeGreaterThan(x);
    }
    if (chain[i + 1]) {
      await expect(next).toHaveAttribute('href', base + chain[i + 1]);
      expect((await next.boundingBox()).x).toBeLessThan(x);
    }
    const arrow = chain[i + 1] ? next : previous;
    const destination = chain[i + 1] || chain[i - 1];
    await arrow.evaluate(link => link.focus({ preventScroll: true }));
    await expect(arrow).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(url => url.origin + url.pathname === base + destination);
  }
});

test('Grade 11 Android maps and menu list the ten opening lessons in order', async ({ page }) => {
  const chain = androidSequences.chains.basics;
  expect(chain).toHaveLength(10);
  for (const url of ['/android/', '/android/basics/']) {
    await page.goto(base + url);
    for (const scope of ['main', '#main-navbar [data-menu-sets~="android"]:not([hidden])']) {
      const links = await page.locator(`${scope} a[href^="/android/basics/"]:not([hreflang])`)
        .evaluateAll(items => items.map(link => link.getAttribute('href')));
      expect(links.filter(href => href !== '/android/basics/'), `${url} ${scope}`).toEqual(chain);
    }
  }
});

const russianMap = '/android/basics/ru/';
const russianLessons = androidSequences.chains.basics.map(url => url.replace('/android/basics/', russianMap));

test('Grade 11 Russian map, project notices, lesson links and arrows stay in sequence', async ({ page }) => {
  await page.goto(base + russianMap);
  expect(await page.locator('.android-basics-map a').evaluateAll(links => links.map(a => a.pathname))).toEqual(russianLessons);
  for (const [i, url] of russianLessons.entries()) {
    await page.goto(base + url);
    await expect(page.locator('main')).toHaveCSS('direction', 'ltr');
    await expect(page.locator('main nav:has([data-sequence-nav]) + p strong').first()).toHaveText(i < 2 ? 'Новый проект' : 'Продолжаем в том же проекте');
    await expect(page.locator('main nav:has([data-sequence-nav]) + p code').first()).toHaveText(i === 0 ? 'ScoreCounter' : 'ScoreCounterLab');
    await expect(page.locator('a[hreflang="he"]').first()).toHaveAttribute('href', androidSequences.chains.basics[i] + '?lang=he');
    await scrollPastHeading(page);
    for (const [direction, neighbor, name] of [['prev', i - 1, 'Предыдущий урок'], ['next', i + 1, 'Следующий урок']]) {
      const links = page.locator('main a[data-sequence-nav="' + direction + '"]');
      const destination = russianLessons[neighbor];
      await expect(links).toHaveCount(destination ? 2 : 0);
      if (!destination) continue;
      for (const link of await links.all()) await expect(link).toHaveAttribute('href', destination);
      const arrow = page.locator('.navbar-page-title').getByRole('link', { name });
      await expect(arrow).toBeVisible();
      await expect(arrow).toHaveAttribute('href', base + destination);
    }
    if (i === 5 || i === 8) {
      const clip = i === 5 ? 'activity-lifecycle' : 'navigation';
      await expect(page.locator('.lesson-player[data-swipe-ignore] iframe')).toHaveAttribute('src', new RegExp('/mivney/' + clip + '/[?]lang=ru$'));
    }
  }
});

test('Grade 11 switches languages, swipes and traces the score in Russian', async ({ page }) => {
  await page.goto(base + androidSequences.chains.basics[3]);
  await page.locator('#lesson-language-preference').selectOption('ru');
  await expect(page).toHaveURL(url => url.pathname === russianLessons[3]);
  await readingSurface(page);
  await swipe(page, [100, 330], [285, 334]);
  await expect(page).toHaveURL(url => url.pathname === russianLessons[4]);
  const lab = page.locator('#score-trace[data-swipe-ignore]');
  for (const skip of [true, false]) {
    await lab.getByText('Начать заново').press('Enter');
    await lab.getByRole('checkbox').setChecked(skip);
    await lab.getByText('Добавить очко').press('Enter');
    await lab.getByText('Вычесть очко').press('Enter');
    await expect(lab.locator('strong')).toHaveText(['0', skip ? '1' : '0']);
  }
  await page.locator('#lesson-language-preference').selectOption('he');
  await expect(page).toHaveURL(url => url.pathname === androidSequences.chains.basics[4]);
});

test('Grade 11 starts a second project in lesson 2 and keeps it through lesson 10', async ({ page }) => {
  const chain = androidSequences.chains.basics;
  await page.goto(base + '/android/basics/');
  const projects = await page.locator('main table tbody td:nth-child(2)').allTextContents();
  expect(projects).toHaveLength(chain.length);
  for (const [i, path] of chain.entries()) {
    const project = i === 0 ? 'ScoreCounter' : 'ScoreCounterLab';
    const template = ['Basic Views Activity', 'Empty Views Activity'][i];
    expect(projects[i]).toBe((template ? 'פרויקט חדש' : 'ממשיכים') + ' · ' + project);
    await page.goto(base + path);
    const opening = page.locator('main nav:has([data-sequence-nav]) + p');
    await expect(opening).toHaveCount(1);
    await expect(opening.locator('code').first()).toHaveText(project);
    await expect(opening.locator('strong').first()).toHaveText(template ? 'פרויקט חדש' : 'ממשיכים באותו פרויקט');
    await expect(opening).toContainText(template || 'שיעור ' + i + '.');
  }
});

test('Grade 11 Android lesson 2 keeps its bookmarks and links to the moved sections', async ({ page }) => {
  const chain = androidSequences.chains.basics;
  await page.goto(base + chain[1]);
  await expect(page.locator('main #view-binding')).toHaveCount(1);
  for (const [id, lesson] of [['first-fragment', 8], ['navigation', 9], ['toolbar-actions', 10]]) {
    await expect(page.locator(`main #${id}`)).toHaveCount(1);
    await expect(page.locator(`main a[href="${chain[lesson - 1]}"]:not([data-sequence-nav])`)).not.toHaveCount(0);
  }
});

test('Grade 11 Android counter keeps the field and label separate during a missed update', async ({ page }) => {
  await page.goto(base + androidSequences.chains.basics[4]);
  const lab = page.locator('#score-trace');
  const values = lab.locator('strong');
  const buttons = ['הוספת נקודה', 'הפחתת נקודה', 'הפחתת נקודה', 'הוספת נקודה'];
  for (const skip of [true, false]) {
    await lab.getByRole('button', { name: 'התחלה מחדש' }).click();
    await lab.getByRole('checkbox').setChecked(skip);
    await expect(values).toHaveText(['0', '0']);
    for (const [index, name] of buttons.entries()) {
      await lab.getByRole('button', { name }).click();
      const score = ['1', '0', '-1', '0'][index];
      await expect(values).toHaveText([score, skip && index < 3 ? '1' : score]);
    }
  }
});

test('Android lessons and branches render consistent swipe links', async ({ page, request }) => {
  test.setTimeout(90000);
  for (const [url, navigation] of Object.entries(androidSequences.pages)) {
    const response = await page.goto(base + url);
    expect(response.status(), url).toBe(200);
    for (const [direction, destination] of Object.entries(navigation)) {
      const links = page.locator(`main a[data-sequence-nav="${direction}"]`);
      const arrow = page.locator(`[data-navbar-sequence="${direction}"]`);
      if (destination) {
        await expect(links, `${url}: ${direction}`).not.toHaveCount(0);
        for (const link of await links.all()) await expect(link).toHaveAttribute('href', destination);
        await expect(arrow).toHaveAttribute('href', base + destination);
        expect((await request.get(base + destination)).status(), destination).toBe(200);
      } else {
        await expect(links, `${url}: ${direction}`).toHaveCount(0);
        await expect(arrow).not.toHaveAttribute('href');
      }
    }
  }
});

test('English CollectCircles follows the short route through 15b', async ({ page }) => {
  const chain = englishCircles;
  for (const [index, url] of chain.entries()) {
    const response = await page.goto(base + url);
    expect(response.status(), url).toBe(200);
    const next = page.locator('[data-navbar-sequence="next"]');
    const destination = chain[index + 1];
    if (destination) {
      await expect(next).toHaveAttribute('href', base + destination);
    } else {
      await expect(next).not.toHaveAttribute('href');
      await expect(page.locator('main [data-sequence-nav="next"]')).toHaveCount(0);
    }
  }
});

for (const [name, index] of [
  ['basics', 2], ['tictacmenu', 10], ['tictacmenu', 16],
  ['collectcircles', 5], ['collectcircles', 6], ['collectcircles', 12], ['hex', 3],
  ['sqlite', 0], ['sqlite', 4], ['sqlite', 5], ['sqlite', 7],
  ['rtdb', 0], ['rtdb', 1], ['rtdb', 2],
]) {
  test(`${name} step ${index}: native swipes follow the chosen route both ways`, async ({ page }) => {
    const chain = androidSequences.chains[name];
    await page.goto(base + chain[index]);
    await readingSurface(page);
    await swipe(page, [100, 330], [285, 334]);
    await expect(page).toHaveURL(url => url.origin + url.pathname === base + chain[index + 1]);
    await readingSurface(page);
    await swipe(page, [285, 330], [100, 334]);
    await expect(page).toHaveURL(url => url.origin + url.pathname === base + chain[index]);
  });
}

test('native touch swipe right goes next, swipe left goes previous, including after history return', async ({ page }) => {
  await open(page);
  await swipe(page, [100, 330], [285, 334]);
  await expect(page).toHaveURL(`${base}/modelim/${lessons[2].replace('.html', '')}`);
  await page.goBack();
  await readingSurface(page);
  await swipe(page, [285, 330], [100, 334]);
  await expect(page).toHaveURL(`${base}/modelim/${lessons[0].replace('.html', '')}`);
});

test('CollectCircles 8: swiping its introduction advances to chapter 9', async ({ page }) => {
  const current = '/android/CollectCircles/08.collect-circles-persistent-economy';
  const next = '/android/CollectCircles/09.collect-circles-autonomous-mode';
  await page.goto(base + current);
  // Bootstrap is blocked in this suite. Keep the closed mobile menu off the reading surface.
  await page.addStyleTag({ content: '#main-navbar.collapse:not(.show) { display: none; }' });
  const paragraph = page.locator('main p.box-note').first();
  await paragraph.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const box = await paragraph.boundingBox();
  const y = box.y + box.height / 2;
  await swipe(page, [100, y], [285, y + 2]);
  await expect(page).toHaveURL(base + next);
});

test('swiping an actual lesson paragraph navigates and ordinary navigation links still work', async ({ page }) => {
  await page.goto(`${base}/modelim/${lessons[1]}`);
  const paragraph = page.locator('main p.box-note').first();
  await paragraph.evaluate(el => el.scrollIntoView({ block: 'center' }));
  const box = await paragraph.boundingBox();
  const y = box.y + box.height / 2;
  await swipe(page, [100, y], [285, y + 2]);
  await expect(page).toHaveURL(`${base}/modelim/${lessons[2]}`);
  await page.locator('a[data-sequence-nav="prev"]').first().click();
  await expect(page).toHaveURL(`${base}/modelim/${lessons[1]}`);
});

test('zoomed reading does not navigate', async ({ page }) => {
  await open(page);
  const session = await page.context().newCDPSession(page);
  await session.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 });
  expect(await page.evaluate(() => visualViewport.scale)).toBeGreaterThan(1.05);
  const url = page.url();
  await swipe(page, [100, 330], [285, 330]);
  await page.waitForTimeout(150);
  expect(page.url()).toBe(url);
  await session.detach();
});

for (const [name, from, to, options] of [
  ['short drag', [140, 330], [175, 330], {}],
  ['vertical scroll', [160, 400], [164, 280], {}],
  ['diagonal scroll', [100, 400], [260, 280], {}],
  ['cancelled swipe', [100, 330], [285, 330], { cancel: true }],
  ['two fingers', [100, 330], [265, 330], { multi: true }],
  ['screen edge', [5, 330], [230, 330], {}],
]) {
  test(`${name} does not navigate`, async ({ page }) => {
    await open(page);
    const url = page.url();
    await swipe(page, from, to, options);
    await page.waitForTimeout(150);
    expect(page.url()).toBe(url);
    if (name === 'vertical scroll') expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);
  });
}

test('controls, explicit opt-out, selected text and horizontal scrollers keep their gestures', async ({ page }) => {
  for (const kind of ['button', 'ignore', 'selection', 'overflow']) {
    await open(page);
    await page.evaluate(kind => {
      const surface = document.querySelector('#swipe-test-surface');
      if (kind === 'button') surface.innerHTML = '<button style="width:100%;height:100%">Control</button>';
      if (kind === 'ignore') surface.dataset.swipeIgnore = '';
      if (kind === 'selection') {
        const range = document.createRange(); range.selectNodeContents(surface);
        getSelection().addRange(range);
      }
      if (kind === 'overflow') {
        surface.style.overflowX = 'auto';
        surface.style.direction = 'ltr';
        surface.innerHTML = '<div style="width:1000px;height:100%">Wide table or code</div>';
      }
    }, kind);
    const url = page.url();
    await swipe(page, [285, 330], [100, 330]);
    await page.waitForTimeout(150);
    expect(page.url()).toBe(url);
    if (kind === 'overflow') expect(await page.locator('#swipe-test-surface').evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  }
});

test('boundaries and untagged pages do not navigate', async ({ page }) => {
  for (const [index, from, to] of [[0, [285, 330], [100, 330]], [13, [100, 330], [285, 330]]]) {
    await open(page, index);
    const url = page.url();
    await swipe(page, from, to);
    await page.waitForTimeout(150);
    expect(page.url()).toBe(url);
  }
  await page.goto(`${base}/modelim/index.html`);
  const url = page.url();
  await expect(page.locator('[data-sequence-nav]')).toHaveCount(0);
  await expect(page.locator('[data-navbar-sequence][href]')).toHaveCount(0);
  await swipe(page, [100, 330], [285, 330]);
  expect(page.url()).toBe(url);
});
