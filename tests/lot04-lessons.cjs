const assert=require('node:assert/strict');
const {fs,path,browserServer,loadModel}=require('./support.cjs');
const {CARTO_CONTENT:content,CARTO_LEARNING:model}=loadModel();
const out=process.env.LOT4_LOGS;

function near(actual,expected,tolerance=1e-8){
  assert(Number.isFinite(actual)&&Math.abs(actual-expected)<tolerance,`${actual} vs ${expected}`);
}
async function tabTo(page,selector){
  for(let i=0;i<120;i++){
    await page.keyboard.press('Tab');
    if(await page.evaluate(selector=>document.activeElement?.matches(selector),selector)){
      assert(await page.evaluate(()=>document.activeElement.matches(':focus-visible')&&getComputedStyle(document.activeElement).outlineStyle!=='none'));
      return;
    }
  }
  assert.fail('Tab did not reach '+selector);
}
async function activate(page,selector){
  await tabTo(page,selector);
  await page.keyboard.press('Enter');
}
async function headingVisible(page,selector){
  await page.waitForFunction(selector=>{
    const heading=document.querySelector(selector)?.getBoundingClientRect();
    const header=document.querySelector('.site-topbar')?.getBoundingClientRect();
    return heading&&heading.top>=(header?.bottom||0)-1&&heading.bottom<=innerHeight;
  },selector);
}
async function figure(page,id){
  const element=page.locator(`[data-figure="${id}"]`);
  await element.locator('img').evaluate(img=>img.decode());
  const geometry=await element.evaluate(figure=>{
    const image=figure.querySelector('img'),viewport=figure.querySelector('.lesson-figure-viewport');
    return {alt:image.alt,width:image.width,naturalWidth:image.naturalWidth,viewportWidth:viewport.clientWidth,scrollWidth:viewport.scrollWidth,caption:figure.querySelector('figcaption').textContent};
  });
  assert(geometry.alt.length>35&&geometry.caption.includes('CC BY 4.0'));
  assert(geometry.width>=570&&geometry.naturalWidth>=640&&geometry.scrollWidth>=geometry.width);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Document itself fits the viewport');
  if(geometry.scrollWidth>geometry.viewportWidth){
    assert(await element.locator('.lesson-figure-hint').isVisible(),'Visible scroll hint');
    const viewport=element.locator('.lesson-figure-viewport');
    assert.equal(await viewport.getAttribute('tabindex'),'0');
    await viewport.focus();
    await page.keyboard.press('ArrowRight');
    let position=0;
    for(let i=0;i<10&&position===0;i++){
      await new Promise(resolve=>setTimeout(resolve,50));
      position=await viewport.evaluate(el=>el.scrollLeft);
    }
    assert(position>0,'Keyboard scrolls the figure horizontally');
    await viewport.evaluate(el=>{el.scrollLeft=0;});
  }
  return geometry;
}

