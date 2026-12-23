O.ekle({id:'solitaire',ad:'Solitaire',tur:'kart',renk:'#23614b',nasil:'Kartı sürükle ya da karta, sonra gideceği yere dokun. Çift dokununca sağ üste gider.',
ikon:'<g><rect x="12" y="14" width="34" height="48" rx="4" fill="#20435f" stroke="#fff" stroke-width="3"/><rect x="34" y="26" width="34" height="48" rx="4" fill="#fff" stroke="#93a7b8"/><rect x="56" y="38" width="34" height="48" rx="4" fill="#fff" stroke="#93a7b8"/></g><text x="38" y="42" font-size="15" font-weight="bold" font-family="sans-serif" fill="#c8322b">K</text><text x="60" y="56" font-size="17" font-weight="bold" font-family="sans-serif" fill="#16202a">A</text><g transform="translate(62 58) scale(.23)" fill="#16202a"><path d="M50 8C36 30 12 40 12 60c0 18 24 24 34 8-1 12-5 20-12 26h32c-7-6-11-14-12-26 10 16 34 10 34-8C88 40 64 30 50 8z"/></g>',
basla:function(a){
  var d=O.karistir(O.dizi(52,function(i){return i;})),sut=[],ev=[[],[],[],[]],acik=[],gor=O.dizi(52,false),gecmis=[],hamle=0,CEK=a.z===2?3:1;
  for(var i=0;i<7;i++){sut.push(d.splice(0,i+1));gor[sut[i][i]]=true;if(!a.z)sut[i].forEach(function(k){gor[k]=true;});}
  var kok=O.el('',a.orta);kok.style.cssText='position:absolute;left:0;top:0;right:0;bottom:0;background:radial-gradient(#2f7a5b,#174a36);border-radius:1rem;overflow:hidden';
  var yuva=O.dizi(13,function(i){var e=O.el('',kok);e.style.cssText='position:absolute;border:.15rem solid rgba(255,255,255,.28);border-radius:.5rem';O.dokun(e,function(){if(i===0)cek();else if(sec&&i>1)dene(sec,i<6?ev[i-2]:sut[i-6]);});return e;});
  var ks=O.dizi(52,function(k){var e=O.el('kart',kok);e.style.transition='left .2s,top .2s';O.surukle(e,function(t,X,Y,ip){if(ip){if(sr&&sr.o){sr.q.g.forEach(function(c){ks[c].style.transform='';ks[c].style.transition='left .2s,top .2s';});ciz();}sr=null;return;}tut(k,t,X,Y);},true);return e;}),yuz=O.dizi(52,null);
  function koy(k,X,Y,z,ac,g){var e=ks[k];e.style.width=g+'px';e.style.height=g*1.4+'px';e.style.left=X+'px';e.style.top=Y+'px';e.style.zIndex=z;if(yuz[k]!==ac){yuz[k]=ac;e.innerHTML=O.kartSvg(k,ac);}}
  function ciz(){
    var W=kok.clientWidth,H=kok.clientHeight,g=Math.min(W/8.3,H/5.2),b=Math.min(g*.22,(W-7*g)/8),x0=(W-7*g-6*b)/2,X=function(i){return x0+i*(g+b);},y0=H*.02,y1=y0+g*1.4+H*.03;
    yuva.forEach(function(e,i){e.style.width=g+'px';e.style.height=g*1.4+'px';e.style.left=X(i===0?0:i===1?1:i<6?i+1:i-6)+'px';e.style.top=(i<6?y0:y1)+'px';});
    d.forEach(function(k,i){koy(k,X(0)+Math.min(i,8)*.6,y0,i,false,g);});
    acik.forEach(function(k,i){var n=acik.length;koy(k,X(1)+Math.max(0,i-n+3)*g*.24*(n>2?1:0)+(n===2?i*g*.24:0),y0,i+60,true,g);});
    ev.forEach(function(e,s){e.forEach(function(k,i){koy(k,X(3+s),y0,i+60,true,g);});});
    sut.forEach(function(s,c){var kap=s.filter(function(k){return !gor[k];}).length,yer=H-y1-g*1.45,ad=Math.min(g*.34,s.length>1?yer/Math.max(1,s.length-1):g),ka=kap&&s.length>1?Math.min(g*.15,ad):ad,y=y1;s.forEach(function(k,i){koy(k,X(c),y,i+20,gor[k],g);y+=gor[k]?ad:ka;});});
    a.durum('Hamle: '+hamle+' &nbsp; Yerleşen: '+ev.reduce(function(t,e){return t+e.length;},0)+'/52');
  }
  a.boyut(ciz);
  function sakla(){gecmis.push(JSON.stringify([d,sut,ev,acik,gor]));if(gecmis.length>200)gecmis.shift();}
  function cek(){
    if(a.bittiMi())return;if(!d.length&&!acik.length)return;sakla();
    if(!d.length){d=acik.reverse();acik=[];}else for(var i=0;i<CEK&&d.length;i++)acik.push(d.pop());hamle++;O.gurultu(.06,2600,.3);ciz();
  }
  function kirmizi(k){var r=Math.floor(k/13);return r===1||r===2;}
  function evYeri(k){for(var s=0;s<4;s++){var e=ev[s];if(e.length?e[e.length-1]===k-1&&k%13:k%13===0)return s;}return -1;}
  var sec=null,sr=null,sonK=-1,sonT=0;
  function isaret(){ks.forEach(function(e,k){e.style.boxShadow=sec&&sec.g.indexOf(k)>=0?'0 0 0 .3rem #ffb41f':'';});}
  // k ile başlayan taşınabilir grup; yoksa null
  function grup(k){
    var kay=null,s;if(acik[acik.length-1]===k)kay=acik;else if(acik.indexOf(k)>=0)return null;
    ev.concat(sut).forEach(function(q){if(q.indexOf(k)>=0)kay=q;});
    if(!kay||sut.indexOf(kay)>=0&&!gor[k])return null;
    var i=kay.indexOf(k),g=kay.slice(i);if(ev.indexOf(kay)>=0&&g.length>1)return null;
    for(s=1;s<g.length;s++)if(g[s]%13!==g[s-1]%13-1||kirmizi(g[s])===kirmizi(g[s-1]))return null;
    return{kay:kay,i:i,g:g,k:k};
  }
  function uyar(q,h){
    if(h===q.kay)return false;var u=h[h.length-1],k=q.k;
    if(ev.indexOf(h)>=0)return q.g.length===1&&(u===undefined?k%13===0:u===k-1&&k%13>0);
    return u===undefined?k%13===12:u%13===k%13+1&&kirmizi(u)!==kirmizi(k);
  }
  function dene(q,h){
    sec=null;isaret();if(!uyar(q,h)){ciz();return false;}
    var k=q.k,kay=q.kay;sakla();kay.splice(q.i);q.g.forEach(function(c){h.push(c);gor[c]=true;});if(sut.indexOf(kay)>=0&&kay.length)gor[kay[kay.length-1]]=true;hamle++;O.gurultu(.06,2600,.35);ciz();
    if(ev.indexOf(h)>=0){a.sure(function(){a.patla(ks[k],kirmizi(k)?'#c8322b':'#ffd24a',12);a.halka(ks[k],'#ffd24a',.7);},190);O.nota(700,.1);}
    if(ev.every(function(e){return e.length===13;}))a.bitti('Açtın!',hamle+' hamlede. '+a.rekor(hamle,true),true);
    else if(!d.length&&!acik.length&&sut.every(function(q){return q.every(function(c,n){return gor[c]&&(!n||c%13===q[n-1]%13-1);});}))bitir();
    return true;
  }
  function kacti(k){O.ses('kotu');var f=ks[k].firstChild;f.classList.remove('salla');void f.offsetWidth;f.classList.add('salla');}
  function tut(k,t,X,Y){
    if(a.bittiMi())return;
    if(t===0){
      sr=null;if(d.indexOf(k)>=0){sec=null;isaret();cek();return;}
      // Önceden seçili kart varsa bu dokunuş hedeftir
      if(sec&&sec.g.indexOf(k)<0){var h=ev.concat(sut).filter(function(q){return q.indexOf(k)>=0;})[0];if(h&&uyar(sec,h)){dene(sec,h);return;}}
      var q=grup(k);if(!q){sec=null;isaret();if(gor[k])kacti(k);return;}
      sr={q:q,x:X,y:Y,o:false};return;
    }
    if(!sr)return;var dx=X-sr.x,dy=Y-sr.y;
    if(t===1){
      if(!sr.o&&Math.hypot(dx,dy)<10)return;sr.o=true;sec=null;isaret();
      sr.q.g.forEach(function(c,i){var e=ks[c];e.style.transition='none';e.style.zIndex=300+i;e.style.transform='translate('+dx+'px,'+dy+'px)';});return;
    }
    var s=sr;sr=null;
    if(s.o){
      var r=ks[k].getBoundingClientRect(),mx=r.left+r.width/2,my=r.top+r.height*.4,en=1e9,hd=null;
      yuva.forEach(function(e,i){if(i<2)return;var h=i<6?ev[i-2]:sut[i-6];if(!uyar(s.q,h))return;var b=(h.length?ks[h[h.length-1]]:e).getBoundingClientRect(),u=Math.hypot(b.left+b.width/2-mx,(b.top+b.height/2-my)*.6);if(u<en&&u<b.width*1.25){en=u;hd=h;}});
      s.q.g.forEach(function(c){ks[c].style.left=parseFloat(ks[c].style.left)+dx+'px';ks[c].style.top=parseFloat(ks[c].style.top)+dy+'px';ks[c].style.transform='';void ks[c].offsetWidth;ks[c].style.transition='left .2s,top .2s';});
      if(hd)dene(s.q,hd);else ciz();
      return;
    }
    var n=Date.now();
    if(sonK===k&&n-sonT<600){sonK=-1;var y=s.q.g.length===1&&ev.indexOf(s.q.kay)<0?evYeri(k):-1;if(y>=0){dene(s.q,ev[y]);return;}}
    sonK=k;sonT=n;sec=sec&&sec.k===k?null:s.q;isaret();O.ses('tik');
  }
  function bitir(){var t=null;sut.forEach(function(q){var u=q[q.length-1];if(u!==undefined&&evYeri(u)>=0)t=q;});if(!t)return;var k=t.pop();ev[evYeri(k)].push(k);O.nota(500+k*8,.06);ciz();a.patla(ks[k],'#ffd24a',5,180);if(ev.every(function(e){return e.length===13;}))a.bitti('Açtın!',hamle+' hamlede. '+a.rekor(hamle,true),true);else a.sure(bitir,110);}
  var g=O.el('dugme',kok,'Geri al');g.style.cssText='position:absolute;right:1rem;bottom:1rem;z-index:200';O.dokun(g,function(){if(!gecmis.length||a.bittiMi())return;var s=JSON.parse(gecmis.pop());d=s[0];sut=s[1];ev=s[2];acik=s[3];gor=s[4];hamle++;sec=null;isaret();ciz();});
}});
