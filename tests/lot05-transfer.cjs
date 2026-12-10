const assert = require('node:assert/strict');
const { fs, path, browserServer, loadModel } = require('./support.cjs');

const downloadRoot = process.env.LOT5_EXPORT_DIR;
const locate = (page, selector) => page.locator(selector);

async function keyboardActivate(page, selector) {
  const button = locate(page, selector);
  await button.focus();
  await page.keyboard.press('Enter');
}

async function waitForFit(page, world, type = 'projective') {
  await page.waitForFunction(([world, type]) =>
    window.CARTO_GEO?.getState().world === world &&
    CARTO_GEO.getState().type === type &&
    CARTO_GEO.getResults()?.model &&
    document.querySelector('#busy').hidden, [world, type], { timeout: 60000 });
}

async function guide(browser, base) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await page.goto(base + 'georeferencing-lab.html');
  await waitForFit(page, 'buc');
  const focusIs = async selector =>
    assert.equal(await page.evaluate(selector => document.activeElement.matches(selector), selector), true, selector);
  const reach = async selector => {
    for (let i = 0; i < 160; i++) {
      if (await page.evaluate(selector => document.activeElement.matches(selector), selector)) return;
      await page.keyboard.press('Tab');
    }
    throw Error('Not reachable by Tab: ' + selector);
  };
  await reach('#guide-summary');
  assert.match(await locate(page, '#guide-summary').innerText(), /Ghid rapid/);
  const shortcuts = [
    ['#world', '#world'],
    ['#type', '#type'],
    ['#kb-col', '#kb-col'],
    ['#h-diag', '#h-diag'],
    ['#go-rect', '#go-rect'],
    ['#h-export', '#h-export']
  ];
  for (const [target, focus] of shortcuts) {
    await keyboardActivate(page, '#guide [data-show="' + target + '"]');
    await focusIs(focus);
  }
  await keyboardActivate(page, '#guide [data-show="#kb-col"]');
  const oldCount = await page.evaluate(() => CARTO_GEO.getState().points.length);
  await page.keyboard.press('Control+a');
  await page.keyboard.type('500');
  await page.keyboard.press('Tab');
  await focusIs('#kb-row');
  await page.keyboard.press('Control+a');
  await page.keyboard.type('520');
  await page.keyboard.press('Tab');
  await focusIs('#kb-add');
  await page.keyboard.press('Enter');
  await focusIs('#ed-x');
  await page.keyboard.type('325000');
  await page.keyboard.press('Tab');
  await focusIs('#ed-y');
  await page.keyboard.type('587000');
  await page.keyboard.press('Tab');
  await focusIs('#ed-role');
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  const added = await page.evaluate(() => CARTO_GEO.getState().points.at(-1));
  assert.deepEqual([added.col, added.row, added.X, added.Y, added.role], [500, 520, 325000, 587000, 'check']);
  assert.equal(await page.evaluate(() => CARTO_GEO.getState().points.length), oldCount + 1);
  await locate(page, '#p07-lang').selectOption('en');
  assert.match(await locate(page, '#guide-summary').innerText(), /Quick guide/);
  assert.match(await locate(page, '#guide .steps').innerText(), /They are excluded from the fit/);
  assert.match(await locate(page, '#h-export + p').innerText(), /assign EPSG:3844 separately/);
  assert.match(await locate(page, 'section[aria-labelledby=h-export] ol').innerText(), /without reprojecting or resampling/);
  await keyboardActivate(page, '[data-ex="2"]');
  await waitForFit(page, 'buc', 'tps');
  await focusIs('#tab-rect');
  assert.match(await locate(page, '#toast').innerText(), /Exercise 2/);
  await keyboardActivate(page, '#guide-summary');
  assert.equal(await locate(page, '#guide').evaluate(el => el.open), false);
  await keyboardActivate(page, 'section[aria-labelledby=h-export] [data-show="#guide-summary"]');
  await focusIs('#guide-summary');
  assert.equal(await locate(page, '#guide').evaluate(el => el.open), true);
  await locate(page, '#p07-lang').selectOption('ro');
  assert.match(await locate(page, 'section[aria-labelledby=h-export] ol').innerText(), /fără reproiectare sau reeșantionare/);
  await page.keyboard.press('Tab');
  await reach('.learning-context a[href="learning-path.html"]');
  await page.keyboard.press('Enter');
  await page.waitForURL(base + 'learning-path.html');
  await page.close();
  console.log('L19: mobil 390 × 844, Tab/Enter, punct de verificare, feedback și export RO/EN, revenire ghid și parcurs');
}

