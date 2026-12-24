/* 777 gösterisi: ekran kararır, spotlar yanar, perdeli sahnede slot makinesi belirir, kol çekilir, makaralar tek tek 7-7-7'de durur, makine patlar, dev 7'ler ekrana sırayla çakılır. Parçalar bir kez çizilir. */
(function(){
var YZ='Ubuntu,"DejaVu Sans",sans-serif',T={in:.3,kol:.28,don:.5,dur:[1.35,2.15,4.3],yedi:[.55,.87,1.19],kat:1.6,son:8.1,giris:.95};
O.simitSlot=function(a,saniye){
  O.simitKutla.son=Date.now()+(T.son+T.giris)*1000;
  var sahne=document.getElementById('sahne'),c=document.createElement('canvas'),x=c.getContext('2d'),B=sahne.getBoundingClientRect(),ol=O.oran(B.width),W=c.width=Math.round(B.width*ol),H=c.height=Math.round(B.height*ol),t=-T.giris,son=0,pr=[],hl=[],dd=0,sars=0,ADIM=[],S=H/700,cap=Math.round(Math.hypot(W,H)/2);
  c.className='konfeti kutla777';c.style.pointerEvents='auto';['pointerdown','touchstart','mousedown'].forEach(function(o){c.addEventListener(o,function(e){e.stopPropagation();if(e.cancelable)e.preventDefault();},{passive:false});});sahne.appendChild(c);
  // n: birim cinsinden boy; bütün parçalar 700 birimlik ekrana göre çizilir
  function kat(w,h,fn,k){k=k||S;var q=document.createElement('canvas');q.width=Math.ceil(w*k);q.height=Math.ceil(h*k);var y=q.getContext('2d');y.scale(k,k);y.translate(w/2,h/2);fn(y);return q;}
  function kutu(y,X,Y,w,h,r){O.kutu(y,X,Y,w,h,r);}
  function gr(y,X1,Y1,X2,Y2,l){var g=y.createLinearGradient(X1,Y1,X2,Y2);l.forEach(function(q){g.addColorStop(q[0],q[1]);});return g;}
  var ALTIN=[[0,'#fff3b8'],[.2,'#f5c542'],[.45,'#a86a10'],[.55,'#ffdf7a'],[.8,'#d79a22'],[1,'#7a4a08']],KROM=[[0,'#fff'],[.3,'#b8c4d0'],[.5,'#5d6b7a'],[.55,'#dfe7ee'],[1,'#6d7b8a']];
  function yedi(y,b){y.font='900 '+b+'px '+YZ;y.textAlign='center';y.textBaseline='middle';y.lineJoin='round';y.lineWidth=b*.2;y.strokeStyle='#4a0808';y.strokeText('7',0,b*.04);y.lineWidth=b*.11;y.strokeStyle='#ffd24a';y.strokeText('7',0,b*.02);y.fillStyle=gr(y,0,-b*.4,0,b*.4,[[0,'#ff8a70'],[.35,'#f0301c'],[.6,'#b80f10'],[1,'#ff5a3c']]);y.fillText('7',0,b*.02);y.save();y.globalAlpha=.4;y.beginPath();y.rect(-b,-b*.38,b*2,b*.17);y.clip();y.fillStyle='#fff';y.fillText('7',0,b*.02);y.restore();}
  /* Makara şeridi: 8 göz, yedi 0. gözde */
  var GZ=122,N=8,SEM=[function(y){yedi(y,112);},function(y){y.scale(1.5,1.5);O.simitSimge.cay(y);},function(y){O.simitBuyuk(y,43);},function(y){y.scale(1.55,1.55);O.simitSimge.yildiz(y);},function(y){y.font='900 40px '+YZ;y.textAlign='center';y.textBaseline='middle';y.fillStyle='#20304a';kutu(y,-52,-26,104,52,8);y.fill();y.lineWidth=4;y.strokeStyle='#ffd24a';y.stroke();y.fillStyle='#ffe9a0';y.fillText('BAR',0,2);},function(y){O.simitBuyuk(y,43,O.SIMITR[0]);},function(y){y.scale(1.5,1.5);O.simitSimge.ates(y);},function(y){y.scale(1.6,1.6);O.simitYapi(y,4);}];
  function serit(bul){return kat(132,GZ*N,function(y){for(var i=0;i<N;i++){var Y=-GZ*N/2+GZ*(i+.5);for(var k=bul?-4:0;k<=(bul?4:0);k++){[0,bul?-GZ*N:0,bul?GZ*N:0].forEach(function(o,n){if(n&&!bul)return;y.save();y.globalAlpha=bul?.13:1;y.translate(0,Y+k*13+o);SEM[i](y);y.restore();});}
      y.fillStyle=bul?'rgba(120,90,50,.08)':'rgba(120,90,50,.28)';y.fillRect(-66,Y+GZ/2-1.5,132,3);}});}
  var ST=serit(0),SB=serit(1);
  /* Gövde */
  var RX=[-148,0,148],GV=kat(640,640,function(y){
    var i;y.lineJoin='round';
    function kaide(){y.fillStyle='rgba(0,0,0,.45)';y.beginPath();y.ellipse(0,302,262,16,0,0,7);y.fill();y.fillStyle=gr(y,0,250,0,300,ALTIN);kutu(y,-262,252,524,46,14);y.fill();y.lineWidth=4;y.strokeStyle='#3a1c04';y.stroke();}
    kaide();
    // kırmızı cilalı kasa
    function kasa(b){y.beginPath();y.moveTo(-240+b,258-b);y.lineTo(-240+b,-120);y.bezierCurveTo(-240+b,-290+b,-110,-300+b,0,-300+b);y.bezierCurveTo(110,-300+b,240-b,-290+b,240-b,-120);y.lineTo(240-b,258-b);y.closePath();}
    kasa(0);y.fillStyle=gr(y,-240,0,240,0,ALTIN);y.fill();y.lineWidth=5;y.strokeStyle='#3a1c04';y.stroke();
    kasa(13);y.fillStyle=gr(y,-230,0,230,0,[[0,'#5a0610'],[.12,'#c01824'],[.3,'#f2473c'],[.5,'#d0202a'],[.8,'#a00e1c'],[1,'#4a040c']]);y.fill();y.lineWidth=3;y.strokeStyle='#3a0408';y.stroke();
    y.save();kasa(13);y.clip();y.globalAlpha=.16;y.fillStyle='#fff';y.beginPath();y.ellipse(-90,-250,230,120,-.3,0,7);y.fill();y.restore();
    // tepe tabelası
    y.beginPath();y.ellipse(0,-205,172,62,0,0,7);y.fillStyle=gr(y,0,-268,0,-142,ALTIN);y.fill();y.lineWidth=4;y.strokeStyle='#3a1c04';y.stroke();y.beginPath();y.ellipse(0,-205,158,49,0,0,7);y.fillStyle=gr(y,0,-255,0,-155,[[0,'#2a0f5a'],[1,'#12062e']]);y.fill();y.lineWidth=3;y.stroke();
    y.font='900 46px '+YZ;y.textAlign='center';y.textBaseline='middle';y.lineWidth=9;y.strokeStyle='#4a1408';y.strokeText('ŞANSLI YEDİ',0,-202,280);y.fillStyle=gr(y,0,-225,0,-180,[[0,'#fffbe0'],[.5,'#ffd24a'],[1,'#ff9a1a']]);y.fillText('ŞANSLI YEDİ',0,-202,280);
    // makara yuvası
    kutu(y,-232,-128,464,186,20);y.fillStyle=gr(y,0,-128,0,58,KROM);y.fill();y.lineWidth=4;y.strokeStyle='#241418';y.stroke();kutu(y,-222,-118,444,166,14);y.fillStyle='#1a0c10';y.fill();
    y.globalCompositeOperation='destination-out';RX.forEach(function(X){kutu(y,X-66,-111,132,152,9);y.fill();});y.globalCompositeOperation='source-over';
    RX.forEach(function(X){kutu(y,X-66,-111,132,152,9);y.lineWidth=5;y.strokeStyle='#e0ad3a';y.stroke();y.lineWidth=1.5;y.strokeStyle='#fff0b0';y.stroke();});
    // alt panel: düğmeler ve hazne
    kutu(y,-206,74,412,64,12);y.fillStyle=gr(y,0,74,0,138,[[0,'#2a1640'],[1,'#150a26']]);y.fill();y.lineWidth=4;y.strokeStyle='#e0ad3a';y.stroke();
    [-152,-92,92,152].forEach(function(X,n){y.beginPath();y.arc(X,108,20,0,7);y.fillStyle='#120718';y.fill();y.beginPath();y.arc(X,105,17,0,7);y.fillStyle=gr(y,0,88,0,122,n%2?[[0,'#bff7a0'],[1,'#2f9a34']]:[[0,'#ffe9a0'],[1,'#e08a14']]);y.fill();y.lineWidth=2.5;y.strokeStyle='#3a1c04';y.stroke();y.fillStyle='rgba(255,255,255,.55)';y.beginPath();y.ellipse(X-3,98,9,4,0,0,7);y.fill();});
    kutu(y,-54,84,108,44,8);y.fillStyle='#0a1a10';y.fill();y.lineWidth=3;y.strokeStyle='#8a97a5';y.stroke();y.font='900 34px '+YZ;y.fillStyle='#ff4a3a';y.fillText('777',0,108);
    kutu(y,-150,156,300,88,18);y.fillStyle=gr(y,0,156,0,244,KROM);y.fill();y.lineWidth=4;y.strokeStyle='#241418';y.stroke();kutu(y,-138,166,276,68,14);y.fillStyle=gr(y,0,166,0,234,[[0,'#050204'],[1,'#3a2014']]);y.fill();
    y.save();kutu(y,-138,166,276,68,14);y.clip();for(i=0;i<15;i++){y.save();y.translate(-128+i*18.5,226+Math.sin(i*2.1)*7);y.rotate(i);O.simitBuyuk(y,15,O.SIMITR[0]);y.restore();}y.restore();
    // kol yuvası
    kutu(y,232,-30,34,96,10);y.fillStyle=gr(y,232,0,266,0,KROM);y.fill();y.lineWidth=4;y.strokeStyle='#241418';y.stroke();
  }),
  CAM=kat(132,152,function(y){y.fillStyle=gr(y,0,-76,0,76,[[0,'rgba(20,8,0,.85)'],[.2,'rgba(20,8,0,.25)'],[.38,'rgba(255,255,255,.12)'],[.5,'rgba(255,255,255,0)'],[.8,'rgba(20,8,0,.25)'],[1,'rgba(20,8,0,.85)']]);y.fillRect(-66,-76,132,152);y.fillStyle='rgba(255,255,255,.13)';y.beginPath();y.moveTo(-66,-76);y.lineTo(-10,-76);y.lineTo(-44,76);y.lineTo(-66,76);y.fill();}),
  TOP=kat(60,60,function(y){var g=y.createRadialGradient(-8,-9,2,0,0,26);g.addColorStop(0,'#fff');g.addColorStop(.25,'#ff8a70');g.addColorStop(.7,'#d01c1c');g.addColorStop(1,'#6a0808');y.fillStyle=g;y.beginPath();y.arc(0,0,25,0,7);y.fill();y.lineWidth=3;y.strokeStyle='#3a0408';y.stroke();}),
  AMP=[0,1].map(function(k){return kat(44,44,function(y){if(k){var g=y.createRadialGradient(0,0,2,0,0,22);g.addColorStop(0,'rgba(255,240,170,.95)');g.addColorStop(.4,'rgba(255,205,80,.5)');g.addColorStop(1,'rgba(255,180,40,0)');y.fillStyle=g;y.fillRect(-22,-22,44,44);}y.fillStyle=k?'#fffbe0':'#8a5a18';y.beginPath();y.arc(0,0,7,0,7);y.fill();y.lineWidth=2;y.strokeStyle=k?'#ffb41f':'#4a2a06';y.stroke();});}),
  AY=[];(function(){for(var i=0;i<26;i++){var k=i/25,A;if(k<.22)AY.push([-233.500,225-k/.22*330]);else if(k>.78)AY.push([233.500,-105+(k-.78)/.22*330]);else{A=Math.PI+(k-.22)/.56*Math.PI;AY.push([Math.sign(Math.cos(A))*Math.pow(Math.abs(Math.cos(A)),.82)*233.5,-118-Math.pow(Math.abs(Math.sin(A)),.82)*175]);}}})();
  var ISIN=document.createElement('canvas');ISIN.width=ISIN.height=cap*1.6;(function(y){y.scale(1.6,1.6);y.translate(cap/2,cap/2);var g=y.createRadialGradient(0,0,0,0,0,cap/2);g.addColorStop(0,'#ffd24a');g.addColorStop(1,'rgba(255,120,40,0)');y.fillStyle=g;for(var i=0;i<16;i++){y.rotate(Math.PI/8);y.globalAlpha=i%2?.6:.28;y.beginPath();y.moveTo(0,0);y.lineTo(cap/2,-cap*.05);y.lineTo(cap/2,cap*.05);y.fill();}})(ISIN.getContext('2d'));
  // Kırmızı perdeli sahne ve spot ışığı
  var GN=700*W/H,KR=kat(GN,700,function(y){var w=GN/2,i,k,X;y.fillStyle='#14040c';y.fillRect(-w-2,-352,GN+4,704);
      for(i=-1;i<GN/44+1;i++){X=-w+i*44;k=Math.abs(X+22)/w;y.fillStyle=gr(y,X,0,X+44,0,[[0,'#2a040a'],[.3,'#8e1420'],[.5,'#b8202c'],[.75,'#5a0a14'],[1,'#2a040a']]);y.fillRect(X,-352,45,640);}
      y.fillStyle=gr(y,0,-350,0,290,[[0,'rgba(8,0,6,.25)'],[.6,'rgba(8,0,6,.35)'],[1,'rgba(8,0,6,.8)']]);y.fillRect(-w-2,-352,GN+4,642);
      for(i=0;i<GN/180+1;i++){X=-w+i*180;y.beginPath();y.moveTo(X-4,-352);y.lineTo(X+184,-352);y.lineTo(X+184,-322);y.quadraticCurveTo(X+90,-232,X-4,-322);y.closePath();y.fillStyle=gr(y,0,-350,0,-250,[[0,'#6a0c18'],[.7,'#c02430'],[1,'#7a101c']]);y.fill();y.lineWidth=6;y.strokeStyle='#e0ad3a';y.beginPath();y.moveTo(X-4,-322);y.quadraticCurveTo(X+90,-232,X+184,-322);y.stroke();}
      y.fillStyle=gr(y,0,286,0,352,[[0,'#8a4a22'],[.1,'#5a2c14'],[1,'#1a0a06']]);y.fillRect(-w-2,286,GN+4,70);y.strokeStyle='rgba(0,0,0,.35)';y.lineWidth=2;for(i=-14;i<=14;i++){y.beginPath();y.moveTo(i*60,286);y.lineTo(i*92,352);y.stroke();}
      var g=y.createRadialGradient(0,-30,160,0,-30,w*1.05);g.addColorStop(0,'rgba(4,0,8,0)');g.addColorStop(.55,'rgba(4,0,8,.55)');g.addColorStop(1,'rgba(4,0,8,.93)');y.fillStyle=g;y.fillRect(-w-2,-352,GN+4,704);}),
    SPOT=kat(520,760,function(y){y.fillStyle=gr(y,0,-380,0,380,[[0,'rgba(255,246,214,.75)'],[.6,'rgba(255,236,190,.22)'],[1,'rgba(255,230,180,.05)']]);y.beginPath();y.moveTo(-14,-380);y.lineTo(14,-380);y.lineTo(250,380);y.lineTo(-250,380);y.closePath();y.fill();},S*.5),
    SM=[0,1].map(function(i){return kat(72,72,function(y){O.simitBuyuk(y,33,i?O.SIMITR[0]:false);});});
  function harf(m,b,ince){var o1=x;o1.font='900 '+b+'px '+YZ;var w=o1.measureText(m).width+b*.5,f=function(par){return kat(w,b*1.45,function(y){y.font='900 '+b+'px '+YZ;y.textAlign='center';y.textBaseline='middle';y.lineJoin='round';if(par){y.fillStyle='#fff';y.fillText(m,0,0);return;}if(ince){y.lineWidth=b*.26;y.strokeStyle='rgba(20,6,0,.95)';y.strokeText(m,0,b*.04);y.fillStyle='#fff3c4';y.fillText(m,0,0);return;}y.lineWidth=b*.28;y.strokeStyle='#2a0a02';y.strokeText(m,0,b*.05);y.lineWidth=b*.15;y.strokeStyle='#c01824';y.strokeText(m,0,b*.02);y.lineWidth=b*.07;y.strokeStyle='#fff0b0';y.strokeText(m,0,0);y.fillStyle=gr(y,0,-b*.42,0,b*.42,[[0,'#fffbe0'],[.4,'#ffd84a'],[.5,'#ff9a1a'],[.56,'#ffc93a'],[1,'#fff2a8']]);y.fillText(m,0,0);});};return{a:f(0),p:f(1),w:w,h:b*1.45};}
  var YX=[-250,0,250],DV=[0,1].map(function(p){return kat(330,430,function(y){if(p){y.font='900 340px '+YZ;y.textAlign='center';y.textBaseline='middle';y.fillStyle='#fff';y.lineWidth=40;y.lineJoin='round';y.strokeStyle='#fff';y.strokeText('7',0,8);y.fillText('7',0,8);}else yedi(y,340);});}),YK=harf('KAT',165),YB=harf(saniye+' saniye boyunca bütün üretim',38,1);
  // Makaranın t anındaki yeri (göz cinsinden), durunca hafif sekme
  function yer(i){var u=T.dur[i]-t,V=17;if(t<T.don+i*.08)u=T.dur[i]-T.don-i*.08;if(u<=0)return Math.sin(-u*26)*Math.exp(u*8)*.16;if(i===2){var y=1.75;return u<y?-3.4*Math.pow(u/y,2.1)-u*.4:-(3.4+y*.4)-(u-y)*V;}return-u*V;}
  function hiz(i){return t<T.don+i*.08||t>=T.dur[i]?0:i===2&&T.dur[2]-t<1.75?1:2;}
  function patlat(X,Y,n,guc,sm){for(var i=0;i<n*O.kalite;i++){var A=Math.random()*6.28;if(sm===3)A=(X<0?Math.PI:0)+(Math.random()-.5)*2.6;var v=(180+Math.random()*760)*guc;pr.push({x:X,y:Y,u:Math.cos(A)*v,v:Math.sin(A)*v-190*guc,a:A,w:(Math.random()-.5)*13,r:i%sm===0?16+Math.random()*22:3+Math.random()*6,s:1+Math.random()*1.2,t:0,m:i%sm===0?(Math.random()<.7?1:0):-1});}}
  function sn(k){return Math.max(0,Math.min(1,k));}
  // Zamanı gelince bir kez çalışan işler
  ADIM=[[-T.giris+.02,function(){O.gurultu(.45,260,.4);O.nota(196,.2);O.nota(131,.3,.12);}],[-.3,function(){O.nota(82,.18);}],[-.1,function(){O.gurultu(.1,1500,.8);O.nota(660,.1);}],[.06,function(){O.gurultu(.1,1700,.8);O.nota(880,.12);}],[T.kol,function(){O.gurultu(.12,900,.4);O.nota(180,.12);}],[T.kol+.16,function(){O.nota(120,.1);O.gurultu(.1,400,.5);}]];
  for(var q=0;q<26;q++)(function(n){ADIM.push([T.don+n*(T.dur[1]-T.don)/22,function(){O.nota(260+n%4*50,.03);}]);})(q);
  for(q=0;q<16;q++)(function(n){ADIM.push([T.dur[1]+.12+1.95*Math.pow(n/16,.72),function(){O.nota(294*Math.pow(1.065,n),.1);if(n%2===0)O.nota(73,.14);}]);})(q);
  T.dur.forEach(function(z,i){ADIM.push([z,function(){sars=.16+i*.14;O.gurultu(.16,300,.6);O.nota([392,494,659][i],.22);patlat(RX[i],-35,i===2?0:14,.55,99);hl.push({x:RX[i],y:-35,t:0,r:120,c:'#ffe9a0'});}]);});
  var KZ=T.dur[2]+.08;
  ADIM.push([KZ,function(){sars=.4;O.gurultu(.5,700,.6);[523,659,784].forEach(function(f,n){O.nota(f,.2,n*.05);});patlat(-190,-60,40,1.1,3);patlat(190,-60,40,1.1,3);}]);
  // dev yediler: her biri bir öncekinden sert çakılır
  T.yedi.forEach(function(z,i){ADIM.push([KZ+z+.1,function(){sars=.55+i*.25;O.gurultu(.35,160+i*60,1);O.nota([98,110,131][i],.35);O.nota([523,659,784][i],.35);O.nota([1047,1319,1568][i],.25,.03);patlat(YX[i],-50,26+i*14,1.05,5);hl.push({x:YX[i],y:-68,t:0,r:330+i*70,c:['#ffd24a','#ff9a5a','#ff7ae0'][i]});}]);});
  ADIM.push([KZ+T.kat+.1,function(){sars=1;a.salla();O.gurultu(1,420,1);[523,659,784,1047,1319,1568,2093].forEach(function(f,n){O.nota(f,.34,n*.05);});patlat(-260,120,60,1.25,3);patlat(260,120,60,1.25,3);['#fff','#ffd24a','#ff7ae0','#7fd8ff'].forEach(function(r,i){hl.push({x:0,y:0,t:-i*.1,r:560+i*90,c:r});});}]);
  for(q=0;q<7;q++)(function(n){ADIM.push([KZ+T.kat+.5+n*.22,function(){O.nota([1047,1319,1568,2093][n%4],.12);O.nota([523,659,784,1047][n%4],.12);}]);})(q);
  ADIM.sort(function(p,r){return p[0]-r[0];});
  function ciz(d){
    var kaz=t-T.dur[2]-.08,gir=sn((t+.12)/T.in),cik=1,i,k,merak=t>T.dur[1]&&kaz<0?sn((t-T.dur[1])/1.7):0,fin=sn((kaz-.42)/.3);
    x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,W,H);
    // giriş: ekran daire gibi kapanır, karanlıkta bir kalp atışı, sonra spotlar
    if(t<-.12){k=sn((t+T.giris)/.55);k=1-k*k*k*(k*(6*k-15)+10);var by=Math.hypot(W,H)*.56*k;x.fillStyle='#050008';x.beginPath();x.rect(0,0,W,H);if(k>.002){x.moveTo(W/2+by,H/2);x.arc(W/2,H/2,by,0,Math.PI*2,true);}x.fill();
      if(k>.002){x.lineWidth=H*.012;x.strokeStyle='#ffd24a';x.globalAlpha=1-k*.7;x.beginPath();x.arc(W/2,H/2,by,0,7);x.stroke();}
      else{k=Math.exp(-Math.pow((t+.27)*13,2));by=H*(.1+.3*k);x.globalAlpha=k*.8;x.drawImage(O.duman('#ffb03a'),W/2-by,H/2-by,by*2,by*2);x.globalAlpha=k;x.drawImage(O.isik('#ffe9a0'),W/2-by*1.5,H/2-by*.05,by*3,by*.1);}
      x.globalAlpha=1;return;}
    x.fillStyle='#050008';x.fillRect(0,0,W,H);x.globalAlpha=sn((t+.12)*3);x.drawImage(KR,0,0,W,H);if(fin){x.globalAlpha=fin*.72;x.fillStyle='#1a0226';x.fillRect(0,0,W,H);}
    x.translate(W/2,H/2);x.scale(S,S);sars=Math.max(0,sars-d*1.1);k=sars*26+merak*3;if(k)x.translate((Math.random()-.5)*k,(Math.random()-.5)*k);
    if(kaz>0){var cp=cap/S;x.save();x.globalAlpha=.95*cik*sn(kaz*5);x.translate(0,-70);x.rotate(t*.35);x.drawImage(ISIN,-cp*1.1,-cp*1.1,cp*2.2,cp*2.2);x.rotate(-t*.8);x.globalAlpha*=.5;x.drawImage(ISIN,-cp*.85,-cp*.85,cp*1.7,cp*1.7);x.restore();}
    k=300+Math.sin(t*6)*20+(kaz>0?120:0);x.globalAlpha=(kaz>0?.6:.32+merak*.3)*cik;x.drawImage(O.duman(kaz>0?'#ffb03a':'#ff5a4a'),-k,-k-20,k*2,k*2);
    if(merak){x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=merak*.55;x.fillStyle='#050008';x.fillRect(0,0,W,H);x.restore();}
    // iki spot sırayla yanar, makineye döner
    [[-1,-.12],[1,.12]].forEach(function(q){var z=t-q[1];if(z<0)return;x.save();x.globalAlpha=(z<.12?Math.floor(z*40)%2?.3:1:1)*(kaz>0?.95:.8)*(1-fin*.6);x.globalCompositeOperation='lighter';x.translate(q[0]*GN*.3,-360);x.rotate(q[0]*(.5-.12*sn(z*1.4)+(kaz>0?Math.sin(t*3+q[0])*.22:Math.sin(t*.9)*.03)));x.drawImage(SPOT,-260,0,520,800);x.restore();});
    // makine: yukarıdan iner, kazanınca yazıya yer açar
    var u=1-Math.pow(1-gir,3),ka=sn((t+.12)*4),cu=0,Yz=40*(1-u),ol2=(1.04+fin*fin*1.5)*(.72+.28*u+Math.sin(gir*Math.PI)*.06)*(kaz>0?1+Math.sin(t*9)*.008:1+merak*merak*.17);
    cik=ka*(1-fin);if(cik>.01){x.save();x.globalAlpha=cik;x.translate(-14*(1-cu),18+Yz);x.scale(ol2,ol2);
    // kol
    k=t<T.kol?0:t<T.kol+.16?Math.pow((t-T.kol)/.16,2):Math.max(0,1-(t-T.kol-.16)/.35);var kx=274+Math.sin(k*2.5)*26,ky=18-Math.cos(k*2.5)*142;x.lineCap='round';x.strokeStyle='#241418';x.lineWidth=20;x.beginPath();x.moveTo(256,18);x.lineTo(kx,ky);x.stroke();x.strokeStyle='#b8c4d0';x.lineWidth=12;x.stroke();x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(253,16);x.lineTo(kx-3,ky);x.stroke();x.drawImage(TOP,kx-33,ky-33,66,66);
    // makaralar
    for(i=0;i<3;i++){x.save();x.beginPath();x.rect(RX[i]-66,-111,132,152);x.clip();x.fillStyle=t>=T.dur[i]?'#fffaf0':'#f3e8d2';x.fillRect(RX[i]-66,-111,132,152);var h=hiz(i),p=yer(i),of=((-p%N)+N)%N;
      if(t>=T.dur[i]){x.globalAlpha=.5*cik;x.drawImage(O.duman('#ffd24a'),RX[i]-95,-130,190,190);x.globalAlpha=cik;}
      for(var n=-1;n<=1;n++){var Y=-35-GZ/2-of*GZ+n*N*GZ;if(Y>45||Y+N*GZ<-115)continue;x.drawImage(h===2?SB:ST,RX[i]-66,Y,132,GZ*N);}
      if(kaz>0){k=1+.09*Math.max(0,Math.sin(t*10-i*.9));x.fillStyle='#fffaf0';x.fillRect(RX[i]-66,-94,132,118);x.globalAlpha=.7*cik;x.drawImage(O.duman(i%2^Math.floor(t*6)%2?'#ffd24a':'#ff7a5a'),RX[i]-90,-125,180,180);x.globalAlpha=cik;x.translate(RX[i],-35);x.scale(k,k);x.drawImage(ST,0,0,ST.width,ST.height/N,-66,-GZ/2,132,GZ);x.setTransform(1,0,0,1,0,0);}
      x.restore();x.drawImage(CAM,RX[i]-66,-111,132,152);}
    x.drawImage(GV,-320,-320,640,640);
    // kazanma çizgisi
    if(kaz>0){x.globalAlpha=(.55+.45*Math.sin(t*16))*cik;x.lineWidth=7;x.strokeStyle='#ffe27a';kutuY(-226,-122,452,174,18);x.globalAlpha=cik;}
    [[-1,-236],[1,236]].forEach(function(q){x.fillStyle=kaz>0||Math.floor(t*4)%2?'#ffd24a':'#8a5a18';x.strokeStyle='#3a1c04';x.lineWidth=3;x.beginPath();x.moveTo(q[1]-q[0]*16,-35);x.lineTo(q[1]+q[0]*8,-50);x.lineTo(q[1]+q[0]*8,-20);x.closePath();x.fill();x.stroke();});
    // ampuller: dönerken koşar, kazanınca hepsi yanıp söner
    AY.forEach(function(q,n){var on=kaz>0?Math.floor(t*9)%2===n%2||kaz<.2:t<T.don?n%2===0:(n+Math.floor(t*(14+merak*14)))%4<2;x.drawImage(AMP[on?1:0],q[0]-22,q[1]-22,44,44);});
    // tepe lambası
    x.fillStyle='#3a1c04';x.fillRect(-22,-312,44,16);if(kaz>0){for(i=0;i<2;i++){k=t*7+i*Math.PI;x.save();x.translate(0,-318);x.globalAlpha=.5*cik*Math.max(0,Math.cos(k));x.fillStyle='#ff5a4a';x.beginPath();x.moveTo(0,-6);x.lineTo(Math.sin(k)*420,-90);x.lineTo(Math.sin(k)*420,70);x.closePath();x.fill();x.restore();}x.globalAlpha=cik;}
    x.fillStyle=kaz>0&&Math.floor(t*10)%2?'#ffd0c0':'#e02a20';x.beginPath();x.arc(0,-311,20,Math.PI,0);x.fill();x.lineWidth=3;x.strokeStyle='#3a0408';x.stroke();
    x.restore();}
    // iki yandan simit fışkırır
    cik=1;
    if(kaz>.6&&t<T.son-1&&pr.length<170*O.kalite)for(i=0;i<3;i++)if(Math.random()<d*34)pr.push({x:(i%2?1:-1)*GN*.5,y:340,u:(i%2?-1:1)*(120+Math.random()*560),v:-760-Math.random()*560,a:Math.random()*6,w:(Math.random()-.5)*12,r:15+Math.random()*17,s:2.6,t:0,m:Math.random()<.75?1:0});
    hl=hl.filter(function(q){q.t+=d/.75;if(q.t<0)return true;if(q.t>=1)return false;var e=q.r*(1-Math.pow(1-q.t,3));x.strokeStyle=q.c;[[34,.2],[11,.55],[4,1]].forEach(function(w){x.globalAlpha=(1-q.t)*w[1]*cik;x.lineWidth=w[0]*(1-q.t)+1;x.beginPath();x.arc(q.x,q.y+18,e,0,7);x.stroke();});return true;});
    pr=pr.filter(function(q){q.t+=d;if(q.t>=q.s||q.y>400)return false;q.v+=1050*d;q.u*=Math.pow(.65,d);q.x+=q.u*d;q.y+=q.v*d;q.a+=q.w*d;x.globalAlpha=Math.min(1,(q.s-q.t)*3)*cik;x.save();x.translate(q.x,q.y);if(q.m<0){x.rotate(Math.atan2(q.v,q.u));var uz=q.r*2+Math.hypot(q.u,q.v)*.035;x.drawImage(O.isik('#ffd24a'),-uz,-q.r,uz*2,q.r*2);}else{x.rotate(q.a);x.scale(1,.5+.5*Math.abs(Math.cos(q.a*1.3)));x.drawImage(SM[q.m],-q.r,-q.r,q.r*2,q.r*2);}x.restore();return true;});
    // yazılar
    var gn=Math.min(1,GN*.96/820);
    if(kaz>T.yedi[0]){x.save();x.translate(0,-68);x.scale(gn,gn);
      T.yedi.forEach(function(z0,i){var z=kaz-z0,q2,v;if(z<0)return;v=sn(z/.1);q2=z<.1?4.2-3.2*v*v:1-.16*Math.sin((z-.1)*24)*Math.exp(-(z-.1)*9)+(kaz>T.kat+.2?.05*Math.max(0,Math.sin(t*9-i*1.1)):0);
        x.save();x.translate(YX[i],0);x.rotate((i-1)*.06*(z<.1?1+3*(1-v):1));
        if(z>.1){k=230+Math.sin(t*7+i)*18;x.globalAlpha=.75;x.drawImage(O.duman(i===1?'#ff7ae0':'#ffb03a'),-k,-k,k*2,k*2);}
        if(z<.1)[1.35,1.18].forEach(function(b,n){x.globalAlpha=.16+n*.14;x.drawImage(DV[1],-165*q2*b,-215*q2*b,330*q2*b,430*q2*b);});
        x.scale(q2,q2);x.globalAlpha=.3+.7*v;x.drawImage(DV[0],-165,-215,330,430);if(z>.08&&z<.3){x.globalAlpha=1-(z-.08)/.22;x.drawImage(DV[1],-165,-215,330,430);}
        // üzerinden geçen parıltı
        k=((kaz-T.kat-.35-i*.12)*1.1)%1.5;if(kaz>T.kat+.35&&k>0&&k<.9){x.globalAlpha=.75;x.drawImage(DV[1],k*DV[1].width,0,DV[1].width*.1,DV[1].height,k*330-165,-215,33,430);}
        x.restore();});x.restore();}
    if(kaz>T.kat){var z=kaz-T.kat,q2=z<.1?3.6-2.6*z/.1:1-.14*Math.sin((z-.1)*24)*Math.exp(-(z-.1)*9);x.save();x.translate(0,196);x.scale(q2*gn,q2*gn);x.globalAlpha=Math.min(1,z*10);x.drawImage(YK.a,-YK.w/2,-YK.h/2,YK.w,YK.h);if(z>.08&&z<.32){x.globalAlpha=1-(z-.08)/.24;x.drawImage(YK.p,-YK.w/2,-YK.h/2,YK.w,YK.h);}x.restore();}
    if(kaz>T.kat+.4){k=kaz-T.kat-.4;gn=Math.min(1,GN*.94/YB.w);x.globalAlpha=Math.min(1,k*5);x.drawImage(YB.a,-YB.w*gn/2,308-YB.h*gn/2+Math.max(0,.2-k)*120,YB.w*gn,YB.h*gn);}
    if(kaz>0&&kaz<.25){x.globalAlpha=(1-kaz/.25)*.85;x.fillStyle='#fff';x.fillRect(-W/S,-H/S,W*2/S,H*2/S);}x.globalAlpha=1;
    // çıkış: daire açılır, oyun geri gelir
    k=sn((t-T.son+.5)/.5);if(k>0){k=k*k*(3-2*k);x.setTransform(1,0,0,1,0,0);by=Math.hypot(W,H)*.56*k;x.globalCompositeOperation='destination-out';x.beginPath();x.arc(W/2,H/2,by,0,7);x.fill();x.globalCompositeOperation='source-over';x.lineWidth=H*.012*(1-k)+1;x.strokeStyle='#ffd24a';x.beginPath();x.arc(W/2,H/2,by,0,7);x.stroke();}
  }
  function kutuY(X,Y,w,h,r){O.kutu(x,X,Y,w,h,r);x.stroke();}
  (function kare(z){
    if(!document.body.contains(c)){O.simitKutla.son=0;return;}var d=son?Math.min((z-son)/1000,.06):0;son=z||0;t+=d;if(t>=T.son){c.remove();return;}
    while(dd<ADIM.length&&t>=ADIM[dd][0])ADIM[dd++][1]();
    ciz(d);requestAnimationFrame(kare);
  })(0);
};
})();
