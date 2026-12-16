O.ekle({id:'okcu',ad:'Okçuluk',tur:'hareket',iki:true,ikiZor:true,renk:'#7a3f2a',nasil:'Basılı tutup yayı ger, sürükleyerek nişan al, bırakınca ok gider. Rüzgârı hesaba kat, çok beklersen elin titrer.',
ikon:'<circle cx="52" cy="50" r="40" fill="#f2f5f7"/><circle cx="52" cy="50" r="32" fill="#20242a"/><circle cx="52" cy="50" r="24" fill="#3d9be0"/><circle cx="52" cy="50" r="16" fill="#e8503f"/><circle cx="52" cy="50" r="8" fill="#ffd24a"/><path d="M52 50L92 18" stroke="#8a5a33" stroke-width="5"/><path d="M84 24l4-14 10 10-12 6z" fill="#e8503f"/>',
basla:function(a){
  var W=1000,H=560,C=[500,262],R=200,t=Math.random()*9,ok=[],sira=0,atis=[0,0],puan=[0,0],ucan=null,bek=0,yz=null,f=Math.random()*6,ADET=6,ruz=0;
  var RN=['#f2f5f7','#f2f5f7','#262c33','#262c33','#3d9be0','#3d9be0','#e8503f','#e8503f','#ffd24a','#ffd24a'];
  function ad(s){return a.iki?['Kırmızı','Sarı'][s]:['Sen','Bilgisayar'][s];}
  function nis(t){var g=[105,150,195][a.z],v=[1.15,1.5,1.95][a.z];return{x:C[0]+Math.sin(t*v+f)*g+Math.sin(t*v*2.3)*g*.22,y:C[1]+Math.sin(t*v*1.37)*g*.8+Math.cos(t*v*2.9)*g*.15};}
  function yeniRuz(){ruz=a.z===0?0:Math.round((Math.random()*2-1)*[0,45,90][a.z]);}
  function at(p){ucan={x:p.x+ruz,y:p.y,t:0};O.gurultu(.15,1800,.3);}
  // Basılı tutunca yay gerilir, sürükleyince nişan kayar, bırakınca ok gider. Uzun süre gerili kalan el titremeye başlar.
  var ger=null,nx=0,ny=0;
  function yeniNis(){var A=Math.random()*6.28,u=150+Math.random()*90;nx=C[0]+Math.cos(A)*u*1.3;ny=C[1]+Math.sin(A)*u*.8;}
  function nerede(){var g=ger?ger.s:0,k=ger?[.30,.36,.42][a.z]+Math.max(0,g-2.2)*.45:.35,n=nis(t);return{x:nx+(n.x-C[0])*k,y:ny+(n.y-C[1])*k};}
  var x=a.tuval(W,H,function(X,Y){if(ucan||bek>0||(!a.iki&&sira))return;ger={X:X,Y:Y,s:0};O.nota(180,.12);});
  x.sur=function(q,X,Y){
    if(!ger)return;if(q===1){nx=Math.max(150,Math.min(W-150,nx+(X-ger.X)*.8));ny=Math.max(40,Math.min(H-60,ny+(Y-ger.Y)*.8));ger.X=X;ger.Y=Y;return;}
    var g=ger.s,n=nerede();ger=null;if(g>.3)at(n);
  };
  function yaz(){a.durum(ad(0)+' '+puan[0]+' – '+puan[1]+' '+ad(1)+' &nbsp; Sıra: '+ad(sira)+' ('+(ADET-atis[sira])+' ok)');}
  yeniRuz();yeniNis();yaz();
  a.kare(function(d){
    if(!ucan&&bek<=0)t+=d;if(ger)ger.s+=d;
    if(bek>0){bek-=d;if(bek<=0){
      if(atis[0]===ADET&&atis[1]===ADET){var k=puan[0]===puan[1]?-1:puan[0]>puan[1]?0:1;a.bitti(k<0?'Berabere!':a.iki?ad(k)+' kazandı!':k?'Bilgisayar kazandı':'Kazandın!',puan[0]+' – '+puan[1],a.iki||k<1);return;}
      sira=1-sira;if(ok.length>=4)ok=[];yz=null;yeniRuz();yeniNis();yaz();
      if(!a.iki&&sira)a.sure(function(){var s=[105,62,30][a.z];at({x:C[0]-ruz+(Math.random()+Math.random()-1)*s*1.6,y:C[1]+(Math.random()+Math.random()-1)*s*1.6});},900);
    }}
    if(ucan){ucan.t+=d/.38;if(ucan.t>=1){
      var u=Math.hypot(ucan.x-C[0],ucan.y-C[1]),p=u>R?0:Math.min(10,Math.max(1,10-Math.floor(u/(R/10))));
      puan[sira]+=p;atis[sira]++;ok.push({x:ucan.x,y:ucan.y,s:sira});yz={p:p,x:ucan.x,y:ucan.y};ucan=null;bek=1.15;O.gurultu(.12,500,.7);var on=a.nokta(x,ok[ok.length-1].x,ok[ok.length-1].y,60);a.patla(on,p?RN[p-1]:'#8a5a33',p>8?30:12);if(p)a.halka(on,p>8?'#ffd24a':'#fff',p>8?2:1);if(p>8)O.ses('iyi');yaz();}}
  },function(d){
    O.sabit(x,'alan',function(x){x.fillStyle=O.gecis(x,0,H,'#4f9bd0','#d9e6df');x.fillRect(0,0,W,H);
    x.fillStyle='rgba(255,255,255,.75)';[[120,90],[720,60],[880,130]].forEach(function(b){x.beginPath();x.arc(b[0],b[1],22,0,7);x.arc(b[0]+28,b[1]-10,30,0,7);x.arc(b[0]+60,b[1],22,0,7);x.fill();});x.fillStyle='#5f8a6a';x.beginPath();x.moveTo(0,H);for(var i=0;i<=W;i+=25)x.lineTo(i,380-Math.sin(i/120)*28-Math.sin(i/47)*12);x.lineTo(W,H);x.fill();
    x.fillStyle=O.gecis(x,420,H,'#5c9a4a','#3a6b34');x.fillRect(0,430,W,130);
    x.strokeStyle='#6b4527';x.lineWidth=16;x.beginPath();x.moveTo(400,400);x.lineTo(350,540);x.moveTo(600,400);x.lineTo(650,540);x.stroke();
    x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.arc(C[0]+10,C[1]+12,R+12,0,7);x.fill();x.fillStyle='#c9a571';x.beginPath();x.arc(C[0],C[1],R+12,0,7);x.fill();
    for(i=0;i<10;i++){x.fillStyle=RN[i];x.beginPath();x.arc(C[0],C[1],R*(10-i)/10,0,7);x.fill();x.strokeStyle=i===2||i===3?'rgba(255,255,255,.4)':'rgba(0,0,0,.35)';x.lineWidth=1.5;x.stroke();}
      });
    function okCiz(X,Y,s,c){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.moveTo(0,0);x.lineTo(50,44);x.lineTo(46,48);x.fill();x.strokeStyle='#d9c08f';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.lineTo(38,-58);x.stroke();x.fillStyle=c;x.beginPath();x.moveTo(26,-40);x.lineTo(24,-62);x.lineTo(40,-84);x.lineTo(40,-60);x.lineTo(54,-66);x.lineTo(48,-48);x.fill();x.restore();}
    ok.forEach(function(o){okCiz(o.x,o.y,.8,o.s?'#ffb41f':'#e8503f');});
    if(ucan){var k=ucan.t;okCiz(W/2+(ucan.x-W/2)*k,H+60+(ucan.y-H-60)*k-Math.sin(k*3.14)*60,3-2.2*k,sira?'#ffb41f':'#e8503f');}
    if(ruz){x.fillStyle='rgba(10,16,22,.7)';O.kutu(x,20,20,190,54,12);x.fill();x.fillStyle='#f2f5f7';x.font='bold 24px sans-serif';x.textAlign='left';x.fillText('Rüzgâr '+(ruz<0?'← ':'→ ')+Math.abs(Math.round(ruz/9)),38,55);}
    if(!ucan&&bek<=0&&(a.iki||!sira)){var n=nerede(),gg=ger?Math.min(1,ger.s/.8):0;if(ger){x.strokeStyle=gg<1?'#ffd24a':ger.s>2.2?'#ff6a55':'#3fbf7f';x.lineWidth=7;x.beginPath();x.arc(n.x,n.y,48,-1.57,-1.57+gg*6.283);x.stroke();}x.lineWidth=4;x.strokeStyle='#0a1016';x.beginPath();x.arc(n.x,n.y,27,0,7);x.stroke();x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.arc(n.x,n.y,24,0,7);x.moveTo(n.x-38,n.y);x.lineTo(n.x-9,n.y);x.moveTo(n.x+9,n.y);x.lineTo(n.x+38,n.y);x.moveTo(n.x,n.y-38);x.lineTo(n.x,n.y-9);x.moveTo(n.x,n.y+9);x.lineTo(n.x,n.y+38);x.stroke();x.fillStyle='#3fbf7f';x.beginPath();x.arc(n.x,n.y,4,0,7);x.fill();}
    if(yz){x.font='bold 64px sans-serif';x.textAlign='center';x.lineWidth=8;x.strokeStyle='#0a1016';var s=yz.p?'+'+yz.p:'Iska';x.strokeText(s,yz.x,yz.y-50);x.fillStyle='#fff';x.fillText(s,yz.x,yz.y-50);}
  });
}});
