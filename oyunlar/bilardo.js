/* Bilardo: sırayla vurulur, top sokan bir daha vurur. 9 topun çoğunu sokan kazanır. */
O.ekle({id:'bilardo',ad:'Bilardo',tur:'masa',iki:true,renk:'#1f6b4f',nasil:'Masaya dokunup nişan al, gücü seç, Vur. Top sokan devam eder, çok sokan kazanır.',
ikon:'<rect x="6" y="20" width="88" height="60" rx="8" fill="#6b3f22"/><rect x="13" y="27" width="74" height="46" fill="#1f8a5f"/><g fill="#0a1016"><circle cx="14" cy="28" r="5"/><circle cx="50" cy="26" r="5"/><circle cx="86" cy="28" r="5"/><circle cx="14" cy="72" r="5"/><circle cx="50" cy="74" r="5"/><circle cx="86" cy="72" r="5"/></g><circle cx="62" cy="50" r="6" fill="#e8503f"/><circle cx="73" cy="43" r="6" fill="#ffb41f"/><circle cx="73" cy="57" r="6" fill="#3d9be0"/><circle cx="34" cy="50" r="6" fill="#fff"/><path d="M4 50h23" stroke="#e3c08a" stroke-width="4"/>',
basla:function(a){
  var W=1040,H=560,K=46,R=15,CR=27,DELIK=[[K,K],[W/2,K-8],[W-K,K],[K,H-K],[W/2,H-K+8],[W-K,H-K]];
  var RN=['#f7f7f2','#f2c230','#2f62c9','#d8412f','#6b3fa0','#e8772e','#2b8a57','#8c2433','#20242a','#e59ab5'];
  var top=[],sira=0,puan=[0,0],hareket=false,aci=0,guc=2,soktu=0,faul=false,ilkVurus=false,GUC=[330,580,850,1250],isteka=0,bitti=false,iz=[[38],[20],[8]];
  function kur(){
    top=[{n:0,x:260,y:H/2,u:0,v:0}];var y=[[0,0],[1,-1],[1,1],[2,-2],[2,0],[2,2],[3,-1],[3,1],[4,0]],s=O.karistir([1,2,3,4,5,6,7,8,9]);
    y.forEach(function(p,i){top.push({n:s[i],x:700+p[0]*R*1.76,y:H/2+p[1]*R*1.02,u:0,v:0});});
  }
  kur();
  function ad(s){return a.iki?['Kırmızı','Sarı'][s]:['Sen','Bilgisayar'][s];}
  var x=a.tuval(W,H,function(X,Y){if(hareket||(!a.iki&&sira))return;aci=Math.atan2(Y-top[0].y,X-top[0].x);ciz(x);},function(x){ciz(x);});
  var p=O.el('tuslar',a.panel());p.style.gridTemplateColumns='1fr 1fr 1fr 1fr';
  function tus(ic,gen,fn){var e=O.el('tus',p,ic);e.style.gridColumn='span '+gen;O.dokun(e,function(){if(!hareket&&!a.bittiMi()&&(a.iki||!sira))fn();});return e;}
  tus(O.ok(270),2,function(){aci-=.009;ciz(x);});tus(O.ok(90),2,function(){aci+=.009;ciz(x);});
  var g=['Hafif','Orta','Sert','Tam'].map(function(t,i){var e=tus(t,1,function(){guc=i;O.ses('tik');sec();});e.style.fontSize='1.25rem';return e;});
  function sec(){g.forEach(function(e,i){e.className='tus'+(i===guc?' secili':'');});}sec();
  var vur=tus('VUR',4,function(){isteka=.28;});vur.style.cssText+=';background:#3fbf7f;color:#0a1016;min-height:8rem;font-size:3rem';
  function at(A,G){var t=top[0];t.u=Math.cos(A)*G;t.v=Math.sin(A)*G;hareket=true;soktu=0;faul=false;O.gurultu(.08,2500,.5);}
  // Beyazın A yönünde ilk değeceği yer
  function isin(A){
    var t=top[0],dx=Math.cos(A),dy=Math.sin(A),en=1e9,h=null;
    top.slice(1).forEach(function(b){var ex=b.x-t.x,ey=b.y-t.y,k=ex*dx+ey*dy,q=ex*ex+ey*ey-k*k;if(k>0&&q<4*R*R){var m=k-Math.sqrt(4*R*R-q);if(m<en){en=m;h=b;}}});
    var d=Math.min(dx>0?(W-K-R-t.x)/dx:dx<0?(K+R-t.x)/dx:1e9,dy>0?(H-K-R-t.y)/dy:dy<0?(K+R-t.y)/dy:1e9);
    return d<en?{m:d}:{m:en,b:h};
  }
  function acik(x0,y0,x1,y1,haric){
    var L=Math.hypot(x1-x0,y1-y0),dx=(x1-x0)/L,dy=(y1-y0)/L;
    return top.every(function(b){if(haric.indexOf(b)>=0)return true;var k=(b.x-x0)*dx+(b.y-y0)*dy;return k<0||k>L||Math.abs((b.x-x0)*dy-(b.y-y0)*dx)>2*R-1;});
  }
  function bilgisayar(){
    var t=top[0],en=-1e9,A=0,G=2;
    top.slice(1).forEach(function(b){DELIK.forEach(function(d){
      var L=Math.hypot(d[0]-b.x,d[1]-b.y),ux=(d[0]-b.x)/L,uy=(d[1]-b.y)/L,hx=b.x-ux*2*R,hy=b.y-uy*2*R,M=Math.hypot(hx-t.x,hy-t.y)||1,c=((hx-t.x)*ux+(hy-t.y)*uy)/M;
      if(c<.25||!acik(t.x,t.y,hx,hy,[t,b])||!acik(b.x,b.y,d[0],d[1],[t,b]))return;
      var s=c*900-L*.8-M*.45;if(s>en){en=s;A=Math.atan2(hy-t.y,hx-t.x);G=(M+L/c)>820?3:(M+L/c)>420?2:1;}
    });});
    if(en<-1e8){var h=O.sec(top.slice(1));A=Math.atan2(h.y-t.y,h.x-t.x);G=2;}
    aci=A+(Math.random()+Math.random()-1)*[.07,.028,.007][a.z];guc=G;sec();ciz(x);a.sure(function(){isteka=.28;},800);
  }
  function siradaki(){
    var kaldi=top.length-1;
    if(puan[0]>4||puan[1]>4||!kaldi){var k=puan[0]>puan[1]?0:1;bitti=true;a.bitti(a.iki?ad(k)+' kazandı!':k?'Bilgisayar kazandı':'Kazandın!',puan[0]+' – '+puan[1],a.iki||!k);return;}
    if(faul||!soktu)sira=1-sira;
    yazi(faul?'Beyaz düştü. ':'');
    if(top[1]){var en=1e9;top.slice(1).forEach(function(b){var d=Math.hypot(b.x-top[0].x,b.y-top[0].y);if(d<en){en=d;aci=Math.atan2(b.y-top[0].y,b.x-top[0].x);}});}
    ciz(x);if(!a.iki&&sira)a.sure(bilgisayar,700);
  }
  function yazi(e){a.durum((e||'')+ad(0)+' '+puan[0]+' – '+puan[1]+' '+ad(1)+' &nbsp; Sıra: '+ad(sira));}
  function adim(d){
    top.forEach(function(t){
      var h=Math.hypot(t.u,t.v);if(h>0){var y=Math.max(0,h-(95+h*.42)*d);t.u*=y/h;t.v*=y/h;if(y<4)t.u=t.v=0;}
      t.x+=t.u*d;t.y+=t.v*d;
      var agiz=DELIK.some(function(q){return Math.hypot(t.x-q[0],t.y-q[1])<CR+10;});
      if(!agiz){
        if(t.x<K+R&&t.u<0){t.x=K+R;t.u*=-.82;}if(t.x>W-K-R&&t.u>0){t.x=W-K-R;t.u*=-.82;}
        if(t.y<K+R&&t.v<0){t.y=K+R;t.v*=-.82;}if(t.y>H-K-R&&t.v>0){t.y=H-K-R;t.v*=-.82;}
      }
    });
    for(var i=0;i<top.length;i++)for(var j=i+1;j<top.length;j++){
      var p=top[i],q=top[j],dx=q.x-p.x,dy=q.y-p.y,m=Math.hypot(dx,dy);
      if(m<2*R&&m>0){dx/=m;dy/=m;var e=(2*R-m)/2;p.x-=dx*e;p.y-=dy*e;q.x+=dx*e;q.y+=dy*e;
        var k=((p.u-q.u)*dx+(p.v-q.v)*dy)*.97;if(k>0){p.u-=k*dx;p.v-=k*dy;q.u+=k*dx;q.v+=k*dy;if(k>25)O.gurultu(.04,3500,Math.min(.5,k/900));}}
    }
    top=top.filter(function(t){
      var d=DELIK.some(function(q){return Math.hypot(t.x-q[0],t.y-q[1])<CR-3;})||t.x<10||t.y<10||t.x>W-10||t.y>H-10;
      if(!d)return true;O.nota(150,.2);
      if(t.n===0){faul=true;t.dus=true;return true;}
      puan[sira]++;soktu++;yazi();var dn=a.nokta(x,t.x,t.y,60);a.patla(dn,RN[t.n],18);a.halka(dn,'#ffd24a',1.3);a.ucan(dn,'+1','#ffd24a',.8);return false;});
    var b=top[0];if(b.dus){b.dus=false;b.x=-500;b.y=-500;b.u=b.v=0;b.bekle=true;}
  }
  a.kare(function(d){
    if(isteka>0){isteka-=d;if(isteka<=0){isteka=0;at(aci,GUC[guc]);}}
    if(!hareket)return;
    for(var i=0;i<3;i++)adimGuvenli(d/3);
    if(top.every(function(t){return !t.u&&!t.v;})){
      hareket=false;var b=top[0];
      if(b.bekle){b.bekle=false;b.x=260;b.y=H/2;for(var n=0;n<60&&top.slice(1).some(function(q){return Math.hypot(q.x-b.x,q.y-b.y)<2*R+2;});n++){b.x=120+O.rast(200);b.y=120+O.rast(H-240);}}
      siradaki();
    }
  },function(){if(hareket||isteka>0)ciz(x);});
  function adimGuvenli(d){var b=top[0];if(b.bekle){top.shift();var o=top;top=[{n:-1,x:-9e3,y:-9e3,u:0,v:0}].concat(o);adimHayalet(d);top[0]=b;}else adim(d);}
  function adimHayalet(d){var h=top[0];adim(d);top=top.filter(function(t){return t!==h;});top.unshift(h);h.u=h.v=0;}
  function cizTop(x,t){
    x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(t.x+4,t.y+6,R,R*.9,0,0,7);x.fill();
    x.fillStyle=RN[t.n];x.beginPath();x.arc(t.x,t.y,R,0,7);x.fill();
    x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.arc(t.x,t.y,R,.2,2.5);x.fill();
    if(t.n){x.fillStyle='#fff';x.beginPath();x.arc(t.x,t.y,7.5,0,7);x.fill();x.fillStyle='#111';x.font='bold 11px sans-serif';x.textAlign='center';x.fillText(t.n,t.x,t.y+4);}x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.arc(t.x-5,t.y-7,3.4,0,7);x.fill();
  }
  function ciz(x){
    O.sabit(x,'masa',function(x){x.fillStyle=O.gecis(x,0,H,'#7a4a28','#4d2b14');O.kutu(x,0,0,W,H,24);x.fill();
    x.fillStyle='#135c41';x.fillRect(K-12,K-12,W-2*K+24,H-2*K+24);
    var g=x.createRadialGradient(W/2,H/2,60,W/2,H/2,600);g.addColorStop(0,'#259a6b');g.addColorStop(1,'#15694a');x.fillStyle=g;x.fillRect(K,K,W-2*K,H-2*K);
    x.strokeStyle='rgba(255,255,255,.16)';x.lineWidth=2;x.beginPath();x.moveTo(290,K);x.lineTo(290,H-K);x.stroke();x.beginPath();x.arc(290,H/2,70,1.57,4.71);x.stroke();
    x.fillStyle='#e3c08a';for(var i=1;i<8;i++)if(i!==4){x.fillRect(W*i/8-3,14,6,6);x.fillRect(W*i/8-3,H-20,6,6);}
    DELIK.forEach(function(d){x.fillStyle='#2a1a10';x.beginPath();x.arc(d[0],d[1],CR+3,0,7);x.fill();x.fillStyle='#05080b';x.beginPath();x.arc(d[0],d[1],CR-1,0,7);x.fill();});
    });
    top.forEach(function(t){if(t.x>0)cizTop(x,t);});
    if(!hareket&&!bitti&&top[0].x>0){
      var t=top[0],s=isin(aci),X=t.x+Math.cos(aci)*s.m,Y=t.y+Math.sin(aci)*s.m;
      x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2.5;x.setLineDash([10,8]);x.beginPath();x.moveTo(t.x,t.y);x.lineTo(X,Y);x.stroke();x.setLineDash([]);
      x.beginPath();x.arc(X,Y,R,0,7);x.stroke();
      if(s.b){var c=Math.atan2(s.b.y-Y,s.b.x-X),L=[230,110,45][a.z];x.strokeStyle='#ffd24a';x.beginPath();x.moveTo(s.b.x,s.b.y);x.lineTo(s.b.x+Math.cos(c)*L,s.b.y+Math.sin(c)*L);x.stroke();}
      var o=26+(isteka>0?Math.sin((.28-isteka)/.28*Math.PI)*70:guc*9);
      x.save();x.translate(t.x,t.y);x.rotate(aci);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(-o-380,5,380,8);
      x.fillStyle=O.gecis(x,-6,6,'#f0d3a0','#a8743e');x.beginPath();x.moveTo(-o,-3);x.lineTo(-o-380,-7);x.lineTo(-o-380,7);x.lineTo(-o,3);x.fill();x.fillStyle='#3d9be0';x.fillRect(-o-5,-3,6,6);x.fillStyle='#3b1f12';x.fillRect(-o-380,-7,120,14);x.restore();
    }
  }
  yazi();
}});
