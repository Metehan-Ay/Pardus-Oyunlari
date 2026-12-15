(function(){
var R=['#e8503f','#ffb41f','#3d9be0','#3fbf7f','#9a78e8','#f2f5f7'];
O.ekle({id:'renkseli',ad:'Renk Seli',tur:'zeka',renk:'#1f4f78',nasil:'Sol üstten başla. Bir renge dokun, bölgen o renge boyanıp büyüsün. Her yeri tek renk yap.',
ikon:O.dizi(16,function(i){return '<rect x="'+(10+i%4*20)+'" y="'+(10+Math.floor(i/4)*20)+'" width="20" height="20" fill="'+R[[0,0,1,2,0,0,0,3,4,0,2,2,1,1,5,4][i]]+'"/>';}).join(''),
basla:function(a){
  var H=[8,11,14][a.z],W=Math.round(H*1.3),n=W*H,t=O.dizi(n,function(){return O.rast(6);}),hamle=0;
  function boya(t,r){
    var e=t[0],y=[0],g=O.dizi(n,false),s=0;t=t.slice();
    if(e===r)return{t:t,s:0};
    while(y.length){var i=y.pop();if(g[i])continue;if(t[i]!==e&&t[i]!==r)continue;g[i]=true;s++;
      // r renkli komşular da bölgeye katılır, yalnız büyüklük ölçülür
      if(i%W)y.push(i-1);if(i%W<W-1)y.push(i+1);if(i>=W)y.push(i-W);if(i<n-W)y.push(i+W);}
    y=[0];while(y.length){i=y.pop();if(t[i]!==e)continue;t[i]=r;if(i%W)y.push(i-1);if(i%W<W-1)y.push(i+1);if(i>=W)y.push(i-W);if(i<n-W)y.push(i+W);}
    return{t:t,s:s};
  }
  function bit(t){return t.every(function(v){return v===t[0];});}
  // Sınır, basit bir çözücünün hamle sayısından hesaplanır: her bölüm çözülebilir.
  var d=t,sinir=[5,3,1][a.z];while(!bit(d)){var en=null;for(var r=0;r<6;r++)if(d.indexOf(r)>=0){var x=boya(d,r);if(!en||x.s>en.s)en=x;}d=en.t;sinir++;}
  var kap=0,g=a.izgara(W,H,function(i){sec(t[i]);}),p=O.el('tuslar',a.panel());p.style.gridTemplateColumns='1fr 1fr 1fr';
  R.forEach(function(r,i){var e=O.el('tus',p);e.style.cssText='background:'+r+';min-height:6.5rem';O.dokun(e,function(){if(!a.bittiMi())sec(i);});});
  function sec(r){
    if(t[0]===r)return;var y0=boya(t,r),by=y0.s-kap;t=y0.t;kap=y0.s;hamle++;if(by>0)a.ucan(g.el,'+'+by,R[r],.1+Math.min(.1,by*.004));O.nota(300+Math.min(by,30)*14,.15);O.ses('tik');ciz();
    if(bit(t))a.bitti('Tek renk oldu!',hamle+' hamlede bitirdin.',true);
    else if(hamle>=sinir)a.bitti('Hamlen bitti','Bir daha dene.',false);
  }
  function ciz(){g.h.forEach(function(e,i){e.style.background=R[t[i]];});a.durum('Hamle: '+hamle+' / '+sinir);}
  g.h.forEach(function(e,i){e.style.transition='background-color .12s '+(i%W+Math.floor(i/W))*.013+'s';});
  ciz();
}});
})();
