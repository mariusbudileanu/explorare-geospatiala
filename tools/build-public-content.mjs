/** Build static recovery content and the textual search index from the existing renderers.
 * Usage: node tools/build-public-content.mjs [--check]
 * Requires Playwright and a Chromium executable (QA_BROWSER_PATH); no runtime dependency.
 */
import fs from 'node:fs';
import {buildWorkshops} from './workshop-content.mjs';
import {buildLearning} from './learning-content.mjs';
import {readingPage} from './reading-content.mjs';
import {extractSearchContent} from './search-content.mjs';
import {decorateNavigation} from './navigation-content.mjs';
import path from 'node:path';
import http from 'node:http';
import vm from 'node:vm';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.CODEX_NODE_MODULES ? path.join(process.env.CODEX_NODE_MODULES,'playwright') : 'playwright');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const check=process.argv.includes('--check');
buildWorkshops(root,{check});
buildLearning(root,{check});
const context={window:{}};vm.createContext(context);vm.runInContext(fs.readFileSync(path.join(root,'data/content-manifest.js'),'utf8'),context);
for(const file of ['data/learning-model.js','data/glossary.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context);
const {CARTO_CONTENT:manifest,CARTO_LEARNING:model,CARTO_GLOSSARY:glossary}=context.window;
const qgisBridges=JSON.parse(fs.readFileSync(path.join(root,'data/qgis-links.json'),'utf8')).bridges;
const write=(relative,content)=>{const p=path.join(root,relative),actual=fs.existsSync(p)?fs.readFileSync(p,'utf8'):'';if(actual.replace(/\r\n/g,'\n')===content.replace(/\r\n/g,'\n'))return;if(check)throw Error('Generated file is stale: '+relative);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,content);};
const registry=JSON.parse(fs.readFileSync(path.join(root,'data/data-registry.json'),'utf8'));
write('data/data-registry.js','/* Generated from data-registry.json. */\nwindow.CARTO_DATA_REGISTRY = '+JSON.stringify(registry,null,2)+';\n');
const server=http.createServer((req,res)=>{
 const rel=decodeURIComponent(new URL(req.url,'http://preview.invalid').pathname).replace(/^\/explorare-geospatiala\//,'')||'index.html';
 const p=path.resolve(root,rel);
 if(!p.startsWith(root+path.sep)||!(/^(assets|css|js|data|tutorials)\//.test(rel)||/^[^/]+\.html$/.test(rel))){res.writeHead(404).end();return;}
 const type={'.js':'text/javascript','.html':'text/html; charset=utf-8','.json':'application/json','.css':'text/css','.geojson':'application/geo+json','.svg':'image/svg+xml','.tif':'image/tiff'}[path.extname(p)]||'application/octet-stream';
 fs.readFile(p,(e,b)=>{if(e){res.writeHead(404).end();return;}res.writeHead(200,{'Content-Type':type});res.end(b);});
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base=`http://127.0.0.1:${server.address().port}/explorare-geospatiala/`;
const browser=await chromium.launch({headless:true,...(process.env.QA_BROWSER_PATH?{executablePath:process.env.QA_BROWSER_PATH}:{})});
try {
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const generated=new Map();let licenseSummary='';
 const homeSections=new Map();
 await page.goto(base+'index.html');
 for(const id of ['theme-overview','feature-cards','future-cards'])homeSections.set(id,await page.locator('#'+id).innerHTML());
 for(const [file,route,selector] of [['about.html','lesson.html?id=about','#lesson-root'],['resources.html','resources.html','#resources-root']]){
  await page.goto(base+route);if(file==='resources.html')await page.waitForFunction(()=>document.querySelectorAll('.resource-card[data-category="Provocări GIS"]').length===9);
  const html=await page.locator(selector).innerHTML();if(!html.includes('<h1>'))throw Error('Incomplete '+file);
  generated.set(file,html);if(file==='about.html')licenseSummary=await page.locator('.license-summary').evaluate(e=>e.outerHTML);
 }
 for(const file of fs.readdirSync(root).filter(f=>f.endsWith('.html')).concat(fs.readdirSync(path.join(root,'tutorials')).filter(f=>f.endsWith('.html')).map(f=>'tutorials/'+f))){
  let html=fs.readFileSync(path.join(root,file),'utf8');
  if(generated.has(file)){const id=file==='about.html'?'lesson-root':'resources-root';html=html.replace(new RegExp(`(<main[^>]+id="${id}"[^>]*>)[\\s\\S]*?</main>`),(_,open)=>open+generated.get(file)+'</main>');}
  // Static navigation is also generated from the manifest, never maintained separately.
  const prefix=file.startsWith('tutorials/')?'../':'';
  html=decorateNavigation(html,manifest,file);
  if(file==='index.html'){
   html=html.replace(/<section class="overview-section"(?: id="cuprins")?>/,'<section class="overview-section" id="cuprins">');
   for(const [id,markup] of homeSections)html=html.replace(new RegExp(`(<div id="${id}"[^>]*>)[\\s\\S]*?</div>(?=<(?:p|/section))`),(_,open)=>open+markup+'</div>');
  }
  if(file==='about.html')html=html.replace(/(<meta name="description" content=")[^"]*/, '$1Resursă educațională de cartografie și GIS pentru licență și master; autor, metodologie, licențe și citare.');
  if(file==='resources.html')html=html.replace('class="resource-filters"','class="resource-filters" hidden');
  if(!html.includes('class="license-summary"'))html=html.replace(/(<footer[^>]*class="[^"]*site-footer[^"]*"[^>]*>)[\s\S]*?<\/footer>/,block=>block.replace('</footer>',licenseSummary.replace(/href="(?!https:)([^"]*)"/g,(_,href)=>`href="${prefix}${href}"`)+'</footer>'));
  write(file,html);
 }
 const records=[];
 for(const lesson of manifest.lessons){
  if(lesson.canonical_id)continue;
  await page.goto(base+lesson.href);
  if(lesson.id==='resources')await page.waitForFunction(()=>document.querySelectorAll('.resource-card[data-category="Provocări GIS"]').length===9);
  // This pedagogical section is attached after the QGIS registry fetch resolves.
  if(qgisBridges.some(bridge=>bridge.lesson_id===lesson.id))await page.locator('main .qgis-bridge').waitFor({state:'attached'});
  if(model.readingIds.includes(lesson.id))write('lectii/'+lesson.id+'.html',await readingPage(page,lesson,model));
  const record=await page.locator('main').evaluate(extractSearchContent);
  const unit=model.orientationUnits.find(unit=>unit.code==='U03'&&unit.ref===lesson.id);
  const focus=unit?{code:unit.code,title:unit.title,href:model.unitTarget(unit),
    description:await page.locator('#'+unit.anchor+' .lead').innerText()}:undefined;
  records.push({id:lesson.id,href:lesson.href,description:record.description||lesson.title,paragraphs:record.paragraphs,...(focus?{focus}:{})});
  if(lesson.id==='zarr-cloud-data'){
    const study=page.locator('#studiu-climatic');
    const section=await study.evaluate(extractSearchContent);
    records.push({id:'climaanm-prut-jja-2025',parentId:lesson.id,title:await study.locator('h2').innerText(),
      href:lesson.href+'#studiu-climatic',keywords:['ClimaANM Tmax 2025','Tmax vara 2025','anomalia termică','JJA 2025','Prut','Iași'],
      description:section.description,paragraphs:section.paragraphs});
  }
  if(lesson.id==='map-diagnostics')for(const scene of await page.evaluate(()=>window.CARTO_DIAGNOSTICS.scenes)){
    const section=await page.locator('[data-diagnostic="'+scene.id+'"]').evaluate(extractSearchContent);
    records.push({id:scene.id,parentId:lesson.id,title:scene.title,href:lesson.href+'#'+scene.anchor,keywords:[...scene.keywords,scene.family,scene.type],description:scene.problem,paragraphs:section.paragraphs});
  }
 }
 if(errors.length)throw Error([...new Set(errors)].join('\n'));
 const searchGlossary=glossary.filter(entry=>entry.term_en).map(entry=>({
   terms:[...new Set([entry.term_ro,entry.term_en,...entry.term_en.replace(/\s*\([^()]+\)/g,'').split(' / ')])],
   ...(entry.lesson_id?{lessonId:entry.lesson_id}:{})
 }));
 write('data/search-index.js','/* Generated from rendered educational content; do not edit by hand. */\nwindow.CARTO_SEARCH_INDEX = '+JSON.stringify(records,null,2)+';\nwindow.CARTO_SEARCH_GLOSSARY = '+JSON.stringify(searchGlossary,null,2)+';\n');
 console.log(`${check?'Verified':'Generated'} About, Resources, static navigation and ${records.length} textual search records.`);
} finally {await browser.close();await new Promise(r=>server.close(r));}
