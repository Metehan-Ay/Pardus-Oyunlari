/* ×1000 "İlk ateş". O.simitKir: dokundukça kırılan simidin çatlakları (n: 0-100, desen hep aynı).
   O.simitBin: kırılan simidin içine dalış · karanlıkta tek kıvılcım · kemer kemer tutuşan taş fırın · ortada dönen ateş · sessizlik
   · altın simit · yalnız sonda yazı · ışık dalgası oyuna taşar. Taş, alev ve ateş halkası bir kez hesaplanır. */
(function(){
var YZ='Ubuntu,"DejaVu Sans",sans-serif',PI=Math.PI;
function sn(k){return k<0?0:k>1?1:k;}
function yum(k){k=sn(k);return k*k*(3-2*k);}
function ara(t,a,b){return yum((t-a)/(b-a));}
function rast(s){return function(){s=(s*16807)%2147483647;return(s-1)/2147483646;};}
function tuval(w,h){var q=document.createElement('canvas');q.width=Math.ceil(w);q.height=Math.ceil(h);return q;}

/* ---- Çatlaklar ---- */
var CT=null,KOP=null;
function catlaklar(){
  var r=rast(4711),i;CT=[];
  function yurut(A,ro,yon,uz,n0,w,dal){ // simit halkasında kenardan içeri kırık kırık ilerler
    var p=[[A,ro]],a=A,o=ro,u=0,egr=r()*2-1;while(u<uz){var ad=.05+r()*.07;o+=yon*ad*(.55+r()*.6);a+=(r()-.5)*.2+egr*.05;if(o>1.005||o<.295)break;p.push([a,o]);u+=ad;if(dal>0&&r()<.2)yurut(a+(r()<.5?.16:-.16),o,yon,uz*(.3+r()*.35),n0+10+r()*24,w*.5,dal-1);}
    if(p.length>1)CT.push({p:p.map(function(q){return[Math.cos(q[0])*q[1],Math.sin(q[0])*q[1]];}),n:n0,w:w});}
  yurut(-.95,1,-1,.75,0,1,2);
  for(i=0;i<11;i++)yurut((i*5%11)*.5712+r()*.3,i%3?1:.31,i%3?-1:1,.55+r()*.4,4+i*6,.7+r()*.6,1);
  for(i=0;i<12;i++)yurut(i*.5236+r()*.4,.45+r()*.4,r()<.5?1:-1,.26,48+r()*34,.45,0);
  KOP=[[-.86,.93,54,.13],[1.1,.9,61,.12],[2.5,.95,67,.14],[.25,.4,73,.1],[3.7,.88,79,.15],[-1.9,.92,85,.13],[4.6,.42,91,.12]].map(function(q){var l=[],n=8;for(var j=0;j<n;j++){var A=j/n*2*PI,b=q[3]*(.5+r()*.95);l.push([Math.cos(q[0])*q[1]+Math.cos(A)*b,Math.sin(q[0])*q[1]+Math.sin(A)*b]);}return{l:l,n:q[2]};});
}
function iz(x,p,R,k){var i,n=(p.length-1)*k;x.beginPath();x.moveTo(p[0][0]*R,p[0][1]*R);for(i=1;i<p.length&&i-1<n;i++){var f=Math.min(1,n-i+1);x.lineTo((p[i-1][0]+(p[i][0]-p[i-1][0])*f)*R,(p[i-1][1]+(p[i][1]-p[i-1][1])*f)*R);}}
O.simitKir=function(x,R,n,t){
  if(!CT)catlaklar();var k=n/100,i,q,p,nb=.82+.18*Math.sin(t*1.7)+.05*Math.sin(t*13);x.save();x.lineJoin='round';x.lineCap='round';
  // huzmeler: çatlaktan karanlığa sızan ışık
  if(n>58){x.globalCompositeOperation='lighter';for(i=0;i<9;i++){q=CT[(i*5+2)%CT.length].p;p=q[q.length>>1];var A=Math.atan2(p[1],p[0])+.05*Math.sin(t*.6+i),u=R*(1.35+k*1.1+.1*Math.sin(t*2+i)),w=.035+.03*(i%3),al=sn((n-58-i*3)/14)*.3*nb;if(al<=0)continue;var g=x.createRadialGradient(0,0,R*.5,0,0,u);g.addColorStop(0,'rgba(255,190,90,'+al+')');g.addColorStop(1,'rgba(255,110,20,0)');x.fillStyle=g;x.beginPath();x.moveTo(Math.cos(A)*R*.45,Math.sin(A)*R*.45);x.lineTo(Math.cos(A-w)*u,Math.sin(A-w)*u);x.lineTo(Math.cos(A+w)*u,Math.sin(A+w)*u);x.fill();}x.globalCompositeOperation='source-over';}
  // kopan parçalar: derin oyuk, dibi kor
  KOP.forEach(function(q){if(n<q.n)return;x.save();x.beginPath();q.l.forEach(function(v){x.lineTo(v[0]*R,v[1]*R);});x.closePath();x.fillStyle='#1c0802';x.fill();x.clip();var c=q.l.reduce(function(a,v){return[a[0]+v[0]/8,a[1]+v[1]/8];},[0,0]),g=x.createRadialGradient(c[0]*R,c[1]*R,0,c[0]*R,c[1]*R,R*.15);g.addColorStop(0,'rgba(255,190,90,'+nb+')');g.addColorStop(.3,'rgba(236,96,16,'+.95*nb+')');g.addColorStop(.7,'rgba(110,22,4,.9)');g.addColorStop(1,'rgba(24,6,0,.95)');x.fillStyle=g;x.fillRect(-R*1.2,-R*1.2,R*2.4,R*2.4);x.translate(-R*.018,-R*.022);x.beginPath();q.l.forEach(function(v){x.lineTo(v[0]*R,v[1]*R);});x.closePath();x.lineWidth=R*.03;x.strokeStyle='rgba(255,214,150,.35)';x.stroke();x.restore();});
  var L=CT.filter(function(q){return n>q.n;}).map(function(q){return{p:q.p,k:sn((n-q.n)/16),w:q.w*(.35+.75*sn((n-q.n)/70))*R/100};});
  // önce kırığın gölgesi ve ışık alan kenarı, sonra içindeki kor
  [['rgba(20,6,0,.85)',4.6,0],['rgba(255,220,160,.28)',1.1,-2.1],['#4a1002',3,0]].forEach(function(s){x.strokeStyle=s[0];x.save();x.translate(s[2]*R/130,s[2]*R/130);L.forEach(function(q){x.lineWidth=q.w*s[1];iz(x,q.p,R,q.k);x.stroke();});x.restore();});
  x.beginPath();x.arc(0,0,R*.995,0,7);x.moveTo(R*.3,0);x.arc(0,0,R*.3,0,7);x.clip('evenodd');x.globalCompositeOperation='lighter';[['rgba(255,70,6,',9,.05+.1*k],['rgba(255,90,12,',3.6,.2+.3*k],['rgba(255,140,40,',1.5,.35+.5*k],['rgba(255,232,170,',.55,.05+.85*k*k]].forEach(function(s){x.strokeStyle=s[0]+Math.min(1,s[2]*nb)+')';L.forEach(function(q){x.lineWidth=q.w*s[1];iz(x,q.p,R,q.k);x.stroke();});});
  x.restore();
};

/* ---- Gürültü ---- */
var GR=null;
function gur(x,y,py){ // yumuşak gürültü, dikeyde py ile döner
  if(!GR){GR=[];var r=rast(99);for(var i=0;i<4096;i++)GR.push(r());}
  var X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);function g(a,b){b=((b%py)+py)%py;return GR[((a&63)*64+b)&4095];}
  var p=g(X,Y),q=g(X+1,Y),s=g(X,Y+1),w=g(X+1,Y+1);return(p+(q-p)*u)*(1-v)+(s+(w-s)*u)*v;}
function renk(d,i,h){ // ısı → alev rengi; saydamlık da ısıdan
  h=sn(h);d[i]=Math.min(255,60+h*520);d[i+1]=Math.min(225,Math.max(0,h-.16)*255);d[i+2]=Math.min(130,Math.max(0,h-.7)*330);d[i+3]=Math.min(255,h*300);}
var ALEV=[],HAL=[],AW=112,AH=168,AN=20;
function alevYap(n){ // n. kare: yükselen, uçları kopan alev
  var c=tuval(AW,AH),y=c.getContext('2d'),I=y.createImageData(AW,AH),T=n/AN,X,Y;
  for(Y=0;Y<AH;Y++)for(X=0;X<AW;X++){var v=1-Y/(AH-1),u=(X/(AW-1)-.5)*2,a=gur(u*1.7+9,v*3-T*4+40,4),b=gur(u*4.6+30,v*6.5-T*8+80,8),e=gur(u*10+50,v*12-T*16+160,16),f=a*.55+b*.3+e*.15;
    var g=.74*Math.pow(1-v,.7)*Math.min(1,.45+v*4.5),k=Math.abs(u+(a-.5)*v*1.25+(b-.5)*v*.5)/Math.max(.02,g),h=(1.02-k)*1.15+(f-.5)*(.35+v*2.5)-v*.34;h*=sn((1-Math.abs(u))*6)*sn(v*14)*sn((1-v)*5);renk(I.data,(Y*AW+X)*4,h);}
  y.putImageData(I,0,0);return c;}
function halkaYap(n){ // ateşten halka: iki katı ters döndürülür
  var N=240,c=tuval(N,N),y=c.getContext('2d'),I=y.createImageData(N,N),X,Y;
  for(Y=0;Y<N;Y++)for(X=0;X<N;X++){var a=(X/(N-1)-.5)*2,b=(Y/(N-1)-.5)*2,r=Math.sqrt(a*a+b*b),A=(Math.atan2(b,a)/(2*PI)+.5),s=A*16+r*9,f=gur(r*7+n*13,s,16)*.5+gur(r*15+n*7,s*2,32)*.32+gur(r*28,s*4,64)*.18,h=.95-Math.abs(r-.56)/.3+(f-.5)*2.9;renk(I.data,(Y*N+X)*4,h*sn((1-r)*7)*.95);}
  y.putImageData(I,0,0);return c;}

/* ---- Taş ---- */
// n. dokunuşta kopan parça (yarıçap 1 iken): ortası ve ortasına göre köşeleri
O.simitKop=function(n){if(!CT)catlaklar();var q=KOP.filter(function(q){return q.n===n;})[0];if(!q)return null;var X=0,Y=0;q.l.forEach(function(v){X+=v[0]/8;Y+=v[1]/8;});return{x:X,y:Y,l:q.l.map(function(v){return[v[0]-X,v[1]-Y];})};};
function dumanYap(){var N=150,c=tuval(N,N),y=c.getContext('2d'),I=y.createImageData(N,N),X,Y;for(Y=0;Y<N;Y++)for(X=0;X<N;X++){var a=X/N*2-1,b=Y/N*2-1,f=gur(X/26,Y/26,64)*.6+gur(X/11+9,Y/11,64)*.28+gur(X/5,Y/5+7,64)*.12,h=sn((f-.34)*2.2)*sn((1-Math.sqrt(a*a+b*b))*1.7),i=(Y*N+X)*4;I.data[i]=58+70*f;I.data[i+1]=28+34*f;I.data[i+2]=16+16*f;I.data[i+3]=h*235;}y.putImageData(I,0,0);return c;}
var TAS=[],DUV=[],SEV=8,TB=2.15;
function tasYap(kapali){ // kemerli duvar (kapali: en dipteki kubbe duvarı); dünya birimi, kemer yarıçapı 1, zemin .78
  var N=760,k=N/(2*TB),r=rast(kapali?77:31),c=tuval(N,N),y=c.getContext('2d'),i,j;y.scale(k,k);y.translate(TB,TB);
  function tasi(yol,a){var l=66+r()*46,s=r()*12;y.save();yol();y.fillStyle='rgb('+(l+s+14|0)+','+(l+2|0)+','+(l-12-s*.4|0)+')';y.fill();y.clip();for(var q=0;q<26;q++){y.fillStyle=r()<.5?'rgba(0,0,0,'+r()*.22+')':'rgba(255,236,205,'+r()*.13+')';y.beginPath();y.arc(a[0]+(r()-.5)*a[2],a[1]+(r()-.5)*a[3],.006+r()*r()*.05,0,7);y.fill();}yol();y.lineWidth=.05;y.strokeStyle='rgba(0,0,0,.42)';y.stroke();y.translate(-.008,-.01);yol();y.lineWidth=.016;y.strokeStyle='rgba(255,232,196,.22)';y.stroke();y.restore();}
  function dort(X,Y,w,h){var b=.016,o=[r()*b,r()*b,r()*b,r()*b];return function(){y.beginPath();y.moveTo(X+o[0],Y+o[1]);y.lineTo(X+w-o[2],Y+o[3]);y.lineTo(X+w-o[1],Y+h-o[0]);y.lineTo(X+o[3],Y+h-o[2]);y.closePath();};}
  y.fillStyle='#120d0a';y.fillRect(-TB,-TB,2*TB,2*TB);
  for(j=0;j<21;j++)for(i=-7;i<7;i++){var h=.2,w=.36+(j%3)*.03,X=i*w+(j%2)*w/2,Y=-TB+j*h;if(Y<.78)tasi(dort(X+.012,Y+.012,w-.024,h-.024),[X+w/2,Y+h/2,w,h]);}
  // zemin taşları
  y.fillStyle='#0e0a08';y.fillRect(-TB,.78,2*TB,TB);for(j=0;j<3;j++)for(i=-5;i<5;i++)tasi(dort(i*.46+(j%2)*.2,.79+j*.36,.44,.34),[i*.46+.2,.97+j*.36,.46,.36]);
  function kama(A,B,a,b){return function(){y.beginPath();y.arc(0,0,b,A,B);y.arc(0,0,a,B,A,true);y.closePath();};}
  if(kapali){for(j=0;j<3;j++){var n=[17,13,9][j],a=[.92,.66,.42][j];for(i=0;i<n;i++)tasi(kama(PI+i*PI/n+.006,PI+(i+1)*PI/n-.006,a,a+.24),[Math.cos(PI+(i+.5)*PI/n)*(a+.12),Math.sin(PI+(i+.5)*PI/n)*(a+.12),.3,.3]);}y.fillStyle='rgba(0,0,0,.35)';y.beginPath();y.arc(0,0,.42,PI,0);y.fill();}
  else{for(i=0;i<17;i++)tasi(kama(PI+i*PI/17+.008,PI+(i+1)*PI/17-.008,1,1.3),[Math.cos(PI+(i+.5)*PI/17)*1.15,Math.sin(PI+(i+.5)*PI/17)*1.15,.34,.34]);
    for(i=0;i<3;i++)[-1.3,1].forEach(function(X){tasi(dort(X,i*.26+.004,.3,.252),[X+.15,i*.26+.13,.3,.26]);});
    // açıklık ve taşın kalınlığı
    function ac(q){y.beginPath();y.arc(0,0,q,PI,0);y.lineTo(q,.78);y.lineTo(-q,.78);y.closePath();}
    ac(1);y.lineWidth=.13;y.strokeStyle='rgba(0,0,0,.5)';y.stroke();y.globalCompositeOperation='destination-out';ac(.985);y.fill();y.globalCompositeOperation='source-over';}
  // ışık kademeleri: 0 zifiri, SEV-1 tam alev
  var l=[];for(i=0;i<SEV;i++){var s=i/(SEV-1),d=tuval(N,N),z=d.getContext('2d');z.drawImage(c,0,0);z.scale(k,k);z.translate(TB,TB);z.globalCompositeOperation='multiply';
    var g=z.createRadialGradient(0,.35,.25,0,.2,kapali?1.7:2.3);function rn(m){return'rgb('+Math.min(255,6+300*m|0)+','+Math.min(255,5+172*m|0)+','+Math.min(255,9+84*m|0)+')';}g.addColorStop(0,rn(s*1.5));g.addColorStop(.42,rn(s*1.02));g.addColorStop(.75,rn(s*.4));g.addColorStop(1,rn(s*.12));z.fillStyle=g;z.fillRect(-TB,-TB,2*TB,2*TB);
    if(s>.3){z.globalCompositeOperation='color-dodge';[-1,1].forEach(function(q){g=z.createRadialGradient(q*1.02,.62,0,q*1.02,.62,.75);g.addColorStop(0,'rgba(255,170,80,'+.5*s+')');g.addColorStop(1,'rgba(0,0,0,0)');z.fillStyle=g;z.fillRect(-TB,-TB,2*TB,2*TB);});}
    z.globalCompositeOperation='destination-in';z.setTransform(1,0,0,1,0,0);z.drawImage(c,0,0);l.push(d);}
  return l;}

var DAL=2.7,DEG=6,TOP=15.3,NAB=[16.15,16.65],DOG=17.1,YAZI=19.6,SAYB=20.75,SAYA=.38,KEM=9,DUM=null;
var HAZ=[]; // ağır parçalar sahne başlarken kare kare hazırlanır
function hazirla(hepsi){if(!HAZ.k){HAZ.k=1;HAZ.push(function(){TAS=tasYap();},function(){DUV=tasYap(true);},function(){DUM=dumanYap();});for(var i=0;i<AN;i++)(function(i){HAZ.push(function(){ALEV[i]=alevYap(i);});})(i);for(i=0;i<2;i++)(function(i){HAZ.push(function(){HAL[i]=HAL[i]||halkaYap(i);});})(i);}do{var f=HAZ.shift();if(f)f();}while(hepsi&&HAZ.length);}
O.simitBinHazir=hazirla;
// ×1000 sürerken simidin çevresinde dönen kor halkası
O.simitAtes=function(x,R,t){HAL[0]=HAL[0]||halkaYap(0);var b=R*1.78;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.75;x.drawImage(O.duman('#ff7a1c'),-R*2,-R*2,R*4,R*4);[[1,1,.95],[-1,1.7,.5]].forEach(function(q){x.save();x.scale(q[0],1);x.rotate(t*q[1]);x.globalAlpha=q[2];x.drawImage(HAL[0],-b,-b,b*2,b*2);x.restore();});x.restore();};

// yer: simidin oyundaki yeri ({x,y} ekranda, b yarıçap); sahne oradan başlar, altın simit oraya döner
// ac: dalga açılırken (altında ×1000 görünür), bitti: sahne kapanınca. Oyundan çıkılırsa ikisi de çağrılmaz
O.simitBin=function(a,saniye,yer,ac,bitti){
  // sayım 1'den çıkan saniyeye kadar sürer, sonrası ona göre kayar: SON son sayının anı
  var SON=SAYB+(saniye-1)*SAYA,TAS_=SON+1.7,DLG=TAS_+.55,BIT=DLG+1.25;
  O.simitKutla.son=Date.now()+BIT*1000;
  var sahne=document.getElementById('sahne'),c=document.createElement('canvas'),x=c.getContext('2d'),B=sahne.getBoundingClientRect(),ol=O.oran(B.width),W=c.width=Math.round(B.width*ol),H=c.height=Math.round(B.height*ol),S=H/700,GN=700*W/H,yav=0,t=0,son=0,r=rast(5),i,KIV=[],SES=[],dd=0,muz=null,YX=yer?(yer.x-B.left-B.width/2)*700/B.height:0,YY=yer?(yer.y-B.top-B.height/2)*700/B.height:0,YR=yer?yer.b*700/B.height:150;
  c.className='konfeti kutla777';c.style.pointerEvents='auto';['pointerdown','touchstart','mousedown'].forEach(function(o){c.addEventListener(o,function(e){e.stopPropagation();if(e.cancelable)e.preventDefault();},{passive:false});});sahne.appendChild(c);
  for(i=0;i<70;i++)KIV.push([r(),r(),r(),r()]);
  // arka plan yarı çözünürlükte: taş ve alev; üstüne keskin parçalar
  var AR=tuval(8,8),ax=AR.getContext('2d'),R0=165,OD=460; // OD: 1 birim, 1 uzaklıkta kaç piksel
  function kat(b,fn,o){o=S*1.2*(o||1);var q=tuval(b*o,b*o),y=q.getContext('2d');y.scale(o,o);y.translate(b/2,b/2);fn(y);return q;}
  function delik(y){y.globalCompositeOperation='destination-in';y.beginPath();y.arc(0,0,R0*.999,0,7);y.moveTo(R0*.3,0);y.arc(0,0,R0*.3,0,7);y.fill('evenodd');}
  var KIRIK=kat(R0*2.6,function(y){O.simitBuyuk(y,R0,false);delik(y);y.globalCompositeOperation='source-atop';O.simitKir(y,R0,100,1);delik(y);}),
    DEV=kat(R0*2.3,function(y){O.simitBuyuk(y,R0,O.SIMITR[0]);delik(y);y.globalCompositeOperation='source-atop';var g=y.createRadialGradient(-R0*.2,-R0*.45,R0*.2,0,R0*.1,R0*1.15);g.addColorStop(0,'rgba(255,240,180,.1)');g.addColorStop(.6,'rgba(200,80,0,.05)');g.addColorStop(1,'rgba(120,34,0,.5)');y.fillStyle=g;y.fillRect(-R0*1.2,-R0*1.2,R0*2.4,R0*2.4);});
  var KOYU=kat(R0*2.6,function(y){y.drawImage(KIRIK,-R0*1.3,-R0*1.3,R0*2.6,R0*2.6);y.globalCompositeOperation='source-atop';y.fillStyle='rgba(58,18,2,.82)';y.fillRect(-R0*1.3,-R0*1.3,R0*2.6,R0*2.6);}),
    MIN=kat(60,function(y){O.simitBuyuk(y,25,false);y.globalCompositeOperation='source-atop';y.fillStyle='rgba(255,120,10,.22)';y.fillRect(-30,-30,60,60);}),MIA=kat(60,function(y){O.simitBuyuk(y,25,O.SIMITR[0]);y.globalCompositeOperation='source-atop';y.fillStyle='rgba(255,176,10,.3)';y.fillRect(-30,-30,60,60);}),
    HUZ=kat(1240,function(y){for(var i=0;i<16;i++){var A=i*.3927+.2*Math.sin(i*7),w=.03+.035*(i%3),u=460+150*Math.sin(i*5),g=y.createRadialGradient(0,0,60,0,0,u);g.addColorStop(0,'rgba(255,214,130,.36)');g.addColorStop(1,'rgba(255,140,40,0)');y.fillStyle=g;y.beginPath();y.moveTo(0,0);y.lineTo(Math.cos(A-w)*u,Math.sin(A-w)*u);y.lineTo(Math.cos(A+w)*u,Math.sin(A+w)*u);y.fill();}},.5);
  function leke(y,q,X,Y,b,al,h){if(al<=.004||b<.5)return;y.globalAlpha=Math.min(1,al);y.drawImage(q,X-b,Y-(h||b),b*2,(h||b)*2);}
  function isik(y,rn,X,Y,b,al,h){leke(y,O.duman(rn),X,Y,b,al,h);}
  function kam(){return t<DEG?.55*ara(t,DAL,DEG+1):.55*ara(t,DAL,DEG+1)+5.75*ara(t,DEG+.3,11.6);} // kameranın yolu
  function yan(i){return DEG+.04+Math.max(0,i-1)*.5;} // i. kemerin tutuştuğu an
  function kivYer(){var k=sn((t-DAL)/(DEG-DAL));return[Math.sin(k*7.5)*.62*(1-k*.75),-.5+k*k*1.26+Math.sin(k*13)*.07,2.6-k*.5];} // kıvılcım: x, y, kameraya uzaklık
  function siddet(i){ // kemerin aydınlığı 0-1
    var z=t-yan(i),l=z<0?0:Math.min(1,z/.5)*(.78+.12*Math.sin(t*9+i*2)+.08*Math.sin(t*23+i*5))+.3*Math.exp(-z*3);
    if(t<DEG+.4){var p=kivYer(),u=i+1.2-kam()-p[2];l=Math.max(l,.34*Math.exp(-u*u*1.4)*sn((t-DAL)*1.5));}
    l*=1-ara(t,TOP,TOP+.75);if(t<DOG)NAB.forEach(function(h,j){if(t>h)l=Math.max(l,(.2+.12*j)*Math.exp(-(t-h)*5)*sn(1.3-i*.02));});if(t>DOG)l=Math.max(l,(.62+.3*Math.exp(-(t-DOG)*1.6)+.05*Math.sin(t*7+i))*sn((t-DOG)*5));return sn(l);}
  function alev(y,X,Y,g,h,f,al){var n=Math.floor((t*15+f*7)%AN);if(!ALEV[n]||al<=0)return;y.globalAlpha=Math.min(1,al);y.save();y.translate(X,Y);if(f%2)y.scale(-1,1);y.drawImage(ALEV[n],-g/2,-h*.96,g,h);y.restore();}
  function firin(y,sal){ // dipten öne: duvar, kemerler, her kemerin iki yanında ateş
    var cz=kam(),i,u,k,l;
    for(i=KEM;i>=0;i--){u=i+1.2-cz;if(u<.6)continue;k=OD/u;l=siddet(i);var X=Math.sin(t*31+i)*sal,Y=Math.cos(t*27+i)*sal-10,sv=Math.round(l*(SEV-1)),q=(i===KEM?DUV:TAS)[sv];if(!q)continue;
      y.globalAlpha=1;y.drawImage(q,X-TB*k,Y-TB*k,2*TB*k,2*TB*k);
      y.globalCompositeOperation='lighter';
      if(t<TOP+.75||t>DOG){var ya=t>DOG?.75*sn((t-DOG)*3):sn((t-yan(i))/.45)*(1-ara(t,TOP,TOP+.6)),cek=1-ara(t,TOP-1,TOP+.6)*.6;if(ya>0&&u>.5)[-1,1].forEach(function(s,j){isik(y,'#ff7a1e',X+s*.9*k,Y+.55*k,.75*k,.42*ya);[[.9,1,.8],[.66,.68,.62],[.42,.4,.5]].slice(0,u>4.5?1:3).forEach(function(o,m){alev(y,X+s*o[0]*k,Y+.84*k,o[2]*k,o[1]*(1+.12*Math.sin(t*5+i+j+m))*k*ya*cek,i*2+j+m*5,.8*ya);});});
        // tutuşma anında zeminden kemere yürüyen alev
        z=t-yan(i);if(z>0&&z<1.1&&i<KEM)for(var j=-3;j<=3;j++)alev(y,X+j*.29*k,Y+.84*k,.7*k,k*((1.25-.12*Math.abs(j))*Math.sin(sn(z/1.1)*PI)),i+j*3+12,.75*Math.sin(sn(z/1.1)*PI));}
      y.globalCompositeOperation='source-over';
      // uzaktaki kemerler ısının sisinde kalır
      if(i<KEM&&l>.1)isik(y,'#c2541a',X,Y,1.25*k,.1*l);}
    // kubbenin altında ağır ağır yuvarlanan duman
    if(DUM&&t>DEG+.6)for(i=0;i<5;i++){k=((i*.23+t*(.018+.006*i))%1);l=.6*ara(t,DEG+.6,DEG+3)*(1-ara(t,TOP,TOP+.7))+(t>DOG?.4*sn(t-DOG):0);y.save();y.translate((k-.5)*GN*1.5,-245+26*Math.sin(t*.5+i*2));y.rotate(t*.05*(i%2?1:-1)+i);leke(y,DUM,0,0,300,l*Math.sin(k*PI));y.restore();}
  }
  var z,k;
  function arkaya(){var w=Math.round(W/2),h=Math.round(H/2);if(AR.width!==w||AR.height!==h){AR.width=w;AR.height=h;}ax.setTransform(1,0,0,1,0,0);ax.globalCompositeOperation='source-over';ax.globalAlpha=1;ax.fillStyle='#030202';ax.fillRect(0,0,w,h);ax.setTransform(S/2,0,0,S/2,w/2,h/2);ax.rotate(.011*Math.sin(t*.7));ax.scale(1.03,1.03);return ax;}
  function one(){x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.drawImage(AR,0,0,W,H);x.restore();}
  function kozler(al,hz,yon){ // havada uçuşan közler: yakındakiler iri ve bulanık
    x.globalCompositeOperation='lighter';KIV.forEach(function(q,i){var d=.25+q[2]*q[2]*1.9,k=(q[1]+t*hz*(.05+.09*d)*yon)%1;if(k<0)k+=1;var X=(q[0]-.5)*GN*1.15+Math.sin(t*(.6+q[3])+i)*26*d,Y=390-k*780,b=(1.6+3.6*d)*(d>1.6?2.3:1),p=al*(.45+.55*Math.sin(t*(3+q[3]*6)+i*2))*(d>1.6?.3:.95);if(p<=0)return;isik(x,'#ff7a1a',X,Y,b*3.2,p*.7);x.globalAlpha=p;x.fillStyle='#ffe0a0';x.beginPath();x.arc(X,Y,b*.5,0,7);x.fill();});x.globalCompositeOperation='source-over';}
  function parca(i,n){var A=i*2*PI/n+.17*Math.sin(i*3),A2=(i+1)*2*PI/n+.17*Math.sin((i+1)*3),M=(A+A2)/2,D=[[A,20],[A+.09,.55],[A-.05,.8],[A,1.2],[M,1.4],[A2,1.2],[A2-.05,.8],[A2+.09,.55],[A2,20]];x.beginPath();D.forEach(function(q){var b=q[1]>2?q[1]:q[1]*R0;x.lineTo(Math.cos(q[0])*b,Math.sin(q[0])*b);});x.closePath();return M;}
  function kirilis(){ // oyundaki simit karanlığın içinden ortaya gelir, ağır çekimde ayrılır, kamera aradaki ışığa dalar
    var g=yum(t/.95),z=sn((t-.95)/(DAL-.95)),b=(YR/R0+(1.12-YR/R0)*g)*(1+7.5*Math.pow(sn((t-1.25)/(DAL-1.25)),3.2)),ac=(t>.95?.05+.05*sn((t-.95)*9):0)+.5*z*z,n=11,X=YX*(1-g),Y=YY*(1-g)-26*Math.sin(g*PI);k=z;
    x.globalAlpha=sn(t/.55);x.fillStyle='#030202';x.fillRect(-GN/2,-350,GN,700);x.globalAlpha=1;
    x.save();x.translate(X+(t<.95?Math.sin(t*70)*3*g:0),Y);
    // ayrılma anında yayılan ışık çizgileri
    if(z>0){x.globalCompositeOperation='lighter';x.strokeStyle='#ffc46a';KIV.forEach(function(q,i){var u=(q[1]+z*1.7)%1,A=q[0]*6.283,r1=(90+u*560)*(1+z);x.globalAlpha=.5*Math.sin(u*PI)*sn(z*6);x.lineWidth=1+3*q[2];x.beginPath();x.moveTo(Math.cos(A)*r1,Math.sin(A)*r1);x.lineTo(Math.cos(A)*r1*1.18,Math.sin(A)*r1*1.18);x.stroke();});x.globalCompositeOperation='source-over';}
    x.scale(b,b);x.globalCompositeOperation='lighter';isik(x,'#ff6a14',0,0,330,.3+.25*g);isik(x,'#ffb04a',0,0,215,.3+.35*g+.35*k);isik(x,'#fff2cc',0,0,130*(.7+k),.3+.6*g);x.globalCompositeOperation='source-over';
    for(i=0;i<n;i++){x.save();var M=(i+.5)*2*PI/n,h=R0*ac*(1+.5*Math.sin(i*5)),e=R0*1.3;x.translate(Math.cos(M)*h,Math.sin(M)*h);x.rotate(ac*.6*Math.sin(i*4));parca(i,n);x.clip();x.globalAlpha=1;
      if(z>0)for(var j=3;j>0;j--){x.save();x.translate(-Math.cos(M)*j*2.6,-Math.sin(M)*j*2.6+j*1.4);x.drawImage(KOYU,-e,-e,e*2,e*2);x.restore();}
      x.drawImage(KIRIK,-e,-e,e*2,e*2);x.restore();}
    // kırıntılar
    if(z>0)for(i=0;i<44;i++){var q=KIV[i],A=q[0]*6.283,u=sn((t-.95)/(DAL-.95)),d=R0*(.35+q[1]*.6)+u*(120+420*q[2]);x.save();x.translate(Math.cos(A)*d,Math.sin(A)*d+60*u*u);x.rotate(i+u*9*(q[3]-.5));x.globalAlpha=sn(u*12);x.fillStyle=i%4?'#8a4d1e':'#f3e0b4';d=2+5*q[3];x.beginPath();x.moveTo(-d,-d*.5);x.lineTo(d*.7,-d*.8);x.lineTo(d,d*.4);x.lineTo(-d*.3,d*.8);x.fill();x.restore();}
    x.globalCompositeOperation='lighter';isik(x,'#fff1cf',0,0,R0*1.5,.85*(1-sn(t/.8))+.7*Math.exp(-Math.abs(t-.97)*7));x.globalCompositeOperation='source-over';
    x.restore();kozler(.8*k,2.2,1);k=ara(t,DAL-.35,DAL);if(k>0){x.globalAlpha=k;x.fillStyle='#030202';x.fillRect(-GN/2,-350,GN,700);}
  }
  function carpma(){ // kıvılcım yere değince sıçrar
    var v=t-DEG,o=[-.04*OD/2.1,.76*OD/2.1-10];if(v<0||v>1.5)return;x.globalCompositeOperation='lighter';isik(x,'#ffb04a',o[0],o[1],330,.9*Math.exp(-v*4),150);isik(x,'#fff6dc',o[0],o[1],90,Math.exp(-v*7));x.lineCap='round';
    for(i=0;i<46;i++){var q=KIV[i],A=-PI*(.08+.84*q[0]),h=170+420*q[1],w=.5+q[2],p=[];[v,Math.max(0,v-.035)].forEach(function(u){var Y=Math.sin(A)*h*u+430*u*u,yr=60*q[3];if(Y>yr)Y=yr-Math.abs(Y-yr)*.28;p.push([o[0]+Math.cos(A)*h*u,o[1]+Y]);});x.globalAlpha=sn((w-v)*2.4);x.strokeStyle=i%3?'#ffa03c':'#fff0c0';x.lineWidth=1.4+2.6*q[3];x.beginPath();x.moveTo(p[0][0],p[0][1]);x.lineTo(p[1][0],p[1][1]);x.stroke();}
    x.globalCompositeOperation='source-over';}
  function kivilcim(){ // karanlıkta tek ışık
    var p=kivYer(),k=OD/p[2],X=p[0]*k,Y=p[1]*k-10,b=1+.25*Math.sin(t*19),al=sn((t-DAL)*1.6);x.globalCompositeOperation='lighter';
    x.lineCap='round';var t0=t,o=[X,Y];for(i=1;i<22;i++){t=t0-i*.035;if(t<DAL)break;p=kivYer();k=OD/p[2];x.globalAlpha=al*.5*(1-i/22);x.lineWidth=3.4*(1-i/22);x.strokeStyle='#ff9a3c';x.beginPath();x.moveTo(o[0],o[1]);o=[p[0]*k,p[1]*k-10];x.lineTo(o[0],o[1]);x.stroke();}t=t0;
    isik(x,'#ff6a14',X,Y,150*b,.42*al);isik(x,'#ffb04a',X,Y,46*b,.9*al);isik(x,'#fff6dc',X,Y,15*b,al);x.globalCompositeOperation='source-over';}
  var GD=null;
  function girdap(){ // ateş halkası döner, sıkışır, noktaya çekilir
    var g=ara(t,10.6,12.6),s=ara(t,12.6,TOP),c0=ara(t,TOP,TOP+.7),b=(250-95*s)*(1-c0*.97)*(.4+.6*g),al=g*(1-ara(t,TOP+.6,TOP+.95));GD=al>0&&HAL[1]?[b,s,c0,al]:null;if(!GD)return;
    x.globalCompositeOperation='lighter';isik(x,'#ff5a10',0,-25,b*2.5,.5*al);isik(x,'#ff8a2a',0,-25,b*1.2,(.1+.4*s)*al);
    [[0,1,1.08],[1,1.7,.84],[0,2.6,.58]].forEach(function(q,i){x.save();x.translate(0,-25);x.rotate(t*q[1]*(1.1+2.6*s)+i*2);leke(x,HAL[q[0]],0,0,b*1.55*q[2],al*[.7,.5,.4][i]);x.restore();});
    // çevreden içeri akan ateş telleri
    x.globalCompositeOperation='lighter';for(i=0;i<7;i++){var fA=i*.8976-t*(.9+1.6*s),fr=b*1.12;x.save();x.translate(Math.cos(fA)*fr,Math.sin(fA)*fr-25);x.rotate(fA-.5);alev(x,0,b*.35,b*.75,b*1.25,i*3+1,al*.5*(1-c0));x.restore();}
    x.lineCap='round';KIV.forEach(function(q,i){var u=(q[1]+t*(.35+.5*s))%1,r1=b*(3.1-2.2*u),A=q[0]*6.28+u*3.6+t*.5,r2=r1+b*.16,A2=A-.16;x.globalAlpha=al*.65*Math.sin(u*PI);x.strokeStyle=i%3?'#ff8a2a':'#ffd98a';x.lineWidth=1+2.6*q[2];x.beginPath();x.moveTo(Math.cos(A)*r1,Math.sin(A)*r1-25);x.lineTo(Math.cos(A2)*r2,Math.sin(A2)*r2-25);x.stroke();});
    isik(x,'#fff4d6',0,-25,30+80*s*(1-c0),(.25+.75*s)*al);x.globalCompositeOperation='source-over';}
  function kapilan(){ // girdaba kapılan simitler
    if(!GD)return;var b=GD[0],s=GD[1],c0=GD[2],al=GD[3];
    x.globalCompositeOperation='source-over';for(i=0;i<26;i++){var m=KIV[i],mu=(m[1]+t*(.13+.2*s))%1,mr=b*(3-2.75*mu),mA=m[0]*6.283+mu*5.5+t*.7,mb=(22+26*m[2])*(1-.55*mu)*(1-c0*.8);x.save();x.translate(Math.cos(mA)*mr,Math.sin(mA)*mr*.92-25);x.rotate(t*3+i);leke(x,MIN,0,0,mb,al*Math.min(1,mu*6,(1-mu)*5));x.restore();}
  }
  function nokta(){z=t-TOP-.7;if(z<0||t>DOG)return;x.globalCompositeOperation='lighter';k=1+.3*Math.sin(t*40);NAB.forEach(function(h,j){var v=t-h;if(v<0)return;var p=Math.exp(-v*6);k+=1.6*p;isik(x,'#ff6a14',0,-25,(210+150*j)*(.6+v),.6*p);x.globalAlpha=.5*p;x.strokeStyle='#ffb45a';x.lineWidth=3;x.beginPath();x.arc(0,-25,20+v*(520+200*j),0,7);x.stroke();});isik(x,'#ffb04a',0,-25,26*k,.8);isik(x,'#ffffff',0,-25,8*k,1);x.globalCompositeOperation='source-over';}
  var DS=null;
  function dogus(){ // altın simidin arkası: ışık, huzmeler, savrulan simitler
    z=t-DOG;if(z<0)return;var g=1-Math.pow(1-sn(z/1.1),3),b=(.1+1.02*g)*(1+.012*z),ya=ara(t,YAZI-.3,YAZI+.5),Y=-25-105*ya,e=R0*1.15*b*(1-.34*ya),i;
    var m=ara(t,TAS_,DLG+.1);Y+=(YY-Y)*m-60*Math.sin(m*PI);e+=(YR*1.15-e)*m;DS=[Y,e,YX*m,m];x.save();x.translate(YX*m,0);
    x.globalCompositeOperation='lighter';isik(x,'#ff7a1c',0,Y,560-160*m,.6);isik(x,'#ffc861',0,Y,330-60*m,.7+.12*Math.sin(t*3));
    var A;x.save();x.translate(0,Y);x.rotate(t*.07);leke(x,HUZ,0,0,620*(1-.25*m),sn(z*2)*(.85+.15*Math.sin(t*2)));x.restore();
    x.save();x.translate(0,Y);x.rotate(z*.5);leke(x,HAL[0],0,0,e*1.62,.5+.5*Math.exp(-z*2));x.rotate(-z*1.3);leke(x,HAL[1],0,0,e*1.35,.35);x.restore();x.restore();x.globalCompositeOperation='source-over';
    x.globalCompositeOperation='lighter';k=1-Math.pow(1-sn(z/1.3),3);if(k<1){x.strokeStyle='#ffa64a';for(i=0;i<6;i++){x.globalAlpha=(1-k)*.13;x.lineWidth=(150-i*24)*(1-k*.6);x.beginPath();x.ellipse(0,-25,80+900*k,(80+900*k)*.86,0,0,7);x.stroke();}}
    x.globalCompositeOperation='source-over';}
  // Altın simit hep önden görünür, yalnız kendi çevresinde ağır ağır döner; deliği karanlık
  function simitOn(X,Y,e,dn){var R=e/1.15,g;x.globalAlpha=1;x.save();x.translate(X,Y);x.fillStyle='#1a0702';x.beginPath();x.arc(0,0,R*.32,0,7);x.fill();
    x.save();x.rotate(dn);x.drawImage(DEV,-e,-e,e*2,e*2);x.restore();
    // üstünden geçen parıltı
    var p=((t*.62)%1.7-.35)*2.6*R-R*.6;x.beginPath();x.arc(0,0,R*.99,0,7);x.moveTo(R*.31,0);x.arc(0,0,R*.31,0,7);x.clip('evenodd');x.globalCompositeOperation='lighter';x.rotate(.5);g=x.createLinearGradient(p-R*.3,0,p+R*.3,0);g.addColorStop(0,'rgba(255,240,190,0)');g.addColorStop(.5,'rgba(255,246,214,.55)');g.addColorStop(1,'rgba(255,240,190,0)');x.fillStyle=g;x.fillRect(-R*1.2,-R*1.2,R*2.4,R*2.4);x.restore();}
  function altin(){z=t-DOG;if(z<0||!DS)return;var A;x.globalCompositeOperation='source-over';
    if(z<2.6)for(i=0;i<34;i++){var q=KIV[i+20],v=z*(.55+.6*q[3]),d=40+v*(330+420*q[1]);A=q[0]*6.283;x.save();x.translate(Math.cos(A)*d,-25+Math.sin(A)*d*.8+150*v*v);x.rotate(z*(3+5*q[2])*(i%2?1:-1));leke(x,MIA,0,0,(9+20*q[2]*q[2])*(1+v*.9),sn(z*8)*sn((2.6-z)*1.6));x.restore();}
    simitOn(DS[2],DS[0],DS[1],(-.35+z*.1-2.2*Math.pow(1-sn(z/1.8),3))*(1-DS[3]));if(DS[3])return;
    // doğduğunda bembeyaz kor, sonra altına soğur
    x.globalCompositeOperation='lighter';leke(x,O.duman('#fff1cf'),0,DS[0],DS[1]*1.5,.95*Math.exp(-z*2.4));isik(x,'#fff6e0',0,-25,900,.9*Math.exp(-z*4.5));
    // altın susam yağmuru
    x.globalCompositeOperation='source-over';for(i=0;i<46;i++){var q=KIV[i],u=(q[1]+z*(.1+.12*q[2]))%1,d=.6+1.5*q[2]*q[2],p=.5+.5*Math.sin(t*5+i*2);x.save();x.translate((q[0]-.5)*GN+Math.sin(t+i)*18,-390+u*780);x.rotate(t*(1+q[3]*2)+i);x.scale(1,.35+.65*p);x.globalAlpha=sn((z-.5)*1.5)*.9;x.fillStyle=p>.6?'#fff3c4':'#e9a83a';x.beginPath();x.ellipse(0,0,5.5*d,2.8*d,0,0,7);x.fill();x.restore();}}
  var YB=null,SB=[],YG=0,YH=0; // YG, YH: sayının yeri ve tek hanenin eni; ikinci hane sola taşar, kaç haneli olacağı baştan belli olmaz
  function harf(y,m,X,Y,b,k){y.font=k+' '+b+'px '+YZ;y.textBaseline='middle';y.shadowColor='rgba(255,110,20,.95)';y.shadowBlur=34*S;y.fillStyle='#ff8a2a';y.fillText(m,X,Y,1040);y.shadowColor='rgba(20,4,0,.9)';y.shadowBlur=10*S;y.shadowOffsetY=4*S;var g=y.createLinearGradient(0,Y-b*.45,0,Y+b*.45);g.addColorStop(0,'#ffffff');g.addColorStop(.6,'#fff8ea');g.addColorStop(1,'#ffe2b0');y.fillStyle=g;y.fillText(m,X,Y,1040);y.shadowBlur=0;y.shadowOffsetY=0;y.shadowColor='transparent';}
  function sayi(){ // yazının solunda artan saniye; her artışta büyüyüp yerine oturur
    var n=t<SAYB?1:Math.min(saniye,1+Math.floor((t-SAYB)/SAYA+1e-6)),v=n>1?t-SAYB-(n-1)*SAYA:9,q=SB[n],p=n===saniye?.75*Math.exp(-v*5):.4*Math.exp(-v*11);
    if(!q){q=SB[n]=tuval(260*S,180*S);var y=q.getContext('2d');y.scale(S,S);y.textAlign='right';harf(y,n+'',130+YH/2,90,104,800);}
    x.save();x.translate(YG,99);x.scale(1+p,1+p);x.globalAlpha=1;x.drawImage(q,-130,-90,260,180);if(p>.02){x.globalCompositeOperation='lighter';x.globalAlpha=Math.min(1,p*1.6);x.drawImage(q,-130,-90,260,180);}x.restore();
    if(n===saniye&&v<1.2){x.save();x.globalCompositeOperation='lighter';isik(x,'#ff8a2a',YG,99,260,.8*Math.exp(-v*4));KIV.forEach(function(k,i){if(i>39||v>1)return;var A=k[0]*6.283,h=v*(160+330*k[1]);isik(x,'#ffb04a',YG+Math.cos(A)*h,99+Math.sin(A)*h*.7+190*v*v,5+8*k[3],1-v);});x.restore();}}
  function yazi(){ // kor gibi parlayan beyaz yazı, bir kez çizilir
    z=t-YAZI;if(z<0)return;if(!YB){YB=tuval(1100*S,330*S);var y=YB.getContext('2d'),a1,a2;y.scale(S,S);y.translate(550,0);y.font='800 104px '+YZ;a1=YH=y.measureText('8').width;y.font='700 62px '+YZ;a2=y.measureText('saniye boyunca').width;YG=-(a1+22+a2)/2+a1/2;y.textAlign='left';harf(y,'saniye boyunca',YG+a1/2+22,68,62,700);y.textAlign='center';harf(y,'1000x üretim',0,196,138,800);}
    function yer_(p){return-540+1080*yum(p);}
    var p=sn(z/.95),ex=yer_(p);k=1;x.save();if(p<1){x.beginPath();x.rect(-GN/2,40,ex+GN/2,320);x.clip();}x.globalAlpha=1;x.drawImage(YB,-550*k,165-125*k,1100*k,330*k);
    x.globalCompositeOperation='lighter';x.globalAlpha=.75*Math.exp(-Math.max(0,z-.4)*2.2)+.07+.07*Math.sin(t*3.2);x.drawImage(YB,-550*k,165-125*k,1100*k,330*k);x.globalCompositeOperation='source-over';if(p<1)sayi();x.restore();if(p>=1)sayi();
    if(z<1.9){x.globalCompositeOperation='lighter';if(p<1){isik(x,'#ff7a1c',ex,185,170,.8,190);isik(x,'#fff1cf',ex,205,34,.95,120);}KIV.forEach(function(q){var dz=q[1]*.95,v=z-dz;if(v<0||v>.9)return;isik(x,'#ffb04a',yer_(dz/.95)+(q[0]-.5)*190*v,105+q[2]*165-190*v+170*v*v,4+7*q[3],1-v/.9);});x.globalCompositeOperation='source-over';}}
  function kenar(){if(t>YAZI-.2){x.globalAlpha=.6*ara(t,YAZI-.2,YAZI+.5);var a=x.createLinearGradient(0,60,0,350);a.addColorStop(0,'rgba(10,3,0,0)');a.addColorStop(.5,'rgba(10,3,0,.9)');a.addColorStop(1,'rgba(10,3,0,1)');x.fillStyle=a;x.fillRect(-GN/2,60,GN,290);} // sinema şeritleri ve kenar kararması
    var g=x.createRadialGradient(0,0,250,0,0,GN*.62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.62)');x.globalAlpha=1;x.fillStyle=g;x.fillRect(-GN/2,-350,GN,700);}
  function karart(){k=44*ara(t,.2,1.4)*(1-ara(t,TAS_-.2,TAS_+.2));x.globalAlpha=1;x.fillStyle='#000';x.fillRect(-GN/2,-350,GN,k);x.fillRect(-GN/2,350-k,GN,k);}
  function ciz(){
    x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.translate(W/2,H/2);x.scale(S,S);
    if(t<DAL){kirilis();kenar();}else{
      z=t-DEG;var sal=(z>0?7*Math.exp(-z*2.2):0)+2.6*ara(t,12.4,TOP)*(1-ara(t,TOP,TOP+.3))+(t>DOG?11*Math.exp(-(t-DOG)*3):0);firin(arkaya(),sal);
      // yumuşak ışık ve ateş de yarı çözünürlükte çizilir, üstüne net parçalar gelir
      var net=x;x=ax;x.globalAlpha=1;x.setTransform(S/2,0,0,S/2,AR.width/2,AR.height/2);girdap();dogus();kenar();x=net;one();
      if(t<DEG+.05)kivilcim();kapilan();nokta();kozler(t<DEG?0:.85*ara(t,DEG,DEG+1.5)*(1-ara(t,TOP,TOP+.4))+(t>DOG?1:0),t>DOG?1.3:1.8,t>DOG+.8?-1:1);if(t<DLG)altin();carpma();}
    karart();if(t>=DAL)yazi();
    if(t>DLG){ // altın simit oyundaki yerine döner; ışık dalgası oradan açılır, altından oyun çıkar
      z=(t-DLG)/(BIT-DLG);k=z*z*(GN*.55+Math.abs(YX)+120);x.globalCompositeOperation='destination-out';var g=x.createRadialGradient(YX,YY,Math.max(0,k-60),YX,YY,k+90);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=1;x.fillStyle=g;x.beginPath();x.arc(YX,YY,k+90,0,7);x.fill();
      x.globalCompositeOperation='lighter';[[90,'#ff7a1c',.3],[30,'#ffc061',.65],[6,'#fff4d8',1]].forEach(function(q){x.globalAlpha=q[2]*(1-z*z);x.lineWidth=q[0];x.strokeStyle=q[1];x.beginPath();x.arc(YX,YY,k+50,0,7);x.stroke();});
      KIV.forEach(function(q,i){var A=q[0]*6.283,b=k+50+90*q[1]*z;isik(x,'#ffb04a',YX+Math.cos(A)*b,YY+Math.sin(A)*b,6+14*q[2],(1-z)*.9);});
      x.globalAlpha=1;x.globalCompositeOperation='source-over';if(z<.93)altin();}
  }
  function de(z,f){SES.push([z,f]);}
  de(0,function(m,n){m.cal('cat',n,.8,.8);m.cal('cek',n,.5,.9);m.sur('ugu',n,DAL+.2,.5,1.8,.3);});de(.95,function(m,n){m.cal('cat',n,1,.6);m.cal('dok',n+.05,.9,.8);m.cal('pat',n,.35,1.2);});
  de(1.35,function(m,n){m.cal('cat',n,.55,.85);m.cal('cek',n,.8,1/(DAL-1.4));});
  de(DAL,function(m,n){m.cal('pat',n,.22,.8);m.sur('ruz',n,DEG-DAL+.5,.55,.8,.7);m.sur('cit',n,DEG-DAL,.3,.4,.1);});
  de(DEG,function(m,n){m.cal('tut',n,1,.8);m.cal('pat',n,.3,1.1);m.sur('ugu',n,TOP+.6-DEG,.55,1.5,.6);m.sur('cit',n,TOP+.4-DEG,.75,.4,.4);});
  for(i=2;i<=KEM;i++)(function(i){de(yan(i),function(m,n){m.cal('tut',n,.62-.03*i,.95+.05*i);});})(i);
  de(10.6,function(m,n){m.sur('ugu',n,TOP+.7-10.6,.42,3.6,.5,1.45);m.sur('ruz',n,TOP+.7-10.6,.45,3,.4,1.5);});
  NAB.forEach(function(h,j){de(h,function(m,n){m.cal('kalp',n,.75+.25*j,1);});});
  de(TOP-.35,function(m,n){m.cal('cek',n,.55,.95);});
  de(DOG,function(m,n){m.cal('pat',n,.75);m.cal('tut',n+.02,.4,.7);m.sur('cit',n+.3,BIT-DOG-.3,.5,.8,1);m.sur('ugu',n+.3,BIT-DOG-.3,.22,1,1);m.cal('dok',n+.7,.4,1.2);m.cal('dok',n+1.6,.25,1.4);});
  de(YAZI,function(m,n){m.cal('tut',n,.6,1);m.sur('cit',n,1.3,.7,.1,.6,1.3);});
  for(i=2;i<=saniye;i++)(function(i){de(SAYB+(i-1)*SAYA,function(m,n){if(i<saniye)m.cal('cat',n,.5,1.05+.05*i);else{m.cal('cat',n,.6,.7);m.cal('pat',n,.5,1.1);m.cal('tut',n,.45,.9);}});})(i);
  de(TAS_,function(m,n){m.cal('tut',n,.9,.65);m.cal('pat',n,.3,.9);});
  SES.sort(function(p,q){return p[0]-q[0];});
  (function kare(n){
    if(!document.body.contains(c)){if(muz)muz.kapat();O.simitKutla.son=0;return;}var d=son?Math.min((n-son)/1000,.1):0;son=n||0;t+=d;O.simitKutla.son=Math.max(O.simitKutla.son,Date.now()+(BIT-t)*1000);
    if(ac&&t>=DLG){ac();ac=null;}if(t>=BIT){c.remove();O.simitKutla.son=0;if(muz)muz.kapat();if(bitti)bitti();return;}
    while(dd<SES.length&&t>=SES[dd][0]-.1){var sc=O.sesci(),q=SES[dd++];if(sc){if(!muz)muz=O.simitVurus(sc,sc.destination);q[1](muz,sc.currentTime+Math.max(0,q[0]-t));}}
    hazirla(t>DAL-.25);
    if(d>.042)yav++;else if(yav>0)yav-=.5;if(yav>9&&H>560){yav=0;W=c.width=Math.round(W*.8);H=c.height=Math.round(H*.8);S=H/700;}
    ciz();requestAnimationFrame(kare);
  })(0);
  return BIT;
};
})();
