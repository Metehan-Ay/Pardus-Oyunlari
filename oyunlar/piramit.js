/* Piramit Solitaire: toplamı 13 olan açık iki kart kaldırılır, papaz (13) tek başına gider. Bir kart, üstündeki iki kart kalkınca açılır.
   Deste kolayda üç, ortada iki, zorda bir kez dönülür. Dağıtımlar çözülebildiği denenmiş tohumlardan seçilir (sıra: kolay, orta, zor). */
(function(){
var TOHUM=[[2,5,6,8,9,13,18,22,25,26,27,28,30,31,32,37,38,39,40,41,42,45,47,52,53,55,58,61,62,65,66,67,70,71,73,74,77,78,80,82,83,86,87,88,90,91,92,94,95,96,97,99,100,101,103,104,110,111,112,113,114,117,121,123,124,125,126,127,128,129,130,131,133,134,136,140,142,146,149,151,152,157,158,161,164,166,167,172,173,174,175,178,181,182,186,187,188,189,190,191,192,197,200,201,203,204,206,207,210,214,218,219,220,221,222,223,226,227,228,231,236,237,238,240,242,243,245,247,249,256,258,259,265,266,268,270,272,274,276,278],
[2,5,6,13,18,22,25,26,27,28,31,32,37,38,39,40,42,45,47,52,53,58,62,65,67,70,71,73,74,77,78,82,86,88,92,95,97,99,110,111,112,114,117,121,124,126,128,129,130,131,134,136,140,142,146,151,152,157,158,166,167,172,173,174,175,178,181,182,186,187,188,190,192,197,201,203,204,206,210,214,219,220,221,223,226,227,231,233,236,237,243,249,256,258,259,266,267,268,270,274,278,279,283,284,285,286,287,290,292,294,296,300,303,307,308,312,315,320,326,332,333,339,342,343,347,354,357,359,360,361,363,364,370,374,376,378,387,388,391,392],
[78,92,95,130,136,152,181,201,206,1050,20005,20027,40013,60011,60038,60058,100005,100006,100008,100021,100023,100024,100028,100030,100039,100052,100068,100084,100088,100100,100111,100118,100122,100132,100140,100175,100188,200045,200048,200050,200054,200093,200107,200137,200157,300003,300021,300039,300053,300104,300132,300140,300144,300164,300167,300171,300181,400002,400042,400090,400097,400105,400136,400143,400155,400164]];
var SR=[],SOL=[];(function(){for(var r=0;r<7;r++)for(var c=0;c<=r;c++){SR.push(r);SOL.push(r<6?SR.length+r:-1);}})();
function deste(k){var x=k*7919+17,d=O.dizi(52,function(i){return i;}),i,j,t;for(i=51;i>0;i--){x=x*48271%2147483647;j=Math.floor(x/2147483647*(i+1));t=d[i];d[i]=d[j];d[j]=t;}return d;}
O.ekle({id:'piramit',ad:'Piramit',tur:'kart',renk:'#7a5526',nasil:'Toplamı 13 olan iki açık karta dokun. As 1, vale 11, kız 12 sayılır. Papaz 13’tür, tek dokunuşla gider.',
ikon:'<path d="M50 10L96 88H4z" fill="#d9a441"/><path d="M50 10l46 78H58z" fill="#a8742a"/><path d="M34 37h30M20 62h58" stroke="#6b4517" stroke-width="3"/><rect x="22" y="46" width="26" height="37" rx="4" fill="#fff" stroke="#6b4517" stroke-width="2"/><rect x="52" y="46" width="26" height="37" rx="4" fill="#fff" stroke="#6b4517" stroke-width="2"/><text x="35" y="73" font-size="22" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#c8322b">6</text><text x="65" y="73" font-size="22" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#16202a">7</text>',
basla:function(a){
  var T=TOHUM[a.z],son=[];try{son=JSON.parse(O.oku('piramit.son.'+a.z))||[];}catch(e){}if(!Array.isArray(son))son=[];
  var bos=T.filter(function(k){return son.indexOf(k)<0;}),k0=O.sec(bos.length?bos:T);O.yaz('piramit.son.'+a.z,JSON.stringify(son.concat([k0]).slice(-Math.floor(T.length/2))));
  var d=deste(k0),pir=d.slice(0,28),ds=d.slice(28),cek=[],atik=[],giden=[],tur=3-a.z,hamle=0,sec=-1,gecmis=[],kilit=false;
  var kok=O.el('',a.orta);kok.style.cssText='position:absolute;left:0;top:0;right:0;bottom:0;border-radius:1rem;overflow:hidden;background:linear-gradient(#2c4a63 0,#7d8a86 34%,#d9b271 58%,#b98a45 59%,#8a5f2a 100%)';
  O.el('',kok,O.svg('<defs><linearGradient id="prg" x1="0" x2="1"><stop offset="0" stop-color="#c79a54"/><stop offset=".5" stop-color="#b38341"/><stop offset=".5" stop-color="#805722"/><stop offset="1" stop-color="#6b4618"/></linearGradient></defs><circle cx="820" cy="150" r="46" fill="#ffe9b0" opacity=".85"/><circle cx="820" cy="150" r="90" fill="#ffe9b0" opacity=".16"/><path d="M880 360l110-120 110 120z" fill="url(#prg)" opacity=".75"/><path d="M-60 360L70 215l130 145z" fill="url(#prg)" opacity=".75"/><path d="M500 -10L985 600H15z" fill="url(#prg)" opacity=".55"/><path d="M0 372q250-26 500 0t500-8v236H0z" fill="#c4944d" opacity=".35"/><path d="M0 470q240-30 520 4t480-14v140H0z" fill="#7a5222" opacity=".3"/>','0 0 1000 600').replace('<svg ','<svg preserveAspectRatio="none" style="position:absolute;left:0;top:0;width:100%;height:100%" '));
  function yuvaYap(){var e=O.el('',kok);e.style.cssText='position:absolute;box-sizing:border-box;border:.16rem solid rgba(255,255,255,.4);border-radius:.5rem;background:rgba(20,14,6,.28);display:flex;align-items:center;justify-content:center;flex-direction:column;color:#ffe9c4;font-weight:bold;font-size:1.7rem';return e;}
  var yd=yuvaYap(),yc=yuvaYap(),ya=yuvaYap(),suz=null;O.dokun(yd,cevir);
  var ks=O.dizi(52,function(k){
    var e=O.el('kart',kok);e.style.transition='left .24s,top .24s,opacity .3s,filter .2s';
    O.surukle(e,function(t,X,Y,ip){
      if(ip||a.bittiMi()){if(suz)ciz();suz=null;return;}
      if(t===0){suz=null;if(ds.indexOf(k)>=0){cevir();return;}suz={k:k,x:X,y:Y,o:false};return;}
      if(!suz||suz.k!==k)return;var dx=X-suz.x,dy=Y-suz.y;
      if(t===1){if(!suz.o&&(Math.hypot(dx,dy)<12||!acik(k)))return;suz.o=true;e.style.transition='none';e.style.zIndex=300;e.style.transform='translate('+dx+'px,'+dy+'px)';return;}
      var o=suz.o;suz=null;if(!o){bas(k);return;}
      // Sürüklenen kart en çok örttüğü açık karta bırakılmış sayılır
      var r=e.getBoundingClientRect(),en=0,h=-1;e.style.transform='';ks.forEach(function(q,i){if(i===k||!acik(i))return;var b=q.getBoundingClientRect(),w=Math.min(r.right,b.right)-Math.max(r.left,b.left),u=Math.min(r.bottom,b.bottom)-Math.max(r.top,b.top);if(w>0&&u>0&&w*u>en){en=w*u;h=i;}});
      void e.offsetWidth;e.style.transition='left .24s,top .24s,opacity .3s,filter .2s';sec=-1;if(h>=0&&en>r.width*r.height*.12&&deg(h)+deg(k)===13)kaldir([k,h]);else{if(h>=0)O.ses('kotu');ciz();}
    },true);return e;}),yuz=O.dizi(52,null);
  function deg(k){return k%13+1;}
  function ust(l){return l.length?l[l.length-1]:-1;}
  function acik(k){var i=pir.indexOf(k);if(i>=0)return SR[i]===6||pir[SOL[i]]===null&&pir[SOL[i]+1]===null;return k===ust(cek)||k===ust(atik);}
  function koy(k,X,Y,z,yz,g,gizli){var e=ks[k],s=e.style;s.width=g+'px';s.height=g*1.4+'px';s.left=X+'px';s.top=Y+'px';s.zIndex=z;s.transform='';s.opacity=gizli?0:1;s.pointerEvents=gizli?'none':'';if(yuz[k]!==yz){yuz[k]=yz;e.innerHTML=O.kartSvg(k,yz);}s.boxShadow=k===sec?'0 0 0 .32rem #ffb41f,0 .4rem 1rem rgba(0,0,0,.5)':'';}
  function ciz(){
    var W=kok.clientWidth,H=kok.clientHeight,g=Math.min(H*.96/5.25,W/11.6),y0=H*.02+(H*.96-g*5.25)/2,st=g*.6417,x0=Math.max(g*.12,(W-g*11.4)/2);
    function kutu(e,X){e.style.left=X+'px';e.style.top=y0+'px';e.style.width=g+'px';e.style.height=g*1.4+'px';}
    kutu(yd,x0);kutu(yc,x0+g*1.12);kutu(ya,x0+g*2.24);
    yd.innerHTML=tur>1?O.svg('<path d="M78 34A34 34 0 1 0 84 56" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M84 14v24H60z" fill="currentColor"/>').replace('<svg ','<svg style="width:50%;height:auto" ')+'<span>'+(tur-1)+'</span>':'';
    pir.forEach(function(k,i){if(k===null)return;var r=SR[i],c=i-r*(r+1)/2,ac=acik(k);koy(k,W/2+(c-r/2-.0)*g*1.08-g/2,y0+r*st,20+r,true,g);ks[k].style.filter=ac?'':'brightness(.72)';});
    ds.forEach(function(k,i){koy(k,x0+Math.min(i,8)*.6,y0-Math.min(i,8)*.6,i,false,g);ks[k].style.filter='';});
    cek.forEach(function(k){koy(k,x0+g*1.12,y0,90,true,g);ks[k].style.filter='';});
    atik.forEach(function(k,i){koy(k,x0+g*2.24,y0,40+i,true,g,i<atik.length-2);ks[k].style.filter='';});
    giden.forEach(function(k,i){koy(k,W-g*1.2,y0,i,true,g,true);});
    a.durum('Hamle: '+hamle+' &nbsp; Kalan: '+kalan());
  }
  function kalan(){return pir.filter(function(k){return k!==null;}).length;}
  function sakla(){gecmis.push(JSON.stringify([pir,ds,cek,atik,giden,tur]));if(gecmis.length>200)gecmis.shift();}
  // Yeni kart açılınca önceki açık kart atığa geçer; deste bitince atık ters çevrilip yeniden deste olur
  function cevir(){
    if(a.bittiMi()||kilit)return;sec=-1;
    if(ds.length){sakla();if(cek.length)atik.push(cek.pop());cek=[ds.pop()];}
    else if(tur>1&&(atik.length||cek.length)){sakla();tur--;ds=atik.concat(cek).reverse();cek=[];atik=[];}
    else{O.ses('kotu');return;}
    hamle++;O.gurultu(.06,2600,.3);ciz();bak();
  }
  function bas(k){
    if(kilit)return;
    if(!acik(k)){O.ses('kotu');var f=ks[k].firstChild;f.classList.remove('salla');void f.offsetWidth;f.classList.add('salla');return;}
    if(deg(k)===13){kaldir([k]);return;}
    if(sec===k){sec=-1;O.ses('tik');ciz();return;}
    if(sec>=0&&deg(sec)+deg(k)===13){var s=sec;sec=-1;kaldir([s,k]);return;}
    sec=k;O.ses('tik');ciz();
  }
  function kaldir(l){
    sakla();sec=-1;hamle++;l.forEach(function(k){a.patla(ks[k],'#ffd24a',9);a.halka(ks[k],'#ffd24a',.8);var i=pir.indexOf(k);if(i>=0)pir[i]=null;else if(k===ust(cek))cek.pop();else atik.pop();giden.push(k);});
    O.nota(560,.07);O.nota(840,.09,.06);ciz();
    if(!kalan()){kilit=true;a.kutla();a.bitti('Piramit açıldı!',hamle+' hamlede. '+a.rekor(hamle,true),true,1100);return;}
    bak();
  }
  function bak(){ // yapılacak hiçbir şey kalmadıysa biter
    if(ds.length||tur>1&&(atik.length||cek.length))return;var l=pir.concat([ust(cek),ust(atik)]).filter(function(k){return k!==null&&k>=0&&acik(k);});
    if(l.some(function(k,i){return deg(k)===13||l.some(function(q,j){return j>i&&deg(q)+deg(k)===13;});}))return;
    kilit=true;a.sure(function(){if(!kilit)return;a.bitti('Hamle kalmadı','Piramitte '+kalan()+' kart kaldı.',false,300);},1500);
  }
  var gb=O.el('dugme',kok,'Geri al');gb.style.cssText='position:absolute;right:1rem;bottom:1rem;z-index:200';
  O.dokun(gb,function(){if(!gecmis.length||a.bittiMi()||!kalan())return;var s=JSON.parse(gecmis.pop());pir=s[0];ds=s[1];cek=s[2];atik=s[3];giden=s[4];tur=s[5];hamle++;sec=-1;kilit=false;O.ses('tik');ciz();});
  a.boyut(ciz);
}});
})();
