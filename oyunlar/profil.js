/* Sınıf profili: Liderlikte bir sınıfa dokununca açılır. Her tahta yalnız kendi sınıfının görünüşünü değiştirir.
   Bütün sayılar ortak tablodan hesaplanır. Seçilen görünüş ortak tabloya tek sayı olarak gider (kod) ve on işaretlik vitrin yazısı olarak; biçimi değişirse eski sayılar da okunmalı.
   Fotoğraf Kaydet'e basılınca ortak tabloya gider (ortak-ag.js), bütün tahtalarda görünür. */
(function(){
var M=Math,no=0;
var RENK=[['#e8902a','#7a3208'],['#2f7fd0','#143c6e'],['#3aa56b','#124a30'],['#d9483b','#6b1712'],['#8a5bd6','#3a1f70'],['#1fa7a0','#0b4a4c'],['#d94f8c','#6d1741'],['#5c6f85','#222e3a'],['#c9a227','#5d4405'],['#4757c9','#1c2263'],['#7fae2e','#35500d'],['#39424d','#0d1218']];
var CER=[['Altın','#fff0b8','#d99a1c'],['Gümüş','#f2f6fa','#8495a5'],['Bronz','#f0b98a','#8a4b20'],['Zümrüt','#a5f5cf','#1b8a5a'],['Ateş','#ffd24a','#d93a1c'],['Buz','#e0f7ff','#3f9fd6'],['Mor','#ecd2ff','#7a3fc0'],['Gece','#73859a','#141c26']];
var DESEN=['','<path d="M50 0H0v114h50z" fill="#fff" opacity=".14"/>','<path d="M-10 70L70-10h26L-10 96zM20 114L110 24v26l-64 64z" fill="#fff" opacity=".14"/>','<path d="M0 40l50 26 50-26v18L50 84 0 58z" fill="#fff" opacity=".17"/>','<path d="M0 0h50v52H0zM50 52h50v62H50z" fill="#fff" opacity=".15"/>','<path d="M0 22h100v12H0zM0 46h100v12H0zM0 70h100v12H0z" fill="#fff" opacity=".13"/>','<path d="M50 52L30-9h16zM50 52L86-9h22zM50 52l60 2v20zM50 52l40 62H70zM50 52L36 114H16zM50 52L-9 84V62zM50 52L-9 24V0z" fill="#fff" opacity=".15"/>','<g fill="#fff" opacity=".15"><circle cx="24" cy="26" r="6"/><circle cx="50" cy="18" r="6"/><circle cx="76" cy="26" r="6"/><circle cx="24" cy="54" r="6"/><circle cx="76" cy="54" r="6"/><circle cx="34" cy="80" r="6"/><circle cx="66" cy="80" r="6"/><circle cx="50" cy="97" r="6"/></g>'];
var AG=O.ag;
var UNVAN=['Kapışmaya hazır','Fırının ustaları','Kalenin bekçileri','Rekor avcıları','Son zil kahramanları','Teneffüs şampiyonları','Arka sıra ekibi','Ön sıra ekibi','Susam kardeşliği','Gece nöbetçileri','Sessiz ama hızlı','Yenilmez kadro','Sakin güç','Kuleleri diken','Hamuru yoğuran','Oyunun aklı',
 'Şah ve mat','Taşları dizenler','Tek vuruşta','Kartları dağıtan','Koridorun hâkimi','Sıradaki rakip gelsin','Geri dönüş ustaları','Planı hazır olanlar','Hızlı başlayanlar','Sabırlı oyuncular','Skoru konuşan','Zor seviye sevenler','Son taşa kadar','Kilit çözenler','Tam isabet','Bir el daha',
 'Kantin komşuları','Pencere kenarı','Beklenmedik hamle','Ders arası efsanesi','Dikkatli eller','Stratejinin sınıfı','Zirveye oynayanlar','Kolay lokma değil','Takım işi','Soğukkanlılar','Tahtanın sahipleri','Hamlesi belli olmaz','Son dakika golcüleri','Az laf çok hamle','Sıra dışı sınıf','Hedefi büyük olanlar',
 'Yenildik ama güzel yenildik','Zil çaldı, kurtuldunuz','Hile değil yetenek','Tesadüfen birinci','Rakibi ağlatanlar','Kaybedince lag vardı','Simit için her şeyi yaparız','Hocam beş dakika daha','Uyuyan devler, hâlâ uyuyor','Klavye değil parmak delikanlısı','Bizi okul yönetimi bile tanıyor','Şans eseri buradayız','Rakibe peçete lazım mı?','Bir tek dersi geçemedik','Kazanınca biz, kaybedince tahta','Korkma, acıtmayız',
 'Kantin borcu sonsuz','Ödev mi, o ne?','Sınav yoksa biz varız','Elimiz kaydı, kazandık','Dokunmatik kabadayılar','Tebeşir tozu mafyası','Son sıranın son umudu','Yoklamada yok, oyunda var','Teneffüse sığmayanlar','Gözlüğü sil de gel','Simit bitti, sabır bitti','Rakip bulamıyoruz','Kopya değil, ilham','Beş karış surat ekibi','Taktik yok, bam güm','Kaybetmeyi unutanlar',
 'Çırağı kovduk','Fırına kedi girdi','Kuleleri de kendi diker','Martıyla ortak','Bugün de çok iyiyiz','Mütevazıyız ama en iyisiyiz','Anneme söylerim','Yedi kere yandık','Patlamış mısır getirin','Bizimle oynama, üzülürsün','Pardon, orası bizim yer','Sessiz olun, kazanıyoruz','Rövanş isteyen kuyruğa','Tahta bozuk değil, biz iyiyiz','Müdür de bizi tutuyor','Ağlamak serbest']; // sıra değişmez, sona eklenir
// Listeden kalkan unvanlar: numaraları durur ki seçmiş olan sınıfın unvanı değişmesin
var KALKAN=['Kantin komşuları','Pencere kenarı','Beklenmedik hamle','Dikkatli eller','Stratejinin sınıfı','Zirveye oynayanlar','Kolay lokma değil','Takım işi','Soğukkanlılar','Hamlesi belli olmaz','Az laf çok hamle','Sıra dışı sınıf','Hedefi büyük olanlar','Rakip bulamıyoruz','Bugün de çok iyiyiz','Şans eseri buradayız'];
/* Kilitli unvanlar, numaraları 96'dan başlar: [unvan, oyun, tür, sayı, koşul]. Sıra değişmez, sona eklenir.
   w kazanma, z zor seviyede kazanma, r zor seviyede bitirme (eski rekorlar da sayılır), e en az bu sonuç, d en çok bu sonuç; s simit kaydı, k kule kaydı */
var KILIT=[
 ['Fırını çocuklara bıraktık','simit','s',function(s){return s.dev>=3;},'Fırını 3 kez devret'],['Parmak izimiz simitte kaldı','simit','s',function(s){return s.dok>=25e3;},'Simide 25.000 kez dokun'],
 ['Vitrin dolu, cep boş','simit','s',function(s){return s.hed>=10;},'10 efsane simit pişir'],['Yedi, yedi, yedi, doydu','simit','s',function(s){return s.yedi>=1;},'777’yi gör'],
 ['Kapı hep açık, çay hep taze','simit','s',function(s){return s.olay&&s.olay.n>=50;},'50 ziyaretçi ağırla'],['Kurabiyeyi biz yemedik','simit','s',function(s){return s.sy&&s.sy.ku>=500;},'500 kurabiye yakala'],
 ['Başarıya doymayanlar','simit','s',function(s){return s.bsn>=150;},'150 başarım topla'],['Milyonda bir','simit','s',function(s){return s.bing>=1;},'Gizli'],
 ['Kaleyi biz kiraladık','savunma','k',20,'20 yıldız kazan'],['Düşman yolu şaşırdı','savunma','k',100,'100 yıldız kazan'],['Surların muhtarı','savunma','k',220,'220 yıldız kazan'],['Diyarın tapusu bizde','savunma','k',360,'360 yıldız kazan'],
 ['Dalga mı geçiyorsun','savunma','l',100,'100 dalgaya dayan'],['Bin dalgaya bir çay','savunma','l',1000,'1.000 dalgaya dayan'],
 ['Kasayı taşırmadan taşıdık','meyve','e',1500,'1.500 puan yap'],['Bıçak sırtında','bicak','z',1,'Zor seviyede 8. hedefi geç'],['Şemsiyesiz çıkmışlar','toptugla','z',1,'Zor seviyede 20. tura ulaş'],['Ehliyeti dün aldık','araba','e',1000,'1.000 puan yap'],
 ['Uzayda park yeri bulduk','uzay','z',1,'Zor seviyede 6. dalgaya ulaş'],['Istakayı ters tutanlar','bilardo','w',3,'3 kez kazan'],['Yel değirmenine rağmen','golf','d',-1,'Parın altında bitir'],['Tankı vitesten attık','tank','w',5,'5 kez kazan'],
 ['Kaleci hâlâ uçuyor','penalti','w',5,'5 kez kazan'],['Elma yerinde, ok yok','okcu','w',5,'5 kez kazan'],['Altın çıktı, sırt gitti','madenci','z',1,'Zor seviyede 4. bölüme ulaş'],['Parsın nefesi kesildi','pars','e',1000,'1.000 puan yap'],
 ['Sağa sola bakmadan','karsiya','e',15,'15 geçiş yap'],['Usta, duvar gitti','tugla','e',2500,'2.500 puan yap'],['Uzun çubuk gelmedi','blok','e',5000,'5.000 puan yap'],['Kuyruğuna basma','yilan','e',40,'40 puan yap'],
 ['Kanadı kırık şampiyon','kus','e',40,'40 puan yap'],['Müteahhit biziz','kule','e',25,'25 kat çık'],['Şahı kahveye yolladık','satranc','w',3,'3 kez kazan'],['Damadan dama sıçradık','dama','w',5,'5 kez kazan'],
 ['Zarı üfledik, oldu','tavla','w',3,'3 kez kazan'],['Taşı topladık, kuyuyu doldurduk','mangala','w',5,'5 kez kazan'],['Birader kızdı, biz güldük','kizma','w',3,'3 kez kazan'],['Dördü bir arada','dortlu','w',5,'5 kez kazan'],
 ['Taraf değiştirttik','reversi','w',5,'5 kez kazan'],['Son çizgiyi biz çektik','noktakutu','w',5,'5 kez kazan'],['X’i bulan sınıf','xox','w',10,'10 kez kazan'],['Vale kimde? Bizde','pisti','w',5,'5 kez kazan'],
 ['Okey bizde, belli etmeyin','okey','w',3,'3 kez kazan'],['Tek başına kalabalık','solitaire','r',1,'Zor seviyede aç'],['Firavun bizi aradı','piramit','r',1,'Zor seviyede piramidi aç'],
 ['Kapı açıkmış meğer','kacis','w',1,'Bütün odalardan kaç'],['Kelimeler kifayetsiz','kelime','z',5,'Zor seviyede 5 kelime bil'],['Gözden kaçmaz','kelimeavi','r',1,'Zor seviyede hepsini bul'],['Hocam ben biliyorum','bilgi','e',25,'25 soruyu doğru bil'],
 ['El freni çekikmiş','park','r',5,'Zor seviyede 5 kez çık'],['Kuyumcu amcayı üzdük','mucevher','z',1,'Zor seviyede hedefe ulaş'],['Kimyadan kalmadık','tup','r',1,'Zor seviyede bitir'],['Tesisatçı lazım mı?','boru','r',1,'Zor seviyede bitir'],
 ['Çıkışta buluşalım','labirent','r',1,'Zor seviyede çıkışı bul'],['Dokuza kadar sayabiliyoruz','sudoku','r',3,'Zor seviyede 3 kez çöz'],['Piksel piksel sabır','resim','z',3,'Zor seviyede 3 resim tamamla'],['Bastık ama patlamadı','mayin','r',3,'Zor seviyede 3 kez temizle'],
 ['İkiye iki daha, ne yapar?','2048','z',1,'Zor seviyede hedefe ulaş'],['Az önce buradaydı','hafiza','r',1,'Zor seviyede bitir'],['Kırmızı, mavi, neydi o?','renksirasi','e',12,'12 tur doğru yap'],['Boşluk bırakmayız','kaydirma','r',1,'Zor seviyede bitir'],
 ['Boya kokusu geçmedi','renkseli','z',1,'Zor seviyede bitir'],['Faturayı düşürdük','isik','r',1,'Zor seviyede bitir'],['Patlat gitsin','patlat','z',1,'Zor seviyede en çok 5 blok bırak']];
function unvan(n){return n<UNVAN.length?UNVAN[n]:KILIT[n-UNVAN.length][0];}
function acikMi(){
  var s=null,y=null,yl=0,H={};try{s=JSON.parse(O.oku('simit'));}catch(e){}try{y=JSON.parse(O.oku('savunma.yildiz'));}catch(e){}
  for(var n in y||{})if(Array.isArray(y[n]))y[n].forEach(function(v){yl+=+v||0;});
  return function(q){
    if(q[2]==='s')return !!s&&!!q[3](s);if(q[2]==='k')return yl>=q[3];if(q[2]==='l')return(+O.oku('savunma.dalga')||0)>=q[3];
    var b=H[q[1]]=H[q[1]]||O.basari(q[1]);return q[2]==='w'?b.w>=q[3]:q[2]==='z'?b.z>=q[3]:q[2]==='r'?Math.max(b.z,b.zl||0)>=q[3]:q[2]==='e'?b.e>=q[3]:b.d<=q[3];};
}
var IK={
 simit:'<circle cx="50" cy="50" r="27" fill="none" stroke="#b9691c" stroke-width="21"/><circle cx="50" cy="48" r="27" fill="none" stroke="#e39a3c" stroke-width="15"/><path d="M29 32l6 5M50 18v7M70 31l-5 5M78 52h-7M66 70l-4-5M36 71l4-6M21 52h7" stroke="#fff3d0" stroke-width="4.500" stroke-linecap="round"/>',
 yildiz:'<path d="M50 12l12 25 27 4-20 19 5 27-24-13-24 13 5-27-20-19 27-4z" fill="#ffc83a" stroke="#a86a10" stroke-width="4" stroke-linejoin="round"/>',
 kupa:'<path d="M26 20H10c0 18 7 27 20 29M74 20h16c0 18-7 27-20 29" fill="none" stroke="#c98a1c" stroke-width="7"/><path d="M26 12h48v26c0 18-10 27-24 27S26 56 26 38z" fill="#ffc83a"/><path d="M36 18v20c0 8 3 13 7 16" stroke="#fff0b8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M45 64h10v12H45zM30 76h40v11H30z" fill="#c98a1c"/>',
 tac:'<path d="M14 74L8 30l23 19L50 16l19 33 23-19-6 44z" fill="#ffc83a" stroke="#8a5606" stroke-width="5" stroke-linejoin="round"/><circle cx="50" cy="58" r="6" fill="#e8503f"/>',
 kale:'<path d="M20 88V34h12v10h10V34h16v10h10V34h12v54H58V70a8 8 0 0 0-16 0v18z" fill="#c4cfda" stroke="#4b5a69" stroke-width="4" stroke-linejoin="round"/><path d="M50 34V10l20 8-20 8" fill="#e8503f" stroke="#7a2a1e" stroke-width="3"/>',
 alev:'<path d="M52 8c4 20 28 28 28 52a30 30 0 0 1-60 2c0-14 8-20 12-32 6 4 9 9 10 15 8-9 12-22 10-37z" fill="#ff7a2e"/><path d="M50 48c2 11 14 15 14 27a14 14 0 0 1-28 0c0-9 10-13 14-27z" fill="#ffd24a"/>',
 el:'<path d="M42 90c-8-10-20-20-22-30 4-5 10-2 16 6V20c0-10 13-10 13 0v24c14-2 29 3 29 14 0 13-3 22-8 32z" fill="#f3d3b0" stroke="#6b4425" stroke-width="4" stroke-linejoin="round"/>',
 insan:'<circle cx="35" cy="34" r="14" fill="#7fc0f0"/><circle cx="66" cy="34" r="14" fill="#ffc83a"/><path d="M10 82c0-38 48-38 50 0z" fill="#3d86c4"/><path d="M42 82c0-38 48-38 50 0z" fill="#d9921c"/>',
 simsek:'<path d="M58 6L20 56h24l-8 38 44-54H54z" fill="#ffd24a" stroke="#9a6206" stroke-width="4" stroke-linejoin="round"/>',
 kilic:'<path d="M14 10l54 54-7 7L10 18zM86 10L32 64l7 7L90 18z" fill="#dfe8f0" stroke="#566675" stroke-width="3" stroke-linejoin="round"/><path d="M56 78l22-22M44 78L22 56" stroke="#c98a1c" stroke-width="8" stroke-linecap="round"/><path d="M70 70l16 18M30 70L14 88" stroke="#7a4a1c" stroke-width="9" stroke-linecap="round"/>',
 elmas:'<path d="M26 20h48l18 22-42 46L8 42z" fill="#49c6ea" stroke="#11627c" stroke-width="4" stroke-linejoin="round"/><path d="M26 20l10 22L50 20l14 22 10-22M8 42h84M36 42l14 46 14-46" fill="none" stroke="#d8f6ff" stroke-width="3" stroke-linejoin="round"/>',
 ay:'<path d="M62 10a42 42 0 1 0 28 58A36 36 0 0 1 62 10z" fill="#ffe08a" stroke="#a8781a" stroke-width="4" stroke-linejoin="round"/><path d="M74 24l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#fff"/>',
 kitap:'<path d="M50 26C38 16 22 14 8 18v60c14-4 30-2 42 8 12-10 28-12 42-8V18c-14-4-30-2-42 8z" fill="#f6efe0" stroke="#7a4a1c" stroke-width="5" stroke-linejoin="round"/><path d="M50 26v58M18 34q12-2 22 4M18 48q12-2 22 4M82 34q-12-2-22 4M82 48q-12-2-22 4" stroke="#b08a5a" stroke-width="4" fill="none" stroke-linecap="round"/>'
};
var SIM=['simsek','kilic','elmas','ay','kitap','alev','tac','yildiz','kupa','kale','simit','el']; // sıra değişmez, sona eklenir; 20 ve sonrası oyun resimleridir
var OYUN='satranc araba golf tank uzay bilardo penalti okcu madenci pars yilan kus kule dama tavla mangala okey bilgi park mucevher labirent mayin 2048 hafiza isik resim meyve'.split(' '); // sıra değişmez, sona eklenir
function oyun(id){return O.oyunlar.filter(function(o){return o.id===id;})[0];}
function resim(n){if(!n)return '';if(n<20)return IK[SIM[n-1]]||'';var o=oyun(OYUN[n-20]);return o?'<rect x="2" y="2" width="96" height="96" rx="20" fill="'+o.renk+'"/>'+o.ikon:'';}

/* ---- Görünüş: r renk, d desen, m resim, c çerçeve, u unvan; vitrin: say sayılar, kut kutular, giz gizlenen başarılar ---- */
var ALAN=[['r',RENK.length],['d',DESEN.length],['m',20+OYUN.length],['c',CER.length],['u',UNVAN.length+KILIT.length]];
// Vitrin, eskiden takma adın durduğu on harflik alana yazılır (32'lik): beş sayı 4'er, üç kutu 3'er bit, üstünde gizlenen başarılar. Harf içermez, eski sürüm bunu ad sanmaz
var HRF='0123456789!#$%&()*+,-./:;<=>?@[]';
function vkodla(v){var t=0,i,y='';for(i=20;i>=0;i--)t=t*2+(v.giz.indexOf(i)>=0?1:0);for(i=2;i>=0;i--)t=t*8+(v.kut[i]===undefined?7:v.kut[i]);for(i=4;i>=0;i--)t=t*16+(v.say[i]===undefined?15:v.say[i]);for(i=0;i<10;i++){y+=HRF[t%32];t=M.floor(t/32);}return y;}
function vcoz(v,a){
  v.say=[0,1,2,3,4];v.kut=[0,1,2];v.giz=[];a=String(a||'');if(a.length!==10)return v;var t=0,i,n,s=[],k=[],g=[];for(i=9;i>=0;i--){n=HRF.indexOf(a[i]);if(n<0)return v;t=t*32+n;}
  function al(b){var q=t%b;t=M.floor(t/b);return q;}
  for(i=0;i<5;i++){n=al(16);if(n<SAY.length&&s.indexOf(n)<0)s.push(n);}for(i=0;i<3;i++){n=al(8);if(n<KUTU.length&&k.indexOf(n)<0)k.push(n);}for(i=0;i<21;i++)if(al(2)&&i<ROZ.length)g.push(i);
  if(s.length)v.say=s;if(k.length)v.kut=k;if(g.length<ROZ.length)v.giz=g;return v;
}
function kodla(v){var t=0;for(var i=4;i>=0;i--)t=t*100+v[ALAN[i][0]];return t;}
function coz(p,a){var v={};p=M.floor(+p||0);if(!(p>=0&&p<1e11))p=0;ALAN.forEach(function(q,i){var n=i<4?p%100:p;p=M.floor(p/100);v[q[0]]=n<q[1]?n:0;});return vcoz(v,a);}
function gor(s){var q=AG.profil(s);if(q)return coz(q.p,q.a);var h=0;for(var i=0;i<s.length;i++)h=h*7+s.charCodeAt(i);var B={'11-E':0,'11-B':1,'11-F':2};return coz(B[s]===undefined?h%RENK.length:B[s],'');}
function foto(k){var f=O.oku('profil.'+(k||'foto'));return f&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(f)?f:'';}
var KAL='M50 9l36 10.500v33.500c0 24.500-17.500 41-36 51.500C31.500 94 14 77.500 14 53V19.500z';
function arma(s,v,f){
  var k='pa'+(++no);v=v||gor(s);if(f===undefined)f=s===AG.sinif()?foto():AG.foto(s);var r=RENK[v.r],c=CER[v.c],i=f?'':resim(v.m),alt=f||i;
  return O.svg('<defs><linearGradient id="'+k+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+r[0]+'"/><stop offset="1" stop-color="'+r[1]+'"/></linearGradient><linearGradient id="'+k+'c" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="'+c[1]+'"/><stop offset="1" stop-color="'+c[2]+'"/></linearGradient><clipPath id="'+k+'k"><path d="'+KAL+'"/></clipPath></defs>'+
    '<path d="M50 1l43 12.500v39c0 29-21 47.500-43 59.500C28 100 7 81.500 7 52.500v-39z" fill="url(#'+k+'c)"/><path d="'+KAL+'" fill="url(#'+k+')"/><g clip-path="url(#'+k+'k)">'+(f?'<image x="8" y="4" width="84" height="84" href="'+f+'" preserveAspectRatio="xMidYMid slice"/>':DESEN[v.d])+(i?'<g transform="translate(26 17) scale(.48)">'+i+'</g>':'')+(alt?'<path d="M0 70h100v50H0z" fill="rgba(8,14,20,.62)"/>':'')+'</g>'+
    '<text x="50" y="'+(alt?87:61)+'" font-size="'+(alt?17:s.length>4?24:28)+'" font-weight="900" font-family="Ubuntu,DejaVu Sans,sans-serif" text-anchor="middle" fill="#fff"'+(alt?'':' stroke="rgba(0,0,0,.35)" stroke-width="5" paint-order="stroke"')+'>'+s+'</text>'+(alt?'':'<path d="M34 72h32" stroke="'+c[1]+'" stroke-width="3.500" stroke-linecap="round"/>'),'0 0 100 114');
}

/* ---- Başarılar: hepsi ortak tablodaki kayıtlardan ---- */
var ROZ=[['simit','Fırın',['Fırın ısındı','Mahallenin fırını','Şehrin fırını'],'Sınıfın birlikte pişirdiği simitlerle büyür.'],['kale','Kale',['Nöbetçiler','Surların efendisi','Yıkılmaz kale'],'Kule Savunma’da kazanılan yıldızlarla büyür.'],['kupa','Haftalar',['İlk zafer','Haftanın sınıfı','Seri şampiyon'],'Birinci bitirilen haftalarla büyür.'],['tac','Rekorlar',['Rekor sahibi','Rekor avcısı','Zirvenin sahibi'],'Bütün sınıfların en iyi derecesini elinde tutunca büyür.'],
 ['alev','Seri',['Isındık','Durmak yok','Sönmeyen ateş'],'Ara vermeden yarışılan haftalarla büyür.'],['yildiz','Sonsuz savaş',['Dayanıklı','Yorulmaz','Efsane savunma'],'Sonsuz savaşta dayanılan dalgalarla büyür.'],['insan','Takım',['Birlikteyiz','Kalabalık takım','Bütün sınıf'],'Listelere adını yazdıran her yeni oyuncuyla büyür.'],['el','Emek',['Çalışkan eller','Yorulmaz eller','Fırtına gibi'],'Tek haftada toplanan Simit Fırını puanıyla büyür.']];
// Profilde gösterilebilecek sayılar ve kutular; sıra değişmez, sona eklenir (en çok 15 sayı, 7 kutu)
function maclar(s){return AG.maclar().filter(function(w){return w.s===s||w.a===s;});}
var SAY=[['simit','pişen simit',function(q){return O.simitYz(q.sim);}],['yildiz','kule yıldızı',function(q){return q.kul;}],['kupa','haftalık birincilik',function(q){return q.kz.length;}],['tac','oyunda birinci',function(q){return q.rek;}],['kilic','maç galibiyeti',function(q,s){return maclar(s).filter(function(w){return w.s===s&&!w.y;}).length;}],
 ['simsek','oynanan maç',function(q,s){return maclar(s).length;}],['kale','sonsuz savaş dalgası',function(q){return q.dal;}],['insan','listedeki oyuncu',function(q){return q.ns;}],['el','en iyi hafta puanı',function(q){return q.en;}],['alev','üst üste hafta',function(q){return q.seri;}],['elmas','kazanılan başarı',function(q){return q.roz.reduce(function(t,b){return t+b;},0);}],['ay','bu haftaki puan',function(q){return q.bu;}]];
var KUTU=[['yildiz','Başarılar'],['simsek','Haftalık puanlar'],['insan','Yıldız oyuncular'],['kilic','Son maçlar']];
var MD=['#d9925a','#cfd8e0','#ffcf3f'],MK=['#7a4420','#71808d','#a86a10'];
function rozet(i,b){var on=b>0,c=on?MD[b-1]:'#2b3d4e',k=on?MK[b-1]:'#1d2b38';return O.svg('<path d="M50 4l40 23v46L50 96 10 73V27z" fill="'+k+'"/><path d="M50 10l35 20v40L50 90 15 70V30z" fill="'+c+'"/><path d="M50 18l28 16v32L50 82 22 66V34z" fill="'+(on?'#1d2f40':'#22323f')+'"/>'+(on?'<g transform="translate(26 26) scale(.48)">'+IK[ROZ[i][0]]+'</g>'+[0,1,2].map(function(n){return '<circle cx="'+(38+n*12)+'" cy="101" r="4.200" fill="'+(n<b?MD[b-1]:'#33485a')+'"/>';}).join(''):'<text x="50" y="62" font-size="34" font-weight="bold" text-anchor="middle" fill="#4b6276" font-family="sans-serif">?</text>'),'0 0 100 108');}
function kademe(n,e){return n>=e[2]?3:n>=e[1]?2:n>=e[0]?1:0;}
function bilgi(){ // bütün sınıfların profili için gereken sayılar
  var I=AG.ic,SI=I.siniflar(),HA=I.haftalar(),su=I.haftaNo(),b={},hf=Object.keys(HA).map(Number).filter(function(n){return su===null||n<=su;}).sort(function(p,q){return p-q;});
  function ac(s){return b[s]||(b[s]={sim:0,kul:0,dal:0,kz:[],oy:{},ad:{},seri:0,en:0,yil:[]});}
  for(var s in SI){var q=ac(s);q.sim=SI[s].sim;q.kul=SI[s].kul;q.dal=SI[s].dal;}ac(AG.sinif());
  hf.forEach(function(n){if(n!==su){['sim','kul'].forEach(function(a){var k=I.kazanan(n,a);if(k)ac(k).kz.push(n+a);});}for(var s in HA[n])ac(s).en=M.max(b[s].en,HA[n][s].sim);});
  for(s in b){var t=0,on=null;hf.forEach(function(n){var h=HA[n][s];if(h&&(h.sim||h.kul)){t=on===n-1?t+1:1;on=n;b[s].seri=M.max(b[s].seri,t);}});}
  var l=I.listeler(),o=O.oyunlar.map(function(x){return x.id;});
  for(var k in l){var id=k.replace(/_[^_]*$/,'');if(o.indexOf(id)>=0)l[k].forEach(function(r,i){if(!r.s||!r.a)return;var z=ac(r.s);z.ad[r.a]=1;if(!i)z.oy[id]=1;});}
  O.liderler().forEach(function(r){if(r.s)ac(r.s).yil.push(r);});
  for(s in b){var z=b[s],bh=su!==null&&HA[su]&&HA[su][s];z.bu=bh?bh.sim+bh.kul:0;z.ns=Object.keys(z.ad).length;z.oyl=Object.keys(z.oy);z.rek=z.oyl.length;
    z.roz=[kademe(I.gun(z.sim),[.3,21,92]),kademe(z.kul,[20,80,200]),kademe(z.kz.length,[1,4,10]),kademe(z.rek,[1,5,15]),kademe(z.seri,[2,5,12]),kademe(z.dal,[20,100,300]),kademe(z.ns,[3,10,25]),kademe(z.en,[60,120,190])];}
  return{b:b,su:su,HA:HA};
}
var AY=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
function haftaAd(n){var d=new Date(n*6048e5+3456e5);return d.getUTCDate()+' '+AY[d.getUTCMonth()];} // o haftanın pazartesisi

function pencere(s,geri){
  var p=O.perde(),k=O.el('sonuc profil',p),sec=-1;
  function dg(d,ad,fn,c){O.dokun(O.el('dugme '+(c||''),d,ad),function(){O.ses('tik');fn();});}
  function ciz(){
    if(!document.body.contains(p))return false;
    var B=bilgi(),q=B.b[s]||B.b[s=AG.sinif()],v=gor(s),biz=s===AG.sinif(),l=Object.keys(B.b).sort(function(x,y){return x.length-y.length||(x<y?-1:1);}),ar=biz?foto('ark'):AG.ark(s);k.innerHTML='';
    k.className='sonuc profil'+(ar?' arkali':'');k.style.backgroundImage=ar?'linear-gradient(rgba(8,14,20,.25),rgba(8,14,20,.5)),url('+ar+')':'';
    function yer(a){if(!q[a])return 0;return 1+l.filter(function(z){return B.b[z][a]>q[a];}).length;}
    var u=O.el('pust',k,'<div class="bant"></div><div class="arma">'+arma(s,v)+'</div><div class="padi"><h2>'+s+(biz?'<small>Bizim sınıf</small>':'')+'</h2><em>'+unvan(v.u)+'</em><div class="psira">'+[['Simit Fırını','sim'],['Kule Savunma','kul'],['Rekorlar','rek']].map(function(r){var n=yer(r[1]);return '<span class="'+(n===1?'bir':'')+'">'+r[0]+'<b>'+(n?n+'.':'–')+'</b></span>';}).join('')+'</div></div>');
    u.style.background='linear-gradient(120deg,'+RENK[v.r][0]+','+RENK[v.r][1]+')';if(biz)dg(u,'Düzenle',function(){duzenle(function(){if(ciz()===false)pencere(s,geri);});},'pduz');var cn=O.mac.canli(s);cnl=anahtar();if(cn)dg(u,'<i class="recnok"></i><span>'+cn.ad+' maçını izle<small>'+cn.kim.join(' – ')+'</small></span>',function(){p.remove();O.mac.izle(cn.id,s);},'pizle');
    O.el('pstat',k,v.say.map(function(n){return '<div>'+O.svg(IK[SAY[n][0]])+'<span><b>'+SAY[n][2](q,s)+'</b><small>'+SAY[n][1]+'</small></span></div>';}).join(''));
    var g=O.el('pgov',k),KUR=[
      function(){
        var a=O.el('pk',g,'<h3>Başarılar</h3>'),iz=O.el('prozet',a),ac=O.el('paciklama',a),el={},gr=q.roz.map(function(_,i){return i;}).filter(function(i){return v.giz.indexOf(i)<0;});a.style.flex='1.35 1 0';
        function goster(i){sec=i;gr.forEach(function(j){el[j].className=i===j?'sec':'';});var b=q.roz[i];ac.innerHTML='<b>'+(b?ROZ[i][2][b-1]:ROZ[i][1])+'</b>'+(b?ROZ[i][3]:'Henüz kazanılmadı.');}
        gr.forEach(function(i){var e=el[i]=O.el('',iz,rozet(i,q.roz[i]));O.dokun(e,function(){O.ses('tik');goster(i);});});
        goster(gr.indexOf(sec)>=0?sec:gr.reduce(function(t,i){return q.roz[i]>q.roz[t]?i:t;},gr[0]));
      },
      function(){
        var h=O.el('pk',g,'<h3>Haftalık puanlar<i><s style="background:#e39a3c"></s>Simit <s style="background:#4d93c9"></s>Kule</i></h3>'),t=O.el('phafta',h),hl=[],en=1;
        for(var n=5;n>=0&&B.su!==null;n--){var w=(B.HA[B.su-n]||{})[s]||{sim:0,kul:0};hl.push([B.su-n,w]);en=M.max(en,w.sim+w.kul);}
        hl.forEach(function(r,i){var w=r[1],z=w.sim+w.kul,kz=q.kz.indexOf(r[0]+'sim')>=0||q.kz.indexOf(r[0]+'kul')>=0;O.el(kz?'kz':'',t,(kz?O.svg(IK.tac):'')+'<b>'+(z||'')+'</b><u style="height:'+w.kul/en*64+'%;background:linear-gradient(#69b0e4,#38719f)"></u><u style="height:'+M.max(1,w.sim/en*64)+'%;background:linear-gradient('+(w.sim?'#f3b04e,#b9691c':'#33485a,#33485a')+')"></u><span>'+(i===5?'Bu hafta':haftaAd(r[0]))+'</span>');});
      },
      function(){
        var o=O.el('pk',g,'<h3>Yıldız oyuncular</h3>'+(q.yil.length?'<ol class="poy">'+q.yil.slice(0,3).map(function(r,i){return '<li>'+O.madalya(i)+r.a+'<i>'+r.p+'</i></li>';}).join('')+'</ol>':'<div class="pbos">Listelerde henüz kimse yok.</div>')+'<h3 class="ara">Birinci olduğu oyunlar</h3>'),ik=O.el('pikon',o);
        q.oyl.slice(0,q.rek>5?4:5).forEach(function(id){var w=oyun(id),e=O.el('',ik,O.svg(w.ikon));e.style.backgroundColor=w.renk;});if(q.rek>5)O.el('',ik,'+'+(q.rek-4));if(!q.rek)O.el('pbos',o,'Henüz yok.');
      },
      function(){
        var m=maclar(s).filter(function(w){return O.macOyun(w.p);}).slice(-6).reverse();
        O.el('pk',g,'<h3>Son maçlar</h3>'+(m.length?'<ul class="pmac">'+m.map(function(w){var y=w.s===s,o=O.macOyun(w.p);return '<li><div class="oysim" style="background-color:'+o.renk+'">'+O.svg(o.ikon)+'</div>'+(y?w.a:w.s)+' ile<b class="'+(w.y?'':y?'y':'n')+'">'+(w.y?'Berabere':y?'Kazandı':'Kaybetti')+'</b></li>';}).join('')+'</ul>':'<div class="pbos">Henüz maç yok.</div>'));
      }];
    v.kut.forEach(function(n){KUR[n]();});
    var d=O.el('palt',k),sl=O.el('',d),sg=O.el('',d);
    l.slice(0,7).forEach(function(z){dg(sl,z,function(){s=z;sec=-1;ciz();},z===s?'secili':'');if(O.mac.canli(z))O.el('recnok kose',sl.lastChild);});
    if(geri)dg(sg,'Geri',function(){p.remove();geri();});dg(sg,'Kapat',function(){p.remove();},'ana');
  }
  var cnl='',tk=0;function anahtar(){return Object.keys(AG.ic.siniflar()).map(function(z){var q=O.mac.canli(z);return q?q.id:'';}).join();}
  ciz();AG.dinle(ciz);AG.esitle(true);
  var zz=setInterval(function(){if(!document.body.contains(p)){clearInterval(zz);return;}if(tk++%5===0)O.mac.canliOku().then(bakc);else bakc();},1500);O.mac.canliOku().then(bakc);
  function bakc(){if(document.body.contains(p)&&!p.classList.contains('arka')&&anahtar()!==cnl)ciz();}
}

/* ---- Düzenleme ---- */
function duzenle(bitti){
  var s=AG.sinif(),v=gor(s),f=foto(),ar=foto('ark'),ac=acikMi(),UL=UNVAN.map(function(q,i){return i;}).filter(function(i){return KALKAN.indexOf(UNVAN[i])<0;}).concat(KILIT.map(function(q,i){return UNVAN.length+i;})),us=M.max(0,M.floor(UL.indexOf(v.u)/16)),sek='Renk',p=O.el('perde ek',document.getElementById('sahne')),k=O.el('sonuc pduzen',p),so=O.el('psol',k),sa=O.el('psag',k),ka=O.el('psek',sa),ic=O.el('pic',sa),d=O.el('palt2',sa),on=null;
  function dg(a,ad,fn,c){var e=O.el('dugme '+(c||''),a,ad);O.dokun(e,function(){O.ses('tik');fn();});return e;}
  function sol(){so.style.background=ar?'linear-gradient(rgba(8,14,20,.2),rgba(8,14,20,.45)),url('+ar+') 50% 50%/cover':'linear-gradient(170deg,'+RENK[v.r][0]+','+RENK[v.r][1]+')';so.innerHTML='<div class="bant"></div><div class="arma">'+arma(s,v,f)+'</div><h2>'+s+'</h2><em>'+unvan(v.u)+'</em>';}
  function kutular(sinif,l,alan,ek){ic.className='pic '+sinif;l.forEach(function(q,i){var e=O.el(v[alan]===i&&!(alan==='m'&&f)?'sec':'',ic,q);if(ek)ek(e,i);O.dokun(e,function(){O.ses('tik');v[alan]=i;if(alan==='m'||alan==='d')f='';ciz();});});}
  var SEK={
    Renk:function(){kutular('prenk',RENK.map(function(){return '';}),'r',function(e,i){e.style.background='linear-gradient(135deg,'+RENK[i][0]+','+RENK[i][1]+')';});},
    Desen:function(){kutular('pdesen',DESEN.map(function(_,i){var w={r:v.r,d:i,m:0,c:v.c,u:0};return arma(s,w,'');}),'d');},
    Resim:function(){var l=['<b>Yok</b>'],i;for(i=1;i<20+OYUN.length;i++)l.push(resim(i)?O.svg(resim(i)):null);ic.className='pic presim';l.forEach(function(q,i){if(q===null)return;var e=O.el(v.m===i&&!f?'sec':'',ic,q);O.dokun(e,function(){O.ses('tik');v.m=i;f='';ciz();});});},
    'Çerçeve':function(){kutular('pdesen',CER.map(function(c,i){var w={r:v.r,d:v.d,m:v.m,c:i,u:0};return arma(s,w,f)+'<span>'+c[0]+'</span>';}),'c');},
    Unvan:function(){
      ic.className='pic punvan';UL.slice(us*16,us*16+16).forEach(function(i){
        var q=KILIT[i-UNVAN.length],kap=q&&v.u!==i&&!ac(q),e=O.el((v.u===i?'sec ':'')+(kap?'kilitli':q?'bas_':''),ic,kap?O.svg('<path d="M28 46V32a22 22 0 0 1 44 0v14" fill="none" stroke="#8fa1b1" stroke-width="11"/><rect x="16" y="44" width="68" height="50" rx="9" fill="#8fa1b1"/>')+q[0]+'<small>'+oyun(q[1]).ad+': '+q[4]+'</small>':unvan(i));
        O.dokun(e,function(){if(kap){O.ses('kotu');return;}O.ses('tik');v.u=i;ciz();});});
      var n=M.ceil(UL.length/16),y=O.el('usayfa',ic),b1=dg(y,O.ok(270),function(){us=(us+n-1)%n;ciz();});O.el('',y,'<b>'+(us+1)+' / '+n+'</b>');dg(y,O.ok(90),function(){us=(us+1)%n;ciz();});
    },
    Vitrin:function(){
      ic.className='pic vitrin';
      function bol(b,L,l,cok){
        O.el('',ic,'<h4>'+b+'</h4>').style.display='block';var g=O.el('vgrid',ic);
        L.forEach(function(q,i){var n=l.indexOf(i),e=O.el(n<0?'':'sec',g,O.svg(IK[q[0]])+'<span>'+q[1].charAt(0).toLocaleUpperCase('tr')+q[1].slice(1)+'</span>'+(n<0?'':'<u>'+(n+1)+'</u>'));
          O.dokun(e,function(){if(n>=0?l.length<2:l.length>=cok){O.ses('kotu');return;}O.ses('tik');if(n>=0)l.splice(n,1);else l.push(i);ciz();});});
      }
      bol('Sayılar (en çok 5)',SAY,v.say,5);bol('Kutular (en çok 3)',KUTU,v.kut,3);
    },
    'Başarılar':function(){
      var q=bilgi().b[s];ic.className='pic vroz';
      ROZ.forEach(function(r,i){var n=v.giz.indexOf(i),e=O.el(n<0?'sec':'',ic,rozet(i,q.roz[i])+'<span>'+r[1]+'</span>');O.dokun(e,function(){if(n<0&&v.giz.length>=ROZ.length-1){O.ses('kotu');return;}O.ses('tik');if(n<0)v.giz.push(i);else v.giz.splice(n,1);ciz();});});
    },
    'Arka plan':function(){gorsel('ark',1120,672,'Görsel seç','Başka görsel','Arka plan bütün sınıfların tahtalarında görünür.');},
    'Fotoğraf':function(){gorsel('foto',360,360,'Fotoğraf seç','Başka fotoğraf','Fotoğraf bütün sınıfların tahtalarında görünür.');}
  };
  // İki görsel tek kayıtta gider ve 200 bin harfi geçemez: her birinin payı ayrı, sığana kadar kalite düşer
  function kucult(c,cok){var q=.85,y=c.toDataURL('image/jpeg',q),e;while(y.length>cok&&q>.4){q-=.09;y=c.toDataURL('image/jpeg',q);}
    if(y.length>cok&&c.width>300){e=document.createElement('canvas');e.width=c.width*.75;e.height=c.height*.75;e.getContext('2d').drawImage(c,0,0,e.width,e.height);return kucult(e,cok);}return y;}
  function gorsel(tip,W,H,sc,bsk,not_){
    var ark=tip==='ark',su=ark?ar:f;ic.className='pic pfoto';var al=O.el('pfal'+(ark?' genis':''),ic),b=O.el('',ic);if(on&&on.tip!==tip)on=null;
    function koy(d){if(ark)ar=d;else f=d;}
    function secici(ad){var e=O.el('dugme pfsec',b,'<span>'+ad+'</span>'),i=document.createElement('input');i.type='file';i.accept='image/*';e.appendChild(i);
      i.onchange=function(){var q=i.files&&i.files[0];if(!q)return;var r=new FileReader();r.onload=function(){var m=new Image();m.onload=function(){on={tip:tip,m:m,z:1,x:.5,y:.5};ciz();};m.onerror=function(){O.ses('kotu');al.innerHTML='<p>Bu dosya açılamadı.</p>';};m.src=r.result;};r.readAsDataURL(q);};}
    function kirp(c,w){var m=on.m,h=w*H/W,kw=M.min(m.width,m.height*W/H)/on.z,kh=kw*H/W,x=c.getContext('2d');on.x=M.max(kw/2/m.width,M.min(1-kw/2/m.width,on.x));on.y=M.max(kh/2/m.height,M.min(1-kh/2/m.height,on.y));c.width=w;c.height=h;x.fillStyle='#fff';x.fillRect(0,0,w,h);x.imageSmoothingQuality='high';x.drawImage(m,on.x*m.width-kw/2,on.y*m.height-kh/2,kw,kh,0,0,w,h);return kw;}
    if(on){
      var c=document.createElement('canvas'),y=document.createElement('canvas'),k0,sx,sy;al.appendChild(c);
      function son(){kirp(y,W);koy(kucult(y,ark?M.min(122e3,196e3-f.length):M.min(72e3,196e3-ar.length)));sol();}
      function goster(){k0=kirp(c,ark?800:640);}
      O.surukle(c,function(t,X,Y){if(t){var w=c.getBoundingClientRect().width;on.x-=(X-sx)/w*k0/on.m.width;on.y-=(Y-sy)/w*k0/on.m.height;}sx=X;sy=Y;goster();if(t===2)son();});goster();son();
      dg(b,'Yaklaş',function(){on.z=M.min(4,on.z*1.25);goster();son();});dg(b,'Uzaklaş',function(){on.z=M.max(1,on.z/1.25);goster();son();});
    }else if(su)al.innerHTML='<img src="'+su+'">';else al.innerHTML='<p>Bilgisayardan ya da USB’den<br>sınıfa uygun bir '+(ark?'görsel':'fotoğraf')+' seç.</p>';
    secici(su?bsk:sc);if(su)dg(b,'Kaldır',function(){koy('');on=null;ciz();});O.el('pnot',ic,not_);
  }
  function ciz(){ka.innerHTML='';ic.innerHTML='';Object.keys(SEK).forEach(function(a){dg(ka,a,function(){sek=a;ciz();},a===sek?'secili':'');});SEK[sek]();sol();}
  dg(d,'Vazgeç',function(){p.remove();});
  dg(d,'Kaydet',function(){
    if(f!==foto()||ar!==foto('ark')){O.yaz('profil.foto',f);O.yaz('profil.ark',ar);AG.fotoKoy();}
    AG.profilKoy(kodla(v),vkodla(v));O.ses('iyi');p.remove();if(!O.acikOyun)O.menu();if(bitti)bitti();
  },'ana');
  ciz();
}
O.profil={arma:arma,pencere:pencere,duzenle:duzenle};
})();
