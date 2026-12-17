/* Kule Savunma: bölüm haritası, kule kurma, büyüler, geliştirmeler. Kurallar savunma-cekirdek.js, çizimler savunma-cizim.js içinde. */
(function(){
var V=O.sav,C=O.savCiz,K=V.K,D=V.D,B=V.B,M=Math,W=V.KW*B,H=V.KH*B,acik=null,kapandi=0,YAZI='Ubuntu,"DejaVu Sans",sans-serif';
var BS=['<circle cx="62" cy="62" r="24" fill="#5b3a2a" stroke="#1d232b" stroke-width="4"/><path d="M46 46L14 10l14 34L8 30l30 34" fill="#ff8a3c" stroke="#1d232b" stroke-width="3"/><circle cx="54" cy="56" r="6" fill="#ffb41f"/><circle cx="70" cy="68" r="7" fill="#ffb41f"/>','<g stroke="#bff2ff" stroke-width="7" stroke-linecap="round"><path d="M50 10v80M15 30l70 40M85 30L15 70"/><path d="M38 16l12 12 12-12M38 84l12-12 12 12M14 44l17-4-5-17M86 56l-17 4 5 17M86 44l-17-4 5-17M14 56l17 4-5 17" stroke-width="5" fill="none"/></g>','<path d="M56 6L22 56h22l-8 38 42-54H54z" fill="#ffd24a" stroke="#1d232b" stroke-width="4" stroke-linejoin="round"/>'];
var PARA='<svg class="pr" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#b8760f"/><circle cx="50" cy="46" r="42" fill="#ffc83a"/><circle cx="50" cy="46" r="30" fill="none" stroke="#d8901a" stroke-width="7"/><ellipse cx="36" cy="26" rx="12" ry="7" fill="#fff" opacity=".7" transform="rotate(-30 36 26)"/></svg>';
var SIM={guc:'<path d="M62 6l32 0 0 32-46 40-18-18z" fill="#e8edf2" stroke="#1d232b" stroke-width="5" stroke-linejoin="round"/><path d="M18 50l34 34-10 8-10-12-18 16-10-10 16-18-12-10z" fill="#ffb41f" stroke="#1d232b" stroke-width="5" stroke-linejoin="round"/>',hiz:'<path d="M8 22l30 28L8 78zM36 22l30 28-30 28zM64 22l30 28-30 28z" fill="#7fd0ff" stroke="#1d232b" stroke-width="5" stroke-linejoin="round"/>',menzil:'<circle cx="50" cy="50" r="42" fill="none" stroke="#8fe08a" stroke-width="9" stroke-dasharray="20 12"/><circle cx="50" cy="50" r="13" fill="#8fe08a" stroke="#1d232b" stroke-width="4"/>',yuk:'<path d="M50 8L92 52H68v38H32V52H8z" fill="currentColor"/>',son:'<path d="M50 4l14 29 32 4-23 23 6 32-29-15-29 15 6-32L4 37l32-4z" fill="#ffd24a" stroke="#1d232b" stroke-width="4" stroke-linejoin="round"/>'};
var EL='<path d="M38 94C26 84 14 66 12 58c-2-8 8-12 14-4l8 10V16c0-12 16-12 16 0v28c2-7 14-7 15 1 4-6 14-4 14 4 5-4 13-1 13 6v19c0 10-6 16-9 22z" fill="#fff" stroke="#1d232b" stroke-width="5" stroke-linejoin="round"/>';
var KANR=['#6fae3c','#5f6b80','#9aa8b5','#a3764c','#7d5aa5','#8fe05a','#6a7fc0','#5fc45a','#5fc45a','#b5a994','#e0574a'];
function kayit(k,v){if(v===undefined){try{return JSON.parse(O.oku('savunma.'+k)||'null');}catch(e){return null;}}O.yaz('savunma.'+k,JSON.stringify(v));}
var res={};
function resim(tur,i,ek){var k=tur+i+'.'+(ek||0);if(!res[k])res[k]=(tur==='k'?C.kuleSimge(i,1,0,130):C.dusSimge(i,ek||0,120)).toDataURL();return res[k];}
function yz(n,r){var h='';for(var i=0;i<3;i++)h+='<svg viewBox="0 0 100 100" style="width:'+r+'rem;height:'+r+'rem;margin:0 .15rem"><path d="M50 6l13 29 31 3-23 21 7 31-28-16-28 16 7-31L6 38l31-3z" fill="'+(i<n?'#ffd24a':'#33465a')+'" stroke="#1d232b" stroke-width="5" stroke-linejoin="round"/></svg>';return '<span style="display:inline-flex">'+h+'</span>';}

O.ekle({id:'savunma',ad:'Kule Savunma',tur:'hareket',renk:'#4c6b3a',nasil:'Kuleyi karttan çimene sürükle, kurulu kuleye dokunup güçlendir. Meteoru haritaya sürükle.',
ikon:'<path d="M0 74h40V50h60" stroke="#8f7145" stroke-width="19" fill="none"/><path d="M0 74h40V50h60" stroke="#d3b27c" stroke-width="15" fill="none"/><g stroke="#1d232b" stroke-width="2.500" stroke-linejoin="round"><path d="M54 42l4-26h22l4 26z" fill="#9aa6b1"/><path d="M54 18v-8h6v4h6v-4h6v4h6v-4h6v8z" fill="#c9d2da"/><path d="M69 3v-2" /><path d="M65 42v-9a4 4 0 0 1 8 0v9z" fill="#2a1d14"/><path d="M5 60l-8-5 9-1a11 11 0 0 1 19 0l9-5-5 9a11 11 0 0 1-24 2z" fill="#6fae3c"/></g><circle cx="14" cy="59" r="3" fill="#fff6a8"/><circle cx="22" cy="59" r="3" fill="#fff6a8"/><path d="M50 24L30 50" stroke="#ffb41f" stroke-width="4" stroke-dasharray="7 6"/>',
basla:function(a){
  // "Yeniden" ve zorluk düğmeleri açık bölümü baştan başlatır; menüden gelince harita açılır
  var is=acik&&Date.now()-kapandi<80?acik:null,kp=a.kapat,YI=kayit('yildiz')||{},AR=kayit('arg')||[0,0,0,0,0,0,0,0];
  a.kapat=function(){kapandi=Date.now();kp();};
  // Önceki sürümün sonsuz savaş rekorları listeye taşınır
  var es=kayit('sonsuz');if(es){for(var ed in es)if(!O.rekorlar('savunma.s'+ed).length)O.yaz('rekor.savunma.s'+ed,es[ed]);kayit('sonsuz',null);}
  function ben(){return O.oyunlar.filter(function(o){return o.id==='savunma';})[0];}
  function git(n,sonsuz,yarim,ogren){acik=n===null?null:{n:n,sonsuz:!!sonsuz,yarim:yarim,ogren:!!ogren};O.ac(ben(),yarim?yarim.z:a.z);}
  function yarimOku(){var v=kayit('yarim');return v&&v.n>=0&&v.n<120&&v.v&&Array.isArray(v.v.k)?v:null;}
  function yil(n,z){return YI[n]?YI[n][z]:0;}
  function tamam(n){return !!YI[n]&&YI[n].some(function(v){return v>0;});}
  function acikMi(n){return n%15===0||tamam(n)||tamam(n-1)||(n%15>1&&tamam(n-2));}
  function toplam(){var t=0;for(var n in YI)YI[n].forEach(function(v){t+=v;});return t;}
  function kalanY(){var t=toplam();AR.forEach(function(r){for(var i=0;i<r;i++)t-=V.ARGF[i];});return t;}
  function pencere(ic,gen){var p=O.el('perde',a.kok),k=O.el('sonuc',p,ic);k.style.cssText='padding:1.4rem 1.8rem;'+(gen?'width:'+gen+'rem;max-width:96%':'');return{p:p,k:k,kapa:function(){p.remove();}};}
  function dug(ata,yazi,fn,ana){var d=O.el('dugme'+(ana?' ana':''),ata,yazi);O.dokun(d,fn);return d;}
  if(is){var ya=is.yarim;is.yarim=null;savas(is.n,is.sonsuz,ya,is.ogren);}
  else if(!kayit('ogren')&&!toplam()&&!yarimOku()){acik={n:0,sonsuz:false,ogren:true};savas(0,false,null,true);} // ilk açılış: oynayarak öğretir
  else{acik=null;haritaEkrani();}

  /* ================= Bölüm haritası ================= */
  function haritaEkrani(){
    var d=M.max(0,M.min(7,+O.oku('savunma.dunya')||0)),saat=0,bx=0,sonraki=0,x=a.tuval(W,H,bas),pn=O.el('',a.panel());pn.style.width='100%';
    function bas(X,Y){bx=X;for(var i=0;i<15;i++){var q=C.dugum(i);if(M.hypot(X-q.x,Y-q.y)<44){O.ses('tik');if(acikMi(d*15+i))kart(d*15+i);else a.ucan(a.nokta(x,q.x,q.y,60),'Kilitli','#ff7a66',.5);return;}}}
    x.sur=function(t,X){if(t===2&&M.abs(X-bx)>160)dunya(d+(X<bx?1:-1));};
    var ust=O.el('',pn),ds=O.el('tuslar',pn),alt=O.el('',pn);ds.style.gridTemplateColumns='1fr 1fr';ust.style.cssText='text-align:center;font-size:1.35rem;color:#93a7b8;margin-bottom:.4rem';
    var dt=V.DUNYA.map(function(ad,i){var e=O.el('tus',ds);e.style.cssText='min-height:4.3rem;font-size:1.3rem;flex-direction:column;line-height:1.25';O.dokun(e,function(){O.ses('tik');dunya(i);});return e;});
    function buyuk(yazi,renk,fn,ata){var e=O.el('tus',ata||alt,yazi);e.style.cssText='min-height:4.7rem;flex-direction:column;line-height:1.2;font-size:1.5rem;'+(renk?'background:'+renk+';color:#0a1016':'');O.dokun(e,fn);return e;}
    var yr=yarimOku();if(yr)buyuk('Savaşa devam et<small>'+(yr.sonsuz?V.DUNYA[M.floor(yr.n/15)]+' sonsuz':V.DUNYA[M.floor(yr.n/15)]+' '+(yr.n%15+1))+', '+(yr.v.d+1)+'. dalga, '+['kolay','orta','zor'][yr.z]+'</small>','#3fbf7f',function(){git(yr.n,yr.sonsuz,yr);});
    var ge=buyuk('','#ffb41f',gelistir),iki=O.el('tuslar',alt),sz=buyuk('','',function(){if(sz.kapali){O.ses('kotu');return;}git(d*15+14,true);},iki);buyuk('Rehber<small>kule ve düşman</small>','',rehber,iki);buyuk('Nasıl oynanır?','',function(){git(0,false,null,true);}).style.minHeight='3.6rem';iki.style.gridTemplateColumns='1fr 1fr';
    function dunya(y){d=(y+8)%8;O.yaz('savunma.dunya',d);yaz();}
    function yaz(){
      ust.innerHTML='Toplanan yıldız<br><b style="font-size:2.5rem;color:#ffd24a;line-height:1.2">'+toplam()+'</b> / 1080';
      dt.forEach(function(e,i){e.className='tus'+(i===d?' secili':'');var t=0;for(var j=0;j<15;j++)t+=yil(i*15+j,a.z);e.innerHTML=V.DUNYA[i]+'<span style="font-size:1.05rem;opacity:.75;font-weight:normal">'+t+' / 45 yıldız</span>';});
      ge.innerHTML='Geliştirmeler<small>'+kalanY()+' yıldız</small>';var ac=tamam(d*15+4),sr=(O.rekorlar('savunma.s'+d)[0]||{p:0}).p;sz.kapali=!ac;sz.style.opacity=ac?1:.5;sz.innerHTML='Sonsuz savaş<small>'+(ac?sr?'rekor '+sr+'. dalga':'':'5. bölümü geç')+'</small>';
      sonraki=-1;for(var j2=0;j2<15;j2++)if(!tamam(d*15+j2)&&acikMi(d*15+j2)){sonraki=j2;break;}O.uyan=window.performance.now();
    }
    yaz();
    function kart(n){
      var b=V.bolum(n),p=pencere('',66),iq=O.el('',p.k);iq.style.cssText='display:flex;align-items:center;text-align:left';
      var c=document.createElement('canvas');c.width=512;c.height=288;c.style.cssText='width:34rem;height:19.1rem;border-radius:.7rem;flex:none;margin-right:1.6rem';iq.appendChild(c);
      var y=c.getContext('2d');y.setTransform(512/W,0,0,512/W,0,0);C.zemin(y,b);y.lineJoin='round';y.translate((b.kale[0]+.5)*B,(b.kale[1]-.15)*B);C.kale(y);
      var s=O.el('',iq);s.style.display='block';
      var ds=['Kolay','Orta','Zor'].map(function(z,i){return '<div style="justify-content:space-between;align-items:center;margin:.35rem 0;font-size:1.35rem;'+(i===a.z?'color:#ffb41f;font-weight:bold':'color:#93a7b8')+'"><span>'+z+'</span>'+yz(yil(n,i),2)+'</div>';}).join('');
      s.innerHTML='<h2 style="font-size:2.3rem">'+V.DUNYA[b.dunya]+' '+(b.ic+1)+'</h2><p style="font-size:1.3rem;margin:.3rem 0 .8rem">'+b.son+' dalga'+(b.yol.length>1?' · iki giriş':'')+(b.boss>=0?'<br><b style="color:#ff7a66">Bölüm sonu: '+D[b.boss].ad+'</b>':'')+'</p>'+ds;
      var t=O.el('',s);t.style.marginTop='1rem';dug(t,'Başla',function(){git(n);},true);dug(t,'Vazgeç',p.kapa);
    }
    function gelistir(){
      var p=pencere('<h2 style="font-size:2.2rem">Geliştirmeler</h2><p class="yk" style="margin:.2rem 0 .8rem"></p>',80),g=O.el('',p.k);g.style.display='grid';g.style.gridTemplateColumns='1fr 1fr';
      var l=V.ARG.map(function(q,i){
        var e=O.el('',g);e.style.cssText='background:#26384a;border-radius:.7rem;margin:.3rem;padding:.7rem .9rem;align-items:center;justify-content:space-between;text-align:left';
        var s=O.el('',e),b=O.el('dugme',e);s.style.display='block';b.style.cssText='min-height:4rem;font-size:1.35rem;padding:0 1.1rem';
        O.dokun(b,function(){var r=AR[i];if(r>4||kalanY()<V.ARGF[r]){O.ses('kotu');return;}AR[i]++;kayit('arg',AR);O.ses('iyi');a.patla(b,'#ffd24a',12);goster();yaz();});return[s,b];});
      function goster(){
        var kal=kalanY();p.k.querySelector('.yk').innerHTML='Elindeki yıldız: <b style="color:#ffd24a">'+kal+'</b>';
        V.ARG.forEach(function(q,i){
          var r=AR[i],h='',al=r<5&&kal>=V.ARGF[r];for(var j=0;j<5;j++)h+='<i style="display:inline-block;width:1.7rem;height:.7rem;border-radius:.3rem;margin-right:.25rem;background:'+(j<r?'#ffd24a':'#101820')+'"></i>';
          l[i][0].innerHTML='<b style="font-size:1.45rem">'+q.ad+'</b><br><span style="font-size:1.1rem;color:#93a7b8">'+q.bil+'</span><br>'+h;l[i][1].innerHTML=r>4?'Tamam':V.ARGF[r]+' yıldız';l[i][1].className='dugme'+(al?' ana':'');l[i][1].style.opacity=al?1:.5;});
      }
      goster();var t=O.el('',p.k);t.style.marginTop='.9rem';dug(t,'Kapat',p.kapa,true);dug(t,'Yıldızları geri al',function(){AR=[0,0,0,0,0,0,0,0];kayit('arg',AR);O.ses('tik');goster();yaz();});
    }
    function rehber(){
      var p=pencere('',84),k=O.el('',p.k),sec=0;k.style.display='block';
      function satir(r,ad,bil){return '<span style="display:flex;align-items:center;text-align:left;background:#26384a;border-radius:.6rem;margin:.22rem;padding:.2rem .6rem"><img src="'+r+'" style="width:5rem;height:5rem;margin-right:.7rem"><span><b style="font-size:1.35rem">'+ad+'</b><br><span style="font-size:1.08rem;color:#b9c8d4;line-height:1.25">'+bil+'</span></span></span>';}
      function liste(){
        k.innerHTML='<h2 style="font-size:2.1rem;margin-bottom:.6rem">'+(sec?'Düşmanlar':'Kuleler')+'</h2><span style="display:grid;grid-template-columns:1fr 1fr">'+(sec?D.map(function(q,i){return i===8?'':satir(resim('d',i),q.ad,q.bil);}):K.map(function(q,i){return satir(resim('k',i),q.ad+' <span class="prs">'+PARA+q.f+'</span>',q.bil+'<br><span style="color:#ffd24a">4. seviye: '+q.son.ad+'</span>');})).join('')+'</span>';}
      liste();var t=O.el('',p.k);t.style.marginTop='.8rem';dug(t,'Kapat',p.kapa,true);var dg=dug(t,'Düşmanlar',function(){sec=1-sec;dg.innerHTML=sec?'Kuleler':'Düşmanlar';O.ses('tik');liste();});
    }
    a.kare(function(s){saat+=s;},function(){
      O.sabit(x,'dunya',function(x){C.dunyaZemin(x,d);},d);C.hava(x,d,saat);x.textAlign='center';x.textBaseline='middle';
      for(var i=0;i<15;i++){
        var q=C.dugum(i),n=d*15+i,ac=acikMi(n),ta=yil(n,a.z),boss=i===14,r=boss?36:28;
        if(i===sonraki){x.strokeStyle='rgba(255,210,74,'+(.5+.4*M.sin(saat*4))+')';x.lineWidth=7;x.beginPath();x.arc(q.x,q.y,r+9+M.sin(saat*4)*3,0,7);x.stroke();}
        x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(q.x+3,q.y+8,r+2,r,0,0,7);x.fill();
        x.fillStyle='#1d232b';x.beginPath();x.arc(q.x,q.y,r+3,0,7);x.fill();x.fillStyle=!ac?'#5b6874':ta?boss?'#b8342c':'#2f8a4f':boss?'#e0573f':'#e8961a';x.beginPath();x.arc(q.x,q.y,r,0,7);x.fill();x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.ellipse(q.x,q.y-r*.42,r*.72,r*.4,0,0,7);x.fill();
        if(ac){x.fillStyle='#fff';x.font='bold '+(boss?32:27)+'px '+YAZI;x.fillText(i+1,q.x,q.y+2);}
        else{x.strokeStyle='#dfe7ee';x.lineWidth=4;x.beginPath();x.arc(q.x,q.y-5,7,M.PI,0);x.stroke();x.fillStyle='#dfe7ee';O.kutu(x,q.x-11,q.y-5,22,16,3);x.fill();}
        if(boss){x.fillStyle='#ffd24a';x.strokeStyle='#1d232b';x.lineWidth=2.5;C.cokgen(x,[[q.x-18,q.y-32],[q.x-21,q.y-52],[q.x-9,q.y-43],[q.x,q.y-57],[q.x+9,q.y-43],[q.x+21,q.y-52],[q.x+18,q.y-32]]);x.fill();x.stroke();}
        if(ac)for(var j=0;j<3;j++)C.yildiz(x,q.x+(j-1)*19,q.y+r+12+(j===1?3:0),9,j<ta);
      }
      x.fillStyle='#fff';x.font='bold 34px '+YAZI;x.fillText(V.DUNYA[d],W/2,34);x.font='17px '+YAZI;x.fillStyle='rgba(255,255,255,.75)';x.fillText((d+1)+'. dünya · yana kaydırınca öbür dünyaya geçer',W/2,62);
      a.durum('Bölüm seç');return true;
    });
  }

  /* ================= Savaş ================= */
  function savas(n,sonsuz,yarim,ogren){
    var S,b,P=O.parca(),sim=[],sec=0,sk=null,bil='',bs=0,hizli=+O.oku('savunma.hiz')||1,dur=false,hay=null,bh=-1,saat=0,tik=0,kizar=0,sesT={},kurar=false,ilk=!tamam(n)&&!sonsuz&&!yarim&&!ogren,og=ogren?0:-1,duyur=[],cikis=-9,satis=null;
    function ses(k,ar,fn){if((sesT[k]||0)>saat)return;sesT[k]=saat+ar;fn();}
    function de(m,kotu){bil=m;bs=2.4;if(kotu)O.ses('kotu');}
    S=V.kur(n,a.z,AR,sonsuz,olay);b=S.b;if(yarim)S.yukle(yarim.v);
    function olay(ad,v){
      if(ad==='ol'){
        var o=v.o,bu=D[o.t].r>28;P.sac(o.x,o.Y-14,KANR[o.t],bu?36:12,bu?250:160);if(bu){a.salla();a.halka(a.nokta(x,o.x,o.Y-20,120),'#ffd24a',1);}
        ses('p',.12,function(){a.ucan(a.nokta(x,o.x,o.Y-30,32),'+'+v.al,'#ffd24a',.6);});ses('o',.05,function(){O.gurultu(bu?.4:.12,bu?400:900,bu?.6:.2);});
      }else if(ad==='atis'){var t=v.t;ses('a'+t,.07,function(){O.nota([700,120,900,0,260,420][t]||500,.04);if(t===1)O.gurultu(.1,700,.3);});}
      else if(ad==='simsek'){var q=[[v.k.x,v.k.y-C.ust(3,v.k.s)-24]];v.l.forEach(function(o){q.push([o.x,o.Y-16-(D[o.t].uc?20:0)]);});sim.push({n:q,t:.16});ses('s',.08,function(){O.nota(1200,.05,0,'sawtooth');});}
      else if(ad==='carp'){
        var T=v.T,X=v.h.x,Y=v.h.Y;
        if(T.yer){P.sac(X,Y,'#f58a3c',10,190);P.sac(X,Y,'#4a4038',6,120);ses('h',.06,function(){a.halka(a.nokta(x,X,Y,T.alan),'#ffb066',1);O.gurultu(.15,500,.25);});}
        else{P.sac(X,Y-14,T.yavas?'#d6fbff':T.zehir?'#a8e05a':v.kr?'#ff5a3c':'#fff2c4',v.kr?12:3,v.kr?170:90);if(v.kr)a.ucan(a.nokta(x,X,Y-34,34),'3×','#ff7a66',.6);}
      }else if(ad==='sizdi'){kizar=.5;a.salla();O.ses('kotu');a.ucan(a.nokta(x,(b.kale[0]+.5)*B,b.kale[1]*B,60),'−'+v.c+' can','#ff7a66',.6);}
      else if(ad==='para')a.ucan(a.nokta(x,v.k.x,v.k.y-30,40),'+'+v.n,'#ffd24a',.6);
      else if(ad==='sifa')ses('i',.3,function(){a.halka(a.nokta(x,v.x,v.Y-14,90),'#8fe05a',1);});
      else if(ad==='yumruk'){a.salla();a.halka(a.nokta(x,v.x,v.Y,145),'#ffb066',1);P.sac(v.x,v.Y,'#8d8478',26,230);O.gurultu(.4,260,.7);}
      else if(ad==='kukre'){a.halka(a.nokta(x,v.x,v.Y-30,190),'#ff6a3c',1);O.nota(90,.5,0,'sawtooth');}
      else if(ad==='meteor'){a.salla();P.sac(v.x,v.y,'#ff8a3c',26,260);P.sac(v.x,v.y,'#ffd24a',12,190);a.halka(a.nokta(x,v.x,v.y,70),'#ff8a3c',1);O.gurultu(.35,420,.6);}
      else if(ad==='dalga'){var bo=S.dalgaBak(v).filter(function(g){return g.t===3||D[g.t].boss;}).pop();var te=S.dalgaBak(v).tema;de(v+'. dalga'+(bo?': '+D[bo.t].ad+' geliyor!':te?': '+te+'!':''));O.nota(330,.12);O.nota(bo?220:440,.2,.12);onizle();
        if(v>1)kayit('yarim',{n:n,sonsuz:sonsuz?1:0,z:a.z,v:S.sakla()});}
      else if(ad==='bitti')bitir(v);
    }
    function bitir(kazandi){
      kayit('yarim',null);
      var harita=['Harita',function(){git(null);}];
      if(sonsuz){var e=a.rekor(S.dalga,false,'savunma.s'+b.dunya);a.bitti(S.dalga+'. dalgaya dayandın',S.olen+' düşman yendin. '+e,e==='Yeni rekor!',900,[harita]);return;}
      if(!kazandi){a.bitti('Kale düştü',S.dalga+' / '+S.SON+' dalga · '+S.olen+' düşman yenildi.',false,900,[harita]);return;}
      var y=S.yildiz(),l=YI[n]||[0,0,0],art=M.max(0,y-l[a.z]);l[a.z]=M.max(l[a.z],y);YI[n]=l;kayit('yildiz',YI);
      a.bitti(yz(y,5.4)+'<br>'+(n===119?'Bütün diyarı kurtardın!':'Bölüm geçildi!'),'Kalan can '+S.can+' / '+S.canM+' · '+S.olen+' düşman yenildi.'+(art?'<br><b style="color:#ffd24a">+'+art+' yıldız</b>':''),true,1100,(n<119?[['Sonraki bölüm',function(){O.yaz('savunma.dunya',M.floor((n+1)/15));git(n+1);}]]:[]).concat([harita]));
    }
    function kur(X,Y,t){
      var c=M.floor(X/B),r=M.floor(Y/B),T=K[t];if(c<0||r<0||c>=V.KW||r>=V.KH)return;
      if(!S.bosMu(c,r)){de(b.dolu[c+','+r]===1?'Yola kule kurulmaz':'Buraya kule kurulmaz',true);return;}
      if(S.doldu(t)){de('Bu kuleden en fazla '+T.en+' tane kurulur',true);return;}if(S.alt<T.f){de(T.ad+' için '+T.f+' altın gerekir',true);return;}
      var k=S.koy(t,c,r);P.sac(k.x,k.y+8,'#cbb48a',14,130);O.gurultu(.12,500,.5);panel();
    }
    function buyu(i,X,Y){
      if(S.soguk[i]>0){de(V.BUYU[i].ad+' daha dolmadı',true);return;}if(!S.buyu(i,X,Y))return;
      if(i===1){O.nota(1400,.4);a.halka(a.nokta(x,W/2,H/2,700),'#bff2ff',1);}if(i===2){O.ses('iyi');S.kule.forEach(function(k){P.sac(k.x,k.y,'#ffd24a',8,120);});}
    }
    // Boş yere basınca kulenin gölgesi parmağı izler, bırakınca kurulur
    var x=a.tuval(W,H,function(X,Y){
      kurar=false;if(bh===0){hay=[X,Y];return;}
      if(sk&&sk.s<4){var bl=balon(sk);if(M.hypot(X-bl[0],Y-bl[1])<36){yukselt(sk);return;}}
      var k=S.kule.filter(function(k){return M.abs(k.x-X)<30&&Y<k.y+30&&Y>k.y-46;}).pop();if(k){sk=sk===k?null:k;O.ses('tik');panel();return;}
      if(sk){sk=null;panel();return;}hay=[X,Y];kurar=true;
    });
    x.sur=function(t,X,Y){if(!hay)return;if(t===1){hay=[X,Y];return;}var h=hay;hay=null;if(bh===0){bh=-1;buyu(0,h[0],h[1]);panel();}else if(kurar)kur(h[0],h[1],sec);};

    /* ---- Yan panel ---- */
    var pn=O.el('',a.panel()),kl=O.el('tuslar',pn),kart={};pn.style.width='100%';kl.style.gridTemplateColumns='1fr 1fr';
    function tuvalde(X,Y){var r=x.canvas.getBoundingClientRect(),u=(X-r.left)/r.width*W,v=(Y-r.top)/r.height*H;return u>0&&v>0&&u<W&&v<H?[u,v]:null;}
    K.forEach(function(k,i){
      var e=O.el('tus',kl),ac=k.ac<=n||tamam(k.ac);e.style.cssText='min-height:4.15rem;padding:0 .5rem 0 0;justify-content:flex-start;margin:.14rem';
      e.innerHTML='<img src="'+resim('k',i)+'" style="width:4.1rem;height:4.1rem;flex:none;pointer-events:none'+(ac?'':';filter:brightness(0);opacity:.35')+'"><span style="font-size:1.22rem;line-height:1.2;text-align:left">'+(ac?k.ad+'<br><b class="prs">'+PARA+k.f+'</b>':'<span style="opacity:.5">Bölüm '+(k.ac+1)+'</span>')+'</span>';
      if(!ac){O.dokun(e,function(){de(k.ad+' kulesi '+(k.ac+1)+'. bölümde açılır',true);});return;}kart[i]=e;
      O.surukle(e,function(q,X,Y){if(a.bittiMi())return;if(q===0){sec=i;sk=null;bh=-1;panel();O.ses('tik');de(k.ad+': '+k.bil);return;}hay=tuvalde(X,Y);kurar=false;if(q===2){if(hay)kur(hay[0],hay[1],i);hay=null;}});
    });
    var ik=O.el('',pn);function sutun(s){var e=O.el('tuslar',pn);e.style.gridTemplateColumns=s;return e;}
    var by=sutun('1fr 1fr 1fr'),bt=V.BUYU.map(function(q,i){
      var e=O.el('tus',by,'<b style="position:absolute;left:0;right:0;bottom:0;background:rgba(10,16,22,.72);height:0"></b><span style="display:flex;flex-direction:column;align-items:center;font-size:1.1rem;position:relative">'+O.svg(BS[i])+q.ad+'</span>');e.style.cssText='min-height:4.9rem;position:relative;overflow:hidden;background:'+['#8a3b22','#23608a','#8a6a1a'][i];
      O.surukle(e,function(t,X,Y){
        if(a.bittiMi())return;
        if(t===0){if(S.soguk[i]>0){de(q.ad+' '+M.ceil(S.soguk[i])+' sn sonra hazır',true);return;}if(i)buyu(i);else{bh=bh===0?-1:0;sk=null;panel();if(bh===0)de('Meteorun düşeceği yeri göster');}return;}
        if(i||bh!==0)return;hay=tuvalde(X,Y);if(t===2){if(hay){buyu(0,hay[0],hay[1]);bh=-1;panel();}hay=null;}});return e;});
    var on=O.el('',pn);on.style.cssText='display:flex;align-items:center;min-height:3.3rem;margin:.1rem .3rem;font-size:1.15rem;color:#93a7b8;overflow:hidden;white-space:nowrap';
    var al=sutun('2.3fr 1fr 1fr'),hemen=O.el('tus',al),hz=O.el('tus',al,'×'+hizli),dr=O.el('tus',al,'Dur');[hemen,hz,dr].forEach(function(e){e.style.cssText='min-height:4rem;font-size:1.4rem';});hemen.style.cssText+=';background:#3fbf7f;color:#0a1016';
    O.dokun(hemen,function(){if(a.bittiMi()||S.cik.length||S.dalga>=S.SON)return;var p=S.baslat();if(p)a.ucan(hemen,'+'+p+' altın','#ffd24a',.4);});
    O.dokun(hz,function(){hizli=hizli%3+1;hz.innerHTML='×'+hizli;O.yaz('savunma.hiz',hizli);});O.dokun(dr,function(){dur=!dur;dr.className='tus'+(dur?' secili':'');dr.innerHTML=dur?'Devam':'Dur';});
    var ha=O.el('tus',pn,'Bölüm haritası');ha.style.cssText='min-height:2.9rem;font-size:1.2rem';O.dokun(ha,function(){if(S.dalga&&!S.bitti&&tik-cikis>3){cikis=tik;O.ses('tik');ha.innerHTML='Çıkmak için bir daha dokun';a.sure(function(){ha.innerHTML='Bölüm haritası';},3000);return;}git(null);});
    function onizle(){
      if(S.dalga>=S.SON){on.innerHTML='Son dalga! Dayan.';return;}var t={};S.dalgaBak(S.dalga+1).forEach(function(g){t[g.t]=(t[g.t]||0)+g.n;});
      on.innerHTML='<span style="margin-right:.5rem">Sıradaki</span>'+Object.keys(t).map(function(i){return '<img src="'+resim('d',+i,b.dunya)+'" style="width:3.1rem;height:3.1rem"><b style="color:#f2f5f7;margin-right:.7rem">'+t[i]+'</b>';}).join('');
    }
    // Kuleyi yükselten yeşil ok kulenin üstünde durur, yandaki büyük düğme de aynı işi yapar
    function balon(k){return[M.max(40,M.min(W-40,k.x)),k.y>130?k.y-92:k.y+66];}
    function yukselt(k){
      var f=S.fiyat(k);if(a.bittiMi())return;if(S.alt<f){de('Yükseltmek için '+f+' altın gerekir',true);return;}
      S.guclendir(k);O.ses('iyi');P.sac(k.x,k.y-20,'#ffd24a',22,170);a.halka(a.nokta(x,k.x,k.y-10,60),'#ffd24a',1);if(k.s>3)a.ucan(a.nokta(x,k.x,k.y-40,60),k.o.ad+'!','#ffd24a',.6);panel();
    }
    function saniyelik(T,k){var g=1+k.gb,h=1+k.hb;return T.isin?T.g*T.isin*g*(T.hedef||1):T.alev?T.g*g/T.s:T.zehir?T.g*g*1.6/T.s*h:T.g*g/T.s*h;}
    function panel(){
      kl.style.display=sk?'none':'';ik.style.display=sk?'':'none';ha.style.display=sk?'none':'';on.style.display=sk?'none':'flex';for(var i in kart)kart[i].className='tus'+(+i===sec&&bh<0?' secili':'');bt[0].style.boxShadow=bh===0?'inset 0 0 0 .35rem #ffd24a':'';if(!sk)return;
      var k=sk,T=k.o,f=S.fiyat(k),y=k.s<4?S.sonraki(k).sonra:null,h='';T=k.o;ik.innerHTML='';ik.yuk=[];
      for(i=1;i<5;i++)h+='<i class="'+(i<=k.s?'dolu':'')+'">'+O.svg(SIM.son)+'</i>';
      O.el('kp-bas',ik,'<span class="kp-res" style="background:radial-gradient(circle at 50% 35%,'+K[k.t].c+',#101820 75%)"><img src="'+C.kuleSimge(k.t,k.s,0,190).toDataURL()+'"></span><span><b>'+T.ad+'</b><span class="kp-yil">'+h+'</span><em>'+(k.s>3?K[k.t].son.bil:K[k.t].bil)+'</em></span>');
      function satir(sim,ad,v,yv,en,yaz){
        var o=M.min(1,M.sqrt(v/en)),q=yv?M.min(1,M.sqrt(yv/en)):0,art=yv&&yaz(yv)!==yaz(v);
        O.el('kp-sat',ik,O.svg(SIM[sim])+'<span><small>'+ad+'</small><u><i class="ek" style="width:'+q*100+'%"></i><i style="width:'+o*100+'%"></i></u></span><b>'+yaz(v)+(art?'<em>'+yaz(yv)+'</em>':'')+'</b>');}
      function tam(v){return ''+M.round(v);}function yuz(v){return '+%'+M.round(v*100);}
      if(T.altin)O.el('kp-sat',ik,PARA+'<span><small>Her dalga</small></span><b>'+T.altin+(y?'<em>'+y.altin+'</em>':'')+'</b>');
      else if(T.destek){satir('guc','Çevreye güç',T.destek[0],y&&y.destek[0],.6,yuz);satir('hiz','Çevreye hız',T.destek[1],y&&y.destek[1],.35,yuz);}
      else{satir('guc','Güç',saniyelik(T,k),y&&saniyelik(y,k),430,tam);satir('hiz','Atış hızı',T.alev||T.isin?9:(1+k.hb)/T.s,y&&(T.alev||T.isin?9:(1+k.hb)/y.s),4,function(v){return v>8?'sürekli':v.toFixed(1);});}
      if(!T.altin)satir('menzil','Menzil',T.m,y&&y.m,320,tam);
      if(y){
        var e=O.el('tus kp-yuk',ik,O.svg(SIM.yuk)+'<span>'+(k.s===3?K[k.t].son.ad:'Yükselt')+'</span><b class="prs">'+PARA+f+'</b>');e.f=f;ik.yuk.push(e);O.dokun(e,function(){yukselt(k);});
      }else O.el('kp-tam',ik,O.svg(SIM.son)+'<span>En üst seviye</span>'+O.svg(SIM.son));
      var t=O.el('tuslar',ik);t.style.gridTemplateColumns='1fr 1fr';
      var sa=O.el('tus kp-alt',t,'<span>Sat</span><b class="prs">'+PARA+M.floor(k.ver*.7)+'</b>'),ka=O.el('tus kp-alt',t,O.svg('<path d="M22 22l56 56M78 22L22 78" stroke="currentColor" stroke-width="15" stroke-linecap="round"/>')+'<span>Kapat</span>');sa.style.background='#7a3b34';
      O.dokun(sa,function(){if(a.bittiMi())return;if(k.s>2&&satis!==k){satis=k;O.ses('tik');sa.firstChild.innerHTML='Emin misin?';a.sure(function(){satis=null;},3000);return;}satis=null;P.sac(k.x,k.y,'#8497a6',18,160);S.sat(k);sk=null;O.gurultu(.2,500,.5);panel();});O.dokun(ka,function(){sk=null;O.ses('tik');panel();});
    }
    panel();onizle();
    // Yeni açılan kule ve düşman ilk kez tanıtılır
    if(ilk){
      K.forEach(function(k,i){if(n&&k.ac===n)duyur.push(['Yeni kule: '+k.ad,k.bil+'.',resim('k',i)]);});
      D.forEach(function(d,i){if(i>1&&(d.ac===n||(i===9&&n===14)||(i===10&&n===29)))duyur.push(['Yeni düşman: '+d.ad,d.bil,resim('d',i,b.dunya)]);});
    }
    (function goster(){var q=duyur.shift();if(!q)return;var p=pencere('<img src="'+q[2]+'" style="width:11rem;height:11rem"><h2 style="font-size:2.3rem">'+q[0]+'</h2><p>'+q[1]+'</p>',48),t=O.el('',p.k);dug(t,'Tamam',function(){O.ses('tik');p.kapa();goster();},true);})();

    /* ---- Öğretici: gerçek bölümün üstünde, her adımı oyuncu yaparak geçer ---- */
    var OG=[
      {m:'Okçu kartını tut, yolun kenarına sürükle',el:function(){return[ort(kart[0]),ekran(hk[0],hk[1])];},ok:function(){return S.kule.length>0;}},
      {m:'Bir kule daha kur. Kartı seçip çimene dokunman da yeter',el:function(){return[ekran(hk[2],hk[3])];},ok:function(){return S.kule.length>1;}},
      {m:'Hazırsan dalgayı başlat',el:function(){return[ort(hemen)];},ok:function(){return S.dalga>0;}},
      {m:'Düşmanlar kaleye varmamalı. Kuleler kendiliğinden ateş eder, yenilen düşman altın bırakır',ok:function(){return S.olen>2;}},
      {m:'Altınla kuleni güçlendir: kuleye dokun',dur:1,bas:function(){S.alt=M.max(S.alt,S.kule.length?S.fiyat(S.kule[0])+20:0);},el:function(){var k=S.kule[0];return k?[ekran(k.x,k.y)]:[];},ok:function(){return !!sk||!S.kule.length;}},
      {m:'Yeşil oka dokun',dur:1,el:function(){if(!sk)return S.kule[0]?[ekran(S.kule[0].x,S.kule[0].y)]:[];var q=balon(sk);return[ekran(q[0],q[1])];},ok:function(){return !S.kule.length||S.kule.some(function(k){return k.s>1;});}},
      {m:'Sıkışınca büyü kullan: meteoru düşmanların üstüne sürükle',bas:function(){sk=null;panel();},el:function(){var o=S.dus[0],p=o&&o.x>0?[o.x,o.Y]:[b.yollar[0].n[1][0]*B+30,b.yollar[0].n[1][1]*B+30];return[ort(bt[0]),ekran(p[0],p[1])];},ok:function(){return S.soguk[0]>0;}},
      {m:'Bu kadar. Kaleyi koru!',son:1,ok:function(){return ogT>3.5;}}],ogT=0,ogE=null,hk=[0,0,0,0];
    function ort(e){var q=e.getBoundingClientRect();return[q.left+q.width/2,q.top+q.height/2];}
    function ekran(X,Y){var q=x.canvas.getBoundingClientRect();return[q.left+X/W*q.width,q.top+Y/H*q.height];}
    function ogBitir(){og=-1;kayit('ogren',1);if(ogE){ogE.remove();ogE=null;}}
    function ogYaz(){
      var q=OG[og];ogT=0;if(q.bas)q.bas();
      ogE.innerHTML='<div class="og-kutu"><div class="og-nok">'+OG.map(function(p,i){return '<i class="'+(i<=og?'dolu':'')+'"></i>';}).join('')+'</div><b>'+q.m+'</b></div><div class="og-el">'+O.svg(EL)+'</div>';
      if(!q.son)O.dokun(O.el('dugme',ogE.firstChild,'Geç'),function(){O.ses('tik');ogBitir();});
    }
    function ogAdim(d){
      var q=OG[og];ogT+=d;if(q.ok()){og++;if(og>=OG.length){ogBitir();return;}O.ses('iyi');ogYaz();q=OG[og];}
      var l=q.el?q.el():[],e=ogE.lastChild,k=sahneR();if(!l.length){e.style.display='none';return;}
      var t=ogT%2.2/2.2,u=l.length>1?M.max(0,M.min(1,(t-.15)/.6)):0;u=u*u*(3-2*u);var X=l[0][0]+((l[1]||l[0])[0]-l[0][0])*u,Y=l[0][1]+((l[1]||l[0])[1]-l[0][1])*u,bs2=l.length>1?(t>.08&&t<.82?.86:1):1-.14*M.max(0,M.sin(ogT*6));
      e.style.display='';e.style.opacity=l.length>1&&t>.9?(1-t)*10:1;e.style.transform='translate('+(X-k.left)+'px,'+(Y-k.top)+'px) scale('+bs2+')';
    }
    function sahneR(){return a.kok.getBoundingClientRect();}
    if(og>=0){
      // Yolu en çok gören iki boş yer
      var ye=[],yo=[];b.yollar.forEach(function(Y){for(var u=60;u<Y.boy;u+=30)yo.push(V.konum(Y,u));});
      for(var oc=1;oc<V.KW-2;oc++)for(var or=2;or<V.KH-1;or++)if(S.bosMu(oc,or)){var ox=(oc+.5)*B,oy=(or+.5)*B;ye.push([ox,oy,yo.filter(function(p){return M.hypot(p.x-ox,p.y-oy)<140;}).length]);}
      ye.sort(function(p,q){return q[2]-p[2];});var ik2=ye.filter(function(p){return M.hypot(p[0]-ye[0][0],p[1]-ye[0][1])>100;})[0]||ye[1];hk=[ye[0][0],ye[0][1],ik2[0],ik2[1]];
      a.kok.style.position='relative';ogE=O.el('ogretici',a.kok);ogYaz();
    }

    a.kare(function(d){tik+=d;if(dur||og>=0&&OG[og].dur)return;bs-=d;kizar-=d;d*=hizli;saat+=d;sim=sim.filter(function(s){return(s.t-=d)>0;});S.adim(d);},function(d){
      O.sabit(x,'alan',function(x){C.zemin(x,b);});var i,j;
      if(!S.dalga){b.yol.forEach(function(Y){var p=Y[0],q=Y[1],dx=M.sign(q[0]-p[0]),dy=M.sign(q[1]-p[1]);for(i=0;i<3;i++){var u=(i+tik*1.6%1)*38+30;x.globalAlpha=M.max(0,1-u/150);x.save();x.translate((p[0]+.5)*B+dx*(u+10),(p[1]+.5)*B+dy*(u+10));x.rotate(M.atan2(dy,dx));x.fillStyle='#e8503f';x.strokeStyle='#1d232b';x.lineWidth=2;C.cokgen(x,[[-10,-12],[8,0],[-10,12],[-4,0]]);x.fill();x.stroke();x.restore();}});x.globalAlpha=1;}
      if(hay||sk)menzilCiz();
      if(og===0||og===1){var oX=hk[og*2],oY=hk[og*2+1];x.fillStyle='rgba(255,210,74,'+(.25+.15*M.sin(tik*5))+')';x.strokeStyle='#ffd24a';x.lineWidth=4;O.kutu(x,oX-28,oY-28,56,56,10);x.fill();x.stroke();}
      // Kuleler, düşmanlar ve kale aşağıdan yukarı doğru üst üste biner
      var l=S.kule.map(function(k){return{y:k.y+8,k:k};}).concat(S.dus.map(function(o){return{y:o.Y+(D[o.t].uc?60:0),o:o};}));l.push({y:(b.kale[1]+.7)*B});l.sort(function(p,q){return p.y-q.y;});
      l.forEach(function(q){if(q.k)kuleCiz(q.k);else if(q.o)dusCiz(q.o);else O.damga(x,'kale',130,150,C.kale,(b.kale[0]+.5)*B,(b.kale[1]-.15)*B);});
      S.kule.forEach(atesCiz);S.mer.forEach(mermiCiz);
      if(og>=0&&ogE)ogAdim(d);
      sim.forEach(function(s){[['rgba(180,140,242,.5)',9],['#e6d4ff',3.5]].forEach(function(q){x.strokeStyle=q[0];x.lineWidth=q[1];x.lineJoin='round';x.beginPath();x.moveTo(s.n[0][0],s.n[0][1]);for(i=1;i<s.n.length;i++){var p=s.n[i-1],m=s.n[i];for(j=1;j<5;j++)x.lineTo(p[0]+(m[0]-p[0])*j/5+(M.random()-.5)*18,p[1]+(m[1]-p[1])*j/5+(M.random()-.5)*18);x.lineTo(m[0],m[1]);}x.stroke();});});
      S.isaret.forEach(function(q){if(q.t>.45)return;var k=q.t/.45;x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(q.x,q.y,26*(1-k*.6),11*(1-k*.6),0,0,7);x.fill();x.save();x.translate(q.x-k*170,q.y-k*330);x.rotate(1.1);x.fillStyle='rgba(255,138,60,.75)';C.cokgen(x,[[-74,0],[0,-15],[0,15]]);x.fill();x.fillStyle='#ffd24a';C.cokgen(x,[[-44,0],[0,-9],[0,9]]);x.fill();O.kure(x,0,0,16,'#5b3a2a');x.restore();});
      C.hava(x,b.dunya,saat);P.ciz(x,d);
      // Altın yetiyorsa dalga arasında yükseltilebilecek kuleler, seçili kulede ise dokunulacak ok
      if(!sk&&!hay&&!S.cik.length&&!S.dus.length)S.kule.forEach(function(k){if(k.s<4&&S.alt>=S.fiyat(k))okCiz(k.x+21,k.y-C.ust(k.t,k.s)-24+M.sin(tik*4+k.c)*3,10,true);});
      if(sk&&sk.s<4){var bn=balon(sk),yt=S.alt>=S.fiyat(sk);okCiz(bn[0],bn[1],27+(yt?M.sin(tik*5)*1.5:0),yt);x.font='bold 19px '+YAZI;x.textAlign='center';x.textBaseline='middle';x.lineWidth=5;x.lineJoin='round';x.strokeStyle='#101820';x.strokeText(S.fiyat(sk),bn[0],bn[1]+39);x.fillStyle=yt?'#ffd24a':'#ff8a76';x.fillText(S.fiyat(sk),bn[0],bn[1]+39);}
      if(S.don>0){x.fillStyle='rgba(190,240,255,'+S.don*.35+')';x.fillRect(0,0,W,H);}if(kizar>0){x.strokeStyle='rgba(232,80,63,'+kizar*1.6+')';x.lineWidth=26;x.strokeRect(0,0,W,H);}
      x.textAlign='center';x.textBaseline='alphabetic';
      if(og<0&&(bs>0||!S.dalga||S.yarim||dur)){x.fillStyle='rgba(10,16,22,.78)';O.kutu(x,W/2-250,10,500,42,12);x.fill();x.fillStyle='#f2f5f7';x.font='bold 22px '+YAZI;x.fillText(dur?'Duraklatıldı, kule kurabilirsin':bs>0?bil:'Kulelerini kur, hazır olunca başlat',W/2,38);}
      var bo=S.dus.filter(function(o){return D[o.t].boss;})[0];if(bo){x.fillStyle='rgba(10,16,22,.8)';O.kutu(x,W/2-214,H-34,428,24,8);x.fill();x.fillStyle='#c9383a';x.fillRect(W/2-210,H-30,420*M.max(0,bo.p/bo.pm),16);x.fillStyle='#fff';x.font='bold 14px '+YAZI;x.fillText(D[bo.t].ad,W/2,H-17);}
      for(i in kart)kart[i].style.opacity=S.alt<K[i].f||S.doldu(+i)?.45:1;(sk&&ik.yuk||[]).forEach(function(e){e.style.opacity=S.alt>=e.f?1:.5;});
      bt.forEach(function(e,i){e.firstChild.style.height=M.max(0,S.soguk[i]/V.BUYU[i].sn*100)+'%';});
      var bek=!S.cik.length&&S.dalga<S.SON,yz1=bek?(S.dalga&&!S.yarim?'Dalgayı çağır<small>'+M.ceil(M.max(0,S.ara))+'</small>':'Başlat'):S.dalga>=S.SON?'Son dalga':'Dalga sürüyor';if(yz1!==hemen.son){hemen.innerHTML=hemen.son=yz1;hemen.style.opacity=bek?1:.45;}
      a.durum((sonsuz?'Sonsuz':V.DUNYA[b.dunya]+' '+(b.ic+1))+' &nbsp; Altın: '+S.alt+' &nbsp; Can: '+S.can+' &nbsp; Dalga: '+S.dalga+(sonsuz?'':'/'+S.SON));
      return dur&&!hay;
    });
    function okCiz(X,Y,q,acik){x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.arc(X+1,Y+q*.14,q*1.06,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(X,Y,q,0,7);x.fill();x.fillStyle=acik?'#2fae62':'#7b8894';x.beginPath();x.arc(X,Y,q*.86,0,7);x.fill();x.fillStyle='#fff';C.cokgen(x,[[X,Y-q*.58],[X+q*.52,Y],[X+q*.2,Y],[X+q*.2,Y+q*.5],[X-q*.2,Y+q*.5],[X-q*.2,Y],[X-q*.52,Y]]);x.fill();}
    function menzilCiz(){
      var X,Y,r,iyi=true;if(hay&&bh===0){x.fillStyle='rgba(255,138,60,.3)';x.strokeStyle='#ff8a3c';x.lineWidth=3;x.beginPath();x.ellipse(hay[0],hay[1],108,88,0,0,7);x.fill();x.stroke();return;}
      if(hay){var c=M.floor(hay[0]/B),q=M.floor(hay[1]/B);X=(c+.5)*B;Y=(q+.5)*B;iyi=S.bosMu(c,q)&&S.alt>=K[sec].f&&!S.doldu(sec);r=K[sec].m*(1+(AR[3]||0)*.03);}else{X=sk.x;Y=sk.y;r=sk.o.m;}
      x.fillStyle=iyi?'rgba(255,255,255,.17)':'rgba(232,80,63,.25)';x.strokeStyle=iyi?'rgba(255,255,255,.75)':'#e8503f';x.lineWidth=2.5;x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.stroke();x.strokeRect(X-29,Y-29,58,58);
      if(hay){x.globalAlpha=.65;O.damga(x,'k'+sec+'1.0',88,136,function(x){x.translate(0,28);C.govde(x,sec,1,0);},X,Y-28);x.globalAlpha=1;}
    }
    function kuleCiz(k){
      var i,u=C.ust(k.t,k.s),s=M.min(3,k.s),y=k.dog*60,t=k.t;
      if(S.cosku>0){x.strokeStyle='rgba(255,210,74,'+(.5+.3*M.sin(saat*9+k.c))+')';x.lineWidth=4;x.beginPath();x.ellipse(k.x,k.y+11,30,14,0,0,7);x.stroke();}
      O.damga(x,'k'+t+k.s+'.'+k.b,88,136,function(x){x.translate(0,28);C.govde(x,t,k.s,k.b);},k.x,k.y-28-y);
      if(t===7){x.save();x.translate(k.x,k.y-y);C.bayrak(x,saat+k.c,k.s,k.b);x.restore();}
      if(t===0||t===1||t===4||t===6){x.save();x.translate(k.x,k.y-u-5-y);var ters=M.cos(k.aci)<0;x.rotate(k.aci);x.translate(-k.tep*5,0);if(ters)x.scale(1,-1);O.damga(x,'s'+t+s,104,50,function(x){C.silah(x,t,s);});x.restore();}
      else if(k.tep>0&&t!==7){x.fillStyle=t===2?'rgba(200,250,255,'+k.tep*.5+')':t===5?'rgba(170,240,90,'+k.tep*.5+')':'rgba(220,190,255,'+k.tep*.6+')';x.beginPath();x.arc(k.x,k.y-u-(t===3?24:14),16+k.tep*8,0,7);x.fill();}
      if(t===5){x.fillStyle='#c8f58a';for(var j=0;j<2;j++){var q=(saat*.8+j*.5+k.c*.3)%1;x.globalAlpha=1-q;x.beginPath();x.arc(k.x-5+j*9,k.y-u-16-q*18,2.5+q*2,0,7);x.fill();}x.globalAlpha=1;}
      if(t===9)O.para(x,k.x,k.y-u-12+M.sin(saat*3+k.r)*3,7,saat*3+k.c);
      if(k.s>1&&k.s<4){x.fillStyle='#ffd24a';x.strokeStyle='#1d232b';x.lineWidth=1.5;for(i=1;i<k.s;i++){x.beginPath();x.arc(k.x-(k.s-2)*6+(i-1)*12,k.y+22,4,0,7);x.fill();x.stroke();}}
      if(k.sers>0)for(i=0;i<3;i++)C.yildiz(x,k.x+M.cos(saat*5+i*2.1)*20,k.y-u-18+M.sin(saat*5+i*2.1)*7,6,true);
    }
    function atesCiz(k){
      if(!k.ates)return;var T=k.o,u=C.ust(k.t,k.s),i;
      if(T.alev){var ca=M.cos(k.aci),sa=M.sin(k.aci),Y=k.y-u-5;for(i=0;i<9;i++){var q=(saat*2.6+i/9)%1,r=26+q*(T.m-30),g=M.sin(i*7+saat*9)*q*T.m*.2;x.globalAlpha=(1-q)*.8;x.fillStyle=q<.3?'#fff0a0':q<.6?'#ffb41f':'#f0562a';x.beginPath();x.arc(k.x+ca*r-sa*g,Y+sa*r+ca*g+q*u*.8,5+q*15,0,7);x.fill();}x.globalAlpha=1;return;}
      (k.hedefler||[]).forEach(function(o){var g=3+k.isi*2.4,X=o.x,Yh=o.Y-15-(D[o.t].uc?20:0);[['rgba(255,190,60,.35)',g*2.4],['#ffd24a',g],['#fff',g*.4]].forEach(function(q){x.strokeStyle=q[0];x.lineWidth=q[1]*(1+.12*M.sin(saat*40));x.lineCap='round';x.beginPath();x.moveTo(k.x,k.y-u-22);x.lineTo(X,Yh);x.stroke();});x.fillStyle='rgba(255,240,180,.7)';x.beginPath();x.arc(X,Yh,g+3+M.sin(saat*30)*2,0,7);x.fill();});
    }
    function mermiCiz(m){
      var T=m.T;x.save();x.translate(m.x,m.y-m.z);
      if(T.yer)O.kure(x,0,0,T.alan>90?10:7,'#2b343d');
      else if(T.zehir){x.fillStyle='#7fcf3a';x.strokeStyle='#1d232b';x.lineWidth=1.5;x.beginPath();x.arc(0,0,6,0,7);x.fill();x.stroke();x.fillStyle='#e0ffb0';x.beginPath();x.arc(-2,-2,2,0,7);x.fill();}
      else if(T.yavas){x.rotate(T.don?m.a:saat*9);var z=T.don?1.7:1;x.scale(z,z);x.fillStyle='#c9f7ff';x.strokeStyle='#3fa9bd';x.lineWidth=1.5;C.cokgen(x,[[8,0],[0,4],[-8,0],[0,-4]]);x.fill();x.stroke();}
      else{
        var de2=T.delici;x.rotate(m.a);x.strokeStyle=de2?'#ffd98a':T.yan?'#ff8a3c':'#6b4426';x.lineWidth=de2?3:2.5;x.beginPath();x.moveTo(de2?-34:-13,0);x.lineTo(7,0);x.stroke();x.fillStyle=T.yan?'#ffd24a':'#f2f5f7';C.cokgen(x,[[6,-3.5],[13,0],[6,3.5]]);x.fill();
        if(T.yan){x.fillStyle='rgba(255,110,40,.7)';x.beginPath();x.arc(8,0,5,0,7);x.fill();}else if(!de2){x.strokeStyle='#e8503f';x.beginPath();x.moveTo(-14,-3);x.lineTo(-10,0);x.lineTo(-14,3);x.stroke();}
      }
      x.restore();
    }
    function dusCiz(o){
      var T=D[o.t],t=o.t,i,q,f=M.floor(o.f)%4,uc=T.uc?(t===10?34:22)+M.sin(o.f)*4:0,sz=t===9?[190,170,60]:t===10?[200,170,42]:t===3?[140,130,50]:[86,96,34],bz=o.yav>0||o.don>0,dn=t===9?b.dunya:0;
      x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(o.x+2,o.Y+2,T.r*(uc?.7:1.05),T.r*.36,0,0,7);x.fill();
      if(o.hiz>0){x.strokeStyle='rgba(255,106,60,.6)';x.lineWidth=2.5;x.beginPath();x.ellipse(o.x,o.Y+2,T.r+4,T.r*.45,0,0,7);x.stroke();}
      x.save();x.translate(o.x,o.Y-uc);if(o.s)x.scale(-1,1);O.damga(x,'d'+t+f+(bz?'b':''),sz[0],sz[1],function(x){x.translate(0,sz[2]);C.canavar(x,t,f,bz,dn);},0,-sz[2]);x.restore();
      var Y=o.Y-uc,h=[56,48,60,98,56,64,68,44,28,112,100][t];
      if(o.kal>0){x.strokeStyle='rgba(127,227,255,'+(.35+.6*o.kal/o.kalm)+')';x.fillStyle='rgba(127,227,255,.16)';x.lineWidth=2.5;x.beginPath();x.ellipse(o.x,Y-26,24,33,0,0,7);x.fill();x.stroke();}
      if(o.don>0){x.fillStyle='rgba(190,240,255,.5)';x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2;var w=T.r+4;C.cokgen(x,[[o.x-w,Y+4],[o.x-w-3,Y-h*.5],[o.x-w*.5,Y-h*.9],[o.x+w*.6,Y-h*.86],[o.x+w+2,Y-h*.4],[o.x+w,Y+5]]);x.fill();x.stroke();}
      if(o.yt>0){for(i=0;i<2;i++){q=(saat*2+i*.5+o.f)%1;x.globalAlpha=1-q;x.fillStyle=q<.5?'#ffd24a':'#ff6a2a';x.beginPath();x.arc(o.x-6+i*12,Y-12-q*24,5*(1-q)+1,0,7);x.fill();}x.globalAlpha=1;}
      if(o.zt>0){x.fillStyle='#a8e83a';for(i=0;i<2;i++){q=(saat*1.3+i*.5+o.f)%1;x.globalAlpha=1-q;x.beginPath();x.arc(o.x-7+i*13,Y-h*.6-q*16,3,0,7);x.fill();}x.globalAlpha=1;}
      if(o.sers>0)for(i=0;i<3;i++)C.yildiz(x,o.x+M.cos(saat*6+i*2.1)*14,Y-h+M.sin(saat*6+i*2.1)*5,4.5,true);
      if(!T.boss&&o.p<o.pm){var g=t===3?60:34;x.fillStyle='#16222e';x.fillRect(o.x-g/2-1.5,Y-h-1.5,g+3,8);x.fillStyle=o.p>o.pm*.5?'#54c95f':o.p>o.pm*.25?'#ffb41f':'#e8503f';x.fillRect(o.x-g/2,Y-h,g*M.max(0,o.p/o.pm),5);}
    }
  }
}});
})();