async function exports(browser, base) {
  const page = await browser.newPage({ acceptDownloads: true });
  await page.goto(base + 'georeferencing-lab.html');
  await waitForFit(page, 'buc');
  for (const world of ['buc', 'delta']) {
    await locate(page, '#world').selectOption(world);
    await waitForFit(page, world);
    await locate(page, '#preset-clean').click();
    await locate(page, '#go-rect').click();
    assert.equal(await locate(page, '#type option').count(), 7);
    const files = [];
    for (const [button, extension] of [['#x-png', '.png'], ['#x-pgw', '.pgw']]) {
      const [download] = await Promise.all([
        page.waitForEvent('download', { timeout: 60000 }), locate(page, button).click()
      ]);
      const file = download.suggestedFilename();
      assert.equal(file, 'rectificat_' + world + '_oblic_7_projective' + extension);
      if (downloadRoot) await download.saveAs(path.join(downloadRoot, world, file));
      files.push(file);
    }
    const reference = await page.evaluate(async () => {
      const { world, scen, seed, type } = CARTO_GEO.getState();
      const { nG, nC, rmse, checkRmse, truth, model } = CARTO_GEO.getResults();
      const { buildScene, gridIntersections } = await import('./js/georef/truth.js');
      const { BUC_CFG, generateBuc } = await import('./js/georef/world_buc.js');
      const { DELTA_CFG, generateDelta } = await import('./js/georef/world_delta.js');
      const { drawBucSheet } = await import('./js/georef/render_buc.js');
      const { drawDeltaSheet } = await import('./js/georef/render_delta.js');
      const cfg = world === 'buc' ? BUC_CFG : DELTA_CFG;
      const scene = buildScene(cfg, scen, seed);
      const { S } = scene;
      const canvas = document.createElement('canvas');
      canvas.width = S.W;
      canvas.height = S.H;
      await document.fonts.ready;
      const context = canvas.getContext('2d');
      if (world === 'buc') drawBucSheet(context, S, generateBuc(1970));
      else drawDeltaSheet(context, S, generateDelta(1970));
      const size = 41;
      const points = gridIntersections(scene);
      const landmarks = [[2, 2], [6, 4]].map(([i, j]) => {
        const { E, N, col, row } = points.find(p => p.i === i && p.j === j);
        const [u, v] = S.toPx(E, N);
        const [fitE, fitN] = model.forward(col, -row);
        const sheetX = Math.floor(u), sheetY = Math.floor(v);
        const outputX = sheetX - S.frame.x0 + 0.5;
        const outputY = sheetY - S.frame.y0 + 0.5;
        const pixels = Array.from(context.getImageData(sheetX - 20, sheetY - 20, size, size).data);
        return { E, N, i, j, col, row, fitE, fitN, outputX, outputY, size, pixels };
      });
      return { world, scen, seed, type, nG, nC, rmse, checkRmse, meanKnown: truth.mean,
        bounds: [S.E0, S.N0, S.E1, S.N1], res: S.res, landmarks };
    });
    assert.ok(reference.nG >= 4 && reference.nC >= 2);
    for (const p of reference.landmarks) assert.ok(Math.hypot(p.fitE - p.E, p.fitN - p.N) / reference.res < 3);
    if (downloadRoot) fs.writeFileSync(path.join(downloadRoot, world, 'referinta.json'), JSON.stringify({ ...reference, files }));
    console.log(JSON.stringify({ world, files, nG: reference.nG, nC: reference.nC,
      rmse: reference.rmse, checkRmse: reference.checkRmse, meanKnown: reference.meanKnown }));
  }
  await page.close();
}

async function atlas(browser, base) {
  const page = await browser.newPage({ viewport: { width: 390, height: 840 }, acceptDownloads: true });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base + 'tutorials/index.html');
  assert.equal(await locate(page, '.workshop-card').count(), 7);
  const tutorial = base + 'tutorials/t07.html';
  await locate(page, '.workshop-card a[href="t07.html"]').click();
  await page.waitForURL(tutorial);
  assert.match(await locate(page, 'h1').innerText(), /T07 · Proximitate și overlay/);
  assert.match(await locate(page, '#ponderare').innerText(), /arie_orig/);
  assert.match(await locate(page, '#comparatie').innerText(), /C0505/);
  assert.match(await locate(page, '#limite').innerText(), /15\s*783/);
  const links = await locate(page, '#date-pentru-exercitiu a[download]').all();
  assert.equal(links.length, 4);
  for (const link of links) {
    const response = await page.request.get(new URL(await link.getAttribute('href'), page.url()).href);
    assert.equal(response.status(), 200);
    assert.ok(response.url().startsWith(base + 'data/tutorials/t07/'));
    const bytes = await response.body();
    const file = path.basename(response.url());
    assert.deepEqual(bytes, fs.readFileSync(path.join(__dirname, '../data/tutorials/t07', file)));
    const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
    assert.equal(download.suggestedFilename(), file);
  }
  await page.goto(base + 'analysis.html#operatii');
  assert.equal(await locate(page, '#operatii a[href="tutorials/t07.html"]').count(), 1);
  await page.goto(base + 'geospatial-data.html#vector-lab');
  assert.equal(await locate(page, '#vector-lab a[href="tutorials/t07.html"]').count(), 1);
  const search = locate(page, '#search');
  await search.fill('T07');
  assert.match(await locate(page, '#search-results a').first().getAttribute('href'), /tutorials\/t07\.html(?:#.*)?$/);
  assert.deepEqual(errors, []);
  const model = loadModel().CARTO_LEARNING;
  assert.equal(model.items.T07.level, 'intermediate');
  await page.close();
  console.log('T07: catalog, căutare, 2 legături editoriale, 4 descărcări verificate pe subcale');
}

(async () => {
  const service = await browserServer();
  try {
    await guide(service.browser, service.base);
    await exports(service.browser, service.base);
    await atlas(service.browser, service.base);
  } finally { await service.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
