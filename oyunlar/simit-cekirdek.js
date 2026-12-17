/* Simit Fırını'nın ekonomisi. Ekrandan bağımsızdır; denge ayarı da bu dosya oynatılarak yapıldı. */
(function(){
var O=window.O,M=Math,SAAT=36e5;
var YAPI=['El','Çırak','Simit arabası','Taş fırın','Yel değirmeni','Buğday tarlası','Simit fabrikası','Kamyon filosu','Liman','Simit bankası','Laboratuvar','Uzay istasyonu','Zaman kapısı','Simit gezegeni','Yıldız ocağı','Kara delik','Paralel evren','Kuantum hamuru','Galaksi zinciri','Büyük Patlama'];
var FIYAT=[15,100,1100,12000,130000,1.4e6,2e7,3.3e8,5e9,7.5e10,1e12,1.4e13,1.7e14,2.1e15,2.6e16,3.1e17,7.1e19,1.2e22,1.9e24,5.4e26];
var URET=[.2,1,8,45,250,1400,7900,44000,250000,1.4e6,7.8e6,4.4e7,2.4e8,1.4e9,9.5e9,7e10,5e11,3.8e12,2.9e13,2.3e14],Y=YAPI.length;
var ESIK=[5,25,50,100,150,200,250,300,350,400,450,500],EKAD=['Yeni takım','Usta eli','Büyük sipariş','Gece vardiyası','Efsane','Çelik disiplin','Altın dokunuş','Kusursuz düzen','Dünya markası','Yıldızlar ligi','Ölümsüz ustalık','Son söz'];
var TIKAD=['Tahta merdane','Susam yağmuru','Pekmez kazanı','Demir merdane','Çift el','Altın merdane','Yıldız susamı','Sonsuz hamur'];
var GENAD=['Tavşan kanı çay','Beyaz peynir','Siyah zeytin','Sabah kuyruğu','Gazete haberi','Yeni şubeler','Dünya turu','Simit bayramı','Gezegen fuarı','Yıldız tozu','Olay ufku','Ayna müşteriler','Belirsiz lezzet','Galaksi reklamı','Her şeyin tarifi'];
// Uyurken ve kapalıyken üretim yavaşlar; ağaçla hızlanır, ambar büyür
var UYANIK=10*60e3;
/* Devir ağacı: yıldız susamla alınır, devirden sonra da kalır. on: önce alınması gereken */
var AGAC=[
  {id:'m1',ad:'Aile adı',ac:'Bütün üretim %15 artar',f:25},{id:'m2',ad:'Köklü marka',ac:'Bütün üretim %25 artar',f:300,on:'m1'},{id:'m3',ad:'Şehir efsanesi',ac:'Bütün üretim %50 artar',f:3000,on:'m2'},{id:'m4',ad:'Dünya mirası',ac:'Bütün üretim 2 kat',f:3e4,on:'m3'},{id:'m5',ad:'Yıldızlararası marka',ac:'Bütün üretim 2 kat',f:3e5,on:'m4'},{id:'m6',ad:'Evrenin fırını',ac:'Bütün üretim 3 kat',f:4e6,on:'m5'},
  {id:'g1',ad:'Gece bekçisi',ac:'Sen yokken hız %20 yerine %28',f:5},{id:'g2',ad:'Gece ustası',ac:'Sen yokken hız %36',f:60,on:'g1'},{id:'g3',ad:'Gece vardiyası',ac:'Sen yokken hız %44',f:900,on:'g2'},{id:'g4',ad:'Uykusuz fırın',ac:'Sen yokken hız %50',f:2e4,on:'g3'},
  {id:'a1',ad:'Geniş ambar',ac:'Ambar 4 yerine 8 saatte dolar',f:10},{id:'a2',ad:'Soğuk depo',ac:'Ambar 12 saatte dolar',f:120,on:'a1'},{id:'a3',ad:'Dev silo',ac:'Ambar 18 saatte dolar',f:2500,on:'a2'},{id:'a4',ad:'Yeraltı deposu',ac:'Ambar 24 saatte dolar',f:3e4,on:'a3'},
  {id:'t1',ad:'Tecrübeli el',ac:'Dokunuş 2 kat',f:8},{id:'t2',ad:'Çelik bilek',ac:'Dokunuş 2 kat daha',f:400,on:'t1'},{id:'t3',ad:'Şimşek parmak',ac:'Dokunuş 2 kat daha',f:1.2e4,on:'t2'},
  {id:'p1',ad:'Uğurlu önlük',ac:'Altın simit %10 sık çıkar',f:15},{id:'p2',ad:'Uğurlu tezgâh',ac:'Altın simit %15 daha sık',f:250,on:'p1'},{id:'p3',ad:'Uğurlu sokak',ac:'Altın simit %20 daha sık',f:8000,on:'p2'},
  {id:'q1',ad:'Susam bereketi',ac:'Altın simit etkileri %20 güçlü',f:40},{id:'q2',ad:'Pekmez bereketi',ac:'Altın simit etkileri %25 daha güçlü',f:1200,on:'q1'},{id:'q3',ad:'Bolluk çağı',ac:'Altın simit etkileri %35 daha güçlü',f:6e4,on:'q2'},
  {id:'b1',ad:'Çeyiz',ac:'Devirden sonra ilk 4 yapıdan 10 tane hazır',f:12},{id:'b2',ad:'Sermaye',ac:'İlk 7 yapıdan 20 tane hazır',f:200,on:'b1'},{id:'b3',ad:'Hazır imparatorluk',ac:'İlk 10 yapıdan 40 tane hazır',f:5000,on:'b2'},
  {id:'u1',ad:'Toptancı',ac:'Yapılar %5 ucuz',f:30},{id:'u2',ad:'İhale',ac:'Yapılar %5 daha ucuz',f:700,on:'u1'},{id:'u3',ad:'Tekel',ac:'Yapılar %10 daha ucuz',f:1e5,on:'u2'},
  {id:'y1',ad:'Pazarlık',ac:'Geliştirmeler %10 ucuz',f:50},{id:'y2',ad:'Sıkı pazarlık',ac:'Geliştirmeler %15 daha ucuz',f:1800,on:'y1'},
  {id:'r1',ad:'Tarif defteri',ac:'Tarifler %15 çabuk biter',f:20},{id:'r2',ad:'Deneme mutfağı',ac:'Tarifler %20 daha çabuk',f:500,on:'r1'},{id:'r3',ad:'İkinci tezgâh',ac:'Aynı anda iki tarif denenir',f:6000,on:'r2'},
  {id:'k1',ad:'Sadık müşteri',ac:'Günlük sipariş ödülleri 2 kat',f:35}];
var TARIF=['Sokak simidi','Ankara simidi','İzmir gevreği','Pekmezli simit','Çıtır simit','Kaşarlı simit','Zeytinli simit','Sucuklu simit','Tereyağlı simit','Ayçekirdekli simit','Haşhaşlı simit','Çörek otlu simit','Kandil simidi','Tahinli çörek','Peynirli açma','Zeytinli açma','Patatesli poğaça','Dereotlu poğaça','Cevizli çörek','Mahlepli çörek','Tam buğday simidi','Çavdar simidi','Mısır unlu simit','Siyez simidi','Yulaflı simit','Pastırmalı simit','Acılı simit','Kekikli simit','Biberiyeli simit','Domatesli simit','Sarımsaklı simit','Ballı simit','Tarçınlı simit','Fındıklı simit','Antep fıstıklı simit','Çikolatalı simit','Kahveli simit','Portakallı simit','Vanilyalı simit','Karamelli simit','Çift kavrulmuş simit','Odun ateşi simidi','Taş devri simidi','Saray simidi','Kervan simidi','İpek Yolu simidi','Boğaz simidi','Kutup simidi','Çöl simidi','Volkan simidi','Bulut simidi','Ay simidi','Mars simidi','Yerçekimsiz simit','Işık hızında simit','Antimadde simidi','Kuantum simidi','Zamansız simit','Paralel simit','Kusursuz simit'];
var HEDEF=[
  {ad:'Altın Simit',f:8e15},{ad:'Yakut Simit',f:6e17},{ad:'Zümrüt Simit',f:8e19},{ad:'Safir Simit',f:1e22},{ad:'Ametist Simit',f:4e23},{ad:'Ay Taşı Simit',f:1.2e25},{ad:'Kehribar Simit',f:2.5e26},{ad:'Buz Simit',f:4e27},{ad:'Ateş Simit',f:6e28},{ad:'Gece Simit',f:1.2e30},{ad:'Elmas Simit',f:3e31},{ad:'Meteor Simit',f:5e32},{ad:'Kuyruklu Yıldız Simit',f:6e33},{ad:'Galaksi Simit',f:5e34},{ad:'Nova Simit',f:3.5e35}];
function sayi(v){return typeof v==='number'&&isFinite(v)&&v>=0;}
function esik(v,l){var n=0;while(n<l.length&&v>=l[n])n++;return n;}
/* Yapı seviyeleri: gerçek saatle süren inşaat. Devirden sonra da kalır. g: gereken adet, s: saat, d: bedel (dakikalık üretim) */
var SEVIYE=[{ad:'Bakımlı',g:10,s:1,d:15},{ad:'Bayramlık',g:25,s:4,d:30},{ad:'Fenerli',g:50,s:10,d:60},{ad:'Işıltılı',g:75,s:20,d:90},{ad:'Altın',g:100,s:36,d:120}],SEVK=1.5;
/* Başarımlar: her biri üretimi kalıcı olarak %1 artırır */
var BASARIM=[];
(function(){
  YAPI.forEach(function(ad,i){[1,50,100,150,200,300,400,500].forEach(function(n){BASARIM.push({id:'y'+i+'_'+n,ad:n===1?'İlk adım: '+ad:ad+' ×'+n,y:i,ac:n===1?'İlk '+ad+' yapısını al':ad+' sayısını '+n+' yap',ok:function(s){return s.adet[i]>=n;}});});});
  function dizi(k,ad,l,ac,fn){l.forEach(function(n,j){BASARIM.push({id:k+j,ad:ad+' '+(j+1),y:-1,n:n,ac:ac,ok:function(s){return fn(s)>=n;}});});}
  dizi('o','Hamurkâr',[1e3,1e6,1e9,1e12,1e14,1e16,1e18,1e20,1e22,1e24,1e26,1e28,1e30,1e32,1e34,1e36,1e38,1e40,1e42,1e45,1e48,1e51,1e54,1e57,1e60,1e65,1e70],'simit pişir (bütün zamanlar)',function(s){return s.omur;});
  dizi('d','Parmak ustası',[100,1000,5000,1e4,25e3,5e4,1e5,25e4],'kez simide dokun',function(s){return s.dok;});
  dizi('a','Altın avcısı',[1,10,50,100,250,500,1000,2500],'altın simit yakala',function(s){return s.altin;});
  dizi('t','Aşçıbaşı',[1,5,10,20,30,45,60],'tarif bul',function(s){return s.tar;});
  dizi('v','Nesilden nesile',[1,3,5,10,20,40],'kez fırını devret',function(s){return s.dev;});
  dizi('m','Söz verdik',[1,5,15,30,60,100,180],'günün siparişlerini bitir',function(s){return s.muh;});
  dizi('h','Koleksiyoncu',[1,3,6,9,12,15],'efsane simit pişir',function(s){return s.hed;});
  dizi('n','Mimar',[1,5,15,30,50,75,100],'yapı seviyesi yükselt',function(s){return E.sevTop(s);});
  dizi('c','Ev sahibi',[1,10,30,75,150,300],'ziyaretçi ağırla',function(s){return s.olay.n;});
  dizi('g','Eski dost',[3,7,30,60,100,200,365],'gün fırında ol',function(s){return (s.son-s.bas)/864e5+1;});
})();
var GOREV=[{ad:'Simide dokun',n:[150,300]},{ad:'Altın simit yakala',n:[2,4]},{ad:'Yapı al',n:[20,50]},{ad:'Geliştirme al',n:[1,3]},{ad:'Tarif dene',n:[1,1]},{ad:'Akın başlat',n:[1,1]}];

var HEK=['Nebula','Pulsar','Kuasar','Süpernova','Aurora','Obsidyen','Mercan','Safran','Opal','Kozmik','Gök Kuşağı','Şafak','Fırtına','Kutup','Serap'],TEK=['Usta işi','Gizli','Yıldızlı','Padişah usulü','Altın tozlu','Rüya gibi','Bin katlı'];
var E={
  YAPI:YAPI,FIYAT:FIYAT,SEVIYE:SEVIYE,SEVK:SEVK,URET:URET,AGAC:AGAC,TARIF:TARIF,HEDEF:HEDEF,BASARIM:BASARIM,GOREV:GOREV,UYANIK:UYANIK,N:Y,
  yeni:function(t){return E.tamamla({para:0,adet:O.dizi(Y,0),yuk:{},son:t,bas:t,top:0,dok:0,altin:0,bitis:0});},
  // Eski kayıtları yeni alanlarla tamamlar, hiçbir şey silmez
  tamamla:function(s){
    while(s.adet.length<Y)s.adet.push(0);
    var v={omur:s.top,el:s.son,yil:0,sus:0,agac:{},tarif:{},tar:0,tez:[],hed:s.bitis?1:0,bsr:{},bsn:0,muh:0,dev:0,hayat:s.bas,gun:null,sev:[],ins:null,etk:[],olay:{n:0,son:[]},hat:{},yedi:0};for(var k in v)if(s[k]===undefined)s[k]=v[k];while(s.sev.length<Y)s.sev.push(0);return s;},
  gecerli:function(y){return !!y&&Array.isArray(y.adet)&&y.adet.length>=14&&y.adet.length<=Y&&!!y.yuk&&[y.para,y.son,y.bas,y.top,y.dok,y.altin].concat(y.adet,['omur','el','yil','sus','tar','hed','bsn','muh','dev','hayat'].map(function(k){return y[k]===undefined?0:y[k];})).every(sayi)&&(y.sev===undefined||Array.isArray(y.sev)&&y.sev.length<=Y&&y.sev.every(function(v){return sayi(v)&&v<=5;}))&&(y.etk===undefined||Array.isArray(y.etk)&&y.etk.every(function(e){return e&&sayi(e.c)&&sayi(e.t)&&(e.i===undefined||e.i<Y);}))&&(!y.ins||sayi(y.ins.i)&&y.ins.i<Y&&sayi(y.ins.b)&&sayi(y.ins.s))&&(y.olay===undefined||!!y.olay&&sayi(y.olay.n)&&Array.isArray(y.olay.son));},
  ucuz:function(s){var g=s.agac;return(g.u1?.95:1)*(g.u2?.95:1)*(g.u3?.9:1)*E.etki(s,'f');},
  bedel:function(s,i,n){var b=0,u=E.ucuz(s);for(var k=0;k<(n||1);k++)b+=M.ceil(FIYAT[i]*u*M.pow(1.15,s.adet[i]+k));return b;},
  // Paranın yettiği en çok adet
  enCok:function(s,i){var n=0,b=0,u=E.ucuz(s);while(n<500){b+=M.ceil(FIYAT[i]*u*M.pow(1.15,s.adet[i]+n));if(b>s.para)break;n++;}return n;},
  kat:function(s,i){var k=M.pow(SEVK,s.sev[i]);for(var e=0;e<12;e++)if(s.yuk['y'+i+'_'+e])k*=2;
    if(s.yuk['k'+i])k*=1+s.adet[i+7]*.01;if(i>7&&s.yuk['k'+(i-7)])k*=1+s.adet[i-7]*.003;return k;},
  // Kalıcı çarpan: yıldız, başarım, mühür, tarif, efsane simit, ağaç
  kalici:function(s){
    var a=s.agac,k=(1+s.yil*.01)*(1+s.bsn*.01)*(1+s.muh*.005)*M.pow(1.2,s.hed);
    for(var i in s.tarif)if(E.tarifTur(+i)===0)k*=1.05;
    return k*(a.m1?1.15:1)*(a.m2?1.25:1)*(a.m3?1.5:1)*(a.m4?2:1)*(a.m5?2:1)*(a.m6?3:1)*(1+(a.sn||0)*.1);},
  genel:function(s){var k=1;for(var i=0;i<15;i++)if(s.yuk['g'+i])k*=1.15;return k*E.kalici(s);},
  biri:function(s,i,g){return URET[i]*E.kat(s,i)*(g||E.genel(s));},
  gelir:function(s){var t=0,g=E.genel(s);for(var i=0;i<Y;i++)if(s.adet[i])t+=s.adet[i]*E.biri(s,i,g);return t;},
  tik:function(s,g){var n=0,i,a=s.agac,k=(a.t1?2:1)*(a.t2?2:1)*(a.t3?2:1);for(i=0;i<8;i++)if(s.yuk['t'+i])n++;for(i in s.tarif)if(E.tarifTur(+i)===1)k*=1.06;return(M.pow(2,M.min(n,4))+(g===undefined?E.gelir(s):g)*.02*n)*k;},
  altinGuc:function(s){var a=s.agac,k=(a.q1?1.2:1)*(a.q2?1.25:1)*(a.q3?1.35:1);for(var i in s.tarif)if(E.tarifTur(+i)===2)k*=1.04;return k;},
  altinAra:function(s){var a=s.agac;return(a.p1?.9:1)*(a.p2?.85:1)*(a.p3?.8:1);},
  // Alınabilecek geliştirmeler, ucuzdan pahalıya
  yuks:function(s){
    var l=[],i,e,y=s.yuk,u=(s.agac.y1?.9:1)*(s.agac.y2?.85:1);
    for(i=0;i<Y;i++)for(e=0;e<12;e++)if(!y['y'+i+'_'+e]&&s.adet[i]>=ESIK[e])l.push({id:'y'+i+'_'+e,ad:EKAD[e],y:i,e:e,ac:YAPI[i]+' 2 kat üretir',f:M.ceil(FIYAT[i]*M.pow(1.15,ESIK[e])*5*u)});
    for(i=0;i<8;i++)if(!y['t'+i]&&s.adet[i+1]>0)l.push({id:'t'+i,ad:TIKAD[i],y:-1,e:i,ac:'Her dokunuş daha çok simit verir',f:M.ceil(FIYAT[i+1]*4*u)});
    for(i=0;i<15;i++)if(!y['g'+i]&&s.adet[i+5]>0)l.push({id:'g'+i,ad:GENAD[i],y:-2,e:i,ac:'Bütün üretim %15 artar',f:M.ceil(FIYAT[i+5]*6*u)});
    for(i=1;i<13;i++)if(!y['k'+i]&&s.adet[i]>=75&&s.adet[i+7]>=25)l.push({id:'k'+i,ad:'Ortaklık',y:i,e:4,ac:'Her '+YAPI[i+7]+', '+YAPI[i]+' üretimini %1 artırır',f:M.ceil(FIYAT[i+7]*M.pow(1.15,25)*20*u)});
    return l.sort(function(a,b){return a.f-b.f;});
  },
  al:function(s,i,n){var b=E.bedel(s,i,n);if(n<1||b>s.para)return false;s.para-=b;s.adet[i]+=n;E.say(s,2,n);return true;},
  alYuk:function(s,u){if(s.yuk[u.id]||u.f>s.para)return false;s.para-=u.f;s.yuk[u.id]=1;E.say(s,3,1);return true;},
  kazan:function(s,k){s.para+=k;s.top+=k;s.omur+=k;},

  /* ---- Uyku: son dokunuştan 10 dakika sonra fırın yavaşlar, ambar dolunca durur. Kapalıyken de aynı kural geçerlidir. ---- */
  uykuHiz:function(s){var a=s.agac,h=a.g4?.5:a.g3?.44:a.g2?.36:a.g1?.28:.2;for(var i in s.tarif)if(E.tarifTur(+i)===3)h+=.01;return h;},
  ambar:function(s){var a=s.agac;return a.a4?24:a.a3?18:a.a2?12:a.a1?8:4;},
  durum:function(s,t){var g=t-s.el;return g<UYANIK?0:g<UYANIK+E.ambar(s)*SAAT?1:2;}, // 0 uyanık, 1 uykuda, 2 ambar dolu
  ilerle:function(s,t,g){
    if(t<s.son){s.el=M.min(s.el,t);s.son=t;return 0;} // saat geri alınmış
    function ort(a,b){return M.max(0,M.min(t,b)-M.max(s.son,a))/1000;}
    var u=s.el+UYANIK,k=(g===undefined?E.gelir(s):g)*(ort(0,u)+E.uykuHiz(s)*ort(u,u+E.ambar(s)*SAAT));s.son=t;E.kazan(s,k);return k;},

  /* ---- Devir ---- */
  yildiz:function(o){return M.floor(M.pow(o/1e9,.27)+1e-9);},
  devirKaz:function(s){return M.max(0,E.yildiz(s.omur)-s.yil);},
  devret:function(s,t){
    var k=E.devirKaz(s),a=s.agac;if(k<1)return 0;s.yil+=k;s.sus+=k;s.dev++;s.para=0;s.top=0;s.adet=O.dizi(Y,0);s.yuk={};s.hayat=t;
    var b=a.b3?[10,40]:a.b2?[7,20]:a.b1?[4,10]:[0,0];for(var i=0;i<b[0];i++)s.adet[i]=b[1];return k;},
  alAgac:function(s,g){if(g.id==='sn'){var f=E.bilgeF(s);if(s.sus<f)return false;s.sus-=f;s.agac.sn=(s.agac.sn||0)+1;return true;}if(s.agac[g.id]||s.sus<g.f||g.on&&!s.agac[g.on])return false;s.sus-=g.f;s.agac[g.id]=1;return true;},

  /* ---- Tarifler: gerçek saatle pişer, oyun kapalıyken de sürer ---- */
  tarifAd:function(i){var t=Math.floor(i/60);return(t?TEK[(t-1)%7]+' ':'')+TARIF[i%60]+(t>7?' '+Math.ceil(t/7):'');},
  tarifTur:function(i){return i%8===7?3:i%4===1?1:i%6===4?2:0;}, // 0 üretim, 1 dokunuş, 2 altın simit, 3 uyku
  tarifAc:function(i){return['Bütün üretim %5 artar','Dokunuş %6 artar','Altın simit etkisi %4 artar','Sen yokken hız 1 puan artar'][E.tarifTur(i)];},
  tarifSure:function(s,i){var a=s.agac;return([.08,.25,.5,1,2,3,4,6][i]||M.min(72,8+(i-8)*1.25))*(a.r1?.85:1)*(a.r2?.8:1);},
  tarifBedel:function(s){return M.ceil(E.gelir(s)*900+50);},
  sonrakiTarif:function(s){return s.tar+s.tez.length;},
  tarifBasla:function(s,t){if(s.tez.length>=(s.agac.r3?2:1))return false;var b=E.tarifBedel(s),i=E.sonrakiTarif(s);if(b>s.para)return false;s.para-=b;s.tez.push({i:i,b:t,s:t+E.tarifSure(s,i)*SAAT});E.say(s,4,1);return true;},
  tarifBak:function(s,t){var l=[];s.tez=s.tez.filter(function(q){if(q.b>t){q.s-=q.b-t;q.b=t;}if(q.s>t)return true;l.push(q.i);return false;});
    // ikinci tezgâhta sıradaki tarif önce biterse numaralar yer değiştirir, hiçbir tarif atlanmaz
    l.forEach(function(){s.tarif[s.tar]=1;s.tar++;});s.tez.forEach(function(q,n){q.i=s.tar+n;});return l.length;},

  /* ---- Yapı seviyeleri: aynı anda tek inşaat, oyun kapalıyken de sürer ---- */
  sevTop:function(s){return s.sev.reduce(function(a,b){return a+b;},0);},
  sevBedel:function(s,i){var q=SEVIYE[s.sev[i]];return q?M.ceil(M.max(FIYAT[i]*M.pow(1.15,q.g)*8,E.gelir(s)*60*q.d)):0;},
  insBasla:function(s,i,t){var q=SEVIYE[s.sev[i]],b=E.sevBedel(s,i);if(s.ins||!q||s.adet[i]<q.g||b>s.para)return false;s.para-=b;s.ins={i:i,b:t,s:t+q.s*SAAT};return true;},
  insBak:function(s,t){var q=s.ins;if(!q)return -1;if(q.b>t){q.s-=q.b-t;q.b=t;}if(q.s>t)return -1;s.ins=null;s.sev[q.i]=M.min(5,s.sev[q.i]+1);return q.i;},

  /* ---- Ziyaretçilerin bıraktığı geçici etkiler. k: u üretim, d dokunuş, y tek yapı, a altın simit sıklığı, f yapı fiyatı. Yalnız fırın uyanıkken sayar. ---- */
  etki:function(s,k,i){var c=1;s.etk.forEach(function(e){if(e.k===k&&(i===undefined||e.i===i))c*=e.c;});return c;},
  etkiEkle:function(s,k,c,t,i){s.etk=s.etk.filter(function(e){return e.k!==k;});var e={k:k,c:c,t:t};if(i!==undefined)e.i=i;s.etk.push(e);},
  etkiAzalt:function(s,d){if(!s.etk.length)return false;var n=s.etk.length;s.etk.forEach(function(e){e.t-=d;});s.etk=s.etk.filter(function(e){return e.t>0;});return s.etk.length<n;},

  /* ---- Günlük siparişler: üçünü bitirene mühür ---- */
  gunNo:function(t){var d=new Date(t);return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate();},
  gunBak:function(s,t){
    var n=E.gunNo(t);if(s.gun&&s.gun.n>=n)return false;var r=n*7919%9973,l=[0,1,2,3,4,5],o=[];
    while(o.length<3){r=(r*7561+3571)%99991;var k=l.splice(r%l.length,1)[0],g=GOREV[k].n;r=(r*7561+3571)%99991;o.push({k:k,n:g[0]+M.round((g[1]-g[0])*(r%100)/99),v:0,al:0});}
    s.gun={n:n,l:o,bit:0};return true;},
  say:function(s,k,n){if(s.gun)s.gun.l.forEach(function(g){if(g.k===k)g.v=M.min(g.n,g.v+n);});},
  // n dakikalık üretim; oyunun başında toplam pişenin küçük bir payını geçmez ki ilk yapılar atlanmasın
  dakika:function(s,n,g){return M.max(n,M.min((g===undefined?E.gelir(s):g)*60*n,s.omur*.004*n));},
  odul:function(s){return E.dakika(s,30)*(s.agac.k1?2:1);},
  gorevAl:function(s,g){if(g.al||g.v<g.n)return 0;g.al=1;var k=E.odul(s);E.kazan(s,k);if(s.gun.l.every(function(q){return q.al;})&&!s.gun.bit){s.gun.bit=1;s.muh++;}return k;},

  /* ---- Efsane simitler ve başarımlar ---- */
  // Yazılı efsaneler bitince yenileri üretilir
  hedef:function(n){var k=n-HEDEF.length;return HEDEF[n]||{ad:HEK[k%15]+' Simit'+(k>14?' '+(M.floor(k/15)+1):''),f:HEDEF[HEDEF.length-1].f*M.pow(30,k+1)};},
  bilgeF:function(s){return M.ceil(1e5*M.pow(2.2,s.agac.sn||0));},
  hedefAl:function(s,t){var h=E.hedef(s.hed);if(s.para<h.f)return null;s.para-=h.f;s.hed++;if(s.hed===1)s.bitis=t;return h;},
  basarimBak:function(s){var l=[];BASARIM.forEach(function(b){if(!s.bsr[b.id]&&b.ok(s)){s.bsr[b.id]=1;s.bsn++;l.push(b);}});return l;}
};
O.simitE=E;
})();
