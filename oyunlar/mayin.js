(function(){
var B='<circle cx="50" cy="54" r="24" fill="#1b1b1b"/><path d="M50 18v72M14 54h72M25 29l50 50M75 29L25 79" stroke="#1b1b1b" stroke-width="7"/><circle cx="42" cy="46" r="6" fill="#fff"/>';
var F='<path d="M36 18v66" stroke="#f2f5f7" stroke-width="8"/><path d="M40 18l36 18-36 18z" fill="#e8503f"/>';
var R=['','#1f6fb2','#2b8a3e','#c92a2a','#5f3dc4','#a13d00','#0b7285','#222','#666'];
O.ekle({id:'mayin',ad:'Mayın Tarlası',tur:'zeka',renk:'#7d8f3a',nasil:'Dokun, kaz. Basılı tut ya da Bayrak’ı seç, işaretle. Sayı, çevresindeki 8 karede kaç mayın olduğunu gösterir.',
ikon:B,
basla:function(a){
  var m=[[9,8,9],[12,9,18],[16,11,34]][a.z],W=m[0],H=m[1],N=m[2],n=W*H,mayin=null,acik=O.dizi(n,false),bayrak=O.dizi(n,false),bMod=false;
  function kom(i){var r=Math.floor(i/W),c=i%W,k=[];for(var y=-1;y<2;y++)for(var x=-1;x<2;x++){var R=r+y,C=c+x;if((x||y)&&R>=0&&R<H&&C>=0&&C<W)k.push(R*W+C);}return k;}
  function say(i){return kom(i).filter(function(j){return mayin[j];}).length;}
  function kalan(){return N-bayrak.filter(Boolean).length;}
  function yazi(){a.durum('Kalan mayın: '+kalan());}
  function ac(i){
    var y=[i];
    while(y.length){
      var j=y.pop();if(acik[j]||bayrak[j])continue;
      acik[j]=true;var e=g.h[j],s=say(j);e.style.background='#e4e0cf';
      var uz=Math.abs(j%W-i%W)+Math.abs(Math.floor(j/W)-Math.floor(i/W));e.style.animation='bel .15s ease-out '+Math.min(.3,uz*.022)+'s backwards';
      if(mayin[j]){a.patla(e,'#ff8a3c',34);a.patla(e,'#e8503f',20);a.halka(e,'#ffd24a',4);e.style.background=O.RENK.kirmizi;e.innerHTML=O.svg(B);return true;}
      e.textContent=s||'';e.style.color=R[s];
      if(!s)y=y.concat(kom(j));
    }
    return false;
  }
  // Kısa dokunuş kazar, basılı tutunca bayrak diker
  var g=a.izgara(W,H,null,'bosluklu'),bz=0,bi=-1;
  O.surukle(g.el,function(t,X,Y){
    if(t===0){var q=document.elementFromPoint(X,Y);while(q&&q!==g.el&&g.h.indexOf(q)<0)q=q.parentNode;bi=q&&q!==document?g.h.indexOf(q):-1;if(bi<0||a.bittiMi())return;var b0=bi;clearTimeout(bz);bz=setTimeout(function(){if(bi===b0&&!acik[b0]&&!a.bittiMi()){bi=-1;isaret(b0);}},380);return;}
    if(t===2){clearTimeout(bz);if(bi>=0&&!a.bittiMi())bas(bi);bi=-1;}
  });
  function bas(i){
    if(!mayin){
      if(bMod){isaret(i);return;}
      var yasak=kom(i).concat(i),aday=O.karistir(O.dizi(n,function(j){return j;}).filter(function(j){return yasak.indexOf(j)<0;})).slice(0,N);
      mayin=O.dizi(n,function(j){return aday.indexOf(j)>=0;});
    }
    var patladi=false;
    if(acik[i]){ // açık sayıya dokununca bayrakları tamamsa çevresini aç
      var k=kom(i);if(say(i)&&k.filter(function(j){return bayrak[j];}).length===say(i))k.forEach(function(j){if(ac(j))patladi=true;});
    }else if(bMod){isaret(i);return;}
    else if(!bayrak[i])patladi=ac(i);
    if(patladi){
      mayin.forEach(function(v,j){if(v&&!bayrak[j]){g.h[j].innerHTML=O.svg(B);if(j!==i){var gc=160+Math.random()*800;a.patla(g.h[j],'#ff8a3c',7,gc);a.halka(g.h[j],'#ffd24a',1.6,gc);}}});
      O.gurultu(.7,500,.8);a.salla();a.bitti('Mayına bastın','Bir daha dene.',false,1500);return;
    }
    O.ses('tik');
    var acilan=acik.filter(Boolean).length;
    if(acilan===n-N)mayin.forEach(function(v,j){if(v)a.patla(g.h[j],'#3fbf7f',5,Math.random()*500);});
    if(acilan===n-N)a.bitti('Tarlayı temizledin!',N+' mayının hepsinden kaçtın.',true);
  }
  g.h.forEach(function(e){e.style.background=O.RENK.cizgi;});
  function isaret(i){if(acik[i])return;bayrak[i]=!bayrak[i];g.h[i].innerHTML=bayrak[i]?O.svg(F):'';g.h[i].className='h bel';if(bayrak[i])a.halka(g.h[i],'#e8503f',.9);O.ses('tik');yazi();}
  var p=O.el('tuslar',a.panel()),t1=O.el('tus secili',p,'Kaz'),t2=O.el('tus',p,O.svg(F)+'<small>Bayrak</small>');
  [t1,t2].forEach(function(t,k){t.style.minHeight='7rem';O.dokun(t,function(){bMod=k===1;t1.className='tus'+(bMod?'':' secili');t2.className='tus'+(bMod?' secili':'');O.ses('tik');});});
  yazi();
}});
})();