(async()=>{
  const service=await browserServer();
  const version='Chromium '+service.browser.version(),lab='scale-resolution.html';
  const unit=model.orientationUnits.find(u=>u.code==='U03'),scale=model.unitTarget(unit);
  const errors=[];
  const log=(test,route,viewport,theme,js,details)=>console.log('PROBA '+JSON.stringify({test,route,viewport,theme,js,browser:version,details}));
  try{
    assert.equal(model.activePath.length,24);
    const first=await service.browser.newPage();
    await first.goto(service.base+'learning-path.html#orientare-unitati');
    assert.equal(await first.locator('[data-unit]').count(),8);
    for(const item of model.orientationUnits){
      const card=first.locator(`[data-unit="${item.code}"]`);
      const urls=await card.locator('a').evaluateAll(links=>links.map(a=>a.getAttribute('href')));
      assert.deepEqual(urls,[model.unitTarget(item),...(item.practice?[model.unitPracticeTarget(item)]:[])]);
      for(const url of urls){
        const response=await first.request.get(service.base+url);
        assert.equal(response.status(),200,url);
      }
      log('Orientare '+item.code,'learning-path.html#orientare-unitati','1280×720','luminoasă','activ',urls.join(' · ')+' · '+item.stage);
    }
    await first.close();

    for(const [width,height,theme] of [[375,812,'light'],[375,812,'dark'],[1280,900,'light'],[1280,900,'dark']]){
      const context=await service.browser.newContext({viewport:{width,height},reducedMotion:'reduce'});
      await context.addInitScript(theme=>localStorage.setItem('cartografie-theme',theme),theme);
      const page=await context.newPage(),viewport=width+'×'+height;
      page.on('pageerror',err=>errors.push(err.message));
      await page.goto(service.base+'learning-path.html');
      await activate(page,'.learning-stages a[href="'+scale+'"]');
      await page.waitForURL(service.base+scale);
      await headingVisible(page,'#u03 h2');
      assert.match(await page.locator('#u03').innerText(),/100 mm.*1 km/s);
      assert.match(await page.locator('#u03').innerText(),/1:25\s*000.*1:50\s*000/s);
      if(out)fs.mkdirSync(out,{recursive:true});
      for(const id of ['fig3-1','fig3-2']){
        log('Figură '+id,scale,viewport,theme,'activ',await figure(page,id));
        if(out)await page.locator(`[data-figure="${id}"]`).screenshot({path:path.join(out,id+'-'+width+'-'+theme+'.png')});
      }
      await activate(page,'#u03 a[href^="scale-resolution.html?L01="]');
      await page.waitForURL(/scale-resolution\.html\?L01=/);
      const stateURL=new URL(page.url());
      assert.equal(stateURL.pathname.split('/').pop(),lab);
      assert.equal(stateURL.hash,'#v3-L01');
      assert.equal(JSON.parse(stateURL.searchParams.get('L01')).state.mapMM,100);
      const result=()=>page.evaluate(()=>window.CARTO_P03.controllers.L01.getResult());
      const initial=await result();
      near(initial.groundM,1000);
      near(initial.a.extentM,1000);
      near(initial.b.extentM,5000);
      near(initial.a.groundPixelM,0.8466666667);
      near(initial.b.groundPixelM,4.2333333333);
      assert.match(await page.locator('.p03-results').innerText(),/Sursă: 144 celule × 10 m/);
      await tabTo(page,'[data-key="a"]');
      await page.keyboard.press('Control+a');await page.keyboard.insertText('50000');
      await activate(page,'[data-action="apply"]');
      const after=await result();
      near(after.groundM,5000);
      assert.deepEqual(after.grid,initial.grid);
      assert.match(await page.locator('.p03-results tbody tr').nth(1).innerText(),/100 mm.*5[.\s]?000 m/s);
      await activate(page,'.scale-experiment-guide[lang="ro"] details:first-of-type summary');
      assert.match(await page.locator('.scale-experiment-guide[lang="ro"] details[open]').first().innerText(),/Alegere justificată/);
      await page.keyboard.press('Tab');await page.keyboard.press('Enter');
      assert.match(await page.locator('.scale-experiment-guide[lang="ro"] details[open]').last().innerText(),/Revizuiește alegerea/);
      await page.locator('[data-key="lang"]').selectOption('en');
      assert(await page.getByText('Which statement matches your observation?',{exact:false}).isVisible());
      assert.match(await page.locator('#v3-L01 .p03-results').first().innerText(),/Ground pixel A \/ B/);
      assert.match(await page.locator('.scale-experiment-guide[lang="en"] details').nth(1).locator('p').textContent(),/Reconsider/);
      await page.locator('[data-key="lang"]').selectOption('ro');
      await activate(page,'.scale-experiment-guide[lang="ro"] a[href="'+scale+'"]');
      await page.waitForURL(service.base+scale);
      await headingVisible(page,'#u03 h2');
      log('Predicție, rezultat și revenire U03–L01',lab+stateURL.search+stateURL.hash,viewport,theme,'activ',{
        initialM:initial.groundM,afterM:after.groundM,groundPixels:[initial.a.groundPixelM,initial.b.groundPixelM],
        sourceCellM:10,aggregatedCellM:initial.grid.cellM,choiceFeedback:'corectă și eroare tipică, RO/EN',returnsTo:scale
      });
      await page.goto(service.base+'index.html');
      const input=page.locator('#search');
      for(const query of ['U03','Harta și scara','harta si scara']){
        await input.fill(query);
        const first=page.locator('#search-results a').first();
        assert.equal(await first.getAttribute('href'),scale);
        assert.equal(await page.locator('#search-results a[href="'+scale+'"]').count(),1);
      }
      await input.press('ArrowDown');await page.keyboard.press('Enter');
      await page.waitForURL(service.base+scale);await headingVisible(page,'#u03 h2');
      log('Găsește U03 prin căutare',scale,viewport,theme,'activ','U03, Harta și scara, harta si scara → un singur rezultat, activat cu tastatura');
      const relief='lesson.html?id=map-interior#curbe-nivel';
      await page.goto(service.base+relief);
      await headingVisible(page,'#curbe-nivel h2');
      for(const id of ['fig4-4','fig4-5']){
        log('Figură '+id,relief,viewport,theme,'activ',await figure(page,id));
        if(out)await page.locator('[data-figure="'+id+'"]').screenshot({path:path.join(out,id+'-'+width+'-'+theme+'.png')});
      }
      await context.close();
    }

    for(const width of [375,1280]){
      const viewport=width+'×900';
      const context=await service.browser.newContext({viewport:{width,height:900},javaScriptEnabled:false,reducedMotion:'reduce'});
      const page=await context.newPage();
      await page.goto(service.base+'learning-path.html');
      await page.locator('.reading-notice a[href="lectii/map-exterior.html#u03"]').click();
      assert.match(await page.locator('#u03').innerText(),/1 km².*25 km²/s);
      await page.goto(service.base+scale);
      await page.locator('.reading-notice a[href="lectii/map-exterior.html#u03"]').click();
      assert(await page.locator('#u03 h2').isVisible());
      await page.locator('#u03 a[href^="../scale-resolution.html?L01="]').press('Enter');
      await page.waitForURL(/scale-resolution\.html\?L01=/);
      assert(await page.locator('.p03-fallback').isVisible());
      assert.match(await page.locator('.scale-experiment-guide[lang="ro"]').last().innerText(),/5[.\s]?000 m/);
      await page.locator('.scale-experiment-guide[lang="ro"] summary').first().click();
      assert.match(await page.locator('.scale-experiment-guide[lang="ro"] details[open]').innerText(),/Alegere justificată/);
      log('Text și exemplu U03–L01 fără JavaScript',lab,viewport,'light','dezactivat','Din parcurs și din URL-ul query către pre-render U03. Răspunsul rezolvat rămâne lizibil în L01.');
      await page.goto(service.base+'lectii/map-interior.html#curbe-nivel');
      assert.match(await page.locator('#curbe-nivel').innerText(),/510 m.*514,9 m.*5,7°.*6\s*083 m.*503,4 m/s);
      for(const id of ['fig4-4','fig4-5']){
        log('Figură '+id,'lectii/map-interior.html#curbe-nivel',viewport,'light','dezactivat',await figure(page,id));
        if(out)await page.locator(`[data-figure="${id}"]`).screenshot({path:path.join(out,id+'-'+width+'-reading.png')});
      }
      await page.locator('#curbe-nivel summary').press('Enter');
      assert.match(await page.locator('#curbe-nivel details[open]').innerText(),/200 m.*5%/s);
      log('Probă relieful și profilul','lectii/map-interior.html#curbe-nivel',viewport,'light','dezactivat','450–500 m: cinci intervale; 2 mm → 100 m → 10%; 4 mm → 200 m → 5%; profil 6 083 m, maxim 503,4 m.');
      await context.close();
    }

    const page=await service.browser.newPage({viewport:{width:1280,height:900}});
    page.on('pageerror',err=>errors.push(err.message));
    const projections={
      classification:['orthographic','Afilactice'],
      orthographic:['orthographic','0,500'],
      stereographic:['stereographic','0,536'],
      central:['gnomonic','0,577'],
      nonperspective:['postel','0,518'],
      cylindrical:['mercator','0,866'],
      conic:['conic-schematic','90, 165 și 240'],
      pseudocylindrical:['mollweide','±√2'],
      circular:['globular-schematic','170 unități'],
      derived:['star-schematic','zece vârfuri']
    };
    for(const [id,[preset,phrase]] of Object.entries(projections)){
      const route='lesson.html?id=projection-'+id+'#model-proiectie';
      await page.goto(service.base+route);
      await headingVisible(page,'#model-proiectie h2');
      assert((await page.locator('#model-proiectie').innerText()).includes(phrase),id);
      assert.equal(await page.locator('#projection-select').inputValue(),preset);
      const svg=page.locator('#projection-svg');
      assert.match(await svg.getAttribute('aria-label'),preset.endsWith('schematic')?/schemă conceptuală/:/rețea calculată/);
      assert.equal(await svg.getAttribute('aria-describedby'),'projection-note');
      const detail=await page.evaluate(({preset,id})=>{
        const engine=window.CARTO_PROJECTIONS, svg=document.getElementById('projection-svg');
        if(id==='conic')return [...svg.querySelectorAll('[data-parallel]')].map(curve=>{
          const p=curve.getPointAtLength(curve.getTotalLength()/2);
          return Math.hypot(p.x-280,p.y-55);
        });
        if(id==='circular')return Number(svg.querySelector('circle.outline').getAttribute('r'));
        if(id==='derived')return svg.querySelector('path.outline').getAttribute('d').match(/[ML]/g).length;
        if(id==='cylindrical')return ['mercator','lambert-cyl','equirectangular','gall'].map(k=>engine.project(k,0,60));
        if(id==='nonperspective')return ['postel','lambert-az'].map(k=>engine.project(k,90,60));
        if(id==='pseudocylindrical')return engine.project(preset,90,0);
        return engine.project(preset,90,60);
      },{preset,id});
      if(id==='conic')detail.forEach((value,i)=>near(value,[90,165,240][i],1));
      else if(id==='circular'){
        near(detail,170);
        const globular=await svg.innerHTML();
        await page.locator('#projection-select').selectOption('grinten-schematic');
        assert.notEqual(await svg.innerHTML(),globular);
        assert.match(await svg.getAttribute('aria-label'),/Grinten.*schemă conceptuală/);
      }else if(id==='derived')assert.equal(detail,20);
      else if(id==='cylindrical'){
        near(detail[0][1],-Math.log(Math.tan(Math.PI/4+Math.PI/6)));
        near(detail[1][1],-Math.sqrt(3)/2);near(detail[2][1],-Math.PI/3);
        near(detail[3][1],-(1+1/Math.sqrt(2))*Math.tan(Math.PI/6));
      }else if(id==='nonperspective'){
        near(detail[0][0],-Math.PI/6);near(detail[1][0],-2*Math.sin(Math.PI/12));
      }else if(id==='pseudocylindrical'){
        near(detail[0],Math.sqrt(2));near(detail[1],0);
      }else{
        const radii={classification:.5,orthographic:.5,stereographic:2*Math.tan(Math.PI/12),central:Math.tan(Math.PI/6)};
        near(detail[0],-radii[id]);near(detail[1],0);
      }
      log('Proiecție '+id,route,'1280×900','light','activ',{preset,detail});
    }
    assert.deepEqual(errors,[]);
    console.log('PASS Lot 4: traseu, feedback, 8 teme, 4 figuri și 10 lecții de proiecții');
  }finally{await service.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
