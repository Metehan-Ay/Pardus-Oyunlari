O.ekle({id:'karsiya',ad:'Karşıya Geç',tur:'hareket',renk:'#3f6b54',nasil:'Parmağını kaydır ya da oklara bas. Yolda araçlardan kaç, nehirde yüzen şeylerin üstüne bas, lamba yanınca raydan uzak dur. Bayrağa varınca oradan devam edersin.',
ikon:'<path d="M0 12h100v26H0z" fill="#2f7fb5"/><path d="M0 38h100v12H0zM0 86h100v14H0z" fill="#5c9a4a"/><path d="M0 50h100v36H0z" fill="#39424d"/><path d="M6 67h16v3H6zM42 67h16v3H42zM78 67h16v3H78z" fill="#f2f5f7"/><rect x="12" y="18" width="40" height="13" rx="6" fill="#8a5a33"/><rect x="58" y="53" width="26" height="12" rx="3" fill="#e8503f"/><rect x="14" y="72" width="26" height="12" rx="3" fill="#ffb41f"/><circle cx="50" cy="92" r="7" fill="#f2f5f7"/>',
basla:function(a){
  /* Yol yukarı doğru sonsuzdur, kamera oyuncuyu izler. Sıra numarası r yukarı artar. Her on sırada bir bayrak: bir geçiş sayılır, can gidince oradan başlanır.
     Bölüm 2–5 bayrak sürer, her bölümün görünüşü başkadır. Sıra türleri: 0 çim, 1 yol, 2 nehir, 3 ray */
  var N=13,S=11,B=60,W=N*B,H=S*B,can=3,tur=0,bol=0,bas=0,h=[.75,1.1,1.5][a.z],sira=[],P=O.parca(),oldu=0,neden=0,zaman=0,yaz=2.6,kam=0,Y_={},R=Math.random;
  var k={x:6,y:0,g:0,X:6*B+30,Y:30,dx:0,dy:0,yon:0,a:0,ad:0};
  var TEMA=[
    {ad:'Çayır',c:['#4f8f49','#589a51'],yol:'#3a434d',cz:'#c9d1d8',su:['#2a79ab','#3288ba'],agac:0,yuz:0,n:'#e8f3f8'},
    {ad:'Şehir',c:['#8b949c','#959ea6'],yol:'#2f363f',cz:'#ffd34d',su:['#2c6a86','#347692'],agac:1,yuz:0,n:'#dfeaf0'},
    {ad:'Sahil',c:['#e2c485','#e9ce93'],yol:'#4a4a50',cz:'#f4ead2',su:['#1c9db0','#27acbe'],agac:2,yuz:1,n:'#eafcff'},
    {ad:'Kış',c:['#dfe8ef','#e9f0f5'],yol:'#46525e',cz:'#f4f8fb',su:['#2f6f98','#3a7ca6'],agac:3,yuz:2,n:'#ffffff'},
    {ad:'Gece',c:['#1f3a38','#234240'],yol:'#1b2129',cz:'#8f9aa5',su:['#12324e','#173b5a'],agac:0,yuz:0,n:'#9fc4e0',gece:1}];
  function uzun(b){return (b<1?2:b<3?3:b<5?4:5)*10;}
  function bolumu(r){var b=0,t=0;while(r>=t+uzun(b))t+=uzun(b++);return[b,t];}
  /* ---- Sıraları kurma: on sıralık parça bir kerede ---- */
  function sec(l){return l[Math.floor(R()*l.length)];}
  function cim(bayrak){var s={t:0,e:[],b:bayrak},n=bayrak?0:1+O.rast(4),i,c;for(i=0;i<n;i++){c=O.rast(N);if(s.e.indexOf(c)<0&&c!==1&&c!==11&&s.e.indexOf(c-2)<0&&s.e.indexOf(c+2)<0)s.e.push(c);}if(bayrak)s.e=[0,12].concat(R()<.5?[1]:[11]);else if(R()<.3){do c=2+O.rast(9);while(s.e.indexOf(c)>=0);s.kalp=c;}return s;}
  function yol(b,yon){
    var hz=[80,105,130,160][O.rast(Math.min(4,2+b))]*(.9+R()*.2)*h,l=hz>140*h?['motor','oto','oto']:sec([['oto','taksi','oto'],['oto','minibus'],['kamyon','oto'],['otobus','oto'],['oto','polis','taksi']]),n=[2,2,3][a.z]+(b>3&&R()<.5?1:0),d=[],i;
    if(hz>140*h)n=2+(a.z>1?1:0);if(UZ[l[0]]>90||UZ[l[1]]>90||hz>100*h)n=Math.min(n,3);
    for(i=0;i<n;i++){var tp=sec(l);d.push({x:(i+R()*.25)*(W+5*B)/n,g:UZ[tp],tip:tp,c:O.sec(['#e8503f','#ffb41f','#3d9be0','#e8edf1','#9a78e8','#2fa86b'])});}
    return{t:1,v:yon*hz,d:d};
  }
  function nehir(b,yon,onceki){
    var i,d=[],tp=R();
    if(tp<.22&&onceki!=='nil'){var l=O.karistir(O.dizi(N-2,function(i){return i+1;})).slice(0,[8,7,6][a.z]);return{t:2,v:0,tip:'nil',d:l.map(function(c){return{x:c*B+3,g:B-6,c:R()<.35};})};}
    var kap=tp<.45,n=kap?3:3+(b<2?1:0),g=kap?[3,2.6,2.4][a.z]:[4,3.2,2.8][a.z]-(n>3?.8:0),bt=b>1||a.z>0;
    for(i=0;i<n;i++)d.push({x:(i+R()*.2)*(W+5*B)/n,g:g*B,f:kap&&bt&&i===0?R()*7:-1});
    return{t:2,v:yon*(52+R()*34+Math.min(b,6)*5)*h,tip:kap?'kap':'kutuk',d:d};
  }
  function kur(p){ // p. parçanın 1–9. sıraları, 0 bayraktır
    var b=bolumu(p*10)[0],sol=9,l=[cim(true)],yon=R()<.5?1:-1,on=-1,t,n,i,s,o='';
    while(sol>0){
      do t=R()<.5?1:R()<.68?2:3;while(t===on||t===3&&p<1);
      n=Math.min(sol,t===1?1+O.rast(Math.min(4,2+(b>0)+(b>2))):t===2?2+O.rast(Math.min(3,1+(b>0)+(b>2))):1+(b>1&&R()<.4));
      for(i=0;i<n;i++){yon=-yon;s=t===1?yol(b,yon):t===2?nehir(b,yon,o):{t:3,v:yon*(820+80*a.z),z:2+R()*5,x:9999};o=s.tip;l.push(s);}
      sol-=n;on=t;if(sol>0){l.push(cim());sol--;}
    }
    // Nilüferin iki yanındaki çimde ağaç olmaz: üstünde yana gidilemediği için çıkmaz yaratırdı
    l.forEach(function(s,i){if(s.tip==='nil')[l[i-1],l[i+1]].forEach(function(q){if(q&&!q.t)q.e=[];});Y_[p*10+i]=s;});if(l[9].tip==='nil')l[9].son=1;if(!l[9].t)l[9].e=[];
  }
  function sat(r){if(r<0)return{t:0,e:O.dizi(N,function(i){return i;}),dis:1};if(!Y_[r]){kur(Math.floor(r/10));if(r%10===0&&Y_[r-1]&&Y_[r-1].son)Y_[r].e=[];}return Y_[r];}
  // Görünüşlerin sırası da her oyunda karışır; hepsi bir kez gelmeden yinelenmez, art arda aynısı gelmez
  var TS=[];function tema(b){while(TS.length<=b){var l=O.karistir(TEMA.slice());if(l[0]===TS[TS.length-1])l.push(l.shift());TS=TS.concat(l);}return TS[b];}
  function temasi(r){return tema(r<0?0:bolumu(r)[0]);}

  /* ---- Hazır resimler: bir kez çizilir, sonra kopyalanır ---- */
  var x=a.tuval(W,H,null),RS={},RG=0;
  function res(ad,w,h,fn,X,Y,ters){
    var o=x.canvas.width/W;if(RG!==o){RS={};RG=o;}var c=RS[ad];
    if(!c){c=RS[ad]=document.createElement('canvas');c.width=Math.ceil(w*o);c.height=Math.ceil(h*o);var y=c.getContext('2d');y.setTransform(o,0,0,o,0,0);fn(y);}
    if(ters){x.save();x.translate(X+w,Y);x.scale(-1,1);x.drawImage(c,0,0,c.width/o,c.height/o);x.restore();}else x.drawImage(c,X,Y,c.width/o,c.height/o);
  }
  function daire(x,X,Y,r,c){x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,7);x.fill();}
  function elp(x,X,Y,a,b,c){x.fillStyle=c;x.beginPath();x.ellipse(X,Y,a,b,0,0,7);x.fill();}
  function kt(x,X,Y,w,h,r,c){x.fillStyle=c;O.kutu(x,X,Y,w,h,r);x.fill();}
  var UZ={motor:54,oto:82,taksi:82,polis:84,minibus:108,kamyon:146,otobus:176};
  function arac(y,tip,c,gece){ // sağa bakar, 60 birim yükseklikte
    var u=UZ[tip];if(tip==='taksi')c='#ffc21f';if(tip==='polis')c='#f1f5f8';if(gece){var g=y.createLinearGradient(u,0,u+90,0);g.addColorStop(0,'rgba(255,236,170,.5)');g.addColorStop(1,'rgba(255,236,170,0)');y.fillStyle=g;y.beginPath();y.moveTo(u-4,16);y.lineTo(u+90,2);y.lineTo(u+90,58);y.lineTo(u-4,44);y.fill();}
    if(tip==='motor'){elp(y,28,34,26,9,'rgba(0,0,0,.3)');kt(y,2,26,14,8,4,'#15191e');kt(y,40,26,14,8,4,'#15191e');kt(y,10,24,34,12,6,c);kt(y,38,17,5,26,2,'#cfd8df');elp(y,24,30,10,13,'#2c3a4a');daire(y,28,30,9,'#e9eef2');kt(y,30,24,7,12,3,'#1c2a38');y.fillStyle='#ffe9a8';y.fillRect(51,28,4,4);return;}
    kt(y,4,13,u-2,40,11,'rgba(0,0,0,.32)');
    [[12],[u-26]].forEach(function(q){kt(y,q[0],7,15,6,2,'#12161b');kt(y,q[0],47,15,6,2,'#12161b');});
    if(tip==='kamyon'){
      kt(y,0,9,u-42,42,4,'#e9edf0');kt(y,3,12,u-48,36,3,c);y.fillStyle='rgba(255,255,255,.16)';y.fillRect(3,12,u-48,9);y.fillStyle='rgba(0,0,0,.16)';for(var i=16;i<u-50;i+=16)y.fillRect(i,12,2,36);
      kt(y,u-39,11,38,38,8,'#dfe5ea');kt(y,u-20,15,11,30,4,'#1b2a38');kt(y,u-36,17,12,26,3,'#c3ccd3');
    }else if(tip==='otobus'||tip==='minibus'){
      kt(y,0,9,u,42,8,c);y.globalAlpha=.25;kt(y,2,10,u-4,14,6,'#fff');y.globalAlpha=1;kt(y,6,14,u-24,32,5,'rgba(255,255,255,.2)');y.fillStyle='rgba(0,0,0,.2)';for(var j=20;j<u-34;j+=30){kt(y,j,20,16,20,3,'rgba(0,0,0,.16)');}kt(y,u-15,13,10,34,4,'#16242f');kt(y,3,15,5,30,2,'#16242f');
    }else{
      kt(y,0,10,u,40,12,c);y.fillStyle='rgba(255,255,255,.28)';O.kutu(y,8,12,u-20,6,3);y.fill();y.fillStyle='rgba(0,0,0,.16)';O.kutu(y,8,42,u-20,6,3);y.fill();
      kt(y,14,14,46,32,9,'#16242f');kt(y,22,16,28,28,6,c);y.fillStyle='rgba(255,255,255,.25)';y.fillRect(26,17,20,5);y.fillStyle='rgba(190,225,250,.35)';y.beginPath();y.moveTo(53,17);y.lineTo(58,17);y.lineTo(52,43);y.lineTo(50,43);y.fill();
      if(tip==='taksi'){kt(y,31,23,11,14,3,'#1a1a1a');kt(y,33,25,7,10,2,'#fff');y.fillStyle='#1a1a1a';for(var q=6;q<u-8;q+=8){y.fillRect(q,10,4,3);y.fillRect(q+4,47,4,3);}}
      if(tip==='polis'){kt(y,0,10,13,40,8,'#1d4f94');kt(y,u-17,10,17,40,9,'#1d4f94');kt(y,32,18,8,12,2,'#e2372d');kt(y,32,30,8,12,2,'#2d7be2');}
    }
    y.fillStyle='#ffe9a8';y.fillRect(u-5,14,5,9);y.fillRect(u-5,37,5,9);y.fillStyle='#e8402e';y.fillRect(0,14,3,8);y.fillRect(0,38,3,8);
  }
  function engel(y,t,i,gece){ // 60×70, tepesi yukarı taşar
    y.save();elp(y,33,56,22,9,'rgba(0,0,0,.28)');
    if(t===0){kt(y,25,40,10,18,3,'#6d4526');[[30,28,22],[20,34,14],[41,35,14]].forEach(function(q){daire(y,q[0],q[1],q[2],gece?'#1d4a35':i%2?'#2f7a3d':'#3a8540');});[[24,20,9],[36,24,7],[18,32,5]].forEach(function(q){daire(y,q[0],q[1],q[2],gece?'#28614a':i%2?'#4b9a50':'#59a655');});if(!gece&&i%3===0)[[22,30],[36,33],[31,18],[42,28]].forEach(function(q){daire(y,q[0],q[1],3,'#e8402e');});}
    else if(t===1){if(i%3===0){kt(y,12,34,38,22,4,'#7c5233');kt(y,12,34,38,6,3,'#a06f45');[[20,30,10],[31,26,12],[42,30,10]].forEach(function(q){daire(y,q[0],q[1],q[2],'#3c8a4c');});[[18,27],[29,21],[41,27],[35,31]].forEach(function(q){daire(y,q[0],q[1],3.4,'#ff6fa5');});}
      else if(i%3===1){kt(y,18,24,26,34,5,'#2f6f55');kt(y,15,19,32,9,4,'#3c8a6b');kt(y,24,34,14,4,2,'#143528');daire(y,31,46,5,'#d6efe2');}
      else{kt(y,8,36,46,8,3,'#a9713d');kt(y,8,46,46,8,3,'#8a5a2f');kt(y,8,24,46,8,3,'#b98048');y.fillStyle='#3b444c';y.fillRect(11,22,4,36);y.fillRect(47,22,4,36);}}
    else if(t===2){if(i%3===2){[[0,'#e8503f'],[1,'#fff'],[2,'#e8503f'],[3,'#fff'],[4,'#e8503f'],[5,'#fff'],[6,'#e8503f'],[7,'#fff']].forEach(function(q){y.fillStyle=q[1];y.beginPath();y.moveTo(31,34);y.arc(31,34,25,q[0]*.785,(q[0]+1)*.785);y.fill();});daire(y,31,34,4,'#e2c485');}
      else{y.strokeStyle='#9a6a3a';y.lineWidth=8;y.lineCap='round';y.beginPath();y.moveTo(30,56);y.quadraticCurveTo(24,40,31,24);y.stroke();for(var j=0;j<7;j++){y.save();y.translate(31,23);y.rotate(j*.9);y.fillStyle=j%2?'#2f8f56':'#43a868';y.beginPath();y.moveTo(0,-4);y.quadraticCurveTo(17,-13,28,3);y.quadraticCurveTo(14,2,0,4);y.fill();y.restore();}daire(y,28,26,4,'#7a4a24');daire(y,35,27,4,'#7a4a24');}}
    else if(i%4===3){daire(y,31,44,15,'#fff');daire(y,31,24,11,'#fff');daire(y,36,48,8,'rgba(120,150,175,.25)');kt(y,20,32,22,5,2,'#e2473b');kt(y,38,33,5,14,2,'#e2473b');daire(y,27,22,1.8,'#1a222a');daire(y,35,22,1.8,'#1a222a');y.fillStyle='#ff8a2a';y.beginPath();y.moveTo(31,25);y.lineTo(41,28);y.lineTo(31,28);y.fill();kt(y,22,10,18,5,2,'#27313b');kt(y,25,0,12,12,2,'#27313b');}
    else{kt(y,26,46,9,12,2,'#5d3b20');[[56,24],[40,20],[25,15]].forEach(function(q){y.fillStyle='#24614a';y.beginPath();y.moveTo(30,q[0]-28);y.lineTo(30+q[1],q[0]);y.lineTo(30-q[1],q[0]);y.fill();y.fillStyle='#f6fafc';y.beginPath();y.moveTo(30,q[0]-28);y.lineTo(30+q[1]*.55,q[0]-12);y.lineTo(32,q[0]-15);y.lineTo(30-q[1]*.55,q[0]-11);y.fill();});}
    y.restore();
  }
  function zemin(y,r,s,T){
    var i,c=T.c;y.fillStyle=s.t===0?c[r&1]:s.t===1?T.yol:s.t===2?T.su[r&1]:T.c[0];y.fillRect(0,0,W,B+1);
    if(s.t===0){
      if(T.agac===1){y.strokeStyle='rgba(0,0,0,.12)';y.lineWidth=2;for(i=0;i<=N;i++)y.strokeRect(i*B-(r&1?30:0),0,B,B);}
      else{y.fillStyle='rgba(255,255,255,.07)';for(i=r&1;i<N;i+=2)y.fillRect(i*B,0,B,B+1);for(i=0;i<16;i++){var X=(i*97+r*53)%W,Y=(i*37+r*29)%50+5;if(T.agac===2){daire(y,X,Y,1.6,'rgba(150,105,45,.4)');if(i%8===0){daire(y,X,Y,5,'#f7e9e0');daire(y,X+1,Y+1,2.5,'#e7a98f');}}else if(T.agac===3)daire(y,X,Y,2.4,'rgba(150,180,205,.35)');else{y.strokeStyle='rgba(20,60,25,.35)';y.lineWidth=2;y.beginPath();y.moveTo(X-4,Y-5);y.lineTo(X,Y);y.lineTo(X+4,Y-6);y.stroke();if(i%5===0){for(var j=0;j<5;j++)daire(y,X+14+Math.cos(j*1.26)*3.4,Y+Math.sin(j*1.26)*3.4,2.3,T.gece?'#7f93c4':['#fff','#ffd34d','#ff9ac2'][(r+i)%3]);daire(y,X+14,Y,2,'#ffb41f');}}}}
      if(s.b){y.fillStyle='rgba(255,180,31,.16)';y.fillRect(0,0,W,B);for(i=0;i<52;i++){y.fillStyle=i&1?'#f4f7f9':'#232d36';y.fillRect(i*15,0,15,7);y.fillStyle=i&1?'#232d36':'#f4f7f9';y.fillRect(i*15,7,15,7);}}
    }
    if(s.t===1){var ust=sat(r+1).t===1,alt=r>0&&sat(r-1).t===1;y.fillStyle='rgba(255,255,255,.035)';for(i=0;i<40;i++)y.fillRect((i*71+r*31)%W,(i*23)%56,5,2);if(ust){y.fillStyle=T.cz;for(i=0;i<N;i++)y.fillRect(i*B+12,-2,34,4);}else{y.fillStyle='#aab4bd';y.fillRect(0,0,W,5);y.fillStyle='rgba(0,0,0,.25)';y.fillRect(0,5,W,3);}if(alt){y.fillStyle=T.cz;for(i=0;i<N;i++)y.fillRect(i*B+12,B-2,34,4);}else{y.fillStyle='#aab4bd';y.fillRect(0,B-5,W,6);}}
    if(s.t===2){y.strokeStyle='rgba(255,255,255,.1)';y.lineWidth=3;for(i=0;i<9;i++){var u=(i*131+r*47)%W;y.beginPath();y.moveTo(u,12+i*17%40);y.quadraticCurveTo(u+15,6+i*17%40,u+30,12+i*17%40);y.stroke();}if(sat(r+1).t!==2){y.fillStyle='rgba(0,0,0,.22)';y.fillRect(0,0,W,9);}if(r>0&&sat(r-1).t!==2){y.fillStyle='rgba(255,255,255,.3)';y.fillRect(0,B-4,W,4);}}
    if(s.t===3){y.fillStyle=T.gece?'#2b3138':'#8a8378';y.fillRect(0,4,W,B-8);for(i=0;i<60;i++)daire(y,(i*67+r*13)%W,7+(i*29)%46,2.6,i&1?'rgba(0,0,0,.2)':'rgba(255,255,255,.16)');for(i=0;i<20;i++)kt(y,i*40+8,8,15,44,2,'#6a4527');[15,40].forEach(function(q){y.fillStyle='rgba(0,0,0,.35)';y.fillRect(0,q+4,W,3);y.fillStyle='#9aa6b0';y.fillRect(0,q,W,5);y.fillStyle='#e3eaef';y.fillRect(0,q,W,2);});}
  }
  function yuzen(y,s,u,T){
    if(s.tip==='nil')return;
    if(T.yuz===2){y.fillStyle='rgba(0,0,0,.2)';O.kutu(y,3,12,u-6,42,14);y.fill();kt(y,0,7,u,43,14,'#c4dff0');kt(y,3,7,u-6,37,12,'#f3faff');y.strokeStyle='#b5d3e6';y.lineWidth=2;y.beginPath();y.moveTo(u*.3,10);y.lineTo(u*.36,24);y.lineTo(u*.31,40);y.moveTo(u*.7,43);y.lineTo(u*.66,28);y.stroke();return;}
    if(T.yuz===1){kt(y,2,12,u-4,42,20,'rgba(0,0,0,.2)');kt(y,0,8,u,42,20,'#ff7a4a');kt(y,8,15,u-16,28,13,'#fff0dc');for(var i=26;i<u-20;i+=26)kt(y,i,15,12,28,2,'#ff9f6e');return;}
    kt(y,2,13,u-4,42,19,'rgba(0,0,0,.25)');kt(y,0,8,u,43,20,'#6d4326');kt(y,4,10,u-14,26,13,'#8b5a34');y.strokeStyle='rgba(50,25,8,.45)';y.lineWidth=2.5;y.lineCap='round';[[18,.55,20],[40,.8,29],[14,.6,38],[u*.5,.92,17]].forEach(function(q){y.beginPath();y.moveTo(q[0],q[2]);y.lineTo(u*q[1]-14,q[2]);y.stroke();});elp(y,u-11,29,10,20,'#d9ae7b');elp(y,u-11,29,6.500,13,'#b9854f');elp(y,u-11,29,2.500,6,'#8b5a34');kt(y,u*.35,3,9,12,4,'#6d4326');elp(y,u*.35+10,5,7,4,'#5fa650');
  }
  function nilufer(y,c){elp(y,29,33,26,22,'rgba(0,0,0,.2)');y.fillStyle='#3f9a55';y.beginPath();y.moveTo(27,29);y.ellipse(27,29,26,23,0,.35,5.95);y.fill();y.strokeStyle='#2c7a40';y.lineWidth=2;for(var i=1;i<7;i++){y.beginPath();y.moveTo(27,29);y.lineTo(27+Math.cos(i*.9)*21,29+Math.sin(i*.9)*18);y.stroke();}if(c){for(var j=0;j<6;j++)elp(y,38+Math.cos(j*1.05)*6,18+Math.sin(j*1.05)*5,5,4,'#ffc4dd');daire(y,38,18,3.500,'#ffd34d');}}
  function kaplumbaga(y){[[8,14],[8,44],[42,14],[42,44]].forEach(function(q){elp(y,q[0]+3,q[1],9,5,'#6fb06a');});elp(y,55,29,8,7,'#7dbd74');daire(y,57,26,1.6,'#18281a');daire(y,57,32,1.6,'#18281a');elp(y,28,31,24,21,'rgba(0,0,0,.2)');elp(y,27,29,24,20,'#3d6b3a');elp(y,27,28,20,16,'#5a8f4c');y.strokeStyle='#33582f';y.lineWidth=2.5;y.beginPath();y.moveTo(20,16);y.lineTo(34,16);y.lineTo(41,28);y.lineTo(34,41);y.lineTo(20,41);y.lineTo(13,28);y.closePath();y.moveTo(20,16);y.lineTo(34,41);y.moveTo(34,16);y.lineTo(20,41);y.stroke();}
  function vagon(y,loko){kt(y,2,8,176,48,6,'rgba(0,0,0,.3)');kt(y,0,5,178,48,loko?16:5,loko?'#c9342b':'#e9edf0');kt(y,4,8,170,42,loko?13:4,loko?'#e2473b':'#d3dae0');y.fillStyle=loko?'#fff':'#c9342b';y.fillRect(4,26,170,6);if(loko){kt(y,146,12,16,34,6,'#16242f');kt(y,20,13,26,10,3,'#a32a22');kt(y,20,36,26,10,3,'#a32a22');y.fillStyle='#ffe9a8';y.fillRect(172,14,5,9);y.fillRect(172,36,5,9);}else for(var i=14;i<160;i+=32){kt(y,i,12,22,9,3,'#2b3d4c');kt(y,i,38,22,9,3,'#2b3d4c');}}
  function kisi(X,Y,yon,f,b){ // tepeden, omuzdan bakış; f 0–1 zıplayış
    var s=Math.sin(f*3.14),u=1+s*.2,sl=Math.sin(f*6.28)*9;elp(x,X+3+s*5,Y+6+s*8,20-s*2,16-s*2,'rgba(0,0,0,.33)');x.save();x.translate(X,Y-s*5);x.rotate(yon);x.scale(u*b,u*b);
    kt(x,-11,-4-sl-6,9,17,4,'#27405e');kt(x,2,-4+sl-6,9,17,4,'#27405e');kt(x,-12,-12-sl,10,9,4,'#f5f7f9');kt(x,2,-12+sl,10,9,4,'#f5f7f9');
    x.save();x.rotate(sl*.02);elp(x,-19,-1+sl*.7,5.500,9,'#d93f31');elp(x,19,-1-sl*.7,5.500,9,'#d93f31');daire(x,-19,-8+sl*.7,4.200,'#f0c39a');daire(x,19,-8-sl*.7,4.200,'#f0c39a');
    elp(x,0,2,19,12,'#e8503f');elp(x,0,-1,16,7,'#f26a58');kt(x,-12,3,24,17,6,'#2f6fb3');kt(x,-9,6,18,11,4,'#4588cf');kt(x,-4,9,8,4,2,'#ffd34d');x.restore();
    daire(x,0,-3,12.500,'#f0c39a');x.fillStyle='#4a2c18';x.beginPath();x.arc(0,-2,13,-.35,3.5);x.quadraticCurveTo(-6,-9,0,-7);x.quadraticCurveTo(7,-9,12,-6);x.fill();
    x.fillStyle='#ffb41f';x.beginPath();x.arc(0,-1,12,2.9,6.52);x.lineTo(11,3);x.quadraticCurveTo(0,8,-11,3);x.fill();x.fillStyle='#e0940c';x.beginPath();x.ellipse(0,-12,11,6,0,3.14,6.28);x.fill();x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.ellipse(-4,-4,4,2.500,-.5,0,7);x.fill();daire(x,0,-2,2,'#e0940c');x.restore();
  }

  /* ---- Oyun ---- */
  a.yonler(function(y){if(sira.length<2)sira.push(y);});
  function yazi(){a.durum('Bölüm: '+(bol+1)+' &nbsp; Geçiş: '+tur+' &nbsp; '+'♥'.repeat(Math.max(0,can)));}
  function basa(){k.y=bas;k.X=6*B+30;k.Y=bas*B+30;k.g=0;k.yon=k.a=0;}
  function ol(n){
    if(oldu>0)return;can--;oldu=1;neden=n;sira=[];O.ses('kotu');if(n===2)P.sac(k.X,ek(k.Y),'#bfe6fa',26,170);else P.sac(k.X,ek(k.Y),'#f2f5f7',22,210);yazi();
    if(can<=0)a.bitti('Canın bitti',(bol+1)+'. bölüme kadar geldin, '+tur+' geçiş yaptın. '+a.rekor(tur),tur>4);
  }
  function ek(Y){return H-(Y-kam);}
  function hizi(s){return s.v*(1+Math.min(tur,24)*(s.t===2?.015:.045));} // akıntı az, araçlar çok hızlanır
  function batik(o){if(!(o.f>=0))return 0;var f=(zaman+o.f)%7;return f<4.6?0:f<5.4?(f-4.6)/.8:f<6.3?1:(7-f)/.7;}
  function dolu(s,X){return s.e&&s.e.indexOf(Math.floor(X/B))>=0;}
  yazi();
  a.kare(function(d){
    zaman+=d;if(yaz>0)yaz-=d;
    var r0=Math.floor(kam/B)-1,r,s;
    for(r=r0;r<r0+S+3;r++){s=sat(r);
      if(s.t===1||s.t===2)s.d.forEach(function(o){o.x+=hizi(s)*d;if(s.v>0&&o.x>W+B)o.x-=W+5*B;if(s.v<0&&o.x+o.g<-B)o.x+=W+5*B;});
      if(s.t===3){s.z-=d;if(s.z<1.5&&s.x>9000&&Math.floor(s.z*4)!==s.zs&&Math.abs(r-k.y)<4){s.zs=Math.floor(s.z*4);O.nota(s.zs&1?660:560,.05);}if(s.z<=0){if(s.x>9000)s.x=s.v>0?-722:W+2;s.x+=s.v*d;if(s.v>0?s.x>W+20:s.x<-742){s.x=9999;s.z=3.2+R()*4;}}}
    }
    kam+=(Math.max(bas*B-2.2*B,k.Y-3.6*B)-kam)*Math.min(1,d*5);
    var fa=k.yon*1.5708-k.a;while(fa>3.15)fa-=6.2832;while(fa<-3.15)fa+=6.2832;k.a+=fa*Math.min(1,d*18);
    if(oldu>0){oldu-=d;if(oldu<=0)basa();return;}
    if(k.g>0){k.g-=d;var b=Math.min(1,d/.13);k.X+=k.dx*b;k.Y+=k.dy*b;if(k.g<=0){k.Y=k.y*B+30;if(k.hx!==undefined)k.X=k.hx;}}
    else if(sira.length){
      var y=sira.shift(),ny=k.y+(y===0?1:y===2?-1:0),nx=k.X+(y===1?B:y===3?-B:0),hs=sat(ny);k.yon=y;
      if(hs.t!==2||!hs.v){ // sudan karaya: en yakın boş kareye
        var c=Math.max(0,Math.min(N-1,Math.floor(nx/B))),q=nx-(c*B+30);if(dolu(hs,c*B+30)&&Math.abs(q)>6)c+=q>0?1:-1;if(Math.abs(c*B+30-nx)<46&&!dolu(hs,c*B+30))nx=c*B+30;
      }
      if(ny>=bas&&nx>10&&nx<W-10&&!dolu(hs,nx)){k.dx=nx-k.X;k.dy=(ny-k.y)*B;k.y=ny;k.g=.13;k.hx=nx;k.ad++;O.nota(480,.05);}else O.nota(190,.05);
    }
    s=sat(k.y);
    if(k.g<=0){
      if(s.t===2){var u=s.d.filter(function(o){return k.X>o.x-8&&k.X<o.x+o.g+8&&batik(o)<.8;})[0];if(u){k.X+=hizi(s)*d;if(k.X<0||k.X>W)ol(2);}else ol(2);}
      if(s.kalp!==undefined&&can<3&&Math.floor(k.X/B)===s.kalp){can++;delete s.kalp;O.ses('iyi');P.sac(k.X,ek(k.Y),'#ff5a6e',18,170);yazi();}
      if(s.b&&k.y>bas){
        bas=k.y;tur++;var bl=bolumu(bas);O.ses('iyi');P.sac(k.X,ek(k.Y),'#ffb41f',24,220);
        if(bl[0]!==bol){bol=bl[0];yaz=2.6;O.ses('kazan');}yazi();for(var e in Y_)if(+e<bas-10)delete Y_[e];for(var z in RS)if(/^z/.test(z)&&+z.slice(1)<bas-10)delete RS[z];
      }
    }
    if(s.t===1&&s.d.some(function(o){return k.X+13>o.x&&k.X-13<o.x+o.g;}))ol(1);
    if(s.t===3&&s.x<9000&&k.X+13>s.x&&k.X-13<s.x+720)ol(3);
  },function(d){
    var r0=Math.floor(kam/B)-1,r1=r0+S+3,r,s,T,Y;
    x.fillStyle='#16222d';x.fillRect(0,0,W,H);
    for(r=r1;r>=r0;r--){s=sat(r);T=temasi(r);Y=ek(r*B)-B;if(Y>H||Y<-B-2)continue;res('z'+r,W,B+1,function(y){zemin(y,r,s,T);},0,Y);}
    for(r=r1;r>=r0;r--){s=sat(r);T=temasi(r);Y=ek(r*B)-B;if(Y>H+20||Y<-B-20)continue;var tn=TEMA.indexOf(T);
      if(s.t===2)s.d.forEach(function(o){
        if(s.tip==='nil'){res('nil'+(o.c?1:0),60,58,function(y){nilufer(y,o.c);},o.x-1,Y+Math.sin(zaman*2+o.x)*1.5);return;}
        if(o.x>W||o.x+o.g<0)return;
        if(s.tip==='kap'){var bt=batik(o),n=Math.round(o.g/62);if(bt>=1){x.fillStyle='rgba(255,255,255,.25)';for(var i=0;i<n;i++){x.beginPath();x.arc(o.x+i*o.g/n+28,Y+30,5+Math.sin(zaman*6+i)*3,0,7);x.fill();}return;}x.globalAlpha=1-bt*.75;for(var j=0;j<n;j++)res('kap',66,58,kaplumbaga,o.x+j*o.g/n-(s.v<0?6:0),Y+Math.sin(zaman*3+j)*1.5,s.v<0);x.globalAlpha=1;return;}
        res('k'+tn+Math.round(o.g),o.g+2,58,function(y){yuzen(y,s,o.g,T);},o.x,Y+Math.sin(zaman*2+o.x*.01)*1.2);
      });
      if(s.t===1)s.d.forEach(function(o){if(o.x>W+100||o.x+o.g<-100)return;var w=o.g+(T.gece?92:4);res('a'+o.tip+o.c+(T.gece?1:0),w,60,function(y){arac(y,o.tip,o.c,T.gece);},s.v>0?o.x:o.x+o.g-w,Y,s.v<0);if(o.tip==='polis'){x.globalAlpha=.55;x.fillStyle=zaman*5%2<1?'#ff3b2e':'#3b8bff';x.beginPath();x.arc(o.x+(s.v>0?36:o.g-36),Y+30,10,0,7);x.fill();x.globalAlpha=1;}});
      if(s.t===3){
        if(s.x<9000)for(var v=0;v<4;v++){var on=s.v>0?v===3:v===0;res('v'+(on?1:0),182,60,function(y){vagon(y,on);},s.x+v*180,Y,s.v<0);}
        var yan=s.z<1.5;[4*B,9*B].forEach(function(X,i){x.fillStyle='#1f2830';x.fillRect(X-2,Y-8,5,20);O.kutu(x,X-15,Y-16,31,14,6);x.fill();[-7,8].forEach(function(q,j){var ac=yan&&(Math.floor(zaman*5)+j)%2;x.fillStyle=ac?'#ff3b2e':'#5b2320';x.beginPath();x.arc(X+q,Y-9,4.6,0,7);x.fill();if(ac){x.globalAlpha=.3;x.beginPath();x.arc(X+q,Y-9,11,0,7);x.fill();x.globalAlpha=1;}});});
      }
    }
    if(oldu<=0)kisi(k.X,ek(k.Y),k.a,k.g>0?1-k.g/.13:0,1);
    else if(neden===2){x.strokeStyle='#e8f6ff';x.lineWidth=3;for(var h2=0;h2<3;h2++){var yr=(1-oldu)*46-h2*11;if(yr>0){x.globalAlpha=Math.max(0,oldu);x.beginPath();x.ellipse(k.X,ek(k.Y),yr,yr*.7,0,0,7);x.stroke();}}x.globalAlpha=1;}
    else{x.globalAlpha=Math.min(1,oldu*2);x.save();x.translate(k.X,ek(k.Y));x.scale(1.15,.6);x.translate(-k.X,-ek(k.Y));kisi(k.X,ek(k.Y),k.a+(1-oldu)*2.5,0,1);x.restore();x.globalAlpha=1;}
    // Ağaç ve bayrak oyuncunun önünde kalabilir: tepesi bir üst sıraya taşar
    for(r=r1;r>=r0;r--){s=sat(r);if(s.t||s.dis)continue;T=temasi(r);Y=ek(r*B)-B;if(Y>H+20||Y<-B-20)continue;
      s.e.forEach(function(c){var tr=(c*7+r*3)%12;res('e'+T.agac+'_'+tr+(T.gece?'g':''),62,72,function(y){engel(y,T.agac,tr,T.gece);},c*B,Y-6);});
      if(s.kalp!==undefined&&can<3){var kb=1+Math.sin(zaman*4)*.08;x.save();x.translate(s.kalp*B+30,Y+30);x.scale(kb,kb);x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,17,12,4,0,0,7);x.fill();x.fillStyle='#ff4d63';x.beginPath();x.moveTo(0,13);x.bezierCurveTo(-24,-3,-13,-19,0,-8);x.bezierCurveTo(13,-19,24,-3,0,13);x.fill();x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.ellipse(-7,-7,3.500,2.500,-.6,0,7);x.fill();x.restore();}
      if(s.b&&r>0)[3*B,10*B].forEach(function(X){var gc=r<=bas;x.fillStyle='#e9eef2';x.fillRect(X-2,Y-20,5,52);x.fillStyle=gc?'#35b26a':'#ffb41f';x.beginPath();x.moveTo(X+3,Y-19);var dl=Math.sin(zaman*4+X)*3;x.quadraticCurveTo(X+17,Y-23+dl,X+34,Y-15+dl);x.lineTo(X+34,Y+3+dl);x.quadraticCurveTo(X+17,Y-3+dl,X+3,Y+2);x.fill();});
    }
    P.ciz(x,d);
    // Bölümün neresinde olduğumuz: üstte ince şerit, bayraklar işaretli
    var bb=bolumu(bas),uz=uzun(bb[0]),or=Math.max(0,Math.min(1,(k.Y-30-bb[1]*B)/(uz*B))),BX=230,BW=W-460;
    x.fillStyle='rgba(13,20,27,.72)';O.kutu(x,BX-62,10,BW+124,34,17);x.fill();x.fillStyle='rgba(255,255,255,.18)';O.kutu(x,BX,23,BW,8,4);x.fill();x.fillStyle='#ffb41f';O.kutu(x,BX,23,Math.max(8,BW*or),8,4);x.fill();
    for(var f=1;f<uz/10;f++){x.fillStyle=or*uz/10>=f?'#ffe2a0':'#7f8d99';x.beginPath();x.arc(BX+BW*f*10/uz,27,5.500,0,7);x.fill();}
    x.fillStyle='#fff';x.font='bold 20px Ubuntu,DejaVu Sans,sans-serif';x.textAlign='center';x.fillText(bb[0]+1,BX-32,34);x.fillText(bb[0]+2,BX+BW+32,34);x.beginPath();x.arc(BX+BW*or,27,9,0,7);x.fill();x.fillStyle='#e8503f';x.beginPath();x.arc(BX+BW*or,27,6,0,7);x.fill();
    if(yaz>0){x.globalAlpha=Math.min(1,yaz*2,(2.6-yaz)*5);x.fillStyle='rgba(13,20,27,.8)';O.kutu(x,W/2-190,H*.3,380,104,20);x.fill();x.fillStyle='#ffb41f';x.font='bold 24px Ubuntu,DejaVu Sans,sans-serif';x.fillText((bol+1)+'. bölüm',W/2,H*.3+38);x.fillStyle='#fff';x.font='bold 40px Ubuntu,DejaVu Sans,sans-serif';x.fillText(tema(bol).ad,W/2,H*.3+82);x.globalAlpha=1;}
  });
}});
