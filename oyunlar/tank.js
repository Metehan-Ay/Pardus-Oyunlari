/* Tank düellosu: geniş bir arazide her el biraz benzinle yer değiştirilir, sonra ateş edilir. Toprak patlamalarla oyulur.
   Kamera sıradaki tanka kayar; mermi uçarken iki tankı da gösterecek kadar uzaklaşır. Üstteki küçük haritaya dokununca oraya bakılır.
   Ara sıra paraşütle kutu düşer: can kutusu canı doldurur, silah kutusu özel mermi verir (ağır, üçlü, misket). Kutuyu almak için üstüne sürülür.
   Sınıflar arası maçta listeye turun sonucu yazılır: gidilen yer, açı, güç, mermi, alınan kutular. Dünya sabit adımla ve O.kesin ile yürür, bu yüzden iki tahtada birebir aynı çıkar. */
O.ekle({id:'tank',ad:'Tank Düellosu',tur:'masa',iki:true,renk:'#6d6236',nasil:'Tankı tutup sürükle, benzinin kadar gider. Sonra sahada nişan al ve ateş et. Düşen kutuları almak için üstüne sür.',
ikon:'<path d="M0 78q25-14 50-4t50 0v26H0z" fill="#4d7a3a"/><path d="M50 46L84 26l4 6-34 22z" fill="#39424d"/><path d="M34 48q0-14 16-14t16 14z" fill="#c9a03a"/><rect x="22" y="48" width="56" height="13" rx="4" fill="#ffb41f"/><rect x="18" y="60" width="64" height="15" rx="7" fill="#39424d"/><g fill="#93a7b8"><circle cx="27" cy="67.500" r="5"/><circle cx="42" cy="67.500" r="5"/><circle cx="58" cy="67.500" r="5"/><circle cx="73" cy="67.500" r="5"/></g>',
basla:function(a){
  var mac=a.mac,R1=O.kesin,DT=1/120,birik=0,kutuNo=0,alinan='',uzak=null;function rs(){return mac?mac.rast(1e6)/1e6:Math.random();}function sureli(f,ms){if(mac)mac.sure(f,ms);else a.sure(f,ms);}
  var W=1700,H=915,WW=4400,G=330,HIZ=11.4,OL=1.35,DEPO=100,M=Math,zem=[],t,sira=0,mer=[],pat=[],atildi=false,ruz=0,P=O.parca(),mesgul=true,iz=[],oyuk=0,f1=rs()*6,f2=rs()*6,tut=false,motor=0,saat=0,
    bul=O.dizi(18,function(){return{x:O.rast(WW),y:40+O.rast(230),r:24+O.rast(26)};}),dag=O.dizi(7,function(i){return[WW*(.08+i*.14)+rs()*200-100,90+rs()*180,110+rs()*80];}),agac=[],kutu=[],turNo=0,mesaj='',mt=0;
  // Mermi türleri: patlama yarıçapı, en çok hasar, kutudan kaç tane gelir
  var TUR={normal:{ad:'Normal',R:64,D:45},agir:{ad:'Ağır',R:100,D:62,n:1},uclu:{ad:'Üçlü',R:46,D:26,n:2},misket:{ad:'Misket',R:40,D:20,n:1}},OZEL=['agir','uclu','misket'];
  function sin(v,en,cok){return M.max(en,M.min(cok,v));}
  for(var i=0;i<=WW;i++){var h=700+R1.sin(i/230+f1)*62+R1.sin(i/83+f2)*20+R1.sin(i/610+f2)*40;dag.forEach(function(d){var q=(i-d[0])/d[2];if(q<6&&q>-6)h-=d[1]*R1.exp(-q*q);});zem.push(sin(h,300,H-70));}
  function yer(X){X=sin(M.round(X),0,WW);return zem[X];}
  function egim(X){return(yer(X+22)-yer(X-22))/44;}
  function otur(X){return M.min((yer(X-18)+yer(X+18))/2,yer(X)+6);}
  t=[{x:200+M.floor(rs()*250),aci:50,guc:60,c:'#e8503f'},{x:WW-200-M.floor(rs()*250),aci:50,guc:60,c:'#ffb41f'}];
  t.forEach(function(k){k.can=100;k.benzin=DEPO;k.hedef=k.x;k.y=otur(k.x);k.cep={agir:0,uclu:0,misket:0};k.sec='normal';});
  for(i=0;i<90;i++){var ax=40+O.rast(WW-80);if(t.every(function(k){return M.abs(k.x-ax)>70;}))agac.push([ax,.8+M.random()*.8]);}agac.sort(function(p,q){return p[1]-q[1];});
  function ad(s){return mac?mac.ad[s]:a.iki?['Kırmızı','Sarı'][s]:['Sen','Bilgisayar'][s];}
  function bende(){return !mesgul&&!a.bittiMi()&&(mac?mac.bizde(sira):a.iki||!sira);}
  function surer(k){return M.abs(k.hedef-k.x)>1;}
  function namlu(k,s,X){var A=k.aci*3.141592653589793/180,sn=R1.sin(A),cs=R1.cos(A),y=s?-1:1,x0=X===undefined?k.x:X,y0=X===undefined?k.y:otur(X);return{x:x0+cs*34*OL*y,y:y0-25*OL-sn*34*OL,u:cs*k.guc*HIZ*y,v:-sn*k.guc*HIZ};}
  // Bir adım ilerlemenin benzini; yokuş yukarı daha çok yakar. Geçilemeyen yerde -1
  function masraf(k,s,X,y){var e=egim(X+y*2)*y,o=t[1-s];if(X+y<34||X+y>WW-34||e<-1.9||M.abs(X+y-o.x)<84*OL&&M.abs(X+y-o.x)<M.abs(X-o.x))return -1;return .32*(1+M.max(0,-e)*1.5);}
  function uzanir(k,s,y){var X=k.x,b=k.benzin,m;while((m=masraf(k,s,X,y))>=0&&b>=m){b-=m;X+=y;}return X;}
  /* ---- Kamera ---- */
  var cam={s:.85,cx:t[0].x+600,x:0,y:0},pan=null,panTut=false,kayiyor=false,EN=W/WW,MH=72,MW=600,MX=(W-MW)/2,MY=10;
  function hedefKam(){
    var s=.85,cx,k=t[sira];
    if(mer.length||pat.length&&atildi){var xs=[t[0].x,t[1].x],y0=0;mer.forEach(function(m){xs.push(m.x);y0=M.min(y0,m.y);});
      var x0=M.min.apply(null,xs)-260,x1=M.max.apply(null,xs)+260;s=sin(M.min(W/(x1-x0),H/(H-y0+140)),EN,.85);cx=(x0+x1)/2;}
    else if(pan){cx=pan;}
    else{var y=k.x<t[1-sira].x?1:-1;cx=k.x+y*W*.24/s;}
    var yw=W/s/2;cx=sin(cx,yw,WW-yw);return{s:s,cx:cx};
  }
  function kamera(d){var h=hedefKam(),k=1-M.exp(-d*(mer.length?2.6:3.4));kayiyor=!pan&&(M.abs(h.cx-cam.cx)*cam.s>24||M.abs(h.s-cam.s)>.03);
    cam.s+=(h.s-cam.s)*k;cam.cx+=(h.cx-cam.cx)*k;cam.x=W/2-cam.cx*cam.s;cam.y=H-H*cam.s;}
  function dunya(X,Y){return[(X-cam.x)/cam.s,(Y-cam.y)/cam.s];}
  function ekran(X,Y,b){return a.nokta(x,X*cam.s+cam.x,Y*cam.s+cam.y,(b||60)*cam.s);}
  function icMini(X,Y){return X>MX-6&&X<MX+MW+6&&Y>MY-6&&Y<MY+MH+6;}
  kamera(10);
  function nisan(X,Y){
    var k=t[sira],dx=(X-k.x)*(sira?-1:1),dy=k.y-25*OL-Y;
    k.aci=M.round(sin(M.atan2(dy,M.max(dx,1))*57.3,5,88));k.guc=M.round(sin(M.hypot(dx,dy)/7,15,100));yaz();
  }
  var x=a.tuval(W,H,function(X,Y){
    if(icMini(X,Y)){panTut=true;pan=(X-MX)/MW*WW;O.ses('tik');return;}
    if(pan){pan=null;return;}
    if(!bende()||kayiyor)return;var w=dunya(X,Y),k=t[sira];tut=M.abs(w[0]-k.x)<62&&w[1]>k.y-72&&w[1]<k.y+46;if(tut)O.ses('tik');else nisan(w[0],w[1]);
  });
  x.sur=function(tip,X,Y){
    if(panTut){pan=sin((X-MX)/MW*WW,0,WW);if(tip===2)panTut=false;return;}
    if(!bende()){tut=false;return;}if(tip===2){tut=false;return;}var w=dunya(X,Y);if(tut)t[sira].hedef=sin(w[0],34,WW-34);else nisan(w[0],w[1]);};
  /* ---- Panel ---- */
  var pn=a.panel(),bz=O.el('',pn),p=O.el('tuslar',pn);p.style.gridTemplateColumns='1fr 1.3fr 1fr';
  bz.style.cssText='display:block;width:100%;padding:0 .4rem;margin-bottom:.7rem;font-size:1.25rem;color:#b9c8d4';
  bz.innerHTML='<span style="display:flex;justify-content:space-between;margin-bottom:.3rem"><span>Benzin</span><b></b></span><span style="display:block;height:1.7rem;border-radius:.5rem;background:#101820;overflow:hidden"><i style="display:block;height:100%;width:100%;border-radius:.5rem;background:linear-gradient(#ffd76a,#e8961a)"></i></span>';
  var bzY=bz.querySelector('b'),bzC=bz.querySelector('i'),bzS=-1;
  [[-1,270],[0,0],[1,90]].forEach(function(q){
    if(!q[0]){var o=O.el('',p,'Sür');o.style.cssText='display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:bold';return;}
    var e=O.el('tus',p,O.ok(q[1]));e.style.minHeight='5rem';O.dokun(e,function(){if(!bende())return;pan=null;var k=t[sira];if((k.hedef-k.x)*q[0]<0)k.hedef=k.x;k.hedef=sin(k.hedef+q[0]*55,34,WW-34);});
  });
  function satir(ad,alan,en,cok){
    var e=O.el('tus',p,'−');var o=O.el('',p);o.style.cssText='display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:2.2rem;font-weight:bold';var b=O.el('tus',p,'+');
    e.style.minHeight=b.style.minHeight='5rem';
    [[e,-1],[b,1]].forEach(function(q){O.dokun(q[0],function(){if(!bende())return;var k=t[sira];k[alan]=sin(k[alan]+q[1],en,cok);yaz();});});
    return function(){o.innerHTML='<span style="font-size:1.1rem;color:#93a7b8">'+ad+'</span>'+t[sira][alan]+(alan==='aci'?'°':'');};
  }
  var y1=satir('Açı','aci',5,88),y2=satir('Güç','guc',15,100);
  // Mermi seçimi: elde olan özel mermiler sayılarıyla görünür
  var sl=O.el('',p);sl.style.cssText='grid-column:1 / 4;display:grid;grid-template-columns:repeat(4,1fr);gap:.3rem';var SD={};
  ['normal'].concat(OZEL).forEach(function(n){var e=O.el('tus',sl);e.style.cssText='min-height:4rem;font-size:1.15rem;flex-direction:column;line-height:1.15';SD[n]=e;
    O.dokun(e,function(){if(!bende())return;var k=t[sira];if(n!=='normal'&&!k.cep[n])return;k.sec=n;yaz();});});
  var at=O.el('tus',p,'ATEŞ');at.style.cssText='grid-column:1 / 4;background:#e8503f;min-height:6.4rem;font-size:3rem';O.dokun(at,function(){if(bende()){pan=null;var k=t[sira];k.hedef=k.x;if(mac){k.x=k.hedef=M.round(k.x*10)/10;k.y=otur(k.x);mac.sonraki=1-sira;mac.gonder(kodla(k.x,k.aci,k.guc,k.sec,alinan));}ates();}});
  function yaz(){y1();y2();var k=t[sira];
    Object.keys(SD).forEach(function(n){var e=SD[n],v=n==='normal'?'∞':k.cep[n];e.innerHTML='<b>'+TUR[n].ad+'</b><span style="font-size:1rem;opacity:.8">'+v+'</span>';
      e.style.background=k.sec===n?'#ffb41f':'';e.style.color=k.sec===n?'#1a1206':'';e.style.opacity=n==='normal'||k.cep[n]?1:.35;});
    a.durum(ad(0)+' '+t[0].can+' – '+t[1].can+' '+ad(1)+' &nbsp; Sıra: '+ad(sira)+(ruz?' &nbsp; Rüzgâr '+(ruz<0?'←':'→')+' '+M.abs(M.round(ruz/4)):''));}
  function ates(){
    mesgul=true;tut=false;atildi=true;var k=t[sira],m=namlu(k,sira),tr=k.sec;if(tr!=='normal'){k.cep[tr]--;if(!k.cep[tr])k.sec='normal';}
    var l=tr==='uclu'?[-.07,0,.07]:[0];l.forEach(function(d){var c=R1.cos(d),s=R1.sin(d);mer.push({x:m.x,y:m.y,u:m.u*c-m.v*s,v:m.u*s+m.v*c,tur:tr});});
    k.tep=1;iz=[];O.gurultu(tr==='agir'?.45:.3,tr==='agir'?500:700,.6);P.sac(m.x,m.y,'#ffd76a',18,240);P.sac(m.x,m.y,'#c9d2da',10,110);yaz();
  }
  function tur(){
    // Patlamadan sonra herkes yerine otursun: tahtalar tura aynı hâlden başlar
    t.forEach(function(k){k.y=otur(k.x);});kutu.forEach(function(c){if(c.yer)c.y=yer(c.x)-14;});
    alinan='';uzak=null;ruz=mac?(rs()*2-1)*32:[0,(M.random()*2-1)*32,(M.random()*2-1)*64][a.z];t[sira].benzin=DEPO;t[sira].hedef=t[sira].x;turNo++;
    // Ara sıra paraşütle kutu düşer
    if(turNo>1&&kutu.length<3&&rs()<.5){var kx,dn=0;do{kx=300+rs()*(WW-600);dn++;}while(dn<20&&t.some(function(k){return M.abs(k.x-kx)<160;}));
      var tip=rs()<.42?'can':'silah';kutu.push({x:kx,y:-120,tip:tip,yer:false,s:M.random()*6,no:kutuNo++%36,ic:mac?OZEL[mac.rast(3)]:O.sec(OZEL)});mesaj=tip==='can'?'Can kutusu düşüyor':'Silah kutusu düşüyor';mt=2.2;O.nota(880,.05);O.nota(1180,.06,.08);}
    if(mac){
      // Kutu yere inmeden ateş edilmez: iniş her tahtada aynı arazide biter
      (function bekle(){
        if(kutu.some(function(c){return !c.yer;})){if(mac.hizli())while(kutu.some(function(c){return !c.yer;}))tik(DT);else{a.sure(bekle,100);return;}}
        mesgul=!mac.bizde(sira);yaz();if(mesgul)mac.al(sira,uzakTur,function(geri){geri(yerine());});
      })();return;
    }
    yaz();if(!a.iki&&sira)a.sure(yerSec,700);else mesgul=false;
  }
  var SIL=['normal'].concat(OZEL);
  function kodla(X,aci,guc,sec,al){return[M.round(X*10).toString(36),aci,guc,SIL.indexOf(sec)].join('.')+(al?'.'+al:'');}
  // Başka sınıfın turu: tank gittiği yere sürer, aldığı kutular verilir, nişan alıp ateş eder
  function uzakTur(q){
    var l=q.split('.'),k=t[sira],X=sin(parseInt(l[0],36)/10||k.x,34,WW-34);pan=null;
    function var_(){
      uzak=null;k.x=k.hedef=X;k.y=otur(X);(l[4]||'').split('').forEach(function(n){var c=kutu.filter(function(c){return c.no===parseInt(n,36);})[0];if(c)ver(c,k);});
      k.aci=sin(M.round(+l[1])||50,5,88);k.guc=sin(M.round(+l[2])||60,15,100);var tr=SIL[+l[3]]||'normal';k.sec=tr!=='normal'&&!k.cep[tr]?'normal':tr;yaz();
    }
    if(mac.hizli()){var_();ates();var n=0;while(atildi&&n++<2e5)tik(DT);return;}
    uzak={X:X,son:function(){var_();a.sure(ates,800);}};k.hedef=X;
  }
  // Yerinde olmayan sınıfın turunu bilgisayar hesaplar
  function yerine(){
    var k=t[sira],o=t[1-sira],s=uzanir(k,sira,-1),e=uzanir(k,sira,1),ay=[k.x],en=1e9,X=k.x,al='',i;for(i=0;i<3;i++)ay.push(s+M.random()*(e-s));
    var kt=kutu.filter(function(c){return c.yer&&c.x>s&&c.x<e&&(c.tip==='silah'||k.can<75);})[0];
    if(kt)X=kt.x;else ay.forEach(function(q){var p=dene(q,o.x).f+M.random()*40;if(p<en){en=p;X=q;}});X=M.round(X*10)/10;
    var a0=M.min(k.x,X),a1=M.max(k.x,X);kutu.forEach(function(c){if(c.yer&&c.x>a0-48&&c.x<a1+48)al+=c.no.toString(36);});
    var q=dene(X,o.x+(M.random()*2-1)*70,true).s,v=OZEL.filter(function(n){return k.cep[n];});return kodla(X,q[0],M.round(q[1]),v.length&&M.random()<.7?O.sec(v):'normal',al);
  }
  function kutuAl(k){
    kutu=kutu.filter(function(c){if(!c.yer||M.abs(c.x-k.x)>48)return true;
      if(k===t[sira]&&!mesgul)alinan+=c.no.toString(36);icindeki(c,k);return false;});
  }
  function icindeki(c,k){
    if(c.tip==='can'){var e=M.min(30,100-k.can);k.can+=e;a.ucan(ekran(k.x,k.y-90),'+'+e+' can','#7be08a',.8);}
    else{var n=c.ic;k.cep[n]+=TUR[n].n;a.ucan(ekran(k.x,k.y-90),TUR[n].ad+' mermi','#ffd24a',.8);}
    O.ses('iyi');P.sac(c.x,c.y,'#ffe8a0',16,200);yaz();
  }
  function ver(c,k){kutu.splice(kutu.indexOf(c),1);icindeki(c,k);}
  // Verilen yerden atışları dener; hedefe en yakın düşen açıyı ve gücü bulur
  function dene(X,h,ince){
    var k={aci:0,guc:0},en=1e9,s=[50,60];
    for(var A=25;A<=80;A+=ince?5:10)for(var g=20;g<=100;g+=ince?1.5:4){
      k.aci=A;k.guc=g;var m=namlu(k,sira,X),n=0;
      while(m.y<yer(m.x)&&m.x>-200&&m.x<WW+200&&n++<700){m.u+=ruz*.03;m.v+=G*.03;m.x+=m.u*.03;m.y+=m.v*.03;}
      var f=M.abs(m.x-h)+(n>699?500:0);if(f<en){en=f;s=[A,g];}
    }
    return{f:en,s:s};
  }
  // Bilgisayar benzininin yettiği yerlerden hangisinin atışa uygun olduğuna bakar; yakında kutu varsa ona gider
  function yerSec(){
    var k=t[1],s=uzanir(k,1,-1),e=uzanir(k,1,1),ay=[k.x],en=1e9,iyi=k.x;
    for(var i=0;i<[1,3,5][a.z];i++)ay.push(s+M.random()*(e-s));
    var kt=kutu.filter(function(c){return c.yer&&c.x>s&&c.x<e&&(c.tip==='silah'||k.can<75);})[0];
    if(kt&&M.random()<[.4,.8,1][a.z])iyi=kt.x;
    else ay.forEach(function(X,i){var d=dene(X,t[0].x),p=d.f+(i?0:k.yedi?90:12)+M.random()*[200,40,8][a.z];if(p<en){en=p;iyi=X;}});
    k.yedi=false;k.hedef=iyi;(function bekle(){a.sure(function(){if(surer(k)||kayiyor)bekle();else hesapla();},250);})();
  }
  function hesapla(){
    var k=t[1],d=dene(k.x,t[0].x+(M.random()*2-1)*[210,95,30][a.z],true);k.son=[k.aci,k.guc];
    var var_=OZEL.filter(function(n){return k.cep[n];});if(var_.length&&a.z&&M.random()<.7)k.sec=O.sec(var_);
    k.aci=d.s[0];k.guc=M.round(d.s[1]);yaz();a.sure(ates,800);
  }
  function patlat(m){
    var T=TUR[m.tur],R=T.R,X=M.round(m.x);pat.push({t:.95,x:m.x,y:m.y,r:R});oyuk++;O.gurultu(.8,m.tur==='agir'?320:450,.9);a.salla();
    P.sac(m.x,m.y,'#ff8a3c',R>60?38:22,R*6.5);P.sac(m.x,m.y,'#ffd24a',16,R*4);P.sac(m.x,m.y,'#6b5238',R>60?26:14,R*4.6);
    for(var i=M.max(0,X-R);i<=M.min(WW,X+R);i++){var q=m.y+M.sqrt(R*R-(i-X)*(i-X))*.85;if(zem[i]<q)zem[i]=M.min(H-30,M.max(zem[i],q));}
    agac=agac.filter(function(q){return M.abs(q[0]-m.x)>R;});
    kutu=kutu.filter(function(c){if(M.sqrt((c.x-m.x)*(c.x-m.x)+(c.y-m.y)*(c.y-m.y))<R+20){P.sac(c.x,c.y,'#c9a06a',14,220);return false;}return true;});
    t.forEach(function(k){var ux=k.x-m.x,uy=k.y-14*OL-m.y,u=M.sqrt(ux*ux+uy*uy),L=R+44;if(u<L){var h=M.round(M.min(T.D,(L-u)/L*T.D*1.6));if(h<1)return;k.can=M.max(0,k.can-h);k.vur=.4;k.yedi=true;a.ucan(ekran(k.x,k.y-90,70),'−'+h,'#ff7a66',.8);}});yaz();
  }
  a.kare(function(d){saat+=d;mt-=d;birik=M.min(.1,birik+d);while(birik>=DT&&!a.bittiMi()){birik-=DT;tik(DT);}},ciz);
  function tik(d){
    t.forEach(function(k,s){
      k.tep=M.max(0,(k.tep||0)-d*4);
      if(uzak&&s===sira){
        var uy2=uzak.X>k.x?1:-1,un=M.min(M.abs(uzak.X-k.x),190*d);k.x+=uy2*un;k.teker=(k.teker||0)+uy2*un*.14;motor-=d;if(motor<=0&&un){motor=.11;O.gurultu(.1,190,.22);P.sac(k.x-uy2*36,k.y-4,'#b9a58a',2,50);}
        k.y=otur(k.x);if(M.abs(uzak.X-k.x)<.01){var us=uzak;uzak=null;us.son();}
      }else if(!mer.length&&!pat.length&&s===sira&&surer(k)){
        var y=k.hedef>k.x?1:-1,n=M.min(M.abs(k.hedef-k.x),190*d),gi=0,m;
        while(gi<n){var ad1=M.min(1,n-gi);m=masraf(k,s,k.x,y);if(m<0||k.benzin<m*ad1){k.hedef=k.x;gi=-1;break;}k.benzin-=m*ad1;k.x+=y*ad1;gi+=ad1;}
        k.teker=(k.teker||0)+y*M.max(0,gi)*.14;motor-=d;if(motor<=0){motor=.11;O.gurultu(.1,190,.22);P.sac(k.x-y*36,k.y-4,'#b9a58a',2,50);}
        k.y=otur(k.x);kutuAl(k);
      }else{var yy=otur(k.x);if(k.y<yy-1)k.y=M.min(yy,k.y+260*d);else k.y=yy;}
      var e=M.atan(sin(egim(k.x),-1.6,1.6));k.yat=(k.yat||0)+(e-(k.yat||0))*M.min(1,d*12);
    });
    var inen=false;kutu.forEach(function(c){if(c.yer){var yy=yer(c.x)-14;if(c.y<yy)c.y=M.min(yy,c.y+260*d);else c.y=yy;return;}c.y+=(mac?320:150)*d;c.x+=ruz*(mac?.53:.25)*d;var yy2=yer(c.x)-14;if(c.y>=yy2){c.y=yy2;c.yer=true;O.gurultu(.08,300,.3);P.sac(c.x,c.y+12,'#b9a58a',8,90);inen=true;}});
    if(inen)t.forEach(kutuAl);
    pat=pat.filter(function(q){q.t-=d;return q.t>0;});
    var yeni=[];mer=mer.filter(function(m){
      m.u+=ruz*d;m.v+=G*d;m.x+=m.u*d;m.y+=m.v*d;if(mer.length===1&&(!iz.length||M.hypot(m.x-iz[iz.length-1][0],m.y-iz[iz.length-1][1])>26))iz.push([m.x,m.y]);
      // Misket tepe noktasında beşe ayrılır
      if(m.tur==='misket'&&m.v>0&&!m.ayr){m.ayr=true;for(var j=-2;j<=2;j++)yeni.push({x:m.x,y:m.y,u:m.u+j*70,v:m.v-20+M.abs(j)*12,tur:'misket',ayr:true});O.gurultu(.15,1400,.35);P.sac(m.x,m.y,'#ffd24a',10,160);return false;}
      var vur=t.some(function(k){return M.abs(m.x-k.x)<26*OL&&m.y>k.y-34*OL&&m.y<k.y+4;}),X=M.round(m.x);
      if(X<-350||X>WW+350||m.y>H+200)return false;
      if(vur||(X>=0&&X<=WW&&m.y>=zem[X])){patlat(m);return false;}
      return true;
    }).concat(yeni);
    if(atildi&&!mer.length&&!pat.length){atildi=false;
      var o=t[0].can<=0,b=t[1].can<=0;
      if(o||b){var k=o&&b?-1:o?1:0;if(mac)mac.son(k);a.bitti(k<0?'Berabere!':mac?k===mac.ben?'Kazandın!':ad(k)+' kazandı':a.iki?ad(k)+' kazandı!':k?'Bilgisayar kazandı':'Kazandın!','Kalan can: '+M.max(t[0].can,0)+' – '+M.max(t[1].can,0),mac?k===mac.ben:a.iki||k===0);return;}
      sira=1-sira;sureli(tur,500);}
  }
  function ciz(d){
    kamera(d);var s=cam.s;
    O.sabit(x,'gok',function(x){var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2d5d94');g.addColorStop(.6,'#f0b583');g.addColorStop(1,'#f7dcae');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='rgba(255,240,200,.35)';x.beginPath();x.arc(1290,290,98,0,7);x.fill();x.fillStyle='#fff1cc';x.beginPath();x.arc(1290,290,62,0,7);x.fill();});
    x.save();x.translate(cam.x,cam.y);x.scale(s,s);
    x.fillStyle='rgba(255,255,255,.35)';bul.forEach(function(b){b.x=(b.x+(ruz*.7+3)*d+WW+190)%(WW+190);var X=b.x-95;x.beginPath();x.arc(X,b.y,b.r,0,7);x.arc(X+b.r,b.y-8,b.r*1.2,0,7);x.arc(X+b.r*2.2,b.y,b.r*.9,0,7);x.fill();});
    toprak();
    // Benzinin yettiği yol toprağın üstünde işaretlenir
    if(bende()){var kk=t[sira],u1=uzanir(kk,sira,-1),u2=uzanir(kk,sira,1);if(u2-u1>8){x.strokeStyle='rgba(255,210,74,.85)';x.lineWidth=6;x.lineCap='round';x.beginPath();for(var i=u1;i<=u2;i+=6)x[i===u1?'moveTo':'lineTo'](i,yer(i)+1);x.stroke();[[u1,-1],[u2,1]].forEach(function(q){var Y=yer(q[0]);x.fillStyle='#ffd24a';x.beginPath();x.moveTo(q[0]+q[1]*17,Y-9);x.lineTo(q[0],Y-20);x.lineTo(q[0],Y+2);x.closePath();x.fill();});}}
    iz.forEach(function(n){x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.arc(n[0],n[1],3.5/M.max(.6,s),0,7);x.fill();});
    kutu.forEach(kutuCiz);
    t.forEach(function(k,sn){
      var A=k.aci*M.PI/180,y=sn?-1:1,j;k.vur=(k.vur||0)-d;
      if(sn===sira&&bende()){x.fillStyle='rgba(255,255,255,.9)';var m=namlu(k,sn),n=[16,9,5][mac?1:a.z];for(j=1;j<=n;j++){var z=j*.075;x.beginPath();x.arc(m.x+m.u*z+.5*ruz*z*z,m.y+m.v*z+.5*G*z*z,5.5-j*.16,0,7);x.fill();}}
      x.save();x.translate(k.x,k.y);x.scale(OL,OL);
      x.save();x.translate(-k.tep*5*y*M.cos(A),-25+k.tep*5*M.sin(A));x.rotate(-A*y);x.fillStyle='#2b343d';x.fillRect(sn?-38:0,-4,38,8);x.fillRect(sn?-42:34,-6,8,12);x.restore();
      x.save();x.rotate(k.yat||0);
      x.fillStyle=k.vur>0?'#fff':k.c;x.beginPath();x.arc(0,-20,14,3.14,6.29);x.fill();O.kutu(x,-26,-21,52,12,4);x.fill();x.fillStyle='rgba(255,255,255,.3)';x.beginPath();x.ellipse(-4,-28,7,2.6,-.3,0,7);x.fill();x.fillStyle='rgba(0,0,0,.2)';x.fillRect(-26,-13,52,4);
      x.fillStyle='#2b343d';O.kutu(x,-30,-11,60,13,6);x.fill();for(j=-2;j<3;j++){x.fillStyle='#8497a6';x.beginPath();x.arc(j*11,-4.5,4.2,0,7);x.fill();x.strokeStyle='#39424d';x.lineWidth=1.6;x.beginPath();var w=(k.teker||0)+j;x.moveTo(j*11-M.cos(w)*4,-4.5-M.sin(w)*4);x.lineTo(j*11+M.cos(w)*4,-4.5+M.sin(w)*4);x.stroke();}
      x.restore();
      // Uzaktan bakınca can çubuğu okunur kalsın diye büyür
      var cb=M.min(2.2,1/M.max(.45,s));x.scale(cb,cb);x.fillStyle='rgba(10,16,22,.8)';x.fillRect(-32,-70/cb-9,64,9);x.fillStyle=k.can>50?'#3fbf7f':k.can>25?'#ffb41f':'#e8503f';x.fillRect(-31,-70/cb-8,62*k.can/100,7);x.restore();
    });
    mer.forEach(function(m){var r=m.tur==='agir'?12:m.tur==='normal'?8.5:6.5,b=M.min(2,1/M.max(.5,s));x.fillStyle='#16222e';x.beginPath();x.arc(m.x,m.y,r*b,0,7);x.fill();x.fillStyle=m.tur==='agir'?'#ff5a3c':'#ff8a3c';x.beginPath();x.arc(m.x-m.u*.01,m.y-m.v*.01,r*.65*b,0,7);x.fill();});
    pat.forEach(function(q){var o=q.t/.95;x.globalAlpha=o;x.fillStyle='#ffb41f';x.beginPath();x.arc(q.x,q.y,q.r*(1.5-o*.6),0,7);x.fill();x.fillStyle='#fff2cf';x.beginPath();x.arc(q.x,q.y,q.r*o,0,7);x.fill();x.globalAlpha=1;});
    P.ciz(x,d);x.restore();
    miniCiz();
    if(mt>0){x.globalAlpha=M.min(1,mt*1.5);x.font='600 30px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';var w=x.measureText(mesaj).width+56;x.fillStyle='rgba(8,14,20,.66)';O.kutu(x,W/2-w/2,MY+MH+18,w,52,26);x.fill();x.fillStyle='#fff3d6';x.fillText(mesaj,W/2,MY+MH+54);x.globalAlpha=1;}
    var bn=M.round(t[sira].benzin);if(bn!==bzS){bzS=bn;bzY.textContent=bn;bzC.style.width=bn+'%';}
    return bende()&&!pat.length&&!surer(t[sira])&&!kayiyor&&mt<=0&&kutu.every(function(c){return c.yer;})&&!panTut;
  }
  // Toprak bir kez dünya ölçüsünde çizilir; patlama olunca yeniden
  var tc=document.createElement('canvas'),tk=-1,TY=120;
  function toprak(){
    if(tk!==oyuk+'.'+x.canvas.width){tk=oyuk+'.'+x.canvas.width;var r=M.min(x.canvas.width/W*.9,4000/WW);tc.width=M.ceil(WW*r);tc.height=M.ceil((H-TY)*r);var y=tc.getContext('2d');y.setTransform(r,0,0,r,0,-TY*r);
      [['#a89aa0',430,150,61,70],['#8a7a78',520,105,43,46]].forEach(function(q,n){y.fillStyle=q[0];y.beginPath();y.moveTo(0,H);for(var i=0;i<=WW+20;i+=20)y.lineTo(i,q[1]+M.sin(i/q[2]+f2+n*2)*q[4]+M.sin(i/q[3]+n)*18);y.lineTo(WW+20,H);y.fill();});
      agac.forEach(function(q){y.save();y.translate(q[0],yer(q[0])+6);y.scale(q[1],q[1]);y.fillStyle='#5b3a22';y.fillRect(-4,-16,8,18);[[26,-10],[21,-28],[15,-45]].forEach(function(r,i){y.fillStyle=['#2f6b3a','#38803f','#489a4b'][i];y.beginPath();y.moveTo(-r[0],r[1]);y.lineTo(0,r[1]-30);y.lineTo(r[0],r[1]);y.closePath();y.fill();});y.restore();});
      y.beginPath();y.moveTo(0,H);for(var i=0;i<=WW;i+=2)y.lineTo(i,zem[i]);y.lineTo(WW,H);y.closePath();y.fillStyle=O.gecis(y,420,H,'#7a5a3a','#3b2a1c');y.fill();
      y.strokeStyle='#4a7230';y.lineWidth=15;y.lineJoin='round';y.beginPath();for(i=0;i<=WW;i+=2)y[i?'lineTo':'moveTo'](i,zem[i]+6);y.stroke();y.strokeStyle='#79ad4d';y.lineWidth=6;y.beginPath();for(i=0;i<=WW;i+=2)y[i?'lineTo':'moveTo'](i,zem[i]+2);y.stroke();
      y.fillStyle='rgba(0,0,0,.13)';for(i=0;i<280;i++){var X=i*71%WW,Y=zem[X]+38+i*37%230;y.beginPath();y.ellipse(X,Y,11+i%4*5,5+i%3,0,0,7);y.fill();}}
    x.drawImage(tc,0,TY,WW,H-TY);
  }
  function kutuCiz(c){
    var X=c.x,Y=c.y;
    if(!c.yer){var sl=M.sin(saat*2+c.s)*.12;x.save();x.translate(X,Y);x.rotate(sl);x.strokeStyle='rgba(60,50,40,.7)';x.lineWidth=1.5;x.beginPath();x.moveTo(-14,-12);x.lineTo(-34,-62);x.moveTo(14,-12);x.lineTo(34,-62);x.moveTo(0,-14);x.lineTo(0,-66);x.stroke();
      var g=x.createLinearGradient(-44,-90,44,-60);g.addColorStop(0,'#f2f5f7');g.addColorStop(1,c.tip==='can'?'#e8503f':'#3d9be0');x.fillStyle=g;x.beginPath();x.moveTo(-46,-60);x.quadraticCurveTo(0,-112,46,-60);x.quadraticCurveTo(0,-74,-46,-60);x.fill();x.restore();}
    x.save();x.translate(X,Y);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(-15,-11,32,28);x.fillStyle='#9a6a3a';x.fillRect(-16,-14,32,28);x.strokeStyle='#5e3f20';x.lineWidth=2.5;x.strokeRect(-16,-14,32,28);x.beginPath();x.moveTo(-16,-14);x.lineTo(16,14);x.stroke();
    x.fillStyle='#f2f5f7';x.fillRect(-9,-8,18,16);
    if(c.tip==='can'){x.fillStyle='#e8503f';x.fillRect(-2.5,-6,5,12);x.fillRect(-6,-2.5,12,5);}else{x.fillStyle='#2b343d';x.beginPath();x.arc(0,1,5,0,7);x.fill();x.fillRect(-1.5,-7,3,5);x.fillStyle='#ffb41f';x.fillRect(-1,-8,2,2);}
    x.restore();
  }
  function miniCiz(){
    var sx=MW/WW,sy=MH/(H-200),i;x.fillStyle='rgba(8,14,20,.55)';O.kutu(x,MX-6,MY-6,MW+12,MH+12,9);x.fill();
    x.save();x.beginPath();x.rect(MX,MY,MW,MH);x.clip();
    x.fillStyle='#6b5238';x.beginPath();x.moveTo(MX,MY+MH);for(i=0;i<=WW;i+=20)x.lineTo(MX+i*sx,MY+(zem[i]-200)*sy);x.lineTo(MX+MW,MY+MH);x.fill();
    x.strokeStyle='#79ad4d';x.lineWidth=2;x.beginPath();for(i=0;i<=WW;i+=20)x[i?'lineTo':'moveTo'](MX+i*sx,MY+(zem[i]-200)*sy);x.stroke();
    kutu.forEach(function(c){x.fillStyle=c.tip==='can'?'#ff8a7a':'#7cc4ff';x.fillRect(MX+c.x*sx-3,MY+(c.y-200)*sy-3,6,6);});
    t.forEach(function(k){x.fillStyle=k.c;x.beginPath();x.arc(MX+k.x*sx,MY+(k.y-200)*sy-3,5,0,7);x.fill();x.strokeStyle='#10161c';x.lineWidth=1.5;x.stroke();});
    mer.forEach(function(m){x.fillStyle='#fff';x.beginPath();x.arc(MX+m.x*sx,M.max(MY+2,MY+(m.y-200)*sy),2.5,0,7);x.fill();});
    x.restore();
    var vx=MX+(-cam.x/cam.s)*sx,vw=W/cam.s*sx;x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=1.5;x.strokeRect(M.max(MX,vx),MY,M.min(vw,MW),MH);
  }
  yaz();tur();
}});
