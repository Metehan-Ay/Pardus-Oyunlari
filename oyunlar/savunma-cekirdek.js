/* Kule Savunma kuralları: kuleler, düşmanlar, dalgalar ve savaşın hesabı. Çizim burada yoktur; aynı dosya denge ayarında da kullanıldı. */
(function(){
var O=window.O,M=Math,B=60,KW=16,KH=9,AB='abcdefghijklmnopqrstuvwxyz';
/* g hasar, s atış aralığı, m menzil, f fiyat, ac hangi bölümde açılır. gr araştırma grubu: 0 ok, 1 barut, 2 büyü, 3 destek
   dal: 4. seviyede seçilen iki uzmanlık (gk hasar, sk süre, mk menzil katkısı) */
var K=[
  {ad:'Okçu',f:50,m:145,g:8,s:.55,c:'#3d9be0',v:640,gr:0,ac:0,bil:'Hızlı ve dengeli',dal:[{ad:'Seri okçu',bil:'Çok hızlı atar',sk:.5,gk:.68},{ad:'Ateşli ok',bil:'Vurduğunu yakar',gk:.95,yan:.9}]},
  {ad:'Top',f:90,m:135,g:26,s:1.5,c:'#f58a3c',v:360,alan:68,gr:1,ac:0,yer:true,bil:'Alan hasarı, uçanı vuramaz',dal:[{ad:'Havan',bil:'Geniş alan, uzun menzil',alan:105,mk:55,sk:1.15,gk:1.05},{ad:'Şarapnel',bil:'Uçanı da vurur, sersemletir',ucar:true,sers:.35,gk:.95}]},
  {ad:'Buz',f:70,m:132,g:6,s:.8,c:'#58d0e0',v:460,yavas:1.6,gr:2,ac:0,bil:'Düşmanı yavaşlatır',dal:[{ad:'Kar fırtınası',bil:'Alanı birden yavaşlatır',alan:75,gk:1.4},{ad:'Buz mızrağı',bil:'Ağır vurur, dondurur',gk:4,sk:1.35,don:.5}]},
  {ad:'Şimşek',f:120,m:130,g:17.5,s:1,c:'#b48cf2',zincir:4,gr:2,ac:0,bil:'4 düşmana sıçrar',dal:[{ad:'Fırtına',bil:'9 düşmana sıçrar',zincir:9,gk:.9},{ad:'Yıldırım',bil:'Tek hedefe çok ağır',zincir:2,gk:2.3,sk:1.15,sers:.25}]},
  {ad:'Nişancı',f:140,m:270,g:68,s:2.1,c:'#e8503f',v:1500,delici:true,gr:0,ac:0,bil:'Çok uzak, zırh deler',dal:[{ad:'Keskin göz',bil:'Üçte bir vuruş 3 kat',krit:.34,gk:.95},{ad:'Çift namlu',bil:'İki kat hızlı atar',sk:.52,gk:.85}]},
  {ad:'Zehir',f:80,m:132,g:9.5,s:.7,c:'#8bc34a',v:420,zehir:4,delici:true,gr:2,ac:4,bil:'Zamanla eritir, zırh dinlemez',dal:[{ad:'Veba',bil:'Ölenden çevreye bulaşır',bulas:true,gk:1.05},{ad:'Asit',bil:'Zırhı eritir, hasarı artırır',asit:true,gk:.95}]},
  {ad:'Alev',f:110,m:100,g:3.5,s:.12,c:'#ff6b35',alev:.5,gr:1,ac:6,bil:'Yakına ateş püskürtür',dal:[{ad:'Ejder soluğu',bil:'Alevi daha uzağa gider',mk:42,gk:.95},{ad:'Lav ocağı',bil:'Yakar, yanan yanmaya devam eder',yan:1.1,gk:1}]},
  {ad:'Sancak',f:100,m:112,g:0,s:9,c:'#f2c94c',destek:[.18,.1],gr:3,ac:8,bil:'Yanındaki kuleleri güçlendirir',dal:[{ad:'Komutan',bil:'Hasarı %55 artırır',destek:[.55,.22]},{ad:'Savaş davulu',bil:'Hızı %45 artırır',destek:[.28,.45]}]},
  {ad:'Işın',f:160,m:155,g:18,s:.1,c:'#ffe066',isin:4,delici:true,gr:2,ac:10,bil:'Aynı hedefe giderek güçlenir',dal:[{ad:'Prizma',bil:'Üç hedefe birden',hedef:3,gk:.75},{ad:'Güneş',bil:'Isındıkça 8 kat güçlenir',isin:8,gk:1}]},
  {ad:'Altın ocağı',f:120,m:90,g:0,s:9,c:'#ffb41f',altin:24,gr:3,ac:12,en:3,bil:'Her dalga altın verir',dal:[{ad:'Hazine',bil:'Çok daha fazla altın',altin:1.5},{ad:'Haraç',bil:'Yakında ölen iki kat altın verir',harac:true}]}];
var GU=[0,1,1.9,3.3,5.2],FI=[0,.9,1.5,2.4];
/* p can, v hız, o altın, r yarıçap, z zırh oranı, e dalga bütçesindeki ağırlığı, ac açıldığı bölüm */
var D=[
  {ad:'Goblin',p:26,v:58,o:6,r:15,e:1,ac:0,bil:'Sıradan asker.'},
  {ad:'Kurt',p:19,v:98,o:5,r:13,e:.85,ac:0,bil:'Çok hızlı koşar.'},
  {ad:'Zırhlı',p:48,v:46,o:11,r:17,z:.5,e:1.9,ac:3,bil:'Zırhı hasarı azaltır; nişancı, zehir ve ışın deler.'},
  {ad:'Dev',p:290,v:38,o:45,r:30,z:.1,e:8,ac:4,can:4,bil:'Çok dayanıklı, geçerse 4 can götürür.'},
  {ad:'Yarasa',p:24,v:76,o:7,r:14,uc:true,e:1.1,ac:2,bil:'Uçar; top vuramaz.'},
  {ad:'Şaman',p:62,v:48,o:15,r:16,e:2.6,ac:14,bil:'Çevresindekileri iyileştirir.'},
  {ad:'Muhafız',p:42,v:52,o:13,r:17,kal:.8,e:2.3,ac:8,bil:'Büyülü kalkanı yenilenir; şimşek iki kat kırar.'},
  {ad:'Balçık',p:70,v:42,o:8,r:20,e:2.7,ac:11,bol:8,bil:'Ölünce ikiye bölünür.'},
  {ad:'Küçük balçık',p:22,v:64,o:3,r:11,e:.8,ac:999,bil:'Balçıktan kopan parça.'},
  {ad:'Golem',p:1150,v:30,o:150,r:36,z:.4,e:26,ac:999,boss:1,can:10,bil:'Yumruğuyla çevresindeki kuleleri sersemletir.'},
  {ad:'Ejderha',p:820,v:40,o:170,r:38,uc:true,e:24,ac:999,boss:1,can:10,bil:'Uçar, kükreyince çevresindekiler hızlanır.'}];
var DUNYA=['Çayır','Çöl','Sahil','Kış','Karanlık orman','Harabeler','Kristal mağara','Yanardağ'];
/* Yıldızla alınan kalıcı geliştirmeler */
var ARG=[{ad:'Ok ustalığı',bil:'Okçu ve nişancı hasarı +%6'},{ad:'Barut',bil:'Top ve alev hasarı +%6'},{ad:'Büyü',bil:'Buz, şimşek, zehir, ışın +%6'},{ad:'Gözcü',bil:'Bütün menziller +%3'},{ad:'Hazır kasa',bil:'Başlangıç altını +20'},{ad:'Sağlam sur',bil:'Kale canı +2'},{ad:'Büyücü',bil:'Büyüler %8 çabuk dolar'},{ad:'Ganimet',bil:'Düşman altını +%4'}],ARGF=[2,3,4,6,8];
var BUYU=[{ad:'Meteor',sn:38},{ad:'Don',sn:52},{ad:'Coşku',sn:60}];

function coz(s){var l=[];for(var i=0;i<s.length;i+=2)l.push([AB.indexOf(s[i])-1,AB.indexOf(s[i+1])-1]);return l;}
function rasgele(t){t=(t*7919+104729)&0x7fffffff;return function(){t=(t*1103515245+12345)&0x7fffffff;return t/0x7fffffff;};}
function bolum(n){
  var p=O.savHarita[n].split('|'),b={no:n,dunya:M.floor(n/15),ic:n%15,yol:p[0].split(',').map(coz),engel:coz(p[1]),tepe:coz(p[2]),dolu:{}};
  b.yollar=b.yol.map(function(Y){
    var UZ=[0];for(var i=1;i<Y.length;i++){var p=Y[i-1],q=Y[i],m=M.abs(q[0]-p[0])+M.abs(q[1]-p[1]);for(var j=0;j<=m;j++)b.dolu[(p[0]+(q[0]-p[0])*j/m)+','+(p[1]+(q[1]-p[1])*j/m)]=1;UZ.push(UZ[i-1]+m*B);}
    return{n:Y,uz:UZ,boy:UZ[UZ.length-1]};});
  var y=b.yol[0];b.kale=y[y.length-1];b.dolu[b.kale[0]+','+(b.kale[1]-1)]=2;b.engel.forEach(function(q){b.dolu[q[0]+','+q[1]]=3;});b.tep={};b.tepe.forEach(function(q){b.tep[q[0]+','+q[1]]=1;});
  b.son=8+M.min(8,M.floor(n/13))+(b.ic===14?2:0);b.boss=b.ic===14?(b.dunya%2?10:9):-1;
  return b;
}
function konum(Y,u){var i=1;while(i<Y.n.length-1&&u>Y.uz[i])i++;var o=(u-Y.uz[i-1])/(Y.uz[i]-Y.uz[i-1]),p=Y.n[i-1],q=Y.n[i];return{x:(p[0]+(q[0]-p[0])*o+.5)*B,y:(p[1]+(q[1]-p[1])*o+.5)*B,s:q[0]<p[0]};}
/* w. dalganın grupları: [{t,n,ar}] . Aynı bölümün dalgaları hep aynıdır, oyuncu plan yapabilir. */
function dalgaUret(b,w){
  var r=rasgele(b.no*64+w+11),n=b.no,but=7+w*1.55+M.min(9,n*.075),l=[],son=w===b.son;
  function ekle(t,pay){var d=D[t];l.push({t:t,n:M.max(1,M.round(pay/d.e)),ar:t===1?.45:t===3?2.2:t===7?1.1:t===8?.4:.72});}
  var ay=D.map(function(d,i){return i;}).filter(function(i){return D[i].ac<=n&&i!==3&&(w>1||i<2);});
  if(son&&b.boss>=0){ekle(0,but*.35);l.push({t:b.boss,n:1+(n>89?1:0),ar:9});ekle(ay[M.floor(r()*ay.length)],but*.45);return l;}
  // yeni açılan düşman o bölümde mutlaka görünür
  var yeni=ay.filter(function(i){return n-D[i].ac<2&&i>1;}),t1=w%3===2&&yeni.length?yeni[M.floor(r()*yeni.length)]:ay[M.floor(r()*ay.length)],t2=ay[M.floor(r()*ay.length)];
  if(t1===5)t1=0;ekle(t1,but*.58);ekle(t2===t1?0:t2,but*(t2===5?.25:.42));
  if(n>13&&w>3&&r()<.3)ekle(5,2.6+w*.12);
  if(D[3].ac<=n&&(w%5===0||son))ekle(3,8*(1+M.floor(w/8)+(n>60?1:0)));
  if(n>44&&w===M.ceil(b.son/2)&&b.ic>9)l.push({t:b.dunya%2?10:9,n:1,ar:3});
  return l;
}
function sonsuzDalga(b,w){var x={no:b.no,son:1e9,boss:-1,ic:0,dunya:b.dunya},l=dalgaUret(x,M.min(w,22));if(w%8===0)l.push({t:w%16?9:10,n:1+M.floor(w/24),ar:6});return l;}

function kur(n,z,arg,sonsuz,olay){
  var b=bolum(n),S={b:b,z:z,arg:arg||[],dalga:0,ara:20,kule:[],dus:[],mer:[],cik:[],saat:0,bitti:0,soguk:[0,0,0],cosku:0,olen:0,sonsuz:!!sonsuz,don:0,isaret:[]};
  function A(i){return S.arg[i]||0;}
  S.SON=sonsuz?1e9:b.son;S.canM=S.can=[20,18,15][z]+A(5)*2;S.alt=230+A(4)*20+M.round(M.min(120,n*1.6)/5)*5;
  var zk=(sonsuz?1:(O.savZor&&O.savZor[n]||1))*[.77,1.02,1.2][z];
  function hpk(w){return zk*(1+w*.2+w*w*.018)*(sonsuz&&w>20?M.pow(1.13,w-20):1);}
  S.hpk=hpk;S.dalgaBak=function(w){return sonsuz?sonsuzDalga(b,w):dalgaUret(b,w);};
  S.fiyat=function(k){return M.round(K[k.t].f*FI[k.s]/5)*5;};
  /* Kulenin o anki özellikleri: seviye, uzmanlık, araştırma, tepe ve sancak etkisi */
  S.hesapla=function(){
    S.kule.forEach(function(k){
      var T=K[k.t],d=k.s>3?T.dal[k.b]:{},o=k.o={},i;for(i in T)o[i]=T[i];for(i in d)if(i!=='ad'&&i!=='bil'&&i!=='altin')o[i]=d[i];
      var gr=T.gr<3?A(T.gr):0;o.g=T.g*GU[k.s]*(d.gk||1)*(1+gr*.06);o.s=T.s*(d.sk||1);o.m=(T.m+(k.s-1)*(T.alev?6:12)+(d.mk||0))*(1+A(3)*.03)*(b.tep[k.c+','+k.r]?1.2:1);
      if(T.zehir)o.zehir=T.zehir+(k.s-1)*.5;if(T.yavas)o.yavas=T.yavas+(k.s-1)*.25;if(T.zincir&&!d.zincir)o.zincir=T.zincir+k.s-1;
      if(T.destek&&!d.destek)o.destek=[T.destek[0]+(k.s-1)*.07,T.destek[1]+(k.s-1)*.04];
      if(T.altin)o.altin=M.round(T.altin*[0,1,1.8,2.9,3.6][k.s]*(d.altin||1));if(d.ad)o.ad=d.ad;
      k.gb=k.hb=0;});
    S.kule.forEach(function(k){if(!k.o.destek)return;S.kule.forEach(function(q){if(q!==k&&M.hypot(q.x-k.x,q.y-k.y)<=k.o.m){q.gb=M.max(q.gb,k.o.destek[0]);q.hb=M.max(q.hb,k.o.destek[1]);}});});
  };
  S.bosMu=function(c,r){return c>=0&&r>=0&&c<KW&&r<KH&&!b.dolu[c+','+r]&&!S.kule.some(function(k){return k.c===c&&k.r===r;});};
  S.doldu=function(t){return K[t].en&&S.kule.filter(function(k){return k.t===t;}).length>=K[t].en;};
  S.koy=function(t,c,r){if(!S.bosMu(c,r)||S.alt<K[t].f||S.doldu(t))return null;S.alt-=K[t].f;var k={c:c,r:r,x:(c+.5)*B,y:(r+.5)*B,t:t,s:1,b:0,bek:0,aci:-.6,tep:0,ver:K[t].f,hed:0,top:0,sers:0,isi:0,dog:.25};S.kule.push(k);S.kule.sort(function(p,q){return p.y-q.y;});S.hesapla();return k;};
  S.guclendir=function(k,d){var f=S.fiyat(k);if(k.s>3||S.alt<f)return false;S.alt-=f;k.ver+=f;k.s++;if(k.s>3)k.b=d||0;S.hesapla();return true;};
  S.sat=function(k){S.alt+=M.floor(k.ver*.7);S.kule.splice(S.kule.indexOf(k),1);S.hesapla();};
  // Yarım kalan savaş: son dalganın başındaki durum saklanır ve oradan sürdürülür
  S.sakla=function(){return{d:S.dalga-1,a:S.alt0,c:S.can,o:S.olen,s:S.soguk.map(function(v){return M.max(0,v);}),k:S.kule.map(function(k){return[k.t,k.c,k.r,k.s,k.b,k.ver,k.hed,M.round(k.top)];})};};
  S.yukle=function(v){v.k.forEach(function(q){S.alt=1e9;var k=S.koy(q[0],q[1],q[2]);if(k){k.s=q[3];k.b=q[4];k.ver=q[5];k.hed=q[6];k.top=q[7];}});S.hesapla();S.alt=v.a;S.can=M.min(S.canM,v.c);S.dalga=v.d;S.olen=v.o;S.soguk=v.s;S.ara=1;S.yarim=1;};
  // Bir sonraki seviyenin değerleri
  S.sonraki=function(k){var T=k.o,y;k.s++;S.hesapla();y=k.o;k.s--;S.hesapla();return{once:T,sonra:y};};
  S.baslat=function(){if(S.cik.length||S.dalga>=S.SON)return 0;var p=S.dalga&&!S.yarim?M.floor(S.ara*1.5):0;S.alt+=p;S.erken=p;S.ara=0;return p;};
  function dog(t,y,u,w){var d=D[t],p=d.p*hpk(w),o={t:t,y:y,u:u,w:w,p:p,pm:p,kal:d.kal?p*d.kal:0,kalm:d.kal?p*d.kal:0,kz:9,yav:0,don:0,sers:0,zg:0,zt:0,zk:null,yg:0,yt:0,asit:0,hiz:0,bek:3+t%3,f:M.random()*4,vur:0,ya:d.boss?0:(M.random()-.5)*16,x:-99,Y:-99};S.dus.push(o);return o;}
  function ver(o,g){o.p-=g;}
  function vurul(o,g,k,ek){
    var d=D[o.t],T=k?k.o:ek,z=T.delici||o.asit>0?0:d.z||0;g*=(1-z)*(o.asit>0?1.25:1);if(k)k.top+=M.min(g,M.max(0,o.p));o.vur=.1;o.kz=0;
    if(o.kal>0){o.kal-=g*(T.zincir?2:1);if(o.kal<0){ver(o,-o.kal);o.kal=0;}}else ver(o,g);
    var dr=d.boss?.3:o.t===3?.6:1;
    if(T.yavas)o.yav=M.max(o.yav,T.yavas*(d.boss?.6:1));if(T.don)o.don=M.max(o.don,T.don*dr);if(T.sers)o.sers=M.max(o.sers,T.sers*dr);
    if(T.yan){o.yg=M.max(o.yt>0?o.yg:0,g*(T.alev?3.2:.45)*T.yan);o.yt=2.5;}
  }
  function zehirle(o,g,t,k){if(o.zt<=0||g>=o.zg){o.zg=g;o.zk=k;}o.zt=M.max(o.zt,t);if(k.o&&k.o.asit)o.asit=M.max(o.asit,t);}
  S.buyu=function(i,X,Y){
    if(S.soguk[i]>0||S.bitti)return false;S.soguk[i]=BUYU[i].sn*(1-A(6)*.08);
    if(i===0)for(var j=0;j<6;j++)S.isaret.push({t:.35+j*.16,x:X+(j?M.cos(j*2.4)*46:0),y:Y+(j?M.sin(j*2.4)*34:0)});
    else if(i===1){S.dus.forEach(function(o){o.don=M.max(o.don,D[o.t].boss?1.6:3.6);});S.don=1;}
    else S.cosku=8;
    olay('buyu',{i:i,x:X,y:Y});return true;};
  function olum(o){
    var d=D[o.t],al=d.o*(1+A(7)*.04),ha=S.kule.some(function(k){return k.o.harac&&M.hypot(k.x-o.x,k.y-o.Y)<k.o.m+30;});if(ha)al*=2;al=M.round(al);S.alt+=al;S.olen++;
    if(o.zk&&o.zt>0&&o.zk.o&&o.zk.o.bulas)S.dus.forEach(function(q){if(q!==o&&M.hypot(q.x-o.x,q.Y-o.Y)<85)zehirle(q,o.zg,4,o.zk);});
    if(d.bol)[-12,12].forEach(function(e){var q=dog(d.bol,o.y,M.max(0,o.u+e),o.w);q.x=o.x;q.Y=o.Y;});
    olay('ol',{o:o,al:al});
  }
  S.adim=function(d){
    if(S.bitti)return;S.saat+=d;S.cosku-=d;S.don=M.max(0,S.don-d);var i;for(i=0;i<3;i++)if(S.soguk[i]>0)S.soguk[i]-=d;
    if(!S.cik.length){
      if(S.dalga>=S.SON){if(!S.dus.length){S.bitti=1;olay('bitti',true);return;}}
      else if((S.dalga&&!S.yarim)||S.ara<=0){S.ara-=d;if(!S.dus.length&&S.dalga&&S.ara>5)S.ara=5;
        if(S.ara<=0){S.alt0=S.alt-(S.erken||0);S.erken=S.yarim=0;S.dalga++;S.ara=15;if(S.dalga>1){var gel=12+S.dalga*2;S.kule.forEach(function(k){if(k.o.altin){gel+=k.o.altin;olay('para',{k:k,n:k.o.altin});}});S.alt+=gel;}
          var z0=0,y=0;S.dalgaBak(S.dalga).forEach(function(g){for(var i=0;i<g.n;i++){z0+=g.ar;S.cik.push({b:z0,t:g.t,y:(y++)%b.yollar.length});}z0+=.9;});olay('dalga',S.dalga);}}
    }
    S.cik=S.cik.filter(function(c){c.b-=d;if(c.b>0)return true;dog(c.t,c.y,0,S.dalga);return false;});
    var ol=[];
    S.dus=S.dus.filter(function(o){
      var T=D[o.t],Y=b.yollar[o.y];o.vur-=d;o.yav-=d;o.don-=d;o.sers-=d;o.asit-=d;o.hiz-=d;o.kz+=d;
      if(o.zt>0){o.zt-=d;var zz=o.zg*d*(o.asit>0?1.25:1);o.p-=zz;if(o.zk)o.zk.top+=zz;}if(o.yt>0){o.yt-=d;o.p-=o.yg*d;}
      if(o.kalm&&o.kal<o.kalm&&o.kz>3.5)o.kal=M.min(o.kalm,o.kal+o.kalm*d*.5);
      if(o.p<=0){ol.push(o);return false;}
      var h=o.don>0||o.sers>0?0:T.v*(o.yav>0?(T.boss?.75:.5):1)*(o.hiz>0?1.4:1);o.u+=h*d;o.f+=h*d*.13/(T.r>28?1.6:1);var k=konum(Y,o.u);o.x=k.x;o.Y=k.y+o.ya;o.s=k.s;o.kalan=Y.boy-o.u;
      if(o.t===5||T.boss){o.bek-=d;if(o.bek<=0&&o.u>60&&o.don<=0){
        if(o.t===5){o.bek=2.6;S.dus.forEach(function(q){if(M.hypot(q.x-o.x,q.Y-o.Y)<100&&!D[q.t].boss)q.p=M.min(q.pm,q.p+q.pm*(q.t===3?.04:.1));});olay('sifa',o);}
        else if(o.t===9){o.bek=8;S.kule.forEach(function(q){if(M.hypot(q.x-o.x,q.y-o.Y)<145)q.sers=2.2;});olay('yumruk',o);}
        else{o.bek=8;S.dus.forEach(function(q){if(M.hypot(q.x-o.x,q.Y-o.Y)<190)q.hiz=3;});olay('kukre',o);}}}
      if(o.kalan<=20){var c=T.can||1;S.can-=c;olay('sizdi',{o:o,c:c});return false;}
      return true;});
    ol.forEach(olum);
    if(S.can<=0){S.can=0;S.bitti=2;olay('bitti',false);return;}
    S.kule.forEach(function(k){
      var T=k.o,hz=(1+k.hb)*(S.cosku>0?1.8:1),g=T.g*(1+k.gb);k.tep=M.max(0,k.tep-d*5);k.dog=M.max(0,k.dog-d);k.ates=0;if(k.sers>0){k.sers-=d;k.hedefler=null;k.isi=0;return;}if(T.destek||T.altin)return;
      k.bek-=d*hz;var m=T.m,yer=T.yer&&!T.ucar;
      if(T.isin){
        var l=(k.hedefler||[]).filter(function(o){return o.p>0&&o.kalan>20&&M.hypot(o.x-k.x,o.Y-k.y)<m+12;}),say=T.hedef||1;
        if(!l.length)k.isi=0;while(l.length<say){var y=sec(k,m,false,l);if(!y)break;l.push(y);}k.hedefler=l;if(!l.length)return;
        k.isi=M.min(3,k.isi+d*hz);var gg=g*(1+(T.isin-1)*k.isi/3)*d*hz;l.forEach(function(o){vurul(o,gg,k);});k.ates=1;k.aci=M.atan2(l[0].Y-k.y,l[0].x-k.x);return;
      }
      var h=sec(k,m,yer);if(!h)return;
      var a=M.atan2(h.Y-14-(k.y-30),h.x-k.x),f=M.atan2(M.sin(a-k.aci),M.cos(a-k.aci));k.aci+=f*M.min(1,d*14);
      if(T.alev){k.ates=1;if(k.bek>0)return;k.bek=T.s;S.dus.forEach(function(o){var dx=o.x-k.x,dy=o.Y-k.y;if(M.hypot(dx,dy)<m&&M.abs(M.atan2(M.sin(M.atan2(dy,dx)-a),M.cos(M.atan2(dy,dx)-a)))<T.alev)vurul(o,g,k);});return;}
      if(k.bek>0)return;k.bek=T.s;k.tep=1;
      if(T.zincir){var l=[h];while(l.length<T.zincir){var s=l[l.length-1],y=null,en=105;S.dus.forEach(function(o){if(l.indexOf(o)>=0)return;var u=M.hypot(o.x-s.x,o.Y-s.Y);if(u<en){en=u;y=o;}});if(!y)break;l.push(y);}l.forEach(function(o,i){vurul(o,g*M.pow(.82,i),k);});olay('simsek',{k:k,l:l});return;}
      var kr=T.krit&&M.random()<T.krit;S.mer.push({x:k.x,y:k.y-38,h:h,k:k,T:T,g:kr?g*3:g,kr:kr,a:a,z:0,u0:M.hypot(h.x-k.x,h.Y-k.y)});olay('atis',k);
    });
    S.mer=S.mer.filter(function(m){
      var hy=m.h.Y-14-(D[m.h.t].uc?20:0),dx=m.h.x-m.x,dy=hy-m.y,u=M.hypot(dx,dy),s=m.T.v*d,T=m.T;m.a=M.atan2(dy,dx);m.z=T.yer?M.sin(M.min(1,u/(m.u0||1))*M.PI)*28:0;
      if(u>s+8){m.x+=dx/u*s;m.y+=dy/u*s;return true;}
      (T.alan?S.dus.filter(function(o){return(!T.yer||T.ucar||!D[o.t].uc)&&M.hypot(o.x-m.h.x,o.Y-m.h.Y)<T.alan;}):m.h.p>0?[m.h]:[]).forEach(function(o){if(T.zehir){vurul(o,m.g*.25,m.k);zehirle(o,m.g,T.zehir,m.k);}else vurul(o,m.g,m.k);});
      olay('carp',m);return false;});
    S.isaret=S.isaret.filter(function(q){q.t-=d;if(q.t>0)return true;S.dus.forEach(function(o){if(M.hypot(o.x-q.x,o.Y-q.y)<62)vurul(o,26*hpk(S.dalga),null,{delici:true});});olay('meteor',q);return false;});
  };
  // Hedef seçimi: 0 en öndeki, 1 en arkadaki, 2 en güçlü, 3 en yakın
  function sec(k,m,yer,haric){
    var h=null,en=-1e9,T=k.o;S.dus.forEach(function(o){
      if(yer&&D[o.t].uc||o.p<=0||haric&&haric.indexOf(o)>=0)return;var u=M.hypot(o.x-k.x,o.Y-k.y);if(u>=m)return;
      var p=k.hed===1?o.kalan:k.hed===2?o.p:k.hed===3?-u:-o.kalan;if(T.yavas&&o.yav<=.2)p+=5000;if(T.zehir&&o.zt<=.4)p+=5000;if(p>en){en=p;h=o;}});return h;
  }
  S.yildiz=function(){return S.can>=S.canM*.9?3:S.can>=S.canM*.5?2:1;};
  return S;
}
O.sav={B:B,KW:KW,KH:KH,K:K,D:D,DUNYA:DUNYA,ARG:ARG,ARGF:ARGF,BUYU:BUYU,bolum:bolum,konum:konum,kur:kur,N:120};
})();
