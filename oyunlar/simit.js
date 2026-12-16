/* Simit Fırını: simide dokun, yapı al, gelir büyüsün. Sonu yoktur; tarif, sipariş, devir ve efsane simitler hep devam eder.
   Kurallar ve denge simit-cekirdek.js içindedir. */
(function(){
var E=O.simitE,YAPI=E.YAPI,FIYAT=E.FIYAT;
var EK=['',' bin',' milyon',' milyar',' trilyon',' katrilyon',' kentilyon',' sekstilyon',' septilyon',' oktilyon',' nonilyon',' desilyon',' undesilyon',' dodesilyon',' tredesilyon',' katordesilyon',' kendesilyon',' seksdesilyon',' septendesilyon',' oktodesilyon',' novemdesilyon',' vigintilyon',' unvigintilyon',' dovigintilyon',' trevigintilyon'];
function yz(n){if(n<1000)return(n<10&&n%1?n.toFixed(1):Math.floor(n)+'').replace('.',',');var k=Math.min(EK.length-1,Math.floor(Math.log(n)/Math.log(1000)+1e-9)),v=n/Math.pow(1000,k);return v.toFixed(v<10?2:v<100?1:0).replace('.',',')+EK[k];}
var HABER=['Mahalleli ilk simidi bekliyor.','Komşu, kokuyu alınca pencereyi açtı.','Martılar dükkânın önünde nöbette.','Çay demlendi, simit yolda.','Sabah kuyruğu köşeyi döndü.','Vapurda simit yemeyen kalmadı.','Uzmanlar uyardı: Susam dökülüyor.','Güvercinler toplu sipariş verdi.','Borsada simit günü yükselişle kapattı.','Bir müşteri on ikincisini istedi, doymadı.','Araştırma: Simidin ortası da lezzetli.','Belediye, meydana simit heykeli düşünüyor.','Peynirciler sevinçli, zeytinciler umutlu.','Kırıntılar için karıncalar vardiya kurdu.','Uzaydan çekilen fotoğrafta simit göründü.','Profesör: Evren simit biçiminde olabilir.','Dün pişen simit yarın teslim edildi.','Başka gezegenden ilk sipariş geldi.','Yıldızın sıcaklığı tam simitlik çıktı.','Kara delik siparişi yuttu, geri vermedi.','Paralel evrende de simit 1 numara.','Kuantum simidi hem var hem yendi.','Galaksi zinciri şubesinde kuyruk ışık yılı.','Evren yeniden başladı, ilk iş simit pişti.'];
O.ekle({id:'simit',ad:'Simit Fırını',tur:'hareket',zorYok:true,yenidenYok:true,renk:'#8a4d1f',nasil:'Simide dokun, yapı al, tarif dene, fırını yeni nesillere devret. Sen yokken de yavaşça pişer.',
ikon:'<circle cx="50" cy="50" r="30" fill="none" stroke="#5f2b0c" stroke-width="27"/><circle cx="50" cy="50" r="30" fill="none" stroke="#c9772b" stroke-width="23"/><circle cx="49" cy="48" r="30" fill="none" stroke="#eaa851" stroke-width="10"/><g stroke="#7a3a12" stroke-width="3" opacity=".6"><path d="M50 8l7 24M79 20L68 43M92 50L68 57M80 80L57 68M50 92l-7-24M21 80l11-23M8 50l24-7M20 20l23 12"/></g><g fill="#fff0c8">'+O.dizi(26,function(i){var A=i*2.4,r=30+8*Math.sin(i*5),X=(50+Math.cos(A)*r).toFixed(1),Y=(50+Math.sin(A)*r).toFixed(1);return '<ellipse cx="'+X+'" cy="'+Y+'" rx="2.6" ry="1.5" transform="rotate('+i*50+' '+X+' '+Y+')"/>';}).join('')+'</g>',
basla:function(a){
  var s=null,yeniS=false;try{s=JSON.parse(O.oku('simit'));}catch(e){}
  if(!E.gecerli(s))s=E.yeni(Date.now());else if(s.omur===undefined)yeniS=true;
  s=E.tamamla(s);
  function kaydet(){O.yaz('simit',JSON.stringify(s));}
  var gec=Date.now()-s.son,kaz=E.ilerle(s,Date.now()),bit0=E.tarifBak(s,Date.now()),dolu=E.durum(s,Date.now())===2;s.el=Date.now();E.gunBak(s,s.el);E.basarimBak(s);
  function yuzde(k){return '%'+Math.round(k*100);}
  if(yeniS)O.bilgi('Fırın büyüdü!','Yeni yapılar, tarifler, günlük siparişler, devir ve efsane simitler geldi. Kaydın olduğu gibi duruyor.<br><br>Artık 10 dakika dokunmazsan fırın uykuya geçer ve '+yuzde(E.uykuHiz(s))+' hızla pişirir. Ambar '+E.ambar(s)+' saatte dolar.'+(gec>3e5&&kaz>0?'<br><br>Sen yokken <b>'+yz(kaz)+'</b> simit pişti.':''),'Başla');
  else if(gec>3e5&&kaz>0)O.bilgi('Fırın çalışmaya devam etti','Sen yokken <b>'+yz(kaz)+'</b> simit pişti ('+yuzde(E.uykuHiz(s))+' hızla).'+(bit0?'<br>Yeni tarif hazır: <b>'+E.tarifAd(s.tar-1)+'</b>':'')+(dolu?'<br>Ambar doldu.':''),'Harika');
  var W=1000,H=640,SX=215,SY=335,SR=142,bas=0,t=0,art=[],dus=[],alt=null,altS=45+O.rast(50),akin=0,ber=0,cos=0,cosI=0,kay=0,enKay=0,sy=0,haber='',hT=0,surum=0,don=0,cok=1,G=0,uyku=0;
  function gel(){return G*(akin>0?7:1)+(cos>0&&s.adet[cosI]?s.adet[cosI]*E.biri(s,cosI)*9:0);}
  function dokunus(){return E.tik(s,G)*(akin>0?7:1)*(ber>0?25:1);}
  function duyur(m){haber=m;hT=9;O.ses('iyi');}
  // Herhangi bir dokunuş fırını uyandırır
  function uyan(){var n=Date.now(),d=E.durum(s,n);E.ilerle(s,n,G);s.el=n;if(d&&uyku>0)art.push({x:SX,y:270,t:2.6,m:'Uykuda +'+yz(uyku),b:30});uyku=0;}
  window.addEventListener('pointerdown',uyan,true);window.addEventListener('touchstart',uyan,true);
  function altinAl(X,Y){
    a.patla(a.nokta(x,X,Y,70),'#ffd24a',34);a.halka(a.nokta(x,X,Y,80),'#ffe9a0',1.7);O.ses('kazan');s.altin++;E.say(s,1,1);
    var r=Math.random(),q=E.altinGuc(s),l=[];s.adet.forEach(function(n,i){if(n>4)l.push(i);});
    if(G>0&&r<.45){akin=25*q;E.say(s,5,1);art.push({x:X,y:Y,t:2,m:'Akın! '+Math.round(akin)+' saniye 7 kat',b:30});}
    else if(G>0&&r<.57){ber=10*q;art.push({x:X,y:Y,t:2,m:'Parmak bereketi! Dokunuş 25 kat',b:28});}
    else if(l.length&&r<.65){cosI=O.sec(l);cos=30*q;art.push({x:X,y:Y,t:2,m:YAPI[cosI]+' coştu! 10 kat',b:28});}
    else{var k=Math.max(20,Math.min(s.para*.1+G*30,G*420)*q);E.kazan(s,k);art.push({x:X,y:Y,t:2,m:'+'+yz(k),b:34});}
    alt=null;altS=(110+O.rast(100))*E.altinAra(s);guncelle();
  }
  var x=a.tuval(W,H,function(X,Y){
    sy=Y;if(alt&&Math.hypot(X-alt.x,Y-alt.y)<62){altinAl(X,Y);return;}
    if(Math.hypot(X-SX,Y-SY)<SR+14){
      var g=dokunus();E.kazan(s,g);s.dok++;E.say(s,0,1);bas=1;O.nota(330+O.rast(60),.04);
      art.push({x:X+O.rast(30)-15,y:Y-12,t:1.1,m:'+'+yz(g),b:ber>0?33:27});if(art.length>14)art.shift();
      for(var i=0;i<2&&dus.length<46;i++)dus.push({x:X,y:Y,u:O.rast(260)-130,v:-120-O.rast(160),d:O.rast(6),r:9,s:1});guncelle();}
  });
  x.sur=function(q,X,Y){if(q===1&&X>430){kay=Math.max(0,Math.min(enKay,kay+sy-Y));sy=Y;}};

  /* ---- Yan panel: dükkân, tarif, sipariş, devir, vitrin ---- */
  var FS='<svg class="sf-s" viewBox="0 0 20 20"><circle cx="10" cy="10" r="6" fill="none" stroke="#6b3210" stroke-width="7.600"/><circle cx="10" cy="10" r="6" fill="none" stroke="#e8a64c" stroke-width="5"/><path d="M4 7l2 2M10 3v2.500M15 6l-2 2M16 12l-2.500-1M11 17l-.500-2.500M5 14l2-1.500" stroke="#fff3cf" stroke-width="1.300" stroke-linecap="round"/></svg>',
    YS='<svg class="sf-s" viewBox="0 0 20 20"><path d="M10 1l2.700 5.800 6.300.8-4.600 4.300 1.200 6.300L10 15.100 4.400 18.200l1.200-6.300L1 7.600l6.300-.8z" fill="#ffd24a" stroke="#7a4a08" stroke-width="1.300" stroke-linejoin="round"/></svg>',
    SIM={dukkan:'<path d="M4 18V9h16v9z" fill="#f6dcae"/><path d="M13.500 18v-6h4v6z" fill="#7a4a22"/><path d="M6 12h5v3.500H6z" fill="#8fd0ee"/><path d="M3 4h18l1.500 5a2.400 2.400 0 0 1-4.600.4 2.600 2.600 0 0 1-5 0 2.600 2.600 0 0 1-5 0A2.400 2.400 0 0 1 1.500 9z" fill="#e0523f"/><path d="M7.500 4h3l-.6 5a2 2 0 0 1-4 0zM14 4h3l1 5a2 2 0 0 1-4 0z" fill="#fff4dc"/>',
      tarif:'<path d="M3 4.500c3-1.300 6-1.300 9 .8 3-2.100 6-2.100 9-.8V19c-3-1.200-6-1.200-9 .8-3-2-6-2-9-.8z" fill="#c9502f"/><path d="M4.500 4.600c2.500-.9 5-.7 7.100.9v12.600c-2.300-1.300-4.700-1.500-7.100-.8zM19.500 4.600c-2.500-.9-5-.7-7.100.9v12.600c2.300-1.300 4.700-1.500 7.100-.8z" fill="#fff4dc"/><circle cx="16" cy="10.500" r="2.200" fill="none" stroke="#c07a30" stroke-width="1.700"/><path d="M6 8.500h4M6 11h4M6 13.500h3" stroke="#b79a6c" stroke-width="1.100"/>',
      sip:'<rect x="4" y="3.500" width="16" height="17.500" rx="2" fill="#a8672f"/><rect x="5.800" y="5.500" width="12.400" height="13.800" rx=".8" fill="#fff4dc"/><rect x="8.500" y="2" width="7" height="4" rx="1.300" fill="#8a97a5"/><path d="M7.500 10l1.300 1.300L11 9M7.500 15l1.300 1.300L11 14" stroke="#3a9a4f" stroke-width="1.700" fill="none"/><path d="M12.500 10.500h4M12.500 15.500h4" stroke="#b79a6c" stroke-width="1.300"/>',
      devir:'<circle cx="12" cy="12" r="10" fill="#4a357c"/><path d="M12 4l2.300 5 5.400.7-4 3.700 1 5.400-4.700-2.600-4.700 2.600 1-5.400-4-3.700 5.400-.7z" fill="#ffd24a"/>',
      vitrin:'<path d="M6 5H2.500c0 4 1.500 6 4.500 6.500M18 5h3.500c0 4-1.500 6-4.500 6.500" fill="none" stroke="#c98a1c" stroke-width="1.900"/><path d="M6 3h12v6c0 4-2.500 6.500-6 6.500S6 13 6 9z" fill="#ffc83a"/><path d="M8 4.500h2V10c0 1.500.5 2.500 1 3-2-.5-3-2-3-4z" fill="#fff0b0"/><path d="M11 15h2v3h-2z" fill="#c98a1c"/><path d="M7 18h10v3H7z" fill="#8a5a2c"/>'};
  var p=a.panel();p.classList.add('sf');
  var SAY=[['dukkan','Dükkân'],['tarif','Tarif'],['sip','Sipariş'],['devir','Devir'],['vitrin','Vitrin']],say='dukkan',sk=O.el('sf-sek',p),ic=O.el('sf-ic',p),ust=O.el('sf-cok',ic),yk=O.el('sf-yuk',ic),bil=O.el('',ic),li=O.el('sf-li',ic),ky=O.el('sf-li',ic),kb=O.el('sf-kb',ic),gun=[],sec=null,sonH='',imza='',silme=0,emin=0,secB=null;
  function yaz(e,h){if(e._h!==h){e._h=h;e.innerHTML=h;}}
  function sinif(e,c){if(e.className!==c)e.className=c;}
  function fiyat(n,im){var q=yz(n).split(' ');return(im||FS)+'<span><b>'+q[0]+'</b>'+(q[1]?'<small>'+q[1]+'</small>':'')+'</span>';}
  var sek=SAY.map(function(q){var e=O.el('sf-t',sk,'<svg viewBox="0 0 24 24">'+SIM[q[0]]+'</svg><span>'+q[1]+'</span><i></i>');O.dokun(e,function(){say=q[0];secB=null;emin=0;li.scrollTop=0;kur();O.ses('tik');});return e;});
  var ck=[1,10,100,0].map(function(n){var e=O.el('sf-c',ust,n?'×'+n:'En çok');O.dokun(e,function(){cok=n;kur();O.ses('tik');});return e;});
  function resim(fn,b){var c=document.createElement('canvas'),y=c.getContext('2d');c.width=c.height=112;y.setTransform(1.65,0,0,1.65,56,56);fn(y);c.style.cssText='width:'+b+'rem;height:'+b+'rem;flex:none;display:block';return c;}
  function simitRes(r,b){return resim(function(y){O.simitBuyuk(y,27,r);},b);}
  // Liste parmakla kayar; kaydırmadan bırakılan dokunuş seçer
  var by=0,sc=0,kaydi=false,hed=null;
  function cubukYer(){var t=li.scrollHeight,h=li.clientHeight;if(say==='kayit'||t<h+4){kb.style.display='none';return;}kb.style.cssText='display:block;height:'+h*h/t+'px;top:'+(li.offsetTop+li.scrollTop*h/t)+'px';}
  O.surukle(li,function(q,X,Y){
    if(q===0){by=Y;sc=li.scrollTop;kaydi=false;hed=gun.filter(function(g){if(!g.al)return false;var r=g.e.getBoundingClientRect();return Y>=r.top&&Y<r.bottom&&X>=r.left&&X<r.right;})[0];if(hed)hed.e.classList.add('bas');}
    else if(q===1){if(Math.abs(Y-by)>14)kaydi=true;if(kaydi){li.scrollTop=sc+by-Y;cubukYer();if(hed)hed.e.classList.remove('bas');}}
    else{if(hed){hed.e.classList.remove('bas');if(!kaydi)hed.al();}hed=null;}
  });
  function acik(){var n=1;for(var i=1;i<E.N;i++)if(s.adet[i]||s.adet[i-1]||s.top>=FIYAT[i])n=i+1;return n;}
  function satir(ad,r,al,ek){
    var e=O.el('',li),k='sf-kart'+(ek?' '+ek:'');e.className=k;var rk=r?O.el('sf-r',e):null;if(r)rk.appendChild(r);
    var o=O.el('sf-o',e,'<span class="sf-ad">'+ad+'</span><span class="sf-f"></span>'),n=O.el('sf-btn',e);n.style.display='none';
    var g={e:e,o:o,f:o.lastChild,r:rk&&O.el('sf-say',rk),n:n,al:al,y:function(){},dim:function(d){sinif(e,k+(d?' dim':'')+(e.classList.contains('bas')?' bas':''));}};gun.push(g);return g;
  }
  function dugme(g,h,iyi){g.n.style.display='';sinif(g.n,'sf-btn'+(iyi?' ol':''));yaz(g.n,h);}
  function baslik(m,sag){return O.el('sf-b',li,'<span>'+m+'</span>'+(sag||''));}
  function metin(h){return O.el('sf-m',li,h);}
  function cubuk(o){return O.el('sf-cb',o,'<i></i><span></span>');}
  function izgara(n,c){var e=O.el('sf-iz'+(c?' '+c:''),li);e.style.gridTemplateColumns='repeat('+n+',1fr)';return e;}
  function kutu(iz,r,id,c,ad,m){
    var e=O.el('sf-k'+(c||'')+(id&&secB===id?' sec':''),iz);if(r)e.appendChild(r);
    if(id)gun.push({e:e,y:function(){},al:function(){secB=secB===id?null:id;O.ses('tik');kur();}});
    if(id&&secB===id)O.el('sf-d',iz,'<span><b>'+ad+'</b><br>'+m+'</span>');return e;
  }
  function sureYaz(ms){var m=Math.max(0,Math.ceil(ms/6e4));return m<60?m+' dk':m<1440?Math.floor(m/60)+' sa'+(m%60?' '+m%60+' dk':''):Math.floor(m/1440)+' gün '+Math.floor(m%1440/60)+' sa';}
  function imzaAl(){return say==='dukkan'?'d'+acik()+cok:say==='tarif'?'t'+s.tar+s.tez.map(function(q){return q.s;}).join()+!!s.agac.r3+secB:say==='sip'?'s'+JSON.stringify([s.gun.n,s.gun.l.map(function(g){return g.al;}),s.muh]):say==='devir'?'v'+s.sus+'/'+s.dev+JSON.stringify(s.agac)+secB:'b'+s.bsn+'/'+s.hed+secB;}
  function kur(){
    sek.forEach(function(e,i){sinif(e,'sf-t'+(say===SAY[i][0]||say==='kayit'&&i===4?' sec':''));});ck.forEach(function(e,i){sinif(e,'sf-c'+(cok===[1,10,100,0][i]?' sec':''));});
    var d=say==='dukkan',k=say==='kayit';ust.style.display=yk.style.display=bil.style.display=d?'':'none';ky.style.display=k?'':'none';li.style.display=k?'none':'';
    if(k){kayitCiz();cubukYer();return;}
    var st=li.scrollTop;li.innerHTML='';gun=[];imza=imzaAl();({dukkan:dukkan,tarif:tarif,sip:siparis,devir:devir,vitrin:vitrin})[say]();sonH='';guncelle();li.scrollTop=st;cubukYer();
  }
  function dukkan(){
    var n=acik();for(var i=0;i<n;i++)(function(i){
      var kac=function(){return cok||Math.max(1,E.enCok(s,i));},g=satir(YAPI[i],resim(function(y){O.simitYapi(y,i);},3.9),function(){
        var k=kac();if(E.al(s,i,k)){O.nota(420+i*25,.08);a.patla(g.e,'#ffd24a',12);a.ucan(g.n,'+'+k,'#fff',.8);degisti();}else O.ses('kotu');});
      g.y=function(){var k=kac(),b=E.bedel(s,i,k),v=b<=s.para;yaz(g.r,s.adet[i]?s.adet[i]+'':'');yaz(g.f,'+'+yz(E.biri(s,i,GN)*k)+' /sn'+(cok!==1&&k>1?' <em>'+k+' tane</em>':''));dugme(g,fiyat(b),v);g.dim(!v);};
    })(i);
    if(n<E.N){var q=satir('? ? ?',resim(function(y){y.fillStyle='#cdb68c';y.beginPath();y.arc(0,0,25,0,7);y.fill();y.fillStyle='#fff6e0';y.font='bold 34px sans-serif';y.textAlign='center';y.fillText('?',0,12);},3.9),null,'kilit');yaz(q.f,'Henüz keşfedilmedi');dugme(q,fiyat(FIYAT[n]),false);}
  }
  function degisti(){surum++;hesap();kaydet();if(imza!==imzaAl())kur();guncelle();}
  var GN=1;function hesap(){GN=E.genel(s);G=E.gelir(s);}
  function tarif(){
    var oc=O.el('sf-oc',li);
    function ocak(i,q){
      var e=O.el('sf-ocak',oc),h=O.el('sf-halka',e,'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45"/><circle class="d" cx="50" cy="50" r="45" transform="rotate(-90 50 50)"/></svg>'),y=h.querySelector('.d');h.appendChild(simitRes(TRENK[i%TRENK.length],6.6));
      O.el('sf-oa',e,E.tarifAd(i));O.el('sf-om',e,E.tarifAc(i));var n=O.el('sf-btn',e),g={e:e,n:n};gun.push(g);y.style.strokeDasharray='0 283';
      if(q)g.y=function(){var k=q.s-Date.now();y.style.strokeDasharray=283*Math.max(0,Math.min(1,1-k/(q.s-q.b)))+' 283';sinif(n,'sf-btn sure');yaz(n,'<span><b>'+sureYaz(k)+'</b></span>');};
      else{g.al=function(){if(E.tarifBasla(s,Date.now())){O.ses('iyi');a.patla(e,'#ffd24a',18);degisti();}else O.ses('kotu');};g.y=function(){var b=E.tarifBedel(s);dugme(g,fiyat(b),b<=s.para);yaz(sr,'Pişme süresi '+sureYaz(E.tarifSure(s,i)*36e5));};var sr=O.el('sf-om',e);e.insertBefore(sr,n);}
    }
    s.tez.forEach(function(q){ocak(q.i,q);});if(s.tez.length<(s.agac.r3?2:1))ocak(E.sonrakiTarif(s));
    baslik('Tarif defteri',s.tar?'<b>'+s.tar+'</b>':'');
    if(!s.tar){metin('Bulduğun tarifler burada birikir. Tarif, oyun kapalıyken de pişer.');return;}
    var iz=izgara(6);for(var j=s.tar-1;j>=Math.max(0,s.tar-60);j--)kutu(iz,simitRes(TRENK[j%TRENK.length],3.4),'r'+j,' acik',E.tarifAd(j),E.tarifAc(j));
  }
  var GS=[function(y){O.simitYapi(y,0);},function(y){O.simitBuyuk(y,26,O.SIMITR[0]);},function(y){O.simitYapi(y,3);},function(y){O.simitYuk(y,{y:-1,e:0});},function(y){O.simitBuyuk(y,26,TRENK[5]);},function(y){y.fillStyle='#ffb41f';y.strokeStyle='#5f2b0c';y.lineWidth=3;y.lineJoin='round';y.beginPath();[[6,-28],[-18,6],[-2,6],[-8,28],[18,-6],[2,-6]].forEach(function(q,i){y[i?'lineTo':'moveTo'](q[0],q[1]);});y.closePath();y.fill();y.stroke();}];
  function siparis(){
    var m=O.el('sf-muhur',li,'<svg viewBox="0 0 60 60"><path d="M30 3l6 5 8-2 3 7 8 3-1 8 5 6-5 6 1 8-8 3-3 7-8-2-6 5-6-5-8 2-3-7-8-3 1-8-5-6 5-6-1-8 8-3 3-7 8 2z" fill="#b8342c" stroke="#7a1c16" stroke-width="2"/><circle cx="30" cy="30" r="15" fill="none" stroke="#ffc9b8" stroke-width="2"/><text x="30" y="37" text-anchor="middle" font-size="19" font-weight="bold" fill="#fff" font-family="sans-serif">'+s.muh+'</text></svg><span><b>Günün siparişleri</b><br>Üçünü de bitirene mühür. Her mühür üretimi %0,5 artırır.</span>');
    s.gun.l.forEach(function(q){var g=satir(E.GOREV[q.k].ad,resim(GS[q.k],4.4),function(){var k=E.gorevAl(s,q);if(!k){O.ses('kotu');return;}O.ses('kazan');a.patla(g.e,'#ffd24a',24);a.ucan(g.n,'+'+yz(k),'#ffe06a',.5);if(s.gun.bit&&s.gun.l.every(function(q){return q.al;})){duyur('Günün siparişleri bitti, mühür kazandın!');a.patla(m,'#e8503f',30);a.kutla();}degisti();},'buyuk'),c=cubuk(g.o);g.f.style.display='none';
      g.y=function(){c.firstChild.style.width=q.v/q.n*100+'%';yaz(c.lastChild,q.v+' / '+q.n);if(q.al){sinif(g.n,'sf-btn tamam');g.n.style.display='';yaz(g.n,'<svg class="sf-s" viewBox="0 0 20 20"><path d="M3 11l5 5 9-12" fill="none" stroke="#3a9a4f" stroke-width="3.500" stroke-linecap="round"/></svg>');}else dugme(g,fiyat(E.odul(s)),q.v>=q.n);g.dim(q.al);};});
    var t=metin('');gun.push({e:t,y:function(){var d=new Date();yaz(t,'Yeni siparişler '+sureYaz(new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)-d)+' sonra gelir.');}});
  }
  function ustRes(id,b){var k=id[0],e=+id[1]-1||0;return resim(function(y){if(id==='sn')O.simitYapi(y,19);else O.simitYuk(y,{y:k==='t'?-1:k==='b'?2:k==='u'?9:k==='a'?6:k==='r'?3:k==='m'?13:k==='g'?1:-2,e:e});},b);}
  function devir(){
    var h=O.el('sf-gece',li,'<div class="ust"><svg viewBox="0 0 20 20"><path d="M10 1l2.700 5.800 6.300.8-4.600 4.300 1.200 6.300L10 15.100 4.400 18.200l1.200-6.300L1 7.600l6.300-.8z" fill="#ffd24a" stroke="#fff3b0" stroke-width=".700" stroke-linejoin="round"/></svg><span><b>'+yz(s.sus)+'</b> yıldız susam<br><small>Üretim +%'+yz(s.yil)+(s.dev?' · '+(s.dev+1)+'. nesil':'')+'</small></span></div>'),n=O.el('sf-devret',h),g={e:n,al:function(){
      var k=E.devirKaz(s);if(k<1){O.ses('kotu');return;}
      if(Date.now()-emin>4000){emin=Date.now();O.ses('tik');guncelle();return;}
      emin=0;k=E.devret(s,Date.now());akin=ber=cos=0;kay=0;surum++;hesap();kaydet();O.ses('kazan');a.kutla();a.salla();say='devir';kur();O.bilgi('Yeni nesil iş başında','<b>'+yz(k)+'</b> yıldız susam kazandın.','Başla');},
      y:function(){var k=E.devirKaz(s);sinif(n,'sf-devret'+(k?' ol':''));yaz(n,Date.now()-emin<4000?'Emin misin? Yapılar ve simitler sıfırlanır':'Fırını devret<span>'+YS+'+'+yz(k)+'</span>');}};gun.push(g);
    metin('Fırın baştan kurulur. Yıldız susam, ustalık, tarif ve başarımlar kalır. Her yıldız susam üretimi %1 artırır, harcasan da.');
    baslik('Ustalıklar');
    var iz=izgara(3),l=E.AGAC.filter(function(q){return !s.agac[q.id]&&(!q.on||s.agac[q.on]);});if(s.agac.m3)l.push({id:'sn',ad:'Nesil bilgeliği '+((s.agac.sn||0)+1),ac:'Bütün üretim %10 artar',f:E.bilgeF(s)});
    l.sort(function(m,n){return m.f-n.f;}).forEach(function(q){
      var v=s.sus>=q.f,e=kutu(iz,ustRes(q.id,3.5),q.id,' ust'+(v?'':' dim'),q.ad,q.ac);O.el('sf-ka',e,q.ad);O.el('sf-kf'+(v?' ol':''),e,YS+yz(q.f));
      if(secB===q.id){var d=iz.lastChild,b=O.el('sf-btn'+(v?' ol':''),d,fiyat(q.f,YS));gun.push({e:b,y:function(){},al:function(){if(E.alAgac(s,q)){secB=null;O.ses('iyi');a.patla(b,'#ffd24a',26);duyur(q.ad+' kazanıldı!');degisti();}else O.ses('kotu');}});}});
    var al=E.AGAC.filter(function(q){return s.agac[q.id];});if(!al.length)return;baslik('Kazanılanlar');
    var iz2=izgara(6);al.forEach(function(q){kutu(iz2,ustRes(q.id,3.2),q.id,' acik',q.ad,q.ac);});
  }
  function vitrin(){
    var h=E.hedef(s.hed),g=satir(h.ad,simitRes(O.simitRenk(s.hed),5),function(){var q=E.hedefAl(s,Date.now());if(!q){O.ses('kotu');return;}O.ses('kazan');a.kutla();degisti();O.bilgi(q.ad+' pişti!','Vitrine kondu. Üretimin kalıcı olarak %20 arttı.'+(s.hed===E.HEDEF.length?'<br><br>Oyunun dengesi buraya kadar ayarlandı, bundan sonrası ayarlı değil.<br>Fırın yine de çalışır, istediğin kadar devam edebilirsin.':''),'Devam');},'buyuk altin'),c=cubuk(g.o);
    yaz(g.f,'Üretim +%20');g.y=function(){var k=Math.min(1,s.para/h.f);c.firstChild.style.width=k*100+'%';yaz(c.lastChild,k<.0001?'':'%'+(k*100).toFixed(k<.1?2:0).replace('.',','));dugme(g,fiyat(h.f),k>=1);};
    var b=baslik('Efsane simitler','<u class="sf-kay">Kayıt</u>');gun.push({e:b.lastChild,y:function(){},al:function(){say='kayit';kur();O.ses('tik');}});
    var iz=izgara(5,'raf'),n=Math.max(10,Math.ceil((s.hed+1)/5)*5);for(var i=0;i<n;i++)if(i<s.hed)kutu(iz,simitRes(O.simitRenk(i),4),'h'+i,' raf',E.hedef(i).ad,'Üretim +%20');else kutu(iz,i===s.hed?simitRes(KARA,4):null,null,' raf');
    baslik('Başarımlar','<b>'+s.bsn+'</b>');metin('Her başarım üretimi %1 artırır.');
    // Kazanılanlar ve her dizinin sıradaki adımı görünür
    var ig=izgara(7),sira={};E.BASARIM.forEach(function(b){
      var v=!!s.bsr[b.id],d=b.y>=0?'y'+b.y:b.id[0];if(!v){if(sira[d]||b.y>0&&!s.adet[b.y]&&!s.adet[b.y-1])return;sira[d]=1;}
      var r=(b.y>=0?yapiRes(b.y):basRes(b.id[0])).cloneNode();kutu(ig,r,b.id,v?' acik':' kapali',b.ad,(b.n?yz(b.n)+' ':'')+b.ac);});
  }
  // Başarım simgeleri bir kez çizilir, resim olarak çoğaltılır
  var resK={};function resKoy(k,fn){if(!resK[k]){var i=new Image();i.src=resim(fn,3).toDataURL();resK[k]=i;}return resK[k];}
  function yapiRes(i){return resKoy('y'+i,function(y){O.simitYapi(y,i);});}
  function basRes(k){return resKoy(k,function(y){if(k==='o')O.simitBuyuk(y,26);else if(k==='a'||k==='h')O.simitBuyuk(y,26,O.SIMITR[k==='a'?0:10]);else if(k==='t')O.simitBuyuk(y,26,TRENK[5]);else O.simitYuk(y,{y:k==='d'?-1:k==='g'?1:k==='v'?3:-2,e:0});});}
  var KARA=['#a58a5e','#c4aa7c','#d8c298','#c4aa7c','#a58a5e'],TRENK=[null,['#6d3210','#b8651f','#f0b860','#b8651f','#6a2f0e'],['#4d2208','#8f4a18','#c98a45','#8f4a18','#4a1f08'],['#3c1606','#7a2f14','#b8562f','#7a2f14','#3a1406'],['#6d4a10','#d9a53a','#ffe08a','#d9a53a','#6a470e'],['#7a3a10','#f0a030','#ffd870','#e88a28','#7a300e'],['#2c3512','#6f7f30','#a9b85a','#6f7f30','#2a3010'],['#5a1410','#b03a28','#e87a50','#b03a28','#541210']];
  function yukCiz(l){
    yk.innerHTML='';bil.innerHTML='';if(sec&&!l.some(function(u){return u.id===sec;}))sec=null;
    if(!l.length){O.el('sf-m',yk,'Geliştirmeler burada açılır').style.gridColumn='1 / -1';return;}
    l.slice(0,6).forEach(function(u){
      var e=O.el('sf-k acik'+(sec===u.id?' sec':'')+(u.f<=s.para?' parla':' dim'),yk);
      e.appendChild(resim(function(y){O.simitYuk(y,u);},3.4));O.dokun(e,function(){if(sec===u.id)yukAl(u,e);else{sec=u.id;O.ses('tik');sonH='';guncelle();}});});
    var u=l.filter(function(u){return u.id===sec;})[0];if(!u)return;
    var k=O.el('sf-d',bil,'<span><b>'+u.ad+'</b><br>'+u.ac+'</span>'),b=O.el('sf-btn'+(u.f<=s.para?' ol':''),k,fiyat(u.f));O.dokun(b,function(){yukAl(u,b);});
  }
  function yukAl(u,e){if(E.alYuk(s,u)){O.ses('iyi');a.patla(e,'#ffd24a',26);a.halka(e,'#ffd24a',1.4);a.ucan(e,u.ad,'#ffe9a0',.6);sec=null;degisti();}else O.ses('kotu');}
  function kayitCiz(){
    ky.innerHTML='<div class="sf-b"><span>Fırının hikâyesi</span></div>';
    var iz=O.el('sf-ista',ky);[['Gün',Math.floor((Date.now()-s.bas)/864e5)+1],['Pişen simit',yz(s.omur)],['Dokunuş',yz(s.dok)],['Altın simit',yz(s.altin)],['Tarif',s.tar],['Nesil',s.dev+1]].forEach(function(q){O.el('',iz,'<b>'+q[1]+'</b><span>'+q[0]+'</span>');});
    O.el('sf-m',ky,'Kayıt bu tahtada kendiliğinden tutulur. Başka tahtada sürdürmek için yedeği USB\'ye kaydet.');
    var gz=O.el('sf-ista',ky),b1=O.el('sf-g ol',gz,'Yedeği kaydet'),b2=O.el('sf-g',gz,'Yedekten yükle'),b4=O.el('sf-g',gz,'Vitrine dön'),b3=O.el('sf-g sil',gz,'Baştan başla'),m=document.createElement('input');m.type='file';m.accept='.json';m.style.display='none';ky.appendChild(m);
    // Dosya pencereleri tarayıcıda 'click' ister
    b1.addEventListener('click',function(){E.ilerle(s,Date.now());var l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));l.download='simit-yedek.json';document.body.appendChild(l);l.click();l.remove();b1.textContent='Kaydedildi';});
    b2.addEventListener('click',function(){m.click();});O.dokun(b4,function(){say='vitrin';kur();O.ses('tik');});
    m.addEventListener('change',function(){var f=m.files[0];if(!f)return;var o=new FileReader();o.onload=function(){var y=null;try{y=JSON.parse(o.result);}catch(e){}if(E.gecerli(y)){s=E.tamamla(y);E.ilerle(s,Date.now());s.el=Date.now();E.tarifBak(s,s.el);E.gunBak(s,s.el);yukle();}else b2.textContent='Bu dosya simit yedeği değil';};o.readAsText(f);});
    O.dokun(b3,function(){if(Date.now()-silme<4000){s=E.yeni(Date.now());E.gunBak(s,s.son);silme=0;yukle();}else{silme=Date.now();b3.textContent='Silmek için bir daha dokun';a.sure(function(){b3.textContent='Baştan başla';},4000);}});
  }
  function yukle(){akin=ber=cos=kay=0;alt=null;surum++;hesap();kaydet();say='dukkan';kur();}
  function guncelle(){
    if(say==='kayit')return;gun.forEach(function(g){g.y();});if(say!=='dukkan')return;
    var l=E.yuks(s),h=l.slice(0,6).map(function(u){return u.id+(u.f<=s.para);}).join()+sec;if(h!==sonH){sonH=h;yukCiz(l);}
  }
  function noktalar(){
    var v=[false,s.tez.length<(s.agac.r3?2:1)&&G>0&&E.tarifBedel(s)<=s.para,s.gun.l.some(function(g){return !g.al&&g.v>=g.n;}),E.AGAC.some(function(g){return !s.agac[g.id]&&(!g.on||s.agac[g.on])&&g.f<=s.sus;}),s.para>=E.hedef(s.hed).f];
    sek.forEach(function(e,i){e.lastChild.style.display=v[i]?'block':'none';});
  }
  hesap();kur();noktalar();var sayac=0;
  a.tekrar(function(){
    var n=Date.now(),b=E.tarifBak(s,n);if(b){surum++;hesap();duyur('Yeni tarif hazır: '+E.tarifAd(s.tar-1)+'!');}
    if(E.gunBak(s,n))duyur('Yeni günün siparişleri geldi.');
    if(++sayac%4===0){var l=E.basarimBak(s);if(l.length){hesap();duyur('Başarım: '+l[l.length-1].ad+(l.length>1?' ve '+(l.length-1)+' tane daha':''));}noktalar();}
    if(say!=='kayit'&&imza!==imzaAl())kur();else guncelle();if(sayac%20===0)kaydet();},250);
  function sakla(){E.ilerle(s,Date.now());kaydet();}
  var cik=a.kapat;a.kapat=function(){sakla();cik();window.removeEventListener('pagehide',sakla);window.removeEventListener('pointerdown',uyan,true);window.removeEventListener('touchstart',uyan,true);};window.addEventListener('pagehide',sakla);
  /* ---- Sahne ---- */
  var ZM=['','#f0d9b0','#c8d8c0','#5b3325','#a9d4ea','#f3dc98','#6d7f90','#8c9aa6','#5aa9d0','#d9cfb8','#cfe6ea','#101a3a','#2a1650','#1a0f2e','#3a1a12','#08060f','#143a4a','#1c1440','#0f1030','#2e0f24'],YR=['','#b98a52','#9aa39a','#3a1e15','#6fae58','#c99a3a','#4a5561','#4a5058','#2a6f9c','#a89a78','#8fb0ba','#0a1026','#1a0c38','#0e0820','#1f0c08','#040308','#0a2430','#100a28','#080820','#180814'],YAZI='Ubuntu,"DejaVu Sans",sans-serif';
  a.kare(function(d){
    t+=d;don+=d*.1;bas=Math.max(0,bas-d*7);var du=E.durum(s,Date.now()),k=E.ilerle(s,Date.now(),G);if(du)uyku+=k;else if(akin>0||cos>0)E.kazan(s,(gel()-G)*d);if(akin>0)akin-=d;if(ber>0)ber-=d;if(cos>0)cos-=d;
    art=art.filter(function(q){q.t-=d;q.y-=62*d;return q.t>0;});
    var g=G;if(g>0&&dus.length<26&&Math.random()<(du?.25:1)*d*Math.min(9,1.2+Math.log(g+1)*.45))dus.push({x:O.rast(430),y:-30,u:0,v:90+O.rast(70),d:O.rast(6),r:13+O.rast(7)});
    dus=dus.filter(function(q){if(q.s)q.v+=620*d;q.x+=q.u*d;q.y+=q.v*d;q.d+=d*(q.s?6:1.1);return q.y<H+40;});
    if(alt){alt.t-=d;if(alt.t<=0){alt=null;altS=(90+O.rast(90))*E.altinAra(s);}}else if(!du&&(altS-=d)<=0&&s.top>50)alt={x:80+O.rast(780),y:110+O.rast(420),t:13};
    if((hT-=d)<=0){hT=11;var son=0;s.adet.forEach(function(n,i){if(n)son=i;});haber=HABER[s.omur<15?0:1+O.rast(Math.min(HABER.length-1,5+son))];}
  },function(){
    var i,q;
    O.sabit(x,'zemin',function(x){
      var g=x.createRadialGradient(SX,SY,30,SX,SY,420);g.addColorStop(0,'#4aa3c9');g.addColorStop(1,'#173f5c');x.fillStyle=g;x.fillRect(0,0,430,H);x.fillStyle='#24150c';x.fillRect(430,0,W-430,H);
      x.fillStyle='#4a2d19';for(var i=0;i<8;i++)x.fillRect(440,i*82,W-440,80);x.fillStyle='rgba(0,0,0,.14)';for(i=0;i<60;i++)x.fillRect(440+i*97%540,i*53%H,60+i%4*30,2);});
    x.save();x.beginPath();x.rect(0,0,430,H);x.clip();
    x.fillStyle=akin>0?'rgba(255,210,74,.26)':'rgba(255,255,255,.07)';for(i=0;i<10;i++){var A=don*(akin>0?3:1)+i*.6283;x.beginPath();x.moveTo(SX,SY);x.lineTo(SX+Math.cos(A)*620,SY+Math.sin(A)*620);x.lineTo(SX+Math.cos(A+.26)*620,SY+Math.sin(A+.26)*620);x.fill();}
    dus.forEach(function(q){x.save();x.translate(q.x,q.y);x.rotate(q.d);x.globalAlpha=q.s?.95:.5;x.scale(q.r/20,q.r/20);O.damga(x,'mini',46,46,function(x){O.simitBuyuk(x,20);});x.restore();});x.globalAlpha=1;
    // çay: geliştirmeler arttıkça yükselir
    var yn=s.tar;for(q in s.yuk)yn++;var cy=H-28-Math.min(150,yn*3);[['rgba(150,40,14,.55)',9,0],['rgba(188,62,24,.8)',0,2]].forEach(function(q){x.fillStyle=q[0];x.beginPath();x.moveTo(0,H);for(var i=0;i<=430;i+=21.5)x.lineTo(i,cy-q[1]+Math.sin(i/58+t*1.3+q[2])*6);x.lineTo(430,H);x.fill();});
    // eller simidin çevresinde döner, sırayla dokunur
    var en=Math.min(48,s.adet[0]);for(i=0;i<en;i++){var hk=Math.floor(i/24),B=t*.12*(hk?-1:1)+i%24*.2618,v=Math.max(0,Math.sin(t*2.2-i*.55)-.8)*45;x.save();x.translate(SX+Math.cos(B)*(SR+34+hk*30-v),SY+Math.sin(B)*(SR+34+hk*30-v));x.rotate(B-1.5708);x.scale(.46,.46);O.damga(x,'el',68,68,function(x){O.simitYapi(x,0);});x.restore();}
    var o=1-bas*.06+(bas?0:Math.sin(t*1.8)*.008);x.save();x.translate(SX,SY);x.scale(o,o);O.damga(x,'simit',SR*2.3,SR*2.3,function(x){O.simitBuyuk(x,SR,false);});x.restore();
    x.fillStyle='rgba(12,8,5,.62)';x.fillRect(0,14,430,96);x.textAlign='center';x.fillStyle='#fff';x.font='bold 42px '+YAZI;x.fillText(yz(s.para)+(s.para>=1e6?'':' simit'),SX,60);x.font='21px '+YAZI;var du=E.durum(s,Date.now()),ek=akin>0?'  (akın '+Math.ceil(akin)+' sn)':ber>0?'  (bereket '+Math.ceil(ber)+' sn)':cos>0?'  (coşku '+Math.ceil(cos)+' sn)':'';x.fillStyle=ek?'#ffd24a':du?'#9fc4e8':'#e0d3c0';x.fillText('saniyede '+yz(du===2?0:du?G*E.uykuHiz(s):gel())+ek,SX,94);
    if(du){x.fillStyle='rgba(10,20,45,.5)';x.fillRect(0,110,430,H);x.fillStyle='rgba(10,16,30,.8)';O.kutu(x,35,SY-52,360,104,16);x.fill();x.fillStyle='#fff';x.font='bold 30px '+YAZI;x.fillText(du===2?'Ambar doldu':'Fırın uykuda, %'+Math.round(E.uykuHiz(s)*100)+' hız',SX,SY-6);x.font='21px '+YAZI;x.fillStyle='#cfe0f2';x.fillText('Dokun, uyansın',SX,SY+30);}
    x.restore();
    // yapı sahneleri
    var sh=[];for(i=1;i<E.N;i++)if(s.adet[i])sh.push(i);enKay=Math.max(0,sh.length*98+44-H);kay=Math.min(kay,enKay);
    O.sabit(x,'satir',function(x){
      x.clearRect(0,0,W,H);x.save();x.beginPath();x.rect(438,40,W-438,H-40);x.clip();
      sh.forEach(function(i,n){
        var Y=44+n*98-kay,j;if(Y<-100||Y>H)return;x.fillStyle=ZM[i];x.fillRect(440,Y,W-440,92);x.fillStyle=YR[i];x.fillRect(440,Y+66,W-440,26);x.fillStyle='rgba(255,255,255,'+(i>10?.5:.16)+')';for(j=0;j<22;j++){if(i>10)x.fillRect(440+j*137%550,Y+j*29%88,2,2);else x.fillRect(440+j*83%540,Y+70+j*7%18,24,2);}
        var m=Math.min(s.adet[i],17);for(j=0;j<m;j++){var b=j%2;x.save();x.translate(476+j*(m>13?29.5:m>8?38:52)+(b?6:0),Y+(b?55:40));x.scale(.95,.95);x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(2,30,25,5,0,0,7);x.fill();O.damga(x,'yp'+i,74,80,function(x){O.simitYapi(x,i);});x.restore();}
        x.fillStyle='rgba(20,10,4,.72)';O.kutu(x,W-232,Y+5,226,27,7);x.fill();x.fillStyle='#ffe9c4';x.font='bold 16px '+YAZI;x.textAlign='right';x.fillText(YAPI[i]+'  '+s.adet[i],W-14,Y+24);x.strokeStyle='#8a5a2e';x.lineWidth=5;x.strokeRect(440,Y-1,W-442,94);
      });
      if(!sh.length){x.fillStyle='#c9a77a';x.font='24px '+YAZI;x.textAlign='center';x.fillText('Aldığın yapılar burada çalışacak',718,330);}
      x.restore();
    },surum+'/'+Math.round(kay)+'/'+s.adet.join());
    x.fillStyle='#8a5a2e';x.fillRect(430,0,9,H);x.fillStyle='#c08a4e';x.fillRect(432,0,3,H);
    x.fillStyle='#1d1009';x.fillRect(439,0,W-439,38);x.fillStyle='#f0dcb8';x.font='italic 19px '+YAZI;x.textAlign='center';x.globalAlpha=Math.max(0,Math.min(1,hT,(11-hT)*2+.1));x.fillText(haber,718,26);x.globalAlpha=1;
    if(alt){x.save();x.translate(alt.x,alt.y);x.globalAlpha=Math.max(0,Math.min(1,alt.t,(13-alt.t)*2+.05));var pg=x.createRadialGradient(0,0,20,0,0,84);pg.addColorStop(0,'rgba(255,235,140,.75)');pg.addColorStop(1,'rgba(255,220,90,0)');x.fillStyle=pg;x.fillRect(-84,-84,168,168);x.rotate(Math.sin(t*2)*.2);var z=1+Math.sin(t*4)*.05;x.scale(z,z);O.damga(x,'altin',104,104,function(x){O.simitBuyuk(x,45,true);});x.restore();}
    x.textAlign='center';x.lineJoin='round';art.forEach(function(q){x.globalAlpha=Math.min(1,q.t*1.6);x.font='bold '+q.b+'px '+YAZI;var X=Math.max(90,Math.min(W-190,q.x));x.lineWidth=5;x.strokeStyle='rgba(30,15,5,.8)';x.strokeText(q.m,X,q.y);x.fillStyle=q.b>28?'#ffe06a':'#fff';x.fillText(q.m,X,q.y);});x.globalAlpha=1;
  });
}});
})();
