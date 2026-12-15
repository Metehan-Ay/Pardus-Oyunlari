/* Altın madencisi: tek dokunuşla kanca atılır. Bölümler ilerledikçe köstebek ve dinamit çıkar. */
O.ekle({id:'madenci',ad:'Altın Madencisi',tur:'hareket',renk:'#7b5429',nasil:'Dokununca kanca iner. Ağır taşlar yavaş çekilir, elmas hafif ve değerlidir. Dinamitten kaç.',
ikon:'<path d="M0 0h100v26H0z" fill="#4a6b7c"/><path d="M50 22L34 60" stroke="#dfe7ee" stroke-width="4"/><path d="M24 58q4 16 18 10M24 58l12 2 6 8" stroke="#dfe7ee" stroke-width="5" fill="none"/><path d="M52 78l6-18 18-6 14 14-4 18-20 4z" fill="#ffc93c"/><path d="M58 62l16-5 4 8-14 6z" fill="#ffe79a"/><path d="M8 88l10-12 12 4 2 12z" fill="#8b8f94"/>',
basla:function(a){
  var W=1000,H=560,O0=[500,92],es=[],aci=0,fz=0,uz=46,hal='salla',tut=null,puan=0,bolum=1,hedef,kalan,P=O.parca(),yz=null;
  var TIP={b:{r:40,d:400,a:5.5},o:{r:26,d:200,a:3},k:{r:16,d:90,a:1.6},t:{r:34,d:25,a:6},u:{r:22,d:12,a:3.6},e:{r:13,d:500,a:1.1},c:{r:20,d:0,a:2},m:{r:17,d:650,a:1.3},p:{r:21,d:0,a:1}};
  function kur(){
    es=[];var l=['b','o','o','k','k','k','k','t','t','u','e','c'];if(bolum>1)l.push('e','t','b');if(a.z)l.push('t','u');if(a.z>1)l.push('t','t');if(bolum>1)l.push('m');if(bolum>2)l.push('p','m');if(bolum>4)l.push('p','p','t');if(bolum%3===0)l.push('e','e');
    l.forEach(function(k){var T=TIP[k];for(var i=0;i<80;i++){var X=60+O.rast(W-120),Y=(k==='e'||k==='b'?320:215)+O.rast(k==='e'||k==='b'?200:310);if(Y<H-T.r-8&&es.every(function(e){return Math.hypot(e.x-X,e.y-Y)>e.r+T.r+12;})){es.push({k:k,x:X,y:Y,r:T.r,d:k==='c'?O.sec([50,150,300,600]):T.d,a:T.a,f:O.rast(6),u:k==='m'?(O.rast(2)?1:-1)*(55+O.rast(40)):0});break;}}});
    kalan=[60,50,42][a.z];hedef=Math.round([500,650,800][a.z]*bolum*(1+bolum*.12)/10)*10;if(bolum===1)hedef=[500,650,800][a.z];
  }
  kur();
  var x=a.tuval(W,H,function(){if(hal==='salla'){hal='in';O.gurultu(.1,700,.3);}});
  function yaz(){a.durum('Bölüm '+bolum+' &nbsp; '+puan+' / '+hedef+' altın &nbsp; Süre: '+Math.ceil(Math.max(0,kalan)));}
  // Dinamit çevresindeki her şeyi yok eder
  function patlat(e){
    es=es.filter(function(q){if(Math.hypot(q.x-e.x,q.y-e.y)<120){P.sac(q.x,q.y,q.d>50?'#ffc93c':'#8b8f94',8,200);return false;}return true;});
    P.sac(e.x,e.y,'#ff8a3c',40,360);a.halka(a.nokta(x,e.x,e.y,110),'#ffd24a',1.2);a.salla();O.gurultu(.7,450,.9);yz={s:'Dinamit!',t:1.1,x:Math.max(160,Math.min(W-160,e.x)),y:e.y-40};
  }
  a.kare(function(d){
    es.forEach(function(e){if(e.u&&e!==tut){e.x+=e.u*d;if(e.x<30||e.x>W-30)e.u=-e.u;}});
    kalan-=d;if(kalan<=0&&hal==='salla'||kalan<-6){
      if(puan>=hedef){bolum++;O.ses('kazan');yz={s:'Bölüm '+bolum,t:1.4,x:500,y:300};kur();hal='salla';uz=46;tut=null;}
      else{a.bitti('Süre doldu',bolum+'. bölüm, '+puan+' altın. '+a.rekor(puan),bolum>3);return;}}
    if(hal==='salla'){fz+=d*[1.5,1.85,2.25][a.z];aci=Math.sin(fz)*1.25;return;}
    var X,Y;
    if(hal==='in'){
      uz+=430*d;X=O0[0]+Math.sin(aci)*uz;Y=O0[1]+Math.cos(aci)*uz;
      es.some(function(e){if(Math.hypot(e.x-X,e.y-Y)<e.r+10){if(e.k==='p'){patlat(e);hal='cek';return true;}tut=e;hal='cek';O.nota(300,.1);return true;}return false;});
      if(X<8||X>W-8||Y>H-8)hal='cek';
    }else{
      uz-=(tut?560/(1+tut.a):620)*d;
      if(tut){tut.x=O0[0]+Math.sin(aci)*(uz+tut.r*.8);tut.y=O0[1]+Math.cos(aci)*(uz+tut.r*.8);}
      if(uz<=46){
        uz=46;hal='salla';
        if(tut){var g=tut;es.splice(es.indexOf(g),1);tut=null;puan+=g.d;yz={s:'+'+g.d,t:1.1,x:500,y:170};O.ses(g.d>=90?'iyi':'tik');if(g.d>=90)P.sac(500,100,'#ffd24a',18,180);}
        if(!es.some(function(e){return e.k!=='p';}))kalan=0;
      }
    }
  },function(d){
    O.sabit(x,'maden',function(x){x.fillStyle=O.gecis(x,0,110,'#3f8fc0','#7fa3b0');x.fillRect(0,0,W,110);
    var i;x.fillStyle=O.gecis(x,110,H,'#6b4526','#2e1b10');x.fillRect(0,110,W,H-110);
    for(var i=0;i<70;i++){x.fillStyle=i%2?'rgba(0,0,0,.14)':'rgba(255,220,160,.07)';x.beginPath();x.ellipse(i*137%W,130+i*89%(H-140),18+i%5*6,7+i%3*3,0,0,7);x.fill();}
    x.fillStyle='#4f3018';x.fillRect(0,106,W,12);x.fillStyle='#a5753f';x.fillRect(350,96,300,14);x.fillStyle='#7d5429';for(i=0;i<8;i++)x.fillRect(352+i*38,96,3,14);
      for(i=0;i<9;i++){var X=60+i*113;if(X>330&&X<670)continue;x.fillStyle='#4a3020';x.fillRect(X-3,78,6,30);x.fillStyle=i%2?'#2f7a45':'#3b8c55';x.beginPath();x.arc(X,66,19,0,7);x.arc(X+14,76,13,0,7);x.fill();}x.fillStyle='#6fae58';x.fillRect(0,102,350,7);x.fillRect(650,102,350,7);
      x.fillStyle='#c98a3a';for(i=0;i<40;i++)x.fillRect(i*211%W,140+i*97%400,3,3);});
    es.forEach(function(e){
      x.save();x.translate(e.x,e.y);var r=e.r;
      if(e.k==='b'||e.k==='o'||e.k==='k'){x.fillStyle='#b5760a';x.beginPath();[[-1,.2],[-.6,-.8],[.2,-1],[.9,-.5],[1,.4],[.3,1],[-.5,.9]].forEach(function(p){x.lineTo(p[0]*r+2,p[1]*r+3);});x.fill();x.fillStyle='#ffc93c';x.beginPath();[[-1,.2],[-.6,-.8],[.2,-1],[.9,-.5],[1,.4],[.3,1],[-.5,.9]].forEach(function(p){x.lineTo(p[0]*r*.95,p[1]*r*.95);});x.fill();x.fillStyle='#ffe79a';x.beginPath();x.moveTo(-.5*r,-.6*r);x.lineTo(.15*r,-.75*r);x.lineTo(.1*r,-.2*r);x.lineTo(-.5*r,0);x.fill();}
      else if(e.k==='e'){x.fillStyle='#8fe3f5';x.beginPath();x.moveTo(-r,-r*.3);x.lineTo(-r*.5,-r);x.lineTo(r*.5,-r);x.lineTo(r,-r*.3);x.lineTo(0,r);x.fill();x.fillStyle='#e0fbff';x.beginPath();x.moveTo(-r*.4,-r*.3);x.lineTo(0,-r);x.lineTo(r*.4,-r*.3);x.lineTo(0,r*.8);x.fill();x.globalAlpha=.5+.5*Math.sin(Date.now()/200+e.f);x.fillStyle='#fff';x.fillRect(-1.5,-r*1.8,3,r*.9);x.fillRect(-r*.45,-r*1.4,r*.9,3);}
      else if(e.k==='m'){if(e.u<0)x.scale(-1,1);x.lineWidth=2.5;x.strokeStyle='#1d130c';x.fillStyle='#7a5a48';x.beginPath();x.ellipse(0,2,20,14,0,0,7);x.fill();x.stroke();x.beginPath();x.arc(15,-3,10,0,7);x.fill();x.stroke();x.fillStyle='#f0a0a0';x.beginPath();x.arc(25,-2,4,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(16,-6,2.6,0,7);x.fill();x.strokeStyle='#f0c9b0';x.lineWidth=4;var yr=Math.sin(Date.now()/90)*4;x.beginPath();x.moveTo(-8,14);x.lineTo(-8+yr,19);x.moveTo(8,14);x.lineTo(8-yr,19);x.stroke();x.fillStyle='#8fe3f5';x.strokeStyle='#1d6f86';x.lineWidth=2;x.beginPath();x.moveTo(-14,-16);x.lineTo(-9,-23);x.lineTo(5,-23);x.lineTo(10,-16);x.lineTo(-2,-5);x.closePath();x.fill();x.stroke();}
      else if(e.k==='p'){x.strokeStyle='#1d130c';x.lineWidth=2.5;[-13,0,13].forEach(function(X){x.fillStyle='#d9362c';O.kutu(x,X-6,-17,12,34,3);x.fill();x.stroke();});x.fillStyle='#f2d9a8';x.fillRect(-21,-5,42,9);x.strokeRect(-21,-5,42,9);x.strokeStyle='#e0d6c0';x.beginPath();x.moveTo(0,-17);x.quadraticCurveTo(4,-28,12,-26);x.stroke();x.fillStyle=Math.sin(Date.now()/80)>0?'#ffd24a':'#ff8a3c';x.beginPath();x.arc(13,-26,4,0,7);x.fill();}
      else if(e.k==='c'){x.fillStyle='#b58a52';x.beginPath();x.arc(0,r*.2,r,0,7);x.fill();x.fillStyle='#8c6536';x.fillRect(-r*.45,-r*1.15,r*.9,r*.5);x.fillStyle='#3b2416';x.font='bold '+r*1.2+'px sans-serif';x.textAlign='center';x.fillText('?',0,r*.65);}
      else{x.fillStyle='#5a5f66';x.beginPath();[[-1,.5],[-.8,-.4],[-.1,-.9],[.7,-.6],[1,.3],[.6,.8],[-.6,.85]].forEach(function(p){x.lineTo(p[0]*r,p[1]*r);});x.fill();x.fillStyle='#868d95';x.beginPath();x.moveTo(-.7*r,-.3*r);x.lineTo(-.1*r,-.8*r);x.lineTo(.4*r,-.3*r);x.lineTo(-.2*r,.1*r);x.fill();}
      x.restore();});
    // madenci ve makara
    x.fillStyle='#39424d';O.kutu(x,440,72,120,30,6);x.fill();x.fillStyle='#3d6fb5';O.kutu(x,478,40,44,42,9);x.fill();x.fillStyle='#f0c9a0';x.beginPath();x.arc(500,28,16,0,7);x.fill();x.fillStyle='#ffb41f';x.beginPath();x.arc(500,23,18,3.14,6.29);x.fill();x.fillRect(478,21,44,5);x.fillStyle='#fff7cf';x.beginPath();x.arc(500,13,5,0,7);x.fill();x.fillStyle='#e9e4da';x.beginPath();x.arc(500,38,11,0,3.14);x.fill();
    x.fillStyle='#93a7b8';x.beginPath();x.arc(500,92,14,0,7);x.fill();x.fillStyle='#5b6874';x.beginPath();x.arc(500,92,6,0,7);x.fill();
    var X=O0[0]+Math.sin(aci)*uz,Y=O0[1]+Math.cos(aci)*uz;x.strokeStyle='#e0d6c0';x.lineWidth=4;x.beginPath();x.moveTo(O0[0],O0[1]);x.lineTo(X,Y);x.stroke();
    x.save();x.translate(X,Y);x.rotate(-aci);x.strokeStyle='#dfe7ee';x.lineWidth=6;x.lineCap='round';var k=tut?6:13;x.beginPath();x.moveTo(0,-4);x.lineTo(-k,6);x.lineTo(-k+5,19);x.moveTo(0,-4);x.lineTo(k,6);x.lineTo(k-5,19);x.stroke();x.restore();
    P.ciz(x,d);if(yz){yz.t-=d;if(yz.t<=0)yz=null;else{x.globalAlpha=Math.min(1,yz.t*2);x.font='bold 46px sans-serif';x.textAlign='center';x.lineWidth=8;x.strokeStyle='#0a1016';x.strokeText(yz.s,yz.x,yz.y+yz.t*30);x.fillStyle='#ffd24a';x.fillText(yz.s,yz.x,yz.y+yz.t*30);x.globalAlpha=1;}}
    yaz();
  });
}});
