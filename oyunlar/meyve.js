/* Meyve Birleştir: aynı iki meyve değince bir büyüğüne dönüşür. Kasa taşarsa oyun biter. */
(function(){
var M=Math;
// [yarıçap, açık, ana, koyu, adı]
var MY=[[15,'#ff8a8a','#d8202c','#7d0c18','Kiraz'],[21,'#ff9a84','#f0402e','#971a14','Çilek'],[28,'#c9a0ff','#8448c8','#43207a','Üzüm'],[36,'#a9c4ff','#3d62d4','#16246e','Erik'],[45,'#ffb27a','#f2701c','#9a3a06','Portakal'],[55,'#ff9a8a','#dc2a2a','#821015','Elma'],[66,'#ffe58a','#e8c23a','#957212','Armut'],[79,'#ffc9b0','#f78f72','#b04a3c','Şeftali'],[93,'#e8f2a0','#a9c64a','#5f7a1c','Kavun'],[110,'#8fdc7a','#3a9a44','#12501f','Karpuz']];
function yaprak(x,X,Y,b,a,c){x.save();x.translate(X,Y);x.rotate(a);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(b*.5,-b*.55,b,0);x.quadraticCurveTo(b*.5,b*.4,0,0);x.fillStyle=c||'#4fae4a';x.fill();x.strokeStyle='rgba(10,50,15,.55)';x.lineWidth=b*.06;x.stroke();x.beginPath();x.moveTo(b*.1,0);x.lineTo(b*.8,-b*.03);x.stroke();x.restore();}
function sap(x,r,b){x.strokeStyle='#5c3a1c';x.lineCap='round';x.lineWidth=r*.1;x.beginPath();x.moveTo(0,-r*.86);x.quadraticCurveTo(r*.04,-r*(.95+b*.5),r*.16,-r*(1+b));x.stroke();}
// Meyve 100 birim yarıçapla çizilir
function ciz(x,k){
  var m=MY[k],r=100,g,i;x.save();x.beginPath();x.arc(0,0,r,0,7);x.save();x.clip();
  g=x.createRadialGradient(-r*.35,-r*.4,r*.08,0,0,r*1.05);g.addColorStop(0,m[1]);g.addColorStop(.55,m[2]);g.addColorStop(1,m[3]);x.fillStyle=g;x.fillRect(-r,-r,2*r,2*r);
  if(k===1){x.fillStyle='#ffe08a';for(i=0;i<22;i++){var A=i*2.4,q=r*.92*M.sqrt((i+.6)/22);x.save();x.translate(M.cos(A)*q,M.sin(A)*q);x.rotate(A);x.beginPath();x.ellipse(0,0,5,3,0,0,7);x.fill();x.restore();}}
  if(k===2)[[-.45,-.45],[.1,-.55],[.6,-.3],[-.65,.1],[-.1,0],[.45,.2],[-.35,.55],[.2,.65]].forEach(function(p){g=x.createRadialGradient(p[0]*r-12,p[1]*r-14,3,p[0]*r,p[1]*r,36);g.addColorStop(0,'#e2c8ff');g.addColorStop(.5,'#8f55d6');g.addColorStop(1,'#4a2488');x.fillStyle=g;x.beginPath();x.arc(p[0]*r,p[1]*r,35,0,7);x.fill();});
  if(k===3){x.strokeStyle='rgba(10,15,60,.45)';x.lineWidth=5;x.beginPath();x.moveTo(r*.1,-r*.9);x.quadraticCurveTo(r*.45,0,r*.05,r*.95);x.stroke();g=x.createRadialGradient(0,0,r*.2,0,0,r);g.addColorStop(0,'rgba(200,215,255,.0)');g.addColorStop(1,'rgba(200,215,255,.22)');x.fillStyle=g;x.fillRect(-r,-r,2*r,2*r);}
  if(k===4){x.fillStyle='rgba(140,60,0,.22)';for(i=0;i<60;i++){x.beginPath();x.arc(M.cos(i*2.4)*r*M.sqrt(i/60),M.sin(i*2.4)*r*M.sqrt(i/60),2.4,0,7);x.fill();}}
  if(k===5){x.strokeStyle='rgba(255,215,120,.1)';x.lineWidth=7;for(i=-3;i<4;i++){x.beginPath();x.moveTo(i*8,-r);x.quadraticCurveTo(i*44,0,i*12,r);x.stroke();}}
  if(k===6){x.fillStyle='rgba(120,90,20,.3)';for(i=0;i<40;i++){x.beginPath();x.arc(M.cos(i*2.4)*r*M.sqrt(i/40),M.sin(i*2.4)*r*M.sqrt(i/40),2,0,7);x.fill();}g=x.createRadialGradient(r*.5,r*.35,5,r*.5,r*.35,r*.7);g.addColorStop(0,'rgba(230,100,50,.45)');g.addColorStop(1,'rgba(230,100,50,0)');x.fillStyle=g;x.fillRect(-r,-r,2*r,2*r);}
  if(k===7){g=x.createRadialGradient(r*.45,r*.2,5,r*.45,r*.2,r*.9);g.addColorStop(0,'rgba(214,40,60,.5)');g.addColorStop(1,'rgba(214,40,60,0)');x.fillStyle=g;x.fillRect(-r,-r,2*r,2*r);x.strokeStyle='rgba(130,30,30,.45)';x.lineWidth=5;x.beginPath();x.moveTo(0,-r);x.quadraticCurveTo(-34,0,-6,r);x.stroke();}
  if(k===8){x.strokeStyle='rgba(250,255,215,.55)';x.lineWidth=2.6;for(i=-5;i<6;i++){x.beginPath();x.moveTo(i*22-14,-r);x.quadraticCurveTo(i*30+12,0,i*22,r);x.stroke();x.beginPath();x.moveTo(-r,i*22);x.quadraticCurveTo(0,i*30+9,r,i*22-8);x.stroke();}}
  if(k===9){x.fillStyle='rgba(8,56,24,.75)';for(i=-3;i<4;i++){x.beginPath();var b=i*34;x.moveTo(b*.3-3,-r);for(var y=-r;y<=r;y+=20)x.lineTo(b*M.sqrt(M.max(0,1-y*y/r/r/1.1))+9+((y/20)&1?5:-3),y);for(y=r;y>=-r;y-=20)x.lineTo(b*M.sqrt(M.max(0,1-y*y/r/r/1.1))-9-((y/20)&1?3:-4),y);x.fill();}}
  // Kenar koyuluğu ve parlama hepsinde aynı ışıktan gelir
  g=x.createRadialGradient(-r*.2,-r*.25,r*.6,0,0,r);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,5,20,.38)');x.fillStyle=g;x.fillRect(-r,-r,2*r,2*r);
  x.restore();x.strokeStyle='rgba(25,8,12,.6)';x.lineWidth=4;x.beginPath();x.arc(0,0,r-2,0,7);x.stroke();
  g=x.createRadialGradient(-r*.42,-r*.5,2,-r*.42,-r*.5,r*.36);g.addColorStop(0,'rgba(255,255,255,.85)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.ellipse(-r*.42,-r*.5,r*.34,r*.2,-.7,0,7);x.fill();
  if(k===1){for(i=0;i<5;i++)yaprak(x,0,-r*.9,r*.55,-.2+i*.85,'#3f9c40');}
  else if(k===0){sap(x,r,.55);}else if(k===2){sap(x,r,.1);yaprak(x,0,-r*.82,r*.62,.15);}else if(k===3){sap(x,r,.18);yaprak(x,r*.06,-r*.95,r*.42,.4,'#3f8a3c');}else if(k===4)yaprak(x,0,-r*.88,r*.5,.25);else if(k===5||k===7){sap(x,r,.12);yaprak(x,r*.08,-r*.95,r*.45,.3);}else if(k>=6)sap(x,r,.06);
  x.restore();
}
O.ekle({id:'meyve',ad:'Meyve Birleştir',tur:'hareket',renk:'#a8551f',nasil:'Parmağını kaydırıp bırak, meyve oradan düşer. Aynı iki meyve değince büyüğüne dönüşür. Kasayı taşırma.',
ikon:'<path d="M14 40h72l-6 50H20z" fill="#8a5a2e"/><path d="M14 40h72l-1.6 13H15.6z" fill="#b57b42"/><circle cx="36" cy="32" r="20" fill="#f2701c"/><circle cx="30" cy="25" r="5" fill="#ffd0a0"/><circle cx="67" cy="32" r="14" fill="#dc2a2a"/><circle cx="63" cy="27" r="4" fill="#ffb0a8"/><path d="M36 13q10-10 18-2-8 7-18 2z" fill="#4fae4a"/><path d="M18 62h64M19 74h62" stroke="#5f3a1a" stroke-width="3"/>',
basla:function(a){
  var W=1000,H=640,KW=[470,420,370][a.z],S0=(W-KW)/2,S1=S0+KW,TB=606,CZ=150,g=[],puan=0,el=null,sira=0,bek=0,nis=W/2,tas=0,zin=0,zs=0,acik=3,P=O.parca(),t=0,bas=false,TUR=[4,5,5][a.z],son=0;
  function sec(){return O.rast(M.min(TUR,acik+1));}
  function yeniEl(){el={k:sira,b:0};sira=sec();}
  sira=sec();yeniEl();
  function sinir(X){var r=MY[el?el.k:0][0];return M.max(S0+r+1,M.min(S1-r-1,X));}
  function birak(){
    bas=false;if(!el||bek>0)return;
    g.push({k:el.k,x:sinir(nis),y:92,px:sinir(nis),py:88,r:MY[el.k][0],h:MY[el.k][0],a:0,o:0,w:0});el=null;bek=.42;zin=0;O.gurultu(.08,900,.16);
  }
  var x=a.tuval(W,H,function(X){if(X>S0-120&&X<S1+120){nis=X;bas=true;}});
  x.sur=function(q,X){if(!bas)return;if(q===1)nis=X;else{birak();}};
  function yaz(){a.durum('Puan: '+puan);}
  function birles(p,q){
    var k=p.k+1,X=(p.x*p.r+q.x*q.r)/(p.r+q.r),Y=(p.y*p.r+q.y*q.r)/(p.r+q.r),e;
    p.sil=q.sil=true;zin=zs>0?zin+1:1;zs=.9;e=k*(k+1)/2*M.min(zin,5);
    if(k>9){e=200;}else{g.push({k:k,x:X,y:Y,px:X,py:Y+.6,r:MY[k][0]*.72,h:MY[k][0],a:p.a,o:1,w:0});if(k>acik)acik=k;}
    puan+=e;yaz();
    var n=a.nokta(x,X,Y,MY[M.min(k,9)][0]*1.5);a.patla(n,MY[p.k][1],8+k*3);a.halka(n,'#fff3d0',.8);if(k>2||zin>1)a.ucan(a.nokta(x,X,Y-12,60),'+'+e+(zin>1?'  ×'+zin:''),zin>1?'#ffd24a':'#fff',.6+M.min(.5,k*.05));
    O.nota(300+k*70+zin*30,.16);if(k>5)O.nota(600+k*70,.2,.06);if(k>7)a.salla();
  }
  // Konum tabanlı çözüm: her küçük adımda üst üste binenler itilir, hız yer değişiminden çıkar
  var DT=1/120,bir=0;
  function adim(){
    var i,j,n=g.length,p,q,dx,dy,u,R,f;
    for(i=0;i<n;i++){p=g[i];if(p.r<p.h)p.r=M.min(p.h,p.r+p.h*DT*4);var vx=(p.x-p.px)*.996,vy=(p.y-p.py)*.999+1500*DT*DT,hz=M.hypot(vx,vy);if(hz>9){vx*=9/hz;vy*=9/hz;}p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy;p.o+=DT;}
    for(var t2=0;t2<6;t2++){
      for(i=0;i<n;i++){p=g[i];if(p.sil)continue;
        for(j=i+1;j<n;j++){q=g[j];if(q.sil)continue;dx=q.x-p.x;dy=q.y-p.y;R=p.r+q.r;if(dx>R||dx<-R||dy>R||dy<-R)continue;u=dx*dx+dy*dy;if(u>=R*R)continue;
          if(p.k===q.k&&p.o>.06&&q.o>.06){birles(p,q);break;}
          u=M.sqrt(u)||.01;f=(R-u)/u*.9;var mp=p.r*p.r,mq=q.r*q.r,w=mq/(mp+mq);p.x-=dx*f*w;p.y-=dy*f*w;q.x+=dx*f*(1-w);q.y+=dy*f*(1-w);
          // Sürtünme: değen yüzeylerin yan hızını biraz eşitler
          if(t2===0){var tx=-dy/u,ty=dx/u,vr=((q.x-q.px-p.x+p.px)*tx+(q.y-q.py-p.y+p.py)*ty)*.12;p.px-=tx*vr*w;p.py-=ty*vr*w;q.px+=tx*vr*(1-w);q.py+=ty*vr*(1-w);}
        }
        if(p.x<S0+p.r)p.x=S0+p.r;if(p.x>S1-p.r)p.x=S1-p.r;if(p.y>TB-p.r){p.y=TB-p.r;if(t2===0)p.px+=(p.x-p.px)*.1;}
      }
    }
    for(i=0;i<n;i++){p=g[i];var v=M.hypot(p.x-p.px,p.y-p.py);if(v<.02&&p.o>.5){p.px=p.x;p.py=p.y;}p.w+=((p.x-p.px)/p.r-p.w)*.25;p.a+=p.w;}
    g=g.filter(function(p){return !p.sil;});
  }
  yaz();
  a.kare(function(d){
    t+=d;zs-=d;bir=M.min(bir+d,.05);while(bir>=DT){adim();bir-=DT;}
    if(bek>0&&(bek-=d)<=0)yeniEl();if(el&&el.b<1)el.b=M.min(1,el.b+d*6);
    var ust=g.some(function(p){return p.o>1.2&&p.y-p.r<CZ&&M.abs(p.y-p.py)<.6;});tas=ust?tas+d:M.max(0,tas-d*2);
    if(tas>2.4&&!son){son=1;g.sort(function(p,q){return p.y-q.y;});g.slice(0,14).forEach(function(p,i){a.patla(a.nokta(x,p.x,p.y,p.r),MY[p.k][1],10,i*60);});a.bitti('Kasa taştı','Puan: '+puan+'. '+a.rekor(puan),puan>=600,1500);}
  },function(){
    O.sabit(x,'zemin'+KW,function(x){
      x.fillStyle=O.gecis(x,0,H,'#3d6f7a','#12303a');x.fillRect(0,0,W,H);
      // Çizgili tente ve tezgâh
      for(var i=0;i<20;i++){x.fillStyle=i%2?'#f4ead2':'#d8503a';x.beginPath();x.moveTo(i*50,0);x.lineTo(i*50+50,0);x.lineTo(i*50+50,34);x.arc(i*50+25,34,25,0,M.PI);x.fill();}
      x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,0,W,16);
      x.fillStyle=O.gecis(x,TB-6,H,'#8a5a30','#4f2f16');x.fillRect(0,TB+4,W,H);x.fillStyle='rgba(255,220,160,.25)';x.fillRect(0,TB+4,W,4);
      // Kasa
      x.fillStyle='rgba(10,24,30,.5)';x.fillRect(S0,CZ-30,KW,TB-CZ+30);
      for(i=0;i<5;i++){x.fillStyle='rgba(210,150,90,.16)';O.kutu(x,S0+4,CZ-14+i*94,KW-8,78,6);x.fill();}
      [[S0-24,CZ-44,24,TB-CZ+62],[S1,CZ-44,24,TB-CZ+62],[S0-24,TB,KW+48,24]].forEach(function(q){var g=q[2]<q[3]?x.createLinearGradient(q[0],0,q[0]+q[2],0):x.createLinearGradient(0,q[1],0,q[1]+q[3]);g.addColorStop(0,'#d9a264');g.addColorStop(.5,'#b57b42');g.addColorStop(1,'#7a4c22');x.fillStyle=g;O.kutu(x,q[0],q[1],q[2],q[3],6);x.fill();x.strokeStyle='rgba(50,25,8,.7)';x.lineWidth=2;x.stroke();});
      x.fillStyle='#4a2c12';[[S0-12,CZ-26],[S1+12,CZ-26],[S0-12,TB-20],[S1+12,TB-20],[S0-12,TB+12],[S1+12,TB+12]].forEach(function(p){x.beginPath();x.arc(p[0],p[1],3.5,0,7);x.fill();});
      // Yan levhalar
      [[34,180,'Sıradaki'],[W-34-150,180,'Sepette']].forEach(function(q){x.fillStyle='rgba(8,20,26,.55)';O.kutu(x,q[0],q[1],150,q[2]==='Sıradaki'?170:400,18);x.fill();x.strokeStyle='rgba(255,225,170,.35)';x.lineWidth=2;x.stroke();x.fillStyle='#ffe3b0';x.font='bold 22px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.fillText(q[2],q[0]+75,q[1]+32);});
    });
    function meyve(k,X,Y,r,A,al){x.save();x.translate(X,Y);x.rotate(A);x.globalAlpha=al==null?1:al;var o=r/MY[k][0];x.scale(o,o);O.damga(x,'m'+k,MY[k][0]*2.5,MY[k][0]*3.3,function(x){x.scale(MY[k][0]/100,MY[k][0]/100);ciz(x,k);},0,0);x.restore();}
    var sn=tas>0?.5+.5*M.sin(t*14):0;x.strokeStyle=tas>0?'rgba(255,'+M.round(120-90*sn)+',70,'+(.55+sn*.45)+')':'rgba(255,255,255,.28)';x.lineWidth=tas>0?4:2.5;x.setLineDash([12,10]);x.beginPath();x.moveTo(S0+4,CZ);x.lineTo(S1-4,CZ);x.stroke();x.setLineDash([]);
    if(el){var X=sinir(nis);x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=3;x.setLineDash([3,11]);x.lineCap='round';x.beginPath();x.moveTo(X,92+MY[el.k][0]);x.lineTo(X,TB-8);x.stroke();x.setLineDash([]);meyve(el.k,X,92,MY[el.k][0]*(.5+.5*el.b),0);}
    g.forEach(function(p){meyve(p.k,p.x,p.y,p.r,p.a);});
    meyve(sira,109,272,M.max(26,MY[sira][0]),0);
    // Bu oyunda görülen meyveler; gerisi görünmez ki sürpriz kalsın
    for(var i=0;i<=acik;i++)meyve(i,W-146+(i%2)*74,252+M.floor(i/2)*70,27,0);
    return false;
  });
}});
O.meyveCiz=ciz;
})();
