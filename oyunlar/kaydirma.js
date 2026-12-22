O.ekle({id:'kaydirma',ad:'Sayı Kaydırma',tur:'zeka',renk:'#5b7f95',nasil:'Boşluğun hizasındaki taşa dokun, kaysın. Sayıları sırala.',
ikon:[1,2,3,4,5,6,7,8].map(function(n,i){var x=12+i%3*26,y=12+Math.floor(i/3)*26;return '<rect x="'+x+'" y="'+y+'" width="24" height="24" rx="4" fill="#ffb41f"/><text x="'+(x+12)+'" y="'+(y+19)+'" font-size="19" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#0a1016">'+n+'</text>';}).join(''),
basla:function(a){
  var n=3+a.z,N=n*n,t=O.dizi(N,function(i){return(i+1)%N;}),hamle=0,b=N-1,i;
  function kay(i){ // boşlukla aynı satır ya da sütundaysa aradakileri kaydır
    var r=Math.floor(i/n),c=i%n,R=Math.floor(b/n),C=b%n;if(i===b||(r!==R&&c!==C))return false;
    var d=r===R?(c>C?1:-1):(r>R?n:-n);while(b!==i){t[b]=t[b+d];b+=d;t[b]=0;}return true;
  }
  function tamam(){return t.every(function(v,i){return v===(i+1)%N;});}
  do for(i=0;i<N*25;i++)kay(O.rast(N));while(tamam());
  var g=a.izgara(n,n,function(i){
    var e0=t.slice();if(!kay(i))return;hamle++;O.ses('tik');ciz();t.forEach(function(v,j){if(v&&v!==e0[j]){var o=e0.indexOf(v);a.gel(g.h[j],o%n-j%n,Math.floor(o/n)-Math.floor(j/n),.12);if(v===j+1){a.patla(g.h[j],'#3fbf7f',7,110);a.halka(g.h[j],'#3fbf7f',.75,110);}}});
    if(tamam())a.bitti('Sıraladın!',hamle+' hamlede. '+a.rekor(hamle,true),true);
  },'bosluklu');
  function ciz(){g.h.forEach(function(e,i){var v=t[i];e.textContent=v||'';e.style.background=v?(v===i+1?O.RENK.yesil:O.RENK.amber):O.RENK.koyu;e.style.color=v===i+1?'#062a17':'#3a2400';e.className='h'+(v?'':' oyuk');});a.durum('Hamle: '+hamle);}
  ciz();
}});
