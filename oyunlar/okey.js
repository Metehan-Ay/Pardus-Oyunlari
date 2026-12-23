/* Okey: üç bilgisayara karşı, Türk okeyi kuralları.
   106 taş: 4 renk × 1-13 × 2 + 2 sahte okey. Gösterge açılır; aynı renkten bir büyük sayı okeydir (13'ten sonra 1), sahte okey o taşın yerine geçer.
   Dağıtan 15, diğerleri 14 taş alır; oyun saatin tersine döner: soldakinin attığını ya da ortadan çekersin, sağına atarsın.
   El: aynı renk ardışık en az 3 taş (12-13-1 olur, 13-1-2 olmaz) ya da aynı sayı farklı renk 3-4 taş; ya da 7 çift.
   Puan: herkes 20 ile başlar. Biten elde diğerlerinden 2 düşer; okey atarak ya da çiftten bitince 4, çiftten okey atarak 8.
   İlk turunda göstergeyi gösteren için diğerlerinden 1 düşer. Ortada taş kalmazsa el berabere biter. Biri 0'a inince oyun biter. */
(function(){
var M=Math,RK=['#d18a00','#1f6fc0','#22262b','#c7322a'],RAD=['Sarı','Mavi','Siyah','Kırmızı'];
/* ---- Kural çekirdeği ---- */
function deste(){var l=[],i=0;for(var k=0;k<2;k++)for(var r=0;r<4;r++)for(var n=1;n<=13;n++)l.push({i:i++,r:r,n:n});l.push({i:i++,s:1});l.push({i:i++,s:1});return l;}
function okeyOf(g){return{r:g.r,n:g.n===13?1:g.n+1};}
function joker(t,ok){return !t.s&&t.r===ok.r&&t.n===ok.n;}
function deger(t,ok){return t.s?ok:t;}
function say(el,ok){var c=[],w=0;for(var r=0;r<4;r++){c[r]=[];for(var n=0;n<=14;n++)c[r][n]=0;}el.forEach(function(t){if(joker(t,ok))w++;else{var v=deger(t,ok);c[v.r][v.n]++;}});return{c:c,w:w};}
function ilk(c){for(var n=1;n<=13;n++)for(var r=0;r<4;r++)if(c[r][n])return[r,n];return null;}
function key(c,w){var s='';for(var r=0;r<4;r++)s+=c[r].join('')+'|';return s+w;}
// Bütün taşlar seri/perlere ayrılabiliyor mu
function seriMi(c,w,bel){
  var f=ilk(c);if(!f)return true;var k=key(c,w);if(bel[k]!==undefined)return bel[k];bel[k]=false;
  var r=f[0],n=f[1],i,j,ok=false;c[r][n]--;
  // Per: aynı sayı, farklı renkler
  var dig=[];for(i=0;i<4;i++)if(i!==r&&c[i][n])dig.push(i);
  for(var m=0;m<(1<<dig.length)&&!ok;m++){var S=[];for(j=0;j<dig.length;j++)if(m&(1<<j))S.push(dig[j]);var k1=1+S.length;
    for(var g=0;g<=w&&!ok;g++){var t=k1+g;if(t<3||t>4)continue;S.forEach(function(q){c[q][n]--;});ok=seriMi(c,w-g,bel);S.forEach(function(q){c[q][n]++;});}}
  // Seri: bu taş en küçük gerçek taş; önünde jokerler olabilir; 13'ten sonra 1 (14) gelebilir
  for(var bas=n;bas>=M.max(1,n-w)&&!ok;bas--){var ww=w-(n-bas),kul=[];var uz=n-bas+1;
    for(var p=n+1;p<=14&&!ok;p++){
      if(uz>=3){ok=seriMi(c,ww,bel);if(ok)break;}
      var q=p===14?1:p;if(c[r][q]){c[r][q]--;kul.push(q);}else if(ww>0){ww--;kul.push(-1);}else break;uz++;
    }
    if(!ok&&uz>=3&&p===15)ok=seriMi(c,ww,bel);
    kul.forEach(function(q){if(q>0)c[r][q]++;});
  }
  // 1 en üstte: ...12-13-1
  if(!ok&&n===1){for(var e=12;e>=2&&!ok;e--){var ww2=w,ku=[],tam=true;for(p=e;p<=13;p++){if(c[r][p]){c[r][p]--;ku.push(p);}else if(ww2>0){ww2--;ku.push(-1);}else{tam=false;break;}}if(tam)ok=seriMi(c,ww2,bel);ku.forEach(function(q){if(q>0)c[r][q]++;});}}
  c[r][n]++;return bel[k]=ok;
}
function ciftMi(c,w){var tek=0;for(var r=0;r<4;r++)for(var n=1;n<=13;n++){if(c[r][n]>2)return false;tek+=c[r][n]%2;}return tek<=w&&(w-tek)%2===0;}
// 14 taşlık el bitiyor mu: 0 değil, 1 seri, 2 çift. İkisi de olan el, değeri yüksek olan çift sayılır
function biter(el,ok){if(el.length!==14)return 0;var s=say(el,ok);if(ciftMi(s.c,s.w))return 2;return seriMi(s.c,s.w,{})?1:0;}
// Bilgisayar için elin değeri: tam seriler ve yarım seriler
function puanla(el,ok){
  var s=say(el,ok),bel={};
  function d(c){
    var f=ilk(c);if(!f)return 0;var k=key(c,0);if(bel[k]!==undefined)return bel[k];
    var r=f[0],n=f[1],en,i;c[r][n]--;
    en=d(c); // işe yaramaz taş
    var dig=[];for(i=0;i<4;i++)if(i!==r&&c[i][n])dig.push(i);
    if(dig.length){c[dig[0]][n]--;en=M.max(en,2+d(c));if(dig.length>1){c[dig[1]][n]--;en=M.max(en,9+d(c));if(dig.length>2){c[dig[2]][n]--;en=M.max(en,12+d(c));c[dig[2]][n]++;}c[dig[1]][n]++;}c[dig[0]][n]++;}
    var kul=[],p=n+1;
    for(;p<=14;p++){var q=p===14?1:p;if(!c[r][q])break;c[r][q]--;kul.push(q);var L=kul.length+1;en=M.max(en,(L>=3?3*L:2.2)+d(c));}
    kul.forEach(function(q){c[r][q]++;});
    var q2=n+2>13?(n+2===14?1:0):n+2;if(q2&&c[r][q2]&&!c[r][n+1>13?1:n+1]){c[r][q2]--;en=M.max(en,1.4+d(c));c[r][q2]++;}
    c[r][n]++;return bel[k]=en;
  }
  var cf=0;for(var r=0;r<4;r++)for(var n=1;n<=13;n++)if(s.c[r][n]>=2)cf++;
  return M.max(d(s.c),cf>=5?cf*3.4:0)+s.w*4.5;
}
O.okeyK={deste:deste,okeyOf:okeyOf,biter:biter,puanla:puanla,joker:joker};

O.ekle({id:'okey',ad:'Okey',tur:'kart',renk:'#2f6b4f',
nasil:'Ortadaki desteden ya da soldakinin attığı taştan birini al, ıstakandan bir taşı sağa at. Taşları sürükleyerek diz. Eli bitirmek için son taşı ortadaki desteye bırak.',
ikon:'<rect x="6" y="54" width="88" height="30" rx="4" fill="#7a4a24"/><g><rect x="14" y="20" width="20" height="30" rx="3" fill="#f6efdf"/><rect x="40" y="20" width="20" height="30" rx="3" fill="#f6efdf"/><rect x="66" y="20" width="20" height="30" rx="3" fill="#f6efdf"/></g><g font-family="sans-serif" font-weight="bold" font-size="17" text-anchor="middle"><text x="24" y="41" fill="#c7322a">7</text><text x="50" y="41" fill="#c7322a">8</text><text x="76" y="41" fill="#c7322a">9</text></g>',
basla:function(a){
  if(a.mac){okey(a);return;}
  // Başta oyun türü seçilir: solda normal Okey, sağda 101 Okey
  var p=O.el('perde',a.kok),k=O.el('sonuc',p,'<h2 style="font-size:2.2rem">Hangi okeyi oynayalım?</h2><p style="margin:.2rem 0 1rem">Üç bilgisayara karşı oynarsın.</p>'),g=O.el('',k);
  k.style.cssText='padding:1.4rem 1.8rem;width:66rem;max-width:96%';g.style.cssText='display:grid;grid-template-columns:1fr 1fr;width:100%';
  function tas(n,r){return '<rect x="'+(4+n*24)+'" y="8" width="22" height="32" rx="3" fill="#f6efdf"/><text x="'+(15+n*24)+'" y="31" font-family="sans-serif" font-weight="bold" font-size="16" text-anchor="middle" fill="'+r+'">'+(['7','8','9','10','11','12','13'][n+(r==='#1f6fc0'?3:0)])+'</text>';}
  [['Okey','14 taşı seri ve çiftlerle diz, son taşı ortaya bırakıp bitir. 20 puandan düşülerek oynanır.','#2f6b4f','#c7322a',function(){okey(a);}],
   ['101 Okey','Setlerinle en az 101 sayı ya da 5 çift açıp yere indir, taş işle. 5 el sonunda en az cezası olan kazanır.','#6b3f8a','#1f6fc0',function(){var y=document.querySelector('#ust .ad p')||document.querySelector('.ad p');if(y)y.textContent=O.okey101.nasil;O.okey101.basla(a);}]].forEach(function(q){
    var c=O.el('',g,'<svg viewBox="0 0 100 48" style="width:13rem;height:auto;display:block;margin:0 auto .6rem">'+tas(0,q[3])+tas(1,q[3])+tas(2,q[3])+tas(3,q[3])+'</svg><b style="display:block;font-size:2.1rem;color:#ffd24a;margin-bottom:.4rem">'+q[0]+'</b><span style="display:block;font-size:1.3rem;color:#c5d2dc;line-height:1.4;min-height:5.6rem">'+q[1]+'</span>');
    c.style.cssText='display:flex;flex-direction:column;align-items:center;margin:.4rem;padding:1.2rem 1rem 1.4rem;border-radius:1rem;background:#1c2a36;border:.2rem solid '+q[2]+';text-align:center;cursor:pointer';
    var d=O.el('dugme ana',c,'<span>Oyna</span>');d.style.cssText='margin:.8rem auto 0;display:inline-flex';
    O.dokun(c,function(){O.ses('tik');p.remove();q[4]();});});
}});
function okey(a){
  var W=1280,H=780,TW=62,TH=86,SX=(W-15*(TW+5))/2,SY=[H-196,H-100],AD=['Sen','Sağ','Karşı','Sol'];
  // Maçta koltuklar her tahtada kendi sınıfın alta gelecek kadar döner: yk ekrandaki yeri, kk masadaki koltuğu verir
  var mac=a.mac,B=mac?mac.yon:0,izle=!!mac&&mac.izle;function yk(k){return(k-B+4)%4;}function kk(p){return(p+B)%4;}
  if(mac)AD=[0,1,2,3].map(function(p){return p||izle?mac.sinif[kk(p)]||'Bilgisayar':'Sen';});
  function insanMi(p){return !!(mac&&mac.sinif[kk(p)]);}
  function sure(f,ms){if(mac)mac.sure(f,ms);else a.sure(f,ms);}
  function bizim(){return sira===0&&!izle&&!(mac&&mac.hizli());}
  var P=[20,20,20,20],dagitan=mac?yk(mac.rast(4)):O.rast(4),el,yer,ort,atik,aldi,gos,ok,sira,hal,ilkTur,mesaj='',msure=0,tut=null,son=null,anim=[],saat=0,bitti=false,acikEl=null;
  function msj(t,s){mesaj=t;msure=s||2.2;}
  function yeniEl(){
    var d=mac?mac.karistir(deste()):O.karistir(deste());gos=null;for(var i=0;i<d.length;i++)if(!d[i].s){gos=d.splice(i,1)[0];break;}
    ok=okeyOf(gos);el=[[],[],[],[]];atik=[[],[],[],[]];aldi=[[],[],[],[]];
    for(var q=0;q<4;q++){var p=yk(q),n=p===dagitan?15:14;for(var k=0;k<n;k++)el[p].push(d.pop());}
    ort=d;yer=[];for(i=0;i<30;i++)yer.push(null);
    // Istaka: renge ve sayıya göre dizilir
    diz('seri');
    sira=dagitan;hal=el[sira].length===15?'at':'cek';ilkTur=[1,1,1,1];acikEl=null;son=null;
    yaz();siradaki(900);
  }
  // Sırası gelen: parmakla biz, listeden başka sınıf (ya da maça dönünce eski hamlelerimiz), hesapla bilgisayar
  function siradaki(ms){
    if(hal==='son')return;if(mac){for(var i=0;i<4&&!insanMi((sira+i)%4);)i++;mac.sonraki=kk((sira+i)%4);}
    if(bizim())return;if(!insanMi(sira)){sure(bot,ms);return;}
    var p=sira;mac.al(kk(p),function(q){uygula(p,q);},function(geri){geri(botSec(p));});
  }
  // o ortadan çek, s soldan al, g gösterge, a<taş> at, b<taş> atıp bitir
  function uygula(p,q){
    if(sira!==p||hal==='son')return;var t=q.length>1&&el[p].filter(function(u){return u.i===+q.slice(1);})[0];
    if(q==='o'||q==='s'){if(hal==='cek')cek(p,q==='s'?'sol':'orta');}else if(q==='g'){if(goster(p))return;}else if(t&&hal==='at'){at(p,t,q[0]==='b');return;}
    siradaki(700);
  }
  function yolla(q){if(mac)mac.gonder(q);}
  function yaz(){a.durum(AD.map(function(n,i){return n+' '+P[i];}).join(' · '));}
  function diz(tur){
    var l=el[0].slice();l.sort(function(x,y){var jx=joker(x,ok),jy=joker(y,ok);if(jx!==jy)return jx?1:-1;var a=deger(x,ok),b=deger(y,ok);return tur==='cift'?(a.n-b.n||a.r-b.r):(a.r-b.r||a.n-b.n);});
    for(var i=0;i<30;i++)yer[i]=null;var j=0,onceki=null;
    l.forEach(function(t){var v=joker(t,ok)?null:deger(t,ok);
      if(onceki&&v&&j<29&&j%15!==0){var bos=tur==='cift'?!(onceki.n===v.n&&onceki.r===v.r):!(onceki.r===v.r&&v.n===onceki.n+1);if(bos&&j%15<14)j++;}
      if(j>=30)j=yer.indexOf(null);yer[j++]=t;onceki=v;});
    // Taşmadıysa sırayla, taştıysa boşlukları sıkıştır
    if(yer.filter(Boolean).length<el[0].length){for(i=0;i<30;i++)yer[i]=null;l.forEach(function(t,k){yer[k]=t;});}
  }
  function yerKoy(t){var i=yer.indexOf(null);if(i<0)i=0;yer[i]=t;}
  function yerSil(t){var i=yer.indexOf(t);if(i>=0)yer[i]=null;}
  function slotXY(i){return[SX+(i%15)*(TW+5),SY[i<15?0:1]];}
  /* ---- Yerleşim ---- */
  var DESTE=[W/2-TW-20,300],GOS=[W/2+20,300];
  var ATIK=[[W-200,450],[W-200,118],[140,118],[140,450]]; // p oyuncusunun attığı yer (sağındakinin önü)
  function solAtik(p){return atik[(p+3)%4];}
  /* ---- Akış ---- */
  function cek(p,kaynak){
    var t;if(kaynak==='sol'){t=solAtik(p).pop();aldi[p].push(t);}else{t=ort.pop();}
    el[p].push(t);hal='at';
    var fr=kaynak==='sol'?ATIK[(p+3)%4]:DESTE;anim.push({t:t,fx:fr[0],fy:fr[1],tx:p===0?null:oyuncuXY(p)[0],ty:p===0?null:oyuncuXY(p)[1],k:0,gizli:(p!==0||izle)&&kaynak!=='sol'});
    if(mac&&mac.hizli())anim=[];if(p===0)yerKoy(t);O.nota(520,.04);
    return t;
  }
  function at(p,t,bitir){
    var i=el[p].indexOf(t);el[p].splice(i,1);if(p===0)yerSil(t);ilkTur[p]=0;
    if(bitir){
      var b=biter(el[p],ok);var okAt=joker(t,ok),d=b===2?(okAt?8:4):(okAt?4:2);
      acikEl=p;son={p:p,t:t};for(var q=0;q<4;q++)if(q!==p)P[q]-=d;
      O.ses(p===0?'kazan':'kotu');
      msj((p===0&&!izle?'Eli bitirdin':AD[p]+' eli bitirdi')+(b===2?', çiftten':'')+(okAt?', okey atarak':'')+'. Diğerlerinden '+d+' düştü.',4);
      elSonu();return;
    }
    atik[p].push(t);var fr=p===0?null:oyuncuXY(p);anim.push({t:t,fx:fr?fr[0]:W/2,fy:fr?fr[1]:SY[0],tx:ATIK[p][0],ty:ATIK[p][1],k:0});O.nota(360,.05);O.gurultu(.04,1600,.3);
    sira=(p+1)%4;hal='cek';
    if(!ort.length){msj('Ortada taş kalmadı, el berabere.',3.5);elSonu();return;}
    if(mac&&mac.hizli())anim=[];siradaki([900,750,650][a.z]);
  }
  function goster(p){if(!ilkTur[p])return;ilkTur[p]=0;for(var q=0;q<4;q++)if(q!==p)P[q]-=1;msj((p===0&&!izle?'Göstergeyi gösterdin':AD[p]+' göstergeyi gösterdi')+', diğerlerinden 1 düştü.',3);O.ses('iyi');yaz();if(bitmisMi())return true;}
  function gosVar(p){return ilkTur[p]&&el[p].some(function(t){return !t.s&&t.r===gos.r&&t.n===gos.n;});}
  function bitmisMi(){if(P.some(function(v){return v<=0;})){hal='son';a.sure(oyunSonu,2600);return true;}return false;}
  function elSonu(){hal='son';yaz();if(bitmisMi())return;sure(function(){dagitan=(dagitan+1)%4;yeniEl();},4200);}
  function oyunSonu(){
    var s=[0,1,2,3].sort(function(x,y){return P[y]-P[x]||kk(x)-kk(y);}),ben=s.indexOf(0);if(mac)mac.son(kk(s[0]));
    a.bitti(ben===0?'Kazandın!':ben+1+'. oldun',s.map(function(q){return AD[q]+' '+P[q];}).join(' · '),ben===0);
  }
  /* ---- Bilgisayar ---- */
  // t taşı q oyuncusuna ne kadar yarar: yerden aldığı taşlara yakınsa çok, attıklarına benziyorsa az
  function isine(t,q){
    var v=deger(t,ok),n=0;function yakinMi(u){u=deger(u,ok);var f=M.abs(u.n-v.n);return u.r===v.r?(f===0?1:f<3||f>11?1.5:0):f===0?1.5:0;}
    aldi[q].forEach(function(u){n+=yakinMi(u);});atik[q].forEach(function(u){n-=yakinMi(u)*.4;});return n;
  }
  function enIyiAtis(p,l){
    var en=-1e9,sec=null,s=[];
    l.forEach(function(t){if(joker(t,ok)&&a.z>0)return;var k=l.filter(function(u){return u!==t;}),v=puanla(k,ok)+(a.z===0?M.random()*6:a.z===1?M.random()*1.5:0);
      s.push({t:t,v:v});if(v>en){en=v;sec=t;}});
    // Zor: eli bozmayan taşlar arasından sonraki oyuncunun işine en az yarayacak olanı atar
    if(a.z>1&&sec){var az=1e9;s.forEach(function(q){if(q.v<en-1.2)return;var c=isine(q.t,(p+1)%4)+(en-q.v);if(c<az){az=c;sec=q.t;}});}
    return{t:sec||l[0],v:en};
  }
  function bot(){var p=sira;if(hal==='son'||p===0)return;uygula2(p,botSec(p));}
  function uygula2(p,q){
    if(q==='g'){if(!goster(p))sure(bot,300);return;}
    if(q==='o'||q==='s'){cek(p,q==='s'?'sol':'orta');sure(bot,[800,650,560][a.z]);return;}
    at(p,el[p].filter(function(u){return u.i===+q.slice(1);})[0],q[0]==='b');
  }
  function botSec(p){
    var l=el[p];if(gosVar(p))return 'g';
    if(hal==='cek'){
      var sl=solAtik(p),ust=sl[sl.length-1],al=false;
      if(ust){var ile=l.concat([ust]);
        for(var i=0;i<ile.length&&!al;i++){var k=ile.filter(function(u,j){return j!==i;});if(ile[i]!==ust&&biter(k,ok))al=true;}
        if(!al&&a.z>0){var once=puanla(l,ok),sonra=enIyiAtis(p,ile).v;al=sonra>once+(a.z===2?2.5:4);}
      }
      return al?'s':'o';
    }
    // Atma: bitebiliyorsa bitir; okeyle bitebiliyorsa okeyi at
    var bit=null;l.forEach(function(t){if(bit&&joker(bit,ok))return;var k=l.filter(function(u){return u!==t;});if(biter(k,ok)&&(!bit||joker(t,ok)))bit=t;});
    return bit?'b'+bit.i:'a'+enIyiAtis(p,l).t.i;
  }
  /* ---- Dokunma ---- */
  function yakin(X,Y,P2,w,h){return M.abs(X-P2[0])<(w||TW)*.8&&M.abs(Y-P2[1])<(h||TH)*.7;}
  function slotBul(X,Y){for(var i=0;i<30;i++){var q=slotXY(i);if(X>q[0]-3&&X<q[0]+TW+3&&Y>q[1]-6&&Y<q[1]+TH+6)return i;}return -1;}
  var DUG=[];
  var x=a.tuval(W,H,function(X,Y){
    if(hal==='son')return;
    for(var i=0;i<DUG.length;i++){var b=DUG[i];if(X>b.x&&X<b.x+b.w&&Y>b.y&&Y<b.y+b.h){O.ses('tik');b.f();return;}}
    var s=slotBul(X,Y);
    if(s>=0&&yer[s]){tut={t:yer[s],s:s,x:X,y:Y,x0:X,y0:Y,surdu:false};return;}
    if(sira!==0||hal!=='cek')return;
    if(yakin(X,Y,[DESTE[0]+TW/2,DESTE[1]+TH/2])&&ort.length){yolla('o');cek(0,'orta');return;}
    var sl=solAtik(0);if(sl.length&&yakin(X,Y,[ATIK[3][0]+TW/2,ATIK[3][1]+TH/2])){yolla('s');cek(0,'sol');return;}
  });
  x.sur=function(t,X,Y){
    if(!tut)return;tut.x=X;tut.y=Y;if(M.hypot(X-tut.x0,Y-tut.y0)>10)tut.surdu=true;if(t!==2)return;
    var b=tut;tut=null;if(!b.surdu)return;
    var s=slotBul(X,Y);
    if(sira===0&&hal==='at'){
      if(yakin(X,Y,[ATIK[0][0]+TW/2,ATIK[0][1]+TH/2],TW*1.6,TH*1.4)){yolla('a'+b.t.i);at(0,b.t,false);return;}
      if(yakin(X,Y,[DESTE[0]+TW/2,DESTE[1]+TH/2],TW*1.3,TH*1.2)){var k=el[0].filter(function(u){return u!==b.t;});if(biter(k,ok)){yolla('b'+b.t.i);at(0,b.t,true);}else{msj('Bu taşla el bitmiyor.');O.ses('kotu');}return;}
    }
    if(s>=0&&s!==b.s){
      // Dolu yere bırakınca o sıradaki taşlar kayar; yer yoksa yer değiştirir
      if(!yer[s]){yer[b.s]=null;yer[s]=b.t;}
      else{var r0=s<15?0:15,bos=-1;for(var i=s;i<r0+15;i++)if(yer[i]===null||i===b.s){bos=i;break;}
        if(bos>=0){yer[b.s]=null;for(i=bos;i>s;i--)yer[i]=yer[i-1];yer[s]=b.t;}
        else{var u=yer[s];yer[s]=b.t;yer[b.s]=u;}}
      O.nota(700,.02);
    }
  };
  /* ---- Çizim ---- */
  function tas(X,Y,t,o){
    o=o||{};var w=o.w||TW,h=o.h||TH,sc=w/TW;
    x.fillStyle='rgba(0,0,0,.35)';O.kutu(x,X+2,Y+4,w,h,7*sc);x.fill();
    var g=x.createLinearGradient(0,Y,0,Y+h);g.addColorStop(0,'#fffaf0');g.addColorStop(.85,'#efe4cc');g.addColorStop(1,'#cdbf9f');x.fillStyle=g;O.kutu(x,X,Y,w,h,7*sc);x.fill();
    x.strokeStyle='rgba(90,70,40,.45)';x.lineWidth=1;x.stroke();
    if(o.arka){x.fillStyle='#2f6b4f';O.kutu(x,X+5*sc,Y+5*sc,w-10*sc,h-10*sc,5*sc);x.fill();x.strokeStyle='rgba(255,255,255,.2)';x.stroke();return;}
    if(t.s){x.strokeStyle='#2f6b4f';x.lineWidth=3*sc;x.beginPath();var cx=X+w/2,cy=Y+h*.42;for(var i=0;i<4;i++){var A=i*M.PI/2;x.moveTo(cx,cy);x.arc(cx+M.cos(A)*9*sc,cy+M.sin(A)*9*sc,8*sc,A+M.PI,A+M.PI*3);}x.stroke();}
    else{x.fillStyle=RK[t.r];x.font='bold '+M.round(38*sc)+'px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t.n,X+w/2,Y+h*.42);x.textBaseline='alphabetic';
      x.beginPath();x.arc(X+w/2,Y+h*.78,5*sc,0,7);x.fill();}
    if(o.isik){x.strokeStyle='#ffd24a';x.lineWidth=3;O.kutu(x,X-2,Y-2,w+4,h+4,8);x.stroke();}
  }
  function oyuncuXY(p){return p===1?[W-70,300]:p===2?[W/2,40]:p===3?[70,300]:[W/2,SY[0]];}
  function masa(y){
    var g=y.createRadialGradient(W/2,H*.42,60,W/2,H*.42,W*.7);g.addColorStop(0,'#2f7a55');g.addColorStop(1,'#14402b');y.fillStyle=g;y.fillRect(0,0,W,H);
    y.globalAlpha=.06;for(var i=0;i<2600;i++){y.fillStyle=i%2?'#000':'#fff';y.fillRect(M.random()*W,M.random()*H,1.5,1.5);}y.globalAlpha=1;
    // Istaka
    var iy=SY[0]-22,ih=H-iy-6;g=y.createLinearGradient(0,iy,0,iy+ih);g.addColorStop(0,'#9a6634');g.addColorStop(1,'#5e3619');y.fillStyle=g;O.kutu(y,SX-26,iy,15*(TW+5)+44,ih,14);y.fill();
    y.fillStyle='rgba(0,0,0,.28)';y.fillRect(SX-14,SY[0]+TH+2,15*(TW+5)+20,6);y.fillRect(SX-14,SY[1]+TH+2,15*(TW+5)+20,6);
    y.strokeStyle='rgba(255,220,170,.18)';y.lineWidth=2;y.beginPath();y.moveTo(SX-20,iy+3);y.lineTo(SX+15*(TW+5)+12,iy+3);y.stroke();
  }
  a.kare(function(d){saat+=d;if(msure>0){msure-=d;if(msure<=0)mesaj='';}anim=anim.filter(function(q){q.k+=d*3.2;return q.k<1;});},function(){
    O.sabit(x,'masa',masa,1);
    // Rakipler
    for(var p=1;p<4;p++){var q=oyuncuXY(p),n=el[p].length,acik=acikEl===p;
      x.fillStyle=sira===p&&hal!=='son'?'#ffd24a':'rgba(255,255,255,.75)';x.font='bold 20px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';
      var ly=p===2?q[1]+62:q[1]-150;x.fillText(AD[p]+'  '+P[p],q[0],ly);
      if(acik){var sw=p===2?40:34;var l2=el[p].slice().sort(function(u,v){var a1=deger(u,ok),b1=deger(v,ok);return a1.r-b1.r||a1.n-b1.n;});l2.forEach(function(t,i){var X0=p===2?q[0]-l2.length*sw/2+i*sw:q[0]-(p===1?60:-60)-(i%2)*0-sw/2,Y0=p===2?q[1]-20:q[1]-120+i*0;if(p!==2){X0=(p===1?W-150:20)+(i%3)*44;Y0=180+M.floor(i/3)*62;}tas(X0,Y0,t,{w:40,h:56});});}
      else for(var i=0;i<n;i++){if(p===2)tas(q[0]-n*14+i*28-16,q[1]-18,null,{w:32,h:44,arka:1});else tas(q[0]-22,q[1]-110+i*15,null,{w:44,h:30,arka:1});}
    }
    // Deste ve gösterge
    var dn=ort.length;for(var i=0;i<M.min(6,M.ceil(dn/8));i++)tas(DESTE[0]-i*1.5,DESTE[1]-i*2.5,null,{arka:1});
    if(dn){x.fillStyle='#fff';x.font='bold 18px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.fillText(dn,DESTE[0]+TW/2,DESTE[1]+TH+26);}
    if(sira===0&&!izle&&hal==='cek'&&dn){x.strokeStyle='rgba(255,210,90,'+(.5+M.sin(saat*5)*.3)+')';x.lineWidth=3;O.kutu(x,DESTE[0]-14,DESTE[1]-20,TW+18,TH+24,9);x.stroke();}
    if(sira===0&&!izle&&hal==='at'){x.strokeStyle='rgba(255,255,255,.35)';x.setLineDash([6,6]);x.lineWidth=2;O.kutu(x,DESTE[0]-14,DESTE[1]-20,TW+18,TH+24,9);x.stroke();x.setLineDash([]);x.fillStyle='rgba(255,255,255,.6)';x.font='600 15px Ubuntu,"DejaVu Sans",sans-serif';x.fillText('Bitir',DESTE[0]+TW/2,DESTE[1]-28);}
    tas(GOS[0],GOS[1],gos);x.fillStyle='rgba(255,255,255,.7)';x.font='600 15px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.fillText('Gösterge',GOS[0]+TW/2,GOS[1]+TH+26);
    // Atılan taşlar
    for(p=0;p<4;p++){var l=atik[p],A=ATIK[p];if(l.length>1)tas(A[0]+4,A[1]+4,l[l.length-2]);if(l.length){var ust=l[l.length-1],uc=anim.some(function(q){return q.t===ust;});if(!uc)tas(A[0],A[1],ust,{isik:p===3&&sira===0&&hal==='cek'});}
      else{x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=2;O.kutu(x,A[0],A[1],TW,TH,7);x.stroke();}
      if(p===0&&sira===0&&hal==='at'){x.strokeStyle='rgba(255,210,90,'+(.45+M.sin(saat*5)*.3)+')';x.lineWidth=3;O.kutu(x,A[0]-8,A[1]-8,TW+16,TH+16,9);x.stroke();}}
    if(son){var t0=son.t;tas(DESTE[0]+8,DESTE[1]-6,t0,{isik:1});}
    // Benim adım ve puanım
    x.fillStyle=sira===0&&hal!=='son'?'#ffd24a':'rgba(255,255,255,.8)';x.font='bold 20px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='left';x.fillText(AD[0]+'  '+P[0],SX-20,SY[0]-34);
    // Istakadaki taşlar
    for(i=0;i<30;i++){var t=yer[i];if(!t||(tut&&tut.surdu&&tut.t===t))continue;if(anim.some(function(q){return q.t===t;}))continue;var s=slotXY(i);tas(s[0],s[1],t,{arka:izle&&acikEl!==0});}
    // Uçan taşlar
    anim.forEach(function(q){var e=q.k*q.k*(3-2*q.k),tx=q.tx,ty=q.ty;if(tx===null){var i=yer.indexOf(q.t),s=slotXY(i<0?0:i);tx=s[0];ty=s[1];}tas(q.fx+(tx-q.fx)*e,q.fy+(ty-q.fy)*e-M.sin(q.k*M.PI)*30,q.t,{arka:q.gizli});});
    if(tut&&tut.surdu)tas(tut.x-TW/2,tut.y-TH/2,tut.t,{isik:1});
    // Düğmeler
    DUG=[];function dug(t,X,Y,w,f,ana){DUG.push({x:X,y:Y,w:w,h:44,f:f});x.fillStyle=ana?'#ffb41f':'rgba(10,30,20,.65)';O.kutu(x,X,Y,w,44,10);x.fill();x.fillStyle=ana?'#1a1206':'#fff';x.font='600 19px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';x.fillText(t,X+w/2,Y+29);}
    var bx=SX+15*(TW+5)-310;
    if(hal!=='son'){dug('Seri diz',bx,SY[0]-64,140,function(){diz('seri');});dug('Çift diz',bx+150,SY[0]-64,140,function(){diz('cift');});
      if(sira===0&&gosVar(0))dug('Göstergeyi göster',SX+150,SY[0]-64,230,function(){yolla('g');goster(0);},true);}
    // Sıra yazısı
    var yz=mesaj||(hal==='son'?'':sira===0?(hal==='cek'?'Ortadan çek ya da soldakinin taşını al':'Sağına bir taş at'):'');
    if(yz){x.font='600 21px Ubuntu,"DejaVu Sans",sans-serif';x.textAlign='center';var w=x.measureText(yz).width+44;x.fillStyle='rgba(8,22,14,.75)';O.kutu(x,W/2-w/2,186,w,42,21);x.fill();x.fillStyle='#fff6e0';x.fillText(yz,W/2,214);}
  });
  yeniEl();
}
})();
