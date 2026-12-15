/* Kule savunma: 5 harita, 5 kule, 5 düşman. Kuleler karttan sürüklenerek ya da dokunarak kurulur. */
(function(){
var B=60,KW=16,KH=9,M=Math;
var HARITA=[
  {ad:'Çayır',yol:[[-1,1],[3,1],[3,6],[7,6],[7,2],[11,2],[11,7],[14,7]],z:['#5a9a48','#529041'],y:['#8f7145','#d3b27c'],d:'agac'},
  {ad:'Çöl',yol:[[-1,4],[2,4],[2,1],[6,1],[6,7],[10,7],[10,3],[13,3],[13,5],[14,5]],z:['#e0bd7c','#d8b372'],y:['#a67c48','#f0dcae'],d:'kaktus'},
  {ad:'Kış',yol:[[-1,7],[13,7],[13,1],[2,1],[2,5],[10,5],[10,3],[5,3]],z:['#e6eff5','#dae6ee'],y:['#8c9aa8','#b9c6d1'],d:'cam'},
  {ad:'Karanlık orman',yol:[[4,-1],[4,3],[1,3],[1,7],[7,7],[7,1],[11,1],[11,5],[14,5],[14,7]],z:['#2f4f46','#2a483f'],y:['#2c2a3c','#6e6580'],d:'mantar'},
  {ad:'Yanardağ',yol:[[-1,2],[5,2],[5,4],[1,4],[1,7],[9,7],[9,1],[13,1],[13,6],[14,6]],z:['#4a3f42','#43393c'],y:['#2a1d1c','#8c6f62'],d:'lav'}];
var K=[
  {ad:'Okçu',f:50,m:150,g:9,s:.55,c:'#3d9be0',v:620,bil:'hızlı, dengeli'},
  {ad:'Top',f:90,m:135,g:26,s:1.5,c:'#f58a3c',v:360,alan:68,bil:'alan hasarı, uçanı vuramaz'},
  {ad:'Buz',f:70,m:130,g:4,s:.8,c:'#58d0e0',v:460,yavas:1.6,bil:'yavaşlatır'},
  {ad:'Şimşek',f:120,m:125,g:14,s:1,c:'#b48cf2',zincir:4,bil:'4 düşmana sıçrar'},
  {ad:'Nişancı',f:140,m:270,g:62,s:2.1,c:'#e8503f',v:1500,delici:true,bil:'uzak menzil, zırh deler'}];
// p can, v hız, o ödül, r yarıçap, z zırh
var D=[{p:26,v:58,o:7,r:15},{p:19,v:98,o:7,r:13},{p:46,v:46,o:12,r:17,z:5},{p:280,v:38,o:70,r:30,z:3},{p:24,v:76,o:9,r:14,uc:true}];

function cokgen(x,n){x.beginPath();n.forEach(function(p,i){x[i?'lineTo':'moveTo'](p[0],p[1]);});x.closePath();}
/* Kule gövdesi: taş kaide, seviye arttıkça yükselir ve süslenir. Tepesi (0,-ust(s)) */
function ust(t,s){return 22+s*4+(t===4?10:0);}
function govde(x,t,s){
  var u=ust(t,s),g=x.createLinearGradient(-20,0,20,0),k=K[t].c,i,j;
  x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(7,12,29,13,0,0,7);x.fill();
  x.strokeStyle='#1d232b';x.lineWidth=2.5;
  g.addColorStop(0,'#c3ccd4');g.addColorStop(.45,'#9aa6b1');g.addColorStop(1,'#5c6874');x.fillStyle=g;
  x.beginPath();x.ellipse(0,10,25,11,0,0,7);x.fill();x.stroke();
  cokgen(x,[[-20,10],[-15,-u],[15,-u],[20,10]]);x.fill();x.stroke();x.beginPath();x.ellipse(0,10,20,8,0,0,3.15);x.fill();x.stroke();
  x.strokeStyle='rgba(29,35,43,.35)';x.lineWidth=1.5;for(j=0;j<4+s;j++){var y=4-j*8;if(y<-u+4)break;x.beginPath();x.moveTo(-18+j*.8,y);x.quadraticCurveTo(0,y+5,18-j*.8,y);for(i=-1;i<2;i++){x.moveTo(i*11+(j%2?5:0),y+3);x.lineTo(i*11+(j%2?5:0),y-5);}x.stroke();}
  x.fillStyle='#2a1d14';O.kutu(x,-5,-2,10,15,5);x.fill();
  if(s>1){x.fillStyle=k;cokgen(x,[[-18.5,-4],[-17,-11],[17,-11],[18.5,-4]]);x.globalAlpha=.85;x.fill();x.globalAlpha=1;}
  x.strokeStyle='#1d232b';x.lineWidth=2.5;x.fillStyle=s>2?'#ffd24a':'#aeb9c3';x.beginPath();x.ellipse(0,-u,19,8,0,0,7);x.fill();x.stroke();
  for(i=0;i<5;i++){x.fillStyle=s>2?'#f0b429':'#c9d2da';x.fillRect(-19+i*8.4,-u-5+M.abs(i-2)*-1.2+3,5.5,7);x.strokeRect(-19+i*8.4,-u-5+M.abs(i-2)*-1.2+3,5.5,7);}
  x.fillStyle='#39424d';x.beginPath();x.ellipse(0,-u-1,13,5,0,0,7);x.fill();
  if(t===2){x.translate(0,-u-4);[[0,-24,8],[-9,-13,5],[9,-15,5]].forEach(function(q){x.fillStyle='#8ff0ff';cokgen(x,[[q[0]-q[2],-2],[q[0]*1.1-q[2]*.5,q[1]+6],[q[0]*1.2,q[1]],[q[0]*1.1+q[2]*.7,q[1]+7],[q[0]+q[2],-2]]);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.7)';cokgen(x,[[q[0]-q[2]*.5,-3],[q[0]*1.1-q[2]*.2,q[1]+7],[q[0]*1.1,-3]]);x.fill();});}
  if(t===3){x.translate(0,-u);x.fillStyle='#4a3d63';cokgen(x,[[-7,0],[-3,-18],[3,-18],[7,0]]);x.fill();x.stroke();x.strokeStyle='#ffd24a';x.lineWidth=3;[-4,-9,-14].forEach(function(y){x.beginPath();x.ellipse(0,y,7+y*.12,2.6,0,0,7);x.stroke();});g=x.createRadialGradient(-3,-27,1,0,-24,11);g.addColorStop(0,'#fff');g.addColorStop(.4,'#cfa8ff');g.addColorStop(1,'#6b3fc0');x.fillStyle=g;x.strokeStyle='#1d232b';x.lineWidth=2.5;x.beginPath();x.arc(0,-24,10,0,7);x.fill();x.stroke();}
}
// Dönen silah, sağa bakar
function silah(x,t,s){
  x.strokeStyle='#1d232b';x.lineWidth=2.5;
  if(t===0){x.fillStyle='#8a5a33';O.kutu(x,-10,-4,28,8,3);x.fill();x.stroke();x.strokeStyle='#1d232b';x.lineWidth=6;x.beginPath();x.arc(4,0,17,-1.15,1.15);x.stroke();x.strokeStyle='#d8a15f';x.lineWidth=3;x.stroke();x.strokeStyle='#f2f5f7';x.lineWidth=1.5;x.beginPath();x.moveTo(11,-15);x.lineTo(-3,0);x.lineTo(11,15);x.stroke();x.strokeStyle='#dfe7ee';x.lineWidth=2.5;x.beginPath();x.moveTo(-3,0);x.lineTo(25,0);x.stroke();x.fillStyle='#dfe7ee';cokgen(x,[[23,-4],[31,0],[23,4]]);x.fill();}
  if(t===1){var g=x.createLinearGradient(0,-10,0,10);g.addColorStop(0,'#7b8794');g.addColorStop(.35,'#4a5561');g.addColorStop(1,'#151b21');x.fillStyle=g;O.kutu(x,-13,-10,38+s*2,20,8);x.fill();x.stroke();x.fillStyle='#f58a3c';x.fillRect(1,-10,5,20);x.fillStyle='#2b343d';O.kutu(x,20+s*2,-12,9,24,3);x.fill();x.stroke();x.fillStyle='#000';x.fillRect(27+s*2,-7,2,14);}
  if(t===4){x.fillStyle='#39424d';O.kutu(x,-14,-5,32,10,3);x.fill();x.stroke();x.fillStyle='#5b6874';x.fillRect(16,-2.5,24,5);x.strokeRect(16,-2.5,24,5);x.fillStyle='#e8503f';O.kutu(x,-5,-10,16,6,2);x.fill();x.stroke();x.fillStyle='#8a5a33';O.kutu(x,-20,-4,10,10,3);x.fill();x.stroke();x.fillStyle='#1d232b';x.fillRect(38,-4,5,8);}
}
/* Düşmanlar: f 0-3 yürüyüş karesi, sağa bakar, ayak hizası y=0 */
function canavar(x,t,f,buz){
  var a=M.sin(f*M.PI/2),b=M.cos(f*M.PI/2),k='#1a2026',i;x.strokeStyle=k;x.lineWidth=2.5;
  function r(c){return buz?({'#':1}[c[0]]?'#8fdce8':c):c;}
  function bacak(X,o,w,h,c){x.lineWidth=w+3;x.strokeStyle=k;x.beginPath();x.moveTo(X,-h);x.lineTo(X+o*h*.45,-2);x.stroke();x.lineWidth=w;x.strokeStyle=r(c);x.stroke();x.fillStyle=k;x.beginPath();x.ellipse(X+o*h*.45+3,-2,w*.85,w*.55,0,0,7);x.fill();x.strokeStyle=k;x.lineWidth=2.5;}
  function goz(X,Y,R){x.fillStyle='#fff6a8';x.beginPath();x.ellipse(X,Y,R,R*1.1,0,0,7);x.fill();x.lineWidth=1.6;x.stroke();x.fillStyle='#8c1414';x.beginPath();x.arc(X+R*.35,Y,R*.45,0,7);x.fill();x.lineWidth=2.5;}
  if(t===0||t===2){
    var zr=t===2,C=zr?'#8b98a6':'#6fae3c',s=zr?1.12:1;x.scale(s,s);x.translate(0,-M.abs(b)*1.5);bacak(-4,a,6,11,zr?'#5b6874':'#4f7f2a');bacak(5,-a,6,11,zr?'#76838f':'#5f9733');
    x.lineWidth=2.5;x.fillStyle=r(zr?'#9aa8b5':'#8a5a33');O.kutu(x,-11,-25,22,18,7);x.fill();x.stroke();x.fillStyle=zr?'#c9383a':'#d8a15f';x.fillRect(-10,-13,20,4);
    x.save();x.translate(12,-17);x.rotate(-.5+a*.35);if(zr){x.fillStyle='#dfe7ee';cokgen(x,[[0,2],[0,-2],[22,-3],[27,0],[22,3]]);}else{x.fillStyle='#7a4a26';cokgen(x,[[-2,2],[-2,-2],[16,-5],[21,0],[16,5]]);}x.fill();x.stroke();x.restore();
    if(zr){x.fillStyle='#c9383a';cokgen(x,[[-15,-25],[-3,-25],[-3,-13],[-9,-7],[-15,-13]]);x.fill();x.stroke();x.fillStyle='#ffd24a';x.fillRect(-10.500,-23,3,12);}
    if(!zr){x.fillStyle=r(C);cokgen(x,[[-9,-35],[-24,-41],[-10,-28]]);x.fill();x.stroke();cokgen(x,[[9,-35],[22,-43],[12,-28]]);x.fill();x.stroke();}
    x.fillStyle=r(C);x.beginPath();x.ellipse(1,-33,13,11.500,0,0,7);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.ellipse(-3,-39,7,3.5,-.3,0,7);x.fill();
    if(zr){x.fillStyle=k;O.kutu(x,-4,-37,17,6,2);x.fill();x.fillStyle='#ffce4a';x.fillRect(1,-35.500,3,3);x.fillRect(7,-35.500,3,3);x.fillStyle='#c9383a';cokgen(x,[[-2,-44],[-14,-52],[-9,-41]]);x.fill();x.stroke();}
    else{goz(0,-35,3.6);goz(8,-35,3.6);x.fillStyle='#3b1010';x.beginPath();x.ellipse(5,-27,5.5,2.6,0,0,7);x.fill();x.fillStyle='#fff';cokgen(x,[[2,-29],[4,-25],[5,-29]]);x.fill();}
  }else if(t===1){
    [[-11,a],[-6,-a],[8,-a],[12,a]].forEach(function(q){bacak(q[0],q[1],4.5,12,'#4a5568');});x.translate(0,-M.abs(a)*2);
    x.lineWidth=2.5;x.fillStyle=r('#5f6b80');cokgen(x,[[-15,-19],[-29,-28+a*4],[-17,-13]]);x.fill();x.stroke();x.beginPath();x.ellipse(-1,-17,17,9,-.05,0,7);x.fill();x.stroke();x.fillStyle=r('#8592a8');x.beginPath();x.ellipse(0,-13,12,4,0,0,7);x.fill();
    x.fillStyle=r('#5f6b80');cokgen(x,[[9,-30],[8,-39],[15,-32]]);x.fill();x.stroke();x.beginPath();x.ellipse(15,-25,9.500,8.500,.2,0,7);x.fill();x.stroke();cokgen(x,[[20,-28],[31,-22],[20,-18]]);x.fill();x.stroke();x.fillStyle=k;x.beginPath();x.arc(30,-22.500,2.4,0,7);x.fill();goz(17,-27,2.8);x.fillStyle='#fff';cokgen(x,[[22,-20],[24,-16],[26,-20.500]]);x.fill();
  }else if(t===3){
    x.translate(0,-M.abs(b)*2);bacak(-10,a*.8,13,20,'#7a5230');bacak(11,-a*.8,13,20,'#8a5f3a');
    x.lineWidth=3;x.fillStyle=r('#a3764c');x.beginPath();x.ellipse(0,-36,26,24,0,0,7);x.fill();x.stroke();x.fillStyle=r('#c79a6b');x.beginPath();x.ellipse(5,-32,17,16,0,0,7);x.fill();x.fillStyle='#5b3a1e';cokgen(x,[[-24,-24],[24,-24],[18,-10],[8,-16],[0,-9],[-9,-16],[-18,-11]]);x.fill();x.stroke();
    x.save();x.translate(24,-40);x.rotate(-.35+a*.3);x.fillStyle='#6b4426';cokgen(x,[[-4,4],[-4,-4],[26,-11],[38,-7],[38,7],[26,11]]);x.fill();x.stroke();x.fillStyle='#dfe7ee';[[28,-12],[34,10],[38,-2]].forEach(function(q){x.beginPath();x.arc(q[0],q[1],3.2,0,7);x.fill();x.stroke();});x.restore();
    x.strokeStyle=k;x.lineWidth=15;x.beginPath();x.moveTo(16,-48);x.lineTo(26,-40);x.stroke();x.strokeStyle=r('#a3764c');x.lineWidth=11;x.stroke();x.strokeStyle=k;x.lineWidth=3;
    x.fillStyle=r('#a3764c');x.beginPath();x.ellipse(4,-65,16,14,0,0,7);x.fill();x.stroke();x.fillStyle='#f0e4c8';cokgen(x,[[-8,-74],[-19,-87],[-1,-78]]);x.fill();x.stroke();cokgen(x,[[12,-77],[24,-88],[18,-71]]);x.fill();x.stroke();
    goz(3,-67,4);goz(13,-67,4);x.fillStyle='#3b1010';x.beginPath();x.ellipse(8,-57,9,3.5,0,0,7);x.fill();x.fillStyle='#fff';cokgen(x,[[1,-57],[3,-64],[6,-57]]);x.fill();cokgen(x,[[11,-57],[13,-64],[16,-57]]);x.fill();x.strokeStyle=k;x.lineWidth=3;x.beginPath();x.moveTo(-2,-74);x.lineTo(7,-71);x.lineTo(17,-74);x.stroke();
  }else{
    x.fillStyle=r('#6a4a8c');[-1,1].forEach(function(s){var h=a*13;cokgen(x,[[s*6,-30],[s*20,-38-h],[s*34,-30-h*1.2],[s*27,-24-h*.6],[s*20,-27-h*.2],[s*14,-19]]);x.fill();x.stroke();});
    x.fillStyle=r('#7d5aa5');cokgen(x,[[-9,-36],[-9,-48],[-1,-39]]);x.fill();x.stroke();cokgen(x,[[9,-36],[9,-48],[1,-39]]);x.fill();x.stroke();x.beginPath();x.ellipse(0,-29,11.500,12,0,0,7);x.fill();x.stroke();goz(-3,-31,3.4);goz(5,-31,3.4);x.fillStyle='#fff';cokgen(x,[[-3,-23],[-1.5,-18],[0,-23]]);x.fill();cokgen(x,[[3,-23],[4.5,-18],[6,-23]]);x.fill();
  }
}
O.ekle({id:'savunma',ad:'Kule Savunma',tur:'hareket',renk:'#4c6b3a',nasil:'Kuleyi karttan çimene sürükle ya da seçip yerine dokun. Kurulu kuleye dokununca güçlendir veya sat.',
ikon:'<path d="M0 74h40V50h60" stroke="#8f7145" stroke-width="19" fill="none"/><path d="M0 74h40V50h60" stroke="#d3b27c" stroke-width="15" fill="none"/><g stroke="#1d232b" stroke-width="2.500" stroke-linejoin="round"><path d="M54 42l4-26h22l4 26z" fill="#9aa6b1"/><path d="M54 18v-8h6v4h6v-4h6v4h6v-4h6v8z" fill="#c9d2da"/><path d="M69 3v-2" /><path d="M65 42v-9a4 4 0 0 1 8 0v9z" fill="#2a1d14"/><path d="M5 60l-8-5 9-1a11 11 0 0 1 19 0l9-5-5 9a11 11 0 0 1-24 2z" fill="#6fae3c"/></g><circle cx="14" cy="59" r="3" fill="#fff6a8"/><circle cx="22" cy="59" r="3" fill="#fff6a8"/><path d="M50 24L30 50" stroke="#ffb41f" stroke-width="4" stroke-dasharray="7 6"/>',
basla:function(a){
  var no=M.max(0,M.min(4,+O.oku('savunma.harita')||0)),H_=HARITA[no],YOL=H_.yol,dolu={},UZ=[0],i,j;
  for(i=1;i<YOL.length;i++){var p=YOL[i-1],q=YOL[i],n=M.abs(q[0]-p[0])+M.abs(q[1]-p[1]);for(j=0;j<=n;j++)dolu[(p[0]+(q[0]-p[0])*j/n)+','+(p[1]+(q[1]-p[1])*j/n)]=1;UZ.push(UZ[i-1]+n*B);}
  var SONK=YOL[YOL.length-1],BOY=UZ[UZ.length-1];dolu[SONK[0]+','+(SONK[1]-1)]=2;
  function konum(u){for(var i=1;i<YOL.length;i++)if(u<=UZ[i]||i===YOL.length-1){var o=(u-UZ[i-1])/(UZ[i]-UZ[i-1]);return{x:(YOL[i-1][0]+(YOL[i][0]-YOL[i-1][0])*o+.5)*B,y:(YOL[i-1][1]+(YOL[i][1]-YOL[i-1][1])*o+.5)*B,s:YOL[i][0]<YOL[i-1][0]};}}
  var W=KW*B,H=KH*B,altin=[200,170,150][a.z],can=[20,15,10][a.z],SON=[12,18,25][a.z],dalga=0,ara=12,kule=[],dus=[],mer=[],sim=[],cik=[],P=O.parca(),sec=0,sk=null,bilgi='',bs=0,hizli=1,hay=null,saat=0;
  function de(m,kotu){bilgi=m;bs=2.2;if(kotu)O.ses('kotu');}
  function kur(X,Y,T){
    var c=M.floor(X/B),r=M.floor(Y/B);if(c<0||r<0||c>=KW||r>=KH)return;
    if(kule.some(function(k){return k.c===c&&k.r===r;})){de('Burada zaten kule var',true);return;}
    if(dolu[c+','+r]){de('Yola ve kaleye kule kurulmaz',true);return;}
    if(altin<T.f){de(T.ad+' için '+T.f+' altın gerekir',true);return;}
    altin-=T.f;var y={c:c,r:r,x:(c+.5)*B,y:(r+.5)*B,k:T,t:K.indexOf(T),s:1,b:0,aci:-.6,tep:0,ver:T.f,dog:.25};kule.push(y);kule.sort(function(p,q){return p.y-q.y;});P.sac(y.x,y.y+8,'#cbb48a',14,130);O.gurultu(.12,500,.5);sk=null;panel();
  }
  var x=a.tuval(W,H,function(X,Y){
    var k=kule.filter(function(k){return M.abs(k.x-X)<30&&Y<k.y+30&&Y>k.y-46;}).pop();
    if(k){sk=sk===k?null:k;O.ses('tik');panel();return;}
    if(sk){sk=null;panel();return;}
    kur(X,Y,K[sec]);
  });
  /* ---- Yan panel ---- */
  var pn=O.el('',a.panel()),ust_=O.el('tuslar',pn);pn.style.width='100%';ust_.style.gridTemplateColumns='1fr 2.4fr 1fr';
  function harita(d){O.yaz('savunma.harita',(no+d+5)%5);O.ac(O.oyunlar.filter(function(o){return o.id==='savunma';})[0],a.z);}
  var e1=O.el('tus',ust_,O.ok(270)),ha=O.el('',ust_,'<span style="font-size:1.05rem;color:#93a7b8">Harita '+(no+1)+'/5</span>'+H_.ad),e2=O.el('tus',ust_,O.ok(90));ha.style.cssText='display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:1.5rem;font-weight:bold;text-align:center';
  [e1,e2].forEach(function(e,i){e.style.minHeight='3.6rem';O.dokun(e,function(){harita(i?1:-1);});});
  var kl=O.el('',pn),t=K.map(function(k,i){
    var e=O.el('tus',kl),c=document.createElement('canvas'),y=c.getContext('2d');c.width=c.height=110;y.setTransform(1.65,0,0,1.65,55,78);y.lineJoin=y.lineCap='round';y.save();govde(y,i,1);y.restore();y.translate(0,-ust(i,1)-4);y.rotate(-.5);silah(y,i,1);
    c.style.cssText='width:4.8rem;height:4.8rem;flex:none';e.style.cssText='min-height:5rem;padding:0 .7rem 0 .2rem;justify-content:flex-start;margin:.2rem .25rem';e.appendChild(c);
    O.el('',e,k.ad+'<br><span style="font-size:1rem;font-weight:normal;opacity:.75">'+k.bil+'</span>').style.cssText='flex:1 1 0;font-size:1.45rem;line-height:1.2;text-align:left';O.el('',e,k.f).style.cssText='color:inherit;font-size:1.6rem';
    O.surukle(e,function(q,X,Y){
      if(a.bittiMi())return;if(q===0){sec=i;sk=null;panel();O.ses('tik');return;}
      var r=x.canvas.getBoundingClientRect(),u=(X-r.left)/r.width*W,v=(Y-r.top)/r.height*H,ic=u>0&&v>0&&u<W&&v<H;
      hay=ic?[u,v]:null;if(q===2){if(ic)kur(u,v,k);hay=null;}
    });return e;});
  var ik=O.el('',pn);ik.innerHTML='';var kAd=O.el('not',ik),gu=O.el('tus',ik),sa=O.el('tus',ik),ka=O.el('tus',ik,'Kapat');[gu,sa,ka].forEach(function(e){e.style.fontSize='1.5rem';});gu.style.cssText+=';background:#3fbf7f;color:#0a1016;min-height:6rem';
  O.dokun(gu,function(){if(!sk||a.bittiMi())return;var f=fiyat(sk);if(sk.s>=4)return;if(altin<f){de('Güçlendirmek için '+f+' altın gerekir',true);return;}altin-=f;sk.ver+=f;sk.s++;O.ses('iyi');P.sac(sk.x,sk.y-20,'#ffd24a',20,170);panel();});
  O.dokun(sa,function(){if(!sk||a.bittiMi())return;altin+=M.floor(sk.ver*.6);P.sac(sk.x,sk.y,'#8497a6',18,160);kule.splice(kule.indexOf(sk),1);sk=null;O.gurultu(.2,500,.5);panel();});
  O.dokun(ka,function(){sk=null;panel();});
  var alt=O.el('tuslar',pn),hemen=O.el('tus',alt,'Dalgayı başlat'),hz=O.el('tus',alt,'Hız ×1');alt.style.gridTemplateColumns='2fr 1fr';[hemen,hz].forEach(function(e){e.style.minHeight='4rem';e.style.fontSize='1.4rem';});
  O.dokun(hemen,function(){if(!cik.length&&!dus.length&&dalga<SON&&ara>0){var o=M.floor(ara*2);if(dalga&&o){altin+=o;de('Erken başlattın: +'+o+' altın');}ara=0;}});O.dokun(hz,function(){hizli=hizli%3+1;hz.innerHTML='Hız ×'+hizli;});
  function fiyat(k){return M.round(k.k.f*[0,.9,1.5,2.4][k.s]/5)*5;}
  function guc(k){return k.k.g*[0,1,1.9,3.3,5.4][k.s];}
  function menzil(k){return k.k.m+(k.s-1)*14;}
  function panel(){
    kl.style.display=sk?'none':'';ik.style.display=sk?'':'none';t.forEach(function(e,i){e.className='tus'+(i===sec?' secili':'');});if(!sk)return;
    kAd.innerHTML='<b style="font-size:1.9rem;color:#f2f5f7">'+sk.k.ad+' kulesi</b><br>Seviye '+sk.s+' / 4 &nbsp; Hasar '+M.round(guc(sk))+' &nbsp; Menzil '+menzil(sk);
    gu.innerHTML=sk.s>=4?'En üst seviyede':'Güçlendir<small>'+fiyat(sk)+' altın</small>';sa.innerHTML='Sat<small>+'+M.floor(sk.ver*.6)+' altın</small>';
  }
  panel();
  function vurul(o,g,k){var z=k.delici?0:D[o.t].z||0;o.p-=M.max(g*.25,g-z*(1+dalga*.08));o.vur=.1;if(k.yavas)o.y=k.yavas;}
  function dalgaKur(){
    dalga++;ara=10;var n=6+M.floor(dalga*1.35),i,b=0;
    for(i=0;i<n;i++){var tip=0;if(dalga>1&&i%4===3)tip=1;if(dalga>3&&i%5===2)tip=2;if(dalga>5&&(dalga%3===0?i%3===1:i%6===4))tip=4;b+=tip===1?.55:.8;cik.push({b:b,t:tip});}
    if(dalga%5===0)for(i=0;i<1+M.floor(dalga/10);i++)cik.push({b:b+=1.6,t:3});
    de(dalga%5===0?dalga+'. dalga: dev geliyor!':dalga+'. dalga');
  }
  a.kare(function(d){
    d*=hizli;saat+=d;bs-=d;
    if(!cik.length&&!dus.length){
      if(dalga>=SON){O.yaz('savunma.harita',(no+1)%5);a.bitti('Kaleyi savundun!',SON+' dalga geçti, kalan can '+can+'.<br>Sıradaki harita: '+HARITA[(no+1)%5].ad,true);return;}
      ara-=d;if(ara<=0)dalgaKur();
    }
    cik=cik.filter(function(c){c.b-=d;if(c.b>0)return true;var t=D[c.t],p=t.p*(1+dalga*.26+dalga*dalga*.024)*[.75,1,1.2][a.z];dus.push({u:0,t:c.t,p:p,pm:p,v:t.v,y:0,f:M.random()*4,vur:0,x:-60,Y:-60,ya:(M.random()-.5)*14});return false;});
    dus=dus.filter(function(o){
      o.y-=d;o.vur-=d;var h=o.v*(o.y>0?.5:1);o.u+=h*d;o.f+=h*d*.13/(o.t===3?1.5:1);var k=konum(o.u);o.x=k.x;o.Y=k.y+o.ya;o.s=k.s;
      if(o.p<=0){altin+=D[o.t].o;P.sac(o.x,o.Y-14,['#6fae3c','#5f6b80','#9aa8b5','#a3764c','#7d5aa5'][o.t],o.t===3?34:14,o.t===3?240:160);if(o.t===3)a.salla();a.ucan(a.nokta(x,o.x,o.Y-30,34),'+'+D[o.t].o,'#ffd24a',.6);O.gurultu(.12,900,.2);return false;}
      if(o.u>=BOY-20){can-=o.t===3?5:1;a.salla();O.ses('kotu');if(can<=0)a.bitti('Kale düştü',dalga+'. dalgaya kadar dayandın. '+a.rekor(dalga),false);return false;}
      return true;});
    kule.forEach(function(k){
      k.b-=d;k.tep=M.max(0,k.tep-d*5);k.dog=M.max(0,k.dog-d);var m=menzil(k),h=null,T=k.k;
      dus.forEach(function(o){if(T.alan&&D[o.t].uc)return;if(M.hypot(o.x-k.x,o.Y-k.y)<m&&(!h||(T.yavas?(h.y>0&&o.y<=0)||(h.y>0)===(o.y>0)&&o.u>h.u:T.delici?o.p>h.p:o.u>h.u)))h=o;});
      if(!h)return;var A=M.atan2(h.Y-14-(k.y-ust(k.t,k.s)),h.x-k.x),f=M.atan2(M.sin(A-k.aci),M.cos(A-k.aci));k.aci+=f*M.min(1,d*14);
      if(k.b>0)return;k.b=T.s;k.tep=1;var Y0=k.y-ust(k.t,k.s)-6;
      if(T.zincir){var l=[h],n=[[k.x,Y0-18],[h.x,h.Y-16]];while(l.length<T.zincir){var s=l[l.length-1],y=null,en=105;dus.forEach(function(o){if(l.indexOf(o)>=0)return;var u=M.hypot(o.x-s.x,o.Y-s.Y);if(u<en){en=u;y=o;}});if(!y)break;l.push(y);n.push([y.x,y.Y-16]);}l.forEach(function(o,i){vurul(o,guc(k)*M.pow(.75,i),T);});sim.push({n:n,t:.16});O.nota(1200,.05,0,'sawtooth');return;}
      mer.push({x:k.x+M.cos(A)*18,y:Y0+M.sin(A)*18,h:h,k:T,g:guc(k),a:A,z:0,u0:M.hypot(h.x-k.x,h.Y-k.y)});O.nota(T.alan?120:T.delici?260:700,.04);if(T.alan)O.gurultu(.1,700,.3);
    });
    sim=sim.filter(function(s){return(s.t-=d)>0;});
    mer=mer.filter(function(m){
      var hy=m.h.Y-14,dx=m.h.x-m.x,dy=hy-m.y,u=M.hypot(dx,dy),s=m.k.v*d;m.a=M.atan2(dy,dx);m.z=m.k.alan?M.sin(M.min(1,u/(m.u0||1))*M.PI)*26:0;
      if(u<=s+8){(m.k.alan?dus.filter(function(o){return !D[o.t].uc&&M.hypot(o.x-m.h.x,o.Y-m.h.Y)<m.k.alan;}):[m.h]).forEach(function(o){vurul(o,m.g,m.k);});
        if(m.k.alan){P.sac(m.h.x,m.h.Y,'#f58a3c',12,190);P.sac(m.h.x,m.h.Y,'#4a4038',8,120);a.halka(a.nokta(x,m.h.x,m.h.Y,70),'#ffb066',1);O.gurultu(.15,500,.25);}else P.sac(m.h.x,hy,m.k.yavas?'#d6fbff':'#fff2c4',3,90);return false;}
      m.x+=dx/u*s;m.y+=dy/u*s;return true;});
  },function(d){
    O.sabit(x,'alan',zemin);
    var i;
    if(hay||sk){var m=sk&&!hay?{x:sk.x,y:sk.y,r:menzil(sk),o:true}:{x:(M.floor(hay[0]/B)+.5)*B,y:(M.floor(hay[1]/B)+.5)*B,r:K[sec].m};if(hay)m.o=!dolu[M.floor(hay[0]/B)+','+M.floor(hay[1]/B)]&&altin>=K[sec].f&&!kule.some(function(k){return k.x===m.x&&k.y===m.y;});x.fillStyle=m.o?'rgba(255,255,255,.17)':'rgba(232,80,63,.25)';x.strokeStyle=m.o?'rgba(255,255,255,.7)':'#e8503f';x.lineWidth=2.5;x.beginPath();x.arc(m.x,m.y,m.r,0,7);x.fill();x.stroke();x.strokeRect(m.x-29,m.y-29,58,58);}
    // Kuleler ve düşmanlar aşağıdan yukarı doğru üst üste biner
    var l=kule.map(function(k){return{y:k.y+8,k:k};}).concat(dus.map(function(o){return{y:o.Y+(D[o.t].uc?60:0),o:o};}));l.push({y:(SONK[1]+.7)*B,kale:1});l.sort(function(p,q){return p.y-q.y;});
    l.forEach(function(q){if(q.k)kuleCiz(q.k);else if(q.o)dusCiz(q.o);else O.damga(x,'kale',130,150,kale,(SONK[0]+.5)*B,(SONK[1]-.15)*B);});
    mer.forEach(function(m){
      x.save();x.translate(m.x,m.y-m.z);if(m.k.alan){O.kure(x,0,0,7,'#2b343d');}
      else if(m.k.yavas){x.rotate(saat*9);x.fillStyle='#c9f7ff';x.strokeStyle='#3fa9bd';x.lineWidth=1.5;cokgen(x,[[8,0],[0,4],[-8,0],[0,-4]]);x.fill();x.stroke();}
      else{x.rotate(m.a);x.strokeStyle=m.k.delici?'#ffd98a':'#6b4426';x.lineWidth=m.k.delici?3:2.5;x.beginPath();x.moveTo(m.k.delici?-34:-13,0);x.lineTo(7,0);x.stroke();x.fillStyle='#f2f5f7';cokgen(x,[[6,-3.5],[13,0],[6,3.5]]);x.fill();if(!m.k.delici){x.strokeStyle='#e8503f';x.beginPath();x.moveTo(-14,-3);x.lineTo(-10,0);x.lineTo(-14,3);x.stroke();}}x.restore();});
    sim.forEach(function(s){[['rgba(180,140,242,.5)',9],['#e6d4ff',3.5]].forEach(function(q){x.strokeStyle=q[0];x.lineWidth=q[1];x.lineJoin='round';x.beginPath();x.moveTo(s.n[0][0],s.n[0][1]);for(i=1;i<s.n.length;i++){var p=s.n[i-1],n=s.n[i];for(var j=1;j<5;j++)x.lineTo(p[0]+(n[0]-p[0])*j/5+(M.random()-.5)*18,p[1]+(n[1]-p[1])*j/5+(M.random()-.5)*18);x.lineTo(n[0],n[1]);}x.stroke();});});
    P.ciz(x,d);
    if(bs>0||(!dus.length&&!cik.length)){x.fillStyle='rgba(10,16,22,.78)';O.kutu(x,W/2-230,10,460,42,12);x.fill();x.fillStyle='#f2f5f7';x.font='bold 23px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.fillText(bs>0?bilgi:'Sıradaki dalga: '+M.ceil(M.max(0,ara))+' sn',W/2,39);}
    t.forEach(function(e,i){e.style.opacity=altin<K[i].f?.5:1;});gu.style.opacity=sk&&sk.s<4&&altin>=fiyat(sk)?1:.5;hemen.style.opacity=!cik.length&&!dus.length?1:.4;
    a.durum('Altın: '+altin+' &nbsp; Can: '+can+' &nbsp; Dalga: '+dalga+'/'+SON);
    return !dus.length&&!cik.length&&!P.n;
  });
  function kuleCiz(k){
    var u=ust(k.t,k.s),s=M.min(3,k.s),y=k.dog*60;
    O.damga(x,'k'+k.t+k.s,84,124,function(x){x.translate(0,22);govde(x,k.t,k.s);},k.x,k.y-22-y);
    if(k.t===0||k.t===1||k.t===4){x.save();x.translate(k.x,k.y-u-5-y);var ters=M.cos(k.aci)<0;x.rotate(k.aci);x.translate(-k.tep*5,0);if(ters)x.scale(1,-1);O.damga(x,'s'+k.t+s,104,50,function(x){silah(x,k.t,s);});x.restore();}
    else if(k.tep>0){x.fillStyle=k.t===2?'rgba(200,250,255,'+k.tep*.5+')':'rgba(220,190,255,'+k.tep*.6+')';x.beginPath();x.arc(k.x,k.y-u-(k.t===2?14:24),16+k.tep*8,0,7);x.fill();}
    x.fillStyle='#ffd24a';x.strokeStyle='#1d232b';x.lineWidth=1.5;for(var i=1;i<k.s;i++){x.beginPath();x.arc(k.x-(k.s-2)*6+(i-1)*12,k.y+22,4,0,7);x.fill();x.stroke();}
  }
  function dusCiz(o){
    var t=D[o.t],f=M.floor(o.f)%4,uc=t.uc?22+M.sin(o.f)*4:0,b=o.t===3?1:0;
    x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(o.x+2,o.Y+2,t.r*(uc?.7:1.05),t.r*.36,0,0,7);x.fill();
    x.save();x.translate(o.x,o.Y-uc);if(o.s)x.scale(-1,1);var bz=o.y>0;
    O.damga(x,'d'+o.t+f+(bz?'b':''),b?140:84,b?130:84,function(x){x.translate(0,b?50:28);canavar(x,o.t,f,bz);},0,b?-50:-28);x.restore();
    if(o.p<o.pm){var g=b?60:34,Y=o.Y-uc-(b?98:56);x.fillStyle='#16222e';x.fillRect(o.x-g/2-1.5,Y-1.5,g+3,8);x.fillStyle=o.p>o.pm*.5?'#54c95f':o.p>o.pm*.25?'#ffb41f':'#e8503f';x.fillRect(o.x-g/2,Y,g*M.max(0,o.p/o.pm),5);}
  }
  function kale(x){
    x.translate(0,58);x.strokeStyle='#1d232b';x.lineWidth=2.5;x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(6,2,56,14,0,0,7);x.fill();
    function kl(X,w,h,c){var g=x.createLinearGradient(X,0,X+w,0);g.addColorStop(0,'#cfd8df');g.addColorStop(.5,c);g.addColorStop(1,'#6d7985');x.fillStyle=g;x.fillRect(X,-h,w,h);x.strokeRect(X,-h,w,h);for(var i=0;i<3;i++){x.fillStyle='#c3ccd4';x.fillRect(X-2+i*(w+4)/3+1,-h-9,(w+4)/3-4,10);x.strokeRect(X-2+i*(w+4)/3+1,-h-9,(w+4)/3-4,10);}}
    kl(-22,44,74,'#a7b2bd');kl(-50,30,52,'#9aa6b1');kl(20,30,52,'#9aa6b1');
    x.fillStyle='#3b2416';x.beginPath();x.moveTo(-13,0);x.lineTo(-13,-24);x.arc(0,-24,13,M.PI,0);x.lineTo(13,0);x.fill();x.stroke();x.strokeStyle='#8a5a33';x.lineWidth=2;[-6,0,6].forEach(function(X){x.beginPath();x.moveTo(X,0);x.lineTo(X,-33);x.stroke();});
    x.fillStyle='#20303f';[[-38,-34],[32,-34],[-4,-58]].forEach(function(p){O.kutu(x,p[0],p[1],7,13,3);x.fill();});
    x.strokeStyle='#1d232b';x.lineWidth=3;x.beginPath();x.moveTo(0,-82);x.lineTo(0,-112);x.stroke();x.lineWidth=2;x.fillStyle='#e8503f';x.beginPath();x.moveTo(1,-112);x.quadraticCurveTo(14,-118,28,-108);x.quadraticCurveTo(16,-102,1,-96);x.fill();x.stroke();
  }
  function zemin(x){
    var i,c,r,X,Y,h=function(i,n){var v=Math.sin(i*12.9898+n*78.233+no*3.7)*43758.5453;return v-Math.floor(v);};
    for(i=0;i<KW*KH;i++){c=i%KW;r=M.floor(i/KW);x.fillStyle=H_.z[(c+r)%2];x.fillRect(c*B,r*B,B,B);}
    for(i=0;i<260;i++){x.fillStyle=i%2?'rgba(255,255,255,.08)':'rgba(0,0,0,.07)';x.beginPath();x.ellipse(h(i,1)*W,h(i,2)*H,3+h(i,3)*9,2+h(i,4)*3,0,0,7);x.fill();}
    x.lineJoin=x.lineCap='round';[['rgba(0,0,0,.25)',64,5],[H_.y[0],62,0],[H_.y[1],51,0]].forEach(function(q){x.strokeStyle=q[0];x.lineWidth=q[1];x.beginPath();YOL.forEach(function(p,i){x[i?'lineTo':'moveTo']((p[0]+.5)*B,(p[1]+.5)*B+q[2]);});x.stroke();});
    for(var k in dolu){c=+k.split(',')[0];r=+k.split(',')[1];if(dolu[k]===1)for(i=0;i<4;i++){x.fillStyle=i%2?'rgba(0,0,0,.1)':'rgba(255,255,255,.16)';x.beginPath();x.ellipse(c*B+12+h(c*9+r,i)*36,r*B+12+h(r*13+c,i+4)*36,3+i,2+i*.5,0,0,7);x.fill();}}
    x.strokeStyle='#1d232b';x.lineWidth=2;
    for(i=0;i<KW*KH;i++){
      c=i%KW;r=M.floor(i/KW);X=c*B+30;Y=r*B+34;if(dolu[k=c+','+r]||h(i,9)>.3)continue;var v=h(i,5),s=.8+h(i,6)*.35;x.save();x.translate(X+(h(i,7)-.5)*16,Y);x.scale(s,s);
      x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(4,12,17,6,0,0,7);x.fill();
      if(v<.35){x.fillStyle=H_.d==='lav'?'#5f5254':'#98a2ab';cokgen(x,[[-14,12],[-11,0],[-2,-5],[9,-1],[14,12]]);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.3)';cokgen(x,[[-9,2],[-2,-3],[2,3],[-5,6]]);x.fill();}
      else if(H_.d==='agac'){x.fillStyle='#7a5230';x.fillRect(-3,0,6,13);x.strokeRect(-3,0,6,13);[['#2f7a35',0,-8,16],['#46994a',-4,-13,10],['#69b95f',-6,-16,5]].forEach(function(q,n){x.fillStyle=q[0];x.beginPath();x.arc(q[1],q[2],q[3],0,7);x.fill();if(!n)x.stroke();});}
      else if(H_.d==='kaktus'){x.lineWidth=12;x.beginPath();x.moveTo(0,11);x.lineTo(0,-18);x.moveTo(0,-2);x.lineTo(-12,-2);x.lineTo(-12,-11);x.moveTo(0,-6);x.lineTo(12,-6);x.lineTo(12,-15);x.stroke();x.lineWidth=8;x.strokeStyle='#4f9a4d';x.stroke();x.lineWidth=2;x.strokeStyle='#8fcf7f';x.beginPath();x.moveTo(-1,9);x.lineTo(-1,-17);x.stroke();}
      else if(H_.d==='cam'){x.fillStyle='#6b4a30';x.fillRect(-3,4,6,9);x.strokeRect(-3,4,6,9);[[18,6],[14,-6],[10,-17]].forEach(function(q){x.fillStyle='#2f6b5a';cokgen(x,[[-q[0],q[1]],[0,q[1]-18],[q[0],q[1]]]);x.fill();x.stroke();x.fillStyle='#fff';cokgen(x,[[-q[0]*.5,q[1]-9],[0,q[1]-18],[q[0]*.5,q[1]-9],[0,q[1]-6]]);x.fill();});}
      else if(H_.d==='mantar'){x.fillStyle='#e8dcc4';O.kutu(x,-5,-4,10,17,4);x.fill();x.stroke();x.fillStyle=v>.7?'#58d0c0':'#c05fd0';x.beginPath();x.ellipse(0,-5,17,12,0,M.PI,0);x.closePath();x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.75)';[[-8,-9,3],[2,-12,3.5],[9,-8,2.4]].forEach(function(q){x.beginPath();x.arc(q[0],q[1],q[2],0,7);x.fill();});}
      else{var g=x.createRadialGradient(0,6,2,0,6,17);g.addColorStop(0,'#fff0a0');g.addColorStop(.5,'#ff8a2b');g.addColorStop(1,'#b3261e');x.fillStyle=g;x.beginPath();x.ellipse(0,6,17,10,0,0,7);x.fill();x.strokeStyle='#241818';x.lineWidth=3.5;x.stroke();}
      x.restore();x.strokeStyle='#1d232b';x.lineWidth=2;
    }
    var g2=x.createRadialGradient(W/2,H/2,200,W/2,H/2,620);g2.addColorStop(0,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,.28)');x.fillStyle=g2;x.fillRect(0,0,W,H);
  }
}});
})();
