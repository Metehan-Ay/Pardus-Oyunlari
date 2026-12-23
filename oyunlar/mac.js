/* Sınıflar arası maç: davet, bildirim simgesi ve tahtalar arasında hamle taşıma.
   Kayıt mac/<id> = {o oyun, a çağıran, b çağrılan, h JSON metni, n yazım sayısı, s durum (0 davet, 1 sürüyor, 2 bitti, 3 olmadı), t zaman}.
   h: {s koltuklar ('' bilgisayar), k tohum, m hamleler (kayıtta "0z 1a12", bellekte ["0:z","1:a12"]), r cevaplar (0 bekliyor, 1 kabul, -1 olmaz), t sıradaki koltuk, b kazanan koltuk (-1 berabere, -2 sonuçsuz), q çekilen koltuk, c çekilenler, y {koltuk:1} maçtan şimdilik çıkanlar (2: henüz girmedi), e {koltuk:[tepki sırası, sayaç]}}
   Kural her yazımda n'nin tam bir artmasını ister: aynı anda yazan iki tahtadan biri reddedilir, son hâli okuyup yeniden dener.
   Taşlar ve zarlar tohumdan çıkar. Dört kişilik oyunlarda boş koltuktaki bilgisayarın hamlesi her tahtada aynı hesaplanır, listeye yazılmaz. */
