/* LAB Commodity Tracker entry app. Keeps the app on the device so it opens with no network.
   Pages and files: try the network first (so updates arrive), fall back to the saved copy.
   Calls to the Google Sheet are never cached.
   The pharmacy app is on the same site: only this app's own old copies are deleted. */
var CACHE='nwpho-lab-entry-1.1.2';
var FILES=['./','index.html','config.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){ e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); }).then(function(){ return self.skipWaiting(); })); });
self.addEventListener('activate',function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k.indexOf('nwpho-lab-entry-')===0&&k!==CACHE; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin) return;
  e.respondWith(new Promise(function(done){
    var settled=false;
    function fromCache(){ return caches.match(req,{ignoreSearch:true}).then(function(r){ return r||(req.mode==='navigate'?caches.match('index.html'):null); }); }
    var t=setTimeout(function(){ fromCache().then(function(r){ if(r&&!settled){ settled=true; done(r); } }); },4000);
    fetch(req).then(function(res){
      if(res&&res.ok){ var copy=res.clone(); caches.open(CACHE).then(function(c){ c.put(req,copy); }); }
      if(!settled){ settled=true; clearTimeout(t); done(res); }
    }).catch(function(){
      fromCache().then(function(r){ if(!settled){ settled=true; clearTimeout(t); done(r||new Response('Offline',{status:503})); } });
    });
  }));
});
