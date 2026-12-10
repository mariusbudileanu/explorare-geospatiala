// Integration tests for actual scoped routes; opening a page never records completion.
const assert=require('node:assert/strict');
const {fs,path,root,loadModel,browserServer}=require('./support.cjs');
const {CARTO_LEARNING:model,CARTO_CONTENT:content}=loadModel();
const {validateLearning}=require('../tools/validate-learning.cjs');
const ops=JSON.parse(fs.readFileSync(path.join(root,'data/processing-operations.json'),'utf8'));
let checks=0;const ok=(v,m)=>{checks++;assert.ok(v,m);},eq=(a,b,m)=>{checks++;assert.deepEqual(JSON.parse(JSON.stringify(a)),JSON.parse(JSON.stringify(b)),m);};
eq(model.activePath,['coordinates','map-definition','map-classification','map-exterior','map-frame','map-interior','geospatial-data','scale-resolution','rectangular-coordinates@intro','method-signs','method-qualitative','workflow@intro','T01@core','earth-to-map','projection-basics','rectangular-coordinates','projection-crs-lab','measurement-lab','workflow','method-choropleth','classification-lab','gis-calculator','analysis','data-quality'],'Approved 24 scoped steps, independent expected progression');
eq(validateLearning(content,model,ops),[],'Valid integrated graph');
const mutation=fn=>{const m=structuredClone(JSON.parse(JSON.stringify(model)));fn(m);ok(validateLearning(content,m,ops).length>0,'Invalid progression rejected');};
mutation(m=>m.plan.endings.population.splice(0,1));
mutation(m=>m.plan.endings.raster.splice(0,1));
mutation(m=>m.plan.stages[1].items[2]='rectangular-coordinates');
mutation(m=>m.segments['final-project@medical'].terminal=false);
mutation(m=>m.plan.endings.medical.push('coordinates'));

