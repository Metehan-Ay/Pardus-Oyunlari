O.ekle({id:'solitaire',ad:'Solitaire',tur:'kart',renk:'#23614b',nasil:'Karta dokun, uygun yere kendisi gider. Dört rengi astan papaza sırala.',
ikon:'<g><rect x="12" y="14" width="34" height="48" rx="4" fill="#20435f" stroke="#fff" stroke-width="3"/><rect x="34" y="26" width="34" height="48" rx="4" fill="#fff" stroke="#93a7b8"/><rect x="56" y="38" width="34" height="48" rx="4" fill="#fff" stroke="#93a7b8"/></g><text x="38" y="42" font-size="15" font-weight="bold" font-family="sans-serif" fill="#c8322b">K</text><text x="60" y="56" font-size="17" font-weight="bold" font-family="sans-serif" fill="#16202a">A</text><g transform="translate(62 58) scale(.23)" fill="#16202a"><path d="M50 8C36 30 12 40 12 60c0 18 24 24 34 8-1 12-5 20-12 26h32c-7-6-11-14-12-26 10 16 34 10 34-8C88 40 64 30 50 8z"/></g>',
basla:function(a){
  var d=O.karistir(O.dizi(52,function(i){return i;})),sut=[],ev=[[],[],[],[]],acik=[],gor=O.dizi(52,false),gecmis=[],hamle=0,CEK=a.z===2?3:1;
  for(var i=0;i<7;i++){sut.push(d.splice(0,i+1));gor[sut[i][i]]=true;if(!a.z)sut[i].forEach(function(k){gor[k]=true;});}
  var kok=O.el('',a.orta);kok.style.cssText='position:absolute;left:0;top:0;right:0;bottom:0;background:radial-gradient(#2f7a5b,#174a36);border-radius:1rem;overflow:hidden';
  var yuva=O.dizi(13,function(i){var e=O.el('',kok);e.style.cssText='position:absolute;border:.15rem solid rgba(255,255,255,.28);border-radius:.5rem';if(i===0)O.dokun(e,cek);return e;});
  var ks=O.dizi(52,function(k){var e=O.el('kart',kok);e.style.transition='left .2s,top .2s';O.dokun(e,function(){dokun(k);});return e;}),yuz=O.dizi(52,null);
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
  function dokun(k){
    if(a.bittiMi())return;if(d.indexOf(k)>=0){cek();return;}
    var kay,i,s;
    if(acik[acik.length-1]===k)kay=acik;else if(acik.indexOf(k)>=0)return;
    if(!kay)for(s=0;s<4;s++)if(ev[s][ev[s].length-1]===k)kay=ev[s];
    if(!kay)for(s=0;s<7;s++)if(sut[s].indexOf(k)>=0)kay=sut[s];
    if(!kay||!gor[k]&&kay!==acik&&ev.indexOf(kay)<0)return;
    i=kay.indexOf(k);var g=kay.slice(i);
    // Kolayda kapalı kartlar da görünür ama yalnız düzgün sıralı gruplar taşınabilir
    for(s=1;s<g.length;s++)if(g[s]%13!==g[s-1]%13-1||kirmizi(g[s])===kirmizi(g[s-1])){O.ses('kotu');return;}
    var h=null;if(g.length===1&&ev.indexOf(kay)<0){s=evYeri(k);if(s>=0)h=ev[s];}
    if(!h){var ad=sut.filter(function(q){if(q===kay)return false;var u=q[q.length-1];return u===undefined?k%13===12&&!(i===0&&sut.indexOf(kay)>=0):u%13===k%13+1&&kirmizi(u)!==kirmizi(k);});h=ad[0];}
    if(!h){O.ses('kotu');ks[k].firstChild.classList.remove('salla');void ks[k].offsetWidth;ks[k].firstChild.classList.add('salla');return;}
    sakla();kay.splice(i);g.forEach(function(q){h.push(q);gor[q]=true;});if(sut.indexOf(kay)>=0&&kay.length)gor[kay[kay.length-1]]=true;hamle++;O.gurultu(.06,2600,.35);ciz();
    if(ev.indexOf(h)>=0)(function(e,c){a.sure(function(){a.patla(e,c,12);a.halka(e,'#ffd24a',.7);},190);O.nota(700,.1);})(ks[k],kirmizi(k)?'#c8322b':'#ffd24a');
    if(ev.every(function(e){return e.length===13;}))a.bitti('Açtın!',hamle+' hamlede. '+a.rekor(hamle,true),true);
    else if(!d.length&&!acik.length&&sut.every(function(q){return q.every(function(c,n){return gor[c]&&(!n||c%13===q[n-1]%13-1);});}))bitir();
  }
  function bitir(){var t=null;sut.forEach(function(q){var u=q[q.length-1];if(u!==undefined&&evYeri(u)>=0)t=q;});if(!t)return;var k=t.pop();ev[evYeri(k)].push(k);O.nota(500+k*8,.06);ciz();a.patla(ks[k],'#ffd24a',5,180);if(ev.every(function(e){return e.length===13;}))a.bitti('Açtın!',hamle+' hamlede. '+a.rekor(hamle,true),true);else a.sure(bitir,110);}
  var g=O.el('dugme',kok,'Geri al');g.style.cssText='position:absolute;right:1rem;bottom:1rem;z-index:200';O.dokun(g,function(){if(!gecmis.length||a.bittiMi())return;var s=JSON.parse(gecmis.pop());d=s[0];sut=s[1];ev=s[2];acik=s[3];gor=s[4];hamle++;ciz();});
}});
