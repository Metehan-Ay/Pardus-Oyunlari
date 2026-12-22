/* Acil kapatma. Ana klasöre ACIL-KAPAT.txt konup gönderilince tahtalara ve siteye oyunların yerine bu sayfa gider.
   İçinde SIL yazıyorsa tahtadaki bütün kayıtlar da silinir (geri gelmez), başka her durumda yalnız kapanır. Dosya kaldırılıp
   gönderilince oyunlar geri gelir. Yalnız bu uygulamanın kendi kayıtlarına dokunur; diskteki klasörü tarayıcı silemez. */
(function(){
var SIL=/*SIL*/false/**/,O=window.O={uyan:-1e9,acikOyun:null};
function temizle(){
  if(!SIL)return;
  [localStorage,sessionStorage].forEach(function(d){try{var l=[],i,k;for(i=0;i<d.length;i++){k=d.key(i);if(/^pardus(oyun|admin|yayin)\.|^pardusac$/.test(k))l.push(k);}l.forEach(function(k){d.removeItem(k);});}catch(e){}});
  try{var q=indexedDB.open('pardusoyunlari',1);q.onupgradeneeded=function(){q.result.createObjectStore('paket');};q.onsuccess=function(){try{var w=q.result.transaction('paket','readwrite');w.objectStore('paket')['delete']('onceki');w.oncomplete=function(){q.result.close();};}catch(e){}};}catch(e){}
}
O.menu=O.baslat=function(){
  temizle();if(SIL)setTimeout(temizle,5000); // açan sayfanın 3 saniye sonra yazdığı kayıt da kalmaz
  document.body.innerHTML='<div class="karo"><h1>Pardus Oyunları kapatıldı</h1><p>'+(SIL?'Bu tahtadaki oyunlar ve bütün kayıtları silindi.':'Oyunlar şu an kullanıma kapalı.')+'</p><p>Uygulama yalnızca internet tarayıcısında çalışan bir oyun sayfasıydı; bilgisayara program kurmaz.</p>'+(SIL?'<p>Oyun klasörünü de silebilirsiniz.</p>':'')+'</div>';
};
})();