async function checkLot3(service){
 const browser='Chromium '+service.browser.version();
 const tabTo=async(page,selector)=>{
  for(let i=0;i<110;i++){
   await page.keyboard.press('Tab');
   if(await page.locator(selector).evaluate(el=>el===document.activeElement)){
    ok(await page.locator(selector).evaluate(el=>{
     const css=getComputedStyle(el);
     return el.matches(':focus-visible')&&css.outlineStyle!=='none'&&parseFloat(css.outlineWidth)>=2;
    }),'Visible focus '+selector);
    return;
   }
  }
  assert.fail('Tab did not reach '+selector);
 };
 const primary='.learning-continuation a.continuation-primary';
 const path='learning-path.html',catalog='digital-companion.html';
 const optional='lesson.html?id=map-importance',classification='lesson.html?id=map-classification',exterior='lesson.html?id=map-exterior';
 const cases=new Map([
  ['2.1','lesson.html?id=map-definition'],['L15','raster-analysis.html'],['T03','tutorials/t03.html'],
  ['sistem de referință de coordonate','lesson.html?id=rectangular-coordinates'],
  ['sistem de referinta de coordonate','lesson.html?id=rectangular-coordinates'],
  ['coordinate reference system','lesson.html?id=rectangular-coordinates'],
  ['scară',exterior],['scara',exterior],['map scale',exterior],
  ['NoData','map-diagnostics.html#nodata-nu-este-zero'],['Laborator GIS',catalog]
 ]);
 eq(model.items.coordinates.recommendedPrerequisites,[],'1.1 does not point back to 2.1');
 ok(model.items['map-definition'].recommendedPrerequisites.includes('coordinates'),'2.1 may recommend the first lesson');
 eq(model.recommendedNext('map-classification'),'map-exterior','2.2 -> 2.4');
 for(const [width,height,theme,zoom] of [[375,812,'light',100],[375,812,'dark',100],[1280,900,'light',100],[1280,900,'dark',100],[640,450,'dark',200]]){
  const context=await service.browser.newContext({viewport:{width,height},reducedMotion:'reduce'});
  await context.addInitScript(theme=>localStorage.setItem('cartografie-theme',theme),theme);
  const page=await context.newPage(),errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  const evidence=(test,details)=>console.log('PROBA '+JSON.stringify({test,route:page.url().slice(service.base.length),browser,width,height,theme,js:'on',zoom,details}));
  const homeAction='.home-actions a[href="learning-path.html"]';
  await page.goto(service.base+'index.html');
  if(zoom===100)ok(await page.locator(homeAction).evaluate(el=>el.getBoundingClientRect().bottom<=innerHeight),'Beginner action appears in the first viewport');
  ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Homepage reflows in the tested viewport');
  if(width<900){
   await tabTo(page,'#nav-toggle');
   eq(await page.locator('#nav-toggle').getAttribute('aria-label'),'Deschide cuprinsul','Collapsed label');
   await page.keyboard.press('Enter');
   eq(await page.locator('#nav-toggle').getAttribute('aria-expanded'),'true','Expanded state');
   eq(await page.locator('#nav-toggle').getAttribute('aria-label'),'Restrânge cuprinsul','Expanded label');
   ok(await page.locator('#chapter-nav a').first().evaluate(el=>el===document.activeElement),'Drawer moves focus inside');
   await page.keyboard.press('Escape');
   ok(await page.locator('#nav-toggle').evaluate(el=>el===document.activeElement&&el.getAttribute('aria-expanded')==='false'),'Escape closes drawer and restores focus');
   evidence('Cuprins cu tastatura','Enter mută focusul în cuprins. Escape îl readuce pe buton.');
  }
  await tabTo(page,homeAction);await page.keyboard.press('Enter');await page.waitForURL(service.base+path);
  await tabTo(page,'.learning-stages a[href="coordinates.html"]');await page.keyboard.press('Enter');
  await page.waitForURL(service.base+'coordinates.html');
  ok((await page.locator('main .lesson-breadcrumb').innerText()).includes('Coordonatele geografice'),'Canonical first breadcrumb');
  await tabTo(page,primary);await page.keyboard.press('Enter');await page.waitForURL(service.base+cases.get('2.1'));
  evidence('Parcurs cu tastatura','Homepage → parcurs → 1.1 → 2.1. Breadcrumb la 1.1 și focus vizibil la fiecare activare.');
  await tabTo(page,'.learning-context-top a[href="learning-path.html"]');await page.keyboard.press('Enter');await page.waitForURL(service.base+path);
  if(width<900){await tabTo(page,'#nav-toggle');await page.keyboard.press('Enter');}
  await tabTo(page,'#chapter-nav a[href="digital-companion.html"]');
  await page.keyboard.press('Enter');await page.waitForURL(service.base+catalog);
  await tabTo(page,'.catalog-card[data-lab="L01"] h3 a');
  await page.keyboard.press('Enter');await page.waitForURL(service.base+content.lessons.find(l=>l.lab_id==='L01').href);
  evidence('Catalog cu tastatura','Acces din parcurs și activare L01. Indicator de focus vizibil.');
  await page.goto(service.base+classification);
  eq(await page.locator(primary).getAttribute('href'),exterior,'Direct 2.2 continues to 2.4');
  const optionalLink=page.locator('.learning-continuation a[href="'+optional+'"]');
  eq(await optionalLink.count(),1,'One optional 2.3 action');
  ok((await optionalLink.locator('..').innerText()).includes('lectură opțională'),'Visible explanation');
  await optionalLink.click();await page.waitForURL(service.base+optional);
  eq(await page.locator('.learning-continuation a[href="'+exterior+'"]').count(),1,'2.3 leads to 2.4');
  await page.goto(service.base+exterior);
  const crumb=await page.locator('main .lesson-breadcrumb').innerText();
  ok(crumb.includes('Elementele din exteriorul cadrului'),'Direct 2.4 keeps canonical breadcrumb');
  await page.locator('.learning-context-top a[href="learning-path.html"]').click();await page.waitForURL(service.base+path);
  evidence('Relații și revenire','URL direct 2.2 → 2.3 opțional → 2.4, apoi URL direct 2.4 → parcurs.');
  const input=page.locator('#search');
  await tabTo(page,'#search');
  for(const [query,destination] of cases){
   await page.keyboard.press('Control+a');await page.keyboard.insertText(query);
   const links=await page.locator('#search-results a').evaluateAll(elements=>elements.map(el=>el.getAttribute('href')));
   eq(links[0],destination,'Best destination '+query);
   eq(new Set(links).size,links.length,'Unique destinations '+query);
   evidence('Căutare',query+' → '+destination);
  }
  await page.keyboard.press('Control+a');await page.keyboard.insertText('absent-qgis-89211');
  eq(await page.locator('#search-results').innerText(),'Niciun rezultat.','No result status');
  evidence('Căutare fără rezultat','Niciun rezultat.');
  await page.keyboard.press('Control+a');await page.keyboard.insertText('L15');
  await page.keyboard.press('ArrowDown');
  ok(await page.locator('#search-results a').first().evaluate(el=>{
   const rect=el.getBoundingClientRect(), hit=document.elementFromPoint(rect.x+rect.width/2,rect.y+Math.min(15,rect.height/2));
   return el===document.activeElement&&el.matches(':focus-visible')&&el.contains(hit);
  }),'Search result focused and unobscured');
  await page.keyboard.press('Escape');
  ok(await input.evaluate(el=>document.activeElement===el)&&await page.locator('#search-results').isHidden(),'Search Escape restores focus');
  await page.keyboard.press('Control+a');await page.keyboard.insertText('T03');
  await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');await page.waitForURL(service.base+'tutorials/t03.html');
  await page.goBack();await page.waitForURL(service.base+path);
  evidence('Rezultat cu tastatura','ArrowDown, Escape și revenire în câmp, Enter pe T03, apoi Înapoi în parcurs.');
  eq(errors,[],'No exception in tested flows');
  await context.close();
 }
 for(const width of [375,1280]){
  const context=await service.browser.newContext({javaScriptEnabled:false,viewport:{width,height:900}});
  const page=await context.newPage();
  const evidence=(test,details)=>console.log('PROBA '+JSON.stringify({test,route:page.url().slice(service.base.length),browser,width,height:900,theme:'light',js:'off',zoom:100,details}));
  await page.goto(service.base+'index.html');await page.locator('.home-actions a[href="learning-path.html"]').click();
  await page.locator('.learning-stages a[href="coordinates.html"]').click();
  await page.locator('.reading-notice a[href="lectii/map-definition.html"]').click();
  eq(await page.locator('main h1').innerText(),'2.1 Definiția hărții','First static lesson after native coordinates');
  await page.locator('.learning-continuation a[href="map-classification.html"]').click();
  await page.locator('.learning-continuation a[href="map-importance.html"]').click();
  await page.locator('.learning-continuation a[href="map-exterior.html"]').click();
  evidence('Traseu fără JavaScript','Homepage → parcurs → 1.1 → 2.1 → 2.2 → 2.3 opțional → 2.4.');
  await page.goto(service.base+classification);
  await page.locator('.reading-notice a[href="lectii/map-classification.html"]').click();
  ok(await page.locator('#exploreaza .classification-item').count()>0,'Static scale examples available from direct query');
  evidence('Intrare query fără JavaScript',classification+' → textul 2.2 și exemple de clasificare.');
  for(const ref of model.activePath.concat('map-importance')){
   const route=model.readingTarget(ref);
   const response=await page.goto(service.base+route);
   eq(response.status(),200,'Static entry '+ref);
   ok(await page.locator('main h1').first().isVisible(),'Static heading '+ref);
   ok((await page.locator('main').innerText()).length>350,'Static reading copy '+ref);
   if(route.startsWith('lectii/')){
    eq(await page.locator('script').count(),0,'No script dependency '+ref);
    ok(await page.locator('.learning-continuation a').count()>0,'Reading continuation '+ref);
    ok(await page.locator('main > nav a[href="../digital-companion.html"]').isVisible(),'Reading catalogue '+ref);
    ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Reading page fits '+ref);
   }
   if(route.includes('#'))ok(await page.locator('[id="'+route.split('#')[1]+'"]').isVisible(),'Static segment '+ref);
   evidence('Acoperire lectură',ref+' · '+(route.startsWith('lectii/')?'pagină generată':'pagină nativă'));
  }
  await context.close();
 }
}


