(function(){
var R=['#e8503f','#3d9be0','#ffb41f','#3fbf7f','#9a78e8','#e56fb1','#42c5c9','#f58a3c','#e8edf1'],F=[262,294,330,392,440,523,587,659,784];
O.ekle({id:'renksirasi',ad:'Renk Sırası',tur:'zeka',renk:'#2b3446',nasil:'Yanan renkleri izle, sonra aynı sırayla dokun. Her turda bir renk eklenir.',
ikon:'<path d="M46 8v38H8A42 42 0 0 1 46 8z" fill="#e8503f"/><path d="M54 8v38h38A42 42 0 0 0 54 8z" fill="#3d9be0"/><path d="M46 92V54H8a42 42 0 0 0 38 38z" fill="#ffb41f"/><path d="M54 92V54h38a42 42 0 0 1-38 38z" fill="#3fbf7f"/>',
basla:function(a){
  var b=[[2,2],[3,2],[3,3]][a.z],s=[],yer=0,izle=true,g=a.izgara(b[0],b[1],function(i){
    if(izle)return;yak(i,220);
    if(s[yer]!==i){a.salla();a.bitti('Sıra karıştı','Doğru tur: '+(s.length-1)+'. '+a.rekor(s.length-1),s.length>8);g.h[s[yer]].style.opacity=1;return;}
    if(++yer===s.length){izle=true;a.durum('Doğru!');a.sure(tur,900);}
  },'bosluklu');
  g.el.style.background='#101820';var GL='inset 0 calc(var(--h)*-.05) 0 rgba(0,0,0,.25),inset 0 calc(var(--h)*.03) 0 rgba(255,255,255,.35)';g.h.forEach(function(e,i){e.style.boxShadow=GL;e.style.background='radial-gradient(circle at 50% 32%,rgba(255,255,255,.55),rgba(255,255,255,0) 58%) '+R[i];e.style.opacity=.36;e.style.transition='opacity .08s';});
  function yak(i,ms){var e=g.h[i];a.halka(e,R[i],.72);if(!izle)a.patla(e,R[i],8);e.style.opacity=1;e.style.zIndex=2;e.style.boxShadow='0 0 calc(var(--h)*.28) '+R[i]+',inset 0 0 calc(var(--h)*.2) rgba(255,255,255,.55)';a.sure(function(){e.style.boxShadow=GL;e.style.zIndex='';},ms);O.nota(F[i],ms/1000+.15);a.sure(function(){if(!a.bittiMi())e.style.opacity=.36;},ms);}
  function tur(){
    s.push(O.rast(b[0]*b[1]));yer=0;izle=true;a.durum('Tur '+s.length+': izle');
    var ara=Math.max(330,[760,680,600][a.z]-s.length*25);
    s.forEach(function(r,k){a.sure(function(){yak(r,ara*.65);},k*ara);});
    a.sure(function(){izle=false;a.durum('Tur '+s.length+': sıra sende');},s.length*ara);
  }
  a.sure(tur,600);
}});
})();
