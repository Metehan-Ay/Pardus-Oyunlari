/* Bilardo: 8 top, 9 top, bant oyunu ve antrenman. Toplar kayar, yuvarlanır, falso alır; bilgisayar da vuruşlarını aynı fizikle dener.
   Sınıflar arası maçta 8 top tek el oynanır. Listeye yalnız vuruş yazılır (açı, güç, falso, elle konduysa beyazın yeri, hepsi 36 tabanında);
   adımlar ve sin/cos her tahtada aynı olduğu için toplar her yerde aynı yerde durur. */
(function(){
var W=1100,H=600,K=50,R=13,G=740,YF=62,BAS=300,M_=Math;
var DELIK=[[42,42],[W/2,32],[W-42,42],[42,H-42],[W/2,H-32],[W-42,H-42]],RN=['#f7f5ec','#f2bf27','#2457c5','#d9382c','#5d3396','#ee7a22','#1f8a50','#8a1f2d','#16191d'];
// Bantlar: köşe ağızları çapraz, orta ağızlar dik
var BANT=[],m0=W/2;
[[K+36,m0-31,-24,6],[m0+31,W-K-36,-6,24]].forEach(function(q){BANT.push([[q[0]+q[2],K-24],[q[0],K],[q[1],K],[q[1]+q[3],K-24]],[[q[0]+q[2],H-K+24],[q[0],H-K],[q[1],H-K],[q[1]+q[3],H-K+24]]);});
BANT.push([[K-24,K+12],[K,K+36],[K,H-K-36],[K-24,H-K-12]],[[W-K+24,K+12],[W-K,K+36],[W-K,H-K-36],[W-K+24,H-K-12]]);
var DOGRU=[];BANT.forEach(function(p){for(var i=0;i<3;i++)DOGRU.push([p[i][0],p[i][1],p[i+1][0],p[i+1][1]]);});
// Bant oyununun masası: delik yok, dört düz bant
var DUZ=[[K,K,W-K,K],[K,H-K,W-K,H-K],[K,K,K,H-K],[W-K,K,W-K,H-K]],BANT2=[[[K-24,K-24],[K,K],[W-K,K],[W-K+24,K-24]],[[K-24,H-K+24],[K,H-K],[W-K,H-K],[W-K+24,H-K+24]],[[K-24,K-24],[K,K],[K,H-K],[K-24,H-K+24]],[[W-K+24,K-24],[W-K,K],[W-K,H-K],[W-K+24,H-K+24]]],DL=DELIK,DG=DOGRU;
function masaKur(duz){DL=duz?[]:DELIK;DG=duz?DUZ:DOGRU;}
// Çuha renkleri: orta, kenar, bant, bant çizgisi, bant altı
var RENK=[['#24a06c','#127046','#1c8a5a','#35b57e','#0d5a3c'],['#2f86c4','#1a5688','#2674b0','#5aaee0','#123f66'],['#a83a4c','#6e1f2e','#8f2c3d','#cf6677','#4f1420'],['#6b7885','#424c56','#5b6874','#93a1ae','#2c343c']];
// T[0] her zaman vurulan toptur. u,v hız; a,b,c üç eksende dönüş hızı; dus 0 masada, 1-2 arası düşüyor, 2 gitti
function yeniTop(n,x,y){return{n:n,x:x,y:y,u:0,v:0,a:0,b:0,c:0,dus:0};}
/* Küçük bir zaman adımı. L olay kaydı: ilk değilen top, bant, giren toplar, vurulan topun sırayla değdikleri (dizi, bant -1) */
function adim(T,d,L){
  var i,j,t,n=T.length,hareket=false;
  for(i=0;i<n;i++){
    t=T[i];if(t.dus||(!t.u&&!t.v&&!t.a&&!t.b&&!t.c))continue;
    var sx=t.u-t.b*R,sy=t.v+t.a*R,s=M_.sqrt(sx*sx+sy*sy);
    if(s>1){var k=M_.min(G*d,s/3.5)/s,ax=-sx*k,ay=-sy*k;t.u+=ax;t.v+=ay;t.a+=2.5/R*ay;t.b-=2.5/R*ax;}
    if(s<=G*d*3.6){
      var h=M_.sqrt(t.u*t.u+t.v*t.v),y=M_.max(0,h-YF*d);if(y>3){t.u*=y/h;t.v*=y/h;}else t.u=t.v=0;t.a=-t.v/R;t.b=t.u/R;
    }
    t.c=M_.abs(t.c)<14*d?0:t.c-(t.c>0?14:-14)*d;if(!t.u&&!t.v&&!t.a&&!t.b)t.c=0;
    t.x+=t.u*d;t.y+=t.v*d;if(t.u||t.v||t.a||t.b)hareket=true;
    if(t.x>K+R+2&&t.x<W-K-R-2&&t.y>K+R+2&&t.y<H-K-R-2)continue;
    for(j=0;j<DL.length;j++){
      var q=DL[j],px=t.x-q[0],py=t.y-q[1];
      if(px*px+py*py<(j%3===1?441:625)||((t.x<20||t.y<20||t.x>W-20||t.y>H-20)&&px*px+py*py<3600)){t.dus=1;t.dx=q[0];t.dy=q[1];L.giren.push(t.n);if(L.gir)L.gir(t);break;}
    }
    if(t.dus)continue;
    for(j=0;j<DG.length;j++){
      var l=DG[j],ex=l[2]-l[0],ey=l[3]-l[1],f=M_.max(0,M_.min(1,((t.x-l[0])*ex+(t.y-l[1])*ey)/(ex*ex+ey*ey))),nx=t.x-l[0]-ex*f,ny=t.y-l[1]-ey*f,m=M_.sqrt(nx*nx+ny*ny);
      if(m>=R||!m)continue;
      nx/=m;ny/=m;t.x+=nx*(R-m);t.y+=ny*(R-m);var vn=t.u*nx+t.v*ny;if(vn>=0)continue;
      var vt=-t.u*ny+t.v*nx,f2=(vt-t.c*R)*.14;t.u-=1.82*vn*nx-f2*ny;t.v-=1.82*vn*ny+f2*nx;t.c=t.c*.6+vt*.25/R;t.a*=.55;t.b*=.55;
      if(L.ilk!==undefined)L.bant=true;if(!i&&L.dizi)L.dizi.push(-1);if(L.carp&&vn<-60)L.carp(-vn,1);
    }
  }
  for(i=0;i<n;i++){
    var p=T[i];if(p.dus)continue;
    for(j=i+1;j<n;j++){
      var r=T[j],dx=r.x-p.x;if(r.dus||dx>26||dx<-26)continue;var dy=r.y-p.y,z=dx*dx+dy*dy;if(z>=4*R*R||!z)continue;
      z=M_.sqrt(z);dx/=z;dy/=z;var o=(2*R-z)/2;p.x-=dx*o;p.y-=dy*o;r.x+=dx*o;r.y+=dy*o;
      var g=((p.u-r.u)*dx+(p.v-r.v)*dy)*.975;if(g<=0)continue;
      p.u-=g*dx;p.v-=g*dy;r.u+=g*dx;r.v+=g*dy;hareket=true;if(!i){if(L.ilk===undefined)L.ilk=r.n;if(L.dizi)L.dizi.push(r.n);}if(L.carp&&g>15)L.carp(g,0);
    }
  }
  return hareket;
}
function hizli(T){var m=0;T.forEach(function(t){if(!t.dus)m=M_.max(m,M_.abs(t.u)+M_.abs(t.v));});return m;}
function vurus(t,A,g,fx,fy){var h=120+(g*g*2150+g*250)*.82,w=1.9*fy*.5*h/R;var c=O.kesin.cos(A),s=O.kesin.sin(A);t.u=c*h;t.v=s*h;t.a=-s*w;t.b=c*w;t.c=-.8*fx*h/R;}
function tur(n){return n===8?3:n<8?1:2;}

O.ekle({id:'bilardo',ad:'Bilardo',tur:'masa',iki:true,renk:'#1f6b4f',nasil:'Masada sürükleyip nişan al, yandaki ıstakayı aşağı çekip bırak. Çok çekersen sert vurur, geri itersen vazgeçersin.',
ikon:'<rect x="6" y="20" width="88" height="60" rx="8" fill="#6b3f22"/><rect x="13" y="27" width="74" height="46" fill="#1f8a5f"/><g fill="#0a1016"><circle cx="14" cy="28" r="5"/><circle cx="50" cy="26" r="5"/><circle cx="86" cy="28" r="5"/><circle cx="14" cy="72" r="5"/><circle cx="50" cy="74" r="5"/><circle cx="86" cy="72" r="5"/></g><circle cx="60" cy="50" r="9" fill="#16191d"/><circle cx="60" cy="50" r="4.500" fill="#fff"/><circle cx="76" cy="42" r="6" fill="#ffb41f"/><circle cx="75" cy="59" r="6" fill="#d9382c"/><circle cx="34" cy="50" r="7" fill="#fff"/><path d="M4 50h21" stroke="#e3c08a" stroke-width="4"/>',
basla:function(a){
  var mac=a.mac,z=mac?1:a.z,mod=mac?'8':O.oku('bilardo.mod')||'8',SETN=[1,2,3],seti=mac?0:+O.oku('bilardo.set')||0,bantN=+O.oku('bilardo.bant')||(a.iki?1:z+1),renk=+O.oku('bilardo.renk')||0,HEDEF=10;
  var T=[],M={},ciz3={},sira=0,ilkV=0,grup=[0,0],skor=[0,0],puan=[0,0],ust3=[0,0],acilis=true,hal='giris',el=false,bas=true,aci=0,guc=0,fx=0,fy=0,cek=0,cekiyor=false,L=null,bitti=false,mesaj='',sesT=0,sure=0,artik=0,durgun=false,kirli=5,geri=[],tut=null,yk='',yo=null;
  var listede=false; // sıradaki vuruş maç listesinden geldi: kendi koltuğumuzun eski vuruşu olsa da parmak beklenmez
  function rs(){return mac?mac.rast(1e6)/1e6:M_.random();} // maçta her tahtada aynı çıkar
  // Topun yüzeyi: iki kutupta numara, çizgililerde beyaz başlıklar, beyaz topta dönüşü gösteren noktalar
  function doku(n){
    if(!n||mod==='bant'){var zc=parseInt(RN[n].slice(1),16),nk=n===3?0xf7f5ec:0xd9382c;return function(x,y,z){return x*x+y*y<.02||x*x+z*z<.02||y*y+z*z<.02?nk:zc;};}
    var c=parseInt(RN[n>8?n-8:n].slice(1),16),q=document.createElement('canvas');q.width=q.height=48;var g=q.getContext('2d');g.font='bold 30px Ubuntu,"DejaVu Sans",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n,24,26);var D=g.getImageData(0,0,48,48).data;
    return function(x,y,z){
      if(x*x+y*y<.2){var i=M_.floor(24+(z>0?x:-x)*52),j=M_.floor(24+y*52);return i>=0&&j>=0&&i<48&&j<48&&D[(j*48+i)*4+3]>110?0x15181c:0xfbfaf4;}
      return n>8&&M_.abs(y)>.56?0xf7f5ec:c;
    };
  }
  function diz(){
    var y=[],i,j,s;masaKur(mod==='bant');M={};ciz3={};grup=[0,0];ust3=[0,0];puan=[0,0];acilis=mod!=='bant';el=mod!=='bant';bas=acilis;L=null;bitti=false;geri=[];mesaj='';
    function yer(p){return[745+p[0]*R*1.745,H/2+p[1]*R*2.015];}
    if(mod==='bant'){T=[yeniTop(0,BAS,H/2+55),yeniTop(1,BAS,H/2-55),yeniTop(3,745,H/2)];onceKendi();}
    else if(mod==='9'){ // baklava dilimi: önde 1, ortada 9
      s=O.karistir([2,3,4,5,6,7,8]);T=[yeniTop(0,BAS-40,H/2)];[[0,0],[1,-.5],[1,.5],[2,-1],[2,0],[2,1],[3,-.5],[3,.5],[4,0]].forEach(function(p,k){var q=yer(p);T.push(yeniTop(k===0?1:k===4?9:s.pop(),q[0],q[1]));});
    }else{ // siyah 8 ortada, arka iki köşede farklı gruplar
      s=(mac?mac.karistir:O.karistir)([1,2,3,4,5,6,7,9,10,11,12,13,14,15]);var cek1=function(g){for(var k=0;k<s.length;k++)if(tur(s[k])===g)return s.splice(k,1)[0];};
      for(i=0;i<5;i++)for(j=0;j<=i;j++)y.push([i,j-i/2]);var son=(mac?mac.karistir:O.karistir)([cek1(1),cek1(2)]);T=[yeniTop(0,BAS-40,H/2)];
      y.forEach(function(p,k){var q=yer(p);T.push(yeniTop(k===4?8:k===10?son[0]:k===14?son[1]:s.pop(),q[0],q[1]));});
    }
    T.forEach(function(t){var m=O.birimM();O.donM(m,(M_.random()-.5)*.9,(M_.random()-.5)*.9,(M_.random()-.5)*2);M[t.n]=m;ciz3[t.n]=O.top3(doku(t.n));});kirli=5;yk='';
  }
  // Bant oyununda herkesin topu ayrı: sırası gelenin topu başa alınır
  function onceKendi(){var k=T.filter(function(t){return t.n===sira;});T=k.concat(T.filter(function(t){return t.n!==sira;}));}
  function insan(){if(mac)return !listede&&mac.bizde(sira);return a.iki||mod==='tek'||!sira;}
  function ad(s){return mac?mac.ad[s]:a.iki?['1. oyuncu','2. oyuncu'][s]:['Sen','Bilgisayar'][s];}
  function kalan(g){return T.filter(function(t){return t.n&&!t.dus&&tur(t.n)===g;}).length;}
  function kucuk(g){var k=99;T.forEach(function(t){if(t.n&&t.n<k&&(!t.dus||g&&g.indexOf(t.n)>=0))k=t.n;});return k;}
  function hedefMi(n,s){if(mod==='9')return n===kucuk();if(mod==='bant'||mod==='tek')return true;var g=grup[s];if(!g)return n!==8;return kalan(g)?tur(n)===g:n===8;}

  /* ---- Masa üstü dokunuşlar ---- */
  var x=a.tuval(W,H,basti),ky=O.el('',a.panel()),P={};ky.style.width='100%';a.boyut(function(){kirli=5;});
  function hazir(){return hal==='nisan'&&insan()&&!a.bittiMi()&&!bitti;}
  function bos(X,Y){if(X<K+R||X>(bas?BAS:W-K-R)||Y<K+R||Y>H-K-R)return false;return T.every(function(t){return t===T[0]||t.dus||M_.hypot(t.x-X,t.y-Y)>2*R+1;});}
  // Nişan çizgisine yakın tutulursa çizgi parmakla birlikte döner, yavaş sürüklemede daha ince ayar yapar. Uzağa dokununca oraya döner.
  function basti(X,Y){
    tut=null;if(!hazir())return;var t=T[0],u=M_.hypot(X-t.x,Y-t.y),A=M_.atan2(Y-t.y,X-t.x);
    if(el&&u<48){tut={top:true,x:t.x-X,y:t.y-Y};kirli=3;return;}
    if(u<20)return;var f=M_.abs(M_.atan2(M_.sin(A-aci),M_.cos(A-aci)));if(f>.3){aci=A;kirli=3;}tut={A:A,X:X,Y:Y};
  }
  x.sur=function(t,X,Y){
    if(!tut||!hazir())return;var b=T[0];if(t===2){tut=null;kirli=3;return;}if(t!==1)return;
    if(tut.top){var NX=M_.max(K+R,M_.min(bas?BAS:W-K-R,X+tut.x)),NY=M_.max(K+R,M_.min(H-K-R,Y+tut.y));if(bos(NX,NY)){b.x=NX;b.y=NY;kirli=3;}return;}
    if(M_.hypot(X-b.x,Y-b.y)<30)return;var A=M_.atan2(Y-b.y,X-b.x),f=M_.atan2(M_.sin(A-tut.A),M_.cos(A-tut.A));aci+=f*M_.min(1,.35+M_.hypot(X-tut.X,Y-tut.Y)/16);tut={A:A,X:X,Y:Y};kirli=3;
  };

  /* ---- Yan panel ---- */
  function tus(ata,y,fn,css){var e=O.el('tus',ata,y);e.style.cssText='min-height:3.9rem;font-size:1.35rem;'+(css||'');O.dokun(e,fn);return e;}
  function secenek(b,adl,deg,oku,yz,n){
    O.el('',ky,b).style.cssText='font-size:1.15rem;color:#93a7b8;margin:.7rem .3rem .1rem';var q=O.el('tuslar',ky);q.style.gridTemplateColumns='repeat('+n+',1fr)';
    var l=adl.map(function(m,i){return tus(q,m,function(){yz(deg[i]);O.ses('tik');giris();});});l.forEach(function(e,i){e.className='tus'+(deg[i]===oku?' secili':'');});
  }
  function giris(){
    hal='giris';sira=0;skor=[0,0];el=false;diz();el=false;ky.innerHTML='';P={};
    secenek('Oyun',['8 Top','9 Top','Bant','Antrenman'],['8','9','bant','tek'],mod,function(v){mod=v;O.yaz('bilardo.mod',v);},2);
    O.el('not',ky,{8:'Düz ya da çizgili grubunu bitir, sonra siyah 8’i sok.',9:'Önce hep en küçük numaraya değ. 9’u kurallı sokan kazanır. Üst üste 3 faul kaybettirir.',bant:'Delik yok. Kendi topunla, seçtiğin kadar banda değip iki topa da vur. '+HEDEF+' sayı yapan kazanır.',tek:'Kural ve rakip yok. Beyazı istediğin yere koy, vuruşunu geri al, yeniden dene.'}[mod]).style.cssText='min-height:5.2rem;font-size:1.2rem;margin:.4rem .3rem 0';
    if(mod==='bant')secenek('Kaç bant gerekli?',['1 bant','2 bant','3 bant'],[1,2,3],bantN,function(v){bantN=v;O.yaz('bilardo.bant',v);},3);
    else if(mod!=='tek')secenek('Maç',['Tek el','2 el alan','3 el alan'],[0,1,2],seti,function(v){seti=v;O.yaz('bilardo.set',v);},3);
    secenek('Çuha',RENK.map(function(r){return '<i style="display:block;width:3.4rem;height:2rem;border-radius:.4rem;border:2px solid rgba(255,255,255,.35);background:'+r[0]+'"></i>';}),[0,1,2,3],renk,function(v){renk=v;O.yaz('bilardo.renk',v);},4);
    tus(ky,'Başla',function(){O.ses('tik');ilkV=0;oyunPaneli();elBaslat();},'background:#3fbf7f;color:#0a1016;min-height:5.4rem;font-size:2rem;margin-top:.9rem');a.durum('');kirli=5;
  }
  function elBaslat(){if(hal==='giris'&&!P.oy)return;sira=mod==='tek'?0:ilkV;diz();hal='nisan';siraBasi();}
  function oyunPaneli(){
    ky.innerHTML='';P={};P.oy=[O.el('bil-oy',ky),O.el('bil-oy',ky)];if(mod==='tek')P.oy[1].style.display='none';
    var r=O.el('bil-alt',ky);
    // Istaka: aşağı çekip bırakınca vurur
    P.is=O.el('',r,'<i></i><u>'+O.ok(180)+O.ok(180)+O.ok(180)+'</u><b></b>'+O.svg('<defs><linearGradient id="bi1"><stop offset="0" stop-color="#8d602c"/><stop offset=".45" stop-color="#f6dfb0"/><stop offset="1" stop-color="#a8753a"/></linearGradient><linearGradient id="bi2"><stop offset="0" stop-color="#140804"/><stop offset=".4" stop-color="#6a3a24"/><stop offset="1" stop-color="#1d0d06"/></linearGradient></defs><path d="M16.500 12h7l2 150h-11z" fill="url(#bi1)"/><path d="M14.500 162h11l2 110h-15z" fill="url(#bi2)"/><path d="M16.500 6h7v7h-7z" fill="#fbf8ee"/><path d="M16.800 2h6.400v5h-6.400z" fill="#3d7fd0"/><path d="M14.300 166h11.400v5H14.300zM13.500 215h13v4h-13z" fill="#e3c08a"/>','0 0 40 275'));
    P.is.className='bil-cek';P.ist=P.is.lastChild;
    var y0=0;O.surukle(P.is,function(t,X,Y){
      if(!hazir()){cekiyor=false;return;}var h=P.is.offsetHeight*.72;
      if(t===0){y0=Y;cekiyor=true;guc=0;}if(!cekiyor)return;guc=M_.max(0,M_.min(1,(Y-y0-6)/h));
      if(t===2){cekiyor=false;if(guc<.05)guc=0;else{if(mac){var vk=kodla(aci,guc,fx,fy,el);mac.sonraki=1-sira;mac.gonder(vk);cozVurus(vk);}cekBas(.09);}}gucYaz();kirli=3;});
    var s=O.el('bil-sag',r),f=O.el('bil-kutu',s,'<h4>Falso</h4>');
    P.fa=O.el('bil-fa',f,O.svg('<defs><radialGradient id="bi3" cx=".36" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#efeadb"/><stop offset="1" stop-color="#a59f8d"/></radialGradient></defs><circle cx="50" cy="50" r="47" fill="url(#bi3)"/><path d="M50 14v72M14 50h72" stroke="#b9b3a0" stroke-width="1.5"/><circle cx="50" cy="50" r="30" fill="none" stroke="#b9b3a0" stroke-width="1.5"/><g class="fn"><circle cx="50" cy="50" r="11" fill="#3d7fd0" stroke="#123a66" stroke-width="3"/><circle cx="47" cy="47" r="3.5" fill="#fff" opacity=".7"/></g>'));
    O.surukle(P.fa,function(t,X,Y){if(!hazir())return;var r=P.fa.getBoundingClientRect();fx=((X-r.left)/r.width*2-1)*1.45;fy=(1-(Y-r.top)/r.height*2)*1.45;var m=M_.hypot(fx,fy);if(m>1){fx/=m;fy/=m;}if(m<.2)fx=fy=0;falsoYaz();kirli=3;});
    if(mod==='tek'){var q=O.el('tuslar',ky);q.style.gridTemplateColumns='1fr 1fr';
      tus(q,'Vuruşu geri al',function(){if(!geri.length||hal==='cek'||hal==='ara')return;var g=geri.pop();T=g.T.map(kop);M=g.M;aci=g.A;hal='nisan';el=true;bas=false;fx=g.fx;fy=g.fy;guc=0;falsoYaz();O.ses('tik');yaz();kirli=5;yk='';});
      tus(q,'Yeniden diz',function(){if(hal==='ara')return;elBaslat();O.ses('tik');});}
    if(!mac)tus(ky,'Oyunu değiştir',giris,'min-height:3.2rem;font-size:1.2rem;margin-top:.5rem');
  }
  function gucYaz(){if(!P.is)return;P.is.firstChild.style.clipPath='inset(0 0 '+(100-guc*100)+'% 0)';P.is.className='bil-cek'+(hazir()&&!cekiyor&&!guc?' bekle':'');P.is.querySelector('b').innerHTML=guc?'%'+M_.round(guc*100):'';P.ist.style.transform='translateY('+guc*28+'%)';P.is.style.opacity=hazir()||cekiyor||hal==='cek'?1:.45;}
  function falsoYaz(){if(!P.fa)return;P.fa.querySelector('.fn').setAttribute('transform','translate('+fx*34+' '+-fy*34+')');}
  function cekBas(s){hal='cek';cek=s;yaz();}
  // Panelde gösterilen küçük top: numarası ve şeridiyle, delikte olan sönük
  function topSimge(n,yok){
    var c=RN[n>8?n-8:n];return O.svg('<circle cx="50" cy="50" r="46" fill="'+(n>8?'#f7f5ec':c)+'"/>'+(n>8?'<path d="M11 26h78a46 46 0 0 1 0 48H11a46 46 0 0 1 0-48z" fill="'+c+'"/>':'')+(n&&mod!=='bant'?'<circle cx="50" cy="50" r="22" fill="#fbfaf4"/><text x="50" y="61" font-size="'+(n>9?27:32)+'" font-weight="bold" text-anchor="middle" fill="#15181c">'+n+'</text>':'')+'<ellipse cx="36" cy="22" rx="15" ry="8" fill="#fff" opacity=".45" transform="rotate(-28 36 22)"/>').replace('<svg ','<svg class="'+(yok?'yok':'')+'" ');}
  var KISI='<circle cx="50" cy="34" r="19" fill="currentColor"/><path d="M14 90q0-34 36-34t36 34z" fill="currentColor"/>',ROBOT='<path d="M18 34h64v46H18z" fill="currentColor"/><path d="M50 34V16" stroke="currentColor" stroke-width="7"/><circle cx="50" cy="13" r="8" fill="currentColor"/><circle cx="36" cy="54" r="7" fill="#16212b"/><circle cx="64" cy="54" r="7" fill="#16212b"/><path d="M36 69h28" stroke="#16212b" stroke-width="5"/><path d="M8 46v20M92 46v20" stroke="currentColor" stroke-width="8"/>';
  function yaz(){
    function duru(n){return T.some(function(t){return t.n===n&&!t.dus;});}
    if(P.oy)[0,1].forEach(function(s){
      var g=grup[s],h='',i;
      if(mod==='8')for(i=1;i<8;i++){var n=g===1?i:i+8;h+=g?topSimge(n,!duru(n)):'<em></em>';}
      if(mod==='8'&&g)h+=topSimge(8,!!kalan(g));
      if(mod==='9')for(i=1;i<10;i++)h+=topSimge(i,!duru(i));
      if(mod==='bant')for(i=0;i<HEDEF;i++)h+='<em class="nk'+(i<puan[s]?' dolu':'')+'"></em>';
      if(mod==='tek')h=T.filter(function(t){return t.n&&!t.dus;}).sort(function(p,q){return p.n-q.n;}).map(function(t){return topSimge(t.n);}).join('');
      P.oy[s].className='bil-oy'+(sira===s&&!bitti?' sirada':'')+(mod==='tek'?' tek':'');
      P.oy[s].innerHTML=(mod==='tek'?'':'<header><span class="yuz">'+(mod==='bant'?topSimge(s?3:0):O.svg(!a.iki&&s&&!mac?ROBOT:KISI))+'</span><b>'+ad(s)+'</b>'+(ust3[s]?'<span class="faul">'+O.dizi(ust3[s],'✕').join('')+'</span>':'')+(seti&&(mod==='8'||mod==='9')?'<strong>'+skor[s]+'</strong>':mod==='bant'?'<strong>'+puan[s]+'</strong>':'')+'</header>')+(mod==='9'&&s?'':'<div>'+h+'</div>');
    });
    gucYaz();if(hal==='giris')return;
    var g=grup[sira],is=hal==='koy'?'beyazı yerleştiriyor':mod==='tek'?'serbest vuruş':mod==='bant'?bantN+' bant, iki top':acilis?'açılış vuruşu':mod==='9'?'sırada '+kucuk()+' numara':!g?'masa açık, istediğin grubu sok':kalan(g)?(g===1?'düz toplar':'çizgili toplar'):'siyah 8';
    if(el&&hal==='nisan'&&insan()&&mod!=='tek')is+=' · beyazı sürükleyebilirsin';
    a.durum((mesaj?mesaj+' &nbsp; ':'')+(mod==='tek'?'':ad(sira)+': ')+is);
  }
  function nisanla(){
    var t=T[0],en=1e9;T.forEach(function(b){if(b===t||b.dus||!hedefMi(b.n,sira))return;var d=M_.hypot(b.x-t.x,b.y-t.y);if(d<en){en=d;aci=M_.atan2(b.y-t.y,b.x-t.x);}});
    if(acilis)aci=M_.atan2(H/2-t.y,745-t.x);kirli=3;
  }
  function siraBasi(){listede=false;fx=fy=0;guc=0;tut=null;cekiyor=false;hal=el&&!insan()?'koy':'nisan';falsoYaz();if(hal==='nisan')nisanla();yaz();kirli=5;yk='';
    if(insan())return;if(!mac){a.sure(bilgisayar,600);return;}
    mac.al(sira,function(q){
      listede=true;if(!cozVurus(q))return;var h=aci,g=guc;hal='nisan';el=false;kirli=3;
      if(mac.hizli()){vur();var n=0;while(n++<60000&&adim(T,adimBoy(),L));T.forEach(function(t){if(t.dus)t.dus=2;});durdu();return;}
      nisanla();yaz();guc=0;don(h,function(){guc=g;aci=h;cekBas(.3);});
    },function(geri){bilgisayar(geri);});
  }
  function adimBoy(){return M_.min(.008,7/(hizli(T)+1));}
  // Istakayı h açısına yavaşça çevirir
  function don(h,son){var y0=aci,f=M_.atan2(M_.sin(h-y0),M_.cos(h-y0)),k=0;(function d(){if(hal!=='nisan'||insan())return;k=M_.min(1,k+.07);aci=y0+f*k*(2-k);kirli=3;a.sure(k<1?d:function(){if(hal==='nisan'&&!insan())son();},k<1?30:350);})();}
  function kodla(A,g,e,f,k){
    A=M_.atan2(M_.sin(A),M_.cos(A));var l=[M_.round(A*1e5),M_.round(g*1e3),M_.round(e*100),M_.round(f*100)];if(k)l.push(M_.round(T[0].x*10),M_.round(T[0].y*10));
    return l.map(function(n){return n.toString(36);}).join('.');
  }
  function cozVurus(q){
    var l=q.split('.').map(function(n){return parseInt(n,36);});if(l.length<4||l.some(isNaN))return false;
    aci=l[0]/1e5;guc=M_.max(.05,M_.min(1,l[1]/1e3));fx=M_.max(-1,M_.min(1,l[2]/100));fy=M_.max(-1,M_.min(1,l[3]/100));
    if(l.length>5&&el){T[0].x=M_.max(K+R,M_.min(W-K-R,l[4]/10));T[0].y=M_.max(K+R,M_.min(H-K-R,l[5]/10));}falsoYaz();return true;
  }
  function kop(t){return{n:t.n,x:t.x,y:t.y,u:0,v:0,a:0,b:0,c:0,dus:t.dus?2:0};}
  function olay(){return{giren:[],ilk:undefined,bant:false,dizi:[]};}
  function vur(){
    if(mod==='tek'){var m2={},i;for(i in M)m2[i]=M[i].slice();geri.push({T:T.map(kop),M:m2,A:aci,fx:fx,fy:fy});if(geri.length>30)geri.shift();}
    L=olay();var say=0;
    L.carp=function(g,b){if(sesT<=0){sesT=.03;O.gurultu(b?.07:.035,b?700:4200,M_.min(.55,g/(b?1500:900)));}};
    L.gir=function(t){O.nota(120,.25);O.gurultu(.2,500,.35);var n=a.nokta(x,t.x,t.y,46);if(t.n){say++;a.patla(n,RN[t.n>8?t.n-8:t.n],16);a.halka(n,'#ffd24a',1.3);if(say>1)a.ucan(n,say+' top!','#ffd24a',.7);}else a.halka(n,'#e8503f',1.6);};
    vurus(T[0],aci,guc,fx,fy);O.gurultu(.07,2600,.3+guc*.4);if(guc>.85)a.salla();hal='yuru';sure=artik=0;durgun=false;el=false;mesaj='';
  }

  /* ---- Kurallar ---- */
  function vardi(s,g){return T.some(function(t){return t.n&&tur(t.n)===grup[s]&&(!t.dus||g.indexOf(t.n)>=0);});} // vuruş başlarken masada kendi topu var mıydı?
  // Bant oyunu: ikinci topa değmeden önce kaç bant görüldü? İki topa birden değmediyse -1
  function bantSay(d){var ilk=-9,n=0;for(var i=0;i<d.length;i++){if(d[i]===-1)n++;else if(ilk===-9)ilk=d[i];else if(d[i]!==ilk)return n;}return -1;}
  function sonuc(l,s){
    var g=l.giren,r={faul:'',devam:false,kazan:-1,grup:0,geri:0},benim;
    if(mod==='tek'){r.devam=true;return r;}
    if(mod==='bant'){r.devam=r.sayi=bantSay(l.dizi)>=bantN;return r;}
    if(g.indexOf(0)>=0)r.faul='Beyaz deliğe girdi';else if(l.ilk===undefined)r.faul='Hiçbir topa değmedi';
    if(mod==='9'){
      var k=kucuk(g);if(!r.faul&&l.ilk!==k)r.faul='Önce '+k+' numaraya değmeliydi';else if(!r.faul&&!l.bant&&!g.length)r.faul='Hiçbir top banda değmedi';
      if(g.indexOf(9)>=0){if(r.faul)r.geri=9;else r.kazan=s;}r.devam=!r.faul&&g.length>0;return r;
    }
    var sekiz=g.indexOf(8)>=0;benim=g.filter(function(n){return n&&n!==8;});
    if(!r.faul&&!acilis&&!(grup[s]?(vardi(s,g)?tur(l.ilk)===grup[s]:l.ilk===8):l.ilk!==8))r.faul=grup[s]?'Önce kendi topuna değmeliydi':'Önce siyah 8’e değdi';
    else if(!r.faul&&!l.bant&&!g.length)r.faul='Hiçbir top banda değmedi';
    if(sekiz&&!acilis){r.kazan=grup[s]&&!vardi(s,g)&&!r.faul?s:1-s;return r;}
    if(sekiz)r.geri=8;if(r.faul)return r;
    if(!grup[s]){if(benim.length&&!acilis)r.grup=tur(benim[0]);r.devam=benim.length>0;}
    else r.devam=benim.some(function(n){return tur(n)===grup[s];});
    return r;
  }
  function elBitti(k,neden){
    bitti=true;skor[k]++;hal='son';yaz();
    if(mac){mac.son(k);a.bitti(k===mac.ben?'Kazandın!':ad(k)+' kazandı',neden,k===mac.ben,1300);return;}
    if(mod==='bant'||skor[k]>=SETN[seti]){var sk=mod==='bant'?'<br>'+puan[0]+' – '+puan[1]:seti?'<br>Maç sonucu: '+skor[0]+' – '+skor[1]:'';a.bitti(a.iki?ad(k)+' kazandı!':k?'Bilgisayar kazandı':'Kazandın!',neden+sk,a.iki||!k,1300);return;}
    hal='ara';var n=a.nokta(x,W/2,H/2,120);a.ucan(n,skor[0]+' – '+skor[1],'#ffd24a',1.2);a.halka(n,'#ffd24a',2);O.ses(a.iki||!k?'iyi':'kotu');a.durum(ad(k)+' eli aldı. Sıradaki el diziliyor');ilkV=1-ilkV;sonraEl(2600);
  }
  function sonraEl(ms){a.sure(function(){if(hal==='ara')elBaslat();},ms);}
  function durdu(){
    var r=sonuc(L,sira),b=T[0],n=a.nokta(x,W/2,H/2,90),giren=L.giren,i;
    if(mod==='bant'){
      if(r.sayi){puan[sira]++;a.ucan(n,'+1','#ffd24a',1);a.halka(n,'#ffd24a',1.8);O.ses('iyi');if(puan[sira]>=HEDEF){elBitti(sira,HEDEF+' sayıya ilk ulaşan oldu.');return;}}
      else{var bs=bantSay(L.dizi);mesaj=bs<0?'':bs?bs+' bantta kaldı.':'Banda değmeden vurdu.';sira=1-sira;onceKendi();}
      siraBasi();return;
    }
    function beyazKoy(){b.dus=0;b.u=b.v=b.a=b.b=b.c=0;b.x=BAS-40;b.y=H/2;for(i=0;i<400&&!bos(b.x,b.y);i++){b.x=K+R+rs()*((bas?BAS:W-K)-K-2*R);b.y=K+R+rs()*(H-2*K-2*R);}}
    if(mod==='tek'){
      acilis=bas=false;if(b.dus)beyazKoy();el=true;
      if(!T.some(function(t){return t.n&&!t.dus;})){a.kutla();O.ses('kazan');hal='ara';a.durum('Masayı temizledin!');sonraEl(1800);return;}
      siraBasi();return;
    }
    if(mod==='9'){ust3[sira]=r.faul?ust3[sira]+1:0;if(ust3[sira]>2){r.kazan=1-sira;r.uc=true;}}
    if(r.kazan>=0){elBitti(r.kazan,r.uc?'Üst üste üç faul yapıldı.':mod==='9'?'9 numara deliğe girdi.':r.kazan===sira?'Siyah 8 deliğe girdi.':'Siyah 8 '+(r.faul?'faullü vuruşta':'sırası gelmeden')+' girdi.');return;}
    if(r.geri){var e=T.filter(function(t){return t.n===r.geri;})[0];e.dus=0;e.u=e.v=e.a=e.b=e.c=0;e.x=745;e.y=H/2;while(T.some(function(t){return t!==e&&!t.dus&&M_.hypot(t.x-e.x,t.y-e.y)<2*R;}))e.x+=5;}
    if(r.grup){grup[sira]=r.grup;grup[1-sira]=3-r.grup;mesaj=ad(sira)+(r.grup===1?' düz topları':' çizgili topları')+' aldı.';a.ucan(n,r.grup===1?'Düz toplar':'Çizgili toplar','#ffd24a',.6);}
    else mesaj=r.faul?'Faul! '+r.faul+'.':'';
    if(r.faul){a.ucan(n,'FAUL','#ff7a66',.8);O.ses('kotu');a.salla();}
    if(!r.devam)sira=1-sira;
    if(r.faul){el=true;bas=acilis&&mod==='8';if(giren.indexOf(0)>=0||bas)beyazKoy();}
    acilis=false;siraBasi();
  }

  /* ---- Bilgisayar ---- */
  function oynat(S,q,l,dur){var i=0;vurus(S[0],q.A,q.g,q.e||0,q.f||0);while(i++<2600&&adim(S,M_.min(.012,8/(hizli(S)+1)),l))if(dur&&dur())break;}
  function dene(q){
    var eski=T,S=T.map(kop),l=olay(),p=0;
    if(mod==='bant'){
      var sy=function(A){var S=T.map(kop),l=olay();oynat(S,{A:A,g:q.g,e:q.e,f:q.f},l,function(){return bantSay(l.dizi)>=0;});return bantSay(l.dizi);},s0=sy(q.A);
      if(s0<bantN)return s0<0?-M_.random():s0;return 100+(sy(q.A+.006)>=bantN?50:0)+(sy(q.A-.006)>=bantN?50:0)-q.g*10;
    }
    oynat(S,q,l);T=S;var r=sonuc(l,sira);
    if(r.kazan>=0){T=eski;return r.kazan===sira?1e4:-1e4;}
    if(r.faul)p-=700;l.giren.forEach(function(n){if(n)p+=!grup[sira]||tur(n)===grup[sira]?130:-60;});
    if(r.devam){var c=adaylar()[0];if(c)p+=c.p*.06;}
    else if(!r.faul){var kk=kucuk();S.forEach(function(t){if(t.n&&!t.dus&&(mod==='9'?t.n===kk:grup[1-sira]&&tur(t.n)===grup[1-sira]))p+=M_.min(mod==='9'?40:12,M_.hypot(t.x-S[0].x,t.y-S[0].y)*(mod==='9'?.05:.015));});}
    T=eski;return p;
  }
  function acik(x0,y0,x1,y1,h){var l=M_.hypot(x1-x0,y1-y0)||1,dx=(x1-x0)/l,dy=(y1-y0)/l;return T.every(function(b){if(b.dus||h.indexOf(b)>=0)return true;var k=(b.x-x0)*dx+(b.y-y0)*dy;return k<0||k>l||M_.abs((b.x-x0)*dy-(b.y-y0)*dx)>2*R-.5;});}
  // Doğrudan sokulabilecek toplar, kolaydan zora
  function adaylar(){
    var t=T[0],c=[];
    T.forEach(function(b){if(!b.n||b.dus||!hedefMi(b.n,sira))return;DELIK.forEach(function(d,i){
      var X=d[0]+[10,0,-10][i%3],Y=d[1]+(i<3?1:-1)*(i%3===1?14:10),l=M_.hypot(X-b.x,Y-b.y),ux=(X-b.x)/l,uy=(Y-b.y)/l,hx=b.x-ux*2*R,hy=b.y-uy*2*R,m=M_.hypot(hx-t.x,hy-t.y)||1,k=((hx-t.x)*ux+(hy-t.y)*uy)/m;
      if(k<.22||i%3===1&&M_.abs(uy)<.5||!acik(t.x,t.y,hx,hy,[t,b])||!acik(b.x,b.y,X,Y,[t,b]))return;
      c.push({A:M_.atan2(hy-t.y,hx-t.x),g:M_.min(1,.2+(m*.35+l/k)/1500),p:k*900-l*.6-m*.35+500});
    });});
    return c.sort(function(p,q){return q.p-p.p;});
  }
  function bilgisayar(geri){ // geri verilirse (maçta yerine oynanan sınıf) masaya dokunmaz, vuruşu yazı olarak bildirir
    if(typeof geri!=='function')geri=null;
    if(insan()||hal!=='koy'&&hal!=='nisan')return;var b=T[0],i,l=[];
    if(hal==='koy'){
      if(!acilis){var en=-1e9,ex=b.x,ey=b.y;for(i=0;i<60;i++){var X=K+R+M_.random()*((bas?BAS:W-K)-K-2*R),Y=K+R+M_.random()*(H-2*K-2*R);if(!bos(X,Y))continue;b.x=X;b.y=Y;var c=adaylar()[0],p=c?c.p:-1;if(p>en){en=p;ex=X;ey=Y;}}b.x=ex;b.y=ey;}
      hal='nisan';if(!geri)el=false;nisanla();yaz();kirli=3;a.sure(function(){bilgisayar(geri);},500);return;
    }
    if(acilis)l=[{A:M_.atan2(H/2-b.y,745-b.x)+(M_.random()-.5)*.01,g:1}];
    else if(mod==='bant')for(i=0;i<[70,170,380][z];i++)l.push({A:M_.random()*6.283,g:.25+M_.random()*.55,e:(M_.random()-.5)*1.6,f:M_.random()*1.2-.4});
    else{
      adaylar().slice(0,[2,6,12][z]).forEach(function(c){l.push(c);if(z)l.push({A:c.A,g:M_.min(1,c.g*1.4)});if(z>1)l.push({A:c.A,g:c.g*1.1,f:-.8},{A:c.A,g:c.g,f:.8});});
      if(l.length<3){T.forEach(function(t){if(t.n&&!t.dus&&hedefMi(t.n,sira))l.push({A:M_.atan2(t.y-b.y,t.x-b.x),g:.45});});for(i=0;i<[14,40,110][z];i++)l.push({A:M_.random()*6.283,g:.3+M_.random()*.5});}
    }
    var iyi=l[0],en2=-1e9,n=0;
    (function parca(){
      if(hal!=='nisan'||insan())return;for(var s=Date.now();n<l.length&&Date.now()-s<14;n++){var p=dene(l[n]);if(p>en2){en2=p;iyi=l[n];}}
      if(n<l.length){a.sure(parca,10);return;}
      var h=iyi.A+(M_.random()+M_.random()-1)*(mod==='bant'?[.032,.016,.005]:[.034,.013,.0035])[z];
      if(geri){geri(kodla(h,iyi.g,iyi.e||0,iyi.f||0,el));return;}
      fx=iyi.e||0;fy=iyi.f||0;falsoYaz();don(h,function(){guc=iyi.g;cekBas(.3);});
    })();
  }

  /* ---- Nişan çizgisi: belli bir uzunlukta biter. Banttan sonrası ve beyazın çarpınca gideceği yön gösterilmez ---- */
  function yol(){
    var b=T[0],k=[aci,fx,fy,b.x,b.y,cekiyor||hal==='cek'?M_.round(guc*20):-1].join();if(k===yk)return yo;yk=k;
    var EN=[560,400,270][z],VB=[62,44,30][z],o=yo={b:[[b.x,b.y]],h:[],n:-1,son:false},S=T.map(kop),l=olay(),C=S[0],u=0,px=C.x,py=C.y;
    oynat(S,{A:aci,g:cekiyor||hal==='cek'?M_.max(.2,guc):.5,e:fx,f:fy},l,function(){
      if(l.ilk!==undefined){var q=T.filter(function(t){return t.n===l.ilk;})[0],t=S.filter(function(t){return t.n===l.ilk;})[0],A=M_.atan2(t.v,t.u);o.n=l.ilk;o.h=[[q.x+M_.cos(A)*R,q.y+M_.sin(A)*R],[q.x+M_.cos(A)*(R+VB),q.y+M_.sin(A)*(R+VB)]];return true;}
      if(l.dizi.length||C.dus){o.son=true;return true;}
      u+=M_.hypot(C.x-px,C.y-py);px=C.x;py=C.y;o.b.push([px,py]);return u>=EN;
    });
    o.g=[px,py];return o;
  }

  a.surer=function(){return hal!=='giris'&&!acilis;};
  a.kare(function(){},function(d){
    sesT-=d;
    if(hal==='cek'){cek-=d;kirli=2;if(cek<=0)vur();}
    if(hal==='yuru'){
      kirli=3;sure+=d;artik+=d;var h=!durgun,q;
      while(artik>0&&h){q=adimBoy();h=adim(T,q,L);artik-=q;if(!h)durgun=true;T.forEach(function(t){if(!t.dus&&(t.a||t.b||t.c))O.donM(M[t.n],t.a*q,t.b*q,t.c*q);});}
      if(!h&&sure>.2&&T.every(function(t){return !t.dus||t.dus>=2;}))durdu();
    }
    T.forEach(function(t){if(t.dus&&t.dus<2){t.dus=M_.min(2,t.dus+d*4);t.x+=(t.dx-t.x)*M_.min(1,d*14);t.y+=(t.dy-t.y)*M_.min(1,d*14);kirli=3;}});
    if(kirli>0){kirli--;ciz(x);}
    return hal==='nisan'||hal==='koy'||hal==='giris';
  });
  function masa(x){
    var i,g=x.createLinearGradient(0,0,0,H),r=RENK[renk],bn=mod==='bant';x.fillStyle='#3a1d0d';O.kutu(x,0,0,W,H,30);x.fill();
    g.addColorStop(0,'#8d5529');g.addColorStop(.5,'#6b3c1b');g.addColorStop(1,'#4f2a11');x.fillStyle=g;O.kutu(x,4,4,W-8,H-8,27);x.fill();
    x.strokeStyle='rgba(0,0,0,.12)';x.lineWidth=2;for(i=0;i<6;i++){x.beginPath();x.moveTo(40,8+i*3);x.bezierCurveTo(300,4+i*4,700,12+i*2.6,W-40,8+i*3);x.moveTo(40,H-25+i*3);x.bezierCurveTo(300,H-28+i*4,700,H-22+i*2.4,W-40,H-26+i*3.4);x.stroke();}
    x.fillStyle=r[4];x.fillRect(K-22,K-22,W-2*K+44,H-2*K+44);
    g=x.createRadialGradient(W/2,H/2,80,W/2,H/2,640);g.addColorStop(0,r[0]);g.addColorStop(1,r[1]);x.fillStyle=g;x.fillRect(K-6,K-6,W-2*K+12,H-2*K+12);
    x.strokeStyle='rgba(255,255,255,.17)';if(!bn){x.beginPath();x.moveTo(BAS,K);x.lineTo(BAS,H-K);x.stroke();}x.fillStyle='rgba(255,255,255,.35)';[745,BAS].forEach(function(X){x.beginPath();x.arc(X,H/2,3.5,0,7);x.fill();});
    if(!bn)DELIK.forEach(function(d,i){var r=i%3===1?25:29;x.fillStyle='#2b2b2b';x.beginPath();x.arc(d[0],d[1],r+4,0,7);x.fill();var q=x.createRadialGradient(d[0],d[1]+5,2,d[0],d[1],r);q.addColorStop(0,'#000');q.addColorStop(1,'#11161a');x.fillStyle=q;x.beginPath();x.arc(d[0],d[1],r,0,7);x.fill();});
    (bn?BANT2:BANT).forEach(function(p){
      function yol(){x.beginPath();p.forEach(function(q,i){x[i?'lineTo':'moveTo'](q[0],q[1]);});x.closePath();}
      x.fillStyle='rgba(0,0,0,.28)';x.save();x.translate(3,5);yol();x.fill();x.restore();x.fillStyle=r[2];yol();x.fill();x.strokeStyle=r[3];x.lineWidth=2.5;x.beginPath();x.moveTo(p[1][0],p[1][1]);x.lineTo(p[2][0],p[2][1]);x.stroke();
    });
    function elmas(X,Y){x.save();x.translate(X,Y);x.rotate(.785);x.fillRect(-4,-4,8,8);x.restore();}
    x.fillStyle='#f1dcae';for(i=1;i<8;i++)if(i!==4||bn){elmas(K+(W-2*K)*i/8,14);elmas(K+(W-2*K)*i/8,H-14);}for(i=1;i<4;i++){elmas(14,K+(H-2*K)*i/4);elmas(W-14,K+(H-2*K)*i/4);}
  }
  function ciz(x){
    O.sabit(x,'masa'+renk+(mod==='bant'),masa);
    var t=T[0],i,g,in_=hal==='nisan'&&insan(),tu=el&&in_;
    function cizgi(l,r,w){if(l.length<2)return;x.strokeStyle=r;x.lineWidth=w;x.beginPath();l.forEach(function(p,i){x[i?'lineTo':'moveTo'](p[0],p[1]);});x.stroke();}
    if(tu&&bas){x.fillStyle='rgba(255,255,255,.07)';x.fillRect(K,K,BAS-K,H-2*K);}
    x.fillStyle='rgba(0,0,0,.32)';T.forEach(function(b){if(b.dus)return;x.beginPath();x.ellipse(b.x+5,b.y+7,R*1.02,R*.92,.5,0,7);x.fill();});
    x.lineJoin=x.lineCap='round';var o=in_||hal==='cek'&&(insan()||mac&&sira===mac.ben)?yol():null;
    if(o){
      var gr=x.createLinearGradient(t.x,t.y,o.g[0],o.g[1]),uz=o.n>=0||o.son;gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(.6,'rgba(255,255,255,.75)');gr.addColorStop(1,uz?'rgba(255,255,255,.6)':'rgba(255,255,255,0)');cizgi(o.b,gr,2.4);
      if(o.n>=0){gr=x.createLinearGradient(o.h[0][0],o.h[0][1],o.h[1][0],o.h[1][1]);gr.addColorStop(0,'#ffd24a');gr.addColorStop(1,'rgba(255,210,74,.15)');cizgi(o.h,gr,3.2);}
    }
    T.forEach(function(b){var k=b.dus?2-b.dus:1;if(k<.1)return;x.globalAlpha=k;ciz3[b.n](x,b.x,b.y,R,M[b.n]);x.globalAlpha=1;});
    if(in_&&(mod==='9'||grup[sira])&&!acilis){x.strokeStyle='rgba(255,210,74,.6)';x.lineWidth=2;T.forEach(function(b){if(b.n&&!b.dus&&hedefMi(b.n,sira)){x.beginPath();x.arc(b.x,b.y,R+3.5,0,7);x.stroke();}});}
    if(tu&&!cekiyor||hal==='koy'){x.strokeStyle=x.fillStyle='#ffd24a';x.lineWidth=3;x.beginPath();x.arc(t.x,t.y,R+9,0,7);x.stroke();for(i=0;i<4;i++){x.save();x.translate(t.x,t.y);x.rotate(i*1.5708);x.beginPath();x.moveTo(R+22,0);x.lineTo(R+13,-6);x.lineTo(R+13,6);x.fill();x.restore();}}
    if(o&&(o.n>=0||o.son)){
      x.lineWidth=2;x.strokeStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(o.g[0],o.g[1],R-1,0,7);x.stroke();
    }
    if(tut&&tut.top)return;
    if(hal!=='nisan'&&hal!=='cek')return;
    var ger=24+guc*70;o=R+5+(hal==='cek'?(cek>.09?(.3-cek)/.21:cek/.09)*ger:4+guc*90);
    x.save();x.translate(t.x,t.y);x.rotate(aci);
    x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.moveTo(-o,6);x.lineTo(-o-430,10);x.lineTo(-o-430,21);x.lineTo(-o,11);x.fill();
    g=x.createLinearGradient(0,-7,0,7);g.addColorStop(0,'#f6dfb0');g.addColorStop(.45,'#dcb473');g.addColorStop(1,'#8d602c');x.fillStyle=g;x.beginPath();x.moveTo(-o-9,-3);x.lineTo(-o-280,-5.4);x.lineTo(-o-280,5.4);x.lineTo(-o-9,3);x.fill();
    g=x.createLinearGradient(0,-8,0,8);g.addColorStop(0,'#6a3a24');g.addColorStop(.4,'#3b1c10');g.addColorStop(1,'#140804');x.fillStyle=g;x.beginPath();x.moveTo(-o-280,-5.4);x.lineTo(-o-430,-7.5);x.lineTo(-o-430,7.5);x.lineTo(-o-280,5.4);x.fill();
    x.fillStyle='#e3c08a';x.fillRect(-o-292,-5.8,5,11.6);x.fillRect(-o-380,-7,4,14);x.fillStyle='#fbf8ee';x.fillRect(-o-9,-3.1,7,6.2);x.fillStyle='#3d7fd0';x.fillRect(-o-3,-3,3,6);x.restore();
  }
  if(mac){diz();oyunPaneli();ilkV=mac.rast(2);sira=ilkV;hal='nisan';siraBasi();}else giris();
}});
})();
