O.ekle({id:'tugla',ad:'Tuğla Kırma',tur:'hareket',renk:'#2f5d7c',nasil:'Dokunduğun yere raket gider. Topu düşürmeden bütün tuğlaları kır.',
ikon:O.dizi(12,function(i){return '<rect x="'+(8+i%4*22)+'" y="'+(12+Math.floor(i/4)*13)+'" width="19" height="10" rx="2" fill="'+['#e8503f','#ffb41f','#3fbf7f'][Math.floor(i/4)]+'"/>';}).join('')+'<circle cx="60" cy="66" r="6" fill="#f2f5f7"/><rect x="30" y="82" width="40" height="8" rx="4" fill="#dfe7ee"/>',
basla:function(a){
  var W=900,H=560,G=[190,150,115][a.z],V=[300,380,470][a.z],r={x:450,h:450,g:G},top=[],tg=[],od=[],can=3,puan=0,bolum=0,P=O.parca(),genis=0,RN=['#e8503f','#f58a3c','#ffb41f','#3fbf7f','#3d9be0','#9a78e8'];
  var x=a.tuval(W,H,function(X){r.h=X;top.forEach(function(t){if(t.bek){t.bek=false;t.u=(X-450)/900*V||60;t.v=-V;}});});
  function yeniTop(){top=[{x:r.x,y:500,u:0,v:0,bek:true}];}
  function kur(){
    bolum++;tg=[];var s=(bolum-1)%5;
    for(var i=0;i<6;i++)for(var j=0;j<12;j++){
      var var_=s===0||(s===1&&(i+j)%2===0)||(s===2&&Math.abs(j-5.5)<i+1.5)||(s===3&&j%4!==3)||(s===4&&(i===0||i===5||j===0||j===11||(i>1&&i<4&&j>3&&j<8)));
      if(var_)tg.push({x:30+j*70,y:50+i*30,c:RN[i],p:(i===0&&a.z>0)||(bolum>2&&i%3===0)?2:1});
    }
    yeniTop();
  }
  kur();
  a.kare(function(d){
    genis-=d;r.g+=((genis>0?G*1.5:G)-r.g)*Math.min(1,d*8);
    r.x+=(r.h-r.x)*(1-Math.exp(-d*16));r.x=Math.max(r.g/2,Math.min(W-r.g/2,r.x));
    top=top.filter(function(t){
      if(t.bek){t.x=r.x;return true;}
      t.x+=t.u*d;t.y+=t.v*d;
      if(t.x<9){t.x=9;t.u=Math.abs(t.u);}if(t.x>W-9){t.x=W-9;t.u=-Math.abs(t.u);}if(t.y<9){t.y=9;t.v=Math.abs(t.v);}
      if(t.v>0&&t.y>503&&t.y<528&&Math.abs(t.x-r.x)<r.g/2+12){
        var k=(t.x-r.x)/(r.g/2)*1.05,h=V*(1+Math.min(.35,bolum*.04));t.u=Math.sin(k)*h;t.v=-Math.cos(k)*h;t.y=503;O.nota(380,.06);
      }
      for(var i=0;i<tg.length;i++){var b=tg[i];
        if(t.x>b.x-8&&t.x<b.x+74&&t.y>b.y-8&&t.y<b.y+34){
          var ox=Math.min(t.x-b.x+8,b.x+74-t.x),oy=Math.min(t.y-b.y+8,b.y+34-t.y);
          if(ox<oy)t.u=t.x<b.x+33?-Math.abs(t.u):Math.abs(t.u);else t.v=t.y<b.y+13?-Math.abs(t.v):Math.abs(t.v);
          if(--b.p<=0){tg.splice(i,1);puan+=10;P.sac(b.x+33,b.y+13,b.c,10,160);O.nota(520+b.y,.07);if(Math.random()<.13)od.push({x:b.x+33,y:b.y,t:O.rast(3)});}else O.nota(260,.05);
          break;}
      }
      return t.y<H+20;
    });
    od=od.filter(function(o){o.y+=130*d;if(o.y>495&&o.y<535&&Math.abs(o.x-r.x)<r.g/2+22){O.ses('iyi');if(o.t===0)genis=14;else if(o.t===1)top.slice(0,3).forEach(function(t){if(!t.bek)top.push({x:t.x,y:t.y,u:-t.u||90,v:-Math.abs(t.v)});});else can++;return false;}return o.y<H+20;});
    if(!tg.length){puan+=100;O.ses('kazan');od=[];kur();}
    else if(!top.length){can--;O.ses('kotu');a.salla();genis=0;if(can<=0)a.bitti('Top düştü','Bölüm: '+bolum+', puan: '+puan+'. '+a.rekor(puan),bolum>2);else yeniTop();}
  },function(d){
    // Tuğlalar yalnız biri kırılınca yeniden çizilir
    O.sabit(x,'duvar',function(x){
      x.fillStyle=O.gecis(x,0,H,'#1c2b52','#0b1220');x.fillRect(0,0,W,H);x.strokeStyle='rgba(120,160,230,.07)';x.lineWidth=2;x.beginPath();for(var i=1;i<15;i++){x.moveTo(i*60,0);x.lineTo(i*60,H);}for(i=1;i<10;i++){x.moveTo(0,i*60);x.lineTo(W,i*60);}x.stroke();
      tg.forEach(function(b){x.fillStyle='rgba(0,0,0,.35)';O.kutu(x,b.x+3,b.y+4,66,26,5);x.fill();x.fillStyle=b.c;O.kutu(x,b.x,b.y,66,26,5);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(b.x+4,b.y+3,58,4);x.fillStyle='rgba(0,0,0,.22)';x.fillRect(b.x+3,b.y+20,60,4);if(b.p>1){x.strokeStyle='#f2f5f7';x.lineWidth=3;O.kutu(x,b.x+2,b.y+2,62,22,4);x.stroke();}});
    },bolum+'/'+tg.length+'/'+tg.reduce(function(t,b){return t+b.p;},0));
    top.forEach(function(t){if(!t.bek){x.fillStyle='rgba(190,220,255,.16)';for(var i=1;i<4;i++){x.beginPath();x.arc(t.x-t.u*.014*i,t.y-t.v*.014*i,9-i*1.8,0,7);x.fill();}}});
    od.forEach(function(o){x.fillStyle=['#3d9be0','#ffb41f','#e8503f'][o.t];O.kutu(x,o.x-20,o.y-14,40,28,14);x.fill();x.fillStyle='#fff';x.font='bold 20px sans-serif';x.textAlign='center';x.fillText(['↔','×2','♥'][o.t],o.x,o.y+7);});
    x.fillStyle=O.gecis(x,512,530,'#f2f5f7','#8497a6');O.kutu(x,r.x-r.g/2,512,r.g,17,8);x.fill();x.fillStyle='#ffb41f';x.fillRect(r.x-r.g/2+10,512,12,17);x.fillRect(r.x+r.g/2-22,512,12,17);
    top.forEach(function(t){O.kure(x,t.x,t.y,9,'#f2f5f7');});
    if(top[0]&&top[0].bek){x.fillStyle='#93a7b8';x.font='bold 26px sans-serif';x.textAlign='center';x.fillText('Topu göndermek istediğin yöne dokun',W/2,380);}
    P.ciz(x,d);a.durum('Bölüm '+bolum+' &nbsp; Puan: '+puan+' &nbsp; '+'♥'.repeat(can));
  });
}});
