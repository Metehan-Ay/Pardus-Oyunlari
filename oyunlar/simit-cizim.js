/* Simit Fırını'nın çizimleri. Her yapı ortası (0,0) olan 64×64 alana çizilir. */
(function(){
var KN='#2b1a10';
function c(x,n,r){x.beginPath();n.forEach(function(p,i){x[i?'lineTo':'moveTo'](p[0],p[1]);});x.closePath();x.fillStyle=r;x.fill();x.stroke();}
function k(x,X,Y,w,h,r,f){O.kutu(x,X,Y,w,h,r);x.fillStyle=f;x.fill();x.stroke();}
function d(x,X,Y,r,f,ry){x.beginPath();x.ellipse(X,Y,r,ry||r,0,0,7);x.fillStyle=f;x.fill();x.stroke();}
function cg(x,n,w,r){x.beginPath();n.forEach(function(p,i){x[i?'lineTo':'moveTo'](p[0],p[1]);});x.lineWidth=w+3;x.strokeStyle=KN;x.stroke();x.lineWidth=w;x.strokeStyle=r;x.stroke();x.lineWidth=2.2;x.strokeStyle=KN;}
function mini(x,X,Y,r){x.lineWidth=r*.75+2;x.strokeStyle=KN;x.beginPath();x.arc(X,Y,r,0,7);x.stroke();x.lineWidth=r*.75;x.strokeStyle='#c9772b';x.stroke();x.lineWidth=r*.3;x.strokeStyle='#eeb25c';x.beginPath();x.arc(X,Y-r*.08,r,3.3,6.1);x.stroke();x.lineWidth=2.2;x.strokeStyle=KN;}
var CIZ=[
 function(x){ // El
  x.beginPath();x.moveTo(-7,-26);x.quadraticCurveTo(0,-31,4,-25);x.lineTo(5,-4);x.quadraticCurveTo(12,-8,14,-1);x.quadraticCurveTo(21,-4,22,4);x.quadraticCurveTo(28,3,27,12);x.quadraticCurveTo(27,24,18,28);x.lineTo(-6,28);x.quadraticCurveTo(-14,20,-23,8);x.quadraticCurveTo(-21,-1,-13,4);x.lineTo(-7,10);x.closePath();x.fillStyle='#ffe0bd';x.fill();x.stroke();x.beginPath();x.moveTo(5,-4);x.lineTo(5,8);x.moveTo(14,-1);x.lineTo(14,9);x.moveTo(22,4);x.lineTo(21,11);x.stroke();k(x,-8,23,28,8,3,'#e8503f');},
 function(x){ // Çırak
  k(x,-19,10,38,20,9,'#f2f5f7');c(x,[[-8,10],[8,10],[0,20]],'#e8503f');d(x,0,-3,15,'#f0c08f',16);x.fillStyle='#4a2c16';x.beginPath();x.arc(0,-5,15.5,3.3,6.12);x.fill();x.beginPath();x.moveTo(-13,-13);x.quadraticCurveTo(-26,-30,-9,-29);x.quadraticCurveTo(0,-38,9,-29);x.quadraticCurveTo(26,-30,13,-13);x.closePath();x.fillStyle='#fff';x.fill();x.stroke();x.fillStyle=KN;x.beginPath();x.arc(-5,-2,2,0,7);x.arc(5,-2,2,0,7);x.fill();x.lineWidth=3;x.strokeStyle='#4a2c16';x.beginPath();x.moveTo(-8,5);x.quadraticCurveTo(-3,2,0,5);x.quadraticCurveTo(3,2,8,5);x.stroke();x.lineWidth=2.2;x.strokeStyle=KN;},
 function(x){ // Simit arabası
  k(x,-27,-2,50,18,3,'#d9362c');x.fillStyle='#ffd24a';x.fillRect(-26,3,48,3);k(x,-24,-22,44,20,2,'#bfe4f2');for(var i=0;i<3;i++)mini(x,-15+i*13,-8,4);mini(x,-8,-15,4);mini(x,5,-15,4);c(x,[[-29,-22],[-24,-31],[20,-31],[25,-22]],'#f2f5f7');x.fillStyle='#d9362c';for(i=0;i<3;i++){x.beginPath();x.moveTo(-20+i*15,-30);x.lineTo(-13+i*15,-30);x.lineTo(-13+i*16,-23);x.lineTo(-22+i*16,-23);x.fill();}cg(x,[[22,4],[30,0]],3,'#8a5a33');[-15,11].forEach(function(X){d(x,X,20,9,'#5b3a1e');d(x,X,20,5.5,'#e2b97a');x.beginPath();x.moveTo(X-5,20);x.lineTo(X+5,20);x.moveTo(X,15);x.lineTo(X,25);x.stroke();});},
 function(x){ // Taş fırın
  x.beginPath();x.moveTo(-28,28);x.lineTo(-28,4);x.bezierCurveTo(-28,-26,28,-26,28,4);x.lineTo(28,28);x.closePath();x.fillStyle='#c46a42';x.fill();x.stroke();k(x,6,-32,11,17,2,'#a5532f');x.strokeStyle='rgba(60,25,10,.4)';x.lineWidth=1.6;x.beginPath();[-8,0,8,16,23].forEach(function(y,i){x.moveTo(-26,y);x.lineTo(26,y);for(var j=-2;j<3;j++){x.moveTo(j*11+(i%2?5:0),y);x.lineTo(j*11+(i%2?5:0),y-7);}});x.stroke();x.strokeStyle=KN;x.lineWidth=2.2;x.beginPath();x.moveTo(-15,24);x.lineTo(-15,8);x.arc(0,8,15,3.14,0);x.lineTo(15,24);x.closePath();x.fillStyle='#2a120a';x.fill();x.stroke();x.fillStyle='#ff7a22';x.beginPath();x.moveTo(-12,23);x.quadraticCurveTo(-12,10,-6,6);x.quadraticCurveTo(-4,12,0,2);x.quadraticCurveTo(4,12,8,8);x.quadraticCurveTo(12,14,12,23);x.fill();x.fillStyle='#ffd24a';x.beginPath();x.moveTo(-6,23);x.quadraticCurveTo(-5,14,0,11);x.quadraticCurveTo(6,16,6,23);x.fill();k(x,-30,24,60,7,2,'#8d98a3');},
 function(x){ // Yel değirmeni
  c(x,[[-14,30],[-9,-8],[9,-8],[14,30]],'#f3ead8');c(x,[[-12,-7],[0,-21],[12,-7]],'#b8452f');k(x,-5,17,10,13,4,'#6b4426');k(x,-3.5,2,7,7,2,'#7fc4e8');x.save();x.translate(0,-9);x.rotate(.5);for(var i=0;i<4;i++){x.rotate(1.5708);cg(x,[[0,0],[0,-22]],1.5,'#8a5a33');k(x,1,-23,9,16,1,'#fff6e0');x.lineWidth=1;x.beginPath();x.moveTo(1,-15);x.lineTo(10,-15);x.moveTo(5.5,-23);x.lineTo(5.5,-7);x.stroke();x.lineWidth=2.2;}d(x,0,0,3.5,'#8a5a33');x.restore();},
 function(x){ // Buğday
  k(x,-29,18,58,12,5,'#8a5a33');[-19,-6,7,20].forEach(function(X,j){var y=j%2?-4:0;x.strokeStyle='#8f7320';x.lineWidth=3;x.beginPath();x.moveTo(X,19);x.quadraticCurveTo(X+2,0,X,-16+y);x.stroke();x.strokeStyle=KN;x.lineWidth=1.6;for(var i=0;i<4;i++)[-1,1].forEach(function(s){x.save();x.translate(X+s*4,-4-i*6+y);x.rotate(s*.5);x.beginPath();x.ellipse(0,0,3.2,5.5,0,0,7);x.fillStyle=i%2?'#ffcf4d':'#f2b32c';x.fill();x.stroke();x.restore();});x.beginPath();x.ellipse(X,-26+y,3,5,0,0,7);x.fillStyle='#ffdf7a';x.fill();x.stroke();x.lineWidth=2.2;});},
 function(x){ // Fabrika
  [[-22,0],[-9,4]].forEach(function(p){k(x,p[0],-24+p[1],9,34,1,'#b8452f');x.fillStyle='#f2f5f7';x.fillRect(p[0]+1,-18+p[1],7,4);x.fillStyle='rgba(220,228,235,.9)';x.beginPath();x.arc(p[0]+6,-29+p[1],4.5,0,7);x.arc(p[0]+12,-30+p[1],3.5,0,7);x.fill();});c(x,[[-29,30],[-29,4],[-12,-7],[-12,4],[6,-7],[6,4],[28,-7],[28,30]],'#8fa1b3');[-23,-9,5].forEach(function(X){k(x,X,11,9,7,1,'#ffd87a');});k(x,17,13,9,17,1,'#4a5561');mini(x,-9,24,3);mini(x,2,24,3);},
 function(x){ // Kamyon
  k(x,-30,-18,38,34,3,'#e8503f');mini(x,-11,-1,9);c(x,[[8,16],[8,-9],[20,-9],[29,3],[29,16]],'#ffd24a');c(x,[[12,-5],[18.5,-5],[25,4],[12,4]],'#bfe4f2');[-18,18].forEach(function(X){d(x,X,18,8,'#22282f');d(x,X,18,3.5,'#c3ccd4');});},
 function(x){ // Liman
  x.fillStyle='#2f86bd';x.beginPath();x.moveTo(-31,14);for(var i=0;i<=8;i++)x.lineTo(-31+i*7.75,14+(i%2?3:0));x.lineTo(31,30);x.lineTo(-31,30);x.fill();c(x,[[-29,4],[30,4],[22,20],[-22,20]],'#b8352a');x.fillStyle='#f2f5f7';x.fillRect(-25,7,50,3);[['#ffb41f',-20,-8],['#3d9be0',-7,-8],['#3fbf7f',-14,-18]].forEach(function(p){k(x,p[1],p[2]+1,13,11,1,p[0]);});k(x,10,-16,13,20,1,'#f2f5f7');k(x,12,-12,9,5,1,'#4a9fd0');k(x,13,-27,7,11,1,'#e8503f');},
 function(x){ // Banka
  c(x,[[-29,-10],[0,-28],[29,-10]],'#e9dfc8');mini(x,0,-16,4.5);k(x,-27,-10,54,5,1,'#cfc2a3');[-22,-9,4,17].forEach(function(X){k(x,X,-5,7,27,2,'#fbf4e2');x.strokeStyle='rgba(90,70,40,.4)';x.lineWidth=1.3;x.beginPath();x.moveTo(X+4.5,-2);x.lineTo(X+4.5,20);x.stroke();x.lineWidth=2.2;x.strokeStyle=KN;});k(x,-29,22,58,7,1,'#cfc2a3');},
 function(x){ // Laboratuvar
  x.beginPath();x.moveTo(-8,-28);x.lineTo(-8,-9);x.lineTo(-24,20);x.quadraticCurveTo(-26,29,-17,29);x.lineTo(13,29);x.quadraticCurveTo(22,29,20,20);x.lineTo(4,-9);x.lineTo(4,-28);x.closePath();x.fillStyle='#d9eef5';x.fill();x.stroke();x.beginPath();x.moveTo(-18,10);x.quadraticCurveTo(-8,5,-2,10);x.quadraticCurveTo(6,14,14,9);x.lineTo(19,20);x.quadraticCurveTo(21,28,13,28);x.lineTo(-17,28);x.quadraticCurveTo(-25,28,-23,20);x.closePath();x.fillStyle='#e58a2e';x.fill();mini(x,-2,20,4.5);k(x,-11,-31,18,5,2,'#8a5a33');x.fillStyle='#ffd87a';[[-12,17,2.4],[9,16,2],[11,23,1.6]].forEach(function(p){x.beginPath();x.arc(p[0],p[1],p[2],0,7);x.fill();});k(x,18,-14,9,27,4,'#d9eef5');k(x,19,-1,7,13,3,'#58d0a0');},
 function(x){ // Uzay istasyonu
  x.save();x.rotate(-.35);k(x,-31,-9,17,18,1,'#2f6fb5');k(x,14,-9,17,18,1,'#2f6fb5');x.lineWidth=1.2;x.strokeStyle='#9fd0f5';x.beginPath();[-25,-20,20,25].forEach(function(X){x.moveTo(X,-8);x.lineTo(X,8);});x.moveTo(-30,0);x.lineTo(-15,0);x.moveTo(15,0);x.lineTo(30,0);x.stroke();x.lineWidth=2.2;x.strokeStyle=KN;k(x,-14,-3,28,6,1,'#8d98a3');k(x,-9,-20,18,40,8,'#e8edf1');d(x,0,-8,5,'#58b8e8');x.fillStyle='#e8503f';x.fillRect(-8,6,16,4);cg(x,[[0,-20],[0,-28]],1.5,'#c3ccd4');d(x,0,-29,2.6,'#ffb41f');x.restore();},
 function(x){ // Zaman kapısı
  k(x,-26,22,52,8,2,'#6d7985');d(x,0,-3,27,'#8a96a3');var g=x.createRadialGradient(0,-3,1,0,-3,20);g.addColorStop(0,'#fff');g.addColorStop(.35,'#b9a0ff');g.addColorStop(1,'#3c1f8c');d(x,0,-3,20,g);x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=2;for(var i=0;i<3;i++){x.beginPath();x.arc(0,-3,6+i*5,i*2,i*2+2.2);x.stroke();}x.strokeStyle=KN;x.lineWidth=3;x.beginPath();x.moveTo(0,-3);x.lineTo(0,-16);x.moveTo(0,-3);x.lineTo(9,2);x.stroke();x.fillStyle='#ffd24a';for(i=0;i<12;i++){x.beginPath();x.arc(Math.cos(i*.5236)*23.5,-3+Math.sin(i*.5236)*23.5,1.9,0,7);x.fill();}x.lineWidth=2.2;},
 function(x){ // Simit gezegeni
  var g=x.createRadialGradient(-7,-9,2,0,0,20);g.addColorStop(0,'#ffe3a0');g.addColorStop(.6,'#dd8f3d');g.addColorStop(1,'#8a4617');d(x,0,0,18,g);x.fillStyle='rgba(255,240,200,.75)';[[-8,-6],[2,-11],[8,-3],[-3,4],[6,9],[-11,6]].forEach(function(p){x.beginPath();x.ellipse(p[0],p[1],2.6,1.5,p[0],0,7);x.fill();});x.save();x.rotate(-.35);x.beginPath();x.ellipse(0,0,29,8,0,-.25,3.4);x.lineWidth=7;x.strokeStyle=KN;x.stroke();x.lineWidth=4;x.strokeStyle='#ffd24a';x.stroke();x.restore();x.lineWidth=2.2;x.strokeStyle=KN;}
];
O.simitYapi=function(x,i){x.lineWidth=2.2;x.strokeStyle=KN;x.lineJoin=x.lineCap='round';CIZ[i](x);};
// Geliştirme simgesi: yapı resmi ve kademe noktaları; y -1 dokunuş, -2 genel
O.simitYuk=function(x,u){
  x.lineJoin=x.lineCap='round';x.lineWidth=2.2;x.strokeStyle=KN;
  if(u.y>=0){x.save();x.scale(.82,.82);CIZ[u.y](x);x.restore();}
  else if(u.y===-1){x.save();x.rotate(-.75);k(x,-18,-8,36,16,5,['#c98d4f','#e0b060','#8a3d1c','#a3afba','#c98d4f','#ffcf3d','#b9a0ff','#58d0e0'][u.e]);k(x,-29,-3.5,11,7,3,'#7a4a26');k(x,18,-3.5,11,7,3,'#7a4a26');x.fillStyle='rgba(255,255,255,.4)';x.fillRect(-14,-5,28,3);x.restore();}
  else{ // ince belli çay
    x.beginPath();x.moveTo(-13,-22);x.quadraticCurveTo(-5,-4,-12,8);x.quadraticCurveTo(-14,20,-7,20);x.lineTo(7,20);x.quadraticCurveTo(14,20,12,8);x.quadraticCurveTo(5,-4,13,-22);x.closePath();x.fillStyle='#e7f2f5';x.fill();x.stroke();x.beginPath();x.moveTo(-10.5,-14);x.quadraticCurveTo(-5,-3,-11,8);x.quadraticCurveTo(-12.5,18.5,-6.5,18.5);x.lineTo(6.5,18.5);x.quadraticCurveTo(12.5,18.5,11,8);x.quadraticCurveTo(5,-3,10.5,-14);x.closePath();x.fillStyle='#b8391a';x.fill();x.fillStyle='rgba(255,255,255,.45)';x.fillRect(-7,2,3,12);x.beginPath();x.ellipse(0,23,22,6,0,0,7);x.fillStyle='#f2f5f7';x.fill();x.stroke();}
  for(var i=0;i<=u.e&&i<5;i++){x.fillStyle='#ffd24a';x.lineWidth=1.3;x.beginPath();x.arc(-22+i*8,28,3,0,7);x.fill();x.stroke();}
};
// Büyük simit; altin: altın simit
O.simitBuyuk=function(x,R,altin){
  var r=R*.36,M=R*.64,i,g,n=R>60;
  x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.arc(R*.04,R*.09,R,0,7);x.arc(R*.04,R*.09,R*.3,0,7,true);x.fill();
  g=x.createRadialGradient(0,0,M-r,0,0,M+r);(altin?['#8f5c00','#ffd23d','#fff3a6','#ffc21f','#9c6200']:['#6d3210','#c36f27','#eaa851','#c4702a','#6a2f0e']).forEach(function(q,j){g.addColorStop([0,.28,.5,.74,1][j],q);});
  x.fillStyle=g;x.beginPath();x.arc(0,0,M+r,0,7);x.moveTo(M-r*.95,0);x.arc(0,0,M-r*.95,0,7,true);x.fill('evenodd');
  x.save();x.beginPath();x.arc(0,0,M+r,0,7);x.moveTo(M-r*.95,0);x.arc(0,0,M-r*.95,0,7,true);x.clip('evenodd');
  for(i=0;i<16;i++){x.save();x.rotate(i*Math.PI/8);x.strokeStyle=altin?'rgba(140,85,0,.5)':'rgba(84,34,6,.55)';x.lineWidth=R*.045;x.beginPath();x.moveTo(M-r,-R*.16);x.quadraticCurveTo(M,-R*.06,M+r,R*.17);x.stroke();x.strokeStyle=altin?'rgba(255,255,220,.6)':'rgba(255,220,150,.4)';x.lineWidth=R*.028;x.beginPath();x.moveTo(M-r,-R*.12);x.quadraticCurveTo(M,-R*.02,M+r,R*.21);x.stroke();x.restore();}
  g=x.createLinearGradient(-R*.6,-R*.8,R*.6,R*.8);g.addColorStop(0,'rgba(255,245,210,.38)');g.addColorStop(.45,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(40,10,0,.45)');x.fillStyle=g;x.fillRect(-R*1.1,-R*1.1,R*2.2,R*2.2);x.restore();
  for(i=0;i<(n?210:26);i++){var A=i*2.39996,q=M+r*.82*Math.sin(i*12.9898+A*3),X=Math.cos(A)*q,Y=Math.sin(A)*q,b=R*(n?.027:.06);x.save();x.translate(X,Y);x.rotate(i*1.7);x.fillStyle='rgba(70,30,5,.5)';x.beginPath();x.ellipse(b*.25,b*.35,b*1.05,b*.6,0,0,7);x.fill();x.fillStyle=altin?'#fffbe0':i%4?'#f8e3b4':'#fff3d2';x.beginPath();x.ellipse(0,0,b,b*.55,0,0,7);x.fill();x.restore();}
};
})();