(function(){
if(!O.ag)return;
var M=Math,AG=O.ag,I=AG.ic,DAVET=3e5,GUNU=864e5;
var OYUN='satranc dama tavla okey mangala dortlu reversi noktakutu xox okey101 pisti kizma bilardo tank'.split(' '),COK={okey:4,okey101:4,kizma:4},SIRA='satranc dama tavla okey okey101 pisti kizma mangala bilardo tank dortlu reversi noktakutu xox'.split(' '); // sıra değişmez, sona eklenir: sonuç kaydında sıra numarası durur
var K={},AC={},izin=null,canliT=0,es=null,acik=null,gordum={},gecici=null,ilk=true,secO='satranc',secS=[];
function ben(){return AG.sinif();}
function oyunu(id){if(id==='okey101')return O.okey101.oyun;return O.oyunlar.filter(function(o){return o.id===id;})[0];}
function sinifMi(s){return /^(9|10|11|12)-[A-Z]$/.test(s);}
function coz(id,q){ // başka tahtadan gelen kayıt: biçimi tutmayan alınmaz
  if(!q||OYUN.indexOf(q.o)<0||!sinifMi(q.a)||!sinifMi(q.b))return null;var h;try{h=JSON.parse(q.h);}catch(e){return null;}
  if(!h||!Array.isArray(h.s)||typeof h.m!=='string')return null;h.m=h.m?h.m.split(' ').map(function(m){return m[0]+':'+m.slice(1);}):[];
  h.s=h.s.slice(0,4).map(function(s){return sinifMi(s)?s:'';});h.m=h.m.filter(function(m){return /^[0-3]:[0-9a-z.,\/-]{1,120}$/.test(m);});h.c=Array.isArray(h.c)?h.c:[];h.r=h.r||{};
  return{id:id,o:q.o,a:q.a,b:q.b,h:h,n:+q.n||0,s:+q.s||0,t:+q.t||0};
}
// Kural metni 10000 harfte keser; hamleler bu yüzden sıkışık yazılır
function metin(h){var y={},k;for(k in h)y[k]=h[k];y.m=h.m.map(function(m){return m[0]+m.slice(2);}).join(' ');return JSON.stringify(y);}
function koltuk(r){return r.h.s.indexOf(ben());}
function icinde(r){var k=koltuk(r);return k>=0&&r.h.c.indexOf(k)<0;}
function digerleri(r){return r.h.s.filter(function(s){return s&&s!==ben();});}
function adlar(r){return digerleri(r).join(', ');}

/* ---- Bağlantı: anlık akış; akış kesilirse aralıklı okuma ---- */
function al(id,q){
  if(!q){delete K[id];return;}var r=coz(id,q);if(!r||K[id]&&K[id].n>r.n)return;K[id]=r;
}
function hepsi(v){var y={},id;for(id in v||{}){var r=coz(id,v[id]);if(r)y[id]=K[id]&&K[id].n>r.n?K[id]:r;}K=y;}
// Akışsız okuma: önce yalnız kayıt adları iner, sonra yeni olanlar ve bizim sürenlerimiz
var tamam=false;
function cek(){
  if(!tamam)return I.iste('mac').then(function(v){tamam=true;hepsi(v);bak();});
  return I.iste('mac',undefined,'?shallow=true').then(function(v){
    v=v||{};var id,l=[];for(id in K)if(!v[id])delete K[id];
    for(id in v)if(!K[id]&&!atla[id]||K[id]&&K[id].s<2&&icinde(K[id]))l.push(id);
    return Promise.all(l.map(function(id){return I.iste('mac/'+id).then(function(q){al(id,q);if(!K[id])atla[id]=1;},function(){});})).then(bak);
  });
}
var atla={},esBek=0,esZ=0;
// Akış açık görünüp veri geçirmeyebilir (okul filtresi biriktirir). Maçta yoklama yeni kayıt bulup akış getirmediyse bir süre okuyarak sürülür
var akisKotu=0;
function akisVar(){return !!es&&es.readyState===1&&Date.now()-canliT<45e3&&Date.now()>akisKotu;}
function tekCek(id){return I.iste('mac/'+id).then(function(v){al(id,v);bak();});}
var okuyor=false;
function macOku(){
  if(!acik||okuyor)return;var id=acik.id,n=K[id]?K[id].n:0,ak=akisVar();okuyor=true;
  function bitti(){okuyor=false;}
  if(!ak){tekCek(id).then(bitti,bitti);return;}
  I.iste('mac/'+id+'/n').then(function(v){if(v===null||v>n)setTimeout(function(){if(K[id]&&K[id].n>=v&&v!==null)return;if(v!==null)akisKotu=Date.now()+12e4;tekCek(id).catch(function(){});},1200);bitti();},bitti);
}
function akis(){
  if(es&&Date.now()-canliT>9e4){es.close();es=null;} // açık görünen ölü akış
  if(!window.EventSource||es||Date.now()<esZ)return;
  canliT=Date.now();try{es=new EventSource(I.adres('mac'));}catch(e){es=null;return;}
  function gel(e){canliT=Date.now();esBek=0;var d;try{d=JSON.parse(e.data);}catch(x){return;}if(!d)return;var y=d.path.split('/').filter(Boolean);if(!y.length){tamam=true;hepsi(d.data);}else if(y.length===1&&e.type==='put')al(y[0],d.data);else{cek().catch(function(){});return;}bak();}
  es.addEventListener('put',gel);es.addEventListener('patch',gel);es.addEventListener('keep-alive',function(){canliT=Date.now();});
  es.onerror=function(){if(es&&es.readyState===2){es.close();es=null;esBek=M.min(6e4,esBek*2||5e3);esZ=Date.now()+esBek;}};
}
function degistir(id,fn,kez){ // fn(kayıt) kaydı değiştirir; false dönerse yazılmaz
  var r=K[id];if(!r)return Promise.reject({kod:404});
  var y={h:JSON.parse(JSON.stringify(r.h)),s:r.s};if(fn(y)===false)return Promise.resolve(r);var mt=metin(y.h);
  if(mt.length>9900){y={h:JSON.parse(JSON.stringify(r.h)),s:2};y.h.b=-2;mt=metin(y.h);} // olmayacak kadar uzayan maç sonuçsuz biter
  return I.iste('mac/'+id,{o:r.o,a:r.a,b:r.b,h:mt,n:r.n+1,s:y.s,t:{'.sv':'timestamp'}}).then(function(q){al(id,q);bak();return K[id];},function(e){
    if(!e.kod||e.kod>=500||(kez||0)>5)throw e;
    return I.iste('mac/'+id).then(function(q){al(id,q);if(!q){bak();throw{kod:404};}return degistir(id,fn,(kez||0)+1);});
  });
}
function davetEt(o,s){
  var l=[ben()].concat(s),k;if(COK[o])while(l.length<COK[o])l.push('');O.karistir(l);
  var h={s:l,k:1+O.rast(2147483646),m:[],r:{},c:[]};s.forEach(function(q){h.r[q]=0;});k='m'+Date.now().toString(36)+O.rast(1e9).toString(36);
  return I.iste('mac/'+k,{o:o,a:ben(),b:s[0],h:metin(h),n:0,s:0,t:{'.sv':'timestamp'}}).then(function(q){al(k,q);bak();});
}
/* Aynı iki sınıf arasında aynı anda tek iş olur: ya bekleyen bir davet ya süren bir maç. Yeni davet, süren maçı olan, o an maçta olan ya da
   az önce geri çeviren sınıfa gitmez; bekleyen öteki davetimizin yerine geçer. İki sınıf birbirini aynı oyuna çağırırsa davet kabul sayılır. */
var RED={},bitirildi={};
function oynuyor(r,s){var k=r.h.s.indexOf(s);return k>=0&&r.h.c.indexOf(k)<0;}
function ikili(r){return r.h.s.filter(Boolean).length===2;}
function bekliyor(r){return !r.s&&(yeniMi(r)||beklenen(r));}
function aramizda(s){ // s ile aramızda açık duran kayıt; süren maç önce gelir
  var b=null,id;for(id in K){var r=K[id];if(!oyunu(r.o)||!icinde(r)||!oynuyor(r,s))continue;if(r.s===1)return r;if(bekliyor(r)&&(r.a===ben()||r.a===s)&&r.h.r[ben()]!==-1&&r.h.r[s]!==-1)b=r;}return b;
}
function mactaMi(s){for(var id in K){var r=K[id];if(r.s===1&&oynuyor(r,s)&&!(r.h.y&&r.h.y[r.h.s.indexOf(s)])&&I.simdi()-r.t<3e5)return true;}return false;}
function engel(o,s){ // davet neden gönderilemez; gönderilebiliyorsa boş
  var r=aramizda(s);if(r&&r.s===1)return s+' ile '+oyunu(r.o).ad+' maçınız yarım duruyor. Önce o bitsin.';
  if(r&&r.a===s&&!(r.o===o&&ikili(r)))return s+' seni zaten '+oyunu(r.o).ad+' oynamaya çağırıyor. Önce ona cevap ver.';
  if(mactaMi(s))return s+' şu an maçta. Maçı bitince çağırabilirsin.';
  if(Date.now()-(RED[s]||0)<6e4)return s+' az önce “Şimdi olmaz” dedi. Bir dakika sonra yeniden çağırabilirsin.';return '';
}
function iptal(haric){ // bekleyen kendi davetlerimiz geri alınır
  return Promise.all(Object.keys(K).filter(function(id){var r=K[id];return id!==haric&&r.a===ben()&&bekliyor(r);}).map(function(id){return degistir(id,function(y){if(y.s)return false;y.s=3;}).catch(function(){});}));
}
function davet(o,l){
  if(acik&&!acik.izle)return Promise.reject({m:'Önce şu anki maçını bitir.'});
  for(var i=0;i<l.length;i++){var e=engel(o,l[i]);if(e)return Promise.reject({m:e});}
  var r=l.length===1&&aramizda(l[0]);if(r&&r.a===l[0]){istek[r.id]=1;return cevap(r.id,1).then(function(){return 'kabul';});}
  return iptal().then(function(){return davetEt(o,l);});
}
function duzelt(){ // aynı anda gönderilmiş davetler ve eski sürümden kalan çakışmalar kendiliğinden çözülür
  if(I.iste&&navigator.onLine===false)return;
  Object.keys(K).forEach(function(id){
    var r=K[id];if(r.s||bitirildi[id]||!icinde(r)||!ikili(r)||!bekliyor(r))return;var s=digerleri(r)[0],bz=r.a===ben(),q=null;
    for(var j in K)if(j!==id&&icinde(K[j])&&oynuyor(K[j],s)&&(K[j].s===1||bekliyor(K[j])&&ikili(K[j])&&K[j].a!==r.a))if(!q||K[j].s===1)q=K[j];
    if(!q)return;
    if(q.s===1){bitirildi[id]=1;(bz?degistir(id,function(y){if(y.s)return false;y.s=3;}):r.h.r[ben()]===0?cevap(id,-1):Promise.resolve()).catch(function(){delete bitirildi[id];});}
    else if(q.o===r.o&&!bz&&id<q.id&&r.h.r[ben()]===0){bitirildi[id]=1;istek[id]=1;cevap(id,1).catch(function(){delete bitirildi[id];});} // ikisi de aynı oyuna çağırmış
  });
}
function basla(y){ // bekleyen cevap kalmadıysa başlar; gelmeyenin yerine bilgisayar oturur
  var v=0,k;for(k in y.h.r){if(!y.h.r[k])return;if(y.h.r[k]>0)v++;else if(y.h.s.length>2)y.h.s=y.h.s.map(function(s){return s===k?'':s;});}y.s=v?1:3;if(v){y.h.y={};y.h.s.forEach(function(s,i){if(s)y.h.y[i]=2;});} // 2: maça henüz girmedi
}
function cevap(id,ne){return degistir(id,function(y){if(y.s||y.h.r[ben()]!==0)return false;y.h.r[ben()]=ne;basla(y);});}
function bekleme(id){return degistir(id,function(y){if(y.s)return false;for(var k in y.h.r)if(!y.h.r[k])y.h.r[k]=-1;basla(y);});}
function cekil(id){
  var eski=K[id]&&I.simdi()-K[id].t>GUNU;
  return degistir(id,function(y){
    if(y.s!==1)return false;var k=y.h.s.indexOf(ben());if(k<0||y.h.c.indexOf(k)>=0)return false;
    y.h.c.push(k);var kalan=[];y.h.s.forEach(function(s,i){if(s&&y.h.c.indexOf(i)<0)kalan.push(i);});
    if(kalan.length<2){y.s=2;y.h.b=eski||!kalan.length?-2:kalan[0];y.h.q=k;}
  });
}

/* ---- Açık maç: oyunların kullandığı arayüz (a.mac). Hamle listesi tek gerçektir: her tahta aynı listeyi sırayla oynar.
   Sırası gelen sınıf 20 saniyedir yoksa (çıktı ya da bağlantısı koptu) onun hamlesini, orada olan en küçük koltuğun tahtası bilgisayarla yapıp listeye yazar.
   Dönen sınıf listeyi baştan hızlıca oynayıp son duruma gelir. Tahtadaki hamleler listeyle uyuşmazsa maç listeden yeniden açılır. ---- */
var YOK=2e4;
function onEk(k,u){return k.length<=u.length&&k.every(function(q,i){return q===u[i];});}
function Mac(r,yon){ // yon verilirse yalnız izlenir: o koltuk alta gelir, hiçbir şey yazılmaz
  var m=this,b=yon===undefined?koltuk(r):-1,H=r.h.m.slice(),T=H.slice(),gelen=[],bekler=null,Q=[],don=false,yaz=false,kapali=false,son=null,bitti=false,tz=0,G={},yg={},R=r,dus=null;
  var x=r.h.k%2147483647||1;
  m.id=r.id;m.ben=b;m.oyun=r.o;m.sinif=r.h.s.slice();m.kopuk=false;m.izle=b<0;m.yon=b<0?yon:b;
  m.ad=m.sinif.map(function(s,i){return i===b?'Sen':s||'Bilgisayar';});
  // Bütün tahtalarda aynı sırayla aynı sayılar çıkar
  m.rast=function(n){x=x*48271%2147483647;return M.floor(x/2147483647*n);};
  m.karistir=function(d){for(var i=d.length-1;i>0;i--){var j=m.rast(i+1),t=d[i];d[i]=d[j];d[j]=t;}return d;};
  function parca(q){return{k:+q[0],m:q.slice(2)};}
  // hizli: eski hamleler beklemeden oynanıyor. Bu sırada kendi hamlelerimiz de listeden alınır
  m.hizli=function(){return H.length>0;};
  // Sıradaki hamle parmakla mı yapılacak (kendi koltuğumuz, eski hamleler bitmiş)
  m.bizde=function(k){return k===b&&!H.length;};
  m.sonuc=function(){return son===null||son<0?'Berabere!':(m.sinif[son]||'Bilgisayar')+' kazandı';};
  m.gecmis=function(){var l=H.map(parca);H=[];return l;};
  m.sure=function(f,ms){if(H.length)Q.push(f);else m.a.sure(f,ms);};
  // k koltuğunun hamlesini bekler; bot(geri) o koltuk yoksa hamleyi hesaplayıp geri(metin) der
  m.al=function(k,fn,bot){
    if(H.length){var q=parca(H.shift());Q.push(function(){fn(q.m,q.k);});return;}
    bekler={k:k,f:fn,bot:bot};m.a.sure(pompala,0);
  };
  m.kos=function(){if(don)return;don=true;O.sus=true;try{while(Q.length)Q.shift()();}finally{don=false;O.sus=false;}};
  function pompala(){
    while(gelen.length&&bekler&&!kapali){var w=bekler,q=gelen.shift();bekler=null;w.f(q.m,q.k);}
    if(bekler&&!gelen.length)yerine();
  }
  // Geri sayım, yokluk fark edildiği an 20'den başlar. Kendi okumamız durursa sayaç da durur: bizim bağlantımız koptuysa karşı taraf yok sayılmaz
  var kp={},okT=Date.now();
  function izle(){m.sinif.forEach(function(s,i){if(!s||i===b)return;var g=G[i];if(yg[i]||g&&g.son-g.bas>=7500)kp[i]=kp[i]||Date.now();else delete kp[i];});}
  function kayip(k){ // geri sayımın kaçıncı milisaniyesinde
    if(k===b)return 0;if(R.h.c.indexOf(k)>=0)return YOK;return kp[k]?M.max(0,M.min(Date.now(),okT+7e3)-kp[k]):0;
  }
  function evSahibi(){for(var i=0;i<m.sinif.length;i++)if(m.sinif[i]&&kayip(i)<YOK)return i===b;return false;}
  function yerine(){
    var w=bekler;if(!w||!w.bot||dus===w||bitti||m.kopuk||kayip(w.k)<YOK||!evSahibi())return;dus=w;
    m.a.sure(function(){if(bekler!==w||kapali)return;if(kayip(w.k)<YOK){dus=null;return;}
      w.bot(function(h){if(bekler!==w||kapali)return;bekler=null;dus=null;T.push(w.k+':'+h);w.f(''+h,w.k);yolla();});},700);
  }
  m.gonder=function(h){if(m.izle)return;T.push(b+':'+h);yolla();};
  m.son=function(k){if(bitti)return;bitti=true;son=k;yolla();};
  function yolla(){clearTimeout(tz);tz=setTimeout(yolla2,20);} // sıradaki koltuk belli olsun diye bir an beklenir
  function yolla2(){
    if(yaz||m.izle)return;yaz=true;var n=T.length,s=son;
    degistir(m.id,function(y){
      if(y.s!==1||!onEk(y.h.m,T))return false;if(y.h.m.length===T.length&&s===null)return false;
      y.h.m=T.slice(0,n);y.h.t=m.sonraki!==undefined?m.sonraki:bekler?bekler.k:b;if(s!==null){y.s=2;y.h.b=s;}
    }).then(function(){yaz=false;hata=0;kopma(false);if(T.length>n||son!==s)yolla();},function(e){yaz=false;if(e.kod===404||kapali)return;dustu();tz=setTimeout(yolla2,hata>2?2500:600);});
  }
  /* Bağlantı bandı: kopan tahta da ötekiler de ne olduğunu ve kalan süreyi görür */
  var hata=0,kopT=0,bant=null,bantM='',bantS='',yoktu={},don2='',gelen_={},yavT=0,yavS='';
  function dustu(){if(++hata>2||navigator.onLine===false)kopma(true);} // tek bir düşen istek kopma sayılmaz
  function kopma(v){if(v&&!kopT)kopT=Date.now();if(!v&&kopT){kopT=0;don2='Bağlantı geri geldi';setTimeout(function(){don2='';goster();},3000);}m.kopuk=v;goster();}
  function goster(){
    if(kapali)return;izle();var y='',tip='',sn=[],ks=kopT?Date.now()-kopT:0;
    function say(ms){sn.push(M.ceil((YOK-ms)/1000));return '<s></s>';}
    if(bitti);
    else if(m.izle){if(m.kopuk){tip='kotu';y='<b>Bağlantı koptu</b><span>Gelince izleme kaldığı yerden sürer.</span>';}}
    else if(m.kopuk){tip=ks<YOK?'kotu':'kotu tam';y='<b>Bağlantın koptu</b><span>'+(ks<YOK?say(ks)+' saniye içinde gelmezse yerine bilgisayar oynar.':'Yerine bilgisayar oynuyor. Bağlantı gelince maç son hâliyle açılır.')+'</span>';}
    else{m.sinif.forEach(function(s,i){
        if(!s||i===b||R.h.c.indexOf(i)>=0)return;var g=kayip(i),c=!!yg[i];
        if(kp[i]){yoktu[i]=1;tip=tip||'uyari';y+='<b>'+s+(R.h.y&&R.h.y[i]===2?' henüz gelmedi':c?' maçtan çıktı':' bağlantısı koptu')+'</b><span>'+(g<YOK?say(g)+' saniye sonra yerine bilgisayar oynar.':'Yerine bilgisayar oynuyor, dönünce devam eder.')+'</span>';}
        else if(yoktu[i]){delete yoktu[i];don2=s+(gelen_[i]?' geri döndü':' geldi');gelen_[i]=1;O.ses('iyi');setTimeout(function(){don2='';goster();},3500);}});
      if(!y&&don2){tip='iyi';y='<b>'+don2+'</b>';}
      // Yavaş internet: hâl değişince birkaç saniye söylenir, ekranda durmaz
      var bz=AG.baglanti();if(bz!==yavS){yavS=bz;if(/yavas/.test(bz))yavT=Date.now();}
      if(!y&&/yavas/.test(bz)&&Date.now()-yavT<7000){tip='uyari';y='<b>'+(bz==='yavas'?'İnternetin yavaş':'İnternetin çok yavaş')+'</b><span>Hamleler geç ulaşabilir.</span>';}}
    // Yazı yalnız durum değişince kurulur, her saniye sadece rakam değişir
    if(y!==bantM){
      if(y&&!bantM&&tip!=='iyi')O.nota(330,.25);bantM=y;bantS='';
      if(!bant||!document.body.contains(bant))bant=O.el('macbant',document.getElementById('sahne'));
      bant.className='macbant '+tip;bant.innerHTML=y+(sn.length===1?'<em style="animation-delay:-'+M.max(0,YOK-sn[0]*1000)+'ms"></em>':'');bant.style.display=y?'':'none';
    }
    if(sn.join()!==bantS&&bant){bantS=sn.join();[].forEach.call(bant.querySelectorAll('s'),function(e,i){e.textContent=sn[i];});}
  }
  function sonGoster(r,neden){if(bitti)return;bitti=true;goster();var w=r.h.b;m.a.bitti(w===b&&!m.izle?'Kazandın!':'Maç bitti',neden||(w>=0?w===b?'Maçı sen aldın.':(r.h.s[w]||'Bilgisayar')+' kazandı.':w===-1?'Berabere.':'Sonuçsuz kaldı.'),w===b,300);}
  function yeniden(){if(m.sessiz)return;if(R.s!==1){sonGoster(R);return;} // biz yokken bitmiş
    m.sessiz=true;if(m.izle)setTimeout(izle_,0,m.id,m.sinif[m.yon]);else setTimeout(gir,0,m.id);}
  m.guncel=function(r){
    if(kapali)return;R=r;tepkiler(r);if(m.izle&&m.kopuk)kopma(false);
    m.sinif.forEach(function(s,i){if(r.h.y&&r.h.y[i])yg[i]=yg[i]||Date.now();else if(yg[i]){delete yg[i];delete G[i];}});
    if(r.s===1&&r.h.y&&r.h.y[b])geldim();
    if(r.s===2&&r.h.q!==undefined){sonGoster(r,(r.h.s[r.h.q]||'Karşı sınıf')+' maçtan çekildi.');return;}
    var L=r.h.m;
    if(L.length>T.length&&onEk(T,L)){
      var ek=L.slice(T.length).map(parca);
      if(!bekler&&!gelen.length&&ek[0].k===b){yeniden();return;} // biz yokken yerimize bilgisayar oynamış
      T=L.slice();gelen=gelen.concat(ek);pompala();
    }else if(!onEk(L,T))yeniden();
  };
  function geldim(){degistir(m.id,function(y){if(y.s!==1||!y.h.y||!y.h.y[b])return false;y.h.y[b]=0;}).catch(function(){});}
  /* Tepkiler: kayıtta her koltuğun son tepkisi ve sayacı durur, sayaç değişince bir kez gösterilir */
  var gor={},tpT=0;for(var ek_ in r.h.e||{})gor[ek_]=(r.h.e[ek_]||[])[1];
  function tepkiler(r){for(var k in r.h.e||{}){var q=r.h.e[k];if(!Array.isArray(q)||gor[k]===q[1]||!TEPKI[q[0]]||!m.sinif[k])continue;gor[k]=q[1];if(+k!==b)tepkiGoster(m.sinif[k],q[0]);}}
  m.tepki=function(i){
    if(m.izle||Date.now()-tpT<2500)return false;tpT=Date.now();tepkiGoster(m.sinif[b],i,1);
    degistir(m.id,function(y){y.h.e=y.h.e||{};var o=y.h.e[b];gor[b]=((o&&+o[1])||0)%1e6+1;y.h.e[b]=[i,gor[b]];}).catch(function(){});return true;
  };
  // 3 saniyede bir buradayız denir ve ötekilere bakılır
  function yokla(){
    if(kapali||bitti)return;I.iste('acik/'+ben(),{t:{'.sv':'timestamp'}}).then(function(){hata=0;if(m.kopuk&&!yaz)kopma(false);},function(e){if(!e.kod)dustu();});
    I.iste('acik').then(function(A){var t=okT=Date.now();m.sinif.forEach(function(s,i){if(!s||i===b||R.h.c.indexOf(i)>=0)return;
      var v=A&&A[s]?A[s].t:0,g=G[i];if(!g||g.v!==v||t-g.son>13e3)G[i]={v:v,bas:t,son:t};else g.son=t;});yerine();},function(){});
  }
  m.bagla=function(){m.kop=kopma;if(m.izle){m.a.tekrar(macOku,2000);m.a.tekrar(function(){if(m.kopuk&&navigator.onLine!==false)kopma(false);},2000);return;}geldim();yokla();m.a.tekrar(yokla,3000);m.a.tekrar(function(){if(!akisVar())macOku();},1200);m.a.tekrar(function(){if(akisVar())macOku();},4000);m.a.tekrar(goster,200);m.a.tekrar(yerine,1000);};
  m.kapat=function(){
    kapali=true;if(acik===m)acik=null;if(m.sessiz||m.izle)return;
    if(!bitti)degistir(m.id,function(y){if(y.s!==1)return false;if(onEk(y.h.m,T))y.h.m=T.slice();y.h.y=y.h.y||{};y.h.y[b]=1;}).catch(function(){});
    else if(son!==null)yolla2();
  };
  m.rovans=function(){var l=digerleri(R),o=R.o;O.menu();davet(o,l).then(function(v){not(v==='kabul'?'Rövanş başlıyor':'Rövanş daveti gönderildi');},function(e){not(e&&e.m||'Davet gönderilemedi');});};
}
function gir(id){
  var r=K[id];if(!r||r.s!==1||!icinde(r)||!oyunu(r.o))return;kapatPencere();var m=new Mac(r);O.ac(oyunu(r.o),2,false,m);acik=m;m.kos();m.bagla();yenile();iptal(id);
}
/* ---- İzleme: sınıf profilinden başka sınıfların süren maçı seyredilir. Ekrana kamera kaydı görünümü gelir, dokunuşlar oyuna geçmez ---- */
function izle_(id,s){
  var r=K[id];if(!r||r.s!==1||!oyunu(r.o)){not('Maç bitti');if(O.acikOyun)O.menu();return;}
  kapatPencere();var m=new Mac(r,M.max(0,r.h.s.indexOf(s)));O.ac(oyunu(r.o),2,false,m);acik=m;
  var e=O.el('rec',document.getElementById('sahne'),'<i class="k1"></i><i class="k2"></i><i class="k3"></i><i class="k4"></i><div class="rec1"><s></s><b>REC</b><u>00:00:00</u></div><div class="rec2">CANLI'+O.svg('<path d="M4 6h46v22H4z" fill="none" stroke="currentColor" stroke-width="4"/><path d="M52 12h5v10h-5z" fill="currentColor"/><path d="M9 11h9v12H9zM21 11h9v12h-9zM33 11h9v12h-9z" fill="currentColor"/>','0 0 60 34')+'</div><div class="rec3">'+oyunu(r.o).ad+'  ·  '+r.h.s.filter(Boolean).join(' – ')+'</div>'),u=e.querySelector('u'),t0=Date.now();
  O.dokun(e,function(){});
  m.a.tekrar(function(){var t=M.floor((Date.now()-t0)/1000);u.textContent=[M.floor(t/3600),M.floor(t/60)%60,t%60].map(function(n){return n<10?'0'+n:n;}).join(':');},500);
  m.kos();m.bagla();yenile();
}
// s sınıfının şu an oynadığı, bizim içinde olmadığımız maç; yoksa null
function canli(s){
  var l=[],id;if(!(AC[s]&&I.simdi()-AC[s]<15e4))return null;
  for(id in K){var r=K[id],k=r.h.s.indexOf(s);if(r.s===1&&k>=0&&r.h.c.indexOf(k)<0&&!(r.h.y&&r.h.y[k])&&!icinde(r)&&oyunu(r.o)&&I.simdi()-r.t<9e5)l.push(r);}
  l.sort(function(p,q){return q.t-p.t;});return l[0]?{id:l[0].id,ad:oyunu(l[0].o).ad,kim:l[0].h.s.filter(Boolean)}:null;
}
function canliOku(){ // profil açıkken: kim açık, akış yoksa maçlar ne durumda
  if(!AG.acik())return Promise.resolve();
  return I.iste('acik').then(function(v){acT=Date.now();AC={};for(var s in v||{})AC[s]=+v[s].t||0;if(akisVar())return;return cek().then(function(){return Promise.all(Object.keys(K).filter(function(id){return K[id].s===1;}).map(function(id){return tekCek(id).catch(function(){});}));});}).catch(function(){});
}

/* ---- Hazır tepkiler: [yazı, yüz]. Sıra değişmez, yenisi sona eklenir. Yüzden sonraki 1: artık seçilemez, eski tahtadan gelirse gösterilir ---- */
var TEPKI=[['İyi hamle','gul'],['Tebrikler','kalp'],['Helal olsun','gul',1],['Kolay gelsin','goz',1],['Eline sağlık','gul',1],['İyi oyundu','goz'],['Az kaldı','ter'],['Vay be','sok',1],
['Şansaydı','yan'],['Aynen öyle','duz',1],['Bilerek yaptım','goz'],['Uyudun mu?','uyku'],['Çok kolaydı','cool'],['Hadi artık','kiz'],['O neydi öyle?','sok'],['Ağlama','agla'],
['Hesapta bu yoktu','ter'],['Ters köşe','cool'],['Elim kaydı','ter',1],['Daha ısınıyorum','cool'],['Rövanş isterim','kiz'],['Yok artık','sok',1],['Hahaha','kahkaha'],['Geçmiş olsun','yan'],
['Esnettin beni','esne'],['Plan bu muydu?','devir'],['Bana hediye mi bu?','kalp'],['Mısırım bitti','misir'],['Dede taktiği','devir'],['Cık cık cık','duz'],['Zil seni kurtarır','dil'],['Terledin mi?','dil'],
['Bunu çerçevelet','kahkaha'],['Ben olsam oynamazdım','yan'],['Yavaş yavaş bitiyorsun','cool'],['Sirk bugün açık','palyaco'],['Kopya mı çektin?','devir']];
function yuz(t){
  var G='<ellipse cx="34" cy="42" rx="6" ry="8.500" fill="#3a2508"/><ellipse cx="66" cy="42" rx="6" ry="8.500" fill="#3a2508"/>',c='fill="none" stroke="#3a2508" stroke-width="5.500" stroke-linecap="round"',Y={
  gul:G+'<path d="M28 60q22 24 44 0" '+c+'/>',
  goz:'<ellipse cx="34" cy="42" rx="6" ry="8.500" fill="#3a2508"/><path d="M57 43q9-8 18 0M30 62q20 18 40-1" '+c+'/>',
  kalp:'<path d="M34 54c-22-14-14-27-6-27 4 0 6 3 6 5 0-2 2-5 6-5 8 0 16 13-6 27zM66 54c-22-14-14-27-6-27 4 0 6 3 6 5 0-2 2-5 6-5 8 0 16 13-6 27z" fill="#e23b3b"/><path d="M30 64q20 18 40 0" '+c+'/>',
  duz:G+'<path d="M32 66h36M26 28h16M58 28h16" '+c+'/>',
  yan:'<path d="M25 38h18M57 38h18" '+c+'/><circle cx="38" cy="43" r="5" fill="#3a2508"/><circle cx="70" cy="43" r="5" fill="#3a2508"/><path d="M36 68q18 0 30-9" '+c+'/>',
  cool:'<path d="M16 34h68v5q-2 17-17 17-12 0-15-15h-4q-3 15-15 15-15 0-17-17z" fill="#15191f"/><path d="M24 39l9 0-6 10z" fill="#fff" opacity=".45"/><path d="M34 68q18 10 34-4" '+c+'/>',
  kiz:'<path d="M23 31l19 9M77 31l-19 9M33 71q17-15 34 0" '+c+'/><circle cx="35" cy="47" r="6" fill="#3a2508"/><circle cx="65" cy="47" r="6" fill="#3a2508"/>',
  sok:'<circle cx="33" cy="40" r="10" fill="#fff"/><circle cx="67" cy="40" r="10" fill="#fff"/><circle cx="33" cy="40" r="4.500" fill="#3a2508"/><circle cx="67" cy="40" r="4.500" fill="#3a2508"/><ellipse cx="50" cy="70" rx="9" ry="12" fill="#3a2508"/>',
  ter:G+'<path d="M32 66q6-7 12 0t12 0 12 0" '+c+'/><path d="M82 14q12 17 0 23-12-6 0-23z" fill="#55b6f0"/>',
  uyku:'<path d="M25 44q9 8 18 0M57 44q9 8 18 0" '+c+'/><ellipse cx="50" cy="68" rx="7" ry="6" fill="#3a2508"/><path d="M70 8h16L70 26h16" fill="none" stroke="#7cc4ff" stroke-width="5" stroke-linejoin="round"/>',
  agla:'<path d="M25 40q9-8 18 0M57 40q9-8 18 0M34 72q16-14 32 0" '+c+'/><path d="M28 48h10v30q-5 6-10 0zM62 48h10v30q-5 6-10 0z" fill="#55b6f0"/>',
  kahkaha:'<path d="M24 34l17 8-17 7M76 34l-17 8 17 7" '+c+' stroke-linejoin="round"/><path d="M27 57h46q-3 25-23 25T27 57z" fill="#3a2508"/><path d="M37 76q13-9 26 0-13 11-26 0z" fill="#e8604a"/>',
  esne:'<path d="M24 42q9-9 19 0M57 42q10-9 19 0" '+c+'/><ellipse cx="50" cy="69" rx="14" ry="17" fill="#3a2508"/><path d="M40 78q10-9 20 0-10 9-20 0z" fill="#e8604a"/><path d="M80 48q9 12 0 17-9-5 0-17z" fill="#55b6f0"/>',
  devir:'<circle cx="34" cy="42" r="12" fill="#fff"/><circle cx="66" cy="42" r="12" fill="#fff"/><circle cx="37" cy="34" r="5" fill="#3a2508"/><circle cx="69" cy="34" r="5" fill="#3a2508"/><path d="M36 70h28" '+c+'/>',
  dil:'<path d="M25 36l17 7-17 6" '+c+' stroke-linejoin="round"/><ellipse cx="66" cy="42" rx="7" ry="9" fill="#3a2508"/><path d="M27 58h46q-3 18-23 18T27 58z" fill="#3a2508"/><path d="M43 66h18v16a9 9 0 0 1-18 0z" fill="#ff6f7d"/><path d="M52 68v13" stroke="#c43c52" stroke-width="3"/>',
  misir:G+'<path d="M34 62q16 12 32 0" '+c+'/><path d="M56 68h36l-5 30H61z" fill="#fff"/><path d="M62 68h7l1 30h-6zM76 68h7l-2 30h-6z" fill="#e23b3b"/><circle cx="60" cy="66" r="6" fill="#fff3c0"/><circle cx="70" cy="62" r="7" fill="#fff8dc"/><circle cx="81" cy="63" r="7" fill="#fff3c0"/><circle cx="89" cy="67" r="5" fill="#fff8dc"/>',
  palyaco:'<circle cx="12" cy="34" r="13" fill="#e23b3b"/><circle cx="88" cy="34" r="13" fill="#e23b3b"/><circle cx="17" cy="19" r="10" fill="#e23b3b"/><circle cx="83" cy="19" r="10" fill="#e23b3b"/><ellipse cx="34" cy="40" rx="9" ry="13" fill="#fff"/><ellipse cx="66" cy="40" rx="9" ry="13" fill="#fff"/><circle cx="34" cy="42" r="5" fill="#3a2508"/><circle cx="66" cy="42" r="5" fill="#3a2508"/><path d="M25 60q25 34 50 0-25 12-50 0z" fill="#fff" stroke="#e23b3b" stroke-width="5" stroke-linejoin="round"/><circle cx="50" cy="54" r="10" fill="#e23b3b"/><circle cx="47" cy="50" r="3" fill="#fff" opacity=".7"/>'};
  return O.svg('<circle cx="50" cy="50" r="46" fill="#e79a12"/><circle cx="50" cy="48" r="44" fill="#ffc93c"/><ellipse cx="42" cy="20" rx="22" ry="9" fill="#fff" opacity=".35"/>'+Y[t]);
}
function tepkiGoster(s,i,biz){
  var sh=document.getElementById('sahne'),k=sh.querySelector('.tepkiler')||O.el('tepkiler',sh),e=O.el('tepki'+(biz?' biz':''),k,'<div class="arma">'+O.profil.arma(s)+'</div>'+yuz(TEPKI[i][1])+'<b>'+TEPKI[i][0]+'</b>');
  while(k.children.length>4)k.firstChild.remove();O.nota(biz?600:880,.06);O.nota(biz?760:1175,.08,.07);setTimeout(function(){e.remove();},4200);
}
function tepkiPanel(m){
  var sh=document.getElementById('sahne'),v=sh.querySelector('.tepkisec');if(v){v.remove();return;}
  v=O.el('tepkisec',sh);TEPKI.forEach(function(q,i){if(!q[2])O.dokun(O.el('',v,yuz(q[1])+'<span>'+q[0]+'</span>'),function(){if(m.tepki(i))v.remove();else O.ses('kotu');});});
}
// Alt çubuğun ortası: kim kiminle oynuyor, tepkiler ve çekilme
O.macCubuk=function(ata,m){
  O.el('maccip',ata,m.sinif.map(function(s,i){return s?'<div class="arma">'+O.profil.arma(s)+'</div>':'';}).join('')+'<span>'+m.sinif.filter(Boolean).join(' – ')+'</span>');
  if(m.izle){O.dokun(O.el('dugme',ata,'<span>İzlemeyi bırak</span>'),function(){O.ses('tik');O.menu();});return;}
  O.dokun(O.el('dugme tepkidug',ata,yuz('gul')+'<span>Tepki</span>'),function(){O.ses('tik');tepkiPanel(m);});
  var c=O.el('dugme',ata,'<span>Maçtan çekil</span>'),emin=0;
  O.dokun(c,function(){O.ses('tik');if(Date.now()-emin>3000){emin=Date.now();c.innerHTML='<span>Emin misin?</span>';m.a.sure(function(){c.innerHTML='<span>Maçtan çekil</span>';},3000);return;}cekil(m.id).then(O.menu,function(){not('Bağlantı yok, sonra dene');});});
};

/* ---- Bildirim ---- */
var acT=0;function durumu(s){return !!AC[s]&&I.simdi()-AC[s]<15e4;}
var ui=null,ZIL='<path d="M50 8c5 0 9 4 9 9 14 4 22 16 22 31v18l9 12H10l9-12V48c0-15 8-27 22-31 0-5 4-9 9-9z" fill="currentColor"/><path d="M39 84h22a11 11 0 0 1-22 0z" fill="currentColor"/>';
function yeniMi(r){return I.simdi()-r.t<DAVET;}
// Biri kabul ettiyse, cevap vermeyen yüzünden davet düşmez: kabul edenler bir saat boyunca beklemeden başlatabilir
function beklenen(r){for(var k in r.h.r)if(r.h.r[k]>0)return(r.a===ben()||r.h.r[ben()]>0)&&I.simdi()-r.t<36e5;return false;}
function liste(){ // önem sırasıyla: gelen davet, süren maç, giden davet
  var l=[],id;for(id in K){var r=K[id];if(!icinde(r)||!oyunu(r.o))continue;
    if(!r.s&&r.a!==ben()&&r.h.r[ben()]===0&&yeniMi(r)){if(!acT||durumu(r.a)||I.simdi()-r.t<15e4)l.push({tip:0,r:r});}
    else if(r.s===1&&(!acik||acik.id!==id))l.push({tip:1,r:r,sira:r.h.t===undefined||r.h.t===koltuk(r)});
    else if(!r.s&&(yeniMi(r)||beklenen(r)))l.push({tip:2,r:r});}
  return l.sort(function(p,q){return p.tip-q.tip||(q.sira?1:0)-(p.sira?1:0)||q.r.t-p.r.t;});
}
function not(m){gecici={m:m,t:Date.now()};yenile();setTimeout(yenile,8200);}
O.macSimge=function(ata){
  if(!AG.acik())return;
  var oz=O.el('macozet',ata),b=O.el('dugme maczil',ata,O.svg(ZIL)+'<i></i>');ui={oz:oz,b:b};
  function ac(){O.ses('tik');pencere();}O.dokun(b,ac);O.dokun(oz,ac);yenile();
};
function yenile(){
  if(!ui||!document.body.contains(ui.b))return;var l=liste().filter(function(q){return q.tip<2;}),q=l[0],m='';
  if(q)m=q.tip?'<b>'+oyunu(q.r.o).ad+'</b> '+(q.r.h.m.length?'maçı sürüyor, dön':adlar(q.r)+' hazır'):'<b>'+q.r.a+'</b> '+oyunu(q.r.o).ad+' daveti';
  else if(gecici&&Date.now()-gecici.t<8000)m=gecici.m;
  if(ui.oz.innerHTML!==m){ui.oz.innerHTML=m;ui.oz.className='macozet'+(m?' var':'')+(q&&!q.tip?' davet':'');}
  var n=l.length?''+l.length:'';if(ui.b.lastChild.textContent!==n)ui.b.lastChild.textContent=n;ui.b.classList.toggle('var',!!n);
}
function zil(){O.nota(784,.18);O.nota(1047,.22,.14);O.nota(1319,.4,.28);}
var istek={};
function bak(){ // her değişiklikten sonra: ses, kendiliğinden açma, sonuç kaydı
  var id,r,cal=false;
  for(id in K){
    r=K[id];if(acik&&acik.izle&&acik.id===id)acik.guncel(r);if(koltuk(r)<0&&r.a!==ben())continue;var k=''+r.s,e=gordum[id];gordum[id]=k;
    if(r.s===2)sonucYaz(r);
    if(acik&&!acik.izle&&acik.id===id)acik.guncel(r);
    if(e===k)continue;
    if(!r.s&&r.a!==ben()&&r.h.r[ben()]===0&&yeniMi(r))cal=true;
    else if(r.s===1&&e==='0'&&icinde(r)){
      if(istek[id]||!O.acikOyun&&(pen||!document.querySelector('.perde'))){delete istek[id];zil();setTimeout(gir,500,id);}else cal=true;
    }else if(!ilk&&r.s===3&&r.a===ben()&&e==='0'){digerleri(r).forEach(function(s){if(r.h.r[s]===-1){RED[s]=Date.now();not(s+' şimdi oynayamıyor');}});}
  }
  ilk=false;duzelt();if(cal)zil();yenile();if(pen)pen.ciz();
}
function sonucYaz(r){
  var l=[],b=r.h.b;try{l=JSON.parse(O.oku('mac.yazilan'))||[];}catch(e){}if(!Array.isArray(l))l=[];
  if(l.indexOf(r.id)>=0||!(b>=-1)||koltuk(r)<0)return;l.push(r.id);O.yaz('mac.yazilan',JSON.stringify(l.slice(-60)));
  var no=OYUN.indexOf(r.o),s=r.h.s;
  if(b<0){var c=s.filter(Boolean).sort();if(c.length>1)AG.macKoy(r.id+'0',c[0],c[1],no,1);return;}
  if(s[b])s.forEach(function(q,i){if(q&&i!==b)AG.macKoy(r.id+i,s[b],q,no,0);}); // bilgisayar kazandıysa sınıflara yazılmaz
}

function yendi(q){ // 11-B, 11-E'yi yendi
  var e={A:'yı',I:'yı',O:'yu',U:'yu'}[q.a.slice(-1)]||'yi';return q.y?q.s+' ile '+q.a+' berabere':'<b>'+q.s+'</b>, '+q.a+'’'+e+' yendi';
}
/* ---- Pencere ---- */
var pen=null;
function kapatPencere(){if(pen){pen.p.remove();pen=null;}}
function pencere(){
  kapatPencere();var p=O.perde(),k=O.el('sonuc macp',p),sol=O.el('macsol',k),sag=O.el('macsag',k),bek=false,uyar='',zz=0,t0=Date.now();
  function dg(ata,m,fn,c){var e=O.el('dugme '+(c||''),ata,'<span>'+m+'</span>');O.dokun(e,function(){O.ses('tik');fn();});return e;}
  function yap(s){if(bek)return;bek=true;uyar='';ciz();s.then(function(){bek=false;uyar='';ciz();},function(e){bek=false;uyar=e&&e.m?e.m:e&&(e.kod===401||e.kod===403)?'Maçlar henüz açılmadı.':e&&e.kod===404?'Bu davet artık yok.':(AG.bagYazi()||['Olmadı, birazdan yeniden dene.'])[0];ciz();});}
  function de(m){O.ses('kotu');uyar=m;ciz();}
  function skor(s){var x=0,y=0;AG.maclar().forEach(function(q){if(q.y)return;if(q.s===ben()&&q.a===s)x++;if(q.s===s&&q.a===ben())y++;});return x+y?'<i>'+x+'–'+y+'</i>':'';}
  // Kartın altındaki tek sözlük durum: [yazı, seçilebilir mi]
  function hal(s,kop){
    if(kop)return['Bilinmiyor',0];if(!acT)return['Bakılıyor…',0];var r=aramizda(s);
    if(r&&r.s===1)return['Maçınız sürüyor',0];if(!durumu(s))return['Kapalı',0];if(r)return r.a===s?['Seni çağırıyor',1]:['Davet bekliyor',1];
    return mactaMi(s)?['Maçta',0]:['Açık',1];
  }
  function canlilar(){ // başka sınıfların şu an oynadığı maçlar
    return Object.keys(K).map(function(id){return K[id];}).filter(function(r){return r.s===1&&!icinde(r)&&oyunu(r.o)&&I.simdi()-r.t<9e5&&r.h.s.some(function(s,i){return s&&durumu(s)&&r.h.c.indexOf(i)<0&&!(r.h.y&&r.h.y[i]);});}).sort(function(x,y){return y.t-x.t;});
  }
  function ciz(){
    if(!document.body.contains(p)){pen=null;return;}
    var bg=AG.baglanti(),kop=bg==='yok'||bg==='kesik',by=AG.bagYazi(),cok=COK[secO],SI=I.siniflar(),l=[],s;for(s in SI)if(s!==ben())l.push(s);for(s in AC)if(s!==ben()&&sinifMi(s)&&l.indexOf(s)<0)l.push(s);
    l.sort(function(x,y){return (durumu(y)?1:0)-(durumu(x)?1:0)||(x<y?-1:1);});l=l.slice(0,8);secS=secS.filter(function(s){return hal(s,kop)[1];});if(!cok)secS=secS.slice(0,1);
    sol.innerHTML='<h2>Kapışma</h2>';var g=O.el('macoyun',sol);
    SIRA.forEach(function(id){var o=oyunu(id),e=O.el(id===secO?'sec':'',g,'<div class="oysim" style="background-color:'+o.renk+'">'+O.svg(o.ikon)+'</div><span>'+o.ad+'</span>');O.dokun(e,function(){O.ses('tik');secO=id;uyar='';ciz();});});
    O.el('macbas',sol,cok?'En çok 3 sınıf seç, boş yerlere bilgisayar oturur':'Hangi sınıfla?');var c=O.el('macsinif',sol);
    if(!l.length)c.innerHTML='<p>'+(kop?by[0]:acT?'Henüz başka sınıf yok.':'Sınıflara bakılıyor…')+'</p>';
    l.forEach(function(s){var d=hal(s,kop),e=O.el((secS.indexOf(s)>=0?'sec':'')+(d[1]?'':' kapali'),c,'<div class="arma">'+O.profil.arma(s)+'</div><span>'+s+'<small>'+d[0]+'</small></span>'+skor(s));
      O.dokun(e,function(){if(!d[1]){var r=aramizda(s);de(kop?by[0]:!acT?'Sınıfların durumu henüz gelmedi.':r&&r.s===1||mactaMi(s)?engel(secO,s):s+' tahtası şu an kapalı.');return;}O.ses('tik');uyar='';var i=secS.indexOf(s);if(i>=0)secS.splice(i,1);else if(cok){if(secS.length<cok-1)secS.push(s);}else secS=[s];ciz();});});
    var y=dg(sol,bek?'Bekle…':'Davet gönder',function(){if(secS.length)yap(davet(secO,secS.slice()));},'ana');y.style.opacity=secS.length&&!bek?1:.4;
    sag.innerHTML='<h2>Davetler ve maçlar</h2>'+(by?AG.serit('<b>'+by[0]+'</b> '+by[1]):'');var li=O.el('macliste',sag),L=liste().slice(0,3),C=canlilar().slice(0,Math.max(0,3-L.length));
    if(!L.length&&!C.length)li.innerHTML='<p>'+(tamam?'Şu an davet ya da süren maç yok.':kop?'Davetler ve süren maçlar bağlantı gelince burada görünür.':Date.now()-t0>4000?'Maçlar hâlâ yükleniyor, internet yavaş olabilir…':'Maçlar yükleniyor…')+'</p>';
    function satir(r,c){var o=oyunu(r.o),e=O.el('macsatir'+c,li,'<div class="oysim" style="background-color:'+o.renk+'">'+O.svg(o.ikon)+'</div>');return O.el('',e);}
    L.forEach(function(q){
      var r=q.r,o=oyunu(r.o),b=digerleri(r),m=satir(r,q.tip?'':' davet'),d,var_=b.some(durumu);
      if(q.tip===0)m.innerHTML='<b>'+o.ad+'</b><p>'+r.a+' seni maça çağırıyor.'+(b.length>1?' Masada '+b.filter(function(s){return s!==r.a;}).join(' ve ')+' da var.':'')+(COK[r.o]&&b.length<3?' Boş yerlere bilgisayar oturur.':'')+'</p>';
      else if(q.tip===1)m.innerHTML='<b>'+o.ad+'</b><p>'+b.join(', ')+' ile · '+(!r.h.m.length?'maç başladı':!var_&&!kop&&acT?b.join(' ve ')+' tahtası kapalı, açılınca devam edersiniz':q.sira?'sıra sende':'kaldığın yerden dönebilirsin')+'</p>';
      else m.innerHTML='<b>'+o.ad+'</b><p>'+b.map(function(s){return s+(r.h.r[s]>0?' kabul etti':r.h.r[s]<0?' gelemiyor':' bekleniyor');}).join(', ')+'</p>';
      d=O.el('',m);
      if(q.tip===0){dg(d,'Kabul et',function(){if(acik&&!acik.izle){de('Önce şu anki maçını bitir.');return;}istek[r.id]=1;yap(cevap(r.id,1));},'ana');dg(d,'Şimdi olmaz',function(){yap(cevap(r.id,-1));});}
      else if(q.tip===1){var gb=dg(d,'Maça gir',function(){if(kop){de(by[0]);return;}if(!var_&&acT){de(b.join(' ve ')+' tahtası kapalı.');return;}if(acik&&!acik.izle){de('Önce şu anki maçını bitir.');return;}gir(r.id);},'ana');gb.style.opacity=kop||!var_&&acT?.4:1;
        var ce=0,cb=dg(d,'Çekil',function(){if(Date.now()-ce>3000){ce=Date.now();cb.innerHTML='<span>Emin misin?</span>';return;}yap(cekil(r.id));});}
      else{if(beklenen(r))dg(d,'Beklemeden başla',function(){yap(bekleme(r.id));},'ana');if(r.a===ben()){dg(d,'Vazgeç',function(){yap(degistir(r.id,function(y){if(y.s)return false;y.s=3;}));});}}
    });
    C.forEach(function(r){var m=satir(r,' canli'),d;m.innerHTML='<b>'+oyunu(r.o).ad+'</b><p>'+r.h.s.filter(Boolean).join(' – ')+' · şu an oynanıyor</p>';d=O.el('',m);
      dg(d,'<i class="recnok"></i>İzle',function(){if(acik&&!acik.izle){de('Önce şu anki maçını bitir.');return;}p.remove();pen=null;izle_(r.id,r.h.s.filter(Boolean)[0]);});});
    var n=L.length+C.length,sn=AG.maclar().filter(function(q){return O.macOyun(q.p);}).slice(n>1?-2:-4).reverse();if(n>2||n>1&&by)sn=[];
    if(sn.length)O.el('macson',sag,'<h3>Son maçlar</h3>'+sn.map(function(q){var o=O.macOyun(q.p);return '<p>'+'<span class="oysim" style="background-color:'+o.renk+'">'+O.svg(o.ikon)+'</span>'+yendi(q)+'<i>'+o.ad+'</i></p>';}).join(''));
    O.el('macuyar',sag,uyar||(izin===false&&!kop?'Maçlara şu an ulaşılamıyor.':''));dg(sag,'Kapat',kapatPencere,'');
  }
  var son='';
  function acikCek(){if(!document.body.contains(p)){clearInterval(zz);return;}
    I.iste('acik').then(function(v){acT=Date.now();AC={};for(var s in v||{})AC[s]=+v[s].t||0;ciz();if(!akisVar())return cek().then(function(){canlilar().slice(0,3).forEach(function(r){tekCek(r.id).catch(function(){});});ciz();});}).catch(function(){ciz();});}
  pen={p:p,ciz:ciz};ciz();acikCek();zz=setInterval(acikCek,8000);
  // Bağlantının hâli değişince beklemeden yazılır
  var bz=setInterval(function(){if(!document.body.contains(p)){clearInterval(bz);return;}var h=AG.baglanti()+tamam+(Date.now()-t0>4000);if(h!==son){son=h;ciz();}},700);
  O.dokun(p,function(e){if(e.target===p)kapatPencere();});
}

/* ---- Düzenli işler ---- */
function nabiz(){
  if(!AG.acik())return;
  I.iste('acik/'+ben(),{t:{'.sv':'timestamp'}}).then(function(){izin=true;},function(e){izin=e.kod===401||e.kod===403?false:izin;});
  for(var id in K){var r=K[id],y=I.simdi()-r.t;if(y>GUNU+6e4&&(r.s!==1||y>7*GUNU))(function(id){I.iste('mac/'+id,null).then(function(){delete K[id];},function(){});})(id);} // biten bir gün, yarım kalan bir hafta durur
  if(liste().some(function(q){return !q.tip;}))I.iste('acik').then(function(v){acT=Date.now();AC={};for(var s in v||{})AC[s]=+v[s].t||0;yenile();},function(){});
  yenile();
}
O.mac={macta:function(){return !!acik&&!(K[acik.id]&&K[acik.id].s>1);},sinifMi:sinifMi,izle:izle_,canli:canli,canliOku:canliOku,pencere:pencere,gir:gir,davetEt:davetEt,davet:davet,cevap:cevap,cekil:cekil,ic:{K:function(){return K;},engel:engel,aramizda:aramizda,cek:cek,Mac:Mac,OYUN:OYUN,acik:function(){return acik;}}};
O.macOyun=function(i){return oyunu(OYUN[i]);};
window.addEventListener('offline',function(){if(acik)acik.kop(true);});
var tikT=0,basladi=false;
if(I.var_)setInterval(function(){
  if(!AG.acik()||document.hidden&&!acik)return;
  if(!basladi){basladi=true;nabiz();setInterval(nabiz,6e4);setTimeout(yenile,100);}
  akis();tikT++;if(!akisVar()&&!acik&&tikT%(izin===false?24:pen?2:4)===0)cek().catch(function(){}); // akış yoksa okuyarak sürer
},2500);
})();
