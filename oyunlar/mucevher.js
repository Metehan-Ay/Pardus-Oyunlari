(function(){
var M=[['#e8503f','M50 10L88 38 74 84H26L12 38z','M50 10L66 42 34 42z'],['#3d9be0','M50 6L90 50 50 94 10 50z','M50 6L70 50 30 50z'],['#3fbf7f','M30 10h40l20 20v40L70 90H30L10 70V30z','M30 10h40L60 34H40z'],['#ffb41f','M50 12L92 84H8z','M50 12L64 56 36 56z'],['#9a78e8','M50 8L86 29v42L50 92 14 71V29z','M50 8L70 36 30 36z'],['#f2f5f7','M50 10a40 40 0 1 0 .1 0z','M50 10q20 8 14 30H36q-6-22 14-30z'],['#f58a3c','M16 16h68v68H16z','M16 16h68L64 38H36z']];
function svg(v,p){var m=M[v];return O.svg('<path d="'+m[1]+'" fill="'+m[0]+'" stroke="rgba(0,0,0,.35)" stroke-width="3"/><path d="'+m[2]+'" fill="rgba(255,255,255,.5)"/><path d="M50 50L90 60 70 92 30 92 10 60z" fill="rgba(0,0,0,.16)"/>'+(p?'<circle cx="50" cy="52" r="17" fill="#0a1016"/><path d="M50 40l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffd24a"/>':''));}
O.ekle({id:'mucevher',ad:'Mücevher',tur:'zeka',renk:'#6b2f62',nasil:'Taşı yanındakine doğru sürükle ya da iki taşa dokun, üçlü yap. Dörtlüden yıldızlı patlayan taş çıkar.',
ikon:[0,1,2,3].map(function(i){return '<g transform="translate('+(10+i%2*42)+' '+(10+Math.floor(i/2)*42)+') scale(.38)"><path d="'+M[i][1]+'" fill="'+M[i][0]+'"/><path d="'+M[i][2]+'" fill="rgba(255,255,255,.5)"/></g>';}).join(''),
basla:function(a){
  var N=[9,8,7][a.z],NN=N*N,T=6,t=[],yl=O.dizi(NN,false),sec=-1,mesgul=false,puan=0,hamle=28,hedef=2800,zincir=0,surdu=0,son0=-1;
  function rasgele(){do{t=[];for(var i=0;i<NN;i++){var y;do y=O.rast(T);while((i%N>1&&t[i-1]===y&&t[i-2]===y)||(i>=2*N&&t[i-N]===y&&t[i-2*N]===y));t.push(y);}}while(!var_());}
  function uclu(){var v={},g=[];for(var i=0;i<NN;i++)[[1,i%N],[N,Math.floor(i/N)]].forEach(function(y){if(y[1]>0&&t[i-y[0]]===t[i])return;var n=1;while(y[1]+n<N&&t[i+n*y[0]]===t[i])n++;if(n>2&&t[i]>=0){var l=[];for(var k=0;k<n;k++){v[i+k*y[0]]=1;l.push(i+k*y[0]);}g.push(l);}});return{v:v,g:g};}
  function degis(i,j){var x=t[i];t[i]=t[j];t[j]=x;x=yl[i];yl[i]=yl[j];yl[j]=x;}
  function var_(){for(var i=0;i<NN;i++)for(var k=0;k<2;k++){var j=i+(k?N:1);if(j>NN-1||(!k&&i%N===N-1))continue;degis(i,j);var u=uclu().g.length;degis(i,j);if(u)return true;}return false;}
  function bas(i){
    if(mesgul)return;
    if(sec<0||sec===i){sec=sec===i?-1:i;isaret();O.ses('tik');return;}
    var f=Math.abs(sec-i),kom=f===N||(f===1&&Math.floor(sec/N)===Math.floor(i/N));if(!kom){sec=i;isaret();return;}
    var j=sec;sec=-1;isaret();mesgul=true;degis(i,j);boya(i);boya(j);a.kaydir(g,i,j,150);a.kaydir(g,j,i,150);
    a.sure(function(){if(uclu().g.length){hamle--;zincir=0;patlat([i,j]);}else{degis(i,j);boya(i);boya(j);a.kaydir(g,i,j,150);a.kaydir(g,j,i,150);O.ses('kotu');a.sure(function(){mesgul=false;},160);}},190);
  }
  var g=a.izgara(N,N,bas);g.el.classList.add('pirilti');
  a.tasi(g,function(){},null,function(i,j){if(mesgul||surdu===Date.now())return;var dx=j%N-i%N,dy=(Math.floor(j/N)-Math.floor(i/N));if(sec!==i&&sec>=0||t[i]<0)return;if(sec<0){if(son0===i)return;sec=i;}son0=i;bas(Math.abs(dx)>=Math.abs(dy)?i+(dx>0?1:-1):i+(dy>0?N:-N));a.sure(function(){son0=-1;},200);});
  g.h.forEach(function(e,i){e.style.background=(i%N+Math.floor(i/N))%2?'#1b1730':'#251f42';e.style.padding='calc(var(--h)*.07)';});
  function isaret(){g.h.forEach(function(e,i){e.style.boxShadow=i===sec?'inset 0 0 0 calc(var(--h)*.07) #ffb41f':'none';});}
  function boya(i){g.h[i].innerHTML=t[i]<0?'':'<div style="width:100%;height:100%">'+svg(t[i],yl[i])+'</div>';}
  function yaz(){a.durum('Puan: '+puan+' / '+hedef+' &nbsp; Hamle: '+hamle);}
  function patlat(yer){
    var u=uclu();if(!u.g.length){son();return;}zincir++;
    var sil=u.v,yeni=[];u.g.forEach(function(l){if(l.length>3){var y=l.filter(function(i){return yer&&yer.indexOf(i)>=0;})[0];yeni.push([y===undefined?l[1]:y,t[l[0]]]);}});
    var q=Object.keys(sil).map(Number);while(q.length){var i=q.pop();if(yl[i]){yl[i]=false;O.gurultu(.3,700,.5);a.salla();a.halka(g.h[i],'#ffd24a',2.2);a.patla(g.h[i],'#ff8a3c',16);for(var dy=-1;dy<2;dy++)for(var dx=-1;dx<2;dx++){var c=i%N+dx,r=Math.floor(i/N)+dy;if(c>=0&&c<N&&r>=0&&r<N&&!sil[r*N+c]){sil[r*N+c]=1;q.push(r*N+c);}}}}
    var n=Object.keys(sil).length;puan+=n*10*zincir;O.nota(380+zincir*90,.16);
    u.g.forEach(function(l){a.ucan(g.h[l[1]],'+'+l.length*10*zincir,'#ffd24a',.55);a.halka(g.h[l[1]],M[t[l[0]]][0],1.1);});if(zincir>1)a.ucan(g.el,'Zincir ×'+zincir,'#fff',.15,90);
    Object.keys(sil).forEach(function(i){a.patla(g.h[i],M[Math.max(0,t[i])][0],n>14?4:7);t[i]=-1;var e=g.h[i].firstChild;if(e){e.style.transition='transform .16s,opacity .16s';e.style.transform='scale(.2) rotate(50deg)';e.style.opacity=0;}});
    yeni.forEach(function(y){t[y[0]]=y[1];yl[y[0]]=true;});yaz();
    a.sure(function(){
      var dus=O.dizi(NN,0);for(var c=0;c<N;c++){var alt=N-1;for(var r=N-1;r>=0;r--){var i=r*N+c;if(t[i]>=0){if(alt!==r){t[alt*N+c]=t[i];yl[alt*N+c]=yl[i];t[i]=-1;yl[i]=false;dus[alt*N+c]=alt-r;}alt--;}}for(r=alt;r>=0;r--){t[r*N+c]=O.rast(T);yl[r*N+c]=false;dus[r*N+c]=alt+1;}}
      for(i=0;i<NN;i++){boya(i);if(dus[i]){var e=g.h[i].firstChild;g.h[i].style.overflow='visible';e.style.setProperty('--d',dus[i]);e.style.animation='dus '+(.1+dus[i]*.045)+'s ease-in';}}
      a.sure(function(){patlat();},300+Math.max.apply(null,dus)*25);
    },190);
  }
  function son(){
    mesgul=false;if(puan>=hedef)a.bitti('Hedefe ulaştın!','Puan: '+puan+', kalan hamle: '+hamle+'. '+a.rekor(puan),true);
    else if(hamle<=0)a.bitti('Hamlen bitti','Puan: '+puan+' / '+hedef,false);
    else if(!var_()){rasgele();for(var i=0;i<NN;i++){yl[i]=false;boya(i);}a.durum('Hamle kalmamıştı, taşlar karıldı');}
  }
  rasgele();for(var i=0;i<NN;i++)boya(i);yaz();
}});
})();
