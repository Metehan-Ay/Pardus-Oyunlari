/* Kaçış Odası, 8-11. bölümler: Müzede Gece, Firavunun Mezarı, Kale Kulesi, Ressamın Atölyesi.
   Yakın pencereler 1200x620 birimlik tek SVG'dir (22 birim = 1rem); renk geçişleri sahnedeki defs'ten gelir. */
(function(){
var M=Math;
function rs(i){var x=M.sin(i*127.1+31.7)*43758.5453;return x-M.floor(x);} // çizimde hep aynı kalan dağınıklık
function f1(n){return +n.toFixed(1);}
function duraklar(l){return l.map(function(q){return '<stop offset="'+q[0]+'" stop-color="'+q[1]+'"'+(q[2]===undefined?'':' stop-opacity="'+q[2]+'"')+'/>';}).join('');}
function rg(id,l,ek){return '<radialGradient id="'+id+'" '+(ek||'')+'>'+duraklar(l)+'</radialGradient>';}
function lg(id,l,ek){return '<linearGradient id="'+id+'" '+(ek||'x1="0" y1="0" x2="0" y2="1"')+'>'+duraklar(l)+'</linearGradient>';}
function elips(x,y,a,b,r,ek){return '<ellipse cx="'+f1(x)+'" cy="'+f1(y)+'" rx="'+a+'" ry="'+b+'" fill="'+r+'"'+(ek||'')+'/>';}
function grup(ic,ek){return '<g '+ek+'>'+ic+'</g>';}
function tuval(K,b){
  var g=K.ac(b),r=K.O.el('',g);r.style.width='54rem';r.style.maxWidth='100%';r.style.touchAction='none';
  return{g:g,r:r,ciz:function(ic){r.innerHTML=K.O.svg(ic,'0 0 1200 620').replace('<svg ','<svg class="kc-res" style="pointer-events:auto;height:27.9rem" ');},
    nok:function(X,Y){var m=r.firstChild.getScreenCTM();return[(X-m.e)/m.a,(Y-m.f)/m.d];},
    bul:function(e,n){var t=e.target&&e.target.closest?e.target.closest('['+n+']'):null;return t&&r.contains(t)?t.getAttribute(n):null;}};
}
// transform'u translate(x y) ile başlayan parçaları sürükler. fn(tip,ad,x,y): 'birak', 'dok' (kıpırdamadan bırakıldı) ya da 'iptal'
function tasima(K,t,n,fn){
  var ad=null,el,ox,oy,bx,by,gz;
  K.O.surukle(t.r,function(tip,X,Y,ip){
    var q=t.nok(X,Y);
    if(tip===0){var e=document.elementFromPoint(X,Y);e=e&&e.closest?e.closest('['+n+']'):null;ad=null;if(!e||!t.r.contains(e))return;ad=e.getAttribute(n);el=e;gz=false;bx=q[0];by=q[1];var m=/translate\(([-\d.]+) ([-\d.]+)\)/.exec(e.getAttribute('transform'));ox=+m[1];oy=+m[2];}
    if(ad===null)return;
    var dx=q[0]-bx,dy=q[1]-by;if(!gz&&M.abs(dx)+M.abs(dy)>14)gz=true;
    if(tip===1&&gz)el.setAttribute('transform',el.getAttribute('transform').replace(/translate\([^)]*\)/,'translate('+f1(ox+dx)+' '+f1(oy+dy)+')'));
    if(tip===2){var d=ad;ad=null;fn(ip?'iptal':gz?'birak':'dok',d,ox+dx,oy+dy);}
  },true);
}
// Taş örgü: derz çizgileri tek yolda, altına ince ışık
function orgu(x,y,w,h,bw,bh,koyu,acik,s){
  var d='',j=0,Y=y;for(;Y<y+h-4;Y+=bh,j++){d+='M'+x+' '+f1(Y)+'h'+w;for(var X=x+(j%2?bw/2:0)+rs(s+j)*bw*.3;X<x+w;X+=bw*(.8+rs(s+X+j)*.45))d+='M'+f1(X)+' '+f1(Y)+'v'+f1(M.min(bh,y+h-Y));}
  return '<path d="'+d+'" fill="none" stroke="'+koyu+'" stroke-width="4"/><path d="'+d+'" transform="translate(2 3)" fill="none" stroke="'+acik+'" stroke-width="1.5" opacity=".5"/>';
}
// Sahne: dokunmaya açık katman
function sahne(ic){return '<clipPath id="o2sh"><rect width="1400" height="860"/></clipPath><g pointer-events="auto" clip-path="url(#o2sh)">'+ic+'</g>';}
function sus(ic){return '<g pointer-events="none">'+ic+'</g>';}

/* ---- 10. Kale Kulesi: parşömen → kalkan dizisi → at taşı → satranç masası → dişliler; vitraydaki anahtar → sandık → kol; ikisi çarkta birleşir → parmaklık ---- */
O.kacisOda(10,function(K){
  var z=K.z,O=K.O,kutu=K.kutu,top=K.top,yazi=K.yazi,yol=K.yol,yer=K.yer,tasi=K.tasi,de=K.de;
  /* Kalkanlar ve kurallar */
  var AD=['Kule','Taç','Balık','Ağaç','Hilal','Güneş'],IN=['kulenin','tacın','balığın','ağacın','hilalin','güneşin'],kn=[4,5,6][z],hep=[],dizi_,kural=[],asma,kalkanTamam=false,atVar=0;
  (function per(l,k){if(!k.length){hep.push(l);return;}k.forEach(function(x){per(l.concat(x),k.filter(function(y){return y!==x;}));});})([],O.dizi(kn,function(i){return i;}));
  function kurallar(p){ // p dizisi için doğru olan bütün cümleler
    var l=[],y=[];p.forEach(function(k,i){y[k]=i;});function ek(ag,m,f){l.push([ag,m,f]);}
    p.forEach(function(a){
      if(y[a]===0)ek(3,AD[a]+' en solda.',function(q){return q[0]===a;});else ek(1,AD[a]+' en solda değil.',function(q){return q[0]!==a;});
      if(y[a]===kn-1)ek(3,AD[a]+' en sağda.',function(q){return q[kn-1]===a;});else ek(1,AD[a]+' en sağda değil.',function(q){return q[kn-1]!==a;});
      p.forEach(function(b){
        if(a===b)return;var d=y[a]-y[b];function f(s){return function(q){return s(q.indexOf(a)-q.indexOf(b));};}
        if(d===1)ek(3,AD[a]+', '+IN[b]+' hemen sağında.',f(function(d){return d===1;}));if(d===-1)ek(3,AD[a]+', '+IN[b]+' hemen solunda.',f(function(d){return d===-1;}));
        if(d<-1)ek(2,AD[a]+', '+IN[b]+' solunda bir yerde.',f(function(d){return d<0;}));
        if(a<b){var k=AD[a]+' ile '+AD[b].toLocaleLowerCase('tr');if(d===1||d===-1)ek(2,k+' yan yana.',f(function(d){return d===1||d===-1;}));else ek(1,k+' yan yana değil.',f(function(d){return d!==1&&d!==-1;}));if(d===2||d===-2)ek(2,k+' arasında tek kalkan var.',f(function(d){return d===2||d===-2;}));}
      });
    });return l;
  }
  function tekMi(l){var s=0;for(var i=0;i<hep.length;i++){var ok=true;for(var j=0;j<l.length;j++)if(!l[j][2](hep[i])){ok=false;break;}if(ok&&++s>1)return false;}return s===1;}
  (function(){
    for(;;){
      dizi_=hep[O.rast(hep.length)];var l=K.kar(kurallar(dizi_),9+kn),i=0;if(!tekMi(l))continue;
      while(i<l.length){var k=l.slice(0,i).concat(l.slice(i+1));if(tekMi(k))l=k;else i++;}
      var g=l.filter(function(q){return q[0]===3;}).length;if(l.length<3||l.length>[4,5,6][z]||g>[2,2,2][z])continue;kural=l.map(function(q){return q[1];});break;
    }
    do asma=K.kar(dizi_,kn);while(asma.join()===dizi_.join());
  })();
  function kalkan(k){ // 100x120
    var c=[['#b8322e','#7d1a1a'],['#2a5fae','#163a74'],['#1f8a86','#0f5452'],['#e2b23a','#a87a14'],['#5a3a8c','#351f5c'],['#e6e2d6','#b3ac98']][k],r=k===3?'#2c5a2a':k===5?'#c8622a':'#f6e3a8',
      s=['<path d="M30 88V46H26V28H36V36H44V28H56V36H64V28H74V46H70V88z" fill="'+r+'"/><path d="M42 88V70a8 8 0 0 1 16 0V88z" fill="'+c[1]+'"/>','<path d="M20 78L14 36L34 54L50 26L66 54L86 36L80 78z" fill="'+r+'"/><circle cx="50" cy="24" r="6" fill="'+r+'"/><circle cx="14" cy="34" r="5" fill="'+r+'"/><circle cx="86" cy="34" r="5" fill="'+r+'"/><path d="M24 70h52" stroke="'+c[1]+'" stroke-width="4"/>',
      '<path d="M14 56Q42 24 68 52L88 36V80L68 62Q42 90 14 56z" fill="'+r+'"/><circle cx="32" cy="52" r="4" fill="'+c[1]+'"/><path d="M46 42q8 14 0 30" stroke="'+c[1]+'" stroke-width="4" fill="none"/>','<path d="M45 94V74H55V94z" fill="#6b3d1c"/><circle cx="50" cy="38" r="18" fill="'+r+'"/><circle cx="34" cy="56" r="16" fill="'+r+'"/><circle cx="66" cy="56" r="16" fill="'+r+'"/><circle cx="50" cy="62" r="15" fill="'+r+'"/>',
      '<path d="M62 22A34 34 0 1 0 78 76A28 28 0 1 1 62 22z" fill="'+r+'"/>','<g stroke="'+r+'" stroke-width="7" stroke-linecap="round"><path d="M50 18v10M50 82v10M14 55h10M76 55h10M24 30l7 7M69 73l7 7M24 80l7-7M69 37l7-7"/></g><circle cx="50" cy="55" r="19" fill="'+r+'"/>'][k];
    return '<path d="M6 8Q50 18 94 8V58Q92 98 50 118Q8 98 6 58z" transform="translate(3 6)" fill="#000" opacity=".35"/><path d="M6 8Q50 18 94 8V58Q92 98 50 118Q8 98 6 58z" fill="'+c[0]+'" stroke="#d9c07a" stroke-width="6"/><path d="M50 14Q74 14 91 11V58Q88 94 50 114z" fill="'+c[1]+'" opacity=".55"/>'+s+'<path d="M12 16Q30 20 44 19Q20 40 14 66z" fill="#fff" opacity=".22"/>';
  }
  /* Anahtar dişleri */
  var dn=4+z,db=z?5:4,dis;do dis=O.dizi(dn,function(){return 1+O.rast(db);});while(dis.every(function(d){return d===dis[0];})||dis.join()===O.dizi(dn,1).join());
  var sandik=0;
  function anahtarC(b,on){ // sap solda; dişler aşağı, her basamak 1 birim=44
    var X=function(i){return 190+i*[108,88,74][z];},w=[60,52,46][z],d='M150 0H'+(X(dn-1)+w+34)+'V44H'+(X(dn-1)+w);for(var i=dn-1;i>=0;i--)d+='V'+(44+dis[i]*44)+'H'+X(i)+'V44H'+(i?X(i-1)+w:150);
    return tasi(0,0,b,(on?O.dizi(db,function(k){return yol('M150 '+(88+k*44)+'H'+(X(dn-1)+w+34),0,3,'rgba(20,24,50,.75)');}).join(''):'')+'<circle cx="80" cy="22" r="62" fill="none" stroke="#141832" stroke-width="42"/><circle cx="80" cy="22" r="62" fill="none" stroke="#ffc83a" stroke-width="30"/>'+yol(d+'z','url(#o10an)',6,'#141832')+yol('M160 10H'+(X(dn-1)+w+24),0,6,'#fff3b8'));
  }
  function kral(){ // 300x380 vitray büst
    var k=' stroke="#141832" stroke-width="6" stroke-linejoin="round"';
    return '<path d="M0 380Q10 262 96 240H204Q290 262 300 380z" fill="#b22c3e"'+k+'/><path d="M96 240Q70 300 90 380H210Q230 300 204 240z" fill="#d94c55"'+k+'/><path d="M84 246Q150 300 216 246L226 276Q150 336 74 276z" fill="#f4ecd8"'+k+'/><path d="M110 262l6 12M150 280v14M190 262l-6 12" stroke="#141832" stroke-width="6"/><path d="M76 120Q60 210 92 248Q120 200 150 200Q180 200 208 248Q240 210 224 120z" fill="#8a4a1e"'+k+'/><path d="M96 110H204V176Q200 226 150 232Q100 226 96 176z" fill="#f0c49a"'+k+'/><path d="M100 178Q126 196 150 184Q174 196 200 178Q206 262 150 270Q94 262 100 178z" fill="#a35a26"'+k+'/><path d="M130 206q20 12 40 0" stroke="#5b1a14" stroke-width="7" fill="none"/><path d="M116 142h18M166 142h18" stroke="#141832" stroke-width="8" stroke-linecap="round"/><path d="M150 146v26h-8" stroke="#141832" stroke-width="5" fill="none"/><path d="M80 116L66 34L108 74L150 14L192 74L234 34L220 116z" fill="#ffc83a"'+k+'/><path d="M78 112H222V92H76z" fill="#ff9a2e"'+k+'/><circle cx="150" cy="70" r="11" fill="#2f86d6"'+k+'/><circle cx="110" cy="102" r="6" fill="#d42f2a"/><circle cx="150" cy="102" r="6" fill="#d42f2a"/><circle cx="190" cy="102" r="6" fill="#d42f2a"/>';
  }
  /* Satranç atı: basılan kare çöker, bütün kalkanlara uğranır */
  var BN=[5,5,6][z],HM=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],atYol,engel={},hedefK=[],masa=0;
  function gider(i,ok){var x=i%BN,y=M.floor(i/BN),l=[];HM.forEach(function(d){var X=x+d[0],Y=y+d[1];if(X>=0&&Y>=0&&X<BN&&Y<BN&&ok(Y*BN+X))l.push(Y*BN+X);});return l;}
  (function(){
    var uz=[6,8,11][z];for(;;){var y=[O.rast(BN*BN)],v={};v[y[0]]=1;while(y.length<uz){var l=gider(y[y.length-1],function(j){return !v[j];});if(!l.length)break;l=l[O.rast(l.length)];v[l]=1;y.push(l);}
      if(y.length<uz)continue;atYol=y;var ic=K.kar(y.slice(2,-1),2+z);hedefK=ic.concat(y[uz-1]);O.dizi(BN*BN,function(i){return i;}).forEach(function(i){if(!v[i]&&O.rast(100)<[30,38,40][z])engel[i]=1;});return;}
  })();
  /* Dişliler: miller sabit, hangi dişlinin hangi mile oturacağı aralıktan çıkar */
  var U=17,mn=3+z,mil,yc,tepsi,cark=0,kol=0,disli=0,acildi=false;
  (function(){
    for(;;){
      yc=O.dizi(mn+2,function(){return 2+O.rast(4);});var c={};yc.slice(1,-1).forEach(function(r){c[r]=1;});if(Object.keys(c).length<(z?3:2))continue;
      var x=70+yc[0]*U,y=130+O.rast(120),l=[[x,y]],ok=true;
      for(var i=1;i<yc.length&&ok;i++){var d=(yc[i]+yc[i-1])*U,a=(i%2?1:-1)*(10+O.rast(48))*M.PI/180*(O.rast(4)?1:-1);x+=M.cos(a)*d;y+=M.sin(a)*d;var r=yc[i]*U+10;if(x+r>1185||y-r<12||y+r>388)ok=false;l.push([x,y]);for(var j=0;j<i-1&&ok;j++)if(M.sqrt(M.pow(l[j][0]-x,2)+M.pow(l[j][1]-y,2))<(yc[i]+yc[j])*U+18)ok=false;}
      if(!ok)continue;tepsi=yc.slice(1,-1);if(z)tepsi.push(2+O.rast(4));var w=0;tepsi.forEach(function(r){w+=2*M.max(50,r*U+8)+10;});if(w>1160){tepsi=yc.slice(1,-1);w=0;tepsi.forEach(function(r){w+=2*M.max(50,r*U+8)+10;});if(w>1160)continue;}
      var o=(1200-x-70)/2;mil=l.map(function(p){return[p[0]+M.max(0,o),p[1]];});K.kar(tepsi,0);O.karistir(tepsi);return;
    }
  })();
  function disliC(r,faz,renk){ // r birim yarıçap, merkez 0,0
    var R=r*U,N=r*5,d='',i;for(i=0;i<N;i++)[[-.27,-7],[-.15,7],[.15,7],[.27,-7]].forEach(function(q){var a=faz+(i+q[0])*2*M.PI/N;d+=(d?'L':'M')+f1(M.cos(a)*(R+q[1]))+' '+f1(M.sin(a)*(R+q[1]));});
    var c=renk||['#c98a34','#a9b2bd','#c0683a','#d9b13e'][r-2],s='<path d="'+d+'z" fill="'+c+'" stroke="#2a1c0c" stroke-width="3" stroke-linejoin="round"/>'+top(0,0,R-12,'none',' stroke="rgba(255,255,255,.4)" stroke-width="4"');
    if(r>2)s+=O.dizi(r+1,function(k){var a=faz+k*2*M.PI/(r+1);return top(f1(M.cos(a)*R*.56),f1(M.sin(a)*R*.56),f1(R*.17),'#2a1c0c',' opacity=".75"');}).join('');
    return s+top(0,0,15,'#3a2a18')+top(0,0,8,'#e6d3a0');
  }
  K.esya('at','At taşı','<path d="M24 92Q22 82 32 80Q34 62 46 52L28 56Q18 58 18 48Q22 30 40 22L42 8L54 18Q80 26 78 58Q76 72 72 80Q80 82 78 92z" fill="#efe3c8" stroke="#4a3a24" stroke-width="4"/><path d="M58 24Q70 36 68 56" stroke="#a8946c" stroke-width="5" fill="none"/><circle cx="42" cy="34" r="4" fill="#4a3a24"/>');
  K.esya('disliler','Dişliler',tasi(38,44,.5,disliC(3,0)).replace('scale(0.5)','scale(.62)')+tasi(72,70,.52,disliC(2,.2)));
  K.esya('kol','Çevirme kolu','<path d="M22 78L62 38V18" fill="none" stroke="#20262e" stroke-width="17" stroke-linejoin="round" stroke-linecap="round"/><path d="M22 78L62 38V18" fill="none" stroke="#8f9cab" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><rect x="50" y="4" width="26" height="30" rx="8" fill="#a8683a" stroke="#4a2810" stroke-width="3"/><circle cx="22" cy="78" r="13" fill="#5b6875" stroke="#20262e" stroke-width="4"/><rect x="17" y="73" width="10" height="10" fill="#20262e"/>');
  function yT(y,x){return y+(380-y)*.2*(1-M.pow((x-700)/700,2));}
  function zirh(){ // 170x440
    var k=' stroke="#2a313b" stroke-width="3" stroke-linejoin="round"',f=' fill="url(#o10mt)"';
    return elips(85,436,90,13,'#000',' opacity=".45"')+'<path d="M52 260L44 410H26V426H78V410L82 270zM118 260L126 410H144V426H92V410L88 270z"'+f+k+'/><circle cx="50" cy="336" r="15"'+f+k+'/><circle cx="120" cy="336" r="15"'+f+k+'/><path d="M46 224L36 286Q84 306 134 286L124 224z" fill="#8a2430"'+k+'/><path d="M60 230v62M85 230v68M110 230v62" stroke="#5b1420" stroke-width="4"/><path d="M34 112Q84 92 136 112Q146 176 124 228H46Q24 176 34 112z"'+f+k+'/><path d="M85 106V228M48 150Q84 168 122 150" stroke="#5b6875" stroke-width="3" fill="none"/><path d="M34 112Q2 116 6 152Q26 158 42 146zM136 112Q168 116 164 152Q144 158 128 146z"'+f+k+'/><path d="M10 156L16 232L34 236L36 152zM160 156L154 232L136 236L134 152z"'+f+k+'/><circle cx="26" cy="246" r="14"'+f+k+'/><circle cx="144" cy="246" r="14"'+f+k+'/><path d="M56 92Q46 30 85 26Q124 30 114 92Q86 112 56 92z"'+f+k+'/><path d="M58 60H112V72H58z" fill="#0e1218"/><path d="M85 60V104M70 82v10M100 82v10M76 80v14M94 80v14" stroke="#2a313b" stroke-width="3"/><path d="M85 28Q70-6 104-2Q136 4 138 44Q120 20 98 24z" fill="#b8322e" stroke="#5b1420" stroke-width="3"/><path d="M46 124Q40 160 52 200" stroke="#fff" stroke-width="5" fill="none" opacity=".5"/>';
  }
  function parmak(y){return O.dizi(6,function(i){return kutu(82+i*42,y,11,420,'#20262e')+kutu(84+i*42,y,3,420,'#7c8896')+yol('M'+(82+i*42)+' '+(y+420)+'h11l-5.500 22z','#20262e');}).join('')+[60,150,240,330].map(function(d){return kutu(72,y+d,236,12,'#2b333d')+kutu(72,y+d,236,3,'#7c8896')+O.dizi(6,function(i){return top(87+i*42,y+d+6,4,'#a9b4c0');}).join('');}).join('');}
  return{gizli:{dizi:dizi_,kural:kural,dis:dis,db:db,yol:atYol,hedef:hedefK,engel:engel,BN:BN,yc:yc,mil:mil,tepsi:tepsi},ad:'Kale Kulesi',giris:'Parmaklık arkanızdan indi.',
  ciz:function(){
    var d='',y,j=0,x,w=700;for(y=-20;y<700;y+=58,j++){d+='M0 '+f1(y)+'Q700 '+f1(y+(380-y)*.4)+' 1400 '+f1(y);for(x=(j%2)*50+rs(j)*30;x<1400;x+=112*(1-.35*M.pow((x-w)/w,2))*(.85+rs(x+j)*.3))d+='M'+f1(x)+' '+f1(yT(y,x))+'L'+f1(x)+' '+f1(yT(y+58,x));}
    return sahne('<defs>'+lg('o10dv',[[0,'#2f3436'],[.22,'#6f7a78'],[.5,'#a3aea6'],[.78,'#6f7a78'],[1,'#2b3032']],'x1="0" y1="0" x2="1" y2="0"')+lg('o10ze',[[0,'#7e8a84'],[1,'#3a4243']])+lg('o10mt',[[0,'#6f7c8a'],[.3,'#eef3f8'],[.55,'#a3b0bd'],[1,'#4b5663']],'x1="0" y1="0" x2="1" y2="0"')+lg('o10ah',[[0,'#8f5f34'],[.5,'#6b4220'],[1,'#432710']])+lg('o10an',[[0,'#ffe07a'],[1,'#f0a01e']])+lg('o10gk',[[0,'#6fb4e6'],[.7,'#d6ecf6'],[1,'#f6e9c4']])+rg('o10is',[[0,'#fff6d6',.75],[.5,'#ffe7a8',.25],[1,'#ffe7a8',0]])+lg('o10h1',[[0,'#ffcf4a',.5],[1,'#ff9a2e',.05]])+lg('o10h2',[[0,'#e2473b',.45],[1,'#e2473b',.04]])+lg('o10h3',[[0,'#3d8be0',.5],[1,'#3d8be0',.05]])+lg('o10ka',[[0,'#0d1012',.55],[.3,'#0d1012',0],[.75,'#0d1012',0],[1,'#0d1012',.6]],'x1="0" y1="0" x2="1" y2="0"')+lg('o10ps',[[0,'#f6e6bc'],[1,'#d3b67c']])+
      '<clipPath id="o10vc"><path d="M596 470V200Q596 96 700 66Q804 96 804 200V470z"/></clipPath><clipPath id="o10kc"><path d="M74 690V370A116 116 0 0 1 306 370V690z"/></clipPath></defs>'+
      kutu(0,0,1400,720,'url(#o10dv)')+O.dizi(34,function(i){var x=rs(i)*1300,y=rs(i+60)*560+20;return kutu(f1(x),f1(yT(y,x)),96,50,i%2?'#d6ddcf':'#39423f',6,' opacity=".13"');}).join('')+'<path d="'+d+'" fill="none" stroke="#2c3334" stroke-width="4"/><path d="'+d+'" transform="translate(2 3)" fill="none" stroke="#e3eadd" stroke-width="1.5" opacity=".4"/>'+
      // Tavan kirişleri
      yol('M0 0H1400V30Q700 118 0 30z','#33200f')+O.dizi(9,function(i){var x=i*175;return yol('M'+(x-22)+' 0H'+(x+22)+'L'+f1(700+(x-700)*.8+13)+' '+f1(74-M.pow((x-700)/700,2)*40)+'H'+f1(700+(x-700)*.8-13)+'z','#7a4d28',2,'#2a180a');}).join('')+yol('M0 30Q700 118 1400 30V46Q700 136 0 46z','#5b3618',2,'#2a180a')+
      // Zemin
      yol('M0 680Q700 560 1400 680V860H0z','url(#o10ze)')+[[560,40],[420,95],[270,150]].map(function(q){return '<ellipse cx="700" cy="880" rx="'+(q[0]*2)+'" ry="'+(260-q[1])+'" fill="none" stroke="#343c3d" stroke-width="4" opacity=".8"/>';}).join('')+O.dizi(13,function(i){var a=(i-6)*.24;return yol('M'+f1(700+M.sin(a)*1150)+' '+f1(900-M.cos(a)*285)+'L'+f1(700+M.sin(a)*420)+' 860',0,3,'rgba(40,48,49,.6)');}).join('')+yol('M0 680Q700 560 1400 680V700Q700 580 0 700z','rgba(0,0,0,.35)')+
      // Vitray
      yer('vitray',yol('M572 490V196Q572 76 700 42Q828 76 828 196V490z','#c3ccc0',4,'#343c3d')+'<g clip-path="url(#o10vc)">'+kutu(590,60,220,420,'#2f6fc0')+O.dizi(24,function(i){return kutu(596+i%4*52,60+M.floor(i/4)*70,52,70,['#3d8be0','#2a5fae','#5aa8ff','#6d4ab8','#2f7fd0'][M.floor(rs(i)*5)],0,' stroke="#141832" stroke-width="4"');}).join('')+tasi(610,120,.6,kral())+kutu(596,352,208,118,'#173a74',0,' stroke="#141832" stroke-width="5"')+tasi(604,378,1,anahtarC([.31,.29,.28][z]))+'</g>'+yol('M596 470V200Q596 96 700 66Q804 96 804 200V470z','none',7,'#141832')+kutu(560,486,280,18,'#d6ddcf',4)+kutu(560,500,280,6,'#4b5553',3))+
      sus(yol('M600 480L660 480L560 840H330z','url(#o10h3)')+yol('M664 480H730L800 850H590z','url(#o10h1)')+yol('M738 480H800L1040 800L900 850z','url(#o10h2)'))+
      // Parmaklıklı kapı
      yer('kapi',yol('M38 704V370A152 152 0 0 1 342 370V704z','#8a958e',4,'#2c3334')+O.dizi(9,function(i){var a=M.PI*(1-i/8);return yol('M'+f1(190+M.cos(a)*118)+' '+f1(368-M.sin(a)*118)+'L'+f1(190+M.cos(a)*150)+' '+f1(368-M.sin(a)*150),0,4,'#2c3334');}).join('')+'<g clip-path="url(#o10kc)">'+kutu(70,240,240,460,'url(#o10gk)')+top(236,330,120,'url(#o10is)')+yol('M70 560Q130 500 190 540T310 520V700H70z','#7fae6c')+yol('M70 600Q160 560 310 600V700H70z','#5a8a4e')+yol('M150 700L176 578H204L232 700z','#d6bd8c')+yol('M96 556v-60h14v12h10v-12h14v12h10v-12h14v60z','#8f9aa4')+parmak(acildi?-110:240)+'</g>'+yol('M74 690V370A116 116 0 0 1 306 370V690',0,6,'#2c3334'))+
      // Çark
      yer('cark',elips(436,722,96,13,'#000',' opacity=".4"')+yol('M366 716L386 470H486L506 716H478L470 640H402L394 716z','url(#o10ah)',3,'#2a180a')+kutu(374,462,124,18,'#8f5f34',4)+yol('M436 470V250Q436 200 380 200H330',0,12,'#20262e')+yol('M436 470V250Q436 200 380 200H330',0,5,'#8f9cab').replace('/>',' stroke-dasharray="12 7"/>')+(disli?tasi(410,556,.62,disliC(4,0))+tasi(462,606,.56,disliC(3,.3)):top(410,556,13,'#20262e')+top(410,556,6,'#a9b4c0')+top(462,606,13,'#20262e')+top(462,606,6,'#a9b4c0')+tasi(438,520,.3,disliC(5,0,'#6f7c8a')))+(kol?tasi(446,540,.78,K.ESYA.kol[1]):''))+
      // Kalkanlar
      yer('kalkanlar',kutu(858,112,400,18,'url(#o10ah)',5)+kutu(858,112,400,4,'#c08a54',3)+(kalkanTamam?kutu(1226,150,0,0,'none'):'')+asma.map(function(k,i){var w=396/kn,X=860+i*w+w/2;return yol('M'+X+' 122V146',0,5,'#20262e')+tasi(f1(X-[42,36,31][z]),144,[.84,.72,.62][z],kalkan(k));}).join(''))+
      // Parşömen ve gizli göz
      yer('parsomen',yol('M900 320Q980 312 1060 320L1056 476Q980 486 904 476z','url(#o10ps)',3,'#8a6a34')+kutu(888,308,184,20,'#c9a968',10,' stroke="#8a6a34" stroke-width="3"')+kutu(892,468,176,20,'#c9a968',10,' stroke="#8a6a34" stroke-width="3"')+O.dizi(5,function(i){return yol('M920 '+(350+i*24)+'q20-5 40 0t40 0 '+(i%2?'20':'38')+' 0',0,5,'#6b4a20');}).join('')+top(980,318,8,'#b8322e'))+
      yer('goz',kutu(1098,318,96,112,'#343c3d',6)+(kalkanTamam?kutu(1106,326,80,96,'#101415',4)+(atVar?'':tasi(1110,334,.72,K.ESYA.at[1])):kutu(1106,326,80,96,'#87928b',4)+yol('M1112 416V332H1180',0,3,'#e3eadd')+tasi(1126,348,.4,kalkan(0)).replace(/fill="#b8322e"|fill="#7d1a1a"|fill="#f6e3a8"/g,'fill="#717c76"').replace('#d9c07a','#4b5553')))+
      // Sandık
      yer('sandik',elips(1036,770,150,15,'#000',' opacity=".45"')+(sandik?yol('M916 640L930 556H1142L1156 640z','#2a180a',3,'#20262e')+yol('M922 560Q926 516 960 512H1112Q1146 516 1150 560z','url(#o10ah)',3,'#2a180a'):yol('M912 650V612Q916 560 966 556H1106Q1156 560 1160 612V650z','url(#o10ah)',3,'#2a180a')+yol('M930 604Q936 576 970 572H1100',0,5,'#c08a54'))+kutu(908,644,256,116,'url(#o10ah)',5,' stroke="#2a180a" stroke-width="3"')+yol('M910 682H1162M910 722H1162',0,3,'#2a180a')+[934,1112].map(function(x){return kutu(x,sandik?644:560,26,sandik?116:200,'#4b5663',3)+kutu(x+3,sandik?646:562,5,sandik?112:194,'#a9b4c0',2)+top(x+13,664,5,'#dfe6ee')+top(x+13,742,5,'#dfe6ee');}).join('')+kutu(1006,630,60,68,'url(#o10an)',8,' stroke="#4a2c08" stroke-width="3"')+(sandik?'':top(1036,656,9,'#2a180a')+yol('M1036 658V680',0,8,'#2a180a')))+
      // Satranç masası
      yer('masa',elips(690,836,150,17,'#000',' opacity=".5"')+yol('M668 720H712L724 812L772 836H608L656 812z','url(#o10ah)',3,'#2a180a')+elips(690,700,168,46,'#432710')+elips(690,690,168,46,'#8f5f34')+elips(690,688,156,40,'#a87444')+'<g transform="matrix(1 0 0 .34 690 688) rotate(45)">'+kutu(-72,-72,144,144,'#2a180a',4)+O.dizi(25,function(i){return i%2?'':kutu(-66+i%5*26.4,-66+M.floor(i/5)*26.4,26.4,26.4,'#f0dcae');}).join('')+'</g>'+[[604,678,'#b8322e'],[648,664,'#2a5fae'],[774,680,'#e2b23a']].map(function(q){return yol('M'+(q[0]-11)+' '+(q[1]+18)+'h22l-6-10 2-16h3v-8h-4v4h-4v-4h-5v4h-4v-4h-4v8h3l2 16z',q[2],2,'#20140a');}).join('')+(masa?tasi(684,604,.82,K.ESYA.at[1]):''))+
      yer('zirh',tasi(1206,310,1.02,zirh()))+
      sus(kutu(0,0,1400,860,'url(#o10ka)')+O.dizi(16,function(i){return top(f1(560+rs(i+4)*340),f1(500+rs(i+44)*280),f1(1.5+rs(i)*2.2),'#fff8dc',' opacity=".7"');}).join('')));
  },
  is:{
    zirh:function(){de('Zırhın içi boş.');},
    parsomen:function(){var h=[92,82,70][z],n=kural.length;tuval(K,'Parşömen').ciz(kutu(0,0,1200,620,'#4b5553',18)+yol('M90 60Q600 36 1110 60L1100 560Q600 584 100 560z','url(#o10ps)',5,'#8a6a34')+kutu(64,30,1072,44,'#c9a968',22,' stroke="#8a6a34" stroke-width="5"')+kutu(64,546,1072,44,'#c9a968',22,' stroke="#8a6a34" stroke-width="5"')+kural.map(function(m,i){return yazi(600,328+(i-(n-1)/2)*h,42,m,'#4a2c10',' style="font-style:italic"');}).join('')+yol('M130 90l20 14M1060 530l18-16',0,4,'#a8874e'));},
    goz:function(){if(!kalkanTamam)de('Duvarda oynayan bir taş var.');else if(!atVar){atVar=1;K.ver('at');K.ciz();}else de('Göz boş.');},
    kalkanlar:function(){
      if(kalkanTamam){de('Kalkanlar yerinde.');return;}
      var t=tuval(K,'Kalkanlar'),w=1150/kn,b=[2.2,1.9,1.64][z],bit=false;function X(i){return 25+w*(i+.5);}
      function yz(){t.ciz(kutu(0,0,1200,620,'#7e8a84',18)+orgu(0,0,1200,620,200,104,'#3a4243','#cfd8cc',7)+kutu(0,60,1200,44,'url(#o10ah)')+kutu(0,60,1200,7,'#c08a54')+asma.map(function(_,i){return yol('M'+f1(X(i))+' 92V190',0,9,'#20262e');}).join('')+asma.map(function(k,i){return '<g data-p="'+i+'" transform="translate('+f1(X(i)-50*b)+' 170)"><g transform="scale('+b+')">'+kalkan(k)+'</g></g>';}).join('')+asma.map(function(_,i){return top(f1(X(i)),534,30,'#2c3334')+top(f1(X(i)),534,24,'#a3aea6');}).join('')+sus(asma.map(function(_,i){return yazi(f1(X(i)),545,30,i+1,'#1c2224');}).join('')));}yz();
      tasima(K,t,'data-p',function(tip,i,x){if(bit)return;i=+i;if(tip==='birak'){var j=M.max(0,M.min(kn-1,M.floor((x+50*b-25)/w)));if(j!==i){var q=asma[i];asma[i]=asma[j];asma[j]=q;O.gurultu(.1,1600,.4);}}yz();
        if(asma.join()===dizi_.join()){bit=true;K.oldu(t.r,function(){kalkanTamam=true;K.ciz();de('Duvardaki taş yana kaydı.');});}});
    },
    vitray:function(){tuval(K,'Vitray').ciz('<clipPath id="o10v2"><rect width="1200" height="620" rx="18"/></clipPath><g clip-path="url(#o10v2)">'+O.dizi(60,function(i){return kutu(i%10*120,M.floor(i/10)*104,120,104,['#3d8be0','#2a5fae','#5aa8ff','#6d4ab8','#2f7fd0'][M.floor(rs(i+5)*5)],0,' stroke="#141832" stroke-width="7"');}).join('')+top(230,250,260,'url(#o10is)')+tasi(20,60,1.45,kral())+kutu(470,120,730,400,'#173a74',0,' stroke="#141832" stroke-width="9"')+tasi(486,190,1,anahtarC(1.08,1))+'</g>'+kutu(4,4,1192,612,'none',16,' stroke="#141832" stroke-width="9"'));},
    sandik:function(){
      if(sandik){de('Sandık boş.');return;}
      var t=tuval(K,'Sandığın kilidi'),v=O.dizi(dn,1),bit=false,w=820/dn,s=null,y0=130,h=[88,70,70][z];function X(i){return 70+w*(i+.5);}
      function yz(){t.ciz(kutu(0,0,1200,620,'url(#o10ah)',18)+yol('M0 200H1200M0 410H1200',0,5,'#2a180a')+kutu(36,40,888,540,'url(#o10mt)',18)+kutu(36,40,888,540,'none',18,' stroke="#20262e" stroke-width="6"')+[[60,64],[900,64],[60,556],[900,556]].map(function(q){return top(q[0],q[1],9,'#39434e');}).join('')+
        v.map(function(k,i){return kutu(f1(X(i)-32),y0-40,64,h*db+96,'#161b21',14)+O.dizi(db,function(j){return kutu(f1(X(i)-32),y0+(j+1)*h-2,64,4,'#5b6875');}).join('')+kutu(f1(X(i)-20),y0-36,40,k*h+36,'url(#o10an)',5,' data-b="'+i+'"')+'<g data-c="'+i+'" transform="translate('+f1(X(i))+' '+(y0+k*h)+')">'+top(0,0,40,'#4a2c08')+top(0,0,34,'url(#o10an)')+yol('M-14-6h28M-14 6h28',0,5,'#7a5008')+'</g>';}).join('')+
        '<g data-k="1">'+top(1060,310,112,'#20262e')+top(1060,310,102,'url(#o10an)')+top(1060,310,74,'#5b3a08')+yol('M1060 250V370M1020 250H1100',0,30,'#ffe07a')+'</g>');}yz();
      O.surukle(t.r,function(tip,x,y){if(bit)return;var q=t.nok(x,y);
        if(tip===0){s=null;if(q[0]>940){if(v.join()===dis.join()){bit=true;K.oldu(t.r,function(){sandik=1;K.ver('kol');K.ciz();});}else{K.hata(t.r);v=O.dizi(dn,1);yz();}return;}if(q[0]>70&&q[0]<890)s=M.min(dn-1,M.floor((q[0]-70)/w));}
        if(s===null)return;var k=M.max(1,M.min(db,M.round((q[1]-y0)/h)));if(k!==v[s]){v[s]=k;O.nota(260+k*60,.04);t.r.querySelector('[data-b="'+s+'"]').setAttribute('height',k*h+36);t.r.querySelector('[data-c="'+s+'"]').setAttribute('transform','translate('+f1(X(s))+' '+(y0+k*h)+')');}if(tip===2)s=null;},true);
    },
    masa:function(){
      if(masa===2){de('Masanın çekmecesi boş.');return;}
      if(!masa){if(K.kullan('at')){masa=1;K.ciz();de('At masaya kondu.');}else de('Satranç masasında bir taş eksik.');return;}
      var t=tuval(K,'Satranç masası'),h=580/BN,x0=60,y0=20,at=atYol[0],gez=[at],bit=false;
      function yz(){
        var g=gider(at,function(j){return !engel[j]&&gez.indexOf(j)<0;}),al=hedefK.filter(function(k){return gez.indexOf(k)>=0;}).length;
        t.ciz(kutu(0,0,1200,620,'url(#o10ah)',18)+O.dizi(5,function(i){return yol('M0 '+(60+i*130)+'q300-20 600 0t600 0',0,3,'rgba(30,16,6,.4)');}).join('')+kutu(x0-12,y0-12,604,604,'#2a180a',8)+O.dizi(BN*BN,function(i){
          var X=x0+i%BN*h,Y=y0+M.floor(i/BN)*h,v=gez.indexOf(i)>=0&&i!==at;return '<g data-k="'+i+'">'+kutu(f1(X),f1(Y),f1(h),f1(h),(i%BN+M.floor(i/BN))%2?'#7a4a26':'#f0dcae')+(v?kutu(f1(X+4),f1(Y+4),f1(h-8),f1(h-8),'#120a04',6)+yol('M'+f1(X+8)+' '+f1(Y+h-8)+'V'+f1(Y+8)+'H'+f1(X+h-8),0,5,'#000'):'')+
            (engel[i]?tasi(f1(X+h*.12),f1(Y+h*.1),h*.0078,'<path d="M20 92H80V80H72L68 40H78V12H64V22H56V12H44V22H36V12H22V40H32L28 80H20z" fill="#59636b" stroke="#1c2226" stroke-width="4"/><path d="M38 44V78" stroke="#a9b4bc" stroke-width="6"/>'):hedefK.indexOf(i)>=0&&!v&&i!==at?tasi(f1(X+h*.18),f1(Y+h*.12),h*.0064,kalkan(1)):'')+
            (g.indexOf(i)>=0&&!bit?top(f1(X+h/2),f1(Y+h/2),h*.42,'none',' stroke="#3fae62" stroke-width="7" stroke-dasharray="16 9"'):'')+'</g>';}).join('')+
          sus(tasi(f1(x0+at%BN*h+h*.08),f1(y0+M.floor(at/BN)*h+h*.04),h*.0084,K.ESYA.at[1]))+
          hedefK.map(function(_,i){return '<g opacity="'+(i<al?1:.28)+'">'+tasi(740+i%3*140,90+M.floor(i/3)*160,1.1,kalkan(1))+'</g>';}).join('')+
          '<g data-b="1">'+kutu(790,470,260,104,'#2a180a',16)+kutu(796,470,248,94,'#b98a4c',14)+yazi(920,530,38,'Baştan','#2a180a')+'</g>');
        return g.length;
      }yz();
      function bastan(){at=atYol[0];gez=[at];yz();}
      O.dokun(t.r,function(e){
        if(bit)return;if(t.bul(e,'data-b')!==null){O.ses('tik');bastan();return;}
        var k=t.bul(e,'data-k');if(k===null)return;k=+k;if(gider(at,function(j){return !engel[j]&&gez.indexOf(j)<0;}).indexOf(k)<0)return;
        at=k;gez.push(k);O.nota(300+gez.length*30,.07);var g=yz();
        if(hedefK.every(function(j){return gez.indexOf(j)>=0;})){bit=true;yz();K.oldu(t.r,function(){masa=2;K.ver('disliler');K.ciz();});}
        else if(!g){bit=true;K.hata(t.r);K.a.sure(function(){bit=false;if(K.acikMi(t.r))bastan();},600);}
      });
    },
    cark:function(){
      if(acildi){de('Zincir sarılmış.');return;}
      if(K.kullan('disliler')){disli=1;K.ciz();de('Dişliler çarkın yanına kondu.');return;}
      if(K.kullan('kol')){kol=1;K.ciz();de('Kol yerine geçti.');return;}
      if(!disli||!kol){de(disli?'Çarkın kolu yok.':kol?'Çarkın dişlileri eksik.':'Çarkın kolu ve dişlileri eksik.');return;}
      var t=tuval(K,'Kapı çarkı'),yr=O.dizi(tepsi.length,null),bit=false,tx=[],w=0;tepsi.forEach(function(r){w+=2*M.max(50,r*U+8)+10;});var x=600-w/2;tepsi.forEach(function(r){var a=M.max(50,r*U+8);tx.push(x+a);x+=2*a+10;});
      function yz(){
        // Birbirini tutan dişlilerde diş boşluğa denk gelsin
        var g=O.dizi(mn+2,null),f=[0];g[0]=yc[0];g[mn+1]=yc[mn+1];yr.forEach(function(p,k){if(p!==null)g[p]=tepsi[k];});
        for(var i=1;i<mn+2;i++){f[i]=0;var a=g[i-1],b=g[i];if(a&&b){var th=M.atan2(mil[i][1]-mil[i-1][1],mil[i][0]-mil[i-1][0]),fr=(th-f[i-1])*a*5/(2*M.PI);f[i]=th+M.PI-(.5-fr)*2*M.PI/(b*5);}}
        t.ciz(kutu(0,0,1200,620,'#59625f',18)+orgu(0,0,1200,400,230,100,'#39413f','#a9b4ac',8)+kutu(0,400,1200,220,'url(#o10ah)',16)+kutu(0,396,1200,9,'#c08a54')+
          yol('M'+f1(mil[mn+1][0])+' '+f1(mil[mn+1][1])+'V0',0,18,'#20262e')+yol('M'+f1(mil[mn+1][0])+' '+f1(mil[mn+1][1])+'V0',0,8,'#a9b4c0').replace('/>',' stroke-dasharray="18 10"/>')+
          mil.slice(1,-1).map(function(p){return top(f1(p[0]),f1(p[1]),22,'#20262e')+top(f1(p[0]),f1(p[1]),15,'#a9b4c0')+top(f1(p[0]),f1(p[1]),6,'#39434e');}).join('')+
          '<g transform="translate('+f1(mil[mn+1][0])+' '+f1(mil[mn+1][1])+')">'+disliC(yc[mn+1],f[mn+1],'#5f6b78')+'</g>'+
          '<g data-k="1" transform="translate('+f1(mil[0][0])+' '+f1(mil[0][1])+')">'+top(0,0,58,'transparent')+disliC(yc[0],0,'#5f6b78')+yol('M0 0L-8 62',0,20,'#20262e')+yol('M0 0L-8 62',0,12,'#a9b4c0')+top(-8,66,24,'#4a2810')+top(-8,66,18,'#c0683a')+'</g>'+
          tepsi.map(function(r,k){var p=yr[k],X=p===null?tx[k]:mil[p][0],Y=p===null?508:mil[p][1];return '<g data-p="'+k+'" transform="translate('+f1(X)+' '+f1(Y)+')">'+top(0,0,p===null?54:M.max(46,r*U),'transparent')+disliC(r,p===null?0:f[p])+'</g>';}).join(''));
      }yz();
      tasima(K,t,'data-p',function(tip,k,x,y){
        if(bit)return;k=+k;if(tip==='birak'){yr[k]=null;var i,en=75,b=0;for(i=1;i<=mn;i++){var u=M.sqrt(M.pow(x-mil[i][0],2)+M.pow(y-mil[i][1],2));if(u<en){en=u;b=i;}}if(b){var o=yr.indexOf(b);if(o>=0)yr[o]=null;yr[k]=b;O.gurultu(.09,700,.5);}}yz();
      });
      O.dokun(t.r,function(e){
        if(bit||t.bul(e,'data-k')===null)return;var g=O.dizi(mn+2,null);yr.forEach(function(p,k){if(p!==null)g[p]=tepsi[k];});
        if(g.slice(1,-1).every(function(r,i){return r===yc[i+1];})){bit=true;O.gurultu(.5,300,.7);K.oldu(t.r,function(){acildi=true;K.ciz();de('Parmaklık yukarı kalktı.');});}else{K.hata(t.r);de('Çark dönmedi.');}
      });
    },
    kapi:function(){if(acildi)K.gecti();else de('Demir parmaklık inik.');}
  }};
});

