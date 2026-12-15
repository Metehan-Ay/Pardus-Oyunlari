/* Bilardo: 8 top kuralları. Toplar kayar, yuvarlanır, falso alır; bilgisayar da vuruşlarını aynı fizikle dener. */
(function(){
var W=1100,H=600,K=50,R=13,G=740,YF=62,BAS=300,M_=Math;
var DELIK=[[42,42],[W/2,32],[W-42,42],[42,H-42],[W/2,H-32],[W-42,H-42]],RN=['#f7f5ec','#f2bf27','#2457c5','#d9382c','#5d3396','#ee7a22','#1f8a50','#8a1f2d','#16191d'];
// Bantlar: köşe ağızları çapraz, orta ağızlar dik
var BANT=[],m0=W/2;
[[K+36,m0-31,-24,6],[m0+31,W-K-36,-6,24]].forEach(function(q){BANT.push([[q[0]+q[2],K-24],[q[0],K],[q[1],K],[q[1]+q[3],K-24]],[[q[0]+q[2],H-K+24],[q[0],H-K],[q[1],H-K],[q[1]+q[3],H-K+24]]);});
BANT.push([[K-24,K+12],[K,K+36],[K,H-K-36],[K-24,H-K-12]],[[W-K+24,K+12],[W-K,K+36],[W-K,H-K-36],[W-K+24,H-K-12]]);
var DOGRU=[];BANT.forEach(function(p){for(var i=0;i<3;i++)DOGRU.push([p[i][0],p[i][1],p[i+1][0],p[i+1][1]]);});
// u,v hız; a,b,c üç eksende dönüş hızı; dus 0 masada, 1-2 arası düşüyor, 2 gitti
function yeniTop(n,x,y){return{n:n,x:x,y:y,u:0,v:0,a:0,b:0,c:0,dus:0};}
/* Küçük bir zaman adımı. L olay kaydı: ilk değilen top, bant, giren toplar */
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
    for(j=0;j<6;j++){
      var q=DELIK[j],px=t.x-q[0],py=t.y-q[1];
      if(px*px+py*py<(j%3===1?441:625)||((t.x<20||t.y<20||t.x>W-20||t.y>H-20)&&px*px+py*py<3600)){t.dus=1;t.dx=q[0];t.dy=q[1];L.giren.push(t.n);if(L.gir)L.gir(t);break;}
    }
    if(t.dus)continue;
    for(j=0;j<DOGRU.length;j++){
      var l=DOGRU[j],ex=l[2]-l[0],ey=l[3]-l[1],f=M_.max(0,M_.min(1,((t.x-l[0])*ex+(t.y-l[1])*ey)/(ex*ex+ey*ey))),nx=t.x-l[0]-ex*f,ny=t.y-l[1]-ey*f,m=M_.sqrt(nx*nx+ny*ny);
      if(m>=R||!m)continue;
      nx/=m;ny/=m;t.x+=nx*(R-m);t.y+=ny*(R-m);var vn=t.u*nx+t.v*ny;if(vn>=0)continue;
      var vt=-t.u*ny+t.v*nx,f2=(vt-t.c*R)*.14;t.u-=1.82*vn*nx-f2*ny;t.v-=1.82*vn*ny+f2*nx;t.c=t.c*.6+vt*.25/R;t.a*=.55;t.b*=.55;
      if(L.ilk!==undefined)L.bant=true;if(L.carp&&vn<-60)L.carp(-vn,1);
    }
  }
  for(i=0;i<n;i++){
    var p=T[i];if(p.dus)continue;
    for(j=i+1;j<n;j++){
      var r=T[j],dx=r.x-p.x;if(r.dus||dx>26||dx<-26)continue;var dy=r.y-p.y,z=dx*dx+dy*dy;if(z>=4*R*R||!z)continue;
      z=M_.sqrt(z);dx/=z;dy/=z;var o=(2*R-z)/2;p.x-=dx*o;p.y-=dy*o;r.x+=dx*o;r.y+=dy*o;
      var g=((p.u-r.u)*dx+(p.v-r.v)*dy)*.975;if(g<=0)continue;
      p.u-=g*dx;p.v-=g*dy;r.u+=g*dx;r.v+=g*dy;hareket=true;if(L.ilk===undefined&&(!p.n||!r.n))L.ilk=p.n||r.n;if(L.carp&&g>15)L.carp(g,0);
    }
  }
  return hareket;
}
function hizli(T){var m=0;T.forEach(function(t){if(!t.dus)m=M_.max(m,M_.abs(t.u)+M_.abs(t.v));});return m;}
function vurus(t,A,g,fx,fy){var h=120+g*g*2150+g*250,w=1.9*fy*.5*h/R;t.u=M_.cos(A)*h;t.v=M_.sin(A)*h;t.a=-M_.sin(A)*w;t.b=M_.cos(A)*w;t.c=-.8*fx*h/R;}
function tur(n){return n===8?3:n<8?1:2;}

