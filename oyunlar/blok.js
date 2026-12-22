(function(){
var P=[[[0,1],[1,1],[2,1],[3,1]],[[1,0],[2,0],[1,1],[2,1]],[[1,0],[0,1],[1,1],[2,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[0,1],[1,1],[2,1]],[[2,0],[0,1],[1,1],[2,1]]];
var N=[4,0,3,3,3,3,3],R=['#3fc1d6','#ffb41f','#9a78e8','#3fbf7f','#e8503f','#4f7fe0','#f08a24'];
O.ekle({id:'blok',ad:'Blok Düşürme',tur:'hareket',renk:'#27406e',nasil:'Bloğu parmağınla sürükle, dokununca döner, aşağı hızlı çekince iner. Düğmeler de çalışır. Dolan satır silinir, on satırda bir hızlanır.',
ikon:'<g fill="#9a78e8"><path d="M38 10h22v22H38zM16 32h22v22H16zM38 32h22v22H38zM60 32h22v22H60z"/></g><path d="M10 68h44v22H10z" fill="#ffb41f"/><path d="M60 68h30v22H60z" fill="#3fbf7f"/>',
basla:function(a){
  var W=10,H=18,B=30,t=O.dizi(W*H,-1),p,siradaki=O.rast(7),satir=0,puan=0,birik=0,torba=[];
  function cek(){if(!torba.length)torba=O.karistir([0,1,2,3,4,5,6]);return torba.pop();}
  siradaki=cek();
  function yeni(){p={k:siradaki,x:3,y:0,h:P[siradaki].map(function(b){return b.slice();})};siradaki=cek();
    if(!sigar(p.h,p.x,p.y))a.bitti('Bloklar doldu','Puan: '+puan+', satır: '+satir+'. '+a.rekor(puan),false);}
  function sigar(h,x,y){return h.every(function(b){var X=b[0]+x,Y=b[1]+y;return X>=0&&X<W&&Y>=0&&Y<H&&t[Y*W+X]<0;});}
  function kare(x,X,Y,r,s){var u=X*B+1,v=Y*B+1,e=B-2;if(s){x.globalAlpha=.16;x.fillStyle=r;O.kutu(x,u,v,e,e,5);x.fill();x.globalAlpha=.75;x.strokeStyle=r;x.lineWidth=2;O.kutu(x,u+1,v+1,e-2,e-2,4);x.stroke();x.globalAlpha=1;return;}x.fillStyle=r;O.kutu(x,u,v,e,e,5);x.fill();x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.moveTo(u+2,v+e-1);x.lineTo(u+e-2,v+e-1);x.lineTo(u+e-7,v+e-7);x.lineTo(u+7,v+e-7);x.fill();x.fillStyle='rgba(255,255,255,.42)';x.beginPath();x.moveTo(u+2,v+1);x.lineTo(u+e-2,v+1);x.lineTo(u+e-7,v+7);x.lineTo(u+7,v+7);x.fill();x.fillStyle='rgba(255,255,255,.14)';O.kutu(x,u+7,v+7,e-14,e-14,2);x.fill();}
  function ciz(x){
    O.sabit(x,'kuyu',function(x){x.fillStyle=O.gecis(x,0,H*B,'#16233a','#0b111c');x.fillRect(0,0,W*B+130,H*B);x.strokeStyle='rgba(150,185,240,.09)';x.lineWidth=1;x.beginPath();for(var c=1;c<W;c++){x.moveTo(c*B,0);x.lineTo(c*B,H*B);}for(c=1;c<H;c++){x.moveTo(0,c*B);x.lineTo(W*B,c*B);}x.stroke();x.fillStyle=O.gecis(x,0,H*B,'#2b3f5e','#1a2740');x.fillRect(W*B,0,130,H*B);x.fillStyle='#4b6796';x.fillRect(W*B,0,4,H*B);x.fillStyle='rgba(8,14,26,.55)';O.kutu(x,W*B+15,50,104,84,10);x.fill();});
    t.forEach(function(v,i){if(v>=0)kare(x,i%W,Math.floor(i/W),R[v]);});
    var y=p.y;while(sigar(p.h,p.x,y+1))y++;
    p.h.forEach(function(b){kare(x,b[0]+p.x,b[1]+y,R[p.k],.28);});
    p.h.forEach(function(b){kare(x,b[0]+p.x,b[1]+p.y,R[p.k]);});
    x.fillStyle='#a9c7bd';x.font='bold 20px sans-serif';x.textAlign='center';x.fillText('Sıradaki',W*B+65,36);
    x.save();x.translate(W*B+19,60);x.scale(.77,.77);P[siradaki].forEach(function(b){kare(x,b[0],b[1],R[siradaki]);});x.restore();
  }
  function kilitle(){
    p.h.forEach(function(b){t[(b[1]+p.y)*W+b[0]+p.x]=p.k;});
    var s=0,sl=[];for(var r=0;r<H;r++)if(t.slice(r*W,r*W+W).indexOf(-1)<0){for(var c=0;c<W;c++)a.patla(a.nokta(x,c*B+15,r*B+15,B),R[t[r*W+c]],7,Math.abs(c-4.5)*22);sl.push(r);t.splice(r*W,W);t=O.dizi(W,-1).concat(t);s++;}
    if(s){if(s>2)a.salla();satir+=s;puan+=[0,100,300,500,800][s];O.ses('iyi');O.gurultu(.2,1200,.4);sl.forEach(function(r){a.cizgi(a.nokta(x,15,r*B+15,60),a.nokta(x,W*B-15,r*B+15,60),'#fff');});a.ucan(a.nokta(x,W*B/2,sl[0]*B,60),s===4?'Dörtlü! +800':s===3?'Üçlü! +500':'+'+[0,100,300][s],'#ffd24a',s>2?1.1:.9);}else{O.ses('tik');p.h.forEach(function(b){if(b[1]===Math.max.apply(null,p.h.map(function(q){return q[1];})))a.patla(a.nokta(x,(b[0]+p.x)*B+15,(b[1]+p.y+1)*B,16),'#93a7b8',2);});}
    birik=0;yazi();yeni();
  }
  function yazi(){a.durum('Puan: '+puan+' &nbsp; Satır: '+satir);}
  function yana(d){if(sigar(p.h,p.x+d,p.y))p.x+=d;}
  function dondur(){if(!N[p.k])return;var h=p.h.map(function(b){return[N[p.k]-1-b[1],b[0]];});
    [0,-1,1,-2,2].some(function(d){if(sigar(h,p.x+d,p.y)){p.h=h;p.x+=d;return true;}return false;});}
  var x;yeni();x=a.tuval(W*B+130,H*B,function(X,Y){s0={x:X,y:Y,o:false,t:Date.now(),y0:Y};},ciz);
  var s0=null;
  function indir(){while(sigar(p.h,p.x,p.y+1))p.y++;kilitle();}
  x.sur=function(t,X,Y){
    if(!s0)return;
    if(t===1){while(X-s0.x>B){yana(1);s0.x+=B;s0.o=true;}while(s0.x-X>B){yana(-1);s0.x-=B;s0.o=true;}while(Y-s0.y>B*1.2){s0.y+=B*1.2;s0.o=true;if(sigar(p.h,p.x,p.y+1))p.y++;}}
    else{if(!s0.o)dondur();else if(Y-s0.y0>B*4&&Date.now()-s0.t<320)indir();s0=null;}
    ciz(x);
  };
  var T=O.el('tuslar',a.panel());T.style.gridTemplateColumns='1fr 1fr';
  [[O.ok(270),function(){yana(-1);}],[O.ok(90),function(){yana(1);}],
   [O.svg('<path d="M78 34A34 34 0 1 0 84 58" fill="none" stroke="currentColor" stroke-width="11"/><path d="M90 12v32H58z" fill="currentColor"/>')+'<small>Çevir</small>',dondur],
   [O.ok(180)+'<small>İndir</small>',indir]].forEach(function(k){
    var e=O.el('tus',T,k[0]);e.style.minHeight='8.5rem';O.dokun(e,function(){if(a.bittiMi())return;k[1]();ciz(x);});});
  yazi();
  a.kare(function(dt){
    birik+=dt;if(birik<Math.max(.08,[.8,.5,.28][a.z]-Math.floor(satir/10)*.05))return;birik=0;
    if(sigar(p.h,p.x,p.y+1))p.y++;else kilitle();
    ciz(x);
  });
}});
})();
