/* P07: independent numerical fixtures, real exports, native-page and resilience checks. */
const fs=require('fs'),path=require('path'),vm=require('vm'),http=require('http'),assert=require('assert/strict');
const {pathToFileURL}=require('url');const {root,playwright,browserOptions}=require('./expectations.cjs');
const read=p=>fs.readFileSync(path.join(root,p),'utf8'),ref=JSON.parse(read('tests/qa/p07-reference.json'));
let checks=0,maxError=0;const ok=(v,m)=>{checks++;assert.ok(v,m);},eq=(a,b,m)=>{checks++;assert.deepEqual(a,b,m);},near=(a,b,t=1e-6,m='Independent reference')=>{checks++;maxError=Math.max(maxError,Math.abs(a-b));assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=Math.max(t,Math.abs(b)*2e-12),m+': '+a+' / '+b);};
const out=path.join(root,'tmp/qa/p07');fs.mkdirSync(out,{recursive:true});
// Portable export contract: PNG integrity/decoding/content plus independent PGW geometry.
// The former Windows pixel hash is diagnostic only; fonts are not a cross-OS oracle.
function pngStructure(png){
 assert(png.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),'PNG signature');
 let offset=8,first=true,idat=false,ended=false;
 while(offset<png.length){
  assert(offset+12<=png.length,'Complete PNG chunk');const n=png.readUInt32BE(offset),end=offset+12+n;
  assert(end<=png.length,'Complete PNG payload');const kind=png.toString('ascii',offset+4,offset+8);
  assert(!first||kind==='IHDR'&&n===13,'First IHDR');first=false;
  let crc=0xffffffff;for(const byte of png.subarray(offset+4,end-4)){crc^=byte;for(let bit=0;bit<8;bit++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}
  assert.equal((crc^0xffffffff)>>>0,png.readUInt32BE(end-4),'PNG chunk CRC '+kind);
  if(kind==='IDAT')idat=true;
  if(kind==='IEND'){assert.equal(n,0);assert.equal(end,png.length);ended=true;}
  offset=end;
 }
 assert(idat&&ended,'PNG image data and terminator');
 assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[2362,1772],'PNG frame dimensions');
}
function exportGeometry(pgw,world){
 assert.equal(pgw.length,6,'Exactly six PGW values');assert(pgw.every(Number.isFinite),'Finite PGW');
 const pixel=(world==='buc'?10000:100000)*.0254/150,E0=world==='buc'?585000:835000,N1=world==='buc'?326500:428000;
 const close=(a,b)=>assert(Math.abs(a-b)<1e-6,'PGW expected '+b+' got '+a);
 close(pgw[0],pixel);assert.deepEqual(pgw.slice(1,3),[0,0],'North-up rotation');close(pgw[3],-pixel);
 close(pgw[4],E0+pixel/2);close(pgw[5],N1-pixel/2);
 assert(pgw[0]>0&&pgw[3]<0,'East right, north up');
 // Both ends of the PNG frame map to the expected pixel-centre coordinates.
 assert(Math.abs(pgw[4]+(2362-1)*pgw[0]-(E0+(2362-.5)*pixel))<.0012,'PNG right edge / PGW, six-decimal rounding');
 assert(Math.abs(pgw[5]+(1772-1)*pgw[3]-(N1-(1772-.5)*pixel))<.0009,'PNG bottom edge / PGW, six-decimal rounding');
}
async function exportContent(page,png){
 pngStructure(png);
 const metrics=await page.evaluate(async encoded=>{
  const blob=await (await fetch('data:image/png;base64,'+encoded)).blob(),image=await createImageBitmap(blob);
  const c=document.createElement('canvas');c.width=image.width;c.height=image.height;const ctx=c.getContext('2d');ctx.drawImage(image,0,0);image.close();
  const a=ctx.getImageData(0,0,c.width,c.height).data,colors=new Set();let opaque=0,min=255,max=0;
  for(let y=20;y<c.height;y+=23)for(let x=20;x<c.width;x+=23){const i=(y*c.width+x)*4;if(a[i+3]>240)opaque++;const l=(a[i]+a[i+1]+a[i+2])/3;min=Math.min(min,l);max=Math.max(max,l);colors.add([a[i]>>4,a[i+1]>>4,a[i+2]>>4,a[i+3]>>4].join(','));}
  return {width:c.width,height:c.height,opaque,colors:colors.size,range:max-min};
 },png.toString('base64'));
 assert(metrics.opaque>5000,'Real opaque map coverage');assert(metrics.colors>25&&metrics.range>80,'Nonblank varied cartographic content');
 return metrics;
}

