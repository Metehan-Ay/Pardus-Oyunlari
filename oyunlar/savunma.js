/* Kule savunma: dalgalar geçmeden kuleleri yerleştir. */
(function(){
var YOL=[[-1,1],[3,1],[3,6],[7,6],[7,2],[11,2],[11,7],[16,7]],B=60,KW=16,KH=9;
var K=[{ad:'Okçu',f:50,m:150,g:9,s:.55,c:'#3d9be0',v:520},{ad:'Top',f:90,m:130,g:26,s:1.5,c:'#f58a3c',v:340,alan:65},{ad:'Buz',f:70,m:130,g:4,s:.8,c:'#42c5c9',v:420,yavas:1.6}];
var dolu={};for(var i=1;i<YOL.length;i++){var p=YOL[i-1],q=YOL[i],n=Math.abs(q[0]-p[0])+Math.abs(q[1]-p[1]);for(var j=0;j<=n;j++)dolu[(p[0]+(q[0]-p[0])*j/n)+','+(p[1]+(q[1]-p[1])*j/n)]=1;}
var UZ=[0];for(i=1;i<YOL.length;i++)UZ.push(UZ[i-1]+(Math.abs(YOL[i][0]-YOL[i-1][0])+Math.abs(YOL[i][1]-YOL[i-1][1]))*B);
function konum(u){for(var i=1;i<YOL.length;i++)if(u<=UZ[i]||i===YOL.length-1){var o=(u-UZ[i-1])/(UZ[i]-UZ[i-1]);return{x:(YOL[i-1][0]+(YOL[i][0]-YOL[i-1][0])*o+.5)*B,y:(YOL[i-1][1]+(YOL[i][1]-YOL[i-1][1])*o+.5)*B};}}
function kuleCiz(x,X,Y,k,s,aci){
  x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(X+3,Y+6,25,21,0,0,7);x.fill();x.fillStyle='#5b6874';x.beginPath();x.arc(X,Y,24,0,7);x.fill();x.fillStyle='#8292a0';x.beginPath();x.arc(X,Y-3,20,0,7);x.fill();
  x.save();x.translate(X,Y-4);x.rotate(aci||0);x.fillStyle='#1b242d';x.fillRect(0,-5-(k.alan?3:0),27,10+(k.alan?6:0));x.restore();x.fillStyle=k.c;x.beginPath();x.arc(X,Y-4,12,0,7);x.fill();
  x.fillStyle='#ffd24a';for(var i=0;i<s;i++){x.beginPath();x.arc(X-10+i*10,Y+18,4,0,7);x.fill();}
}
O.ekle({id:'savunma',ad:'Kule Savunma',tur:'hareket',renk:'#4c6b3a',nasil:'Kule seç, çimene dokunup kur. Kurulu kuleye dokununca altınla güçlenir.',
ikon:'<path d="M0 70h44V44h56" stroke="#c9a571" stroke-width="16" fill="none"/><g transform="translate(58 4)"><path d="M4 8h6v6h5V8h6v6h5V8h6v14l-4 5v26H8V27l-4-5z" fill="#dfe7ee"/><path d="M14 38h8v15h-8z" fill="#39424d"/></g><circle cx="18" cy="68" r="8" fill="#e8503f"/><path d="M50 26L28 60" stroke="#ffb41f" stroke-width="4" stroke-dasharray="7 6"/>',
basla:function(a){
  var W=KW*B,H=KH*B,altin=[190,160,140][a.z],can=[20,15,10][a.z],SON=[10,15,20][a.z],dalga=0,ara=6,kule=[],dus=[],mer=[],cik=[],P=O.parca(),sec=0,bilgi='';
  var x=a.tuval(W,H,function(X,Y){
    var c=Math.floor(X/B),r=Math.floor(Y/B),k=kule.filter(function(k){return k.c===c&&k.r===r;})[0],T=K[sec];
    if(k){var f=k.k.f*(k.s+1);if(k.s>=3)bilgi='Bu kule en üst seviyede';else if(altin<f)bilgi='Güçlendirmek '+f+' altın';else{altin-=f;k.s++;O.ses('iyi');P.sac(k.x,k.y,'#ffd24a',16,150);bilgi='';}k.goster=1.5;return;}
    if(dolu[c+','+r]){bilgi='Yola kule kurulmaz';return;}
    if(altin<T.f){bilgi=T.ad+' için '+T.f+' altın gerekir';O.ses('kotu');return;}
    altin-=T.f;kule.push({c:c,r:r,x:(c+.5)*B,y:(r+.5)*B,k:T,s:1,b:0,aci:0,goster:1.5});O.ses('tik');bilgi='';
  });
  var p=O.el('tuslar',a.panel()),t=K.map(function(k,i){
    var e=O.el('tus',p,k.ad+'<small>'+k.f+' altın</small>');e.style.minHeight='5.4rem';e.style.borderLeft='.9rem solid '+k.c;
    O.dokun(e,function(){sec=i;isaret();O.ses('tik');});return e;});
  var hemen=O.el('tus',p,'Dalgayı başlat');hemen.style.minHeight='4.6rem';hemen.style.fontSize='1.5rem';O.dokun(hemen,function(){if(!cik.length&&!dus.length&&dalga<SON)ara=0;});
  function isaret(){t.forEach(function(e,i){e.className='tus'+(i===sec?' secili':'');});}isaret();
  a.kare(function(d){
    if(!cik.length&&!dus.length){
      if(dalga>=SON){a.bitti('Kaleyi savundun!',SON+' dalga geçti, kalan can '+can+'.',true);return;}
      ara-=d;if(ara<=0){dalga++;ara=7;var n=6+Math.floor(dalga*1.4);for(var i=0;i<n;i++){var tip=dalga%5===0&&i===n-1?2:dalga>2&&i%3===2?1:0;cik.push({b:i*(tip===1?.7:.85),t:tip});}}
    }
    cik=cik.filter(function(c){c.b-=d;if(c.b>0)return true;var g=(1+dalga*.28+dalga*dalga*.022)*[.8,1,1.25][a.z];dus.push({u:0,t:c.t,p:[26,18,260][c.t]*g,v:[58,96,40][c.t],y:0});dus[dus.length-1].pm=dus[dus.length-1].p;return false;});
    dus=dus.filter(function(o){
      o.y-=d;o.u+=o.v*(o.y>0?.5:1)*d;var k=konum(o.u);o.x=k.x;o.Y=k.y;
      if(o.p<=0){altin+=[7,8,60][o.t];P.sac(o.x,o.Y,['#e8503f','#c9418a','#9a78e8'][o.t],12,150);O.gurultu(.12,900,.2);return false;}
      if(o.u>=UZ[UZ.length-1]){can-=o.t===2?5:1;a.salla();O.ses('kotu');if(can<=0)a.bitti('Kale düştü',dalga+'. dalgaya kadar dayandın. '+a.rekor(dalga),false);return false;}
      return true;});
    kule.forEach(function(k){
      k.b-=d;k.goster-=d;var m=k.k.m+k.s*14,h=null;
      dus.forEach(function(o){if(Math.abs(o.x-k.x)<m&&Math.hypot(o.x-k.x,o.Y-k.y)<m&&(!h||(k.k.yavas&&h.y>0&&o.y<=0)||o.u>h.u))h=o;});
      if(h){k.aci=Math.atan2(h.Y-k.y,h.x-k.x);if(k.b<=0){k.b=k.k.s;mer.push({x:k.x,y:k.y,h:h,k:k.k,g:k.k.g*(1+(k.s-1)*.9)});O.nota(k.k.alan?140:700,.04);}}
    });
    mer=mer.filter(function(m){
      var dx=m.h.x-m.x,dy=m.h.Y-m.y,u=Math.hypot(dx,dy),s=m.k.v*d;
      if(u<=s+8){(m.k.alan?dus.filter(function(o){return Math.hypot(o.x-m.h.x,o.Y-m.h.Y)<m.k.alan;}):[m.h]).forEach(function(o){o.p-=m.g;if(m.k.yavas)o.y=m.k.yavas;});if(m.k.alan){P.sac(m.h.x,m.h.Y,'#f58a3c',12,170);O.gurultu(.15,500,.25);}return false;}
      m.x+=dx/u*s;m.y+=dy/u*s;return true;});
  },function(d){
    O.sabit(x,'alan',function(x){
      for(var i=0;i<KW*KH;i++){var c=i%KW,r=Math.floor(i/KW);x.fillStyle=(c+r)%2?'#548547':'#4c7c40';x.fillRect(c*B,r*B,B,B);}
      x.lineJoin=x.lineCap='round';[['rgba(0,0,0,.22)',62,4],['#8f7145',60,0],['#cdab76',50,0]].forEach(function(q){x.strokeStyle=q[0];x.lineWidth=q[1];x.beginPath();YOL.forEach(function(p,i){x[i?'lineTo':'moveTo']((p[0]+.5)*B,(p[1]+.5)*B+q[2]);});x.stroke();});
      for(i=0;i<KW*KH;i++){c=i%KW;r=Math.floor(i/KW);var X=c*B,Y=r*B;if(dolu[c+','+r]){x.fillStyle='rgba(90,60,25,.16)';x.fillRect(X+8+(i*13)%32,Y+14+(i*29)%30,11,5);}
        else if(i*7%9===0){x.fillStyle='rgba(0,0,0,.16)';x.beginPath();x.ellipse(X+46,Y+51,11,5,0,0,7);x.fill();x.fillStyle='#2f6a38';x.beginPath();x.arc(X+45,Y+43,10,0,7);x.fill();x.fillStyle='#3f8447';x.beginPath();x.arc(X+42,Y+39,7,0,7);x.fill();}
        else if(i*5%11===0){x.fillStyle='#8b939b';x.beginPath();x.arc(X+14,Y+47,6,0,7);x.arc(X+21,Y+49,4,0,7);x.fill();x.fillStyle='#b3bac0';x.beginPath();x.arc(X+12,Y+45,3,0,7);x.fill();}
        else if(i%5===0){x.fillStyle=i%2?'#f4e06a':'#f2f5f7';[[12,15],[18,20],[10,23]].forEach(function(q){x.fillRect(X+q[0],Y+q[1],3,3);});}}
      var kx=W-44,ky=7*B-34;x.fillStyle='rgba(0,0,0,.25)';x.fillRect(kx-2,ky+8,50,92);x.fillStyle='#9aa5ae';x.fillRect(kx,ky,44,96);x.fillStyle='#b9c3ca';for(i=0;i<3;i++)x.fillRect(kx+i*16,ky-12,11,14);x.fillStyle='#2a1d14';x.beginPath();x.arc(kx+22,ky+60,15,3.14,6.29);x.fill();x.fillRect(kx+7,ky+60,30,36);x.fillStyle='#e8503f';x.fillRect(kx+20,ky-34,3,24);x.beginPath();x.moveTo(kx+23,ky-34);x.lineTo(kx+42,ky-27);x.lineTo(kx+23,ky-20);x.fill();});
    kule.forEach(function(k){if(k.goster>0){x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.arc(k.x,k.y,k.k.m+k.s*14,0,7);x.fill();}});
    kule.forEach(function(k){kuleCiz(x,k.x,k.y,k.k,k.s,k.aci);});
    dus.forEach(function(o){var R=[15,12,25][o.t];x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(o.x+2,o.Y+R*.8,R,R*.4,0,0,7);x.fill();O.kure(x,o.x,o.Y,R,o.y>0?'#7fd6dc':['#e8503f','#c9418a','#9a78e8'][o.t]);
      x.fillStyle='#fff';x.beginPath();x.arc(o.x-R*.32,o.Y-R*.05,R*.26,0,7);x.arc(o.x+R*.32,o.Y-R*.05,R*.26,0,7);x.fill();x.fillStyle='#111';x.beginPath();x.arc(o.x-R*.26,o.Y,R*.13,0,7);x.arc(o.x+R*.38,o.Y,R*.13,0,7);x.fill();
      x.fillStyle='#16222e';x.fillRect(o.x-18,o.Y-R-12,36,6);x.fillStyle='#3fbf7f';x.fillRect(o.x-18,o.Y-R-12,36*Math.max(0,o.p/o.pm),6);});
    mer.forEach(function(m){x.fillStyle=m.k.alan?'#1b242d':m.k.yavas?'#d6fbff':'#ffe9a8';x.beginPath();x.arc(m.x,m.y,m.k.alan?8:5,0,7);x.fill();});
    P.ciz(x,d);
    if(bilgi||(!dus.length&&!cik.length)){x.fillStyle='rgba(10,16,22,.75)';O.kutu(x,W/2-250,H-58,500,46,12);x.fill();x.fillStyle='#f2f5f7';x.font='bold 24px sans-serif';x.textAlign='center';x.fillText(bilgi||'Sıradaki dalga: '+Math.ceil(Math.max(0,ara))+' sn',W/2,H-27);}
    t.forEach(function(e,i){e.style.opacity=altin<K[i].f?.45:1;});
    a.durum('Altın: '+altin+' &nbsp; Can: '+can+' &nbsp; Dalga: '+dalga+'/'+SON);
  });
}});
})();
