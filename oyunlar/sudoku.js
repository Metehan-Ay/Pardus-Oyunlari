(function(){
function adaylar(t,i){
  var m=0,r=Math.floor(i/9),c=i%9,R=r-r%3,C=c-c%3,h=[];
  for(var k=0;k<9;k++)m|=1<<t[r*9+k]|1<<t[k*9+c]|1<<t[(R+Math.floor(k/3))*9+C+k%3];
  for(var n=1;n<10;n++)if(!(m>>n&1))h.push(n);return h;
}
function coz(t,enCok,rasgele){ // çözüm sayısı; rasgele ise ilk çözümü t içinde bırakır
  var en=null,yer=-1;
  for(var i=0;i<81;i++)if(!t[i]){var h=adaylar(t,i);if(!en||h.length<en.length){en=h;yer=i;if(h.length<2)break;}}
  if(yer<0)return 1;
  if(rasgele)O.karistir(en);
  var s=0;for(var k=0;k<en.length;k++){t[yer]=en[k];s+=coz(t,enCok-s,rasgele);if(s>=enCok){if(!rasgele)t[yer]=0;return s;}}
  t[yer]=0;return s;
}
O.ekle({id:'sudoku',ad:'Sudoku',tur:'zeka',renk:'#4a6d8c',nasil:'Sayıyı karenin üstüne sürükle ya da kareye, sonra sayıya dokun. Her satır, sütun ve kalın karede 1-9 birer kez olsun.',
ikon:'<rect x="12" y="12" width="76" height="76" fill="#f2f5f7"/><path d="M37 12v76M63 12v76M12 37h76M12 63h76" stroke="#0a1016" stroke-width="4"/><g fill="#0a1016" font-size="22" font-weight="bold" font-family="sans-serif" text-anchor="middle"><text x="24" y="33">5</text><text x="50" y="58">3</text><text x="76" y="83">9</text><text x="76" y="33" fill="#e8503f">1</text></g>',
basla:function(a){
  var c=O.dizi(81,0);coz(c,1,true);
  var t=c.slice(),sil=[38,46,53][a.z];
  O.karistir(O.dizi(81,function(i){return i;})).forEach(function(i){if(!sil)return;var v=t[i];t[i]=0;if(coz(t.slice(),2)>1)t[i]=v;else sil--;});
  var sabit=t.map(Boolean),sec=t.indexOf(0),hata=0;
  var g=a.izgara(9,9,function(i){sec=i;O.ses('tik');ciz();});
  g.h.forEach(function(e,i){var r=Math.floor(i/9),k=i%9;e.style.borderStyle='solid';e.style.borderColor='#0a1016';
    e.style.borderWidth=(r%3?1:4)+'px '+(k===8?4:0)+'px '+(r===8?4:0)+'px '+(k%3?1:4)+'px';});
  var p=O.el('tuslar',a.panel());p.style.gridTemplateColumns='1fr 1fr 1fr';
  var tus=[1,2,3,4,5,6,7,8,9].map(function(n){var e=O.el('tus',p,n);// Dokununca seçili kareye yazar, karenin üstüne sürüklenirse oraya bırakır
    var h=null,x0,y0;O.surukle(e,function(t,X,Y,ip){
      if(ip){if(h)h.remove();h=null;return;}if(a.bittiMi())return;if(t===0){x0=X;y0=Y;h=null;return;}
      function kare(){for(var i=0;i<81;i++){var r=g.h[i].getBoundingClientRect();if(X>=r.left&&X<r.right&&Y>=r.top&&Y<r.bottom)return i;}return -1;}
      if(!h&&t===1&&Math.hypot(X-x0,Y-y0)>22){h=O.el('hayalet',document.body,n);h.style.cssText='position:fixed;left:0;top:0;width:5rem;height:5rem;line-height:5rem;text-align:center;font-size:3.2rem;font-weight:bold;color:#0a1016;background:#ffb41f;border-radius:.8rem;box-shadow:0 .5rem 1.2rem rgba(0,0,0,.5);z-index:20;pointer-events:none';}
      if(!h){if(t===2)koy(n);return;}
      h.style.transform='translate('+X+'px,'+Y+'px) translate(-50%,-70%)';var i=kare();if(t===1){if(i>=0&&!sabit[i]&&i!==sec){sec=i;ciz();}return;}
      h.remove();h=null;if(i>=0&&!sabit[i]){sec=i;koy(n);}
    },true);return e;});
  var s=O.el('tus',p,'Sil');s.style.gridColumn='1 / 4';O.dokun(s,function(){koy(0);});
  function koy(n){
    if(a.bittiMi()||sabit[sec]||t[sec]===n)return;
    t[sec]=n;var yanlis=n&&n!==c[sec];if(yanlis)hata++;O.ses(yanlis?'kotu':'tik');ciz();g.h[sec].className='h';if(yanlis)a.halka(g.h[sec],'#e8503f',1.1);else if(n){a.halka(g.h[sec],'#3d9be0',.9);var R=Math.floor(sec/9),C=sec%9,B=R-R%3,D=C-C%3;[function(i){return i>=R*9&&i<R*9+9;},function(i){return i%9===C;},function(i){var r=Math.floor(i/9),k=i%9;return r>=B&&r<B+3&&k>=D&&k<D+3;}].forEach(function(f){var l=[];t.forEach(function(v,i){if(f(i))l.push(i);});if(l.every(function(i){return t[i]===c[i];})){O.ses('iyi');l.forEach(function(i,q){a.patla(g.h[i],'#3fbf7f',5,q*45);a.halka(g.h[i],'#3fbf7f',.7,q*45);});}});}
    if(t.every(function(v,i){return v===c[i];}))a.bitti('Çözdün!',hata?hata+' yanlışla tamamladın.':'Hiç yanlış yapmadın!',true);
  }
  function ciz(){
    var r=Math.floor(sec/9),k=sec%9;
    g.h.forEach(function(e,i){
      var v=t[i],R=Math.floor(i/9),C=i%9,yakin=R===r||C===k||(Math.floor(R/3)===Math.floor(r/3)&&Math.floor(C/3)===Math.floor(k/3));
      e.textContent=v||'';e.style.color=sabit[i]?'#0a1016':v===c[i]?'#1f6fb2':'#c92a2a';
      e.style.background=i===sec?'#ffb41f':v&&v===t[sec]?'#ffdf9a':yakin?'#dbe8f3':'#fbfaf5';
    });
    tus.forEach(function(e,i){e.className='tus'+(t.filter(function(v,j){return v===i+1&&v===c[j];}).length===9?' sonuk':'');});
    a.durum('Boş: '+t.filter(function(v){return !v;}).length+' &nbsp; Yanlış: '+hata);
  }
  g.el.style.boxShadow='0 0 0 .5rem #2c4a66,0 0 0 .7rem #6f93b3,0 .9rem 2rem .5rem rgba(0,0,0,.5)';ciz();
}});
})();
