O.ekle({id:'uzay',ad:'Uzay Savaşı',tur:'hareket',renk:'#2c2a63',nasil:'Gemiyi parmağınla sürükle ya da gideceği yere dokun, ateş kendiliğinden. Düşen kutuları topla.',
ikon:'<path d="M50 34l14 34 18 12-18 2-14 10-14-10-18-2 18-12z" fill="#dfe7ee"/><path d="M50 48l6 16H44z" fill="#3d9be0"/><path d="M48 12h4v16h-4z" fill="#ffb41f"/><path d="M14 18l16 4-4 12-12 2zM86 18l-16 4 4 12 12 2z" fill="#e8503f"/><circle cx="30" cy="60" r="1.6" fill="#fff"/><circle cx="76" cy="52" r="1.6" fill="#fff"/>',
basla:function(a){
  var W=960,H=560,g={x:480,y:490,h:480,hy:490},can=[5,4,3][a.z],mer=[],dm=[],dus=[],kut=[],ates=0,t=0,dalga=0,puan=0,silah=1,ds=0,ara=1,kal=false,lz=0,hzl=0,kombo=0,kz=0,met=[],olay=null,P=O.parca(),yl=O.dizi(40,function(){return{x:O.rast(W),y:O.rast(H),v:30+O.rast(120)};});
  var x=a.tuval(W,H,function(X,Y){g.h=X;g.hy=Math.max(330,Math.min(520,Y-40));});x.sur=function(t,X,Y){if(t===1){g.h=X;g.hy=Math.max(250,Math.min(520,Y-50));}};
  function yeniDalga(){
    dalga++;var patron=dalga%5===0,n=patron?1:Math.min(16,5+dalga+a.z*2),s=O.rast(5);
    // Ara olay: altın filo ya da göktaşı yağmuru
    olay=null;if(!patron&&dalga>2&&Math.random()<.28){olay=Math.random()<.5?'altin':'meteor';}
    if(olay==='meteor'){olay={t:'meteor',k:7};a.ucan(a.nokta(x,480,200,90),'Göktaşı yağmuru','#ffb48a',1);return;}
    if(olay==='altin'){for(var i=0;i<12;i++)dus.push({x:0,y:-60,i:i,n:12,s:s,p:1,r:20,f:-i*.22,t:'a'});a.ucan(a.nokta(x,480,200,90),'Altın filo','#ffd24a',1);dus.forEach(function(o){o.pm=o.p;});return;}
    var tur=['n','n','z','d','k','b','m'].slice(0,Math.min(7,2+Math.floor(dalga/2)));
    for(var i=0;i<n;i++){var t0=patron?'n':O.sec(tur),pp=1+Math.floor(dalga/4)+a.z*.5;
      dus.push(patron?{x:480,y:-90,p:(40+dalga*9)*(1+a.z*.35),r:62,f:0,b:true,s:O.rast(5),at:2}:{x:0,y:-60,i:i,n:n,s:s,p:t0==='z'?pp*3:pp,r:t0==='z'?29:24,f:-i*.28,t:t0});}
    dus.forEach(function(o){o.pm=o.p;});a.durum(patron?'Ana gemi!':'Dalga '+dalga);
  }
  a.kare(function(d){
    t+=d;ds-=d;ates-=d;
    if(!dus.length&&!(olay&&olay.t==='meteor'&&olay.k>0)){ara-=d;if(ara<=0){ara=1.2;yeniDalga();}}
    lz-=d;hzl-=d;kz-=d;if(kz<=0)kombo=0;
    if(olay&&olay.t==='meteor'){olay.k-=d;if(olay.k>0&&Math.random()<d*(2.2+a.z))met.push({x:40+O.rast(W-80),y:-40,u:(Math.random()-.5)*60,v:120+O.rast(120)+a.z*30,r:16+O.rast(22),a:Math.random()*6,w:(Math.random()-.5)*3});}
    met.forEach(function(q){q.x+=q.u*d;q.y+=q.v*d;q.a+=q.w*d;q.p=q.p===undefined?Math.ceil(q.r/12):q.p;
      mer.forEach(function(m){if(m.y>-900&&Math.hypot(m.x-q.x,m.y-q.y)<q.r+4){if(!m.del)m.y=-999;q.p--;P.sac(m.x,m.y,'#c9a184',3,80);}});
      if(q.p<=0){puan+=5;P.sac(q.x,q.y,'#a98a70',14,200);O.gurultu(.15,900,.3);}
      if(ds<=0&&q.p>0&&Math.hypot(q.x-g.x,q.y-g.y)<q.r+14){vur();q.p=0;}});
    met=met.filter(function(q){return q.p>0&&q.y<H+60;});
    var k=1-Math.exp(-d*9);g.x+=(g.h-g.x)*k;g.y+=(g.hy-g.y)*k;
    if(ates<=0){ates=hzl>0?.1:.2;for(var i=0;i<silah;i++)mer.push({x:g.x+(i-(silah-1)/2)*18,y:g.y-30,v:-640,u:(i-(silah-1)/2)*46,del:lz>0,vu:[]});O.nota(lz>0?1200:900,.03);}
    mer.forEach(function(m){m.y+=m.v*d;m.x+=m.u*d;});dm.forEach(function(m){m.y+=m.v*d;m.x+=m.u*d;});
    var h=[.75,1,1.3][a.z];
    dus.forEach(function(o){
      o.f+=d*h;
      if(o.dv){o.x+=o.dv*d;o.y+=(230+a.z*50)*d;o.dv+=(g.x-o.x)*d*1.2;if(o.y>H+40){o.p=0;o.kac=true;}}
      else if(o.b){o.y=Math.min(110,o.y+60*d);o.x=480+Math.sin(o.f*.7)*330;}
      else if(o.f>0){var f=o.f;
        if(o.s===0){o.x=480+Math.sin(f*1.1)*380;o.y=60+f*22+Math.sin(f*2.2)*40;}
        else if(o.s===1){o.x=(o.i+.5)/o.n*(W-120)+60+Math.sin(f*1.4)*50;o.y=-40+Math.min(f*90,90+o.i%3*55)+Math.max(0,f-4)*26;}
        else if(o.s===3){var ak=f*1.5+o.i*6.283/o.n;o.x=480+Math.sin(f*.5)*210+Math.cos(ak)*130;o.y=-60+Math.min(f*70,200)+Math.sin(ak)*80+Math.max(0,f-7)*30;}
        else if(o.s===4){var kk=o.i-(o.n-1)/2;o.x=480+Math.sin(f*.9)*170+kk*Math.min(52,760/o.n);o.y=-80+Math.min(f*80,230)-Math.abs(kk)*14+Math.max(0,f-5)*34;}
        else{o.x=480+(o.i%2?1:-1)*(420-Math.abs(((f*95)%840)-420)*1.0);o.y=50+f*30;}
        if(o.y>H+40){if(o.t==='a'){o.p=0;o.kac=true;}else o.f=0;}
        if(o.t==='d'&&o.f>2.5&&o.y>40&&Math.random()<d*.35){o.dv=(g.x-o.x)*.4;O.nota(300,.05);}
        if(o.t==='m'&&o.y>20&&Math.random()<d*.3)dm.push({x:o.x,y:o.y+20,u:0,v:55,may:1});}
      if(o.b&&o.y>=100&&(o.at-=d*h)<=0){var hz=[150,185,220][a.z],m;
        if(o.s===0){o.at=2.6;for(m=0;m<12;m++)dm.push({x:o.x,y:o.y+20,u:Math.cos(m*.5236)*hz,v:Math.sin(m*.5236)*hz});}
        else if(o.s===1){o.at=.16;o.ac=(o.ac||0)+.42;dm.push({x:o.x,y:o.y+30,u:Math.cos(1.57+Math.sin(o.ac)*1.1)*hz,v:Math.sin(1.57+Math.sin(o.ac)*1.1)*hz});}
        else if(o.s===3){o.at=2.8;for(m=0;m<2;m++)dus.push({x:o.x+(m?50:-50),y:o.y+40,i:0,n:1,s:0,p:2,pm:2,r:18,f:3,t:'d',dv:(m?60:-60)});}
        else if(o.s===4){o.at=.07;o.ac=(o.ac||0)+.37;for(m=0;m<2;m++){var A2=o.ac+m*3.14;dm.push({x:o.x,y:o.y+20,u:Math.cos(A2)*hz*.8,v:Math.sin(A2)*hz*.8});}}
        else{o.at=1.5;for(m=-2;m<3;m++){var Q=Math.atan2(g.y-o.y,g.x-o.x)+m*.2;dm.push({x:o.x,y:o.y+30,u:Math.cos(Q)*hz*1.3,v:Math.sin(Q)*hz*1.3});}}
        O.nota(180,.06);}
      if(o.t==='k'&&Math.random()<d*.22*h&&o.y>0&&o.y<380){for(var m2=0;m2<3;m2++){var A3=Math.atan2(g.y-o.y,g.x-o.x),v3=[200,250,300][a.z];dm.push({x:o.x,y:o.y+o.r*.6+m2*16,u:Math.cos(A3)*v3,v:Math.sin(A3)*v3});}}
      if(o.t!=='a'&&o.t!=='k'&&Math.random()<d*(o.b?.5:.11)*h&&o.y>0&&o.y<380){var A=Math.atan2(g.y-o.y,g.x-o.x)+(Math.random()-.5)*.5,v=[170,220,280][a.z];dm.push({x:o.x,y:o.y+o.r*.6,u:Math.cos(A)*v,v:Math.sin(A)*v});}
      mer.forEach(function(m){if(m.y>-900&&m.vu.indexOf(o)<0&&Math.abs(m.x-o.x)<o.r+5&&Math.abs(m.y-o.y)<o.r){if(m.del)m.vu.push(o);else m.y=-999;o.p--;P.sac(m.x,o.y+o.r*.5,m.del?'#d59cff':'#ffd76a',3,90);}});
      if(o.p<=0&&!o.kac){kombo++;kz=1.1;var kat=1+Math.min(kombo-1,9)*.1,pu=Math.round((o.b?300:o.t==='a'?40:o.t==='z'?25+dalga:10+dalga)*kat);puan+=pu;
        if(kombo>=5&&kombo%5===0)a.ucan(a.nokta(x,o.x,o.y,60),kombo+' seri','#ffd24a',.8);
        P.sac(o.x,o.y,o.b?'#ff8a3c':o.t==='a'?'#ffd24a':'#e8503f',o.b?60:14,o.b?420:200);O.gurultu(o.b?.8:.2,o.b?400:1100,.35);
        if(o.t==='b')for(var q=-1;q<2;q+=2)dus.push({x:o.x+q*14,y:o.y,i:0,n:1,s:0,p:1,pm:1,r:15,f:3,t:'d',dv:q*90});
        if(o.b){kut.push({x:o.x-30,y:o.y,c:'c'});kut.push({x:o.x+30,y:o.y,c:O.sec(['s','l','h','b'])});}
        else if(Math.random()<.09)kut.push({x:o.x,y:o.y,c:O.sec(['g','g','g','c','s','l','h','b'])});}
      if(ds<=0&&Math.abs(o.x-g.x)<o.r+14&&Math.abs(o.y-g.y)<o.r+14){vur();if(!o.b)o.p=0;}
    });
    dus=dus.filter(function(o){return o.p>0;});mer=mer.filter(function(m){return m.y>-20;});
    dm=dm.filter(function(m){if(ds<=0&&Math.abs(m.x-g.x)<(m.may?24:17)&&Math.abs(m.y-g.y)<(m.may?26:20)){vur();return false;}return m.y<H+20&&m.y>-20&&m.x>-20&&m.x<W+20;});
    kut=kut.filter(function(k){k.y+=110*d;if(Math.abs(k.x-g.x)<52&&Math.abs(k.y-g.y)<48){O.ses('iyi');var c=k.c;
      if(c==='c')can++;else if(c==='s')kal=true;else if(c==='l')lz=8;else if(c==='h')hzl=8;
      else if(c==='b'){dm=[];dus.forEach(function(o){o.p-=3;});met.forEach(function(q){q.p=0;});P.sac(g.x,g.y-60,'#fff1c0',40,520);a.salla();O.gurultu(.6,500,.6);}
      else if(silah<5)silah++;else puan+=100;return false;}return k.y<H+20;});
  },function(d){
    O.sabit(x,'gok',function(x){x.fillStyle=O.gecis(x,0,H,'#070818','#1d1640');x.fillRect(0,0,W,H);
      [[220,160,260,'rgba(120,60,190,.35)'],[720,380,300,'rgba(30,110,190,.3)'],[560,90,180,'rgba(210,60,120,.2)']].forEach(function(n){var g=x.createRadialGradient(n[0],n[1],10,n[0],n[1],n[2]);g.addColorStop(0,n[3]);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);});
      x.fillStyle='#fff';for(var i=0;i<110;i++){x.globalAlpha=.15+i%5*.1;x.fillRect(i*197%W,i*89%H,1.6,1.6);}x.globalAlpha=1;
      var p=x.createRadialGradient(790,100,8,820,130,74);p.addColorStop(0,'#f0b889');p.addColorStop(1,'#7a3550');x.fillStyle=p;x.beginPath();x.arc(820,130,62,0,7);x.fill();x.strokeStyle='rgba(240,214,170,.55)';x.lineWidth=7;x.beginPath();x.ellipse(820,130,104,22,-.35,-.35,3.5);x.stroke();});
    yl.forEach(function(s){s.y+=s.v*d;if(s.y>H){s.y=0;s.x=O.rast(W);}x.globalAlpha=s.v/160;x.fillStyle='#fff';x.fillRect(s.x,s.y,2,2+s.v/40);});x.globalAlpha=1;
    mer.forEach(function(m){x.fillStyle=m.del?'rgba(170,90,255,.35)':'rgba(255,190,70,.3)';x.fillRect(m.x-5,m.y-13,10,24);x.fillStyle=m.del?'#ead2ff':'#fff0b0';x.fillRect(m.x-2,m.y-11,4,18);});
    dm.forEach(function(m){if(m.may){var pz=.5+Math.sin(t*8+m.x)*.5;x.fillStyle='#3a3f46';x.beginPath();x.arc(m.x,m.y,11,0,7);x.fill();x.fillStyle='rgba(255,70,50,'+(.4+pz*.6)+')';x.beginPath();x.arc(m.x,m.y,4.5,0,7);x.fill();x.strokeStyle='#6b7480';x.lineWidth=2;for(var j=0;j<4;j++){var A=j*1.57+t;x.beginPath();x.moveTo(m.x+Math.cos(A)*11,m.y+Math.sin(A)*11);x.lineTo(m.x+Math.cos(A)*16,m.y+Math.sin(A)*16);x.stroke();}return;}x.fillStyle='rgba(255,80,60,.35)';x.beginPath();x.arc(m.x,m.y,11,0,7);x.fill();x.fillStyle='#ffb0a0';x.beginPath();x.arc(m.x,m.y,5.5,0,7);x.fill();});
    kut.forEach(function(k){var c=k.c,R={g:'#3fbf7f',c:'#e8503f',s:'#3d9be0',l:'#a65cff',h:'#ffb41f',b:'#ff7a2a'}[c];
      x.fillStyle='rgba(0,0,0,.35)';O.kutu(x,k.x-15,k.y-13,34,34,8);x.fill();x.fillStyle=R;O.kutu(x,k.x-17,k.y-17,34,34,8);x.fill();x.fillStyle='rgba(255,255,255,.25)';O.kutu(x,k.x-17,k.y-17,34,13,8);x.fill();
      x.fillStyle='#fff';x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();
      if(c==='c'){x.moveTo(k.x,k.y+9);x.bezierCurveTo(k.x-16,k.y-2,k.x-8,k.y-14,k.x,k.y-5);x.bezierCurveTo(k.x+8,k.y-14,k.x+16,k.y-2,k.x,k.y+9);x.fill();}
      else if(c==='s'){x.arc(k.x,k.y,9,0,7);x.stroke();}
      else if(c==='l'){x.fillRect(k.x-2.5,k.y-11,5,22);}
      else if(c==='h'){x.moveTo(k.x-8,k.y+2);x.lineTo(k.x,k.y-6);x.lineTo(k.x+8,k.y+2);x.moveTo(k.x-8,k.y+9);x.lineTo(k.x,k.y+1);x.lineTo(k.x+8,k.y+9);x.stroke();}
      else if(c==='b'){x.arc(k.x-1,k.y+2,8,0,7);x.fill();x.fillRect(k.x+3,k.y-11,3,7);}
      else{x.moveTo(k.x,k.y-10);x.lineTo(k.x+10,k.y+8);x.lineTo(k.x-10,k.y+8);x.fill();}});
    met.forEach(function(q){x.save();x.translate(q.x,q.y);x.rotate(q.a);var gr=x.createRadialGradient(-q.r*.3,-q.r*.3,2,0,0,q.r);gr.addColorStop(0,'#a58a74');gr.addColorStop(1,'#4b3a30');x.fillStyle=gr;x.beginPath();for(var i=0;i<9;i++){var A=i/9*6.283,rr=q.r*(.82+((i*37)%7)/30);x.lineTo(Math.cos(A)*rr,Math.sin(A)*rr);}x.closePath();x.fill();x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.arc(q.r*.25,q.r*.1,q.r*.22,0,7);x.arc(-q.r*.3,q.r*.3,q.r*.14,0,7);x.fill();x.restore();});
    dus.forEach(function(o){x.save();x.translate(o.x,o.y);var r=o.r;
      if(o.dv)x.rotate(Math.max(-.6,Math.min(.6,-o.dv/300)));
      x.fillStyle=o.b?['#8c2f6b','#2f6f8c','#8c5a1f','#3f7a3a','#5a3f8c'][o.s]:{z:'#7d8a96',d:'#ff5d3a',k:'#b04dff',b:'#2fd1a0',m:'#d9b62a',a:'#ffd24a'}[o.t]||['#e8503f','#42c5c9','#c9418a','#f0a92a','#7bc950'][o.s];x.beginPath();x.moveTo(0,r);x.lineTo(-r*1.1,-r*.3);x.lineTo(-r*.7,-r*.9);x.lineTo(-r*.25,-r*.45);x.lineTo(r*.25,-r*.45);x.lineTo(r*.7,-r*.9);x.lineTo(r*1.1,-r*.3);x.fill();
      x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.moveTo(0,r);x.lineTo(0,-r*.45);x.lineTo(r*.25,-r*.45);x.lineTo(r*.7,-r*.9);x.lineTo(r*1.1,-r*.3);x.fill();
      x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=r*.07;x.beginPath();x.moveTo(-r*1.02,-r*.3);x.lineTo(-r*.68,-r*.82);x.lineTo(-r*.25,-r*.4);x.lineTo(r*.25,-r*.4);x.stroke();x.fillStyle='#16222e';x.beginPath();x.arc(0,0,r*.36,0,7);x.fill();x.fillStyle=o.t==='k'?'#ff6be0':o.t==='d'?'#ff3b2a':'#ffe9a8';x.beginPath();x.arc(0,0,r*.27,0,7);x.fill();
      if(o.t==='z'){x.strokeStyle='#c9d3dc';x.lineWidth=3;x.beginPath();x.arc(0,0,r*.55,3.6,5.8);x.stroke();if(o.p<o.pm){x.fillStyle='#16222e';x.fillRect(-r,-r-8,r*2,5);x.fillStyle='#7fe0ab';x.fillRect(-r,-r-8,r*2*o.p/o.pm,5);}}
      if(o.t==='a'){x.fillStyle='rgba(255,255,255,'+(.3+Math.sin(t*9+o.i)*.3)+')';x.beginPath();x.arc(-r*.5,-r*.4,r*.12,0,7);x.fill();}
      if(o.t==='b'){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-1.5,-r*.45,3,r*1.4);}
      if(o.t==='m'){x.fillStyle='#3a3f46';x.beginPath();x.arc(0,r*.75,r*.2,0,7);x.fill();}x.fillStyle='#fff';x.beginPath();x.arc(-r*.09,-r*.1,r*.09,0,7);x.fill();if(o.b){[-1,1].forEach(function(q){x.fillStyle='#39424d';O.kutu(x,q*38-7,-8,14,36,4);x.fill();x.fillStyle='#ff8a3c';x.fillRect(q*38-4,24,8,6);});x.fillStyle='#16222e';x.fillRect(-70,-84,140,9);x.fillStyle='#e8503f';x.fillRect(-70,-84,140*o.p/o.pm,9);}x.restore();});
    if(ds<=0||Math.floor(ds*10)%2){x.save();x.translate(g.x,g.y);x.rotate(Math.max(-.35,Math.min(.35,(g.h-g.x)/400)));
      x.fillStyle='#ff8a3c';x.beginPath();x.moveTo(-8,24);x.lineTo(0,38+Math.random()*16);x.lineTo(8,24);x.fill();
      x.fillStyle='#c4d0da';x.beginPath();x.moveTo(0,-34);x.lineTo(12,4);x.lineTo(36,22);x.lineTo(12,24);x.lineTo(-12,24);x.lineTo(-36,22);x.lineTo(-12,4);x.fill();
      x.fillStyle='#8497a6';x.beginPath();x.moveTo(0,-34);x.lineTo(12,4);x.lineTo(36,22);x.lineTo(0,24);x.fill();x.fillStyle=lz>0?'#c38bff':'#3d9be0';x.beginPath();x.ellipse(0,-4,6,13,0,0,7);x.fill();
      if(kal){x.strokeStyle='rgba(110,190,255,'+(.45+Math.sin(t*6)*.2)+')';x.lineWidth=3;x.beginPath();x.arc(0,0,44,0,7);x.stroke();x.fillStyle='rgba(110,190,255,.08)';x.fill();}x.restore();}
    P.ciz(x,d);a.durum('Dalga '+dalga+' &nbsp; Puan: '+puan+' &nbsp; '+'♥'.repeat(can));
  });
  function vur(){if(kal){kal=false;ds=1;O.gurultu(.3,1400,.4);P.sac(g.x,g.y,'#6ebeff',22,240);return;}can--;ds=1.6;silah=Math.max(1,silah-1);O.gurultu(.4,600,.7);a.salla();P.sac(g.x,g.y,'#3d9be0',26,260);if(can<=0)a.bitti('Gemin düştü','Dalga: '+dalga+', puan: '+puan+'. '+a.rekor(puan),dalga>5);}
}});
