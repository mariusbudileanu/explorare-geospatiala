// Academic integrity, contextual search and static recovery regression.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm'),crypto=require('node:crypto');
const {root,manifest,playwright,browserOptions}=require('./expectations.cjs');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:4183/explorare-geospatiala/';
let checks=0;const ok=(value,message)=>{checks++;assert.ok(value,message);};
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
// Check the actual hit targets, including the side nearest the drawer. Element
// presence and page overflow alone cannot detect a fixed sidebar covering text.
async function checkFallbackAccess(page, route, width, mode) {
 await page.setViewportSize({width,height:960});
 await page.goto(base+route);
 const targets=[page.locator('h1'),page.locator('main p').first()];
 const recovery=page.locator(mode==='no-js'?'nav[aria-label="Navigare fără JavaScript"] a':'.resources-link, .about-link');
 targets.push(...await recovery.all());
 for(const target of targets){
  await target.scrollIntoViewIfNeeded();
  const hit=await target.evaluate(element=>{
   const rect=element.getClientRects()[0],y=rect.top+rect.height/2;
   return [rect.left+Math.min(10,rect.width/2),rect.left+rect.width/2].map(x=>{
    const top=document.elementFromPoint(x,y);
    return {visible:x>=0&&x<innerWidth&&y>=0&&y<innerHeight,coveredBySidebar:!!top?.closest('#sidebar'),targetReceivesHit:!!top&&element.contains(top)};
   });
  });
  ok(hit.every(p=>p.visible&&!p.coveredBySidebar&&p.targetReceivesHit),'Unobstructed fallback content/recovery '+mode+'/'+width+'/'+route);
 }
 for(const link of await recovery.all()){
  await link.focus();
  ok(await link.evaluate(e=>e===document.activeElement),'Keyboard recovery '+mode+'/'+width+'/'+route);
 }
 ok(await page.evaluate(()=>{const before=scrollY;scrollTo(0,document.documentElement.scrollHeight);const after=scrollY;scrollTo(0,0);return after>0&&before>=0;}),'Fallback page can scroll '+mode+'/'+width+'/'+route);
}
const {validateRelease,validateIntegration,validateRenderedRelease}=require('../release-metadata.cjs');
const integration=process.env.CARTO_QA_INTEGRATION==='1';
const release=(integration?validateIntegration:validateRelease)(root),cff=release.cff;checks++;
assert.equal(cff['cff-version'],'1.2.0');assert.equal(cff.type,'software');assert.equal(cff.title,'Explorare geospațială');checks+=3;
// Owner-verified affiliation was completed in the final v2.0.0 documentation commit.
assert.deepEqual(cff.authors,[{'family-names':'Budileanu','given-names':'Marius','affiliation':'University of Bucharest, Faculty of Geography'}]);checks++;
ok(!('preferred-citation' in cff),'No unsolicited preferred citation; date/DOI are validated by release state');
ok(!/email|orcid/i.test(JSON.stringify(cff)),'No private identifiers');
assert.equal(cff.version,integration?'5.0.0':'4.0.0');checks++;assert.equal(manifest().version,release.history.manifestVersion,'Historical manifest version is independent of publication');checks++;
assert.equal(cff.identifiers[0].value,'10.5281/zenodo.23422847');checks++;
const registry=JSON.parse(read('data/data-registry.json'));
const originalIds=['adizmb-schools','adizmb-medical','adizmb-sports','administrative-boundaries','census2021','hansen-loss','copernicus-dem'];
const contextIds=['protected-areas-context','hydrography-context','relief-context','landforms-context'];
assert.deepEqual(registry.datasets.map(d=>d.id),[...originalIds,...contextIds,'anm-eocube-snapshot',...(integration?['anm-eocube-prut-jja-2025']:[])]);checks++;
const unverifiedUrls=new Set(['hydrography-context','landforms-context']);
const sandbox={window:{}};vm.runInNewContext(read('data/data-registry.js'),sandbox);assert.deepEqual(JSON.parse(JSON.stringify(sandbox.window.CARTO_DATA_REGISTRY)),registry);checks++;
for(const d of registry.datasets){for(const field of ['name','provider','original_format','original_crs','license_name','modifications','platform_use'])ok(typeof d[field]==='string'&&d[field].length>0,d.id+' metadata '+field);for(const field of ['official_source','access_url','license_url']){if(unverifiedUrls.has(d.id)){assert.equal(d[field],null,'No invented source or license URL');ok(d.license_status==='needs_confirmation'&&!d.interactive_subsets.length,'Unknown context is not distributed');}else ok(new URL(d[field]).protocol==='https:',d.id+' public HTTPS '+field);}assert.equal(d.educational_download_package,integration&&d.id==='anm-eocube-prut-jja-2025',d.id+' scoped publication policy');checks++;for(const s of d.interactive_subsets){ok(fs.existsSync(path.join(root,s.file)),'Runtime subset exists: '+s.file);assert.equal(fs.statSync(path.join(root,s.file)).size,s.bytes);checks++;}}
for(const id of ['administrative-boundaries','census2021']){const d=registry.datasets.find(d=>d.id===id);assert.equal(d.license_status,'needs_confirmation');ok(!d.attribution,'No invented attribution');checks++;}
const meta=JSON.parse(read('data/challenges/risca/raster_metadata.json'));for(const r of Object.values(meta.rasters)){assert.equal(r.epsg,3844);assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'data/challenges/risca',r.filename))).digest('hex'),r.sha256);checks+=2;}
ok(!fs.existsSync(path.join(root,'assets/original/fig10-coordonate.png')),'No redistributed historical figure');
for(const lesson of manifest().lessons)for(const f of lesson.figures){ok(f.number&&f.page&&f.caption&&!f.asset,'Citation metadata preserved: '+lesson.id);}
ok(read('CONTENT_LICENSE.md').includes('Creative Commons Attribution 4.0 International (CC BY 4.0)'),'Official content license');ok(!read('CONTENT_LICENSE.md').includes('BY-NC'),'No obsolete restriction');
(async()=>{
 const browser=await playwright().chromium.launch(browserOptions());const errors=[];const measurements=[];
 try{
  const page=await browser.newPage();page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'index.html');
  const terms=['Stereo 70','EPSG:3844','Pulkovo','hillshade','NULL','Clip','false easting','NoData','topologie','GeoPackage'];
  const normalize=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[‐‑–—-]/g,' ');
  for(const term of [...terms,'sTeReO 70','proiecții','proiectii','false-easting']){
   const start=performance.now();await page.locator('#search').fill(term);const matches=await page.locator('#search-results a').evaluateAll(es=>es.map(e=>({text:e.textContent,context:e.querySelector('small')?.textContent,href:e.getAttribute('href')})));
   ok(matches.length>0,'Search finds '+term);ok(new Set(matches.map(m=>m.href)).size===matches.length,'Unique search destinations');ok(matches.some(m=>normalize(m.context||'').includes(normalize(term))),'Term in educational context: '+term);measurements.push({term,ms:performance.now()-start,hrefs:matches.map(m=>m.href)});
  }
  await page.locator('#search').fill('inventat_xyz_987');ok((await page.locator('#search-results').innerText()).includes('Niciun rezultat'),'Unknown term');
  await page.locator('#search').fill('NULL');await page.locator('#search').press('ArrowDown');ok(await page.evaluate(()=>!!document.activeElement.closest('#search-results')),'Keyboard search');await page.keyboard.press('Escape');ok(await page.locator('#search').evaluate(e=>e===document.activeElement),'Search returns focus');
  for(const route of ['about.html','lesson.html?id=about']){await page.goto(base+route);await validateRenderedRelease(page,release);checks++;const text=await page.locator('main').innerText();ok(text.includes('Universitatea din București, Facultatea de Geografie')&&text.includes('asistență AI'),'Academic About');ok(!text.includes('0 module')&&!text.includes('Niciun card'),'About is not an empty filtered lesson');ok(await page.locator('.site-context').count()===0||!await page.locator('.site-context').isVisible(),'About has no lesson filters');ok(await page.locator('a[href$="/issues"]').count()>0,'Public feedback');}
  for(const route of ['lesson.html?id=invalid','lesson.html']){await page.goto(base+route);ok(await page.locator('.lesson-error').isVisible(),'Explicit error '+route);ok(await page.locator('.lesson-error a[href="index.html#cuprins"]').count()===1,'Contents recovery');await page.locator('.lesson-error a').first().focus();ok(await page.locator('.lesson-error a').first().evaluate(e=>e===document.activeElement),'Keyboard recovery');}
  for(const lesson of manifest().lessons.filter(l=>l.href.startsWith('lesson.html'))){await page.goto(base+lesson.href);ok((await page.title()).includes(lesson.title),'Lesson title '+lesson.id);const description=await page.locator('meta[name="description"]').getAttribute('content');ok(description.length>15&&!description.startsWith('Lecție din'),'Relevant description');assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),'https://mariusbudileanu.github.io/explorare-geospatiala/'+lesson.href);checks++;ok((await page.locator('h1').innerText()).includes(lesson.title),'Main heading');}
  await page.goto(base+'lesson.html?id=sphere');await page.locator('[data-source-index]').first().click();ok(await page.locator('#source-dialog').evaluate(e=>e.open),'Historical citation opens');ok((await page.locator('#source-caption').innerText()).includes('Năstase'),'Bibliographic citation');ok(await page.locator('#source-dialog img').count()===0,'No scan in dialog');await page.keyboard.press('Escape');
  await page.goto(base+'coordinates.html');await page.locator('[data-source-image="table"]').click();ok((await page.locator('#source-caption').innerText()).includes('pp. 20–21'),'Exact table reference');ok(await page.locator('#source-dialog img').count()===0,'Coordinate source citation only');await page.keyboard.press('Escape');
  for(const width of [1440,1024,768,390])for(const dark of [false,true]){
   await page.setViewportSize({width,height:960});await page.addInitScript(d=>localStorage.setItem('cartografie-theme',d?'dark':'light'),dark);
   for(const route of ['about.html','resources.html','lesson.html?id=invalid','lesson.html?id=rectangular-coordinates']){await page.goto(base+route);ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'No overflow '+width+'/'+dark+'/'+route);}
  }
  // Focusing an off-screen control may initiate smooth scrolling. Wait for it to
  // finish before testing whether Space itself causes an unwanted page scroll.
  await page.setViewportSize({width:1440,height:1000});
  for(const id of ['V1','R1']){
   await page.goto(base+'challenges.html#'+id);await page.waitForFunction(()=>!document.querySelector('#challenge-run').disabled);
   const zoom=page.locator('.leaflet-control-zoom-in');await zoom.focus();
   await page.waitForFunction(()=>{const now=performance.now(),state=window.qaFocusScroll;if(!state||state.y!==scrollY){window.qaFocusScroll={y:scrollY,since:now};return false;}return now-state.since>200;});
   const before=await page.evaluate(()=>({y:scrollY,path:document.querySelector('.leaflet-boundary-pane path').getAttribute('d')}));
   await page.keyboard.press('Space');await page.waitForFunction(old=>document.querySelector('.leaflet-boundary-pane path').getAttribute('d')!==old,before.path);
   ok(Math.abs(await page.evaluate(()=>scrollY)-before.y)<=2,'Space zoom does not scroll '+id);
   ok(await zoom.evaluate(e=>e===document.activeElement&&getComputedStyle(e).outlineStyle!=='none'),'Zoom retains visible keyboard focus '+id);
  }
  const nojs=await browser.newContext({javaScriptEnabled:false,reducedMotion:'reduce'});const staticPage=await nojs.newPage();
  for(const route of ['index.html','about.html','resources.html','lesson.html?id=sphere','gis-lab.html','challenges.html','raster-styling.html','topology.html','formats-interoperability.html','tutorials/t01.html']){await staticPage.goto(base+route);ok(await staticPage.locator('h1').count()===1,'No-JS heading '+route);ok(await staticPage.locator('nav[aria-label="Navigare fără JavaScript"]').count()===1,'No-JS recovery');ok((await staticPage.locator('body').innerText()).includes('JavaScript'),'No-JS explanation');if(route==='resources.html')assert.deepEqual(await staticPage.locator('.dataset-record').evaluateAll(es=>es.map(e=>e.id)),registry.datasets.map(d=>'data-'+d.id),'Exact static registry record set');if(route==='about.html')ok((await staticPage.locator('main').innerText()).includes('asistență AI'),'Static academic content');}
  for(const width of [390,768])for(const route of ['index.html','about.html','resources.html','lesson.html?id=sphere','tutorials/t01.html','tutorials/t05.html','tutorials/t06.html'])await checkFallbackAccess(staticPage,route,width,'no-js');
  await nojs.close();
  const failed=await browser.newContext({reducedMotion:'reduce'});await failed.route('**/*.js',r=>r.abort());const fallback=await failed.newPage();for(const route of ['about.html','resources.html','lesson.html?id=sphere']){await fallback.goto(base+route);ok((await fallback.locator('main').innerText()).length>150,'Failed-JS readable content '+route);}
  for(const width of [390,768])for(const route of ['index.html','about.html','resources.html','lesson.html?id=sphere','tutorials/t01.html','tutorials/t05.html','tutorials/t06.html'])await checkFallbackAccess(fallback,route,width,'failed-js');
  await failed.close();
  const enhanced=await browser.newContext({reducedMotion:'reduce'});const interactive=await enhanced.newPage();
  for(const width of [390,768,1024,1440])for(const dark of [false,true]){
   await interactive.addInitScript(d=>localStorage.setItem('cartografie-theme',d?'dark':'light'),dark);
   await checkFallbackAccess(interactive,'index.html',width,'js');
   ok(await interactive.locator('body').evaluate(e=>e.classList.contains('nav-enhanced')),'Drawer enhanced after initialization');
   const toggle=interactive.locator('#nav-toggle'),sidebar=interactive.locator('#sidebar');
   assert.equal(await sidebar.isVisible(),width>900,'Initial sidebar state');checks++;
   await toggle.focus();await toggle.press('Space');
   assert.equal(await sidebar.isVisible(),width<=900,'Keyboard toggles sidebar');checks++;
   assert.equal(await toggle.getAttribute('aria-expanded'),String(width<=900),'Drawer announces its actual state');checks++;
   const openedFocus=width<=900?sidebar.locator('#chapter-nav a').first():toggle;
   ok(await openedFocus.evaluate(e=>e===document.activeElement&&getComputedStyle(e).outlineStyle!=='none'),'Visible focus at the drawer entry or desktop toggle');
   await interactive.keyboard.press(width<=900?'Escape':'Enter');
   assert.equal(await sidebar.isVisible(),width>900,'Keyboard restores sidebar state');checks++;
   ok(await toggle.evaluate(e=>e===document.activeElement&&getComputedStyle(e).outlineStyle!=='none'),'Visible focus restored to the toggle');
   if(width<=900)ok(await interactive.locator('h1').evaluate(e=>{const r=e.getBoundingClientRect();return !document.elementFromPoint(r.left+10,r.top+10)?.closest('#sidebar');}),'Closed JS drawer leaves heading accessible');
  }
  await enhanced.close();
  const corrections=await require('./audit-corrections.cjs')({browser,page,base,ok});
  ok(!errors.length,'No browser errors: '+errors.join('; '));
  fs.mkdirSync(path.join(root,'tmp/qa/operation1'),{recursive:true});fs.writeFileSync(path.join(root,'tmp/qa/operation1/academic-resilience.json'),JSON.stringify({status:'PASS',checks,search:measurements,corrections,errors},null,2));console.log(JSON.stringify({status:'PASS',checks,errors}));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
