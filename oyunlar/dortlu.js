(function(){
var L=[]; // bütün dörtlü dizilişler
for(var r=0;r<6;r++)for(var c=0;c<7;c++)[[0,1],[1,0],[1,1],[1,-1]].forEach(function(y){
  var R=r+3*y[0],S=c+3*y[1];if(R<6&&S>=0&&S<7)L.push([0,1,2,3].map(function(k){return(r+k*y[0])*7+c+k*y[1];}));});
function dort(t){for(var i=0;i<L.length;i++){var d=L[i],v=t[d[0]];if(v&&v===t[d[1]]&&v===t[d[2]]&&v===t[d[3]])return d;}return null;}
function yer(t,c){for(var r=5;r>=0;r--)if(!t[r*7+c])return r*7+c;return -1;}
var K={
  hamleler:function(s){return dort(s.t)?[]:[3,2,4,1,5,0,6].filter(function(c){return !s.t[c];});},
  oyna:function(s,c){var t=s.t.slice(),i=yer(t,c);t[i]=s.sira+1;return{t:t,sira:1-s.sira,son:i};},
  kazanan:function(s){var d=dort(s.t);return d?s.t[d[0]]-1:s.t.slice(0,7).indexOf(0)<0?-1:null;},
  puan:function(s){var p=0,ben=s.sira+1;L.forEach(function(d){var b=0,o=0;for(var k=0;k<4;k++){var v=s.t[d[k]];if(v===ben)b++;else if(v)o++;}
    if(!o)p+=[0,1,6,30][b];else if(!b)p-=[0,1,6,30][o];});return p;}
};
O.ekle({id:'dortlu',ad:'Dörtlü Bağla',tur:'masa',iki:true,renk:'#2d5fa0',nasil:'Bir sütuna dokun, pulun düşsün. Dört pulu yan yana, üst üste ya da çapraz diz.',
ikon:[0,1,2,3,4,5,6,7,8].map(function(i){return '<circle cx="'+(22+i%3*28)+'" cy="'+(22+Math.floor(i/3)*28)+'" r="12" fill="'+['#17365f','#17365f','#ffb41f','#17365f','#ffb41f','#e8503f','#ffb41f','#e8503f','#e8503f'][i]+'"/>';}).join(''),
basla:function(a){
  var M,g=a.izgara(7,6,function(i){if(M&&!M.kilitli&&!M.s.t[i%7])M.oyna(i%7);});
  g.el.style.background='linear-gradient(#2f6dbd,#1f4d8a)';g.el.style.borderRadius='1rem';
  g.h.forEach(function(e){O.el('tas',e).style.background='#122a47';});
  M=a.masa({K:K,s:{t:O.dizi(42,0),sira:0},adlar:['Kırmızı','Sarı'],d:[2,4,11],ciz:function(M){
    var d=dort(M.s.t),i=M.s.son;
    if(i!==undefined){var e=g.h[i];e.innerHTML='';e.style.overflow='visible';var t=O.el('tas p'+(M.s.t[i]-1),e);
      t.style.setProperty('--d',Math.floor(i/7)+1);t.style.animation='dus '+(.09*(Math.floor(i/7)+1)+.08)+'s ease-in';a.halka(e,M.s.t[i]===1?'#e8503f':'#ffb41f',.8,90*(Math.floor(i/7)+1)+60);a.sure(function(){O.gurultu(.06,500,.5);},90*(Math.floor(i/7)+1)+60);}
    if(d){a.cizgi(g.h[d[0]],g.h[d[3]],'#fff',500);d.forEach(function(i,n){a.patla(g.h[i],M.s.t[i]===1?'#e8503f':'#ffb41f',12,540+n*90);});}
    if(d)d.forEach(function(i){g.h[i].firstChild.style.boxShadow='0 0 0 calc(var(--h)*.08) #f2f5f7';});
  }});
}});
})();
