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
equal(content.lessons.length,73,'73 destinations');
equal(content.lessons.filter(l=>l.editorial_number).length,34,'34 editorial numbers');
equal(content.lessons.filter(l=>l.lab_id).map(l=>l.lab_id).sort(),Array.from({length:20},(_,i)=>'L'+String(i+1).padStart(2,'0')),'20 stable labs');
equal(content.lessons.filter(l=>l.lab_id).map(l=>l.lab_id).sort(),baseline.queryParameters.laboratories,'Snapshot covers all laboratory URL parameters');
equal(baseline.queryParameters.additional,['L07-design','operation'],'Additional existing URL owners');
for(const [id,anchor] of [['zarr-cloud-data','v3-L12'],['georeferencing-lab','v3-L19']])ok(!baseline.routes[id].anchors.includes(anchor),'No invented '+anchor);
equal(JSON.parse(fs.readFileSync(path.join(root,'data/challenges/challenges.json'),'utf8')).challenges.map(c=>c.id),baseline.challengeIds,'Twelve challenge identities');
const navigation=content.groups.flatMap(g=>g.lessons);
equal(navigation.length,71,'71 menu destinations');equal(new Set(navigation).size,71,'One canonical position');
equal(content.chapters.length,7,'Seven chapters');
const operations=JSON.parse(fs.readFileSync(path.join(root,'data/processing-operations.json'),'utf8'));
equal(validateLearning(content,model,operations),[],'Approved graph');
equal(model.activePath,model.plan.stages.flatMap(s=>s.items),'Full approved common path active');
equal(model.activePath.length,24,'Twenty-four scoped steps, including explicit returns');
ok(model.segments['T01@core'].available,'Approved real core available');
equal(Object.values(model.items).reduce((counts,item)=>{const key=item.level||'none';counts[key]=(counts[key]||0)+1;return counts;},{}),{beginner:20,intermediate:38,advanced:6,none:9},'Approved levels, no artificial reference levels');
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
for(const [file,hash] of Object.entries(baseline.protectedFiles)){
  equal(baseline.protectedFileKinds[file],protection.kind(file),'Explicit text/binary policy '+file);
  const original=protection.gitBytes(file);
  equal(protection.digest(file,original),hash,'Fixture derives from v3 Git object '+file);
  const current=fs.readFileSync(path.join(root,file)),v4Expected=protection.expectedHash(file,hash);
  if(scienceLot1[file])equal(protection.digest(file,released(file)),v4Expected,'Frozen v4 protected bytes '+file);
  const expected=scienceLot1[file]??v4Expected;
  equal(protection.digest(file,current),expected,'Protected scientific/data file '+file);
  if(protection.intentionalUpdates[file]||scienceLot1[file])ok(protection.digest(file,Buffer.concat([current,Buffer.from('\n// unauthorized edit\n')]))!==expected,'Scoped exception rejects any further content change '+file);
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
