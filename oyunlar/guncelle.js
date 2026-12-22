/* Kendiliğinden güncelleme: GitHub'daki "yayin" dalında yeni sürüm varsa tek dosya hâlinde indirir, sağlamasını
   kontrol edip saklar. Menüde kimse dokunmuyorken sayfayı yeniler; açan taraf OYUNLARI-BASLAT.html içindedir. */
(function(){
var LS='pardusyayin.',ADRES=window.PARDUS_YAYIN||['https://raw.githubusercontent.com/Metehan-Ay/Pardus-Oyunlari/yayin/','https://cdn.jsdelivr.net/gh/Metehan-Ay/Pardus-Oyunlari@yayin/'];
var calisan=window.PARDUS_CALISAN||0,hazir=0,acil=false,mesgul=false;
// İnternet sitesi: yeni sürüm yayınlanınca açık sayfa da menüdeyken kendiliğinden yenilenir, kimseye sorulmaz
if(window.fetch&&/^http/.test(location.protocol)){
  var sh=0;
  var sbak=function(){fetch('oyunlar/liste.js?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.text();}).then(function(m){var v=+((m.match(/PARDUS_SURUM=(\d+)/)||[])[1]);if(v>window.PARDUS_SURUM)sh=v;}).catch(function(){});};
  var sgec=function(){if(!sh||document.querySelector('.perde')||O.acikOyun)return;if((performance.now()-O.uyan)/1000>8)location.reload();};
  setTimeout(sbak,5000);setInterval(sbak,6e5);setInterval(sgec,4000);document.addEventListener('visibilitychange',function(){if(!document.hidden)sbak();});
  return;
}
if(!calisan||!window.fetch||!window.indexedDB||!/^file/.test(location.protocol))return;
function al(k){try{return JSON.parse(localStorage.getItem(LS+k));}catch(e){return null;}}
// Aynı işlev yayin.js içinde de vardır, ikisi birlikte değişmeli
function ozet(m){var a=2166136261,b=5381;for(var i=0;i<m.length;i++){var c=m.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b,33)^c;}return (a>>>0).toString(16)+'-'+(b>>>0).toString(16);}
function indir(url,sn){
  var k=window.AbortController?new AbortController():null,z=setTimeout(function(){if(k)k.abort();},sn*1000);
  return fetch(url,{cache:'no-store',signal:k?k.signal:undefined}).then(function(r){if(!r.ok)throw new Error(r.status);return r.text();}).then(function(m){clearTimeout(z);return m;},function(e){clearTimeout(z);throw e;});
}
function sakla(p){
  return new Promise(function(tamam,olmadi){
    var q=indexedDB.open('pardusoyunlari',1);q.onupgradeneeded=function(){q.result.createObjectStore('paket');};q.onerror=olmadi;
    q.onsuccess=function(){
      var w=q.result.transaction('paket','readwrite'),o=w.objectStore('paket'),e=o.get('simdi');
      e.onsuccess=function(){if(e.result&&e.result.v===calisan)o.put(e.result,'onceki');o.put(p,'simdi');}; // yalnız çalıştığı görülen sürüm yedeğe geçer
      w.oncomplete=function(){q.result.close();tamam();};w.onerror=w.onabort=olmadi;
    };
  });
}
function dene(i){
  if(i>=ADRES.length)return Promise.resolve();
  return indir(ADRES[i]+'surum.json?t='+Math.floor(Date.now()/6e4),15).then(function(m){
    var s=JSON.parse(m);if(!(s.v>0)||!s.ozet)throw new Error('surum');
    if(s.v<=Math.max(calisan,hazir)||(al('kotu')||[]).indexOf(s.v)>=0)return;
    return indir(ADRES[i]+'paket-'+s.v+'.json',120).then(function(m){
      if(m.length!==s.boy||ozet(m)!==s.ozet)throw new Error('eksik indi');
      var p=JSON.parse(m);if(p.v!==s.v||!p.css||!p.js||!p.js.length)throw new Error('paket');
      return sakla(p).then(function(){hazir=p.v;acil=!!s.acil;});
    });
  }).catch(function(){return dene(i+1);});
}
function bak(){if(mesgul)return;mesgul=true;dene(0).then(function(){mesgul=false;gec();});}
// Yeni sürüm yalnız menüde ve kimse dokunmuyorken açılır. Simit Fırını açık bırakıldıysa kaydı zaten tutulduğundan uykuya geçince yenilenir.
function gec(){
  if(hazir&&acil){location.reload();return;}
  if(!hazir||document.querySelector('.perde'))return;
  var bos=(performance.now()-O.uyan)/1000,tam=document.fullscreenElement||document.webkitFullscreenElement||document.mozFullScreenElement;
  if(O.acikOyun==='simit'&&bos>900){try{sessionStorage.setItem('pardusac','simit');}catch(e){}location.reload();}
  else if(!O.acikOyun&&bos>(tam?600:15))location.reload();
}
O.guncelle={bak:bak,gec:gec,durum:function(){return{calisan:calisan,hazir:hazir};}};
setTimeout(bak,3000);setInterval(bak,6e5);setInterval(gec,5000);window.addEventListener('online',function(){setTimeout(bak,2000);});
})();
