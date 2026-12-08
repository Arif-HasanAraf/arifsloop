/* ArifsLoop service worker — অফলাইনে চালানোর জন্য। এই ফাইল এডিট করার দরকার নেই। */
var VER='arifsloop-eefecb58ef', SHELL=["./", "index.html", "style.css", "script.js", "favicon.svg", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "data/6-sci.js", "data/7-sci.js", "data/8-sci.js", "data/9-sci.js"], RUNTIME='arifsloop-runtime';
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(VER).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==VER&&k!==RUNTIME}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
function put(cacheName,req,res){if(res&&(res.ok||res.type==='opaque')){var c=res.clone();caches.open(cacheName).then(function(ca){ca.put(req,c)})}return res}
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);
  // ভিডিও প্যানেল কখনো ক্যাশ হয় না: সবসময় সার্ভার থেকে নতুনটা আসে
  if(u.origin===location.origin&&/\/arif\.(html|js|css)$/.test(u.pathname))return;
  // Firebase সেটিংস: আগে সার্ভার থেকে, ইন্টারনেট না থাকলে সেভ করা কপি
  if(u.origin===location.origin&&/\/firebase-config\.js$/.test(u.pathname)){e.respondWith(fetch(r).then(function(res){return put(RUNTIME,r,res)}).catch(function(){return caches.match(r,{ignoreSearch:true})}));return}
  if(u.origin!==location.origin&&/(^|\.)googleapis\.com$/.test(u.hostname)&&!/^fonts\./.test(u.hostname))return;
  if(r.mode==='navigate'){
    if(!/(\/|\/index\.html)$/.test(u.pathname))return;
    e.respondWith(fetch(r).then(function(res){return put(VER,'index.html',res)}).catch(function(){return caches.match('index.html',{ignoreSearch:true})}));return;
  }
  if(u.origin===location.origin){
    // shell, data, icons and PDFs: cache first, then network (PDFs are saved the first time they are opened)
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(function(hit){return hit||fetch(r).then(function(res){return put(/\.pdf$/.test(u.pathname)?RUNTIME:VER,r,res)})}));return;
  }
  if(/fonts\.(googleapis|gstatic)\.com$|fonts\.maateen\.me$|ytimg\.com$/.test(u.hostname)){
    // fonts and video thumbnails: show the saved copy at once, refresh it in the background
    e.respondWith(caches.match(r).then(function(hit){var net=fetch(r).then(function(res){return put(RUNTIME,r,res)}).catch(function(){return hit});return hit||net}));
  }
});
