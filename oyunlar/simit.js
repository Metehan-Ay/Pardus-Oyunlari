/* Simit Fırını: simide dokun, yapı al, gelir büyüsün. Oyun kapalıyken de üretir; hedef yaklaşık 30 günde Altın Simit.
   Ekonomi (E) ekrandan bağımsızdır. */
(function(){
var YAPI=['El','Çırak','Simit arabası','Taş fırın','Yel değirmeni','Buğday tarlası','Simit fabrikası','Kamyon filosu','Liman','Simit bankası','Laboratuvar','Uzay istasyonu','Zaman kapısı','Simit gezegeni'];
var FIYAT=[15,100,1100,12000,130000,1.4e6,2e7,3.3e8,5e9,7.5e10,1e12,1.4e13,1.7e14,2.1e15],URET=[.2,1,8,45,250,1400,7900,44000,250000,1.4e6,7.8e6,4.4e7,2.4e8,1.4e9],SON=8e15;
var ESIK=[5,25,50,100,150],EKAD=['Yeni takım','Usta eli','Büyük sipariş','Gece vardiyası','Efsane'];
var TIKAD=['Tahta merdane','Susam yağmuru','Pekmez kazanı','Demir merdane','Çift el','Altın merdane','Yıldız susamı','Sonsuz hamur'];
var GENAD=['Tavşan kanı çay','Beyaz peynir','Siyah zeytin','Sabah kuyruğu','Gazete haberi','Yeni şubeler','Dünya turu','Simit bayramı'];
var E={
  YAPI:YAPI,FIYAT:FIYAT,URET:URET,SON:SON,
  yeni:function(t){return{para:0,adet:O.dizi(14,0),yuk:{},son:t,bas:t,top:0,dok:0,altin:0,bitis:0};},
  bedel:function(s,i,n){var b=0;for(var k=0;k<(n||1);k++)b+=Math.ceil(FIYAT[i]*Math.pow(1.15,s.adet[i]+k));return b;},
  kat:function(s,i){var k=1;for(var e=0;e<5;e++)if(s.yuk['y'+i+'_'+e])k*=2;return k;},
  genel:function(s){var k=1;for(var i=0;i<8;i++)if(s.yuk['g'+i])k*=1.15;return k;},
  biri:function(s,i){return URET[i]*E.kat(s,i)*E.genel(s);},
  gelir:function(s){var g=0;for(var i=0;i<14;i++)if(s.adet[i])g+=s.adet[i]*E.biri(s,i);return g;},
  tik:function(s){var n=0;for(var i=0;i<8;i++)if(s.yuk['t'+i])n++;return Math.pow(2,Math.min(n,4))+E.gelir(s)*.02*n;},
  // Alınabilecek geliştirmeler, ucuzdan pahalıya
  yuks:function(s){
    var l=[],i,e;
    for(i=0;i<14;i++)for(e=0;e<5;e++)if(!s.yuk['y'+i+'_'+e]&&s.adet[i]>=ESIK[e])l.push({id:'y'+i+'_'+e,ad:EKAD[e],y:i,e:e,ac:YAPI[i]+' 2 kat üretir',f:Math.ceil(FIYAT[i]*Math.pow(1.15,ESIK[e])*5)});
    for(i=0;i<8;i++){
      if(!s.yuk['t'+i]&&s.adet[i+1]>0)l.push({id:'t'+i,ad:TIKAD[i],y:-1,e:i,ac:'Her dokunuş daha çok simit verir',f:FIYAT[i+1]*4});
      if(!s.yuk['g'+i]&&s.adet[i+5]>0)l.push({id:'g'+i,ad:GENAD[i],y:-2,e:i,ac:'Bütün üretim %15 artar',f:FIYAT[i+5]*6});
    }
    return l.sort(function(a,b){return a.f-b.f;});
  },
  al:function(s,i,n){var b=E.bedel(s,i,n);if(b>s.para)return false;s.para-=b;s.adet[i]+=n;return true;},
  alYuk:function(s,u){if(s.yuk[u.id]||u.f>s.para)return false;s.para-=u.f;s.yuk[u.id]=1;return true;},
  // Aradan geçen süreyi işler (kapalıyken de). Saat geri alındıysa yalnız saati düzeltir.
  ilerle:function(s,t){var k=t>s.son?E.gelir(s)*(t-s.son)/1000:0;s.son=t;s.para+=k;s.top+=k;return k;}
};
O.simitE=E;
var EK=['',' bin',' milyon',' milyar',' trilyon',' katrilyon',' kentilyon',' sekstilyon',' septilyon'];
function yz(n){if(n<1000)return(n<10&&n%1?n.toFixed(1):Math.floor(n)+'').replace('.',',');var k=Math.min(EK.length-1,Math.floor(Math.log(n)/Math.log(1000)+1e-9)),v=n/Math.pow(1000,k);return v.toFixed(v<10?2:v<100?1:0).replace('.',',')+EK[k];}
var HABER=['Mahalleli ilk simidi bekliyor.','Komşu, kokuyu alınca pencereyi açtı.','Martılar dükkânın önünde nöbette.','Çay demlendi, simit yolda.','Sabah kuyruğu köşeyi döndü.','Vapurda simit yemeyen kalmadı.','Uzmanlar uyardı: Susam dökülüyor.','Güvercinler toplu sipariş verdi.','Borsada simit günü yükselişle kapattı.','Bir müşteri on ikincisini istedi, doymadı.','Araştırma: Simidin ortası da lezzetli.','Belediye, meydana simit heykeli düşünüyor.','Peynirciler sevinçli, zeytinciler umutlu.','Kırıntılar için karıncalar vardiya kurdu.','Uzaydan çekilen fotoğrafta simit göründü.','Profesör: Evren simit biçiminde olabilir.','Dün pişen simit yarın teslim edildi.','Başka gezegenden ilk sipariş geldi.'];
O.ekle({id:'simit',ad:'Simit Fırını',tur:'hareket',zorYok:true,yenidenYok:true,renk:'#8a4d1f',nasil:'Simide dokun, dükkândan yapı al. Fırın sen yokken de çalışır. Hedef: Altın Simit.',
ikon:'<circle cx="50" cy="50" r="30" fill="none" stroke="#5f2b0c" stroke-width="27"/><circle cx="50" cy="50" r="30" fill="none" stroke="#c9772b" stroke-width="23"/><circle cx="49" cy="48" r="30" fill="none" stroke="#eaa851" stroke-width="10"/><g stroke="#7a3a12" stroke-width="3" opacity=".6"><path d="M50 8l7 24M79 20L68 43M92 50L68 57M80 80L57 68M50 92l-7-24M21 80l11-23M8 50l24-7M20 20l23 12"/></g><g fill="#fff0c8">'+O.dizi(26,function(i){var A=i*2.4,r=30+8*Math.sin(i*5),X=(50+Math.cos(A)*r).toFixed(1),Y=(50+Math.sin(A)*r).toFixed(1);return '<ellipse cx="'+X+'" cy="'+Y+'" rx="2.6" ry="1.5" transform="rotate('+i*50+' '+X+' '+Y+')"/>';}).join('')+'</g>',
basla:function(a){
  var s=null;try{s=JSON.parse(O.oku('simit'));}catch(e){}
  if(!gecerli(s))s=E.yeni(Date.now());
  function gecerli(y){return y&&Array.isArray(y.adet)&&y.adet.length===14&&y.yuk&&[y.para,y.son,y.bas,y.top,y.dok].concat(y.adet).every(function(v){return typeof v==='number'&&isFinite(v);});}
  function kaydet(){O.yaz('simit',JSON.stringify(s));}
  var gec=Date.now()-s.son,kaz=E.ilerle(s,Date.now());
  if(gec>3e5&&kaz>0)O.bilgi('Fırın çalışmaya devam etti','Sen yokken <b>'+yz(kaz)+'</b> simit pişti.','Harika');
  var W=1000,H=640,SX=215,SY=335,SR=142,bas=0,t=0,art=[],dus=[],alt=null,altS=50+O.rast(60),akin=0,kay=0,enKay=0,sy=0,haber=0,hT=0,surum=0,don=0,cok=1;
  function dokunus(){return E.tik(s)*(akin>0?7:1);}
  var x=a.tuval(W,H,function(X,Y){
    sy=Y;
    if(alt&&Math.hypot(X-alt.x,Y-alt.y)<62){
      a.patla(a.nokta(x,X,Y,70),'#ffd24a',34);a.halka(a.nokta(x,X,Y,80),'#ffe9a0',1.7);O.ses('kazan');s.altin++;
      if(Math.random()<.5&&E.gelir(s)>0){akin=30;art.push({x:X,y:Y,t:2,m:'Akın! 30 saniye 7 kat',b:30});}
      else{var k=Math.max(20,Math.min(s.para*.15+E.gelir(s)*60,E.gelir(s)*900));s.para+=k;s.top+=k;art.push({x:X,y:Y,t:2,m:'+'+yz(k),b:34});}
      alt=null;altS=80+O.rast(90);guncelle();return;}
    if(Math.hypot(X-SX,Y-SY)<SR+14){
      var g=dokunus();s.para+=g;s.top+=g;s.dok++;bas=1;O.nota(330+O.rast(60),.04);
      art.push({x:X+O.rast(30)-15,y:Y-12,t:1.1,m:'+'+yz(g),b:27});if(art.length>14)art.shift();
      for(var i=0;i<2&&dus.length<46;i++)dus.push({x:X,y:Y,u:O.rast(260)-130,v:-120-O.rast(160),d:O.rast(6),r:9,s:1});guncelle();}
  });
  x.sur=function(q,X,Y){if(q===1&&X>430){kay=Math.max(0,Math.min(enKay,kay+sy-Y));sy=Y;}};
  /* ---- Dükkân ---- */
  var p=a.panel();p.style.cssText='width:31vw;max-width:34rem;justify-content:flex-start;background:#3b2415;border-radius:.7rem;padding:.4rem;box-sizing:border-box';
  var ust=O.el('tuslar',p),yk=O.el('',p),bil=O.el('',p),li=O.el('',p),ky=O.el('',p),gun=[],sec=null,sonH='',kayit=false,silme=0;
  ust.style.gridTemplateColumns='1.5fr 1fr 1fr 1.2fr 1.3fr';yk.style.cssText='display:flex;width:100%;min-height:4.4rem';bil.style.cssText='width:100%';li.style.cssText='width:100%;flex:1 1 0;min-height:0;overflow:hidden;position:relative';ky.style.cssText='width:100%;flex:1 1 0;min-height:0;display:none';
  O.el('',ust,'Dükkân').style.cssText='font-size:1.7rem;font-weight:bold;align-self:center;padding-left:.4rem;color:#ffe3b0';
  var ck=[1,10,100].map(function(n){var e=O.el('tus',ust,'×'+n);O.dokun(e,function(){cok=n;kayit=false;kur();O.ses('tik');});return e;}),kb=O.el('tus',ust,'Kayıt');
  ck.concat(kb).forEach(function(e){e.style.cssText='min-height:3.2rem;font-size:1.3rem;margin:.15rem';});O.dokun(kb,function(){kayit=!kayit;kur();O.ses('tik');});
  function resim(fn,b){var c=document.createElement('canvas'),y=c.getContext('2d');c.width=c.height=112;y.setTransform(1.65,0,0,1.65,56,56);fn(y);c.style.cssText='width:'+b+'rem;height:'+b+'rem;flex:none;display:block';return c;}
  // Liste parmakla kayar; kaydırmadan bırakılan dokunuş satın alır
  var by=0,sc=0,kaydi=false,hed=null;
  O.surukle(li,function(q,X,Y){
    if(q===0){by=Y;sc=li.scrollTop;kaydi=false;hed=gun.filter(function(g){var r=g.e.getBoundingClientRect();return Y>=r.top&&Y<r.bottom;})[0];if(hed)hed.e.style.transform='scale(.97)';}
    else if(q===1){if(Math.abs(Y-by)>14)kaydi=true;if(kaydi){li.scrollTop=sc+by-Y;if(hed)hed.e.style.transform='';}}
    else{if(hed){hed.e.style.transform='';if(!kaydi&&hed.al)hed.al();}hed=null;}
  });
  function acik(){var n=1;for(var i=1;i<14;i++)if(s.adet[i]||s.adet[i-1]||s.top>=FIYAT[i])n=i+1;return n;}
  function satir(ic,r,al){
    var e=O.el('',li);e.style.cssText='display:flex;align-items:center;background:linear-gradient(#e9cf9f,#cfa86c);color:#3b2010;border-radius:.45rem;margin:.2rem .15rem;padding:.1rem .7rem .1rem .3rem;height:4.5rem;box-sizing:border-box;box-shadow:inset 0 -.2rem 0 rgba(90,50,15,.35),inset 0 .1rem 0 rgba(255,255,255,.5)';
    e.appendChild(r);var o=O.el('',e,'<b style="font-size:1.5rem">'+ic+'</b><br><b class="f" style="font-size:1.2rem"></b>'),n=O.el('',e);o.style.cssText='flex:1 1 0;line-height:1.2;padding-left:.5rem;text-align:left;white-space:nowrap';n.style.cssText='font-size:2.5rem;font-weight:bold;color:rgba(80,40,10,.5)';
    var g={e:e,f:o.querySelector('.f'),n:n,al:al};gun.push(g);return g;
  }
  function renk(g,olur){g.f.style.color=olur?'#1f6b2c':'#a32a1c';g.e.style.opacity=olur?1:.72;}
  function kur(){
    ck.forEach(function(e,i){e.className='tus'+(!kayit&&cok===[1,10,100][i]?' secili':'');});kb.className='tus'+(kayit?' secili':'');
    li.style.display=yk.style.display=bil.style.display=ky.style.display='none';
    if(kayit){ky.style.display='';kayitCiz();return;}
    li.style.display=bil.style.display='';yk.style.display='flex';var st=li.scrollTop;li.innerHTML='';gun=[];var n=acik();
    for(var i=0;i<n;i++)(function(i){
      var g=satir(YAPI[i],resim(function(y){O.simitYapi(y,i);},4.1),function(){
        if(E.al(s,i,cok)){O.nota(420+i*35,.08);a.patla(g.e,'#ffd24a',12);a.ucan(g.n,'+'+cok,'#fff',.8);surum++;kaydet();if(acik()!==n)kur();guncelle();}else O.ses('kotu');});
      g.y=function(){var b=E.bedel(s,i,cok);g.f.textContent=yz(b)+' simit';g.n.textContent=s.adet[i]||'';renk(g,b<=s.para);};
    })(i);
    if(n<14){var q=satir('? ? ?',resim(function(y){y.fillStyle='rgba(60,30,10,.45)';y.beginPath();y.arc(0,0,25,0,7);y.fill();y.fillStyle='#f2d9a8';y.font='bold 34px sans-serif';y.textAlign='center';y.fillText('?',0,12);},4.1));q.y=function(){q.f.textContent=yz(FIYAT[n])+' simit';renk(q,false);q.e.style.opacity=.5;};}
    else if(s.adet[13]){var z=satir('Altın Simit',resim(function(y){O.simitBuyuk(y,27,true);},4.1),function(){
        if(s.bitis)return;if(s.para<SON){O.ses('kotu');return;}s.para-=SON;s.bitis=Date.now();kaydet();kur();O.ses('kazan');a.kutla();
        O.bilgi('Altın Simit pişti!','Küçük bir tezgâhtan başlayıp '+Math.max(1,Math.round((s.bitis-s.bas)/864e5))+' günde efsane oldun.<br>'+yz(s.top)+' simit, '+yz(s.dok)+' dokunuş. Fırın çalışmaya devam ediyor.','Tamam');});
      z.y=function(){z.f.textContent=s.bitis?'Vitrinde parlıyor':yz(SON)+' simit';renk(z,s.bitis||s.para>=SON);z.e.style.background='linear-gradient(#ffe98a,#e0a52a)';};}
    li.scrollTop=st;sonH='';guncelle();
  }
  function yukCiz(l){
    yk.innerHTML='';bil.innerHTML='';if(sec&&!l.some(function(u){return u.id===sec;}))sec=null;
    if(!l.length)O.el('not',yk,'Yapı aldıkça geliştirmeler burada açılır.').style.cssText='margin:auto;font-size:1.15rem;color:#c9a77a';
    l.slice(0,6).forEach(function(u){
      var e=O.el('',yk);e.style.cssText='flex:0 1 16.6%;display:flex;align-items:center;justify-content:center;background:#e9cf9f;border-radius:.45rem;margin:.15rem;border:.2rem solid '+(sec===u.id?'#ffb41f':'#7a4a22')+';box-sizing:border-box;min-width:0;opacity:'+(u.f<=s.para?1:.55);
      e.appendChild(resim(function(y){O.simitYuk(y,u);},3.8));O.dokun(e,function(){if(sec===u.id)yukAl(u,e);else{sec=u.id;O.ses('tik');sonH='';guncelle();}});});
    var u=l.filter(function(u){return u.id===sec;})[0];if(!u)return;
    var k=O.el('',bil),y=O.el('',k,'<b style="font-size:1.35rem">'+u.ad+'</b><br>'+u.ac),b=O.el('',k,'<b>Al</b><br>'+yz(u.f));k.style.cssText='display:flex;align-items:center;background:#fff3d6;color:#3b2010;border-radius:.45rem;margin:.15rem;padding:.35rem .4rem .35rem .8rem;font-size:1.12rem;line-height:1.25;text-align:left';y.style.cssText='flex:1 1 0';
    b.style.cssText='background:'+(u.f<=s.para?'#3fbf7f':'#b9a58a')+';border-radius:.4rem;padding:.4rem .9rem;text-align:center;min-width:7rem;font-size:1.15rem';O.dokun(b,function(){yukAl(u,b);});
  }
  function yukAl(u,e){if(E.alYuk(s,u)){O.ses('iyi');a.patla(e,'#ffd24a',26);a.halka(e,'#ffd24a',1.4);a.ucan(e,u.ad,'#ffe9a0',.6);sec=null;surum++;kaydet();guncelle();}else O.ses('kotu');}
  function kayitCiz(){
    ky.innerHTML='';var N=O.el('not',ky,'<b style="font-size:1.8rem;color:#f2f5f7">'+(Math.floor((Date.now()-s.bas)/864e5)+1)+'. gün</b><br>Toplam '+yz(s.top)+' simit<br>'+yz(s.dok)+' dokunuş, '+s.altin+' altın simit<br><br>Kayıt bu tahtada kendiliğinden tutulur. Başka tahtada sürdürmek için yedeği USB\'ye kaydet.');N.style.cssText+=';margin:1rem .5rem;font-size:1.25rem;color:#e0c49a';
    var b1=O.el('tus',ky,'Yedeği kaydet'),b2=O.el('tus',ky,'Yedekten yükle'),b3=O.el('tus',ky,'Baştan başla'),m=document.createElement('input');[b1,b2,b3].forEach(function(e){e.style.fontSize='1.5rem';});b3.style.background='#7a2a22';m.type='file';m.accept='.json';m.style.display='none';ky.appendChild(m);
    // Dosya pencereleri tarayıcıda 'click' ister
    b1.addEventListener('click',function(){E.ilerle(s,Date.now());var l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));l.download='simit-yedek.json';document.body.appendChild(l);l.click();l.remove();b1.textContent='Kaydedildi';});
    b2.addEventListener('click',function(){m.click();});
    m.addEventListener('change',function(){var f=m.files[0];if(!f)return;var o=new FileReader();o.onload=function(){var y=null;try{y=JSON.parse(o.result);}catch(e){}if(gecerli(y)){s=y;E.ilerle(s,Date.now());kaydet();surum++;kayit=false;kur();}else b2.textContent='Bu dosya simit yedeği değil';};o.readAsText(f);});
    O.dokun(b3,function(){if(Date.now()-silme<4000){s=E.yeni(Date.now());kaydet();silme=0;surum++;kay=0;kayit=false;kur();}else{silme=Date.now();b3.textContent='Silmek için bir daha dokun';a.sure(function(){b3.textContent='Baştan başla';},4000);}});
  }
  function guncelle(){
    if(kayit)return;gun.forEach(function(g){g.y();});
    var l=E.yuks(s),h=l.slice(0,6).map(function(u){return u.id+(u.f<=s.para);}).join()+sec;if(h!==sonH){sonH=h;yukCiz(l);}
  }
  kur();var say=0,ac=acik();
  a.tekrar(function(){if(ac!==acik()){ac=acik();if(!kayit)kur();}guncelle();if(++say%20===0)kaydet();},250);
  function sakla(){E.ilerle(s,Date.now());kaydet();}
  var cik=a.kapat;a.kapat=function(){sakla();cik();window.removeEventListener('pagehide',sakla);};window.addEventListener('pagehide',sakla);
  /* ---- Sahne ---- */
  var ZM=['','#f0d9b0','#c8d8c0','#5b3325','#a9d4ea','#f3dc98','#6d7f90','#8c9aa6','#5aa9d0','#d9cfb8','#cfe6ea','#101a3a','#2a1650','#1a0f2e'],YR=['','#b98a52','#9aa39a','#3a1e15','#6fae58','#c99a3a','#4a5561','#4a5058','#2a6f9c','#a89a78','#8fb0ba','#0a1026','#1a0c38','#0e0820'],YAZI='Ubuntu,"DejaVu Sans",sans-serif';
  a.kare(function(d){
    t+=d;don+=d*.1;bas=Math.max(0,bas-d*7);var k=E.ilerle(s,Date.now());if(akin>0){akin-=d;s.para+=k*6;s.top+=k*6;}
    art=art.filter(function(q){q.t-=d;q.y-=62*d;return q.t>0;});
    var g=E.gelir(s);if(g>0&&dus.length<26&&Math.random()<d*Math.min(9,1.2+Math.log(g+1)*.45))dus.push({x:O.rast(430),y:-30,u:0,v:90+O.rast(70),d:O.rast(6),r:13+O.rast(7)});
    dus=dus.filter(function(q){if(q.s)q.v+=620*d;q.x+=q.u*d;q.y+=q.v*d;q.d+=d*(q.s?6:1.1);return q.y<H+40;});
    if(alt){alt.t-=d;if(alt.t<=0){alt=null;altS=70+O.rast(90);}}else if((altS-=d)<=0&&s.top>50)alt={x:80+O.rast(780),y:110+O.rast(420),t:13};
    if((hT-=d)<=0){hT=11;var son=0;s.adet.forEach(function(n,i){if(n)son=i;});haber=s.top<15?0:1+O.rast(Math.min(HABER.length-1,5+son));}
  },function(){
    var i,q;
    O.sabit(x,'zemin',function(x){
      var g=x.createRadialGradient(SX,SY,30,SX,SY,420);g.addColorStop(0,'#4aa3c9');g.addColorStop(1,'#173f5c');x.fillStyle=g;x.fillRect(0,0,430,H);x.fillStyle='#24150c';x.fillRect(430,0,W-430,H);
      x.fillStyle='#4a2d19';for(var i=0;i<8;i++)x.fillRect(440,i*82,W-440,80);x.fillStyle='rgba(0,0,0,.14)';for(i=0;i<60;i++)x.fillRect(440+i*97%540,i*53%H,60+i%4*30,2);});
    x.save();x.beginPath();x.rect(0,0,430,H);x.clip();
    x.fillStyle=akin>0?'rgba(255,210,74,.26)':'rgba(255,255,255,.07)';for(i=0;i<10;i++){var A=don*(akin>0?3:1)+i*.6283;x.beginPath();x.moveTo(SX,SY);x.lineTo(SX+Math.cos(A)*620,SY+Math.sin(A)*620);x.lineTo(SX+Math.cos(A+.26)*620,SY+Math.sin(A+.26)*620);x.fill();}
    dus.forEach(function(q){x.save();x.translate(q.x,q.y);x.rotate(q.d);x.globalAlpha=q.s?.95:.5;x.scale(q.r/20,q.r/20);O.damga(x,'mini',46,46,function(x){O.simitBuyuk(x,20);});x.restore();});x.globalAlpha=1;
    // çay: geliştirmeler arttıkça yükselir
    var yn=0;for(q in s.yuk)yn++;var cy=H-28-Math.min(150,yn*3);[['rgba(150,40,14,.55)',9,0],['rgba(188,62,24,.8)',0,2]].forEach(function(q){x.fillStyle=q[0];x.beginPath();x.moveTo(0,H);for(var i=0;i<=430;i+=21.5)x.lineTo(i,cy-q[1]+Math.sin(i/58+t*1.3+q[2])*6);x.lineTo(430,H);x.fill();});
    // eller simidin çevresinde döner, sırayla dokunur
    var en=Math.min(48,s.adet[0]);for(i=0;i<en;i++){var hk=Math.floor(i/24),B=t*.12*(hk?-1:1)+i%24*.2618,v=Math.max(0,Math.sin(t*2.2-i*.55)-.8)*45;x.save();x.translate(SX+Math.cos(B)*(SR+34+hk*30-v),SY+Math.sin(B)*(SR+34+hk*30-v));x.rotate(B-1.5708);x.scale(.46,.46);O.damga(x,'el',68,68,function(x){O.simitYapi(x,0);});x.restore();}
    var o=1-bas*.06+(bas?0:Math.sin(t*1.8)*.008);x.save();x.translate(SX,SY);x.scale(o,o);O.damga(x,'simit',SR*2.3,SR*2.3,function(x){O.simitBuyuk(x,SR,false);});x.restore();
    x.fillStyle='rgba(12,8,5,.62)';x.fillRect(0,14,430,96);x.textAlign='center';x.fillStyle='#fff';x.font='bold 42px '+YAZI;x.fillText(yz(s.para)+(s.para>=1e6?'':' simit'),SX,60);x.font='21px '+YAZI;x.fillStyle=akin>0?'#ffd24a':'#e0d3c0';x.fillText('saniyede '+yz(E.gelir(s)*(akin>0?7:1))+(akin>0?'  (akın '+Math.ceil(akin)+' sn)':''),SX,94);x.restore();
    // yapı sahneleri
    var sh=[];for(i=1;i<14;i++)if(s.adet[i])sh.push(i);enKay=Math.max(0,sh.length*98+44-H);kay=Math.min(kay,enKay);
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
    x.fillStyle='#1d1009';x.fillRect(439,0,W-439,38);x.fillStyle='#f0dcb8';x.font='italic 19px '+YAZI;x.textAlign='center';x.globalAlpha=Math.max(0,Math.min(1,hT,(11-hT)*2+.1));x.fillText(HABER[haber],718,26);x.globalAlpha=1;
    if(alt){x.save();x.translate(alt.x,alt.y);x.globalAlpha=Math.max(0,Math.min(1,alt.t,(13-alt.t)*2+.05));var G=x.createRadialGradient(0,0,20,0,0,84);G.addColorStop(0,'rgba(255,235,140,.75)');G.addColorStop(1,'rgba(255,220,90,0)');x.fillStyle=G;x.fillRect(-84,-84,168,168);x.rotate(Math.sin(t*2)*.2);var z=1+Math.sin(t*4)*.05;x.scale(z,z);O.damga(x,'altin',104,104,function(x){O.simitBuyuk(x,45,true);});x.restore();}
    x.textAlign='center';x.lineJoin='round';art.forEach(function(q){x.globalAlpha=Math.min(1,q.t*1.6);x.font='bold '+q.b+'px '+YAZI;var X=Math.max(90,Math.min(W-190,q.x));x.lineWidth=5;x.strokeStyle='rgba(30,15,5,.8)';x.strokeText(q.m,X,q.y);x.fillStyle=q.b>28?'#ffe06a':'#fff';x.fillText(q.m,X,q.y);});x.globalAlpha=1;
  });
}});
})();
