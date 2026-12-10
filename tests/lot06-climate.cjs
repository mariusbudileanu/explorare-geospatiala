const assert = require('node:assert/strict');
const { fs, path, browserServer } = require('./support.cjs');

const route = 'zarr-cloud-data.html';
const studyHash = '#studiu-climatic';
const endpoint = 'https://storage.svc.uvt-01.eocube.ro/meteo/cube/open-v1';
const downloads = process.env.LOT6_DOWNLOAD_DIR;
async function tabTo(page, selector) {
  for (let i = 0; i < 140; i++) {
    if (await page.evaluate(selector => document.activeElement.matches(selector), selector)) return;
    await page.keyboard.press('Tab');
  }
  throw Error('Not reachable with Tab: ' + selector);
}

async function trial(browser, base) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', acceptDownloads: true });
  const errors = [], nonlocal = [], missing = [], snapshots = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', r => { if (r.url().startsWith(base) && r.status() >= 400) missing.push(r.url()); });
  await page.route('**/*', req => {
    const url = req.request().url();
    if (!url.startsWith(base)) {
      nonlocal.push(url);
      return req.abort('internetdisconnected');
    }
    if (url.endsWith('anm-snapshot.json')) snapshots.push(url);
    return req.continue();
  });
  const legacy = { v: 1, state: { layout: 'B', sc: 'punct', var: 'min_temp', data: '2025-08-03', lon: 26.1025, lat: 44.4268, filtru: false, lang: 'ro' } };
  await page.goto(base + route + '?L12=' + encodeURIComponent(JSON.stringify(legacy)));
  await page.locator('#p07-app[aria-busy=false]').waitFor();
  assert.equal(await page.locator('#sel-sc').inputValue(), 'punct');
  assert.equal(await page.locator('#sel-var').inputValue(), 'min_temp');
  assert.equal(await page.locator('#in-data').inputValue(), '2025-08-03');
  assert.equal(await page.evaluate(async url => { try { await fetch(url); return true; } catch { return false; } }, endpoint + '/.zmetadata'), false);

  await tabTo(page, '#zarr-guide-prediction');
  await page.keyboard.press('End');
  await page.keyboard.press('ArrowUp');
  assert.equal(await page.locator('#zarr-guide-prediction').inputValue(), 'serie');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'zarr-guide-map');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('#zarr-guide-harta').textContent(), '1 × 9 = 9');
  assert.equal(await page.locator('#in-data').inputValue(), '2025-07-15');
  assert.equal(await page.locator('#sel-sc').inputValue(), 'harta');
  assert.equal(await page.evaluate(() => CARTO_ZARR.getResults().nObj), 9);
  assert.match(await page.locator('#p07-app').innerText(), /media anuală reală 2025/);
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'zarr-guide-series');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('#zarr-guide-serie').textContent(), '267 × 1 = 267');
  assert.equal(await page.locator('#sel-sc').inputValue(), 'serie');
  assert.equal(await page.evaluate(() => CARTO_ZARR.getResults().nObj), 267);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  assert.match(await page.locator('#zarr-guide-status').innerText(), /Predicția se potrivește/);

  await page.locator('#p07-lang').selectOption('en');
  assert.match(await page.locator('#comparatie-chunkuri h2').innerText(), /One-day map or time series/);
  assert.match(await page.locator('#zarr-guide-status').innerText(), /prediction matches/);
  assert.equal(await page.locator('#sel-loc').locator('option:checked').innerText(), 'Iași');
  await page.locator('#p07-share').click();
  assert.ok(new URL(page.url()).searchParams.has('L12'));
  await page.reload();
  await page.locator('#p07-app[aria-busy=false]').waitFor();
  const state = await page.evaluate(() => CARTO_P07.getState());
  assert.deepEqual([state.layout, state.sc, state.var, state.lon, state.lat, state.data, state.filtru, state.lang],
    ['A', 'serie', 'max_temp', 27.6014, 47.1585, '2025-07-15', true, 'en']);
  assert.ok(snapshots.length >= 2 && snapshots.every(url => url === base + 'data/zarr/anm-snapshot.json'));

  await page.locator('#comparatie-chunkuri a[href="#studiu-climatic"]').click();
  assert.ok(page.url().endsWith(studyHash));
  const study = page.locator(studyHash);
  assert.match(await study.locator('h2').innerText(), /Climate case study/);
  assert.equal(await study.locator('[data-climate-panel=ab] img:visible').count(), 2);
  assert.deepEqual(await study.locator('[data-climate-scale=ab]').evaluate(el => [el.dataset.min, el.dataset.max]), ['24', '30']);
  const toggle = study.locator('[data-climate-view=delta]');
  await toggle.focus();
  await page.keyboard.press('Enter');
  assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
  assert.equal(await study.locator('[data-climate-panel=ab]').isHidden(), true);
  assert.equal(await study.locator('[data-climate-panel=delta]').isVisible(), true);
  assert.deepEqual(await study.locator('[data-climate-scale=delta]').evaluate(el => [el.dataset.min, el.dataset.max]), ['-2.0', '2.0']);
  assert.match(await study.locator('[data-climate-scale=delta]').innerText(), /0 °C/);
  await tabTo(page, '#studiu-climatic details summary');
  await page.keyboard.press('Enter');
  assert.match(await study.locator('tbody').innerText(), /No data/);
  assert.match(await study.locator('tbody').innerText(), /−0,075/);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
  for (const img of await study.locator('img').all()) {
    await img.evaluate(el => el.decode());
    assert.deepEqual(await img.evaluate(el => [el.naturalWidth, el.naturalHeight]), [121, 86]);
  }
  const downloadLinks = await study.locator('a[download]').all();
  assert.equal(downloadLinks.length, 4);
  for (const link of downloadLinks) {
    const full = new URL(await link.getAttribute('href'), page.url());
    assert.ok(full.href.startsWith(base + 'data/clima/prut-jja-2025/'));
    const name = path.basename(full.pathname);
    const bytes = fs.readFileSync(path.join(__dirname, '../data/clima/prut-jja-2025', name));
    const response = await page.request.get(full.href);
    assert.equal(response.status(), 200);
    assert.deepEqual(await response.body(), bytes);
    const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
    assert.equal(download.suggestedFilename(), name);
    if (downloads) await download.saveAs(path.join(downloads, name));
  }
  await study.locator('a[href="#comparatie-chunkuri"]').click();
  assert.ok(page.url().endsWith('#comparatie-chunkuri'));
  assert.deepEqual(nonlocal, [endpoint + '/.zmetadata']);
  assert.deepEqual(errors, []);
  assert.deepEqual(missing, []);
  const search = page.locator('#search');
  await search.fill('ClimaANM Tmax 2025');
  const match = page.locator('#search-results a[href$="zarr-cloud-data.html#studiu-climatic"]');
  await match.waitFor({ timeout: 5000 });
  assert.match(await match.innerText(), /Tmax/);
  assert.equal(await page.locator('#chapter-nav a[href$="zarr-cloud-data.html"]').count(), 1);
  console.log('PASS L12 390 × 844: Tab/Enter, 9 vs 267, RO/EN, legacy and shared query, EOCube blocked, only local snapshot.');
  console.log('PASS study 390 × 844: A/B and Δ operation, NoData sample, 3 native images, search, 4 real downloads from Pages subpath.');
  await page.close();
}

