O.ekle({id:'isik',ad:'Işıkları Söndür',tur:'zeka',renk:'#3a3f5c',nasil:'Dokunduğun lamba ve dört komşusu yanar ya da söner. Hepsini söndür.',
ikon:'<circle cx="50" cy="42" r="28" fill="#ffd34d"/><path d="M38 66h24v10H38zM41 79h18v8H41z" fill="#c9c9c9"/><path d="M40 44l7 8 6-8 7 8" stroke="#b5760a" stroke-width="4" fill="none"/>',
basla:function(a){
  var m=[[4,4],[5,7],[6,12]][a.z],n=m[0],t=O.dizi(n*n,false),hamle=0;
  function bas(i){[i,i%n?i-1:-1,i%n<n-1?i+1:-1,i-n,i+n<n*n?i+n:-1].forEach(function(j){if(j>=0)t[j]=!t[j];});}
  do O.karistir(O.dizi(n*n,function(i){return i;})).slice(0,m[1]).forEach(bas);while(t.indexOf(true)<0);
  var g=a.izgara(n,n,function(i){
    var es=t.slice();bas(i);hamle++;O.ses('tik');ciz();t.forEach(function(v,j){if(v!==es[j]){if(v)a.patla(g.h[j],'#ffd34d',5);a.halka(g.h[j],v?'#ffd34d':'#5d7488',.7,j===i?0:50);}});
    if(t.indexOf(true)<0)a.bitti('Hepsi söndü!',hamle+' dokunuşta. '+a.rekor(hamle,true),true);
  },'bosluklu');
  g.h.forEach(function(e){e.innerHTML=O.svg('<path d="M50 22a21 21 0 0 0-12 38q4 4 4 9h16q0-5 4-9a21 21 0 0 0-12-38z" fill="rgba(0,0,0,.2)"/><path d="M42 72h16v5H42zM44 79h12v4H44z" fill="rgba(0,0,0,.3)"/><path d="M40 40q3-9 11-10" stroke="rgba(255,255,255,.6)" stroke-width="4" fill="none" stroke-linecap="round"/>');e.style.transition='background-color .16s';});
  function ciz(){g.h.forEach(function(e,i){e.style.background=t[i]?'radial-gradient(circle at 50% 42%,#fff3b8,#ffc62e 70%)':'#22323f';e.style.boxShadow=t[i]?'inset 0 0 0 calc(var(--h)*.05) #fff1b8,0 0 calc(var(--h)*.3) rgba(255,205,70,.6)':'inset 0 calc(var(--h)*.05) 0 rgba(255,255,255,.08),inset 0 calc(var(--h)*-.06) 0 rgba(0,0,0,.3)';});
    a.durum('Yanan: '+t.filter(Boolean).length+' &nbsp; Dokunuş: '+hamle);}
  ciz();
}});
