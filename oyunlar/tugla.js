/* Tuğla Kırma: 24 tasarım bölüm. 1-6 renk, x çift vuruş, # kırılmaz, * patlayıcı, o ödüllü; m ile başlayan satır sağa sola kayar. */
(function(){
var BOL=[
 ['Isınma','............|.1111111111.|.2222222222.|.3333333333.|.4444444444.'],
 ['Piramit','.....11.....|....2222....|...333333...|..44444444..|.5555555555.|666666666666'],
 ['Dama tahtası','1.1.1.1.1.1.|.2.2.2.2.2.2|3.3.3.3.3.3.|.4.4.4.4.4.4|5.5.5.5.5.5.|.6.6.6.6.6.6'],
 ['Kalp','..11....11..|.1111..1111.|.11111o1111.|..11111111..|...111111...|....1**1....|.....11.....'],
 ['Sütunlar','11.22.33.44.|11.22.33.44.|xx.22.xx.44.|11.oo.33.**.|11.22.33.44.|11.22.33.44.'],
 ['Kale','x.x..xx..x.x|xxxx.xx.xxxx|5555555555.5|55o55**55o55|5555#..#5555|5555#..#5555'],
 ['Kayan raf','m..111..111.|............|m.222..222..|............|m..333o.333.|............|m.444..444..'],
 ['Gülen yüz','...333333...|..33333333..|.33.3333.33.|.3333oo3333.|.33.3333.33.|..33....33..|...333333...'],
 ['Elmas','.....55.....|....5xx5....|...5x66x5...|..5x6oo6x5..|...5x66x5...|....5xx5....|.....55.....'],
 ['Çerçeve','444444444444|4..........4|4.**.11.**.4|4.1.1oo1.1.4|4..........4|44444..44444'],
 ['Uzaylı','..4......4..|...4....4...|..44444444..|.44.4444.44.|444444444444|4.44444444.4|4.4......4.4|...44..44...'],
 ['Duvar arkası','.1111111111.|.2o222222o2.|.3333**3333.|............|####....####|............|m...555.....'],
 ['Dalga','11....11....|2211..2211..|332211332211|443322443322|..4433..4433|....44....44'],
 ['Pars','3.3......3.3|333......333|.3333333333.|.3x3xoo3x33.|.3333333333.|..33.3x.33..|..3......3..'],
 ['Bombacı','1*1*1*1*1*1*|222222222222|3*3*3*3*3*3*|444444444444'],
 ['Labirent','#1111#11111#|#.##.#.###.#|#22#22222#2#|.#..o#..o#..|33333#333333|..#....#....'],
 ['Roket','.....11.....|....1111....|....2oo2....|....2222....|...322223...|..33222233..|..3..**..3..|.....33.....'],
 ['Merdiven','11..........|.22.......11|..33.....22.|...44.o.33..|....55.44...|.....*55....|......66....'],
 ['Çelik göz','...######...|..#555555#..|.#55xxxx55#.|.55xxooxx55.|.#55xxxx55#.|..#555555#..|............'],
 ['Kayan çelik','m.##...##...|111111111111|m...##...##.|222222222222|3*33o33o33*3|444444444444'],
 ['Kupa','.3333333333.|3.33333333.3|3.3xxooxx3.3|.333xxxx333.|...333333...|.....33.....|....3333....|...xxxxxx...'],
 ['Fırtına','m11..22..33.|m..44..55..6|m66..11..22.|m..33.**..44|mxx..55..66.|m..oo..11..2'],
 ['Pardus','.1111...222.|.1..1...2.2.|.1111.o.222.|.1......2.2.|.1..*...2.2.|x.x.x.x.x.x.|3.3.3.3.3.3.'],
 ['Son kale','xxxxxxxxxxxx|x#oxx**xxo#x|x1234564321x|x1234*64321x|xx#xxxxxx#xx|m..######...|4.4.4.4.4.4.']];
var RN=['','#e8503f','#f58a3c','#ffb41f','#3fbf7f','#3d9be0','#9a78e8'],G6=[['#1c2b52','#0b1220'],['#3a1f4d','#120a1f'],['#143f45','#081a20'],['#4a2426','#170b10']];
var OD=[['#3d9be0','↔'],['#ffb41f','×3'],['#e8503f','♥'],['#f2703a','ateş'],['#3fbf7f','yavaş'],['#b48cf2','lazer']];
O.ekle({id:'tugla',ad:'Tuğla Kırma',tur:'hareket',renk:'#2f5d7c',nasil:'Parmağını sürükle, raket takip eder. Topu düşürmeden tuğlaları kır, düşen ödülleri topla.',
ikon:O.dizi(12,function(i){return '<rect x="'+(8+i%4*22)+'" y="'+(12+Math.floor(i/4)*13)+'" width="19" height="10" rx="2" fill="'+['#e8503f','#ffb41f','#3fbf7f'][Math.floor(i/4)]+'"/>';}).join('')+'<circle cx="60" cy="66" r="6" fill="#f2f5f7"/><rect x="30" y="82" width="40" height="8" rx="4" fill="#dfe7ee"/>',
basla:function(a){
  var W=900,H=600,RY=552,G=[190,150,115][a.z],V=[310,390,480][a.z],r={x:450,h:450,g:G},top=[],tg=[],od=[],isin=[],can=3,puan=0,P=O.parca(),genis=0,ates=0,yavas=0,lazer=0,lb=0,sur=0,yazit=0,saat=0,enk=+O.oku('tugla.en'+a.z)||0,bolum=Math.min(enk,+O.oku('tugla.bolum'+a.z)||0);
  var x=a.tuval(W,H,function(X){r.h=X;top.forEach(function(t){if(t.bek){t.bek=false;var k=Math.max(-.9,Math.min(.9,(X-t.x)/420||.15));t.u=Math.sin(k)*hiz();t.v=-Math.cos(k)*hiz();}});});
  x.sur=function(q,X){r.h=X;};
  function hiz(){return V*(1+Math.min(.4,bolum*.014))*(yavas>0?.65:1);}
  function yeniTop(){top=[{x:r.x,y:RY-12,u:0,v:0,bek:true,m:O.birimM()}];ates=lazer=yavas=genis=0;}
  /* Tasarım bölümlerden sonra her bölüm kendi numarasından aynı biçimde üretilir: simetrik desen, karışık tuğla türleri */
  function bolumAl(b){
    if(b<BOL.length)return BOL[b];
    var s=b*2654435761>>>0;function rs(){s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296;}
    var AD1=['Yıldız','Dalga','Kafes','Kale','Bulut','Çiçek','Merdiven','Labirent','Örgü','Kristal','Halka','Kum saati','Ok','Köprü','Kovan','Fırtına'],AD2=['kapısı','bahçesi','sarayı','vadisi','kulesi','ormanı','denizi','yolu'];
    var sat=5+Math.floor(rs()*4),tip=Math.floor(rs()*4),satirlar=[],ren=1+Math.floor(rs()*6);
    for(var i=0;i<sat;i++){var yar='',dol=.42+rs()*.45,mv=i%2===1&&rs()<.18;
      for(var j=0;j<6;j++){
        var ac=tip===0?rs()<dol:tip===1?(i+j)%2===0||rs()<.25:tip===2?j>=Math.abs(i-sat/2)*1.2:(j===0||i===0||i===sat-1||rs()<dol*.6);
        if(!ac){yar+='.';continue;}var r=rs(),c;
        if(r<.04)c='*';else if(r<.09)c='o';else if(r<.24&&b>BOL.length+1)c='x';else if(r<.27&&!mv&&b>BOL.length+3)c='#';else c=String((ren+i+(tip===1?j:0))%6+1);
        yar+=c;}
      var tam=yar+yar.split('').reverse().join('');if(tam.replace(/[.#]/g,'').length===0)tam='.'+String(ren)+'..........';satirlar.push((mv?'m':'')+tam);}
    return[AD1[Math.floor(rs()*AD1.length)]+' '+AD2[Math.floor(rs()*AD2.length)],satirlar.join('|')];
  }
  function kur(){
    tg=[];bolumAl(bolum)[1].split('|').forEach(function(s,i){
      var m=s[0]==='m';if(m)s=s.slice(1);
      for(var j=0;j<s.length;j++){var c=s[j];if(c==='.')continue;tg.push({x:30+j*70,y:52+i*31,x0:30+j*70,m:m?(i%2?1:-1):0,t:c,c:c==='x'?'#b9c6d1':c==='#'?'#56626e':c==='*'?'#2b2f3a':c==='o'?'#f2c94c':RN[+c],p:c==='x'?(bolum>=BOL.length+12?3:2):bolum>=BOL.length&&+c&&(i+j+bolum)%3===0?2:1});}
    });
    od=[];isin=[];yazit=2.2;sur++;yeniTop();ok();
  }
  /* Bölüm seçimi: ulaşılan bölümlere dönülebilir */
  var pn=O.el('tuslar',a.panel());pn.style.gridTemplateColumns='1fr 1.6fr 1fr';a.panel().style.width='21vw';
  var g1=O.el('tus',pn,O.ok(270)),by=O.el('',pn),g2=O.el('tus',pn,O.ok(90));by.style.cssText='display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:2.4rem;font-weight:bold';
  var ac=O.el('not',a.panel());ac.style.marginTop='1.4rem';ac.innerHTML=OD.map(function(o,i){return '<div style="display:flex;align-items:center;margin:.5rem 0;text-align:left"><b style="background:'+o[0]+';color:#fff;border-radius:1rem;min-width:4.6rem;text-align:center;padding:.1rem .4rem;margin-right:.8rem">'+o[1]+'</b>'+['geniş raket','üç top','can','delen top','yavaşlat','ateş et'][i]+'</div>';}).join('');
  function ok(){by.innerHTML='<span style="font-size:1.1rem;color:#93a7b8">Bölüm</span>'+(bolum+1);g1.style.opacity=bolum?1:.3;g2.style.opacity=bolum<enk?1:.3;O.yaz('tugla.bolum'+a.z,bolum);}
  [[g1,-1],[g2,1]].forEach(function(q){O.dokun(q[0],function(){var y=bolum+q[1];if(y<0||y>enk||a.bittiMi())return;bolum=y;puan=0;can=3;kur();});});
  kur();
  function kalan(){return tg.filter(function(b){return b.t!=='#';}).length;}
  function kir(b){
    var i=tg.indexOf(b);if(i<0)return;tg.splice(i,1);sur++;puan+=b.t==='x'?20:10;P.sac(b.x+33,b.y+13,b.t==='*'?'#ff8a3c':b.c,10,170);O.nota(520+b.y,.07);
    if(b.t==='*'){a.salla();O.gurultu(.3,600,.5);a.halka(a.nokta(x,b.x+33,b.y+13,110),'#ff8a3c',1);tg.slice().forEach(function(q){if(q.t!=='#'&&Math.abs(q.x-b.x)<80&&Math.abs(q.y-b.y)<40)kir(q);});}
    if(b.t==='o'||Math.random()<.1)od.push({x:b.x+33,y:b.y,t:O.sec([0,0,1,1,2,3,4,5,5])});
  }
  function vur(b,guclu){if(b.t==='#'){O.nota(180,.05);P.sac(b.x+33,b.y+13,'#cfd8e0',3,100);return;}if(guclu||--b.p<=0)kir(b);else{sur++;O.nota(260,.05);P.sac(b.x+33,b.y+13,'#fff',4,110);}}
  function al(o){
    O.ses('iyi');a.ucan(a.nokta(x,r.x,RY-20,40),['Geniş raket','Üç top','+1 can','Delen top','Yavaş','Lazer'][o.t],OD[o.t][0],.8);puan+=5;
    if(o.t===0)genis=15;else if(o.t===1)top.slice(0,4).forEach(function(t){if(!t.bek)[-.5,.5].forEach(function(k){var c=Math.cos(k),s=Math.sin(k);top.push({x:t.x,y:t.y,u:t.u*c-t.v*s,v:t.u*s+t.v*c,m:O.birimM()});});});
    else if(o.t===2)can++;else if(o.t===3)ates=8;else if(o.t===4)yavas=10;else lazer=9;
  }
  a.kare(function(d){
    saat+=d;genis-=d;ates-=d;yavas-=d;lazer-=d;yazit-=d;r.g+=((genis>0?G*1.5:G)-r.g)*Math.min(1,d*8);
    r.x+=(r.h-r.x)*(1-Math.exp(-d*22));r.x=Math.max(r.g/2,Math.min(W-r.g/2,r.x));
    var ky=Math.sin(saat*.9)*62;tg.forEach(function(b){if(b.m)b.x=Math.max(0,Math.min(W-66,b.x0+ky*b.m));});
    if(lazer>0&&(lb-=d)<=0){lb=.32;[-1,1].forEach(function(s){isin.push({x:r.x+s*(r.g/2-14),y:RY-8});});O.nota(900,.03);}
    isin=isin.filter(function(l){l.y-=760*d;for(var i=0;i<tg.length;i++){var b=tg[i];if(l.x>b.x&&l.x<b.x+66&&l.y>b.y&&l.y<b.y+27){vur(b);return false;}}return l.y>0;});
    top=top.filter(function(t){
      if(t.bek){t.x=r.x;return true;}
      var h=hiz(),s=Math.hypot(t.u,t.v)||1;t.u*=h/s;t.v*=h/s;if(Math.abs(t.v)<h*.16)t.v=(t.v<0?-1:1)*h*.18; // yatayda takılmasın
      t.x+=t.u*d;t.y+=t.v*d;O.donM(t.m,-t.v/14*d,t.u/14*d,0);
      if(t.x<9){t.x=9;t.u=Math.abs(t.u);O.nota(300,.03);}if(t.x>W-9){t.x=W-9;t.u=-Math.abs(t.u);O.nota(300,.03);}if(t.y<9){t.y=9;t.v=Math.abs(t.v);}
      if(t.v>0&&t.y>RY-9&&t.y<RY+16&&Math.abs(t.x-r.x)<r.g/2+12){var k=Math.atan2(t.u,Math.abs(t.v))+(Math.random()-.5)*.05;if(Math.abs(k)<.14)k=(k<0||k===0&&Math.random()<.5?-1:1)*.14;k=Math.max(-1.15,Math.min(1.15,k));t.u=Math.sin(k)*h;t.v=-Math.cos(k)*h;t.y=RY-9;O.nota(380,.06);}
      for(var i=0;i<tg.length;i++){var b=tg[i];
        if(t.x>b.x-8&&t.x<b.x+74&&t.y>b.y-8&&t.y<b.y+34){
          if(ates>0&&b.t!=='#'){vur(b,true);break;}
          var ox=Math.min(t.x-b.x+8,b.x+74-t.x),oy=Math.min(t.y-b.y+8,b.y+34-t.y);
          if(ox<oy)t.u=t.x<b.x+33?-Math.abs(t.u):Math.abs(t.u);else t.v=t.y<b.y+13?-Math.abs(t.v):Math.abs(t.v);
          vur(b);break;}
      }
      return t.y<H+20;
    });
    od=od.filter(function(o){o.y+=140*d;if(o.y>RY-14&&o.y<RY+24&&Math.abs(o.x-r.x)<r.g/2+26){al(o);return false;}return o.y<H+20;});
    if(!kalan()){
      puan+=100;bolum++;if(bolum>enk){enk=bolum;O.yaz('tugla.en'+a.z,enk);}O.ses('kazan');a.kutla();a.rekor(puan);
      kur();
    }else if(!top.length){can--;O.ses('kotu');a.salla();if(can<=0)a.bitti('Top düştü','Bölüm: '+(bolum+1)+', puan: '+puan+'. '+a.rekor(puan),false);else yeniTop();}
  },function(d){
    var gm=G6[Math.floor(bolum/6)%4];
    O.sabit(x,'zemin',function(x){x.fillStyle=O.gecis(x,0,H,gm[0],gm[1]);x.fillRect(0,0,W,H);x.strokeStyle='rgba(160,190,240,.06)';x.lineWidth=2;x.beginPath();for(var i=1;i<15;i++){x.moveTo(i*60,0);x.lineTo(i*60,H);}for(i=1;i<11;i++){x.moveTo(0,i*60);x.lineTo(W,i*60);}x.stroke();var g=x.createRadialGradient(450,190,40,450,190,520);g.addColorStop(0,'rgba(150,190,255,.14)');g.addColorStop(1,'rgba(150,190,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H);},gm[0]);
    // Durağan tuğlalar yalnız biri değişince yeniden boyanır, kayanlar her karede kopyalanır
    O.sabit(x,'duvar',function(x){x.clearRect(0,0,W,H);tg.forEach(function(b){if(!b.m)tugla(x,b);});},sur);
    tg.forEach(function(b){if(b.m)tugla(x,b);});
    isin.forEach(function(l){x.fillStyle='rgba(200,150,255,.4)';x.fillRect(l.x-4,l.y-14,8,26);x.fillStyle='#fff';x.fillRect(l.x-1.5,l.y-12,3,22);});
    top.forEach(function(t){if(!t.bek){x.fillStyle=ates>0?'rgba(255,130,50,.3)':'rgba(190,220,255,.16)';for(var i=1;i<(ates>0?6:4);i++){x.beginPath();x.arc(t.x-t.u*.012*i,t.y-t.v*.012*i,9-i*(ates>0?1.2:1.8),0,7);x.fill();}}});
    od.forEach(function(o){O.damga(x,'od'+o.t,74,36,function(x){x.fillStyle='rgba(0,0,0,.35)';O.kutu(x,-31,-12,64,29,14);x.fill();x.fillStyle=OD[o.t][0];O.kutu(x,-32,-15,64,29,14);x.fill();x.fillStyle='rgba(255,255,255,.35)';O.kutu(x,-26,-12,52,8,4);x.fill();x.fillStyle='#fff';x.font='bold '+(OD[o.t][1].length>2?17:20)+'px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.fillText(OD[o.t][1],0,6);},o.x,o.y);});
    var X=r.x-r.g/2,g=O.gecis(x,RY,RY+19,'#fbfdff','#6d8093');x.fillStyle='rgba(0,0,0,.35)';O.kutu(x,X+4,RY+5,r.g,18,9);x.fill();x.fillStyle=g;O.kutu(x,X,RY,r.g,18,9);x.fill();x.fillStyle=lazer>0?'#b48cf2':'#ffb41f';O.kutu(x,X,RY,26,18,9);x.fill();O.kutu(x,X+r.g-26,RY,26,18,9);x.fill();x.fillStyle='rgba(255,255,255,.6)';x.fillRect(X+10,RY+3,r.g-20,3);
    top.forEach(function(t){if(!t.c)t.c=O.top3(function(X,Y,Z){return Math.abs(Y)<.24?(ates>0?0xff5a1f:0xe8503f):(ates>0?0xffc46b:0xf4f7fa);});if(t.a!==ates>0){t.a=ates>0;t.m.s=(t.m.s||0)+1;}t.c(x,t.x,t.y,10,t.m);});
    if(yazit>0){x.globalAlpha=Math.min(1,yazit);x.textAlign='center';x.fillStyle='#f2f5f7';x.font='bold 44px Ubuntu,"DejaVu Sans",sans-serif';x.fillText((bolum+1)+'. '+bolumAl(bolum)[0],W/2,400);x.globalAlpha=1;}
    if(top[0]&&top[0].bek){x.fillStyle='#b9c9d6';x.font='bold 25px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.fillText('Topu göndermek istediğin yöne dokun',W/2,450);}
    P.ciz(x,d);a.durum('Puan: '+puan+' &nbsp; '+'♥'.repeat(Math.min(8,can)));
  });
  function tugla(x,b){
    var t=b.t;O.damga(x,'t'+t+b.p+b.c,76,40,function(x){
      x.translate(-35,-16);x.fillStyle='rgba(0,0,0,.35)';O.kutu(x,4,5,66,27,5);x.fill();x.fillStyle=b.c;O.kutu(x,1,1,66,27,5);x.fill();
      x.fillStyle='rgba(255,255,255,.4)';cok(x,[[4,2],[64,2],[58,8],[10,8]]);x.fillStyle='rgba(255,255,255,.16)';cok(x,[[2,4],[9,9],[9,21],[2,26]]);x.fillStyle='rgba(0,0,0,.26)';cok(x,[[4,27],[64,27],[58,21],[10,21]]);x.fillStyle='rgba(0,0,0,.16)';cok(x,[[66,4],[59,9],[59,21],[66,26]]);
      if(t==='#'){x.fillStyle='#93a2af';[[9,9],[59,9],[9,20],[59,20]].forEach(function(p){x.beginPath();x.arc(p[0],p[1],3,0,7);x.fill();});x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=3;x.beginPath();x.moveTo(22,21);x.lineTo(34,8);x.moveTo(34,21);x.lineTo(46,8);x.stroke();}
      if(t==='*'){x.fillStyle='#ff6a2b';x.beginPath();x.arc(34,14,9,0,7);x.fill();x.fillStyle='#ffd24a';x.beginPath();for(var i=0;i<10;i++)x.lineTo(34+Math.cos(i*.628)*(i%2?3:8),14+Math.sin(i*.628)*(i%2?3:8));x.fill();}
      if(t==='o'){x.fillStyle='#fff';x.font='bold 21px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.fillText('?',34,22);}
      if(b.p>1){x.strokeStyle='#fff';x.lineWidth=2.5;O.kutu(x,3,3,62,23,4);x.stroke();}
      else if(t==='x'){x.strokeStyle='rgba(20,30,40,.75)';x.lineWidth=2;x.beginPath();x.moveTo(24,1);x.lineTo(30,10);x.lineTo(25,17);x.lineTo(33,28);x.moveTo(30,10);x.lineTo(43,14);x.lineTo(48,7);x.stroke();}
    },b.x+33,b.y+14);
  }
  function cok(x,n){x.beginPath();n.forEach(function(p,i){x[i?'lineTo':'moveTo'](p[0],p[1]);});x.fill();}
}});
})();
