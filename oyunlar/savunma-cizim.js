/* Kule Savunma çizimleri: kuleler, düşmanlar, sekiz dünyanın zemini ve bölüm haritası. Resim dosyası yoktur. */
(function(){
var O=window.O,M=Math,V=O.sav,B=V.B,KW=V.KW,KH=V.KH,K=V.K;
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
function canavar(x,t,f,buz,dn){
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
  }else if(t>4)canavar2(x,t,a,b,k,r,bacak,goz,buz,dn);
  else{
    x.fillStyle=r('#6a4a8c');[-1,1].forEach(function(s){var h=a*13;cokgen(x,[[s*6,-30],[s*20,-38-h],[s*34,-30-h*1.2],[s*27,-24-h*.6],[s*20,-27-h*.2],[s*14,-19]]);x.fill();x.stroke();});
    x.fillStyle=r('#7d5aa5');cokgen(x,[[-9,-36],[-9,-48],[-1,-39]]);x.fill();x.stroke();cokgen(x,[[9,-36],[9,-48],[1,-39]]);x.fill();x.stroke();x.beginPath();x.ellipse(0,-29,11.500,12,0,0,7);x.fill();x.stroke();goz(-3,-31,3.4);goz(5,-31,3.4);x.fillStyle='#fff';cokgen(x,[[-3,-23],[-1.5,-18],[0,-23]]);x.fill();cokgen(x,[[3,-23],[4.5,-18],[6,-23]]);x.fill();
  }
}
function canavar2(x,t,a,b,k,r,bacak,goz,buz,dn){
  var i,g;
  if(t===5){ // şaman
    x.translate(0,-M.abs(b)*1.5);x.fillStyle=r('#5a3a78');cokgen(x,[[-13,0],[-10,-26],[10,-26],[14,0],[7,-3],[0,1],[-7,-3]]);x.fill();x.stroke();x.fillStyle='#e0b040';x.fillRect(-11,-12,22,4);x.fillStyle='rgba(0,0,0,.2)';cokgen(x,[[-13,0],[-10,-26],[-3,-26],[-5,0]]);x.fill();
    x.lineWidth=7;x.beginPath();x.moveTo(8,-20);x.lineTo(17,-18+a*2);x.stroke();x.strokeStyle=r('#6fae3c');x.lineWidth=4;x.stroke();x.strokeStyle=k;
    x.lineWidth=6;x.beginPath();x.moveTo(18,2);x.lineTo(18,-42);x.stroke();x.strokeStyle='#8a5a33';x.lineWidth=3;x.stroke();x.strokeStyle=k;x.lineWidth=2;g=x.createRadialGradient(17,-47,1,18,-45,8);g.addColorStop(0,'#f4ffd0');g.addColorStop(.5,'#8fe05a');g.addColorStop(1,'#2f8a3a');x.fillStyle=g;x.beginPath();x.arc(18,-45,7.5,0,7);x.fill();x.stroke();
    x.lineWidth=2.5;x.fillStyle=r('#e8dcc4');x.beginPath();x.moveTo(-10,-42);x.quadraticCurveTo(1,-50,12,-42);x.lineTo(9,-26);x.quadraticCurveTo(1,-20,-7,-26);x.closePath();x.fill();x.stroke();
    x.fillStyle=k;x.beginPath();x.ellipse(-2,-36,3.4,4,0,0,7);x.ellipse(6,-36,3.4,4,0,0,7);x.fill();x.fillStyle='#8fe05a';x.beginPath();x.arc(-1.500,-36,1.5,0,7);x.arc(6.5,-36,1.5,0,7);x.fill();x.strokeStyle='#c9383a';x.lineWidth=2.5;x.beginPath();x.moveTo(-6,-29);x.lineTo(8,-29);x.moveTo(1,-45);x.lineTo(1,-40);x.stroke();x.strokeStyle=k;
    ['#e8503f','#ffb41f','#3d9be0'].forEach(function(c,i){x.save();x.translate(-5+i*6,-44);x.rotate(-.5+i*.4);x.fillStyle=c;x.lineWidth=1.8;x.beginPath();x.ellipse(0,-8,3.5,9,0,0,7);x.fill();x.stroke();x.restore();});
  }else if(t===6){ // muhafız
    x.translate(0,-M.abs(b)*1.5);bacak(-5,a,6.5,12,'#3a4a78');bacak(6,-a,6.5,12,'#4a5c90');x.lineWidth=2.5;
    x.fillStyle='#2b3a6b';cokgen(x,[[-9,-29],[-19,-6+a*2],[-7,-9]]);x.fill();x.stroke();x.fillStyle=r('#6a7fc0');O.kutu(x,-11,-30,23,21,7);x.fill();x.stroke();x.fillStyle='#ffd24a';x.fillRect(-10,-15,21,4);
    x.fillStyle=r('#8fa2dc');x.beginPath();x.arc(1,-38,12,0,7);x.fill();x.stroke();x.fillStyle=k;O.kutu(x,0,-42,13,5,2);x.fill();x.fillRect(5,-40,4,10);x.fillStyle='#7fe3ff';x.fillRect(2,-41,3,3);x.fillRect(8,-41,3,3);x.fillStyle='#7fe3ff';cokgen(x,[[0,-49],[-4,-58],[3,-55],[6,-61],[8,-49]]);x.fill();x.stroke();
    x.fillStyle=r('#3d62c4');x.beginPath();x.moveTo(7,-30);x.lineTo(25,-30);x.quadraticCurveTo(27,-12,16,-3);x.quadraticCurveTo(5,-12,7,-30);x.fill();x.stroke();x.fillStyle='#bff2ff';cokgen(x,[[16,-26],[21,-18],[16,-9],[11,-18]]);x.fill();x.lineWidth=1.5;x.stroke();
  }else if(t>6&&t<9){ // balçık
    if(t===8)x.scale(.62,.62);var w=23+a*3,h=32-a*4;g=x.createRadialGradient(-6,-h*.75,3,0,-h*.5,w*1.2);g.addColorStop(0,buz?'#e0fbff':'#c9f7a0');g.addColorStop(.5,buz?'#8fdce8':'#5fc45a');g.addColorStop(1,buz?'#3f9fb5':'#1f7a4a');x.fillStyle=g;x.lineWidth=3;
    x.beginPath();x.moveTo(-w,0);x.bezierCurveTo(-w-3,-h*.8,-w*.6,-h*1.15,0,-h*1.12);x.bezierCurveTo(w*.6,-h*1.15,w+3,-h*.8,w,0);x.quadraticCurveTo(w*.6,4,w*.3,0);x.quadraticCurveTo(0,5,-w*.3,0);x.quadraticCurveTo(-w*.6,4,-w,0);x.fill();x.stroke();
    x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(-w*.42,-h*.82,6,3.5,-.6,0,7);x.fill();x.fillStyle='rgba(20,70,40,.35)';[[-9,-8,3],[12,-7,2.4],[-2,-5,2]].forEach(function(q){x.beginPath();x.arc(q[0],q[1],q[2],0,7);x.fill();});
    goz(0,-h*.58,5);goz(12,-h*.58,5);x.fillStyle='#143a24';x.beginPath();x.ellipse(7,-h*.3,7,3.5,0,0,7);x.fill();
  }else if(t===9){ // golem
    var C=[['#8c8172','#b5a994','#7fe05a'],['#c79b5c','#e6c48a','#ffd24a'],['#5f8f8c','#8fc0b8','#7fe3ff'],['#8fb6d0','#d0e8f5','#4ac4ff'],['#4f5a4a','#77866c','#c05fd0'],['#8d8478','#b8ad9c','#ff8a3c'],['#5d4a86','#8f78c0','#ff7af0'],['#3b2f30','#5f4a48','#ff6a20']][dn||0];
    x.translate(0,-M.abs(b)*2.5);x.lineWidth=3;
    function tasl(p,c){x.fillStyle=r(c);cokgen(x,p);x.fill();x.stroke();}
    tasl([[-24,0],[-26,-18],[-12,-24],[-4,-14],[-5,0]].map(function(q){return[q[0]+a*5,q[1]];}),C[0]);tasl([[6,0],[5,-16],[16,-24],[27,-16],[26,0]].map(function(q){return[q[0]-a*5,q[1]];}),C[0]);
    tasl([[-38,-50],[-48,-36+a*4],[-44,-14+a*5],[-30,-12+a*5],[-26,-34]],C[0]);tasl([[-34,-46],[-30,-74],[-8,-84],[16,-82],[34,-66],[34,-38],[18,-18],[-16,-18]],C[0]);
    x.fillStyle=C[1];cokgen(x,[[-28,-66],[-8,-80],[12,-78],[4,-62],[-18,-54]]);x.globalAlpha=.55;x.fill();x.globalAlpha=1;
    x.strokeStyle=C[2];x.lineWidth=3.5;x.beginPath();x.moveTo(-18,-44);x.lineTo(-6,-38);x.lineTo(-2,-26);x.moveTo(-6,-38);x.lineTo(6,-46);x.lineTo(20,-40);x.stroke();x.strokeStyle=k;x.lineWidth=3;
    tasl([[2,-78],[0,-98],[14,-106],[32,-98],[34,-82],[20,-72]],C[1]);x.fillStyle=C[2];cokgen(x,[[10,-90],[18,-87],[10,-85]]);x.fill();cokgen(x,[[22,-87],[31,-90],[30,-85]]);x.fill();x.lineWidth=2.5;x.beginPath();x.moveTo(8,-95);x.lineTo(19,-90);x.lineTo(32,-95);x.stroke();x.fillStyle=k;x.fillRect(13,-80,14,3.5);
    x.lineWidth=3;tasl([[24,-64],[40,-60],[50,-42-a*5],[52,-20-a*6],[38,-12-a*6],[30,-26]],C[1]);x.beginPath();x.moveTo(36,-22-a*6);x.lineTo(50,-24-a*6);x.stroke();
  }else{ // ejderha
    var R0=r('#b8342c'),R1=r('#e0574a');x.lineWidth=3;
    function kanat(y,c,s){x.fillStyle=c;cokgen(x,[[-6*s,y],[-22,y-34-a*24],[-52,y-40-a*34],[-44,y-22-a*20],[-58,y-12-a*18],[-40,y-6-a*8],[-34,y+6],[-16,y+3]]);x.fill();x.stroke();x.lineWidth=2;x.beginPath();x.moveTo(-22,y-34-a*24);x.lineTo(-44,y-22-a*20);x.moveTo(-22,y-34-a*24);x.lineTo(-40,y-6-a*8);x.stroke();x.lineWidth=3;}
    x.save();x.translate(14,-4);kanat(-38,'#7a1f24',1);x.restore();
    x.fillStyle=R0;x.beginPath();x.moveTo(-18,-36);x.bezierCurveTo(-44,-34,-56,-16+a*5,-76,-24+a*9);x.bezierCurveTo(-58,-6+a*4,-40,-10,-16,-16);x.fill();x.stroke();x.fillStyle='#ffb41f';cokgen(x,[[-74,-32+a*9],[-88,-24+a*9],[-74,-16+a*9]]);x.fill();x.stroke();
    x.fillStyle=R0;x.beginPath();x.ellipse(0,-28,27,17,-.1,0,7);x.fill();x.stroke();x.fillStyle='#f2c98a';x.beginPath();x.ellipse(4,-20,18,8,-.1,0,7);x.fill();x.strokeStyle='rgba(90,40,20,.5)';x.lineWidth=1.5;for(i=-2;i<4;i++){x.beginPath();x.moveTo(i*6,-27);x.lineTo(i*6+2,-13);x.stroke();}x.strokeStyle=k;x.lineWidth=3;
    x.fillStyle=R0;[[-10,-12],[12,-12]].forEach(function(q){x.beginPath();x.ellipse(q[0],q[1]+a*1.5,6,7,0,0,7);x.fill();x.stroke();x.fillStyle='#f4ead6';x.lineWidth=1.5;cokgen(x,[[q[0]+2,q[1]+5],[q[0]+9,q[1]+10],[q[0]+1,q[1]+9]]);x.fill();x.stroke();x.fillStyle=R0;x.lineWidth=3;});
    x.beginPath();x.moveTo(14,-40);x.quadraticCurveTo(30,-44,32,-62);x.lineTo(48,-56);x.quadraticCurveTo(44,-30,22,-18);x.closePath();x.fill();x.stroke();
    x.fillStyle=R1;cokgen(x,[[28,-72],[44,-78],[60,-68],[76,-62],[74,-54],[54,-52],[34,-54]]);x.fill();x.stroke();x.fillStyle='#3b1010';cokgen(x,[[56,-56],[74,-56],[70,-48],[54,-49]]);x.fill();x.stroke();x.fillStyle='#fff';cokgen(x,[[60,-57],[63,-51],[66,-57]]);x.fill();cokgen(x,[[68,-57],[70,-52],[73,-57]]);x.fill();
    x.fillStyle='#f4ead6';cokgen(x,[[34,-74],[18,-90],[42,-78]]);x.fill();x.stroke();x.fillStyle=k;x.beginPath();x.arc(71,-61,1.8,0,7);x.fill();goz(50,-67,4);
    kanat(-38,'#8f2a2c',1);x.fillStyle='#ffb41f';x.lineWidth=2;[[-12,-44],[0,-46],[11,-45]].forEach(function(q){cokgen(x,[[q[0]-5,q[1]+3],[q[0],q[1]-8],[q[0]+5,q[1]+3]]);x.fill();x.stroke();});
  }
}
var ESKI=govde;
govde=function(x,t,s,d){
  var i,g,u=ust(t,s);
  if(t===9){
    x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(6,14,30,12,0,0,7);x.fill();x.strokeStyle='#1d232b';x.lineWidth=2.5;g=x.createLinearGradient(-24,0,24,0);g.addColorStop(0,'#8d8a86');g.addColorStop(1,'#4f4d4c');x.fillStyle=g;cokgen(x,[[-27,14],[-25,-8],[-12,-24-s*2],[6,-27-s*2],[22,-12],[27,14]]);x.fill();x.stroke();
    x.fillStyle='rgba(255,255,255,.2)';cokgen(x,[[-20,-6],[-10,-20-s*2],[2,-22-s*2],[-8,-8]]);x.fill();x.fillStyle='#17100c';x.beginPath();x.moveTo(-12,14);x.lineTo(-12,-2);x.quadraticCurveTo(0,-13,12,-2);x.lineTo(12,14);x.fill();x.strokeStyle='#1d232b';x.lineWidth=7;x.beginPath();x.moveTo(-12,14);x.lineTo(-12,-3);x.lineTo(12,-3);x.lineTo(12,14);x.stroke();x.strokeStyle=s>2?'#e0a83a':'#8a5a33';x.lineWidth=4;x.stroke();
    x.strokeStyle='#1d232b';x.lineWidth=1.8;for(i=0;i<3+s*2;i++){x.fillStyle=i%3?'#ffc83a':'#ffe27a';x.beginPath();x.ellipse(-14+i*5.2%30,15-(i%3)*4,5.5,4,0,0,7);x.fill();x.stroke();}
    x.fillStyle='#39424d';O.kutu(x,10,2,17,11,2);x.fill();x.stroke();x.fillStyle='#ffc83a';x.beginPath();x.ellipse(18.5,2,8,4,0,0,7);x.fill();x.stroke();x.fillStyle='#1d232b';x.beginPath();x.arc(14,15,3,0,7);x.arc(23,15,3,0,7);x.fill();
  }else{
    x.save();ESKI(x,t,s);x.restore();x.save();x.translate(0,-u);x.strokeStyle='#1d232b';x.lineWidth=2.5;
    if(t===5){x.fillStyle='#2b343d';x.beginPath();x.arc(0,-9,14,-.35,3.5);x.closePath();x.fill();x.stroke();x.fillStyle='#8bdc3a';x.beginPath();x.ellipse(0,-14,13.5,5,0,0,7);x.fill();x.stroke();x.fillStyle='#d8ff8a';[[-5,-15,3],[4,-17,4],[0,-22,2.5],[8,-13,2]].forEach(function(q){x.beginPath();x.arc(q[0],q[1],q[2],0,7);x.fill();x.lineWidth=1.3;x.stroke();});x.lineWidth=2.5;}
    if(t===6){x.fillStyle='#7a2b1c';x.beginPath();x.ellipse(0,-4,14,8,0,0,7);x.fill();x.stroke();x.fillStyle='#ff9a3c';x.beginPath();x.ellipse(0,-5,8,4,0,0,7);x.fill();}
    if(t===7){x.lineWidth=6;x.beginPath();x.moveTo(0,0);x.lineTo(0,-42);x.stroke();x.strokeStyle='#8a5a33';x.lineWidth=3;x.stroke();x.fillStyle='#ffd24a';x.strokeStyle='#1d232b';x.lineWidth=2;x.beginPath();x.arc(0,-44,4,0,7);x.fill();x.stroke();}
    if(t===8){x.fillStyle='#6b5a2a';cokgen(x,[[-8,0],[-4,-10],[4,-10],[8,0]]);x.fill();x.stroke();x.lineWidth=6;x.beginPath();x.arc(0,-22,12,0,7);x.stroke();x.strokeStyle='#ffc83a';x.lineWidth=3;x.stroke();g=x.createRadialGradient(-2,-24,1,0,-22,9);g.addColorStop(0,'#fff');g.addColorStop(.5,'#ffe066');g.addColorStop(1,'#f08a1e');x.fillStyle=g;x.strokeStyle='#1d232b';x.lineWidth=2;cokgen(x,[[0,-32],[7,-22],[0,-12],[-7,-22]]);x.fill();x.stroke();}
    x.restore();
  }
  if(s>3){x.fillStyle=d?'#e8503f':'#3d9be0';x.strokeStyle='#1d232b';x.lineWidth=2;cokgen(x,[[0,-6],[7,1],[0,10],[-7,1]]);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.6)';cokgen(x,[[0,-4],[-5,1],[0,1]]);x.fill();}
};
var ESKIS=silah;
silah=function(x,t,s){
  if(t!==6){ESKIS(x,t,s);return;}x.strokeStyle='#1d232b';x.lineWidth=2.5;var g=x.createLinearGradient(0,-9,0,9);g.addColorStop(0,'#e0a05a');g.addColorStop(.4,'#b06a2c');g.addColorStop(1,'#5a2f12');x.fillStyle=g;O.kutu(x,-13,-9,24,18,7);x.fill();x.stroke();cokgen(x,[[10,-6],[30,-9-s],[30,9+s],[10,6]]);x.fill();x.stroke();x.fillStyle='#e8503f';x.fillRect(-4,-9,5,18);x.fillStyle='#2a1208';x.beginPath();x.ellipse(30,0,3.5,8+s,0,0,7);x.fill();x.stroke();
};
/* Dünyaların görünüşü: zemin, yol, engel rengi, süs */
var TEMA=[
  {z:['#62a64f','#589b46'],y:['#8f7145','#d3b27c'],e:['#3f6f34','#2f7fb8','#6fc0ea'],d:'agac',h:'yaprak'},
  {z:['#e2c081','#dab676'],y:['#a67c48','#f2e0b4'],e:['#b58d52','#3f9f9a','#8fe0cf'],d:'kaktus',h:'kum'},
  {z:['#ecd9a4','#e4cf98'],y:['#b08a58','#fff0cc'],e:['#c9b27a','#2a9fd0','#8be4f2'],d:'palmiye',h:'kum'},
  {z:['#e8f1f7','#dce8f0'],y:['#8c9aa8','#bccad5'],e:['#b6c8d6','#8cc8e6','#e2f6ff'],d:'cam',h:'kar'},
  {z:['#31534a','#2c4b43'],y:['#2c2a3c','#6e6580'],e:['#1f342e','#4b7a3a','#8fc05a'],d:'mantar',h:'bocek'},
  {z:['#9aa07a','#919770'],y:['#6b6355','#c9bfa6'],e:['#6f7358','#4a4438','#7d7566'],d:'sutun',h:'yaprak'},
  {z:['#4a4270','#433b67'],y:['#262040','#8a7fb5'],e:['#2a2348','#6a3fc0','#e08af5'],d:'kristal',h:'isilti'},
  {z:['#50444a','#484044'],y:['#2a1d1c','#947064'],e:['#241818','#e0481e','#ffc04a'],d:'lav',h:'kor'}];
function karisik(i,n,no){var v=M.sin(i*12.9898+n*78.233+no*3.7)*43758.5453;return v-M.floor(v);}
function sus(x,T,v){ // bir süs: taş ya da dünyaya özgü bitki
  x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(4,12,17,6,0,0,7);x.fill();x.strokeStyle='#1d232b';x.lineWidth=2;
  if(v<.3){x.fillStyle=T.d==='lav'?'#6b5c5e':T.d==='kristal'?'#6f6596':'#98a2ab';cokgen(x,[[-14,12],[-11,0],[-2,-5],[9,-1],[14,12]]);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.3)';cokgen(x,[[-9,2],[-2,-3],[2,3],[-5,6]]);x.fill();}
  else if(T.d==='agac'){x.fillStyle='#7a5230';x.fillRect(-3,0,6,13);x.strokeRect(-3,0,6,13);(v>.8?[['#c9722c',0,-8,16],['#e0913a',-4,-13,10],['#f2b65a',-6,-16,5]]:[['#2f7a35',0,-8,16],['#46994a',-4,-13,10],['#69b95f',-6,-16,5]]).forEach(function(q,n){x.fillStyle=q[0];x.beginPath();x.arc(q[1],q[2],q[3],0,7);x.fill();if(!n)x.stroke();});}
  else if(T.d==='kaktus'){x.lineWidth=12;x.beginPath();x.moveTo(0,11);x.lineTo(0,-18);x.moveTo(0,-2);x.lineTo(-12,-2);x.lineTo(-12,-11);x.moveTo(0,-6);x.lineTo(12,-6);x.lineTo(12,-15);x.stroke();x.lineWidth=8;x.strokeStyle='#4f9a4d';x.stroke();x.lineWidth=2;x.strokeStyle='#8fcf7f';x.beginPath();x.moveTo(-1,9);x.lineTo(-1,-17);x.stroke();if(v>.7){x.fillStyle='#ff7aa8';x.beginPath();x.arc(0,-23,4,0,7);x.fill();}}
  else if(T.d==='palmiye'){x.lineWidth=8;x.beginPath();x.moveTo(0,12);x.quadraticCurveTo(-3,-6,5,-20);x.stroke();x.strokeStyle='#a8763f';x.lineWidth=5;x.stroke();x.strokeStyle='#1d232b';x.lineWidth=1.8;[[-20,-14],[-14,-30],[6,-38],[24,-28],[26,-12]].forEach(function(q){x.fillStyle=q[0]<0?'#3f9a4d':'#57b85c';x.beginPath();x.moveTo(5,-20);x.quadraticCurveTo((5+q[0])/2-2,(-20+q[1])/2-9,q[0],q[1]);x.quadraticCurveTo((5+q[0])/2,(-20+q[1])/2+3,5,-20);x.fill();x.stroke();});x.fillStyle='#7a4a26';x.beginPath();x.arc(3,-17,3.4,0,7);x.arc(9,-17,3.4,0,7);x.fill();}
  else if(T.d==='cam'){x.fillStyle='#6b4a30';x.fillRect(-3,4,6,9);x.strokeRect(-3,4,6,9);[[18,6],[14,-6],[10,-17]].forEach(function(q){x.fillStyle='#2f6b5a';cokgen(x,[[-q[0],q[1]],[0,q[1]-18],[q[0],q[1]]]);x.fill();x.stroke();x.fillStyle='#fff';cokgen(x,[[-q[0]*.5,q[1]-9],[0,q[1]-18],[q[0]*.5,q[1]-9],[0,q[1]-6]]);x.fill();});}
  else if(T.d==='mantar'){x.fillStyle='#e8dcc4';O.kutu(x,-5,-4,10,17,4);x.fill();x.stroke();x.fillStyle=v>.7?'#58d0c0':'#c05fd0';x.beginPath();x.ellipse(0,-5,17,12,0,M.PI,0);x.closePath();x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.75)';[[-8,-9,3],[2,-12,3.5],[9,-8,2.4]].forEach(function(q){x.beginPath();x.arc(q[0],q[1],q[2],0,7);x.fill();});}
  else if(T.d==='sutun'){var h=v>.65?30:17,g=x.createLinearGradient(-9,0,9,0);g.addColorStop(0,'#efe6d2');g.addColorStop(1,'#9b907a');x.fillStyle=g;x.fillRect(-8,12-h,16,h);x.strokeRect(-8,12-h,16,h);x.strokeStyle='rgba(60,50,40,.4)';x.lineWidth=1.5;x.beginPath();[-4,0,4].forEach(function(X){x.moveTo(X,12-h);x.lineTo(X,11);});x.stroke();x.strokeStyle='#1d232b';x.lineWidth=2;x.fillStyle='#d8ccb2';x.fillRect(-12,8,24,6);x.strokeRect(-12,8,24,6);if(h>20){x.fillRect(-12,8-h,24,6);x.strokeRect(-12,8-h,24,6);}else{x.fillStyle='#efe6d2';cokgen(x,[[-8,-5],[-3,-10],[2,-6],[8,-8],[8,-3],[-8,-3]]);x.fill();x.stroke();}}
  else if(T.d==='kristal'){[[-8,8,14,'#7a5cf0'],[7,10,12,'#e06af0'],[0,6,26,'#5fd0f5']].forEach(function(q){x.fillStyle=q[3];cokgen(x,[[q[0]-6,q[1]+4],[q[0]-5,q[1]-q[2]*.6],[q[0],q[1]-q[2]],[q[0]+6,q[1]-q[2]*.55],[q[0]+5,q[1]+4]]);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.5)';cokgen(x,[[q[0]-3,q[1]],[q[0]-3,q[1]-q[2]*.55],[q[0],q[1]-q[2]*.9],[q[0],q[1]]]);x.fill();});}
  else{x.lineWidth=7;x.beginPath();x.moveTo(0,12);x.lineTo(0,-8);x.lineTo(-10,-18);x.moveTo(0,-4);x.lineTo(10,-14);x.moveTo(0,-8);x.lineTo(3,-22);x.stroke();x.strokeStyle='#5c4038';x.lineWidth=3.5;x.stroke();x.fillStyle='#ff8a3c';[[-10,-18],[3,-22],[10,-14]].forEach(function(q){x.beginPath();x.arc(q[0],q[1],2,0,7);x.fill();});}
}
function zemin(x,b){
  var T=TEMA[b.dunya],no=b.no,W=KW*B,H=KH*B,i,c,r,k,g,h=function(i,n){return karisik(i,n,no);};
  for(i=0;i<KW*KH;i++){c=i%KW;r=M.floor(i/KW);x.fillStyle=T.z[(c+r)%2];x.fillRect(c*B,r*B,B,B);}
  for(i=0;i<240;i++){x.fillStyle=i%2?'rgba(255,255,255,.09)':'rgba(0,0,0,.07)';x.beginPath();x.ellipse(h(i,1)*W,h(i,2)*H,3+h(i,3)*9,2+h(i,4)*3,0,0,7);x.fill();}
  if(T.d==='agac'||T.d==='sutun')for(i=0;i<46;i++){x.fillStyle=['#fff','#ffe27a','#ff9ab0'][i%3];x.beginPath();x.arc(h(i,31)*W,h(i,32)*H,1.8,0,7);x.fill();}
  // Göl, çukur ya da lav
  if(b.engel.length){x.lineJoin='round';[[T.e[0],66,2],['rgba(0,0,0,.35)',56,0],[T.e[1],52,3],[T.e[2],30,4]].forEach(function(q,n){x.fillStyle=x.strokeStyle=q[0];x.globalAlpha=n===3?.35:1;b.engel.forEach(function(e,i){var X=(e[0]+.5)*B,Y=(e[1]+.5)*B+q[2],w=q[1];O.kutu(x,X-w/2,Y-w/2,w,w,w*.36);x.fill();b.engel.forEach(function(f,j){if(j>i&&M.abs(e[0]-f[0])+M.abs(e[1]-f[1])===1){x.lineWidth=w*.8;x.beginPath();x.moveTo(X,Y);x.lineTo((f[0]+.5)*B,(f[1]+.5)*B+q[2]);x.stroke();}});});x.globalAlpha=1;});
    b.engel.forEach(function(e,i){x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2;for(var j=0;j<2;j++){var X=(e[0]+.25+h(i,j+40)*.35)*B,Y=(e[1]+.35+j*.3)*B;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+5,Y-4,X+10,Y);x.quadraticCurveTo(X+15,Y+4,X+20,Y);x.stroke();}});}
  // Yollar
  x.lineJoin=x.lineCap='round';[['rgba(0,0,0,.25)',64,5],[T.y[0],62,0],[T.y[1],51,0]].forEach(function(q){x.strokeStyle=q[0];x.lineWidth=q[1];b.yol.forEach(function(Y){x.beginPath();Y.forEach(function(p,i){x[i?'lineTo':'moveTo']((p[0]+.5)*B,(p[1]+.5)*B+q[2]);});x.stroke();});});
  x.strokeStyle='rgba(0,0,0,.09)';x.lineWidth=3;b.yol.forEach(function(Y){[-11,11].forEach(function(o){x.beginPath();Y.forEach(function(p,i){x[i?'lineTo':'moveTo']((p[0]+.5)*B+o,(p[1]+.5)*B+o);});x.stroke();});});
  for(k in b.dolu){c=+k.split(',')[0];r=+k.split(',')[1];if(b.dolu[k]===1)for(i=0;i<4;i++){x.fillStyle=i%2?'rgba(0,0,0,.1)':'rgba(255,255,255,.16)';x.beginPath();x.ellipse(c*B+12+h(c*9+r,i)*36,r*B+12+h(r*13+c,i+4)*36,3+i,2+i*.5,0,0,7);x.fill();}}
  // Tepeler: kuleye menzil kazandıran yükseltiler
  b.tepe.forEach(function(q){var X=q[0]*B,Y=q[1]*B;x.fillStyle='rgba(0,0,0,.25)';O.kutu(x,X+3,Y+9,58,52,12);x.fill();x.fillStyle=T.e[0];O.kutu(x,X+2,Y+4,56,53,12);x.fill();x.strokeStyle='#1d232b';x.lineWidth=2;x.stroke();x.fillStyle=T.z[0];O.kutu(x,X+2,Y,56,47,12);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.22)';O.kutu(x,X+5,Y+3,50,41,10);x.fill();x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=3;x.beginPath();x.moveTo(X+21,Y+27);x.lineTo(X+30,Y+18);x.lineTo(X+39,Y+27);x.moveTo(X+21,Y+34);x.lineTo(X+30,Y+25);x.lineTo(X+39,Y+34);x.stroke();});
  for(i=0;i<KW*KH;i++){c=i%KW;r=M.floor(i/KW);if(b.dolu[k=c+','+r]||b.tep[k]||h(i,9)>.24)continue;var s=.75+h(i,6)*.35;x.save();x.translate(c*B+30+(h(i,7)-.5)*16,r*B+34);x.scale(s,s);sus(x,T,h(i,5));x.restore();}
  g=x.createRadialGradient(W/2,H/2,200,W/2,H/2,620);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.3)');x.fillStyle=g;x.fillRect(0,0,W,H);
}
// Hava: kar, yaprak, kor... konum zamandan hesaplanır, bellek tutmaz
function hava(x,d,t){
  var h=TEMA[d].h,n=h==='kar'?34:16,W=960,H=540,i,X,Y,u;
  for(i=0;i<n;i++){
    var a=karisik(i,1,d),b=karisik(i,2,d),v=karisik(i,3,d);
    if(h==='kar'){X=(a*W+t*14+M.sin(t+i)*12)%W;Y=(b*H+t*(26+v*24))%H;x.fillStyle='#fff';x.globalAlpha=.8;u=1.5+v*2;x.fillRect(X,Y,u,u);}
    else if(h==='yaprak'){X=(a*W+t*(22+v*16))%W;Y=(b*H+t*14+M.sin(t*1.5+i)*14)%H;x.globalAlpha=.6;x.fillStyle=i%3?'#8fc95a':'#e0a84a';x.beginPath();x.ellipse(X,Y,5,2.2,t*1.5+i,0,7);x.fill();}
    else if(h==='kum'){X=(a*W+t*(60+v*50))%W;Y=b*H;x.globalAlpha=.22;x.fillStyle='#fff';x.fillRect(X,Y,22+v*20,1.5);}
    else if(h==='kor'){X=a*W+M.sin(t+i)*14;Y=H-(b*H+t*(24+v*30))%H;x.globalAlpha=.75;x.fillStyle=i%2?'#ff8a3c':'#ffd24a';x.fillRect(X,Y,2.5,2.5);}
    else{X=a*W+M.sin(t*.6+i)*26;Y=b*H+M.cos(t*.5+i*2)*18;u=.5+.5*M.sin(t*2.2+i*1.7);x.globalAlpha=u*.8;x.fillStyle=h==='bocek'?'#d8ff8a':'#f0c8ff';x.beginPath();x.arc(X,Y,2.4,0,7);x.fill();x.globalAlpha=u*.2;x.beginPath();x.arc(X,Y,7,0,7);x.fill();}
  }
  x.globalAlpha=1;
}
/* Dünya haritası: 15 bölüm kıvrılan bir yol üstünde */
function dugum(i){var s=M.floor(i/5),k=s%2?4-i%5:i%5;return{x:125+k*178+(s===1?0:M.sin(i*2.1)*12),y:165+s*135+M.sin(i*1.7+1)*16};}
function dunyaZemin(x,d){
  var T=TEMA[d],W=960,H=540,i,g,h=function(i,n){return karisik(i,n,d+50);};
  g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,T.z[0]);g.addColorStop(1,T.z[1]);x.fillStyle=g;x.fillRect(0,0,W,H);
  for(i=0;i<26;i++){x.fillStyle=i%2?'rgba(255,255,255,.07)':'rgba(0,0,0,.06)';x.beginPath();x.ellipse(h(i,1)*W,h(i,2)*H,60+h(i,3)*110,24+h(i,4)*40,0,0,7);x.fill();}
  // göl
  [[.86,.36,70,30],[.1,.68,62,26]].forEach(function(q,n){if(n&&d%2)return;x.fillStyle=T.e[0];x.beginPath();x.ellipse(q[0]*W,q[1]*H,q[2]+7,q[3]+6,0,0,7);x.fill();x.fillStyle=T.e[1];x.beginPath();x.ellipse(q[0]*W,q[1]*H+2,q[2],q[3],0,0,7);x.fill();x.fillStyle=T.e[2];x.globalAlpha=.4;x.beginPath();x.ellipse(q[0]*W-8,q[1]*H-4,q[2]*.6,q[3]*.5,0,0,7);x.fill();x.globalAlpha=1;});
  function yol(){x.beginPath();var p=dugum(0);x.moveTo(-30,p.y+20);for(var i=0;i<15;i++){var q=dugum(i),o=i?dugum(i-1):{x:-30,y:p.y+20};if(i%5===0&&i){var yn=M.floor(i/5)%2?1:-1;x.bezierCurveTo(o.x+yn*110,o.y+10,q.x+yn*110,q.y-10,q.x,q.y);}else x.quadraticCurveTo((o.x+q.x)/2,(o.y+q.y)/2+(i%2?16:-16),q.x,q.y);}}
  x.lineCap=x.lineJoin='round';x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=32;x.save();x.translate(0,5);yol();x.stroke();x.restore();x.strokeStyle=T.y[0];x.lineWidth=30;yol();x.stroke();x.strokeStyle=T.y[1];x.lineWidth=21;yol();x.stroke();
  x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=3;if(x.setLineDash){x.setLineDash([10,12]);yol();x.stroke();x.setLineDash([]);}
  for(i=0;i<70;i++){var X=h(i,11)*W,Y=112+h(i,12)*(H-126),ok=true;for(var j=0;j<15;j++){var q=dugum(j),o=dugum(M.min(14,j+1)),mx=(q.x+o.x)/2,my=(q.y+o.y)/2;if(M.hypot(q.x-X,q.y-Y)<64||M.hypot(mx-X,my-Y)<46)ok=false;}if(!ok||X<20||X>W-20)continue;x.save();x.translate(X,Y);var s=.85+h(i,13)*.5;x.scale(s,s);sus(x,T,h(i,14));x.restore();}
  g=x.createLinearGradient(0,0,0,90);g.addColorStop(0,'rgba(10,16,22,.75)');g.addColorStop(1,'rgba(10,16,22,0)');x.fillStyle=g;x.fillRect(0,0,W,90);
  g=x.createRadialGradient(W/2,H/2,260,W/2,H/2,640);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.4)');x.fillStyle=g;x.fillRect(0,0,W,H);
}
function yildiz(x,X,Y,r,dolu){x.fillStyle=dolu?'#ffd24a':'rgba(10,16,22,.55)';x.strokeStyle='#1d232b';x.lineWidth=r*.22;x.beginPath();for(var i=0;i<10;i++){var a=-1.571+i*.6283,q=i%2?r*.45:r;x[i?'lineTo':'moveTo'](X+M.cos(a)*q,Y+M.sin(a)*q);}x.closePath();x.stroke();x.fill();}
// Panel simgeleri
function kuleSimge(i,s,d,en){var c=document.createElement('canvas'),y=c.getContext('2d'),b=en||110,o=b/110;c.width=c.height=b;y.setTransform(1.5*o,0,0,1.5*o,55*o,(i===7?90:i===9?68:80)*o);y.lineJoin=y.lineCap='round';y.save();govde(y,i,s||1,d||0);y.restore();if(i===7)bayrak(y,0,s||1,d);if(i===0||i===1||i===4||i===6){y.translate(0,-ust(i,s||1)-4);y.rotate(-.5);silah(y,i,M.min(3,s||1));}return c;}
function dusSimge(t,dn,en){var c=document.createElement('canvas'),y=c.getContext('2d'),b=en||90,q=[1.35,1.45,1.25,.8,1.4,1.3,1.2,1.6,2,.68,.58][t],o=b/90;c.width=c.height=b;y.setTransform(q*o,0,0,q*o,(t===10?43:t===1?42:45)*o,(t===4?76:82)*o);y.lineJoin=y.lineCap='round';canavar(y,t,1,false,dn);return c;}
function bayrak(x,t,s,d){var c=s>3?(d?'#3d7fd0':'#c9383a'):'#e8a82c',i;x.save();x.translate(0,-ust(7,s)-42);x.fillStyle=c;x.strokeStyle='#1d232b';x.lineWidth=2;x.beginPath();x.moveTo(1,0);for(i=1;i<=6;i++)x.lineTo(i*5,M.sin(i*.9-t*5)*i*.55);for(i=6;i>=0;i--)x.lineTo(i*5+1-(i===6?0:0),19+M.sin(i*.9-t*5)*i*.55);x.closePath();x.fill();x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(13,9+M.sin(2.4-t*5)*1.5,4.5,0,7);x.fill();x.restore();}
function kale(x){
    x.translate(0,58);x.strokeStyle='#1d232b';x.lineWidth=2.5;x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(6,2,56,14,0,0,7);x.fill();
    function kl(X,w,h,c){var g=x.createLinearGradient(X,0,X+w,0);g.addColorStop(0,'#cfd8df');g.addColorStop(.5,c);g.addColorStop(1,'#6d7985');x.fillStyle=g;x.fillRect(X,-h,w,h);x.strokeRect(X,-h,w,h);for(var i=0;i<3;i++){x.fillStyle='#c3ccd4';x.fillRect(X-2+i*(w+4)/3+1,-h-9,(w+4)/3-4,10);x.strokeRect(X-2+i*(w+4)/3+1,-h-9,(w+4)/3-4,10);}}
    kl(-22,44,74,'#a7b2bd');kl(-50,30,52,'#9aa6b1');kl(20,30,52,'#9aa6b1');
    x.fillStyle='#3b2416';x.beginPath();x.moveTo(-13,0);x.lineTo(-13,-24);x.arc(0,-24,13,M.PI,0);x.lineTo(13,0);x.fill();x.stroke();x.strokeStyle='#8a5a33';x.lineWidth=2;[-6,0,6].forEach(function(X){x.beginPath();x.moveTo(X,0);x.lineTo(X,-33);x.stroke();});
    x.fillStyle='#20303f';[[-38,-34],[32,-34],[-4,-58]].forEach(function(p){O.kutu(x,p[0],p[1],7,13,3);x.fill();});
    x.strokeStyle='#1d232b';x.lineWidth=3;x.beginPath();x.moveTo(0,-82);x.lineTo(0,-112);x.stroke();x.lineWidth=2;x.fillStyle='#e8503f';x.beginPath();x.moveTo(1,-112);x.quadraticCurveTo(14,-118,28,-108);x.quadraticCurveTo(16,-102,1,-96);x.fill();x.stroke();
}
O.savCiz={cokgen:cokgen,ust:ust,govde:function(x,t,s,d){govde(x,t,s,d);},silah:function(x,t,s){silah(x,t,s);},canavar:canavar,kale:kale,zemin:zemin,hava:hava,TEMA:TEMA,dugum:dugum,dunyaZemin:dunyaZemin,yildiz:yildiz,kuleSimge:kuleSimge,dusSimge:dusSimge,bayrak:bayrak};
})();
