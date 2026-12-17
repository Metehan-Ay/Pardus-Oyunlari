/* Kule Savunma birlikleri: sekiz dünyanın kuleleri, düşmanları ve yıldız geliştirmeleri. Yalnız veri vardır. */
(function(){
var O=window.O,DUNYA=['Çayır','Çöl','Sahil','Kış','Karanlık orman','Harabeler','Kristal mağara','Yanardağ'],K=[],D=[];
/* Kule: ad, fiyat, menzil, hasar, atış aralığı, tip (f fiziksel, b büyü), özellikler, açıklama, iki son hâl [ad, açıklama, değişenler], görünüş [tepe, renk]
   gk sk mk: son hâlde hasar, süre çarpanı ve menzil katkısı. Dünyadaki ilk üç kule baştan açıktır, sonrakiler 2, 4 ve 7. bölümde gelir. */
var AC=[0,0,0,1,3,6];
function birlik(w,l){l.forEach(function(q,i){var o={ad:q[0],f:q[1],m:q[2],g:q[3],s:q[4],tip:q[5],bil:q[7],son:q[8],gor:q[9],c:q[9][1],d:w,ac:w*15+AC[i],v:640},k;for(k in q[6])o[k]=q[6][k];K.push(o);});}
birlik(0,[
 ['Okçu',50,145,8,.55,'f',{},'Ucuz ve hızlı',[['Seri okçu','Durmadan ok yağdırır',{sk:.5,gk:.66}],['Üçlü yay','Aynı anda üç düşmana atar',{coklu:3,gk:.62}]],['yay','#3d9be0']],
 ['Mancınık',90,135,26,1.5,'f',{v:360,alan:68,yer:1},'Alana vurur, uçana yetişemez',[['Dev kaya','Tek, çok ağır ve sersemleten kaya',{alan:52,gk:1.75,sk:1.2,sers:.4}],['Taş yağmuru','Çok geniş alan',{alan:112,gk:.95}]],['sapan','#f58a3c']],
 ['Büyücü',105,130,16,.95,'b',{zincir:3},'Büyüsü 3 düşmana sıçrar',[['Fırtına ustası','8 düşmana sıçrar',{zincir:8}],['Baş büyücü','Tek hedef, çok güçlü büyü',{zincir:1,gk:2.5}]],['kure','#b48cf2']],
 ['Yel değirmeni',75,112,4.5,1.1,'b',{nova:1,yavas:1.4},'Çevresindeki herkesi yavaşlatır',[['Kasırga','Düşmanları geriye savurur',{it:36,sk:1.7}],['Poyraz','Çok daha fazla yavaşlatır',{yo:.32,yavas:2.2}]],['pervane','#e9dcc0']],
 ['Avcı',140,255,64,2.1,'f',{v:1500,delici:1},'Çok uzağa atar, zırh deler',[['Ejder avcısı','Devlere ve bosslara iki kat vurur',{dev:2}],['Keskin nişancı','Üç vuruştan biri üç kat',{krit:.34,gk:.92}]],['tufek','#e8503f']],
 ['Arı kovanı',85,132,9,.7,'b',{v:420,zehir:4},'Soktuğu düşman zamanla erir',[['Kraliçe arı','Ölenden çevresine bulaşır',{bulas:1}],['Eşek arıları','Zehri çok daha keskin',{gk:1.5}]],['kovan','#f2c23a']]]);
birlik(1,[
 ['Mızrakçı',60,140,12,.9,'f',{hat:1},'Mızrağı sıradaki herkesi deler',[['Fırtına mızrağı','İki kat hızlı fırlatır',{sk:.5,gk:.72}],['Ejder mızrağı','Uzun menzil, ağır mızrak',{mk:55,gk:1.3}]],['mizrak','#e0a03a']],
 ['Ateş küpü',95,130,17,1.5,'f',{v:360,alan:62,yer:1,yan:1},'Alana vurur ve tutuşturur',[['Rum ateşi','Yangını üç kat yakar',{yan:3,gk:.85}],['Barut fıçısı','Geniş patlama',{alan:112,gk:1.2,yan:.3}]],['sapan','#e8622c']],
 ['Güneş aynası',145,150,15,.1,'b',{isin:4},'Aynı hedefte kaldıkça güçlenir',[['Üç güneş','%75 güçle üç hedef',{hedef:3,gk:.75}],['Öğle güneşi','%150 güçle tek hedef',{gk:1.5}]],['ayna','#ffe066']],
 ['Kum girdabı',75,114,4.5,1,'b',{nova:1,yavas:1.3},'Çevresini kuma boğar, yavaşlatır',[['Kum fırtınası','Savunmayı da düşürür',{asit:1.6}],['Bataklık kumu','Neredeyse durdurur',{yo:.3,yavas:1.8}]],['girdap','#d9b26a']],
 ['Şahinci',140,250,56,1.9,'f',{v:1100,ucarx:1.8},'Uzağa uçar, havadakini parçalar',[['Çift şahin','İki ayrı hedefe dalar',{coklu:2,gk:.75}],['Avcı kartal','Yaralı düşmana iki buçuk kat',{infaz:2.5}]],['kus','#8a5a33']],
 ['Yılan oynatıcı',90,130,10,.75,'b',{v:420,zehir:4},'Yılanları ağır zehirler',[['Kobra','Çok güçlü zehir',{gk:1.5}],['Yılan sürüsü','Üç düşmanı birden ısırır',{coklu:3,gk:.66}]],['sepet','#6fbf4a']]]);
birlik(2,[
 ['Zıpkıncı',65,150,16,1,'f',{v:900,it:12},'Vurduğunu geri iter',[['Balina avcısı','Devlere ve bosslara iki kat',{dev:2,gk:1.1}],['Çifte zıpkın','İki hedefe birden',{coklu:2,gk:.82}]],['mizrak','#4aa3c8']],
 ['Gemi topu',110,150,36,2,'f',{v:420,alan:72,yer:1},'Ağır gülle, geniş patlama',[['Bordo ateşi','Üç gülle birden',{coklu:3,alan:56,gk:.5}],['Kara gülle','Sersemleten dev gülle',{gk:1.7,sk:1.25,sers:.5}]],['top','#6b7a88']],
 ['Fırtına feneri',115,130,15,.9,'b',{zincir:4},'Yıldırımı 4 düşmana sıçrar',[['Yıldırım denizi','9 düşmana sıçrar',{zincir:9,gk:.92}],['Şimşek mızrağı','İki hedefe çok sert çarpar',{zincir:2,gk:1.9}]],['bobin','#6fb8ff']],
 ['Girdap',80,112,5.5,1.25,'b',{nova:1,yavas:1,it:14},'Suyla geri çeker ve yavaşlatır',[['Gelgit','Dalga çok geriye atar',{it:46,sk:1.5}],['Derin girdap','Boğarak hasar verir',{gk:3}]],['girdap','#3d9be0']],
 ['Tüfekçi',135,232,22,1.9,'f',{v:1500,coklu:3},'Uzaktan üç düşmana ateş eder',[['Yaylım ateşi','Altı düşmana birden',{coklu:6,gk:.78}],['Altın kurşun','Tek hedef, zırh delen kurşun',{coklu:1,gk:3.2,delici:1}]],['tufek','#c9383a']],
 ['Deniz feneri',100,126,0,9,'b',{destek:[.15,.08]},'Yanındaki kuleleri güçlendirir',[['Kutup yıldızı','Komşu hasarı çok artar',{destek:[.45,.1]}],['Dönen fener','Komşular çok hızlanır',{destek:[.16,.32]}]],['fener','#ffd24a']]]);
birlik(3,[
 ['Baltacı',60,108,9,.5,'f',{v:700,birik:2},'Aynı hedefe vurdukça sertleşir',[['Çılgın baltacı','Öfkesi üç kata çıkar',{birik:3.2}],['Çift balta','İki hedefe birden',{coklu:2,gk:.85}]],['balta','#c9d2da']],
 ['Kartopu atan',95,140,13.5,1.4,'f',{v:400,alan:64,yavas:.8},'Alana vurur, uçanı da yavaşlatır',[['Çığ','Çok geniş alan',{alan:112,gk:.95}],['Buz kayası','Ağır ve sersemletir',{gk:1.65,sers:.4}]],['sapan','#bfe4f5']],
 ['Kutup ışığı',135,145,9.5,.1,'b',{isin:2.6,hedef:2},'İki hedefe ışık tutar',[['Işık perdesi','Beş hedefe birden',{hedef:5,gk:.68}],['Gece yarısı güneşi','Tek hedefte toplanır',{hedef:1,gk:1.7,isin:3.6}]],['kristal','#7fe0c0']],
 ['Ayaz kulesi',95,112,6,2.6,'b',{nova:1,don:.55},'Çevresindekileri dondurur',[['Buzul çağı','Çok daha uzun dondurur',{don:1.15}],['Kırağı','Soğuk can yakar',{gk:4}]],['buz','#8ff0ff']],
 ['Buz arbaleti',140,248,54,2.1,'f',{v:1400,kirik:1.6},'Yavaşlamış düşmana sert vurur',[['Cam kıran','Donmuşa iki kattan fazla',{kirik:2.5}],['Çelik arbalet','Zırh deler, bazen üç kat',{delici:1,krit:.25}]],['arbalet','#5b86a8']],
 ['Ocakbaşı',100,114,0,9,'f',{destek:[.07,.15]},'Isınan komşu kuleler hızlanır',[['Demirci ocağı','Komşu hasarı çok artar',{destek:[.42,.14]}],['Bayram ateşi','Komşular çok hızlanır',{destek:[.1,.38]}]],['ates','#ff8a3c']]]);
birlik(4,[
 ['Karga yuvası',60,150,5,.7,'f',{v:560,coklu:2},'Kargalar iki hedefe dalar',[['Karga bulutu','Beş hedefe birden',{coklu:5,gk:.8}],['Kuzgun kral','Tek hedef, çok sert',{coklu:1,gk:2.9}]],['kus','#4a5070']],
 ['Diken çalısı',85,126,32,2.3,'f',{tuzak:4,alan:46,yer:1},'Yola diken döşer, basan yaralanır',[['Kök ağı','İki kat diken, iki kat hızlı',{tuzak:8,sk:.5,gk:.72}],['Patlayan koza','Dikenler geniş patlar',{alan:92,gk:1.35}]],['diken','#5f8f3a']],
 ['Ruh feneri',115,140,19,.95,'b',{v:520,asit:1.2},'Vurduğunun savunması düşer',[['Ruh zinciri','Beş düşmana sıçrar',{zincir:5,gk:.8}],['Kâbus','Çok sert vurur',{gk:1.75}]],['fener','#8fe0d0']],
 ['Sarmaşık',85,112,6,3,'b',{nova:1,sers:.7},'Kökler çevredekileri yakalar',[['Taş kök','Çok uzun tutar',{sers:1.4}],['Isırgan','Yakaladığını yakar',{gk:4.5}]],['kok','#4b9a4a']],
 ['Gece avcısı',135,245,49,1.9,'f',{v:1500,infaz:1.9},'Yaralı düşmanı affetmez',[['Son nefes','Yaralıya üç kattan fazla',{infaz:3.2}],['Ay oku','Oku sıradaki herkesi deler',{hat:1,infaz:1.4}]],['yay','#b9a7f0']],
 ['Zehirli mantar',95,126,7.5,1.4,'b',{v:380,zehir:4,alan:58},'Sporları alanı zehirler',[['Spor bulutu','Çok geniş alan',{alan:104}],['Kara mantar','Çok daha güçlü zehir',{gk:1.6}]],['mantar','#c05fd0']]]);
birlik(5,[
 ['Tatar yayı',65,160,18,1.15,'f',{v:1100,delici:1},'Zırhın çoğunu deler',[['Seri yay','İki kat hızlı',{sk:.5,gk:.68}],['Zırh kıran','Vurduğunun savunması düşer',{asit:2,gk:1.15}]],['arbalet','#9a6a3a']],
 ['Taşatar',105,150,29,1.9,'f',{v:380,alan:70,yer:1,sers:.3},'Alana vurur, sersemletir',[['Deprem','Çok geniş sarsıntı',{alan:118}],['Sütun deviren','Ağır ve uzun sersemletir',{gk:1.6,sers:.8}]],['sapan','#b5a994']],
 ['Rün kulesi',110,135,31,1.5,'b',{v:620,krit:.2},'Rünler bazen üç kat patlar',[['Yıkım rünü','Çok sık üç kat patlar',{krit:.45}],['Üçlü rün','Üç hedefe birden',{coklu:3,gk:.58}]],['run','#5fd0f5']],
 ['Lanet taşı',90,118,4,1.6,'b',{nova:1,asit:2,yavas:.7},'Çevresindekilerin savunmasını kırar',[['Kadim lanet','Lanet can da yakar',{gk:4.5}],['Ağır lanet','Çok yavaşlatır',{yo:.32,yavas:1.9}]],['dikilitas','#a05fe0']],
 ['Mızrak heykeli',140,220,45,1.9,'f',{hat:1},'Dev mızrağı sırayı boydan boya deler',[['Titan','Çok ağır mızrak',{gk:1.42}],['Savaş tanrısı','Çok daha hızlı fırlatır',{sk:.62,gk:.9}]],['mizrak','#d8ccb2']],
 ['Totem',105,120,0,9,'b',{destek:[.16,.08]},'Yanındaki kuleleri güçlendirir',[['Savaş totemi','Komşu hasarı çok artar',{destek:[.46,.1]}],['Ruh totemi','Komşular çok hızlanır',{destek:[.15,.33]}]],['totem','#e8503f']]]);
birlik(6,[
 ['Kıymık atan',65,136,4.4,.6,'f',{v:700,coklu:3},'Üç düşmana kristal kıymığı',[['Cam yağmuru','Yedi düşmana birden',{coklu:7,gk:.75}],['Elmas uç','Zırh deler, sert vurur',{gk:1.35,delici:1}]],['kristal','#ff8ad0']],
 ['Dinamitçi',120,126,50,2.8,'f',{v:330,alan:80,yer:1},'Ağır ağır, ama büyük patlatır',[['Üçlü fitil','Üç dinamit birden',{coklu:3,gk:.5}],['Büyük patlama','Devasa alan',{alan:134,gk:1.15}]],['top','#c9383a']],
 ['Prizma',140,150,9.5,.1,'b',{isin:3,hedef:2},'Işını iki hedefe böler',[['Gökkuşağı','Beş hedefe birden',{hedef:5,gk:.66}],['Odak taşı','Tek hedefte toplanır',{hedef:1,gk:1.95}]],['prizma','#7fe3ff']],
 ['Mıknatıs',85,118,5,1.5,'f',{nova:1,yavas:1.1,it:10},'Metali çeker, düşmanı geri sürükler',[['Ters kutup','Çok geriye iter',{it:44,sk:1.4}],['Ezici alan','Ezerek hasar verir',{gk:3.8}]],['miknatis','#e8503f']],
 ['Yankı taşı',125,120,14,1.6,'b',{nova:1},'Sesi çevresindeki herkese çarpar',[['Çınlama','Çok daha sık çalar',{sk:.52,gk:.76}],['Kristal çığlık','Uzağa gider, sersemletir',{mk:42,sers:.25}]],['can','#b48cf2']],
 ['Altın damarı',120,90,0,9,'f',{altin:22,en:3},'Her dalga altın verir',[['Ana damar','Çok daha fazla altın',{altinx:1.45}],['Altın mıknatısı','Yakınında ölenler iki kat altın bırakır',{harac:1,mk:60}]],['ocak','#ffb41f']]]);
birlik(7,[
 ['Alev ağzı',80,102,3,.12,'f',{alev:.5},'Yakındaki herkese alev püskürtür',[['Ejder soluğu','Alevi çok uzağa gider',{mk:44}],['Mavi alev','Çok daha sıcak',{gk:1.35}]],['alev','#ff6b35']],
 ['Lav topu',110,140,24,1.7,'f',{v:380,alan:70,yer:1,yan:1},'Alana vurur ve yakar',[['Lav gölü','Yangını üç kat yakar',{yan:3,gk:.88}],['Volkan bombası','Çok geniş patlama',{alan:118,gk:1.05}]],['top','#e0481e']],
 ['Kül büyücüsü',120,130,15.5,.95,'b',{zincir:4,yan:.5},'Kıvılcımı sıçrar ve tutuşturur',[['Kül fırtınası','9 düşmana sıçrar',{zincir:9,gk:.92}],['Anka','Tek hedefi kavurur',{zincir:1,gk:2.3,yan:1.2}]],['kure','#ff9a3c']],
 ['Buhar bacası',85,112,5.5,1,'b',{nova:1,yavas:1.1},'Sıcak buhar yavaşlatır',[['Gayzer','Fışkırıp geriye atar',{it:40,sk:1.7}],['Kaynar buhar','Haşlayarak hasar verir',{gk:3}]],['baca','#e9eef2']],
 ['Obsidyen balista',150,250,57,2.1,'f',{v:1500,delici:1},'Uzun menzil, camdan keskin',[['Obsidyen yağmuru','Üç hedefe birden',{coklu:3,gk:.52}],['Dev katili','Devlere ve bosslara iki kat',{dev:1.8}]],['arbalet','#7a5f9a']],
 ['Ejder yuvası',175,165,32,1.5,'b',{v:520,alan:68,yan:.6},'Ateş topu her şeyi yakar',[['İkiz ejder','İki ateş topu birden',{coklu:2,gk:.76}],['Kadim ejder','Çok daha güçlü ateş',{gk:1.55}]],['ejder','#b8342c']]]);

/* Düşman: ad, can, hız, altın, yarıçap, dalga bütçesindeki ağırlık, özellikler, açıklama, görünüş.
   z zırh (fiziksel hasarı azaltır), bz büyü direnci. Her dünyada sıra: 0 ve 1 baştan, diğerleri 2, 3, 5 ve 7. bölümde; sonuncusu boss. */
var DA=[0,0,1,2,4,6,99],BAS=[];
function suru(w,l,ek){BAS.push(D.length);l.concat(ek||[]).forEach(function(q,i){var o={ad:q[0],p:q[1],v:q[2],o:q[3],r:q[4],e:q[5],bil:q[7],c:q[8],d:w,ac:i>6?99:DA[i],sira:i},k;for(k in q[6])o[k]=q[6][k];if(i===6)o.boss=1;D.push(o);});}
suru(0,[
 ['Goblin',26,58,6,15,1,{},'Sıradan asker.',{k:'insan',t:'#6fae3c',g:'#8a5a33',b:'#4f7f2a',bas:'kulak',el:'sopa'}],
 ['Kurt',19,98,5,13,.85,{},'Çok hızlı koşar.',{k:'hayvan',t:'#5f6b80',g:'#8592a8'}],
 ['Yarasa',25,76,7,14,1.15,{uc:1,bz:.2},'Uçar; yere vuran kuleler yetişemez.',{k:'ucan',t:'#7d5aa5',g:'#6a4a8c'}],
 ['Kalkanlı',46,46,11,17,2,{z:.62},'Kalkanı fiziksel hasarın çoğunu keser.',{k:'insan',t:'#9aa8b5',g:'#8b98a6',b:'#5b6874',bas:'migfer',el:'kilic',kal:'#c9383a'}],
 ['Şaman',60,48,15,16,2.6,{bz:.55,sifa:1},'Çevresindekileri iyileştirir, büyüye dirençlidir.',{k:'insan',t:'#e8dcc4',g:'#5a3a78',b:'#4a2f63',bas:'maske',el:'asa',ur:'#8fe05a'}],
 ['Dev',290,37,45,30,8.5,{z:.15,bz:.15,can:4},'Çok dayanıklıdır, geçerse 4 can götürür.',{k:'dev',t:'#a3764c',g:'#c79a6b',b:'#7a5230',ku:'#5b3a1e'}],
 ['Golem',1150,29,150,36,26,{z:.42,bz:.1,yumruk:145},'Yumruğu çevresindeki kuleleri sersemletir.',{k:'golem',pal:['#8c8172','#b5a994','#7fe05a']}]]);
suru(1,[
 ['Haydut',28,62,6,15,1.05,{},'Çöl yağmacısı.',{k:'insan',t:'#d8a06a',g:'#c9a14a',b:'#8a6a3a',bas:'turban',el:'kilic',ur:'#e8503f'}],
 ['Akrep',42,50,9,16,1.75,{z:.6,atil:1},'Kabuğu serttir, ara ara birden atılır.',{k:'bocek',t:'#b5652c',g:'#7a3d18',kis:1,kuy:1}],
 ['Akbaba',30,86,8,15,1.35,{uc:1},'Uçar ve hızlıdır.',{k:'kus',t:'#6b5140',g:'#4a362a',ba:'#e0a08a',ga:'#f2c94c'}],
 ['Mumya',48,40,10,16,2.1,{bz:.55,diril:.45},'Yıkılınca bir kez daha ayağa kalkar.',{k:'insan',t:'#e6dcc0',g:'#d8ccab',b:'#c9bc98',bas:'sargi',el:'yok'}],
 ['Kum solucanı',76,52,13,18,2.7,{gom:1},'Kumun altına girer, oradayken vurulamaz.',{k:'solucan',t:'#d08a5a',g:'#f0c09a'}],
 ['Kum devi',310,35,46,30,9,{z:.45,can:4},'Fiziksel hasara dayanıklıdır, geçerse 4 can götürür.',{k:'dev',t:'#d2a55e',g:'#efd08f',b:'#a87c3c',ku:'#8a3b22',ek:'boynuz'}],
 ['Firavun',950,30,160,30,26,{bz:.4,cagir:3,ilk:5},'Yol boyunca mumya çağırır.',{k:'insan',t:'#d8a06a',g:'#2f6fb5',b:'#e0b040',bas:'firavun',el:'asa',ur:'#ffd24a',s:1.9}]]);
suru(2,[
 ['Korsan',30,60,6,15,1.1,{},'Kaba ve gürültülü.',{k:'insan',t:'#e0a983',g:'#e9eef2',b:'#39424d',bas:'korsan',el:'kilic',cz:'#c9383a'}],
 ['Yengeç',46,44,10,17,1.95,{z:.66},'Kabuğu fiziksel hasarı keser.',{k:'bocek',t:'#e0532f',g:'#a8341a',kis:1}],
 ['Denizanası',33,60,9,15,1.6,{uc:1,bz:.55},'Havada süzülür, büyüye dirençlidir.',{k:'anas',t:'#e38ad8',g:'#9a5fd0'}],
 ['Balıkadam',52,60,10,16,1.9,{yenile:.09},'Vurulmadıkça yarası kapanır.',{k:'insan',t:'#4fb0a0',g:'#2f7f78',b:'#2a6b66',bas:'balik',el:'catal'}],
 ['Fıçıcı',50,56,12,17,2.2,{patla:100},'Ölünce patlar, yakındaki kuleleri sersemletir.',{k:'insan',t:'#e0a983',g:'#7a4a26',b:'#39424d',bas:'bandana',el:'fici',ur:'#c9383a'}],
 ['Dev kaplumbağa',340,27,48,31,9.5,{z:.55,can:4},'Kabuğu çok serttir, geçerse 4 can götürür.',{k:'kaplum',t:'#5fa05a',g:'#7a5a30'}],
 ['Kraken',780,28,165,36,27,{z:.3,bz:.25,yenile:.012,yumruk:165},'Kolları kuleleri sersemletir, yarasını kapatır.',{k:'kraken',t:'#8a3f9a',g:'#c27ad0'}]]);
suru(3,[
 ['Buz cücesi',34,56,7,15,1.2,{yavasz:1},'Soğuğa alışıktır; ne yavaşlar ne donar.',{k:'insan',t:'#e8c4a8',g:'#3d6fa8',b:'#2b4a70',bas:'cuce',el:'balta'}],
 ['Kutup kurdu',22,104,6,14,.95,{},'Sürüyle ve çok hızlı koşar.',{k:'hayvan',t:'#dfe9f0',g:'#ffffff',gz:'#7fd0ff'}],
 ['Kar baykuşu',30,78,8,15,1.35,{uc:1,bz:.3},'Sessizce uçar.',{k:'kus',t:'#f2f6fa',g:'#b9c8d6',ba:'#ffffff',ga:'#e8a83c'}],
 ['Kardan adam',62,42,10,18,2.5,{z:.35,bol:[7,3]},'Dağılınca üç kartopuna bölünür.',{k:'kardan',t:'#f4f9fd',g:'#c9dbe8'}],
 ['Buz büyücüsü',56,48,15,16,2.7,{bz:.6,kalver:1},'Yanındakilere buzdan kalkan verir.',{k:'insan',t:'#bfe0ee',g:'#2f5fa0',b:'#234878',bas:'kukuleta',el:'asa',ur:'#7fe3ff'}],
 ['Yeti',330,36,48,31,9.2,{ofke:1.6,can:4},'Canı azalınca öfkelenip koşar, geçerse 4 can götürür.',{k:'dev',t:'#cfe0ec',g:'#f4fafd',b:'#a8c0d2',ku:'#7f9cb5',ek:'tuy'}],
 ['Buz ejderhası',860,38,180,38,27,{uc:1,bz:.35,yumruk:175},'Uçar, soluğu kuleleri dondurur.',{k:'ejder',pal:['#3f86b8','#7fc4e8','#2a5f8a','#4a97c8','#e2f6ff']}]],[
 ['Kartopu',15,74,2,10,.6,{},'Kardan adamdan kopan parça.',{k:'top',t:'#f4f9fd',g:'#c9dbe8'}]]);
suru(4,[
 ['Örümcek',18,92,5,13,.85,{},'Küçük ve çok hızlıdır.',{k:'bocek',t:'#5a5078',g:'#332c4a',ay:8}],
 ['Hayalet',36,54,10,15,1.75,{z:.82},'Silahlar içinden geçer, büyü işler.',{k:'hayalet',t:'#d6e6f5',g:'#8fa8d0'}],
 ['Kuzgun',29,88,8,14,1.35,{uc:1},'Uçar ve hızlıdır.',{k:'kus',t:'#454b68',g:'#2b2f47',ba:'#454b68',ga:'#8a93a8',gz:'#ff5a4a'}],
 ['Cadı',50,50,12,16,2.2,{bz:.6,isinla:130},'Yaralanınca ileriye ışınlanır.',{k:'insan',t:'#9ac46a',g:'#6a4390',b:'#4a2f68',bas:'cadi',el:'supurge'}],
 ['Kurt adam',84,56,14,18,2.9,{z:.2,ofke:1.7},'Yaralanınca çılgına döner.',{k:'insan',t:'#8a705e',g:'#6f5a4b',b:'#5c493c',bas:'kurt',el:'pence',s:1.18}],
 ['Ağaç dev',350,30,48,31,9.6,{z:.3,yenile:.035,can:4},'Yarasını sarar, geçerse 4 can götürür.',{k:'dev',t:'#7d5d3e',g:'#a07c52',b:'#634a30',ku:'#4b7a3a',ek:'yaprak'}],
 ['Örümcek ana',1060,31,165,36,27,{z:.25,bz:.25,cagir:0,adet:4,ilk:4},'Yol boyunca yavrularını salar.',{k:'bocek',t:'#6a5494',g:'#3f3260',ay:8,s:2.3,is:'#e8503f'}]]);
suru(5,[
 ['İskelet',24,58,5,14,1.15,{diril:.4},'Dağılınca bir kez daha toplanır.',{k:'insan',t:'#efe8d6',g:'#d8cfb8',b:'#c9bfa6',bas:'kafatas',el:'kilic'}],
 ['Taş nöbetçi',50,40,11,17,2.15,{z:.72},'Taştandır, fiziksel hasar zor işler.',{k:'insan',t:'#a8a294',g:'#8d8778',b:'#6f6a5e',bas:'tas',el:'mizrak',kal:'#77705f'}],
 ['Gargoyle',38,66,10,16,1.8,{uc:1,z:.5},'Taş kanatlı, zırhlı uçar.',{k:'ucan',t:'#8a90a0',g:'#666c7c',by:1}],
 ['Rahip',58,48,15,16,2.6,{bz:.6,sifa:1},'Çevresindekileri iyileştirir.',{k:'insan',t:'#d8b89a',g:'#e9e2d0',b:'#b8a88a',bas:'kukuleta',el:'asa',ur:'#ffe27a',cz:'#c9a14a'}],
 ['Lanetli şövalye',74,46,14,18,2.9,{z:.45,koru:1},'Yanındakilerin aldığı hasarı azaltır.',{k:'insan',t:'#6a7088',g:'#545a72',b:'#3f4459',bas:'sovalye',el:'kilic',kal:'#7a3fa0',s:1.12}],
 ['Minotor',340,40,48,31,9.4,{z:.2,bz:.2,atil:1,can:4},'Ara ara hışımla koşar, geçerse 4 can götürür.',{k:'dev',t:'#8a5238',g:'#b5775a',b:'#6a3c28',ku:'#39424d',ek:'boga'}],
 ['Ölü kral',950,30,175,32,27,{bz:.3,kal:.2,cagir:0,adet:3,ilk:6},'Kalkanı yenilenir, iskeletleri uyandırır.',{k:'insan',t:'#e6efe0',g:'#4f4070',b:'#3a2f54',bas:'olukral',el:'asa',ur:'#7fe05a',pel:'#6a2f8a',s:1.95}]]);
suru(6,[
 ['Kristal böcek',25,70,6,14,1.15,{bz:.6},'Kabuğu büyüyü kırar.',{k:'bocek',t:'#8a6af0',g:'#5a3fc0',kri:1}],
 ['Köstebek',46,54,9,16,1.8,{gom:1},'Toprağın altına girer, oradayken vurulamaz.',{k:'kostebek',t:'#8a6f7c',g:'#e8a0a0'}],
 ['Mağara yarasası',20,98,6,13,1.05,{uc:1},'Sürüyle ve çok hızlı uçar.',{k:'ucan',t:'#8a7fe0',g:'#6458b8'}],
 ['Gölge',42,54,10,15,1.95,{z:.65,isinla:130},'Yaralanınca ileriye ışınlanır.',{k:'hayalet',t:'#6f60b0',g:'#3d3468',gz:'#ff7af0'}],
 ['Ayna muhafız',68,44,14,18,2.9,{bz:.78},'Büyünün çoğunu geri yansıtır.',{k:'insan',t:'#9fb4d8',g:'#7f98c8',b:'#5a6fa0',bas:'sovalye',el:'mizrak',kal:'#d6f2ff',s:1.1}],
 ['Kristal dev',330,33,48,31,9.6,{bz:.45,bol:[0,4],can:4},'Kırılınca kristal böceklere dağılır, geçerse 4 can götürür.',{k:'dev',t:'#7f6ad0',g:'#b5a2f5',b:'#5c4ba8',ku:'#3a2f70',ek:'kristal'}],
 ['Kristal golem',780,28,180,36,28,{z:.35,bz:.35,kal:.2,yumruk:150},'Kristal kalkanı durmadan yenilenir.',{k:'golem',pal:['#5d4a86','#8f78c0','#ff7af0']}]]);
suru(7,[
 ['İblis yavrusu',29,60,6,14,1.15,{atil:1},'Ara ara birden ileri atılır.',{k:'insan',t:'#d8452f',g:'#8a1f1c',b:'#6a1614',bas:'boynuz',el:'catal',s:.95}],
 ['Cehennem tazısı',28,92,7,14,1.2,{ofke:1.5},'Yaralanınca daha da hızlanır.',{k:'hayvan',t:'#6a3a36',g:'#9a5044',gz:'#ffb41f',alv:1}],
 ['Ateş ruhu',31,76,9,14,1.5,{uc:1,bz:.35,kos:1},'Uçar, yanındakileri hızlandırır.',{k:'ates',t:'#ff8a2a',g:'#ffd24a'}],
 ['Lav balçığı',62,42,10,19,2.5,{bz:.35,bol:[7,2]},'Ölünce ikiye bölünür.',{k:'damla',t:'#ff9a3c',g:'#8a1f10',o:'#e0481e'}],
 ['Obsidyen şövalye',66,44,14,18,2.8,{z:.74,bz:.15},'Zırhı camdan sert, fiziksel hasar zor işler.',{k:'insan',t:'#5a4f70',g:'#443b56',b:'#332c42',bas:'sovalye',el:'kilic',kal:'#e0481e',s:1.1}],
 ['Magma devi',360,32,50,31,10,{z:.35,patla:130,can:4},'Ölünce patlayıp kuleleri sersemletir, geçerse 4 can götürür.',{k:'dev',t:'#5f4440',g:'#e0622c',b:'#453029',ku:'#2a1c18',ek:'lav'}],
 ['Ateş ejderhası',800,36,200,38,28,{uc:1,z:.35,bz:.2,yumruk:175,kukre:1},'Uçar, kuleleri kavurur, çevresindekileri hızlandırır.',{k:'ejder',pal:['#b8342c','#e0574a','#7a1f24','#8f2a2c','#f2c98a']}]],[
 ['Küçük lav',20,64,3,11,.8,{},'Balçıktan kopan parça.',{k:'damla',t:'#ff9a3c',g:'#8a1f10',o:'#e0481e',s:.62}]]);
D.forEach(function(d){if(d.bol)d.bol=[BAS[d.d]+d.bol[0],d.bol[1]];if(d.cagir!==undefined)d.cagir=BAS[d.d]+d.cagir;});

/* Yıldızla alınan kalıcı geliştirmeler. Etkileri bilerek küçüktür: bölümü kule seçimi ve yerleşim kazandırır. */
var ARG=[{ad:'Çelik uçlar',bil:'Fiziksel hasar +%1,5'},{ad:'Eski tılsımlar',bil:'Büyü hasarı +%1,5'},{ad:'Gözcü kulesi',bil:'Bütün menziller +%1'},{ad:'Usta eller',bil:'Atış hızı +%1'},{ad:'Pazarlık',bil:'Yükseltmeler %1 ucuz'},{ad:'Dolu kese',bil:'Savaşa +5 altınla başlarsın'},{ad:'Kalın sur',bil:'Kale canı +1'},{ad:'Büyü kitabı',bil:'Büyüler %2 çabuk dolar'}];
O.savVeri={DUNYA:DUNYA,K:K,D:D,BAS:BAS,ARG:ARG,ARGF:[2,3,4,5,6],USTA:[2,3,5],AC:AC};
})();
