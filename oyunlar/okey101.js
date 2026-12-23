/* 101 Okey: üç bilgisayara karşı, standart (eşsiz) 101 kuralları.
   106 taş, gösterge ve okey okeydeki gibi. 21'er taş; başlayan 22 alır ve çekmeden atar. Saatin tersine: soldakinin attığını al ya da ortadan çek, sağına at.
   Seri: aynı renk ardışık en az 3 (1 yalnız başta; 12-13-1 olmaz). Per: aynı sayı farklı renk 3-4. Okey yerine geçtiği taşın değerini alır.
   El açma: yere indirilenlerin toplamı en az 101 ya da en az 5 çift. Çift açan seri açamaz, seri açan çift açamaz; açan masadaki her sete taş işleyebilir.
   Yandan alınan taş o tur kullanılmalı; kullanılamayacak taş alınamaz, alınıp kullanılmazsa 101 ceza.
   İşlenebilecek taşı atmak 101, okeyi oyun ortasında atmak 101 ceza.
   El sonu: bitiren -101; açan elindeki taşların toplamı (okey başına +101); açmayan 202. Okey atarak, çiftten ya da elden bitişte cezalar ikiye katlanır;
   çift açıp bitiremeyen kalanın iki katını yazar. Deste biterse bitiren olmaz. 5 el sonunda en az cezası olan kazanır. */