/* ---- 11. Ressamın Atölyesi: eskiz + renk tablosu → tuval → mavi saydam; dönmüş resim parçaları → kukla duruşu → kırmızı saydam; ikisi camda üst üste → yer kapağı ---- */
O.kacisOda(11,function(K){
  var z=K.z,O=K.O,kutu=K.kutu,top=K.top,yazi=K.yazi,yol=K.yol,yer=K.yer,tasi=K.tasi,de=K.de;
  /* Boyalar: damla sayıları [kırmızı, sarı, mavi, beyaz] */
  var ANA=[[214,48,60],[247,192,34],[48,92,212],[250,248,240]],AH=['K','S','M','B'],AA=['Kırmızı','Sarı','Mavi','Beyaz'],
    TUR=[['Turuncu',[1,1,0,0],[1,2,0,0],[2,1,0,0]],['Yeşil',[0,1,1,0],[0,2,1,0],[0,1,2,0]],['Mor',[1,0,1,0],[2,0,1,0],[1,0,2,0]],['Pembe',[1,0,0,1],[1,0,0,2],[1,0,0,3]],['Gök mavisi',[0,0,1,1],[0,0,1,2],[0,0,1,3]],['Krem',[0,1,0,1],[0,1,0,2],[0,1,0,3]],['Kahverengi',[1,1,1,0],[2,1,1,0],[1,2,1,0]]],
    renk=K.kar(TUR,7).slice(0,5+(z?1:0)).map(function(t){return{ad:t[0],d:t[1+O.rast(3)]};}),an=3+z,alan=K.kar([0,1,2,3,4],5),aR=[],boyali={},tuvalT=false;
  alan.forEach(function(a,i){aR[a]=i;boyali[a]=i>=an;}); // alan → renk sırası; ilk an tanesi boyasız
  function karis(d){var n=d[0]+d[1]+d[2]+d[3];if(!n)return'#e9e4d8';return'rgb('+[0,1,2].map(function(k){var s=0;d.forEach(function(q,i){s+=q*M.log(ANA[i][k]);});return M.round(M.exp(s/n));}).join(',')+')';}
  function rk(a){return karis(renk[aR[a]].d);}
  function orani(d){var g=0;d.forEach(function(q){var a=g,b=q;while(b){var t=a%b;a=b;b=t;}g=a;});return d.map(function(q){return q/(g||1);}).join();}
  function manzara(hepsi){ // 620x460
    var c=function(a){return hepsi||boyali[a]?rk(a):'#fbf7ec';},k=' stroke="#4a4038" stroke-width="4" stroke-linejoin="round"';
    return '<g data-a="0"><path d="M0 0H620V330H0z" fill="'+c(0)+'"'+k+'/></g><g data-a="1"><circle cx="490" cy="100" r="66" fill="'+c(1)+'"'+k+'/></g><g data-a="2"><path d="M0 320L120 130L200 230L290 90L450 320z" fill="'+c(2)+'"'+k+'/></g><g data-a="4"><path d="M0 310Q150 270 320 306T620 290V460H0z" fill="'+c(4)+'"'+k+'/></g><path d="M360 404V292H540V404z" fill="#f1e8d6"'+k+'/><path d="M430 404V336H476V404z" fill="#6b4a30"'+k+'/><g data-a="3"><path d="M330 300L390 196H512L570 300z" fill="'+c(3)+'"'+k+'/></g>'+
      sus('<path d="M40 60q60-30 120 0M210 40q50-22 100 2M60 100q30-14 60 0" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".45"/><path d="M30 380q14-30 20 0M90 420q14-30 20 0M190 380q14-30 20 0M270 430q14-30 20 0M580 360q14-30 20 0" fill="none" stroke="#4a4038" stroke-width="4" stroke-linecap="round" opacity=".6"/><path d="M290 90L250 150L276 164L300 142L330 166L334 152z" fill="#fff" opacity=".55"/><path d="M350 284H552M364 262H540M378 238H526M392 216H514" stroke="#4a4038" stroke-width="2.5" opacity=".4"/>');
  }
  /* Kukla: açılar aşağıdan ölçülür, saat yönünün tersi artı. kol: 6 yön, bacak: 5 yön */
  var KS=[[-32,-80,48],[32,-80,48],[-15,20,56],[15,20,56]],kol=[[0,-45,-90,-135,180,45],[0,45,90,135,180,-45]],bcak=[-70,-35,0,35,70],HP=[-135,-90,-45,0,45,90,135,180];
  // uzuv: 0-3 üst parça, 4-5 ön kol, 6-7 baldır
  var uz=z>1?[0,1,2,3,4,5,6,7]:z?[0,1,2,3,4,5]:[0,1,2,3];
  function sec_(u){return u<2?kol[u]:u===4||u===5?HP:bcak;}
  function eks(p){p=p.slice();if(!z){p[4]=p[0];p[5]=p[1];}if(z<2){p[6]=p[2];p[7]=p[3];}return p;}
  function ters(a,b){return M.abs(((a-b)%360+360)%360-180)<30;}
  var poz,dur=[0,0,0,0,0,0,0,0],kuklaT=false;
  do{poz=O.dizi(8,function(u){var l=sec_(u);return l[O.rast(l.length)];});poz=eks(poz);}while(ters(poz[0],poz[4])||ters(poz[1],poz[5])||poz[2]>35||poz[3]<-35||poz[2]>=poz[3]||uz.filter(function(u){return poz[u]!==0;}).length<uz.length-1||(z&&poz[0]===poz[4]&&poz[1]===poz[5])||(z>1&&poz[2]===poz[6]&&poz[3]===poz[7]));
  function uclar(p){ // her uzvun başı ve sonu
    var l=[];p=eks(p);KS.forEach(function(k,i){var a=p[i]*M.PI/180,x=k[0]+M.sin(a)*k[2],y=k[1]+M.cos(a)*k[2],b=p[i+4]*M.PI/180,u=i<2?46:54;l[i]=[k[0],k[1],x,y];l[i+4]=[x,y,x+M.sin(b)*u,y+M.cos(b)*u];});return l;
  }
  function kukla(p,c1,c2,c3){ // merkez 0,0: kalça üstü; yaklaşık -180..135
    var l=uclar(p),s='';
    function uv(i,w){var q=l[i],d='M'+f1(q[0])+' '+f1(q[1])+'L'+f1(q[2])+' '+f1(q[3]);return yol(d,0,w+4,c3)+yol(d,0,w,c1)+yol(d,0,w*.28,c2);}
    function bg(x,y,r){return top(f1(x),f1(y),r,c2,' stroke="'+c3+'" stroke-width="2"');}
    [2,3].forEach(function(i){s+=uv(i+4,14)+uv(i,17)+bg(l[i][2],l[i][3],9)+'<g transform="translate('+f1(l[i+4][2])+' '+f1(l[i+4][3])+') rotate('+-eks(p)[i+4]+')">'+elips(i===2?-6:6,3,15,8,c1,' stroke="'+c3+'" stroke-width="2"')+'</g>';});
    s+='<path d="M-24 6Q0 -4 24 6L28 26Q0 40 -28 26z" fill="'+c1+'" stroke="'+c3+'" stroke-width="2"/>'+elips(0,-8,15,13,c2,' stroke="'+c3+'" stroke-width="2"')+'<path d="M-34 -86Q0 -100 34 -86L24 -24Q0 -10 -24 -24z" fill="'+c1+'" stroke="'+c3+'" stroke-width="2"/><path d="M-20 -80Q-22 -50 -14 -28" stroke="'+c2+'" stroke-width="5" fill="none"/>'+kutu(-6,-108,12,18,c2,3)+elips(0,-126,19,25,c1,' stroke="'+c3+'" stroke-width="2"')+elips(-6,-134,5,9,c2);
    [0,1].forEach(function(i){s+=bg(l[i][0],l[i][1],10)+uv(i,14)+uv(i+4,12)+bg(l[i][2],l[i][3],8)+top(f1(l[i+4][2]),f1(l[i+4][3]),9,c1,' stroke="'+c3+'" stroke-width="2"');});
    return s;
  }
  /* Dönmüş kare parçalar */
  var PC=[3,3,4][z],PR=[2,3,3][z],par=O.dizi(PC*PR,function(){return O.rast(4);}),parT=false;par.forEach(function(q,i){if(!q&&i%2===0)par[i]=1+O.rast(3);});
  function resim(){ // PC*200 x PR*200
    var w=PC*200,h=PR*200,b=h/360;
    return kutu(0,0,w,h,'#e7a24a')+kutu(0,0,w,h*.5,'#f2c879')+O.dizi(PC*PR*5,function(i){var x=rs(i+2)*(w-110)+4,y=rs(i+80)*(h-40)+20;return yol('M'+f1(x)+' '+f1(y)+'q40-26 90-14',0,16,['#fbe0a4','#d9773a','#f6d08c','#c95f3a'][i%4]).replace('/>',' opacity=".5"/>');}).join('')+
      '<path d="M0 '+(h*.82)+'Q'+w/2+' '+(h*.74)+' '+w+' '+(h*.82)+'V'+h+'H0z" fill="#7a3b52"/>'+O.dizi(PC*3,function(i){return yol('M'+(i*70+10)+' '+f1(h*.86+rs(i)*h*.08)+'h46',0,8,'#a85a6a');}).join('')+top(w*.8,h*.22,h*.1,'#fff3c4')+top(w*.8,h*.22,h*.075,'#e2473b')+
      '<g transform="translate('+w/2+' '+f1(h*.565)+') scale('+f1(b*100)/100+')">'+kukla(poz,'#20406e','#8fb8e6','#0f1f3a')+'</g>'+kutu(9,9,w-18,h-18,'none',0,' stroke="#5b1f2e" stroke-width="18"')+kutu(22,22,w-44,h-44,'none',0,' stroke="#f0cf7a" stroke-width="5"');
  }
  function parcalar(bosluk){
    if(parT)return resim();
    return '<defs><g id="o11r">'+resim()+'</g><clipPath id="o11k"><rect x="-'+(100-bosluk)+'" y="-'+(100-bosluk)+'" width="'+(200-2*bosluk)+'" height="'+(200-2*bosluk)+'"/></clipPath></defs>'+par.map(function(q,i){var x=i%PC*200+100,y=M.floor(i/PC)*200+100;return '<g data-t="'+i+'" transform="translate('+x+' '+y+') rotate('+q*90+')"><g clip-path="url(#o11k)"><use xlink:href="#o11r" href="#o11r" x="'+-x+'" y="'+-y+'"/></g></g>';}).join('');
  }
  /* Saydam kâğıtlar: rakamların çizgileri ikiye bölünür */
  var kod=K.sayi(3+z),SEG=['','bc','abged','abgcd','fgbc','afgcd','afgedc','abc','abcdefg','abcdfg'],pay=kod.map(function(k){var l=O.karistir(SEG[k].split('')),n=M.ceil(l.length/2),t=O.rast(2);return[l.slice(0,n),l.slice(n)][t?'slice':'reverse']();}),cam=[0,0],hiza=false,sy=[[40,26],[486,284]],yuz=z>1?1+O.rast(3):z?1:0;
  function saydam(j){ // 660x310
    var c=j?'#d8323c':'#1f5fc4',w=560/kod.length,X=function(i){return 50+w*(i+.5);},u=M.min(38,w*.36),S={a:[-1,-1,1,-1],b:[1,-1,1,0],c:[1,0,1,1],d:[-1,1,1,1],e:[-1,0,-1,1],f:[-1,-1,-1,0],g:[-1,0,1,0]};
    return kutu(0,0,660,310,j?'#ffe4e0':'#dcebff',10,' opacity="'+(j?.3:.55)+'"')+kutu(3,3,654,304,'none',10,' stroke="'+c+'" stroke-width="4" opacity=".6"')+yol('M34 14l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z',c)+[[626,34],[34,276],[626,276]].map(function(p){return top(p[0],p[1],13,'none',' stroke="'+c+'" stroke-width="6"');}).join('')+
      pay.map(function(p,i){return p[j].map(function(s){var q=S[s];return yol('M'+f1(X(i)+q[0]*u)+' '+(155+q[1]*88)+'L'+f1(X(i)+q[2]*u)+' '+(155+q[3]*88),0,17,c);}).join('');}).join('')+yol('M20 '+(j?40:120)+'L'+(j?90:120)+' 14',0,10,'rgba(255,255,255,.6)');
  }
  function saydE(c1,c2){return '<g transform="rotate(-8 50 50)"><rect x="12" y="16" width="76" height="68" rx="5" fill="'+c1+'" opacity=".85" stroke="'+c2+'" stroke-width="4"/><path d="M26 34v18M44 32h14M44 66h14M74 48v18" stroke="'+c2+'" stroke-width="7" stroke-linecap="round"/><path d="M18 40L38 20" stroke="#fff" stroke-width="5" opacity=".8"/></g>';}
  K.esya('mavis','Mavi saydam',saydE('#dcebff','#1f5fc4'));K.esya('kirmizis','Kırmızı saydam',saydE('#ffe4e0','#d8323c'));
  function tup(k,b){var c='rgb('+ANA[k].join(',')+')';return tasi(0,0,b||1,'<path d="M18 30H82L74 150H26z" fill="#e6ebef" stroke="#59636b" stroke-width="3"/><path d="M20 58H80L76 118H24z" fill="'+c+'"/><path d="M24 34L30 146" stroke="#fff" stroke-width="6" opacity=".8"/><path d="M26 150H74V160H26z" fill="#b9c2ca" stroke="#59636b" stroke-width="3"/><path d="M36 8H64V30H36z" fill="'+c+'" stroke="#59636b" stroke-width="3"/>'+yazi(50,102,38,AH[k],k===3||k===1?'#3a2c1c':'#fff'));}
  function sehpa(x,y,b,ic){return tasi(x,y,b,elips(130,436,130,12,'#000',' opacity=".3"')+yol('M130 0L30 432M130 0L230 432M130 20V400',0,15,'#5b3818')+yol('M130 0L30 432M130 0L230 432',0,8,'#b9803f')+ic+yol('M10 306H250V322H10z','#8a5a2c',3,'#4a2c10')+yol('M12 308H248',0,3,'#d9a868'));}
  function damla(x,y,k,b){return '<g transform="translate('+x+' '+y+') scale('+b+')"><path d="M0-34Q26 0 24 16A24 24 0 0 1-24 16Q-26 0 0-34z" fill="rgb('+ANA[k].join(',')+')" stroke="#4a4038" stroke-width="4"/>'+yazi(0,24,25,AH[k],k===3||k===1?'#3a2c1c':'#fff')+'</g>';}
  function tablo(){ // 1200x620 renk tablosu
    var n=renk.length,s=kutu(0,0,1200,620,'#8a5a2c',18)+kutu(14,14,1172,592,'#fbf7ec',8);
    return s+tabloSira.map(function(r,i){var X=40+i%2*570,Y=34+M.floor(i/2)*188,c=renk[r];return '<path d="M'+(X+10)+' '+(Y+20)+'q90-30 170 0q20 60-6 124q-80 22-160 2q-26-60-4-126z" fill="'+karis(c.d)+'" stroke="#4a4038" stroke-width="4"/><path d="M'+(X+26)+' '+(Y+40)+'q60-18 120-4" stroke="#fff" stroke-width="8" fill="none" opacity=".45" stroke-linecap="round"/>'+yazi(X+350,Y+52,36,c.ad,'#3a2c1c')+c.d.reduce(function(l,q,k){for(var j=0;j<q;j++)l.push(k);return l;},[]).map(function(k,j,l){return damla(X+350+(j-(l.length-1)/2)*68,Y+108,k,1.05);}).join('');}).join('');
  }
  var tabloSira=K.kar(O.dizi(renk.length,function(i){return i;}),renk.length);
  return{gizli:{renk:renk,alan:alan.slice(0,an),aR:aR,poz:poz,uz:uz,par:par,PC:PC,PR:PR,kod:kod,yuz:yuz,uclar:uclar},ad:'Ressamın Atölyesi',giris:'Merdiven çekilmiş, tek çıkış yerdeki kapak.',
  ciz:function(){
    function cati(s){var X=function(x){return s?1400-x:x;},d='',k='';for(var i=0;i<7;i++){var a=i/7;d+='M'+f1(X(0))+' '+f1(-420+i*175)+'L'+f1(X(120))+' '+f1(-20+i*62);}
      for(i=0;i<9;i++)k+='M'+X(i*84-40)+' 0L'+X(120+i*66)+' '+f1(400-i*48);
      return yol('M'+X(0)+' 0H'+X(672)+'L'+X(120)+' 400V690L'+X(0)+' 780z',s?'url(#o11c2)':'url(#o11c1)')+yol(O.dizi(6,function(i){return 'M'+X(0)+' '+(i*70+20)+'L'+X(f1(600-i*90))+' 0';}).join(''),0,0,'none')+yol('M'+X(0)+' 470L'+X(120)+' 400M'+X(0)+' 240L'+X(270)+' 290M'+X(0)+' 60L'+X(440)+' 168',0,24,'#6b4220')+yol('M'+X(0)+' 464L'+X(120)+' 394M'+X(0)+' 234L'+X(270)+' 284M'+X(0)+' 54L'+X(440)+' 162',0,8,'#c08a4e')+yol('M'+X(30)+' 0L'+X(30)+' 760M'+X(76)+' 0V726',0,3,'rgba(90,60,30,.3)');}
    var kc=karis([1,1,0,0]);
    return sahne('<defs>'+lg('o11dv',[[0,'#fdf0d2'],[.6,'#f0d9ae'],[1,'#d3b483']])+lg('o11c1',[[0,'#b98d5a'],[.7,'#e3c090'],[1,'#c79f69']],'x1="0" y1="0" x2="1" y2="0"')+lg('o11c2',[[0,'#c79f69'],[.3,'#e3c090'],[1,'#a87c4a']],'x1="0" y1="0" x2="1" y2="0"')+lg('o11ze',[[0,'#b5773c'],[1,'#7a4a22']])+lg('o11gk',[[0,'#6fb7ea'],[.6,'#cfe9f6'],[1,'#ffe9bd']])+lg('o11hz',[[0,'#fff6cf',.6],[1,'#ffe9a0',0]])+rg('o11is',[[0,'#fff7d8',.8],[.5,'#ffeab0',.3],[1,'#ffeab0',0]])+lg('o11ah',[[0,'#c98f50'],[.5,'#9a6230'],[1,'#6b4220']])+lg('o11tb',[[0,'#f3d3a0'],[.5,'#e0b377'],[1,'#b9834a']],'x1="0" y1="0" x2="1" y2="0"')+'<clipPath id="o11cp"><path d="M486 470V250A214 190 0 0 1 914 250V470z"/></clipPath></defs>'+
      kutu(0,0,1400,860,'#6b4220')+yol('M120 690V400L672 0H728L1280 400V690z','url(#o11dv)')+cati(0)+cati(1)+yol('M112 404L690-14M1288 404L710-14',0,30,'#5b3616')+yol('M108 396L684-20M1292 396L716-20',0,9,'#c08a4e')+
      O.dizi(16,function(i){return yol('M'+f1(170+rs(i)*1060)+' '+f1(480+rs(i+30)*190)+'q20-6 44 2',0,4,'#c9a874').replace('/>',' opacity=".5"/>');}).join('')+
      // Yer
      yol('M120 690H1280L1400 780V860H0V780z','url(#o11ze)')+O.dizi(15,function(i){return yol('M'+(120+i*83)+' 690L'+f1(-260+i*137)+' 860',0,3,'rgba(60,32,10,.45)');}).join('')+yol('M210 726H330M520 742H640M880 720H1010M1100 760H1230M60 800H190M760 812H900',0,2.5,'rgba(60,32,10,.45)')+kutu(120,676,1160,16,'#8a5a2c')+kutu(120,676,1160,4,'#d9a868')+
      [[300,812,'#d6303c'],[334,826,'#f7c022'],[880,834,'#305cd4'],[760,740,'#d6303c'],[1110,828,'#3f9a55'],[1140,816,'#f7c022']].map(function(q,i){return elips(q[0],q[1],20+i*2,6,q[2],' opacity=".75"')+elips(q[0]+30,q[1]+5,6,2.5,q[2],' opacity=".75"');}).join('')+
      // Büyük cam
      yer('cam','<path d="M462 494V250A238 212 0 0 1 938 250V494z" fill="#8a5a2c"/><path d="M462 494V250A238 212 0 0 1 938 250" fill="none" stroke="#d9a868" stroke-width="5"/><g clip-path="url(#o11cp)">'+kutu(480,50,440,430,'url(#o11gk)')+top(840,150,190,'url(#o11is)')+top(840,150,34,'#fffbe6')+'<g class="kc-suz" fill="#fff"><path d="M540 190q6-30 38-26 14-26 42-12 30-8 34 22 20 4 16 20H536q-14-2 4-4z" opacity=".9"/></g><path d="M700 270q6-20 28-18 12-18 32-8 24-4 26 16 14 4 10 14H698q-10-2 2-4z" fill="#fff" opacity=".75"/>'+
        yol('M480 470V396L526 360L572 396V382L640 336L708 382V404L762 366L816 404V372L862 338L930 380V470z','#c9633f')+yol('M480 470V410H572V420H708V424H816V410H930V470z','#f3dcb4')+yol('M596 366V318H618V350M836 356V306H856V340','#a84c30',4,'#7a3420')+O.dizi(9,function(i){return kutu(498+i*48,430,16,24,'#5b7ea0',2);}).join('')+'</g>'+yol('M700 62V480M592 84V480M808 84V480M486 232H914M486 360H914',0,11,'#7a4c22')+yol('M698 62V480M590 84V480M806 84V480M486 229H914M486 357H914',0,3,'#e0b377')+
        (cam[0]?tasi(520,176,.5,saydam(0)):'')+(cam[1]?tasi(hiza?520:572,hiza?176:300,.5,saydam(1)):'')+kutu(440,486,520,24,'#a87040',4)+kutu(440,486,520,6,'#e0b377',3))+
      sus('<path d="M490 480H690L560 860H190z" fill="url(#o11hz)"/><path d="M712 480H910L1010 860H640z" fill="url(#o11hz)"/>')+
      // Eskiz ve renk tablosu
      yer('eskiz','<g transform="translate(8 -44) rotate(-4 380 390)">'+kutu(322,330,128,106,'#000',3,' opacity=".22"')+kutu(316,324,128,106,'#fffdf4',3)+tasi(323,332,.184,manzara(true))+top(380,326,7,'#d6303c')+'</g>')+
      yer('renkler',kutu(966,300,130,176,'#000',4,' opacity=".22"')+kutu(960,294,130,176,'#8a5a2c',4)+kutu(966,300,118,164,'#fbf7ec',3)+tabloSira.map(function(r,i){return elips(994+i%2*62,332+M.floor(i/2)*50,20,15,karis(renk[r].d),' stroke="#4a4038" stroke-width="2"');}).join('')+yazi(1025,456,0,'',''))+
      // Şövaledeki tuval
      yer('tuval',sehpa(96,330,1.06,kutu(-8,62,276,212,'#000',4,' opacity=".25"')+kutu(-14,54,276,212,'#fffdf4',3)+kutu(-14,54,276,212,'none',3,' stroke="#cbb68e" stroke-width="4"')+tasi(-6,62,.42,manzara(false))+(tuvalT?kutu(70,322,120,30,'#5b3818',3,' stroke="#2a180a" stroke-width="3"'):kutu(70,322,120,30,'#a87040',3,' stroke="#4a2c10" stroke-width="3"')+top(130,337,5,'#f0cf7a'))))+
      // Parçalı resim
      yer('parca',elips(1210,742,120,12,'#000',' opacity=".3"')+'<g transform="translate('+[1106,1126,1100][z]+' '+[560,520,540][z]+') scale('+[.34,.34,.27][z]+')">'+kutu(-22,-22,PC*200+44,PR*200+44,'url(#o11ah)',10,' stroke="#4a2c10" stroke-width="8"')+parcalar(2)+'</g>')+
      // Kukla
      yer('kukla',elips(612,764,96,12,'#000',' opacity=".35"')+yol('M548 664H676L692 758H532z','url(#o11ah)',3,'#4a2c10')+(kuklaT?kutu(566,692,92,34,'#2a180a',3):kutu(562,688,100,40,'#c98f50',4,' stroke="#4a2c10" stroke-width="3"')+top(612,708,6,'#f0cf7a'))+elips(612,664,66,11,'#d9a868')+yol('M612 662V590',0,7,'#59636b')+tasi(612,578,.62,kukla(dur,'url(#o11tb)','#fff0d0','#7a4c22').replace(/stroke="url\(#o11tb\)"/g,'stroke="#e0b377"')))+
      // Boya masası
      yer('masa',elips(910,806,190,15,'#000',' opacity=".35"')+yol('M768 640L756 800M1052 640L1064 800M800 640V770M1020 640V770',0,16,'#5b3818')+kutu(738,618,344,28,'url(#o11ah)',5)+kutu(738,618,344,6,'#e0b377',3)+
        '<path d="M800 604Q790 570 860 566Q944 562 940 592Q938 616 890 614Q874 612 868 604Q858 596 846 606Q824 622 800 604z" fill="#d9a868" stroke="#6b4220" stroke-width="3"/>'+[[822,592,0],[846,580,1],[878,576,2],[912,582,3],[908,600,-1]].map(function(q){return elips(q[0],q[1],12,7,q[2]<0?kc:'rgb('+ANA[q[2]].join(',')+')');}).join('')+
        [0,1,2,3].map(function(k){return '<g transform="translate('+(950+k*26)+' 562) rotate('+(k*4-4)+')">'+tup(k,.34)+'</g>';}).join('')+yol('M752 618V566H796V618z','#7fb2c4',3,'#365a68')+yol('M762 566L752 500M772 566L774 486M784 566L798 504',0,6,'#c98f50')+yol('M752 500l-3-20M774 486V462M798 504l6-20',0,10,'#3a2c1c'))+
      // Yer kapağı
      yer('kapak',kutu(372,758,344,98,'transparent')+yol('M372 846L406 780H704L716 846z','#4a2c10')+yol('M382 842L412 785H698L706 842z','#c98f50',3,'#5b3616')+yol('M486 785L470 842M586 785L582 842',0,3,'#5b3616')+yol('M398 802H700M388 828H704',0,9,'#59636b')+yol('M398 800H700M388 826H704',0,2,'#c3ccd4')+kutu(498,792,104,44,'#20282f',7,' stroke="#a9b4bc" stroke-width="3"')+yazi(550,824,30,O.dizi(kod.length,'•').join(' '),'#ffcf5a')+top(660,814,13,'none',' stroke="#e6ebef" stroke-width="5"'))+
      sus(O.dizi(20,function(i){return top(f1(420+rs(i+9)*520),f1(500+rs(i+77)*300),f1(1.4+rs(i)*2.2),'#fffbe0',' opacity=".8"');}).join('')));
  },
  is:{
    masa:function(){de('Kırmızı, sarı, mavi ve beyaz boya var.');},
    eskiz:function(){
      var E=[[90,48],[490,100],[270,200],[450,250],[180,390]];
      tuval(K,'Eskiz').ciz(kutu(0,0,1200,620,'#8a5a2c',18)+kutu(180,14,840,592,'#fffdf4',6)+tasi(206,26,1.27,manzara(true))+alan.slice(0,an).map(function(a){var ad=renk[aR[a]].ad,w=ad.length*19+40,x=206+E[a][0]*1.27,y=26+E[a][1]*1.27;x=M.max(210+w/2,x);return kutu(f1(x-w/2),f1(y-26),w,50,'#fffdf4',10,' stroke="#4a4038" stroke-width="3"')+yazi(f1(x),f1(y+11),32,ad,'#3a2c1c');}).join(''));
    },
    renkler:function(){tuval(K,'Renk tablosu').ciz(tablo());},
    tuval:function(){
      if(tuvalT){de('Resim tamam, şövalenin çekmecesi boş.');return;}
      var t=tuval(K,'Tuval'),d=[0,0,0,0],bit=false;
      function yz(){
        var l=d.reduce(function(l,q,k){for(var j=0;j<q;j++)l.push(k);return l;},[]);
        t.ciz(kutu(0,0,1200,620,'url(#o11ah)',18)+O.dizi(6,function(i){return yol('M0 '+(50+i*110)+'q300-16 600 0t600 0',0,3,'rgba(60,32,10,.35)');}).join('')+kutu(16,20,690,580,'#5b3616',6)+kutu(26,30,670,560,'#fffdf4',4)+tasi(36,66,1.05,manzara(false))+
          [0,1,2,3].map(function(k){return '<g data-r="'+k+'" transform="translate('+(728+k*114)+' 26)">'+kutu(0,0,110,180,'transparent')+tup(k,1.08)+'</g>';}).join('')+
          elips(880,470,150,60,'#000',' opacity=".3"')+top(880,406,146,'#d6dde2')+top(880,400,146,'#fbfdfe',' stroke="#9aa6ae" stroke-width="5"')+top(880,400,116,l.length?karis(d):'#eef2f4',' stroke="#c3ccd2" stroke-width="4"')+(l.length?'<path d="M806 366q30-50 90-48" stroke="#fff" stroke-width="12" fill="none" opacity=".5" stroke-linecap="round"/>':'')+l.map(function(k,j){return damla(880+(j-(l.length-1)/2)*44,578,k,.74);}).join('')+
          '<g data-s="1"><path d="M1056 370Q1080 340 1120 356Q1170 344 1180 384Q1190 430 1170 470Q1130 490 1096 474Q1056 480 1050 440Q1040 400 1056 370z" fill="#f3efe6" stroke="#8b8172" stroke-width="4"/><path d="M1076 380q30 20 90 4M1070 420q40 16 100 0" stroke="#cfc6b4" stroke-width="5" fill="none"/>'+elips(1086,456,14,8,'#d6303c',' opacity=".6"')+elips(1150,364,12,7,'#305cd4',' opacity=".6"')+yazi(1116,424,32,'Temizle','#4a4038')+'</g>');
      }yz();
      O.dokun(t.r,function(e){
        if(bit)return;var r=t.bul(e,'data-r'),a=t.bul(e,'data-a');
        if(r!==null){if(d[0]+d[1]+d[2]+d[3]<6){d[r]++;O.nota(260+r*70,.08);yz();}return;}
        if(t.bul(e,'data-s')!==null){d=[0,0,0,0];O.gurultu(.12,1800,.3);yz();return;}
        if(a===null||boyali[a]||!(d[0]+d[1]+d[2]+d[3]))return;
        if(orani(d)===orani(renk[aR[a]].d)){boyali[a]=true;O.ses('iyi');}else K.hata(t.r);
        d=[0,0,0,0];yz();
        if(alan.every(function(q){return boyali[q];})){bit=true;K.oldu(t.r,function(){tuvalT=true;K.ver('mavis');K.ciz();});}
      });
    },
    parca:function(){
      var s=[280,190,190][z],b=s/200,x0=600-PC*s/2,y0=310-PR*s/2,t=tuval(K,'Parçalı resim'),bit=parT;
      function yz(){t.ciz(kutu(0,0,1200,620,'#c79f69',18)+O.dizi(5,function(i){return kutu(0,i*124,1200,3,'#9a744a',0,' opacity=".6"');}).join('')+kutu(x0-14,y0-14,PC*s+28,PR*s+28,'url(#o11ah)',8,' stroke="#4a2c10" stroke-width="4"')+'<g transform="translate('+x0+' '+y0+') scale('+b+')">'+parcalar(2).replace(/o11r/g,'o11r2').replace(/o11k/g,'o11k2')+'</g>');}yz();
      O.dokun(t.r,function(e){var i=t.bul(e,'data-t');if(i===null||bit)return;par[i]=(par[i]+1)%4;O.gurultu(.06,1300,.35);yz();if(par.every(function(q){return !q;})){bit=true;K.oldu(t.r,function(){parT=true;K.ciz();de('Resim bir araya geldi.');});}});
    },
    kukla:function(){
      if(kuklaT){de('Kaidenin çekmecesi boş.');return;}
      var t=tuval(K,'Tahta kukla'),B=1.82,cx=600,cy=352,u=-1,bx,by,gz,bit=false;
      function yz(){t.ciz(kutu(0,0,1200,620,'url(#o11dv)',18)+top(600,280,420,'url(#o11is)')+yol('M600 380V640',0,16,'#59636b')+yol('M600 380V640',0,5,'#c3ccd4')+yol('M430 600H770V640H430z','url(#o11ah)',4,'#4a2c10')+tasi(cx,cy,B,kukla(dur,'#e0b377','#fff0d0','#7a4c22')));t.r.firstChild.style.pointerEvents='none';}yz();
      O.surukle(t.r,function(tip,X,Y,ip){
        if(bit)return;var q=t.nok(X,Y),x=(q[0]-cx)/B,y=(q[1]-cy)/B;
        if(tip===0){var en=30;u=-1;gz=false;bx=x;by=y;var l=uclar(dur);uz.slice().reverse().forEach(function(i){var a=l[i],c=i<4&&uz.indexOf(i+4)<0?[a[0],a[1],l[i+4][2],l[i+4][3]]:a,dx=c[2]-c[0],dy=c[3]-c[1],k=M.max(.15,M.min(1,((x-c[0])*dx+(y-c[1])*dy)/(dx*dx+dy*dy))),d=M.sqrt(M.pow(x-c[0]-k*dx,2)+M.pow(y-c[1]-k*dy,2));if(d<en-1){en=d;u=i;}});return;}
        if(u<0)return;if(M.abs(x-bx)+M.abs(y-by)>9)gz=true;
        var s=sec_(u),yeni=dur[u];
        if(tip===1&&gz){var o=uclar(dur)[u],a=M.atan2(x-o[0],y-o[1])*180/M.PI,e2=999;s.forEach(function(v){var f=M.abs(((a-v)%360+540)%360-180);if(f<e2){e2=f;yeni=v;}});}
        if(tip===2&&!gz&&!ip)yeni=s[(s.indexOf(dur[u])+1)%s.length];
        if(yeni!==dur[u]){dur[u]=yeni;dur=eks(dur);O.gurultu(.04,1500,.35);yz();}
        if(tip===2){u=-1;if(uz.every(function(i){return dur[i]===poz[i];})){bit=true;K.oldu(t.r,function(){kuklaT=true;K.ver('kirmizis');K.ciz();});}}
      },true);
    },
    cam:function(){
      if(K.kullan('mavis')){cam[0]=1;K.ciz();de('Mavi saydam cama tutundu.');return;}if(K.kullan('kirmizis')){cam[1]=1;K.ciz();de('Kırmızı saydam cama tutundu.');return;}
      if(!cam[0]&&!cam[1]){de('Camdan parlak bir ışık geliyor.');return;}
      var t=tuval(K,'Işıklı cam');
      function yz(){t.ciz(kutu(0,0,1200,620,'url(#o11gk)',18)+top(900,120,420,'url(#o11is)')+yol('M0 206H1200M0 414H1200M300 0V620M600 0V620M900 0V620',0,9,'rgba(122,76,34,.25)')+kutu(0,0,1200,620,'none',18,' stroke="#8a5a2c" stroke-width="14"')+
        [0,1].map(function(j){var y=j?yuz:0;return !cam[j]?'':'<g data-p="'+j+'" transform="translate('+sy[j][0]+' '+sy[j][1]+')"><g transform="translate(330 155) scale('+(y&2?-1:1)+' 1) rotate('+(y&1?180:0)+') translate(-330 -155)">'+saydam(j)+'</g></g>';}).join('')+(hiza?kutu(sy[0][0]-4,sy[0][1]-4,668,318,'none',12,' stroke="#ffb41f" stroke-width="7"'):''));}yz();
      tasima(K,t,'data-p',function(tip,j,x,y){
        j=+j;if(tip==='birak'){sy[j]=[M.max(-60,M.min(600,x)),M.max(-40,M.min(350,y))];hiza=false;}else if(tip==='dok'&&j&&z&&!hiza){yuz=z>1?[1,2,3,0][yuz]:1-yuz;O.gurultu(.08,2000,.3);}
        if(cam[0]&&cam[1]&&!yuz&&!hiza&&M.abs(sy[0][0]-sy[1][0])<34&&M.abs(sy[0][1]-sy[1][1])<34){sy[1-j]=[M.max(8,M.min(532,sy[1-j][0])),M.max(8,M.min(302,sy[1-j][1]))];sy[j]=sy[1-j].slice();hiza=true;O.ses('iyi');}
        yz();
      });
    },
    kapak:function(){K.sifre('Yer kapağı',kod,K.gecti);}
  }};
});

