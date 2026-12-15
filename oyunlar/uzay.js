O.ekle({id:'uzay',ad:'Uzay Savaşı',tur:'hareket',renk:'#2c2a63',nasil:'Gemiyi parmağınla sürükle ya da gideceği yere dokun, ateş kendiliğinden. Yeşil kutular silahını güçlendirir.',
ikon:'<path d="M50 34l14 34 18 12-18 2-14 10-14-10-18-2 18-12z" fill="#dfe7ee"/><path d="M50 48l6 16H44z" fill="#3d9be0"/><path d="M48 12h4v16h-4z" fill="#ffb41f"/><path d="M14 18l16 4-4 12-12 2zM86 18l-16 4 4 12 12 2z" fill="#e8503f"/><circle cx="30" cy="60" r="1.6" fill="#fff"/><circle cx="76" cy="52" r="1.6" fill="#fff"/>',
basla:function(a){
  var W=960,H=560,g={x:480,y:490,h:480,hy:490},can=[5,4,3][a.z],mer=[],dm=[],dus=[],kut=[],ates=0,t=0,dalga=0,puan=0,silah=1,ds=0,ara=1,P=O.parca(),yl=O.dizi(40,function(){return{x:O.rast(W),y:O.rast(H),v:30+O.rast(120)};});
  var x=a.tuval(W,H,function(X,Y){g.h=X;g.hy=Math.max(330,Math.min(520,Y-40));});x.sur=function(t,X,Y){if(t===1){g.h=X;g.hy=Math.max(250,Math.min(520,Y-50));}};
  function yeniDalga(){
    dalga++;var patron=dalga%5===0,n=patron?1:Math.min(16,5+dalga+a.z*2),s=(dalga-1-Math.floor(dalga/5))%5;
    for(var i=0;i<n;i++)dus.push(patron?{x:480,y:-90,p:(40+dalga*9)*(1+a.z*.35),r:62,f:0,b:true,s:Math.floor(dalga/5-1)%3,at:2}:{x:0,y:-60,i:i,n:n,s:s,p:1+Math.floor(dalga/4)+a.z*.5,r:24,f:-i*.28});
    dus.forEach(function(o){o.pm=o.p;});a.durum(patron?'Ana gemi!':'Dalga '+dalga);
  }
  a.kare(function(d){
    t+=d;ds-=d;ates-=d;
    if(!dus.length){ara-=d;if(ara<=0){ara=1.2;yeniDalga();}}
    var k=1-Math.exp(-d*9);g.x+=(g.h-g.x)*k;g.y+=(g.hy-g.y)*k;
    if(ates<=0){ates=.2;for(var i=0;i<silah;i++)mer.push({x:g.x+(i-(silah-1)/2)*18,y:g.y-30,v:-640,u:(i-(silah-1)/2)*46});O.nota(900,.03);}
    mer.forEach(function(m){m.y+=m.v*d;m.x+=m.u*d;});dm.forEach(function(m){m.y+=m.v*d;m.x+=m.u*d;});
    var h=[.75,1,1.3][a.z];
    dus.forEach(function(o){
      o.f+=d*h;
      if(o.b){o.y=Math.min(110,o.y+60*d);o.x=480+Math.sin(o.f*.7)*330;}
      else if(o.f>0){var f=o.f;
        if(o.s===0){o.x=480+Math.sin(f*1.1)*380;o.y=60+f*22+Math.sin(f*2.2)*40;}
        else if(o.s===1){o.x=(o.i+.5)/o.n*(W-120)+60+Math.sin(f*1.4)*50;o.y=-40+Math.min(f*90,90+o.i%3*55)+Math.max(0,f-4)*26;}
        else if(o.s===3){var ak=f*1.5+o.i*6.283/o.n;o.x=480+Math.sin(f*.5)*210+Math.cos(ak)*130;o.y=-60+Math.min(f*70,200)+Math.sin(ak)*80+Math.max(0,f-7)*30;}
        else if(o.s===4){var kk=o.i-(o.n-1)/2;o.x=480+Math.sin(f*.9)*170+kk*Math.min(52,760/o.n);o.y=-80+Math.min(f*80,230)-Math.abs(kk)*14+Math.max(0,f-5)*34;}
        else{o.x=480+(o.i%2?1:-1)*(420-Math.abs(((f*95)%840)-420)*1.0);o.y=50+f*30;}
        if(o.y>H+40)o.f=0;}
      if(o.b&&o.y>=100&&(o.at-=d*h)<=0){var hz=[150,185,220][a.z],m;
        if(o.s===0){o.at=2.6;for(m=0;m<12;m++)dm.push({x:o.x,y:o.y+20,u:Math.cos(m*.5236)*hz,v:Math.sin(m*.5236)*hz});}
        else if(o.s===1){o.at=.16;o.ac=(o.ac||0)+.42;dm.push({x:o.x,y:o.y+30,u:Math.cos(1.57+Math.sin(o.ac)*1.1)*hz,v:Math.sin(1.57+Math.sin(o.ac)*1.1)*hz});}
        else{o.at=1.5;for(m=-2;m<3;m++){var Q=Math.atan2(g.y-o.y,g.x-o.x)+m*.2;dm.push({x:o.x,y:o.y+30,u:Math.cos(Q)*hz*1.3,v:Math.sin(Q)*hz*1.3});}}
        O.nota(180,.06);}
      if(Math.random()<d*(o.b?.5:.11)*h&&o.y>0&&o.y<380){var A=Math.atan2(g.y-o.y,g.x-o.x)+(Math.random()-.5)*.5,v=[170,220,280][a.z];dm.push({x:o.x,y:o.y+o.r*.6,u:Math.cos(A)*v,v:Math.sin(A)*v});}
      mer.forEach(function(m){if(m.y>-900&&Math.abs(m.x-o.x)<o.r+5&&Math.abs(m.y-o.y)<o.r){m.y=-999;o.p--;P.sac(m.x,o.y+o.r*.5,'#ffd76a',3,90);}});
      if(o.p<=0){puan+=o.b?300:10+dalga;P.sac(o.x,o.y,o.b?'#ff8a3c':'#e8503f',o.b?60:14,o.b?420:200);O.gurultu(o.b?.8:.2,o.b?400:1100,.35);if(o.b||Math.random()<.09)kut.push({x:o.x,y:o.y,c:o.b||Math.random()<.25});}
      if(ds<=0&&Math.abs(o.x-g.x)<o.r+14&&Math.abs(o.y-g.y)<o.r+14){vur();if(!o.b)o.p=0;}
    });
    dus=dus.filter(function(o){return o.p>0;});mer=mer.filter(function(m){return m.y>-20;});
    dm=dm.filter(function(m){if(ds<=0&&Math.abs(m.x-g.x)<17&&Math.abs(m.y-g.y)<20){vur();return false;}return m.y<H+20&&m.y>-20&&m.x>-20&&m.x<W+20;});
    kut=kut.filter(function(k){k.y+=110*d;if(Math.abs(k.x-g.x)<52&&Math.abs(k.y-g.y)<48){O.ses('iyi');if(k.c)can++;else if(silah<5)silah++;else puan+=100;return false;}return k.y<H+20;});
  },function(d){
    O.sabit(x,'gok',function(x){x.fillStyle=O.gecis(x,0,H,'#070818','#1d1640');x.fillRect(0,0,W,H);
      [[220,160,260,'rgba(120,60,190,.35)'],[720,380,300,'rgba(30,110,190,.3)'],[560,90,180,'rgba(210,60,120,.2)']].forEach(function(n){var g=x.createRadialGradient(n[0],n[1],10,n[0],n[1],n[2]);g.addColorStop(0,n[3]);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);});
      x.fillStyle='#fff';for(var i=0;i<110;i++){x.globalAlpha=.15+i%5*.1;x.fillRect(i*197%W,i*89%H,1.6,1.6);}x.globalAlpha=1;
      var p=x.createRadialGradient(790,100,8,820,130,74);p.addColorStop(0,'#f0b889');p.addColorStop(1,'#7a3550');x.fillStyle=p;x.beginPath();x.arc(820,130,62,0,7);x.fill();x.strokeStyle='rgba(240,214,170,.55)';x.lineWidth=7;x.beginPath();x.ellipse(820,130,104,22,-.35,-.35,3.5);x.stroke();});
    yl.forEach(function(s){s.y+=s.v*d;if(s.y>H){s.y=0;s.x=O.rast(W);}x.globalAlpha=s.v/160;x.fillStyle='#fff';x.fillRect(s.x,s.y,2,2+s.v/40);});x.globalAlpha=1;
    x.fillStyle='rgba(255,190,70,.3)';mer.forEach(function(m){x.fillRect(m.x-5,m.y-13,10,24);});x.fillStyle='#fff0b0';mer.forEach(function(m){x.fillRect(m.x-2,m.y-11,4,18);});
    dm.forEach(function(m){x.fillStyle='rgba(255,80,60,.35)';x.beginPath();x.arc(m.x,m.y,11,0,7);x.fill();x.fillStyle='#ffb0a0';x.beginPath();x.arc(m.x,m.y,5.5,0,7);x.fill();});
    kut.forEach(function(k){x.fillStyle=k.c?'#e8503f':'#3fbf7f';O.kutu(x,k.x-17,k.y-17,34,34,8);x.fill();x.fillStyle='#fff';x.font='bold 24px sans-serif';x.textAlign='center';x.fillText(k.c?'♥':'▲',k.x,k.y+9);});
    dus.forEach(function(o){x.save();x.translate(o.x,o.y);var r=o.r;
      x.fillStyle=o.b?['#8c2f6b','#2f6f8c','#8c5a1f'][o.s]:['#e8503f','#42c5c9','#c9418a','#f0a92a','#7bc950'][o.s];x.beginPath();x.moveTo(0,r);x.lineTo(-r*1.1,-r*.3);x.lineTo(-r*.7,-r*.9);x.lineTo(-r*.25,-r*.45);x.lineTo(r*.25,-r*.45);x.lineTo(r*.7,-r*.9);x.lineTo(r*1.1,-r*.3);x.fill();
      x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.moveTo(0,r);x.lineTo(0,-r*.45);x.lineTo(r*.25,-r*.45);x.lineTo(r*.7,-r*.9);x.lineTo(r*1.1,-r*.3);x.fill();
      x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=r*.07;x.beginPath();x.moveTo(-r*1.02,-r*.3);x.lineTo(-r*.68,-r*.82);x.lineTo(-r*.25,-r*.4);x.lineTo(r*.25,-r*.4);x.stroke();x.fillStyle='#16222e';x.beginPath();x.arc(0,0,r*.36,0,7);x.fill();x.fillStyle='#ffe9a8';x.beginPath();x.arc(0,0,r*.27,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(-r*.09,-r*.1,r*.09,0,7);x.fill();if(o.b){[-1,1].forEach(function(q){x.fillStyle='#39424d';O.kutu(x,q*38-7,-8,14,36,4);x.fill();x.fillStyle='#ff8a3c';x.fillRect(q*38-4,24,8,6);});x.fillStyle='#16222e';x.fillRect(-70,-84,140,9);x.fillStyle='#e8503f';x.fillRect(-70,-84,140*o.p/o.pm,9);}x.restore();});
    if(ds<=0||Math.floor(ds*10)%2){x.save();x.translate(g.x,g.y);x.rotate(Math.max(-.35,Math.min(.35,(g.h-g.x)/400)));
      x.fillStyle='#ff8a3c';x.beginPath();x.moveTo(-8,24);x.lineTo(0,38+Math.random()*16);x.lineTo(8,24);x.fill();
      x.fillStyle='#c4d0da';x.beginPath();x.moveTo(0,-34);x.lineTo(12,4);x.lineTo(36,22);x.lineTo(12,24);x.lineTo(-12,24);x.lineTo(-36,22);x.lineTo(-12,4);x.fill();
      x.fillStyle='#8497a6';x.beginPath();x.moveTo(0,-34);x.lineTo(12,4);x.lineTo(36,22);x.lineTo(0,24);x.fill();x.fillStyle='#3d9be0';x.beginPath();x.ellipse(0,-4,6,13,0,0,7);x.fill();x.restore();}
    P.ciz(x,d);a.durum('Dalga '+dalga+' &nbsp; Puan: '+puan+' &nbsp; '+'♥'.repeat(can));
  });
  function vur(){can--;ds=1.6;silah=Math.max(1,silah-1);O.gurultu(.4,600,.7);a.salla();P.sac(g.x,g.y,'#3d9be0',26,260);if(can<=0)a.bitti('Gemin düştü','Dalga: '+dalga+', puan: '+puan+'. '+a.rekor(puan),dalga>5);}
}});
