/* Kule Savunma çizimleri: kuleler, düşmanlar, sekiz dünyanın zemini ve bölüm haritası. Resim dosyası yoktur. */
(function(){
var O=window.O,M=Math,V=O.sav,B=V.B,KW=V.KW,KH=V.KH,K=V.K,D=V.D,KA='#1d232b';
function cokgen(x,n){x.beginPath();n.forEach(function(p,i){x[i?'lineTo':'moveTo'](p[0],p[1]);});x.closePath();}
function dolu(x,n,c){x.fillStyle=c;cokgen(x,n);x.fill();x.stroke();}
function daire(x,X,Y,r,c,cz){x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,7);x.fill();if(cz!==0)x.stroke();}
function oval(x,X,Y,a,b,c,cz,d){x.fillStyle=c;x.beginPath();x.ellipse(X,Y,a,b,d||0,0,7);x.fill();if(cz!==0)x.stroke();}
function cizgi(x,n,w,c,kon){x.beginPath();n.forEach(function(p,i){x[i?'lineTo':'moveTo'](p[0],p[1]);});var e=x.lineWidth,s=x.strokeStyle;if(kon!==0){x.strokeStyle=KA;x.lineWidth=w+3;x.stroke();}x.strokeStyle=c;x.lineWidth=w;x.stroke();x.lineWidth=e;x.strokeStyle=s;}
function ton(c,m){var n=parseInt(c.slice(1),16),f=function(v){v=m>0?v+(255-v)*m:v*(1+m);return M.round(v);};return 'rgb('+f(n>>16)+','+f(n>>8&255)+','+f(n&255)+')';}
/* ================= Kuleler =================
   Gövde her dünyada başka taştandır; tepedeki silah kulenin gor bilgisinden gelir. Tepesi (0,-ust) */
var TAS=[['#c3ccd4','#9aa6b1','#5c6874'],['#f0d9a4','#d3b071','#8d6c3a'],['#f2ead8','#c8bda6','#84786a'],['#dceaf4','#a6bfd2','#5f7c94'],['#9a8a78','#6f6152','#3f352c'],['#dcd2ba','#aca188','#6a604c'],['#a99ad6','#75669f','#423867'],['#8f7f80','#5f5153','#332a2c']];
var DON={yay:1,sapan:1,tufek:1,mizrak:1,top:1,balta:1,arbalet:1,alev:1,ejder:1};
function ust(i,s){var g=K[i].gor[0];return g==='ocak'?18+s*2:22+s*4+(K[i].m>215?10:0);}
function govde(x,i,s,b){
  var T=K[i],u=ust(i,s),k=T.c,q=TAS[T.d],g=x.createLinearGradient(-20,0,20,0),j,n;
  x.save();x.strokeStyle=KA;x.lineWidth=2.5;
  if(T.gor[0]==='ocak'){ocak(x,s);}
  else{
    oval(x,7,12,29,13,'rgba(0,0,0,.28)',0);
    g.addColorStop(0,q[0]);g.addColorStop(.45,q[1]);g.addColorStop(1,q[2]);
    oval(x,0,10,25,11,g);x.fillStyle=g;cokgen(x,[[-20,10],[-15,-u],[15,-u],[20,10]]);x.fill();x.stroke();x.beginPath();x.ellipse(0,10,20,8,0,0,3.15);x.fill();x.stroke();
    x.strokeStyle='rgba(20,24,30,.35)';x.lineWidth=1.5;
    if(T.d===4){x.beginPath();for(j=-2;j<3;j++){x.moveTo(j*7.4,12);x.lineTo(j*5.8,-u+3);}x.stroke();} // orman kuleleri ahşap
    else for(j=0;j<4+s;j++){var y=4-j*8;if(y<-u+4)break;x.beginPath();x.moveTo(-18+j*.8,y);x.quadraticCurveTo(0,y+5,18-j*.8,y);for(n=-1;n<2;n++){x.moveTo(n*11+(j%2?5:0),y+3);x.lineTo(n*11+(j%2?5:0),y-5);}x.stroke();}
    x.fillStyle='#2a1d14';O.kutu(x,-5,-2,10,15,5);x.fill();
    if(T.d===6){x.fillStyle='rgba(224,138,245,.8)';cokgen(x,[[-17,8],[-14,-4],[-10,8]]);x.fill();}if(T.d===7){x.strokeStyle='#ff8a3c';x.lineWidth=1.8;x.beginPath();x.moveTo(9,8);x.lineTo(12,0);x.lineTo(8,-7);x.lineTo(11,-13);x.stroke();}if(T.d===3){x.fillStyle='#fff';x.beginPath();x.ellipse(-12,12,9,4,0,0,7);x.ellipse(12,13,8,3.5,0,0,7);x.fill();}
    if(s>1){x.fillStyle=k;cokgen(x,[[-18.5,-4],[-17,-11],[17,-11],[18.5,-4]]);x.globalAlpha=.9;x.fill();x.globalAlpha=1;}
    x.strokeStyle=KA;x.lineWidth=2.5;oval(x,0,-u,19,8,s>2?'#ffd24a':q[0]);
    for(j=0;j<5;j++){x.fillStyle=s>2?'#f0b429':q[0];x.fillRect(-19+j*8.4,-u-5+M.abs(j-2)*-1.2+3,5.5,7);x.strokeRect(-19+j*8.4,-u-5+M.abs(j-2)*-1.2+3,5.5,7);}
    oval(x,0,-u-1,13,5,'#39424d',0);
  }
  x.translate(0,-u);x.strokeStyle=KA;x.lineWidth=2.5;x.lineJoin=x.lineCap='round';if(TEPE[T.gor[0]])TEPE[T.gor[0]](x,k,s,b);
  x.translate(0,u);
  if(s>3){dolu(x,[[0,-6],[7,1],[0,10],[-7,1]],b?'#e8503f':'#3d9be0');x.fillStyle='rgba(255,255,255,.6)';cokgen(x,[[0,-4],[-5,1],[0,1]]);x.fill();}
  x.restore();
}
function ocak(x,s){
  var g=x.createLinearGradient(-24,0,24,0),i;oval(x,6,14,30,12,'rgba(0,0,0,.28)',0);g.addColorStop(0,'#8f82b0');g.addColorStop(1,'#443a66');
  x.fillStyle=g;cokgen(x,[[-27,14],[-25,-8],[-12,-24-s*2],[6,-27-s*2],[22,-12],[27,14]]);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.2)';cokgen(x,[[-20,-6],[-10,-20-s*2],[2,-22-s*2],[-8,-8]]);x.fill();
  x.fillStyle='#17100c';x.beginPath();x.moveTo(-12,14);x.lineTo(-12,-2);x.quadraticCurveTo(0,-13,12,-2);x.lineTo(12,14);x.fill();cizgi(x,[[-12,14],[-12,-3],[12,-3],[12,14]],4,s>2?'#e0a83a':'#8a5a33');
  x.lineWidth=1.8;for(i=0;i<3+s*2;i++)oval(x,-14+i*5.2%30,15-(i%3)*4,5.5,4,i%3?'#ffc83a':'#ffe27a');
  x.fillStyle='#39424d';O.kutu(x,10,2,17,11,2);x.fill();x.stroke();oval(x,18.5,2,8,4,'#ffc83a');daire(x,14,15,3,KA,0);daire(x,23,15,3,KA,0);
}
function parlak(x,X,Y,r,c){var g=x.createRadialGradient(X-r*.3,Y-r*.3,r*.1,X,Y,r*1.05);g.addColorStop(0,'#fff');g.addColorStop(.4,ton(c,.35));g.addColorStop(1,ton(c,-.4));daire(x,X,Y,r,g);}
function kristalc(x,l,c){l.forEach(function(q){dolu(x,[[q[0]-q[2],0],[q[0]*1.1-q[2]*.8,q[1]+7],[q[0]*1.3,q[1]],[q[0]*1.1+q[2]*.9,q[1]+8],[q[0]+q[2],0]],c);x.fillStyle='rgba(255,255,255,.6)';cokgen(x,[[q[0]-q[2]*.5,-1],[q[0]*1.1-q[2]*.4,q[1]+8],[q[0]*1.25,q[1]+3],[q[0]*1.1,-1]]);x.fill();});}
var TEPE={
  kure:function(x,c){dolu(x,[[-7,0],[-3,-18],[3,-18],[7,0]],'#4a3d63');[-4,-9,-14].forEach(function(y){x.beginPath();x.ellipse(0,y,7+y*.12,2.6,0,0,7);x.strokeStyle='#ffd24a';x.lineWidth=3;x.stroke();});x.strokeStyle=KA;x.lineWidth=2.5;parlak(x,0,-25,10,c);},
  bobin:function(x,c){dolu(x,[[-8,0],[-4,-22],[4,-22],[8,0]],'#5b6874');for(var i=0;i<4;i++)cizgi(x,[[-7+i,-4-i*5],[7-i,-5.5-i*5]],2.6,'#e0a05a');parlak(x,0,-28,7,c);cizgi(x,[[-10,-34],[-5,-30]],2,'#e6f6ff',0);cizgi(x,[[10,-35],[6,-30]],2,'#e6f6ff',0);},
  pervane:function(x){x.fillStyle='#8a5a33';cokgen(x,[[-11,0],[-8,-20],[0,-28],[8,-20],[11,0]]);x.fill();x.stroke();dolu(x,[[-11,-17],[0,-31],[11,-17]],'#b8503a');daire(x,0,-15,4,'#ffd24a');},
  kovan:function(x){[[13,-4],[12,-10],[9,-16],[5,-21]].forEach(function(q,i){oval(x,0,q[1],q[0],5,i%2?'#e0a02a':'#f2c23a');});oval(x,0,-7,4,3.4,'#3b2416',0);[[-17,-20],[16,-25],[18,-9]].forEach(function(q){x.lineWidth=1.4;oval(x,q[0],q[1],3.6,2.6,'#ffd24a');oval(x,q[0]-1,q[1]-3.5,2.6,1.8,'rgba(255,255,255,.8)',0);});},
  ayna:function(x,c){dolu(x,[[-6,0],[-3,-10],[3,-10],[6,0]],'#8a6a2a');for(var i=0;i<12;i++){var a=i*.5236;dolu(x,[[M.cos(a-.13)*13,-24+M.sin(a-.13)*13],[M.cos(a)*19,-24+M.sin(a)*19],[M.cos(a+.13)*13,-24+M.sin(a+.13)*13]],'#f0a52a');}parlak(x,0,-24,12,c);},
  girdap:function(x,c){oval(x,0,-3,17,8,ton(c,-.45));[[14,6,.0],[10,4.4,.2],[6,2.8,.45],[2.6,1.5,.8]].forEach(function(q){oval(x,0,-4,q[0],q[1],ton(c,q[2]),0);});[[-9,-14,4],[8,-20,3.2],[1,-27,2.6]].forEach(function(q){oval(x,q[0],q[1],q[2]*1.8,q[2],ton(c,.25));});},
  kus:function(x,c){cizgi(x,[[-13,-4],[13,-4]],4,'#8a5a33');cizgi(x,[[-8,-1],[-13,-4]],3,'#8a5a33');cizgi(x,[[8,-1],[13,-4]],3,'#8a5a33');},
  sepet:function(x,c){dolu(x,[[-13,-13],[13,-13],[10,0],[-10,0]],'#c9924a');[-9,-4.5].forEach(function(y){cizgi(x,[[-12,y],[12,y]],1.5,'#8a5a26',0);});oval(x,0,-13,13,4.5,'#5b3a1a');x.beginPath();x.moveTo(1,-12);x.bezierCurveTo(-10,-22,10,-26,0,-36);x.strokeStyle=KA;x.lineWidth=9;x.stroke();x.strokeStyle=c;x.lineWidth=6;x.stroke();x.strokeStyle=KA;x.lineWidth=2;oval(x,2,-37,7.5,5,c);daire(x,5,-38.5,1.6,'#fff3a0',0);cizgi(x,[[9,-36],[14,-34]],1.6,'#e8503f',0);},
  fener:function(x,c){dolu(x,[[-10,-2],[-8,-22],[8,-22],[10,-2]],'#2b343d');x.fillStyle=ton(c,.2);x.fillRect(-6,-20,12,16);parlak(x,0,-12,6,c);dolu(x,[[-12,-22],[0,-33],[12,-22]],'#c9383a');oval(x,0,-1,11,3.5,'#39424d');},
  kristal:function(x,c){kristalc(x,[[-9,-18,5],[9,-21,5],[0,-34,7]],c);},
  buz:function(x,c){kristalc(x,[[-10,-14,5],[10,-16,5],[0,-25,8]],c);cizgi(x,[[-7,-33],[7,-41]],2.4,'#fff');cizgi(x,[[7,-33],[-7,-41]],2.4,'#fff');cizgi(x,[[0,-30],[0,-45]],2.4,'#fff');},
  ates:function(x){cizgi(x,[[-11,-2],[9,-8]],5,'#7a4a26');cizgi(x,[[11,-2],[-9,-8]],5,'#7a4a26');},
  diken:function(x,c){[[-9,-8,9],[9,-9,9],[0,-15,11]].forEach(function(q){for(var i=0;i<9;i++){var a=i*.7;cizgi(x,[[q[0]+M.cos(a)*q[2]*.7,q[1]+M.sin(a)*q[2]*.7],[q[0]+M.cos(a)*q[2]*1.45,q[1]+M.sin(a)*q[2]*1.45]],1.6,'#c9dba0');}daire(x,q[0],q[1],q[2]*.85,c);});daire(x,-3,-18,3,'#e8503f');daire(x,8,-9,2.6,'#e8503f');},
  kok:function(x,c){[[-12,-20,-4],[12,-24,5],[0,-33,-2]].forEach(function(q){x.beginPath();x.moveTo(q[0]*.4,0);x.bezierCurveTo(q[0]*1.8,q[1]*.4,q[0]*.3,q[1]*.7,q[0],q[1]);x.strokeStyle=KA;x.lineWidth=8;x.stroke();x.strokeStyle=c;x.lineWidth=5;x.stroke();x.strokeStyle=KA;x.lineWidth=1.8;oval(x,q[0]+q[2],q[1]-3,6,3.4,ton(c,.35),1,q[2]*.2);});},
  mantar:function(x,c){x.fillStyle='#efe4cc';O.kutu(x,-6,-16,12,17,4);x.fill();x.stroke();x.fillStyle=c;x.beginPath();x.ellipse(0,-15,18,15,0,M.PI,0);x.closePath();x.fill();x.stroke();[[-9,-21,3.4],[2,-25,4],[10,-19,2.8]].forEach(function(q){daire(x,q[0],q[1],q[2],'#fff3c0',0);});},
  run:function(x,c){dolu(x,[[-11,0],[-9,-28],[0,-35],[9,-28],[11,0]],'#7d7566');x.lineWidth=3;x.strokeStyle=c;x.beginPath();x.moveTo(-3,-6);x.lineTo(-3,-26);x.lineTo(5,-21);x.lineTo(-3,-15);x.lineTo(5,-6);x.stroke();x.lineWidth=1.2;x.strokeStyle='#fff';x.stroke();},
  dikilitas:function(x,c){dolu(x,[[-8,0],[-6,-32],[0,-40],[6,-32],[8,0]],'#4b4560');x.fillStyle='rgba(255,255,255,.18)';cokgen(x,[[-6,-1],[-4.5,-31],[0,-38],[0,-1]]);x.fill();oval(x,0,-22,5.5,3.6,c);daire(x,0,-22,1.8,'#fff',0);cizgi(x,[[-3,-10],[3,-13]],1.6,c,0);cizgi(x,[[-3,-6],[3,-9]],1.6,c,0);},
  totem:function(x,c){[['#c9a14a',0],[c,-13],['#3d9be0',-26]].forEach(function(q,i){x.fillStyle=q[0];O.kutu(x,-9,q[1]-12,18,13,3);x.fill();x.stroke();daire(x,-4,q[1]-7,2,'#fff',0);daire(x,4,q[1]-7,2,'#fff',0);x.fillStyle=KA;x.fillRect(-4,q[1]-3.5,8,2);});dolu(x,[[-9,-33],[-21,-41],[-18,-30]],'#f2c94c');dolu(x,[[9,-33],[21,-41],[18,-30]],'#f2c94c');},
  prizma:function(x,c){dolu(x,[[-5,0],[-3,-8],[3,-8],[5,0]],'#5d4a86');dolu(x,[[0,-38],[14,-12],[-14,-12]],c);x.fillStyle='rgba(255,255,255,.65)';cokgen(x,[[0,-35],[0,-14],[-11,-14]]);x.fill();[['#e8503f',-20],['#ffd24a',-17],['#3fbf7f',-14]].forEach(function(q){cizgi(x,[[8,q[1]-2],[19,q[1]+1]],2,q[0],0);});},
  miknatis:function(x,c){x.beginPath();x.arc(0,-17,11,0,M.PI);x.strokeStyle=KA;x.lineWidth=11;x.stroke();cizgi(x,[[-11,-17],[-11,-27]],8,c);cizgi(x,[[11,-17],[11,-27]],8,'#3d7fd0');x.beginPath();x.arc(0,-17,11,M.PI/2,M.PI);x.strokeStyle=c;x.lineWidth=8;x.stroke();x.beginPath();x.arc(0,-17,11,0,M.PI/2);x.strokeStyle='#3d7fd0';x.stroke();cizgi(x,[[-11,-27],[-11,-30]],8,'#e8edf2');cizgi(x,[[11,-27],[11,-30]],8,'#e8edf2');},
  can:function(x,c){cizgi(x,[[-15,0],[-15,-33],[15,-33],[15,0]],3.5,'#5d4a86');x.fillStyle=c;x.beginPath();x.moveTo(-11,-7);x.quadraticCurveTo(-7,-12,-6,-20);x.quadraticCurveTo(0,-32,6,-20);x.quadraticCurveTo(7,-12,11,-7);x.closePath();x.fill();x.stroke();daire(x,0,-5,3,'#ffd24a');x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(-3,-17,1.8,6,.2,0,7);x.fill();},
  baca:function(x){dolu(x,[[-9,0],[-6,-24],[6,-24],[9,0]],'#8a4a3a');cizgi(x,[[-8,-8],[8,-8]],1.5,'#4a241c',0);cizgi(x,[[-7,-16],[7,-16]],1.5,'#4a241c',0);oval(x,0,-25,8.5,3.6,'#39424d');},
  alev:function(x){oval(x,0,-4,14,8,'#7a2b1c');oval(x,0,-5,8,4,'#ff9a3c',0);},
  ejder:function(x){for(var i=0;i<5;i++)cizgi(x,[[-16+i*7,-1],[-10+i*6,-8]],3.4,'#8a5a33');oval(x,-9,-7,5,6,'#f4ead6');}
};
// Canlı parçalar her karede çizilir: pervane, girdap, alev, kuş, duman
function hareket(x,i,s,t,k){
  var g=K[i].gor[0],c=K[i].c,u=ust(i,s),j,q;x.save();x.translate(0,-u);x.strokeStyle=KA;x.lineWidth=2;
  if(g==='pervane'){x.translate(0,-15);x.rotate(t*(1.6+(k?k.tep*3:0)));for(j=0;j<4;j++){x.rotate(M.PI/2);x.fillStyle='#f4ecd8';x.fillRect(2,-3,21,8);x.strokeRect(2,-3,21,8);x.beginPath();x.moveTo(2,-3);x.lineTo(23,-3);x.stroke();}daire(x,0,0,4,'#ffd24a');}
  else if(g==='girdap'){x.translate(0,-4);x.scale(1,.46);x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2.4;for(j=0;j<2;j++){x.beginPath();for(q=0;q<14;q++)x.lineTo(M.cos(t*4+q*.4+j*3.14)*(2+q),M.sin(t*4+q*.4+j*3.14)*(2+q));x.stroke();}}
  else if(g==='ates'){for(j=0;j<5;j++){q=(t*1.5+j*.2)%1;x.globalAlpha=1-q;daire(x,(j-2)*3.4*(1-q),-8-q*26,8*(1-q)+1.5,q<.35?'#fff0a0':q<.7?'#ffb41f':'#f0562a',0);}}
  else if(g==='baca'||g==='mantar'){for(j=0;j<3;j++){q=(t*.6+j/3)%1;x.globalAlpha=(1-q)*.65;daire(x,M.sin(q*5+j)*4,(g==='baca'?-27:-28)-q*24,3.5+q*7,g==='baca'?'#fff':'#d9a0ea',0);}}
  else if(g==='kus'){x.translate(0,-6);if(k&&M.cos(k.aci)<0)x.scale(-1,1);var kn=M.max(0,M.sin(t*2.2))*3+(k?k.tep*12:0),c2=ton(c,.28);dolu(x,[[-9,-6],[-21,-2],[-19,3],[-7,-1]],c2);oval(x,0,-8,10,8.5,c);dolu(x,[[-3,-12],[-15,-10-kn],[-11,-2],[2,-4]],c2);daire(x,8,-17,6.5,c);dolu(x,[[13,-19],[21,-15],[13,-13]],'#ffc83a');daire(x,9.5,-18,1.9,'#fff',0);daire(x,10,-18,1,'#000',0);}
  else if(g==='fener'||g==='ayna'||g==='buz'){x.globalAlpha=.28+.2*M.sin(t*3);daire(x,0,g==='ayna'?-24:g==='buz'?-37:-12,g==='ayna'?22:15,c,0);}
  x.restore();
}
// Dönen silah, sağa bakar
function silah(x,i,s){
  var g0=K[i].gor[0],c=K[i].c,g;s=M.min(3,s);x.strokeStyle=KA;x.lineWidth=2.5;x.lineJoin=x.lineCap='round';
  if(g0==='yay'){x.fillStyle='#8a5a33';O.kutu(x,-10,-4,28,8,3);x.fill();x.stroke();x.lineWidth=6;x.beginPath();x.arc(4,0,17,-1.15,1.15);x.stroke();x.strokeStyle=c;x.lineWidth=3.4;x.stroke();x.strokeStyle='#f2f5f7';x.lineWidth=1.5;x.beginPath();x.moveTo(11,-15);x.lineTo(-3,0);x.lineTo(11,15);x.stroke();cizgi(x,[[-3,0],[25,0]],2.5,'#dfe7ee',0);x.fillStyle='#dfe7ee';cokgen(x,[[23,-4],[31,0],[23,4]]);x.fill();}
  else if(g0==='arbalet'){x.fillStyle='#6b4426';O.kutu(x,-16,-5,40,10,3);x.fill();x.stroke();x.beginPath();x.moveTo(8,-21);x.quadraticCurveTo(24,-10,21,0);x.quadraticCurveTo(24,10,8,21);x.strokeStyle=KA;x.lineWidth=7;x.stroke();x.strokeStyle=c;x.lineWidth=4;x.stroke();x.strokeStyle='#f2f5f7';x.lineWidth=1.5;x.beginPath();x.moveTo(8,-21);x.lineTo(-8,0);x.lineTo(8,21);x.stroke();cizgi(x,[[-8,0],[32,0]],3,'#dfe7ee');x.strokeStyle=KA;x.lineWidth=2;dolu(x,[[30,-5],[41,0],[30,5]],'#e8edf2');}
  else if(g0==='sapan'){x.fillStyle='#7a4f2b';O.kutu(x,-18,-11,34,6,2);x.fill();x.stroke();O.kutu(x,-18,5,34,6,2);x.fill();x.stroke();cizgi(x,[[4,-12],[4,12]],4,'#5b3a1e');cizgi(x,[[-14,0],[14,0]],5,'#a8763f');x.strokeStyle=KA;x.lineWidth=2.5;daire(x,18,0,9+s,'#5b3a1e');daire(x,18,0,6+s,c);daire(x,16,-2,2,'rgba(255,255,255,.6)',0);}
  else if(g0==='top'){g=x.createLinearGradient(0,-10,0,10);g.addColorStop(0,'#8b97a4');g.addColorStop(.35,'#4a5561');g.addColorStop(1,'#151b21');x.fillStyle=g;O.kutu(x,-13,-10,38+s*2,20,8);x.fill();x.stroke();x.fillStyle=c;x.fillRect(1,-10,6,20);x.fillStyle='#2b343d';O.kutu(x,20+s*2,-12,9,24,3);x.fill();x.stroke();x.fillStyle='#000';x.fillRect(27+s*2,-7,2,14);}
  else if(g0==='tufek'){x.fillStyle='#39424d';O.kutu(x,-14,-5,32,10,3);x.fill();x.stroke();x.fillStyle='#5b6874';x.fillRect(16,-2.5,24,5);x.strokeRect(16,-2.5,24,5);x.fillStyle=c;O.kutu(x,-5,-10,16,6,2);x.fill();x.stroke();x.fillStyle='#8a5a33';O.kutu(x,-20,-4,10,10,3);x.fill();x.stroke();x.fillStyle=KA;x.fillRect(38,-4,5,8);}
  else if(g0==='mizrak'){x.fillStyle='#5b3a1e';O.kutu(x,-13,-8,22,16,4);x.fill();x.stroke();cizgi(x,[[-21,0],[30,0]],4,'#b98a55');x.strokeStyle=KA;x.lineWidth=2;dolu(x,[[26,-7],[44,0],[26,7],[30,0]],'#e8edf2');dolu(x,[[-21,0],[-29,-7],[-17,-3]],c);dolu(x,[[-21,0],[-29,7],[-17,3]],c);x.fillStyle=c;x.fillRect(-3,-8,5,16);}
  else if(g0==='balta'){cizgi(x,[[-15,0],[18,0]],5,'#8a5a33');x.strokeStyle=KA;x.lineWidth=2.5;dolu(x,[[8,-4],[6,-17],[25,-14],[29,0],[25,14],[6,17],[8,4]],c);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=2;x.beginPath();x.moveTo(23,-11);x.lineTo(27,0);x.lineTo(23,11);x.stroke();}
  else if(g0==='alev'){g=x.createLinearGradient(0,-9,0,9);g.addColorStop(0,'#e0a05a');g.addColorStop(.4,'#b06a2c');g.addColorStop(1,'#5a2f12');x.fillStyle=g;O.kutu(x,-13,-9,24,18,7);x.fill();x.stroke();cokgen(x,[[10,-6],[30,-9-s],[30,9+s],[10,6]]);x.fill();x.stroke();x.fillStyle='#e8503f';x.fillRect(-4,-9,5,18);oval(x,30,0,3.5,8+s,'#2a1208');}
  else if(g0==='ejder'){cizgi(x,[[-16,2],[2,0]],13,c);x.strokeStyle=KA;x.lineWidth=2.5;dolu(x,[[-3,-10],[14,-12],[34,-5],[34,1],[10,3],[-2,10]],ton(c,.18));dolu(x,[[8,3],[31,4],[26,10],[4,10]],c);x.fillStyle='#fff';cokgen(x,[[22,1],[25,6],[28,1]]);x.fill();dolu(x,[[0,-9],[-15,-19],[8,-12]],'#f4ead6');daire(x,12,-6,3.2,'#fff6a8');daire(x,13,-6,1.5,'#8c1414',0);}
}
/* ================= Düşmanlar =================
   f 0-3 yürüyüş karesi, sağa bakar, ayak hizası y=0. Görünüş D[t].c içindeki tariften gelir. */
