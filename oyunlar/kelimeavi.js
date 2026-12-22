(function(){
var RN=['#e8503f','#3d9be0','#3fbf7f','#ffb41f','#9a78e8','#e56fb1','#42c5c9','#f58a3c','#7fae3f','#5f6fe0','#c9418a','#b5854f'],Y=[[0,1],[1,0],[1,1],[-1,1],[0,-1],[-1,0],[-1,-1],[1,-1]];
O.ekle({id:'kelimeavi',ad:'Kelime Avı',tur:'kart',iki:true,ikiZor:true,renk:'#35655c',nasil:'Kelimenin üstünden parmağını sürükle ya da ilk ve son harfine dokun. Zorda kelimeler ters de yazılır.',
ikon:'<g font-size="21" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#f2f5f7"><rect x="10" y="38" width="80" height="24" rx="12" fill="#ffb41f"/><text x="22" y="30">K</text><text x="41" y="30">E</text><text x="60" y="30">R</text><text x="79" y="30">U</text><g fill="#0a1016"><text x="22" y="57">P</text><text x="41" y="57">A</text><text x="60" y="57">R</text><text x="79" y="57">S</text></g><text x="22" y="84">İ</text><text x="41" y="84">T</text><text x="60" y="84">A</text><text x="79" y="84">Ş</text></g>',
basla:function(a){
  var b=[[9,8],[12,10],[15,12]][a.z],W=b[0],H=b[1],say=[6,9,12][a.z],t=O.dizi(W*H,''),kl=[],sec=-1,sira=0,p=[0,0],sure=0,hep=[];
  Object.keys(O.kelimeListe).forEach(function(k){hep=hep.concat(O.kelimeListe[k].split(' '));});
  hep=hep.filter(function(w,i){return w.length>3&&w.length<=[7,9,11][a.z]&&hep.indexOf(w)===i;});
  O.taze('avi.'+a.z,hep.length).forEach(function(wi){
    var w=hep[wi];if(kl.length>=say||kl.some(function(q){return q.w.indexOf(w)>=0||w.indexOf(q.w)>=0;}))return;
    for(var d=0;d<60;d++){var y=Y[O.rast([2,4,8][a.z])],r=O.rast(H),c=O.rast(W),R=r+y[0]*(w.length-1),C=c+y[1]*(w.length-1);if(R<0||R>=H||C<0||C>=W)continue;
      var h=w.split('').map(function(q,i){return(r+y[0]*i)*W+c+y[1]*i;});if(h.every(function(i,k){return !t[i]||t[i]===w[k];})){h.forEach(function(i,k){t[i]=w[k];});kl.push({w:w,h:h,b:false});O.goruldu('avi.'+a.z,wi,hep.length);return;}}
  });
  t=t.map(function(h){return h||O.sec(O.kelimeAlf.split(''));});
  function bas(i){
    if(sec<0){sec=i;O.ses('tik');boya();return;}
    var s=sec;sec=-1;if(s===i){boya();return;}
    var k=kl.filter(function(q){return !q.b&&((q.h[0]===s&&q.h[q.h.length-1]===i)||(q.h[0]===i&&q.h[q.h.length-1]===s));})[0];
    if(k){k.b=true;k.o=sira;p[sira]++;O.ses('iyi');k.h.forEach(function(j,n){g.h[j].className='h bel';a.patla(g.h[j],renk(k,kl.indexOf(k)),6,n*45);});a.cizgi(g.h[k.h[0]],g.h[k.h[k.h.length-1]],renk(k,kl.indexOf(k)));}else{O.ses('kotu');if(a.iki)sira=1-sira;}
    boya();liste();
    if(kl.every(function(q){return q.b;})){var f=p[0]-p[1];if(a.iki)a.bitti(f?(f>0?'Kırmızı':'Sarı')+' kazandı!':'Berabere!',p[0]+' – '+p[1],true);else{var n=Math.round((Date.now()-bas0)/1000);a.bitti('Hepsini buldun!',n+' saniyede. '+a.rekor(n,true),true);}}
  }
  // Parmak tam düz gitmese de en yakın doğrultuya oturtulur
  function duzle(i,j){
    var r=Math.floor(i/W),c=i%W,dr=Math.floor(j/W)-r,dc=j%W-c,A=Math.round(Math.atan2(dr,dc)/(Math.PI/4))*Math.PI/4,u=Math.max(Math.abs(dr),Math.abs(dc)),y=Math.round(Math.sin(A)),x=Math.round(Math.cos(A)),l=[i];
    for(var k=1;k<=u;k++){var R=r+y*k,C=c+x*k;if(R<0||R>=H||C<0||C>=W)break;l.push(R*W+C);}
    return l;
  }
  var izl=[],bas0=Date.now(),g=a.izgara(W,H,bas);
  a.tasi(g,function(j){var i=tut;izl=[];if(i<0){boya();return;}sec=i;bas(duzle(i,j).pop());},function(i){tut=i;return null;},function(i,j){izl=duzle(i,j);boya();});
  var tut=-1;g.el.addEventListener('pointerup',function(){if(izl.length){a.sure(function(){if(izl.length){izl=[];sec=-1;boya();}},0);}});
  var l=O.el('',a.panel());l.style.cssText='display:flex;flex-wrap:wrap;justify-content:center';
  function renk(q,i){return a.iki?(q.o?'#ffb41f':'#e8503f'):RN[i%12];}
  function boya(){g.h.forEach(function(e,i){var r=null;kl.forEach(function(q,k){if(q.b&&q.h.indexOf(i)>=0)r=renk(q,k);});e.innerHTML='<span style="display:flex;width:90%;height:90%;border-radius:22%;align-items:center;justify-content:center;background:'+(i===sec||izl.indexOf(i)>=0?'#1f5f9a':r||'transparent')+';color:'+(i===sec||izl.indexOf(i)>=0?'#fff':r?'#fff':'#33270f')+'">'+t[i]+'</span>';e.style.background=(i%W+Math.floor(i/W))%2?'#f6edd6':'#f1e6ca';});}
  function liste(){l.innerHTML=kl.map(function(q,i){return '<span style="margin:.3rem;padding:.4rem .8rem;border-radius:.5rem;font-size:1.45rem;font-weight:bold;background:'+(q.b?renk(q,i):'#26384a')+';color:'+(q.b?'#fff;text-decoration:line-through;opacity:.8':'#f2f5f7')+'">'+q.w+'</span>';}).join('');
    a.durum(a.iki?'Kırmızı '+p[0]+' – Sarı '+p[1]+' &nbsp; Sıra: '+(sira?'Sarı':'Kırmızı'):'Bulunan: '+p[0]+' / '+kl.length);}
  g.el.classList.add('gazete');boya();liste();
}});
})();
