// İnternet sitesi (GitHub Pages): telefondan ve bilgisayardan oynamak için. Okul kodu yoktur, skorlar cihazda kalır.
// Kullanım: node .github/site.js <çıktı klasörü>
const fs=require('fs'),path=require('path'),K=path.join(__dirname,'..'),C=process.argv[2]||path.join(K,'_site');
fs.rmSync(C,{recursive:true,force:true});fs.mkdirSync(path.join(C,'oyunlar'),{recursive:true});
global.window={};eval(fs.readFileSync(path.join(K,'oyunlar/liste.js'),'utf8'));
const dosyalar=['oyunlar/liste.js','oyunlar/ortak.css'].concat(window.PARDUS_LISTE.map(a=>'oyunlar/'+a+'.js'));
dosyalar.forEach(f=>fs.copyFileSync(path.join(K,f),path.join(C,f)));
['simge.svg','simge-192.png','simge-512.png'].forEach(f=>{const k=path.join(__dirname,'site',f);if(fs.existsSync(k))fs.copyFileSync(k,path.join(C,f));});
let h=fs.readFileSync(path.join(K,'OYUNLARI-BASLAT.html'),'utf8');
if(!h.includes('<script src="okul-kodu.js"></script>'))throw new Error('başlatıcı değişmiş');
h=h.replace('<script src="okul-kodu.js"></script>\n','')
 .replace('</title>','</title>\n<link rel="manifest" href="manifest.json">\n<meta name="theme-color" content="#101820">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<link rel="icon" href="simge.svg">\n<link rel="apple-touch-icon" href="simge-192.png">')
 .replace('</body>','<script>if(\'serviceWorker\' in navigator)navigator.serviceWorker.register(\'sw.js\').catch(function(){});</script>\n</body>')
 .replace('content="width=device-width, initial-scale=1, user-scalable=no"','content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"');
fs.writeFileSync(path.join(C,'index.html'),h);
fs.writeFileSync(path.join(C,'manifest.json'),JSON.stringify({name:'Pardus Oyunları',short_name:'Pardus Oyunları',lang:'tr',start_url:'./',scope:'./',display:'fullscreen',orientation:'landscape',background_color:'#101820',theme_color:'#101820',
 icons:[{src:'simge-192.png',sizes:'192x192',type:'image/png'},{src:'simge-512.png',sizes:'512x512',type:'image/png'},{src:'simge.svg',sizes:'any',type:'image/svg+xml'}]},null,1));
// Önce internetten en yenisi, yoksa son kaydedilen: internetsiz de açılır, güncelleme gecikmez
const surum=window.PARDUS_SURUM;
fs.writeFileSync(path.join(C,'sw.js'),`var AD='pardus-${surum}',L=${JSON.stringify(['./','index.html','manifest.json'].concat(dosyalar))};
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(AD).then(function(c){return c.addAll(L);}).catch(function(){}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==AD;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(r){if(r.ok){var k=r.clone();caches.open(AD).then(function(c){c.put(e.request,k);});}return r;}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match('index.html');});}));});
`);
console.log('site:',dosyalar.length,'dosya');
// Acil kapatma: site de aynı sayfaya döner, telefonda saklanan kopya silinir
const AF=path.join(K,'ACIL-KAPAT.txt');
if(fs.existsSync(AF)){
  const sil=/^\s*S[Iİ]L\s*$/i.test(fs.readFileSync(AF,'utf8'));
  fs.rmSync(path.join(C,'oyunlar'),{recursive:true});fs.mkdirSync(path.join(C,'oyunlar'));
  fs.writeFileSync(path.join(C,'oyunlar/liste.js'),'window.PARDUS_SURUM='+Math.floor(Date.now()/1000)+';window.PARDUS_LISTE=[];');
  fs.writeFileSync(path.join(C,'sw.js'),"self.addEventListener('install',function(){self.skipWaiting();});self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.map(function(n){return caches.delete(n);}));}).then(function(){return self.registration.unregister();}));});");
  fs.writeFileSync(path.join(C,'index.html'),'<!DOCTYPE html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Pardus Oyunları</title><style>html,body{margin:0;height:100%;background:#101820;color:#e6edf3;font-family:sans-serif;text-align:center}.karo{padding:20vh 8vw}h1{color:#ffb41f}</style><body><script>'+fs.readFileSync(path.join(__dirname,'acil/kapat.js'),'utf8').replace('/*SIL*/false',String(sil))+'O.menu();navigator.serviceWorker&&navigator.serviceWorker.register("sw.js").catch(function(){});</script></body></html>');
  console.log('site: ACİL KAPALI',sil?'SİL':'');
}