var BOY={insan:56,hayvan:48,ucan:56,kus:50,bocek:36,dev:98,golem:112,ejder:100,solucan:52,anas:54,kaplum:62,kraken:104,kardan:60,top:24,hayalet:56,kostebek:42,ates:56,damla:44};
var EN={insan:[104,100],dev:[144,132],golem:[190,170],ejder:[200,170],kraken:[190,150],kaplum:[130,100],ucan:[100,96]};
function boy(t){return BOY[D[t].c.k]*(D[t].c.s||1);}
function olcu(t){var q=EN[D[t].c.k]||[96,90],s=D[t].c.s||1;return[q[0]*s,q[1]*s,q[1]*s*.5-10*s];}
function canavar(x,t,f,buz){
  var c=D[t].c,a=M.sin(f*M.PI/2),b=M.cos(f*M.PI/2);x.strokeStyle='#1a2026';x.lineWidth=2.5;x.lineJoin=x.lineCap='round';
  if(c.s)x.scale(c.s,c.s);TUR[c.k](x,c,a,b,function(q){return buz?'#8fdce8':q;},buz);
}
function bacak(x,X,o,w,h,c){cizgi(x,[[X,-h],[X+o*h*.45,-2]],w,c);oval(x,X+o*h*.45+3,-2,w*.85,w*.55,'#1a2026',0);}
function goz(x,X,Y,R,c){x.lineWidth=1.6;oval(x,X,Y,R,R*1.1,c||'#fff6a8');daire(x,X+R*.35,Y,R*.45,c?'#fff':'#8c1414',0);x.lineWidth=2.5;}
function yuz(x,c,r){oval(x,1,-33,13,11.5,r(c.t));oval(x,-3,-39,7,3.5,'rgba(255,255,255,.25)',0,-.3);}
function agiz(x){oval(x,5,-27,5.5,2.4,'#3b1010',0);}
var KAFA={
  kulak:function(x,c,r){dolu(x,[[-9,-35],[-24,-41],[-10,-28]],r(c.t));dolu(x,[[9,-35],[22,-43],[12,-28]],r(c.t));yuz(x,c,r);goz(x,0,-35,3.6);goz(x,8,-35,3.6);agiz(x);x.fillStyle='#fff';cokgen(x,[[2,-29],[4,-25],[5,-29]]);x.fill();},
  migfer:function(x,c,r){yuz(x,c,r);x.fillStyle='#1a2026';O.kutu(x,-4,-37,17,6,2);x.fill();x.fillStyle='#ffce4a';x.fillRect(1,-35.5,3,3);x.fillRect(7,-35.5,3,3);dolu(x,[[-2,-44],[-14,-52],[-9,-41]],'#c9383a');},
  maske:function(x,c,r){['#e8503f','#ffb41f','#3d9be0'].forEach(function(q,i){x.save();x.translate(-5+i*6,-44);x.rotate(-.5+i*.4);x.lineWidth=1.8;oval(x,0,-8,3.5,9,q);x.restore();});x.lineWidth=2.5;x.fillStyle=r(c.t);x.beginPath();x.moveTo(-10,-42);x.quadraticCurveTo(1,-50,12,-42);x.lineTo(9,-26);x.quadraticCurveTo(1,-20,-7,-26);x.closePath();x.fill();x.stroke();[-2,6].forEach(function(X){oval(x,X,-36,3.4,4,'#1a2026',0);daire(x,X+.5,-36,1.5,c.ur,0);});cizgi(x,[[-6,-29],[8,-29]],2.5,'#c9383a',0);},
  turban:function(x,c,r){yuz(x,c,r);goz(x,1,-33,3);goz(x,9,-33,3);x.fillStyle='#e9dcc0';cokgen(x,[[-8,-28],[13,-28],[8,-20],[-4,-21]]);x.fill();x.stroke();oval(x,0,-42,14,7.5,r(c.ur));cizgi(x,[[-11,-43],[9,-39]],1.8,'rgba(0,0,0,.3)',0);cizgi(x,[[-7,-47],[12,-42]],1.8,'rgba(0,0,0,.3)',0);daire(x,6,-43,3,'#ffd24a');},
  sargi:function(x,c,r){yuz(x,c,r);[[-11,-38,13,-41],[-12,-33,14,-31],[-10,-27,12,-25],[-6,-43,8,-44]].forEach(function(q){cizgi(x,[[q[0],q[1]],[q[2],q[3]]],1.8,'rgba(110,90,50,.65)',0);});x.fillStyle='#2a2418';O.kutu(x,-2,-37,15,5,2);x.fill();daire(x,2,-34.5,1.9,'#8fe05a',0);daire(x,9,-34.5,1.9,'#8fe05a',0);},
  firavun:function(x,c,r){dolu(x,[[-15,-40],[-19,-17],[-9,-19],[-8,-30]],'#e0b040');dolu(x,[[14,-40],[19,-18],[10,-20],[11,-30]],'#e0b040');[[-17,-27,-9,-28],[-18,-21,-10,-22],[12,-27,17,-26],[12,-22,18,-21]].forEach(function(q){cizgi(x,[[q[0],q[1]],[q[2],q[3]]],2.2,'#2f6fb5',0);});yuz(x,c,r);x.fillStyle='#e0b040';x.beginPath();x.ellipse(0,-39,15,9,0,M.PI,0);x.closePath();x.fill();x.stroke();[-9,-3,3,9].forEach(function(X){cizgi(x,[[X,-46+M.abs(X)*.3],[X,-40]],2,'#2f6fb5',0);});dolu(x,[[2,-46],[0,-55],[7,-53],[6,-46]],'#e8503f');goz(x,1,-33,3);goz(x,9,-33,3);cizgi(x,[[-4,-32],[-9,-30]],1.8,'#1a2026',0);cizgi(x,[[5,-23],[5,-15]],3,'#e0b040');},
  korsan:function(x,c,r){yuz(x,c,r);goz(x,9,-34,3.2);daire(x,1,-34,3.8,'#1a2026',0);cizgi(x,[[-10,-40],[12,-31]],1.8,'#1a2026',0);dolu(x,[[-9,-30],[13,-30],[9,-19],[2,-16],[-5,-20]],'#5b3a22');oval(x,6,-27,4,1.8,'#3b1010',0);x.fillStyle='#22272f';x.beginPath();x.moveTo(-19,-39);x.quadraticCurveTo(-8,-57,1,-50);x.quadraticCurveTo(12,-58,21,-39);x.quadraticCurveTo(1,-46,-19,-39);x.fill();x.stroke();daire(x,1,-47,3,'#fff',0);},
  balik:function(x,c,r){dolu(x,[[-9,-39],[-4,-54],[3,-46],[9,-53],[10,-41]],'#e8a83c');yuz(x,c,r);goz(x,7,-36,4.6);oval(x,10,-27,5,2.6,'#163a38',0);[-9,-6,-3].forEach(function(X){cizgi(x,[[X,-31],[X-1,-26]],1.6,'rgba(0,0,0,.4)',0);});},
  bandana:function(x,c,r){yuz(x,c,r);goz(x,1,-34,3.2);goz(x,9,-34,3.2);dolu(x,[[-8,-28],[12,-28],[7,-20],[-3,-21]],'#39281a');x.fillStyle=r(c.ur);x.beginPath();x.ellipse(1,-38,13.5,9,0,M.PI,0);x.closePath();x.fill();x.stroke();dolu(x,[[-11,-38],[-21,-42],[-19,-33]],r(c.ur));daire(x,-3,-42,1.5,'#fff',0);daire(x,5,-43,1.5,'#fff',0);},
  cuce:function(x,c,r){yuz(x,c,r);goz(x,2,-35,3);goz(x,9,-35,3);x.fillStyle='#e8e2d4';x.beginPath();x.moveTo(-11,-33);x.quadraticCurveTo(4,-29,14,-32);x.quadraticCurveTo(13,-13,3,-9);x.quadraticCurveTo(-8,-14,-11,-33);x.fill();x.stroke();daire(x,7,-30,3,r('#d89a7a'));x.fillStyle='#8497a6';x.beginPath();x.ellipse(1,-38,13.5,11,0,M.PI,0);x.closePath();x.fill();x.stroke();dolu(x,[[-11,-42],[-20,-54],[-6,-46]],'#f4ead6');dolu(x,[[12,-43],[20,-55],[7,-47]],'#f4ead6');},
  kukuleta:function(x,c,r){x.fillStyle=r(c.g);x.beginPath();x.moveTo(-14,-21);x.quadraticCurveTo(-18,-48,2,-52);x.quadraticCurveTo(19,-46,16,-22);x.closePath();x.fill();x.stroke();oval(x,4,-33,10,11,'#151a22',0);oval(x,4,-30,7,6,r(c.t),0);x.fillStyle='#151a22';x.fillRect(-4,-39,17,6);daire(x,1,-35,2.3,c.ur,0);daire(x,9,-35,2.3,c.ur,0);},
  cadi:function(x,c,r){cizgi(x,[[-10,-36],[-15,-22]],5,'#e0793a');yuz(x,c,r);goz(x,1,-34,3.2);goz(x,8,-34,3.2);dolu(x,[[8,-32],[21,-27],[8,-27]],r(c.t));cizgi(x,[[0,-25],[8,-24]],2,'#3b1010',0);x.fillStyle=r(c.g);x.beginPath();x.moveTo(-13,-41);x.quadraticCurveTo(-6,-58,-13,-67);x.quadraticCurveTo(6,-62,13,-42);x.closePath();x.fill();x.stroke();oval(x,0,-41,20,5,r(c.g));cizgi(x,[[-11,-45],[11,-45]],3,'#ffb41f',0);},
  kurt:function(x,c,r){dolu(x,[[-9,-39],[-12,-54],[-1,-44]],r(c.t));dolu(x,[[5,-43],[10,-55],[13,-40]],r(c.t));yuz(x,c,r);dolu(x,[[6,-35],[24,-30],[22,-24],[6,-23]],r(c.g));daire(x,23,-30,2.6,'#1a2026',0);x.fillStyle='#fff';cokgen(x,[[11,-25],[13,-20],[15,-25]]);x.fill();cokgen(x,[[17,-25],[19,-21],[21,-25]]);x.fill();goz(x,5,-37,3.2);},
  kafatas:function(x,c,r){yuz(x,c,r);x.fillStyle=r(c.t);x.fillRect(-2,-25,12,5);x.strokeRect(-2,-25,12,5);[1,4.5,8].forEach(function(X){cizgi(x,[[X,-25],[X,-20]],1.3,'#1a2026',0);});[[-1,-34],[8,-34]].forEach(function(q){oval(x,q[0],q[1],3.6,4.2,'#1a2026',0);daire(x,q[0]+.6,q[1],1.5,'#ff5a3c',0);});},
  olukral:function(x,c,r){KAFA.kafatas(x,c,r);[[-1,-34],[8,-34]].forEach(function(q){daire(x,q[0]+.6,q[1],2,'#8fe05a',0);});dolu(x,[[-12,-41],[-15,-56],[-6,-48],[1,-59],[8,-48],[17,-56],[14,-41]],'#ffc83a');daire(x,1,-45,2.4,'#c9383a',0);},
  tas:function(x,c,r){dolu(x,[[-12,-24],[-13,-41],[-4,-47],[10,-46],[15,-38],[13,-23]],r(c.t));x.fillStyle='rgba(255,255,255,.2)';cokgen(x,[[-10,-40],[-3,-45],[8,-44],[-2,-36]]);x.fill();cizgi(x,[[-9,-30],[-4,-33],[-6,-38]],1.6,'rgba(0,0,0,.4)',0);x.fillStyle='#1a2026';x.fillRect(-2,-37,15,5);x.fillStyle='#7fe3ff';x.fillRect(1,-36,3.5,3);x.fillRect(8,-36,3.5,3);},
  sovalye:function(x,c,r){dolu(x,[[-1,-44],[-13,-56],[-8,-40]],r(c.kal));yuz(x,c,r);x.fillStyle=r(c.t);O.kutu(x,-11,-45,25,23,8);x.fill();x.stroke();x.fillStyle='#12161c';x.fillRect(-1,-38,14,4.5);x.fillRect(5,-38,3.5,13);daire(x,2,-35.8,1.8,c.kal,0);daire(x,11,-35.8,1.8,c.kal,0);x.fillStyle='rgba(255,255,255,.28)';x.beginPath();x.ellipse(-4,-40,3,5,.3,0,7);x.fill();},
  boynuz:function(x,c,r){dolu(x,[[-8,-41],[-15,-54],[-1,-45]],'#f4ead6');dolu(x,[[6,-44],[15,-55],[12,-40]],'#f4ead6');yuz(x,c,r);goz(x,0,-35,3.5,'#ffd24a');goz(x,8,-35,3.5,'#ffd24a');agiz(x);x.fillStyle='#fff';cokgen(x,[[1,-29],[3,-25],[5,-29]]);x.fill();cokgen(x,[[6,-29],[8,-25],[10,-29]]);x.fill();}
};
var SILAH={
  sopa:function(x){dolu(x,[[-2,2],[-2,-2],[16,-5],[21,0],[16,5]],'#7a4a26');},
  kilic:function(x){dolu(x,[[0,2],[0,-2],[22,-3],[27,0],[22,3]],'#dfe7ee');cizgi(x,[[2,-5],[2,5]],2.4,'#c9a14a');},
  balta:function(x){cizgi(x,[[-3,0],[19,0]],3.4,'#8a5a33');dolu(x,[[13,-2],[10,-12],[22,-12],[25,0],[20,3]],'#dfe7ee');},
  mizrak:function(x){cizgi(x,[[-12,0],[25,0]],3,'#8a5a33');dolu(x,[[23,-4.5],[35,0],[23,4.5]],'#e8edf2');},
  catal:function(x){cizgi(x,[[-9,0],[20,0]],3,'#8a5a33');cizgi(x,[[29,-6],[20,-6],[20,6],[29,6]],2.4,'#e8c45a');cizgi(x,[[20,0],[31,0]],2.4,'#e8c45a');},
  pence:function(x){[-4,0,4].forEach(function(y){cizgi(x,[[4,y*.6],[13,y]],2.2,'#f4ead6');});},
  supurge:function(x){cizgi(x,[[-14,0],[16,0]],3,'#8a5a33');dolu(x,[[14,-3],[30,-8],[32,0],[30,8],[14,3]],'#e0b04a');}
};
function kafes(x,X,Y,r,c){var g=x.createRadialGradient(X-1,Y-2,1,X,Y,r+.5);g.addColorStop(0,'#fff');g.addColorStop(.5,c);g.addColorStop(1,ton(c,-.5));x.lineWidth=2;daire(x,X,Y,r,g);x.lineWidth=2.5;}
var TUR={
  insan:function(x,c,a,b,r){
    x.translate(0,-M.abs(b)*1.5);
    if(c.pel)dolu(x,[[-8,-27],[-22,-3+a*2],[-5,-4],[10,-5],[8,-27]],r(c.pel));
    if(c.bas==='kukuleta'||c.bas==='maske'||c.bas==='cadi'||c.bas==='olukral'){ // uzun cüppe
      dolu(x,[[-13,0],[-10,-26],[10,-26],[14,0],[7,-3],[0,1],[-7,-3]],r(c.g));x.fillStyle=c.cz||'#e0b040';x.fillRect(-11,-12,22,4);x.fillStyle='rgba(0,0,0,.2)';cokgen(x,[[-13,0],[-10,-26],[-3,-26],[-5,0]]);x.fill();
    }else{
      bacak(x,-4,a,6,11,r(c.b));bacak(x,5,-a,6,11,r(c.b));x.fillStyle=r(c.g);O.kutu(x,-11,-25,22,18,7);x.fill();x.stroke();
      if(c.bas==='kafatas'){[-20,-16,-12].forEach(function(y){cizgi(x,[[-7,y],[7,y]],2,'rgba(40,36,28,.6)',0);});}
      else if(c.bas==='sargi'){[[-10,-21,10,-18],[-10,-14,10,-12]].forEach(function(q){cizgi(x,[[q[0],q[1]],[q[2],q[3]]],1.8,'rgba(110,90,50,.65)',0);});}
      else{x.fillStyle=c.cz||'rgba(0,0,0,.3)';x.fillRect(-10,-13,20,4);if(c.bas==='korsan')[-22,-18].forEach(function(y){x.fillRect(-9,y,18,2.2);});}
    }
    if(c.kal){x.fillStyle=r(c.kal);if(c.bas==='migfer'||c.bas==='tas')cokgen(x,[[-15,-25],[-3,-25],[-3,-13],[-9,-7],[-15,-13]]);else cokgen(x,[[-17,-27],[-2,-27],[-2,-12],[-9,-4],[-17,-12]]);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.55)';x.fillRect(-11,-24,3,12);}
    if(c.el==='asa'){cizgi(x,[[8,-20],[17,-18+a*2]],4,r(c.t));cizgi(x,[[18,2],[18,-42]],3,'#8a5a33');kafes(x,18,-46,7,c.ur);}
    else if(c.el==='fici'){x.save();x.translate(14,-16);x.rotate(a*.12);x.fillStyle='#8a5326';O.kutu(x,-8,-11,18,22,6);x.fill();x.stroke();cizgi(x,[[-8,-5],[10,-5]],2.4,'#5b6874',0);cizgi(x,[[-8,5],[10,5]],2.4,'#5b6874',0);cizgi(x,[[1,-11],[4,-18]],1.8,'#f4ead6',0);daire(x,4.5,-19,2.6+M.abs(a),'#ffb41f',0);x.restore();}
    else if(SILAH[c.el]){x.save();x.translate(12,-17);x.rotate(-.5+a*.35);x.lineWidth=2;SILAH[c.el](x);x.restore();x.lineWidth=2.5;}
    KAFA[c.bas](x,c,r);
  },
  hayvan:function(x,c,a,b,r){
    [[-11,a],[-6,-a],[8,-a],[12,a]].forEach(function(q){bacak(x,q[0],q[1],4.5,12,r(ton(c.t,-.2)));});x.translate(0,-M.abs(a)*2);
    if(c.alv)[-14,-6,2].forEach(function(X,i){dolu(x,[[X-5,-22],[X-4,-36-a*3*(i%2?1:-1)],[X+5,-22]],i%2?'#ffd24a':'#ff8a3c');});
    dolu(x,[[-15,-19],[-29,-28+a*4],[-17,-13]],r(c.t));oval(x,-1,-17,17,9,r(c.t),1,-.05);oval(x,0,-13,12,4,r(c.g),0);
    dolu(x,[[9,-30],[8,-39],[15,-32]],r(c.t));oval(x,15,-25,9.5,8.5,r(c.t),1,.2);dolu(x,[[20,-28],[31,-22],[20,-18]],r(c.t));daire(x,30,-22.5,2.4,'#1a2026',0);goz(x,17,-27,2.8,c.gz);x.fillStyle='#fff';cokgen(x,[[22,-20],[24,-16],[26,-20.5]]);x.fill();
  },
  ucan:function(x,c,a,b,r){
    [-1,1].forEach(function(s){var h=a*13;dolu(x,[[s*6,-30],[s*20,-38-h],[s*34,-30-h*1.2],[s*27,-24-h*.6],[s*20,-27-h*.2],[s*14,-19]],r(c.g));});
    if(c.by){dolu(x,[[-7,-38],[-13,-50],[-1,-42]],'#e8e2d4');dolu(x,[[5,-42],[14,-51],[10,-38]],'#e8e2d4');dolu(x,[[-6,-20],[-18,-8+a*2],[-15,-18]],r(c.t));}
    else{dolu(x,[[-9,-36],[-9,-48],[-1,-39]],r(c.t));dolu(x,[[9,-36],[9,-48],[1,-39]],r(c.t));}
    oval(x,0,-29,11.5,12,r(c.t));goz(x,-3,-31,3.4,c.by?'#ff8a3c':0);goz(x,5,-31,3.4,c.by?'#ff8a3c':0);x.fillStyle='#fff';cokgen(x,[[-3,-23],[-1.5,-18],[0,-23]]);x.fill();cokgen(x,[[3,-23],[4.5,-18],[6,-23]]);x.fill();
  },
  kus:function(x,c,a,b,r){
    var h=a*14;dolu(x,[[2,-30],[-10,-44-h],[-26,-46-h*1.3],[-18,-34-h*.6],[-12,-24]],r(c.g));
    dolu(x,[[-12,-26],[-30,-24],[-28,-17],[-12,-18]],r(c.g));oval(x,0,-24,15,10,r(c.t),1,-.15);oval(x,3,-19,9,4.5,ton(c.t,.25),0);
    cizgi(x,[[-2,-14],[-4,-9]],2,'#e8a83c',0);cizgi(x,[[4,-14],[3,-9]],2,'#e8a83c',0);
    daire(x,15,-32,8.5,r(c.ba));dolu(x,[[21,-35],[34,-29],[21,-26]],c.ga);goz(x,17,-34,3,c.gz);
    dolu(x,[[4,-29],[-6,-42-h],[-20,-40-h*1.4],[-14,-28-h*.4],[-6,-20]],r(c.g));
  },
  bocek:function(x,c,a,b,r){
    var i,n=c.ay?4:3;
    for(i=0;i<n;i++){var X=-11+i*(22/(n-1)),o=(i%2?a:-a)*3;cizgi(x,[[X,-11],[X-9+o,-19+(c.ay?-5:0)],[X-13+o,-1]],2.6,r(c.g));cizgi(x,[[X,-11],[X+9-o,-18+(c.ay?-5:0)],[X+13-o,-1]],2.6,r(c.g));}
    x.lineWidth=2.5;
    if(c.kuy){cizgi(x,[[-14,-13],[-24,-20],[-25,-32+a],[-15,-38+a]],5,r(c.t));dolu(x,[[-17,-41+a],[-6,-36+a],[-15,-34+a]],'#f4ead6');}
    oval(x,c.ay?-8:-2,-14,c.ay?15:17,c.ay?12:10.5,r(c.t));oval(x,c.ay?-11:-5,-19,8,3.6,'rgba(255,255,255,.28)',0,-.2);
    if(c.is)dolu(x,[[-14,-20],[-8,-14],[-14,-8],[-3,-8],[-8,-14],[-3,-20]],c.is);
    if(c.ay)oval(x,9,-13,8.5,7.5,r(c.t));
    if(c.kis)[-1,1].forEach(function(s){cizgi(x,[[12,-12],[22,-13+s*6]],3.6,r(c.t));oval(x,27,-14+s*8+a,6.5,4.6,r(c.t),1,s*.3);x.fillStyle='#1a2026';cokgen(x,[[28,-14+s*8+a],[35,-17+s*8+a],[35,-12+s*8+a]]);x.fill();});
    if(c.kri)[[-10,-22,-14,-36],[-1,-24,1,-40],[7,-22,13,-33]].forEach(function(q){dolu(x,[[q[0]-4,q[1]+3],[q[2],q[3]],[q[0]+4,q[1]+3]],'#d8b8ff');});
    var gx=c.ay?11:9;goz(x,gx,-17,c.ay?2.6:3.2,c.is);goz(x,gx+6,-16,c.ay?2.6:3.2,c.is);if(c.ay){x.fillStyle='#f4ead6';cokgen(x,[[12,-8],[14,-2],[16,-8]]);x.fill();}
  },
  dev:function(x,c,a,b,r){
    x.translate(0,-M.abs(b)*2);bacak(x,-10,a*.8,13,20,r(c.b));bacak(x,11,-a*.8,13,20,r(c.b));x.lineWidth=3;
    oval(x,0,-36,26,24,r(c.t));oval(x,5,-32,17,16,r(c.g),0);dolu(x,[[-24,-24],[24,-24],[18,-10],[8,-16],[0,-9],[-9,-16],[-18,-11]],c.ku);
    if(c.ek==='lav'){[[-16,-46,-8,-38,-14,-30],[14,-50,8,-42,16,-34]].forEach(function(q){cizgi(x,[[q[0],q[1]],[q[2],q[3]],[q[4],q[5]]],3,'#ff8a3c',0);});}
    if(c.ek==='kristal')[[-18,-54,-30,-72],[-8,-58,-12,-78],[18,-54,30,-70]].forEach(function(q){dolu(x,[[q[0]-6,q[1]+4],[q[2],q[3]],[q[0]+6,q[1]+3]],'#e6c8ff');});
    if(c.ek==='tuy'){x.strokeStyle='rgba(90,120,150,.6)';x.lineWidth=2;for(var i=0;i<7;i++){x.beginPath();x.moveTo(-18+i*6,-50+(i%2)*8);x.lineTo(-20+i*6,-42+(i%2)*8);x.stroke();}x.strokeStyle='#1a2026';x.lineWidth=3;}
    x.save();x.translate(24,-40);x.rotate(-.35+a*.3);
    if(c.ek==='boga'){cizgi(x,[[-6,0],[34,0]],5,'#8a5a33');dolu(x,[[24,-3],[20,-20],[40,-16],[42,0],[40,16],[20,20],[24,3]],'#c9d2da');}
    else{dolu(x,[[-4,4],[-4,-4],[26,-11],[38,-7],[38,7],[26,11]],c.ek==='lav'?'#33241f':c.ek==='kristal'?'#c9a8ff':c.ek==='tuy'?'#bfe4f5':'#6b4426');x.lineWidth=2;[[28,-12],[34,10],[38,-2]].forEach(function(q){daire(x,q[0],q[1],3.2,c.ek==='lav'?'#ff8a3c':'#dfe7ee');});}
    x.restore();cizgi(x,[[16,-48],[26,-40]],11,r(c.t));x.lineWidth=3;
    if(c.ek==='yaprak')[[-9,-76,11],[6,-82,13],[17,-74,10]].forEach(function(q){daire(x,q[0],q[1],q[2],c.ku);});
    oval(x,4,-65,16,14,r(c.t));
    if(c.ek==='boga'){dolu(x,[[-8,-72],[-24,-80],[-21,-92],[-13,-82],[-1,-77]],'#f4ead6');dolu(x,[[14,-76],[28,-81],[27,-93],[20,-84],[10,-79]],'#f4ead6');oval(x,12,-57,10,7,r(c.g));daire(x,9,-57,1.8,'#1a2026',0);daire(x,15,-57,1.8,'#1a2026',0);}
    else if(c.ek!=='yaprak'&&c.ek!=='tuy'){dolu(x,[[-8,-74],[-19,-87],[-1,-78]],c.ek==='kristal'?'#e6c8ff':'#f0e4c8');dolu(x,[[12,-77],[24,-88],[18,-71]],c.ek==='kristal'?'#e6c8ff':'#f0e4c8');}
    var gr=c.ek==='lav'?'#ffd24a':c.ek==='kristal'?'#ff7af0':0;goz(x,3,-67,4,gr);goz(x,13,-67,4,gr);
    if(c.ek!=='boga'){oval(x,8,-57,9,3.5,'#3b1010',0);x.fillStyle='#fff';cokgen(x,[[1,-57],[3,-64],[6,-57]]);x.fill();cokgen(x,[[11,-57],[13,-64],[16,-57]]);x.fill();}
    x.lineWidth=3;x.beginPath();x.moveTo(-2,-74);x.lineTo(7,-71);x.lineTo(17,-74);x.stroke();
  },
  golem:function(x,c,a,b,r){
    var C=c.pal;x.translate(0,-M.abs(b)*2.5);x.lineWidth=3;function tasl(p,q){dolu(x,p,r(q));}
    tasl([[-24,0],[-26,-18],[-12,-24],[-4,-14],[-5,0]].map(function(q){return[q[0]+a*5,q[1]];}),C[0]);tasl([[6,0],[5,-16],[16,-24],[27,-16],[26,0]].map(function(q){return[q[0]-a*5,q[1]];}),C[0]);
    tasl([[-38,-50],[-48,-36+a*4],[-44,-14+a*5],[-30,-12+a*5],[-26,-34]],C[0]);tasl([[-34,-46],[-30,-74],[-8,-84],[16,-82],[34,-66],[34,-38],[18,-18],[-16,-18]],C[0]);
    x.fillStyle=C[1];cokgen(x,[[-28,-66],[-8,-80],[12,-78],[4,-62],[-18,-54]]);x.globalAlpha=.55;x.fill();x.globalAlpha=1;
    cizgi(x,[[-18,-44],[-6,-38],[-2,-26]],3.5,C[2],0);cizgi(x,[[-6,-38],[6,-46],[20,-40]],3.5,C[2],0);
    tasl([[2,-78],[0,-98],[14,-106],[32,-98],[34,-82],[20,-72]],C[1]);x.fillStyle=C[2];cokgen(x,[[10,-90],[18,-87],[10,-85]]);x.fill();cokgen(x,[[22,-87],[31,-90],[30,-85]]);x.fill();x.lineWidth=2.5;x.beginPath();x.moveTo(8,-95);x.lineTo(19,-90);x.lineTo(32,-95);x.stroke();x.fillStyle='#1a2026';x.fillRect(13,-80,14,3.5);
    x.lineWidth=3;tasl([[24,-64],[40,-60],[50,-42-a*5],[52,-20-a*6],[38,-12-a*6],[30,-26]],C[1]);x.beginPath();x.moveTo(36,-22-a*6);x.lineTo(50,-24-a*6);x.stroke();
  },
  ejder:function(x,c,a,b,r){
    var p=c.pal,R0=r(p[0]),R1=r(p[1]),k='#1a2026',i;x.lineWidth=3;
    function kanat(y,q){x.fillStyle=q;cokgen(x,[[-6,y],[-22,y-34-a*24],[-52,y-40-a*34],[-44,y-22-a*20],[-58,y-12-a*18],[-40,y-6-a*8],[-34,y+6],[-16,y+3]]);x.fill();x.stroke();x.lineWidth=2;x.beginPath();x.moveTo(-22,y-34-a*24);x.lineTo(-44,y-22-a*20);x.moveTo(-22,y-34-a*24);x.lineTo(-40,y-6-a*8);x.stroke();x.lineWidth=3;}
    x.save();x.translate(14,-4);kanat(-38,p[2]);x.restore();
    x.fillStyle=R0;x.beginPath();x.moveTo(-18,-36);x.bezierCurveTo(-44,-34,-56,-16+a*5,-76,-24+a*9);x.bezierCurveTo(-58,-6+a*4,-40,-10,-16,-16);x.fill();x.stroke();dolu(x,[[-74,-32+a*9],[-88,-24+a*9],[-74,-16+a*9]],p[1]);
    oval(x,0,-28,27,17,R0,1,-.1);oval(x,4,-20,18,8,p[4],0,-.1);x.strokeStyle='rgba(20,20,30,.4)';x.lineWidth=1.5;for(i=-2;i<4;i++){x.beginPath();x.moveTo(i*6,-27);x.lineTo(i*6+2,-13);x.stroke();}x.strokeStyle=k;x.lineWidth=3;
    [[-10,-12],[12,-12]].forEach(function(q){oval(x,q[0],q[1]+a*1.5,6,7,R0);x.lineWidth=1.5;dolu(x,[[q[0]+2,q[1]+5],[q[0]+9,q[1]+10],[q[0]+1,q[1]+9]],'#f4ead6');x.lineWidth=3;});
    x.fillStyle=R0;x.beginPath();x.moveTo(14,-40);x.quadraticCurveTo(30,-44,32,-62);x.lineTo(48,-56);x.quadraticCurveTo(44,-30,22,-18);x.closePath();x.fill();x.stroke();
    dolu(x,[[28,-72],[44,-78],[60,-68],[76,-62],[74,-54],[54,-52],[34,-54]],R1);dolu(x,[[56,-56],[74,-56],[70,-48],[54,-49]],'#3b1010');x.fillStyle='#fff';cokgen(x,[[60,-57],[63,-51],[66,-57]]);x.fill();cokgen(x,[[68,-57],[70,-52],[73,-57]]);x.fill();
    dolu(x,[[34,-74],[18,-90],[42,-78]],'#f4ead6');daire(x,71,-61,1.8,k,0);goz(x,50,-67,4);
    kanat(-38,p[3]);x.lineWidth=2;[[-12,-44],[0,-46],[11,-45]].forEach(function(q){dolu(x,[[q[0]-5,q[1]+3],[q[0],q[1]-8],[q[0]+5,q[1]+3]],p[1]);});
  },
  solucan:function(x,c,a,b,r){
    oval(x,-2,-1,24,6,'rgba(90,60,30,.55)',0);[[-17,-6,9],[-10,-15+a*2,11],[-1,-25+a*2,12],[8,-34+a*3,12.5]].forEach(function(q,i){daire(x,q[0],q[1],q[2],r(i%2?c.g:c.t));});
    x.save();x.translate(14,-38+a*3);x.rotate(-.35);oval(x,0,0,7,10.5,'#5b1a1a');for(var i=0;i<7;i++){var A=i*.9;x.fillStyle='#fff';cokgen(x,[[M.cos(A)*7,M.sin(A)*10],[M.cos(A+.35)*7,M.sin(A+.35)*10],[M.cos(A+.17)*3.5,M.sin(A+.17)*5]]);x.fill();}x.restore();goz(x,3,-43+a*3,2.8);
  },
  anas:function(x,c,a,b,r){
    for(var i=0;i<5;i++){x.beginPath();x.moveTo(-12+i*6,-26);x.quadraticCurveTo(-16+i*6+a*5,-14,-11+i*6-a*4,-3-(i%2)*5);x.strokeStyle=r(i%2?c.g:c.t);x.lineWidth=3;x.stroke();}x.strokeStyle='#1a2026';x.lineWidth=2.5;
    var w=19+a*2;x.fillStyle=r(c.t);x.beginPath();x.moveTo(-w,-25);x.bezierCurveTo(-w,-54,w,-54,w,-25);x.quadraticCurveTo(w*.6,-20,w*.3,-25);x.quadraticCurveTo(0,-20,-w*.3,-25);x.quadraticCurveTo(-w*.6,-20,-w,-25);x.fill();x.stroke();oval(x,-7,-41,5,3,'rgba(255,255,255,.65)',0,-.5);daire(x,4,-43,2.5,r(c.g),0);daire(x,11,-36,2,r(c.g),0);goz(x,1,-32,3.6);goz(x,10,-32,3.6);
  },
  kaplum:function(x,c,a,b,r){
    [[-22,a],[18,-a]].forEach(function(q){bacak(x,q[0],q[1]*.6,12,14,r(c.t));});x.lineWidth=3;
    x.fillStyle=r(c.t);x.beginPath();x.moveTo(22,-22);x.quadraticCurveTo(34,-26,34,-38);x.lineTo(50,-36);x.quadraticCurveTo(48,-12,24,-10);x.closePath();x.fill();x.stroke();oval(x,44,-41,12,10,r(c.t));goz(x,47,-44,3.6);cizgi(x,[[48,-35],[55,-36]],2,'#1a2026',0);dolu(x,[[-34,-16],[-48,-8],[-32,-9]],r(c.t));
    x.fillStyle=r(c.g);x.beginPath();x.moveTo(-38,-14);x.bezierCurveTo(-38,-72,32,-72,34,-14);x.closePath();x.fill();x.stroke();x.fillStyle=r('#a07c48');[[-14,-28,10],[10,-30,10],[-2,-47,9],[-27,-20,5],[25,-20,5]].forEach(function(q){cokgen(x,[0,1,2,3,4,5].map(function(i){return[q[0]+M.cos(i*1.047)*q[2],q[1]+M.sin(i*1.047)*q[2]];}));x.fill();x.lineWidth=2;x.stroke();});x.lineWidth=3;x.fillStyle=r('#c9a86a');O.kutu(x,-40,-17,76,8,4);x.fill();x.stroke();
  },
  kraken:function(x,c,a,b,r){
    [[-1,-40,-26,-30],[-1,-26,-12,-18],[1,18,-10,12],[1,36,-24,28],[-1,-58,-44,-46],[1,54,-46,44]].forEach(function(q,i){var s=i%2?a:-a;x.beginPath();x.moveTo(q[0]*10,-30);x.bezierCurveTo(q[3],-8,q[1],-4,q[1],q[2]-8+s*6);x.strokeStyle='#1a2026';x.lineWidth=15;x.stroke();x.strokeStyle=r(i%2?c.t:ton(c.t,-.15));x.lineWidth=11;x.stroke();daire(x,q[1],q[2]-8+s*6,5.4,r(c.g),0);});
    x.strokeStyle='#1a2026';x.lineWidth=3;x.fillStyle=r(c.t);x.beginPath();x.moveTo(-24,-24);x.bezierCurveTo(-34,-60,-22,-100,0,-102);x.bezierCurveTo(24,-100,36,-60,26,-24);x.quadraticCurveTo(0,-8,-24,-24);x.fill();x.stroke();
    x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.ellipse(-9,-82,6,12,.4,0,7);x.fill();[[-14,-64,4],[16,-76,3.4],[10,-90,3]].forEach(function(q){daire(x,q[0],q[1],q[2],r(c.g),0);});goz(x,-2,-48,7);goz(x,16,-48,7);x.lineWidth=3;x.beginPath();x.moveTo(-10,-60);x.lineTo(4,-55);x.moveTo(24,-60);x.lineTo(12,-55);x.stroke();dolu(x,[[2,-34],[13,-34],[8,-24]],'#2a1830');
  },
  kardan:function(x,c,a,b,r){
    daire(x,0,-13,14,r(c.t));daire(x,1,-32,11,r(c.t));daire(x,3,-48,9,r(c.t));oval(x,-5,-18,5,3,'rgba(120,150,180,.3)',0);cizgi(x,[[-9,-34],[-22,-42+a*4]],2.6,'#6b4426');cizgi(x,[[11,-34],[24,-42-a*4]],2.6,'#6b4426');
    x.lineWidth=2;dolu(x,[[6,-48],[19,-45],[6,-44]],'#ff8a3c');daire(x,2,-51,1.8,'#c81e1e',0);daire(x,8,-51,1.8,'#c81e1e',0);[-36,-30,-16].forEach(function(y){daire(x,5,y,1.7,'#1a2026',0);});x.fillStyle='#2b343d';x.fillRect(-4,-66,14,11);x.strokeRect(-4,-66,14,11);x.fillRect(-8,-57,22,3.5);x.strokeRect(-8,-57,22,3.5);x.fillStyle='#c9383a';x.fillRect(-6,-41,16,4.5);
  },
  top:function(x,c,a,b,r){x.translate(0,-11);x.rotate(M.atan2(a,b));daire(x,0,0,10,r(c.t));oval(x,-3,-4,4,2.4,r(c.g),0);oval(x,4,3,3,2,r(c.g),0);},
  hayalet:function(x,c,a,b,r){
    var i;x.globalAlpha=.9;x.fillStyle=r(c.t);x.beginPath();x.moveTo(-15,-8+a*2);x.bezierCurveTo(-19,-56,20,-58,17,-8-a*2);for(i=0;i<4;i++)x.quadraticCurveTo(17-i*8-4,-18+(i%2?a:-a)*3,17-(i+1)*8,-6+(i%2?a:-a)*3);x.closePath();x.fill();x.stroke();x.fillStyle=r(c.g);x.globalAlpha=.45;x.beginPath();x.ellipse(-7,-24,5,15,.1,0,7);x.fill();x.globalAlpha=1;
    cizgi(x,[[13,-26],[25,-30+a*3]],5,r(c.t));[[1,-35],[10,-35]].forEach(function(q){oval(x,q[0],q[1],3.6,5,'#12161c',0);if(c.gz)daire(x,q[0]+.5,q[1],2,c.gz,0);});oval(x,6,-24,3.6,4.6,'#12161c',0);
  },
  kostebek:function(x,c,a,b,r){
    bacak(x,-8,a,6,8,r(c.t));bacak(x,6,-a,6,8,r(c.t));oval(x,-2,-17,18,14,r(c.t));oval(x,1,-11,11,7,ton(c.t,.3),0);dolu(x,[[10,-25],[27,-17],[11,-10]],r(c.t));daire(x,26,-17,4,c.g);x.lineWidth=2;[[12,-34],[4,-35]].forEach(function(q){});goz(x,8,-23,2.6);
    cizgi(x,[[8,-12],[17,-6+a*3]],5,r(c.t));[-3,0,3].forEach(function(y){cizgi(x,[[18,-6+a*3],[25,-5+y+a*3]],2,'#f4ead6');});dolu(x,[[-9,-27],[2,-38],[11,-27]],'#ffb41f');daire(x,3,-31,3,'#fff6c0');
  },
  ates:function(x,c,a,b,r){
    [[c.t,1],[c.g,.68],['#fff6d0',.38]].forEach(function(q,i){var s=q[1];x.fillStyle=r(q[0]);x.beginPath();x.moveTo(0,-4);x.bezierCurveTo(-26*s,-6,-22*s,-30*s-6,-10*s+a*3,-40*s-4);x.quadraticCurveTo(-8*s,-30*s,-2*s,-32*s);x.quadraticCurveTo(0,-46*s,8*s-a*3,-54*s-2);x.quadraticCurveTo(8*s,-40*s,14*s,-36*s);x.bezierCurveTo(26*s,-20*s-4,18*s,-4,0,-4);x.fill();if(!i)x.stroke();});
    [[-3,-19],[6,-19]].forEach(function(q){oval(x,q[0],q[1],2.8,4,'#3b1010',0);});oval(x,2,-11,3.4,2,'#3b1010',0);
  },
  damla:function(x,c,a,b,r,buz){
    var w=23+a*3,h=32-a*4,g=x.createRadialGradient(-6,-h*.75,3,0,-h*.5,w*1.2);g.addColorStop(0,buz?'#e0fbff':'#ffe6a0');g.addColorStop(.5,r(c.o));g.addColorStop(1,buz?'#3f9fb5':c.g);x.fillStyle=g;x.lineWidth=3;
    x.beginPath();x.moveTo(-w,0);x.bezierCurveTo(-w-3,-h*.8,-w*.6,-h*1.15,0,-h*1.12);x.bezierCurveTo(w*.6,-h*1.15,w+3,-h*.8,w,0);x.quadraticCurveTo(w*.6,4,w*.3,0);x.quadraticCurveTo(0,5,-w*.3,0);x.quadraticCurveTo(-w*.6,4,-w,0);x.fill();x.stroke();
    oval(x,-w*.42,-h*.82,6,3.5,'rgba(255,255,255,.55)',0,-.6);[[-11,-12,5],[13,-7,4],[-2,-5,3]].forEach(function(q){oval(x,q[0],q[1],q[2],q[2]*.6,'rgba(60,20,10,.6)',0);});goz(x,0,-h*.58,5);goz(x,12,-h*.58,5);oval(x,7,-h*.3,7,3.5,'#3b1010',0);
  }
};
// Panel simgeleri
function kuleSimge(i,s,d,en){
  var c=document.createElement('canvas'),y=c.getContext('2d'),b=en||220,o=b/110,g=K[i].gor[0],z=M.min(1.75,104/(ust(i,s||1)+22+(g==='ocak'?14:DON[g]?25:g==='buz'||g==='ayna'?47:g==='diken'||g==='girdap'||g==='kus'?32:43)));c.width=c.height=b;s=s||1;
  y.setTransform(z*o,0,0,z*o,(DON[g]?51:55)*o,(107-22*z)*o);y.lineJoin=y.lineCap='round';govde(y,i,s,d||0);hareket(y,i,s,.35);
  if(DON[g]){y.translate(0,-ust(i,s)-4);y.rotate(-.5);silah(y,i,s);}return c;
}
function dusSimge(t,en){
  var c=document.createElement('canvas'),y=c.getContext('2d'),b=en||180,o=b/90,h=boy(t),q=olcu(t),z=M.min(80/h,84/(q[0]*.86)),s=D[t].c.k==='ejder'?45+4*z:D[t].c.k==='dev'?41:D[t].c.k==='kaplum'?43:44;
  c.width=c.height=b;y.setTransform(z*o,0,0,z*o,s*o,(45+h*z*.5)*o);y.lineJoin=y.lineCap='round';canavar(y,t,1,false);return c;
}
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
  for(i=0;i<KW*KH;i++){c=i%KW;r=M.floor(i/KW);if(b.dolu[k=c+','+r]||h(i,9)>.24)continue;var s=.75+h(i,6)*.35;x.save();x.translate(c*B+30+(h(i,7)-.5)*16,r*B+34);x.scale(s,s);sus(x,T,h(i,5));x.restore();}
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
function kale(x){
    x.translate(0,58);x.strokeStyle='#1d232b';x.lineWidth=2.5;x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(6,2,56,14,0,0,7);x.fill();
    function kl(X,w,h,c){var g=x.createLinearGradient(X,0,X+w,0);g.addColorStop(0,'#cfd8df');g.addColorStop(.5,c);g.addColorStop(1,'#6d7985');x.fillStyle=g;x.fillRect(X,-h,w,h);x.strokeRect(X,-h,w,h);for(var i=0;i<3;i++){x.fillStyle='#c3ccd4';x.fillRect(X-2+i*(w+4)/3+1,-h-9,(w+4)/3-4,10);x.strokeRect(X-2+i*(w+4)/3+1,-h-9,(w+4)/3-4,10);}}
    kl(-22,44,74,'#a7b2bd');kl(-50,30,52,'#9aa6b1');kl(20,30,52,'#9aa6b1');
    x.fillStyle='#3b2416';x.beginPath();x.moveTo(-13,0);x.lineTo(-13,-24);x.arc(0,-24,13,M.PI,0);x.lineTo(13,0);x.fill();x.stroke();x.strokeStyle='#8a5a33';x.lineWidth=2;[-6,0,6].forEach(function(X){x.beginPath();x.moveTo(X,0);x.lineTo(X,-33);x.stroke();});
    x.fillStyle='#20303f';[[-38,-34],[32,-34],[-4,-58]].forEach(function(p){O.kutu(x,p[0],p[1],7,13,3);x.fill();});
    x.strokeStyle='#1d232b';x.lineWidth=3;x.beginPath();x.moveTo(0,-82);x.lineTo(0,-112);x.stroke();x.lineWidth=2;x.fillStyle='#e8503f';x.beginPath();x.moveTo(1,-112);x.quadraticCurveTo(14,-118,28,-108);x.quadraticCurveTo(16,-102,1,-96);x.fill();x.stroke();
}
O.savCiz={cokgen:cokgen,ust:ust,govde:govde,hareket:hareket,silah:silah,DON:DON,canavar:canavar,boy:boy,olcu:olcu,kale:kale,zemin:zemin,hava:hava,TEMA:TEMA,dugum:dugum,dunyaZemin:dunyaZemin,yildiz:yildiz,kuleSimge:kuleSimge,dusSimge:dusSimge};
})();
