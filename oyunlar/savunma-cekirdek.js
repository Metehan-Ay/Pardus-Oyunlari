/* Kule Savunma kuralları: dalgalar ve savaşın hesabı. Kuleler ve düşmanlar savunma-birlik.js içindedir. Çizim burada yoktur; aynı dosya denge ayarında da kullanıldı. */
(function(){
var O=window.O,M=Math,B=60,KW=16,KH=9,AB='abcdefghijklmnopqrstuvwxyz',VR=O.savVeri,K=VR.K,D=VR.D,BAS=VR.BAS,DUNYA=VR.DUNYA;
// Seviyelere göre güç ve yükseltme ücreti; aynı kuleden her yenisi ZAM kadar pahalanır
var GU=[0,1,1.9,3.3,5.2],FI=[0,.9,1.5,2.4],ZAM=.25,ALIS=.45,ALK=.4;
// Alışma: canının ALIS kadarını aynı tür kuleden kaybeden düşman o türden ancak ALK oranında hasar alır
var BUYU=[{ad:'Meteor',sn:38},{ad:'Don',sn:52},{ad:'Coşku',sn:60}];

function coz(s){var l=[];for(var i=0;i<s.length;i+=2)l.push([AB.indexOf(s[i])-1,AB.indexOf(s[i+1])-1]);return l;}
function rasgele(t){t=(t*7919+104729)&0x7fffffff;return function(){t=(t*1103515245+12345)&0x7fffffff;return t/0x7fffffff;};}
function bolum(n){
  var p=O.savHarita[n].split('|'),b={no:n,dunya:M.floor(n/15),ic:n%15,yol:p[0].split(',').map(coz),engel:coz(p[1]),dolu:{}};
  b.yollar=b.yol.map(function(Y){
    var UZ=[0];for(var i=1;i<Y.length;i++){var p=Y[i-1],q=Y[i],m=M.abs(q[0]-p[0])+M.abs(q[1]-p[1]);for(var j=0;j<=m;j++)b.dolu[(p[0]+(q[0]-p[0])*j/m)+','+(p[1]+(q[1]-p[1])*j/m)]=1;UZ.push(UZ[i-1]+m*B);}
    return{n:Y,uz:UZ,boy:UZ[UZ.length-1]};});
  var y=b.yol[0];b.kale=y[y.length-1];b.dolu[b.kale[0]+','+(b.kale[1]-1)]=2;b.engel.forEach(function(q){b.dolu[q[0]+','+q[1]]=3;});
  b.son=8+M.min(8,M.floor(n/13))+(b.ic===14?2:0);b.boss=b.ic===14?BAS[b.dunya]+6:-1;b.kuleler=[];for(var i=0;i<6;i++)b.kuleler.push(b.dunya*6+i);
  return b;
}
function konum(Y,u){var i=1;while(i<Y.n.length-1&&u>Y.uz[i])i++;var o=(u-Y.uz[i-1])/(Y.uz[i]-Y.uz[i-1]),p=Y.n[i-1],q=Y.n[i];return{x:(p[0]+(q[0]-p[0])*o+.5)*B,y:(p[1]+(q[1]-p[1])*o+.5)*B,s:q[0]<p[0]};}
// Düşmanın sınıfı: bir dalgada farklı sınıflar buluşur ki tek tür kule yetmesin
function sinif(d){return d.uc?2:(d.z||0)>=.45?1:(d.bz||0)>=.45?3:0;}
/* w. dalganın grupları: [{t,n,ar}] . Aynı bölümün dalgaları hep aynıdır, oyuncu plan yapabilir. */
function dalgaUret(b,w){
  var r=rasgele(b.no*64+w+11),n=b.no,A0=BAS[b.dunya],but=(7+w*1.55+M.min(9,n*.075))*(w<3?1:[1.12,.86,1,1.06,.94][w%5]),l=[],son=w===b.son,i;
  function ekle(t,pay){var d=D[t];l.push({t:t,n:M.max(1,M.round(pay/d.e)),ar:d.can?2.2:M.max(.42,M.min(1.1,48/d.v))});}
  function sec(l){return l[M.floor(r()*l.length)];}
  var ay=[];for(i=0;i<5;i++)if(D[A0+i].ac<=b.ic&&(w>1||i<2))ay.push(A0+i);
  var dev=D[A0+5].ac<=b.ic;
  if(son&&b.boss>=0){ekle(A0,but*.3);l.push({t:b.boss,n:1,ar:9});ekle(sec(ay),but*.3);ekle(sec(ay),but*.25);return l;}
  // Arada bir tek türden kalabalık bir akın gelir
  if(w>3&&w%4===3&&!son){var st=sec(ay);ekle(st,but*1.02);l[0].ar*=.62;l.tema=D[st].ad+' akını';return l;}
  // yeni açılan düşman o bölümde mutlaka görünür
  var yeni=ay.filter(function(i){return b.ic-D[i].ac<2&&D[i].sira>1;}),t1=w%3===2&&yeni.length?sec(yeni):sec(ay),fark=ay.filter(function(i){return sinif(D[i])!==sinif(D[t1]);}),t2=sec(fark.length?fark:ay);
  if(D[t1].sifa||D[t1].kalver){i=t1;t1=t2;t2=i;}
  ekle(t1,but*.56);ekle(t2===t1?A0:t2,but*(D[t2].sifa||D[t2].kalver?.3:.44));
  if(w>5&&r()<.45)ekle(sec(ay),but*.2);
  if(dev&&(w%5===0||son))ekle(A0+5,9*(1+M.floor(w/8)+(n>60?1:0)));
  if(b.dunya>2&&w===M.ceil(b.son/2)&&b.ic>9)l.push({t:A0+6,n:1,ar:3});
  return l;
}
function sonsuzDalga(b,w){var x={no:b.no,son:1e9,boss:-1,ic:9,dunya:b.dunya},l=dalgaUret(x,M.min(w,22));if(w%8===0)l.push({t:BAS[b.dunya]+6,n:1+M.floor(w/24),ar:6});return l;}

/* arg: {g:[sekiz geliştirmenin seviyesi],u:{kule no: ustalık}} */
function kur(n,z,arg,sonsuz,olay){
  arg=arg||{};
  var b=bolum(n),S={b:b,z:z,arg:arg.g||[],usta:arg.u||{},dalga:0,ara:20,kule:[],dus:[],mer:[],cik:[],tuz:[],saat:0,bitti:0,soguk:[0,0,0],cosku:0,olen:0,sonsuz:!!sonsuz,don:0,isaret:[]};
  function A(i){return S.arg[i]||0;}
  S.SON=sonsuz?1e9:b.son;S.canM=S.can=[20,18,15][z]+A(6);S.alt=230+A(5)*5+M.round(M.min(120,n*1.6)/5)*5;
  var zk=(sonsuz?1:(O.savZor&&O.savZor[n]||1))*[.72,1,1.25][z];
  function hpk(w){return zk*(1+w*.2+w*w*.018)*(sonsuz&&w>20?M.pow(1.13,w-20):1);}
  S.hpk=hpk;S.dalgaBak=function(w){return sonsuz?sonsuzDalga(b,w):dalgaUret(b,w);};
  S.say=function(t){var s=0;S.kule.forEach(function(k){if(k.t===t)s++;});return s;};
  S.kurFiyat=function(t){return M.round(K[t].f*(1+S.say(t)*ZAM)/5)*5;};
  S.fiyat=function(k){return M.round(K[k.t].f*FI[k.s]*(1-A(4)*.01)/5)*5;};
  /* Kulenin o anki değerleri: seviye, seçilen son hâl, geliştirmeler ve destek kuleleri */
  S.hesapla=function(){
    S.kule.forEach(function(k){
      var T=K[k.t],sn=k.s>3?T.son[k.b]:null,d=sn?sn[2]:{},o=k.o={},i,us=1+(S.usta[k.t]||0)*.02;for(i in T)o[i]=T[i];for(i in d)o[i]=d[i];
      o.g=T.g*GU[k.s]*(d.gk||1)*us*(1+A(T.tip==='f'?0:1)*.015);o.s=T.s*(d.sk||1)/(1+A(3)*.01);o.m=(T.m+(k.s-1)*(T.alev||T.nova?7:12)+(d.mk||0))*(1+A(2)*.01);
      if(T.zehir)o.zehir=T.zehir+(k.s-1)*.5;if(T.yavas&&!d.yavas)o.yavas=T.yavas+(k.s-1)*.2;if(T.zincir&&!d.zincir)o.zincir=T.zincir+(k.s>2?1:0);
      if(T.don&&!d.don)o.don=T.don+(k.s-1)*.12;if(T.it&&!d.it)o.it=T.it+(k.s-1)*3;
      if(T.destek){if(!d.destek)o.destek=[T.destek[0]+(k.s-1)*.06,T.destek[1]+(k.s-1)*.04];o.destek=[o.destek[0]*us,o.destek[1]*us];}
      if(T.altin)o.altin=M.round(T.altin*[0,1,1.8,2.9,3.6][k.s]*(d.altinx||1)*us);if(sn)o.ad=sn[0];
      k.gb=k.hb=0;k.yp=null;});
    S.kule.forEach(function(k){if(!k.o.destek)return;S.kule.forEach(function(q){if(q!==k&&!q.o.destek&&M.hypot(q.x-k.x,q.y-k.y)<=k.o.m){q.gb=M.max(q.gb,k.o.destek[0]);q.hb=M.max(q.hb,k.o.destek[1]);}});});
  };
  S.bosMu=function(c,r){return c>=0&&r>=0&&c<KW&&r<KH&&!b.dolu[c+','+r]&&!S.kule.some(function(k){return k.c===c&&k.r===r;});};
  S.doldu=function(t){return K[t].en&&S.say(t)>=K[t].en;};
  S.koy=function(t,c,r){var f=S.kurFiyat(t);if(!S.bosMu(c,r)||S.alt<f||S.doldu(t))return null;S.alt-=f;var k={c:c,r:r,x:(c+.5)*B,y:(r+.5)*B,t:t,s:1,b:0,bek:0,aci:-.6,tep:0,ver:f,top:0,sers:0,isi:0,dog:.25,bs:1};S.kule.push(k);S.kule.sort(function(p,q){return p.y-q.y;});S.hesapla();return k;};
  // 3. seviyeden 4.ye çıkarken d (0 ya da 1) kulenin son hâlini seçer
  S.guclendir=function(k,d){var f=S.fiyat(k);if(k.s>3||S.alt<f)return false;S.alt-=f;k.ver+=f;k.s++;if(k.s===4)k.b=d?1:0;S.hesapla();return true;};
  S.sat=function(k){S.alt+=M.floor(k.ver*.7);S.kule.splice(S.kule.indexOf(k),1);S.tuz=S.tuz.filter(function(q){return q.k!==k;});S.hesapla();};
  // Yarım kalan savaş: son dalganın başındaki durum saklanır ve oradan sürdürülür
  S.sakla=function(){return{s:2,d:S.dalga-1,a:S.alt0,c:S.can,o:S.olen,s3:S.soguk.map(function(v){return M.max(0,v);}),k:S.kule.map(function(k){return[k.t,k.c,k.r,k.s,k.b,k.ver,0,M.round(k.top)];})};};
  S.yukle=function(v){
    var ek=0;
    v.k.forEach(function(q){if(v.s!==2){ek+=q[5]||0;return;} // eski sürümün kuleleri artık yok, parası geri verilir
      S.alt=1e9;var k=b.kuleler.indexOf(q[0])<0?null:S.koy(q[0],q[1],q[2]);if(k){k.s=q[3];k.b=q[4]?1:0;k.ver=q[5];k.top=q[7];}else ek+=q[5]||0;});
    S.hesapla();S.alt=(v.a||0)+ek;S.can=M.min(S.canM,v.c);S.dalga=v.d;S.olen=v.o;S.soguk=(v.s3||[0,0,0]).slice();S.ara=1;S.yarim=1;};
  // Bir sonraki seviyenin değerleri
  S.sonraki=function(k,d){var T=k.o,y,e=k.b;k.s++;k.b=d||0;S.hesapla();y=k.o;k.s--;k.b=e;S.hesapla();return{once:T,sonra:y};};
  S.baslat=function(){if(S.cik.length||S.dalga>=S.SON)return 0;var p=S.dalga&&!S.yarim?M.floor(S.ara*1.5):0;S.alt+=p;S.erken=p;S.ara=0;return p;};
  function dog(t,y,u,w){var d=D[t],p=d.p*hpk(w),o={t:t,y:y,u:u,w:w,p:p,pm:p,kal:d.kal?p*d.kal:0,kalm:d.kal?p*d.kal:0,kz:9,yav:0,yo:.5,don:0,sers:0,sbag:0,zg:0,zt:0,zk:null,yg:0,yt:0,asit:0,hiz:0,bek:d.ilk||2.5+M.random()*2.5,gom:0,dir:0,kor:0,ger:0,itb:0,hak:1,al:{},alt:-1,f:M.random()*4,vur:0,ya:d.boss?0:(M.random()-.5)*16,x:-99,Y:-99};S.dus.push(o);return o;}
  function sag(o){return o.p>0&&!(o.gom>0)&&!(o.dir>0);}
  // Tutma etkileri üst üste binmez: kurtulan düşman kısa süre bağışıktır
  function tut(o,ne,sn){var d=D[o.t];if(d.yavasz&&ne==='don'||o.sbag>0&&o[ne]<=0)return;sn*=d.boss?.25:d.can?.5:1;if(sn>o[ne]){o[ne]=sn;o.sbag=sn+1.3;}}
  function vurul(o,g,k,ek,yok){
    var d=D[o.t],T=k?k.o:ek,r=ek?0:(T.tip==='f'?d.z:d.bz)||0;if(!sag(o))return;
    if(T.delici)r*=.3;if(o.asit>0)r*=.45;g*=1-r;if(o.asit>0)g*=1.12;if(o.kor>0&&!d.koru)g*=.75;
    if(T.dev&&(d.can||d.boss))g*=T.dev;if(T.infaz&&o.p<o.pm*.5)g*=T.infaz;if(T.kirik&&(o.yav>0||o.don>0))g*=T.kirik;if(T.ucarx&&d.uc)g*=T.ucarx;
    if(k)g=alis(o,k.t,g);if(k)k.top+=M.min(g,M.max(0,o.p));o.vur=.1;o.kz=0;
    if(o.kal>0){o.kal-=g;if(o.kal<0){o.p+=o.kal;o.kal=0;}}else o.p-=g;
    if(yok)return;
    if(T.yavas&&!d.yavasz){var yo=T.yo||.5;if(o.yav<=0||yo<=o.yo)o.yo=yo;o.yav=M.max(o.yav,T.yavas*(d.boss?.6:1));}
    if(T.don)tut(o,'don',T.don);if(T.sers)tut(o,'sers',T.sers);if(T.asit)o.asit=M.max(o.asit,T.asit);
    if(T.it&&o.itb<=0){o.ger=T.it*(d.boss?.12:d.can?.35:1);o.itb=1.4;}
    if(T.yan){o.yg=M.max(o.yt>0?o.yg:0,g*.4*T.yan);o.yt=2.5;}
  }
  function alis(o,t,g){var s=o.al[t]||0,e=o.pm*ALIS;if(s>=e){g*=ALK;o.alt=t;}else if(s+g>e)g=e-s+(s+g-e)*ALK;o.al[t]=s+g;return g;}
  function zehirle(o,g,t,k){if(!sag(o))return;g*=1-(D[o.t].bz||0)*(o.asit>0?.45:1);if(o.zt<=0||g>=o.zg){o.zg=g;o.zk=k;}o.zt=M.max(o.zt,t);}
  function cevre(x,y,r,fn){S.dus.forEach(function(q){if(sag(q)&&M.hypot(q.x-x,q.Y-y)<r)fn(q);});}
  function sersem(x,y,r,sn){S.kule.forEach(function(q){if(M.hypot(q.x-x,q.y-y)<r)q.sers=M.max(q.sers,sn);});}
  S.buyu=function(i,X,Y){
    if(S.soguk[i]>0||S.bitti)return false;S.soguk[i]=BUYU[i].sn*(1-A(7)*.02);
    if(i===0)for(var j=0;j<6;j++)S.isaret.push({t:.35+j*.16,x:X+(j?M.cos(j*2.4)*46:0),y:Y+(j?M.sin(j*2.4)*34:0)});
    else if(i===1){S.dus.forEach(function(o){if(!D[o.t].yavasz)o.don=M.max(o.don,D[o.t].boss?1.4:3.2);});S.don=1;}
    else S.cosku=8;
    olay('buyu',{i:i,x:X,y:Y});return true;};
  function olum(o){
    var d=D[o.t],al=d.o;if(o.ucuz)al=1;if(S.kule.some(function(k){return k.o.harac&&M.hypot(k.x-o.x,k.y-o.Y)<k.o.m+30;}))al*=2;S.alt+=al;S.olen++;
    if(o.zk&&o.zt>0&&o.zk.o&&o.zk.o.bulas)cevre(o.x,o.Y,85,function(q){if(q!==o)zehirle(q,o.zg,4,o.zk);});
    if(d.bol)for(var i=0;i<d.bol[1];i++){var q=dog(d.bol[0],o.y,M.max(0,o.u+(i-(d.bol[1]-1)/2)*20),o.w);q.x=o.x;q.Y=o.Y;}
    if(d.patla){sersem(o.x,o.Y,d.patla,2);olay('patla',o);}
    olay('ol',{o:o,al:al});
  }
  // Düşmanların kendine özgü davranışları; true dönerse bu adımda yürümez
  function davran(o,T,d){
    var i;o.bek-=d;
    if(o.gom>0){o.gom-=d;if(o.gom<=0)olay('toprak',o);}
    if(T.gom&&o.bek<=0&&o.u>90&&o.don<=0){o.bek=5.2;o.gom=1.9;olay('toprak',o);}
    if(T.atil&&o.bek<=0){o.bek=5;o.atk=.75;}if(o.atk>0)o.atk-=d;
    if(T.yenile&&(T.boss||o.kz>2)&&o.p<o.pm)o.p=M.min(o.pm,o.p+o.pm*T.yenile*d);
    if(T.isinla&&o.hak&&o.p<o.pm*.5&&o.kalan>T.isinla+90){o.hak=0;olay('isin',o);o.u+=T.isinla;o.sbag=1;}
    if(T.koru||T.kos)S.dus.forEach(function(q){if(q!==o&&M.hypot(q.x-o.x,q.Y-o.Y)<105){if(T.koru)q.kor=.2;else q.hiz=M.max(q.hiz,.2);}});
    if(o.bek>0||o.u<60||o.don>0||o.sers>0)return;
    if(T.sifa){o.bek=2.6;cevre(o.x,o.Y,100,function(q){if(!D[q.t].boss)q.p=M.min(q.pm,q.p+q.pm*(D[q.t].can?.04:.1));});olay('sifa',o);}
    else if(T.kalver){o.bek=4;cevre(o.x,o.Y,110,function(q){if(q!==o&&!D[q.t].boss){q.kalm=M.max(q.kalm,q.pm*(D[q.t].can?.1:.28));q.kal=M.max(q.kal,q.pm*(D[q.t].can?.1:.28));}});olay('sifa',o);}
    else if(T.cagir!==undefined){o.bek=9;for(i=0;i<(T.adet||2);i++){var q=dog(T.cagir,o.y,M.max(0,o.u-24-i*16),o.w);q.ucuz=1;q.x=o.x;q.Y=o.Y;}olay('cagir',o);if(T.yumruk){sersem(o.x,o.Y,T.yumruk,2);}}
    else if(T.yumruk){o.bek=8;sersem(o.x,o.Y,T.yumruk,2.2);olay('yumruk',o);if(T.kukre)S.dus.forEach(function(q){if(M.hypot(q.x-o.x,q.Y-o.Y)<190)q.hiz=3;});}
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
    var ol=[],dl=S.dus.slice();
    dl.forEach(function(o){davran(o,D[o.t],d);});
    S.dus=S.dus.filter(function(o){
      var T=D[o.t],Y=b.yollar[o.y];['vur','yav','don','sers','sbag','asit','hiz','itb','kor'].forEach(function(k){o[k]-=d;});o.kz+=d;
      if(o.zt>0){o.zt-=d;var zz=o.zg*d*(o.asit>0?1.12:1);if(o.zk)zz=alis(o,o.zk.t,zz);o.p-=zz;if(o.zk)o.zk.top+=zz;}if(o.yt>0){o.yt-=d;o.p-=o.yg*d;}
      if(T.kal&&o.kal<o.kalm&&o.kz>3.5)o.kal=M.min(o.kalm,o.kal+o.kalm*d*.5);
      if(o.dir>0){o.dir-=d;o.p=o.pm*T.diril;o.zt=o.yt=0;if(o.dir<=0)o.kz=0;}
      else if(o.p<=0){if(T.diril&&o.hak){o.hak=0;o.dir=1.1;o.p=o.pm*T.diril;olay('yikil',o);}else{ol.push(o);return false;}}
      var h=o.don>0||o.sers>0||o.dir>0?0:T.v*(o.yav>0?(T.boss?.5+o.yo/2:T.can?.25+o.yo*.75:o.yo):1)*(o.hiz>0?1.35:1)*(o.atk>0?2.6:1)*(T.ofke&&o.p<o.pm*.5?T.ofke:1);
      o.u+=h*d;if(o.ger>0){var ge=M.min(o.ger,300*d);o.ger-=ge;o.u=M.max(0,o.u-ge);}
      o.f+=h*d*.13/(T.r>28?1.6:1);var k=konum(Y,o.u);o.x=k.x;o.Y=k.y+o.ya;o.s=k.s;o.kalan=Y.boy-o.u;
      // Boss kaleye varırsa savaş biter
      if(o.kalan<=20){var c=T.boss?S.can:M.min(S.can,T.can||1);S.can-=c;olay('sizdi',{o:o,c:c,boss:T.boss});return false;}
      return true;});
    ol.forEach(olum);
    if(S.can<=0){S.can=0;S.bitti=2;olay('bitti',false);return;}
    S.tuz=S.tuz.filter(function(q){if(q.yas<.4)q.yas+=d;
      if(!S.dus.some(function(o){return sag(o)&&!D[o.t].uc&&M.hypot(o.x-q.x,o.Y-q.y)<22;}))return true;
      cevre(q.x,q.y,q.T.alan,function(o){if(!D[o.t].uc)vurul(o,q.g,q.k);});olay('tuzak',q);return false;});
    S.kule.forEach(function(k){
      var T=k.o,hz=(1+k.hb)*(S.cosku>0?1.7:1),g=T.g*(1+k.gb);k.tep=M.max(0,k.tep-d*5);k.dog=M.max(0,k.dog-d);k.ates=0;if(k.sers>0){k.sers-=d;k.hedefler=null;k.isi=0;return;}if(T.destek||T.altin)return;
      k.bek-=d*hz;var m=T.m,yer=T.yer;
      if(T.isin){
        var l=(k.hedefler||[]).filter(function(o){return sag(o)&&o.kalan>20&&M.hypot(o.x-k.x,o.Y-k.y)<m+12;}),say=T.hedef||1;
        if(!l.length)k.isi=0;while(l.length<say){var y=sec(k,m,false,l);if(!y)break;l.push(y);}k.hedefler=l;if(!l.length)return;
        k.isi=M.min(3,k.isi+d*hz);var gg=g*(1+(T.isin-1)*k.isi/3)*d*hz;l.forEach(function(o){vurul(o,gg,k);});k.ates=1;k.aci=M.atan2(l[0].Y-k.y,l[0].x-k.x);return;
      }
      if(T.tuzak){
        if(k.bek>0||!S.dalga)return;var be=S.tuz.filter(function(q){return q.k===k;});if(be.length>=T.tuzak)return;
        if(!k.yp){k.yp=[];b.yollar.forEach(function(Y){for(var u=20;u<Y.boy-50;u+=13){var p=konum(Y,u);if(M.hypot(p.x-k.x,p.y-k.y)<m)k.yp.push(p);}});}
        if(!k.yp.length)return;var q=k.yp[M.floor(M.random()*k.yp.length)];k.bek=T.s;k.tep=1;S.tuz.push({x:q.x+(M.random()-.5)*18,y:q.y+(M.random()-.5)*18,k:k,T:T,g:g,yas:0});return;
      }
      if(T.nova){
        if(k.bek>0)return;var var1=false;cevre(k.x,k.y,m,function(){var1=true;});if(!var1)return;
        k.bek=T.s;k.tep=1;cevre(k.x,k.y,m,function(o){vurul(o,g,k);});olay('nova',k);return;
      }
      var h=sec(k,m,yer);if(!h)return;
      var a=M.atan2(h.Y-14-(k.y-30),h.x-k.x),f=M.atan2(M.sin(a-k.aci),M.cos(a-k.aci));k.aci+=f*M.min(1,d*14);
      if(T.alev){k.ates=1;if(k.bek>0)return;k.bek=T.s;S.dus.forEach(function(o){var dx=o.x-k.x,dy=o.Y-k.y;if(M.hypot(dx,dy)<m&&M.abs(M.atan2(M.sin(M.atan2(dy,dx)-a),M.cos(M.atan2(dy,dx)-a)))<T.alev)vurul(o,g,k);});return;}
      if(k.bek>0)return;k.bek=T.s;k.tep=1;
      if(T.birik){k.bs=k.son1===h?M.min(T.birik,k.bs+.14):1;k.son1=h;g*=k.bs;}
      if(T.zincir){var l=[h];while(l.length<T.zincir){var s=l[l.length-1],y=null,en=105;S.dus.forEach(function(o){if(!sag(o)||l.indexOf(o)>=0)return;var u=M.hypot(o.x-s.x,o.Y-s.Y);if(u<en){en=u;y=o;}});if(!y)break;l.push(y);}l.forEach(function(o,i){vurul(o,g*M.pow(.82,i),k);});olay('simsek',{k:k,l:l});return;}
      var hl=[h];while(hl.length<(T.coklu||1)){var h2=sec(k,m,yer,hl);if(!h2)break;hl.push(h2);}
      hl.forEach(function(h){var kr=T.krit&&M.random()<T.krit,a=M.atan2(h.Y-14-(k.y-38),h.x-k.x);S.mer.push({x:k.x,y:k.y-38,h:h,k:k,T:T,g:kr?g*3:g,kr:kr,a:a,z:0,yol:T.hat?m+50:0,vl:[],u0:M.hypot(h.x-k.x,h.Y-k.y)});});olay('atis',k);
    });
    S.mer=S.mer.filter(function(m){
      var T=m.T,s=T.v*d;
      if(T.hat){m.x+=M.cos(m.a)*s;m.y+=M.sin(m.a)*s;m.yol-=s;S.dus.forEach(function(o){if(sag(o)&&m.vl.indexOf(o)<0&&M.hypot(o.x-m.x,o.Y-14-(D[o.t].uc?20:0)-m.y)<26){m.vl.push(o);vurul(o,m.g*M.pow(.88,m.vl.length-1),m.k);olay('carp',{T:T,h:o});}});return m.yol>0;}
      var hy=m.h.Y-14-(D[m.h.t].uc?20:0),dx=m.h.x-m.x,dy=hy-m.y,u=M.hypot(dx,dy);m.a=M.atan2(dy,dx);m.z=T.alan?M.sin(M.min(1,u/(m.u0||1))*M.PI)*28:0;
      if(u>s+8){m.x+=dx/u*s;m.y+=dy/u*s;return true;}
      (T.alan?S.dus.filter(function(o){return(!T.yer||!D[o.t].uc)&&M.hypot(o.x-m.h.x,o.Y-m.h.Y)<T.alan;}):[m.h]).forEach(function(o){if(T.zehir){vurul(o,m.g*.25,m.k);zehirle(o,m.g,T.zehir,m.k);}else vurul(o,m.g,m.k);});
      olay('carp',m);return false;});
    S.isaret=S.isaret.filter(function(q){q.t-=d;if(q.t>0)return true;S.dus.forEach(function(o){if(M.hypot(o.x-q.x,o.Y-q.y)<62)vurul(o,26*hpk(S.dalga),null,{});});olay('meteor',q);return false;});
  };
  // Kuleler kaleye en yakın düşmanı seçer; özel kuleler önce kendi işine yarayanı arar
  function sec(k,m,yer,haric){
    var h=null,en=-1e9,T=k.o;S.dus.forEach(function(o){
      var d=D[o.t];if(yer&&d.uc||!sag(o)||haric&&haric.indexOf(o)>=0)return;var u=M.hypot(o.x-k.x,o.Y-k.y);if(u>=m)return;
      var p=-o.kalan;if(T.yavas&&o.yav<=.2||T.zehir&&o.zt<=.4||T.dev&&(d.can||d.boss)||T.ucarx&&d.uc||T.infaz&&o.p<o.pm*.5||T.kirik&&(o.yav>0||o.don>0))p+=5000;if(T.birik&&k.son1===o)p+=400;if(p>en){en=p;h=o;}});return h;
  }
  S.yildiz=function(){return S.can>=S.canM*.9?3:S.can>=S.canM*.5?2:1;};
  return S;
}
O.sav={B:B,KW:KW,KH:KH,K:K,D:D,BAS:BAS,DUNYA:DUNYA,ARG:VR.ARG,ARGF:VR.ARGF,USTA:VR.USTA,BUYU:BUYU,bolum:bolum,konum:konum,kur:kur,sinif:sinif,N:120};
})();
