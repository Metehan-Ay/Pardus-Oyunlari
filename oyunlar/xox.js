(function(){
var C=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
var X='<path d="M24 27L76 79M76 27L24 79" stroke="#7d1f16" stroke-width="16" stroke-linecap="round"/><path d="M24 24L76 76M76 24L24 76" stroke="#e8503f" stroke-width="16" stroke-linecap="round"/><path d="M23 21L45 43M77 21L62 36" stroke="#ff9a8c" stroke-width="4" stroke-linecap="round"/>';
var Y='<circle cx="50" cy="50" r="28" fill="none" stroke="#8a5606" stroke-width="15" transform="translate(0 3)"/><circle cx="50" cy="50" r="28" fill="none" stroke="#ffb41f" stroke-width="15"/><path d="M27 41A25 25 0 0 1 50 23" fill="none" stroke="#ffe3a0" stroke-width="4" stroke-linecap="round"/>';
function uclu(t){for(var i=0;i<8;i++){var c=C[i];if(t[c[0]]&&t[c[0]]===t[c[1]]&&t[c[0]]===t[c[2]])return c;}return null;}
var K={
  hamleler:function(s){var h=[];if(!uclu(s.t))s.t.forEach(function(v,i){if(!v)h.push(i);});return h;},
  oyna:function(s,i){var t=s.t.slice();t[i]=s.sira+1;return{t:t,sira:1-s.sira};},
  kazanan:function(s){var c=uclu(s.t);return c?s.t[c[0]]-1:s.t.indexOf(0)<0?-1:null;},
  puan:function(){return 0;}
};
O.ekle({id:'xox',ad:'XOX',tur:'masa',iki:true,renk:'#28566b',nasil:'Üç işaretini yan yana getiren kazanır.',
ikon:'<path d="M36 10v80M64 10v80M10 36h80M10 64h80" stroke="#f2f5f7" stroke-width="5"/><g transform="translate(8 8) scale(.28)">'+X+'</g><g transform="translate(36 36) scale(.28)">'+Y+'</g><g transform="translate(64 8) scale(.28)">'+X+'</g><g transform="translate(8 64) scale(.28)">'+Y+'</g>',
basla:function(a){
  var M,g=a.izgara(3,3,function(i){if(M&&!M.kilitli&&!M.s.t[i])M.oyna(i);},'bosluklu');
  M=a.masa({K:K,s:{t:O.dizi(9,0),sira:0},adlar:['X','O'],d:[1,2,9],ciz:function(M){
    var c=uclu(M.s.t);
    M.s.t.forEach(function(v,i){
      var e=g.h[i];if(v&&!e.firstChild){e.innerHTML=O.svg(v===1?X:Y);e.className='h bel';a.halka(e,v===1?'#e8503f':'#ffb41f',.75);a.patla(e,v===1?'#e8503f':'#ffb41f',6);}
      if(c&&c.indexOf(i)>=0)e.style.background=O.RENK.cizgi;
    });
    if(c){a.cizgi(g.h[c[0]],g.h[c[2]],'#fff',120);c.forEach(function(i,n){a.patla(g.h[i],M.s.t[i]===1?'#e8503f':'#ffb41f',12,150+n*110);});}
  }});
}});
})();
