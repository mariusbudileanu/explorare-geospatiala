'use strict';
// The shared CRS registry and engine expose their browser globals via window.
self.window=self;
importScripts('../vendor/turf.min.js','../vendor/proj4.js','../../data/crs-registry.js','../crs-engine.js','challenge-vector.js');
delete self.window;
self.onmessage=event=>{
  const {token,id,data,config,params}=event.data;
  try {self.postMessage({token,result:self.GISVector.run(id,data,config,params)});}
  catch(error){self.postMessage({token,error:error.message||'Analiza nu a putut fi calculată.'});}
};
