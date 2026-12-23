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
O.ekle({id:'dortlu',ad:'Dörtlü Bağla',tur:'masa',iki:true,renk:'#2d5fa0',nasil:'Pulunu sütunun üstüne sürükleyip bırak ya da sütuna dokun. Dört pulu yan yana, üst üste ya da çapraz diz.',
ikon:[0,1,2,3,4,5,6,7,8].map(function(i){return '<circle cx="'+(22+i%3*28)+'" cy="'+(22+Math.floor(i/3)*28)+'" r="12" fill="'+['#17365f','#17365f','#ffb41f','#17365f','#ffb41f','#e8503f','#ffb41f','#e8503f','#e8503f'][i]+'"/>';}).join(''),
basla:function(a){
  var M,g=a.izgara(7,6);
  // Basılı tutarken pul sütunun üstünde parmağı izler ve düşeceği yeri gösterir, bırakınca düşer
  var pul=O.el('tas hayalet',document.body),sut=-1;pul.style.cssText='position:fixed;left:0;top:0;pointer-events:none;z-index:20;display:none;box-shadow:0 .5rem 1rem rgba(0,0,0,.5)';
  function iz(i){g.h.forEach(function(e,k){e.style.background=i>=0&&k%7===i%7?'rgba(255,255,255,.1)':'';if(k===i)e.style.background='rgba(255,255,255,.3)';});}
  O.surukle(g.el,function(t,X,_,ip){
    if(t===0)sut=M&&!M.kilitli&&!a.bittiMi()?0:-1;if(sut<0)return;
    var r=g.el.getBoundingClientRect(),b=g.h[0].offsetWidth,c=Math.max(0,Math.min(6,Math.floor((X-r.left)/r.width*7)));
    if(t===2||M.kilitli){pul.style.display='none';iz(-1);sut=-1;if(t===2&&!ip&&!M.kilitli&&!M.s.t[c]&&X>r.left-b&&X<r.right+b)M.oyna(c);return;}
    pul.className='tas hayalet p'+M.s.sira;pul.style.display='block';pul.style.width=pul.style.height=b*.8+'px';pul.style.transform='translate('+(Math.max(r.left,Math.min(r.right,X))-b*.4)+'px,'+(r.top-b*.62)+'px)';iz(M.s.t[c]?-1:yer(M.s.t,c));
  },true);
  var kp=a.kapat;a.kapat=function(){pul.remove();kp();};
  g.el.style.background='linear-gradient(#2f6dbd,#1f4d8a)';g.el.style.borderRadius='1rem';g.el.style.boxShadow='0 0 0 .55rem #1a4480,inset 0 .2rem 0 rgba(255,255,255,.25),0 1rem 2.2rem .5rem rgba(0,0,0,.5)';
  g.h.forEach(function(e){var dl=O.el('tas delik',e);dl.style.background='#0d1f38';});
  M=a.masa({K:K,s:{t:O.dizi(42,0),sira:0},adlar:['Kırmızı','Sarı'],d:[2,4,11],ciz:function(M){
    var d=dort(M.s.t),i=M.s.son;
    M.s.t.forEach(function(v,j){if(v&&j!==i&&g.h[j].firstChild.classList.contains('delik')){g.h[j].innerHTML='';O.el('tas p'+(v-1),g.h[j]);}}); // yarım maça dönünce
    if(i!==undefined){var e=g.h[i];e.innerHTML='';e.style.overflow='visible';var t=O.el('tas p'+(M.s.t[i]-1),e);
      t.style.setProperty('--d',Math.floor(i/7)+1);t.style.animation='dus '+(.09*(Math.floor(i/7)+1)+.08)+'s ease-in';a.halka(e,M.s.t[i]===1?'#e8503f':'#ffb41f',.8,90*(Math.floor(i/7)+1)+60);a.sure(function(){O.gurultu(.06,500,.5);},90*(Math.floor(i/7)+1)+60);}
    if(d){a.cizgi(g.h[d[0]],g.h[d[3]],'#fff',500);d.forEach(function(i,n){a.patla(g.h[i],M.s.t[i]===1?'#e8503f':'#ffb41f',12,540+n*90);});}
    if(d)d.forEach(function(i){g.h[i].firstChild.style.boxShadow='0 0 0 calc(var(--h)*.08) #f2f5f7';});
  }});
}});
})();
