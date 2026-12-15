/* Tank düellosu: sırayla atış, toprak patlamalarla oyulur. */
O.ekle({id:'tank',ad:'Tank Düellosu',tur:'masa',iki:true,renk:'#6d6236',nasil:'Sahada parmağını sürükleyip nişan al, oklarla ince ayar yap, Ateş. Rüzgâra dikkat et.',
ikon:'<path d="M0 78q25-14 50-4t50 0v26H0z" fill="#4d7a3a"/><path d="M50 46L84 26l4 6-34 22z" fill="#39424d"/><path d="M34 48q0-14 16-14t16 14z" fill="#c9a03a"/><rect x="22" y="48" width="56" height="13" rx="4" fill="#ffb41f"/><rect x="18" y="60" width="64" height="15" rx="7" fill="#39424d"/><g fill="#93a7b8"><circle cx="27" cy="67.500" r="5"/><circle cx="42" cy="67.500" r="5"/><circle cx="58" cy="67.500" r="5"/><circle cx="73" cy="67.500" r="5"/></g>',
basla:function(a){
  var W=1040,H=560,G=330,zem=[],t,sira=0,mermi=null,ruz=0,P=O.parca(),patla=null,mesgul=true,iz=[],oyuk=0,f1=Math.random()*6,f2=Math.random()*6,bul=O.dizi(5,function(){return{x:O.rast(W),y:40+O.rast(110),r:18+O.rast(18)};});
  for(var i=0;i<=W;i++)zem.push(380+Math.sin(i/150+f1)*55+Math.sin(i/63+f2)*24-110*Math.exp(-Math.pow((i-W/2)/(90+f1*9),2)));
  t=[{x:110+O.rast(70),can:100,aci:50,guc:60,c:'#e8503f'},{x:W-110-O.rast(70),can:100,aci:50,guc:60,c:'#ffb41f'}];
  t.forEach(function(k){var y=zem[k.x];for(var i=-26;i<=26;i++)zem[k.x+i]=y;k.y=y;});
  function ad(s){return a.iki?['Kırmızı','Sarı'][s]:['Sen','Bilgisayar'][s];}
  function bende(){return !mesgul&&!a.bittiMi()&&(a.iki||!sira);}
  function namlu(k,s){var A=k.aci*Math.PI/180,y=s?-1:1;return{x:k.x+Math.cos(A)*34*y,y:k.y-25-Math.sin(A)*34,u:Math.cos(A)*k.guc*6.6*y,v:-Math.sin(A)*k.guc*6.6};}
  function nisan(X,Y){
    if(!bende())return;var k=t[sira],dx=(X-k.x)*(sira?-1:1),dy=k.y-25-Y;
    k.aci=Math.round(Math.max(5,Math.min(88,Math.atan2(dy,Math.max(dx,1))*57.3)));k.guc=Math.round(Math.max(15,Math.min(100,Math.hypot(dx,dy)/5.2)));yaz();
  }
  var x=a.tuval(W,H,nisan);x.sur=function(t,X,Y){if(t===1)nisan(X,Y);};
  var p=O.el('tuslar',a.panel());p.style.gridTemplateColumns='1fr 1.3fr 1fr';
  function satir(ad,alan,en,cok){
    var e=O.el('tus',p,'−');var o=O.el('',p);o.style.cssText='display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:2.2rem;font-weight:bold';var b=O.el('tus',p,'+');
    e.style.minHeight=b.style.minHeight='6rem';
    [[e,-1],[b,1]].forEach(function(q){O.dokun(q[0],function(){if(!bende())return;var k=t[sira];k[alan]=Math.max(en,Math.min(cok,k[alan]+q[1]));yaz();});});
    return function(){o.innerHTML='<span style="font-size:1.1rem;color:#93a7b8">'+ad+'</span>'+t[sira][alan]+(alan==='aci'?'°':'');};
  }
  var y1=satir('Açı','aci',5,88),y2=satir('Güç','guc',15,100);
  var at=O.el('tus',p,'ATEŞ');at.style.cssText='grid-column:1 / 4;background:#e8503f;min-height:8rem;font-size:3rem';O.dokun(at,function(){if(bende())ates();});
  function yaz(){y1();y2();a.durum(ad(0)+' '+t[0].can+' – '+t[1].can+' '+ad(1)+' &nbsp; Sıra: '+ad(sira)+(ruz?' &nbsp; Rüzgâr '+(ruz<0?'←':'→')+' '+Math.abs(Math.round(ruz/4)):''));}
  function ates(){mesgul=true;var m=namlu(t[sira],sira);mermi=m;iz=[];O.gurultu(.3,700,.6);P.sac(m.x,m.y,'#ffd76a',14,200);}
  function tur(){ruz=[0,(Math.random()*2-1)*45,(Math.random()*2-1)*95][a.z];yaz();if(!a.iki&&sira)a.sure(hesapla,700);else mesgul=false;}
  // Bilgisayar atışlarını dener, en yakına düşeni seviyesine göre sapmayla kullanır
  function hesapla(){
    var k=t[1],h=t[0].x+(Math.random()*2-1)*[150,70,22][a.z],en=1e9,s=[50,60];
    for(var A=30;A<=80;A+=5)for(var g=25;g<=100;g+=1.5){
      k.aci=A;k.guc=g;var m=namlu(k,1),n=0;
      while(m.y<zem[Math.max(0,Math.min(W,Math.round(m.x)))]&&m.x>-200&&m.x<W+200&&n++<400){m.u+=ruz*.03;m.v+=G*.03;m.x+=m.u*.03;m.y+=m.v*.03;}
      var f=Math.abs(m.x-h);if(f<en){en=f;s=[A,g];}
    }
    k.aci=s[0];k.guc=Math.round(s[1]);yaz();a.sure(ates,700);
  }
  a.kare(function(d){
    t.forEach(function(k){var y=zem[Math.round(k.x)];if(k.y<y-1){k.y=Math.min(y,k.y+220*d);}});
    if(patla){patla.t-=d;if(patla.t<=0){patla=null;
      var o=t[0].can<=0,b=t[1].can<=0;
      if(o||b){var k=o&&b?-1:o?1:0;a.bitti(k<0?'Berabere!':a.iki?ad(k)+' kazandı!':k?'Bilgisayar kazandı':'Kazandın!','Kalan can: '+Math.max(t[0].can,0)+' – '+Math.max(t[1].can,0),a.iki||k===0);return;}
      sira=1-sira;tur();}return;}
    if(!mermi)return;
    var m=mermi;m.u+=ruz*d;m.v+=G*d;m.x+=m.u*d;m.y+=m.v*d;if(!iz.length||Math.hypot(m.x-iz[iz.length-1][0],m.y-iz[iz.length-1][1])>16)iz.push([m.x,m.y]);
    var vur=t.some(function(k){return Math.abs(m.x-k.x)<26&&m.y>k.y-34&&m.y<k.y+4;}),X=Math.round(m.x);
    if(X<-250||X>W+250){mermi=null;patla={t:.5,r:0,x:-999,y:0};return;}
    if(vur||(X>=0&&X<=W&&m.y>=zem[X])){
      var R=48;mermi=null;patla={t:.95,x:m.x,y:m.y,r:R};oyuk++;O.gurultu(.8,450,.9);a.salla();P.sac(m.x,m.y,'#ff8a3c',34,330);P.sac(m.x,m.y,'#6b5238',22,240);
      for(var i=Math.max(0,X-R);i<=Math.min(W,X+R);i++){var q=m.y+Math.sqrt(R*R-(i-X)*(i-X));if(zem[i]<q)zem[i]=Math.min(H-22,Math.max(zem[i],q));}
      t.forEach(function(k){var u=Math.hypot(k.x-m.x,k.y-14-m.y);if(u<82){k.can=Math.max(0,k.can-Math.round(Math.min(45,(82-u)*.85)));k.vur=.4;}});yaz();
    }
  },function(d){
    O.sabit(x,'gok',function(x){var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2d5d94');g.addColorStop(.6,'#f0b583');g.addColorStop(1,'#f7dcae');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='rgba(255,240,200,.4)';x.beginPath();x.arc(800,190,62,0,7);x.fill();x.fillStyle='#fff1cc';x.beginPath();x.arc(800,190,40,0,7);x.fill();});
    x.fillStyle='rgba(255,255,255,.35)';bul.forEach(function(b){b.x=(b.x+ruz*d*.5+W+120)%(W+120);var X=b.x-60;x.beginPath();x.arc(X,b.y,b.r,0,7);x.arc(X+b.r,b.y-8,b.r*1.2,0,7);x.arc(X+b.r*2.2,b.y,b.r*.9,0,7);x.fill();});
    O.sabit(x,'toprak',function(x){x.fillStyle='#8a7a78';x.beginPath();x.moveTo(0,H);for(var i=0;i<=W;i+=20)x.lineTo(i,300+Math.sin(i/95+f2)*42+Math.sin(i/41)*13);x.lineTo(W,H);x.fill();
    x.beginPath();x.moveTo(0,H);for(i=0;i<=W;i+=2)x.lineTo(i,zem[i]);x.lineTo(W,H);x.closePath();x.fillStyle=O.gecis(x,280,H,'#7a5a3a','#3b2a1c');x.fill();
    x.strokeStyle='#5f8f3f';x.lineWidth=8;x.lineJoin='round';x.beginPath();for(i=0;i<=W;i+=2)x[i?'lineTo':'moveTo'](i,zem[i]+3);x.stroke();x.fillStyle='rgba(0,0,0,.13)';for(i=0;i<60;i++){var X=i*71%W,Y=zem[X]+26+i*37%150;x.beginPath();x.ellipse(X,Y,8+i%4*4,4+i%3,0,0,7);x.fill();}},oyuk);
    iz.forEach(function(n,i){x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.arc(n[0],n[1],2.5,0,7);x.fill();});
    t.forEach(function(k,s){
      var A=k.aci*Math.PI/180,y=s?-1:1;k.vur=(k.vur||0)-d;
      if(s===sira&&bende()){x.fillStyle='rgba(255,255,255,.9)';var m=namlu(k,s),n=[16,9,5][a.z];for(var j=1;j<=n;j++){var z=j*.085;x.beginPath();x.arc(m.x+m.u*z+.5*ruz*z*z,m.y+m.v*z+.5*G*z*z,4-j*.12,0,7);x.fill();}}
      x.save();x.translate(k.x,k.y);
      x.save();x.translate(0,-25);x.rotate(-A*y);x.fillStyle='#2b343d';x.fillRect(s?-38:0,-4,38,8);x.fillRect(s?-42:34,-6,8,12);x.restore();
      x.fillStyle=k.vur>0?'#fff':k.c;x.beginPath();x.arc(0,-20,14,3.14,6.29);x.fill();O.kutu(x,-26,-21,52,12,4);x.fill();x.fillStyle='rgba(0,0,0,.2)';x.fillRect(-26,-13,52,4);
      x.fillStyle='#2b343d';O.kutu(x,-30,-11,60,13,6);x.fill();x.fillStyle='#8497a6';for(j=-2;j<3;j++){x.beginPath();x.arc(j*11,-4.500,4,0,7);x.fill();}
      x.fillStyle='rgba(10,16,22,.8)';x.fillRect(-32,-64,64,9);x.fillStyle=k.can>50?'#3fbf7f':k.can>25?'#ffb41f':'#e8503f';x.fillRect(-31,-63,62*k.can/100,7);x.restore();
    });
    if(mermi){x.fillStyle='#16222e';x.beginPath();x.arc(mermi.x,mermi.y,6,0,7);x.fill();x.fillStyle='#ff8a3c';x.beginPath();x.arc(mermi.x-mermi.u*.012,mermi.y-mermi.v*.012,4,0,7);x.fill();}
    if(patla&&patla.r){var o=patla.t/.95;x.globalAlpha=o;x.fillStyle='#ffb41f';x.beginPath();x.arc(patla.x,patla.y,patla.r*(1.5-o*.6),0,7);x.fill();x.fillStyle='#fff2cf';x.beginPath();x.arc(patla.x,patla.y,patla.r*o,0,7);x.fill();x.globalAlpha=1;}
    P.ciz(x,d);return bende()&&!patla;
  });
  yaz();tur();
}});
