// Operation B: independent exhaustive numeric fixtures and real SVG/DOM contracts.
const fs=require('fs'),path=require('path'),vm=require('vm'),http=require('http'),assert=require('assert/strict');
const {root,playwright,browserOptions,manifest,inspectNavigation}=require('./expectations.cjs');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');let checks=0;const ok=(x,m)=>{checks++;assert.ok(x,m);},equal=(a,b,m)=>{checks++;assert.deepEqual(JSON.parse(JSON.stringify(a)),JSON.parse(JSON.stringify(b)),m);};
const c={window:{}};vm.runInNewContext(read('js/classification-engine.js'),c);vm.runInNewContext(read('data/cartography-scenes.js'),c);const E=c.window.CARTO_CLASSIFY,D=c.window.CARTO_CARTOGRAPHY;
const reference=JSON.parse(read('tests/qa/classification-reference.json'));
const robustness=require('./classification-robustness.cjs')(E,{ok,equal});
const quantileRobustness=require('./quantile-robustness.cjs')(E,{ok,equal});
const auditNumeric=require('./audit-numeric.cjs')(E,{ok,equal});
for(const t of reference.cases){const before=JSON.stringify(t.values),r=E.classify(t.values,{method:t.method,classes:t.classes});equal(r.assignments,t.assignments,`Independent assignments ${t.name} ${t.method} ${t.classes}`);ok(r.breaks.length===t.breaks.length,'Independent effective class count');r.breaks.forEach((v,i)=>ok(Math.abs(v-t.breaks[i])<=1e-10*Math.max(1,Math.abs(v)),'Independent break'));ok(r.counts.reduce((s,v)=>s+v,0)+r.missing===t.values.length,'All objects accounted for');ok(JSON.stringify(t.values)===before,'Input immutable');
 for(let i=0;i<r.ranges.length;i++){const range=r.ranges[i];ok(range.lowerInclusive===(i===0)&&range.upperInclusive,'Interval contract');ok(r.values.every((v,j)=>r.assignments[j]!==i||(v<=range.upper&&(i===0?v>=range.lower:v>range.lower))),'Assignment agrees with exact legend bounds');}
 if(t.method==='jenks')equal(E.classify([...t.values].reverse(),{method:t.method,classes:t.classes}).breaks,r.breaks,'Deterministic order-independent Jenks');
}
for(const method of ['equal','quantile','jenks']){
 const r=E.classify([null,0,NaN,Infinity,-Infinity,'5',2,1],{method,classes:7});equal(r.assignments.map(v=>v===null),[true,false,true,true,true,true,false,false],'Missing distinct from zero');ok(r.reasons[2].length>0&&r.reasons[0]==='NULL','Explicit invalid handling');ok(E.classify([5,5,5],{method,classes:7}).effectiveClasses===1,'All-equal degeneracy');
 const n=E.classify([0,1,2,3,4,5],{method,classes:4,denominators:[10,0,null,-1,20,undefined],scale:100});equal(n.values,[0,null,null,null,20,null],'Rate, zero, NULL and nonpositive denominator');
 const extreme=E.classify([-1e308,0,1e308],{method,classes:2});ok(extreme.breaks.every(Number.isFinite)&&extreme.assignments.every(Number.isInteger),'Extreme finite values stay finite');
}
for(const opts of [{classes:0},{classes:2.2},{method:'unknown'},{scale:0},{denominators:[1]}]){assert.throws(()=>E.classify([1,2],opts));checks++;}
equal(D.cells.map(v=>v.numerator),reference.cases.find(t=>t.name==='absolute').values,'Public data match independently specified scene');
const rate=E.classify(D.cells.map(v=>v.numerator),{denominators:D.cells.map(v=>v.denominator),scale:100});equal(rate.values,reference.cases.find(t=>t.name==='rate').values,'Exact declared numerator/denominator semantics');
ok(Object.keys(D.books).length===7,'Seven deterministic book states');
const out=path.join(root,'tmp/qa/digital-companion-b');fs.mkdirSync(out,{recursive:true});
const server=http.createServer((req,res)=>{const rel=decodeURIComponent(new URL(req.url,'http://preview.invalid').pathname).replace(/^\/explorare-geospatiala\//,'')||'index.html',file=path.resolve(root,rel);if(!file.startsWith(root+path.sep)||rel.startsWith('content/')||rel.startsWith('tmp/'))return res.writeHead(404).end();fs.readFile(file,(e,data)=>{if(e)return res.writeHead(404).end();res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'})[path.extname(file)]||'application/octet-stream');res.end(data);});});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${server.address().port}/explorare-geospatiala/`,browser=await playwright().chromium.launch(browserOptions());const errors=[],external=[],timings=[];try{
 const page=await browser.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))external.push(r.url());});
 // Lot 1. Verify the shared depiction in all nine entry points and the separate 4.2 studio.
 const lessonIds=['diagrams','choropleth','cartodiagram','signs','areas','qualitative','flows','isolines','dots'];
 for(const key of lessonIds){
  await page.goto(base+'lesson.html?id=method-'+key+'#aceleasi-date');
  const select=mode=>page.locator('#same-data-tabs [data-mode="'+mode+'"]').click();
  await select('symbols');
  const geometry=await page.locator('#same-data-svg polygon').evaluateAll(ns=>ns.map(n=>n.getAttribute('points')));
  const expected=await page.evaluate(()=>{
   const {regions}=CARTO_DEMO;
   const areas=regions.map(({polygon})=>Math.abs(polygon.reduce((s,[x,y],i)=>{
    const [a,b]=polygon[(i+1)%polygon.length];return s+x*b-y*a;
   },0))/2);
   return {population:regions.map(r=>r.population),areas};
  });
  equal(await page.locator('#same-data-svg circle[data-value]').evaluateAll(ns=>ns.map(n=>+n.dataset.value)),expected.population.filter(v=>v>0),'Symbols preserve total in '+key);
  await select('choropleth');
  equal(await page.locator('#same-data-svg polygon').evaluateAll(ns=>ns.map(n=>n.getAttribute('points'))),geometry,'Shared geometry '+key);
  const items=await page.locator('#same-data-legend .method-legend-item').evaluateAll(ns=>ns.map(n=>[n.textContent,n.querySelector('i').style.background]));
  const fills=await page.locator('#same-data-svg polygon').evaluateAll(ns=>ns.map(n=>[n.querySelector('title').textContent,n.getAttribute('fill')]));
  const model=E.classify(expected.population,{method:'equal',classes:5,denominators:expected.areas});
  ok(await page.locator('#same-data-legend').isVisible() && /u²/.test(await page.locator('#same-data-caption').innerText()),'Visible legend and area units '+key);
  for(const [i,[title]] of fills.entries()){
   const shown=Number(title.match(/densitate ([\d,]+) unit/)[1].replace(',','.'));
   ok(Math.abs(shown-model.values[i])<5.1e-7,'Actual density from polygon area '+key);
   ok(title.includes('clasa '+(model.assignments[i]+1))&&items[model.assignments[i]][0].includes(title.slice(title.indexOf(' (')+2,-1)),'Visible class agrees with legend '+key);
  }
  for(const mode of ['cartodiagram','dots','qualitative']){
   await select(mode);ok(await page.locator('#same-data-legend').isHidden(),'Density legend only in cartogram');
   if(mode==='cartodiagram') equal(await page.locator('#same-data-svg rect[data-quantity="population"]').evaluateAll(ns=>ns.map(n=>+n.dataset.value)),expected.population,'Bars preserve totals');
   if(mode==='dots') ok(await page.locator('#same-data-svg circle').count()===expected.population.reduce((s,v)=>s+Math.round(v/20),0),'Dots preserve total at declared step');
  }
 }
 await page.goto(base+'lesson.html?id=method-choropleth');
 await page.locator('#same-data-tabs [data-mode="symbols"]').click();
 await page.evaluate(()=>{
  const r=CARTO_DEMO.regions;
  const rectangle=n=>[[0,0],[n,0],[n,10],[0,10]];
  r.forEach((v,i)=>{v.population=100;v.polygon=rectangle(i===0?10:20);});
  r[2].polygon=[[0,0],[1,1],[2,2]];
  r[3].polygon=null;
  r[4].population=100; // Density .5, exactly the upper limit of the first of three distinct classes.
  r[5].population=50; // Density .25, establish the comparison minimum.
 });
 await page.locator('#same-data-tabs [data-mode="choropleth"]').click();
 const densities=await page.locator('#same-data-svg polygon title').allTextContents();
 ok(densities[0].includes('densitate 1 ')&&densities[1].includes('densitate 0,5 '),'Equal population 100 yields densities 1 and 0.5 for areas 100 and 200');
 ok(densities[2].includes('indisponibilă')&&densities[3].includes('indisponibilă'),'Zero and missing polygon areas remain unclassified');
 ok(densities[4].includes('clasa 1')&&densities[4].includes('≤ 0,5 '),'Upper density limit is inclusive');
 ok((await page.locator('#same-data-legend').innerText()).includes('Fără valoare clasificabilă'),'Missing legend shown');
 const observed=[];
 const fmt=new Intl.NumberFormat('ro-RO',{maximumSignificantDigits:15});
 for(const synthetic of [false,true]){
  if(synthetic) await page.evaluate(()=>{const data=CARTO_METHOD_DATA.choropleth.regions;data.forEach((r,i)=>{r.density=i<2?0:i<4?12:100;r.growth=r.density;});});
  for(const attr of ['density','growth'])for(const method of ['equal','quantile'])for(const classes of [3,4,5,6]){
   const studio=page.locator('.method-specific');
   await studio.locator('#method-attribute').selectOption(attr);
   await studio.locator('#method-classification').selectOption(method);
   await studio.locator('#method-classes').fill(String(classes));
   const snapshot=await studio.evaluate((node,attr)=>({
    values:CARTO_METHOD_DATA.choropleth.regions.map(r=>r[attr]),
    legend:[...node.querySelectorAll('#method-specific-legend .method-legend-item')].map(e=>[e.textContent,e.querySelector('i').style.background]),
    regions:[...node.querySelectorAll('polygon.method-region')].map(e=>[e.querySelector('title').textContent,e.getAttribute('fill')])
   }),attr);
   const expected=E.classify(snapshot.values,{classes,method});
   const unit=attr==='density'?'loc./km²':'‰';
   if(!synthetic&&attr==='density'&&classes===4&&method==='quantile'){
    equal(expected.breaks,[38,59.25,105,142.75,210],'R7 independent thresholds');
    equal(expected.counts,[2,2,2,2],'R7 independent counts');
   }
   for(const [i,range] of expected.ranges.entries()){
    const lower=fmt.format(range.lower),upper=fmt.format(range.upper);
    const interval=range.lower===range.upper?upper:lower+(i===0?' ≤ x ≤ ':' < x ≤ ')+upper;
    equal(snapshot.legend[i][0],interval+' '+unit+' · '+(range.count||'fără valori'),'Exact visible bounds and count '+attr+' '+method+' '+classes);
   }
   snapshot.regions.forEach(([title,fill],i)=>{
    const cls=expected.assignments[i];
    ok(title.includes(fmt.format(snapshot.values[i])+' '+unit+' · clasa '+(cls+1)),'Tooltip agrees with expected class');
    const ink=fill.match(/\w\w/g).map(x=>parseInt(x,16));
    equal(snapshot.legend[cls][1],'rgb('+ink.join(', ')+')','Region and legend colour agree');
   });
   observed.push({synthetic,attr,method,classes,breaks:expected.breaks,counts:expected.counts});
  }
 }
 ok(observed.some(r=>r.synthetic&&r.counts.includes(0)),'Repeated inputs exercise empty intervals');
 await page.goto(base+'lesson.html?id=relief-models#exploreaza');
 const tints=()=>page.locator('#terrain-svg ellipse').evaluateAll(ns=>ns.map(n=>n.getAttribute('fill')));
 const colored=await tints();
 ok(new Set(colored).size===5&&colored.every(v=>v!=='none'),'Five altitude bands rendered');
 ok((await page.locator('label[for="terrain-shade"],label:has(#terrain-shade)').last().innerText()).includes('Tente hipsometrice'),'Visible hipsometric control name');
 ok((await page.locator('#exploreaza .result-panel').innerText()).includes('culoare unui interval de altitudine'),'Visible altitude-band explanation');
 await page.locator('#terrain-shade').uncheck();ok((await tints()).every(v=>v==='none'),'Toggle removes tint');
 await page.locator('#terrain-shade').check();equal(await tints(),colored,'Toggle restores tint');
 console.log(JSON.stringify({sharedLessons:lessonIds,densityFixture:{a:densities[0],b:densities[1],invalid:densities.slice(2,4),threshold:densities[4]},studio:observed,relief:colored}));
 if(process.argv.includes('--lot1')){ok(!errors.length,'No runtime errors '+errors);return;}
 for(const width of [1440,1024,768,390])for(const theme of ['light','dark'])for(const [file,kind,prefix] of [['classification-lab.html','classification','class'],['styling-labeling.html#map-design-studio','design','design']]){
  await page.setViewportSize({width,height:1000});await page.goto(base+file);await page.evaluate(theme=>document.body.classList.toggle('dark',theme==='dark'),theme);await page.waitForFunction(kind=>!!window.CARTO_CARTOGRAPHY_LABS?.[kind],kind);
  ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'No page overflow '+file+width+theme);
  const host=page.locator(kind==='classification'?'#classification-experiment':'#design-experiment');
  const labels=await host.evaluate(host=>{const ids=[...host.querySelectorAll('[id]')].map(n=>n.id);return {unique:new Set(ids).size===ids.length,labelled:[...host.querySelectorAll('input,select')].every(n=>n.labels.length>0)};});ok(labels.unique,'Unique lab DOM IDs');ok(labels.labelled,'Every control has native label association');
  const initial=await page.evaluate(kind=>JSON.stringify(window.CARTO_CARTOGRAPHY_LABS[kind].compare.getState()),kind);const svg=await host.locator('svg').first().elementHandle();
  const visualState=()=>host.evaluate(h=>JSON.stringify([...h.querySelectorAll('.carto-panel')].map(p=>({hidden:p.hidden,drawing:p.querySelector('.carto-drawing').innerHTML,legend:p.querySelector('.carto-legend').innerHTML,summary:p.querySelector('.carto-summary').textContent,table:p.querySelector('table')?.innerHTML}))));
  for(const book of Object.keys(D.books).filter(b=>b.startsWith(kind==='classification'?'BOOK_CLASS':'BOOK_DESIGN'))){
   await host.locator('#'+prefix+'-book').selectOption(book);const observed=await page.evaluate(kind=>{const lab=window.CARTO_CARTOGRAPHY_LABS[kind];return {state:lab.compare.getState(),metrics:lab.compare.getMetrics()};},kind);
   for(const id of ['A','B'])for(const [key,value] of Object.entries(D.books[book][id]))ok(observed.state.views[id][key]===value,'Canonical book '+book+' '+id+key);
   equal(observed.state,{views:{A:D.books[book].A,B:D.books[book].B},mode:'side',active:'A',sharedLocation:[1,0],context:{scene:kind}},'Complete canonical snapshot '+book);
   const cleanVisual=await visualState();
   await page.evaluate(kind=>{const lab=window.CARTO_CARTOGRAPHY_LABS[kind],D=window.CARTO_CARTOGRAPHY;lab.compare.update({views:{A:kind==='classification'?{method:'jenks',classes:7,metric:'rate',palette:'qualitative'}:{...D.design.overloaded,size:21},B:kind==='classification'?{method:'equal',classes:4,metric:'absolute',palette:'diverging'}:{...D.design.weak,halo:3}}});},kind);
   await host.locator('#'+prefix+'-mode').selectOption('toggle');ok(await host.locator('#'+prefix+'-book').inputValue()==='','Mode change clears stale book selection');
   await host.locator('[data-active="B"]').click();ok(await host.locator('#'+prefix+'-book').inputValue()==='','Active side clears stale book selection');
   if(kind==='classification'){await host.locator('#class-zone').selectOption('24');ok(await host.locator('#class-book').inputValue()==='','Zone change clears stale book selection');}
   else await page.evaluate(()=>window.CARTO_CARTOGRAPHY_LABS.design.compare.setSharedLocation([24,0]));
   await host.locator('#'+prefix+'-book').selectOption(book);
   const restored=await page.evaluate(kind=>{const c=window.CARTO_CARTOGRAPHY_LABS[kind].compare;return {state:c.getState(),metrics:c.getMetrics()};},kind);
   equal(JSON.stringify(restored.state),JSON.stringify(observed.state),'History-independent serialized state '+book);equal(restored.metrics,observed.metrics,'History-independent metrics '+book);equal(await visualState(),cleanVisual,'History-independent visual snapshot '+book);
   if(kind==='classification')for(const id of ['A','B']){const v=observed.state.views[id],expected=E.classify(D.cells.map(c=>c.numerator),{method:v.method,classes:Number(v.classes),denominators:v.metric==='rate'?D.cells.map(c=>c.denominator):null,scale:v.metric==='rate'?100:1});equal(observed.metrics[id].assignments,expected.assignments,'Rendered assignments match engine');ok(observed.metrics[id].counts.reduce((s,v)=>s+v,0)+observed.metrics[id].missing===24,'No hidden objects');}
   else for(const id of ['A','B'])ok(observed.metrics[id].visible<=observed.state.views[id].density&&observed.metrics[id].visible+observed.metrics[id].records.filter(r=>!r.placement).length===25,'Design labels account for every object');
  }
  await host.locator('#'+prefix+'-reset').click();equal(await page.evaluate(kind=>JSON.stringify(window.CARTO_CARTOGRAPHY_LABS[kind].compare.getState()),kind),initial,'Reset exact initial comparison');
  await host.locator('#'+prefix+'-mode').selectOption('toggle');await host.locator('[data-active="B"]').focus();await page.keyboard.press('Enter');ok(await host.locator('#'+prefix+'-panel-A').isHidden()&&await host.locator('#'+prefix+'-panel-B').isVisible(),'Keyboard toggle B');await host.locator('#'+prefix+'-mode').selectOption('side');
  if(kind==='classification'){
   for(const method of ['equal','quantile','jenks'])for(const k of ['4','5','7'])for(const metric of ['absolute','rate']){await host.locator('#class-A-method').selectOption(method);await host.locator('#class-A-classes').selectOption(k);await host.locator('#class-A-metric').selectOption(metric);ok(await host.locator('#class-panel-A tbody tr').count()===24,'Every row retained');}
   for(const palette of ['sequential','diverging','qualitative']){await host.locator('#class-A-palette').selectOption(palette);ok((await host.locator('#class-panel-A .carto-summary').innerText()).length>100,'Palette interpretation');}
   await host.locator('#class-B-method').selectOption('jenks');await host.locator('#class-B-classes').selectOption('7');await host.locator('#class-B-metric').selectOption('rate');await host.locator('#class-B-palette').selectOption('qualitative');await host.locator('#class-zone').selectOption('24');
   ok(await host.locator('[data-selected="true"]').count()===2,'Same object highlighted A/B');
   const checks=page.locator('[data-learning-question]');ok(await checks.count()===2,'Two formative checks');for(let i=0;i<2;i++){const form=checks.nth(i);for(let v=0;v<3;v++){await form.locator('input').nth(v).focus();await page.keyboard.press('Space');await form.locator('button[type=submit]').click();ok((await form.locator('[role=status]').innerText()).length>100,'Every variant has explanatory feedback');}await form.locator('button[type=reset]').click();ok(await form.locator('[role=status]').innerText()==='','Feedback reset');}
  } else {
   for(const preset of Object.keys(D.design)){await host.locator('#design-A-preset').selectOption(preset);equal(await page.evaluate(()=>window.CARTO_CARTOGRAPHY_LABS.design.compare.getState().views.A),D.design[preset],'Exact design preset');}
   for(const [key,value] of [['title','29'],['legend','2'],['size','20'],['outline','3'],['background','35'],['density','25'],['halo','3'],['hierarchy','equal'],['palette','qualitative']]){
    await host.locator('#design-A-preset').selectOption('strong');
    const snapshot=()=>page.evaluate(()=>{const c=window.CARTO_CARTOGRAPHY_LABS.design.compare;return {state:c.getState(),radii:[...document.querySelectorAll('#design-panel-A [data-point]')].map(n=>n.getAttribute('r')),labels:[...document.querySelectorAll('#design-panel-A [data-label-id]')].map(n=>n.outerHTML),priorities:c.getMetrics().A.records.map(r=>[r.feature.id,r.feature.priority])};});
    const before=await snapshot(),control=host.locator('#design-A-'+key);
    if(['hierarchy','palette'].includes(key))await control.selectOption(value);else await control.evaluate((n,v)=>{n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));},value);
    const after=await snapshot();equal(Object.keys(before.state.views.A).filter(k=>before.state.views.A[k]!==after.state.views.A[k]),[key],'Control owns only declared key '+key);equal(after.state.views.B,before.state.views.B,'Control keeps B unchanged '+key);
    if(key!=='size')equal(after.radii,before.radii,'Only symbol size/preset changes radii '+key);
    else {ok(JSON.stringify(after.radii)!==JSON.stringify(before.radii),'Symbol size actually changes radii');equal(after.priorities,before.priorities,'Symbol size preserves label priorities');equal(after.labels,before.labels,'Symbol size preserves rendered labels');ok(after.state.views.A.hierarchy===before.state.views.A.hierarchy,'Symbol size preserves label hierarchy');}
    if(key==='hierarchy')ok(after.radii.some(r=>Number(r)===16*D.design.strong.principalScale),'Strong explicit symbol scale survives label hierarchy change');
   }
   await host.locator('#design-A-density').focus();const before=await host.locator('#design-A-density').inputValue();await page.keyboard.press('ArrowRight');ok(await host.locator('#design-A-density').inputValue()!==before,'Keyboard density');ok(await page.evaluate(()=>document.activeElement.id==='design-A-density'),'Focus preserved after redraw');
   await page.locator('#repair-map').count().then(n=>ok(n===1,'Existing repair map intact'));
  }
  ok(await svg.evaluate(n=>n.isConnected),'Persistent SVG across all states');
  await page.locator(kind==='classification'?'#classification-experiment':'#map-design-studio').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(out,`${kind}-${width}-${theme}.png`)});
  const perf=await page.evaluate(kind=>{const lab=window.CARTO_CARTOGRAPHY_LABS[kind],host=document.querySelector(kind==='classification'?'#classification-experiment':'#design-experiment'),svgs=[...host.querySelectorAll('svg')],circles=[...host.querySelectorAll('[data-cell],[data-point]')],samples=[];for(let i=0;i<50;i++){const start=performance.now();lab.compare.update({views:{A:kind==='classification'?{method:['equal','quantile','jenks'][i%3]}:{density:i%26}}});samples.push(performance.now()-start);}for(let i=0;i<20;i++)lab.compare.reset();return {max:Math.max(...samples),mean:samples.reduce((a,b)=>a+b)/samples.length,persistent:svgs.every(n=>n.isConnected)&&circles.every(n=>n.isConnected),nodeCount:host.querySelectorAll('*').length};},kind);ok(perf.persistent,'Persistent map nodes through 50 updates and 20 resets');ok((await host.locator('.carto-status').innerText()).includes(kind==='classification'?'clase':'etichete vizibile'),'Live status describes current results');timings.push({width,theme,kind,...perf});
 }
 // Mount/destroy lifecycle, independent of existing components.
 await page.goto(base+'classification-lab.html');const lifecycle=await page.evaluate(()=>{const host=document.createElement('div');document.querySelector('main').append(host);let counts=[];for(let i=0;i<20;i++){const lab=window.CARTO_CARTOGRAPHY_LABS.mount(host,'classification');lab.compare.update({views:{B:{method:'jenks'}}});lab.destroy();counts.push(host.childElementCount);}host.remove();return counts;});ok(lifecycle.every(n=>n===0),'20 destroy/re-init cycles remove all nodes');
 for(const query of ['Equal Interval','Quantile','Jenks','Natural Breaks','clasificare','număr de clase','valori absolute','rate','normalizare','paletă secvențială','paletă divergentă','ierarhie vizuală','coliziuni etichete','Map Design Studio']){
  // The named Studio targets its section; general styling topics retain the page.
  await page.locator('#search').fill(query);const href=query==='Map Design Studio'?'styling-labeling.html#map-design-studio':/ierarhie|coliziuni/.test(query)?'styling-labeling.html':'classification-lab.html';const list=await page.locator('#search-results a').evaluateAll(nodes=>nodes.map(n=>({href:n.getAttribute('href'),snippet:n.querySelector('small').textContent})));const match=list.find(r=>r.href===href);ok(match&&match.snippet.length>20,'Relevant contextual search '+query);ok(!/[<>]|hartăÎncepător|informației\.Coordonatele/.test(match.snippet),'Clean search snippet');
 }
 const nojs=await browser.newContext({javaScriptEnabled:false});const fallback=await nojs.newPage();for(const width of [1440,1024,768,390])for(const file of ['classification-lab.html','styling-labeling.html#map-design-studio']){await fallback.setViewportSize({width,height:1000});await fallback.goto(base+file);ok((await fallback.locator('main').innerText()).includes('JavaScript'),'No-JS explains interactivity');ok(await fallback.locator('h1').isVisible(),'No-JS title');ok(await fallback.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'No-JS overflow');await fallback.locator('main h1').evaluate(n=>n.scrollIntoView({behavior:'instant',block:'center'}));const rect=await fallback.locator('main h1').boundingBox();ok(await fallback.evaluate(({x,y})=>{const el=document.elementFromPoint(x,y);return el&&!el.closest('.sidebar');},{x:rect.x+2,y:rect.y+2}),'No-JS heading not covered');}
 await nojs.close();ok(errors.length===0,'No browser errors: '+errors);ok(external.length===0,'No external runtime requests: '+external);fs.writeFileSync(path.join(out,'summary.json'),JSON.stringify({checks,numericReferenceCases:reference.cases.length,robustness,quantileRobustness,errors,external,timings},null,2));console.log(JSON.stringify({checks,numericReferenceCases:reference.cases.length,robustness,quantileRobustness,errors,external,timings}));
 }finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exit(1);});