(function(){
var M=Math,RK=['#d18a00','#1f6fc0','#22262b','#c7322a'],PR=['#ffb41f','#4aa3ff','#ff6b5a','#5fd08a'],EL=5;
function K(){return O.okeyK;}
function deger(t,ok){return t.s?ok:t;}
/* ---- Setler ---- */
// Verilen taşlar geçerli bir seri ya da per mi; sonuç {tur, v:[{r,n} sırayla], d:değer}
function setMi(l,ok){
  if(l.length<3)return null;var jk=l.filter(function(t){return K().joker(t,ok);}),gt=l.filter(function(t){return !K().joker(t,ok);}).map(function(t){return deger(t,ok);});
  if(!gt.length)return null;
  // Per
  var n=gt[0].n,rs={},per=gt.every(function(v){if(v.n!==n||rs[v.r])return false;rs[v.r]=1;return true;});
  if(per&&l.length<=4)return{tur:'per',n:n,d:n*l.length};
  // Seri
  var r=gt[0].r;if(!gt.every(function(v){return v.r===r;}))return null;var ns=gt.map(function(v){return v.n;}).sort(function(a,b){return a-b;});
  for(var i=1;i<ns.length;i++)if(ns[i]===ns[i-1])return null;
  var bas=ns[0],son=ns[ns.length-1],bos=son-bas+1-ns.length;if(bos>jk.length)return null;var art=jk.length-bos;
  while(art>0&&son<13){son++;art--;}while(art>0&&bas>1){bas--;art--;}if(art>0)return null;
  var d=0;for(i=bas;i<=son;i++)d+=i;return{tur:'seri',r:r,bas:bas,son:son,d:d};
}
function ciftMi(l,ok){if(l.length!==2)return false;var a=l[0],b=l[1];if(K().joker(a,ok)||K().joker(b,ok))return true;var x=deger(a,ok),y=deger(b,ok);return x.r===y.r&&x.n===y.n;}
// Masadaki sete bir taş eklenebilir mi; eklenince yeni set bilgisi
function islenir(s,t,ok){if(s.tur==='cift')return null;var y=setMi(s.t.concat([t]),ok);if(!y||y.tur!==s.tur)return null;if(s.tur==='per'&&y.n!==s.n)return null;if(s.tur==='seri'&&y.r!==s.r)return null;return y;}
/* ---- Eldeki en değerli setler (bilgisayar ve yardımcı hesaplar için) ---- */
function enIyi(el,ok){
  var hav={},jk=[],c=[],r,n;for(r=0;r<4;r++){c[r]=[];for(n=0;n<=13;n++)c[r][n]=0;}
  el.forEach(function(t){if(K().joker(t,ok))jk.push(t);else{var v=deger(t,ok),k=v.r+'_'+v.n;(hav[k]=hav[k]||[]).push(t);c[v.r][v.n]++;}});
  var bel={};
  function ara(w){
    var f=null;for(n=1;n<=13&&!f;n++)for(r=0;r<4;r++)if(c[r][n]){f=[r,n];break;}
    if(!f)return{v:0,l:[]};var key=c.map(function(x){return x.join('');}).join('|')+w;if(bel[key])return bel[key];
    var R=f[0],N=f[1],en,y,i;c[R][N]--;
    y=ara(w);en={v:y.v,l:y.l};
    // Per
    var dig=[];for(i=0;i<4;i++)if(i!==R&&c[i][N])dig.push(i);
    for(var m=0;m<(1<<dig.length);m++){var S=[];for(i=0;i<dig.length;i++)if(m&(1<<i))S.push(dig[i]);
      for(var g=0;g<=M.min(w,4-1-S.length);g++){var k1=1+S.length+g;if(k1<3||k1>4)continue;S.forEach(function(q){c[q][N]--;});y=ara(w-g);S.forEach(function(q){c[q][N]++;});
        if(y.v+N*k1>en.v)en={v:y.v+N*k1,l:y.l.concat([{tur:'per',n:N,r:[R].concat(S),j:g}])};}}
    // Seri: bu taş en küçük gerçek taş, önünde okey olabilir
    for(var bas=N;bas>=M.max(1,N-w);bas--){var ww=w-(N-bas),kul=[],top=0;for(i=bas;i<=N;i++)top+=i;var uz=N-bas+1;
      for(var p=N+1;p<=14;p++){
        if(uz>=3){y=ara(ww);if(y.v+top>en.v)en={v:y.v+top,l:y.l.concat([{tur:'seri',r:R,n0:N,bas:bas,son:p-1,ger:kul.slice()}])};}
        if(p>13)break;if(c[R][p]){c[R][p]--;kul.push(p);}else if(ww>0){ww--;kul.push(-p);}else break;top+=p;uz++;}
      kul.forEach(function(q){if(q>0)c[R][q]++;});}
    c[R][N]++;return bel[key]=en;
  }
  var s=ara(jk.length);
  // Setleri gerçek taşlara çevir
  var hv={};Object.keys(hav).forEach(function(k){hv[k]=hav[k].slice();});var jj=jk.slice(),setler=[];
  s.l.forEach(function(q){var t=[],i;
    if(q.tur==='per'){q.r.forEach(function(rr){t.push(hv[rr+'_'+q.n].pop());});for(i=0;i<q.j;i++)t.push(jj.pop());}
    else{for(i=q.bas;i<q.n0;i++)t.push(jj.pop());t.push(hv[q.r+'_'+q.n0].pop());q.ger.forEach(function(g){t.push(g>0?hv[q.r+'_'+g].pop():jj.pop());});}
    if(t.every(Boolean))setler.push(t);});
  return{v:s.v,setler:setler};
}
function ciftler(el,ok){var hav={},jk=[],l=[],tek=[];el.forEach(function(t){if(K().joker(t,ok))jk.push(t);else{var v=deger(t,ok),k=v.r+'_'+v.n;(hav[k]=hav[k]||[]).push(t);}});
  Object.keys(hav).forEach(function(k){var h=hav[k];while(h.length>=2)l.push([h.pop(),h.pop()]);if(h.length)tek.push(h[0]);});
  tek.sort(function(a,b){return deger(b,ok).n-deger(a,ok).n;});while(jk.length&&tek.length)l.push([tek.shift(),jk.pop()]);while(jk.length>=2)l.push([jk.pop(),jk.pop()]);return l;}
function toplam(el,ok){var t=0,j=0;el.forEach(function(q){if(K().joker(q,ok))j++;else t+=deger(q,ok).n;});return t+j*101;}
O.okey101K={setMi:setMi,ciftMi:ciftMi,islenir:islenir,enIyi:enIyi,ciftler:ciftler,toplam:toplam};

// Okey oyununun içinden seçilir; ayrı oyun olarak listede yok
O.okey101={
nasil:'Ortadan çek ya da soldakinin attığını al. Setleri ıstakada yan yana diz, aralarında boşluk bırak; Seri aç ya da Çift aç ile yere indir. Açtıktan sonra taşı masadaki sete sürükleyip işle, sonra sağına bir taş at.',
basla:function(a){
  var W=1280,H=800,TW=56,TH=78,SX=(W-15*(TW+4))/2,SY=[H-186,H-96],AD=['Sen','Sağ','Karşı','Sol'],KK=K();
  // Sınıflar arası maçta koltuklar her tahtada kendi sınıfın alta gelecek kadar döner: yk ekrandaki yeri, kk masadaki koltuğu verir
  var mac=a.mac,B=mac?mac.yon:0,izle=!!mac&&mac.izle;function yk(k){return(k-B+4)%4;}function kk(p){return(p+B)%4;}
  if(mac)AD=[0,1,2,3].map(function(p){return p||izle?mac.sinif[kk(p)]||'Bilgisayar':'Sen';});
  function insanMi(p){return !!(mac&&mac.sinif[kk(p)]);}
  function sure(f,ms){if(mac)mac.sure(f,ms);else a.sure(f,ms);}
  var acildiBuTur=[0,0,0,0],CEZ=[0,0,0,0],elNo=0,dagitan=mac?yk(mac.rast(4)):O.rast(4),el,yer,ort,atik,gos,ok,sira,hal,masa,acti,acTur,tur,yandan,ilkAt,mesaj='',msure=0,tut=null,anim=[],saat=0,sonuc=null,DUG=[],SETK=[];
  function msj(t,s){mesaj=t;msure=s||2.6;}
  function yaz(){a.durum('El '+M.min(elNo,EL)+'/'+EL+' · '+AD.map(function(n,i){return n+' '+CEZ[i];}).join(' · '));}
  function yeniEl(){
    elNo++;acildiBuTur=[0,0,0,0];var d=mac?mac.karistir(KK.deste()):O.karistir(KK.deste());gos=null;for(var i=0;i<d.length;i++)if(!d[i].s){gos=d.splice(i,1)[0];break;}
    ok=KK.okeyOf(gos);el=[[],[],[],[]];atik=[[],[],[],[]];masa=[];acti=[null,null,null,null];acTur=[-1,-1,-1,-1];tur=0;yandan=null;sonuc=null;
    sira=(dagitan+1)%4; // dağıtanın sağındaki başlar
    for(var q=0;q<4;q++){var p=yk(q),n=p===sira?22:21;for(var k=0;k<n;k++)el[p].push(d.pop());}
    ort=d;yer=[];for(i=0;i<30;i++)yer.push(null);diz('seri');
    hal=el[sira].length===22?'at':'cek';yaz();siradaki(900);
  }
  function diz(tr){
    var l=el[0].slice();l.sort(function(x,y){var jx=KK.joker(x,ok),jy=KK.joker(y,ok);if(jx!==jy)return jx?1:-1;var p=deger(x,ok),q=deger(y,ok);return tr==='cift'?(p.n-q.n||p.r-q.r):(p.r-q.r||p.n-q.n);});
    for(var i=0;i<30;i++)yer[i]=null;var j=0,on=null;
    l.forEach(function(t){var v=KK.joker(t,ok)?null:deger(t,ok);if(on&&v&&j%15){var b=tr==='cift'?!(on.n===v.n&&on.r===v.r):!(on.r===v.r&&v.n===on.n+1);if(b&&j%15<14&&l.length+M.floor(j/2)<29)j++;}if(j>=30)j=yer.indexOf(null);yer[j++]=t;on=v;});
    if(yer.filter(Boolean).length<el[0].length){for(i=0;i<30;i++)yer[i]=null;l.forEach(function(t,k){yer[k]=t;});}
  }
  function yerSil(t){var i=yer.indexOf(t);if(i>=0)yer[i]=null;}
  function yerKoy(t){var i=yer.indexOf(null);yer[i<0?0:i]=t;}
  function slotXY(i){return[SX+(i%15)*(TW+4),SY[i<15?0:1]];}
  var DESTE=[W/2-64,52],GOS=[W/2+10,52],ATIK=[[W-150,462],[W-150,64],[90,64],[90,462]];
  function oyuncuXY(p){return p===1?[W-52,170]:p===2?[W/2,24]:p===3?[52,170]:[W/2,SY[0]];}
  /* ---- Kurallar ---- */
  function solAtik(p){return atik[(p+3)%4];}
  function islek(t){for(var i=0;i<masa.length;i++)if(islenir(masa[i],t,ok))return true;return false;}
  // Yandan alınacak taş bu tur kullanılabilir mi
  function kullanilir(p,t){
    var l=el[p].concat([t]);
    if(acti[p]==='seri'){if(islek(t))return true;var e=enIyi(l,ok);return e.setler.some(function(s){return s.indexOf(t)>=0;});}
    if(acti[p]==='cift'){if(islek(t))return true;return l.some(function(u){return u!==t&&ciftMi([u,t],ok);});}
    var e2=enIyi(l,ok);if(e2.v>=101&&e2.setler.some(function(s){return s.indexOf(t)>=0;}))return true;
    var c=ciftler(l,ok);return c.length>=5&&c.some(function(s){return s.indexOf(t)>=0;});
  }
  function cek(p,kaynak){
    var t;if(kaynak==='sol'){t=solAtik(p).pop();yandan=t;}else t=ort.pop();
    el[p].push(t);hal='at';acildiBuTur[p]=0;var fr=kaynak==='sol'?ATIK[(p+3)%4]:DESTE,to=p===0?null:oyuncuXY(p);
    anim.push({t:t,fx:fr[0],fy:fr[1],tx:to?to[0]:null,ty:to?to[1]:null,k:0,gizli:(p!==0||izle)&&kaynak!=='sol'});if(mac&&mac.hizli())anim=[];if(p===0)yerKoy(t);O.nota(520,.04);
  }
  function setKoy(p,l,tr){
    l.forEach(function(t){var i=el[p].indexOf(t);el[p].splice(i,1);if(p===0)yerSil(t);if(t===yandan)yandan=null;});
    var s=tr==='cift'?{tur:'cift',t:l,p:p}:(function(){var y=setMi(l,ok);return{tur:y.tur,n:y.n,r:y.r,t:sirala(l,y),p:p};})();masa.push(s);O.nota(640,.05);
  }
  // Seride taşları sayı sırasına diz, okeyleri boşluklara koy
  function sirala(l,y){if(y.tur!=='seri')return l;var jk=l.filter(function(t){return KK.joker(t,ok);}),g=l.filter(function(t){return !KK.joker(t,ok);}),r=[];
    for(var n=y.bas;n<=y.son;n++){var h=g.filter(function(t){return deger(t,ok).n===n;})[0];r.push(h||jk.pop());}return r;}
  function isle(p,s,t){var y=islenir(s,t,ok);if(!y)return false;var i=el[p].indexOf(t);el[p].splice(i,1);if(p===0)yerSil(t);if(t===yandan)yandan=null;s.t=sirala(s.t.concat([t]),y);if(y.tur==='per')s.n=y.n;O.nota(760,.05);return true;}
  function ac(p,setler,tr){acti[p]=tr;acTur[p]=tur;setler.forEach(function(l){setKoy(p,l,tr);});msj((p===0?'Elini açtın':AD[p]+' elini açtı')+(tr==='cift'?' (çift)':''),2.4);O.ses('iyi');}
  function at(p,t){
    var son=el[p].length===1,i=el[p].indexOf(t),okAt=KK.joker(t,ok);
    if(!son){var c=0,ne=[];if(islek(t)){c+=101;ne.push('işlek taş');}
      if(okAt){c+=101;ne.push('okey atmak');}if(yandan&&el[p].indexOf(yandan)>=0){c+=101;ne.push('yandan alınan taşı kullanmamak');}
      if(c){CEZ[p]+=c;msj((p===0?'':AD[p]+': ')+ne.join(', ')+' · +'+c+' ceza',3);O.ses('kotu');}}
    el[p].splice(i,1);if(p===0)yerSil(t);yandan=null;
    if(son){bitir(p,okAt);return;}
    atik[p].push(t);var fr=p===0?null:oyuncuXY(p);anim.push({t:t,fx:fr?fr[0]:W/2,fy:fr?fr[1]:SY[0],tx:ATIK[p][0],ty:ATIK[p][1],k:0});O.nota(360,.05);O.gurultu(.04,1600,.3);
    sira=(p+1)%4;hal='cek';yaz();
    if(!ort.length){elSonu(-1,false);return;}
    if(mac&&mac.hizli())anim=[];siradaki([900,750,650][a.z]);
  }
  function bitir(p,okAt){elSonu(p,okAt,!!acildiBuTur[p]);} // elden: aynı turda açıp bitirmek
    function elSonu(k,okAt,elden){
    hal='son';var kat=1,sat=[];
    if(k>=0){if(okAt)kat*=2;if(acti[k]==='cift')kat*=2;if(elden)kat*=2;}
    for(var p=0;p<4;p++){var c;
      if(p===k)c=-101*kat;
      else if(!acti[p])c=202*(k>=0?kat:1);
      else c=toplam(el[p],ok)*(acti[p]==='cift'?2:1)*(k>=0?kat:1);
      CEZ[p]+=c;sat.push(c);}
    sonuc={k:k,sat:sat,okAt:okAt,elden:elden,cift:k>=0&&acti[k]==='cift'};yaz();
    if(k>=0)O.ses(k===0?'kazan':'kotu');
    sure(sonPencere,1600);
  }
  function sonPencere(){
    var atla=mac&&mac.hizli(),bitti=elNo>=EL;if(atla&&!bitti){sonrakiEl();return;}
    var s=sonuc,neden=s.k<0?'Ortada taş kalmadı, kimse bitiremedi.':(s.k===0&&!izle?'Eli bitirdin':AD[s.k]+' eli bitirdi')+[s.elden?', elden':'',s.cift?', çiftten':'',s.okAt?', okey atarak':''].join('')+'.';
    var p=O.el('perde',a.kok),q=O.el('sonuc',p,'<h2>'+(elNo>=EL?'Son el bitti':elNo+'. el bitti')+'</h2><p>'+neden+'</p>'),t=O.el('',q);t.style.cssText='display:grid;grid-template-columns:repeat(3,auto);gap:.4rem 2.4rem;justify-content:center;font-size:1.6rem;margin-bottom:1.4rem';
    t.innerHTML='<b style="color:#93a7b8">Oyuncu</b><b style="color:#93a7b8">Bu el</b><b style="color:#93a7b8">Toplam</b>'+AD.map(function(n,i){return '<span style="color:'+PR[i]+';font-weight:bold">'+n+'</span><span>'+(s.sat[i]>0?'+':'')+s.sat[i]+'</span><b>'+CEZ[i]+'</b>';}).join('');
    var d=O.el('',q);
    if(mac){ // herkes aynı anda geçsin diye düğme yok, kendiliğinden sürer
      O.el('',q,'<p>'+(bitti?'Sonuç geliyor':'Sonraki el birazdan başlıyor')+'</p>');
      sure(function(){p.remove();if(!bitti){sonrakiEl();return;}
        var l=[0,1,2,3].sort(function(x,y){return CEZ[x]-CEZ[y]||kk(x)-kk(y);}),b0=l.indexOf(0);mac.son(kk(l[0]));
        a.bitti(b0===0?'Kazandın!':b0+1+'. oldun',l.map(function(i){return AD[i]+' '+CEZ[i];}).join(' · '),b0===0);},6500);return;}
    if(elNo>=EL){var b=O.el('dugme ana',d,'<span>Sonucu gör</span>');O.dokun(b,function(){O.ses('tik');p.remove();var s2=[0,1,2,3].sort(function(x,y){return CEZ[x]-CEZ[y];}),ben=s2.indexOf(0);
      a.bitti(ben===0?'Kazandın!':ben+1+'. oldun',s2.map(function(i){return AD[i]+' '+CEZ[i];}).join(' · '),ben===0);});}
    else{var b2=O.el('dugme ana',d,'<span>Sonraki el</span>');O.dokun(b2,function(){O.ses('tik');p.remove();sonrakiEl();});}
  }
  function sonrakiEl(){dagitan=(dagitan+1)%4;yeniEl();}
  /* ---- Bilgisayar ---- */
  function degerle(l){var e=enIyi(l,ok),dw=0;var kul=[];e.setler.forEach(function(s){kul=kul.concat(s);});l.forEach(function(t){if(kul.indexOf(t)<0&&!KK.joker(t,ok))dw+=deger(t,ok).n;});
    // yarım setler: aynı renkte yakın sayılar ve aynı sayılar
    var yr=0,kal=l.filter(function(t){return kul.indexOf(t)<0&&!KK.joker(t,ok);});
    kal.forEach(function(t,i){var v=deger(t,ok);kal.forEach(function(u,j){if(j<=i)return;var w=deger(u,ok);if(v.r===w.r&&M.abs(v.n-w.n)<=2&&v.n!==w.n)yr+=3;else if(v.n===w.n&&v.r!==w.r)yr+=3;else if(v.n===w.n&&v.r===w.r)yr+=1.5;});});
    return e.v+yr-dw*.25;}
  function bot(){var p=sira;if(hal==='son'||p===0)return;uygula(p,botSec(p));}
  // Bilgisayarın sıradaki tek işi; hamle yazısı olarak döner (uygula'ya bak)
  function botSec(p){
    var l=el[p],n=l.length;function yz(s){return s.map(function(q){return q.map(function(t){return t.i;}).join('.');}).join('-');}
    if(hal==='cek'){var sl=solAtik(p),u=sl[sl.length-1];return (u&&kullanilir(p,u)&&(a.z>0||M.random()<.5))||!ort.length?'s':'o';}
    // Açma; atmak için en az bir taş kalır
    if(!acti[p]){var e=enIyi(l,ok),c=ciftler(l,ok).slice(0,M.floor((n-1)/2));
      if(e.v>=101&&e.setler.reduce(function(q,s){return q+s.length;},0)<n)return 'r'+yz(e.setler);
      if(c.length>=(a.z===2?5:6))return 'd'+yz(c);}
    // Açtıysa yeni setler ve işleme
    var k=n,y=acti[p]?(acti[p]==='seri'?enIyi(l,ok).setler:ciftler(l,ok)).filter(function(s){if(k-s.length<1)return false;k-=s.length;return true;}):[];
    if(y.length)return (acti[p]==='seri'?'r':'d')+yz(y);
    if(acti[p]&&n>1)for(var i=0;i<n;i++)for(var j=0;j<masa.length;j++)if(islenir(masa[j],l[i],ok))return 'i'+l[i].i+'.'+j;
    // Atma
    var en=null,ev=-1e9;l.forEach(function(t){if(n>1&&KK.joker(t,ok))return;var k=l.filter(function(x){return x!==t;}),v=degerle(k)+(islek(t)&&n>1?-300:0)+(a.z===0?M.random()*8:0);if(v>ev||v===ev&&en&&deger(t,ok).n>deger(en,ok).n){ev=v;en=t;}});
    return 'a'+(en||l[0]).i;
  }
  // Sırası gelen: parmakla biz, listeden başka sınıf (ya da maça dönünce eski hamlelerimiz), hesapla bilgisayar
  function siradaki(ms){
    if(hal==='son')return;if(mac){for(var i=0;i<4&&!insanMi((sira+i)%4);)i++;mac.sonraki=kk((sira+i)%4);}
    if(sira===0&&!izle&&!(mac&&mac.hizli()))return;if(!insanMi(sira)){sure(bot,ms);return;}
    var p=sira;mac.al(kk(p),function(q){uygula(p,q);},function(geri){geri(botSec(p));});
  }
  // o ortadan çek, s soldan al, r<taş.taş-taş.taş> seri aç/indir, d<...> çift aç/indir, i<taş.set> işle, a<taş> at. Kurala uymayan yok sayılır
  function uygula(p,q){
    if(sira!==p||hal==='son')return;var k=q[0],v=q.slice(1);function bul(i){return el[p].filter(function(u){return u.i===+i;})[0];}
    if(k==='o'||k==='s'){var s=solAtik(p);if(hal==='cek'&&(k==='o'?ort.length:s.length&&kullanilir(p,s[s.length-1])))cek(p,k==='s'?'sol':'orta');}
    else if(hal==='at'){
      if(k==='a'){var t=bul(v);if(t){at(p,t);return;}}
      else if(k==='i'){v=v.split('.');var ts=bul(v[0]),m=masa[+v[1]];if(ts&&m&&acti[p]&&el[p].length>1)isle(p,m,ts);}
      else if(k==='r'||k==='d'){
        var tr=k==='r'?'seri':'cift',l=v.split('-').map(function(g){return g.split('.').map(bul);}),hep=[].concat.apply([],l),d=0;
        if(hep.every(function(t,i){return t&&hep.indexOf(t)===i;})&&hep.length<el[p].length&&l.every(function(g){if(k==='d')return ciftMi(g,ok);var y=setMi(g,ok);if(y)d+=y.d;return y;})&&(!acti[p]?k==='r'?d>=101:l.length>=5:acti[p]===tr))indir(p,l,tr);
      }
    }
    siradaki(k==='o'||k==='s'?[800,650,560][a.z]:420);
  }
  function indir(p,l,tr){if(!acti[p]){ac(p,l,tr);acildiBuTur[p]=1;}else l.forEach(function(s){setKoy(p,s,tr);});}
  // Parmakla yapılan iş karşı tahtalara yazılır
  function yolla(q){if(mac)mac.gonder(q);}
  function yollaSet(k,g){yolla(k+g.map(function(c){return c.map(function(t){return t.i;}).join('.');}).join('-'));}
  /* ---- Dokunma ---- */
  function slotBul(X,Y){for(var i=0;i<30;i++){var q=slotXY(i);if(X>q[0]-2&&X<q[0]+TW+2&&Y>q[1]-6&&Y<q[1]+TH+6)return i;}return -1;}
  function yakin(X,Y,P,w,h){return M.abs(X-P[0]-TW/2)<(w||TW)*.8&&M.abs(Y-P[1]-TH/2)<(h||TH)*.7;}
  function gruplar(){var g=[];[0,15].forEach(function(b){var c=[];for(var i=b;i<b+15;i++){if(yer[i])c.push(yer[i]);else{if(c.length)g.push(c);c=[];}}if(c.length)g.push(c);});return g;}
  function seriAc(){
    if(sira!==0||hal!=='at'){msj('Önce taş çek');return;}
    if(acti[0]==='cift'){msj('Çift açtın, seri açamazsın');O.ses('kotu');return;}
    var g=gruplar().filter(function(c){return setMi(c,ok);});
    if(!g.length){msj('Istakada geçerli set yok. Setleri yan yana, aralarında boşlukla diz.',3.2);O.ses('kotu');return;}
    var t=0;g.forEach(function(c){t+=setMi(c,ok).d;});
    if(!acti[0]&&t<101){msj('Dizdiğin setlerin toplamı '+t+', açmak için 101 gerekir',3);O.ses('kotu');return;}
    if(el[0].length-g.reduce(function(s,c){return s+c.length;},0)<1){msj('Atmak için bir taş bırakmalısın');O.ses('kotu');return;}
    yollaSet('r',g);indir(0,g,'seri');
  }
  function ciftAc(){
    if(sira!==0||hal!=='at'){msj('Önce taş çek');return;}
    if(acti[0]==='seri'){msj('Seri açtın, çift açamazsın');O.ses('kotu');return;}
    var g=gruplar().filter(function(c){return ciftMi(c,ok);});
    if(!acti[0]&&g.length<5){msj('Açmak için en az 5 çift gerekir; yan yana dizilmiş '+g.length+' çift var',3);O.ses('kotu');return;}
    if(!g.length){msj('Yan yana dizilmiş çift yok');return;}
    if(el[0].length-g.length*2<1){msj('Atmak için bir taş bırakmalısın');O.ses('kotu');return;}
    yollaSet('d',g);indir(0,g,'cift');
  }
  var x=a.tuval(W,H,function(X,Y){
    if(hal==='son')return;
    for(var i=0;i<DUG.length;i++){var b=DUG[i];if(X>b.x&&X<b.x+b.w&&Y>b.y&&Y<b.y+b.h){O.ses('tik');b.f();return;}}
    var s=slotBul(X,Y);if(s>=0&&yer[s]){tut={t:yer[s],s:s,x:X,y:Y,x0:X,y0:Y,surdu:false};return;}
    if(sira!==0||hal!=='cek')return;
    if(yakin(X,Y,DESTE)&&ort.length){yolla('o');cek(0,'orta');return;}
    var sl=solAtik(0);if(sl.length&&yakin(X,Y,ATIK[3])){var u=sl[sl.length-1];if(!kullanilir(0,u)){msj('Bu taşı bu tur kullanamazsın, alamazsın',2.6);O.ses('kotu');return;}yolla('s');cek(0,'sol');msj('Yandan aldığın taşı bu tur kullanmalısın',2.6);}
  });
  x.sur=function(t,X,Y){
    if(!tut)return;tut.x=X;tut.y=Y;if(M.hypot(X-tut.x0,Y-tut.y0)>10)tut.surdu=true;if(t!==2)return;var b=tut;tut=null;if(!b.surdu)return;
    if(sira===0&&hal==='at'){
      if(yakin(X,Y,ATIK[0],TW*1.6,TH*1.4)){yolla('a'+b.t.i);at(0,b.t);return;}
      for(var i=0;i<SETK.length;i++){var k=SETK[i];if(X>k.x-10&&X<k.x+k.w+10&&Y>k.y-10&&Y<k.y+k.h+10){
        if(!acti[0]){msj('İşlemek için önce elini açmalısın');O.ses('kotu');return;}
        if(el[0].length<2){msj('Son taşı işleyemezsin, atarak bitir');return;}
        if(isle(0,k.s,b.t))yolla('i'+b.t.i+'.'+masa.indexOf(k.s));else{msj('Bu taş bu sete uymuyor');O.ses('kotu');}return;}}
    }
    var s=slotBul(X,Y);
    if(s>=0&&s!==b.s){if(!yer[s]){yer[b.s]=null;yer[s]=b.t;}
      else{var r0=s<15?0:15,bos=-1;for(var j=s;j<r0+15;j++)if(yer[j]===null||j===b.s){bos=j;break;}
        if(bos>=0){yer[b.s]=null;for(j=bos;j>s;j--)yer[j]=yer[j-1];yer[s]=b.t;}else{var u=yer[s];yer[s]=b.t;yer[b.s]=u;}}O.nota(700,.02);}
  };
  /* ---- Çizim ---- */
  function tas(X,Y,t,o){
    o=o||{};var w=o.w||TW,h=o.h||TH,sc=w/TW;
    x.fillStyle='rgba(0,0,0,.35)';O.kutu(x,X+2*sc,Y+3*sc,w,h,7*sc);x.fill();
    var g=x.createLinearGradient(0,Y,0,Y+h);g.addColorStop(0,'#fffaf0');g.addColorStop(.85,'#efe4cc');g.addColorStop(1,'#cdbf9f');x.fillStyle=g;O.kutu(x,X,Y,w,h,7*sc);x.fill();x.strokeStyle='rgba(90,70,40,.45)';x.lineWidth=1;x.stroke();
    if(o.arka){x.fillStyle='#6b3f8a';O.kutu(x,X+4*sc,Y+4*sc,w-8*sc,h-8*sc,5*sc);x.fill();return;}
    if(t.s){x.strokeStyle='#6b3f8a';x.lineWidth=3*sc;x.beginPath();var cx=X+w/2,cy=Y+h*.42;for(var i=0;i<4;i++){var A=i*M.PI/2;x.moveTo(cx,cy);x.arc(cx+M.cos(A)*8*sc,cy+M.sin(A)*8*sc,7*sc,A+M.PI,A+M.PI*3);}x.stroke();}
    else{x.fillStyle=RK[t.r];x.font='bold '+M.round(34*sc)+'px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t.n,X+w/2,Y+h*.42);x.textBaseline='alphabetic';x.beginPath();x.arc(X+w/2,Y+h*.78,4.5*sc,0,7);x.fill();}
    if(o.isik){x.strokeStyle='#ffd24a';x.lineWidth=3;O.kutu(x,X-2,Y-2,w+4,h+4,8);x.stroke();}
  }
  function masaCiz(y){
    var g=y.createRadialGradient(W/2,H*.4,60,W/2,H*.4,W*.7);g.addColorStop(0,'#3b6e58');g.addColorStop(1,'#163628');y.fillStyle=g;y.fillRect(0,0,W,H);
    y.globalAlpha=.06;for(var i=0;i<2600;i++){y.fillStyle=i%2?'#000':'#fff';y.fillRect(M.random()*W,M.random()*H,1.5,1.5);}y.globalAlpha=1;
    y.fillStyle='rgba(0,0,0,.16)';O.kutu(y,140,134,W-280,322,16);y.fill();
    var iy=SY[0]-16,ih=H-iy-4;g=y.createLinearGradient(0,iy,0,iy+ih);g.addColorStop(0,'#9a6634');g.addColorStop(1,'#5e3619');y.fillStyle=g;O.kutu(y,SX-22,iy,15*(TW+4)+40,ih,14);y.fill();
    y.fillStyle='rgba(0,0,0,.28)';y.fillRect(SX-12,SY[0]+TH+2,15*(TW+4)+20,6);y.fillRect(SX-12,SY[1]+TH+2,15*(TW+4)+20,6);
  }
  a.kare(function(d){saat+=d;if(msure>0){msure-=d;if(msure<=0)mesaj='';}anim=anim.filter(function(q){q.k+=d*3.2;return q.k<1;});},function(){
    O.sabit(x,'masa',masaCiz,1);
    // Rakipler
    for(var p=1;p<4;p++){var q=oyuncuXY(p),n=el[p].length;x.font='bold 19px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.fillStyle=sira===p&&hal!=='son'?'#ffd24a':PR[p];
      if(p===2){x.fillText(AD[p]+'  '+CEZ[p]+(acti[p]?' · açtı':''),q[0]+n*11+90,q[1]+6);for(var i=0;i<n;i++)tas(q[0]-n*11+i*22-14,q[1]-20,null,{w:26,h:36,arka:1});}
      else{x.fillText(AD[p],q[0],q[1]-26);x.fillText(CEZ[p]+(acti[p]?' · açtı':''),q[0],q[1]-6);for(i=0;i<n;i++)tas(q[0]-20,q[1]+6+i*12,null,{w:40,h:26,arka:1});}}
    // Deste ve gösterge
    var dn=ort.length;for(var i=0;i<M.min(5,M.ceil(dn/6));i++)tas(DESTE[0]-i*1.5,DESTE[1]-i*2,null,{w:50,h:70,arka:1});
    x.fillStyle='#fff';x.font='bold 17px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='right';x.fillText(dn,DESTE[0]-10,DESTE[1]+40);
    if(sira===0&&!izle&&hal==='cek'&&dn){x.strokeStyle='rgba(255,210,90,'+(.5+M.sin(saat*5)*.3)+')';x.lineWidth=3;O.kutu(x,DESTE[0]-12,DESTE[1]-14,74,92,9);x.stroke();}
    tas(GOS[0],GOS[1],gos,{w:50,h:70});
    // Masadaki setler: sahibine göre renkli alt çizgi
    SETK=[];var mx=156,my=146,TW2=30,TH2=42,sg=12,sat=56;
    masa.forEach(function(s){var w=s.t.length*(TW2+2);if(mx+w>W-156){mx=156;my+=sat;}SETK.push({x:mx,y:my,w:w,h:TH2,s:s});
      s.t.forEach(function(t,i){tas(mx+i*(TW2+2),my,t,{w:TW2,h:TH2});});x.fillStyle=PR[s.p];x.fillRect(mx,my+TH2+4,w-2,3);mx+=w+sg;});
    if(tut&&tut.surdu&&acti[0])SETK.forEach(function(k){if(islenir(k.s,tut.t,ok)){x.strokeStyle='rgba(255,210,90,.8)';x.lineWidth=2;O.kutu(x,k.x-4,k.y-4,k.w+6,k.h+8,6);x.stroke();}});
    // Atılan taşlar
    for(p=0;p<4;p++){var l=atik[p],A=ATIK[p];if(l.length){var ust=l[l.length-1];if(!anim.some(function(q){return q.t===ust;}))tas(A[0],A[1],ust,{isik:p===3&&sira===0&&hal==='cek'});}
      else{x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=2;O.kutu(x,A[0],A[1],TW,TH,7);x.stroke();}
      if(p===0&&sira===0&&hal==='at'){x.strokeStyle='rgba(255,210,90,'+(.45+M.sin(saat*5)*.3)+')';x.lineWidth=3;O.kutu(x,A[0]-8,A[1]-8,TW+16,TH+16,9);x.stroke();}}
    // Istaka
    for(i=0;i<30;i++){var t=yer[i];if(!t||(tut&&tut.surdu&&tut.t===t))continue;if(anim.some(function(q){return q.t===t;}))continue;var sl=slotXY(i);tas(sl[0],sl[1],t,{isik:t===yandan&&!izle,arka:izle});}
    anim.forEach(function(q){var e=q.k*q.k*(3-2*q.k),tx=q.tx,ty=q.ty;if(tx===null){var i=yer.indexOf(q.t),s=slotXY(i<0?0:i);tx=s[0];ty=s[1];}tas(q.fx+(tx-q.fx)*e,q.fy+(ty-q.fy)*e-M.sin(q.k*M.PI)*30,q.t,{arka:q.gizli});});
    if(tut&&tut.surdu)tas(tut.x-TW/2,tut.y-TH/2,tut.t,{isik:1});
    // Düğmeler
    DUG=[];function dug(t,X,Y,w,f,ana){DUG.push({x:X,y:Y,w:w,h:42,f:f});x.fillStyle=ana?'#ffb41f':'rgba(10,30,20,.7)';O.kutu(x,X,Y,w,42,10);x.fill();x.fillStyle=ana?'#1a1206':'#fff';x.font='600 18px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.fillText(t,X+w/2,Y+27);}
    var by=SY[0]-58;x.fillStyle=sira===0&&hal!=='son'?'#ffd24a':PR[0];x.font='bold 19px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='left';x.fillText(AD[0]+'  '+CEZ[0]+(acti[0]?izle?' · açtı':' · açtın'+(acti[0]==='cift'?' (çift)':''):''),SX-18,by-12);
    if(hal!=='son'&&!izle){dug('Seri diz',SX,by,118,function(){diz('seri');});dug('Çift diz',SX+126,by,118,function(){diz('cift');});
      if(sira===0&&hal==='at'){if(acti[0]!=='cift')dug(acti[0]?'Seri indir':'Seri aç',SX+262,by,130,seriAc,true);if(acti[0]!=='seri')dug(acti[0]?'Çift indir':'Çift aç',SX+400,by,130,ciftAc,!acti[0]);}
      if(!acti[0]){var e=0;gruplar().forEach(function(c){var y=setMi(c,ok);if(y)e+=y.d;});x.fillStyle='rgba(255,255,255,.75)';x.font='600 17px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='left';x.fillText('Dizili setler: '+e,SX+548,by+27);}}
    var yz=mesaj||(hal==='son'?'':sira===0&&!izle?(hal==='cek'?'Ortadan çek ya da soldakinin taşını al':'Sağına bir taş at'):'');
    if(yz){x.font='600 20px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';var w=x.measureText(yz).width+44;x.fillStyle='rgba(8,22,14,.82)';O.kutu(x,W/2-w/2,470,w,40,20);x.fill();x.fillStyle='#fff6e0';x.fillText(yz,W/2,497);}
  });
  yeniEl();
}};
O.okey101.oyun={id:'okey101',ad:'101 Okey',tur:'kart',renk:'#6b3f8a',nasil:O.okey101.nasil,basla:O.okey101.basla,ikon:'<rect x="6" y="58" width="88" height="26" rx="4" fill="#7a4a24"/><rect x="10" y="18" width="24" height="36" rx="3" fill="#f6efdf"/><rect x="38" y="18" width="24" height="36" rx="3" fill="#f6efdf"/><rect x="66" y="18" width="24" height="36" rx="3" fill="#f6efdf"/><g font-family="sans-serif" font-weight="bold" font-size="26" text-anchor="middle"><text x="22" y="45" fill="#c7322a">1</text><text x="50" y="45" fill="#1f6fc0">0</text><text x="78" y="45" fill="#22262b">1</text></g>'}; // sınıflar arası maç penceresi için
})();
