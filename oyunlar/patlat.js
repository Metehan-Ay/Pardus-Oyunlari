(function(){
var R=['#e8503f','#ffb41f','#3d9be0','#3fbf7f','#9a78e8'];
var Z=['<circle cx="50" cy="50" r="17"/>','<path d="M50 30l20 38H30z"/>','<path d="M34 34h32v32H34z"/>','<path d="M50 28l22 22-22 22-22-22z"/>','<path d="M43 30h14v13h13v14H57v13H43V57H30V43h13z"/>'];
O.ekle({id:'patlat',ad:'Blok Patlat',tur:'zeka',renk:'#54407a',nasil:'Yan yana aynı renk bloklara dokun, patlasın. Grup büyüdükçe puan katlanır.',
ikon:O.dizi(9,function(i){return '<rect x="'+(12+i%3*26)+'" y="'+(12+Math.floor(i/3)*26)+'" width="24" height="24" rx="5" fill="'+R[[0,2,2,0,0,1,3,1,1][i]]+'"/>';}).join(''),
basla:function(a){
  var W=13,H=9,n=W*H,t=O.dizi(n,function(){return O.rast(3+a.z);}),puan=0;
  function grup(i){var y=[i],g=[],r=t[i];if(r<0)return g;while(y.length){var j=y.pop();if(g.indexOf(j)>=0||t[j]!==r)continue;g.push(j);if(j%W)y.push(j-1);if(j%W<W-1)y.push(j+1);if(j>=W)y.push(j-W);if(j<n-W)y.push(j+W);}return g;}
  var g=a.izgara(W,H,function(i){
    var k=grup(i);if(k.length<2)return;
    var kz=k.length*(k.length-1),sa=k.length,rk=R[t[i]];puan+=kz;k.forEach(function(j){var u=Math.abs(j%W-i%W)+Math.abs(Math.floor(j/W)-Math.floor(i/W));a.patla(g.h[j],rk,Math.max(4,12-sa*.4),u*16);t[j]=-1;});a.halka(g.h[i],rk,1.2+sa*.12);a.ucan(g.h[i],'+'+kz,'#ffd24a',.7+Math.min(.9,sa*.06));if(sa>7){a.ucan(g.el,sa>15?'Muhteşem!':sa>11?'Harika!':'Güzel!','#fff',.17,120);O.nota(880,.2,.1);}if(sa>9)a.salla();O.gurultu(.12+sa*.01,1400,.35);O.nota(300+Math.min(k.length,20)*35,.15);
    var s=[];for(var c=0;c<W;c++){var d=[];for(var r=0;r<H;r++)if(t[r*W+c]>=0)d.push([t[r*W+c],r,c]);if(d.length)s.push(d);}
    t=O.dizi(n,-1);var gl=[];s.forEach(function(d,c){d.forEach(function(v,k){var r=H-d.length+k;t[r*W+c]=v[0];if(r!==v[1]||c!==v[2])gl.push([r*W+c,v[2]-c,v[1]-r]);});});
    ciz();g.h.forEach(function(e){e.style.animation='none';});void g.el.offsetWidth;gl.forEach(function(q){var e=g.h[q[0]];e.style.setProperty('--x',q[1]);e.style.setProperty('--y',q[2]);e.style.animation='gel '+(.16+Math.abs(q[2])*.03+Math.abs(q[1])*.03)+'s cubic-bezier(.4,.1,.6,1.15) .07s backwards';});
    for(var j=0;j<n;j++)if(t[j]>=0&&grup(j).length>1)return;
    var kalan=t.filter(function(v){return v>=0;}).length;if(!kalan)puan+=200;
    a.bitti(kalan?'Patlatacak grup kalmadı':'Hepsini patlattın!','Puan: '+puan+(kalan?', kalan blok: '+kalan:' (200 ek puan)')+'. '+a.rekor(puan),kalan<6);
  },'bosluklu');
  function ciz(){g.h.forEach(function(e,i){var v=t[i];e.style.background=v<0?'transparent':R[v];e.style.boxShadow=v<0?'none':'inset 0 calc(var(--h)*.07) 0 rgba(255,255,255,.28),inset 0 calc(var(--h)*-.07) 0 rgba(0,0,0,.22)';e.innerHTML=v<0?'':O.svg('<g fill="rgba(0,0,0,.22)">'+Z[v]+'</g>');});a.durum('Puan: '+puan);}
  ciz();
}});
})();
