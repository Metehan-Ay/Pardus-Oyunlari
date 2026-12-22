(function(){
var L=O.kelimeListe,ALF=O.kelimeAlf;
O.ekle({id:'kelime',ad:'Kelime Tahmini',tur:'kart',renk:'#3c7d8c',nasil:'Harflere dokunup gizli kelimeyi bul. Her yanlışta bir hak gider.',
ikon:'<g font-size="34" font-weight="bold" font-family="sans-serif" text-anchor="middle"><rect x="8" y="30" width="26" height="40" rx="4" fill="#f2f5f7"/><rect x="37" y="30" width="26" height="40" rx="4" fill="#1d2b38"/><rect x="66" y="30" width="26" height="40" rx="4" fill="#ffb41f"/><g fill="#0a1016"><text x="21" y="62">K</text><text x="79" y="62">Ş</text></g><text x="50" y="62" fill="#f2f5f7">?</text></g>',
basla:function(a){
  var HAK=[8,6,5][a.z],hep=[],se,tur,k,acik={},yanlis=0;
  Object.keys(L).forEach(function(t){L[t].split(' ').forEach(function(w){if(a.z===0?w.length>3&&w.length<7:a.z===1?w.length>4&&w.length<10:w.length>6)hep.push([t,w]);});});
  se=O.taze('kelime.'+a.z,hep.length)[0];O.goruldu('kelime.'+a.z,se,hep.length);tur=hep[se][0];k=hep[se][1]; // bitene kadar aynı kelime gelmez
  if(!a.z)acik[k[0]]=true; // kolayda ilk harf açık başlar
  var kok=O.el('',a.orta);kok.style.cssText='width:100%;text-align:center';
  var b=O.el('',kok),w=O.el('',kok),t=O.el('tuslar',kok);
  b.style.cssText='display:flex;justify-content:center;height:4.5rem;margin-bottom:1.5rem';
  w.style.cssText='display:flex;justify-content:center;margin:0.5rem 0 1.25rem';
  function yerles(){var yatay=a.orta.clientWidth>a.orta.clientHeight;t.style.gridTemplateColumns='repeat('+(yatay?10:6)+',1fr)';ciz();}
  function ciz(){
    b.innerHTML=O.dizi(HAK,function(i){return '<div style="width:4.5rem;height:4.5rem">'+O.svg('<path d="M50 88C8 56 10 18 32 18c10 0 16 8 18 14 2-6 8-14 18-14 22 0 24 38-18 70z" fill="'+(i<HAK-yanlis?'#e8503f':'#26384a')+'"/>'+(i<HAK-yanlis?'<path d="M22 38q1-10 11-11" stroke="rgba(255,255,255,.65)" stroke-width="6" fill="none" stroke-linecap="round"/>':''))+'</div>';}).join('');
    var g=Math.min(a.orta.clientWidth*.95/k.length,window.innerHeight*.17);
    w.innerHTML=k.split('').map(function(h){var g1=acik[h]||a.bittiMi()||yanlis>=HAK;return '<div class="harfkutu'+(acik[h]?' acik':g1?' kacti':'')+'" style="width:'+g*.86+'px;height:'+g+'px;margin:0 '+g*.05+'px;font-size:'+g*.64+'px">'+(g1?h:'')+'</div>';}).join('');
    a.durum('Konu: '+tur);
  }
  ALF.split('').forEach(function(h){
    var e=O.el('tus',t,h),basildi=false;
    O.dokun(e,function(){
      if(basildi||a.bittiMi())return;basildi=true;e.className='tus sonuk';
      if(k.indexOf(h)>=0){acik[h]=true;O.ses('iyi');a.patla(e,O.RENK.yesil,10);k.split('').forEach(function(c,i){if(c===h){a.patla(w.children[i],'#ffd24a',10,60);a.halka(w.children[i],'#ffd24a',.8,60);}});e.style.background=O.RENK.yesil;}else{yanlis++;O.ses('kotu');a.patla(b.children[HAK-yanlis],'#e8503f',16);a.salla();}
      ciz();
      if(yanlis>=HAK)a.bitti('Hakkın bitti','Kelime: '+k,false);
      else if(k.split('').every(function(h){return acik[h];}))a.bitti('Bildin!',k,true);
    });
  });
  a.boyut(yerles);
}});
})();