async function checkRaster(page,service,ids){
 await page.goto(service.base+'challenges.html');
 for(const id of ids){
  await page.locator('[data-challenge="'+id+'"]').click();await page.waitForFunction(()=>!document.querySelector('#challenge-run').disabled);
  await page.locator('#challenge-methods').selectOption('raster-'+id.toLowerCase());await page.locator('#challenge-run').click();
  await page.locator('#challenge-results').waitFor({state:'visible',timeout:90000});
  eq(await page.locator('#challenge-results').getAttribute('data-result-kind'),'RASTER','Native raster challenge executed '+id);
  const metrics=await page.locator('#challenge-metrics').innerText();ok(metrics.length>20&&!/NaN|undefined/.test(metrics),'Raster metrics '+id);
  if(id==='R5'||id==='R6'){
   const copy=await page.locator('#challenge-interpretation').innerText();
   ok(copy.includes('0 este NoData pentru analiza locală')&&copy.includes('lipsa unei pierderi detectate')&&copy.includes('schimbare durabilă')&&copy.includes('anul detectării')&&copy.includes('acoperire din 2000'),'Forest-loss interpretation visible '+id);
   if(id==='R6')ok(copy.includes('model digital al suprafeței')&&copy.includes('coronamentul')&&copy.includes('anteriori sau ulteriori achiziției'),'DSM and temporal alignment caveat visible');
   console.log(JSON.stringify({id,copy,metrics}));
  }

 }
}
(async()=>{
 const service=await browserServer(),errors=[],failures=[],out=path.join(root,'tmp/qa/lot53');fs.mkdirSync(out,{recursive:true});
 try{
 if(process.argv.includes('--lot3')){await checkLot3(service);console.log('PASS Lot 3: '+checks+' assertions');return;}

 const page=await service.browser.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(service.base))failures.push(r.url());});
