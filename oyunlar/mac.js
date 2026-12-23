/* Sınıflar arası maç: davet, bildirim simgesi ve tahtalar arasında hamle taşıma.
   Kayıt mac/<id> = {o oyun, a çağıran, b çağrılan, h JSON metni, n yazım sayısı, s durum (0 davet, 1 sürüyor, 2 bitti, 3 olmadı), t zaman}.
   h: {s koltuklar ('' bilgisayar), k tohum, m hamleler (kayıtta "0z 1a12", bellekte ["0:z","1:a12"]), r cevaplar (0 bekliyor, 1 kabul, -1 olmaz), t sıradaki koltuk, b kazanan koltuk (-1 berabere, -2 sonuçsuz), q çekilen koltuk, c çekilenler, y {koltuk:1} maçtan şimdilik çıkanlar}
   Kural her yazımda n'nin tam bir artmasını ister: aynı anda yazan iki tahtadan biri reddedilir, son hâli okuyup yeniden dener.
   Taşlar ve zarlar tohumdan çıkar. Okeyde boş koltuktaki bilgisayarın hamlesi her tahtada aynı hesaplanır, listeye yazılmaz. */
(function(){
if(!O.ag)return;
var M=Math,I=O.ag.ic,DAVET=3e5,GUNU=864e5;
var OYUN='satranc dama tavla okey mangala dortlu reversi noktakutu xox okey101'.split(' '),COK={okey:4,okey101:4}; // sıra değişmez, sona eklenir: sonuç kaydında sıra numarası durur
var K={},AC={},izin=null,canliT=0,es=null,acik=null,gordum={},gecici=null,ilk=true,secO='satranc',secS=[];
function ben(){return O.ag.sinif();}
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
function basla(y){ // bekleyen cevap kalmadıysa başlar; gelmeyenin yerine bilgisayar oturur
  var v=0,k;for(k in y.h.r){if(!y.h.r[k])return;if(y.h.r[k]>0)v++;else if(y.h.s.length>2)y.h.s=y.h.s.map(function(s){return s===k?'':s;});}y.s=v?1:3;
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
function Mac(r){
  var m=this,b=koltuk(r),H=r.h.m.slice(),T=H.slice(),gelen=[],bekler=null,Q=[],don=false,yaz=false,kapali=false,son=null,bitti=false,tz=0,G={},yg={},R=r,dus=null;
  var x=r.h.k%2147483647||1;
  m.id=r.id;m.ben=b;m.oyun=r.o;m.sinif=r.h.s.slice();m.kopuk=false;
  m.ad=m.sinif.map(function(s,i){return i===b?'Sen':s||'Bilgisayar';});
  // Bütün tahtalarda aynı sırayla aynı sayılar çıkar
  m.rast=function(n){x=x*48271%2147483647;return M.floor(x/2147483647*n);};
  m.karistir=function(d){for(var i=d.length-1;i>0;i--){var j=m.rast(i+1),t=d[i];d[i]=d[j];d[j]=t;}return d;};
  function parca(q){return{k:+q[0],m:q.slice(2)};}
  // hizli: eski hamleler beklemeden oynanıyor. Bu sırada kendi hamlelerimiz de listeden alınır
  m.hizli=function(){return H.length>0;};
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
  m.gonder=function(h){T.push(b+':'+h);yolla();};
  m.son=function(k){if(bitti)return;bitti=true;son=k;yolla();};
  function yolla(){clearTimeout(tz);tz=setTimeout(yolla2,20);} // sıradaki koltuk belli olsun diye bir an beklenir
  function yolla2(){
    if(yaz)return;yaz=true;var n=T.length,s=son;
    degistir(m.id,function(y){
      if(y.s!==1||!onEk(y.h.m,T))return false;if(y.h.m.length===T.length&&s===null)return false;
      y.h.m=T.slice(0,n);y.h.t=m.sonraki!==undefined?m.sonraki:bekler?bekler.k:b;if(s!==null){y.s=2;y.h.b=s;}
    }).then(function(){yaz=false;hata=0;kopma(false);if(T.length>n||son!==s)yolla();},function(e){yaz=false;if(e.kod===404||kapali)return;dustu();tz=setTimeout(yolla2,hata>2?2500:600);});
  }
  /* Bağlantı bandı: kopan tahta da ötekiler de ne olduğunu ve kalan süreyi görür */
  var hata=0,kopT=0,bant=null,bantM='',bantS='',yoktu={},don2='';
  function dustu(){if(++hata>2||navigator.onLine===false)kopma(true);} // tek bir düşen istek kopma sayılmaz
  function kopma(v){if(v&&!kopT)kopT=Date.now();if(!v&&kopT){kopT=0;don2='Bağlantı geri geldi';setTimeout(function(){don2='';goster();},3000);}m.kopuk=v;goster();}
  function goster(){
    if(kapali)return;izle();var y='',tip='',sn=[],ks=kopT?Date.now()-kopT:0;
    function say(ms){sn.push(M.ceil((YOK-ms)/1000));return '<s></s>';}
    if(bitti);
    else if(m.kopuk){tip=ks<YOK?'kotu':'kotu tam';y='<b>Bağlantın koptu</b><span>'+(ks<YOK?say(ks)+' saniye içinde gelmezse yerine bilgisayar oynar.':'Yerine bilgisayar oynuyor. Bağlantı gelince maç son hâliyle açılır.')+'</span>';}
    else{m.sinif.forEach(function(s,i){
        if(!s||i===b||R.h.c.indexOf(i)>=0)return;var g=kayip(i),c=!!yg[i];
        if(kp[i]){yoktu[i]=1;tip=tip||'uyari';y+='<b>'+s+(c?' maçtan çıktı':' bağlantısı koptu')+'</b><span>'+(g<YOK?say(g)+' saniye sonra yerine bilgisayar oynar.':'Yerine bilgisayar oynuyor, dönünce devam eder.')+'</span>';}
        else if(yoktu[i]){delete yoktu[i];don2=s+' geri döndü';O.ses('iyi');setTimeout(function(){don2='';goster();},3500);}});
      if(!y&&don2){tip='iyi';y='<b>'+don2+'</b>';}}
    // Yazı yalnız durum değişince kurulur, her saniye sadece rakam değişir
    if(y!==bantM){
      if(y&&!bantM&&tip!=='iyi')O.nota(330,.25);bantM=y;bantS='';
      if(!bant||!document.body.contains(bant))bant=O.el('macbant',document.getElementById('sahne'));
      bant.className='macbant '+tip;bant.innerHTML=y+(sn.length===1?'<em style="animation-delay:-'+M.max(0,YOK-sn[0]*1000)+'ms"></em>':'');bant.style.display=y?'':'none';
    }
    if(sn.join()!==bantS&&bant){bantS=sn.join();[].forEach.call(bant.querySelectorAll('s'),function(e,i){e.textContent=sn[i];});}
  }
  function sonGoster(r,neden){if(bitti)return;bitti=true;goster();var w=r.h.b;m.a.bitti(w===b?'Kazandın!':'Maç bitti',neden||(w>=0?w===b?'Maçı sen aldın.':(r.h.s[w]||'Bilgisayar')+' kazandı.':w===-1?'Berabere.':'Sonuçsuz kaldı.'),w===b,300);}
  function yeniden(){if(m.sessiz)return;if(R.s!==1){sonGoster(R);return;} // biz yokken bitmiş
    m.sessiz=true;setTimeout(gir,0,m.id);}
  m.guncel=function(r){
    if(kapali)return;R=r;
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
  // 3 saniyede bir buradayız denir ve ötekilere bakılır
  function yokla(){
    if(kapali||bitti)return;I.iste('acik/'+ben(),{t:{'.sv':'timestamp'}}).then(function(){hata=0;if(m.kopuk&&!yaz)kopma(false);},function(e){if(!e.kod)dustu();});
    I.iste('acik').then(function(A){var t=okT=Date.now();m.sinif.forEach(function(s,i){if(!s||i===b||R.h.c.indexOf(i)>=0)return;
      var v=A&&A[s]?A[s].t:0,g=G[i];if(!g||g.v!==v||t-g.son>13e3)G[i]={v:v,bas:t,son:t};else g.son=t;});yerine();},function(){});
  }
  m.bagla=function(){m.kop=kopma;geldim();yokla();m.a.tekrar(yokla,3000);m.a.tekrar(function(){if(!akisVar())macOku();},1200);m.a.tekrar(function(){if(akisVar())macOku();},4000);m.a.tekrar(goster,200);m.a.tekrar(yerine,1000);};
  m.kapat=function(){
    kapali=true;if(acik===m)acik=null;if(m.sessiz)return;
    if(!bitti)degistir(m.id,function(y){if(y.s!==1)return false;if(onEk(y.h.m,T))y.h.m=T.slice();y.h.y=y.h.y||{};y.h.y[b]=1;}).catch(function(){});
    else if(son!==null)yolla2();
  };
  m.rovans=function(){var l=digerleri(R),o=R.o;O.menu();davetEt(o,l).then(function(){not('Rövanş daveti gönderildi');},function(){not('Davet gönderilemedi');});};
}
function gir(id){
  var r=K[id];if(!r||r.s!==1||!icinde(r)||!oyunu(r.o))return;kapatPencere();var m=new Mac(r);O.ac(oyunu(r.o),2,false,m);acik=m;m.kos();m.bagla();yenile();
}
// Alt çubuğun ortası: kim kiminle oynuyor ve çekilme
O.macCubuk=function(ata,m){
  O.el('maccip',ata,m.sinif.map(function(s,i){return s?'<div class="arma">'+O.profil.arma(s)+'</div>':'';}).join('')+'<span>'+m.sinif.filter(Boolean).join(' – ')+'</span>');
  var c=O.el('dugme',ata,'<span>Maçtan çekil</span>'),emin=0;
  O.dokun(c,function(){O.ses('tik');if(Date.now()-emin>3000){emin=Date.now();c.innerHTML='<span>Emin misin?</span>';m.a.sure(function(){c.innerHTML='<span>Maçtan çekil</span>';},3000);return;}cekil(m.id).then(O.menu,function(){not('Bağlantı yok, sonra dene');});});
};

/* ---- Bildirim ---- */
var ui=null,ZIL='<path d="M50 8c5 0 9 4 9 9 14 4 22 16 22 31v18l9 12H10l9-12V48c0-15 8-27 22-31 0-5 4-9 9-9z" fill="currentColor"/><path d="M39 84h22a11 11 0 0 1-22 0z" fill="currentColor"/>';
function yeniMi(r){return I.simdi()-r.t<DAVET;}
function liste(){ // önem sırasıyla: gelen davet, süren maç, giden davet
  var l=[],id;for(id in K){var r=K[id];if(!icinde(r)||!oyunu(r.o))continue;
    if(!r.s&&r.a!==ben()&&r.h.r[ben()]===0&&yeniMi(r))l.push({tip:0,r:r});
    else if(r.s===1&&(!acik||acik.id!==id))l.push({tip:1,r:r,sira:r.h.t===undefined||r.h.t===koltuk(r)});
    else if(!r.s&&yeniMi(r))l.push({tip:2,r:r});}
  return l.sort(function(p,q){return p.tip-q.tip||(q.sira?1:0)-(p.sira?1:0)||q.r.t-p.r.t;});
}
function not(m){gecici={m:m,t:Date.now()};yenile();setTimeout(yenile,8200);}
O.macSimge=function(ata){
  if(!O.ag.acik())return;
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
    r=K[id];if(koltuk(r)<0&&r.a!==ben())continue;var k=''+r.s,e=gordum[id];gordum[id]=k;
    if(r.s===2)sonucYaz(r);
    if(acik&&acik.id===id)acik.guncel(r);
    if(e===k)continue;
    if(!r.s&&r.a!==ben()&&r.h.r[ben()]===0&&yeniMi(r))cal=true;
    else if(r.s===1&&e==='0'&&icinde(r)){
      if(istek[id]||!O.acikOyun&&(pen||!document.querySelector('.perde'))){delete istek[id];zil();setTimeout(gir,500,id);}else cal=true;
    }else if(!ilk&&r.s===3&&r.a===ben()&&e==='0')not(r.b+' şimdi oynayamıyor');
  }
  ilk=false;if(cal)zil();yenile();if(pen)pen.ciz();
}
function sonucYaz(r){
  var l=[],b=r.h.b;try{l=JSON.parse(O.oku('mac.yazilan'))||[];}catch(e){}if(!Array.isArray(l))l=[];
  if(l.indexOf(r.id)>=0||!(b>=-1)||koltuk(r)<0)return;l.push(r.id);O.yaz('mac.yazilan',JSON.stringify(l.slice(-60)));
  var no=OYUN.indexOf(r.o),s=r.h.s;
  if(b<0){var c=s.filter(Boolean).sort();if(c.length>1)O.ag.macKoy(r.id+'0',c[0],c[1],no,1);return;}
  if(s[b])s.forEach(function(q,i){if(q&&i!==b)O.ag.macKoy(r.id+i,s[b],q,no,0);}); // bilgisayar kazandıysa sınıflara yazılmaz
}

function yendi(q){ // 11-B, 11-E'yi yendi
  var e={A:'yı',I:'yı',O:'yu',U:'yu'}[q.a.slice(-1)]||'yi';return q.y?q.s+' ile '+q.a+' berabere':'<b>'+q.s+'</b>, '+q.a+'’'+e+' yendi';
}
/* ---- Pencere ---- */
var pen=null;
function kapatPencere(){if(pen){pen.p.remove();pen=null;}}
function pencere(){
  kapatPencere();var p=O.perde(),k=O.el('sonuc macp',p),sol=O.el('macsol',k),sag=O.el('macsag',k),bek=false,uyar='',zz=0,kop=navigator.onLine===false;
  function dg(ata,m,fn,c){var e=O.el('dugme '+(c||''),ata,'<span>'+m+'</span>');O.dokun(e,function(){O.ses('tik');fn();});return e;}
  function yap(s){if(bek)return;bek=true;uyar='';s.then(function(){bek=false;ciz();},function(e){bek=false;uyar=e&&(e.kod===401||e.kod===403)?'Maçlar henüz açılmadı.':'Bağlantı yok, birazdan yeniden dene.';ciz();});}
  function durumu(s){return AC[s]&&I.simdi()-AC[s]<15e4;}
  function skor(s){var x=0,y=0;O.ag.maclar().forEach(function(q){if(q.y)return;if(q.s===ben()&&q.a===s)x++;if(q.s===s&&q.a===ben())y++;});return x+y?'<i>'+x+'–'+y+'</i>':'';}
  function ciz(){
    if(!document.body.contains(p)){pen=null;return;}
    var cok=COK[secO],SI=I.siniflar(),l=[],s;for(s in SI)if(s!==ben())l.push(s);for(s in AC)if(s!==ben()&&sinifMi(s)&&l.indexOf(s)<0)l.push(s);
    l.sort(function(x,y){return (durumu(y)?1:0)-(durumu(x)?1:0)||(x<y?-1:1);});l=l.slice(0,8);secS=secS.filter(durumu);if(!cok)secS=secS.slice(0,1);
    sol.innerHTML='<h2>Kapışma</h2>';var g=O.el('macoyun',sol);
    OYUN.slice().sort(function(x,y){return (x==='okey101'?3.5:OYUN.indexOf(x))-(y==='okey101'?3.5:OYUN.indexOf(y));}).forEach(function(id){var o=oyunu(id),e=O.el(id===secO?'sec':'',g,'<div class="oysim" style="background-color:'+o.renk+'">'+O.svg(o.ikon)+'</div><span>'+o.ad+'</span>');O.dokun(e,function(){O.ses('tik');secO=id;ciz();});});
    O.el('macbas',sol,cok?'En çok 3 sınıf seç, boş yerlere bilgisayar oturur':'Hangi sınıfla?');var c=O.el('macsinif',sol);
    if(!l.length)c.innerHTML='<p>Henüz başka sınıf yok.</p>';
    l.forEach(function(s){var d=durumu(s),e=O.el((secS.indexOf(s)>=0?'sec':'')+(d?'':' kapali'),c,'<div class="arma">'+O.profil.arma(s)+'</div><span>'+s+'<small>'+(d?'Açık':kop?'Bilinmiyor':'Kapalı')+'</small></span>'+skor(s));
      O.dokun(e,function(){if(!d){O.ses('kotu');return;}O.ses('tik');var i=secS.indexOf(s);if(i>=0)secS.splice(i,1);else if(cok){if(secS.length<cok-1)secS.push(s);}else secS=[s];ciz();});});
    var y=dg(sol,'Davet gönder',function(){if(secS.length)yap(davetEt(secO,secS.slice()));},'ana');y.style.opacity=secS.length&&!bek?1:.4;
    sag.innerHTML='<h2>Davetler ve maçlar</h2>'+(kop?O.ag.serit('<b>İnternet bağlantısı yok.</b> Başka sınıflarla şimdi oynanamaz, bağlantı gelince açılır.'):'');var li=O.el('macliste',sag),L=liste();
    if(!L.length)li.innerHTML='<p>Şu an davet ya da süren maç yok.</p>';
    L.slice(0,3).forEach(function(q){
      var r=q.r,o=oyunu(r.o),b=digerleri(r),e=O.el('macsatir'+(q.tip?'':' davet'),li,'<div class="oysim" style="background-color:'+o.renk+'">'+O.svg(o.ikon)+'</div>'),m=O.el('',e),d;
      if(q.tip===0)m.innerHTML='<b>'+o.ad+'</b><p>'+r.a+' seni maça çağırıyor.'+(b.length>1?' Masada '+b.filter(function(s){return s!==r.a;}).join(' ve ')+' da var.':'')+(COK[r.o]&&b.length<3?' Boş yerlere bilgisayar oturur.':'')+'</p>';
      else if(q.tip===1)m.innerHTML='<b>'+o.ad+'</b><p>'+b.join(', ')+' ile · '+(!r.h.m.length?'maç başladı':'kaldığın yerden dönebilirsin')+'</p>';
      else m.innerHTML='<b>'+o.ad+'</b><p>'+b.map(function(s){return s+(r.h.r[s]?' kabul etti':' bekleniyor');}).join(', ')+'</p>';
      d=O.el('',m);
      if(q.tip===0){dg(d,'Kabul et',function(){istek[r.id]=1;yap(cevap(r.id,1));},'ana');dg(d,'Şimdi olmaz',function(){yap(cevap(r.id,-1));});}
      else if(q.tip===1){dg(d,'Maça gir',function(){gir(r.id);},'ana');var ce=0,cb=dg(d,'Çekil',function(){if(Date.now()-ce>3000){ce=Date.now();cb.innerHTML='<span>Emin misin?</span>';return;}yap(cekil(r.id));});}
      else{if(r.a===ben()){if(b.some(function(s){return r.h.r[s]>0;}))dg(d,'Beklemeden başla',function(){yap(bekleme(r.id));},'ana');dg(d,'Vazgeç',function(){yap(degistir(r.id,function(y){if(y.s)return false;y.s=3;}));});}}
    });
    var sn=O.ag.maclar().filter(function(q){return O.macOyun(q.p);}).slice(L.length>2?0:L.length>1?-2:-4).reverse();if(L.length>2)sn=[];
    if(sn.length)O.el('macson',sag,'<h3>Son maçlar</h3>'+sn.map(function(q){var o=O.macOyun(q.p);return '<p>'+'<span class="oysim" style="background-color:'+o.renk+'">'+O.svg(o.ikon)+'</span>'+yendi(q)+'<i>'+o.ad+'</i></p>';}).join(''));
    O.el('macuyar',sag,uyar||(izin===false&&!kop?'Maçlara şu an ulaşılamıyor.':''));dg(sag,'Kapat',kapatPencere,'');
  }
  function acikCek(){if(!document.body.contains(p)){clearInterval(zz);return;}I.iste('acik').then(function(v){AC={};for(var s in v||{})AC[s]=+v[s].t||0;kop=false;ciz();},function(e){var y=!e.kod;if(y!==kop){kop=y;ciz();}});}
  pen={p:p,ciz:ciz};ciz();acikCek();zz=setInterval(acikCek,8000);O.dokun(p,function(e){if(e.target===p)kapatPencere();});
}

/* ---- Düzenli işler ---- */
function nabiz(){
  if(!O.ag.acik())return;
  I.iste('acik/'+ben(),{t:{'.sv':'timestamp'}}).then(function(){izin=true;},function(e){izin=e.kod===401||e.kod===403?false:izin;});
  for(var id in K){var r=K[id],y=I.simdi()-r.t;if(y>GUNU+6e4&&(r.s!==1||y>7*GUNU))(function(id){I.iste('mac/'+id,null).then(function(){delete K[id];},function(){});})(id);} // biten bir gün, yarım kalan bir hafta durur
  yenile();
}
O.mac={sinifMi:sinifMi,pencere:pencere,gir:gir,davetEt:davetEt,cevap:cevap,cekil:cekil,ic:{K:function(){return K;},cek:cek,Mac:Mac,OYUN:OYUN,acik:function(){return acik;}}};
O.macOyun=function(i){return oyunu(OYUN[i]);};
window.addEventListener('offline',function(){if(acik)acik.kop(true);});
var tikT=0,basladi=false;
if(I.var_)setInterval(function(){
  if(!O.ag.acik()||document.hidden&&!acik)return;
  if(!basladi){basladi=true;nabiz();setInterval(nabiz,6e4);setTimeout(yenile,100);}
  akis();tikT++;if(!akisVar()&&!acik&&tikT%(izin===false?24:pen?2:4)===0)cek().catch(function(){}); // akış yoksa okuyarak sürer
},2500);
})();
