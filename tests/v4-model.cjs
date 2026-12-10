const assert=require('node:assert/strict');
const protection=require('./protected-files.cjs');
const {fs,path,root,loadModel}=require('./support.cjs');
const {validateLearning}=require('../tools/validate-learning.cjs');
const {CARTO_CONTENT:content,CARTO_LEARNING:model}=loadModel();
const baseline=require('./fixtures/v3-contract.json');
const plain=x=>JSON.parse(JSON.stringify(x));
let checks=0;const equal=(a,b,message)=>{checks++;assert.deepEqual(plain(a),plain(b),message);};
const ok=(x,message)=>{checks++;assert.ok(x,message);};
for(const original of baseline.inventory){
  const record=content.lessons.find(l=>l.id===original.id);
  ok(record,'Original ID '+original.id);
  for(const key of ['href','editorial_number','lab_id','source_section','source_pages'])equal(record[key]??null,original[key]??null,'Preserved '+key+' '+record.id);
}
equal(content.lessons.length,74,'74 destinations including T07');
equal(content.lessons.filter(l=>l.editorial_number).length,34,'34 editorial numbers');
equal(content.lessons.filter(l=>l.lab_id).map(l=>l.lab_id).sort(),Array.from({length:20},(_,i)=>'L'+String(i+1).padStart(2,'0')),'20 stable labs');
equal(content.lessons.filter(l=>l.lab_id).map(l=>l.lab_id).sort(),baseline.queryParameters.laboratories,'Snapshot covers all laboratory URL parameters');
equal(baseline.queryParameters.additional,['L07-design','operation'],'Additional existing URL owners');
for(const [id,anchor] of [['zarr-cloud-data','v3-L12'],['georeferencing-lab','v3-L19']])ok(!baseline.routes[id].anchors.includes(anchor),'No invented '+anchor);
equal(JSON.parse(fs.readFileSync(path.join(root,'data/challenges/challenges.json'),'utf8')).challenges.map(c=>c.id),baseline.challengeIds,'Twelve challenge identities');
const navigation=content.groups.flatMap(g=>g.lessons);
equal(navigation.length,72,'72 menu destinations');equal(new Set(navigation).size,72,'One canonical position');
equal(content.chapters.length,7,'Seven chapters');
const operations=JSON.parse(fs.readFileSync(path.join(root,'data/processing-operations.json'),'utf8'));
equal(validateLearning(content,model,operations),[],'Approved graph');
equal(model.activePath,model.plan.stages.flatMap(s=>s.items),'Full approved common path active');
equal(model.activePath.length,24,'Twenty-four scoped steps, including explicit returns');
ok(model.segments['T01@core'].available,'Approved real core available');
equal(Object.values(model.items).reduce((counts,item)=>{const key=item.level||'none';counts[key]=(counts[key]||0)+1;return counts;},{}),{beginner:20,intermediate:39,advanced:6,none:9},'Approved levels, no artificial reference levels');
equal(baseline.commit,protection.BASELINE,'Immutable baseline source');
equal(baseline.protectedHashPolicy,protection.POLICY,'Explicit portable hash policy');
equal(Object.keys(protection.intentionalUpdates).sort(),['data/p03-content.js','data/tutorial-dataset-inventory.json','data/tutorial-screenshots.json','data/workshop-reproducibility.json','js/crs-lesson.js','js/p01-labs.js','js/p05-labs.js','js/p07-page.js','js/topology-repair-engine.js'],'Eight existing exceptions plus one justified asynchronous shell correction; 194 remaining protected files unchanged');
ok(model.segments['rectangular-coordinates@intro'].available,'Introduction has real editorial support');
equal(model.segments['rectangular-coordinates@intro'].anchors,['concept-rect','grila-intro'],'Distinct anchors identify the introduction; the v3 alias belongs to advanced CRS');
// Lot 1 updates these exact science sources; everything else retains the v4 expectation.
const scienceLot1={
  "js/georef/app.js": "df31f98e59066b6c5bed809e7db62a1f210f9801181ed8700bb4fe41a572656f",
  "data/challenges/README.md": "de88df0824972e6ea22f4e97a0d3a578fbf03043b1d9fe11ff00e86062175601",
  "data/p03-content.js": "1805c318df477c2d977234dafef803b616fa2692c7ad54214d3ab0b6784743cf",
  "data/p04-content.js": "5324173efb42a953783267db67757b22a5fecdbe9337dfcfe92bf592b6b3a337",
  "data/p07-i18n.js": "ba937a3a25ce8e146b5e89ac8ea17c3c07272429c550e88c0bc49cd6d065b623",
  "js/challenges/raster-engine.js": "c6ed5c59361a4079b6594af0d2a85f2f306d31033557167382fc3034a5fd5026",
  "js/crs-lesson.js": "346eb8aed6819b4affc10a6d5cf8be4daa006e4d3b9c3d7b018b1990b75e071f",
  "js/georef/diagnose.js": "5765e51f04b9fe0651818edb0a7369d9c602ad05e9126534e7583200be6b330e",
  "js/georef/stage3.js": "519e6569147e5a99f55da121d2f0985f13a33e5db9da9a03f318d43d7dd70d08",
  "js/georef/transforms.js": "2c8586b803501337e262b3acba2fc9a6f93e367d7e726c5d226a6286ad9f94b0",
  "js/method-demos.js": "8a383e7f96a64b995ca58dbf6308d8fa30dd6924a77af4ffd876e18879fdb581",
  "js/p03-labs.js": "67c16276969c96985b61b1a67f94c587a0b8299c78564b43f8d7d7f3e1404045",
  "js/p03-models.js": "113fe10685766f36de0779c235ae450bbceb6b1e7420958dd942626c74652f80",
  "js/projections.js": "d6bc30093d5c6c30b0e4a213b3ef4e75bb894aebadcef740ad78f5e4848b4b5c"
};
const releaseBase='8ca9494998e3edaa3b377fce9577d65257ac8a80';
const released=file=>require('node:child_process').execFileSync('git',['cat-file','blob',releaseBase+':'+file],{cwd:root,maxBuffer:16*1024*1024});
for(const file of Object.keys(scienceLot1))ok(Object.hasOwn(baseline.protectedFiles,file),'Lot 1 exception is a protected source '+file);
// Lot 2 pins the reviewed data, workshop and science updates independently of Lot 1.
const dataLot2={
  "data/challenges/README.md": "3145cb3f8a8ced9731956fd4f81b4c5241202a144450a04d8413bd67de39e4bf",
  "data/challenges/challenge-data.json": "db195df1a4924dbb6ae3fe1a77985c0a9b335061f00b99fe07e16ff1595904ed",
  "data/challenges/challenges.json": "495c17e6506fe5eda19847acdb916bb99356f26c1ed24fe70b4317ec35afa086",
  "data/challenges/risca/raster_metadata.json": "d60277f2a16ff7d996e24b682a66bf5d647640791530303ab1e5908115dda6ab",
  "data/data-registry.js": "06d1829356a801310f330e6783010f554591ccf3db203bdd9d0fc68b5ac50929",
  "data/data-registry.json": "7ca2337b99956861be9a1bd47b5d5ef62d1891f5c5a5219aa7f28cc54e983790",
  "data/p04-content.js": "370b52e5ee30174375dfb7693de65d5124ee12cb8b7357b66f77d30d3e93382e",
  "data/workshop-reproducibility.json": "3fbb77c048393639b73e60abcbf7d208d6d8e2632e3b4a0dc037566d2702b177",
  "js/challenges/challenge-map.js": "cdca743217bae706b92c6b94f9c8136b3901b9c520bead6f87b740b6ff966bcc",
  "js/challenges/challenge-vector.js": "7137c1cea94a9ba227853258fd010dace6a781cfc34bdb114183d95487e76bd8",
  "js/challenges/challenge-worker.js": "170b1e2f74d0b0fa1901520a69f9bae0626527ef8788b6dcc83ac7a9cf33a669",
  "js/challenges/raster-engine.js": "eaa29238e00b3fd8a7cba82c172cc0666f12cdeacf27a038ab0d99fa977dfc16",
  "js/challenges/raster-ui.js": "c89d49a02c429d8602bd8399fa868ee306e2ae3eb353b1cb6da47dfb22cc083c",
  "js/p04-labs.js": "86efc8402e789d750217581aa3e040521c9882f8c56a4f04bfed5ddb0e351d09",
  "js/p04-raster.js": "a6ebacf62f9ab5c43f1fed35cb4e9a50cda969876f608338deefd2974ab078c7"
};
const lot1File=file=>require('node:child_process').execFileSync('git',['cat-file','blob','5acdbf911eb0d68868b13099130da864321ca578:'+file],{cwd:root,maxBuffer:16*1024*1024});
for(const file of Object.keys(dataLot2))ok(Object.hasOwn(baseline.protectedFiles,file),'Lot 2 exception is a protected source '+file);
// Lot 3 keeps the CRS calculations and extends only post-reload fragment alignment.
const navigationLot3={'js/crs-lesson.js':'9e97af338182ea73579d75949d86dee949b60fb7672a7c9f540ba2c08cf65425'};
const lot2File=file=>require('node:child_process').execFileSync('git',['cat-file','blob','98311269cc3d5cf31e70af0af08d308a3f679b46:'+file],{cwd:root,maxBuffer:16*1024*1024});
// Lot 5 updates L19 guide interactions and corresponding translations only.
const georefLot5={
  'data/p07-i18n.js':'0bff4ba67b28080c59adfc0672a7001e5f9c82167f5fc7932ad40c22ea4a85ba',
  'js/georef/app.js':'44e8431de0f044daa24a5cb1f8fd2ded4e3da2fd980b768af8927851e842647f'
};
const lot4File=file=>require('node:child_process').execFileSync('git',['cat-file','blob','326e699f6e948eb11809b03b52add8cd535ca77e:'+file],{cwd:root,maxBuffer:16*1024*1024});
for(const file of Object.keys(georefLot5))ok(Object.hasOwn(baseline.protectedFiles,file),'Lot 5 exception is a protected source '+file);
// Lot 6 extends L12's teaching controls and the public climate data register.
const climateLot6={
  'data/p07-i18n.js':'006089fc62094dff9d17c7ebac357676334ef42e8c90104bedcceca0aee4de70',
  'js/p07-zarr.js':'d86f24de00ec8aa78ee9b4f8bae232b68a14cd6bcef60943d4b9e999c21eb04a',
  'data/data-registry.js':'da4370c0d662599458adbc0ade24855b134a8206ed2bf6b75d1588a881c736f9',
  'data/data-registry.json':'a3f83b7541f26eae6e4656d894f5a6a2124b864c809c6c0e53f8e200b64f1e7e'
};
const lot5File=file=>require('node:child_process').execFileSync('git',['cat-file','blob','c6a7ca4fc62afe49afb8fb1dd4b7ea65e9f4f367:'+file],{cwd:root,maxBuffer:16*1024*1024});
for(const file of Object.keys(climateLot6))ok(Object.hasOwn(baseline.protectedFiles,file),'Lot 6 exception is a protected source '+file);
for(const [file,hash] of Object.entries(baseline.protectedFiles)){
  equal(baseline.protectedFileKinds[file],protection.kind(file),'Explicit text/binary policy '+file);
  const original=protection.gitBytes(file);
  equal(protection.digest(file,original),hash,'Fixture derives from v3 Git object '+file);
  const current=fs.readFileSync(path.join(root,file)),v4Expected=protection.expectedHash(file,hash);
  if(scienceLot1[file])equal(protection.digest(file,released(file)),v4Expected,'Frozen v4 protected bytes '+file);
  const lot1Expected=scienceLot1[file]??v4Expected;
  if(dataLot2[file])equal(protection.digest(file,lot1File(file)),lot1Expected,'Frozen Lot 1 protected bytes '+file);
  const lot2Expected=dataLot2[file]??lot1Expected;
  if(navigationLot3[file])equal(protection.digest(file,lot2File(file)),lot2Expected,'Frozen Lot 2 protected bytes '+file);
  const lot4Expected=navigationLot3[file]??lot2Expected;
  if(georefLot5[file])equal(protection.digest(file,lot4File(file)),lot4Expected,'Frozen Lot 4 protected bytes '+file);
  const lot5Expected=georefLot5[file]??lot4Expected;
  if(climateLot6[file])equal(protection.digest(file,lot5File(file)),lot5Expected,'Frozen Lot 5 protected bytes '+file);
  const expected=climateLot6[file]??lot5Expected;
  equal(protection.digest(file,current),expected,'Protected scientific/data file '+file);
  if(protection.intentionalUpdates[file]||scienceLot1[file]||dataLot2[file]||navigationLot3[file]||georefLot5[file]||climateLot6[file])ok(protection.digest(file,Buffer.concat([current,Buffer.from('\n// unauthorized edit\n')]))!==expected,'Scoped exception rejects any further content change '+file);
  if(protection.kind(file)==='text'){
    const lf=protection.normalized(file,original);
    equal(protection.digest(file,lf),hash,'LF checkout '+file);
    equal(protection.digest(file,Buffer.from(lf.toString('utf8').replace(/\n/g,'\r\n'))),hash,'CRLF checkout '+file);
  }
}
// A real protected-file mutation must fail and must always be rolled back byte-for-byte.
const negativeFile='data/geospatial-formats.js',negativePath=path.join(root,negativeFile),originalBytes=fs.readFileSync(negativePath);
try{
  fs.writeFileSync(negativePath,Buffer.concat([originalBytes,Buffer.from('\n// E4-03 negative content test\n')]));
  ok(protection.digest(negativeFile,fs.readFileSync(negativePath))!==baseline.protectedFiles[negativeFile],'Reject real content change on disk');
}finally{fs.writeFileSync(negativePath,originalBytes);}
ok(fs.readFileSync(negativePath).equals(originalBytes),'Negative fixture restored exact original bytes');
const binary=Object.keys(baseline.protectedFiles).find(file=>protection.kind(file)==='binary'),alteredBinary=Buffer.from(protection.gitBytes(binary));
alteredBinary[0]^=1;
ok(protection.digest(binary,alteredBinary)!==baseline.protectedFiles[binary],'Binary bytes are never normalized');
const negatives=[
  m=>m.items.coordinates.prerequisites.push('missing'),
  m=>m.items.coordinates.prerequisites.push('gis-lab'),
  m=>m.items.coordinates.prerequisites.push('map-classification'),
  m=>m.plan.stages[0].items.push('coordinates'),
  m=>m.plan.stages[0].items.reverse(),
  m=>m.activePath.push('rectangular-coordinates@intro'),
  m=>m.segments['final-project@medical'].terminal=false,
  m=>m.segments['final-project@medical'].operations.anyOf.push('invalid-operation'),
  m=>m.items['styling-labeling'].next='styling-labeling',
  m=>m.plan.endings.medical.splice(0,1),
  m=>m.plan.stages[2].items[m.plan.stages[2].items.indexOf('workflow@intro')]='workflow',
  m=>m.segments['T01@core'].resourceId='workflow',
  m=>m.stages[0].items.reverse(),
  m=>m.items['final-project'].next='coordinates'
];
for(const [i,mutate] of negatives.entries()){const m=plain(model);mutate(m);ok(validateLearning(content,m,operations).length,'Negative validator fixture '+i);}
for(const mode of ['alias','missing','restart']){const fresh=loadModel().CARTO_LEARNING,original=fresh.continuations;fresh.continuations=id=>id==='final-project'?[{ref:mode==='alias'?'gis-lab':mode==='missing'?'missing@scope':'coordinates'}]:original(id);ok(validateLearning(content,fresh,operations).length,'Reject live continuation '+mode);}
console.log(`PASS lot 4.1: ${checks} assertions, ${negatives.length} negative validator cases, 203 protected hashes`);
