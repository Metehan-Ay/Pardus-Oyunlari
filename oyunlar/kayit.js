/* İlerlemenin korunması. Bütün kayıtlar tarayıcıda 'pardusoyun.' adıyla başlayan anahtarlarda durur.
   KURAL: yeni sürümlerde anahtar adları değiştirilmez, silinmez; biçim değişirse eski biçim de okunur.
   Ayrıca: 1) her gün eski bir kopya ayrılır, kaybolan ya da bozulan kayıt ondan geri gelir,
           2) oyunların yanına konan pardus-kayit.txt dosyası açılışta kendiliğinden okunur. */
(function(){
var O=window.O,ON='pardusoyun.',SURUM=2,GUN=864e5,KUCUK=' boru hafiza isik kaydirma kelimeavi labirent solitaire tup ';
function al(k){try{return localStorage.getItem(ON+k);}catch(e){return null;}}
function koy(k,v){try{localStorage.setItem(ON+k,v);return true;}catch(e){return false;}}
function coz(m){try{return JSON.parse(m);}catch(e){return null;}}
function hepsi(){var v={},i,k;try{for(i=0;i<localStorage.length;i++){k=localStorage.key(i);if(k.indexOf(ON)===0&&k.indexOf(ON+'yedek.')<0)v[k.slice(ON.length)]=localStorage.getItem(k);}}catch(e){}return v;}
function bosMu(){for(var k in hepsi())if(!/^(kalite|ses|son|surum|kayit\.t)$/.test(k))return false;return true;}
function bozuk(s){return /^[\[{]/.test(s)&&coz(s)===null;}
// Oyun sürerken kaybolan ya da bozulan kayıt, kopyaya bozuk hâliyle geçmez
function yedekle(yuva){var v=hepsi(),n=0,k,e=yedekOku('son');if(e)for(k in e.v)if(v[k]===undefined||bozuk(v[k]))v[k]=e.v[k];for(k in v)n++;if(n>3)koy('yedek.'+yuva,JSON.stringify({t:Date.now(),v:v}));}
function yedekOku(yuva){var y=coz(al('yedek.'+yuva));return y&&y.v&&typeof y.v==='object'?y:null;}

/* Açılış: kaybolan ya da okunamayan kayıtları en yeni kopyadan tamamla */
function onar(){
  ['son',0,1,2].map(yedekOku).filter(Boolean).sort(function(p,q){return q.t-p.t;}).forEach(function(y){
    for(var k in y.v){var s=al(k),m=y.v[k];if((s===null||bozuk(s))&&!bozuk(m))koy(k,m);}
  });
}
/* Liderlik listeleri birleşir: iki taraftaki isimler de kalır */
function listeBirles(k,m){
  var a=coz(al(k))||[],b=coz(m)||[],kucuk=KUCUK.indexOf(' '+k.slice(6).split('.')[0]+' ')>=0,g={};if(!Array.isArray(a))a=[];if(!Array.isArray(b))b=[];
  koy(k,JSON.stringify(a.concat(b).filter(function(q){var n=q&&q.a+'|'+q.p;if(!q||g[n])return false;return g[n]=true;}).sort(function(p,q){return kucuk?p.p-q.p:q.p-p.p;}).slice(0,5)));
}
/* zorla: oyuncu dosyayı kendi seçti. Yoksa yalnız bu tahtadakinden yeniyse üstüne yazar, değilse eksikleri tamamlar */
function aktar(d,zorla){
  if(!d||!d.v||typeof d.v!=='object')return false;var yeni=zorla||bosMu()||d.t>(+al('son')||0),k;yedekle('once');
  for(k in d.v){if(typeof d.v[k]!=='string'||k.indexOf('yedek.')===0||k==='kalite'||k==='son')continue;if(k.indexOf('liste.')===0)listeBirles(k,d.v[k]);else if(yeni||al(k)===null)koy(k,d.v[k]);}
  return true;
}
onar();
if((+al('surum')||1)<SURUM){yedekle('surum'+(al('surum')||1));koy('surum',SURUM);}
var usb=window.PARDUS_KAYIT;
if(usb&&usb.t&&usb.t!==+al('kayit.t')){if(aktar(usb))koy('kayit.t',usb.t);}
(function(){var y=[0,1,2].map(function(i){var q=yedekOku(i);return{i:i,t:q?q.t:0};}).sort(function(p,q){return p.t-q.t;});if(Date.now()-y[2].t>GUN*.7)yedekle(y[0].i);})();
setInterval(function(){yedekle('son');},12e4);
window.addEventListener('pagehide',function(){yedekle('son');});
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()['catch'](function(){});}catch(e){}

/* ---- Kayıtlar penceresi ---- */
function indir(){
  var t=Date.now(),v=hepsi(),m='window.PARDUS_KAYIT='+JSON.stringify({t:t,v:v})+';',a=document.createElement('a');koy('kayit.t',t);
  a.href=URL.createObjectURL(new Blob([m],{type:'text/plain'}));a.download='pardus-kayit.txt';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},4000);
}
O.kayitPencere=function(){
  var p=O.el('perde',document.getElementById('sahne')),k=O.el('sonuc kayitp',p),n;
  k.innerHTML='<h2>Kayıtlar</h2><p>İlerlemen bu tahtada kendiliğinden saklanır, oyunlar güncellenince de kaybolmaz.<br>Başka tahtaya taşımak için kaydı dosyaya al.</p>';
  n=O.el('kayitn',k,'<span>İnen <b>pardus-kayit.txt</b> dosyasını USB’de <b>OYUNLARI-BASLAT.html</b> dosyasının yanına koy. Oyunlar hangi tahtada açılırsa açılsın kaldığın yerden sürer.</span>');
  var d=O.el('',k),i=document.createElement('input');i.type='file';i.accept='.txt,text/plain';i.style.display='none';k.appendChild(i);
  function dug(y,ana){return O.el('dugme'+(ana?' ana':''),d,y);}
  // Dosya pencereleri tarayıcıda 'click' ister
  dug('Dosyaya kaydet',true).addEventListener('click',function(){indir();O.ses('iyi');n.innerHTML='<span>Dosya <b>İndirilenler</b> klasörüne indi. Onu USB’de <b>OYUNLARI-BASLAT.html</b> dosyasının yanına koy.</span>';});
  dug('Dosyadan yükle').addEventListener('click',function(){i.click();});
  O.dokun(dug('Kapat'),function(){O.ses('tik');p.remove();});
  i.addEventListener('change',function(){
    var f=i.files[0],r=new FileReader();if(!f)return;
    r.onload=function(){var m=String(r.result),b=m.indexOf('{'),s=m.lastIndexOf('}'),v=coz(m.slice(b,s+1));if(aktar(v,true)){koy('kayit.t',v.t||0);O.ses('kazan');n.innerHTML='<span>Kayıt yüklendi.</span>';setTimeout(function(){location.reload();},900);}else{O.ses('kotu');n.innerHTML='<span>Bu dosya bir oyun kaydı değil.</span>';}};
    r.readAsText(f);
  });
};
})();