(async()=>{
 const transform=await import(pathToFileURL(path.join(root,'js/georef/transforms.js'))),raster=await import(pathToFileURL(path.join(root,'js/georef/rectify.js')));
 const source=read('js/p07-zarr.js'),ctx=vm.createContext({});vm.runInContext(source.slice(source.indexOf('const CONFIG'),source.indexOf('/* ===================================================================== texturi ilustrative')),ctx);
 let zarrChecks=0,geoChecks=0;
 for(const c of ref.zarr){ctx.state=c.state;const result=JSON.parse(vm.runInContext('Object.assign(S,state);JSON.stringify(calcul())',ctx));for(const[k,v]of Object.entries(c.expected)){if(['mbEst','timp'].includes(k))near(result[k],v,1e-9,'Compressed/time oracle '+k);else eq(result[k],v,'Exact chunk/byte oracle '+k);zarrChecks++;}}
 const snapshot=JSON.parse(read('data/zarr/anm-snapshot.json'));for(const variable of Object.values(snapshot.vars))for(const key of ['anual','ultima_zi']){const a=variable[key];eq(Buffer.from(a.b64,'base64').length,a.shape.reduce((p,n)=>p*n,1),'Quantized shape');ok(Number.isFinite(a.lo)&&Number.isFinite(a.hi)&&a.lo<=a.hi,'Finite decoding range');zarrChecks+=2;}
 eq(zarrChecks,4224,'P07-A Zarr coverage preserved');const configuration=JSON.parse(vm.runInContext('JSON.stringify(CONFIG)',ctx));for(const [name,variable]of Object.entries(snapshot.vars))eq(variable.frontiera,configuration.FRONTIERE[name],'Snapshot/model frontier agreement');
 for(const c of ref.georef){const m=transform.fitTransform(c.type,c.gcps);ok(m.ok,'Regular model accepted '+c.type);c.probes.forEach((p,i)=>m.forward(...p).forEach((v,j)=>{near(v,c.expected.forward[i][j]);geoChecks++;}));m.residuals.forEach((r,i)=>{near(r.dE,c.expected.residuals[i][0]);near(r.dN,c.expected.residuals[i][1]);geoChecks+=2;});near(m.rmse,c.expected.rmse);geoChecks++;if(c.expected.inverse)c.gcps.forEach((p,i)=>m.inverse(p.E,p.N).forEach((v,j)=>{near(v,c.expected.inverse[i][j]);geoChecks++;}));}
 eq(geoChecks,830,'P07-A regular mathematical comparisons preserved');
 let negativeChecks=0;
 for(const[type,n]of Object.entries({linear:2,helmert:2,poly1:3,projective:4,poly2:6,poly3:10,tps:10})){
  const coincident=Array.from({length:n},(_,i)=>({x:i*10,y:-i*i,E:586000,N:325000}));ok(!transform.fitTransform(type,coincident).ok,'Coincident targets rejected '+type);negativeChecks++;
  const duplicate=coincident.map((p,i)=>({...p,x:0,y:0,E:586000+i*10,N:325000+i*i}));ok(!transform.fitTransform(type,duplicate).ok,'Coincident sources rejected '+type);negativeChecks++;
  ok(!transform.fitTransform(type,coincident.slice(1)).ok,'Minimum GCP count '+type);negativeChecks++;
  ok(!transform.fitTransform(type,coincident.map((p,i)=>({...p,E:i?NaN:p.E}))).ok,'Nonfinite GCP rejected '+type);negativeChecks++;
 }
 assert.throws(()=>raster.worldFile({res:NaN,E0:1,N1:1}));checks++;assert.throws(()=>raster.rectify(new Uint8ClampedArray(256),8,8,{res:1,E0:0,N1:0,w:8,h:8},{inverse:()=>[NaN,0]}));checks++;
 for(const type of ['poly1','projective','poly2','poly3','tps']){const n=transform.TRANSFORMS[type].min,g=Array.from({length:n},(_,i)=>({x:i,y:2*i,E:585000+i,N:323500+i*3}));ok(!transform.fitTransform(type,g).ok,'Collinear rank failure '+type);negativeChecks++;}
 ok(!transform.fitTransform('unknown',[]).ok,'Unknown model is a safe failure');ok(!transform.fitTransform('linear',[null,null]).ok,'Null point records are a safe failure');
 const {compareErrorMagnitudes}=await import(pathToFileURL(path.join(root,'js/georef/diagnose.js')));
 for(const [fit,known,kind,ratio] of [[120,20,'fitHigher',6],[20,120,'truthHigher',6],[3,1,'comparable',3],[0,2,'fitZero'],[2,0,'truthZero'],[0,0,'bothZero'],[1e-7,1e-7,'bothZero'],[NaN,2,'missing'],[2,undefined,'missing']]){
  const result=compareErrorMagnitudes(fit,known);eq(result.kind,kind,'ERR-032 symmetric comparison');eq(result.ratio,ratio,'ERR-032 ratio');
 }
 const {PointStore}=await import(pathToFileURL(path.join(root,'js/georef/gcp.js')));const store=new PointStore();for(const state of ['{}','null','{"points":{},"nextNum":1}','{"points":[],"nextNum":0}']){assert.throws(()=>store.restore(state));checks++;}
 const unitChecks=checks;
 const server=http.createServer((req,res)=>{const rel=decodeURIComponent(new URL(req.url,'http://preview').pathname).replace(/^\/explorare-geospatiala\//,'')||'index.html',f=path.resolve(root,rel);if(!f.startsWith(root+path.sep)||/^(tmp|content)\//.test(rel))return res.writeHead(404).end();fs.readFile(f,(e,b)=>{if(e)return res.writeHead(404).end();res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.woff2':'font/woff2'})[path.extname(f)]||'application/octet-stream');res.end(b);});});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+'/explorare-geospatiala/',browser=await playwright().chromium.launch(browserOptions()),errors=[],missing=[],external=[],timings=[],exports=[];
 try{
  for(const[id,route,global]of [['L12','zarr-cloud-data.html','CARTO_ZARR'],['L19','georeferencing-lab.html','CARTO_GEO']]){
   if(process.argv.includes('--lot1') && id!=='L19')continue;
   const context=await browser.newContext({viewport:{width:1440,height:1000},acceptDownloads:true,reducedMotion:'reduce'});const page=await context.newPage();page.on('pageerror',e=>errors.push(id+': '+e.message));page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(base))missing.push(r.url());});await context.route('**/*',r=>{if(r.request().url().startsWith(base))return r.continue();external.push(r.request().url());return r.abort();});
   const start=Date.now();await page.goto(base+route);await page.waitForFunction(()=>document.querySelector('#p07-fallback').hidden);timings.push({id,readyMs:Date.now()-start,heapBefore:await page.evaluate(()=>performance.memory?.usedJSHeapSize)});
   ok(await page.locator('#p07-app').isVisible(),'Native app initialized');
   const rejected=await page.evaluate(id=>{const bad=id==='L12'?[{an:2025.5},{data:'2026-02-31'},{lon:Infinity},{layout:'other'}]:[{world:'other'},{seed:0},{type:'other'},{points:[[Infinity,1,1,1,0,1]]}];return bad.map(s=>{try{CARTO_P07.validate(s);return false;}catch{return true;}});},id);ok(rejected.every(Boolean),'Malformed URL values are rejected');
   if(id==='L12'){
    await page.locator('#sel-sc').selectOption('harta');await page.locator('#in-data').fill('2025-07-01');await page.locator('#in-data').dispatchEvent('change');ok((await page.locator('#p07-app').innerText()).includes('media anuală reală 2025'),'Selected day uses labelled annual display');
    await page.locator('#in-data').fill('2027-01-01');await page.locator('#in-data').dispatchEvent('change');ok((await page.locator('#m-warn').innerText()).length>30,'Future dates warn about preallocation');
    const before=await page.evaluate(()=>CARTO_ZARR.getState().th);await page.locator('#cub').focus();await page.keyboard.press('ArrowRight');ok((await page.evaluate(()=>CARTO_ZARR.getState().th))!==before,'Keyboard cube rotation');await page.locator('#btn-tur').click();ok(await page.locator('#tur').isVisible(),'Tour preserved');await page.locator('#tur-x').click();await page.locator('#m-keys').focus();await page.keyboard.press('Enter');ok(await page.locator('#modal').isVisible(),'Keyboard chunk inspection');await page.keyboard.press('Escape');ok(await page.locator('#modal').isHidden(),'Inspector Escape closes');ok(await page.locator('#m-keys').evaluate(n=>n===document.activeElement),'Inspector returns focus');
   }else{
    await page.locator('#tab-rect').click();
    const before=await page.evaluate(()=>{const r=CARTO_GEO.getResults();return {rmse:r.rmse,known:r.truth.mean,chk:r.checkRmse,state:CARTO_GEO.getState()};});
    near(before.rmse,141918.0817,.01,'Default oblique ZAREA GCP RMSE');
    near(before.known,21057.5868,.01,'Default oblique ZAREA mean synthetic error');
    near(before.chk,416439.58,.1,'Default oblique ZAREA independent RMSE');
    ok((await page.locator('#chart-note').innerText()).includes('6,7 ori mai mare decât eroarea reală medie'),'Rendered note detects GCP RMSE much larger');
    await page.locator('#p07-lang').selectOption('en');
    ok((await page.locator('#chart-note').innerText()).includes('6.7 times the mean known error'),'English note uses localized ratio');
    await page.locator('#p07-lang').selectOption('ro');
    await page.evaluate(async state=>CARTO_GEO.restore({...state,points:state.points.filter(p=>p.role!=='check')}),before.state);
    await page.locator('#tab-rect').click();
    ok((await page.locator('#chart-note').innerText()).includes('indisponibil fără puncte independente'),'No check set clearly explained');
    console.log(JSON.stringify({ERR032:{rmse:before.rmse,known:before.known,independent:before.chk,noteWithoutChecks:await page.locator('#chart-note').innerText()}}));
    if(process.argv.includes('--lot1')){eq(errors,[],'No runtime errors');return;}
    await page.evaluate(async state=>CARTO_GEO.restore(state),before.state);
    eq(await page.locator('#world option').count(),2,'Exactly two fictional maps');ok(!(await page.locator('#world').innerText()).includes('Gauss'),'Stereo70-only workflow');
    ok(await page.locator('#busy').isHidden(),'Loading indicator actually hidden');eq(await page.locator('#guide .steps > li').count(),6,'Six guide steps');eq(await page.locator('#guide [data-ex]').count(),3,'Three exercises');
    for(const show of await page.locator('#guide [data-show]').all()){await show.click();const target=await show.getAttribute('data-show');ok(await page.locator(target).isVisible(),'Tutorial target is visible');}
    for(const [n,type]of [[1,'projective'],[2,'tps'],[3,'poly1']]){await page.locator('[data-ex="'+n+'"]').click();await page.waitForFunction(type=>CARTO_GEO.getState().type===type&&document.querySelector('#busy').hidden,type);eq(await page.locator('#type').inputValue(),type,'Exercise preserves its model');}
    await page.locator('#p07-reset').click();await page.waitForFunction(()=>document.querySelector('#p07-status').textContent.includes('Resetare completă'));ok(await page.locator('#hints-on').isChecked(),'Reset restores default hints');ok(!(await page.locator('#r-mc').isChecked()),'Reset restores default uncertainty toggle');eq(await page.locator('#r-mode').inputValue(),'curtain','Reset restores comparison mode');
    await page.locator('#preset-clean').click();await page.locator('#pts tr button').first().click();await page.locator('#ed-x').fill('invalid');await page.locator('#ed-x').dispatchEvent('change');eq(await page.locator('#ed-x').getAttribute('aria-invalid'),'true','Invalid coordinate is announced');await page.locator('#type').focus();await page.locator('#type').selectOption('poly1');eq(await page.locator('#ed-x').getAttribute('aria-invalid'),'false','Restored valid coordinate clears invalid state');ok(await page.locator('#toast').isHidden(),'No stale coordinate notice');await page.locator('#type').selectOption('projective');const regular=await page.evaluate(()=>CARTO_GEO.getState());
    await page.evaluate(async saved=>{const p=saved.points.filter(p=>p.role==='gcp').slice(0,2).map(p=>({...p,X:325000,Y:586000}));await CARTO_GEO.restore({...saved,type:'helmert',points:p,nextNum:100});},regular);ok(await page.evaluate(()=>!CARTO_GEO.getResults().model),'Degenerate browser fit rejected');ok(await page.locator('#x-png').isDisabled(),'Invalid PNG disabled');ok(await page.locator('#x-pgw').isDisabled(),'Invalid world file disabled');ok(!(await page.locator('#summary').innerText()).includes('0,00 m'),'No fabricated zero RMSE');
    await page.evaluate(async saved=>CARTO_GEO.restore(saved),regular);await page.locator('#kb-col').fill('510');await page.locator('#kb-row').fill('510');await page.locator('#kb-add').focus();await page.keyboard.press('Enter');eq(await page.evaluate(()=>CARTO_GEO.getState().points.length),19,'Keyboard adds GCP');ok(await page.locator('#ed-x').evaluate(n=>n===document.activeElement),'Coordinate editor receives focus');await page.locator('#undo').click();eq(await page.evaluate(()=>CARTO_GEO.getState().points.length),18,'Undo preserved');
    for(const world of ['buc','delta']){
     await page.locator('#world').selectOption(world);await page.waitForFunction(world=>CARTO_GEO.getState().world===world&&document.querySelector('#busy').hidden,world);await page.locator('#preset-clean').click();await page.locator('#tab-rect').click();
     for(const selector of ['#x-png','#x-pgw']){const event=page.waitForEvent('download',{timeout:60000});await page.locator(selector).click();const d=await event,p=path.join(out,d.suggestedFilename());await d.saveAs(p);exports.push(p);}
     const png=fs.readFileSync(exports.at(-2)),pgw=fs.readFileSync(exports.at(-1),'utf8').trim().split(/\s+/).map(Number);
     const metrics=await exportContent(page,png);checks++;exportGeometry(pgw,world);checks++;
     eq(path.basename(exports.at(-2),'.png'),path.basename(exports.at(-1),'.pgw'),'PNG/PGW same frame basename');
     ok((await page.locator('#export-note').innerText()).includes('EPSG:3844'),'CRS export instruction');
     const imageHash=require('crypto').createHash('sha256').update(png).digest('hex');
     if(world==='buc'&&process.env.P07_REFERENCE_PNG_SHA256)eq(imageHash,process.env.P07_REFERENCE_PNG_SHA256,'Optional environment-specific visual reference');
     const reject=fn=>{assert.throws(fn);checks++;negativeChecks++;};
     reject(()=>pngStructure(png.subarray(0,png.length-12)));
     const corrupt=Buffer.from(png);corrupt[50]^=1;reject(()=>pngStructure(corrupt));
     for(const bad of [[...pgw,0],[pgw[0]*2,...pgw.slice(1)],[pgw[0],1,...pgw.slice(2)],[...pgw.slice(0,3),-pgw[3],...pgw.slice(4)],[...pgw.slice(0,4),pgw[4]+100,pgw[5]]])reject(()=>exportGeometry(bad,world));
     const blank=await page.evaluate(()=>{const c=document.createElement('canvas');c.width=2362;c.height=1772;c.getContext('2d').fillRect(0,0,c.width,c.height);return c.toDataURL('image/png').split(',')[1];});
     await assert.rejects(()=>exportContent(page,Buffer.from(blank,'base64')),/Nonblank varied/);checks++;negativeChecks++;
     console.log(JSON.stringify({export:world,status:'PASS',metrics,sha256:imageHash,hashPolicy:'Diagnostic only unless P07_REFERENCE_PNG_SHA256 pins a declared reference environment',negativeExportChecks:8}));
    }
    await page.evaluate(()=>{for(const key of Object.keys(localStorage))if(key.startsWith('georef-lab:v2:'))localStorage.setItem(key,'{}');});await page.reload();await page.waitForFunction(()=>document.querySelector('#p07-fallback').hidden);eq(await page.locator('#pts tr').count(),18,'Corrupt storage recovers safely');
   }
   for(const href of await page.locator('.p07-prose a').evaluateAll(ns=>ns.map(n=>n.href))){const u=new URL(href);if(u.origin!==new URL(base).origin)continue;const response=await page.request.get(href);ok(response.ok(),'Context destination available');if(u.hash){const html=await response.text();if(html.includes('id="'+u.hash.slice(1)+'"'))ok(true,'Static context anchor '+href);else{const target=await context.newPage();await target.goto(href);ok(await target.locator('[id="'+u.hash.slice(1)+'"]').count()===1,'Actual runtime context anchor '+href);await target.close();}}}
   await page.evaluate(id=>{const u=new URL(location.href);u.searchParams.set(id,JSON.stringify({v:999,state:{world:'bad',an:2025.5}}));history.pushState(null,'',u);dispatchEvent(new PopStateEvent('popstate'));},id);await page.waitForFunction(()=>document.querySelector('#p07-status').textContent.includes('URL'));ok(!(await page.locator('#p07-app').innerText()).includes('NaN'),'Corrupt URL has safe finite fallback');
   if(id==='L19'){await page.locator('#pts tr button').first().click();await page.locator('#ed-delete').click();}
   await page.locator('#p07-share').click();const saved=await page.evaluate(g=>window[g].getState(),global);await page.reload();await page.waitForFunction(()=>document.querySelector('#p07-fallback').hidden);const restored=await page.evaluate(g=>window[g].getState(),global);for(const key of id==='L12'?['layout','sc','var','data','lon','lat','filtru']:['world','scen','seed','type'])eq(restored[key],saved[key],'URL restoration '+key);if(id==='L19'){eq(restored.points,saved.points,'URL preserves GCP IDs, coordinates and roles after deletion');eq(restored.nextNum,saved.nextNum,'URL preserves point numbering');}
   for(const width of [390,768,1024,1440])for(const dark of [false,true])for(const lang of ['ro','en']){
    await page.setViewportSize({width,height:1000});await page.evaluate(v=>document.body.classList.toggle('dark',v),dark);const workBefore=await page.evaluate(g=>JSON.stringify(window[g].getState()),global);await page.locator('#p07-lang').selectOption(lang);eq(await page.evaluate(g=>JSON.stringify(window[g].getState()),global),workBefore,'Language preserves student work');await page.waitForFunction(l=>document.querySelector('main').lang===l,lang);
    ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'No horizontal overflow '+id+'/'+width+'/'+dark+'/'+lang);eq(await page.locator('#p07-app').getAttribute('lang'),lang,'App language');await page.locator('#p07-lang').focus();ok(await page.locator('#p07-lang').evaluate(n=>n===document.activeElement&&getComputedStyle(n).outlineStyle!=='none'),'Visible keyboard focus');
    if(lang==='en')ok((await page.locator('#p07-app').innerText()).includes(id==='L12'?'Required S3 objects':'Quick guide'),'Translated workflow');if(width===390||width===1440){await page.locator('#p07-app').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(out,id+'-'+width+'-'+lang+'-'+(dark?'dark':'light')+'.png')});}
   }
   const dom=[];for(let i=0;i<50;i++){await page.locator('#p07-lang').selectOption(i%2?'ro':'en');dom.push(await page.locator('#p07-app *').count());}ok(Math.max(...dom)-Math.min(...dom)<5,'50 interactions have bounded DOM');const count=await page.locator('#p07-app canvas').count();for(let i=0;i<3;i++){await page.evaluate(async g=>{window[g].destroy();await window[g].init();},global);}eq(await page.locator('#p07-app canvas').count(),count,'Repeated mount has bounded canvas count');
   await page.evaluate(()=>{const u=new URL(location.href);u.searchParams.set('unrelated','keep');history.replaceState(null,'',u);});await page.locator('#p07-reset').click();eq(await page.evaluate(()=>new URL(location.href).searchParams.get('unrelated')),'keep','Reset preserves other URL owners');ok(await page.locator('#p07-app').isVisible(),'Reset remains operational');timings.at(-1).heapAfter=await page.evaluate(()=>performance.memory?.usedJSHeapSize);await context.close();
  }
  const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();for(const width of [390,768])for(const route of ['zarr-cloud-data.html','georeferencing-lab.html']){await page.setViewportSize({width,height:1000});await page.goto(base+route);ok(await page.locator('h1').isVisible(),'No-JS title');ok(await page.locator('#p07-fallback').isVisible(),'Explicit no-JS explanation');ok((await page.locator('.p07-prose').innerText()).length>500,'Static method and limitations');ok(await page.locator('#p07-app').isHidden(),'Inactive interface hidden safely');await page.locator('h1').evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));ok(await page.locator('h1').evaluate(n=>{const b=n.getBoundingClientRect();return !document.elementFromPoint(b.left+5,b.top+5)?.closest('.sidebar');}),'No-JS title unobscured');}await context.close();
  eq(errors,[],'No browser exceptions');eq(missing,[],'No missing assets');eq(external,[],'No unexpected network requests');const report={status:'PASS',checks,unitChecks,zarrChecks,geoChecks,negativeChecks,maxError,timings,exports,errors,missing,external};fs.writeFileSync(path.join(out,'p07-result.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
