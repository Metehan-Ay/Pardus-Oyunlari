/* Uçan Kuş: puan arttıkça gündüz, akşam ve gece değişir; ilerledikçe direkler oynamaya başlar. */
(function(){
// Kuşun tek karesi: f 0-3 kanat konumu. Orta nokta (0,0)
function kusCiz(x,f){
  var k='#4a2c12';x.lineWidth=3;x.strokeStyle=k;
  x.fillStyle='#e8891c';x.beginPath();x.moveTo(-22,-2);x.lineTo(-41,-11);x.lineTo(-37,-2);x.lineTo(-42,6);x.lineTo(-21,7);x.closePath();x.fill();x.stroke(); // kuyruk
  var g=x.createLinearGradient(0,-24,0,24);g.addColorStop(0,'#ffdb4d');g.addColorStop(.55,'#ffbd1f');g.addColorStop(1,'#ee8f14');
  x.fillStyle=g;x.beginPath();x.ellipse(0,0,28,22,0,0,7);x.fill();x.stroke();
  x.save();x.beginPath();x.ellipse(0,0,26.5,20.5,0,0,7);x.clip();x.fillStyle='#fff3cf';x.beginPath();x.ellipse(8,18,16,7,-.1,0,7);x.fill();x.fillStyle='rgba(255,255,255,.38)';x.beginPath();x.ellipse(-6,-15,11,3.5,-.25,0,7);x.fill();x.restore();
  x.fillStyle='#ff9d7a';x.beginPath();x.ellipse(11,6,5,3.2,0,0,7);x.fill(); // yanak
  x.fillStyle='#fff';x.lineWidth=2.5;x.beginPath();x.ellipse(14,-8,9.5,10.5,.1,0,7);x.fill();x.stroke();x.fillStyle='#1b1208';x.beginPath();x.ellipse(17.5,-7.500,4,5,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(19,-9.500,1.7,0,7);x.fill();
  x.strokeStyle=k;x.lineWidth=3;x.beginPath();x.moveTo(4,-21);x.lineTo(12,-18);x.stroke(); // kaş
  x.lineWidth=2.5;x.fillStyle='#d8571c';x.beginPath();x.moveTo(21,6);x.quadraticCurveTo(34,9,38,4);x.quadraticCurveTo(32,15,21,12);x.closePath();x.fill();x.stroke();
  x.fillStyle='#ff8a2b';x.beginPath();x.moveTo(20,-1);x.quadraticCurveTo(33,-4,42,4);x.quadraticCurveTo(32,9,20,7);x.closePath();x.fill();x.stroke();
  // kanat
  x.save();x.translate(-7,1);x.rotate([-.75,-.2,.35,.8][f]);x.scale(1,[1,.8,.8,1][f]);g=x.createLinearGradient(0,-9,0,10);g.addColorStop(0,'#ffe07a');g.addColorStop(1,'#e58a14');x.fillStyle=g;x.beginPath();x.moveTo(8,-4);x.bezierCurveTo(0,-14,-22,-12,-28,-1);x.quadraticCurveTo(-23,2,-20,3);x.quadraticCurveTo(-15,8,-11,7);x.quadraticCurveTo(-4,12,3,8);x.quadraticCurveTo(11,4,8,-4);x.closePath();x.fill();x.stroke();
  x.strokeStyle='rgba(74,44,18,.55)';x.lineWidth=2;x.beginPath();x.moveTo(-19,2);x.lineTo(-9,-2);x.moveTo(-10,6);x.lineTo(-2,1);x.stroke();x.restore();
}
// Gökyüzü: gündüz, akşam, gece
var GOK=[['#2e8fd8','#8fd3f2','#e9f7f3','#ffffff','#5fb0a8','#3f9a6b','#2f7d55'],['#3b2a6b','#d8617a','#ffc27a','#ffd9b8','#8a4f7c','#5c3a6b','#3f2a55'],['#070d26','#15295a','#2f5488','#8fa6d0','#1d3563','#152747','#0e1b33']];
O.ekle({id:'kus',ad:'Uçan Kuş',tur:'hareket',renk:'#4fa3c7',nasil:'Her dokunuşta kuş kanat çırpar. Direklerin arasından geç; ilerledikçe hava değişir, direkler oynar.',
ikon:'<g transform="translate(47 51) scale(1.02)" stroke="#4a2c12" stroke-width="3" stroke-linejoin="round"><path d="M-22-2L-41-11-37-2-42 6-21 7z" fill="#e8891c"/><ellipse rx="28" ry="22" fill="#ffc62e"/><path d="M-12 15q18 8 34-6" fill="none" stroke="#fff3cf" stroke-width="7"/><ellipse cx="14" cy="-8" rx="9.500" ry="10.500" fill="#fff"/><ellipse cx="17" cy="-7" rx="3" ry="4" fill="#1b1208" stroke="none"/><path d="M20 0q13-4 22 4-10 5-22 6z" fill="#ff8a2b"/><path d="M1-3C-7-13-29-11-35 0q8 10 24 8 14 0 12-11z" fill="#ffe9a0"/></g>',
basla:function(a){
  var m=[[230,150,680,-285],[195,185,850,-315],[168,225,1040,-342]][a.z],ARA=m[0],W=960,H=540,Y=H-56,y=240,v=0,d=[],puan=0,basladi=false,yol=0,X=240,R=19,bitti=false,kanat=0,gec=0,tema=0,tt=0;
  function direk(x){var yr=Y-ARA-130;d.push({x:x,y0:65+O.rast(yr),y:0,g:false,s:puan+d.length>=[18,12,8][a.z]&&Math.random()<.5?26+O.rast(26):0,f:Math.random()*6});}
  function hiz(){return m[1]+Math.min(60,puan*1.4);}
  var x=a.tuval(W,H,function(){if(bitti)return;if(!basladi)a.durum('Puan: 0');basladi=true;v=m[3];kanat=.34;O.nota(500,.06);});
  a.durum('Başlamak için dokun');
  a.kare(function(dt){
    tt+=dt;if(!basladi){yol+=m[1]*dt*.6;y=240+Math.sin(tt*3)*9;kanat=(tt*2.2)%1*.34;return;}
    v+=m[2]*dt;y+=v*dt;yol+=hiz()*dt;kanat-=dt;
    if(!d.length||d[d.length-1].x<W-320)direk(W+50);
    d.forEach(function(k){
      k.x-=hiz()*dt;k.y=Math.max(50,Math.min(Y-ARA-50,k.y0+(k.s?Math.sin(tt*1.7+k.f)*k.s:0)));
      if(!k.g&&k.x+74<X){k.g=true;puan++;O.ses('iyi');a.ucan(a.nokta(x,X+60,y-34,50),'+1','#fff',.8);if(puan%15===0){tema=(tema+1)%3;gec=1;}a.durum('Puan: '+puan);}
    });
    if(d[0].x<-100)d.shift();
    if(y<R){y=R;v=0;}
    if(y>Y-R||d.some(function(k){return X+R-3>k.x&&X-R+5<k.x+74&&(y-R+5<k.y||y+R-4>k.y+ARA);})){bitti=true;O.gurultu(.3,600);var kn=a.nokta(x,X,y,50);a.patla(kn,'#ffd34d',26);a.patla(kn,'#fff3cf',12);a.halka(kn,'#fff',1.6);a.salla();a.bitti('Çarptın','Puan: '+puan+'. '+a.rekor(puan),puan>=15);}
  },function(dt){
    gec=Math.max(0,gec-dt);
    manzara(tema);if(gec>0){x.globalAlpha=gec;manzara((tema+2)%3);x.globalAlpha=1;}
    d.forEach(function(k){
      if(k.y>0)O.serit(x,'boruU',92,Y,function(x){boru(x,false);},k.x-9,k.y-Y);
      var alt=k.y+ARA;x.save();x.beginPath();x.rect(k.x-12,alt,100,Y-alt);x.clip();O.serit(x,'boruA',92,Y,function(x){boru(x,true);},k.x-9,alt);x.restore();
    });
    // Zemin
    O.serit(x,'zemin',W+48,H-Y,function(x){
      x.fillStyle=O.gecis(x,0,56,'#e0c083','#b98d52');x.fillRect(0,0,W+48,60);x.fillStyle='#8a6436';for(var i=0;i<40;i++){x.beginPath();x.ellipse(12+i*25.3,32+i*7%18,5+i%3*2,2.5,0,0,7);x.fill();}
      x.fillStyle='#3d7d32';x.fillRect(0,0,W+48,17);x.fillStyle='#6cbf4b';x.fillRect(0,0,W+48,13);x.fillStyle='#8ddb62';for(i=0;i<22;i++){x.beginPath();x.moveTo(i*48,0);x.lineTo(i*48+24,0);x.lineTo(i*48+14,13);x.lineTo(i*48-10,13);x.fill();}x.fillStyle='#2c5c25';x.fillRect(0,0,W+48,2);
    },-(yol%48),Y);
    x.save();x.translate(X,y);x.rotate(basladi?Math.max(-.42,Math.min(1.1,(v-60)/620)):0);var f=kanat>0?Math.floor((1-kanat/.34)*5.99):1;f=[0,1,2,3,2,1][Math.max(0,Math.min(5,f))];O.damga(x,'kus'+f,96,72,function(x){kusCiz(x,f);});x.restore();
  });
  function boru(x,alt){ // ağız alt borunun üstünde, üst borunun altındadır
    var g=x.createLinearGradient(9,0,83,0);[[0,'#2c7a2f'],[.12,'#7ed957'],[.3,'#c9f59a'],[.45,'#74cf50'],[.8,'#3f9a3a'],[1,'#256427']].forEach(function(q){g.addColorStop(q[0],q[1]);});
    x.strokeStyle='#1d3d1c';x.lineWidth=3;x.fillStyle=g;x.fillRect(10.5,alt?20:-4,71,Y-16);x.strokeRect(10.5,alt?20:-4,71,Y-16);var k=alt?1.5:Y-33.5;x.fillStyle='rgba(0,0,0,.28)';x.fillRect(12,alt?34:Y-42,68,8);x.fillStyle=g;O.kutu(x,2,k,88,32,5);x.fill();x.stroke();
  }
  function manzara(t){
    var C=GOK[t],i;
    O.sabit(x,'gok'+t,function(x){
      var g=x.createLinearGradient(0,0,0,Y);g.addColorStop(0,C[0]);g.addColorStop(.62,C[1]);g.addColorStop(1,C[2]);x.fillStyle=g;x.fillRect(0,0,W,H);
      if(t===2){x.fillStyle='#fff';for(i=0;i<90;i++){x.globalAlpha=.25+i%5*.14;x.beginPath();x.arc(i*211%W,i*97%330,i%7?1.1:2,0,7);x.fill();}x.globalAlpha=1;}
      var sx=735,sy=[105,250,100][t],r=[38,56,36][t];g=x.createRadialGradient(sx,sy,r*.8,sx,sy,r*4);g.addColorStop(0,['rgba(255,250,210,.55)','rgba(255,214,140,.6)','rgba(200,220,255,.28)'][t]);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(sx-r*4,sy-r*4,r*8,r*8);x.fillStyle=['#fffbe0','#ffe0a0','#eef3ff'][t];x.beginPath();x.arc(sx,sy,r,0,7);x.fill();
      if(t===2){x.fillStyle='rgba(150,170,210,.4)';[[-10,-8,8],[12,6,6],[-4,14,5]].forEach(function(q){x.beginPath();x.arc(sx+q[0],sy+q[1],q[2],0,7);x.fill();});}
    });
    function kat(ad,hiz,h,fn){var o=yol*hiz%W;for(var j=0;j<2;j++)if(j*W-o<W)O.serit(x,ad+t,W+2,h,fn,j*W-o,Y-h);}
    kat('bulut',.06,460,function(x){[[90,70,1.1],[380,150,.8],[610,60,1.25],[850,180,.7]].forEach(function(b){x.save();x.translate(b[0],b[1]);x.scale(b[2],b[2]);[['rgba(90,110,160,.18)',5],[C[3],0]].forEach(function(q){x.fillStyle=q[0];x.globalAlpha=t===2&&q[1]===0?.22:t&&q[1]===0?.7:.94;x.beginPath();x.arc(0,q[1],22,0,7);x.arc(26,-14+q[1],28,0,7);x.arc(56,-6+q[1],23,0,7);x.arc(76,4+q[1],16,0,7);x.rect(0,q[1],76,20);x.fill('nonzero');});x.restore();x.globalAlpha=1;});});
    kat('dag',.13,230,function(x){x.fillStyle=C[4];x.globalAlpha=.75;x.beginPath();x.moveTo(0,230);[[0,110],[90,50],[160,105],[260,18],[370,120],[470,62],[560,118],[690,30],[800,112],[880,70],[W,110]].forEach(function(p){x.lineTo(p[0],p[1]);});x.lineTo(W+2,110);x.lineTo(W+2,230);x.fill();x.globalAlpha=.8;x.fillStyle=['#fff','#ffd9c4','#b7c8ea'][t];[[260,18,26],[690,30,24]].forEach(function(p){x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]+p[2]*1.1,p[1]+p[2]);x.lineTo(p[0]+8,p[1]+p[2]*.7);x.lineTo(p[0]-4,p[1]+p[2]*1.1);x.lineTo(p[0]-p[2]*.9,p[1]+p[2]*.75);x.fill();});x.globalAlpha=1;});
    kat('orman',.3,150,function(x){[[C[5],92,30,0],[C[6],58,24,14]].forEach(function(q){x.fillStyle=q[0];x.fillRect(0,150-q[1]+14,W+2,q[1]);for(var i=0;i<W/q[2]+1;i++){var X=i*q[2]+q[3],h=q[1]+14*Math.sin(i*2.4+q[3])*(i*q[2]<30||i*q[2]>W-40?0:1);x.beginPath();x.moveTo(X-19,150-h+42);x.lineTo(X,150-h-14);x.lineTo(X+19,150-h+42);x.fill();}});});
  }
}});
})();
