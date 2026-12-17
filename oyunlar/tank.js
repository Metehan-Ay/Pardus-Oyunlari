/* Tank düellosu: her el biraz benzinle yer değiştirilir, sonra ateş edilir. Toprak patlamalarla oyulur. */
O.ekle({id:'tank',ad:'Tank Düellosu',tur:'masa',iki:true,renk:'#6d6236',nasil:'Tankı tutup sürükle, benzinin kadar gider. Sonra sahada nişan al ve ateş et.',
ikon:'<path d="M0 78q25-14 50-4t50 0v26H0z" fill="#4d7a3a"/><path d="M50 46L84 26l4 6-34 22z" fill="#39424d"/><path d="M34 48q0-14 16-14t16 14z" fill="#c9a03a"/><rect x="22" y="48" width="56" height="13" rx="4" fill="#ffb41f"/><rect x="18" y="60" width="64" height="15" rx="7" fill="#39424d"/><g fill="#93a7b8"><circle cx="27" cy="67.500" r="5"/><circle cx="42" cy="67.500" r="5"/><circle cx="58" cy="67.500" r="5"/><circle cx="73" cy="67.500" r="5"/></g>',
basla:function(a){
  var W=1700,H=915,G=330,HIZ=8.3,OL=1.35,DEPO=100,zem=[],t,sira=0,mermi=null,ruz=0,P=O.parca(),patla=null,mesgul=true,iz=[],oyuk=0,f1=Math.random()*6,f2=Math.random()*6,tut=false,motor=0,
    bul=O.dizi(8,function(){return{x:O.rast(W),y:50+O.rast(210),r:24+O.rast(26)};}),dag=O.dizi(3,function(i){return[W*(.26+i*.24)+O.rast(150)-75,90+O.rast(170),110+O.rast(70)];}),agac=[];
  function sin(v,en,cok){return Math.max(en,Math.min(cok,v));}
  for(var i=0;i<=W;i++){var h=700+Math.sin(i/230+f1)*62+Math.sin(i/83+f2)*20;dag.forEach(function(d){h-=d[1]*Math.exp(-Math.pow((i-d[0])/d[2],2));});zem.push(sin(h,300,H-70));}
  function yer(X){X=sin(Math.round(X),0,W);return zem[X];}
  function egim(X){return(yer(X+22)-yer(X-22))/44;}
  function otur(X){return Math.min((yer(X-18)+yer(X+18))/2,yer(X)+6);}
  t=[{x:130+O.rast(150),aci:50,guc:60,c:'#e8503f'},{x:W-130-O.rast(150),aci:50,guc:60,c:'#ffb41f'}];
  t.forEach(function(k){k.can=100;k.benzin=DEPO;k.hedef=k.x;k.y=otur(k.x);});
  for(i=0;i<34;i++){var ax=40+O.rast(W-80);if(t.every(function(k){return Math.abs(k.x-ax)>70;}))agac.push([ax,.8+Math.random()*.8]);}agac.sort(function(p,q){return p[1]-q[1];});
  function ad(s){return a.iki?['Kırmızı','Sarı'][s]:['Sen','Bilgisayar'][s];}
  function bende(){return !mesgul&&!a.bittiMi()&&(a.iki||!sira);}
  function surer(k){return Math.abs(k.hedef-k.x)>1;}
  function namlu(k,s,X){var A=k.aci*Math.PI/180,y=s?-1:1,x0=X===undefined?k.x:X,y0=X===undefined?k.y:otur(X);return{x:x0+Math.cos(A)*34*OL*y,y:y0-25*OL-Math.sin(A)*34*OL,u:Math.cos(A)*k.guc*HIZ*y,v:-Math.sin(A)*k.guc*HIZ};}
  // Bir adım ilerlemenin benzini; yokuş yukarı daha çok yakar. Geçilemeyen yerde -1
  function masraf(k,s,X,y){var e=egim(X+y*2)*y,o=t[1-s];if(X+y<34||X+y>W-34||e<-1.9||Math.abs(X+y-o.x)<84*OL&&Math.abs(X+y-o.x)<Math.abs(X-o.x))return -1;return .32*(1+Math.max(0,-e)*1.5);}
  function uzanir(k,s,y){var X=k.x,b=k.benzin,m;while((m=masraf(k,s,X,y))>=0&&b>=m){b-=m;X+=y;}return X;}
  function nisan(X,Y){
    var k=t[sira],dx=(X-k.x)*(sira?-1:1),dy=k.y-25*OL-Y;
    k.aci=Math.round(sin(Math.atan2(dy,Math.max(dx,1))*57.3,5,88));k.guc=Math.round(sin(Math.hypot(dx,dy)/7,15,100));yaz();
  }
  var x=a.tuval(W,H,function(X,Y){
    if(!bende())return;var k=t[sira];tut=Math.abs(X-k.x)<62&&Y>k.y-72&&Y<k.y+46;if(tut)O.ses('tik');else nisan(X,Y);
  });
  x.sur=function(tip,X,Y){if(!bende()){tut=false;return;}if(tip===2){tut=false;return;}if(tut)t[sira].hedef=sin(X,34,W-34);else nisan(X,Y);};
  var pn=a.panel(),bz=O.el('',pn),p=O.el('tuslar',pn);p.style.gridTemplateColumns='1fr 1.3fr 1fr';
  bz.style.cssText='display:block;width:100%;padding:0 .4rem;margin-bottom:.7rem;font-size:1.25rem;color:#b9c8d4';
  bz.innerHTML='<span style="display:flex;justify-content:space-between;margin-bottom:.3rem"><span>Benzin</span><b></b></span><span style="display:block;height:1.7rem;border-radius:.5rem;background:#101820;overflow:hidden"><i style="display:block;height:100%;width:100%;border-radius:.5rem;background:linear-gradient(#ffd76a,#e8961a)"></i></span>';
  var bzY=bz.querySelector('b'),bzC=bz.querySelector('i'),bzS=-1;
  [[-1,270],[0,0],[1,90]].forEach(function(q){
    if(!q[0]){var o=O.el('',p,'Sür');o.style.cssText='display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:bold';return;}
    var e=O.el('tus',p,O.ok(q[1]));e.style.minHeight='5.4rem';O.dokun(e,function(){if(!bende())return;var k=t[sira];if((k.hedef-k.x)*q[0]<0)k.hedef=k.x;k.hedef=sin(k.hedef+q[0]*55,34,W-34);});
  });
  function satir(ad,alan,en,cok){
    var e=O.el('tus',p,'−');var o=O.el('',p);o.style.cssText='display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:2.2rem;font-weight:bold';var b=O.el('tus',p,'+');
    e.style.minHeight=b.style.minHeight='5.4rem';
    [[e,-1],[b,1]].forEach(function(q){O.dokun(q[0],function(){if(!bende())return;var k=t[sira];k[alan]=sin(k[alan]+q[1],en,cok);yaz();});});
    return function(){o.innerHTML='<span style="font-size:1.1rem;color:#93a7b8">'+ad+'</span>'+t[sira][alan]+(alan==='aci'?'°':'');};
  }
  var y1=satir('Açı','aci',5,88),y2=satir('Güç','guc',15,100);
  var at=O.el('tus',p,'ATEŞ');at.style.cssText='grid-column:1 / 4;background:#e8503f;min-height:7.5rem;font-size:3rem';O.dokun(at,function(){if(bende()){t[sira].hedef=t[sira].x;ates();}});
  function yaz(){y1();y2();a.durum(ad(0)+' '+t[0].can+' – '+t[1].can+' '+ad(1)+' &nbsp; Sıra: '+ad(sira)+(ruz?' &nbsp; Rüzgâr '+(ruz<0?'←':'→')+' '+Math.abs(Math.round(ruz/4)):''));}
  function ates(){mesgul=true;tut=false;var k=t[sira],m=namlu(k,sira);mermi=m;k.tep=1;iz=[];O.gurultu(.3,700,.6);P.sac(m.x,m.y,'#ffd76a',18,240);P.sac(m.x,m.y,'#c9d2da',10,110);}
  function tur(){ruz=[0,(Math.random()*2-1)*45,(Math.random()*2-1)*95][a.z];t[sira].benzin=DEPO;t[sira].hedef=t[sira].x;yaz();if(!a.iki&&sira)a.sure(yerSec,600);else mesgul=false;}
  // Verilen yerden atışları dener; hedefe en yakın düşen açıyı ve gücü bulur
  function dene(X,h,ince){
    var k={aci:0,guc:0},en=1e9,s=[50,60];
    for(var A=30;A<=80;A+=ince?5:10)for(var g=25;g<=100;g+=ince?1.5:4){
      k.aci=A;k.guc=g;var m=namlu(k,1,X),n=0;
      while(m.y<yer(m.x)&&m.x>-200&&m.x<W+200&&n++<400){m.u+=ruz*.03;m.v+=G*.03;m.x+=m.u*.03;m.y+=m.v*.03;}
      var f=Math.abs(m.x-h)+(n>399?500:0);if(f<en){en=f;s=[A,g];}
    }
    return{f:en,s:s};
  }
  // Bilgisayar önce benzininin yettiği yerlerden hangisinin atışa uygun olduğuna bakar
  function yerSec(){
    var k=t[1],s=uzanir(k,1,-1),e=uzanir(k,1,1),ay=[k.x],en=1e9,iyi=k.x;
    for(var i=0;i<[1,3,5][a.z];i++)ay.push(s+Math.random()*(e-s));
    ay.forEach(function(X,i){var d=dene(X,t[0].x),p=d.f+(i?0:k.yedi?90:12)+Math.random()*[200,40,8][a.z];if(p<en){en=p;iyi=X;}});
    k.yedi=false;k.hedef=iyi;(function bekle(){a.sure(function(){if(surer(k))bekle();else hesapla();},250);})();
  }
  function hesapla(){
    var k=t[1],d=dene(k.x,t[0].x+(Math.random()*2-1)*[210,95,30][a.z],true);k.son=[k.aci,k.guc];
    k.aci=d.s[0];k.guc=Math.round(d.s[1]);yaz();a.sure(ates,700);
  }
  a.kare(function(d){
    t.forEach(function(k,s){
      k.tep=Math.max(0,(k.tep||0)-d*4);
      if(!mermi&&!patla&&s===sira&&surer(k)){
        var y=k.hedef>k.x?1:-1,n=Math.min(Math.abs(k.hedef-k.x),190*d),gi=0,m;
        while(gi<n){var ad1=Math.min(1,n-gi);m=masraf(k,s,k.x,y);if(m<0||k.benzin<m*ad1){k.hedef=k.x;gi=-1;break;}k.benzin-=m*ad1;k.x+=y*ad1;gi+=ad1;}
        k.teker=(k.teker||0)+y*Math.max(0,gi)*.14;motor-=d;if(motor<=0){motor=.11;O.gurultu(.1,190,.22);P.sac(k.x-y*36,k.y-4,'#b9a58a',2,50);}
        k.y=otur(k.x);
      }else{var yy=otur(k.x);if(k.y<yy-1)k.y=Math.min(yy,k.y+260*d);else k.y=yy;}
      var e=Math.atan(sin(egim(k.x),-1.6,1.6));k.yat=(k.yat||0)+(e-(k.yat||0))*Math.min(1,d*12);
    });
    if(patla){patla.t-=d;if(patla.t<=0){patla=null;
      var o=t[0].can<=0,b=t[1].can<=0;
      if(o||b){var k=o&&b?-1:o?1:0;a.bitti(k<0?'Berabere!':a.iki?ad(k)+' kazandı!':k?'Bilgisayar kazandı':'Kazandın!','Kalan can: '+Math.max(t[0].can,0)+' – '+Math.max(t[1].can,0),a.iki||k===0);return;}
      sira=1-sira;tur();}return;}
    if(!mermi)return;
    var m=mermi;m.u+=ruz*d;m.v+=G*d;m.x+=m.u*d;m.y+=m.v*d;if(!iz.length||Math.hypot(m.x-iz[iz.length-1][0],m.y-iz[iz.length-1][1])>22)iz.push([m.x,m.y]);
    var vur=t.some(function(k){return Math.abs(m.x-k.x)<26*OL&&m.y>k.y-34*OL&&m.y<k.y+4;}),X=Math.round(m.x);
    if(X<-350||X>W+350){mermi=null;patla={t:.5,r:0,x:-999,y:0};return;}
    if(vur||(X>=0&&X<=W&&m.y>=zem[X])){
      var R=64;mermi=null;patla={t:.95,x:m.x,y:m.y,r:R};oyuk++;O.gurultu(.8,450,.9);a.salla();P.sac(m.x,m.y,'#ff8a3c',38,420);P.sac(m.x,m.y,'#ffd24a',16,260);P.sac(m.x,m.y,'#6b5238',26,300);
      for(var i=Math.max(0,X-R);i<=Math.min(W,X+R);i++){var q=m.y+Math.sqrt(R*R-(i-X)*(i-X))*.85;if(zem[i]<q)zem[i]=Math.min(H-30,Math.max(zem[i],q));}
      agac=agac.filter(function(q){return Math.abs(q[0]-m.x)>R;});
      t.forEach(function(k){var u=Math.hypot(k.x-m.x,k.y-14*OL-m.y);if(u<108){k.can=Math.max(0,k.can-Math.round(Math.min(45,(108-u)*.66)));k.vur=.4;k.yedi=true;a.ucan(a.nokta(x,k.x,k.y-90,70),'−'+Math.round(Math.min(45,(108-u)*.66)),'#ff7a66',.8);}});yaz();
    }
  },function(d){
    O.sabit(x,'gok',function(x){var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2d5d94');g.addColorStop(.6,'#f0b583');g.addColorStop(1,'#f7dcae');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='rgba(255,240,200,.35)';x.beginPath();x.arc(1290,290,98,0,7);x.fill();x.fillStyle='#fff1cc';x.beginPath();x.arc(1290,290,62,0,7);x.fill();});
    x.fillStyle='rgba(255,255,255,.35)';bul.forEach(function(b){b.x=(b.x+(ruz*.7+3)*d+W+190)%(W+190);var X=b.x-95;x.beginPath();x.arc(X,b.y,b.r,0,7);x.arc(X+b.r,b.y-8,b.r*1.2,0,7);x.arc(X+b.r*2.2,b.y,b.r*.9,0,7);x.fill();});
    O.sabit(x,'toprak',function(x){
      [['#a89aa0',430,150,61,70],['#8a7a78',520,105,43,46]].forEach(function(q,n){x.fillStyle=q[0];x.beginPath();x.moveTo(0,H);for(var i=0;i<=W+20;i+=20)x.lineTo(i,q[1]+Math.sin(i/q[2]+f2+n*2)*q[4]+Math.sin(i/q[3]+n)*18);x.lineTo(W+20,H);x.fill();});
      agac.forEach(function(q){x.save();x.translate(q[0],yer(q[0])+6);x.scale(q[1],q[1]);x.fillStyle='#5b3a22';x.fillRect(-4,-16,8,18);[[26,-10],[21,-28],[15,-45]].forEach(function(r,i){x.fillStyle=['#2f6b3a','#38803f','#489a4b'][i];x.beginPath();x.moveTo(-r[0],r[1]);x.lineTo(0,r[1]-30);x.lineTo(r[0],r[1]);x.closePath();x.fill();});x.restore();});
      x.beginPath();x.moveTo(0,H);for(var i=0;i<=W;i+=2)x.lineTo(i,zem[i]);x.lineTo(W,H);x.closePath();x.fillStyle=O.gecis(x,420,H,'#7a5a3a','#3b2a1c');x.fill();
      x.strokeStyle='#4a7230';x.lineWidth=15;x.lineJoin='round';x.beginPath();for(i=0;i<=W;i+=2)x[i?'lineTo':'moveTo'](i,zem[i]+6);x.stroke();x.strokeStyle='#79ad4d';x.lineWidth=6;x.beginPath();for(i=0;i<=W;i+=2)x[i?'lineTo':'moveTo'](i,zem[i]+2);x.stroke();
      x.fillStyle='rgba(0,0,0,.13)';for(i=0;i<110;i++){var X=i*71%W,Y=zem[X]+38+i*37%230;x.beginPath();x.ellipse(X,Y,11+i%4*5,5+i%3,0,0,7);x.fill();}},oyuk);
    // Benzinin yettiği yol toprağın üstünde işaretlenir
    if(bende()){var kk=t[sira],u1=uzanir(kk,sira,-1),u2=uzanir(kk,sira,1);if(u2-u1>8){x.strokeStyle='rgba(255,210,74,.85)';x.lineWidth=6;x.lineCap='round';x.beginPath();for(var i=u1;i<=u2;i+=6)x[i===u1?'moveTo':'lineTo'](i,yer(i)+1);x.stroke();[[u1,-1],[u2,1]].forEach(function(q){var Y=yer(q[0]);x.fillStyle='#ffd24a';x.beginPath();x.moveTo(q[0]+q[1]*17,Y-9);x.lineTo(q[0],Y-20);x.lineTo(q[0],Y+2);x.closePath();x.fill();});}}
    iz.forEach(function(n){x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.arc(n[0],n[1],3.5,0,7);x.fill();});
    t.forEach(function(k,s){
      var A=k.aci*Math.PI/180,y=s?-1:1,j;k.vur=(k.vur||0)-d;
      if(s===sira&&bende()){x.fillStyle='rgba(255,255,255,.9)';var m=namlu(k,s),n=[16,9,5][a.z];for(j=1;j<=n;j++){var z=j*.1;x.beginPath();x.arc(m.x+m.u*z+.5*ruz*z*z,m.y+m.v*z+.5*G*z*z,5.5-j*.16,0,7);x.fill();}}
      x.save();x.translate(k.x,k.y);x.scale(OL,OL);
      x.save();x.translate(-k.tep*5*y*Math.cos(A),-25+k.tep*5*Math.sin(A));x.rotate(-A*y);x.fillStyle='#2b343d';x.fillRect(s?-38:0,-4,38,8);x.fillRect(s?-42:34,-6,8,12);x.restore();
      x.save();x.rotate(k.yat||0);
      x.fillStyle=k.vur>0?'#fff':k.c;x.beginPath();x.arc(0,-20,14,3.14,6.29);x.fill();O.kutu(x,-26,-21,52,12,4);x.fill();x.fillStyle='rgba(255,255,255,.3)';x.beginPath();x.ellipse(-4,-28,7,2.6,-.3,0,7);x.fill();x.fillStyle='rgba(0,0,0,.2)';x.fillRect(-26,-13,52,4);
      x.fillStyle='#2b343d';O.kutu(x,-30,-11,60,13,6);x.fill();for(j=-2;j<3;j++){x.fillStyle='#8497a6';x.beginPath();x.arc(j*11,-4.5,4.2,0,7);x.fill();x.strokeStyle='#39424d';x.lineWidth=1.6;x.beginPath();var w=(k.teker||0)+j;x.moveTo(j*11-Math.cos(w)*4,-4.5-Math.sin(w)*4);x.lineTo(j*11+Math.cos(w)*4,-4.5+Math.sin(w)*4);x.stroke();}
      x.restore();
      x.fillStyle='rgba(10,16,22,.8)';x.fillRect(-32,-70,64,9);x.fillStyle=k.can>50?'#3fbf7f':k.can>25?'#ffb41f':'#e8503f';x.fillRect(-31,-69,62*k.can/100,7);x.restore();
    });
    if(mermi){x.fillStyle='#16222e';x.beginPath();x.arc(mermi.x,mermi.y,8.5,0,7);x.fill();x.fillStyle='#ff8a3c';x.beginPath();x.arc(mermi.x-mermi.u*.012,mermi.y-mermi.v*.012,5.5,0,7);x.fill();}
    if(patla&&patla.r){var o=patla.t/.95;x.globalAlpha=o;x.fillStyle='#ffb41f';x.beginPath();x.arc(patla.x,patla.y,patla.r*(1.5-o*.6),0,7);x.fill();x.fillStyle='#fff2cf';x.beginPath();x.arc(patla.x,patla.y,patla.r*o,0,7);x.fill();x.globalAlpha=1;}
    var bn=Math.round(t[sira].benzin);if(bn!==bzS){bzS=bn;bzY.textContent=bn;bzC.style.width=bn+'%';}
    P.ciz(x,d);return bende()&&!patla&&!surer(t[sira]);
  });
  yaz();tur();
}});
