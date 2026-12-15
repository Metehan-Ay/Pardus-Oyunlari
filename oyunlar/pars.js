O.ekle({id:'pars',ad:'Pars Koşusu',tur:'hareket',renk:'#a8632a',nasil:'Dokun, pars zıplasın. Havadayken bir daha dokunursan ikinci kez zıplar.',
ikon:'<path d="M14 56q6-18 30-16l22-4q4-14 16-12l8 10q0 10-12 12l-8 14-2 24h-8l-2-20-24 2-8 18h-8l4-22z" fill="#ffb41f"/><path d="M14 54Q4 44 8 30" stroke="#ffb41f" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#5b3410"><circle cx="32" cy="48" r="3.5"/><circle cx="44" cy="52" r="3.5"/><circle cx="55" cy="46" r="3.5"/><circle cx="24" cy="54" r="3"/><circle cx="82" cy="32" r="2"/></g>',
basla:function(a){
  var W=960,H=480,Y=H-70,HZ=[[260,400],[330,520],[420,680]][a.z],G=[1500,1900,2400][a.z],Z=[-680,-760,-850][a.z];
  var y=Y,v=0,yol=0,hiz=HZ[0],en=[],son=500,hak=2,bekleyen=0,havada=0,can=3-a.z,ds=0,t=0,P=O.parca(),et=0,basladi=false;
  var x=a.tuval(W,H,function(){if(!basladi){basladi=true;return;}bekleyen=.18;});
  a.durum('Başlamak için dokun');
  function zipla(){if(hak<=0)return false;v=Z*(hak===2?1:.85);hak--;O.nota(hak?420:560,.12);P.sac(200,y,'#d9b98a',6,90);return true;}
  a.kare(function(d){
    if(!basladi)return;t+=d;ds-=d;
    hiz=Math.min(HZ[1],HZ[0]+yol/60);yol+=hiz*d;
    // Erken basılan dokunuş saklanır, yere değince uygulanır.
    if(bekleyen>0){bekleyen-=d;if(y>=Y||hak===1&&havada>.12||hak===2){if(zipla())bekleyen=0;}}
    v+=G*d;y+=v*d;havada+=d;
    if(y>=Y){y=Y;v=0;hak=2;havada=0;}else if(hak===2&&havada>.1)hak=1;
    if(yol>son){
      var r=Math.random(),k=r<.4?{w:46,h:44,c:0}:r<.7?{w:84,h:38,c:1}:r<.85?{w:40,h:78,c:2}:{w:34,h:34,et:true,yy:O.rast(2)*90+60};
      k.x=W+60;en.push(k);son=yol+hiz*[1.35,1.1,.95][a.z]+O.rast(260);
    }
    en=en.filter(function(k){
      k.x-=hiz*d;
      var dokundu=k.x<238&&k.x+k.w>152;
      if(k.et){if(dokundu&&Math.abs((Y-k.yy)-(y-35))<55){et++;O.ses('iyi');P.sac(k.x,y-40,'#e8503f',10,150);return false;}}
      else if(dokundu&&k.x<228&&k.x+k.w>166&&y>Y-k.h+10&&ds<=0){
        can--;ds=1.5;O.gurultu(.25,500,.6);a.salla();P.sac(210,y-30,'#ffb41f',18,220);
        if(can<=0){a.bitti('Pars yoruldu','Puan: '+puan()+'. '+a.rekor(puan()),puan()>300);}
      }
      return k.x>-120;
    });
  },function(d){
    O.sabit(x,'gok',function(x){x.fillStyle=O.gecis(x,0,H,'#e8935a','#fbe4b8');x.fillRect(0,0,W,H);x.fillStyle='rgba(255,246,214,.4)';x.beginPath();x.arc(740,95,66,0,7);x.fill();x.fillStyle='#fff6da';x.beginPath();x.arc(740,95,42,0,7);x.fill();});
    [['#d79a72',.08,130,210],['#b9755a',.2,90,150],['#8c5647',.42,55,95]].forEach(function(k,n){
      x.fillStyle=k[0];x.beginPath();x.moveTo(0,Y);var o=yol*k[1];
      for(var i=0;i<=W;i+=24){var u=(i+o)/k[3]/1.4;x.lineTo(i,Y-k[2]-Math.sin(u)*k[2]*.45-Math.sin(u*2.3+n)*k[2]*.25);}x.lineTo(W,Y);x.fill();});
    x.fillStyle='#6b4a35';x.fillRect(0,Y,W,H-Y);x.fillStyle='#8a9a4c';x.fillRect(0,Y,W,9);
    x.fillStyle='#a9bd5e';for(i=0;i<16;i++){var ox=W-((yol+i*71)%(W+60));x.fillRect(ox,Y-6-i%3*3,3,9+i%3*3);x.fillRect(ox+6,Y-4,3,7);}
    x.fillStyle='#543827';for(var i=0;i<14;i++)x.fillRect(W-((yol+i*83)%(W+60)),Y+18+i%3*14,30,5);
    en.forEach(function(k){
      if(k.et){x.fillStyle='#c93d32';x.beginPath();x.ellipse(k.x+17,Y-k.yy,17,13,.4,0,7);x.fill();x.strokeStyle='#f2f5f7';x.lineWidth=6;x.beginPath();x.moveTo(k.x+28,Y-k.yy+7);x.lineTo(k.x+42,Y-k.yy+15);x.stroke();}
      else if(k.c===0){x.fillStyle='#6f7780';x.beginPath();x.moveTo(k.x,Y+2);x.lineTo(k.x+8,Y-30);x.lineTo(k.x+24,Y-k.h);x.lineTo(k.x+40,Y-26);x.lineTo(k.x+k.w,Y+2);x.fill();x.fillStyle='#99a2ab';x.beginPath();x.moveTo(k.x+8,Y-30);x.lineTo(k.x+24,Y-k.h);x.lineTo(k.x+26,Y-20);x.fill();}
      else if(k.c===1){x.fillStyle='#74492c';O.kutu(x,k.x,Y-k.h,k.w,k.h,16);x.fill();x.fillStyle='#d9ae7c';x.beginPath();x.ellipse(k.x+k.w-10,Y-k.h/2,10,k.h/2-2,0,0,7);x.fill();x.strokeStyle='#a97a4c';x.lineWidth=2;x.beginPath();x.ellipse(k.x+k.w-10,Y-k.h/2,5,9,0,0,7);x.stroke();}
      else{x.strokeStyle='#3f7a46';x.lineWidth=18;x.lineCap='round';x.beginPath();x.moveTo(k.x+20,Y);x.lineTo(k.x+20,Y-k.h+8);x.stroke();x.lineWidth=10;x.beginPath();x.moveTo(k.x+20,Y-30);x.lineTo(k.x+1,Y-36);x.lineTo(k.x+1,Y-54);x.moveTo(k.x+20,Y-42);x.lineTo(k.x+40,Y-48);x.lineTo(k.x+40,Y-62);x.stroke();}
    });
    if(ds<=0||Math.floor(ds*10)%2)parsCiz();
    P.ciz(x,d);
    if(basladi)a.durum('Puan: '+puan()+' &nbsp; '+'♥'.repeat(can));
  });
  function puan(){return Math.floor(yol/50)+et*10;}
  function parsCiz(){
    var f=yol/38,hv=y<Y,k=Math.sin(f);x.save();x.translate(200,y);if(hv)x.rotate(Math.max(-.3,Math.min(.35,v/2200)));
    x.strokeStyle='#c98516';x.lineWidth=9;x.lineCap='round';
    function bacak(X,f,c){x.strokeStyle=c;var s=hv?(X>0?.9:-.9):Math.sin(f);x.beginPath();x.moveTo(X,-26);x.lineTo(X+s*13,-12);x.lineTo(X+s*20,hv?-6:-Math.max(0,Math.cos(f))*9);x.stroke();}
    bacak(-30,f+2.2,'#c98516');bacak(24,f+.6,'#c98516');
    x.strokeStyle='#f0a51c';x.lineWidth=8;x.beginPath();x.moveTo(-40,-38);x.quadraticCurveTo(-66,-36+k*8,-74,-62+k*6);x.stroke();
    x.fillStyle='#ffb41f';x.beginPath();x.ellipse(-4,-36+(hv?0:k*2),42,17,0,0,7);x.fill();
    x.fillStyle='#ffe3ab';x.beginPath();x.ellipse(0,-26+(hv?0:k*2),30,7,0,0,7);x.fill();
    bacak(-24,f,'#ffb41f');bacak(30,f+2.8,'#ffb41f');
    x.fillStyle='#ffb41f';x.beginPath();x.arc(44,-52,16,0,7);x.fill();x.beginPath();x.arc(35,-67,6,0,7);x.arc(50,-68,6,0,7);x.fill();
    x.fillStyle='#ffe3ab';x.beginPath();x.ellipse(57,-47,9,7,0,0,7);x.fill();x.fillStyle='#2a1a0c';x.beginPath();x.arc(64,-50,3,0,7);x.arc(49,-56,2.6,0,7);x.fill();
    x.strokeStyle='#5b3410';x.lineWidth=3;[[-30,-42],[-14,-46],[2,-44],[18,-46],[-22,-32],[-5,-35],[12,-34]].forEach(function(p){x.beginPath();x.arc(p[0],p[1],4,.4,4.8);x.stroke();});x.restore();
  }
}});