async function withoutJs(browser, base) {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await page.goto(base + route + studyHash);
  const study = page.locator(studyHash);
  assert.equal(await study.locator('img:visible').count(), 3);
  assert.equal(await study.locator('.climate-view').isHidden(), true);
  assert.equal(await study.locator('a[download]').count(), 4);
  await study.locator('details summary').focus();
  await page.keyboard.press('Enter');
  assert.match(await study.locator('tbody').innerText(), /Fără date/);
  await study.locator('a[href="#comparatie-chunkuri"]').focus();
  await page.keyboard.press('Enter');
  await page.waitForURL(base + route + '#comparatie-chunkuri');
  assert.equal(await page.locator('#comparatie-chunkuri h2').isVisible(), true);
  assert.equal(await page.locator('#p07-app').isHidden(), true);
  await page.locator('#comparatie-chunkuri details summary').focus();
  await page.keyboard.press('Enter');
  assert.match(await page.locator('#comparatie-chunkuri details p').innerText(), /267 × 1 = 267/);
  console.log('PASS No JS: static methods, A/B/Δ, numeric example, downloads and both links.');
  await page.close();
}

(async () => {
  const service = await browserServer();
  try {
    await trial(service.browser, service.base);
    await withoutJs(service.browser, service.base);
  } finally { await service.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
