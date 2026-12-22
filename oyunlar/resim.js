/* Resimli Bulmaca (nonogram). Resimler cihazdaki yazı tiplerinde bulunan simge ve resimlerden üretilir; yalnız mantıkla
   çözülebilenler (tahmin gerektirmeyenler) sorulur. Çözüm, ipuçlarına uyan herhangi bir boyamadır. */
(function(){
var M=Math;
var R=('♞At ♚Şah ♛Vezir ♜Kale ♝Fil ♟Piyon ♠Maça ♣Sinek ♥Kupa ♦Karo ♪Nota ♫Çift nota ♬Notalar ☀Güneş ☁Bulut ☂Şemsiye ☃Kardan adam ★Yıldız ☄Kuyruklu yıldız '+
'❄Kar tanesi ⚡Yıldırım ☾Hilal ☎Telefon ☕Fincan ⌚Kol saati ⌛Kum saati ✈Uçak ✉Zarf ✂Makas ✎Kalem ✒Dolma kalem ⚓Çapa ⚑Bayrak ⚔Kılıçlar ⚖Terazi '+
'⚙Dişli ⚛Atom ☢Radyasyon ☣Tehlike ☠Korsan ☮Barış ☯Yin yang ✿Çiçek ❀Papatya ❁Gül ✾Kır çiçeği ❤Kalp ✔Onay ✚Artı ☘Yonca ⚘Lale dalı ♻Geri dönüşüm '+
'⚽Futbol topu ⚾Beyzbol topu ⛄Kardan adam ⛅Parçalı bulut ⛈Fırtına ⛔Girilmez ⛰Dağ ⛱Plaj şemsiyesi ⛲Fıskiye ⛳Golf bayrağı ⛵Yelkenli ⛺Çadır '+
'⛽Benzin pompası ✋El ✌Zafer ☝İşaret parmağı ✊Yumruk ♨Kaplıca ⚠Uyarı ⚒Çekiç ve kazma ⚗İmbik ⚜Zambak ⛏Kazma ⛓Zincir ⛑Kask ⛴Feribot ⛷Kayakçı '+
'⛸Paten ⛹Basketbolcu ⛟Kamyon ☸Dümen ♿Tekerlekli sandalye ✪Madalyon ❖Elmas desen ✦Parıltı ✺Güneş çiçeği ❦Sarmaşık ☙Yaprak ♔Taç ♕Kraliçe ♖Kule ♘Kır at '+
'🐕Köpek 🐈Kedi 🐎Yarış atı 🐄İnek 🐑Koyun 🐐Keçi 🐪Deve 🐫Çift hörgüç 🐘Fil 🦒Zürafa 🐇Tavşan 🐿Sincap 🦔Kirpi 🦇Yarasa 🐓Horoz 🐦Kuş 🐧Penguen '+
'🕊Güvercin 🦅Kartal 🦆Ördek 🦉Baykuş 🐢Kaplumbağa 🐍Yılan 🦎Kertenkele 🐊Timsah 🐳Balina 🐬Yunus 🐟Balık 🐠Tropik balık 🐙Ahtapot 🦀Yengeç 🐌Salyangoz '+
'🦋Kelebek 🐝Arı 🐞Uğur böceği 🕷Örümcek 🦂Akrep 🦖Dinozor 🦕Uzun boyun 🐉Ejderha 🦈Köpek balığı 🐅Kaplan 🐆Pars 🦓Zebra 🦍Goril 🐒Maymun 🦏Gergedan '+
'🐁Fare 🦌Geyik 🐃Manda 🦘Kanguru 🦩Flamingo 🦚Tavus kuşu 🦜Papağan 🦢Kuğu 🐋Mavi balina 🦭Fok 🦦Su samuru 🐜Karınca 🦗Çekirge 🐛Tırtıl 🦞Istakoz 🦐Karides '+
'🌲Çam 🌳Ağaç 🌴Palmiye 🌵Kaktüs 🌷Lale 🌹Gül 🌻Ayçiçeği 🍁Akçaağaç 🍀Dört yaprak 🍄Mantar 🍎Elma 🍐Armut 🍊Mandalina 🍋Limon 🍌Muz 🍉Karpuz 🍇Üzüm '+
'🍓Çilek 🍒Kiraz 🍑Şeftali 🍍Ananas 🥕Havuç 🌽Mısır 🌶Biber 🥦Brokoli 🥑Avokado 🍞Ekmek 🥨Burgu simit 🥐Kruvasan 🧀Peynir 🍗Tavuk but 🍔Hamburger '+
'🍕Pizza 🌭Sosisli 🍦Dondurma 🍩Halka tatlı 🍪Kurabiye 🎂Doğum günü pastası 🍰Pasta 🍫Çikolata 🍬Şeker 🍭Lolipop 🍯Bal kavanozu 🍵Çay 🥛Süt 🧁Kek '+
'🥥Hindistan cevizi 🥝Kivi 🍅Domates 🥔Patates 🧄Sarımsak 🧅Soğan 🥜Fıstık 🌰Kestane 🥚Yumurta 🍳Tava 🥞Krep 🧇Gözleme 🥩Et 🍤Karides kızartma '+
'⏰Çalar saat 📱Cep telefonu 💻Dizüstü 🖱Fare 💡Ampul 🔦El feneri 🕯Mum 📚Kitaplar 📖Açık kitap 📌Raptiye 📎Ataç 🔑Anahtar 🔒Kilit 🔨Çekiç 🔧Somun anahtarı '+
'🔩Vida 🧲Mıknatıs 🔬Mikroskop 🔭Teleskop 📡Uydu anteni 💎Pırlanta 🎁Hediye 🎈Balon 🎀Kurdele 🏆Kupa 🏅Madalya 🏀Basketbol 🏈Amerikan futbolu 🎾Tenis topu '+
'🏐Voleybol 🎳Bowling 🏓Masa tenisi 🎯Hedef 🎲Zar 🧩Yapboz 🎸Gitar 🎹Piyano 🎺Trompet 🎻Keman 🥁Davul 🎤Mikrofon 🎧Kulaklık 📷Fotoğraf makinesi '+
'🎥Kamera 📺Televizyon 📻Radyo 🧭Pusula 🧳Bavul 👓Gözlük 👑Taç 🎩Silindir şapka 🧢Kep 👟Spor ayakkabı 👢Çizme 👕Tişört 👖Kot 🧦Çorap 🧤Eldiven 🧣Atkı '+
'🏠Ev 🏡Bahçeli ev 🏰Şato 🗼Kule 🏭Fabrika 🌉Köprü 🎡Dönme dolap 🎠Atlıkarınca 🚗Araba 🚕Taksi 🚌Otobüs 🚑Ambulans 🚒İtfaiye 🚓Devriye 🚜Traktör '+
'🚲Bisiklet 🛴Scooter 🏍Motosiklet 🚂Lokomotif 🚀Roket 🛸Uçan daire 🚁Helikopter 🚢Gemi 🛶Kano 🌍Dünya 🌙Ay ⭐Parlak yıldız 🌈Gökkuşağı 🔥Ateş 💧Damla '+
'🌊Dalga 🌋Yanardağ 🏔Karlı dağ 🌂Kapalı şemsiye ⛵Yelken 🪁Uçurtma 🪀Yoyo 🛹Kaykay 🛼Paten ayakkabı 🥊Boks eldiveni 🏹Yay 🛡Kalkan 🗡Hançer 🪓Balta '+
'🧸Oyuncak ayı 🪑Sandalye 🛏Yatak 🚪Kapı 🪟Pencere 🛁Küvet 🧹Süpürge 🧺Sepet 🧯Yangın söndürücü 🔔Zil 📯Boru 🪕Banço 🎷Saksafon 🪗Akordeon 🔋Pil '+
'🖨Yazıcı 💾Disket 💿CD 📦Koli ✏️Kurşun kalem 🖌Fırça 🖍Pastel boya 📐Gönye 📏Cetvel 🗝Eski anahtar 🧪Deney tüpü 🧬DNA 🦴Kemik 🦷Diş 👂Kulak 👃Burun 👣Ayak izi '+
'🐾Pati izi 🪐Satürn ☄️Göktaşı 🛰Uydu 🗿Taş heykel 🎃Bal kabağı 🎄Yılbaşı ağacı 🎋Bambu 🪴Saksı 🌾Başak 🌿Ot 🍃Yapraklar 🌸Kiraz çiçeği 🌺Ebegümeci 🌼Sarı çiçek').split(' ');
var BOY=[8,12,16],LISTE=R.map(function(s){var c=s.codePointAt(0)>65535?s.slice(0,2):s[0],ad=s.slice(c.length).replace(/^\uFE0F/,'');if(c==='✏'&&ad[0]==='️')ad=ad.slice(1);return[c,ad];});
var FONT='"DejaVu Sans","Noto Sans Symbols2","Noto Sans Symbols","Segoe UI Symbol","Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji","Noto Emoji",sans-serif';
var RENKF='"Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",'+FONT;
var S=120,tc=null,tx=null,bos=null;
function boya(ch,rk){
  if(!tc){tc=document.createElement('canvas');tc.width=tc.height=S;tx=tc.getContext('2d',{willReadFrequently:true});}
  tx.clearRect(0,0,S,S);tx.font=M.round(S*.78)+'px '+(rk?RENKF:FONT);tx.textAlign='center';tx.textBaseline='middle';tx.fillStyle='#000';
  tx.fillText(ch+(rk?'':ch.length===1?'\uFE0E':''),S/2,S/2);return tx.getImageData(0,0,S,S).data;
}
function imza(d){var h=0;for(var i=3;i<d.length;i+=16)h=(h*31+(d[i]>100?1:0))|0;return h;}
// Simgeyi N×N kareye örnekler; olmayan simge, çok boş ya da çok dolu resim null döner
function izgara(ch,N){
  var d=boya(ch);if(bos===null){bos=[imza(boya('\u0378')),imza(boya('\uFFFF')),imza(boya('\uE7F0'))];}
  var h=imza(d);if(bos.indexOf(h)>=0)return null;
  var x0=S,y0=S,x1=-1,y1=-1,i,j;for(j=0;j<S;j++)for(i=0;i<S;i++)if(d[(j*S+i)*4+3]>110){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j;}
  if(x1<0)return null;var w=x1-x0+1,hg=y1-y0+1,cs=M.max(w,hg)/N,ox=x0+w/2-N*cs/2,oy=y0+hg/2-N*cs/2,b=[],dolu=0;
  for(j=0;j<N;j++)for(i=0;i<N;i++){var a=0,n=0;for(var yy=M.floor(oy+j*cs);yy<oy+(j+1)*cs;yy++)for(var xx=M.floor(ox+i*cs);xx<ox+(i+1)*cs;xx++){n++;if(xx>=0&&yy>=0&&xx<S&&yy<S&&d[(yy*S+xx)*4+3]>110)a++;}
    var v=n&&a/n>.44?1:0;b.push(v);dolu+=v;}
  if(dolu<N*N*.22||dolu>N*N*.78)return null;return b;
}
// Çözülünce karelere resmin kendi renkleri gelir; renksiz simgelerde kareler gökkuşağı olur
function renkler(ch,N){
  var d=boya(ch,1),x0=S,y0=S,x1=-1,y1=-1,i,j;for(j=0;j<S;j++)for(i=0;i<S;i++)if(d[(j*S+i)*4+3]>110){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j;}
  var w=x1-x0+1,hg=y1-y0+1,cs=M.max(w,hg)/N,ox=x0+w/2-N*cs/2,oy=y0+hg/2-N*cs/2,l=[],renkli=0,taban=[8,28,45,140,175,200,215,265,330][O.rast(9)];
  for(j=0;j<N;j++)for(i=0;i<N;i++){var r=0,g=0,b=0,n=0;for(var yy=M.floor(oy+j*cs);yy<oy+(j+1)*cs;yy++)for(var xx=M.floor(ox+i*cs);xx<ox+(i+1)*cs;xx++){if(xx<0||yy<0||xx>=S||yy>=S)continue;var k=(yy*S+xx)*4;if(d[k+3]>110){r+=d[k];g+=d[k+1];b+=d[k+2];n++;}}
    if(n){r/=n;g/=n;b/=n;if(M.max(r,g,b)-M.min(r,g,b)>40)renkli++;l.push([r,g,b]);}else l.push(null);}
  // Boş kalan kareler komşularının rengini alır
  for(var tur=0;tur<N;tur++){var dg=0;l=l.map(function(c,k){if(c)return c;var i=k%N,j=M.floor(k/N),t=[0,0,0],s=0;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(q){var a=i+q[0],b=j+q[1];if(a<0||b<0||a>=N||b>=N)return;var o=l[b*N+a];if(o){t[0]+=o[0];t[1]+=o[1];t[2]+=o[2];s++;}});if(!s)return null;dg=1;return[t[0]/s,t[1]/s,t[2]/s];});if(!dg)break;}
  var son=l.map(function(c,k){var i=k%N,j=M.floor(k/N);if(renkli<N){var ay=((i+j)/N/2),ic=c?0:1;return 'hsl('+taban+',62%,'+M.round(70-ay*34-ic*6)+'%)';}if(!c)c=[128,128,128];
    var p=M.max(c[0],c[1],c[2]);if(p<70){var s=70/(p||1);c=[c[0]*s+25,c[1]*s+25,c[2]*s+25];}return 'rgb('+M.round(c[0])+','+M.round(c[1])+','+M.round(c[2])+')';});son.renkli=renkli>=N;return son;
}
function ipucu(l){var k=[],n=0;l.forEach(function(v){if(v===1)n++;else if(n){k.push(n);n=0;}});if(n)k.push(n);return k;}
function satir(b,N,j){return b.slice(j*N,j*N+N);}
function sutun(b,N,i){var l=[];for(var j=0;j<N;j++)l.push(b[j*N+i]);return l;}
// Tek satırın bütün yerleşimlerini dener: kesin dolu (1) ve kesin boş (2) kareleri bulur
function coz(l,k){
  var n=l.length,F=[],E=[],b=[],ok=false,kal=[],t=0,i;for(i=k.length-1;i>=0;i--){t+=k[i]+(i<k.length-1?1:0);kal[i]=t;}
  function rec(p,j){
    if(j===k.length){for(var q=p;q<n;q++)if(l[q]===1)return;ok=true;for(q=0;q<n;q++){if(q<p&&b[q])F[q]=1;else E[q]=1;}return;}
    for(var s=p;s+kal[j]<=n;s++){
      if(s>p&&l[s-1]===1)break;
      var e=s+k[j],iyi=true;for(var q=s;q<e;q++)if(l[q]===2){iyi=false;break;}
      if(!iyi||(e<n&&l[e]===1))continue;
      for(q=p;q<s;q++)b[q]=0;for(q=s;q<e;q++)b[q]=1;if(e<n)b[e]=0;rec(M.min(n,e+1),j+1);
    }
  }
  rec(0,0);if(!ok)return null;return l.map(function(v,q){return F[q]&&!E[q]?1:E[q]&&!F[q]?2:v;});
}
function mantikla(b,N){
  var g=O.dizi(N*N,0),RK=[],CK=[],i,deg=true;for(i=0;i<N;i++){RK.push(ipucu(satir(b,N,i)));CK.push(ipucu(sutun(b,N,i)));}
  while(deg){deg=false;
    for(i=0;i<N;i++){var l=coz(satir(g,N,i),RK[i]);if(!l)return false;l.forEach(function(v,q){if(g[i*N+q]!==v){g[i*N+q]=v;deg=true;}});}
    for(i=0;i<N;i++){l=coz(sutun(g,N,i),CK[i]);if(!l)return false;l.forEach(function(v,q){if(g[q*N+i]!==v){g[q*N+i]=v;deg=true;}});}
  }
  return g.indexOf(0)<0;
}
// Bir cihazda üretilen resimler saklanır, her açılışta yeniden hesaplanmaz
function havuz(z){
  var k='resim.havuz'+z,h=null;try{h=JSON.parse(O.oku(k));}catch(e){}
  if(!h||h.v!==LISTE.length)h={v:LISTE.length,iyi:{},kotu:{}};return h;
}
O.ekle({id:'resim',ad:'Resimli Bulmaca',tur:'zeka',renk:'#3b4f7a',nasil:'Kenardaki sayılar o satırda ya da sütunda art arda boyanacak kare gruplarıdır. Doğru boyayınca resim ortaya çıkar.',
ikon:'<rect x="12" y="12" width="76" height="76" rx="6" fill="#16222e"/>'+[[2,0],[3,0],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[4,2],[2,3],[3,3],[0,2],[5,2],[2,4],[3,4]].map(function(p){return '<rect x="'+(17+p[0]*12)+'" y="'+(22+p[1]*12)+'" width="11" height="11" rx="1.5" fill="#ffb41f"/>';}).join('')+'<path d="M82 74l-8 8h8z" fill="#3d9be0"/>',
basla:function(a){
  var N=BOY[a.z],h=havuz(a.z),cozulen={},sec=null,b=null,g,gecmis=[],kip=1,bitti=false,i;
  try{(JSON.parse(O.oku('resim.cozuldu'+a.z))||[]).forEach(function(c){cozulen[c]=1;});}catch(e){}
  var su=null;try{su=JSON.parse(O.oku('resim.su'+a.z));}catch(e){}
  function hazirla(c){if(h.kotu[c])return null;if(h.iyi[c])return h.iyi[c].split('').map(Number);var q=izgara(c,N);if(q&&mantikla(q,N)){h.iyi[c]=q.join('');return q;}h.kotu[c]=1;return null;}
  if(su&&su.c){var q=hazirla(su.c);if(q){sec=LISTE.filter(function(l){return l[0]===su.c;})[0];b=q;}}
  if(!b){
    var sira=O.karistir(LISTE.slice());
    for(i=0;i<sira.length&&!b;i++){if(cozulen[sira[i][0]])continue;q=hazirla(sira[i][0]);if(q){sec=sira[i];b=q;}}
    if(!b){cozulen={};O.yaz('resim.cozuldu'+a.z,'[]');for(i=0;i<sira.length&&!b;i++){q=hazirla(sira[i][0]);if(q){sec=sira[i];b=q;}}}
    su=null;
  }
  O.yaz('resim.havuz'+a.z,JSON.stringify(h));
  if(!b){O.el('not',a.orta,'Bu cihazda resim bulunamadı.');return;}
  var mozaik=null,RK=O.dizi(N,function(j){return ipucu(satir(b,N,j));}),CK=O.dizi(N,function(j){return ipucu(sutun(b,N,j));});
  g=su&&su.g&&su.g.length===N*N?su.g.split('').map(Number):O.dizi(N*N,0);
  var mr=M.max.apply(null,RK.map(function(k){return M.max(1,k.length);})),mc=M.max.apply(null,CK.map(function(k){return M.max(1,k.length);}));
  var K=N>12?40:N>8?48:62,IW=N>12?22:N>8?26:32,IH=N>12?25:N>8?29:36,LX=mr*IW+14,LY=mc*IH+12,W=LX+N*K+6,H=LY+N*K+6,parla=0,ac=0;
  function kaydet(){O.yaz('resim.su'+a.z,JSON.stringify({c:sec[0],g:g.join('')}));}
  function uyar(l,k){var p=ipucu(l.map(function(v){return v===1?1:0;}));return p.length===k.length&&p.every(function(v,q){return v===k[q];});}
  function bittiMi(){for(var j=0;j<N;j++)if(!uyar(satir(g,N,j),RK[j])||!uyar(sutun(g,N,j),CK[j]))return false;return true;}
  function yaz(){a.durum('Çözülen resim: '+Object.keys(cozulen).length);}
  // Basılan kareden başlayan çizgi aynı satır ya da sütunda boyanır
  var bas=null,hedef=0,onceki=null;
  function kare(X,Y){var i=M.floor((X-LX)/K),j=M.floor((Y-LY)/K);return i>=0&&j>=0&&i<N&&j<N?[i,j]:null;}
  function uygula(p){
    var u=p[0]-bas[0],v=p[1]-bas[1],yatay=M.abs(u)>=M.abs(v),n=yatay?u:v,s=n<0?-1:1;g=onceki.slice();
    for(var t=0;t<=M.abs(n);t++){var i=yatay?bas[0]+t*s:bas[0],j=yatay?bas[1]:bas[1]+t*s,k=j*N+i,k0=onceki[k];if(hedef===0){if(k0===kip)g[k]=0;}else if(k0===0||!t)g[k]=hedef;}
  }
  var x=a.tuval(W,H,function(X,Y){
    if(bitti)return;var p=kare(X,Y);if(!p)return;bas=p;onceki=g.slice();var v=g[p[1]*N+p[0]];hedef=v===kip?0:kip;uygula(p);O.nota(kip===1?520:340,.04);
  });
  x.sur=function(t,X,Y){
    if(bitti||!bas)return;var p=kare(M.max(LX,M.min(W-7,X)),M.max(LY,M.min(H-7,Y)));if(p&&t===1){var e=g.join('');uygula(p);if(g.join('')!==e)O.nota(kip===1?560:360,.025);}
    if(t===2){if(g.join('')!==onceki.join('')){gecmis.push(onceki);if(gecmis.length>60)gecmis.shift();kaydet();if(bittiMi())son();}bas=null;}
  };
  function son(){
    bitti=true;cozulen[sec[0]]=1;O.yaz('resim.cozuldu'+a.z,JSON.stringify(Object.keys(cozulen)));O.yaz('resim.su'+a.z,'{}');yaz();
    for(var k=0;k<N*N;k++)if(g[k]===2)g[k]=0;ac=0;parla=1;try{mozaik=renkler(sec[0],N);}catch(e){mozaik=null;}
    a.sure(function(){a.patla(a.nokta(x,LX+N*K/2,LY+N*K/2,N*K*.6),'#ffd24a',30);},300);
    a.sure(function(){a.bitti(sec[1],'Resim tamamlandı. Çözülen resim: '+Object.keys(cozulen).length,true,700,[['Sıradaki resim',function(){O.ac(O.oyunlar.filter(function(o){return o.id==='resim';})[0],a.z);}]]);},2300);
  }
  /* Yan panel: boya ya da çarpı, geri al, temizle */
  var pn=a.panel(),ks=O.el('tuslar',pn);ks.style.gridTemplateColumns='1fr 1fr';
  var t1=O.el('tus',ks,O.svg('<rect x="18" y="18" width="64" height="64" rx="8" fill="#ffb41f"/>')),t2=O.el('tus',ks,O.svg('<path d="M24 24l52 52M76 24L24 76" stroke="#93a7b8" stroke-width="12" stroke-linecap="round"/>'));
  function kipYaz(){t1.style.outline=kip===1?'.3rem solid #ffb41f':'';t2.style.outline=kip===2?'.3rem solid #93a7b8':'';}
  O.dokun(t1,function(){kip=1;O.ses('tik');kipYaz();});O.dokun(t2,function(){kip=2;O.ses('tik');kipYaz();});kipYaz();
  var alt=O.el('tuslar',pn);alt.style.gridTemplateColumns='1fr 1fr';alt.style.marginTop='1rem';
  var ga=O.el('tus',alt,'<span style="font-size:1.4rem;font-weight:bold">Geri al</span>'),te=O.el('tus',alt,'<span style="font-size:1.4rem;font-weight:bold">Temizle</span>');
  O.dokun(ga,function(){if(bitti||!gecmis.length)return;g=gecmis.pop();O.ses('tik');kaydet();});
  O.dokun(te,function(){if(bitti||g.every(function(v){return !v;}))return;gecmis.push(g.slice());g=O.dizi(N*N,0);O.ses('tik');kaydet();});
  yaz();
  a.kare(function(d){if(parla>0)ac=M.min(2.2,ac+d*1.3);},function(){
    x.fillStyle='#131f33';x.fillRect(0,0,W,H);x.fillStyle='#22365a';O.kutu(x,4,LY,LX-10,N*K,10);x.fill();O.kutu(x,LX,4,N*K,LY-10,10);x.fill();
    x.textAlign='center';x.textBaseline='middle';var fs=M.round(IH*.72);x.font='bold '+fs+'px Ubuntu,"DejaVu Sans",sans-serif';
    for(var j=0;j<N;j++){var k=RK[j],tm=uyar(satir(g,N,j),k);x.fillStyle=tm?'#5c6f80':'#e8eef3';if(!k.length)k=[0];
      k.forEach(function(v,q){x.fillText(v,LX-10-(k.length-q-.5)*IW,LY+j*K+K/2+1);});
      k=CK[j];tm=uyar(sutun(g,N,j),k);x.fillStyle=tm?'#5c6f80':'#e8eef3';if(!k.length)k=[0];
      k.forEach(function(v,q){x.fillText(v,LX+j*K+K/2,LY-8-(k.length-q-.5)*IH);});}
    for(j=0;j<N;j++)for(var i=0;i<N;i++){var v=g[j*N+i],X=LX+i*K,Y=LY+j*K;
      x.fillStyle=(i+j)%2?'#dfe6ee':'#ebf0f5';x.fillRect(X,Y,K,K);
      if(v===1){x.fillStyle='#24406e';O.kutu(x,X+2,Y+2,K-4,K-4,K*.14);x.fill();if(mozaik){var mk=M.min(1,M.max(0,ac*1.8-((i+j)/N/2)*.8));if(mk>0){x.globalAlpha=mk;x.fillStyle=mozaik[j*N+i];x.fillRect(X+2,Y+2,K-4,K-4);x.globalAlpha=1;}}x.fillStyle='rgba(255,255,255,.22)';x.fillRect(X+2,Y+2,K-4,K*.18);}
      else if(v===2){x.strokeStyle='#8fa0b0';x.lineWidth=K*.08;x.lineCap='round';x.beginPath();x.moveTo(X+K*.3,Y+K*.3);x.lineTo(X+K*.7,Y+K*.7);x.moveTo(X+K*.7,Y+K*.3);x.lineTo(X+K*.3,Y+K*.7);x.stroke();}}
    x.strokeStyle='#b5c2cf';x.lineWidth=1;x.beginPath();for(i=0;i<=N;i++){x.moveTo(LX+i*K,LY);x.lineTo(LX+i*K,LY+N*K);x.moveTo(LX,LY+i*K);x.lineTo(LX+N*K,LY+i*K);}x.stroke();
    x.strokeStyle='#4b6796';x.lineWidth=3;x.beginPath();for(i=0;i<=N;i+=(N%4?N%5?N:5:4)){x.moveTo(LX+i*K,LY);x.lineTo(LX+i*K,LY+N*K);x.moveTo(LX,LY+i*K);x.lineTo(LX+N*K,LY+i*K);}x.stroke();
    if(parla&&ac>1.05){x.globalAlpha=M.min(1,(ac-1.05)*1.6)*.92;x.fillStyle='rgba(10,16,22,.75)';x.fillRect(LX,LY,N*K,N*K);x.font=M.round(N*K*.78)+'px '+(mozaik&&mozaik.renkli?RENKF:FONT);x.fillStyle='#fff';x.fillText(sec[0],LX+N*K/2,LY+N*K/2+N*K*.04);x.globalAlpha=1;}
    return !parla||ac>=2.2;
  });
}});
})();
