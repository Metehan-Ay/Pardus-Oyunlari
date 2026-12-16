/* Simit Fırını'nın çizimleri. Her yapı ortası (0,0) olan 64×64 alana çizilir. */
(function(){
var KN='#2b1a10';
function c(x,n,r){x.beginPath();n.forEach(function(p,i){x[i?'lineTo':'moveTo'](p[0],p[1]);});x.closePath();x.fillStyle=r;x.fill();x.stroke();}
function k(x,X,Y,w,h,r,f){O.kutu(x,X,Y,w,h,r);x.fillStyle=f;x.fill();x.stroke();}
function d(x,X,Y,r,f,ry){x.beginPath();x.ellipse(X,Y,r,ry||r,0,0,7);x.fillStyle=f;x.fill();x.stroke();}
function cg(x,n,w,r){x.beginPath();n.forEach(function(p,i){x[i?'lineTo':'moveTo'](p[0],p[1]);});x.lineWidth=w+3;x.strokeStyle=KN;x.stroke();x.lineWidth=w;x.strokeStyle=r;x.stroke();x.lineWidth=2.2;x.strokeStyle=KN;}
function mini(x,X,Y,r){x.lineWidth=r*.75+2;x.strokeStyle=KN;x.beginPath();x.arc(X,Y,r,0,7);x.stroke();x.lineWidth=r*.75;x.strokeStyle='#c9772b';x.stroke();x.lineWidth=r*.3;x.strokeStyle='#eeb25c';x.beginPath();x.arc(X,Y-r*.08,r,3.3,6.1);x.stroke();x.lineWidth=2.2;x.strokeStyle=KN;}
var SV=0,KOL=['#e8503f','#3d9be0','#3fbf7f','#9a78e8','#e9edf2','#ffc83a'];
function yil5(x,X,Y,r,f){var n=[];for(var i=0;i<10;i++){var q=i%2?r*.45:r,A=i*.6283-1.5708;n.push([X+Math.cos(A)*q,Y+Math.sin(A)*q]);}var l=x.lineWidth;x.lineWidth=1.3;c(x,n,f||'#fff3b0');x.lineWidth=l;}
var CIZ=[
 function(x){ // El
  x.beginPath();x.moveTo(-7,-26);x.quadraticCurveTo(0,-31,4,-25);x.lineTo(5,-4);x.quadraticCurveTo(12,-8,14,-1);x.quadraticCurveTo(21,-4,22,4);x.quadraticCurveTo(28,3,27,12);x.quadraticCurveTo(27,24,18,28);x.lineTo(-6,28);x.quadraticCurveTo(-14,20,-23,8);x.quadraticCurveTo(-21,-1,-13,4);x.lineTo(-7,10);x.closePath();x.fillStyle='#ffe0bd';x.fill();x.stroke();x.beginPath();x.moveTo(5,-4);x.lineTo(5,8);x.moveTo(14,-1);x.lineTo(14,9);x.moveTo(22,4);x.lineTo(21,11);x.stroke();k(x,-8,23,28,8,3,KOL[SV]);if(SV>2)yil5(x,6,27,4);},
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
  var g=x.createRadialGradient(-7,-9,2,0,0,20);g.addColorStop(0,'#ffe3a0');g.addColorStop(.6,'#dd8f3d');g.addColorStop(1,'#8a4617');d(x,0,0,18,g);x.fillStyle='rgba(255,240,200,.75)';[[-8,-6],[2,-11],[8,-3],[-3,4],[6,9],[-11,6]].forEach(function(p){x.beginPath();x.ellipse(p[0],p[1],2.6,1.5,p[0],0,7);x.fill();});x.save();x.rotate(-.35);x.beginPath();x.ellipse(0,0,29,8,0,-.25,3.4);x.lineWidth=7;x.strokeStyle=KN;x.stroke();x.lineWidth=4;x.strokeStyle='#ffd24a';x.stroke();x.restore();x.lineWidth=2.2;x.strokeStyle=KN;},
 function(x){ // Yıldız ocağı
  x.beginPath();x.moveTo(-28,28);x.lineTo(-28,2);x.bezierCurveTo(-28,-30,28,-30,28,2);x.lineTo(28,28);x.closePath();x.fillStyle='#4a3a6b';x.fill();x.stroke();var g=x.createRadialGradient(0,4,2,0,4,21);g.addColorStop(0,'#fff');g.addColorStop(.35,'#ffe27a');g.addColorStop(1,'#e8502a');d(x,0,5,19,g);
  var n=[];for(var i=0;i<10;i++){var r=i%2?6:14,A=i*.6283-1.5708;n.push([Math.cos(A)*r,5+Math.sin(A)*r]);}c(x,n,'#fff6c8');x.fillStyle='#ffd24a';[[-20,-12],[20,-12],[0,-21]].forEach(function(p){x.beginPath();x.arc(p[0],p[1],2.2,0,7);x.fill();});},
 function(x){ // Kara delik
  var g=x.createRadialGradient(0,0,10,0,0,30);g.addColorStop(0,'rgba(255,160,60,.9)');g.addColorStop(.5,'rgba(232,80,63,.5)');g.addColorStop(1,'rgba(90,30,120,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,30,0,7);x.fill();
  x.save();x.rotate(-.35);x.lineWidth=7;x.strokeStyle='#ff9a3c';x.beginPath();x.ellipse(0,0,27,8,0,0,7);x.stroke();x.lineWidth=2.5;x.strokeStyle='#fff0b8';x.stroke();x.lineWidth=2.2;x.strokeStyle=KN;d(x,0,0,14,'#08050d');x.lineWidth=7;x.strokeStyle='#ff9a3c';x.beginPath();x.ellipse(0,0,27,8,0,.25,2.9);x.stroke();x.lineWidth=2.5;x.strokeStyle='#fff0b8';x.stroke();x.restore();x.lineWidth=2.2;x.strokeStyle=KN;mini(x,20,-20,4);},
 function(x){ // Paralel evren
  [[-10,-4,'#58d0e0','#1f6f8a'],[11,6,'#ff9ac0','#a03a78']].forEach(function(p){var g=x.createRadialGradient(p[0]-6,p[1]-8,2,p[0],p[1],20);g.addColorStop(0,'#fff');g.addColorStop(.4,p[2]);g.addColorStop(1,p[3]);x.globalAlpha=.88;d(x,p[0],p[1],19,g);x.globalAlpha=1;});mini(x,-13,-6,6);mini(x,14,8,6);x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(-3,-19);x.lineTo(3,-25);x.moveTo(4,24);x.lineTo(-2,29);x.stroke();x.lineWidth=2.2;x.strokeStyle=KN;},
 function(x){ // Kuantum hamuru
  for(var i=0;i<3;i++){x.save();x.rotate(i*1.0472);x.lineWidth=4.5;x.strokeStyle=KN;x.beginPath();x.ellipse(0,0,29,11,0,0,7);x.stroke();x.lineWidth=2;x.strokeStyle=['#58d0e0','#b48cf2','#8fe05a'][i];x.stroke();x.lineWidth=2.2;x.strokeStyle=KN;d(x,i%2?-29:29,0,4,['#58d0e0','#b48cf2','#8fe05a'][i]);x.restore();}var g=x.createRadialGradient(-4,-5,1,0,0,13);g.addColorStop(0,'#fff6dc');g.addColorStop(1,'#e0b878');d(x,0,0,12,g,11);},
 function(x){ // Galaksi zinciri
  d(x,0,0,29,'#12123a');x.save();x.beginPath();x.arc(0,0,28,0,7);x.clip();x.lineWidth=5;for(var k=0;k<2;k++){x.strokeStyle=k?'#b48cf2':'#7fc4ff';x.beginPath();for(var i=0;i<26;i++){var A=i*.22+k*3.14,r=3+i*1.05;x[i?'lineTo':'moveTo'](Math.cos(A)*r,Math.sin(A)*r*.75);}x.stroke();}x.fillStyle='#fff';[[-18,-12],[14,-18],[20,9],[-9,20],[5,22],[-22,6],[8,-8]].forEach(function(p){x.beginPath();x.arc(p[0],p[1],1.3,0,7);x.fill();});x.restore();x.lineWidth=2.2;x.strokeStyle=KN;mini(x,0,0,6);},
 function(x){ // Büyük Patlama
  for(var i=0;i<14;i++){var A=i*.4488,r=i%2?22:31;c(x,[[Math.cos(A-.34)*13,Math.sin(A-.34)*13],[Math.cos(A)*r,Math.sin(A)*r],[Math.cos(A+.34)*13,Math.sin(A+.34)*13]],['#ffd24a','#e8503f','#ff9ac0'][i%3]);}var g=x.createRadialGradient(0,0,2,0,0,17);g.addColorStop(0,'#fff');g.addColorStop(.6,'#ffe98a');g.addColorStop(1,'#ff9a3c');d(x,0,0,16,g);mini(x,0,0,8);}
];
// Efsane simitlerin renkleri: kenar, gövde, parlak, gövde, kenar
O.SIMITR=[['#8f5c00','#ffd23d','#fff3a6','#ffc21f','#9c6200'],['#5a0614','#d81e3c','#ff9aa8','#c01430','#4a0410'],['#053f22','#17b060','#a6f5c8','#0f9a50','#04331b'],['#0a1f66','#2a5fe0','#a8c8ff','#1f4cc8','#081a55'],['#3a1066','#9a4ae0','#e2c2ff','#8436cc','#300c55'],['#5a6478','#c3d0e2','#ffffff','#aebcd0','#4c566a'],['#6a2c00','#e8861a','#ffdc94','#d9720c','#5c2400'],['#1f6a8a','#8fe0f5','#ffffff','#6fcfe8','#1a5a78'],['#6a0e00','#ff5a1a','#ffe27a','#f03c0a','#5c0a00'],['#05060f','#2a2c5a','#7f88d8','#20224a','#04050c'],['#5f8fa8','#d6f4ff','#ffffff','#bfe8f8','#54829a'],['#3a2a18','#8a8f9c','#f5e9c8','#a8733a','#2e2012'],['#0a3050','#38c0e0','#f0ffff','#b46af0','#28104a'],['#1a0838','#7a3ae0','#ffb0e8','#3a6af0','#0c0828'],['#8f1050','#ff6a3c','#ffffff','#ffd23d','#1a6a8a']];
O.simitRenk=function(n){if(n<15)return O.SIMITR[n];var h=n*47%360;function r(a,d,l){return 'hsl('+(h+a)%360+','+d+'%,'+l+'%)';}return[r(0,75,16),r(0,75,48),r(50,95,84),r(25,80,46),r(0,75,13)];};
// sv: yapı seviyesi. 1 taş kaide, 2 bayrak, 3 fenerler, 4 ışık, 5 altın kaide ve yıldız
O.simitYapi=function(x,i,sv){
  sv=sv||0;SV=i?0:sv;x.lineWidth=2.2;x.strokeStyle=KN;x.lineJoin=x.lineCap='round';
  if(!i||!sv){CIZ[i](x);SV=0;return;}
  if(sv>3){var g=x.createRadialGradient(0,0,8,0,0,36);g.addColorStop(0,sv>4?'rgba(255,225,110,.95)':'rgba(255,240,190,.75)');g.addColorStop(1,'rgba(255,215,100,0)');x.fillStyle=g;x.fillRect(-36,-36,72,72);}
  k(x,-33,27,66,9,2.5,sv>4?'#f2b92e':sv>2?'#d9c6a0':'#b5bcc4');x.lineWidth=1.2;x.strokeStyle='rgba(60,35,10,.45)';x.beginPath();[-20,-7,7,20].forEach(function(X){x.moveTo(X,28);x.lineTo(X,35);});x.stroke();x.lineWidth=2.2;x.strokeStyle=KN;
  x.save();x.translate(0,1);x.scale(.94,.94);CIZ[i](x);x.restore();x.lineWidth=2.2;x.strokeStyle=KN;
  if(sv>1){cg(x,[[-29,27],[-29,-30]],1.6,'#c08a4e');c(x,[[-28,-31],[-13,-26],[-28,-19]],['','','#e8503f','#3d9be0','#9a78e8','#ffc83a'][sv]);}
  if(sv>2)[-31,31].forEach(function(X){if(X>0)cg(x,[[X,27],[X,8]],1.4,'#5c6670');k(x,X-4,X>0?-3:12,8,11,2.5,'#ffe27a');});
  if(sv>4)yil5(x,20,-27,9,'#ffd24a');
};
/* Yapı sırasının arka planı. Seviye arttıkça manzara, flamalar, lambalar, ışıklar ve altın çerçeve eklenir. */
O.simitSokak=function(x,i,sv,w,h,zm,yr){
  var uz=i>10,j,X,g;
  x.fillStyle=sv>3?O.gecis(x,0,h*.75,zm,uz?'#5a3a8a':'#ffd79a'):zm;x.fillRect(0,0,w,h);
  if(uz){x.fillStyle='rgba(255,255,255,'+(sv?.75:.5)+')';for(j=0;j<22+sv*9;j++){var r=sv&&j%7===0?3:2;x.fillRect(j*83%w,j*29%(h-6),r,r);}}
  if(sv)x.save(),x.beginPath(),x.rect(0,0,w,h*.72),x.clip();
  if(sv&&uz){ // gezegenler ve bulutsu
    g=x.createRadialGradient(w*.3,20,4,w*.3,20,150);g.addColorStop(0,'rgba(200,120,255,.4)');g.addColorStop(1,'rgba(90,60,200,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
    [['#e88a5a',.16,24,17],['#7fc4ff',.55,16,10],['#f0d08a',.8,44,22]].forEach(function(q,n){if(n>sv)return;X=(q[1]*w+i*61)%w;x.fillStyle=q[0];x.beginPath();x.arc(X,q[2],q[3],0,7);x.fill();x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.arc(X,q[2],q[3],-.5,2.4);x.fill();if(n===2){x.strokeStyle='rgba(255,235,180,.8)';x.lineWidth=3;x.beginPath();x.ellipse(X,q[2],34,8,-.3,0,7);x.stroke();}});
  }else if(sv&&i===8){ // deniz, ada ve yelkenli
    x.fillStyle='#8fd0ec';x.fillRect(0,0,w,h);x.fillStyle='#6aa87a';x.beginPath();x.ellipse(w*.68,60,110,32,0,0,7);x.fill();[90,330,480].forEach(function(X){x.fillStyle='#fff';x.beginPath();x.moveTo(X,18);x.lineTo(X+22,50);x.lineTo(X,50);x.fill();x.fillStyle='#b8452f';x.fillRect(X-14,52,38,6);});
  }else if(sv&&(i===4||i===5)){ // tepeler ve ağaçlar
    ['#9cc97a','#7fb364'].forEach(function(q,n){x.fillStyle=q;x.beginPath();x.moveTo(0,h);for(X=0;X<=w;X+=20)x.lineTo(X,34+n*14-Math.sin(X/(70-n*18)+n*2+i)*15);x.lineTo(w,h);x.fill();});
    for(j=0;j<9;j++){X=j*67%w+18;x.fillStyle='#6b4a2a';x.fillRect(X-2,46,4,16);x.fillStyle=j%2?'#4d8a4a':'#5f9c52';x.beginPath();x.arc(X,40,11,0,7);x.fill();}
  }else if(sv){ // şehir
    x.fillStyle=i>5?'rgba(30,45,65,.42)':'rgba(140,85,45,.36)';for(j=0;j<17;j++){X=j*35-6;var b=18+(j*37+i*13)%30;x.fillRect(X,h*.72-b,30,b);if((j+i)%4===1){x.beginPath();x.arc(X+15,h*.72-b,14,3.14,0);x.fill();x.fillRect(X+14,h*.72-b-22,2.5,12);}}
    x.fillStyle='rgba(255,224,130,'+(sv>2?.95:.5)+')';for(j=0;j<34;j++)x.fillRect(j*17.3%w+4,h*.72-6-j*23%24,4,5);
  }
  if(sv)x.restore();
  x.fillStyle=yr;x.fillRect(0,h*.72,w,h*.28);
  x.fillStyle='rgba(255,255,255,'+(uz?.4:.16)+')';for(j=0;j<22;j++)x.fillRect(j*83%w,h*.76+j*7%18,uz?2:24,2);
  if(sv>1){ // döşeli yol ve flamalar
    for(j=0;j<w/28;j++){x.fillStyle=j%2?'rgba(255,255,255,.17)':'rgba(0,0,0,.14)';x.fillRect(j*28,h*.72,28,h*.28);}x.fillStyle=sv>4?'#f2b92e':'rgba(255,240,205,.6)';x.fillRect(0,h*.72,w,3);
    x.strokeStyle='rgba(70,40,15,.75)';x.lineWidth=1.5;for(var s=0;s<w;s+=140){x.beginPath();x.moveTo(s,2);x.quadraticCurveTo(s+70,24,s+140,2);x.stroke();for(j=1;j<8;j++){var t=j/8,Y=2*(1-t)*t*22+2;X=s+t*140;if(sv>3){x.fillStyle='rgba(255,230,120,.35)';x.beginPath();x.arc(X,Y+5,8,0,7);x.fill();x.fillStyle=j%2?'#fff3b0':'#ffc24a';x.beginPath();x.arc(X,Y+5,3.6,0,7);x.fill();}else{x.fillStyle=['#e8503f','#ffd24a','#3d9be0','#3fbf7f'][j%4];x.beginPath();x.moveTo(X-6,Y);x.lineTo(X+6,Y);x.lineTo(X,Y+12);x.fill();}}}}
  if(sv>2)for(X=62;X<w;X+=145){ // sokak lambaları
    g=x.createRadialGradient(X,32,2,X,32,34);g.addColorStop(0,'rgba(255,236,150,.85)');g.addColorStop(1,'rgba(255,220,110,0)');x.fillStyle=g;x.fillRect(X-34,0,68,68);x.fillStyle='#39424d';x.fillRect(X-2,38,4,h*.72-34);x.fillRect(X-7,h*.72-2,14,5);x.fillStyle='#fff0a8';O.kutu(x,X-6,24,12,15,3);x.fill();x.strokeStyle='#39424d';x.lineWidth=2;x.stroke();}
  if(sv>4){x.strokeStyle='#f2b92e';x.lineWidth=5;x.strokeRect(3,3,w-6,h-6);x.strokeStyle='#fff2b0';x.lineWidth=1.5;x.strokeRect(4,4,w-8,h-8);}
};
// Geliştirme simgesi: yapı resmi ve kademe noktaları; y -1 dokunuş, -2 genel
O.simitYuk=function(x,u){
  x.lineJoin=x.lineCap='round';x.lineWidth=2.2;x.strokeStyle=KN;
  if(u.y>=0){x.save();x.scale(.82,.82);CIZ[u.y](x);x.restore();}
  else if(u.y===-1){x.save();x.rotate(-.75);k(x,-18,-8,36,16,5,['#c98d4f','#e0b060','#8a3d1c','#a3afba','#c98d4f','#ffcf3d','#b9a0ff','#58d0e0'][u.e]);k(x,-29,-3.5,11,7,3,'#7a4a26');k(x,18,-3.5,11,7,3,'#7a4a26');x.fillStyle='rgba(255,255,255,.4)';x.fillRect(-14,-5,28,3);x.restore();}
  else{ // ince belli çay
    x.beginPath();x.moveTo(-13,-22);x.quadraticCurveTo(-5,-4,-12,8);x.quadraticCurveTo(-14,20,-7,20);x.lineTo(7,20);x.quadraticCurveTo(14,20,12,8);x.quadraticCurveTo(5,-4,13,-22);x.closePath();x.fillStyle='#e7f2f5';x.fill();x.stroke();x.beginPath();x.moveTo(-10.5,-14);x.quadraticCurveTo(-5,-3,-11,8);x.quadraticCurveTo(-12.5,18.5,-6.5,18.5);x.lineTo(6.5,18.5);x.quadraticCurveTo(12.5,18.5,11,8);x.quadraticCurveTo(5,-3,10.5,-14);x.closePath();x.fillStyle='#b8391a';x.fill();x.fillStyle='rgba(255,255,255,.45)';x.fillRect(-7,2,3,12);x.beginPath();x.ellipse(0,23,22,6,0,0,7);x.fillStyle='#f2f5f7';x.fill();x.stroke();}
  for(var i=0;i<=u.e&&i<12;i++){x.fillStyle='#ffd24a';x.lineWidth=1.3;x.beginPath();x.arc(-22+i%6*8,u.e>5&&i<6?20:28,3,0,7);x.fill();x.stroke();}
};
// Büyük simit; altin: altın simit ya da beş renklik dizi
O.simitBuyuk=function(x,R,altin){
  var r=R*.36,M=R*.64,i,g,n=R>60;
  x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.arc(R*.04,R*.09,R,0,7);x.arc(R*.04,R*.09,R*.3,0,7,true);x.fill();
  g=x.createRadialGradient(0,0,M-r,0,0,M+r);(altin?(altin.length?altin:O.SIMITR[0]):['#6d3210','#c36f27','#eaa851','#c4702a','#6a2f0e']).forEach(function(q,j){g.addColorStop([0,.28,.5,.74,1][j],q);});
  x.fillStyle=g;x.beginPath();x.arc(0,0,M+r,0,7);x.moveTo(M-r*.95,0);x.arc(0,0,M-r*.95,0,7,true);x.fill('evenodd');
  x.save();x.beginPath();x.arc(0,0,M+r,0,7);x.moveTo(M-r*.95,0);x.arc(0,0,M-r*.95,0,7,true);x.clip('evenodd');
  for(i=0;i<16;i++){x.save();x.rotate(i*Math.PI/8);x.strokeStyle=altin?'rgba(140,85,0,.5)':'rgba(84,34,6,.55)';x.lineWidth=R*.045;x.beginPath();x.moveTo(M-r,-R*.16);x.quadraticCurveTo(M,-R*.06,M+r,R*.17);x.stroke();x.strokeStyle=altin?'rgba(255,255,220,.6)':'rgba(255,220,150,.4)';x.lineWidth=R*.028;x.beginPath();x.moveTo(M-r,-R*.12);x.quadraticCurveTo(M,-R*.02,M+r,R*.21);x.stroke();x.restore();}
  g=x.createLinearGradient(-R*.6,-R*.8,R*.6,R*.8);g.addColorStop(0,'rgba(255,245,210,.38)');g.addColorStop(.45,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(40,10,0,.45)');x.fillStyle=g;x.fillRect(-R*1.1,-R*1.1,R*2.2,R*2.2);x.restore();
  for(i=0;i<(n?210:26);i++){var A=i*2.39996,q=M+r*.82*Math.sin(i*12.9898+A*3),X=Math.cos(A)*q,Y=Math.sin(A)*q,b=R*(n?.027:.06);x.save();x.translate(X,Y);x.rotate(i*1.7);x.fillStyle='rgba(70,30,5,.5)';x.beginPath();x.ellipse(b*.25,b*.35,b*1.05,b*.6,0,0,7);x.fill();x.fillStyle=altin?'#fffbe0':i%4?'#f8e3b4':'#fff3d2';x.beginPath();x.ellipse(0,0,b,b*.55,0,0,7);x.fill();x.restore();}
};
})();