if(process.argv.includes('--lot1')){await checkRaster(page,service,['R5','R6']);eq(errors,[],'No runtime errors');return;}
 const navFor=ref=>ref.includes('@')?page.locator('[data-learning-scope="'+ref+'"]'):page.locator('.learning-continuation');
 async function visit(ref){
  await page.goto(service.base+model.target(ref));
  const hash=new URL(page.url()).hash;
  if(hash){const anchor=page.locator('[id="'+hash.slice(1)+'"]');await anchor.waitFor({state:'visible'});}
  ok((await page.locator('main .lesson-breadcrumb').innerText()).includes(content.lessons.find(l=>l.id===model.resourceId(ref)).title),'Canonical breadcrumb '+ref);
 }
 await page.goto(service.base+'index.html');await page.locator('.learning-home a[href="learning-path.html"]').first().click();
 eq(await page.locator('.learning-stages > li').count(),7,'Seven visible stages');
 for(const ref of model.activePath)eq(await page.locator('.learning-stages a[href="'+model.target(ref)+'"]').count(),1,'Each common step displayed once '+ref);
 // Follow actual primary links across all common steps, including query/hash routes.
 await page.locator('.learning-stages a[href="coordinates.html"]').click();
 for(const [i,ref] of model.activePath.entries()){
  eq(page.url(),service.base+model.target(ref),'Real navigation reaches scoped step '+ref);
  const nav=navFor(ref);await nav.waitFor();
  const primary=nav.locator('a.continuation-primary').first();
  const expected=model.activePath[i+1]||'final-project';
  eq(await primary.evaluate(a=>a.href),service.base+model.target(expected),'Derived next '+ref);
  const hrefs=await nav.locator('a').evaluateAll(a=>a.map(e=>e.href));eq(hrefs.length,new Set(hrefs).size,'No duplicate action '+ref);
  await primary.click();await page.waitForURL(service.base+model.target(expected));
 }
 eq(await page.locator('[data-project-variant]').count(),3,'One page, three application preparations');
 for(const [name,ending] of Object.entries(model.plan.endings)){
  const prep=page.locator('[data-project-variant="'+name+'"]');
  for(const ref of ending.slice(0,-1))ok(await prep.locator('a[href="'+model.target(ref)+'"]').count()===1,'Preparation '+name+'/'+ref);
  for(const ref of ending.slice(0,-1)){
   await visit(ref);const next=model.recommendedNext(ref);const a=page.locator('.learning-continuation a.continuation-primary').first();
   eq(await a.evaluate(e=>e.href),service.base+model.target(next),'Application continuation '+name+'/'+ref);await a.click();await page.waitForURL(service.base+model.target(next));
  }
  await visit(ending.at(-1));eq(model.continuations(ending.at(-1)),[],'Explicit terminal '+name);
  eq(await page.locator('.learning-continuation .continuation-primary').count(),0,'No automatic restart');
  await page.goto(service.base+'final-project.html');
 }
 // WFi anchors survive every dynamic panel change; they are static siblings, not replaced panels.
 for(const fragment of ['etape','proiect-date','workflow-integral']){
  await page.goto(service.base+'index.html');
  await page.goto(service.base+'workflow.html#'+fragment);
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForFunction(id=>{const e=document.getElementById(id);return e&&scrollY>100&&e.getBoundingClientRect().top<innerHeight/2&&e.getBoundingClientRect().bottom>100;},fragment);
  ok(true,'Workflow fragment actually scrolled into view after JS '+fragment);
  for(const key of ['data','crs','attributes','query','processing','symbology','layout','export']){
   await page.locator('[data-workflow="'+key+'"]').click();
   eq(await page.locator('#etape').count(),1,'Overview preserved');eq(await page.locator('#proiect-date').count(),1,'Project/data preserved');
   eq(await page.locator('[data-learning-scope="workflow@intro"] a.continuation-primary').getAttribute('href'),model.target('T01@core'),'Intro continuation survives panel');
  }
 }
 for(const hash of ['concept-rect','grila-intro','sisteme-rect','grila','crs-grid']){
  await page.goto(service.base+'index.html');await page.goto(service.base+'lesson.html?id=rectangular-coordinates#'+hash);
  await page.waitForFunction(id=>{const e=document.getElementById(id==='grila'?'crs-grid':id);return e&&scrollY>100&&e.getBoundingClientRect().top<innerHeight;},hash);
  ok(await page.locator('#'+(hash==='grila'?'crs-grid':hash)).isVisible(),'Dynamic fragment works '+hash);
 }
 // E53-01: beginners get a usable instruction and real links to later CRS study.
 await page.goto(service.base+'tutorials/t01.html#t01-core-layout');
 const datum=page.locator('#t01-core-layout');
 const datumText=await datum.innerText();
 ok(datumText.includes('opțiunea implicită recomandată pentru zona Bucureștiului')&&datumText.includes('notează transformarea utilizată'),'Beginner datum instruction');
 ok(datumText.includes('nu este disponibilă sau că lipsesc grile necesare')&&datumText.includes('verifică situația înainte de export'),'Warnings investigated before export');
 ok(!datumText.includes('Verifică CRS-ul sursă și țintă, zona de utilizare'),'Premature advanced criteria removed from core');
 for(const [href,anchor] of [['../lesson.html?id=rectangular-coordinates#sisteme-rect','#sisteme-rect'],['../projection-crs-lab.html','#v3-L03']]){
  await page.goto(service.base+'tutorials/t01.html#t01-core-layout');await datum.locator('a[href="'+href+'"]').click();
  await page.locator(anchor).waitFor({state:'visible'});ok(true,'Core link resolves to existing full resource '+href);
 }
 await page.goto(service.base+'styling-labeling.html');
 const lang=page.locator('[data-p05-lab="L07"] select[data-key="lang"]');
 for(const [language,label] of [['en','Style'],['ro','Stil'],['en','Style']]){
  await lang.selectOption(language);eq(await page.locator('.p05-extra legend').allTextContents(),['A · '+label,'B · '+label],'Live L07 localization');
 }
 await page.locator('[data-p05-lab="L07"] [data-action="share"]').click();const saved=page.url();ok(saved.includes('L07-design='),'Existing L07 state parameter retained');await page.reload();
 eq(await lang.inputValue(),'en','Language restored with existing state');eq(await page.locator('.p05-extra legend').allTextContents(),['A · Style','B · Style'],'Localized legends restored');
 for(const width of [375,390,768,1280])for(const dark of [false,true]){
  await page.setViewportSize({width,height:900});await page.goto(service.base+'index.html');await page.evaluate(d=>localStorage.setItem('cartografie-theme',d?'dark':'light'),dark);
  for(const route of ['learning-path.html','final-project.html','workflow.html','tutorials/t01.html']){
   await page.goto(service.base+route);eq(await page.locator('body').evaluate(e=>e.classList.contains('dark')),dark,'Actual theme');
   ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'No overflow '+width+'/'+route);
   if(width===390&&['learning-path.html','final-project.html'].includes(route))await page.screenshot({path:path.join(out,route.replace('.html','')+'-'+(dark?'dark':'light')+'-390.png')});
   if(width<500){await page.locator('#nav-toggle').click();eq(await page.locator('#nav-toggle').getAttribute('aria-expanded'),'true','Mobile opens');await page.keyboard.press('Escape');eq(await page.locator('#nav-toggle').getAttribute('aria-expanded'),'false','Mobile closes');}
  }
 }
 // Catalogue/direct Lxx entry and canonical operation query routes.
 await page.goto(service.base+'digital-companion.html');await page.locator('.catalog-card[data-lab="L03"] h3 a').click();ok(page.url().includes('projection-crs-lab.html'),'Catalogue enters canonical L03');
 await visit('zarr-cloud-data');ok(await page.locator('.learning-continuation').count()===1,'Direct lab has continuation');
 await page.goto(service.base+'final-project.html');
 const medical=await page.locator('#proiect-medical').innerText();
 for(const text of ['Buffer sau Nearest','nu sunt obligatorii ambele','puncte_interes','Dissolve dezactivat','Select by Location','intersect','creating new selection','Exportă doar bufferele selectate','ID-urile serviciilor păstrate','cel puțin un punct de interes','nu enumeră toate perechile serviciu–punct','nu calculează traseul'])ok(medical.includes(text),'Medical question answered with observable service selection: '+text);
 eq(await page.locator('#proiect-medical a[href$="vectorselection.html#select-by-location"]').count(),1,'Selection has official QGIS documentation');
 const operationLinks=await page.locator('[data-project-operation]').evaluateAll(a=>a.map(e=>({href:e.getAttribute('href'),id:e.dataset.projectOperation})));
 eq([...new Set(operationLinks.map(o=>o.id))].sort(),['raster-slope','vector-buffer','vector-dissolve','vector-intersection','vector-nearest'],'Five documented project operations');
 for(const o of operationLinks){await page.goto(service.base+o.href);await page.locator('#'+(o.id.startsWith('raster')?'raster':'vector')+'-operation-detail').waitFor();ok((await page.locator('main').innerText()).length>100,'Existing operation query resolves '+o.id);}
 await checkRaster(page,service,['R1','R2','R3','R4','R5','R6']);
 const nojs=await service.browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:900}}),staticPage=await nojs.newPage();
 for(const route of ['learning-path.html','final-project.html','workflow.html','tutorials/t01.html']){
  await staticPage.goto(service.base+route);eq(await staticPage.locator('#chapter-nav a').count(),71,'Static menu retained');ok(await staticPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Static mobile layout');
 }
 await staticPage.goto(service.base+'workflow.html#proiect-date');ok(await staticPage.locator('[data-learning-scope="workflow@intro"] a').isVisible(),'Static WFi continuation');await nojs.close();
 eq(errors,[],'No runtime errors');eq(failures,[],'No missing resources');
 const report={status:'PASS',checks,common:24,variants:3,errors,failures};fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
 }finally{await service.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
