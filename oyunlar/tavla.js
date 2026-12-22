/* Tavla: Türk tavlası kuralları. 15'er pul; iki zar da oynanabiliyorsa ikisi oynanır, yalnız biri oynanabiliyorsa büyüğü;
   çiftte dört hamle; kırılan pul önce girer; bütün pullar evdeyken toplanır; rakip hiç pul toplamadan biterse mars (2 puan).
   Maç 5 puana kadar; ilk oyunda büyük zarı atan başlar, sonrakilerde önceki oyunu kazanan.
   Hane 0-23: beyaz 23'ten 0'a gider (evi 0-5), siyah 0'dan 23'e (evi 18-23). p[i]>0 beyaz, <0 siyah. 25 = kırık, -1/24 = toplandı. */
(function(){
var M=Math;
function yeni(){var p=[];for(var i=0;i<24;i++)p[i]=0;p[23]=2;p[12]=5;p[7]=3;p[5]=5;p[0]=-2;p[11]=-5;p[16]=-3;p[18]=-5;return{p:p,bar:[0,0],off:[0,0]};}
function kopya(s){return{p:s.p.slice(),bar:s.bar.slice(),off:s.off.slice()};}
function anahtar(s){return s.p.join(',')+'|'+s.bar+'|'+s.off;}
function benim(s,pl,i){return pl?s.p[i]<0:s.p[i]>0;}
function adet(s,pl,i){return pl?-s.p[i]:s.p[i];}
function evde(s,pl){if(s.bar[pl])return false;for(var i=0;i<24;i++)if(benim(s,pl,i)&&(pl?i<18:i>5))return false;return true;}
// Tek pulun tek zarla gidişi: varılacak hane ya da null
function git(s,pl,f,d){
  var t;
  if(f===25){if(!s.bar[pl])return null;t=pl?d-1:24-d;}
  else{if(s.bar[pl]||!benim(s,pl,f))return null;t=pl?f+d:f-d;}
  if(t>=0&&t<=23)return adet(s,1-pl,t)>=2?null:t; // rakibin iki ve fazla pulu varsa kapalı
  if(!evde(s,pl))return null;
  if(pl?t===24:t===-1)return t;
  // Zar büyükse yalnız daha gerideki hanelerde pul yoksa toplanır
  if(pl){for(var i=18;i<f;i++)if(benim(s,1,i))return null;}else{for(var i=f+1;i<=5;i++)if(benim(s,0,i))return null;}
  return t;
}
function oyna(s,pl,f,t){
  var n=kopya(s),sg=pl?-1:1;
  if(f===25)n.bar[pl]--;else n.p[f]-=sg;
  if(t<0||t>23)n.off[pl]++;
  else{if(adet(n,1-pl,t)===1){n.p[t]=0;n.bar[1-pl]++;}n.p[t]+=sg;}
  return n;
}
function eksilt(z,d){var r=z.slice(),i=r.indexOf(d);r.splice(i,1);return r;}
function tekler(z){var r=[];z.forEach(function(d){if(r.indexOf(d)<0)r.push(d);});return r;}
function enCok(s,pl,z,bel){
  if(!z.length)return 0;var k=anahtar(s)+'#'+z.join('');if(bel[k]!==undefined)return bel[k];var en=0;
  tekler(z).forEach(function(d){if(en===z.length)return;for(var f=25;f>=0;f--){if(f!==25&&f>23)continue;var t=git(s,pl,f,d);if(t===null)continue;en=M.max(en,1+enCok(oyna(s,pl,f,t),pl,eksilt(z,d),bel));if(en===z.length)break;}});
  return bel[k]=en;
}
// Kurala uygun tek adımlar: en çok zarı kullanan dizilere götürenler; yalnız biri oynanabiliyorsa büyük zar
function adimlar(s,pl,z){
  var bel={},hedef=enCok(s,pl,z,bel),r=[];if(!hedef)return r;
  tekler(z).forEach(function(d){for(var f=0;f<=25;f++){if(f===24)continue;var t=git(s,pl,f,d);if(t===null)continue;var n=oyna(s,pl,f,t);if(1+enCok(n,pl,eksilt(z,d),bel)===hedef)r.push({f:f,t:t,d:d,s:n});}});
  if(hedef===1&&z.length===2&&z[0]!==z[1]){var b=M.max(z[0],z[1]);if(r.some(function(m){return m.d===b;}))r=r.filter(function(m){return m.d===b;});}
  return r;
}
// Bütün sonuç durumları (bilgisayar için)
function sonlar(s,pl,z){
  var gor={},l=[];
  (function ara(s,z,yol){var h=adimlar(s,pl,z);if(!h.length){var k=anahtar(s);if(!gor[k]){gor[k]=1;l.push({s:s,yol:yol});}return;}
    h.forEach(function(m){ara(m.s,eksilt(z,m.d),yol.concat([m]));});})(s,z,[]);
  return l;
}
var VUR=[0,11,12,14,15,15,17,6,6,5,3,2,3,0,0,1,1,0,1,0,1,0,0,0,1];
function pip(s,pl){var t=s.bar[pl]*25;for(var i=0;i<24;i++)if(benim(s,pl,i))t+=adet(s,pl,i)*(pl?24-i:i+1);return t;}
function deger(s,pl){
  var o=1-pl,v=(pip(s,o)-pip(s,pl))*1.0+(s.off[pl]-s.off[o])*2,i,j;
  var temas=false,enGeri=pl?24:-1;for(i=0;i<24;i++)if(benim(s,o,i)){if(pl?i<enGeri:i>enGeri)enGeri=i;}
  for(i=0;i<24;i++)if(benim(s,pl,i)&&(pl?i<enGeri:i>enGeri)){temas=true;break;}if(s.bar[o]||s.bar[pl])temas=true;
  if(!temas)return v*1.5;
  var dizi=0,evN=0,oN=0;
  for(i=0;i<24;i++){
    var n=adet(s,pl,i),ev=pl?i>=18:i<=5;
    if(n>=2){dizi++;v+=ev?4:1.6;if(ev)evN++;v+=dizi*dizi*.5;}else dizi=0;
    if(n===1){ // açık pul: rakip vurabilir mi
      var en=0;for(j=0;j<24;j++){if(!benim(s,o,j))continue;var u=pl?j-i:i-j;if(u>0&&u<=24)en=M.max(en,VUR[u]||0);}
      if(s.bar[o]){var ub=pl?24-i:i+1;en=M.max(en,VUR[ub]||0);}
      v-=en/36*((pl?i+1:24-i)+10);
    }
  }
  for(i=0;i<24;i++)if(adet(s,o,i)>=2&&(o?i>=18:i<=5))oN++;
  v+=s.bar[o]*(4+evN*2)-s.bar[pl]*(4+oN*2);
  return v;
}
var ZARLAR=[];for(var a1=1;a1<=6;a1++)for(var b1=a1;b1<=6;b1++)ZARLAR.push([a1,b1,a1===b1?1:2]);
function zarDizi(a,b){return a===b?[a,a,a,a]:[a,b];}
function sec(s,pl,z,zor){
  var l=sonlar(s,pl,z);if(!l.length)return null;
  if(zor===0&&M.random()<.45)return O.sec(l).yol;
  l.forEach(function(c){c.v=deger(c.s,pl)+(zor===0?(M.random()-.5)*14:zor===1?(M.random()-.5)*3:0);});
  l.sort(function(a,b){return b.v-a.v;});
  if(zor<2||l.length===1)return l[0].yol;
  // Zor: rakibin her zarına en iyi karşılığına göre beklenen değer
  var on=l.slice(0,6),t0=Date.now();
  on.forEach(function(c){if(Date.now()-t0>1500){c.b=c.v;return;}var tp=0;ZARLAR.forEach(function(r){var k=sonlar(c.s,1-pl,zarDizi(r[0],r[1])),en=-1e9;if(!k.length)en=deger(c.s,1-pl);k.forEach(function(q){en=M.max(en,deger(q.s,1-pl));});tp+=r[2]*-en;});c.b=tp/36;});
  on.sort(function(a,b){return b.b-a.b;});return on[0].yol;
}
O.tavlaK={yeni:yeni,adimlar:adimlar,sonlar:sonlar,git:git,oyna:oyna,deger:deger};
O.ekle({id:'tavla',ad:'Tavla',tur:'masa',iki:true,renk:'#7a4a24',
nasil:'Zar atmak için tahtaya dokun. Pulu tutup gideceği haneye sürükle ya da pula, sonra haneye dokun. 5 puana ulaşan maçı alır; mars 2 puandır.',
ikon:'<rect x="6" y="14" width="88" height="72" rx="6" fill="#6b3f1f"/><rect x="11" y="19" width="36" height="62" fill="#d9b680"/><rect x="53" y="19" width="36" height="62" fill="#d9b680"/><g fill="#7a2a1a"><path d="M11 19h9l-4.5 26zM29 19h9l-4.5 26zM20 81h9l-4.5-26zM38 81h9l-4.5-26zM53 19h9l-4.5 26zM71 19h9l-4.5 26zM62 81h9l-4.5-26zM80 81h9l-4.5-26z"/></g><g fill="#f4ead6"><path d="M20 19h9l-4.5 26zM38 19h9l-4.5 26zM11 81h9l-4.5-26zM29 81h9l-4.5-26zM62 19h9l-4.5 26zM80 19h9l-4.5 26zM53 81h9l-4.5-26zM71 81h9l-4.5-26z"/></g><circle cx="66" cy="72" r="6" fill="#f7f0e0" stroke="#a89470"/><circle cx="66" cy="60" r="6" fill="#f7f0e0" stroke="#a89470"/><circle cx="24" cy="28" r="6" fill="#3a0e08" stroke="#120402"/>',
basla:function(a){
  var W=1040,H=680,L=24,RB=944,BAR=60,PW=(RB-L-BAR)/12,PH=270,TR=30,TOPS=[0,0],HEDEF=5;
  var s=yeni(),sira=0,zar=[],kalan=[],hal='ac',sec_=null,tut=null,gecmis=[],anim=null,don=0,dzM=[O.zarM(6),O.zarM(6)],dd=[[0,0,0],[0,0,0]],acis=[0,0],ilkOyun=true,mesaj='',saat=0,bekle=false;
  var mac=a.mac,ad=mac?mac.ad:a.iki?['Beyaz','Siyah']:['Sen','Bilgisayar'],tur=[],bz=0;
  function insan(){return mac?sira===mac.ben:a.iki||sira===0;}
  function sure(f,ms){return mac?mac.sure(f,ms):a.sure(f,ms);}
  function rast(n){return mac?mac.rast(n):O.rast(n);} // maçta zarlar iki tahtada aynı çıkar
  // Zar atma ve hamleler: karşı sınıfın (maça dönünce eskiden oynananların) sırası listeden gelir
  function karsiZar(ms){if(!mac)a.sure(at,ms);else mac.al(sira,function(){at();},function(geri){geri('z');});}
  function karsiOyna(){mac.al(sira,function(q){var yol=[],st=s,z=kalan;q.split('/').forEach(function(h){h=h.split('.').map(Number);var m=adimlar(st,sira,z).filter(function(m){return m.f===h[0]&&m.d===h[1];})[0];if(m){yol.push(m);st=m.s;z=eksilt(z,m.d);}});oynaYol(yol);},
    function(geri){geri(yolYaz(sec(s,sira,kalan,1)||[]));});}
  function yolYaz(y){return y.map(function(m){return m.f+'.'+m.d;}).join('/');}
  function bizimMi(){return insan()&&!(mac&&mac.hizli());}
  function px(i){if(i>=12){var c=i-12;return L+PW/2+c*PW+(c>=6?BAR:0);}var c2=i;return RB-PW/2-c2*PW-(c2>=6?BAR:0);}
  function ust(i){return i>=12;}
  function tasYer(i,k,n){var sp=M.min(TR*2,(PH-TR*2)/M.max(1,n-1)),y=ust(i)?24+TR+k*sp:H-24-TR-k*sp;return[px(i),y];}
  function barYer(pl,k){var sp=M.min(TR*2,(H/2-80)/M.max(1,s.bar[pl]));return[(L+RB)/2,pl?H/2+50+k*sp:H/2-50-k*sp];}
  function yaz(){a.durum(ad[0]+' '+TOPS[0]+' – '+TOPS[1]+' '+ad[1]+(hal==='ac'?'':' · Sıra: '+ad[sira]));}
  var x=a.tuval(W,H,function(X,Y){bas(X,Y);});
  x.sur=function(t,X,Y){if(!tut)return;tut.x=X;tut.y=Y;if(M.hypot(X-tut.x0,Y-tut.y0)>14)tut.surdu=true;if(t===2){var h=hedefBul(X,Y);var t0=tut;tut=null;if(h!==null&&t0.surdu)yap(h);else if(!t0.surdu){/* dokunma: seçili kalır */}else sec_=null;}};
  /* ---- Akış ---- */
  function baslat(){
    s=yeni();zar=[];kalan=[];gecmis=[];sec_=null;
    if(ilkOyun){hal='ac';mesaj='';yaz();if(mac)sure(acilis,900);}
    else{hal='zar';yaz();if(!bizimMi())karsiZar(700);}
  }
  function acilis(){ // iki oyuncu birer zar atar
    hal='don';var p,q;do{p=1+rast(6);q=1+rast(6);}while(p===q);
    zarDon([p,q],function(){sira=p>q?0:1;mesaj=!a.iki&&insan()?'Sen başlıyorsun':ad[sira]+' başlıyor';zar=[];hal='zar';yaz();sure(function(){mesaj='';if(mac&&mac.hizli()||!insan())karsiZar(0);},1100);},true);
  }
  function at(){if(hal!=='zar')return;hal='don';mesaj='';var p=1+rast(6),q=1+rast(6);zarDon([p,q],function(){zar=[p,q];kalan=zarDizi(p,q);gecmis=[];hal='oyna';basSira();});}
  function zarDon(v,son,acil){
    if(mac&&mac.hizli()){zar=v;acis=acil?[1,1]:[0,0];don=0;dzM=[O.zarM(v[0]),O.zarM(v[1])];sure(son,0);return;}
    zar=v;acis=acil?[1,1]:[0,0];don=.8;O.gurultu(.3,1500,.35);
    for(var i=0;i<2;i++){dzM[i]=O.zarM(v[i]);dd[i]=[(M.random()<.5?1:-1)*(9+M.random()*5),(M.random()-.5)*16,(M.random()-.5)*10];}
    donSon=son;
  }
  var donSon=null;
  function basSira(){
    var h=adimlar(s,sira,kalan);
    if(!h.length){mesaj=(insan()&&!a.iki?'Oynanacak hamle yok':ad[sira]+': oynanacak hamle yok');sure(function(){mesaj='';bitir();},1300);return;}
    tur=[];if(mac){if(!bizimMi())karsiOyna();return;}
    if(!insan()){bekle=true;a.sure(function(){var yol=sec(s,sira,kalan,a.z);bekle=false;oynaYol(yol||[]);},350);}
  }
  function oynaYol(yol){var i=0;(function ad_(){if(i>=yol.length){sure(bitir,450);return;}var m=yol[i++];adimYap(m);sure(ad_,520);})();}
  function adimYap(m){
    var fr=m.f===25?barYer(sira,s.bar[sira]-1):tasYer(m.f,adet(s,sira,m.f)-1,adet(s,sira,m.f));
    var vur=m.t>=0&&m.t<=23&&adet(s,1-sira,m.t)===1;
    gecmis.push({s:s,k:kalan});tur.push(m);s=m.s;kalan=eksilt(kalan,m.d);
    var to=m.t<0||m.t>23?offYer(sira,s.off[sira]-1):tasYer(m.t,adet(s,sira,m.t)-1,adet(s,sira,m.t));
    if(mac&&mac.hizli())return;anim={fx:fr[0],fy:fr[1],tx:to[0],ty:to[1],t:0,pl:sira,h:m.t};
    O.nota(vur?260:520,.05);O.gurultu(.04,1800,.3);if(vur)O.gurultu(.12,700,.5);
    if(m.t<0||m.t>23)O.nota(700,.06,.05);
  }
  function bitir(){
    if(mac&&bizde&&tur.length)mac.gonder(yolYaz(tur));bizde=false;tur=[];
    if(s.off[sira]===15){oyunBitti(sira);return;}
    sira=1-sira;zar=[];kalan=[];gecmis=[];sec_=null;hal='zar';yaz();if(!bizimMi())karsiZar(600);
  }
  var bizde=false; // sıradaki bitiş parmakla yapılan hamlelerin sonucu mu
  function oyunBitti(k){
    var mars=s.off[1-k]===0,pn=mars?2:1;TOPS[k]+=pn;ilkOyun=false;hal='son';yaz();
    if(TOPS[k]>=HEDEF){if(mac){mac.son(k);a.bitti(k===mac.ben?'Maçı kazandın!':ad[k]+' maçı aldı',TOPS[0]+' – '+TOPS[1]+(mars?' · Son oyun mars':''),k===mac.ben,1200);return;}a.bitti(a.iki?ad[k]+' maçı aldı!':k?'Bilgisayar maçı aldı':'Maçı kazandın!',TOPS[0]+' – '+TOPS[1]+(mars?' · Son oyun mars':''),a.iki||!k,1200);return;}
    if(mac){O.ses(k===mac.ben?'kazan':'kotu');mesaj=(mars?'Mars! ':'')+(k===mac.ben?'Kazandın':ad[k]+' kazandı')+' · '+TOPS[0]+' – '+TOPS[1];sure(function(){mesaj='';sira=k;baslat();},3500);return;}
    O.ses(k&&!a.iki?'kotu':'kazan');
    a.sure(function(){
      var p=O.el('perde',a.kok),q=O.el('sonuc',p,'<h2>'+(mars?'Mars! ':'')+(a.iki?ad[k]+' kazandı':k?'Bilgisayar kazandı':'Kazandın')+'</h2><p>'+(mars?'2 puan':'1 puan')+' · Maç '+TOPS[0]+' – '+TOPS[1]+'</p>'),d=O.el('',q);
      var b=O.el('dugme ana',d,'<span>Sonraki oyun</span>');O.dokun(b,function(){O.ses('tik');p.remove();sira=k;baslat();});
    },900);
  }
  /* ---- Dokunma ---- */
  function hane(X,Y){
    if(X>RB&&X<W-8)return -2; // toplama yeri
    if(M.abs(X-(L+RB)/2)<BAR/2)return 25;
    if(X<L||X>RB)return null;var ustte=Y<H/2;
    for(var i=0;i<24;i++)if(ust(i)===ustte&&M.abs(X-px(i))<PW/2)return i;return null;
  }
  function benimAdim(){return hal==='oyna'&&insan()&&!anim&&!bekle?adimlar(s,sira,kalan):[];}
  // Seçili puldan gidilebilecek yerler: tek zar ya da aynı pulla art arda zarlar
  function hedefler(f){
    var r={};
    (function ara(st,z,f,yol){adimlar(st,sira,z).forEach(function(m){if(m.f!==f)return;var k=m.t<0||m.t>23?-2:m.t,y=yol.concat([m]);if(!r[k]||r[k].length>y.length)r[k]=y;if(k!==-2)ara(m.s,eksilt(z,m.d),m.t,y);});})(s,kalan,f,[]);
    return r;
  }
  function bas(X,Y){
    if(hal==='ac'){if(!mac)acilis();return;}
    if(hal==='zar'&&insan()){if(mac){if(mesaj)return;mac.gonder('z');}at();return;}
    if(hal!=='oyna'||!insan()||anim||bekle)return;
    // Geri al düğmesi
    if(gecmis.length&&geriKutu&&X>geriKutu[0]&&X<geriKutu[0]+geriKutu[2]&&Y>geriKutu[1]&&Y<geriKutu[1]+geriKutu[3]){clearTimeout(bz);var g=gecmis.pop();tur.pop();s=g.s;kalan=g.k;sec_=null;O.ses('tik');return;}
    var h=hane(X,Y);
    if(sec_!==null&&h!==null){var hd=hedefler(sec_);if(hd[h]){yap(h);return;}}
    var ad_=benimAdim();
    if(h===25&&s.bar[sira]&&ad_.some(function(m){return m.f===25;})){sec_=25;tut={x:X,y:Y,x0:X,y0:Y};return;}
    if(h!==null&&h>=0&&h<24&&benim(s,sira,h)&&ad_.some(function(m){return m.f===h;})){sec_=h;tut={x:X,y:Y,x0:X,y0:Y};O.nota(880,.02);return;}
    sec_=null;
  }
  function hedefBul(X,Y){if(sec_===null)return null;var h=hane(X,Y),hd=hedefler(sec_);return h!==null&&hd[h]?h:null;}
  function yap(h){var yol=hedefler(sec_)[h];sec_=null;if(!yol)return;var i=0;bekle=true;(function g(){if(i>=yol.length){bekle=false;if(!kalan.length||!adimlar(s,sira,kalan).length)bz=a.sure(function(){bizde=true;bitir();},mac?900:500);return;}adimYap(yol[i++]);a.sure(g,260);})();}
  function offYer(pl,k){return[(RB+W-8)/2,pl?24+6+k*9.5:H-24-6-k*9.5];}
  /* ---- Çizim ---- */
  var geriKutu=null;
  function tahta(y){
    // Ahşap kasa
    var g=y.createLinearGradient(0,0,W,H);g.addColorStop(0,'#7a4a24');g.addColorStop(.5,'#5e3618');g.addColorStop(1,'#4a2a12');y.fillStyle=g;O.kutu(y,0,0,W,H,14);y.fill();
    y.strokeStyle='rgba(0,0,0,.18)';y.lineWidth=1.2;for(var i=0;i<40;i++){var yy=i*17+M.sin(i)*5;y.beginPath();y.moveTo(0,yy);y.bezierCurveTo(W*.3,yy+8*M.sin(i*1.7),W*.7,yy-6*M.cos(i*1.3),W,yy+4);y.stroke();}
    // İç yüzeyler
    [[L,RB/2+L/2-BAR/2],[(L+RB)/2+BAR/2,RB]].forEach(function(r){
      var x0=r[0],x1=r[0]===L?(L+RB)/2-BAR/2:RB;var g=y.createLinearGradient(x0,0,x1,H);g.addColorStop(0,'#e2c08a');g.addColorStop(1,'#c99d62');y.fillStyle=g;y.fillRect(x0,24,x1-x0,H-48);
      y.save();y.beginPath();y.rect(x0,24,x1-x0,H-48);y.clip();y.strokeStyle='rgba(120,70,30,.13)';y.lineWidth=1;for(var j=0;j<34;j++){var yy=24+j*19;y.beginPath();y.moveTo(x0,yy);y.bezierCurveTo(x0+120,yy+6*M.sin(j),x1-120,yy-5,x1,yy+3*M.cos(j));y.stroke();}
      // Haneler
      for(var i=0;i<24;i++){var X=px(i);if(X<x0||X>x1)continue;var u=ust(i),b=u?24:H-24,t=u?24+PH:H-24-PH,koyu=i%2===0;
        var gg=y.createLinearGradient(0,b,0,t);gg.addColorStop(0,koyu?'#7b2c1c':'#f4ead4');gg.addColorStop(1,koyu?'#5a1d10':'#d8c9a6');y.fillStyle=gg;y.beginPath();y.moveTo(X-PW/2+3,b);y.lineTo(X+PW/2-3,b);y.lineTo(X,t);y.closePath();y.fill();y.strokeStyle='rgba(0,0,0,.18)';y.lineWidth=1;y.stroke();}
      // Kenarda iç gölge
      var s1=y.createLinearGradient(0,24,0,44);s1.addColorStop(0,'rgba(0,0,0,.28)');s1.addColorStop(1,'rgba(0,0,0,0)');y.fillStyle=s1;y.fillRect(x0,24,x1-x0,20);
      var s2=y.createLinearGradient(x0,0,x0+16,0);s2.addColorStop(0,'rgba(0,0,0,.22)');s2.addColorStop(1,'rgba(0,0,0,0)');y.fillStyle=s2;y.fillRect(x0,24,16,H-48);
      y.restore();
    });
    // Orta çubuk ve toplama yeri
    var bx=(L+RB)/2-BAR/2;g=y.createLinearGradient(bx,0,bx+BAR,0);g.addColorStop(0,'#4a2a12');g.addColorStop(.5,'#6d4220');g.addColorStop(1,'#4a2a12');y.fillStyle=g;y.fillRect(bx,0,BAR,H);
    y.fillStyle='#3a200d';O.kutu(y,RB+8,24,W-RB-16,H/2-34,6);y.fill();O.kutu(y,RB+8,H/2+10,W-RB-16,H/2-34,6);y.fill();
    y.fillStyle='rgba(0,0,0,.3)';y.fillRect(RB+8,24,W-RB-16,6);y.fillRect(RB+8,H/2+10,W-RB-16,6);
    // Menteşeler
    [H*.25,H*.75].forEach(function(yy){y.fillStyle='#b89a5a';O.kutu(y,(L+RB)/2-9,yy-26,18,52,4);y.fill();y.fillStyle='rgba(0,0,0,.25)';y.fillRect((L+RB)/2-1,yy-26,2,52);});
  }
  function pul(X,Y,pl,al,r){
    r=r||TR;x.globalAlpha=al===undefined?1:al;
    x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(X+3,Y+4,r,r*.95,0,0,7);x.fill();
    var g=x.createRadialGradient(X-r*.4,Y-r*.45,r*.1,X,Y,r);
    if(pl){g.addColorStop(0,'#7a2a20');g.addColorStop(.6,'#3f0f0a');g.addColorStop(1,'#1c0503');}else{g.addColorStop(0,'#fffdf6');g.addColorStop(.6,'#eadfc6');g.addColorStop(1,'#b7a681');}
    x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,7);x.fill();
    x.strokeStyle=pl?'rgba(0,0,0,.55)':'rgba(120,100,60,.6)';x.lineWidth=1.4;x.stroke();
    x.strokeStyle=pl?'rgba(255,180,150,.14)':'rgba(130,110,70,.35)';x.lineWidth=1.2;x.beginPath();x.arc(X,Y,r*.68,0,7);x.stroke();
    x.strokeStyle=pl?'rgba(255,255,255,.12)':'rgba(255,255,255,.7)';x.lineWidth=1.5;x.beginPath();x.arc(X,Y,r*.86,3.6,5.2);x.stroke();
    x.globalAlpha=1;
  }
  function offPul(X,Y,pl){var g=x.createLinearGradient(0,Y-4,0,Y+4);if(pl){g.addColorStop(0,'#6a2018');g.addColorStop(1,'#240806');}else{g.addColorStop(0,'#fffaf0');g.addColorStop(1,'#bfae88');}x.fillStyle=g;O.kutu(x,X-26,Y-4.2,52,8.4,3);x.fill();x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=.8;x.stroke();}
  a.kare(function(d){
    saat+=d;
    if(don>0){don-=d;if(don<=0){don=0;O.nota(200,.05);var f=donSon;donSon=null;if(f)f();}}
    if(anim){anim.t+=d*4.2;if(anim.t>=1)anim=null;}
  },function(){
    O.sabit(x,'tahta',tahta,1);
    var hd=sec_!==null&&hal==='oyna'?hedefler(sec_):{},ad_=benimAdim(),kayn={};ad_.forEach(function(m){kayn[m.f]=1;});
    // Gidilebilecek haneler
    Object.keys(hd).forEach(function(k){k=+k;var p=.55+M.sin(saat*5)*.2;x.fillStyle='rgba(255,200,60,'+(p*.45)+')';
      if(k===-2){O.kutu(x,RB+10,sira?26:H/2+12,W-RB-20,H/2-38,6);x.fill();return;}
      var X=px(k),u=ust(k),b=u?24:H-24,t=u?24+PH:H-24-PH;x.beginPath();x.moveTo(X-PW/2+3,b);x.lineTo(X+PW/2-3,b);x.lineTo(X,t);x.closePath();x.fill();
      var n=M.abs(s.p[k]),q=tasYer(k,M.min(n,5),n+1);x.strokeStyle='rgba(255,220,120,'+p+')';x.lineWidth=2.5;x.beginPath();x.arc(q[0],q[1],TR*.85,0,7);x.stroke();});
    // Pullar
    var gizle=anim?anim.h:null;
    for(var i=0;i<24;i++){var n=M.abs(s.p[i]);if(!n)continue;var pl=s.p[i]<0?1:0,g=n;if(anim&&gizle===i)g--;
      for(var k=0;k<g;k++){var q=tasYer(i,k,n);var ust_=k===n-1;if(tut&&tut.surdu&&sec_===i&&ust_)continue;pul(q[0],q[1],pl);}
      if(n>6){var q=tasYer(i,n-1,n);x.fillStyle=pl?'#f4ead4':'#5a1d10';x.font='bold 22px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(n,q[0],q[1]+1);x.textBaseline='alphabetic';}
      if(kayn[i]&&!sec_&&sec_!==0){var q=tasYer(i,n-1,n);x.strokeStyle='rgba(255,210,90,'+(.35+M.sin(saat*4)*.25)+')';x.lineWidth=2;x.beginPath();x.arc(q[0],q[1],TR+3,0,7);x.stroke();}
      if(sec_===i){var q=tasYer(i,n-1,n);x.strokeStyle='#ffd24a';x.lineWidth=3;x.beginPath();x.arc(q[0],q[1],TR+3,0,7);x.stroke();}
    }
    for(var pl=0;pl<2;pl++){for(var k=0;k<s.bar[pl];k++){if(tut&&tut.surdu&&sec_===25&&pl===sira&&k===s.bar[pl]-1)continue;var q=barYer(pl,k);pul(q[0],q[1],pl);}
      if(s.bar[pl]&&sira===pl&&kayn[25]){var q=barYer(pl,s.bar[pl]-1);x.strokeStyle=sec_===25?'#ffd24a':'rgba(255,210,90,.6)';x.lineWidth=3;x.beginPath();x.arc(q[0],q[1],TR+3,0,7);x.stroke();}
      var o=s.off[pl];if(anim&&(anim.h<0||anim.h>23)&&anim.pl===pl)o--;for(k=0;k<o;k++){var q=offYer(pl,k);offPul(q[0],q[1],pl);}}
    if(anim){var t=anim.t,e=t*t*(3-2*t),X=anim.fx+(anim.tx-anim.fx)*e,Y=anim.fy+(anim.ty-anim.fy)*e-M.sin(t*M.PI)*30;pul(X,Y,anim.pl,1,TR*(1+M.sin(t*M.PI)*.08));}
    if(tut&&tut.surdu)pul(tut.x,tut.y,sira,.95,TR*1.08);
    // Zarlar: sırası gelenin sağ yarısında
    var zx=sira===0||hal==='ac'||acis[0]?((L+RB)/2+BAR/2+RB)/2:(L+(L+RB)/2-BAR/2)/2,zy=H/2;
    if(zar.length){for(var j=0;j<2;j++){var k=don>0?don/.8:0,MM=dzM[j].slice(),zp=M.abs(M.sin(k*k*9))*22*k;if(k>0)O.donM(MM,dd[j][0]*k*k,dd[j][1]*k*k,dd[j][2]*k*k);else O.donM(MM,.3,-.28+j*.1,0);
      var cx=acis[0]?(j?(L+(L+RB)/2-BAR/2)/2:((L+RB)/2+BAR/2+RB)/2):zx+(j?44:-44),kul=hal==='oyna'&&zarKullanildi(j);
      x.globalAlpha=kul?.35:1;x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(cx+5,zy+30+zp*.2,30-zp*.3,9,0,0,7);x.fill();O.zar3(x,cx,zy-zp,23,MM);x.globalAlpha=1;}
      if(zar[0]===zar[1]&&hal==='oyna'){x.fillStyle='rgba(20,10,4,.7)';O.kutu(x,zx-34,zy+44,68,26,13);x.fill();x.fillStyle='#ffd24a';x.font='bold 16px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.fillText(kalan.length+' hamle',zx,zy+62);}}
    // Mesajlar
    var yaziM=mesaj||(hal==='zar'&&insan()?(a.iki?ad[sira]+': zar atmak için dokun':'Zar atmak için dokun'):hal==='ac'&&!mac?'Başlamak için dokun':'');
    if(yaziM){x.font='600 22px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';var w=x.measureText(yaziM).width+44,mx=(L+RB)/2;x.fillStyle='rgba(20,10,4,.72)';O.kutu(x,mx-w/2,H/2-22,w,44,22);x.fill();x.fillStyle='#fff6e0';x.fillText(yaziM,mx,H/2+8);}
    geriKutu=null;
    if(hal==='oyna'&&insan()&&gecmis.length&&!bekle){var gx=sira===0?(L+(L+RB)/2-BAR/2)/2:((L+RB)/2+BAR/2+RB)/2;geriKutu=[gx-62,H/2-22,124,44];x.fillStyle='rgba(20,10,4,.72)';O.kutu(x,geriKutu[0],geriKutu[1],124,44,22);x.fill();x.fillStyle='#fff6e0';x.font='600 20px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.fillText('Geri al',gx,H/2+7);}
  });
  function zarKullanildi(j){ // kalan zarlarda bu zar artık yoksa soluk
    if(zar[0]===zar[1])return kalan.length<=(j?0:2);
    return kalan.indexOf(zar[j])<0;
  }
  baslat();
}});
})();