O.ekle({id:'bilardo',ad:'Bilardo',tur:'masa',iki:true,renk:'#1f6b4f',nasil:'8 top: masada parmağını sürükleyip nişan al, gücü ayarla, VUR. Önce kendi grubunu, en son siyah 8’i sok.',
ikon:'<rect x="6" y="20" width="88" height="60" rx="8" fill="#6b3f22"/><rect x="13" y="27" width="74" height="46" fill="#1f8a5f"/><g fill="#0a1016"><circle cx="14" cy="28" r="5"/><circle cx="50" cy="26" r="5"/><circle cx="86" cy="28" r="5"/><circle cx="14" cy="72" r="5"/><circle cx="50" cy="74" r="5"/><circle cx="86" cy="72" r="5"/></g><circle cx="60" cy="50" r="9" fill="#16191d"/><circle cx="60" cy="50" r="4.500" fill="#fff"/><circle cx="76" cy="42" r="6" fill="#ffb41f"/><circle cx="75" cy="59" r="6" fill="#d9382c"/><circle cx="34" cy="50" r="7" fill="#fff"/><path d="M4 50h21" stroke="#e3c08a" stroke-width="4"/>',
basla:function(a){
  var T,M,ciz3,sira=0,grup=[0,0],acilis=true,hal='koy',bas=true,aci=0,guc=.55,fx=0,fy=0,cek=0,L=null,bitti=false,mesaj='',sesT=0,sure=0,kirli=5;
  // Topun yüzeyi: iki kutupta numara, çizgililerde beyaz başlıklar, beyaz topta dönüşü gösteren noktalar
  function doku(n){
    if(!n)return function(x,y,z){return x*x+y*y<.02||x*x+z*z<.02||y*y+z*z<.02?0xd9382c:0xf7f5ec;};
    var c=parseInt(RN[n>8?n-8:n].slice(1),16),q=document.createElement('canvas');q.width=q.height=48;var g=q.getContext('2d');g.font='bold 30px Ubuntu,"DejaVu Sans",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n,24,26);var D=g.getImageData(0,0,48,48).data;
    return function(x,y,z){
      if(x*x+y*y<.2){var i=M_.floor(24+(z>0?x:-x)*52),j=M_.floor(24+y*52);return i>=0&&j>=0&&i<48&&j<48&&D[(j*48+i)*4+3]>110?0x15181c:0xfbfaf4;}
      return n>8&&M_.abs(y)>.56?0xf7f5ec:c;
    };
  }
  (function(){
    // Dizilim: siyah 8 ortada, arka iki köşede farklı gruplar
    var y=[],s=O.karistir([1,2,3,4,5,6,7,9,10,11,12,13,14,15]),i,j;
    function cek1(g){for(var k=0;k<s.length;k++)if(tur(s[k])===g)return s.splice(k,1)[0];}
    for(i=0;i<5;i++)for(j=0;j<=i;j++)y.push([i,j-i/2]);
    var son=O.karistir([cek1(1),cek1(2)]);T=[yeniTop(0,BAS-40,H/2)];
    y.forEach(function(p,k){T.push(yeniTop(k===4?8:k===10?son[0]:k===14?son[1]:s.pop(),745+p[0]*R*1.745,H/2+p[1]*R*2.015));});
    M={};ciz3={};T.forEach(function(t){var m=O.birimM();O.donM(m,(M_.random()-.5)*.9,(M_.random()-.5)*.9,(M_.random()-.5)*2);M[t.n]=m;ciz3[t.n]=O.top3(doku(t.n));});
  })();
  function insan(){return a.iki||!sira;}
  function ad(s){return a.iki?['1. oyuncu','2. oyuncu'][s]:['Sen','Bilgisayar'][s];}
  function kalan(g){return T.filter(function(t){return t.n&&!t.dus&&tur(t.n)===g;}).length;}
  function hedefMi(n,s){var g=grup[s];if(!g)return n!==8;return kalan(g)?tur(n)===g:n===8;}

  /* ---- Yan panel: oyuncular, falso, ince ayar, güç ---- */
  var x=a.tuval(W,H,basti),ky=O.el('',a.panel());ky.style.width='100%';a.boyut(function(){kirli=5;});
  var oy=[O.el('oyuncu',ky),O.el('oyuncu',ky)],alt=O.el('',ky);alt.style.cssText='display:flex;align-items:center;margin:.3rem 0';
  var falso=O.el('',alt,O.svg('<circle cx="50" cy="50" r="46" fill="#f7f5ec"/><circle cx="50" cy="50" r="46" fill="none" stroke="#93a7b8" stroke-width="3"/><path d="M50 12v76M12 50h76" stroke="#c9d2da" stroke-width="2"/><circle class="fn" cx="50" cy="50" r="10" fill="#d9382c"/>'));falso.style.cssText='width:9rem;height:9rem;flex:none;margin:0 .5rem';
  var ok=O.el('tuslar',alt);ok.style.gridTemplateColumns='1fr 1fr';
  [-1,1].forEach(function(y){var t=O.el('tus',ok,O.ok(y<0?270:90));t.style.minHeight='5.4rem';O.tut(t,function(){if(hazir())aci+=y*.0035;kirli=3;});});
  O.el('not',ok,'Soldaki topta beyazın neresine vuracağını seç (falso).').style.cssText='grid-column:span 2;font-size:1rem;margin:.2rem .3rem';
  var gc=O.el('cubukayar',ky,'<b></b>'),vb=O.el('tus',ky,'VUR');vb.style.cssText+=';background:#3fbf7f;color:#0a1016;min-height:6.4rem;font-size:2.4rem';
  function hazir(){return hal==='nisan'&&insan()&&!a.bittiMi();}
  function gucYaz(){gc.firstChild.style.width=(1-guc)*96+'%';}
  function falsoYaz(){var e=falso.querySelector('.fn');e.setAttribute('cx',50+fx*34);e.setAttribute('cy',50-fy*34);}
  O.surukle(gc,function(t,X){if(!hazir())return;var r=gc.getBoundingClientRect();guc=M_.max(.06,M_.min(1,(X-r.left)/r.width));gucYaz();kirli=3;});
  O.surukle(falso,function(t,X,Y){if(!hazir())return;var r=falso.getBoundingClientRect();fx=((X-r.left)/r.width*2-1)*1.45;fy=(1-(Y-r.top)/r.height*2)*1.45;var m=M_.hypot(fx,fy);if(m>1){fx/=m;fy/=m;}if(m<.2)fx=fy=0;falsoYaz();});
  O.dokun(vb,function(){if(a.bittiMi()||!insan())return;if(hal==='koy'){hal='nisan';nisanla();yaz();}else if(hal==='nisan')cekBas();});
  function cekBas(){hal='cek';cek=.3;yaz();}
  function bos(X,Y){if(X<K+R||X>(bas?BAS:W-K-R)||Y<K+R||Y>H-K-R)return false;return T.every(function(t){return !t.n||t.dus||M_.hypot(t.x-X,t.y-Y)>2*R+1;});}
  function tasi(X,Y){X=M_.max(K+R,M_.min(bas?BAS:W-K-R,X));Y=M_.max(K+R,M_.min(H-K-R,Y));if(bos(X,Y)){T[0].x=X;T[0].y=Y;kirli=3;}}
  function basti(X,Y){
    if(!insan())return;if(hal==='koy')tasi(X,Y);
    else if(hal==='nisan'&&M_.hypot(X-T[0].x,Y-T[0].y)>18){aci=M_.atan2(Y-T[0].y,X-T[0].x);kirli=3;}
  }
  x.sur=function(t,X,Y){if(t===1)basti(X,Y);};
  function yaz(){
    [0,1].forEach(function(s){
      var g=grup[s],h='';
      if(g)for(var i=1;i<8;i++)(function(n){h+='<i style="background:'+(g===1?RN[i]:'linear-gradient(#f7f5ec 24%,'+RN[i]+' 24%,'+RN[i]+' 76%,#f7f5ec 76%)')+(T.some(function(t){return t.n===n&&!t.dus;})?'':';opacity:.15')+'"></i>';})(g===1?i:i+8);
      oy[s].className='oyuncu'+(sira===s&&!bitti?' sirada':'');oy[s].innerHTML='<span>'+ad(s)+'</span>'+(h||'<small style="color:#93a7b8">grup belli değil</small>');
    });
    vb.innerHTML=hal==='koy'?'TAMAM':'VUR';vb.style.opacity=(hal==='koy'||hal==='nisan')&&insan()?1:.35;
    var g=grup[sira],is=hal==='koy'?(insan()?'beyazı yerine koy':'beyazı yerleştiriyor'):!g?(acilis?'açılış vuruşu':'masa açık, istediğin grubu sok'):kalan(g)?(g===1?'düz toplar':'çizgili toplar'):'siyah 8';
    a.durum((mesaj?mesaj+' &nbsp; ':'')+ad(sira)+': '+is);
  }
  function nisanla(){
    var t=T[0],en=1e9;T.forEach(function(b){if(!b.n||b.dus||!hedefMi(b.n,sira))return;var d=M_.hypot(b.x-t.x,b.y-t.y);if(d<en){en=d;aci=M_.atan2(b.y-t.y,b.x-t.x);}});
    if(acilis)aci=M_.atan2(H/2-t.y,745-t.x);kirli=3;
  }
  function siraBasi(){fx=fy=0;falsoYaz();guc=acilis?.95:.5;gucYaz();if(hal==='nisan')nisanla();yaz();kirli=5;if(!insan())a.sure(bilgisayar,600);}
  function vur(){
    L={giren:[],ilk:undefined,bant:false,
      carp:function(g,b){if(sesT<=0){sesT=.03;O.gurultu(b?.07:.035,b?700:4200,M_.min(.55,g/(b?1500:900)));}},
      gir:function(t){O.nota(120,.25);O.gurultu(.2,500,.35);var n=a.nokta(x,t.x,t.y,46);if(t.n){a.patla(n,RN[t.n>8?t.n-8:t.n],16);a.halka(n,'#ffd24a',1.3);}else a.halka(n,'#e8503f',1.6);}};
    vurus(T[0],aci,guc,fx,fy);O.gurultu(.07,2600,.3+guc*.4);hal='yuru';sure=0;
  }

  /* ---- 8 top kuralları ---- */
  // Vuruş başlarken oyuncunun masada kendi topu var mıydı?
  function vardi(s,g){return T.some(function(t){return t.n&&tur(t.n)===grup[s]&&(!t.dus||g.indexOf(t.n)>=0);});}
  function sonuc(l,s){
    var g=l.giren,r={faul:'',devam:false,kazan:-1,grup:0,sekiz:g.indexOf(8)>=0},benim=g.filter(function(n){return n&&n!==8;});
    if(g.indexOf(0)>=0)r.faul='Beyaz deliğe girdi';
    else if(l.ilk===undefined)r.faul='Hiçbir topa değmedi';
    else if(!acilis&&!(grup[s]?(vardi(s,g)?tur(l.ilk)===grup[s]:l.ilk===8):l.ilk!==8))r.faul=grup[s]?'Önce kendi topuna değmeliydi':'Önce siyah 8’e değdi';
    else if(!l.bant&&!g.length)r.faul='Hiçbir top banda değmedi';
    if(r.sekiz&&!acilis){r.kazan=grup[s]&&!vardi(s,g)&&!r.faul?s:1-s;return r;}
    if(r.faul)return r;
    if(!grup[s]){if(benim.length&&!acilis)r.grup=tur(benim[0]);r.devam=benim.length>0;}
    else r.devam=benim.some(function(n){return tur(n)===grup[s];});
    return r;
  }
  function durdu(){
    var r=sonuc(L,sira),b=T[0];
    if(r.kazan>=0){
      bitti=true;hal='son';yaz();var k=r.kazan;
      a.bitti(a.iki?ad(k)+' kazandı!':k?'Bilgisayar kazandı':'Kazandın!',k===sira?'Siyah 8 deliğe girdi.':'Siyah 8 '+(r.faul?'faullü vuruşta':'sırası gelmeden')+' girdi.',a.iki||!k,1300);return;
    }
    if(r.sekiz){var e=T.filter(function(t){return t.n===8;})[0];e.dus=0;e.u=e.v=e.a=e.b=e.c=0;e.x=745;e.y=H/2;while(T.some(function(t){return t!==e&&!t.dus&&M_.hypot(t.x-e.x,t.y-e.y)<2*R;}))e.x+=5;}
    var n=a.nokta(x,W/2,H/2,90);
    if(r.grup){grup[sira]=r.grup;grup[1-sira]=3-r.grup;mesaj=ad(sira)+(r.grup===1?' düz topları':' çizgili topları')+' aldı.';a.ucan(n,r.grup===1?'Düz toplar':'Çizgili toplar','#ffd24a',.6);}
    else mesaj=r.faul?'Faul! '+r.faul+'.':'';
    if(r.faul){a.ucan(n,'FAUL','#ff7a66',.8);O.ses('kotu');a.salla();}
    if(!r.devam)sira=1-sira;
    hal='nisan';
    if(r.faul){
      hal='koy';bas=acilis;var dustu=L.giren.indexOf(0)>=0;b.dus=0;b.u=b.v=b.a=b.b=b.c=0;
      if(dustu||bas){b.x=BAS-40;b.y=H/2;for(var i=0;i<400&&!bos(b.x,b.y);i++){b.x=K+R+M_.random()*((bas?BAS:W-K)-K-2*R);b.y=K+R+M_.random()*(H-2*K-2*R);}}
    }
    acilis=false;siraBasi();
  }

  /* ---- Bilgisayar ---- */
  function dene(q){
    var eski=T,S=T.map(function(t){return{n:t.n,x:t.x,y:t.y,u:0,v:0,a:0,b:0,c:0,dus:t.dus};}),l={giren:[],ilk:undefined,bant:false},i=0,p=0;
    vurus(S[0],q.A,q.g,0,q.f||0);
    while(i++<2600&&adim(S,M_.min(.012,8/(hizli(S)+1)),l));
    T=S;var r=sonuc(l,1);
    if(r.kazan>=0){T=eski;return r.kazan?1e4:-1e4;}
    if(r.faul)p-=700;l.giren.forEach(function(n){if(n)p+=!grup[1]||tur(n)===grup[1]?130:-60;});
    if(r.devam){var c=adaylar()[0];if(c)p+=c.p*.06;}
    else if(!r.faul)S.forEach(function(t){if(t.n&&!t.dus&&grup[0]&&tur(t.n)===grup[0])p+=M_.min(12,M_.hypot(t.x-S[0].x,t.y-S[0].y)*.015);});
    T=eski;return p;
  }
  function acik(x0,y0,x1,y1,h){var l=M_.hypot(x1-x0,y1-y0)||1,dx=(x1-x0)/l,dy=(y1-y0)/l;return T.every(function(b){if(b.dus||h.indexOf(b)>=0)return true;var k=(b.x-x0)*dx+(b.y-y0)*dy;return k<0||k>l||M_.abs((b.x-x0)*dy-(b.y-y0)*dx)>2*R-.5;});}
  // Doğrudan sokulabilecek toplar, kolaydan zora
  function adaylar(){
    var t=T[0],c=[];
    T.forEach(function(b){if(!b.n||b.dus||!hedefMi(b.n,1))return;DELIK.forEach(function(d,i){
      var X=d[0]+[10,0,-10][i%3],Y=d[1]+(i<3?1:-1)*(i%3===1?14:10),l=M_.hypot(X-b.x,Y-b.y),ux=(X-b.x)/l,uy=(Y-b.y)/l,hx=b.x-ux*2*R,hy=b.y-uy*2*R,m=M_.hypot(hx-t.x,hy-t.y)||1,k=((hx-t.x)*ux+(hy-t.y)*uy)/m;
      if(k<.22||i%3===1&&M_.abs(uy)<.5||!acik(t.x,t.y,hx,hy,[t,b])||!acik(b.x,b.y,X,Y,[t,b]))return;
      c.push({A:M_.atan2(hy-t.y,hx-t.x),g:M_.min(1,.2+(m*.35+l/k)/1500),p:k*900-l*.6-m*.35+500});
    });});
    return c.sort(function(p,q){return q.p-p.p;});
  }
  function bilgisayar(){
    var b=T[0],i,l=[];
    if(hal==='koy'){
      if(!acilis){var en=-1e9,ex=b.x,ey=b.y;for(i=0;i<60;i++){var X=K+R+M_.random()*((bas?BAS:W-K)-K-2*R),Y=K+R+M_.random()*(H-2*K-2*R);if(!bos(X,Y))continue;b.x=X;b.y=Y;var c=adaylar()[0],p=c?c.p:-1;if(p>en){en=p;ex=X;ey=Y;}}b.x=ex;b.y=ey;}
      hal='nisan';yaz();kirli=3;a.sure(bilgisayar,500);return;
    }
    if(acilis)l=[{A:M_.atan2(H/2-b.y,745-b.x)+(M_.random()-.5)*.01,g:1}];
    else{
      adaylar().slice(0,[2,6,12][a.z]).forEach(function(c){l.push(c);if(a.z)l.push({A:c.A,g:M_.min(1,c.g*1.4)});if(a.z>1)l.push({A:c.A,g:c.g*1.1,f:-.8},{A:c.A,g:c.g,f:.8});});
      if(l.length<3){T.forEach(function(t){if(t.n&&!t.dus&&hedefMi(t.n,1))l.push({A:M_.atan2(t.y-b.y,t.x-b.x),g:.45});});for(i=0;i<[14,26,44][a.z];i++)l.push({A:M_.random()*6.283,g:.3+M_.random()*.5});}
    }
    var iyi=l[0],en2=-1e9,n=0;
    (function parca(){
      for(var s=Date.now();n<l.length&&Date.now()-s<14;n++){var p=dene(l[n]);if(p>en2){en2=p;iyi=l[n];}}
      if(n<l.length){a.sure(parca,10);return;}
      var h=iyi.A+(M_.random()+M_.random()-1)*[.034,.013,.0035][a.z],y0=aci,f=M_.atan2(M_.sin(h-y0),M_.cos(h-y0)),k=0;guc=iyi.g;fy=iyi.f||0;gucYaz();falsoYaz();
      (function don(){k=M_.min(1,k+.07);aci=y0+f*k*(2-k);kirli=3;a.sure(k<1?don:cekBas,k<1?30:350);})();
    })();
  }

  a.kare(function(){},function(d){
    sesT-=d;
    if(hal==='cek'){cek-=d;kirli=2;if(cek<=0)vur();}
    if(hal==='yuru'){
      kirli=3;sure+=d;var k=d,h=true;
      while(k>0&&h){var q=M_.min(k,.008,7/(hizli(T)+1));h=adim(T,q,L);k-=q;T.forEach(function(t){if(!t.dus&&(t.a||t.b||t.c))O.donM(M[t.n],t.a*q,t.b*q,t.c*q);});}
      if(!h&&sure>.2&&T.every(function(t){return !t.dus||t.dus>=2;}))durdu();
    }
    T.forEach(function(t){if(t.dus&&t.dus<2){t.dus=M_.min(2,t.dus+d*4);t.x+=(t.dx-t.x)*M_.min(1,d*14);t.y+=(t.dy-t.y)*M_.min(1,d*14);kirli=3;}});
    if(kirli>0){kirli--;ciz(x);}
    return hal==='nisan'||hal==='koy';
  });
  function masa(x){
    var i,g=x.createLinearGradient(0,0,0,H);x.fillStyle='#3a1d0d';O.kutu(x,0,0,W,H,30);x.fill();
    g.addColorStop(0,'#8d5529');g.addColorStop(.5,'#6b3c1b');g.addColorStop(1,'#4f2a11');x.fillStyle=g;O.kutu(x,4,4,W-8,H-8,27);x.fill();
    x.strokeStyle='rgba(0,0,0,.12)';x.lineWidth=2;for(i=0;i<6;i++){x.beginPath();x.moveTo(40,8+i*3);x.bezierCurveTo(300,4+i*4,700,12+i*2.6,W-40,8+i*3);x.moveTo(40,H-25+i*3);x.bezierCurveTo(300,H-28+i*4,700,H-22+i*2.4,W-40,H-26+i*3.4);x.stroke();}
    x.fillStyle='#0d5a3c';x.fillRect(K-22,K-22,W-2*K+44,H-2*K+44);
    g=x.createRadialGradient(W/2,H/2,80,W/2,H/2,640);g.addColorStop(0,'#24a06c');g.addColorStop(1,'#127046');x.fillStyle=g;x.fillRect(K-6,K-6,W-2*K+12,H-2*K+12);
    x.strokeStyle='rgba(255,255,255,.17)';x.beginPath();x.moveTo(BAS,K);x.lineTo(BAS,H-K);x.stroke();x.fillStyle='rgba(255,255,255,.35)';[745,BAS].forEach(function(X){x.beginPath();x.arc(X,H/2,3.5,0,7);x.fill();});
    DELIK.forEach(function(d,i){var r=i%3===1?25:29;x.fillStyle='#2b2b2b';x.beginPath();x.arc(d[0],d[1],r+4,0,7);x.fill();var q=x.createRadialGradient(d[0],d[1]+5,2,d[0],d[1],r);q.addColorStop(0,'#000');q.addColorStop(1,'#11161a');x.fillStyle=q;x.beginPath();x.arc(d[0],d[1],r,0,7);x.fill();});
    BANT.forEach(function(p){
      function yol(){x.beginPath();p.forEach(function(q,i){x[i?'lineTo':'moveTo'](q[0],q[1]);});x.closePath();}
      x.fillStyle='rgba(0,0,0,.28)';x.save();x.translate(3,5);yol();x.fill();x.restore();x.fillStyle='#1c8a5a';yol();x.fill();x.strokeStyle='#35b57e';x.lineWidth=2.5;x.beginPath();x.moveTo(p[1][0],p[1][1]);x.lineTo(p[2][0],p[2][1]);x.stroke();
    });
    function elmas(X,Y){x.save();x.translate(X,Y);x.rotate(.785);x.fillRect(-4,-4,8,8);x.restore();}
    x.fillStyle='#f1dcae';for(i=1;i<8;i++)if(i!==4){elmas(K+(W-2*K)*i/8,14);elmas(K+(W-2*K)*i/8,H-14);}for(i=1;i<4;i++){elmas(14,K+(H-2*K)*i/4);elmas(W-14,K+(H-2*K)*i/4);}
  }
  function ciz(x){
    O.sabit(x,'masa',masa);
    var t=T[0],i,g,C=M_.cos(aci),S=M_.sin(aci);
    if(hal==='koy'&&bas){x.fillStyle='rgba(255,255,255,.07)';x.fillRect(K,K,BAS-K,H-2*K);}
    x.fillStyle='rgba(0,0,0,.32)';T.forEach(function(b){if(b.dus)return;x.beginPath();x.ellipse(b.x+5,b.y+7,R*1.02,R*.92,.5,0,7);x.fill();});
    T.forEach(function(b){var k=b.dus?2-b.dus:1;if(k<.1)return;x.globalAlpha=k;ciz3[b.n](x,b.x,b.y,R,M[b.n]);x.globalAlpha=1;});
    if(hal==='nisan'&&insan()&&grup[sira]){x.strokeStyle='rgba(255,210,74,.6)';x.lineWidth=2;T.forEach(function(b){if(b.n&&!b.dus&&hedefMi(b.n,sira)){x.beginPath();x.arc(b.x,b.y,R+3.5,0,7);x.stroke();}});}
    if(hal==='koy'){x.strokeStyle=x.fillStyle='#ffd24a';x.lineWidth=3;x.beginPath();x.arc(t.x,t.y,R+9,0,7);x.stroke();for(i=0;i<4;i++){x.save();x.translate(t.x,t.y);x.rotate(i*1.5708);x.beginPath();x.moveTo(R+22,0);x.lineTo(R+13,-6);x.lineTo(R+13,6);x.fill();x.restore();}}
    if(hal==='nisan'){
      var en=1e9,b=null;T.forEach(function(q){if(!q.n||q.dus)return;var ex=q.x-t.x,ey=q.y-t.y,k=ex*C+ey*S,y=ex*ex+ey*ey-k*k;if(k>0&&y<4*R*R){var m=k-M_.sqrt(4*R*R-y);if(m<en){en=m;b=q;}}});
      var d=M_.min(C>0?(W-K-R-t.x)/C:C<0?(K+R-t.x)/C:1e9,S>0?(H-K-R-t.y)/S:S<0?(K+R-t.y)/S:1e9);if(d<en){en=d;b=null;}
      var X=t.x+C*en,Y=t.y+S*en,yan=b&&!hedefMi(b.n,sira)&&!acilis;
      x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=2;if(en>2*R){x.beginPath();x.moveTo(t.x+C*R,t.y+S*R);x.lineTo(X-C*R,Y-S*R);x.stroke();}
      x.strokeStyle=yan?'#ff6a55':'rgba(255,255,255,.9)';x.beginPath();x.arc(X,Y,R-1,0,7);x.stroke();
      if(yan){x.beginPath();x.moveTo(X-7,Y-7);x.lineTo(X+7,Y+7);x.moveTo(X+7,Y-7);x.lineTo(X-7,Y+7);x.stroke();}
      else if(b){
        var c=M_.atan2(b.y-Y,b.x-X),u=[170,85,36][a.z],k=R+8+u*M_.cos(c-aci),tn=c+(M_.sin(aci-c)>0?1.5708:-1.5708),sn=u*.6*M_.abs(M_.sin(aci-c));
        x.strokeStyle='#ffd24a';x.lineWidth=2.5;x.beginPath();x.moveTo(b.x+M_.cos(c)*R,b.y+M_.sin(c)*R);x.lineTo(b.x+M_.cos(c)*k,b.y+M_.sin(c)*k);x.stroke();
        if(a.z<2){x.strokeStyle='rgba(255,255,255,.5)';x.beginPath();x.moveTo(X,Y);x.lineTo(X+M_.cos(tn)*sn,Y+M_.sin(tn)*sn);x.stroke();}
      }
    }
    if(hal!=='nisan'&&hal!=='cek')return;
    var ger=24+guc*70,o=R+5+(hal==='cek'?(cek>.09?(.3-cek)/.21:cek/.09)*ger:4+guc*46);
    x.save();x.translate(t.x,t.y);x.rotate(aci);
    x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.moveTo(-o,6);x.lineTo(-o-430,10);x.lineTo(-o-430,21);x.lineTo(-o,11);x.fill();
    g=x.createLinearGradient(0,-7,0,7);g.addColorStop(0,'#f6dfb0');g.addColorStop(.45,'#dcb473');g.addColorStop(1,'#8d602c');x.fillStyle=g;x.beginPath();x.moveTo(-o-9,-3);x.lineTo(-o-280,-5.4);x.lineTo(-o-280,5.4);x.lineTo(-o-9,3);x.fill();
    g=x.createLinearGradient(0,-8,0,8);g.addColorStop(0,'#6a3a24');g.addColorStop(.4,'#3b1c10');g.addColorStop(1,'#140804');x.fillStyle=g;x.beginPath();x.moveTo(-o-280,-5.4);x.lineTo(-o-430,-7.5);x.lineTo(-o-430,7.5);x.lineTo(-o-280,5.4);x.fill();
    x.fillStyle='#e3c08a';x.fillRect(-o-292,-5.8,5,11.6);x.fillRect(-o-380,-7,4,14);x.fillStyle='#fbf8ee';x.fillRect(-o-9,-3.1,7,6.2);x.fillStyle='#3d7fd0';x.fillRect(-o-3,-3,3,6);x.restore();
  }
  siraBasi();
}});
})();
