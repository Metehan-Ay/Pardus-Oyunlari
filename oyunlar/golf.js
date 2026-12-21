/* Mini Golf. Gerçek ölçülere yakın: top 4,3 cm, delik oynanış için biraz geniş tutuldu, kulvar genişliği yaklaşık bir metre (1 m = 110 birim).
   Kurallar: delik başına en çok 10 vuruş, sokulamazsa 11 yazılır; suya düşen top bir ceza vuruşuyla vurulduğu yere döner;
   ilk vuruşu önceki deliğin en iyisi yapar, sonra deliğe en uzak top oynar. Toplar birbirine çarpar.
   Parkurlar her delikte yeniden kurulur: kum, gölet, tümsek, çukur, rampa, direk, yel değirmeni, kayan taş, boru, ara duvar. */
(function(){
var M=Math,W=960,H=560,K=120,R=6.4,CUP=19,GC=20,GS=12,CS=1.15,TH=9,ROLL=62,MAXV=430,DL=9,SINIR=10;
var RENK=[[246,246,242],[255,214,72],[255,140,60],[255,120,170],[90,170,255],[110,214,120]],RAD=['Beyaz','Sarı','Turuncu','Pembe','Mavi','Yeşil'];
var TEMA=[
 {ad:'Bahçe',cim:'#3c8a43',ray:['#4a2f19','#8f6239','#c99a66'],zemin:'cim',z:'#355f2c',gece:0},
 {ad:'Park',cim:'#2f7f4c',ray:['#55595e','#8d939a','#c7ccd1'],zemin:'tas',z:'#8f8a80',gece:0},
 {ad:'Sahil',cim:'#2e8a6a',ray:['#8b8478','#e6e1d6','#ffffff'],zemin:'kum',z:'#d9c49a',gece:0},
 {ad:'Kış',cim:'#3a7f52',ray:['#3f3226','#7a5c40','#b08a62'],zemin:'kar',z:'#e3ebf0',gece:0},
 {ad:'Akşam',cim:'#357a40',ray:['#3a2414','#7d5330','#b88554'],zemin:'cim',z:'#2c4f27',gece:1}
];
/* ---- Dokular: kenarları birleşen küçük karolar, desen olarak döşenir ---- */
var DOKU={};
function doku(ad,ren,gr,lif,leke){
  if(DOKU[ad])return DOKU[ad];var S=192,c=document.createElement('canvas');c.width=c.height=S;var x=c.getContext('2d');
  x.fillStyle=ren;x.fillRect(0,0,S,S);var i;
  for(i=0;i<(leke||0);i++){var a=M.random()*S,b=M.random()*S,r=10+M.random()*30,k=M.random()<.5?'0,0,0':'255,255,255';for(var u=-1;u<=1;u++)for(var v=-1;v<=1;v++){var g=x.createRadialGradient(a+u*S,b+v*S,0,a+u*S,b+v*S,r);g.addColorStop(0,'rgba('+k+',.06)');g.addColorStop(1,'rgba('+k+',0)');x.fillStyle=g;x.fillRect(a+u*S-r,b+v*S-r,r*2,r*2);}}
  x.lineCap='round';x.lineWidth=.8;
  for(i=0;i<(lif||0);i++){var a=M.random()*S,b=M.random()*S,t=M.random()*6.3,l=1.5+M.random()*2.5;x.strokeStyle=M.random()<.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.09)';
    x.beginPath();for(var u=-1;u<=1;u++)for(var v=-1;v<=1;v++){x.moveTo(a+u*S,b+v*S);x.lineTo(a+u*S+M.cos(t)*l,b+v*S+M.sin(t)*l);}x.stroke();}
  var d=x.getImageData(0,0,S,S),p=d.data;for(i=0;i<p.length;i+=4){var n=(M.random()-.5)*gr;p[i]+=n;p[i+1]+=n;p[i+2]+=n;}x.putImageData(d,0,0);
  return DOKU[ad]=c;
}
function desen(x,c){return x.createPattern(c,'repeat');}
function karisik(c,t){var r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16);return 'rgb('+M.round(r*t)+','+M.round(g*t)+','+M.round(b*t)+')';}
/* ---- Parkur ---- */
function yolBul(L){
  for(var dene=0;dene<500;dene++){
    var bas=[O.rast(2),1+O.rast(GS-2)],yol=[bas],gor={};gor[bas]=1;var adim=0;
    var ok=(function ara(){
      if(yol.length===L)return true;if(++adim>3000)return false;var s=yol[yol.length-1],y=O.karistir([[1,0],[0,1],[-1,0],[0,-1]]);
      if(yol.length>1&&M.random()<.5){var o=yol[yol.length-2],d=[s[0]-o[0],s[1]-o[1]];y.sort(function(a){return a[0]===d[0]&&a[1]===d[1]?-1:1;});}
      for(var i=0;i<4;i++){var n=[s[0]+y[i][0],s[1]+y[i][1]];if(n[0]<0||n[1]<0||n[0]>=GC||n[1]>=GS||gor[n])continue;gor[n]=1;yol.push(n);if(ara())return true;yol.pop();delete gor[n];}
      return false;
    })();
    if(!ok)continue;
    var xs=yol.map(function(c){return c[0];}),ys=yol.map(function(c){return c[1];}),gx=M.max.apply(null,xs)-M.min.apply(null,xs)+1,gy=M.max.apply(null,ys)-M.min.apply(null,ys)+1;
    if(dene<400&&(gx/gy<1.1||gx/gy>3.2))continue; // ekran yatay, parkur da öyle
    return yol;
  }
  return [[0,2],[1,2],[2,2],[3,2]];
}
function parkur(z,no){
  var L=[5,8,11][z]+O.rast([3,4,5][z]),yol=yolBul(L),hucre={},bag={},oda=[],i,tema=TEMA[(no+O.rast(2))%TEMA.length];
  function k(c){return c[0]+','+c[1];}function bagla(a,b){bag[k(a)+'|'+k(b)]=bag[k(b)+'|'+k(a)]=1;}
  yol.forEach(function(c,i){hucre[k(c)]={c:c,i:i};if(i)bagla(yol[i-1],c);});
  yol.forEach(function(c,i){if(!i||i===yol.length-1||M.random()>[.15,.25,.3][z])return;var y=O.karistir([[1,0],[0,1],[-1,0],[0,-1]]);
    for(var j=0;j<4;j++){var n=[c[0]+y[j][0],c[1]+y[j][1]];if(n[0]<0||n[1]<0||n[0]>=GC||n[1]>=GS||hucre[k(n)])continue;hucre[k(n)]={c:n,i:i,oda:1};bagla(c,n);oda.push(n);break;}});
  function m(c){return[c[0]*K+K/2,c[1]*K+K/2];}
  // Duvarlar: bağlı olmayan her hücre kenarı
  var duvar=[],gor={};
  Object.keys(hucre).forEach(function(kk){var c=hucre[kk].c,x0=c[0]*K,y0=c[1]*K;
    [[1,0,x0+K,y0,x0+K,y0+K],[-1,0,x0,y0,x0,y0+K],[0,1,x0,y0+K,x0+K,y0+K],[0,-1,x0,y0,x0+K,y0]].forEach(function(s){
      var n=[c[0]+s[0],c[1]+s[1]];if(hucre[k(n)]&&bag[kk+'|'+k(n)])return;var a=[s[2],s[3],s[4],s[5]].join(',');if(gor[a])return;gor[a]=1;duvar.push([s[2],s[3],s[4],s[5]]);});});
  // Dönemeçlerin dış köşesine eğik takoz: gerçek parkurlardaki gibi top köşede ölmez, sekerek döner
  var takoz=[];
  yol.forEach(function(c,i){if(!i||i===yol.length-1)return;var a=[yol[i-1][0]-c[0],yol[i-1][1]-c[1]],b=[yol[i+1][0]-c[0],yol[i+1][1]-c[1]];if(a[0]===-b[0]&&a[1]===-b[1])return;
    var dx=-(a[0]+b[0]),dy=-(a[1]+b[1]),cx=c[0]*K+K/2+dx*K/2,cy=c[1]*K+K/2+dy*K/2,u=K*.3;
    if(hucre[k([c[0]+dx,c[1]])]&&bag[k(c)+'|'+k([c[0]+dx,c[1]])]||hucre[k([c[0],c[1]+dy])]&&bag[k(c)+'|'+k([c[0],c[1]+dy])])return;
    takoz.push({p:[[cx,cy],[cx-dx*u,cy],[cx,cy-dy*u]]});duvar.push([cx-dx*u,cy,cx,cy-dy*u,1]);});
  // Engeller: en çok biri bir hücrede
  var ozel=[],dolu={},n=M.round(([1,2,4][z]+O.rast([2,3,3][z]))*L/[6,9,12][z]);dolu[k(yol[0])]=dolu[k(yol[yol.length-1])]=1;
  function duz(i){if(i<1||i>=yol.length-1)return null;var a=yol[i-1],b=yol[i+1];if(a[1]===b[1])return 'y';if(a[0]===b[0])return 'd';return null;}
  function bos(sart){var l=O.karistir(O.dizi(yol.length,function(i){return i;}));for(var j=0;j<l.length;j++){var i=l[j];if(i<1||i>yol.length-2||dolu[k(yol[i])])continue;if(sart&&!sart(i))continue;return i;}return -1;}
  function ileri(i){var a=yol[i],b=i===yol.length-1?[2*a[0]-yol[i-1][0],2*a[1]-yol[i-1][1]]:yol[i+1];return[b[0]-a[0],b[1]-a[1]];}
  var tipler=O.karistir(['kum','su','tepe','rampa','direk','degirmen','kayan','boru','ara','kum','cukur','direk','rampa','su','degirmen','kayan'].concat(z?['tepe','boru']:[]));
  for(var t=0;t<tipler.length&&ozel.length<n;t++){
    var T=tipler[t],q=null,c,mm,f;
    if(T==='su'&&oda.length&&M.random()<.6){var od=oda.filter(function(c){return !dolu[k(c)];});if(od.length){c=O.sec(od);mm=m(c);dolu[k(c)]=1;q={t:'su',x:mm[0]+(M.random()-.5)*16,y:mm[1]+(M.random()-.5)*16,r:K*.34};}}
    if(!q){
      i=bos(/degirmen|kayan|ara|su/.test(T)?duz:null);if(i<0)continue;c=yol[i];mm=m(c);f=ileri(i);dolu[k(c)]=1;
      if(T==='kum')q={t:'kum',x:mm[0]+(M.random()-.5)*30,y:mm[1]+(M.random()-.5)*30,rx:K*(.2+M.random()*.1),ry:K*(.14+M.random()*.08),a:M.random()*3.14};
      else if(T==='su'){var s=M.random()<.5?1:-1,yan=duz(i)==='y'?[0,s]:[s,0];q={t:'su',x:mm[0]+yan[0]*K*.36,y:mm[1]+yan[1]*K*.36,r:K*.26};}
      else if(T==='tepe'||T==='cukur')q={t:T,x:mm[0],y:mm[1],s:K*.24,g:[55,75,95][z]*(T==='cukur'?.8:1)};
      else if(T==='rampa'){var y=M.random()<.6?f:[-f[0],-f[1]];if(M.random()<.3)y=[f[1],f[0]];q={t:'rampa',x:mm[0]-K/2,y:mm[1]-K/2,u:y[0],v:y[1],g:[38,52,66][z]};}
      else if(T==='direk'){var l=[[0,0]],sy=1+O.rast(z+1);if(sy===2)l=[[-.22,-.22],[.22,.22]];if(sy>=3)l=[[0,-.25],[-.24,.18],[.24,.18]];q={t:'direk',l:l.map(function(p){return[mm[0]+p[0]*K,mm[1]+p[1]*K];}),r:9};}
      else if(T==='degirmen')q={t:'degirmen',x:mm[0],y:mm[1],l:K*.43,w:[.9,1.3,1.8][z]*(M.random()<.5?1:-1),f:M.random()*6};
      else if(T==='kayan')q={t:'kayan',x:mm[0],y:mm[1],d:duz(i),a:K/2-TH/2-15,w:[1,1.4,1.9][z],f:M.random()*6,b:13};
      else if(T==='ara'){var s=M.random()<.5?-1:1,u=K*.48;q=duz(i)==='y'?{t:'ara',x0:mm[0],y0:mm[1]+s*K/2,x1:mm[0],y1:mm[1]+s*(K/2-u)}:{t:'ara',x0:mm[0]+s*K/2,y0:mm[1],x1:mm[0]+s*(K/2-u),y1:mm[1]};duvar.push([q.x0,q.y0,q.x1,q.y1]);}
      else if(T==='boru'){var j=-1;for(var e=i+2;e<yol.length-1;e++)if(!dolu[k(yol[e])]){j=e;break;}if(j<0){delete dolu[k(c)];continue;}dolu[k(yol[j])]=1;var m2=m(yol[j]),f2=ileri(j);
        q={t:'boru',x:mm[0]+(M.random()-.5)*30,y:mm[1]+(M.random()-.5)*30,X:m2[0]-f2[0]*K*.25,Y:m2[1]-f2[1]*K*.25,u:f2[0],v:f2[1],r:13};}
    }
    if(q)ozel.push(q);
  }
  var bas=m(yol[0]),son=m(yol[yol.length-1]),ld=ileri(yol.length-1);
  var donus=0;for(i=2;i<yol.length;i++)if(yol[i][0]-yol[i-1][0]!==yol[i-1][0]-yol[i-2][0]||yol[i][1]-yol[i-1][1]!==yol[i-1][1]-yol[i-2][1])donus++;
  var zor=ozel.filter(function(q){return /su|degirmen|kayan|tepe|cukur/.test(q.t);}).length;
  var par=M.max(2,M.min(4,2+(yol.length>=6||donus>=2?1:0)+(yol.length>=9||zor>=3&&donus>=2?1:0)));
  var delik=[son[0]+ld[0]*K*.1+(M.random()-.5)*K*.35,son[1]+ld[1]*K*.1+(M.random()-.5)*K*.35];
  // Görüş: parkur ekrana sığıyorsa sabit; büyükse kamera sıradaki topu izler
  var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;Object.keys(hucre).forEach(function(kk){var c=hucre[kk].c;x0=M.min(x0,c[0]*K);y0=M.min(y0,c[1]*K);x1=M.max(x1,c[0]*K+K);y1=M.max(y1,c[1]*K+K);});
  var s=M.min(W/(x1-x0+90),H/(y1-y0+90),1.45),sabit=s>=.95,gx0,gy0,gx1,gy1,cam;
  if(sabit){cam={s:s,x:W/2-(x0+x1)/2*s,y:H/2-(y0+y1)/2*s};gx0=-cam.x/s;gy0=-cam.y/s;gx1=(W-cam.x)/s;gy1=(H-cam.y)/s;}
  else{s=CS;var mx=M.max(140,(W/s-(x1-x0))/2+20),my=M.max(140,(H/s-(y1-y0))/2+20);gx0=x0-mx;gy0=y0-my;gx1=x1+mx;gy1=y1+my;cam={s:s,x:W/2-bas[0]*s,y:H/2-bas[1]*s};}
  // Çevre süsleri: kulvarın dışında çalı, ağaç, taş, çiçek tarhı
  var sus=[],sn=M.min(110,M.round(34*(gx1-gx0)*(gy1-gy0)/(W*H/(s*s))));
  function yakin(X,Y,r){for(var kk in hucre){var c=hucre[kk].c;if(X+r>c[0]*K-14&&X-r<c[0]*K+K+14&&Y+r>c[1]*K-14&&Y-r<c[1]*K+K+14)return true;}return false;}
  for(i=0;i<sn*6&&sus.length<sn;i++){var X=gx0+M.random()*(gx1-gx0),Y=gy0+M.random()*(gy1-gy0),tt=O.sec(['cali','cali','agac','tas','tarh']),r=tt==='agac'?34+M.random()*20:tt==='cali'?14+M.random()*12:tt==='tas'?6+M.random()*8:20+M.random()*10;
    if(yakin(X,Y,r*.8))continue;if(sus.some(function(o){return M.hypot(o.x-X,o.y-Y)<(o.r+r)*.8;}))continue;sus.push({t:tt,x:X,y:Y,r:r,s:M.random()*1000,rk:O.rast(4)});}
  return{cam:cam,sabit:sabit,kutu:[x0,y0,x1,y1],yol:yol,hucre:hucre,duvar:duvar,takoz:takoz,ozel:ozel,tee:bas,delik:delik,par:par,sus:sus,tema:tema,son:yol.length-1,gor:[gx0,gy0,gx1,gy1]};
}
O.ekle({id:'golf',ad:'Mini Golf',tur:'hareket',iki:true,ikiZor:true,kisi:6,renk:'#2f7a43',
nasil:'Topu tut, ters yöne çek ve bırak: ne kadar çekersen o kadar sert vurur. Boş yeri sürükleyince kamera kayar. Dokuz deliği en az vuruşla bitir.',
ikon:'<defs><radialGradient id="gfb" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#b9c2c9"/></radialGradient></defs><ellipse cx="50" cy="74" rx="40" ry="15" fill="#2f8a4a"/><ellipse cx="60" cy="74" rx="9" ry="4" fill="#0c140e"/><path d="M60 74V16" stroke="#e9edf0" stroke-width="2.6"/><path d="M61 16l22 7-22 8z" fill="#d94a3a"/><circle cx="31" cy="67" r="8" fill="url(#gfb)"/>',
basla:function(a){
  var KISI=a.kisi,no=0,P=null,toplar=[],sira=0,kart=O.dizi(KISI,function(){return[];}),pars=[],hal='bekle',cek=null,saat=0,mesaj='',mt=0,pc=O.parca(),onur=O.dizi(KISI,function(i){return i;});
  function ad(i){return RAD[i];}
  function np(X,Y,b){var c=P.cam;return a.nokta(x,X*c.s+c.x,Y*c.s+c.y,(b||50)*c.s);}
  function rgb(c,t,al){return 'rgba('+M.round(M.min(255,c[0]*t))+','+M.round(M.min(255,c[1]*t))+','+M.round(M.min(255,c[2]*t))+','+(al===undefined?1:al)+')';}
  // Kamera: büyük parkurda sıradaki topa yumuşakça kayar, kayarken vuruş alınmaz; köşedeki küçük haritaya dokununca oraya bakılır
  var pan=null,panTut=false,kayiyor=false,mini=null,kay=null;
  function icMini(X,Y){return mini&&X>mini.x-8&&X<mini.x+mini.w+8&&Y>mini.y-8&&Y<mini.y+mini.h+8;}
  function panaGit(X,Y){var k=P.kutu;pan=[k[0]+M.max(0,M.min(mini.w,X-mini.x))/mini.s,k[1]+M.max(0,M.min(mini.h,Y-mini.y))/mini.s];}
  function odak(){if(pan)return pan;var b=toplar[sira];return b.yer||b.goster?[b.x,b.y]:P.tee;}
  function kamera(d){
    if(P.sabit){kayiyor=false;return;}var c=P.cam,f=odak(),G=P.gor,s=c.s,vw=W/s,vh=H/s;
    var fx=M.max(G[0]+vw/2,M.min(G[2]-vw/2,f[0])),fy=M.max(G[1]+vh/2,M.min(G[3]-vh/2,f[1])),tx=W/2-fx*s,ty=H/2-fy*s,k=1-M.exp(-d*(hal==='gidiyor'?5:3.2));
    if(kay&&pan)k=1;kayiyor=!pan&&M.hypot(tx-c.x,ty-c.y)>18;c.x+=(tx-c.x)*k;c.y+=(ty-c.y)*k;
  }
  var x=a.tuval(W,H,function(X,Y){
    if(icMini(X,Y)){panTut=true;panaGit(X,Y);O.ses('tik');return;}
    // Topu tutup çekince vuruş; başka bir yeri sürükleyince kamera kayar
    var b=toplar[sira],c=P.cam,bx=b.x*c.s+c.x,by=b.y*c.s+c.y;
    if(hal==='nisan'&&!kayiyor&&M.hypot(X-bx,Y-by)<70){cek={x:X,y:Y,X:X,Y:Y};return;}
    if(!P.sabit)kay={X:X,Y:Y,cx:(W/2-c.x)/c.s,cy:(H/2-c.y)/c.s};});
  x.sur=function(t,X,Y){if(panTut){panaGit(X,Y);if(t===2)panTut=false;return;}
    if(kay){var G=P.gor,s=P.cam.s,vw=W/s/2,vh=H/s/2;pan=[M.max(G[0]+vw,M.min(G[2]-vw,kay.cx-(X-kay.X)/s)),M.max(G[1]+vh,M.min(G[3]-vh,kay.cy-(Y-kay.Y)/s))];if(t===2)kay=null;return;}
    if(!cek)return;cek.X=X;cek.Y=Y;if(t===2){var g=guc();cek=null;if(g.g<.04)return;vur(g);}};
  function guc(){var dx=cek.x-cek.X,dy=cek.y-cek.Y,l=M.hypot(dx,dy),g=M.min(1,l/180);return{g:g,a:M.atan2(dy,dx),v:25+M.pow(g,1.3)*(MAXV-25)};}
  function vur(g){
    pan=null;var b=toplar[sira];b.u=M.cos(g.a)*g.v;b.v=M.sin(g.a)*g.v;b.yer=true;
    toplar.forEach(function(o){o.once={x:o.x,y:o.y};o.dur=false;o.itik=false;});b.vurus++;hal='gidiyor';
    O.nota(1900,.018);O.gurultu(.035,2600,.18+g.g*.35);yaz();
  }
  function yeniDelik(){
    P=parkur(a.z,no);pars[no]=P.par;pan=null;zk='';
    if(!P.sabit){var kk=P.kutu,kw=kk[2]-kk[0],kh=kk[3]-kk[1],ms=M.min(220/kw,130/kh);mini={x:16,y:H-16-kh*ms,w:kw*ms,h:kh*ms,s:ms};}else mini=null;
    toplar=O.dizi(KISI,function(i){var n=[M.random()-.5,M.random()-.5,M.random()],l=M.hypot(n[0],n[1],n[2]);return{p:i,x:P.tee[0],y:P.tee[1],u:0,v:0,vurus:0,yer:false,bitti:false,dus:0,su:0,boru:null,n:[n[0]/l,n[1]/l,n[2]/l],once:null};});
    mesaj=(no+1)+'. delik  ·  Par '+P.par;mt=2.4;siradaki();
  }
  // Önce başlama vuruşları önceki deliğin sırasıyla, sonra deliğe en uzak kalan top
  function kalan(b){var c=P.hucre[M.floor(b.x/K)+','+M.floor(b.y/K)],i=c?c.i:0;return (P.son-i)*K+M.hypot(b.x-P.delik[0],b.y-P.delik[1])*.5;}
  function siradaki(){
    var acik=toplar.filter(function(b){return !b.bitti;});
    if(!acik.length){hal='bekle';a.sure(karne,1000);return;}
    var bek=onur.filter(function(p){return !toplar[p].bitti&&!toplar[p].yer;});
    if(bek.length)sira=bek[0];else{acik.sort(function(p,q){return kalan(q)-kalan(p);});sira=acik[0].p;}
    var b=toplar[sira];if(!b.yer){b.x=P.tee[0];b.y=P.tee[1];b.goster=true;toplar.forEach(function(o){if(o!==b&&o.yer&&!o.bitti&&M.hypot(o.x-b.x,o.y-b.y)<R*2+1){var A=M.atan2(o.y-b.y,o.x-b.x)||1;o.x=b.x+M.cos(A)*(R*2+2);o.y=b.y+M.sin(A)*(R*2+2);}});}
    pan=null;hal='nisan';yaz();
  }
  function toplam(p){return kart[p].reduce(function(s,v){return s+(v||0);},0);}
  function yaz(){var b=toplar[sira];a.durum((no+1)+'/'+DL+' · Par '+P.par+(KISI>1?' · Sıra: '+ad(sira):'')+' · Vuruş '+b.vurus+(KISI>1?'':' · Toplam '+(toplam(0)+b.vurus)));}
  function soktu(b){
    b.bitti=true;kart[b.p][no]=b.vurus;var f=b.vurus-P.par,s=b.vurus===1?'Tek vuruşta!':f<=-2?'Kartal':f===-1?'Birdie':f===0?'Par':f===1?'Bogey':f===2?'Çift bogey':'+'+f;
    a.ucan(np(P.delik[0],P.delik[1]-26,70),(KISI>1?ad(b.p)+' · ':'')+s,b.vurus===1?'#ffd24a':f<0?'#a6f0c6':'#e8edf2',.75);
    if(b.vurus===1)a.patla(np(P.delik[0],P.delik[1],60),'#ffd24a',26);else if(f<0)a.patla(np(P.delik[0],P.delik[1],50),'#a6f0c6',14);
  }
  function sirala(){return O.dizi(KISI,function(i){return i;}).sort(function(p,q){return toplam(p)-toplam(q)||p-q;});}
  function karne(){
    // Sonraki deliğin ilk vuruşu: bu delikte en az vuran (eşitlikte önceki sıra korunur)
    var es=onur.slice();onur.sort(function(p,q){return (kart[p][no]||9)-(kart[q][no]||9)||es.indexOf(p)-es.indexOf(q);});
    var p=O.el('perde',a.kok),k=O.el('sonuc golfkarne',p),son=no===DL-1,tp=0,i;for(i=0;i<=no;i++)tp+=pars[i];
    var h='<h2>'+(son?'Parkur bitti':(no+1)+'. delik bitti')+'</h2><table><tr><th></th>'+O.dizi(DL,function(i){return '<th>'+(i+1)+'</th>';}).join('')+'<th>Top.</th><th>±</th></tr><tr><td>Par</td>'+O.dizi(DL,function(i){return '<td>'+(pars[i]||'')+'</td>';}).join('')+'<td>'+tp+'</td><td></td></tr>';
    sirala().forEach(function(q,s){var f=toplam(q)-tp;h+='<tr><td><i class="golfnok" style="background:'+rgb(RENK[q],1)+'"></i>'+(KISI>1?(s+1)+'. '+ad(q):'Vuruş')+'</td>'+O.dizi(DL,function(i){var v=kart[q][i];return '<td class="'+(v===undefined?'':v<pars[i]?'iyi':v>pars[i]?'kotu':'')+'">'+(v===undefined?'':v)+'</td>';}).join('')+'<td><b>'+toplam(q)+'</b></td><td class="'+(f<0?'iyi':f>0?'kotu':'')+'">'+(f>0?'+':'')+f+'</td></tr>';});
    k.innerHTML=h+'</table>';var d=O.el('',k);
    if(son){var dg=O.el('dugme ana',d,'<span>Sonucu gör</span>');O.dokun(dg,function(){O.ses('tik');p.remove();bitir();});return;}
    var dg2=O.el('dugme ana',d,'<span>'+(no+2)+'. deliğe geç</span>');O.dokun(dg2,function(){O.ses('tik');p.remove();no++;yeniDelik();});
  }
  function bitir(){
    var tp=pars.reduce(function(s,v){return s+v;},0);
    if(KISI>1){var s=sirala(),t=toplam(s[0]),es=s.filter(function(q){return toplam(q)===t;});
      a.bitti(es.length>1?es.map(ad).join(' ve ')+' berabere':ad(s[0])+' kazandı!',s.map(function(q,i){return (i+1)+'. '+ad(q)+' '+toplam(q);}).join(' · ')+' · Par '+tp,true,900);return;}
    var f=toplam(0)-tp;a.bitti('Parkur bitti',toplam(0)+' vuruş, par '+tp+' ('+(f>0?'+':'')+f+'). '+a.rekor(f,true),f<=0,900);
  }
  /* ---- Fizik ---- */
  var top=null;
  function kutuIci(q,X,Y){return X>=q.x&&X<q.x+K&&Y>=q.y&&Y<q.y+K;}
  // Top ile kalın çizgi: e sekme katsayısı; vx,vy engelin o noktadaki hızı
  function carp(x0,y0,x1,y1,th,e,vx,vy){
    var dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy,t=L?M.max(0,M.min(1,((top.x-x0)*dx+(top.y-y0)*dy)/L)):0,px=x0+dx*t,py=y0+dy*t,ex=top.x-px,ey=top.y-py,d=M.hypot(ex,ey);
    if(d>=R+th||d===0)return false;var nx=ex/d,ny=ey/d;vx=vx||0;vy=vy||0;var ru=top.u-vx,rv=top.v-vy,vn=ru*nx+rv*ny;
    top.x=px+nx*(R+th);top.y=py+ny*(R+th);
    if(vn<0){var tu=ru-vn*nx,tv=rv-vn*ny;top.u=vx+tu*.93-vn*e*nx;top.v=vy+tv*.93-vn*e*ny;if(-vn>40)tok(-vn);}
    return true;
  }
  var sonTok=0;function tok(v){if(saat-sonTok<.05)return;sonTok=saat;O.nota(150+M.min(160,v*.35),.05);O.gurultu(.03,900,M.min(.45,v/700));}
  function egim(X,Y){ // eğimin topa verdiği ivme (aşağı doğru)
    var g=[0,0];
    P.ozel.forEach(function(q){
      if(q.t==='rampa'&&kutuIci(q,X,Y)){g[0]-=q.u*q.g;g[1]-=q.v*q.g;}
      else if(q.t==='tepe'||q.t==='cukur'){var dx=X-q.x,dy=Y-q.y,r2=dx*dx+dy*dy,s2=q.s*q.s;if(r2<5.76*s2){var f=q.g/(q.s*.6065)*M.exp(-r2/(2*s2))*(q.t==='tepe'?1:-1);g[0]+=dx*f;g[1]+=dy*f;}}
    });
    return g;
  }
  function kumda(X,Y){var s=false;P.ozel.forEach(function(q){if(q.t==='kum'){var cx=X-q.x,cy=Y-q.y,c=M.cos(q.a),sn=M.sin(q.a),u=(cx*c+cy*sn)/q.rx,v=(-cx*sn+cy*c)/q.ry;if(u*u+v*v<1)s=true;}});return s;}
  function adim(b,d){
    top=b;
    var g=egim(b.x,b.y),sur=kumda(b.x,b.y)?720:ROLL,hz=M.hypot(b.u,b.v),gl=M.hypot(g[0],g[1]);
    if(hz<6&&gl<sur*.55){b.u=b.v=0;return;} // hafif eğimde durur, dik eğimde kayar
    b.u+=g[0]*d;b.v+=g[1]*d;hz=M.hypot(b.u,b.v);
    if(hz>0){var y=M.max(0,hz-sur*d)*(1-.12*d);b.u*=y/hz;b.v*=y/hz;}
    var ox=b.x,oy=b.y;b.x+=b.u*d;b.y+=b.v*d;
    // Yuvarlanma: topun üstündeki çizgi dönerek ilerler (Rodrigues dönüşü)
    var yl=M.hypot(b.x-ox,b.y-oy);if(yl>0){var ax=-(b.y-oy)/yl,ay=(b.x-ox)/yl,an=yl/R,c=M.cos(an),s=M.sin(an),n=b.n,dt=ax*n[0]+ay*n[1];
      var cr=[ay*n[2],-ax*n[2],ax*n[1]-ay*n[0]];b.n=[n[0]*c+cr[0]*s+ax*dt*(1-c),n[1]*c+cr[1]*s+ay*dt*(1-c),n[2]*c+cr[2]*s];}
    P.duvar.forEach(function(w){carp(w[0],w[1],w[2],w[3],TH/2,.72);});
    P.ozel.forEach(function(q){
      if(q.t==='direk')q.l.forEach(function(p){carp(p[0],p[1],p[0],p[1],q.r,.8);});
      else if(q.t==='degirmen'||q.t==='kayan')engel(q);
      else if(q.t==='su'&&!b.su&&M.hypot(b.x-q.x,b.y-q.y)<q.r-R*.4)suya(b);
      else if(q.t==='boru'&&!b.boru&&M.hypot(b.x-q.x,b.y-q.y)<q.r-R*.3){var h=M.hypot(b.u,b.v);if(h<380){b.boru={t:0,q:q,v:M.max(90,M.min(320,h*.9))};O.gurultu(.25,300,.35);O.nota(110,.2);}}
    });
    if(b.su||b.boru)return;
    // Delik: üstünden geçen top kenara doğru eğilir; yeterince yavaşsa düşer
    var dx=P.delik[0]-b.x,dy=P.delik[1]-b.y,dd=M.hypot(dx,dy);hz=M.hypot(b.u,b.v);
    if(dd<CUP){var kap=300*M.sqrt(M.max(0,1-dd*dd/(CUP*CUP)))+110;
      if(dd<CUP-R*.4&&hz<kap){b.dus=.001;b.u*=.3;b.v*=.3;O.nota(640,.04);O.nota(420,.06,.05);O.nota(300,.08,.11);O.gurultu(.08,1200,.25);return;}
      b.u+=dx/(dd||1)*520*(dd/CUP)*d;b.v+=dy/(dd||1)*520*(dd/CUP)*d;}
  }
  // Dönen kanat ve kayan taş: hızlarını topa aktarır; duran topu da iter
  function engel(q){var b=top;
    if(q.t==='degirmen'){var A=q.f+saat*q.w;for(var j=0;j<4;j++){var aa=A+j*M.PI/2,ex=M.cos(aa),ey=M.sin(aa),t=M.max(0,M.min(q.l,(b.x-q.x)*ex+(b.y-q.y)*ey));
      carp(q.x,q.y,q.x+ex*q.l,q.y+ey*q.l,4.5,.6,-ey*q.w*t,ex*q.w*t);}carp(q.x,q.y,q.x,q.y,7,.6);}
    else{var o=M.sin(q.f+saat*q.w)*q.a,ov=M.cos(q.f+saat*q.w)*q.a*q.w,bx=q.d==='y'?q.x:q.x+o,by=q.d==='y'?q.y+o:q.y,vx=q.d==='y'?0:ov,vy=q.d==='y'?ov:0,s=q.b;
      carp(bx-s,by-s,bx+s,by-s,1,.6,vx,vy);carp(bx+s,by-s,bx+s,by+s,1,.6,vx,vy);carp(bx+s,by+s,bx-s,by+s,1,.6,vx,vy);carp(bx-s,by+s,bx-s,by-s,1,.6,vx,vy);}
  }
  function duranlar(){ // hareket etmeyen toplara dönen engellerin çarpması
    toplar.forEach(function(b){if(!b.yer||b.bitti||b.dus||b.su||b.boru||b.u||b.v)return;top=b;
      P.ozel.forEach(function(q){if(q.t==='degirmen'||q.t==='kayan')engel(q);});
      if(b.u||b.v){b.dur=false;if(hal==='nisan'){b.itik=true;cek=null;hal='gidiyor';}}});
  }
  function suya(b){
    b.su=.8;b.sx=b.x;b.sy=b.y;b.u=b.v=0;O.gurultu(.3,500,.4);O.nota(180,.12);pc.sac(b.x,b.y,'#cfeaff',12,90);
    if(b.p===sira&&!b.itik){b.vurus++;a.ucan(np(b.x,b.y-22,50),'Ceza +1','#9fd4ff',.6);}
  }
  function carpis(){
    for(var i=0;i<KISI;i++)for(var j=i+1;j<KISI;j++){var p=toplar[i],q=toplar[j];if(!p.yer||!q.yer||p.bitti||q.bitti||p.dus||q.dus||p.su||q.su||p.boru||q.boru)continue;
      var dx=q.x-p.x,dy=q.y-p.y,d=M.hypot(dx,dy);if(d>=R*2||d===0)continue;var nx=dx/d,ny=dy/d,ic=(R*2-d)/2;p.x-=nx*ic;p.y-=ny*ic;q.x+=nx*ic;q.y+=ny*ic;
      var vn=(p.u-q.u)*nx+(p.v-q.v)*ny;if(vn>0){var e=vn*(1+.9)/2;p.u-=e*nx;p.v-=e*ny;q.u+=e*nx;q.v+=e*ny;if(vn>25){O.nota(2300,.015);O.gurultu(.02,3500,M.min(.4,vn/600));}}}
  }
  yeniDelik();
  a.kare(function(d){
    saat+=d;mt-=d;
    if(hal==='nisan'||hal==='gidiyor')duranlar();
    if(hal!=='gidiyor')return;
    var en=0;toplar.forEach(function(b){if(b.yer&&!b.bitti)en=M.max(en,M.hypot(b.u,b.v));});
    var n=M.max(1,M.min(40,M.ceil(en*d/2.5)));
    for(var i=0;i<n;i++){toplar.forEach(function(b){if(!b.yer||b.bitti||b.dus||b.su||b.boru)return;if(b.u||b.v||!b.dur&&M.hypot.apply(null,egim(b.x,b.y))>ROLL*.55)adim(b,d/n);});carpis();}
    var bitmedi=false;
    toplar.forEach(function(b){
      if(b.dus){b.dus+=d;b.x+=(P.delik[0]-b.x)*M.min(1,d*16);b.y+=(P.delik[1]-b.y)*M.min(1,d*16);if(b.dus>.3&&!b.bitti)soktu(b);if(b.dus<.45)bitmedi=true;return;}
      if(b.su){b.su-=d;if(b.su<=0){b.su=0;b.x=b.once.x;b.y=b.once.y;}else bitmedi=true;return;}
      if(b.boru){b.boru.t+=d;bitmedi=true;var q=b.boru.q,T=.35+M.hypot(q.X-q.x,q.Y-q.y)/900;if(b.boru.t>=T){b.x=q.X+q.u*(q.r+R+2);b.y=q.Y+q.v*(q.r+R+2);b.u=q.u*b.boru.v;b.v=q.v*b.boru.v;b.boru=null;O.gurultu(.12,600,.3);}return;}
      if(b.yer&&!b.bitti&&(b.u||b.v)){b.kt=(b.kt||0)+d;if(b.kt>.5){if(M.hypot(b.x-(b.kx||0),b.y-(b.ky||0))<2.5){b.u=b.v=0;b.dur=true;}b.kt=0;b.kx=b.x;b.ky=b.y;}if(b.u||b.v)bitmedi=true;}
    });
    if(!bitmedi){
      var b=toplar[sira];
      if(!b.bitti&&b.vurus>=SINIR){b.bitti=true;kart[b.p][no]=SINIR+1;a.ucan(np(b.x,b.y-24,40),'Vuruş hakkı bitti · '+(SINIR+1),'#ffb3a6',.6);}
      hal='bekle';a.sure(siradaki,b.bitti?900:350);
    }
  },function(d){
    var cm=P.cam,T=P.tema;
    kamera(d);x.fillStyle=karisik(T.z,.9);x.fillRect(0,0,W,H);
    x.save();x.translate(cm.x,cm.y);x.scale(cm.s,cm.s);zemin();
    hareketli();ciz();pc.ciz(x,d);x.restore();
    if(T.gece){var g=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.7);g.addColorStop(0,'rgba(255,190,110,.05)');g.addColorStop(1,'rgba(8,14,40,.38)');x.fillStyle=g;x.fillRect(0,0,W,H);}
    if(mt>0){x.globalAlpha=M.min(1,mt*1.5);x.textAlign='center';x.textBaseline='middle';x.font='600 28px Ubuntu,"DejaVu Sans",sans-serif';var w=x.measureText(mesaj).width+56;
      x.fillStyle='rgba(8,14,12,.62)';O.kutu(x,W/2-w/2,H/2-27,w,54,27);x.fill();x.fillStyle='#f4f6f2';x.fillText(mesaj,W/2,H/2+1);x.globalAlpha=1;x.textBaseline='alphabetic';}
    if(mini)miniCiz();
  });
  // Arka plan bir kez dünya ölçüsünde çizilir, kamera onu kaydırarak gösterir
  var zc=null,zk='';
  function zemin(){
    var G=P.gor,gw=G[2]-G[0],gh=G[3]-G[1],k=no+'.'+x.canvas.width;
    if(zk!==k){zk=k;var r=M.min(x.canvas.width/W*P.cam.s,3800/gw,3800/gh);zc=zc||document.createElement('canvas');zc.width=M.ceil(gw*r);zc.height=M.ceil(gh*r);
      var y=zc.getContext('2d');y.r=r;y.setTransform(r,0,0,r,-G[0]*r,-G[1]*r);sahne(y);}
    x.drawImage(zc,G[0],G[1],gw,gh);
  }
  function miniCiz(){
    var k=P.kutu,s=mini.s,c=P.cam,i;x.fillStyle='rgba(8,14,12,.62)';O.kutu(x,mini.x-8,mini.y-8,mini.w+16,mini.h+16,9);x.fill();
    x.fillStyle=P.tema.cim;Object.keys(P.hucre).forEach(function(kk){var q=P.hucre[kk].c;x.fillRect(mini.x+(q[0]*K-k[0])*s,mini.y+(q[1]*K-k[1])*s,K*s+.6,K*s+.6);});
    x.fillStyle='#0a0f0b';x.beginPath();x.arc(mini.x+(P.delik[0]-k[0])*s,mini.y+(P.delik[1]-k[1])*s,3.2,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=1;x.stroke();
    toplar.forEach(function(b){if(!(b.yer||b.goster)||b.bitti)return;x.fillStyle=rgb(RENK[b.p],1);x.beginPath();x.arc(mini.x+(b.x-k[0])*s,mini.y+(b.y-k[1])*s,b.p===sira?3.4:2.4,0,7);x.fill();});
    var vx=(-c.x/c.s-k[0])*s,vy=(-c.y/c.s-k[1])*s,vw=W/c.s*s,vh=H/c.s*s;x.save();x.beginPath();x.rect(mini.x-8,mini.y-8,mini.w+16,mini.h+16);x.clip();
    x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=1.5;x.strokeRect(mini.x+vx,mini.y+vy,vw,vh);x.restore();
  }
  /* ---- Çizim ---- */
  function seritPath(y){y.beginPath();Object.keys(P.hucre).forEach(function(kk){var c=P.hucre[kk].c;y.rect(c[0]*K,c[1]*K,K,K);});}
  function sahne(y){
    var T=P.tema,o=y.r,G=P.gor,i,j,g;
    var zd=T.zemin==='cim'?doku('z-cim'+T.z,T.z,18,1400,40):T.zemin==='tas'?doku('z-tas',T.z,14,0,20):T.zemin==='kum'?doku('z-kum',T.z,22,300,30):doku('z-kar',T.z,8,0,40);
    y.fillStyle=karisik(T.z,.9);y.fillRect(G[0]-20,G[1]-20,G[2]-G[0]+40,G[3]-G[1]+40);
    y.save();
    y.fillStyle=desen(y,zd);y.fillRect(G[0]-20,G[1]-20,G[2]-G[0]+40,G[3]-G[1]+40);
    if(T.zemin==='tas'){y.strokeStyle='rgba(60,55,48,.35)';y.lineWidth=1.5;for(i=M.floor(G[0]/40)*40-40;i<G[2]+40;i+=40){y.beginPath();y.moveTo(i,G[1]-20);y.lineTo(i,G[3]+20);y.stroke();}for(j=M.floor(G[1]/40)*40-40;j<G[3]+40;j+=40){y.beginPath();y.moveTo(G[0]-20,j);y.lineTo(G[2]+20,j);y.stroke();}}
    // Süsler: ışık sol üstten, gölgeler sağ alta düşer
    P.sus.forEach(function(s){
      var r=s.r,X=s.x,Y=s.y,kar=T.zemin==='kar';
      if(s.t==='tas'){y.fillStyle='rgba(0,0,0,.25)';y.beginPath();y.ellipse(X+r*.35,Y+r*.4,r,r*.75,.4,0,7);y.fill();g=y.createRadialGradient(X-r*.35,Y-r*.35,1,X,Y,r);g.addColorStop(0,kar?'#f4f7f9':'#c4c0b7');g.addColorStop(1,kar?'#9fb0bb':'#6d6a63');y.fillStyle=g;y.beginPath();y.ellipse(X,Y,r,r*.78,.4,0,7);y.fill();}
      else if(s.t==='tarh'){y.fillStyle='rgba(0,0,0,.22)';y.beginPath();y.ellipse(X+3,Y+4,r*1.15,r*.85,0,0,7);y.fill();y.fillStyle=kar?'#d9e3ea':'#5a3f2a';y.beginPath();y.ellipse(X,Y,r*1.1,r*.8,0,0,7);y.fill();
        var rk=[['#e84a5f','#ff8fa3'],['#f5c542','#ffe08a'],['#9b6cf0','#c9a8ff'],['#f0f0f0','#ffffff']][s.rk];
        for(i=0;i<26;i++){var A=i*2.39996+s.s,q=M.sqrt(i/26)*r*.92,px=X+M.cos(A)*q,py=Y+M.sin(A)*q*.72;y.fillStyle='#2f5a2a';y.beginPath();y.arc(px+1,py+1,3.2,0,7);y.fill();y.fillStyle=rk[i%2];y.beginPath();y.arc(px,py,2.3,0,7);y.fill();}}
      else{
        var agac=s.t==='agac',ren=agac?(kar?['#2c4b3c','#4f7a62','#e9f1f4']:['#1f4a22','#3f7d33','#7fb854']):(kar?['#30513f','#5c8a6c','#eef4f6']:['#24521f','#4a8a35','#8ccf5c']);
        y.fillStyle='rgba(0,0,0,.28)';y.beginPath();y.ellipse(X+r*.45,Y+r*.5,r*1.05,r*.9,0,0,7);y.fill();
        var n=agac?9:6;for(i=0;i<n;i++){var A=i/n*6.283+s.s,q=i?r*.45:0,rr=i?r*.55:r*.7,px=X+M.cos(A)*q,py=Y+M.sin(A)*q;g=y.createRadialGradient(px-rr*.4,py-rr*.45,1,px,py,rr);g.addColorStop(0,ren[2]);g.addColorStop(.45,ren[1]);g.addColorStop(1,ren[0]);y.fillStyle=g;y.beginPath();y.arc(px,py,rr,0,7);y.fill();}
      }
    });
    // Kulvar halısı ve kenar gölgesi
    y.save();seritPath(y);y.clip();
    y.fillStyle=desen(y,doku('cim'+T.cim,T.cim,16,2600,10));y.fillRect(-K,-K,(GC+2)*K,(GS+2)*K);
    y.lineCap='square';[[30,.07],[18,.08],[9,.1]].forEach(function(w){y.strokeStyle='rgba(0,0,0,'+w[1]+')';y.lineWidth=w[0];y.beginPath();P.duvar.forEach(function(l){y.moveTo(l[0],l[1]);y.lineTo(l[2],l[3]);});y.stroke();});
    P.ozel.forEach(function(q){
      if(q.t==='rampa'){var b=-(q.u+q.v)*.707,X=q.x,Y=q.y;y.fillStyle=b>0?'rgba(255,255,230,'+(.1*b)+')':'rgba(0,10,0,'+(-.14*b)+')';y.fillRect(X,Y,K,K);
        y.strokeStyle='rgba(0,0,0,.08)';y.lineWidth=1;for(j=1;j<6;j++){var t=j/6;y.beginPath();if(q.u){y.moveTo(X+t*K,Y);y.lineTo(X+t*K,Y+K);}else{y.moveTo(X,Y+t*K);y.lineTo(X+K,Y+t*K);}y.stroke();}
        y.strokeStyle=b>0?'rgba(255,255,230,.16)':'rgba(255,255,255,.12)';y.lineWidth=1.3;for(j=0;j<3;j++){var cx=X+K/2-q.u*(j-1)*K*.26,cy=Y+K/2-q.v*(j-1)*K*.26,px=-q.v,py=q.u;y.beginPath();y.moveTo(cx+px*10+q.u*5,cy+py*10+q.v*5);y.lineTo(cx-q.u*3,cy-q.v*3);y.lineTo(cx-px*10+q.u*5,cy-py*10+q.v*5);y.stroke();}
        g=q.u?y.createLinearGradient(X,0,X+K,0):y.createLinearGradient(0,Y,0,Y+K);g.addColorStop(0,'rgba(0,0,0,.07)');g.addColorStop(.12,'rgba(0,0,0,0)');g.addColorStop(.88,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.07)');y.fillStyle=g;y.fillRect(X,Y,K,K);}
      else if(q.t==='tepe'||q.t==='cukur'){var s=q.s*2.4,u=q.t==='tepe'?1:-1;
        g=y.createRadialGradient(q.x-u*q.s*.5,q.y-u*q.s*.5,0,q.x-u*q.s*.5,q.y-u*q.s*.5,s);g.addColorStop(0,'rgba(255,255,225,.2)');g.addColorStop(1,'rgba(255,255,225,0)');y.fillStyle=g;y.beginPath();y.arc(q.x,q.y,s,0,7);y.fill();
        g=y.createRadialGradient(q.x+u*q.s*.6,q.y+u*q.s*.6,0,q.x+u*q.s*.6,q.y+u*q.s*.6,s);g.addColorStop(0,'rgba(0,15,0,.24)');g.addColorStop(1,'rgba(0,15,0,0)');y.fillStyle=g;y.beginPath();y.arc(q.x,q.y,s,0,7);y.fill();
        for(j=1;j<=4;j++){y.strokeStyle='rgba(255,255,230,'+(.05+.03*(u>0?4-j:j))+')';y.lineWidth=1;y.beginPath();y.arc(q.x,q.y,q.s*.55*j,0,7);y.stroke();}}
      else if(q.t==='kum'){y.save();y.translate(q.x,q.y);y.rotate(q.a);y.beginPath();y.ellipse(0,0,q.rx+3,q.ry+3,0,0,7);y.fillStyle='rgba(0,0,0,.12)';y.fill();
        y.beginPath();y.ellipse(0,0,q.rx,q.ry,0,0,7);y.save();y.clip();y.fillStyle=desen(y,doku('kum','#d8c38f',26,500,24));y.fillRect(-q.rx,-q.ry,q.rx*2,q.ry*2);
        g=y.createRadialGradient(-q.rx*.2,-q.ry*.3,q.ry*.3,0,0,q.rx);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(70,50,20,.32)');y.fillStyle=g;y.fillRect(-q.rx,-q.ry,q.rx*2,q.ry*2);
        y.strokeStyle='rgba(120,95,50,.25)';y.lineWidth=.8;for(j=-3;j<=3;j++){y.beginPath();y.ellipse(0,j*4,q.rx*.8,2,0,0,3.14);y.stroke();}y.restore();y.restore();}
      else if(q.t==='su'){y.save();y.beginPath();y.arc(q.x,q.y,q.r,0,7);y.clip();g=y.createRadialGradient(q.x-q.r*.3,q.y-q.r*.3,q.r*.1,q.x,q.y,q.r);g.addColorStop(0,'#2a6f96');g.addColorStop(.7,'#1c5378');g.addColorStop(1,'#3f8fa8');y.fillStyle=g;y.fillRect(q.x-q.r,q.y-q.r,q.r*2,q.r*2);
        g=y.createLinearGradient(q.x-q.r,q.y-q.r,q.x+q.r,q.y+q.r);g.addColorStop(0,'rgba(255,255,255,.2)');g.addColorStop(.35,'rgba(255,255,255,0)');y.fillStyle=g;y.fillRect(q.x-q.r,q.y-q.r,q.r*2,q.r*2);
        y.strokeStyle='rgba(0,0,0,.35)';y.lineWidth=6;y.beginPath();y.arc(q.x+2,q.y+2,q.r,0,7);y.stroke();y.restore();
        for(j=0;j<22;j++){var A=j/22*6.283,rr=3.2+((j*7)%5)*.6,px=q.x+M.cos(A)*(q.r+1),py=q.y+M.sin(A)*(q.r+1);y.fillStyle='rgba(0,0,0,.25)';y.beginPath();y.ellipse(px+1.2,py+1.5,rr,rr*.8,A,0,7);y.fill();
          var gg=y.createRadialGradient(px-rr*.4,py-rr*.4,.5,px,py,rr);gg.addColorStop(0,'#d6d2c8');gg.addColorStop(1,'#77736b');y.fillStyle=gg;y.beginPath();y.ellipse(px,py,rr,rr*.8,A,0,7);y.fill();}}
      else if(q.t==='boru'){[[q.x,q.y,0],[q.X,q.Y,1]].forEach(function(p){g=y.createRadialGradient(p[0]-3,p[1]-3,1,p[0],p[1],q.r+3);g.addColorStop(0,'#e8ecef');g.addColorStop(1,'#7c858d');y.fillStyle=g;y.beginPath();y.arc(p[0],p[1],q.r+3,0,7);y.fill();
        g=y.createLinearGradient(p[0]-q.r,p[1]-q.r,p[0]+q.r,p[1]+q.r);g.addColorStop(0,'#030504');g.addColorStop(1,'#26302a');y.fillStyle=g;y.beginPath();y.arc(p[0],p[1],q.r-1,0,7);y.fill();
        if(p[2]){y.strokeStyle='rgba(255,255,255,.55)';y.lineWidth=1.5;y.beginPath();y.arc(p[0],p[1],q.r-1,M.atan2(q.v,q.u)-.9,M.atan2(q.v,q.u)+.9);y.stroke();}});}
    });
    // Başlama minderi
    var tx=P.tee[0],ty=P.tee[1];y.fillStyle='rgba(0,0,0,.25)';O.kutu(y,tx-17,ty-17,36,36,4);y.fill();y.fillStyle=desen(y,doku('tee','#1f4d2a',20,600,0));O.kutu(y,tx-18,ty-18,36,36,4);y.fill();y.strokeStyle='rgba(255,255,255,.18)';y.lineWidth=1;y.stroke();
    // Delik: iç duvarın ışık alan yüzü sağ altta
    var hx=P.delik[0],hy=P.delik[1];
    y.fillStyle='rgba(255,255,255,.1)';y.beginPath();y.arc(hx,hy,CUP+2.5,0,7);y.fill();
    g=y.createLinearGradient(hx-CUP,hy-CUP,hx+CUP,hy+CUP);g.addColorStop(0,'#020302');g.addColorStop(.55,'#0a0f0b');g.addColorStop(1,'#3a463c');y.fillStyle=g;y.beginPath();y.arc(hx,hy,CUP,0,7);y.fill();
    y.strokeStyle='rgba(235,240,235,.75)';y.lineWidth=1.2;y.beginPath();y.arc(hx,hy,CUP-.6,0,7);y.stroke();
    y.fillStyle='rgba(0,0,0,.6)';y.beginPath();y.arc(hx-2,hy-2,CUP-5,0,7);y.fill();
    y.restore();
    // Raylar: gölge, yan yüz, üst yüz, parlak kenar
    var ray=T.ray;y.lineCap='square';y.lineJoin='miter';
    function cizgi(ox,oy){y.beginPath();P.duvar.forEach(function(l){y.moveTo(l[0]+ox,l[1]+oy);y.lineTo(l[2]+ox,l[3]+oy);});}
    y.save();y.shadowColor='rgba(0,0,0,.5)';y.shadowBlur=7*o;y.shadowOffsetX=3.5*o;y.shadowOffsetY=4.5*o;y.strokeStyle=ray[0];y.lineWidth=TH;cizgi(0,0);y.stroke();y.restore();
    P.takoz.forEach(function(t){var p=t.p;y.save();y.shadowColor='rgba(0,0,0,.45)';y.shadowBlur=6*o;y.shadowOffsetX=3*o;y.shadowOffsetY=4*o;y.fillStyle=ray[0];y.beginPath();y.moveTo(p[0][0],p[0][1]);y.lineTo(p[1][0],p[1][1]);y.lineTo(p[2][0],p[2][1]);y.fill();y.restore();
      y.fillStyle=ray[1];y.beginPath();y.moveTo(p[0][0],p[0][1]);y.lineTo(p[1][0],p[1][1]);y.lineTo(p[2][0],p[2][1]);y.fill();});
    y.strokeStyle=ray[1];y.lineWidth=TH-2.5;cizgi(-.8,-.8);y.stroke();
    y.strokeStyle='rgba(0,0,0,.12)';y.lineWidth=.8;cizgi(-.8,.6);y.stroke();cizgi(-.8,-2.2);y.stroke();
    y.strokeStyle=ray[2];y.globalAlpha=.55;y.lineWidth=1.2;cizgi(-2.6,-2.6);y.stroke();y.globalAlpha=1;
    P.ozel.forEach(function(q){
      // Direk: siyah lastik halka, üstünde krom başlık
      if(q.t==='direk')q.l.forEach(function(p){y.fillStyle='rgba(0,0,0,.4)';y.beginPath();y.arc(p[0]+3.5,p[1]+4.5,q.r+1,0,7);y.fill();
        g=y.createRadialGradient(p[0]-3,p[1]-3,1,p[0],p[1],q.r);g.addColorStop(0,'#4a4d50');g.addColorStop(1,'#111314');y.fillStyle=g;y.beginPath();y.arc(p[0],p[1],q.r,0,7);y.fill();
        g=y.createRadialGradient(p[0]-1.8,p[1]-1.8,.3,p[0],p[1],q.r*.55);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#aeb6bd');g.addColorStop(1,'#4d555c');y.fillStyle=g;y.beginPath();y.arc(p[0],p[1],q.r*.55,0,7);y.fill();});
    });
    y.restore();
  }
  function hareketli(){
    P.ozel.forEach(function(q){
      var j,g;
      if(q.t==='su'){x.save();x.beginPath();x.arc(q.x,q.y,q.r-1,0,7);x.clip();x.strokeStyle='rgba(255,255,255,.14)';x.lineWidth=1;for(j=0;j<3;j++){var f=(saat*.25+j/3)%1;x.globalAlpha=M.sin(f*M.PI);x.beginPath();x.ellipse(q.x+M.sin(j*2.1+saat*.3)*q.r*.3,q.y+M.cos(j*1.7)*q.r*.3,q.r*f*.7+2,q.r*f*.4+1,.3,0,7);x.stroke();}x.restore();x.globalAlpha=1;}
      else if(q.t==='degirmen'){var A=q.f+saat*q.w;x.save();x.translate(q.x,q.y);
        x.save();x.translate(4,5);for(j=0;j<4;j++){x.save();x.rotate(A+j*M.PI/2);x.fillStyle='rgba(0,0,0,.26)';x.fillRect(6,-4.5,q.l-6,9);x.restore();}x.restore();
        for(j=0;j<4;j++){x.save();x.rotate(A+j*M.PI/2);g=x.createLinearGradient(0,-5,0,5);g.addColorStop(0,'#dcbf92');g.addColorStop(1,'#8a6640');x.fillStyle=g;x.fillRect(6,-4.5,q.l-6,9);
          x.strokeStyle='rgba(60,40,20,.5)';x.lineWidth=.7;for(var t=13;t<q.l;t+=7){x.beginPath();x.moveTo(t,-4.5);x.lineTo(t,4.5);x.stroke();}x.strokeStyle='#5a3e22';x.lineWidth=1.2;x.strokeRect(6,-4.5,q.l-6,9);x.restore();}
        g=x.createRadialGradient(-2,-2,.5,0,0,8);g.addColorStop(0,'#e4e4e4');g.addColorStop(1,'#4d4d4d');x.fillStyle=g;x.beginPath();x.arc(0,0,7,0,7);x.fill();x.restore();}
      else if(q.t==='kayan'){var o=M.sin(q.f+saat*q.w)*q.a,bx=q.d==='y'?q.x:q.x+o,by=q.d==='y'?q.y+o:q.y,s=q.b;
        x.fillStyle='rgba(0,0,0,.32)';O.kutu(x,bx-s+3.5,by-s+4.5,s*2,s*2,3);x.fill();g=x.createLinearGradient(bx-s,by-s,bx+s,by+s);g.addColorStop(0,'#cfcbc2');g.addColorStop(1,'#77736b');x.fillStyle=g;O.kutu(x,bx-s,by-s,s*2,s*2,3);x.fill();
        x.fillStyle='rgba(255,255,255,.22)';x.fillRect(bx-s+2,by-s+2,s*2-4,2);x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=.8;x.strokeRect(bx-s+.5,by-s+.5,s*2-1,s*2-1);}
    });
  }
  function topCiz(b){
    if(!b.yer&&!b.goster||b.boru)return;if(b.bitti&&!b.dus)return;if(b.dus>.45)return;
    var r=R,al=1,X=b.x,Y=b.y;if(b.dus){r=R*M.max(.35,1-b.dus*1.6);al=M.max(0,1-b.dus*1.8);}if(b.su){r=R*M.max(.1,b.su/.8);al=b.su/.8;X=b.sx;Y=b.sy;}
    var c=RENK[b.p],g;x.globalAlpha=al;
    g=x.createRadialGradient(X+2.2,Y+2.8,0,X+2.2,Y+2.8,r*1.7);g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(X+2.2,Y+2.8,r*1.7,0,7);x.fill();
    g=x.createRadialGradient(X-r*.38,Y-r*.42,r*.05,X,Y,r*1.02);g.addColorStop(0,'#ffffff');g.addColorStop(.35,rgb(c,1));g.addColorStop(1,rgb(c,.62));x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,7);x.fill();
    // Topun üstündeki hizalama çizgisi: dönüş görünür
    var n=b.n,u=[n[1],-n[0],0],ul=M.hypot(u[0],u[1])||1;u=[u[0]/ul,u[1]/ul,0];var w=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];
    x.strokeStyle=b.p?'rgba(40,30,20,.45)':'rgba(30,60,140,.55)';x.lineWidth=r*.16;x.beginPath();var on=false;
    for(var i=0;i<=28;i++){var t=i/28*6.283,px=u[0]*M.cos(t)+w[0]*M.sin(t),py=u[1]*M.cos(t)+w[1]*M.sin(t),pz=u[2]*M.cos(t)+w[2]*M.sin(t);if(pz>.05){var sx=X+px*r*.92,sy=Y+py*r*.92;if(on)x.lineTo(sx,sy);else x.moveTo(sx,sy);on=true;}else on=false;}
    x.stroke();
    x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(X-r*.38,Y-r*.42,r*.2,0,7);x.fill();
    x.globalAlpha=1;
  }
  function ciz(){
    var b=toplar[sira],hx=P.delik[0],hy=P.delik[1];
    toplar.forEach(function(o){if(o.dus)topCiz(o);});
    // Bayrak direği: gölgesi sağ alta uzanır; top yaklaşınca ya da nişan alınırken soluklaşır
    var yak=toplar.some(function(o){return o.yer&&!o.bitti&&M.hypot(o.x-hx,o.y-hy)<70;}),fa=yak||cek?.35:1;
    x.globalAlpha=fa*.35;x.strokeStyle='#000';x.lineWidth=2.4;x.beginPath();x.moveTo(hx,hy);x.lineTo(hx+34,hy+26);x.stroke();
    x.globalAlpha=fa;x.strokeStyle='#eef1f3';x.lineWidth=2.2;x.beginPath();x.moveTo(hx,hy);x.lineTo(hx-6,hy-42);x.stroke();
    var fx=hx-6,fy=hy-42,dal=M.sin(saat*3.2)*2.5;x.fillStyle='#cf3e30';x.beginPath();x.moveTo(fx,fy);x.bezierCurveTo(fx+8,fy-2+dal,fx+16,fy+3-dal,fx+24,fy+2+dal);x.lineTo(fx+22,fy+15+dal*.6);x.bezierCurveTo(fx+14,fy+16-dal,fx+7,fy+12+dal,fx-1,fy+14);x.closePath();x.fill();
    x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.moveTo(fx+12,fy+1);x.lineTo(fx+24,fy+2+dal);x.lineTo(fx+22,fy+15+dal*.6);x.lineTo(fx+12,fy+14);x.fill();
    x.fillStyle='#fff';x.font='bold 9px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.fillText(no+1,fx+11,fy+11);x.globalAlpha=1;
    // Nişan: sopa topun arkasında, ince yön çizgisi ve güç halkası
    if(cek&&hal==='nisan'){var g=guc();if(g.g>.04){var ca=M.cos(g.a),sa=M.sin(g.a),men=g.v*g.v/(2*ROLL),uz=M.min(men,[520,300,140][a.z]);
      var lg=x.createLinearGradient(b.x,b.y,b.x+ca*uz,b.y+sa*uz);lg.addColorStop(0,'rgba(255,255,255,.75)');lg.addColorStop(1,'rgba(255,255,255,0)');x.strokeStyle=lg;x.lineWidth=1.4;x.setLineDash([5,5]);x.beginPath();x.moveTo(b.x+ca*(R+4),b.y+sa*(R+4));x.lineTo(b.x+ca*uz,b.y+sa*uz);x.stroke();x.setLineDash([]);
      var ger=R+5+g.g*34,px=b.x-ca*ger,py=b.y-sa*ger;x.save();x.translate(px,py);x.rotate(g.a);
      x.fillStyle='rgba(0,0,0,.3)';x.fillRect(-1.5,-10,7,26);x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=2.4;x.beginPath();x.moveTo(.5,3);x.lineTo(-57.5,10);x.stroke();
      x.strokeStyle='#9aa3aa';x.lineWidth=2.2;x.beginPath();x.moveTo(-2,0);x.lineTo(-60,7);x.stroke();
      var mg=x.createLinearGradient(0,-13,0,13);mg.addColorStop(0,'#f0f3f5');mg.addColorStop(.5,'#9ba5ad');mg.addColorStop(1,'#59626a');x.fillStyle=mg;O.kutu(x,-4,-13,7,26,2);x.fill();x.restore();
      x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=3.2;x.beginPath();x.arc(b.x,b.y,R+9,-M.PI/2,-M.PI/2+g.g*6.283);x.stroke();
      x.strokeStyle='hsl('+M.round(125-g.g*120)+',85%,58%)';x.lineWidth=2;x.beginPath();x.arc(b.x,b.y,R+9,-M.PI/2,-M.PI/2+g.g*6.283);x.stroke();}}
    toplar.forEach(function(o){if(!o.dus)topCiz(o);});
    if(hal==='nisan'&&!cek){var p=.5+M.sin(saat*4)*.5;x.strokeStyle=rgb(RENK[sira],1,.35+p*.4);x.lineWidth=1.5;x.beginPath();x.arc(b.x,b.y,R+5+p*3,0,7);x.stroke();}
  }
}});
})();
