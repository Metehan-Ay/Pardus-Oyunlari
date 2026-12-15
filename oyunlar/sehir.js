/* Şehrini Büyüt: boştayken de ilerleyen, yaklaşık 30 günde roket fırlatmayla biten oyun.
   Ekonomi (E) ekrandan bağımsızdır; süreler gerçek saatle işler. */
(function(){
var YAPI=['Çiftlik','Değirmen','Çarşı','Atölye','Maden','Fabrika','Liman','Santral','Teknopark','Uzay Üssü'];
var PROJE=['Sulama kanalı','Tohum deposu','Taş köprü','Su değirmeni','Kervan yolu','Pazar meydanı','Lonca birliği','Hamam','Şehir surları','Dökümhane','Okul','Matbaa','Demir yolu','Buhar gücü','Hastane','Elektrik şebekesi','Telgraf hattı','Baraj','Konteyner limanı','Üniversite','Havalimanı','Nükleer santral','Metro','Güneş tarlası','Yapay zekâ merkezi','Çip fabrikası','Uydu fırlatma','Roket motoru','Yörünge istasyonu','Ay roketi'];
var SAAT=[0.02,0.04,0.1,0.18,0.39,0.57,1.5,1.5,2,3.5,4.5,6,6.5,8,9,10,11.5,12.5,14,14.5,16,17,18.5,19.5,20.5,22.5,24,25,26.5,27.5];
var BEDEL=/*BEDEL*/[3.0e1,9.0e1,2.9e3,7.3e5,4.9e7,1.5e8,7.9e8,1.1e10,5.3e10,1.5e11,1.3e12,6.1e12,1.2e13,1.9e14,4.3e14,7.7e14,9.9e15,2.1e16,3.9e16,5.3e17,1.8e18,3.2e18,2.4e19,7.4e19,1.3e20,1.6e21,2.8e21,4.7e21,7.7e21,1.5e22]/*SON*/;
var CAG=['Köy','Kasaba','Pazar Kenti','Surlu Şehir','Sanayi Kenti','Elektrik Çağı','Liman Metropolü','Megakent','Teknoloji Çağı','Uzay Çağı'];
var E={
  SAAT:SAAT,YAPI:YAPI,BEDEL:BEDEL,
  yeni:function(t){return{para:20,adet:O.dizi(10,0),pr:0,bit:0,son:t,bas:t,top:0,dok:0,bitis:0};},
  bedel:function(i,n){return 15*Math.pow(13,i)*Math.pow(1.14,n);},
  kat:function(n){return Math.pow(2,(n>=10?1:0)+(n>=25?1:0)+Math.floor(n/50));},
  carpan:function(s){return Math.pow(1.6,s.pr);},
  biri:function(s,i){return .6*Math.pow(8.6,i)*E.kat(s.adet[i])*E.carpan(s);},
  gelir:function(s){var g=0;for(var i=0;i<10;i++)g+=s.adet[i]*E.biri(s,i);return g;},
  acik:function(s){return Math.min(10,1+Math.floor(s.pr/3)+(s.pr>0?1:0));},
  adetMax:function(s,i){return Math.max(0,Math.floor(Math.log(s.para*.14/E.bedel(i,s.adet[i])+1)/Math.log(1.14)+1e-9));},
  toplu:function(s,i,n){return E.bedel(i,s.adet[i])*(Math.pow(1.14,n)-1)/.14;},
  al:function(s,i,n){var b=E.toplu(s,i,n);if(!n||b>s.para*(1+1e-9))return false;s.para=Math.max(0,s.para-b);s.adet[i]+=n;return true;},
  basla:function(s,t){if(s.bit||s.pr>=30||s.para<BEDEL[s.pr])return false;s.para-=BEDEL[s.pr];s.bit=t+SAAT[s.pr]*36e5;return true;},
  // Aradan geçen süreyi işler; arada biten proje geliri o andan itibaren artırır
  ilerle:function(s,t){
    var kaz=0,bitti=[];if(t<s.son){if(s.bit)s.bit-=s.son-t;s.son=t;return{kaz:0,bitti:bitti};} // saat geri alınmış
    while(s.son<t){var u=s.bit&&s.bit<t?Math.max(s.bit,s.son):t,k=E.gelir(s)*(u-s.son)/1000;kaz+=k;s.son=u;if(s.bit&&u>=s.bit){s.bit=0;bitti.push(s.pr);s.pr++;if(s.pr===30&&!s.bitis)s.bitis=u;}else if(u===t)break;}
    s.para+=kaz;s.top+=kaz;return{kaz:kaz,bitti:bitti};
  }
};
O.sehirE=E;
var EK=['',' bin',' milyon',' milyar',' trilyon',' katrilyon',' kentilyon',' sekstilyon',' septilyon',' oktilyon',' nonilyon',' desilyon'];
function yz(n){if(n<1000)return(n<10&&n%1?n.toFixed(1):Math.floor(n)+'').replace('.',',');var k=Math.min(EK.length-1,Math.floor(Math.log(n)/Math.log(1000)+1e-9)),v=n/Math.pow(1000,k);return v.toFixed(v<10?2:v<100?1:0).replace('.',',')+EK[k];}
function zaman(ms){var d=Math.ceil(ms/6e4),s=Math.floor(d/60);return s>=24?Math.floor(s/24)+' gün '+s%24+' sa':s?s+' sa '+d%60+' dk':ms<6e4?Math.ceil(ms/1000)+' sn':d+' dk';}
O.ekle({id:'sehir',ad:'Şehrini Büyüt',tur:'hareket',zorYok:true,yenidenYok:true,renk:'#2d6f7a',nasil:'Yapı kur, proje başlat. Oyun kapalıyken de şehir kazanır. Hedef: Ay roketini fırlatmak.',
ikon:'<path d="M0 88h100v12H0z" fill="#3a5a3a"/><path d="M8 52h18v36H8zM66 44h20v44H66z" fill="#16303f"/><path d="M28 34h18v54H28z" fill="#dfe7ee"/><path d="M12 58h4v5h-4zM19 58h4v5h-4zM12 68h4v5h-4zM70 50h4v5h-4zM78 50h4v5h-4zM70 60h4v5h-4zM78 70h4v5h-4z" fill="#ffd24a"/><path d="M32 40h4v5h-4zM39 40h4v5h-4zM32 50h4v5h-4zM39 60h4v5h-4z" fill="#3d9be0"/><path d="M56 8c9 10 10 26 7 46H49c-3-20-2-36 7-46z" fill="#f2f5f7"/><circle cx="56" cy="28" r="4.500" fill="#3d9be0"/><path d="M49 42l-8 14 9-3zM63 42l8 14-9-3z" fill="#e8503f"/><path d="M50 56h12l-6 22z" fill="#ffb41f"/>',
basla:function(a){
  var s=null;try{s=JSON.parse(O.oku('sehir'));}catch(e){}
  if(!s||!s.adet||s.adet.length!==10)s=E.yeni(Date.now());
  var r=E.ilerle(s,Date.now()),cok=1,sekme='yapi',not='',notT=0,kervan=null,kSure=40+O.rast(40),art=[],kutla=0,silme=0,t=0;
  function kaydet(){O.yaz('sehir',JSON.stringify(s));}
  function bildir(m){not=m;notT=5;}
  if(r.kaz>0&&r.kaz>E.gelir(s)*60)bildir('Sen yokken '+yz(r.kaz)+' altın kazandın');if(r.bitti.length)bildir(PROJE[r.bitti[r.bitti.length-1]]+' tamamlandı');
  var W=1000,H=640,x=a.tuval(W,H,function(X,Y){
    if(kervan&&Math.hypot(X-kervan.x,Y-kervan.y)<90){var k=E.gelir(s)*180+10;s.para+=k;s.top+=k;art.push({x:X,y:Y,t:1.5,m:'+'+yz(k)});a.patla(a.nokta(x,X,Y,70),'#ffd24a',26);a.halka(a.nokta(x,X,Y,70),'#ffd24a',1.5);kervan=null;kSure=90+O.rast(90);O.ses('iyi');return;}
    var g=Math.max(1,E.gelir(s)*.8);s.para+=g;s.top+=g;s.dok++;a.patla(a.nokta(x,X,Y,30),'#ffd24a',4);art.push({x:X,y:Y,t:.8,m:'+'+yz(g)});if(art.length>12)art.shift();O.nota(700,.04);
  });
  var p=a.panel();p.style.cssText='width:36vw;max-width:37rem;justify-content:flex-start';
  var st=O.el('tuslar',p),ic=O.el('',p);ic.style.cssText='width:100%;flex:1 1 0;min-height:0';st.style.gridTemplateColumns='1fr 1fr 1fr';
  var sk=[['yapi','Yapılar'],['proje','Projeler'],['kayit','Kayıt']].map(function(q){var e=O.el('tus',st,q[1]);e.style.cssText='min-height:3.5rem;font-size:1.35rem';O.dokun(e,function(){sekme=q[0];O.ses('tik');kur();});return{e:e,k:q[0]};});
  var gun=[];
  function satir(sol,sag,fn){var e=O.el('',ic);e.style.cssText='display:flex;align-items:center;justify-content:space-between;background:#1d2b38;border-radius:.6rem;margin:.22rem;padding:.2rem .3rem .2rem .9rem;min-height:3.15rem;line-height:1.15';var l=O.el('',e,sol),d=O.el('',e,sag);d.style.cssText='background:#3fbf7f;color:#0a1016;font-weight:bold;border-radius:.45rem;padding:.35rem .6rem;min-width:10.5rem;min-height:2.75rem;text-align:center;font-size:1.1rem;display:flex;flex-direction:column;justify-content:center';l.style.fontSize='1.2rem';if(fn)O.dokun(e,fn);return{l:l,d:d,e:e};}
  function kur(){
    ic.innerHTML='';gun=[];sk.forEach(function(q){q.e.className='tus'+(q.k===sekme?' secili':'');});
    if(sekme==='yapi'){
      var c=O.el('tuslar',ic);c.style.gridTemplateColumns='1fr 1fr 1fr';[[1,'1 al'],[10,'10 al'],[0,'En çok']].forEach(function(q){var e=O.el('tus'+(cok===q[0]?' secili':''),c,q[1]);e.style.cssText='min-height:2.9rem;font-size:1.15rem';O.dokun(e,function(){cok=q[0];kur();});});
      var ac=E.acik(s);for(var i=0;i<ac;i++)(function(i){
        var q=satir('','',function(){var n=cok||Math.max(1,E.adetMax(s,i));if(E.al(s,i,n)){a.patla(q.d,'#3fbf7f',12);a.ucan(q.d,'+'+n,'#fff',.8);if(E.kat(s.adet[i])>E.kat(s.adet[i]-n)){a.ucan(q.l,YAPI[i]+' geliri katlandı!','#ffd24a',.6);a.patla(q.l,'#ffd24a',24);O.ses('iyi');}O.nota(400+i*40,.08);kaydet();guncelle();}else O.ses('kotu');});
        gun.push(function(){var n=cok||Math.max(1,E.adetMax(s,i)),b=E.toplu(s,i,n),h=[10,25,50].filter(function(m){return m>s.adet[i];})[0]||(Math.floor(s.adet[i]/50)+1)*50;
          q.l.innerHTML='<b>'+YAPI[i]+'</b> <b style="color:#ffb41f">'+s.adet[i]+'</b><br><span style="font-size:.92rem;color:#93a7b8">'+yz(s.adet[i]*E.biri(s,i))+'/sn, '+h+' olunca ×2</span>';q.d.innerHTML='<span>+'+n+'</span><span style="font-size:.92rem">'+yz(b)+'</span>';q.d.style.background=b<=s.para?'#3fbf7f':'#3a5166';q.d.style.color=b<=s.para?'#0a1016':'#93a7b8';});
      })(i);
      if(ac<10){var k=O.el('not',ic,'Sıradaki yapı: '+YAPI[ac]+'. Projeler ilerledikçe açılır.');k.style.cssText='margin:.2rem 0 0;font-size:1rem;line-height:1.1';}
    }else if(sekme==='proje'){
      var P=O.el('',ic);P.style.cssText='background:#1d2b38;border-radius:.8rem;margin:.25rem;padding:1.2rem;text-align:center';
      var bas=O.el('tus',ic,'');bas.style.cssText='width:auto;min-height:5.5rem;background:#3fbf7f;color:#0a1016';O.dokun(bas,function(){if(E.basla(s,Date.now())){a.patla(bas,'#ffb41f',26);O.ses('iyi');kaydet();guncelle();}else O.ses('kotu');});
      var L=O.el('not',ic,'');L.style.cssText+=';text-align:left;margin:1rem .6rem;font-size:1.15rem;line-height:1.6';var once=-1;
      gun.push(function(){
        if(s.pr>=30){P.innerHTML='<b style="font-size:2rem">Ay roketi fırlatıldı!</b><br>Şehrin '+Math.max(1,Math.round((s.bitis-s.bas)/864e5))+' günde uzaya ulaştı.';bas.style.display='none';return;}
        var kal=s.bit-Date.now(),yu=s.bit?Math.max(0,Math.min(100,100-kal/SAAT[s.pr]/36e3)):0;
        P.innerHTML='<span style="color:#93a7b8">Proje '+(s.pr+1)+' / 30</span><br><b style="font-size:2.1rem">'+PROJE[s.pr]+'</b><br>Süre: '+zaman(SAAT[s.pr]*36e5)+'. Bitince bütün gelir ×1,6.<div style="height:1.5rem;background:#0a1016;border-radius:.7rem;margin-top:1rem;overflow:hidden"><div style="height:100%;width:'+yu+'%;background:#ffb41f"></div></div>'+(s.bit?'<b style="color:#ffb41f">Kalan: '+zaman(kal)+'</b>':'');
        bas.innerHTML=s.bit?'Yapılıyor':'Başlat<small>'+yz(BEDEL[s.pr])+' altın</small>';var o=!s.bit&&s.para>=BEDEL[s.pr];bas.style.background=o?'#3fbf7f':'#3a5166';bas.style.color=o?'#0a1016':'#93a7b8';
        if(once!==s.pr){once=s.pr;L.innerHTML='<b style="color:#f2f5f7">Sırada</b><br>'+PROJE.slice(s.pr+1,s.pr+7).map(function(n,i){return n+' <span style="float:right">'+zaman(SAAT[s.pr+1+i]*36e5)+'</span>';}).join('<br>');}
      });
    }else{
      var N=O.el('not',ic,'');N.style.cssText+=';margin:1rem .5rem;font-size:1.2rem';
      gun.push(function(){N.innerHTML='<b style="font-size:2rem;color:#f2f5f7">'+(Math.floor((Date.now()-s.bas)/864e5)+1)+'. gün</b><br>Toplam kazanç: '+yz(s.top)+'<br><br>Oyun bu tahtada kendiliğinden kaydedilir. Başka tahtada sürdürmek için yedeği USB\'ye kaydet.';});
      var b1=O.el('tus',ic,'Yedeği kaydet'),b2=O.el('tus',ic,'Yedekten yükle'),b3=O.el('tus',ic,'Baştan başla'),m=document.createElement('input');[b1,b2,b3].forEach(function(e){e.style.fontSize='1.5rem';});b3.style.background='#5a2a26';
      m.type='file';m.accept='.json';m.style.display='none';ic.appendChild(m);
      // Dosya pencereleri tarayıcıda 'click' ister
      b1.addEventListener('click',function(){E.ilerle(s,Date.now());var l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));l.download='sehir-yedek.json';document.body.appendChild(l);l.click();l.remove();bildir('Yedek kaydedildi');});
      b2.addEventListener('click',function(){m.click();});
      m.addEventListener('change',function(){var f=m.files[0];if(!f)return;var o=new FileReader();o.onload=function(){try{var y=JSON.parse(o.result);if(!Array.isArray(y.adet)||y.adet.length!==10||![y.para,y.pr,y.bit,y.son,y.bas,y.top].concat(y.adet).every(isFinite))throw 0;s=y;E.ilerle(s,Date.now());kaydet();kur();bildir('Yedek yüklendi');}catch(e){bildir('Bu dosya bir şehir yedeği değil');}};o.readAsText(f);});
      O.dokun(b3,function(){if(Date.now()-silme<4000){s=E.yeni(Date.now());kaydet();sekme='yapi';silme=0;kur();}else{silme=Date.now();b3.textContent='Silmek için bir daha dokun';a.sure(function(){b3.textContent='Baştan başla';},4000);}});
    }
    guncelle();
  }
  function guncelle(){gun.forEach(function(f){f();});a.durum(yz(s.para)+' altın &nbsp; <span style="font-size:1.2rem;color:#93a7b8">+'+yz(E.gelir(s))+'/sn</span>');}
  kur();
  var ek=E.acik(s),say=0;
  a.tekrar(function(){
    var q=E.ilerle(s,Date.now());if(q.bitti.length){bildir(PROJE[q.bitti[q.bitti.length-1]]+' tamamlandı');O.ses('kazan');for(var pz=0;pz<6;pz++)a.patla(a.nokta(x,120+pz*150,180+O.rast(160),70),O.sec(['#ffd24a','#e8503f','#3d9be0','#3fbf7f']),14,pz*170);if(s.pr>=30){kutla=9;a.sure(function(){a.kutla();},5000);}}
    if(E.acik(s)!==ek){ek=E.acik(s);if(sekme==='yapi')kur();}
    guncelle();if(++say%20===0)kaydet();
    if(!kervan&&(kSure-=.25)<=0)kervan={x:-80,y:H-64};
  },250);
  var cik=a.kapat;a.kapat=function(){E.ilerle(s,Date.now());kaydet();cik();window.removeEventListener('pagehide',kaydet);};window.addEventListener('pagehide',kaydet);
  O.sehirCiz(a,x,W,H,function(d){
    t+=d;notT-=d;if(kutla>0)kutla-=d;art=art.filter(function(q){q.t-=d;q.y-=50*d;return q.t>0;});if(kervan){kervan.x+=62*d;if(kervan.x>W+90){kervan=null;kSure=60+O.rast(60);}}
    return{s:s,t:t,art:art,kervan:kervan,kutla:kutla,not:notT>0?not:'',cag:CAG[Math.min(9,Math.floor(s.pr/3))],bas:PROJE};
  });
}});
})();
