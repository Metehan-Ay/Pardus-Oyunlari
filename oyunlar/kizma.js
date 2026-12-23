/* Kızma Birader: 1-4 kişi. Boş renkleri istenirse bilgisayar oynar.
   Sınıflar arası maçta koltuk numarası renktir. Zar tohumdan çıkar; listeye 'z' (zar atıldı) ve birden çok seçenek varsa oynanan piyonun numarası yazılır. */
(function(){
var Y=[[4,0],[4,1],[4,2],[4,3],[4,4],[3,4],[2,4],[1,4],[0,4],[0,5],[0,6],[1,6],[2,6],[3,6],[4,6],[4,7],[4,8],[4,9],[4,10],[5,10],[6,10],[6,9],[6,8],[6,7],[6,6],[7,6],[8,6],[9,6],[10,6],[10,5],[10,4],[9,4],[8,4],[7,4],[6,4],[6,3],[6,2],[6,1],[6,0],[5,0]];
var EV=[[[5,1],[5,2],[5,3],[5,4]],[[1,5],[2,5],[3,5],[4,5]],[[5,9],[5,8],[5,7],[5,6]],[[9,5],[8,5],[7,5],[6,5]]];
var US=[[0.78,0.78],[0.78,7.78],[7.78,7.78],[7.78,0.78]],RN=['#e8503f','#3d9be0','#ffb41f','#3fbf7f'],AD=['Kırmızı','Mavi','Sarı','Yeşil'];
O.ekle({id:'kizma',ad:'Kızma Birader',tur:'masa',iki:true,ikiZor:true,kisi:4,renk:'#a33f3f',nasil:'Zara dokun, sonra piyonunu seç. 6 gelince piyon çıkar ve bir daha atarsın.',
ikon:'<rect x="10" y="10" width="80" height="80" rx="8" fill="#f2f5f7"/><path d="M10 10h30v30H10z" fill="#e8503f"/><path d="M60 10h30v30H60z" fill="#3d9be0"/><path d="M60 60h30v30H60z" fill="#ffb41f"/><path d="M10 60h30v30H10z" fill="#3fbf7f"/><rect x="38" y="38" width="24" height="24" rx="5" fill="#20242a"/><g fill="#fff"><circle cx="44" cy="44" r="2.500"/><circle cx="56" cy="44" r="2.500"/><circle cx="50" cy="50" r="2.500"/><circle cx="44" cy="56" r="2.500"/><circle cx="56" cy="56" r="2.500"/></g>',
basla:function(a){
  var B=60,W=11*B,mac=a.mac,ins=mac?[mac.ben]:[[0],[0,2],[0,1,2],[0,1,2,3]][a.kisi-1],bot=a.kisi===1||a.kisi<4&&O.oku('kizma.bot')!=='0',oyn=bot?[0,1,2,3]:ins,p=RN.map(function(){return[-1,-1,-1,-1];}),s=0,zar=0,hal='zar',hak=3,don=0,anim=null,sec=[];
  function insan(q){return ins.indexOf(q===undefined?s:q)>=0&&!(mac&&mac.hizli());}
  function sinifMi(){return !!mac&&!!mac.sinif[s];} // sırası gelen bir sınıf mı, bilgisayar mı
  function sure(f,ms){if(mac)mac.sure(f,ms);else a.sure(f,ms);}
  function kim(c){return mac?mac.ad[c]:insan(c)?a.iki?AD[c]:'Sen':'Bilgisayar';}
  function yer(c,n,i){if(n<0)return[US[c][0]+(i>1?1.44:0),US[c][1]+(i%2)*1.44];if(n>39)return EV[c][n-40];return Y[(n+c*10)%40];}
  function hamleler(){var h=[];p[s].forEach(function(n,i){var y=n<0?(zar===6?0:-1):n+zar;if(y<0||y>43||p[s].indexOf(y)>=0)return;h.push(i);});return h;}
  function rakip(y,c){if(y>39)return null;var k=(y+c*10)%40;for(var q=0;q<4;q++)if(q!==c&&oyn.indexOf(q)>=0)for(var i=0;i<4;i++)if(p[q][i]>=0&&p[q][i]<40&&(p[q][i]+q*10)%40===k)return[q,i];return null;}
  function yaz(t){a.durum((mac?AD[s]+' ('+mac.ad[s]+')':a.iki||s?AD[s]:'Sen')+': '+t);liste();}
  function liste(){sat.forEach(function(e,c){if(!e)return;var n=p[c].filter(function(q){return q>39;}).length;e.className='oyuncu'+(c===s?' sirada':'');e.innerHTML='<i style="margin:0 .7rem 0 0;background:'+RN[c]+'"></i><span>'+kim(c)+'</span>'+O.dizi(4,function(i){return '<i style="background:'+RN[c]+(i<n?'':';opacity:.2')+'"></i>';}).join('');});}
  function at(){if(hal!=='zar')return;hal='doner';if(mac)mac.sonraki=s;zar=1+(mac?mac.rast(6):O.rast(6));if(mac&&mac.hizli()){don=0;zm=O.zarM(zar);sure(geldi,0);return;}don=.75;zm=O.zarM(zar);zd=[(Math.random()<.5?1:-1)*(9+Math.random()*5),(Math.random()-.5)*16,(Math.random()-.5)*10];O.gurultu(.3,1500,.35);}
  function zarAt(){if(hal!=='zar')return;if(mac)mac.gonder('z');at();}
  function oyna(i){
    var n=p[s][i],y=n<0?0:n+zar,yol=[yer(s,n,i)];if(n<0)yol.push(yer(s,0,i));else for(var k=n+1;k<=y;k++)yol.push(yer(s,k,i));
    hal='yurur';sec=[];anim={i:i,yol:yol,t:0,y:y};if(mac&&mac.hizli())sure(bitir,0);
  }
  function bitir(){
    var r=rakip(anim.y,s);if(r){var kq=yer(s,anim.y,anim.i),kn=a.nokta(x,(kq[1]+.5)*B,(kq[0]+.5)*B,60);a.patla(kn,RN[r[0]],26);a.halka(kn,'#fff',1.6);a.ucan(kn,'Kırdı!','#fff',.75);p[r[0]][r[1]]=-1;O.gurultu(.25,500,.6);a.salla();}
    p[s][anim.i]=anim.y;if(anim.y>39){var eq=yer(s,anim.y,0);a.patla(a.nokta(x,(eq[1]+.5)*B,(eq[0]+.5)*B,50),'#ffd24a',18);O.ses('iyi');}anim=null;
    if(p[s].every(function(n){return n>39;})){hal='son';if(mac){mac.son(s);a.bitti(s===mac.ben?'Kazandın!':mac.ad[s]+' kazandı','Dört piyon da eve girdi.',s===mac.ben);return;}a.bitti(insan()?a.iki?AD[s]+' kazandı!':'Kazandın!':AD[s]+' bilgisayar kazandı','Dört piyon da eve girdi.',insan());return;}
    if(zar===6){hak=1;bekle();}else gec();
  }
  function gec(){s=oyn[(oyn.indexOf(s)+1)%oyn.length];hak=p[s].every(function(n){return n<0||n>39;})?3:1;bekle();}
  function bekle(){hal='zar';sec=[];yaz(insan()?'zara dokun':'oynuyor');if(insan())return;if(sinifMi())mac.al(s,at,function(geri){geri('z');});else sure(at,480);}
  function geldi(){
    O.nota(260+zar*40,.1);O.gurultu(.06,900,.5);var h=hamleler();
    if(!h.length){hak--;yaz(zar+' geldi');hal='ara';sure(hak>0||zar===6?bekle:gec,700);return;}
    if(!insan()){hal='ara';if(sinifMi()&&h.length>1)mac.al(s,function(q){oyna(h.indexOf(+q)>=0?+q:h[0]);},function(geri){geri(akil(h));});else sure(function(){oyna(h.length>1?akil(h,mac&&mac.rast):h[0]);},420);return;}
    hal='sec';sec=h;yaz(zar+' geldi, piyon seç');if(h.length===1)a.sure(function(){if(hal==='sec')oyna(h[0]);},380);
  }
  // rast: boş koltuktaki bilgisayarın hamlesi bütün tahtalarda aynı çıksın diye maçın kendi sayıları
  function akil(h,rast){
    if(a.z===0&&Math.random()<.6)return O.sec(h);
    var en=-1e9,iyi=h[0];h.forEach(function(i){
      var n=p[s][i],y=n<0?0:n+zar,u=y*.6+(rast?rast(1e6)/1e6:Math.random());if(rakip(y,s))u+=60+(p[rakip(y,s)[0]][rakip(y,s)[1]]);if(y>39)u+=35;if(n<0)u+=30;
      if(a.z>1&&y<40)[0,1].forEach(function(g){var kk=((g?n:y)+s*10)%40;if(n<0&&g)return;oyn.forEach(function(q){if(q!==s)p[q].forEach(function(m){if(m<0||m>39)return;var f=(kk-(m+q*10)%40+40)%40;if(f>0&&f<7)u+=g?14:-(8+y*.5);});});});
      if(u>en){en=u;iyi=i;}});return iyi;
  }
  function dokun(X,Yy){
    if(!insan())return;if(hal==='zar'){zarAt();return;}
    if(hal==='sec'){var en=70,iyi=-1;sec.forEach(function(i){var q=yer(s,p[s][i],i),u=Math.hypot((q[1]+.5)*B-X,(q[0]+.5)*B-Yy);if(u<en){en=u;iyi=i;}});if(iyi>=0&&hal==='sec'){if(mac&&sec.length>1)mac.gonder(iyi);oyna(iyi);}}
  }
  function piyon(x,X,Yy,c,r){x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(X+3,Yy+15,17,8,0,0,7);x.fill();O.damga(x,'piyon'+c,48,64,function(x){
    function govde(){x.beginPath();x.moveTo(-16,14);x.quadraticCurveTo(-5,2,-6,-9);x.lineTo(6,-9);x.quadraticCurveTo(5,2,16,14);x.quadraticCurveTo(0,24,-16,14);}
    var g=x.createLinearGradient(-16,0,16,0);g.addColorStop(0,'rgba(255,255,255,.4)');g.addColorStop(.35,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.45)');
    x.lineWidth=2.5;x.strokeStyle='rgba(10,16,22,.75)';govde();x.stroke();x.fillStyle=RN[c];x.fill();x.fillStyle=g;x.fill();
    x.beginPath();x.ellipse(0,-9,9,3.5,0,0,7);x.fillStyle=RN[c];x.fill();x.stroke();x.beginPath();x.arc(0,-18,11,0,7);x.stroke();O.kure(x,0,-18,11,RN[c]);
  },X,Yy-1);}
  // Yan panel: zar, oyuncular, boş renkler
  var pn=O.el('',a.panel()),zc=document.createElement('canvas'),zx=zc.getContext('2d'),zm=O.zarM(6),zd=[0,0,0],sat=[];pn.style.width='100%';
  zc.width=zc.height=600;zx.en=200;zx.setTransform(3,0,0,3,0,0);zc.style.cssText='display:block;width:20rem;height:20rem;margin:0 auto .6rem';pn.appendChild(zc);O.dokun(zc,function(){if(insan())zarAt();});
  [0,1,2,3].forEach(function(c){sat[c]=oyn.indexOf(c)>=0?O.el('oyuncu',pn):null;});
  if(a.kisi===2||a.kisi===3){var bt=O.el('tus',pn,'Boş renkler: '+(bot?'bilgisayar':'kapalı'));bt.style.fontSize='1.35rem';O.dokun(bt,function(){O.yaz('kizma.bot',bot?'0':'1');O.ac(O.oyunlar.filter(function(o){return o.id==='kizma';})[0],a.z,a.kisi);});}
  function zarCiz(){
    var k=don>0?don/.75:0,M=zm.slice(),zp=Math.abs(Math.sin(k*k*9))*34*k,b=44;if(k>0)O.donM(M,zd[0]*k*k,zd[1]*k*k,zd[2]*k*k);else O.donM(M,.32,-.3,0);
    zx.clearRect(0,0,200,200);zx.fillStyle=RN[s];zx.beginPath();zx.arc(100,104,90,0,7);zx.fill();zx.fillStyle='rgba(10,16,22,.55)';zx.beginPath();zx.arc(100,104,hal==='zar'&&insan()?80-Math.abs(Math.sin(Date.now()/400))*4:84,0,7);zx.fill();
    zx.fillStyle='rgba(0,0,0,.4)';zx.beginPath();zx.ellipse(106,150+zp*.2,56-zp*.4,17-zp*.12,0,0,7);zx.fill();O.zar3(zx,100,104-zp,b,M);
  }
  var x=a.tuval(W,W,dokun);
  a.kare(function(d){
    if(don>0){don-=d;if(don<=0)geldi();}
    if(anim){var once=Math.floor(anim.t);anim.t+=d*8;if(Math.floor(anim.t)>once)O.nota(420,.04);if(anim.t>=anim.yol.length-1)bitir();}
  },function(){
    O.sabit(x,'tahta',function(x){x.fillStyle=O.gecis(x,0,W,'#f3ead3','#dfd1b0');x.fillRect(0,0,W,W);
    US.forEach(function(u,c){var X=c===1||c===2?7*B:0,Yy=c>1?7*B:0;x.fillStyle=RN[c];O.kutu(x,X+8,Yy+8,4*B-16,4*B-16,26);x.fill();x.fillStyle='rgba(255,255,255,.28)';O.kutu(x,X+18,Yy+18,4*B-36,4*B-36,20);x.fill();
      for(var i=0;i<4;i++){x.fillStyle='#f7f3e8';x.beginPath();x.arc((u[1]+i%2*1.44+.5)*B,(u[0]+(i>1?1.44:0)+.5)*B,27,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=3;x.stroke();}});
    Y.forEach(function(q,i){x.fillStyle=i%10===0?RN[i/10]:'#fffdf6';x.strokeStyle='#8a7d63';x.lineWidth=2;x.save();x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=5;x.shadowOffsetY=3;x.beginPath();x.arc((q[1]+.5)*B,(q[0]+.5)*B,23,0,7);x.fill();x.restore();x.stroke();});
    EV.forEach(function(e,c){e.forEach(function(q){x.fillStyle=RN[c];x.globalAlpha=.75;x.beginPath();x.arc((q[1]+.5)*B,(q[0]+.5)*B,23,0,7);x.fill();x.globalAlpha=1;x.strokeStyle='#8a7d63';x.stroke();});});
    // Ortada dört renkli bitiş, başlangıç karelerinde yön okları
    [[0,-1,3],[1,0,0],[0,1,1],[-1,0,2]].forEach(function(q,i){x.fillStyle=RN[[1,2,3,0][i]];var r=i*1.5708;x.save();x.translate(W/2,W/2);x.rotate(r);x.beginPath();x.moveTo(0,0);x.lineTo(-26,-26);x.lineTo(26,-26);x.fill();x.restore();});
    [[0,0],[10,1.5708],[20,3.1416],[30,4.7124]].forEach(function(q){var u=Y[q[0]];x.save();x.translate((u[1]+.5)*B,(u[0]+.5)*B);x.rotate(q[1]);x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.moveTo(11,0);x.lineTo(-6,-10);x.lineTo(-6,10);x.fill();x.restore();});
    });
    var l=[];oyn.forEach(function(c){p[c].forEach(function(n,i){var q=yer(c,n,i),z=0;if(anim&&c===s&&i===anim.i){var k=Math.min(anim.yol.length-2,Math.floor(anim.t)),f=Math.min(1,anim.t-k),u=anim.yol[k],v=anim.yol[k+1];q=[u[0]+(v[0]-u[0])*f,u[1]+(v[1]-u[1])*f];z=Math.sin(f*3.14)*16;}l.push([q[0],q[1],c,i,z]);});});
    l.sort(function(m,n){return m[0]-n[0];}).forEach(function(q){var X=(q[1]+.5)*B,Yy=(q[0]+.5)*B;if(q[2]===s&&sec.indexOf(q[3])>=0){x.strokeStyle='#0a1016';x.lineWidth=5;x.beginPath();x.arc(X,Yy,26+Math.sin(Date.now()/130)*3,0,7);x.stroke();}piyon(x,X,Yy-q[4],q[2]);});
    zarCiz();
    return hal==='zar'&&insan();
  });
  bekle();
}});
})();
