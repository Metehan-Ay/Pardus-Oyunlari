/* Simit Fırını'nın yetenek ağacı: ortasında dev simit dönen bir gök haritası. Parmakla gezilir, iki parmakla ya da düğmelerle büyür.
   Bir yetenek alınmadan ona bağlı olanlar görünmez. Kurallar simit-cekirdek.js içindedir. */
(function(){
var E=O.simitE,YZ='Ubuntu,"DejaVu Sans",sans-serif',ONB={};
function yapi(n){var i=E.SIRA.indexOf(n);return function(y){O.simitYapi(y,i);};}
function simge(k){return function(y){O.simitSimge[k](y);};}
function yuk(n,e){return function(y){O.simitYuk(y,{y:n,e:e});};}
function yazi(m,c,b){return function(y){y.font='900 '+(b||34)+'px '+YZ;y.textAlign='center';y.textBaseline='middle';y.lineJoin='round';y.lineWidth=8;y.strokeStyle='#2b1a10';y.strokeText(m,0,2);y.fillStyle=c;y.fillText(m,0,2);};}
function simit(n){return function(y){O.simitBuyuk(y,25,n===undefined?false:O.SIMITR[n]);};}
function cok(f,l){return function(y){l.forEach(function(q){y.save();y.translate(q[0],q[1]);y.scale(q[2],q[2]);f(y);y.restore();});};}
function ay(y){y.fillStyle='#ffe9a8';y.strokeStyle='#2b1a10';y.lineWidth=2.6;y.beginPath();y.arc(0,0,24,.6,5.2);y.quadraticCurveTo(-8,0,20,13.5);y.closePath();y.fill();y.stroke();}
function simsek(y){y.fillStyle='#ffe45a';y.strokeStyle='#2b1a10';y.lineWidth=3;y.lineJoin='round';y.beginPath();[[6,-28],[-18,6],[-2,6],[-8,28],[18,-6],[2,-6]].forEach(function(q,i){y[i?'lineTo':'moveTo'](q[0],q[1]);});y.closePath();y.fill();y.stroke();}
function miknatis(y){y.lineCap='butt';[[19,'#2b1a10'],[13,'#e8503f']].forEach(function(q){y.lineWidth=q[0];y.strokeStyle=q[1];y.beginPath();y.moveTo(-15,-20);y.lineTo(-15,4);y.arc(0,4,15,Math.PI,0,true);y.lineTo(15,-20);y.stroke();});y.fillStyle='#eef2f6';y.strokeStyle='#2b1a10';y.lineWidth=3;[-21.5,8.5].forEach(function(X){y.fillRect(X,-23,13,11);y.strokeRect(X,-23,13,11);});}
function yanki(y){[[27,.3],[20,.6]].forEach(function(q){y.globalAlpha=q[1];y.strokeStyle='#8fd8ff';y.lineWidth=4;y.beginPath();y.arc(0,0,q[0],0,7);y.stroke();});y.globalAlpha=1;y.save();y.scale(.62,.62);O.simitYapi(y,0);y.restore();}
function etiket(y){y.fillStyle='#e8503f';y.strokeStyle='#2b1a10';y.lineWidth=3;y.lineJoin='round';y.beginPath();y.moveTo(-26,-2);y.lineTo(-6,-22);y.lineTo(24,-22);y.lineTo(24,8);y.lineTo(4,28);y.closePath();y.fill();y.stroke();y.fillStyle='#fff';y.beginPath();y.arc(15,-13,4,0,7);y.fill();y.stroke();y.save();y.translate(1,3);y.rotate(-.78);y.font='900 21px '+YZ;y.textAlign='center';y.textBaseline='middle';y.fillText('%',0,0);y.restore();}
function kurdele(y){y.lineJoin='round';y.strokeStyle='#2b1a10';y.lineWidth=3;y.fillStyle='#e8503f';y.fillRect(-30,-7,60,14);y.strokeRect(-30,-7,60,14);y.fillStyle='#ff7a5c';[-1,1].forEach(function(s){y.beginPath();y.moveTo(0,0);y.quadraticCurveTo(s*10,-26,s*22,-16);y.quadraticCurveTo(s*24,-2,0,0);y.fill();y.stroke();y.beginPath();y.moveTo(0,2);y.lineTo(s*7,26);y.lineTo(s*15,21);y.lineTo(s*4,2);y.fill();y.stroke();});y.fillStyle='#ffd24a';y.beginPath();y.arc(0,0,6,0,7);y.fill();y.stroke();}
function kurabiye(y){y.fillStyle='#c98a4a';y.strokeStyle='#2b1a10';y.lineWidth=3;y.beginPath();y.arc(0,0,24,0,7);y.fill();y.stroke();y.fillStyle='#4a2410';[[-10,-7,4.4],[8,-12,3.8],[11,5,4.6],[-4,9,4.2],[3,-2,3]].forEach(function(p){y.beginPath();y.arc(p[0],p[1],p[2],0,7);y.fill();});}
function kalkan(y){y.lineJoin='round';y.strokeStyle='#2b1a10';y.lineWidth=3;[[1,'#7a55c8'],[.72,'#c9a8ff']].forEach(function(q){y.save();y.scale(q[0],q[0]);y.beginPath();y.moveTo(0,-29);y.quadraticCurveTo(13,-20,25,-20);y.quadraticCurveTo(26,14,0,30);y.quadraticCurveTo(-26,14,-25,-20);y.quadraticCurveTo(-13,-20,0,-29);y.closePath();y.fillStyle=q[1];y.fill();y.stroke();y.restore();});y.save();y.scale(.42,.42);O.simitBuyuk(y,25,false);y.restore();}
function yonca(y){y.strokeStyle='#2b1a10';y.lineWidth=3;y.lineCap='round';y.beginPath();y.moveTo(0,2);y.quadraticCurveTo(4,18,14,28);y.stroke();for(var i=0;i<4;i++){y.save();y.rotate(i*Math.PI/2+.785);y.beginPath();y.moveTo(0,0);y.bezierCurveTo(-20,-8,-12,-30,0,-20);y.bezierCurveTo(12,-30,20,-8,0,0);y.fillStyle=i%2?'#4fc46a':'#3aa854';y.fill();y.stroke();y.restore();}}
function kasa(y){y.strokeStyle='#2b1a10';y.lineWidth=3;O.kutu(y,-26,-24,52,46,6);y.fillStyle='#7f8da0';y.fill();y.stroke();O.kutu(y,-19,-17,38,32,4);y.fillStyle='#a9b7c8';y.fill();y.stroke();y.fillStyle='#ffd24a';y.beginPath();y.arc(0,-1,9,0,7);y.fill();y.stroke();y.beginPath();y.moveTo(0,-14);y.lineTo(0,12);y.moveTo(-13,-1);y.lineTo(13,-1);y.stroke();y.fillStyle='#39424d';y.fillRect(-20,22,9,6);y.fillRect(11,22,9,6);}
var RES={mr:simit(),u1:cok(yapi(3),[[-13,-10,.55],[14,-8,.6],[0,12,.7]]),u2:yapi(2),u3:cok(yapi(3),[[-14,2,.62],[14,2,.62]]),u4:cok(simit(),[[0,9,.8],[0,-9,.72]]),u5:yapi(6),u6:yazi('7','#ffd24a',50),u7:simge('ates'),
  d1:yapi(0),kr:simge('yildiz'),d2:yanki,kz:simge('ates'),d3:simsek,kg:cok(simge('yildiz'),[[-13,8,.6],[2,-8,.7],[16,10,.55]]),d4:cok(yapi(0),[[-15,-8,.6],[15,-10,.6],[0,12,.72]]),
  a1:simit(0),q1:simge('kese1'),as:cok(simit(0),[[-11,-6,.72],[11,8,.72]]),yg:cok(simit(0),[[10,-8,.7],[-3,4,.5],[-14,14,.34]]),a2:miknatis,y7:yazi('777','#ff7ae0',30),q2:cok(yapi(0),[[0,0,.95]]),
  g1:ay,h1:yapi(5),uy:simge('cay'),g2:yapi(25),g3:yapi(27),h3:cok(simge('cay'),[[0,3,.9]]),g4:yapi(34),
  f1:yapi(7),y1:simge('para'),i1:simge('insaat'),f2:etiket,i3:kurdele,ef:simit(3),e2:yazi('×2','#ffc83a'),
  r1:yapi(44),s1:yapi(1),r2:simit(2),tk:yapi(10),mu:simge('altin'),r4:function(y){O.simitSimge.kapi(y);},r3:yazi('×2','#ff9ae0'),
  c1:yapi(4),z1:simge('kapi'),hz:yapi(30),ys:cok(simge('yildiz'),[[-12,-8,.7],[12,6,.8]]),s2:simge('kamera'),bs:simit(9),c2:yapi(47),
  fa:yapi(28),fb:cok(yapi(6),[[-13,-10,.55],[14,-8,.55],[0,12,.7]]),fc:cok(yapi(9),[[0,0,.95]]),fd:cok(yapi(1),[[-14,2,.62],[14,2,.62]]),fe:yapi(16),ff:yapi(14),fg:cok(simit(),[[-14,8,.5],[14,8,.5],[0,-8,.62]]),fh:yapi(20),
  la:simge('el'),lb:cok(simge('ates'),[[0,2,.8]]),lc:yapi(4),ld:cok(simge('ates'),[[-12,6,.6],[13,6,.6],[0,-8,.7]]),lf:cok(simsek,[[-12,0,.7],[12,0,.7]]),lg:yazi('×300','#ff9ae8',26),le:cok(yapi(0),[[-10,8,.7],[14,-12,.5]]),lh:simge('merdane'),
  ba:simit(5),bb:yazi('×7','#ffd24a',38),bd:simge('kese2'),be:kurabiye,bf:cok(kurabiye,[[-13,7,.6],[13,7,.6],[0,-12,.6]]),bc:yazi('×25','#c9a8ff',32),bg:yazi('77','#ff7ae0',40),bh:yapi(12),
  nb:yapi(22),nf:yapi(23),nd:cok(kurabiye,[[-10,6,.72],[14,-10,.5]]),na:yapi(21),nc:cok(simge('kapi'),[[0,0,.9]]),ng:cok(simge('cay'),[[-13,4,.62],[13,4,.62]]),ne:cok(simge('yildiz'),[[8,-8,.7],[-12,12,.4]]),nh:yapi(18),
  pa:cok(etiket,[[0,0,.85]]),pb:yazi('%0','#8fe07a',34),pd:cok(kurdele,[[0,0,.85]]),pc:yapi(8),pe:cok(yapi(2),[[-13,8,.6],[13,8,.6],[0,-10,.6]]),pf:cok(simge('insaat'),[[0,0,.85]]),pg:simit(8),ph:yapi(36),
  ma:yapi(5),mb:yapi(3),mc:yapi(40),md:simit(6),mf:simit(1),me:yapi(42),mg:simit(13),mh:yapi(17),
  wc:cok(simge('para'),[[0,0,.9]]),wa:yonca,wb:kasa,wd:yapi(26),we:cok(simge('kamera'),[[0,0,.8]]),wf:cok(yapi(46),[[0,0,.85]]),wg:simge('kese1'),wh:yapi(46),wk:kalkan};
/* Yerler: her dal ortadan dışa uzanan bir takımyıldız. [uzaklık, yana kayma] */
var YER=[[310,0],[505,-135],[545,135],[725,-255],[755,255],[950,-270],[1150,-130],[530,0],[720,-85],[760,85],[925,-92],[965,92],[940,270],[1165,130],[1350,0],[335,165]],P={mr:[0,0]};
E.DAL.forEach(function(d,n){
  var A=-Math.PI/2+n*Math.PI*2/7,yn=n%2?-1:1,l=d.l,K=YER.map(function(y){return y.slice();});
  // Bağlı olduğu yetenek hangi yandaysa o yanda durur, çizgiler kesişmez
  if(l[3][5]===2){K[3][1]*=-1;K[4][1]*=-1;}
  function yan(i){return K[i][1]<0?-1:1;}
  K[5][1]=yan(l[5][5])*270;K[12][1]=-K[5][1];K[6][1]=yan(l[6][5])*130;K[13][1]=-K[6][1];
  if((l[13][5]===10)===(K[13][1]>0)){K[8][1]*=-1;K[9][1]*=-1;K[10][1]*=-1;K[11][1]*=-1;}
  l.forEach(function(q,i){var r=K[i][0],k=K[i][1]*yn;P[q[0]]=[Math.cos(A)*r-Math.sin(A)*k,Math.sin(A)*r+Math.cos(A)*k];});});
function renk(q){return q.dal<0?'#ffd24a':E.DAL[q.dal].r;}
function R(q){return q.dal<0?92:q.n===1?56:44;}
function on(k,w,h,fn){if(!ONB[k]){var c=ONB[k]=document.createElement('canvas');var k2=w>600?1:2.2;c.width=w*k2;c.height=h*k2;var y=c.getContext('2d');y.scale(k2,k2);y.translate(w/2,h/2);fn(y);}return ONB[k];}
function rr(h,a){var n=parseInt(h.slice(1),16);return'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')';}
// Bulutsular, samanyolu ve uzak yıldızlar bir kez çizilir
function gok(){return on('gok',1500,1000,function(y){
  var g=y.createRadialGradient(0,0,60,0,0,900),i,A,r;g.addColorStop(0,'#3a2468');g.addColorStop(.35,'#1c1444');g.addColorStop(.7,'#0c0c2a');g.addColorStop(1,'#050614');y.fillStyle=g;y.fillRect(-750,-500,1500,1000);
  function bulut(X,Y,b,c,a){var q=y.createRadialGradient(X,Y,0,X,Y,b);q.addColorStop(0,rr(c,a));q.addColorStop(.5,rr(c,a*.4));q.addColorStop(1,rr(c,0));y.fillStyle=q;y.fillRect(X-b,Y-b,b*2,b*2);}
  y.globalCompositeOperation='lighter';
  E.DAL.forEach(function(d,n){A=-Math.PI/2+n*Math.PI*2/7;for(i=0;i<9;i++){r=170+i*52;bulut(Math.cos(A+Math.sin(i*2.3+n)*.24)*r*1.15,Math.sin(A+Math.sin(i*2.3+n)*.24)*r*.86,100+(i*37%5)*30,d.r,.15);}});
  for(i=0;i<70;i++){var X=-750+i*22,Y=X*.42+Math.sin(i*1.7)*46;bulut(X,Y,60+i*13%50,i%3?'#8a7cff':'#ff9ad0',.075);}
  for(i=0;i<900;i++){X=Math.random()*1500-750;Y=i%3?Math.random()*1000-500:X*.42+(Math.random()+Math.random()-1)*130;r=Math.random();y.fillStyle='rgba('+(r>.8?'255,220,180':r>.6?'180,205,255':'255,255,255')+','+(.15+Math.random()*.6)+')';y.fillRect(X,Y,r>.95?2.2:1.2,r>.95?2.2:1.2);}
  // ortada sarmal gökada
  for(i=0;i<340;i++){var kl=i%4,u=i/340,A2=kl*Math.PI/2+u*5.4,b2=70+u*430;bulut(Math.cos(A2)*b2*1.25+(Math.random()-.5)*36,Math.sin(A2)*b2*.8+(Math.random()-.5)*36,16+u*46,['#ffd9a0','#b9a2ff','#8fc4ff','#ffa8d8'][kl],.11*(1-u*.7));}
  bulut(0,0,260,'#ffca7a',.4);y.globalCompositeOperation='source-over';});}
// Uzaktaki gezegenler
var GEZ=[[-640,-330,.34,150,function(y){top(y,62,['#ffcf8a','#d8783a','#6a2a1a']);y.save();y.rotate(-.35);y.scale(1,.28);y.lineWidth=13;y.strokeStyle='rgba(255,226,170,.85)';y.beginPath();y.arc(0,0,98,-.15,Math.PI+.15);y.stroke();y.lineWidth=5;y.strokeStyle='rgba(200,140,255,.8)';y.beginPath();y.arc(0,0,114,-.1,Math.PI+.1);y.stroke();y.restore();}],
  [690,-250,.27,90,function(y){top(y,60,['#c8fff0','#3aa8b8','#0e3a5a']);y.globalAlpha=.35;y.fillStyle='#fff';[[-20,-14,26,6],[10,8,34,7],[-8,28,22,5]].forEach(function(q){y.beginPath();y.ellipse(q[0],q[1],q[2],q[3],-.2,0,7);y.fill();});y.globalAlpha=1;}],
  [560,420,.42,110,function(y){top(y,74,['#ffb8e4','#a04ac0','#321050']);[[-24,-18,14],[20,6,19],[-12,34,10]].forEach(function(q){y.fillStyle='rgba(40,8,70,.4)';y.beginPath();y.arc(q[0],q[1],q[2],0,7);y.fill();});}]];
function top(y,r,l){var g=y.createRadialGradient(-r*.4,-r*.45,r*.1,0,0,r*1.05);g.addColorStop(0,l[0]);g.addColorStop(.5,l[1]);g.addColorStop(1,l[2]);y.fillStyle=g;y.beginPath();y.arc(0,0,r,0,7);y.fill();}
function yakin(){return on('yakin',700,700,function(y){for(var i=0;i<46;i++){var X=(i*263%700)-350,Y=(i*419%700)-350,b=1.2+i*7%5*.5;y.globalAlpha=.35+i%4*.15;y.fillStyle=i%5?'#fff':'#ffe0a0';y.beginPath();y.arc(X,Y,b,0,7);y.fill();if(i%9===0){y.globalAlpha=.5;y.fillRect(X-9,Y-.6,18,1.2);y.fillRect(X-.6,Y-9,1.2,18);}}});}
function parla(c){return on('parla'+c,200,200,function(y){var g=y.createRadialGradient(0,0,0,0,0,100);g.addColorStop(0,rr(c,.85));g.addColorStop(.35,rr(c,.32));g.addColorStop(1,rr(c,0));y.fillStyle=g;y.fillRect(-100,-100,200,200);});}
// Mücevher gibi düğüm. d: 0 alınmadı, 1 alındı, 2 tamam
function dugum(q,d){var r=R(q);return on('n'+q.id+d,r*2+40,r*2+40,function(y){var c=renk(q),g;
  function yol(b){y.beginPath();if(q.n===1&&q.dal>=0)for(var i=0;i<8;i++){var A=i*Math.PI/4+Math.PI/8;y[i?'lineTo':'moveTo'](Math.cos(A)*b*1.06,Math.sin(A)*b*1.06);}else y.arc(0,0,b,0,7);y.closePath();}
  y.shadowColor='rgba(0,0,0,.7)';y.shadowBlur=12;y.shadowOffsetY=5;yol(r);y.fillStyle='#120c28';y.fill();y.shadowColor='transparent';
  g=y.createLinearGradient(0,-r,0,r);if(d===2){g.addColorStop(0,'#fff6c8');g.addColorStop(.45,'#ffc83a');g.addColorStop(.55,'#c87a14');g.addColorStop(1,'#ffe08a');}else if(d){g.addColorStop(0,'#fff');g.addColorStop(.3,c);g.addColorStop(1,rr(c,.75));}else{g.addColorStop(0,'#8d86ab');g.addColorStop(1,'#453d68');}
  yol(r);y.fillStyle=g;y.fill();yol(r-5);y.fillStyle='#170f33';y.fill();yol(r-7);g=y.createRadialGradient(0,-r*.35,r*.1,0,0,r);g.addColorStop(0,d?rr(c,.85):'#4b4370');g.addColorStop(1,d?rr(c,.14):'#1c1538');y.fillStyle=g;y.fill();
  y.save();y.scale(r/44*1.02,r/44*1.02);if(!d)y.globalAlpha=.8;RES[q.id](y);y.restore();y.globalAlpha=1;
  y.save();yol(r-7);y.clip();y.globalAlpha=.2;y.fillStyle='#fff';y.beginPath();y.ellipse(0,-r*.72,r*.95,r*.5,0,0,7);y.fill();y.restore();});}
function ad(q){return on('ad'+q.id,260,34,function(y){y.font='bold 22px '+YZ;y.textAlign='center';y.textBaseline='middle';y.lineJoin='round';y.lineWidth=6;y.strokeStyle='rgba(6,4,18,.9)';y.strokeText(q.ad,0,0);y.fillStyle='#fff';y.fillText(q.ad,0,0);});}
var YL='<svg viewBox="0 0 20 20"><path d="M10 1l2.700 5.800 6.300.8-4.600 4.300 1.200 6.300L10 15.100 4.400 18.200l1.200-6.300L1 7.600l6.300-.8z" fill="#ffd24a" stroke="#7a4a08" stroke-width="1"/></svg>';
O.simitAgac=function(a,s,o){
  var p=O.el('ya',document.getElementById('sahne')),c=document.createElement('canvas'),x=c.getContext('2d'),W=0,H=0,ol=1,t=0,son=0,cam={x:0,y:0,z:.8},hed=null,sec=null,dog={},pr=[],hz=[0,0],kay=[],kayS=4;
  p.appendChild(c);
  var bas=O.el('ya-bas',p,'<b>Yetenek ağacı</b><span class="ya-yil"></span>'),yil=bas.lastChild,kap=O.el('dugme',bas,'Kapat'),alt=O.el('ya-alt',p),sag=O.el('ya-sag',p);
  function kapat(){O.simitAgac.acik=false;p.remove();}
  O.dokun(kap,function(){O.ses('tik');kapat();});
  [['+',function(){yakinlas(1.35);}],['−',function(){yakinlas(1/1.35);}],['<svg viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>',function(){sigdir();}]].forEach(function(q){O.dokun(O.el('ya-dg',sag,q[0]),function(){O.ses('tik');q[1]();});});
  function gorunur(q){return !q.on||s.yet[q.on]>0;}
  function boyut(){var r=p.getBoundingClientRect();ol=O.oran(r.width);W=r.width;H=r.height;c.width=Math.round(W*ol);c.height=Math.round(H*ol);}
  function sinirla(k){k.z=Math.max(.24,Math.min(2.4,k.z));var u=1300;k.x=Math.max(-u,Math.min(u,k.x));k.y=Math.max(-u,Math.min(u,k.y));return k;}
  function yakinlas(k,X,Y){var h=hed||{x:cam.x,y:cam.y,z:cam.z},z0=h.z,z=Math.max(.24,Math.min(2.4,z0*k)),dx=X===undefined?0:X-W/2,dy=X===undefined?0:Y-H/2;hed=sinirla({x:h.x+dx/z0-dx/z,y:h.y+dy/z0-dy/z,z:z});}
  function sigdir(hemen){var a1=-190,b1=-190,a2=190,b2=190;E.AGAC.forEach(function(q){if(!gorunur(q))return;var y=P[q.id];a1=Math.min(a1,y[0]-130);a2=Math.max(a2,y[0]+130);b1=Math.min(b1,y[1]-80);b2=Math.max(b2,y[1]+110);});hed=sinirla({x:(a1+a2)/2,y:(b1+b2)/2,z:Math.min(1.25,W/(a2-a1),(H-90)/(b2-b1))});hed.y-=20/hed.z;if(hemen){cam=hed;hed=null;}}
  /* Parmaklar: biri kaydırır, ikisi büyütür; kaydırmadan bırakılan dokunuş seçer */
  var par={},ilk=null,yol=0,aralik=0;
  function yerel(e){var r=c.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];}
  function liste(){return Object.keys(par).map(function(k){return par[k];});}
  function bas0(id,q){par[id]=q;O.uyan=performance.now();hed=null;hz=[0,0];var l=liste();if(l.length===1){ilk=q;yol=0;}else{yol=99;aralik=Math.hypot(l[0][0]-l[1][0],l[0][1]-l[1][1]);}}
  function oyna(id,q){if(!par[id])return;var e=par[id],l;O.uyan=performance.now();par[id]=q;l=liste();var n=l.length,dx=(q[0]-e[0])/n,dy=(q[1]-e[1])/n;if(ilk)yol=Math.max(yol,Math.hypot(q[0]-ilk[0],q[1]-ilk[1]));if(yol<12&&n===1){par[id]=e;return;}cam.x-=dx/cam.z;cam.y-=dy/cam.z;hz=[hz[0]*.5+dx*30,hz[1]*.5+dy*30];
    if(n>1){var y=Math.hypot(l[0][0]-l[1][0],l[0][1]-l[1][1]);if(aralik>10&&y>10){var X=(l[0][0]+l[1][0])/2-W/2,Y=(l[0][1]+l[1][1])/2-H/2,z=Math.max(.24,Math.min(2.4,cam.z*y/aralik));cam.x+=X/cam.z-X/z;cam.y+=Y/cam.z-Y/z;cam.z=z;}aralik=y;}sinirla(cam);}
  function birak(id){var q=par[id];if(!q)return;delete par[id];if(liste().length===0&&yol<12)sece(ilk);if(liste().length)hz=[0,0];ilk=null;}
  if(window.PointerEvent){c.addEventListener('pointerdown',function(e){e.preventDefault();try{c.setPointerCapture(e.pointerId);}catch(z){}bas0(e.pointerId,yerel(e));});c.addEventListener('pointermove',function(e){oyna(e.pointerId,yerel(e));});['pointerup','pointercancel'].forEach(function(n){c.addEventListener(n,function(e){birak(e.pointerId);});});}
  else O.surukle(c,function(q,X,Y){var k=yerel({clientX:X,clientY:Y});if(q===0)bas0(1,k);else if(q===1)oyna(1,k);else birak(1);});
  c.addEventListener('wheel',function(e){e.preventDefault();var q=yerel(e);yakinlas(e.deltaY<0?1.18:1/1.18,q[0],q[1]);},{passive:false});
  function sece(q){if(!q)return;var X=(q[0]-W/2)/cam.z+cam.x,Y=(q[1]-H/2)/cam.z+cam.y,b=null,en=1e9;E.AGAC.forEach(function(n){if(!gorunur(n))return;var u=Math.hypot(P[n.id][0]-X,P[n.id][1]+8-Y)/(R(n)+Math.max(16,16/cam.z));if(u<1&&u<en){en=u;b=n;}});
    if(b){sec=b.id;O.ses('tik');kart();}else if(sec){sec=null;kart();}}
  function yildiz(){yil.innerHTML=YL+'<b>'+o.yz(s.sus)+'</b>yıldız susam';}
  function kart(){
    yildiz();var q=sec&&E.AG[sec];alt.className='ya-alt'+(q?' acik':'');if(!q)return;
    var n=s.yet[q.id]||0,f=E.yetF(s,q),v=n<q.n&&f<=s.sus,no='';for(var i=0;i<q.n;i++)no+='<u'+(i<n?' class="d"':'')+'></u>';
    alt.innerHTML='';alt.style.setProperty('--r',renk(q));alt.appendChild(o.resim(RES[q.id],4.4));
    O.el('ya-ac',alt,'<b>'+q.ad+(q.dal<0?'':'<i>'+E.DAL[q.dal].ad+'</i>')+'</b><em>'+no+'</em><span>'+q.ac((n||1)*q.v)+'</span>'+(n&&n<q.n?'<span class="son">Sonraki: '+q.ac((n+1)*q.v)+'</span>':''));
    if(n>=q.n){O.el('ya-tam',alt,'Tamam');return;}
    var b=O.el('ya-al'+(v?' ol':''),alt,YL+o.yz(f));
    O.dokun(b,function(){
      if(!E.alYet(s,q)){O.ses('kotu');return;}
      var k=P[q.id],r=renk(q),ys=n+1===q.n,i,A,h;for(i=0;i<(ys?70:36);i++){A=Math.random()*6.28;h=90+Math.random()*(ys?420:260);pr.push({x:k[0],y:k[1],u:Math.cos(A)*h,v:Math.sin(A)*h,t:0,s:.6+Math.random()*.7,c:i%4?r:'#ffffff',b:5+Math.random()*9});}
      pr.push({x:k[0],y:k[1],h:1,t:0,s:.7,c:r,b:R(q)});if(ys){pr.push({x:k[0],y:k[1],h:1,t:-.15,s:.9,c:'#ffffff',b:R(q)*1.3});O.nota(1319,.25,.14);O.nota(1568,.3,.22);}O.ses('iyi');
      if(!n){var y=E.AGAC.filter(function(w){return w.on===q.id;});y.forEach(function(w,i){dog[w.id]=t+.35+i*.18;O.nota(660+i*180,.14,.4+i*.18);});if(y.length){var mx=0,my=0;y.forEach(function(w){mx+=P[w.id][0];my+=P[w.id][1];});mx=(mx/y.length+k[0])/2;my=(my/y.length+k[1])/2;if(q.dal<0)sigdir();else hed=sinirla({x:mx,y:my+60/cam.z,z:Math.max(cam.z,.75)});}}
      o.oldu();kart();
    });
  }
  function egri(q){var A=P[q.on],B=P[q.id],mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,g=q.dal%2?-1:1,dx=B[0]-A[0],dy=B[1]-A[1];return[A,[mx-dy*.12*g*(q.s%2?1:-1),my+dx*.12*g*(q.s%2?1:-1)],B];}
  function nokta(e,k){var u=1-k;return[u*u*e[0][0]+2*u*k*e[1][0]+k*k*e[2][0],u*u*e[0][1]+2*u*k*e[1][1]+k*k*e[2][1]];}
  function ciz(){
    var i,k,z=cam.z*ol,cw=c.width,ch=c.height,G=gok(),Yk=yakin();
    // arka plan derinliğe göre farklı hızda kayar
    k=Math.max(cw/1500,ch/1000)*(1.22+.1*(cam.z-.3));x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.fillStyle='#050614';x.fillRect(0,0,cw,ch);x.translate(cw/2-cam.x*.085*ol,ch/2-cam.y*.06*ol);x.rotate(Math.sin(t*.03)*.015);x.drawImage(G,-750*k,-500*k,1500*k,1000*k);
    [[.22,.75,.7],[.45,1.25,.55]].forEach(function(q){var b=700*q[1]*ol*(.8+.2*cam.z),ox=((-cam.x*q[0]*ol+t*3*q[0])%b+b)%b,oy=((-cam.y*q[0]*ol)%b+b)%b;x.setTransform(1,0,0,1,0,0);x.globalAlpha=q[2]*(.85+.15*Math.sin(t*1.7+q[0]*9));for(var X=ox-b;X<cw;X+=b)for(var Y=oy-b;Y<ch;Y+=b)x.drawImage(Yk,X,Y,b,b);});
    GEZ.forEach(function(q,n){k=q[3]*ol*(.75+.25*cam.z)*(n===1?1.1:1.35);x.setTransform(1,0,0,1,cw/2+(q[0]*.95-cam.x*q[2])*ol,ch/2+(q[1]-cam.y*q[2])*ol);x.rotate(n===0?0:t*.01);x.globalAlpha=.95;x.drawImage(on('gez'+n,260,260,q[4]),-k,-k,k*2,k*2);});
    kay.forEach(function(q){x.setTransform(1,0,0,1,0,0);x.translate(q.x*cw,q.y*ch);x.rotate(q.a);x.globalAlpha=Math.sin(Math.min(1,q.t/q.s)*Math.PI);x.drawImage(O.isik('#ffffff'),-150*ol,-2*ol,170*ol,4*ol);});
    x.setTransform(z,0,0,z,cw/2-cam.x*z,ch/2-cam.y*z);
    // yörüngeler
    [310,530,740,945,1155,1350].forEach(function(r,n){x.globalAlpha=.1;x.strokeStyle='#cfc4ff';x.lineWidth=1.5/Math.max(.5,cam.z);x.beginPath();x.arc(0,0,r,0,7);x.stroke();});
    // ortadaki güneş simit
    x.globalAlpha=.85;k=330+Math.sin(t*1.3)*12;x.drawImage(parla('#ffb03a'),-k,-k,k*2,k*2);
    for(i=0;i<16;i++){x.save();x.rotate(i*Math.PI/8+t*.05);x.globalAlpha=.1+.05*Math.sin(t*2+i*2);x.fillStyle='#ffe0a0';x.beginPath();x.moveTo(90,-7);x.lineTo(230+(i%2)*46,0);x.lineTo(90,7);x.fill();x.restore();}
    // bağlar
    E.AGAC.forEach(function(q){
      if(!q.on||!gorunur(q))return;var e=egri(q),n=s.yet[q.id]||0,r=renk(q),b=dog[q.id]===undefined?1:Math.max(0,Math.min(1,(t-dog[q.id])/.45)),j,y;if(b<=0)return;
      x.beginPath();x.moveTo(e[0][0],e[0][1]);if(b<1)for(j=1;j<=12;j++){y=nokta(e,b*j/12);x.lineTo(y[0],y[1]);}else x.quadraticCurveTo(e[1][0],e[1][1],e[2][0],e[2][1]);
      x.strokeStyle=r;x.lineCap='round';
      if(n){x.globalAlpha=.16;x.lineWidth=20;x.stroke();x.globalAlpha=.4;x.lineWidth=9;x.stroke();x.globalAlpha=1;x.lineWidth=3.5;x.strokeStyle='#fff';x.stroke();for(j=0;j<2;j++){y=nokta(e,(t*.32+j*.5+q.s*.17)%1);x.drawImage(parla(r),y[0]-17,y[1]-17,34,34);}}
      else{x.globalAlpha=.6;x.lineWidth=3;x.setLineDash([3,12]);x.lineDashOffset=-t*18;x.stroke();x.setLineDash([]);}
    });
    // düğümler
    E.AGAC.forEach(function(q){
      if(!gorunur(q))return;var y=P[q.id],r=R(q),n=s.yet[q.id]||0,b=dog[q.id]===undefined?1:(t-dog[q.id]-.3)/.4,olur=n<q.n&&E.yetF(s,q)<=s.sus,d=n>=q.n?2:n?1:0,cc=renk(q);if(b<=0)return;b=b>=1?1:1+2.7*Math.pow(b-1,3)+1.7*Math.pow(b-1,2);
      x.save();x.translate(y[0],y[1]+(q.dal<0?0:Math.sin(t*1.1+q.s*2+q.dal)*3));x.scale(b,b);
      if(n&&q.dal>=0){x.globalAlpha=d===2?.9:.55;x.drawImage(parla(d===2?'#ffd24a':cc),-r*1.9,-r*1.9,r*3.8,r*3.8);}
      if(d===2&&q.dal>=0){x.save();x.rotate(t*.35);x.fillStyle='#ffe9a0';for(i=0;i<8;i++){x.rotate(Math.PI/4);x.globalAlpha=.5;x.beginPath();x.moveTo(r+2,-6);x.lineTo(r+22+Math.sin(t*3+i)*4,0);x.lineTo(r+2,6);x.fill();}x.restore();}
      if(olur){k=(t*.8)%1;x.globalAlpha=(1-k)*.9;x.strokeStyle=cc;x.lineWidth=5*(1-k)+1;x.beginPath();x.arc(0,0,r+4+k*24,0,7);x.stroke();}
      x.globalAlpha=1;
      if(q.dal<0){x.save();x.rotate(t*.12);var S=on('orta',380,380,function(y){y.shadowColor='rgba(0,0,0,.6)';y.shadowBlur=20;O.simitBuyuk(y,r*1.75);});x.drawImage(S,-190*.62,-190*.62,380*.62,380*.62);x.restore();}
      else{var D=dugum(q,d);k=D.width/2.2;x.drawImage(D,-k/2,-k/2,k,k);}
      // seviye yayları
      if(q.n>1){k=Math.PI*2/q.n;for(i=0;i<q.n;i++){x.strokeStyle=i<n?(d===2?'#ffe27a':cc):'rgba(255,255,255,.2)';x.lineWidth=i<n?6:4;x.lineCap='butt';x.beginPath();x.arc(0,0,r+(q.dal<0?34:9),-Math.PI/2+i*k+.07,-Math.PI/2+(i+1)*k-.07);x.stroke();}}
      if(sec===q.id){x.strokeStyle='#fff';x.lineWidth=4;x.lineCap='round';for(i=0;i<4;i++){x.beginPath();x.arc(0,0,r+(q.dal<0?48:20),t*.9+i*Math.PI/2,t*.9+i*Math.PI/2+.8);x.stroke();}}
      if(cam.z>.4){k=Math.max(1,Math.min(1.45,.85/cam.z));x.globalAlpha=Math.min(1,(cam.z-.4)*8)*(n||olur?1:.8);x.drawImage(ad(q),-130*k,r+(q.dal<0?46:15),260*k,34*k);}
      x.restore();
    });
    pr=pr.filter(function(q){if(q.t<0)return true;k=q.t/q.s;if(k>=1)return false;if(q.h){x.globalAlpha=1-k;x.strokeStyle=q.c;x.lineWidth=12*(1-k)+1;x.beginPath();x.arc(q.x,q.y,q.b+k*190,0,7);x.stroke();}else{x.globalAlpha=1-k;x.drawImage(parla(q.c),q.x-q.b,q.y-q.b,q.b*2,q.b*2);}return true;});x.globalAlpha=1;
  }
  function kare(z){
    if(!document.body.contains(p)){O.simitAgac.acik=false;return;}
    var d=son?Math.min((z-son)/1000,.06):0;son=z;t+=d;
    if(hed){var k=1-Math.pow(.002,d);cam.x+=(hed.x-cam.x)*k;cam.y+=(hed.y-cam.y)*k;cam.z+=(hed.z-cam.z)*k;if(Math.abs(hed.z-cam.z)<.002&&Math.hypot(hed.x-cam.x,hed.y-cam.y)<.5)hed=null;}
    else if(!liste().length&&(Math.abs(hz[0])+Math.abs(hz[1])>4)){cam.x-=hz[0]*d/cam.z;cam.y-=hz[1]*d/cam.z;hz[0]*=Math.pow(.02,d);hz[1]*=Math.pow(.02,d);sinirla(cam);}
    pr.forEach(function(q){q.t+=d;if(q.u){q.x+=q.u*d;q.y+=q.v*d;q.u*=Math.pow(.08,d);q.v*=Math.pow(.08,d);}});
    if((kayS-=d)<0){kayS=5+Math.random()*8;kay.push({x:Math.random(),y:Math.random()*.6,a:.5+Math.random()*.5,t:0,s:.9});}kay=kay.filter(function(q){q.t+=d;q.x+=Math.cos(q.a)*d*.6;q.y+=Math.sin(q.a)*d*.9;return q.t<q.s;});
    if(Math.abs(p.clientWidth-W)>1||Math.abs(p.clientHeight-H)>1)boyut();
    ciz();requestAnimationFrame(kare);
  }
  O.simitAgac.acik=true;boyut();sigdir(true);var ilkZ=Math.max(.74,cam.z);cam.z=ilkZ*.7;hed=sinirla({x:cam.x*.4,y:cam.y*.4,z:ilkZ});kart();requestAnimationFrame(kare);return p;
};
O.simitAgac.YER=P;
})();
