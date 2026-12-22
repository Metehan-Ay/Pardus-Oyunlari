/* Tahtalar arası bağlantı: ortak kişi listeleri ve sınıf kapışması. Firebase Realtime Database'e düz istek atar.
   Skor önce tahtaya yazılır, internet gelince gönderilir; oyun hiçbir zaman bağlantıyı beklemez.
   Adres ve okul kodu yalnız USB'deki okul-kodu.js dosyasında durur, GitHub'a konmaz. O dosya yoksa paket tek tahta gibi çalışır. */
(function(){
var M=Math,DK=6e4,EN=10,HF=6048e5;
function al(k,v){var s=O.oku('ag.'+k);if(s===null)return v;try{return JSON.parse(s);}catch(e){return v;}}
function koy(k,v){O.yaz('ag.'+k,JSON.stringify(v));}
var OK=window.PARDUS_OKUL;if(OK&&OK.adres&&OK.kod)koy('okul',OK);else OK=al('okul',null);
var var_=!!(OK&&OK.adres&&OK.kod&&window.fetch),SN=al('sinif',null);
var sira=al('sira',[]),LI=al('liste',{}),SI=al('siniflar',{}),HA=al('haftalar',{}),OY=al('oyunlar',{}),oku=al('okundu',0),fark=al('saat',null),haber=[],dinle=[],mesgul=false,bekle=0,hata=false,gonT=0,gonV='';
if(!Array.isArray(sira))sira=[];
// Bir kerelik düzeltme: 11-E tahtasında yanlışlıkla 9-E seçilmişti. İlerleme aynen kalır, sonradan 9-E seçen gerçek bir tahtaya dokunmaz.
if(!al('duzelt1',0)){
  if(SN==='9-E'){SN='11-E';koy('sinif',SN);sira.forEach(function(q){if(q.v&&q.v.s==='9-E')q.v.s=SN;});koy('sira',sira);delete SI['9-E'];koy('siniflar',SI);}
  koy('duzelt1',1);
}

/* ---- İstek ---- */
function iste(yol,veri,ek){
  var k=window.AbortController?new AbortController():null,z=setTimeout(function(){if(k)k.abort();},12000);
  return fetch(OK.adres.replace(/\/$/,'')+'/okul/'+OK.kod+'/'+yol+'.json'+(ek||''),{method:veri===undefined?'GET':'PUT',body:veri===undefined?undefined:JSON.stringify(veri),cache:'no-store',signal:k?k.signal:undefined})
    .then(function(r){return r.text().then(function(m){clearTimeout(z);var v;try{v=JSON.parse(m);}catch(e){throw{kod:0};}if(!r.ok)throw{kod:r.status};return v;});},function(){clearTimeout(z);throw{kod:0};}); // okul filtresinin sayfası JSON değildir
}
function ad(k){return k.replace(/\./g,'_');}
function simdi(){return Date.now()+(fark||0);}
function haftaNo(){return fark===null?null:M.floor((simdi()+108e5-3456e5)/HF);} // pazartesi 00.00, Türkiye saati

/* ---- Kişi listeleri ---- */
function diz(l,y){ // aynı kişinin yalnız en iyisi kalır
  var v={};return l.sort(function(p,q){return (y?p.p-q.p:q.p-p.p)||p.t-q.t;}).filter(function(r){var n=r.a+'|'+r.s;if(v[n])return false;v[n]=1;return true;}).slice(0,EN);
}
function liste(k){
  var b=LI[ad(k)]||[],n=sira.filter(function(q){return q.k===k;}).map(function(q){return{a:q.v.a,p:q.v.p,s:q.v.s,t:q.t,y:q.v.y};}),l=b.concat(n);
  return n.length?diz(l,l.some(function(r){return r.y;})):b;
}
function skor(k,isim,puan,kucuk){
  var v={a:isim,p:puan,s:SN};if(kucuk)v.y=1;
  sira.push({k:k,id:Date.now().toString(36)+M.floor(M.random()*2176782336).toString(36),t:simdi(),v:v,n:0});koy('sira',sira);esitle(true);
}

/* ---- Sınıfın ilerlemesi ---- */
// Fırının büyümesi katlanarak gider; toplam, "ortalama bir fırın bu kadara kaçıncı günde ulaşır" sorusuna çevrilir. Haftalık puan bu yüzden önde başlayana yaramaz.
var EG=[[0,0],[0.3,8.8],[1,13.37],[2,14.25],[3,14.67],[7,15.15],[14,16.13],[21,18.89],[28,20.83],[38,23.15],[50,24.55],[64,31.83],[78,36.07],[92,40.17],[106,45.99],[120,51.56],[134,56.94],[148,61.08],[160,62.36]];
function gun(n){var g=n>1?M.log(n)/M.LN10:0,i=1;while(i<EG.length-1&&EG[i][1]<g)i++;var a=EG[i-1],b=EG[i];return a[0]+(g-a[1])/(b[1]-a[1])*(b[0]-a[0]);}
function olc(){
  var s=null,y=null,yl=0,d=0;try{s=JSON.parse(O.oku('simit'));}catch(e){}try{y=JSON.parse(O.oku('savunma.yildiz'));}catch(e){}
  for(var n in y||{})if(Array.isArray(y[n]))y[n].forEach(function(v){yl+=+v||0;});
  for(var i=0;i<8;i++){var r=O.rekorlar('savunma.s'+i)[0];d+=r?r.p:0;}
  var o=s&&+(s.omur===undefined?s.top:s.omur)||0;function n(v){v=+v;return isFinite(v)&&v>0?v:0;}
  return{sim:isFinite(o)?o:0,kul:yl,dal:d,k:{muh:n(s&&s.muh),alt:n(s&&s.altin),ziy:n(s&&s.olay&&s.olay.n),dok:n(s&&s.dok),dlg:n(O.oku('savunma.dalga'))}};
}
/* Haftalık puan: herkes pazartesi sıfırdan başlar. Fırının büyüklüğü değil o haftaki büyümesi ve emeği sayılır; her kalemin payı sınırlı
   olduğu için çok önde ya da çok geride olmak sonucu belirlemez. YENI: bu sayımın başladığı hafta */
var YENI=2973;
function puanla(o,h){
  var k=o.k,b=h.k||k,g=M.max(0,gun(o.sim)-gun(h.sim)),y=M.max(0,o.kul-h.kul);function f(a){return M.max(0,k[a]-(b[a]||0));}
  if(h.no<YENI)return{sim:M.round(g*10),kul:y,l:null};
  var l=[['Büyüme',M.round(100*g/(g+7))],['Sipariş mührü',M.min(60,f('muh')*12)],['Altın simit',M.min(40,M.floor(f('alt')/4))],['Dokunuş',M.min(40,M.floor(f('dok')/150))],['Ziyaretçi',M.min(30,f('ziy')*3)]];
  return{sim:l.reduce(function(a,q){return a+q[1];},0),kul:y*10+f('dlg'),l:l};
}
function ilerle(){ // [genel, haftalık]
  var o=olc(),b=al('bas',null),no=haftaNo(),h=al('hafta',null);if(!b){b=o;koy('bas',b);}
  if(no!==null&&(!h||h.no!==no)){h={no:no,sim:o.sim,kul:o.kul,k:o.k};koy('hafta',h);}
  return[{sim:M.max(0,o.sim-b.sim),kul:M.max(0,o.kul-b.kul),dal:M.max(0,o.dal-b.dal)},h?puanla(o,h):null];
}
function yerlestir(v,kim){SI[SN]=v[0];if(v[1]){var h=HA[haftaNo()]=HA[haftaNo()]||{};h[SN]={sim:v[1].sim,kul:v[1].kul};}}

/* ---- Eşitleme ---- */
function kuyruk(){ // sıradakileri birer birer gönderir
  if(!sira.length)return Promise.resolve();var q=sira[0],yol='skor/'+ad(q.k)+'/'+q.id;
  function cik(){sira=sira.filter(function(r){return r!==q;});LI[ad(q.k)]=diz((LI[ad(q.k)]||[]).concat([{a:q.v.a,p:q.v.p,s:q.v.s,t:q.t,y:q.v.y}]),q.v.y);koy('liste',LI);koy('sira',sira);return kuyruk();}
  return iste(yol,{a:q.v.a,p:q.v.p,s:q.v.s,y:q.v.y||0,t:{'.sv':'timestamp'}}).then(cik,function(e){
    if(!e.kod||e.kod>=500||e.kod===429)throw e;
    // Reddedildi: ya daha önce ulaştı (kayıt değiştirilemez) ya da geçersiz
    return iste(yol).then(function(v){if(v)return cik();if(++q.n>4)sira.shift();else sira.push(sira.shift());koy('sira',sira);throw{kod:1};});
  });
}
function yukle(){ // kendi sınıfının durumu; cevaptaki zaman sunucu saatini verir
  var v=ilerle(),m=JSON.stringify(v);if(fark!==null&&m===gonV&&Date.now()-gonT<15*DK)return Promise.resolve();
  return iste('sinif/'+SN,{sim:v[0].sim,kul:v[0].kul,dal:v[0].dal,t:{'.sv':'timestamp'}}).then(function(c){
    if(c&&typeof c.t==='number'){fark=c.t-Date.now();koy('saat',fark);}v=ilerle();gonV=JSON.stringify(v);gonT=Date.now();
    if(v[1]&&haftaNo()!==null)return iste('hafta/'+haftaNo()+'/'+SN,{sim:v[1].sim,kul:v[1].kul});
  });
}
function cek(){
  var no=haftaNo();
  return Promise.all([iste('skor'),iste('sinif'),no===null?null:iste('hafta')]).then(function(r){
    var y={},k;OY={};for(k in r[0]||{}){var l=[],i;for(i in r[0][k]){var q=r[0][k][i];if(q&&typeof q.a==='string'&&isFinite(q.p))l.push({a:q.a.replace(/[^A-ZÇĞİÖŞÜ ]/g,'').slice(0,10),p:+q.p,s:temiz(q.s),t:+q.t||0,y:q.y?1:0});}oyunPuan(k,l,no);if(l.length)y[k]=diz(l,l.some(function(q){return q.y;}));}
    var es=HA[no]||{};LI=y;SI=siniflar(r[1]);HA={};for(k in r[2]||{})HA[k]=siniflar(r[2][k]);
    gecis(es,HA[no]||{});oku=Date.now();koy('liste',LI);koy('siniflar',SI);koy('haftalar',HA);koy('oyunlar',OY);koy('okundu',oku);
  });
}
// Bütün oyunların kapışması: her oyun ve zorlukta haftanın en iyi sınıfı 3, ikincisi 2, üçüncüsü 1 puan alır. 'g' bütün zamanlardır
function oyunPuan(k,l,no){
  var ky=l.some(function(q){return q.y;});
  function say(h,d){var b={},s=[];d.forEach(function(q){if(q.s&&(b[q.s]===undefined||(ky?q.p<b[q.s]:q.p>b[q.s])))b[q.s]=q.p;});for(var a in b)s.push(a);
    s.sort(function(p,q){return ky?b[p]-b[q]:b[q]-b[p];}).slice(0,3).forEach(function(a){var i=0;s.forEach(function(z){if(ky?b[z]<b[a]:b[z]>b[a])i++;});var t=OY[h]=OY[h]||{};t[a]=(t[a]||0)+M.max(0,3-i);});}
  say('g',l);if(no!==null)[no,no-1].forEach(function(h){say(h,l.filter(function(q){return hafta(q.t)===h;}));});
}
function hafta(t){return M.floor((t+108e5-3456e5)/HF);}
function kazanan(h,a){var b=null,v=a==='oyn'?OY[h]:HA[h];for(var s in v||{}){var p=a==='oyn'?v[s]:v[s][a],e=b&&(a==='oyn'?v[b]:v[b][a]);if(p>0&&(!b||p>e))b=s;}return b;}
// Biten haftalarda kaç kez birinci oldu
function kupa(s,a){var n=0,no=haftaNo();if(a!=='oyn')for(var h in HA)if(+h<no&&kazanan(h,a)===s)n++;return n;}
function kalan(){var no=haftaNo();if(no===null)return '';var ms=(no+1)*HF-108e5+3456e5-simdi(),sa=M.max(1,M.ceil(ms/36e5));return sa>=48?M.floor(sa/24)+' gün':sa>=24?'1 gün '+(sa%24?sa%24+' saat':''):sa+' saat';}
function temiz(s){return String(s||'').replace(/[^0-9A-Z-]/g,'').slice(0,5);}
function siniflar(v){var y={};for(var k in v||{})if(temiz(k)===k&&v[k])y[k]={sim:+v[k].sim||0,kul:+v[k].kul||0,dal:+v[k].dal||0,t:+v[k].t||0};
  var e=y['9-E'];if(e&&SN!=='9-E'&&!e.sim&&!e.kul&&!e.dal)delete y['9-E'];return y;} // yanlış seçimden kalan boş satır görünmez
function gecis(e,y){ // sıralamada bizi geçen ya da geçtiğimiz sınıf Simit Fırını'nın haber bandına düşer
  var b=e[SN],c=y[SN];if(!b||!c)return;
  for(var k in y)if(k!==SN&&e[k]){
    if(e[k].sim<b.sim&&y[k].sim>c.sim)haber.push(k+' bu hafta bizi geçti! Hamur teknesinde sessizlik var.');
    else if(e[k].sim>b.sim&&y[k].sim<c.sim)haber.push(k+' sınıfını bu hafta geçtik! Tezgâhta alkış koptu.');
    if(e[k].kul<b.kul&&y[k].kul>c.kul)haber.push('Kule Savunma’da '+k+' bizi geçti, haberi kale burcundan geldi.');
  }
  haber=haber.slice(-3);
}
function esitle(hemen){
  if(!var_||!SN||mesgul||(!hemen&&Date.now()<bekle))return Promise.resolve(false);mesgul=true;var ne=oku;
  return kuyruk().then(yukle).then(function(){if(hemen||Date.now()-oku>10*DK)return cek();}).then(function(){
    mesgul=false;hata=false;bekle=0;esitle.n=0;if(oku!==ne)bildir();return true;
  },function(){mesgul=false;hata=true;esitle.n=M.min(5,(esitle.n||0)+1);bekle=Date.now()+DK*esitle.n;bildir();return false;});
}
function bildir(){dinle=dinle.filter(function(f){return f()!==false;});}

/* ---- Sınıf seçimi: tahta başına bir kez ---- */
var acikSec=false,atlandi=false; // atlanırsa bu açılışta bir daha sorulmaz, oyunlar sınıfsız açılır
function sinifSor(){
  if(!var_||SN||acikSec||atlandi||O.acikOyun||document.querySelector('.perde'))return;acikSec=true;
  iste('sinif').then(function(v){ // bağlantı yoksa sorulmaz, oyunlar yine açılır
    if(O.acikOyun||document.querySelector('.perde')){acikSec=false;return;}
    var dolu=siniflar(v),sec=['',''],acik=-1,p=O.el('perde',document.getElementById('sahne')),k=O.el('sonuc sinifsec',p);
    var AD=['Sınıf seç','Şube seç'],LS=[['9','10','11','12'],'ABCDEFGHIJKLMNOPRSTUVYZ'.split('')],OKU='<svg viewBox="0 0 100 100"><path d="M18 34l32 32 32-32" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    function dug(a,m,fn,s){var e=O.el('dugme '+(s||''),a,m);O.dokun(e,function(){O.ses('tik');fn();});return e;}
    function bir(){
      k.innerHTML='<h2>Bu tahta hangi sınıfın?</h2><p>Bir kez sorulur, sonra değişmez.</p>';acik=-1;
      var s=O.el('acilirlar',k),al2=O.el('',k),kutu=LS.map(function(l,n){
        var a=O.el('acilir',s),b=O.el('acilir-bas',a),g=O.el('acilir-liste',a),y0=0,s0=0,k0=false,hed=null;
        l.forEach(function(x){O.el('acilir-oge',g,x).v=x;});
        O.dokun(b,function(){O.ses('tik');acik=acik===n?-1:n;goster();});
        O.surukle(g,function(t,X,Y){ // parmakla kayar; kaymadan bırakılan satır seçilir
          if(t===0){y0=Y;s0=g.scrollTop;k0=false;hed=null;[].forEach.call(g.children,function(e){var r=e.getBoundingClientRect();if(Y>=r.top&&Y<r.bottom&&X<r.right)hed=e;});return;}
          if(M.abs(Y-y0)>12)k0=true;if(k0)g.scrollTop=s0+y0-Y;
          if(t===2&&!k0&&hed){sec[n]=hed.v;O.ses('tik');acik=-1;goster();}
        });
        return{a:a,b:b,g:g};
      }),at=dug(al2,'Şimdilik atla',function(){atlandi=true;acikSec=false;p.remove();}),de=dug(al2,'Devam',function(){if(sec[0]&&sec[1])iki(sec.join('-'));},'ana');
      function goster(){
        kutu.forEach(function(q,n){q.a.className='acilir'+(acik===n?' acik':'')+(sec[n]?' secilmis':'');q.b.innerHTML='<span>'+(sec[n]||AD[n])+'</span>'+OKU;[].forEach.call(q.g.children,function(e){e.className='acilir-oge'+(e.v===sec[n]?' secili':'');});});
        de.style.opacity=sec[0]&&sec[1]?1:.35;
      }
      goster();
    }
    function iki(s){
      k.innerHTML='<h2>Bu tahta '+s+'</h2><p>'+(dolu[s]?'<b style="color:#ff9a86">'+s+' başka bir tahtada seçilmiş.</b><br>İki tahta aynı sınıfı kullanırsa ilerlemeleri karışır.':'Doğru mu? Sonra değiştirilemez.')+'</p>';var d=O.el('',k);
      dug(d,'Geri',bir);dug(d,dolu[s]?'Yine de '+s:'Evet, '+s,function(){SN=s;koy('sinif',s);koy('bas',olc());p.remove();acikSec=false;O.ses('iyi');O.menu();esitle(true);},'ana');
    }
    bir();
  },function(){acikSec=false;});
}

/* ---- Kapışma penceresi ---- */
var SEK='sim',ZAM='hafta',KUPA='<svg class="kupacik" viewBox="0 0 24 24"><path d="M6 5H2.500c0 4 1.500 6 4.500 6.500M18 5h3.500c0 4-1.500 6-4.500 6.500" fill="none" stroke="#c98a1c" stroke-width="2"/><path d="M6 3h12v6c0 4-2.500 6.500-6 6.500S6 13 6 9z" fill="#ffc83a"/><path d="M11 15h2v3h-2z" fill="#c98a1c"/><path d="M7 18h10v3H7z" fill="#c98a1c"/></svg>';
function pencere(){
  var p=O.el('perde',document.getElementById('sahne')),k=O.el('sonuc kapis',p),u=O.el('kapis-ust',k),g=O.el('kapis-govde',k),d=O.el('',k),dg=[];
  function sec(a,m,fn,su){var e=O.el('dugme',a,m);O.dokun(e,function(){O.ses('tik');fn();ciz();});dg.push([e,su]);}
  var s1=O.el('',u),s2=O.el('',u);
  sec(s1,'Simit Fırını',function(){SEK='sim';},function(){return SEK==='sim';});sec(s1,'Kule Savunma',function(){SEK='kul';},function(){return SEK==='kul';});sec(s1,'Bütün oyunlar',function(){SEK='oyn';},function(){return SEK==='oyn';});
  sec(s2,'Bu hafta',function(){ZAM='hafta';},function(){return ZAM==='hafta';});sec(s2,'Genel',function(){ZAM='genel';},function(){return ZAM==='genel';});
  function ciz(){
    if(!document.body.contains(p))return false;
    dg.forEach(function(q){q[0].className='dugme'+(q[1]()?' secili':'');});var il=ilerle();yerlestir(il);
    var no=haftaNo(),h=ZAM==='hafta',v=h?HA[no]||{}:SI,l=[],en=0,a,gc=h&&no!==null?kazanan(no-1,SEK):null,oy=OY[h?no:'g']||{};
    for(a in SI)l.push({s:a,d:SEK==='oyn'?oy[a]||0:v[a]?v[a][SEK]:0,e:v[a]?v[a].dal||0:0});
    l.sort(function(x,y){return y.d-x.d||(SEK==='kul'?y.e-x.e:0)||(x.s<y.s?-1:1);});
    function boy(n){return SEK==='sim'&&!h?gun(n):n;}l.forEach(function(q){en=M.max(en,boy(q.d));});
    function yazi(q){return SEK==='kul'&&!h?q.d+' <small>yıldız</small>':h||SEK==='oyn'?q.d+' <small>puan</small>':O.simitYz(q.d)+' <small>simit</small>';}
    g.innerHTML='<div class="gecen">'+(h?'<span>'+(gc?'Geçen haftanın birincisi: <b>'+gc+'</b>':'Pazartesi herkes sıfırdan başlar')+'</span><i>'+kalan()+' kaldı</i>':SEK==='oyn'?'Her oyunda en iyi sınıflar puan alır':(SEK==='sim'?'Yarış başladığından beri pişen simit':'Yarış başladığından beri kazanılan yıldız'))+'</div>'+
      '<ol class="kapisma'+(l.length>6?' sik':'')+'">'+l.map(function(q,i){return '<li class="l'+(q.d?i:9)+(q.s===SN?' biz':'')+'">'+(q.d?O.madalya(i):'<b>–</b>')+'<span>'+q.s+(q.s===SN?'<small>biz</small>':'')+(function(n){return n?'<small class="kupalar">'+KUPA+n+'</small>':'';})(kupa(q.s,SEK))+'</span><u><em style="width:'+(en?M.max(q.d?3:0,boy(q.d)/en*100):0)+'%"></em></u><i>'+yazi(q)+'</i></li>';}).join('')+'</ol>'+
      (h&&SEK==='sim'&&il[1]&&il[1].l?'<div class="kalem">'+il[1].l.map(function(q){return '<span>'+q[0]+'<b>'+q[1]+'</b></span>';}).join('')+'</div>':'')+'<div class="bagli">'+durumYaz()+'</div>';
  }
  O.dokun(O.el('dugme ana',d,'Kapat'),function(){O.ses('tik');p.remove();});
  ciz();dinle.push(ciz);esitle(true);
}
function durumYaz(){
  if(!oku)return hata?'Bağlantı yok, gelince burası dolar.':'Bağlanıyor…';var t=new Date(oku),b=new Date(),s=('0'+t.getHours()).slice(-2)+'.'+('0'+t.getMinutes()).slice(-2);
  return (hata?'Bağlantı yok. ':'')+'Son güncelleme '+(t.toDateString()===b.toDateString()?s:t.getDate()+'.'+(t.getMonth()+1)+' '+s);
}

// Adlar artık bütün sınıflarda görünür
var KOTU=/^(AMK|AQ|MK|SIK|SİK|PİÇ|PIC|GÖT|GOT|OÇ|MAL|İBNE|IBNE|MEME|TAŞAK|TASAK|GAVAT)$|OROSPU|OROSBU|S[İI]KT|S[İI]KER|S[İI]KE[RY]|S[İI]K[İI][ŞSMYN]|YARRA|YARAK|AMINA|AMCIK|ANANI|ANANIN|KAHPE|P[İI]ÇK|P[İI]Ç[İIL]|PEZEVENK|[İI]BNE|GÖTVER|KALTAK|ŞEREFS|SEREFS|PORNO|H[İI]TLER/;
O.kotuAd=function(a){return KOTU.test(a);};

// Menüdeki kart: bu haftanın üç kapışmasında sıralama
function ozet(){
  yerlestir(ilerle());var no=haftaNo();return{kalan:kalan(),l:[['sim','Simit Fırını'],['kul','Kule Savunma'],['oyn','Bütün oyunlar']].map(function(q){
    var s=[];for(var a in SI)s.push([a,q[0]==='oyn'?(OY[no]||{})[a]||0:HA[no]&&HA[no][a]?HA[no][a][q[0]]:0]);
    return{id:q[0],ad:q[1],l:s.sort(function(x,y){return y[1]-x[1]||(x[0]<y[0]?-1:1);})};})};
}
O.ag={ozet:ozet,sekme:function(s){SEK=s;ZAM='hafta';},acik:function(){return var_&&!!SN;},sinif:function(){return SN;},liste:liste,skor:skor,pencere:pencere,durum:durumYaz,esitle:esitle,
  hepsi:function(k){return liste(k);},dinle:function(f){dinle.push(f);},haber:function(){return haber.shift()||null;},
  ic:{olc:olc,gun:gun,haftaNo:haftaNo,sira:function(){return sira;},siniflar:function(){return SI;},haftalar:function(){return HA;}}};
if(var_){setTimeout(function(){sinifSor();esitle();},1500);setInterval(function(){if(!document.hidden){sinifSor();esitle();}},DK);window.addEventListener('online',function(){bekle=0;setTimeout(esitle,1500);});}
O.baslat=function(){var s=null;try{s=sessionStorage.getItem('pardusac');sessionStorage.removeItem('pardusac');}catch(e){}O.menu();if(s)O.oyunlar.forEach(function(o){if(o.id===s)O.ac(o);});};
})();
