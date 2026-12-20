/* Penaltı: 5'er atış, eşitlikte seri devam eder. Oyuncular eklemli çizilir, top gerçekten döner.
   Saha metreyle kurulur: x sağa, h yukarı, z penaltı noktasından kaleye (kale çizgisi z=11). iz() ekrana düşürür, uzaktaki önce çizilir. */
(function(){
var M=Math;
/* Eklemli oyuncu. p: kalça merkezi (0,0) olan noktalar. r: {forma,sort,corap,eldiven,sac,no,arka} */
function figur(x,p,r){
  function uz(n,w,c){ // kalın, kenarlı uzuv
    x.lineCap=x.lineJoin='round';[[w+4,'#11181f'],[w,c]].forEach(function(q){x.lineWidth=q[0];x.strokeStyle=q[1];x.beginPath();n.forEach(function(k,i){x[i?'lineTo':'moveTo'](k[0],k[1]);});x.stroke();});
    x.lineWidth=w*.22;x.strokeStyle='rgba(255,255,255,.22)';x.beginPath();n.forEach(function(k,i){x[i?'lineTo':'moveTo'](k[0]-w*.22,k[1]-w*.08);});x.stroke();
  }
  function ara(a,b,o){return[a[0]+(b[0]-a[0])*o,a[1]+(b[1]-a[1])*o];}
  var T='#e9b58c',i;
  for(i=0;i<2;i++){
    var k=p.kalca[i],d=p.diz[i],f=p.ayak[i],y=(i?1:-1)*(r.arka?.4:1),a=M.atan2(f[1]-d[1],f[0]-d[0])-M.PI/2;
    uz([k,d,f],13,T);uz([ara(d,f,.22),ara(d,f,.92)],13,r.corap);
    x.save();x.translate(f[0],f[1]);x.rotate(a);x.fillStyle='#11181f';x.beginPath();x.ellipse(y*5,4,13,7.500,y*.12,0,7);x.fill();x.fillStyle=r.kram||'#f2f5f7';x.beginPath();x.ellipse(y*5,2.5,10,4.5,y*.12,0,7);x.fill();x.restore();
    uz([k,ara(k,d,.62)],19,r.sort);
  }
  var o=p.omuz,h=p.kalca,g;
  function kol(i){uz([o[i],p.dirsek[i],ara(p.dirsek[i],p.el[i],r.eldiven?.8:.2)],12,r.forma);if(!r.eldiven)uz([ara(p.dirsek[i],p.el[i],.3),p.el[i]],9,T);
    var e=p.el[i],a=M.atan2(e[1]-p.dirsek[i][1],e[0]-p.dirsek[i][0]);x.save();x.translate(e[0],e[1]);x.rotate(a);x.fillStyle='#11181f';
    if(r.eldiven){O.kutu(x,-8,-11,24,22,8);x.fill();x.fillStyle=r.eldiven;O.kutu(x,-6,-9,20,18,7);x.fill();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1.8;for(var j=-1;j<2;j++){x.beginPath();x.moveTo(6,j*4.5);x.lineTo(13,j*4.5);x.stroke();}x.fillStyle='#fff';x.fillRect(-6,-9,4,18);}
    else{x.beginPath();x.arc(2,0,7,0,7);x.fill();x.fillStyle=T;x.beginPath();x.arc(2,0,5,0,7);x.fill();}x.restore();}
  if(r.arka){kol(0);kol(1);}
  // gövde
  function govde(){x.beginPath();x.moveTo(o[0][0]-7,o[0][1]-2);x.quadraticCurveTo(p.boyun[0],p.boyun[1]-4,o[1][0]+7,o[1][1]-2);x.quadraticCurveTo(h[1][0]+12,(o[1][1]+h[1][1])/2,h[1][0]+9,h[1][1]+4);x.quadraticCurveTo(0,h[0][1]+10,h[0][0]-9,h[0][1]+4);x.quadraticCurveTo(h[0][0]-12,(o[0][1]+h[0][1])/2,o[0][0]-7,o[0][1]-2);x.closePath();}
  govde();x.strokeStyle='#11181f';x.lineWidth=4.5;x.stroke();x.fillStyle=r.forma;x.fill();g=x.createLinearGradient(-26,0,26,0);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.32)');x.fillStyle=g;x.fill();
  x.save();govde();x.clip();x.fillStyle=r.serit||'rgba(0,0,0,.18)';x.fillRect(-40,h[0][1]-6,80,5);x.restore();
  x.fillStyle=r.yazi||'#fff';x.font='bold '+(r.arka?26:17)+'px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(r.no,0,(o[0][1]+h[0][1])/2+(r.arka?2:-4));x.textBaseline='alphabetic';
  // baş
  var b=p.bas;uz([p.boyun,[b[0],b[1]+6]],9,T);x.save();x.translate(b[0],b[1]);x.rotate(p.egim||0);
  x.fillStyle='#11181f';x.beginPath();x.ellipse(0,0,15,18,0,0,7);x.fill();
  if(r.arka){x.fillStyle=T;x.beginPath();x.ellipse(0,2,13,15,0,0,7);x.fill();x.fillStyle=r.sac;x.beginPath();x.ellipse(0,-2.5,13.5,14,0,0,7);x.fill();}
  else{
    x.fillStyle=T;x.beginPath();x.arc(-13.500,1,3.6,0,7);x.arc(13.500,1,3.6,0,7);x.fill();x.beginPath();x.ellipse(0,0,12.8,15.8,0,0,7);x.fill();x.fillStyle='rgba(150,80,40,.22)';x.beginPath();x.ellipse(4,7,9,8,0,0,7);x.fill();x.fillStyle=T;x.beginPath();x.ellipse(-1.5,3,10,11,0,0,7);x.fill();
    x.fillStyle=r.sac;x.beginPath();x.moveTo(-13.500,0);x.quadraticCurveTo(-15,-18,0,-19);x.quadraticCurveTo(15,-18,13.500,0);x.quadraticCurveTo(11,-7,8,-9);x.quadraticCurveTo(0,-5,-8,-9);x.quadraticCurveTo(-12,-6,-13.500,0);x.fill();
    x.fillStyle='#fff';x.beginPath();x.ellipse(-5,-1,3.2,2.4,0,0,7);x.ellipse(5,-1,3.2,2.4,0,0,7);x.fill();x.fillStyle='#2a1a10';var by=M.max(-1.3,M.min(1.3,(r.bak||0)*1.5));x.beginPath();x.arc(-5+by,-.8,1.7,0,7);x.arc(5+by,-.8,1.7,0,7);x.fill();
    x.strokeStyle='#2a1a10';x.lineWidth=1.8;x.beginPath();x.moveTo(-8.500,-5);x.lineTo(-2.5,-4);x.moveTo(8.500,-5);x.lineTo(2.5,-4);x.stroke();x.strokeStyle='#a8663f';x.lineWidth=1.6;x.beginPath();x.moveTo(0,0);x.lineTo(1.5,4);x.lineTo(-1,4.500);x.stroke();
    x.strokeStyle='#7c3a24';x.lineWidth=1.8;x.beginPath();if(r.mutlu){x.arc(0,6.500,4,.2,2.9);}else{x.moveTo(-3.5,9);x.lineTo(3.5,9);}x.stroke();
  }
  x.restore();
  if(!r.arka){kol(0);kol(1);}
}
function kar(a,b,k){var r={};Object.keys(a).forEach(function(n){var u=a[n],v=b[n];r[n]=typeof u==='number'?u+(v-u)*k:u.map(function(q,i){return typeof q==='number'?q+(v[i]-q)*k:[q[0]+(v[i][0]-q[0])*k,q[1]+(v[i][1]-q[1])*k];});});return r;}
var HAZIR={bas:[0,-82],boyun:[0,-63],omuz:[[-21,-56],[21,-56]],dirsek:[[-40,-36],[40,-36]],el:[[-46,-60],[46,-60]],kalca:[[-9,0],[9,0]],diz:[[-25,27],[25,27]],ayak:[[-22,58],[22,58]],egim:0};
var UCUS={bas:[0,-84],boyun:[0,-64],omuz:[[-19,-59],[19,-59]],dirsek:[[-17,-92],[17,-92]],el:[[-9,-120],[12,-120]],kalca:[[-8,0],[8,0]],diz:[[-14,34],[17,24]],ayak:[[-12,68],[24,52]],egim:.15};
var DUR={bas:[0,-84],boyun:[0,-64],omuz:[[-21,-57],[21,-57]],dirsek:[[-32,-30],[32,-30]],el:[[-30,-6],[30,-6]],kalca:[[-9,0],[9,0]],diz:[[-12,32],[12,32]],ayak:[[-13,66],[13,66]],egim:0};
var GERI={bas:[8,-82],boyun:[5,-63],omuz:[[-17,-55],[25,-58]],dirsek:[[-42,-44],[40,-34]],el:[[-58,-60],[50,-12]],kalca:[[-9,0],[9,0]],diz:[[-12,33],[26,20]],ayak:[[-10,66],[40,48]],egim:.1};
var SUT={bas:[-4,-82],boyun:[-3,-63],omuz:[[-24,-58],[18,-55]],dirsek:[[-44,-34],[40,-48]],el:[[-52,-10],[58,-62]],kalca:[[-9,0],[9,0]],diz:[[-13,33],[27,31]],ayak:[[-12,66],[46,58]],egim:-.1};
var SEVIN={bas:[0,-86],boyun:[0,-66],omuz:[[-21,-60],[21,-60]],dirsek:[[-40,-82],[40,-82]],el:[[-46,-112],[46,-112]],kalca:[[-9,0],[9,0]],diz:[[-13,32],[13,32]],ayak:[[-15,65],[15,65]],egim:0};

O.ekle({id:'penalti',ad:'Penaltı Atışları',tur:'hareket',iki:true,ikiZor:true,renk:'#2c7a45',nasil:'Kalede bir yere dokun ya da topu kaleye doğru sürükle. Köşeye yaklaştıkça dışarı gitme riski artar.',
ikon:'<path d="M8 60V16h84v44" fill="none" stroke="#f2f5f7" stroke-width="6"/><path d="M11 28h78M11 40h78M11 52h78M24 18v42M37 18v42M50 18v42M63 18v42M76 18v42" stroke="#f2f5f7" stroke-width="1.5" opacity=".6"/><circle cx="50" cy="74" r="18" fill="#f6f8fa" stroke="#1b232c" stroke-width="2"/><path d="M50 65l8 6-3 9H45l-3-9z" fill="#1b232c"/><path d="M50 65v-8M58 71l8-3M55 80l5 7M45 80l-5 7M42 71l-8-3" stroke="#1b232c" stroke-width="2.500"/>',
basla:function(a){
  var W=1000,H=560,K={x:210,y:112,w:580,h:222},YER=334,gol=[[],[]],sira=0,hal='nisan',t=0,top,kal,hedef,yz='',ipucu=null,bekle=0,P=O.parca(),nis=null,don=O.birimM(),cizTop=O.top3(O.futbol),saat=0,dalga=0,KZ=11,BR=.165,kam={c:0,x:0},ar=[],iz0=[];
  function olcek(z){return 1858/(M.max(2,12.2+z-kam.c));}
  function iz(X,h,z){var s=olcek(z);return[500+(X-kam.x)*s,126+(2.6-h)*s,s];}
  // Kale düzlemindeki çizimler (direk, kaleci) eski ekran ölçüsünde kalır, kamera yürüyünce birlikte büyür
  function kaleDuz(){var s=olcek(KZ),q=s/80;x.translate(500-kam.x*s-500*q,126+2.6*s-YER*q);x.scale(q,q);}
  function parla(X,Y,c,n,v){var p=iz((X-500)/80,(YER-Y)/80,KZ);P.sac(p[0],p[1],c,n,v);}
  function fileZ(h){return KZ+.8+1.2*(1-M.max(0,M.min(1,h/2.7)));}
  function ad(s){return a.iki?['Kırmızı','Sarı'][s]:['Sen','Bilgisayar'][s];}
  function kaleci(){return !a.iki&&sira===1;}
  function sifir(){
    hal='nisan';t=0;top={x:0,h:BR,z:0,u:0,v:0,w:0};kam.c=kam.x=0;iz0=[];kal={hx:500,hy:230,k:0};yz='';nis=null;dalga=0;
    if(kaleci()){hedef={x:K.x+45+O.rast(K.w-90),y:K.y+35+O.rast(K.h-60)};ipucu=(M.random()<[.95,.75,.55][a.z])===(hedef.x<500)?'sola':'sağa';}
    yaz();
  }
  function yaz(){a.durum(kaleci()?'Kaleci sensin. Rakip '+ipucu+' bakıyor':'Vuran: '+ad(sira));}
  function vur(X,Y){
    if(kaleci()){kal.hx=M.max(K.x+25,M.min(K.x+K.w-25,X));kal.hy=M.max(K.y+25,M.min(305,Y));}
    else{
      var s=[12,24,36][a.z],n=function(){return(M.random()+M.random()-1)*s*1.5;},yan=O.rast(3),bil=M.random()<[.22,.4,.56][a.z];
      hedef={x:M.max(90,M.min(910,X))+n(),y:M.max(40,M.min(320,Y))+n()*.7};
      kal.hx=bil?hedef.x+(M.random()-.5)*70:[320,500,680][yan];kal.hy=bil?M.max(K.y+20,M.min(305,hedef.y)):190+O.rast(90);
    }
    hal='kosu';t=0;nis=null;
  }
  // Toptan sürüklemede hedef parmağın gittiği yönde uzar
  function sureHedef(X,Y){return Y<360?{x:X,y:Y}:{x:500+(X-500)*2.1,y:M.max(130,500-(500-Y)*2.6)};}
  var x=a.tuval(W,H,function(X,Y){if(hal!=='nisan')return;if(!kaleci()&&Y>400){nis={x:500,y:500,o:false};return;}vur(X,Y);});
  x.sur=function(q,X,Y){if(!nis||hal!=='nisan')return;if(q===1){nis=sureHedef(X,Y);nis.o=M.hypot(X-500,Y-500)>45&&Y<480;}else if(nis.o)vur(nis.x,nis.y);else nis=null;};
  function sonuc(){
    // Kalecinin uzandığı son duruş ekranda nasıl çiziliyorsa öyle ölçülür: eller ve gövdeden ayaklara uzanan çizgi
    var g=govde(),el=kaleci()?[64,56,48][a.z]:[40,47,54][a.z],dk=M.hypot(hedef.x-g.ex,hedef.y-g.ey),dg=uzak(hedef.x,hedef.y,g.ex,g.ey,g.ax,g.ay);
    var disari=hedef.x<K.x+12||hedef.x>K.x+K.w-12||hedef.y<K.y+10,tuttu=dk<el||dg<30;
    var direk=disari&&hedef.x>K.x-16&&hedef.x<K.x+K.w+16&&hedef.y>K.y-16,iyi=!disari&&!tuttu;
    gol[sira].push(iyi);yz=iyi?'GOL!':disari?(direk?'Direk!':'Dışarı!'):'Kurtardı!';
    top.u=(hedef.x-500)/80/.55;top.v=((YER-hedef.y)/80-BR)/.55-2.2;top.w=19;
    if(iyi){O.ses('kazan');parla(hedef.x,hedef.y,'#ffb41f',30,260);parla(hedef.x,hedef.y,'#fff',14,200);}
    else{O.ses('kotu');O.gurultu(.12,direk?3000:700,.6);
      if(!disari){top.u=(top.x-(kal.hx-500)/80)*3+top.u*.25;top.v=1.6+M.random();top.w=-4.5;}else if(direk){top.u=-top.x*.5;top.v=M.random()*1.5;top.w=-7;}}
    hal='son';t=0;bekle=1.7;a.salla();
  }
  function say(s){return gol[s].filter(Boolean).length;}
  function kontrol(){
    var n0=gol[0].length,n1=gol[1].length,s0=say(0),s1=say(1),k=null;
    if(n0<=5&&n1<=5){if(s0>s1+5-n1)k=0;if(s1>s0+5-n0)k=1;}
    if(n0===n1&&n0>=5&&s0!==s1)k=s0>s1?0:1;
    if(k!==null){a.bitti(a.iki?ad(k)+' kazandı!':k?'Bilgisayar kazandı':'Kazandın!',s0+' – '+s1,a.iki||!k);return;}
    sira=1-sira;sifir();
  }
  sifir();
  a.kare(function(d){
    t+=d;saat+=d;
    if(hal==='kosu'){if(t>=.42){hal='ucus';t=0;O.gurultu(.12,900,.8);P.sac(500,522,'#7fc46a',10,130);}}
    else if(hal==='ucus'){
      var k=M.min(1,t/.55),hx=(hedef.x-500)/80,hh=M.max(BR,(YER-hedef.y)/80);top.z=KZ*k;top.x=hx*k+M.sin(k*3.14)*hx*.09;top.h=BR+(hh-BR)*k+M.sin(k*3.14)*.42;O.donM(don,-17*d,hx*2*d,0);
      iz0.push([top.x,top.h,top.z]);if(iz0.length>7)iz0.shift();kam.c=2.1*k*k*(3-2*k);kam.x=(.22+hx*.06)*k;
      kal.k=M.max(0,M.min(1,(t-.1)/.42));if(k>=1)sonuc();
    }else if(hal==='son'){
      bekle-=d;dalga=M.max(0,dalga-d*1.3);
      if(iz0.length)iz0.shift();kam.c+=((yz==='GOL!'?3.4:2.4)-kam.c)*M.min(1,d*1.6);
      // Gerçek sekme: yer çekimi, çim, file ve reklam panosu
      var ad_=M.ceil(d/.012);for(var i=0;i<ad_;i++){var q=d/ad_,ic=yz==='GOL!';top.v-=9.8*q;top.x+=top.u*q;top.h+=top.v*q;top.z+=top.w*q;
        if(top.h<BR){top.h=BR;if(M.abs(top.v)>1.2)O.nota(120,.05);top.v=M.abs(top.v)>.7?-top.v*.5:0;top.u*=.86;top.w*=.86;}if(top.h<=BR+.01){top.u*=1-1.1*q;top.w*=1-1.1*q;}
        if(ic){if(top.z>fileZ(top.h)+.12&&top.w>0){top.w=-.9;top.u*=.2;top.v*=.25;dalga=1;ar=[top.x,top.h];O.gurultu(.2,1800,.35);}if(M.abs(top.x)>3.35){top.x=top.x<0?-3.35:3.35;top.u*=-.2;}if(top.h>2.45&&top.z>KZ){top.h=2.45;top.v=0;}}
        else if(top.z>28&&top.w>0&&top.h<1.3){top.z=28;top.w*=-.35;O.gurultu(.12,400,.5);}}
      O.donM(don,-top.w*d*1.6,top.u*d*1.6,0);if(bekle<=0)kontrol();
    }
  },function(d){
    sahne();var golde=yz==='GOL!',dis=top.z>KZ+.05&&!golde;
    if(dis)topCiz();
    if(!dalga&&!kam.c)O.sabit(x,'file',function(y){file(y,0);});else file(x,dalga>.6?dalga:dalga*(1+M.sin(dalga*22)*.5));
    if(golde)topCiz();
    x.save();kaleDuz();direkler(x);kaleciCiz();x.restore();
    if(!golde&&!dis&&(hal==='ucus'||hal==='son')){izCiz();topCiz();}
    vuranCiz();
    if(hal==='nisan'||hal==='kosu')topCiz();
    if(nis&&nis.o){x.strokeStyle='#ffd24a';x.lineWidth=6;x.setLineDash([16,12]);x.lineCap='round';x.beginPath();x.moveTo(500,470);x.lineTo(nis.x,nis.y);x.stroke();x.setLineDash([]);x.lineWidth=4;x.beginPath();x.arc(nis.x,nis.y,20,0,7);x.moveTo(nis.x-28,nis.y);x.lineTo(nis.x+28,nis.y);x.moveTo(nis.x,nis.y-28);x.lineTo(nis.x,nis.y+28);x.stroke();}
    if(hal==='nisan'&&kaleci()){x.fillStyle='rgba(10,16,22,.8)';O.kutu(x,250,425,500,48,12);x.fill();x.fillStyle='#f2f5f7';x.font='bold 24px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.fillText('Atlamak istediğin yere dokun',500,457);}
    [0,1].forEach(function(s){
      var X=s?W-320:20;x.fillStyle='rgba(10,16,22,.82)';O.kutu(x,X,14,300,62,12);x.fill();x.fillStyle=s?'#ffb41f':'#e8503f';x.font='bold 21px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='left';x.fillText(ad(s)+'  '+say(s),X+16,38);
      var n=M.max(5,gol[s].length),b=gol[s].slice(-8);for(var i=0;i<M.min(8,n);i++){x.fillStyle=b[i]===undefined?'#3a5166':b[i]?'#3fbf7f':'#e8503f';x.beginPath();x.arc(X+26+i*34,57,10,0,7);x.fill();}x.textAlign='center';});
    P.ciz(x,d);
    if(yz){x.textAlign='center';x.font='bold 96px Ubuntu,"DejaVu Sans",sans-serif';x.lineWidth=14;x.lineJoin='round';x.strokeStyle='#0a1016';x.strokeText(yz,500,462);x.fillStyle=yz==='GOL!'?'#ffb41f':'#f2f5f7';x.fillText(yz,500,462);}
  });
  // Kamera yürürken arka resim ölçeklenir, çim çizgileri yeniden hesaplanır: yakındaki uzaktakinden hızlı akar
  function sahne(){
    if(!kam.c){O.sabit(x,'arka',arka);O.sabit(x,'cim',cim);}
    else{var q=olcek(KZ+18)/(1858/41.2);x.save();x.translate(500-kam.x*45*q-500*q,126-126*q);x.scale(q,q);x.drawImage(x.sb.arka.c,0,0,W,H);x.restore();cim(x);}
    if(yz==='GOL!'){x.fillStyle='#fff';for(var i=0;i<9;i++){x.beginPath();x.arc(O.rast(W),10+O.rast(140),2+M.random()*6,0,7);x.fill();}}
  }
  function arka(x){
    var i,j,g;x.fillStyle=O.gecis(x,0,200,'#0b1626','#24405c');x.fillRect(0,0,W,H);
    // Tribün: üst sıralar uzakta ve küçük, alttakiler yakında ve büyük
    var Y=2;for(j=0;j<9;j++){var b=.62+j*.075,h=24*b,ar_=17*b,n=M.ceil(W/ar_)+1;x.fillStyle=O.gecis(x,Y,Y+h,j%2?'#1c3045':'#22394f','#101f2e');x.fillRect(0,Y,W,h+1);
      for(i=0;i<n;i++){var X=(i+j%2*.5)*ar_,c=['#d8463a','#f0a92a','#3a8fd0','#d9e2ea','#4f5e6c','#c9ced4'][(i*7+j*11+i*j)%6],q=Y+11*b+(i*5+j*3)%3;x.fillStyle=c;O.kutu(x,X-6*b,q,12*b,14*b,4*b);x.fill();x.fillStyle='rgba(0,0,0,.2)';x.fillRect(X+2*b,q+2,4*b,12*b);x.fillStyle=['#e9b58c','#c98f64','#f0c9a0'][(i+j)%3];x.beginPath();x.arc(X,q-3*b,4.6*b,0,7);x.fill();x.fillStyle=['#2b1c12','#14100c','#5a3a1e'][(i*3+j)%3];x.beginPath();x.arc(X,q-4.2*b,4.6*b,3.14,6.28);x.fill();}
      Y+=h;}
    x.fillStyle=O.gecis(x,0,188,'rgba(5,10,18,.8)','rgba(5,10,18,.08)');x.fillRect(0,0,W,190);
    // Panolar: üst kenarı ışık alır, dibi çime gölge düşürür
    x.fillStyle='#0a1420';x.fillRect(0,182,W,62);[['#b3261e','#fff'],['#f2f5f7','#b3261e'],['#12406a','#ffd24a'],['#f2b21f','#16222e'],['#b3261e','#fff']].forEach(function(r,i){var X=i*200+3;x.fillStyle=r[0];x.fillRect(X,190,194,50);x.fillStyle=O.gecis(x,190,240,'rgba(255,255,255,.22)','rgba(0,0,0,.3)');x.fillRect(X,190,194,50);x.fillStyle='#dfe7ee';x.beginPath();x.moveTo(X,190);x.lineTo(X+4,185);x.lineTo(X+190,185);x.lineTo(X+194,190);x.fill();x.fillStyle=r[1];x.font='bold 27px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.fillText('PARDUS',i*200+100,224);});
    [70,930].forEach(function(X){g=x.createRadialGradient(X,4,4,X,4,230);g.addColorStop(0,'rgba(255,255,235,.75)');g.addColorStop(.15,'rgba(255,255,235,.28)');g.addColorStop(1,'rgba(255,255,235,0)');x.fillStyle=g;x.fillRect(X-230,0,460,235);});
  }
  function cim(x){
    var i,g,y0=iz(0,0,KZ+17.9)[1];
    for(i=0;i<13;i++){var a=iz(0,0,KZ+17.9-i*2.75)[1],b=i>11?H:iz(0,0,KZ+17.9-(i+1)*2.75)[1];if(a>H)break;x.fillStyle=i%2?'#2f9148':'#27803e';x.fillRect(0,a,W,M.max(0,b-a)+1);}
    x.fillStyle=O.gecis(x,y0,y0+26,'rgba(0,20,10,.5)','rgba(0,20,10,0)');x.fillRect(0,y0,W,26);
    g=x.createRadialGradient(500,420,60,500,420,620);g.addColorStop(0,'rgba(190,255,170,.16)');g.addColorStop(1,'rgba(0,20,10,.42)');x.fillStyle=g;x.fillRect(0,y0,W,H-y0);
    // Çizgiler de metreyle: kalınlıkları yaklaştıkça artar
    x.fillStyle='rgba(255,255,255,.85)';
    function dort(x0,z0,x1,z1,x2,z2,x3,z3){x.beginPath();[[x0,z0],[x1,z1],[x2,z2],[x3,z3]].forEach(function(p,i){p=iz(p[0],0,p[1]);x[i?'lineTo':'moveTo'](p[0],p[1]);});x.fill();}
    function yatay(a,b,z){dort(a,z+.11,b,z+.11,b,z-.11,a,z-.11);}function dik(X,z0,z1){dort(X-.055,z0,X+.055,z0,X+.055,z1,X-.055,z1);}
    yatay(-14,14,KZ);yatay(-5.2,5.2,KZ-5);dik(-5.2,KZ,KZ-5);dik(5.2,KZ,KZ-5);var yn=kam.c-5;dik(-7.2,KZ,yn);dik(7.2,KZ,yn);
    var n=iz(0,0,0);x.beginPath();x.ellipse(n[0],n[1],.1*n[2],.035*n[2],0,0,7);x.fill();
    // Kalenin çime düşen gölgesi
    x.fillStyle='rgba(0,25,10,.2)';dort(-3.62,KZ,3.62,KZ,4.1,KZ-1.1,-3.1,KZ-1.1);
  }
  function file(x,e){
    // Arka panel eğiktir, üst ve yan ağlar direklere bağlanır; topun çarptığı yer geriye ve dışa esner
    var G=3.62,U=2.775,i,j;
    function arkaN(u,v){var X=-G+2*G*u,h=U*.98*(1-v),z=KZ+.8+1.2*v,f=0;if(e&&ar.length){f=M.max(0,1-M.hypot(X-ar[0],h-ar[1])/1.7);f=f*f*(3-2*f)*e;}var p=iz(X*(.97),h,z+f*1.1);return[p[0]+(X/G)*f*9,p[1]-f*11];}
    function cz(n,fn){for(var k=0;k<=n;k++){var p=fn(k/n);x[k?'lineTo':'moveTo'](p[0],p[1]);}}
    function ust(u,v){var p=iz(-G+2*G*u,U,KZ),q=arkaN(u,0);return[p[0]+(q[0]-p[0])*v,p[1]+(q[1]-p[1])*v];}
    function yan(s,v,w){var p=iz(s?G:-G,U*(1-v),KZ),q=arkaN(s,v);return[p[0]+(q[0]-p[0])*w,p[1]+(q[1]-p[1])*w];}
    function dolgu(c,l){x.fillStyle=c;x.beginPath();l.forEach(function(p,i){x[i?'lineTo':'moveTo'](p[0],p[1]);});x.fill();}
    dolgu('rgba(6,14,22,.3)',[arkaN(0,0),arkaN(1,0),arkaN(1,1),arkaN(0,1)]);[0,1].forEach(function(s){dolgu('rgba(6,14,22,.46)',[yan(s,0,0),yan(s,0,1),yan(s,1,1),yan(s,1,0)]);});dolgu('rgba(6,14,22,.5)',[ust(0,0),ust(1,0),ust(1,1),ust(0,1)]);dolgu('rgba(0,20,8,.28)',[iz(-G,0,KZ),iz(G,0,KZ),arkaN(1,1),arkaN(0,1)]);
    var sk=e?12:1;x.lineWidth=1.4;x.strokeStyle='rgba(235,242,248,.5)';x.beginPath();
    for(i=0;i<=28;i++)cz(sk,function(v){return arkaN(i/28,v);});for(j=0;j<=10;j++)cz(e?24:1,function(u){return arkaN(u,j/10);});x.stroke();
    x.strokeStyle='rgba(235,242,248,.34)';x.beginPath();for(i=0;i<=28;i++)cz(1,function(v){return ust(i/28,v);});for(j=1;j<4;j++)cz(1,function(u){return ust(u,j/4);});
    [0,1].forEach(function(s){for(j=0;j<=10;j++)cz(1,function(w){return yan(s,j/10,w);});for(j=1;j<6;j++)cz(1,function(v){return yan(s,v,j/6);});});x.stroke();
    x.strokeStyle='rgba(205,214,222,.85)';x.lineWidth=4;x.lineJoin='round';x.beginPath();[0,1].forEach(function(s){var p=iz(s?G:-G,U,KZ),q=arkaN(s,0),r=arkaN(s,1),w=iz(s?G:-G,0,KZ);x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.lineTo(r[0],r[1]);x.lineTo(w[0],w[1]);});var r0=arkaN(0,1),r1=arkaN(1,1);x.moveTo(r0[0],r0[1]);x.lineTo(r1[0],r1[1]);x.stroke();
  }
  function direkler(x){
    // Yuvarlak direk: kenarı koyu, ortası parlak
    function boru(X,Y,w,h,yatay){var g=yatay?x.createLinearGradient(0,Y,0,Y+h):x.createLinearGradient(X,0,X+w,0);g.addColorStop(0,'#b9c4cd');g.addColorStop(.32,'#ffffff');g.addColorStop(.6,'#eef2f5');g.addColorStop(1,'#76848f');x.fillStyle=g;O.kutu(x,X,Y,w,h,yatay?6:3);x.fill();}
    [K.x,K.x+K.w].forEach(function(X){x.fillStyle='rgba(0,20,8,.4)';x.beginPath();x.ellipse(X+5,YER+3,14,4.5,0,0,7);x.fill();boru(X-7,K.y-4,14,YER-K.y+8);});boru(K.x-8,K.y-8,K.w+16,15,true);
  }
  function uzak(X,Y,x0,y0,x1,y1){var dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy,t=L?M.max(0,M.min(1,((X-x0)*dx+(Y-y0)*dy)/L)):0;return M.hypot(X-x0-dx*t,Y-y0-dy*t);}
  // Uzanış bitince ellerin ve ayakların yeri (kaleciCiz ile aynı hesap)
  function govde(){
    var s=1.12,dx=kal.hx-500,alt=kal.hy>235,ac=M.max(-1.42,M.min(1.42,dx/170)),R=132*s;if(alt&&M.abs(ac)<.6)ac=ac<0?-.9:.9;if(M.abs(dx)<45)ac=0;
    var rx=kal.hx-M.sin(ac)*R*.93,ry=kal.hy+M.cos(ac)*R*.93,y0=YER-62*s;ry=M.min(y0+6,M.max(ry,K.y+70));if(M.abs(ac)>.8)ry=M.min(YER-18*s,ry);
    return{ex:rx+M.sin(ac)*R*.93,ey:ry-M.cos(ac)*R*.93,ax:rx-M.sin(ac)*70*s,ay:ry+M.cos(ac)*70*s};
  }
  function kaleciCiz(){
    var m=kal.k,k=1-(1-m)*(1-m),s=1.12,dx=kal.hx-500,alt=kal.hy>235,ac=M.max(-1.42,M.min(1.42,dx/170)),R=132*s;
    if(alt&&M.abs(ac)<.6)ac=ac<0?-.9:.9; // alçak toplara yatarak gider
    if(M.abs(dx)<45)ac=0;
    var rx=kal.hx-M.sin(ac)*R*.93,ry=kal.hy+M.cos(ac)*R*.93,y0=YER-62*s+(hal==='nisan'||hal==='kosu'?M.abs(M.sin(saat*4))*4:0);ry=M.min(y0+6,M.max(ry,K.y+70));if(M.abs(ac)>.8)ry=M.min(YER-18*s,ry);
    var X=500+(rx-500)*k,Y=y0+(ry-y0)*k,A=ac*k,poz=kar(HAZIR,UCUS,k);if(ac<0){poz=ayna(poz);}
    if(hal==='son'){var dus=M.min(1,t*2.2);Y+=(YER-(M.abs(ac)>.5?20:62)*s-Y)*dus*dus;}
    x.fillStyle='rgba(0,0,0,.34)';x.beginPath();x.ellipse(X,YER+4,34+34*M.abs(M.sin(A)),8,0,0,7);x.fill();
    x.save();x.translate(X,Y);x.rotate(A);x.scale(s,s);figur(x,poz,{forma:'#2fb457',sort:'#16323f',corap:'#2fb457',eldiven:'#ff7a2f',sac:'#3a2417',no:'1',serit:'#1b7d3a',bak:top.x*.4,mutlu:yz&&yz!=='GOL!'});x.restore();
  }
  function ayna(p){var r={};Object.keys(p).forEach(function(n){var u=p[n];r[n]=typeof u==='number'?-u:typeof u[0]==='number'?[-u[0],u[1]]:[[-u[1][0],u[1][1]],[-u[0][0],u[0][1]]];});return r;}
  function vuranCiz(){
    // Topun solundan, arkadan gelir; vuruştan sonra sola açılır ki topun yolu görünsün
    var X=-1.6,z=-1,z1=-.12,X1=-.8,poz=DUR,k,ek=0,eg=0;
    if(hal==='kosu'){k=t/.42;X+=(X1-X)*k;z+=(z1-z)*k;ek=M.abs(M.sin(k*6.3))*.06;poz=kar(k<.6?kar(DUR,GERI,M.sin(k/.6*9)*.5+.5):GERI,GERI,M.max(0,(k-.5)*2));eg=-.1*k;}
    else if(hal==='ucus'){k=M.min(1,t/.1);X=X1-1.15*M.min(1,M.max(0,t-.06)/.45);z=z1;poz=kar(GERI,SUT,k);eg=-.1-.12*k;if(t>.26){k=M.min(1,(t-.26)*3.4);poz=kar(SUT,DUR,k);eg=-.22*(1-k);}}
    else if(hal==='son'){X=X1-1.15;z=z1;poz=yz==='GOL!'?kar(DUR,SEVIN,M.min(1,t*4)):DUR;if(yz==='GOL!')ek=M.abs(M.sin(t*6))*.12;}
    var p=iz(X,0,z),s=p[2]/90.5,Y=p[1]-(66+(hal==='nisan'?M.sin(saat*2.4)*.8:0))*s;if(p[0]<-160)return;
    x.fillStyle='rgba(0,20,8,.34)';x.beginPath();x.ellipse(p[0]+16*s,p[1]+2,38*s,8*s,0,0,7);x.fill();
    x.save();x.translate(p[0],p[1]-ek*p[2]);x.rotate(eg);x.translate(0,Y-p[1]);x.scale(s,s);x.globalAlpha=hal==='nisan'&&kaleci()?.85:1;figur(x,poz,sira?{forma:'#f0b21c',sort:'#1b2a44',corap:'#f0b21c',sac:'#1d130c',no:'10',yazi:'#1b2a44',arka:true,kram:'#e8503f'}:{forma:'#d9382c',sort:'#f2f5f7',corap:'#d9382c',sac:'#3b2416',no:'10',arka:true,kram:'#ffd24a'});x.restore();
  }
  function izCiz(){iz0.forEach(function(q,i){var p=iz(q[0],q[1],q[2]);x.fillStyle='rgba(255,255,255,'+(i+1)/iz0.length*.16+')';x.beginPath();x.arc(p[0],p[1],BR*p[2]*(.55+.4*i/iz0.length),0,7);x.fill();});}
  function topCiz(){ // gölge topun altına değil, çimde tam izdüşümüne düşer
    if(top.z<kam.c-9)return;var p=iz(top.x,top.h,top.z),y=iz(top.x+(top.h-BR)*.18,0,top.z),r=BR*p[2],u=M.min(1,top.h/3);
    x.fillStyle='rgba(0,20,8,'+(.42-.24*u)+')';x.beginPath();x.ellipse(y[0]+r*.2,y[1],r*(1.05+u*.5),r*(.34+u*.14),0,0,7);x.fill();cizTop(x,p[0],p[1],r,don);
  }
}});
})();