/* ---- 8. Müzede Gece: gölgelerden vazolar → kemikler → iskelet → kart → kamera → ışın geçidi → madalyon → kapıdaki aylar ---- */
O.kacisOda(8,function(K){
  var z=K.z,kutu=K.kutu,top=K.top,yazi=K.yazi,yol=K.yol,yer=K.yer,tasi=K.tasi,de=K.de;
  /* Vazolar: ağız, gövde, ayak ayrı ayrı değişir */
  var AGIZ=['M42 90C46 60 40 40 20 20H100C80 40 74 60 78 90z','M42 90V26H33V8H87V26H78V90z','M42 90V30H34V12H86V30H78V90z','M42 90C46 66 42 50 34 40L6 14L42 20H86C78 46 76 66 78 90z','M42 90V56H26V46C32 30 48 26 54 24V12H66V24C72 26 88 30 94 46V56H78V90z'],
    KULP=['','','M38 32C-4 20 0 80 42 86M82 32C124 20 120 80 78 86','M82 30C120 28 116 80 78 86',''],
    GOVDE=['M42 90C-8 104 -8 196 44 210H76C128 196 128 104 78 90z','M42 90C24 112 24 188 44 210H76C96 188 96 112 78 90z','M42 90L0 150L44 210H76L120 150L78 90z','M42 90C4 92 -4 104 4 120L44 210H76L116 120C124 104 116 92 78 90z','M42 90C10 96 12 140 42 148C-4 156 0 204 44 210H76C120 204 124 156 78 148C108 140 110 96 78 90z'],
    AYAK=['M44 210C46 250 38 276 16 290H104C82 276 74 250 76 210z','M44 210L54 222V266H20V290H100V266H66V222L76 210z','M44 210H76L104 290H86L72 240H67V290H53V240H48L34 290H16z','M44 210V236H32V262H20V290H100V262H88V236H76V210z','M44 210L36 290H84L76 210z'];
  function vazo(p,q,gl){
    var k=['#b5532e','#3f7f8c','#8a6a2c'][q],a=['#f0c48a','#d8ecd6','#f3e2b0'][q],s=yol(AGIZ[p[0]]+GOVDE[p[1]]+AYAK[p[2]],gl||k)+(KULP[p[0]]?yol(KULP[p[0]],0,10,gl||k):'');if(gl)return s;
    return s+yol('M43 70h34M44 82h32M'+[4,28,6,16,16][p[1]]+' 150h'+[112,64,108,88,88][p[1]]+'M47 222h26',0,5,a)+
      '<path d="M'+[14,30,14,22,22][p[1]]+' 164l8 -9 8 9 8-9 8 9 8-9 8 9 8-9 8 9'+(p[1]===1?'':' 8-9 8 9')+'" fill="none" stroke="'+a+'" stroke-width="3"/>'+yol(AGIZ[p[0]]+GOVDE[p[1]]+AYAK[p[2]],'url(#o8vz)');
  }
  var vn=z?3:2,vk=z>1?5:4,hedef=K.O.dizi(vn,function(){return K.O.dizi(3,function(){return K.O.rast(vk);});}),vaz=hedef.map(function(p){return p.map(function(q){return(q+1+K.O.rast(vk-1))%vk;});}),vitrin=0;
  /* Kaburgalar: iki ucu ayrı biçimde, [üst uç, alt uç] */
  var kn=3+z,ters=K.O.dizi(kn,function(){return z?!!K.O.rast(2):false;}),cift=[],i,j;for(i=0;i<5;i++)for(j=i+1;j<5;j++)cift.push(K.O.rast(2)?[i,j]:[j,i]);
  var kab=K.kar(cift,kn),iskelet=false,kart=0;
  function uc(t,y,s){ // y: ucun yeri, s: 1 aşağı bakar, -1 yukarı
    var f='url(#o8km)',c=' stroke="#4d4a48" stroke-width="3" stroke-linejoin="round"',Y=function(n){return y+s*n;};
    if(t===0)return top(30,Y(4),21,f,c);
    if(t===1)return '<path d="M22 '+Y(-14)+'L4 '+Y(22)+'L18 '+Y(24)+'L30 '+Y(4)+'L42 '+Y(24)+'L56 '+Y(22)+'L38 '+Y(-14)+'z" fill="'+f+'"'+c+'/>';
    if(t===2)return '<path d="M12 '+Y(-14)+'H48L30 '+Y(30)+'z" fill="'+f+'"'+c+'/>';
    if(t===3)return '<rect x="4" y="'+(s>0?y-8:y-14)+'" width="52" height="22" rx="4" fill="'+f+'"'+c+'/>';
    return top(30,Y(4),23,f,c)+top(30,Y(4),9,'#16202f',c);
  }
  function kaburga(k,ters){ // 60x220
    var u=ters?k[1]:k[0],a=ters?k[0]:k[1];
    return '<path d="M21 30C14 80 14 140 21 190H39C46 140 46 80 39 30z" fill="url(#o8km)" stroke="#4d4a48" stroke-width="3"/><path d="M25 50C20 90 20 130 25 172" fill="none" stroke="#fffdf2" stroke-width="4" opacity=".7"/>'+uc(u,28,-1)+uc(a,192,1);
  }
  /* Işın geçidi: giriş solda, madalyon sağda; güvenli yol dışındaki çoğu karoda ışın var */
  var C=[5,6,7][z],R=[4,4,5][z],G_,Y_;
  function gecitKur(){
    for(;;){
      var y=K.O.rast(R),x=0,l=[y*C],v={};v[y*C]=1;
      while(true){var q=[[1,0],[1,0],[0,1],[0,-1],[-1,0]].filter(function(d){var X=x+d[0],Y=y+d[1];if(X<0||Y<0||X>=C||Y>=R||v[Y*C+X])return false;var k=0;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(e){var A=X+e[0],B=Y+e[1];if(A>=0&&B>=0&&A<C&&B<R&&v[B*C+A])k++;});return k===1;});if(!q.length)break;q=q[K.O.rast(q.length)];x+=q[0];y+=q[1];v[y*C+x]=1;l.push(y*C+x);if(x===C-1)break;}
      if(x===C-1&&l.length>=C+2+z){Y_=l;G_=K.O.dizi(C*R,function(i){return !v[i]&&(K.O.rast(6)>0);});return;}
    }
  }
  gecitKur();
  var gec_=0,yerim=Y_[0],iz=[];
  /* Ay evreleri: tablolardaki aylar, kapıda simgelerle */
  var TN=[3,4,5][z],simge=K.kar([0,1,2,3,4],TN),evre=simge.map(function(){return 1+K.O.rast(7);}),kapiS=K.kar(simge,TN),kad=kapiS.map(function(s){var e=evre[simge.indexOf(s)];return 1+(e+K.O.rast(6))%7;}),yuva=false;
  function ay(x,y,r,e){
    var a=M.abs(M.cos(e*M.PI/4))*r,d;if(e===4)d='<circle r="'+r+'" fill="url(#o8ay)"/>';
    else{var k=e>4?8-e:e;d='<path d="M0 '+-r+'A'+r+' '+r+' 0 0 1 0 '+r+'A'+f1(a)+' '+r+' 0 0 '+(k<2?0:1)+' 0 '+-r+'z" fill="url(#o8ay)"'+(e>4?' transform="scale(-1 1)"':'')+'/>';}
    return '<g transform="translate('+x+' '+y+')"><circle r="'+(r*1.06)+'" fill="#0a1230"/><circle r="'+r+'" fill="#1f2c55"/>'+d+'</g>';
  }
  function motif(s,c){ // 100x60 tek renk simge
    if(s===0)return '<path d="M4 22q12-16 24 0t24 0 24 0 20 0M4 42q12-16 24 0t24 0 24 0 20 0" fill="none" stroke="'+c+'" stroke-width="7" stroke-linecap="round"/>';
    if(s===1)return yol('M2 56L34 8L52 34L64 18L98 56z',c);
    if(s===2)return yol('M50 0L22 28H34L16 46H44V60H56V46H84L66 28H78z',c);
    if(s===3)return yol('M50 2L14 28H24V58H42V38H58V58H76V28H86z',c);
    return yol('M8 40H92L78 58H22zM47 4V36H20zM54 10L80 36H54z',c);
  }
  function resimT(x,y,b,s,e){ // 200x260 çerçeveli gece tablosu
    var on=['<path d="M20 170q20-14 40 0t40 0 40 0 40 0V240H20z" fill="#2c5f8c"/><path d="M20 196q20-14 40 0t40 0 40 0 40 0M20 220q20-14 40 0t40 0 40 0 40 0" fill="none" stroke="#a9d4ee" stroke-width="6"/>',
      '<path d="M20 240V200L76 126L108 176L132 146L180 210V240z" fill="#3b4f7c"/><path d="M76 126L56 152L72 158L80 148L94 154z" fill="#dfe9ff"/>',
      '<path d="M20 210q80-24 160 0v30H20z" fill="#24483f"/><path d="M100 116L68 152H84L60 184H92V222H108V184H140L116 152H132z" fill="#4c9a72"/>',
      '<path d="M20 204q80-20 160 0v36H20z" fill="#2f4152"/><path d="M100 128L52 164H64V218H136V164H148z" fill="#a8603c"/><path d="M84 180h32v38H84z" fill="#ffd879"/>',
      '<path d="M20 200q40-12 80 0t80 0v40H20z" fill="#1f4f74"/><path d="M50 190H152L136 214H66z" fill="#b5703a"/><path d="M96 122V184H60zM106 130L140 184H106z" fill="#f2e6cc"/>'][s];
    return tasi(x,y,b,kutu(4,8,200,260,'#000',6,' opacity=".35"')+kutu(0,0,200,260,'url(#o8al)',6)+kutu(12,12,176,236,'#5b4212',3)+kutu(20,20,160,220,'url(#o8gk)')+[[40,40],[150,120],[36,112],[166,50],[120,36]].map(function(q){return top(q[0],q[1],2.5,'#fff',' opacity=".8"');}).join('')+on+ay(104,76,30,e)+yol('M20 20L70 20L20 90z','#fff',0).replace('/>',' opacity=".08"/>'));
  }
  function ksk(a,b,c,d,w,k){var r1=k?'#7d7c84':'#d8cfb6',r2=k?'#8b8a92':'#e6dec6',r3=k?'#a3a2aa':'#fffbe8';return yol('M'+a+' '+b+'L'+c+' '+d,0,w+5,'#4a4a55')+top(a,b,w*.85,'#4a4a55')+top(c,d,w*.85,'#4a4a55')+yol('M'+a+' '+b+'L'+c+' '+d,0,w,r1)+top(a,b,w*.68,r2)+top(c,d,w*.68,r1)+yol('M'+(a-w*.2)+' '+b+'L'+(c-w*.2)+' '+d,0,w*.28,r3);}
  function dino(tam,acik){ // 560x360, sola bakar
    function bz(p,t){var u=1-t;return[u*u*u*p[0]+3*u*u*t*p[2]+3*u*t*t*p[4]+t*t*t*p[6],u*u*u*p[1]+3*u*u*t*p[3]+3*u*t*t*p[5]+t*t*t*p[7]];}
    var s='',rb='',Q=[[[126,84,168,52,184,104,214,130],7],[[214,130,262,172,322,150,378,158],11],[[378,158,446,170,486,112,556,52],15]],n=0;
    Q.forEach(function(q,k){for(var i=0;i<q[1];i++){var t=i/q[1],p=bz(q[0],t),p2=bz(q[0],t+.02),a=M.atan2(p2[1]-p[1],p2[0]-p[0])*57.3,b=k===2?1-t*.78:k===0?.8:1.05,h=k===1?24:k===0?14:16*(1-t);
      s+='<g transform="translate('+f1(p[0])+' '+f1(p[1])+') rotate('+f1(a)+') scale('+f1(b)+')"><path d="M-4 0L2 '+-h+'L8 '+(-h+3)+'L6 0z" fill="#b9b098" stroke="#4a4a55" stroke-width="2"/><rect x="-9" y="-8" width="18" height="16" rx="5" fill="url(#o8km)" stroke="#4a4a55" stroke-width="2.5"/></g>';
      if(k===1&&i<9){var L=[52,74,88,94,94,88,76,60,44][i],yok=!tam&&i>=2&&i<2+kn;rb+=yok?top(p[0],p[1]+12,3.5,'#ffcf6b'):yol('M'+f1(p[0])+' '+f1(p[1]+6)+'q-26 '+f1(L*.5)+' 6 '+L,0,9,'#4a4a55')+yol('M'+f1(p[0])+' '+f1(p[1]+6)+'q-26 '+f1(L*.5)+' 6 '+L,0,5.5,'#e6dec6');}}});
    function bacak(x,k){return '<g transform="translate('+x+' 0)">'+ksk(376,172,326,246,17,k)+ksk(326,246,372,300,12,k)+ksk(372,300,344,338,10,k)+yol('M344 338L300 352M344 338L312 356M344 338L332 358',0,9,'#4a4a55')+yol('M344 338L300 352M344 338L312 356M344 338L332 358',0,5,k?'#8b8a92':'#e6dec6')+'</g>';}
    var cn='<path d="M22 104C52 112 86 112 112 98L128 84L126 106C100 132 50 132 20 118z" fill="url(#o8km)" stroke="#4a4a55" stroke-width="3"/><path d="M28 106l5-11 5 11 6-12 5 12 6-12 6 12 6-12 6 11 6-12 6 10 6-11 5 8" fill="#fffbe8" stroke="#4a4a55" stroke-width="1.5"/>';
    return bacak(46,1)+rb+s+yol('M350 146C372 132 406 138 410 160C400 186 372 192 352 182C362 170 346 160 350 146z','url(#o8km)',3,'#4a4a55')+bacak(0)+ksk(222,166,206,204,8)+ksk(206,204,178,196,6)+yol('M178 196L164 190M178 196L166 204',0,5,'#e6dec6')+
      '<g'+(acik?' transform="rotate(-17 124 88)"':'')+'>'+cn+'</g>'+(acik&&!kart?tasi(34,88,.5,K.ESYA.guvkart[1]):'')+
      '<path d="M134 80C130 50 106 32 78 32C50 34 20 52 8 74C5 84 10 92 20 92L30 90l5 12 6-12 6 13 6-13 6 13 6-13 6 12 6-13 6 11 7-13C106 88 122 96 134 80z" fill="url(#o8km)" stroke="#4a4a55" stroke-width="3"/><ellipse cx="94" cy="56" rx="13" ry="12" fill="#141d30"/><path d="M52 64q12-16 22-6l-6 18q-12 2-16-12zM22 70q6-8 12-5l-4 8z" fill="#141d30"/><path d="M40 46q20-10 44-9" stroke="#fffdf0" stroke-width="4" fill="none" opacity=".8"/>';
  }
  K.esya('kemikler','Kemikler','<g transform="translate(6 14) rotate(-24 40 40)"><rect x="18" y="16" width="12" height="60" rx="5" fill="#e9e0c8" stroke="#6b6250" stroke-width="3"/><circle cx="18" cy="16" r="9" fill="#e9e0c8" stroke="#6b6250" stroke-width="3"/><circle cx="31" cy="16" r="9" fill="#e9e0c8" stroke="#6b6250" stroke-width="3"/><circle cx="24" cy="78" r="10" fill="#e9e0c8" stroke="#6b6250" stroke-width="3"/><rect x="52" y="16" width="12" height="60" rx="5" fill="#fff8e4" stroke="#6b6250" stroke-width="3"/><path d="M46 4l12 14 12-14 4 8-10 16H52L42 12z" fill="#fff8e4" stroke="#6b6250" stroke-width="3"/><circle cx="58" cy="78" r="10" fill="#fff8e4" stroke="#6b6250" stroke-width="3"/></g>');
  K.esya('guvkart','Güvenlik kartı','<rect x="8" y="20" width="84" height="60" rx="8" fill="#22426e" stroke="#8fb6e8" stroke-width="4"/><path d="M32 32l16 6v14q0 12-16 18-16-6-16-18V38z" fill="#ffd24a" stroke="#7a5a10" stroke-width="3"/><path d="M58 38h26M58 50h26M58 62h16" stroke="#cfe2fb" stroke-width="6"/>');
  K.esya('madalyon','Ay madalyonu','<circle cx="50" cy="52" r="42" fill="#c9962c"/><circle cx="50" cy="52" r="42" fill="none" stroke="#6b4a08" stroke-width="4"/><circle cx="50" cy="52" r="32" fill="#1c2a5a" stroke="#ffe39a" stroke-width="3"/><path d="M56 26a27 27 0 1 0 18 40a22 22 0 1 1-18-40z" fill="#fff1c0"/><path d="M20 34q8-14 20-18" stroke="#fff3c4" stroke-width="5" fill="none" stroke-linecap="round"/>');
  function harita(px,py,h,tam){ // kamera görüntüsü: zorlukla birlikte dönük
    var don_=[0,180,90][z],cx=C*h/2,cy=R*h/2,s='';
    G_.forEach(function(g,i){var X=i%C*h,Y=M.floor(i/C)*h;s+=kutu(X+2,Y+2,h-4,h-4,g?'#3a0f16':'#12392f',5)+(g?yol('M'+(X+h*.12)+' '+(Y+h*.22)+'L'+(X+h*.88)+' '+(Y+h*.78)+'M'+(X+h*.12)+' '+(Y+h*.78)+'L'+(X+h*.88)+' '+(Y+h*.22),0,h*.07,'#ff4a4a'):'');});
    var a=Y_[0],b=Y_[Y_.length-1];
    s+=grup(ayakizi(h*.0075),'transform="translate('+f1((a%C+.5)*h)+' '+f1((M.floor(a/C)+.5)*h)+') rotate('+-don_+')"')+grup(madal(h*.0075),'transform="translate('+f1((b%C+.5)*h)+' '+f1((M.floor(b/C)+.5)*h)+') rotate('+-don_+')"');
    return '<g transform="translate('+px+' '+py+') rotate('+don_+') translate('+-cx+' '+-cy+')">'+s+'</g>';
  }
  function ayakizi(b){return '<g transform="scale('+f1(b*100)/100+')"><path d="M-20 -26q14-4 16 12t-6 22q-14 4-15-10t5-24zM-16 16q12-2 11 8t-9 10-8-8zM20 -6q14 2 12 18t-12 18q-12-2-10-14t10-22zM10 36q12 2 10 10t-10 6-8-8z" fill="#ffe08a"/></g>';}
  function madal(b){return tasi(f1(-50*b),f1(-50*b),b,K.ESYA.madalyon[1]);}
  var P=[[338,104],[338,262],[964,104],[964,262],[1078,150]],NY=[0,2,4,1,3];
  return{gizli:{hedef:hedef,vaz:vaz,vk:vk,kab:kab,ters:ters,yol:Y_,C:C,isin:G_,kad:kad,kapi:kapiS.map(function(s){return evre[simge.indexOf(s)];})},ad:'Müzede Gece',giris:'Müze kapanmış, alarmlar açık.',
  ciz:function(){
    var ze='',n,YR=[640,668,708,764,860];
    for(j=0;j<4;j++)for(i=-9;i<9;i++)if((i+j)%2===0){var a=(YR[j]-430)/210,b=(YR[j+1]-430)/210;ze+='M'+f1(700+i*120*a)+' '+YR[j]+'H'+f1(700+(i+1)*120*a)+'L'+f1(700+(i+1)*120*b)+' '+YR[j+1]+'H'+f1(700+i*120*b)+'z';}
    var pil=function(x){return kutu(x,40,44,600,'url(#o8su)')+[9,20,31].map(function(q){return kutu(x+q,70,4,530,'#0f1a35',2,' opacity=".55"');}).join('')+kutu(x-10,36,64,26,'#50628f',4)+kutu(x-10,36,64,6,'#8ea4d4',3)+kutu(x-8,606,60,34,'#33446e',3);};
    return sahne('<defs>'+lg('o8dv',[[0,'#1b2748'],[.5,'#2c3e6c'],[1,'#16213f']])+lg('o8gk',[[0,'#0a1233'],[.55,'#26407f'],[1,'#7593cf']])+rg('o8ay',[[0,'#fffdf0'],[.7,'#f7ecc0'],[1,'#d8c48a']],'cx=".6" cy=".4"')+rg('o8hl',[[0,'#eaf2ff',.75],[.25,'#bcd2ff',.35],[1,'#9dbcff',0]])+lg('o8ze',[[0,'#40588a'],[.45,'#273a66'],[1,'#16213f']])+lg('o8hz',[[0,'#cfe0ff',0],[.3,'#cfe0ff',.2],[.65,'#bcd2ff',.2],[1,'#a8c4ff',0]])+lg('o8km',[[0,'#fff9e6'],[.55,'#ddd3b8'],[1,'#a39a86']])+lg('o8al',[[0,'#f0cf7a'],[.5,'#a87a24'],[1,'#e0b550']],'x1="0" y1="0" x2="1" y2="1"')+lg('o8su',[[0,'#1c2a50'],[.35,'#5a6fa6'],[1,'#18244a']],'x1="0" y1="0" x2="1" y2="0"')+
      lg('o8vz',[[0,'#fff',.42],[.3,'#fff',0],[.6,'#000',0],[1,'#000',.5]],'x1="0" y1="0" x2="1" y2="0"')+lg('o8ah',[[0,'#7a4a2c'],[1,'#371d10']])+lg('o8bz',[[0,'#4a3520'],[.4,'#a57a3e'],[.6,'#8a622c'],[1,'#3a2712']],'x1="0" y1="0" x2="1" y2="0"')+lg('o8mr',[[0,'#dfe6f5'],[.2,'#8b99bd'],[1,'#3a4668']])+rg('o8lb',[[0,'#ffdf9a',.6],[1,'#ffdf9a',0]])+rg('o8kr',[[0,'#ff5a5a',.5],[1,'#ff2a2a',0]])+
      '<clipPath id="o8cp"><path d="M514 560V250A186 186 0 0 1 886 250V560z"/></clipPath></defs>'+
      kutu(0,0,1400,640,'url(#o8dv)')+kutu(0,0,1400,36,'#0d1630')+kutu(0,30,1400,8,'#6d83b8')+kutu(0,560,1400,80,'#141f3d')+kutu(0,556,1400,6,'#5a70a6')+O.dizi(12,function(i){return kutu(i*120+10,574,100,52,'none',3,' stroke="#2c3d69" stroke-width="3"');}).join('')+
      // Pencere ve gece
      '<path d="M494 572V250A206 206 0 0 1 906 250V572z" fill="#45578a"/><path d="M494 572V250A206 206 0 0 1 906 250" fill="none" stroke="#a9bdec" stroke-width="4"/><g clip-path="url(#o8cp)">'+kutu(500,40,400,530,'url(#o8gk)')+O.dizi(44,function(i){return top(f1(514+rs(i)*372),f1(66+rs(i+90)*300),f1(1+rs(i+40)*1.8),'#fff',' opacity="'+f1(.4+rs(i+7)*.6)+'"');}).join('')+top(790,176,170,'url(#o8hl)')+top(790,176,46,'url(#o8ay)')+top(776,164,8,'#d9c88f')+top(804,190,11,'#d9c88f')+top(800,158,5,'#d9c88f')+
      yol('M510 470h40v-44h30v30h36v-70l24-24 24 24v84h44v-50h52v36h30v-60h34v48h40v-30h40v170H510z','#0c1534')+O.dizi(16,function(i){return kutu(f1(520+rs(i+3)*360),f1(484+rs(i+60)*60),6,9,'#ffd98a',1,' opacity=".8"');}).join('')+'</g>'+
      yol('M694 66V560M606 100V560M790 100V560M514 250H886M514 400H886',0,9,'#24325c')+yol('M696 66V560M608 100V560M792 100V560M514 247H886M514 397H886',0,2.5,'#90a7dd')+kutu(480,560,440,18,'#5e73a8',4)+
      pil(438)+pil(918)+
      kutu(0,640,1400,220,'url(#o8ze)')+yol(ze,'#5674b4').replace('/>',' opacity=".2"/>')+kutu(0,638,1400,5,'#7f98d2',0,' opacity=".6"')+
      sus('<path d="M514 240H694L560 860H170z" fill="url(#o8hz)"/><path d="M700 240H886L960 860H640z" fill="url(#o8hz)" opacity=".8"/>'+elips(560,800,360,60,'url(#o8hl)',' opacity=".5"')+'')+
      // Duvar tabloları
      simge.map(function(s,i){var p=P[NY[i]];return yer('tablo'+i,resimT(p[0],p[1],.52,s,evre[i]));}).join('')+
      // Gölge afişi
      yer('golge',kutu(38,92,268,212,'#000',6,' opacity=".35"')+kutu(32,84,268,212,'#d9cda8',5)+kutu(32,84,268,34,'#6b2430',5)+yazi(166,110,24,'GÖLGELER','#ffe7b8')+hedef.map(function(p,i){return tasi(166-vn*42+i*84+8,128,.55,vazo(p,i,'#23263a'));}).join(''))+
      // Vitrin
      yer('vitrin',elips(186,650,180,14,'#000',' opacity=".45"')+kutu(34,530,304,116,'url(#o8ah)',5)+kutu(34,526,304,10,'#c08a4e',3)+(vitrin?kutu(64,566,244,60,'#150b06',4)+kutu(56,594,260,52,'#8a5835',5)+top(186,620,8,'#e0b550'):kutu(64,558,244,62,'#5b3520',4)+kutu(64,558,244,4,'#a06c42',2)+top(186,590,8,'#e0b550'))+kutu(44,322,284,206,'#0e1a36',4,' opacity=".75"')+elips(186,420,130,110,'url(#o8lb)')+
        vaz.map(function(p,i){return elips(186-vn*46+i*92+46,520,36,6,'#000',' opacity=".5"')+tasi(186-vn*46+i*92+13,348,.6,vazo(p,i));}).join('')+kutu(44,322,284,206,'#bcd6ff',4,' opacity=".08"')+yol('M64 526L150 324M96 526L182 324',0,10,'rgba(220,235,255,.14)')+kutu(44,322,284,206,'none',4,' stroke="#9db6e6" stroke-width="5"'))+
      // İskelet ve kaidesi
      yer('iskelet',elips(690,742,300,20,'#000',' opacity=".5"')+yol('M430 664H950L968 736H412z','url(#o8mr)')+elips(690,664,262,20,'#aebbdc')+elips(690,662,250,15,'#5a698f')+kutu(596,690,190,34,'#a07a34',4)+yazi(691,715,24,'DEV AVCI','#2a1a06')+yol('M718 664V470M560 664V470',0,6,'#3a4668')+tasi(420,300,.99,dino(iskelet,iskelet)))+
      // Kazı çizimi
      yer('cizim',elips(516,836,90,10,'#000',' opacity=".45"')+kutu(504,776,22,60,'#4b5a80')+kutu(476,828,80,12,'#33446e',5)+yol('M430 738H600L618 800H412z','#7f5d2a')+yol('M438 744H592L606 793H424z','#efe3bf')+kab.slice(0,kn).map(function(_,i){return yol('M'+(470+i*26)+' 756q-10 14 0 28',0,5,'#6b5a3c');}).join('')+yol('M446 753H586',0,4,'#8a2f2c'))+
      // Güvenlik masası
      yer('konsol',yol('M40 860L66 772H330L356 860z','#24304e')+yol('M66 772H330L334 784H62z','#7488b8')+kutu(96,656,204,122,'#0b1020',10)+kutu(96,656,204,122,'none',10,' stroke="#5a6d9c" stroke-width="4"')+kutu(108,668,180,98,kart===2?'#0a2a24':'#0d1626',5)+(kart===2?'<g transform="translate(198 717) scale(.17)">'+harita(0,0,z>1?74:92)+'</g>':yazi(198,726,26,'KAMERA','#4f679c'))+kutu(120,800,120,14,'#0b1020',4)+kutu(126,804,108,5,kart===2?'#4be07a':'#ff6a5a',2,' class="kc-titre"')+[0,1,2].map(function(i){return top(266+i*24,808,7,['#ffd24a','#5aa8ff','#ff6a5a'][i]);}).join(''))+
      // Çıkış kapısı
      yer('kapi',elips(1272,704,120,12,'#000',' opacity=".5"')+'<path d="M1156 700V350A116 116 0 0 1 1388 350V700z" fill="#50628f"/><path d="M1156 700V350A116 116 0 0 1 1388 350" fill="none" stroke="#a9bdec" stroke-width="3"/><path d="M1170 700V352A102 102 0 0 1 1374 352V700z" fill="url(#o8bz)"/>'+kutu(1269,252,6,448,'#2a1a0a')+[1184,1286].map(function(x){return kutu(x,560,74,120,'none',4,' stroke="#e0b768" stroke-width="4"')+kutu(x,352,74,66,'none',4,' stroke="#e0b768" stroke-width="4"');}).join('')+top(1272,482,58,'#2f2010')+top(1272,482,58,'none',' stroke="#e0b768" stroke-width="5"')+(yuva?tasi(1226,434,.92,K.ESYA.madalyon[1]):top(1272,482,38,'#120b05')+yol('M1246 462a34 34 0 0 1 40-16',0,3,'#6e4f22'))+O.dizi(TN,function(i){return top(1272-(TN-1)*17+i*34,322,13,'#0a1230',' stroke="#e0b768" stroke-width="3"');}).join('')+[1252,1292].map(function(x){return top(x,600,7,'#f0cf7a');}).join(''))+
      // Işınlı madalyon
      yer('zemin',elips(1060,760,104,14,'#000',' opacity=".5"')+yol('M1010 640H1110L1120 756H1000z','url(#o8mr)')+kutu(1002,628,116,16,'#c3cfea',4)+(gec_?'':top(1060,590,70,'url(#o8lb)')+tasi(1024,554,.72,K.ESYA.madalyon[1])+'<path d="M1012 628V588A48 48 0 0 1 1108 588V628z" fill="#cfe2ff" opacity=".16"/><path d="M1012 628V588A48 48 0 0 1 1108 588V628" fill="none" stroke="#d6e5ff" stroke-width="3"/>')+
        [936,1160].map(function(x){return kutu(x,560,16,220,'#1a2542',5)+kutu(x+3,566,4,208,'#6f86ba',2)+[590,650,710,760].map(function(y){return top(x+8,y,6,gec_?'#3a4668':'#ff8a8a');}).join('');}).join('')+
        (gec_?'':'<g class="kc-titre">'+[[590,650],[650,590],[650,760],[710,710],[760,650]].map(function(q){return yol('M950 '+q[0]+'L1162 '+q[1],0,12,'rgba(255,60,60,.22)')+yol('M950 '+q[0]+'L1162 '+q[1],0,3,'#ff7a7a');}).join('')+'</g>')));
  },
  is:(function(){
    var is={
      golge:function(){tuval(K,'Gölge resmi').ciz(kutu(0,0,1200,620,'#6b2430',18)+kutu(16,16,1168,588,'#d9cda8',10)+kutu(16,540,1168,64,'#b9a878',8)+hedef.map(function(p,i){return elips(600+(i-(vn-1)/2)*350,562,150,14,'#000',' opacity=".25"')+tasi(600+(i-(vn-1)/2)*350-108,40,1.8,vazo(p,i,'#23263a'));}).join(''));},
      vitrin:function(){
        if(vitrin){de('Vitrinin çekmecesi açık, boş.');return;}
        var t=tuval(K,'Vitrin'),X=function(i){return 600+(i-(vn-1)/2)*350;};
        function yz(){t.ciz(kutu(0,0,1200,620,'#0e1830',18)+elips(600,300,620,330,'url(#o8lb)',' opacity=".55"')+kutu(0,540,1200,80,'url(#o8ah)',14)+kutu(0,536,1200,8,'#c08a4e')+vaz.map(function(p,i){return elips(X(i),562,150,13,'#000',' opacity=".5"')+tasi(X(i)-108,40,1.8,vazo(p,i))+[0,1,2].map(function(q){return '<rect data-v="'+i+','+q+'" x="'+(X(i)-150)+'" y="'+(40+[0,90,210][q]*1.8)+'" width="300" height="'+[90,120,85][q]*1.8+'" fill="transparent"/>';}).join('');}).join('')+sus(yol('M60 620L300 0M110 620L350 0',0,18,'rgba(210,228,255,.07)')));}yz();
        O.dokun(t.r,function(e){var v=t.bul(e,'data-v');if(!v||vitrin)return;v=v.split(',');var p=vaz[v[0]];p[v[1]]=(p[v[1]]+1)%vk;O.nota(300+v[1]*80,.06);yz();
          if(vaz.join()===hedef.join()){vitrin=1;K.oldu(t.r,function(){K.ver('kemikler');K.ciz();de('Çekmece açıldı. Kemikler alındı.');});}});
      },
      cizim:function(){tuval(K,'Kazı çizimi').ciz(kutu(0,0,1200,620,'#7f5d2a',14)+kutu(14,14,1172,592,'#efe3bf',8)+O.dizi(9,function(i){return kutu(14,70+i*62,1172,2,'#cdbb8a',0,' opacity=".6"');}).join('')+yol('M60 150C300 110 900 110 1140 150',0,46,'#8a7a5a')+yol('M60 150C300 110 900 110 1140 150',0,34,'#d8caa0')+O.dizi(kn,function(i){return tasi(600+(i-(kn-1)/2)*210-42,175,1.55,kaburga(kab[i])).replace(/#o8km/g,'#o8km');}).join('')+yol('M70 560H330M70 544v32M330 544v32',0,5,'#8a2f2c')+yol('M1090 520q-60-30-100 20M1090 520l-26-20M1090 520l-32 6',0,5,'#8a2f2c'));},
      iskelet:function(){
        if(iskelet){if(kart===0){kart=1;K.ver('guvkart');K.ciz();}else de('İskelet tamam.');return;}
        if(kart!==-1&&!K.kullan('kemikler')){de('İskeletin kaburgaları eksik.');return;}kart=-1;
        var t=tuval(K,'İskelet'),yr=O.dizi(kn,null),tp=K.kar(O.dizi(kn,function(i){return i;}),kn),kapali=false; // yr[yuva]=kemik
        function SX(i){return 600+(i-(kn-1)/2)*200;}
        function yz(){
          t.ciz(kutu(0,0,1200,620,'#131d38',18)+kutu(0,350,1200,270,'url(#o8ah)',16)+kutu(0,346,1200,8,'#c08a4e')+yol('M0 66C300 36 900 36 1200 66',0,60,'#4a4a55')+O.dizi(15,function(i){return '<rect x="'+(i*82-10)+'" y="'+f1(26+M.pow((i-7)/7,2)*18)+'" width="70" height="52" rx="14" fill="url(#o8km)" stroke="#4a4a55" stroke-width="4"/>';}).join('')+
            O.dizi(kn,function(i){return elips(SX(i),92,30,12,'#0a1020')+kutu(SX(i)-42,104,84,232,'#0b1326',20,' opacity=".6" stroke="#5a6d9c" stroke-width="3" stroke-dasharray="10 10"');}).join('')+
            tp.map(function(k,i){var s=yr.indexOf(k),x=s>=0?SX(s)-30:SX(i)-30,y=s>=0?108:376;return '<g data-p="'+k+'" transform="translate('+x+' '+y+')">'+kutu(-30,-6,120,236,'transparent')+kaburga(kab[k],ters[k])+'</g>';}).join(''));
        }yz();
        tasima(K,t,'data-p',function(tip,k,x,y){
          if(kapali)return;k=+k;var s=yr.indexOf(k);
          if(tip==='dok'){ters[k]=!ters[k];O.nota(330,.06);}
          else if(tip==='birak'){if(s>=0)yr[s]=null;var q=M.round((x+30-600)/200+(kn-1)/2);if(y<260&&q>=0&&q<kn&&M.abs(x+30-SX(q))<95){yr[q]=k;O.gurultu(.08,900,.4);}}
          yz();
          if(yr.every(function(v){return v!==null;})){
            if(yr.every(function(v,i){return v===i&&!ters[v];})){kapali=true;K.oldu(t.r,function(){iskelet=true;kart=0;K.ciz();de('Kafatasının ağzı açıldı.');});}
            else{kapali=true;K.hata(t.r);K.a.sure(function(){yr=O.dizi(kn,null);kapali=false;if(K.acikMi(t.r))yz();},450);}
          }
        });
      },
      konsol:function(){
        if(kart!==2){if(K.kullan('guvkart')){kart=2;O.nota(500,.2);K.ciz();de('Kamera açıldı.');}else de('Ekran kart bekliyor.');return;}
        var h=z>1?80:C>5?138:140;tuval(K,'Güvenlik kamerası').ciz(kutu(0,0,1200,620,'#05080f',18)+kutu(14,14,1172,592,'#0a1d1c',12)+O.dizi(20,function(i){return kutu(14,24+i*30,1172,2,'#1d4a42',0,' opacity=".5"');}).join('')+harita(600,310,h)+top(60,58,12,'#ff4a4a',' class="kc-titre"')+yazi(118,68,28,'CANLI','#ffb0b0'));
      },
      zemin:function(){
        if(gec_){de('Kaide boş, ışınlar söndü.');return;}
        var t=tuval(K,'Işınlı geçit'),h=R>4?116:138,x0=600-C*h/2,y0=310-R*h/2,yan=-1;yerim=Y_[0];iz=[yerim];
        function yz(){
          var b=Y_[Y_.length-1];
          t.ciz(kutu(0,0,1200,620,'#070d1c',18)+elips(600,310,640,330,'url(#o8hl)',' opacity=".25"')+O.dizi(C*R,function(i){var X=x0+i%C*h,Y=y0+M.floor(i/C)*h,v=iz.indexOf(i)>=0;return '<g data-t="'+i+'">'+kutu(X+3,Y+3,h-6,h-6,v?'#6f8fd0':(i+M.floor(i/C)*(C%2?0:1))%2?'#24355f':'#2e4272',6)+yol('M'+(X+8)+' '+(Y+h-10)+'V'+(Y+8)+'H'+(X+h-10),0,3,'rgba(190,212,255,'+(v?.7:.25)+')')+'</g>';}).join('')+
            sus(grup(madal(h*.0075),'transform="translate('+(x0+(b%C+.5)*h)+' '+(y0+(M.floor(b/C)+.5)*h)+')"')+(yan>=0?[.2,.5,.8].map(function(q){var X=x0+yan%C*h,Y=y0+M.floor(yan/C)*h;return yol('M'+X+' '+(Y+h*q)+'L'+(X+h)+' '+(Y+h*(1-q)),0,16,'rgba(255,50,50,.4)')+yol('M'+X+' '+(Y+h*q)+'L'+(X+h)+' '+(Y+h*(1-q)),0,5,'#ff8080');}).join(''):'')+
            top(x0+(yerim%C+.5)*h,y0+(M.floor(yerim/C)+.5)*h,h*.44,'url(#o8lb)')+grup(ayakizi(h*.009),'transform="translate('+(x0+(yerim%C+.5)*h)+' '+(y0+(M.floor(yerim/C)+.5)*h)+')"')));
        }yz();
        O.dokun(t.r,function(e){
          var i=t.bul(e,'data-t');if(i===null||yan>=0||gec_)return;i=+i;if(M.abs(i%C-yerim%C)+M.abs(M.floor(i/C)-M.floor(yerim/C))!==1)return;
          if(G_[i]){yan=i;yz();K.hata(t.r);de('Işına dokunuldu.');K.a.sure(function(){yan=-1;yerim=Y_[0];iz=[yerim];if(K.acikMi(t.r))yz();},700);return;}
          yerim=i;iz.push(i);O.nota(260+iz.length*24,.05);yz();if(i===Y_[Y_.length-1]){gec_=1;K.oldu(t.r,function(){K.ver('madalyon');K.ciz();});}
        });
      },
      kapi:function(){
        if(!yuva){if(K.kullan('madalyon')){yuva=true;O.gurultu(.25,500,.6);K.ciz();de('Madalyon yerine oturdu.');}else de('Kapının ortasında yuvarlak bir boşluk var.');return;}
        var t=tuval(K,'Kapıdaki aylar'),bit=false,X=function(i){return 600+(i-(TN-1)/2)*226;};
        function yz(){t.ciz(kutu(0,0,1200,620,'url(#o8bz)',18)+kutu(20,20,1160,580,'none',12,' stroke="#e0b768" stroke-width="5"')+kad.map(function(e,i){return kutu(X(i)-86,66,172,140,'#3a2712',14)+kutu(X(i)-86,66,172,140,'none',14,' stroke="#e0b768" stroke-width="4"')+tasi(X(i)-65,98,1.3,motif(kapiS[i],'#f3d694'))+'<g data-a="'+i+'">'+top(X(i),388,104,'#2a1a0a')+top(X(i),388,100,'none',' stroke="#e0b768" stroke-width="7"')+O.dizi(8,function(k){var b=k*M.PI/4;return top(f1(X(i)+M.sin(b)*100),f1(388-M.cos(b)*100),7,'#fff0b8');}).join('')+ay(X(i),388,80,e)+'</g>';}).join(''));}yz();
        O.dokun(t.r,function(e){var i=t.bul(e,'data-a');if(i===null||bit)return;kad[i]=kad[i]%7+1;O.gurultu(.06,800,.4);yz();if(kad.every(function(k,q){return k===evre[simge.indexOf(kapiS[q])];})){bit=true;K.oldu(t.r,K.gecti);}});
      }
    };
    simge.forEach(function(s,i){is['tablo'+i]=function(){tuval(K,'Tablo').ciz(kutu(0,0,1200,620,'#1b2748',18)+top(600,300,330,'url(#o8hl)')+resimT(380,14,2.2,s,evre[i]));};});
    return is;
  })()};
});

/* ---- 9. Firavunun Mezarı: kum → döşeme ve ayna; terazi → güneş diski; ayna yolu → ışıkta okunan yazı → lahit taşları → iki yuvalı kapı ---- */
O.kacisOda(9,function(K){
  var z=K.z,O=K.O,kutu=K.kutu,top=K.top,yol=K.yol,yer=K.yer,tasi=K.tasi,de=K.de,i;
  var alti=[0,1,2,3,4,5],isaret=K.kar(alti,6),tasSira=K.kar(alti,6); // yazı simgesi → çizgi sayısı → taş (kolayda döşeme doğrudan taşı gösterir)
  function tasi_(g){return tasSira[isaret[g]];}
  var L=4+z,yazit=[];while(yazit.length<L){var q=O.rast(6);if(z?yazit[yazit.length-1]!==q:yazit.indexOf(q)<0)yazit.push(q);}
  var sola=z>1&&!!O.rast(2),kum=false,isik=false,aynaVar=false,lahit=false,terazi=false,yuva=[0,0];
  var sira=yazit.map(tasi_);
  function simge(g,c,w){ // 100x100 yazı simgeleri
    w=w||8;var s='fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"';
    return ['<path d="M8 44Q50 4 92 44Q50 78 8 44zM46 62V90M62 60Q66 88 90 84M4 26Q50-14 96 26" '+s+'/><circle cx="50" cy="42" r="13" fill="'+c+'"/>',
      '<path d="M4 30l15-14 15 14 15-14 15 14 15-14 15 14M4 56l15-14 15 14 15-14 15 14 15-14 15 14M4 82l15-14 15 14 15-14 15 14 15-14 15 14" '+s+'/>',
      '<path d="M14 26L30 14Q48 10 52 28Q54 42 70 52L94 78L74 74L62 78Q36 78 32 54L30 32z" fill="'+c+'"/><path d="M50 76V92H64M62 76V88H76" '+s+'/>',
      '<path d="M8 86H66Q86 84 82 68Q76 56 54 60Q30 62 28 42Q28 18 52 14Q70 14 72 32" '+s+'/><path d="M60 26L84 28L78 44L64 40z" fill="'+c+'"/>',
      '<path d="M50 94V30" '+s+'/><path d="M50 82Q22 60 26 26Q34 2 54 4Q80 10 74 42Q70 66 50 82z" fill="none" stroke="'+c+'" stroke-width="'+w+'"/><path d="M50 36L34 26M50 52L32 44M50 68L34 60M50 36L66 28M50 52L68 44" '+s+'/>',
      '<ellipse cx="50" cy="60" rx="25" ry="30" fill="'+c+'"/><circle cx="50" cy="22" r="12" fill="'+c+'"/><path d="M27 48L8 36M25 62H4M28 78L12 92M73 48L92 36M75 62H96M72 78L88 92" '+s+'/>'][g];
  }
  function tas(t,x,y,b){ // değerli taş, 100x100 merkezli
    var c=[['#ff8d7a','#d42f2a','#7d1216'],['#8fc4ff','#2a6fd0','#123a7c'],['#ffeb9a','#f0b41e','#93620a'],['#93efb0','#25a35a','#0c5a30'],['#d3b0ff','#8450d0','#432080'],['#ffc890','#ee7a24','#8c3b08']][t],
      d=['M0-42A42 42 0 1 1-.1-42z','M-36-36H36V36H-36z','M0-44L46 36H-46z','M0-50Q38 0 34 18A34 34 0 1 1-34 18Q-38 0 0-50z','M-24-42H24L48 0L24 42H-24L-48 0z','M0-50L34 0L0 50L-34 0z'][t];
    return '<g transform="translate('+x+' '+y+') scale('+b+')"><path d="'+d+'" transform="translate(0 4)" fill="#000" opacity=".35"/><path d="'+d+'" fill="'+c[1]+'" stroke="'+c[2]+'" stroke-width="5"/><path d="'+d+'" transform="scale(.6)" fill="'+c[0]+'" opacity=".6"/><path d="'+d+'" transform="scale(.6)" fill="none" stroke="'+c[0]+'" stroke-width="4"/><ellipse cx="-12" cy="-14" rx="8" ry="5" fill="#fff" opacity=".9"/></g>';
  }
  function cizgiler(n,c){return O.dizi(n+1,function(k){return kutu(50-(n+1)*7.5+k*15+3,18,9,64,c,4);}).join('');}
  function doseme(){ // 1200x620 mozaik
    return kutu(0,0,1200,620,'#8a5e2c',18)+kutu(14,14,1172,592,'#c99a56',10)+O.dizi(29,function(k){return kutu(20+k*40,20,34,20,k%2?'#2f6f86':'#a8402c',3)+kutu(20+k*40,580,34,20,k%2?'#a8402c':'#2f6f86',3);}).join('')+
      isaretli.map(function(g,k){var X=46+k%3*372,Y=58+M.floor(k/3)*258;return kutu(X,Y,360,244,'#f0dcae',8)+kutu(X+8,Y+8,344,228,'none',6,' stroke="#a8773a" stroke-width="4"')+tasi(X+26,Y+58,1.25,simge(g,'#3b2410'))+yol('M'+(X+168)+' '+(Y+122)+'h24M'+(X+182)+' '+(Y+108)+'l14 14-14 14',0,7,'#a8402c')+(z?tasi(X+212,Y+62,1.2,cizgiler(isaret[g],'#2f6f86')):tas(tasi_(g),X+274,Y+122,1.15));}).join('');
  }
  var isaretli=K.kar(alti,6),stelSira=K.kar(alti,6);
  /* Terazi: küplerin ağırlıkları gizli, hepsi ayrı */
  var n=4+z,ag=K.kar(O.dizi(n,function(i){return i+1;}),n);
  function kup(k){ // 80x110
    var r=['#2f6f86','#a8402c','#3f7a46','#7a4a92','#c08a1e','#444c58'][k],bas=[
      '<path d="M16 46Q12 6 40 4Q68 6 64 46L54 48V30H26V48z" fill="'+r+'" stroke="#3b2410" stroke-width="2.5"/><ellipse cx="40" cy="28" rx="15" ry="18" fill="#d9a066" stroke="#3b2410" stroke-width="2"/><path d="M31 25h6M43 25h6M36 37h8" stroke="#3b2410" stroke-width="2.5"/>',
      '<path d="M22 46L24 2L36 20L44 20L58 2L56 26L78 38L74 46z" fill="'+r+'" stroke="#3b2410" stroke-width="2.5"/><circle cx="50" cy="28" r="3" fill="#ffe39a"/>',
      '<path d="M22 46Q14 8 42 6Q62 8 62 24L76 34L60 36L58 46z" fill="'+r+'" stroke="#3b2410" stroke-width="2.5"/><circle cx="50" cy="22" r="6" fill="#ffe39a"/><circle cx="51" cy="22" r="2.5" fill="#3b2410"/>',
      '<path d="M18 46L16 4L30 16H50L64 4L62 46z" fill="'+r+'" stroke="#3b2410" stroke-width="2.5"/><path d="M28 28l8 3M52 28l-8 3M36 38l4 3 4-3M20 36h10M50 36h10" stroke="#ffe39a" stroke-width="2.5" fill="none"/>',
      '<path d="M20 46V24Q22 10 40 14L78 26V34L52 36L50 46z" fill="'+r+'" stroke="#3b2410" stroke-width="2.5"/><path d="M50 32l4-5 4 6 4-5 4 6 4-4" stroke="#fff6dc" stroke-width="2" fill="none"/><circle cx="34" cy="20" r="3.5" fill="#fff6dc"/>',
      '<path d="M16 46Q4 22 24 12Q40-4 56 12Q76 22 64 46z" fill="'+r+'" stroke="#3b2410" stroke-width="2.5"/><path d="M40 6V44M28 14Q22 28 28 42M52 14Q58 28 52 42" stroke="#ffe39a" stroke-width="2.5" fill="none"/><path d="M33 22h3M44 22h3" stroke="#fff" stroke-width="4"/>'][k];
    return '<path d="M14 46H66Q78 62 70 84Q64 100 60 108H20Q16 100 10 84Q2 62 14 46z" fill="url(#o9kp)" stroke="#6b4a20" stroke-width="2.5"/><path d="M9 66H71M10 82H70" stroke="'+r+'" stroke-width="5"/><path d="M20 56Q16 74 24 98" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/>'+bas;
  }
  function teraziC(e){ // e: -1 sola yatık, 1 sağa; merkez 0,0 kiriş ortası, kol 150, kefe 165 aşağıda
    var a=e*9,d=M.sin(a*M.PI/180)*150,c=M.cos(a*M.PI/180)*150;
    return yol('M-9 0L-14 300H14L9 0z','url(#o9al)',2,'#6b4a08')+yol('M-70 300H70L84 322H-84z','url(#o9al)',2,'#6b4a08')+
      [[-c,-d],[c,d]].map(function(p){return yol('M'+f1(p[0])+' '+f1(p[1])+'L'+f1(p[0]-62)+' '+f1(p[1]+165)+'M'+f1(p[0])+' '+f1(p[1])+'L'+f1(p[0]+62)+' '+f1(p[1]+165),0,3,'#e8c266')+'<path d="M'+f1(p[0]-72)+' '+f1(p[1]+163)+'h144q-14 32-72 32t-72-32z" fill="url(#o9al)" stroke="#6b4a08" stroke-width="2"/>';}).join('')+
      '<g transform="rotate('+f1(a)+')">'+yol('M-156-7Q0-26 156-7V5Q0-4-156 5z','url(#o9al)',2,'#6b4a08')+'</g>'+top(0,-6,17,'#a8402c')+top(0,-6,17,'none',' stroke="#ffe39a" stroke-width="4"')+top(-150*M.cos(a*M.PI/180),-150*M.sin(a*M.PI/180),7,'#ffe39a')+top(150*M.cos(a*M.PI/180),150*M.sin(a*M.PI/180),7,'#ffe39a');
  }
  /* Ayna yolu: ışık yukarıdan girer, göze varmalı. Ayna: 0 "/" 1 "\" */
  var GC=[6,7,8][z],GR=[4,4,5][z],giris,goz,ayna,cozum;
  var YD=[[0,-1],[1,0],[0,1],[-1,0]];
  function don(d,a){return a?[3,2,1,0][d]:[1,0,3,2][d];}
  function izle(){var x=giris,y=0,d=2,p=[],k=0;while(x>=0&&y>=0&&x<GC&&y<GR&&k++<300){p.push([x,y]);var a=ayna[y*GC+x];if(a!==undefined)d=don(d,a);x+=YD[d][0];y+=YD[d][1];}return{p:p,x:x,y:y,d:d,var_:x===goz[0]&&y===goz[1]};}
  (function(){
    var m=[3,5,7][z];
    for(var dene=0;dene<9999;dene++){
      giris=O.rast(GC);ayna={};var x=giris,y=0,d=2,iz={},ok=true,k,s;
      for(k=0;k<m&&ok;k++){s=(k?1:0)+O.rast(3);while(s--){iz[y*GC+x]=1;x+=YD[d][0];y+=YD[d][1];if(x<0||y<0||x>=GC||y>=GR||ayna[y*GC+x]!==undefined){ok=false;break;}}if(!ok)break;if(iz[y*GC+x]){ok=false;break;}var a=O.rast(2);ayna[y*GC+x]=a;d=don(d,a);x+=YD[d][0];y+=YD[d][1];if(x<0||y<0||x>=GC||y>=GR||ayna[y*GC+x]!==undefined)ok=false;}
      if(!ok)continue;
      while(x>=0&&y>=0&&x<GC&&y<GR){if(ayna[y*GC+x]!==undefined){ok=false;break;}iz[y*GC+x]=1;x+=YD[d][0];y+=YD[d][1];}
      if(!ok||y<0&&x===giris)continue;goz=[x,y];
      var bos=[];for(k=0;k<GC*GR;k++)if(ayna[k]===undefined&&!iz[k])bos.push(k);if(bos.length<3+z)continue;K.kar(bos,3+z).forEach(function(b){ayna[b]=O.rast(2);});
      cozum=JSON.parse(JSON.stringify(ayna));for(k=0;k<50;k++){for(s in ayna)ayna[s]=O.rast(2);if(!izle().var_)return;}
    }
  })();
  K.esya('bronz','Bronz ayna','<path d="M44 62h12l4 32H40z" fill="#8a5a1c" stroke="#4a2c08" stroke-width="3"/><ellipse cx="50" cy="38" rx="36" ry="32" fill="#c98a34" stroke="#6b4008" stroke-width="4"/><ellipse cx="50" cy="38" rx="27" ry="23" fill="#ffe2a0"/><path d="M32 40q4-16 20-18" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>');
  K.esya('gunes','Güneş diski','<g stroke="#c98a1c" stroke-width="7" stroke-linecap="round"><path d="M50 4v12M50 84v12M4 50h12M84 50h12M18 18l8 8M74 74l8 8M18 82l8-8M74 26l8-8"/></g><circle cx="50" cy="50" r="30" fill="#f0b41e" stroke="#8a5a08" stroke-width="4"/><circle cx="50" cy="50" r="19" fill="#ffdf7a"/><path d="M34 40q6-12 18-12" stroke="#fff6d0" stroke-width="5" fill="none" stroke-linecap="round"/>');
  K.esya('ankh','Yaşam anahtarı','<path d="M50 50Q22 34 26 18Q34 2 50 4Q66 2 74 18Q78 34 50 50zM50 50V94M22 56H78" fill="none" stroke="#7a5008" stroke-width="17" stroke-linejoin="round"/><path d="M50 50Q22 34 26 18Q34 2 50 4Q66 2 74 18Q78 34 50 50zM50 50V94M22 56H78" fill="none" stroke="#ffc83a" stroke-width="10" stroke-linejoin="round"/>');
  function mesale(x,y,s){return top(x,y-50,210,'url(#o9hl)',' class="kc-titre"')+yol('M'+x+' '+(y+90)+'L'+(x-9)+' '+y+'h18z','#4a2a12',2,'#1e0f05')+yol('M'+(x-22)+' '+(y-14)+'h44l-8 22h-28z','url(#o9al)',2,'#4a2a08')+'<path d="M'+x+' '+(y-104)+'q30 40 20 70q-6 20-20 22q-16-2-21-22q-8-26 21-70z" fill="#ff8a1e"/><path d="M'+(x+s*2)+' '+(y-74)+'q16 26 10 44q-4 14-11 15q-10-2-12-15q-3-18 13-44z" fill="#ffe27a"/>';}
  function sutun(x){return yol('M'+(x+10)+' 610V200H'+(x+70)+'V610z','url(#o9su)')+[210,250,470,500].map(function(y,k){return kutu(x+10,y,60,k%2?8:16,k%2?'#2f6f86':'#a8402c');}).join('')+[0,1,2].map(function(k){return tasi(x+24,280+k*62,.32,simge((k*2+(x>700?1:0))%6,'#5b3816',11));}).join('')+yol('M'+(x+10)+' 200Q'+(x-22)+' 170 '+(x-14)+' 128H'+(x+94)+'Q'+(x+102)+' 170 '+(x+70)+' 200z','url(#o9su)')+[0,1,2,3,4].map(function(k){return yol('M'+(x+18+k*11)+' 198L'+(x+2+k*19)+' 134',0,4,k%2?'#a8402c':'#2f6f86');}).join('')+kutu(x-6,600,92,26,'#a87a42',4)+kutu(x-6,600,92,5,'#e6c086',2);}
  function lahitC(ac){ // 200x480
    return elips(100,474,110,14,'#000',' opacity=".5"')+(ac?yol('M20 470L0 170Q6 100 50 90Q48 20 100 16Q152 20 150 90Q194 100 200 170L180 470z','#1c0f06',6,'#8a5a1c')+'<g transform="translate(34 6) skewY(4)">':'<g>')+
      yol('M20 470L0 170Q6 100 50 90Q48 20 100 16Q152 20 150 90Q194 100 200 170L180 470z','url(#o9al)',4,'#5b3a08')+
      yol('M48 116Q40 22 100 20Q160 22 152 116L136 128V70Q134 48 100 48Q66 48 64 70V128z','#2a5f86',3,'#14304a')+[0,1,2].map(function(k){return yol('M'+(50+k*5)+' '+(100-k*22)+'l14 4M'+(150-k*5)+' '+(100-k*22)+'l-14 4',0,5,'#f0c44a');}).join('')+
      elips(100,82,32,38,'#e0a94a',' stroke="#6b4a08" stroke-width="2.5"')+yol('M78 76q9-8 18 0q-9 7-18 0zM104 76q9-8 18 0q-9 7-18 0z','#fff',3,'#1e1208')+top(87,76,3.5,'#1e1208')+top(113,76,3.5,'#1e1208')+yol('M98 80l-3 14h9M90 104q10 6 20 0',0,3,'#6b4a08')+yol('M94 120h12l-3 34h-6z','#2a5f86',2,'#14304a')+
      yol('M22 166Q100 236 178 166L186 200Q100 280 14 200z','#a8402c',3,'#5b1a10')+O.dizi(6,function(k){var a=(k-2.5)*.26;return tas(k,f1(100+M.sin(a)*108),f1(128+M.cos(a)*92),.19);}).join('')+
      yol('M36 250L120 284M164 250L80 284',0,12,'#e0a94a')+yol('M116 276l30-30M84 276L54 246',0,6,'#2a5f86')+[310,350,390,430].map(function(y,k){return kutu(24+k*2,y,152-k*4,9,k%2?'#a8402c':'#2a5f86',2);}).join('')+kutu(88,306,24,150,'#f3dc9c',3)+[0,1,2].map(function(k){return tasi(90,314+k*46,.2,simge(k*2,'#5b3816',13));}).join('')+yol('M30 460L12 180Q18 120 54 104',0,5,'rgba(255,240,180,.7)')+'</g>';
  }
  function kapiC(){return kutu(846,206,196,400,'#6b4722',6)+kutu(858,220,172,386,'url(#o9kt)',4)+orgu(862,224,164,380,82,64,'#7a5328','#f0d29a',5)+yol('M838 206H1050L1062 180H826z','url(#o9su)',2,'#6b4722')+top(944,190,11,'#f0b41e')+yol('M930 190Q880 178 846 196M958 190Q1008 178 1042 196',0,6,'#2f6f86')+
    top(944,316,54,'#4a2e14')+top(944,316,54,'none',' stroke="#e0a94a" stroke-width="5"')+(yuva[0]?tasi(900,272,.88,K.ESYA.gunes[1]):O.dizi(8,function(k){var a=k*M.PI/4;return yol('M'+f1(944+M.cos(a)*30)+' '+f1(316+M.sin(a)*30)+'L'+f1(944+M.cos(a)*42)+' '+f1(316+M.sin(a)*42),0,7,'#21120a');}).join('')+top(944,316,24,'#21120a'))+
    kutu(894,400,100,124,'#4a2e14',10)+kutu(894,400,100,124,'none',10,' stroke="#e0a94a" stroke-width="5"')+(yuva[1]?tasi(894,412,1,K.ESYA.ankh[1]):'<path d="M944 458Q922 446 926 432Q932 420 944 422Q956 420 962 432Q966 446 944 458zM944 458V504M922 466H966" fill="none" stroke="#21120a" stroke-width="13"/>');}
  return{gizli:{ag:ag,sira:sira,ayna:ayna,cozum:cozum,GC:GC,GR:GR,goz:goz,izle:izle,yazit:yazit,isaret:isaret,tas:tasSira},ad:'Firavunun Mezarı',giris:'Geçit arkanızdan kapandı.',
  ciz:function(){
    function yan(s){var X=function(x){return s?1400-x:x;},d='';[90,200,310,430,550,670].forEach(function(y){d+='M'+X(0)+' '+y+'L'+X(300)+' '+f1(130+(y)*.595);});[70,140,205,260].forEach(function(x){d+='M'+X(x)+' '+f1(x*.433)+'V'+f1(790-x*.633);});return yol('M'+X(0)+' 0L'+X(300)+' 130V600L'+X(0)+' 790z',s?'url(#o9ds)':'url(#o9dy)')+yol(d,0,4,'#4a2c14').replace('/>',' opacity=".55"/>');}
    return sahne('<defs>'+lg('o9dv',[[0,'#8f6232'],[.5,'#c08d4e'],[1,'#8a5a2c']])+lg('o9dy',[[0,'#b57d3e'],[.6,'#9c6a35'],[1,'#5f3b1a']],'x1="0" y1="0" x2="1" y2="0"')+lg('o9ds',[[0,'#5f3b1a'],[.4,'#9c6a35'],[1,'#b57d3e']],'x1="0" y1="0" x2="1" y2="0"')+lg('o9ze',[[0,'#7d5427'],[.4,'#c4924e'],[1,'#8a5e2c']])+lg('o9su',[[0,'#8a6030'],[.35,'#e8c48a'],[.65,'#c9994f'],[1,'#6b4520']],'x1="0" y1="0" x2="1" y2="0"')+lg('o9al',[[0,'#fff0b0'],[.35,'#eab53c'],[.7,'#b97a14'],[1,'#e0a730']],'x1="0" y1="0" x2="1" y2="1"')+lg('o9kp',[[0,'#d8c096'],[.35,'#fdf3da'],[1,'#a88a5a']],'x1="0" y1="0" x2="1" y2="0"')+lg('o9kt',[[0,'#c09255'],[1,'#8f632f']])+rg('o9hl',[[0,'#ffcf70',.75],[.35,'#ff9a30',.32],[1,'#ff7a10',0]])+lg('o9gn',[[0,'#fff6cf',.85],[1,'#ffe9a0',.12]])+lg('o9km',[[0,'#f3cf86'],[.6,'#d9a657'],[1,'#a87434']])+rg('o9ks',[[0,'#fff3c4',.7],[1,'#fff3c4',0]])+lg('o9by',[[0,'#fff4cc'],[.5,'#e0ac54'],[1,'#96621e']],'x1="0" y1="0" x2="1" y2="1"')+'</defs>'+
      yol('M0 0H1400L1100 130H300z','#4a2e16')+yol('M100 0L340 130M340 0L460 130M560 0L620 130M840 0L780 130M1060 0L940 130M1300 0L1060 130M150 65H1250',0,4,'#2c190a')+yan(0)+yan(1)+
      kutu(300,130,800,470,'url(#o9dv)')+orgu(300,130,800,470,130,78,'#6f4a22','#e8c086',3)+kutu(300,130,800,30,'#5b3816')+O.dizi(27,function(k){return kutu(306+k*30,134,20,22,['#a8402c','#e0a94a','#2f6f86'][k%3],3);}).join('')+
      yol('M300 600H1100L1400 790V860H0V790z','url(#o9ze)')+yol('M300 600L0 790M460 600L200 860M620 600L540 860M780 600L860 860M940 600L1200 860M1100 600L1400 790M220 650H1180M110 720H1290',0,3,'#6b4520')+yol('M300 600h800l24 16H276z','rgba(0,0,0,.35)')+
      O.dizi(26,function(k){var x=rs(k)*1300+40,y=640+rs(k+50)*200;return elips(x,y,f1(18+rs(k+9)*40),f1(3+rs(k+5)*5),'#f0cd8a',' opacity=".35"');}).join('')+
      // Kabartma yazı
      yer('yazit',kutu(372,190,206,262,'#6b4722',8)+kutu(380,198,190,246,isik?'#d9ab62':'#a3753c',5)+(isik?top(475,320,190,'url(#o9ks)'):'')+kutu(400,216,150,210,'none',60,' stroke="'+(isik?'#fff0b0':'#7a5328')+'" stroke-width="8"')+yol('M404 434H546',0,8,isik?'#fff0b0':'#7a5328')+(isik?yazit.map(function(g,k){return tasi(k%2?484:418,236+M.floor(k/2)*58,.46,simge(g,'#5b2c08',10));}).join(''):yol('M424 262q20-14 36 2M490 254l34 12M430 300l26 14M486 312q22-16 42 0M426 362q16-10 34 4M494 356l30 14M446 398q24-10 50 0',0,6,'#7d5429')))+
      yer('lahit',tasi(612,166,.96,lahitC(lahit)))+yer('kapi',kapiC())+sutun(292)+sutun(1030)+
      mesale(170,390,-1)+mesale(1166,262,1).replace(/kc-titre/,'')+
      // Yazılı taş (orta ve zor)
      (z?yer('stel',elips(466,664,84,12,'#000',' opacity=".45"')+yol('M396 662V548Q398 492 462 490Q528 492 532 548V662z','#4b3a34')+yol('M404 656V550Q406 502 462 500Q518 502 522 550V656z','#7a6257')+[0,1,2,3,4,5].map(function(k){var x=k%2*56+428,y=532+M.floor(k/2)*40;return kutu(x-8,y-12,3+stelSira[k]*2,18,'#ecd9b0',1)+tas(tasSira[stelSira[k]],x+22,y-2,.22);}).join('')):'')+
      // Kum ya da döşeme
      yer('kum',kum?'<g transform="matrix(.42 0 -.12 .21 486 690)">'+doseme()+'</g>':elips(700,828,270,22,'#000',' opacity=".3"')+yol('M430 824Q500 800 560 748Q620 690 700 700Q760 676 820 742Q880 806 968 826Q860 850 700 848Q520 850 430 824z','url(#o9km)')+yol('M560 752Q620 700 696 712Q650 760 600 772Q540 800 470 820Q520 790 560 752z','#ffe7b0').replace('/>',' opacity=".55"/>')+yol('M640 772q50-22 110 4M690 806q70-18 150 6M540 812q40-10 90 4',0,4,'#b98544')+tas(1,780,800,.0)+kutu(596,790,44,30,'#2f6f86',4,' transform="rotate(-14 610 800)"')+kutu(600,794,36,9,'#f0dcae',2,' transform="rotate(-14 610 800)"'))+
      // Terazi
      yer('terazi',elips(180,826,190,18,'#000',' opacity=".45"')+yol('M24 700H330L346 824H8z','url(#o9kt)')+kutu(14,682,326,24,'#e0b878',4)+[0,1,2,3,4].map(function(k){return tasi(48+k*56,730,.42,simge((k+1)%6,'#6b4520',10));}).join('')+tasi(178,452,.72,teraziC(terazi?0:.6))+(terazi?'':O.dizi(n,function(k){return'';}).join(''))+(terazi?O.dizi(n,function(k){return tasi(38+k*46,632,.46,kup(ag.indexOf(k+1)));}).join(''):[0,1,2,3].map(function(k){return tasi([34,76,228,272][k],632,.46,kup(k));}).join('')))+
      // Aynalar ve güneş huzmesi
      sus(yol('M1196 0H1300L1286 520H1206z','url(#o9gn)')+(isik?yol('M1210 480L1280 540L560 340L540 280z','rgba(255,240,170,.34)'):''))+yer('aynalar',elips(1236,816,150,16,'#000',' opacity=".45"')+yol('M1246 560L1190 812M1246 560L1306 812M1246 560V806',0,12,'#5b3410')+yol('M1246 560L1190 812M1246 560L1306 812',0,4,'#b9803c')+elips(1246,510,74,58,'#6b4008')+elips(1246,508,66,50,'url(#o9by)')+yol('M1204 512q8-34 46-38',0,9,'#fffbe6')+
        yol('M1130 690L1108 806M1130 690L1158 806',0,9,'#5b3410')+(aynaVar?elips(1130,660,46,38,'#6b4008')+elips(1130,658,40,32,'url(#o9by)')+yol('M1106 660q4-18 24-20',0,6,'#fffbe6'):yol('M1100 660q0 32 30 34t32-34',0,8,'#8a5a1c')))+
      sus(O.dizi(18,function(k){return top(f1(1204+rs(k+2)*84),f1(60+rs(k+30)*420),f1(1.5+rs(k)*2),'#fffbe0',' opacity=".7"');}).join('')));
  },
  is:{
    yazit:function(){
      if(!isik){de('Kabartma karanlıkta kalmış.');return;}var w=1040/L;
      tuval(K,'Kabartma yazı').ciz(kutu(0,0,1200,620,'#c08d4e',18)+orgu(0,0,1200,620,220,124,'#8a5e2c','#f3d49c',9)+top(600,310,560,'url(#o9ks)')+kutu(50,130,1100,300,'#d9ab62',150)+kutu(50,130,1100,300,'none',150,' stroke="#fff0b0" stroke-width="16"')+kutu(50,130,1100,300,'none',150,' stroke="#8a5a1c" stroke-width="4"')+yazit.map(function(g,k){return tasi(80+w*(k+.5)-70,210,1.4,simge(g,'#4a2408'));}).join('')+'<g transform="translate(600 520)'+(sola?' scale(-1 1)':'')+'">'+yol('M-420 0H400M360-40L412 0L360 40',0,18,'#a8402c')+top(-430,0,20,'#a8402c')+'</g>');
    },
    stel:function(){tuval(K,'Yazılı taş').ciz(kutu(0,0,1200,620,'#3a2c27',18)+kutu(20,20,1160,580,'#7a6257',60)+orgu(30,60,1140,500,500,170,'#67524a','#94796c',4)+stelSira.map(function(m,k){var X=70+k%3*360,Y=60+M.floor(k/3)*260;return kutu(X,Y,340,230,'#5b473f',16)+tasi(X+20,Y+50,1.3,cizgiler(m,'#f3e0b8'))+yol('M'+(X+166)+' '+(Y+115)+'h26M'+(X+182)+' '+(Y+101)+'l14 14-14 14',0,7,'#e0a94a')+tas(tasSira[m],X+264,Y+115,1.15);}).join(''));},
    kum:function(){
      if(kum){tuval(K,'Yer döşemesi').ciz(doseme());return;}
      var t=tuval(K,'Kum yığını'),l=[],k;for(k=0;k<60;k++)l.push([60+k%10*120+(rs(k)-.5)*40,56+M.floor(k/10)*102+(rs(k+70)-.5)*30,k]);
      t.ciz(doseme()+tasi(540,250,1.2,K.ESYA.bronz[1])+l.map(function(p){return '<path data-k="'+p[2]+'" transform="translate('+f1(p[0])+' '+f1(p[1])+') rotate('+M.floor(rs(p[2]+3)*40-20)+')" d="M-104 10Q-96-58-30-70Q50-86 92-34Q120 20 74 58Q10 88-60 66Q-108 52-104 10z" fill="url(#o9km)"/>';}).join('')+l.map(function(p){return '<path data-k="'+p[2]+'" transform="translate('+f1(p[0])+' '+f1(p[1])+')" d="M-60-10q40-30 90-10M-30 24q40-16 80 0" fill="none" stroke="'+(p[2]%2?'#b98544':'#fbe2ac')+'" stroke-width="5" opacity=".7"/>';}).join(''));
      var kal=60,yok={};
      O.surukle(t.r,function(tip,X,Y){
        if(kum)return;var q=t.nok(X,Y);l.forEach(function(p){if(!yok[p[2]]&&M.pow(p[0]-q[0],2)+M.pow(p[1]-q[1],2)<6400){yok[p[2]]=1;kal--;var e=t.r.querySelectorAll('[data-k="'+p[2]+'"]');for(var j=0;j<e.length;j++)e[j].style.display='none';O.gurultu(.06,1400,.25);}});
        if(kal<=5){kum=true;K.oldu(t.r,function(){K.ver('bronz');K.ciz();de('Kumun altından bronz bir ayna çıktı.');});}
      });
    },
    terazi:function(){
      if(terazi){de('Terazi dengede.');return;}
      var t=tuval(K,'Terazi'),yr=O.dizi(n,null),bit=false,w=560/n; // yr[küp]: null, 'L', 'R' ya da basamak
      function kim(p){return yr.indexOf(p);}
      function yz(){
        var a=kim('L'),b=kim('R'),e=a<0&&b<0?0:a<0?1:b<0?-1:ag[b]>ag[a]?1:-1,d=M.sin(e*9*M.PI/180)*150,c=e?M.cos(9*M.PI/180)*150:150;
        t.ciz(kutu(0,0,1200,620,'url(#o9dv)',18)+orgu(0,0,1200,460,190,92,'#7a5228','#e8c086',6)+kutu(0,462,1200,158,'url(#o9kt)',14)+kutu(0,456,1200,10,'#f0cd8a')+elips(290,462,150,12,'#000',' opacity=".3"')+tasi(290,140,1,teraziC(e))+
          O.dizi(n,function(i){var h=70+i*(150/(n-1)),X=620+i*w;return kutu(X,456-h,w-6,h,'url(#o9su)',4)+kutu(X,456-h,w-6,9,'#ffe7b0',3)+(yr.indexOf(i)<0?kutu(X+8,456-h-14,w-22,8,'#5b3816',4,' opacity=".5"'):'');}).join('')+
          tasi(620+w/2-28,398,.5,simge(4,'#5b3816',9))+yol('M'+(1180-w/2-32)+' 440l8-34 26-14 24 16 6 32z','#6b5a4c',3,'#33261c')+yol('M'+(1180-w/2-18)+' 410l18-8',0,4,'#a8978a')+
          O.dizi(n,function(k){var p=yr[k],x,y;if(p===null){x=(k+.5)*1200/n-44;y=486;}else if(p==='L'){x=290-c-44;y=140-d+165-120;}else if(p==='R'){x=290+c-44;y=140+d+165-120;}else{x=620+p*w+w/2-47;y=456-(70+p*(150/(n-1)))-119;}return '<g data-p="'+k+'" transform="translate('+f1(x)+' '+f1(y)+')">'+kutu(-6,-4,100,126,'transparent')+'<g transform="scale(1.1)">'+kup(k)+'</g></g>';}).join(''));
      }yz();
      tasima(K,t,'data-p',function(tip,k,x,y){
        if(bit)return;k=+k;
        if(tip==='birak'){var cx=x+44,cy=y+60,h=null;if(cy<440){if(cx<290)h='L';else if(cx<590)h='R';else h=M.max(0,M.min(n-1,M.floor((cx-620)/w)));}var o=h===null?-1:kim(h);if(o>=0&&o!==k)yr[o]=typeof yr[k]==='number'&&typeof h==='number'?yr[k]:null;yr[k]=h;O.gurultu(.08,600,.4);}
        yz();
        if(yr.every(function(p){return typeof p==='number';})){bit=true;if(yr.every(function(p,k){return ag[k]===p+1;}))K.oldu(t.r,function(){terazi=true;K.ver('gunes');K.ciz();});else{K.hata(t.r);K.a.sure(function(){yr=O.dizi(n,null);bit=false;if(K.acikMi(t.r))yz();},500);}}
      });
    },
    aynalar:function(){
      if(!aynaVar){if(K.kullan('bronz')){aynaVar=true;O.gurultu(.2,1200,.4);K.ciz();de('Ayna ayağına oturdu.');}else de('Ayaklardan birinin aynası yok.');return;}
      if(isik){de('Işık kabartmaya vuruyor.');return;}
      var t=tuval(K,'Ayna yolu'),h=z>1?104:124,x0=600-GC*h/2,y0=310-GR*h/2,bit=false;
      function P(x,y){return[x0+(x+.5)*h,y0+(y+.5)*h];}
      function yz(){
        var r=izle(),g=P(goz[0],goz[1]),l=[[P(giris,0)[0],0]].concat(r.p.map(function(q){return P(q[0],q[1]);})),u=P(r.x,r.y);
        g=[M.max(x0-44,M.min(x0+GC*h+44,g[0])),M.max(y0-26,M.min(y0+GR*h+26,g[1]))];
        l.push([M.max(x0-6,M.min(x0+GC*h+6,u[0])),M.max(y0-4,M.min(y0+GR*h+4,u[1]))]);if(r.var_)l.push(g);var d='M'+l.map(function(q){return f1(q[0])+' '+f1(q[1]);}).join('L');
        t.ciz(kutu(0,0,1200,620,'#4a2e14',18)+kutu(x0-8,y0-8,GC*h+16,GR*h+16,'#2c190a',8)+O.dizi(GC*GR,function(i){var X=x0+i%GC*h,Y=y0+M.floor(i/GC)*h;return kutu(X+2,Y+2,h-4,h-4,(i%GC+M.floor(i/GC))%2?'#b98a4c':'#c89a5a',5)+yol('M'+(X+7)+' '+(Y+h-8)+'V'+(Y+7)+'H'+(X+h-8),0,3,'rgba(255,240,200,.35)');}).join('')+
          '<g transform="translate('+f1(g[0]-34)+' '+f1(g[1]-30)+') scale(.68)">'+top(50,44,54,r.var_?'#fff0b0':'#6b4520')+simge(0,r.var_?'#a8402c':'#ffd98a')+'</g>'+
          yol(d,0,24,'rgba(255,236,150,.35)')+yol(d,0,9,'#fff6c8')+
          Object.keys(ayna).map(function(k){var c=P(k%GC,M.floor(k/GC)),s=h*.36;return '<g data-m="'+k+'">'+kutu(c[0]-h/2,c[1]-h/2,h,h,'transparent')+'<g transform="translate('+c[0]+' '+c[1]+') rotate('+(ayna[k]?45:-45)+')">'+top(0,6,20,'rgba(0,0,0,.3)')+kutu(-s-5,-10,s*2+10,20,'#6b4008',10)+kutu(-s,-6,s*2,12,'url(#o9by)',6)+top(0,0,8,'#a8402c')+'</g></g>';}).join('')+
          yol('M'+(P(giris,0)[0]-26)+' 0h52l-12 '+(y0-8)+'h-28z','#fff6c8'));
        return r.var_;
      }yz();
      O.dokun(t.r,function(e){var k=t.bul(e,'data-m');if(k===null||bit)return;ayna[k]=1-ayna[k];O.nota(520+ayna[k]*90,.05);if(yz()){bit=true;K.oldu(t.r,function(){isik=true;K.ciz();de('Işık kabartmaya vurdu.');});}});
    },
    lahit:function(){
      if(lahit){de('Lahdin kapağı açık.');return;}
      var t=tuval(K,'Lahdin gerdanlığı'),yan_=0,dz=K.kar(alti,6);
      function yz(){t.ciz(kutu(0,0,1200,620,'url(#o9al)',18)+yol('M0 0H330Q300 130 420 190H780Q900 130 870 0H1200V90Q1010 520 600 540Q190 520 0 90z','#a8402c')+yol('M0 110Q190 540 600 560Q1010 540 1200 110',0,16,'#2a5f86')+yol('M0 76Q200 480 600 500Q1000 480 1200 76',0,6,'#ffe39a')+
        dz.map(function(g,k){var a=(k-2.5)*.4,x=f1(600+M.sin(a)*520),y=f1(-90+M.cos(a)*440);return '<g data-g="'+g+'">'+top(x,y,80,'#6b4008')+top(x,y,74,'#eab53c')+top(x,y,62,'#4a1c10')+tas(g,x,y,1.02)+'</g>';}).join('')+
        O.dizi(L,function(k){return top(600+(k-(L-1)/2)*70,592,17,k<yan_?'#7be0f0':'#5b3a08',' stroke="#fff0b0" stroke-width="4"');}).join('')+yol('M560 0V60Q560 110 600 130Q640 110 640 60V0z','#2a5f86',4,'#14304a'));}yz();
      var bs=K.sirayla(t.r,sola?sira.slice().reverse():sira,function(){lahit=true;K.ver('ankh');K.ciz();},function(i,t_){yan_=t_?yan_+1:0;yz();});
      O.dokun(t.r,function(e){var g=t.bul(e,'data-g');if(g!==null)bs(+g,t.r);});
    },
    kapi:function(){
      if(K.kullan('gunes'))yuva[0]=1;else if(K.kullan('ankh'))yuva[1]=1;else{de(yuva[0]||yuva[1]?'Bir yuva daha boş.':'Taş kapıda iki yuva var.');return;}
      O.gurultu(.3,300,.7);K.ciz();if(yuva[0]&&yuva[1])K.gecti();else de('Taş yerinden biraz oynadı.');
    }
  }};
});
})();
