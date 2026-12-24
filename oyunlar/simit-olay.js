/* Simit Fırını'nın ziyaretçileri: kim gelir, ne der, iki seçenekten ne çıkar; konuşma penceresi ve büyük kutlamalar. */
(function(){
var E=O.simitE;
/* h: olay sırasında kullanılan yardımcılar. h.ver(dk) o kadar dakikalık üretim verir, h.al(dk) alır,
   h.et(tür,kat,sn[,yapı]) geçici etki başlatır, h.hat(ad) sahneye kalıcı bir hatıra koyar, h.nadir(p[,c]) şansa bağlı her sonuç:
   sonucu önce şans çarkı gösterir, tutmazsa c ölçüsünde büyük simit kaybı olur. Kesin ödüller 20 dakikalık üretimi aşmaz. */
// Seçenek: [simge, yazı, alt yazı, sonuç işlevi -> [cevap, yüz]]. Yüz: 1 sevinçli, 2 kızgın, 3 şaşkın
var OLAY=[
{id:'m1',kim:'mufettis',m:'Gıda denetimi! Mutfağınıza şöyle bir göz atacağım. Umarım susamlar boy sırasındadır.',
 s:[['kapi','Buyurun, her yer açık','Denetim başlasın',function(s,h){if(h.nadir(.45,.7)){h.hat('belge');h.et('u',3,300);return['Pırıl pırıl! Yerde tek susam yok. Belgeniz hazır, duvara asın.',1];}return['Tezgâhın altında bir susam buldum. Yuvarlanıyordu! Cezası da tepsi tepsi.',2];}],
    ['cay','Önce bir çay için','Çayın yanında bir tepsi simit',function(s,h){h.al(3);h.et('a',2.5,300);return['Tavşan kanı… Denetimi haftaya bırakalım. Bu arada cebimden altın sarısı bir şey düştü galiba.',1];}]]},
{id:'m2',kim:'mufettis',k:function(s){return s.hat.belge;},m:'Belgeniz hâlâ duvarda, güzel. Yalnız teraziniz bir gram şaşıyor. Bir gram, efendim!',
 s:[['merdane','Teraziyi hemen değiştirelim','Yeni terazi masraflı',function(s,h){h.al(5);h.et('d',10,120);return['İşte bu hız! Elleriniz de terazi kadar hassas artık.',1];}],
    ['simit','O bir gram bizden hediye','Ne diyeceği belli olmaz',function(s,h){if(h.nadir(.35)){h.et('u',4,240);return['Müşteri lehine hata! Sizi örnek esnaf yazıyorum, duyan gelsin.',3];}return['Rüşvet mi bu? Tepsileri topluyorum efendim. Hepsini.',2];}]]},
{id:'m3',kim:'mufettis',m:'Bacanızdan çıkan duman simit biçimindeymiş. Şikâyet yok, ihbar yok. Sadece merak ettim.',
 s:[['firin','Size bir tane üfleyelim','Baca biraz zorlanacak',function(s,h){h.et('u',4,90);return['Vay canına! Bütün mahalle göğe bakıyor. Rapora "gökyüzünde simit" yazdım.',3];}],
    ['soru','Biz de anlamadık ki','Dürüst bir cevap',function(s,h){h.ver(10);return['Dürüst esnaf! Meraklı kalabalık da kapıda birikmiş, siz onlara bakın.',1];}]]},
{id:'a1',kim:'asci',m:'Bugün mutfak bende! Nereden başlayayım: kazan mı, tezgâh mı?',
 s:[['firin','Kazanın başına geç','Kazan kaynamaya hazır',function(s,h){h.et('u',4,120);return['Kazan fokurduyor! Kimse kapağı açmasın, sihri kaçar.',1];}],
    ['el','Tezgâhta bana eşlik et','Dört el, bir hamur',function(s,h){h.et('d',12,90);return['Sen yoğur, ben savurayım! Bileklere kuvvet!',1];}]]},
{id:'a2',kim:'asci',m:'Dedemin defterini buldum. Bir sayfası pekmezden yapışmış, açsak mı açmasak mı?',
 s:[['yildiz','Sayfayı ayır','Altında ne yazdığı bilinmiyor',function(s,h){if(h.nadir(.4,.7)){if(h.tarif(.4))return['Pişirme süresini yarıya indiren bir püf noktası! Denediğin tarif hızlandı.',1];h.et('u',6,120);return['"Hamura şarkı söyle" yazıyor. Söyledim, kabardı!',3];}return['Dedem buraya bulmaca çözmüş. Bütün ekip bulmacaya daldı, tepsiler yandı.',2];}],
    ['merdane','Kalsın, ezberden yap','Eski usul, sağlam iş',function(s,h){h.et('u',2.5,180);return['Ellerim hatırlıyor zaten. Seyret!',1];}]]},
{id:'a3',kim:'asci',m:'Acı sos yarışmasına simitle katılacağım. Önce birinin tatması lazım… Bana mı bakıyorsun?',
 s:[['ates','En acısını ver','Gözün kararabilir',function(s,h){if(h.nadir(.35,.7)){h.et('d',35,60);return['Yüzün kıpkırmızı ama ellerin görünmüyor, o kadar hızlı!',3];}return['Su! Su getirin! Suyu bulamadık, simit tepsilerini devirdin.',3];}],
    ['simit','Çırak tatsın','O da meraklı zaten',function(s,h){h.et('u',4,90);return['Çıraklar ateş püskürüyor, fırına gerek kalmadı!',1];}]]},
{id:'a4',kim:'asci',m:'Pazardan dönüyorum. Un ucuz, susam bedava gibi. Arabada yer var, ne alayım?',
 s:[['degirmen','Un çuvalları','Ustalar da sevinir',function(s,h){h.et('f',.8,240);return['Çuvalları yığdım. Malzeme hazır, usta hazır, sen söyle yeter.',1];}],
    ['altin','Susam, çokça susam','Çuval biraz parlıyor',function(s,h){h.et('a',3,300);return['Bu susamların bazısı sarı sarı parlıyor. Pazarcı da şaşırdı.',3];}]]},
{id:'f1',kim:'hava',m:'Yayını bölüyorum: Fırtına geliyor! Şemsiyem bile korktu.',
 s:[['kapi','Panjurları indir','Müşteriler içeride mahsur kalır',function(s,h){h.ver(12);return['Dışarı çıkamayan herkes simit yedi. Tepsiler bomboş!',1];}],
    ['degirmen','Rüzgâra karşı pişir','Değirmenler çıldırabilir',function(s,h){if(h.nadir(.35)){h.et('u',8,100);return['Rüzgârla dönüyor, durduramıyoruz! Hiç böyle hava durumu sunmadım!',3];}return['Tente uçtu, menü uçtu, simitler de uçtu. Çırağı zor tuttuk.',2];}]]},
{id:'f2',kim:'hava',m:'Yarın parçalı susamlı, öğleden sonra yer yer peynir bekleniyor. Şaka. Hava çok güzel!',
 s:[['simit','Masaları dışarı çıkar','Kaldırım geniş, iştah açık',function(s,h){h.et('u',3,150);return['Kaldırım doldu taştı. Güneş bile sıraya girdi.',1];}],
    ['cay','Güneşe karşı bir çay','Güneş tam tepsiye vuruyor',function(s,h){h.et('a',2.5,300);return['Güneş vurunca simitler altın gibi parlıyor. Dur, bazıları gerçekten altın.',3];}]]},
{id:'u1',kim:'unlu',m:'Şşşt! Ben burada değilim, beni görmediniz. Bir simit alabilir miyim?',
 s:[['kamera','Bir fotoğraf çekilelim mi?','Hayranlar duyabilir',function(s,h){h.hat('foto');h.et('u',5,90);return['Paylaştım bile! Dışarıdaki çığlıkları duyuyor musun?',1];}],
    ['kapi','Arka kapıdan buyurun','Kimsenin haberi olmaz',function(s,h){h.ver(16);return['Ne kibar bir yer. Bahşişi tezgâha bıraktım, sayarken otur.',1];}]]},
{id:'u2',kim:'unlu',m:'Yeni klibimi burada çekmek istiyorum. Adı: "Susam Yağmuru". Hazır mısın?',
 s:[['kamera','Kamera, motor!','Çekim sürerken işler yavaşlar',function(s,h){h.et('u',.6,60);h.ver(18);return['Muhteşem oldu! Un da kar niyetine kullanıldı. Kira bedelin burada.',1];}],
    ['el','Ben de oynarım','Işıklar üstünde',function(s,h){h.et('d',15,60);return['O el hareketleri! Sahne senin, kimse durdurmasın!',3];}]]},
{id:'k1',kim:'kedi',k:function(s){return !s.hat.kedi;},m:'Miyav. (Sokaktaki kedi tezgâha çıktı. Gözü peynirli simitte.)',
 s:[['simit','Bir simit ver','Belki bir daha hiç gitmez',function(s,h){h.hat('kedi');h.al(1);h.et('a',2,360);return['Mırrr. (Kedi artık burada yaşıyor. Çayda yüzen simidi kendine yatak yaptı.)',1];}],
    ['kapi','Kapıyı göster','Kediler kapıları sever',function(s,h){h.ver(5);return['(Çıktı, pencereden geri girdi, bir müşteri getirdi, yine çıktı.)',0];}]]},
{id:'k2',kim:'kedi',k:function(s){return s.hat.kedi;},m:'Mırr… (Kedi hamurun üstünde uyuyakalmış. Hamur da sıcacık olmuş.)',
 s:[['soru','Uyandırma, çalış','Hamur kedi gibi kabarıyor',function(s,h){h.et('u',4,100);return['Mırrr! (Pati izli simitler kapış kapış gidiyor.)',1];}],
    ['el','Yavaşça kucağına al','Eller ısınsın',function(s,h){h.et('d',8,120);return['Prrr. (Elin kedi sıcaklığında. Hamur buna bayılıyor.)',1];}]]},
{id:'s1',kim:'marti',k:function(s){return !s.hat.marti;},m:'Gak! (Martı, arkasında bütün sürüyle pazarlığa gelmiş.)',
 s:[['simit','Sürüye bir tepsi at','Vapurdaki gibi',function(s,h){h.al(4);h.hat('marti');h.et('u',3,180);return['Gak gak! (Martılar siparişleri taşımaya başladı. Reis de burada kalıyor.)',1];}],
    ['el','Martıyı yakala','Bir hamlede',function(s,h){if(h.nadir(.06)){h.ver(90);return['Gak?! (Yakaladın! Kanadının altından bir avuç altın simit döküldü. Sürü saygıyla eğildi.)',3];}return['(Elinde tek bir tüy kaldı. Sürü de o sırada tepsileri boşaltmış.)',0];}]]},
{id:'s2',kim:'marti',k:function(s){return s.hat.marti;},m:'Gak, gak! (Reis denizden dönmüş. Gagasında parlak bir şey var.)',
 s:[['altin','Simitle takas et','Bir şişe, bir anahtar, belki altın',function(s,h){if(h.nadir(.35)){h.ver(40);return['Gak! (Altın simitmiş! Bütün sürüde birer tane varmış!)',1];}return['(Bir çay kaşığıymış. Simitleri de yanlarında götürdüler.)',2];}],
    ['degirmen','Sürüyü işe al','Kanat gücü',function(s,h){h.et('u',3,120);return['Gak! (Sürü iş başında. Mola yok, simit var.)',1];}]]},
{id:'t1',kim:'turist',m:'Hallo! Bu yuvarlak ekmek çok fotojenik! Otobüste kırk altı kişi daha var, hepsi aç!',
 s:[['simit','Hepsine yetecek kadar var','Büyük sipariş',function(s,h){h.ver(14);return['Wunderbar! Otobüs simit kokuyor, şoför de mutlu.',1];}],
    ['merdane','Gelin, birlikte yapalım','Kırk altı çift el',function(s,h){h.et('d',12,90);return['Benimki kare oldu ama olsun! Kırk altı kişi aynı anda yoğuruyor!',3];}]]},
{id:'t2',kim:'turist',m:'Entschuldigung, haritada burada müze yazıyor. Ama çok güzel kokuyor. Müze kokar mı?',
 s:[['yildiz','Evet, Simit Müzesi','Küçük bir şaka',function(s,h){if(h.nadir(.4,.7)){h.et('u',5,120);return['Giriş kuyruğu köprüye dayandı! Çıkışta hediyelik dükkân da var mı?',1];}return['Rehber kitapta yok bu! Kırk altı kişi parasını geri istiyor.',2];}],
    ['kapi','Müze iki sokak aşağıda','Yanına bir de simit ikram et',function(s,h){h.et('f',.8,180);return['Danke! Müzenin müdürü de beni tekrar size yolladı, toptan un getirdim.',1];}]]},
{id:'c1',kim:'mucit',m:'Makinem bitti! Ya simitleri çoğaltıyor ya da susamları sayıyor. Tam emin değilim.',
 s:[['ates','Çalıştır gitsin','Kırmızı düğmeye basılacak',function(s,h){if(h.nadir(.28)){h.et('u',10,80);return['Çoğaltıyor! ÇOĞALTIYOR! Kolu kim tutuyor, bırakmayın!',3];}return['Duman normal. Ses normal. Simitleri yutması… o pek normal değil.',2];}],
    ['para','Parçalarını satalım','Hurdacı zaten kapıda',function(s,h){h.ver(11);return['Kalbim kırıldı ama çarklar iyi para etti.',0];}]]},
{id:'c2',kim:'mucit',k:function(s){return s.ins||s.tez.length;},m:'Zaman hızlandırıcımı getirdim. Saçlarım bunun yüzünden böyle. Neye tutalım?',
 s:[['firin','Tarife tut','Işın mutfağa dönük',function(s,h){if(h.tarif(.5))return['Fırının saati ok gibi! Kokusu yarından geldi.',1];h.ver(10);return['Tezgâh boşmuş. Işını simitlere tuttum, hepsi bir anda pişti.',3];}],
    ['insaat','İnşaata tut','Işın şantiyeye dönük',function(s,h){if(h.insaat(2/3))return['İşçiler hızlı çekimde gibi! Baretler de dönüyor.',1];h.ver(10);return['İnşaat yokmuş. Işın camdan sekip müşterilere çarptı, hepsi iki kez geldi.',3];}]]},
{id:'r1',kim:'rakip',m:'Karşı kaldırıma fırın açıyorum. Benim simidim daha yuvarlak. Pergelle ölçtüm.',
 s:[['ates','O zaman yarışalım','Kazanan mahalleyi alır',function(s,h){if(h.nadir(.35)){h.et('u',6,180);return['Kuyruğun ucu benim dükkânda başlıyor, seninkinde bitiyor. Pergelimi yere attım!',2];}return['Gördün mü? Pergel yalan söylemez. Kasanı da ben taşırım.',1];}],
    ['cay','Hayırlı olsun, çay içelim','Komşu komşunun külüne muhtaç',function(s,h){h.et('f',.75,240);return['Böyle beklemiyordum… Toptancımı seninle paylaşayım bari.',3];}]]},
{id:'r2',kim:'rakip',m:'Tamam, kabul: Sırrını öğrenmeye geldim. Susamı nasıl bu kadar düzgün diziyorsun?',
 s:[['soru','Tek tek, elle','Yüzün hiç kıpırdamasın',function(s,h){h.et('d',10,100);return['TEK TEK Mİ? Eve gidip ben de deneyeceğim. Üç yıla görüşürüz.',3];}],
    ['para','Sırrı satarım','Pazarlık başlasın',function(s,h){if(h.nadir(.1)){h.ver(60);return['"Kapağı kapat, sabırla bekle." Bu kadar mı? Parayı verdim bir kere…',2];}return['Çantam açık kalmış, simitlerin içine yuvarlanmış. Sır da sende kalsın, hoşça kal!',1];}]]},
{id:'o1',kim:'ogrenci',m:'Okul kermesi için üç yüz simit lazım. Bütçemiz on dört lira ve bir silgi.',
 s:[['simit','Kermes bizden olsun','Üç yüz simit',function(s,h){h.al(5);h.et('u',3,240);return['Müdür anons etti, bütün okul geliyor! Bahçe kapısı yetmiyor!',1];}],
    ['para','Silgiyi ver, anlaşalım','Bir silgi bir silgidir',function(s,h){h.ver(4);h.et('d',8,120);return['Anlaştık! O silgi sınavda hep doğru cevapta duruyordu, uğurludur.',3];}]]},
{id:'o2',kim:'ogrenci',m:'Proje ödevim: "Bir simit kaç susam taşır?" Üç gündür sayıyorum, dört yüz ikide hapşırdım.',
 s:[['el','Birlikte sayalım','Çift göz, çift el',function(s,h){h.et('d',14,75);return['Dört yüz on yedi! Bu hızla bütün fırını sayarız!',1];}],
    ['yildiz','Yuvarla: bin de geç','Kimse kontrol etmez',function(s,h){h.et('a',3,240);return['Öğretmenim inandı! Simit altın madalya aldı. Madalya da simit biçiminde.',3];}]]},
{id:'g1',kim:'satici',m:'Uzak çarşılardan geldim. İki kesem var. Birini seç, ötekini unut.',
 s:[['kese1','Kırmızı kese','İçinden hafif bir ses geliyor',kese],['kese2','Mavi kese','Biraz ağır',kese],['kapi','İkisi de kalsın','Kervan bekler',function(s,h){return['Akıllı müşteri az bulunur. Yolum uzun, hoşça kal.',0];}]]},
{id:'g2',kim:'satici',m:'Develer yoruldu, yük ağır. Ya taşları ucuza bırakırım ya da sana bir yıldız tozu satarım.',
 s:[['degirmen','Taşları indir','Develer rahat eder',function(s,h){h.et('f',.75,180);return['Develer gülümsedi. Duvar ören de gülümser.',1];}],
    ['yildiz','Tozu göster','Yirmi dakikalık simit ister',function(s,h){if(s.yil>0&&s.para>=h.dk(20)){h.al(20);h.yildiz();return['Avucunda tut. Sıcak mı? İyi, demek ki gerçek.',1];}h.ver(8);return['Daha toz taşıyacak kadar yürümemişsin. Al, yol azığı benden.',0];}]]},
{id:'z1',kim:'astronot',k:function(s){return s.adet[11]>0||s.hed>0;},m:'Burası iniş pisti değil miydi? Neyse, indim bir kere. Yörüngede simit yok, biliyor musun?',
 s:[['uzay','Yörüngeye servis başlat','Taşıma biraz yüksekten',function(s,h){h.et('u',4,100);return['Simitler havada duruyor, masaya gerek kalmadı!',1];}],
    ['yildiz','Ay taşıyla takas','Bir simit, bir taş',function(s,h){h.al(1);if(s.yil>0){h.yildiz();return['Bu taş geceleri parlar. Ekmek dolabına koyma.',1];}h.ver(15);return['Aslında bahçeden aldım. Ama gel, bahşişi bol bırakayım.',3];}]]},
{id:'y1',kim:'teyze',m:'Evladım, benim zamanımda simit tekerlek gibiydi. Otur da anlatayım.',
 s:[['cay','Otur dinle','Biraz uzun sürebilir',function(s,h){if(h.tarif(.6))return['…işte o yüzden hamur dinlenecek, ben de. Tarifin kulağına fısıldadım, çabuk pişer.',1];h.et('u',2.5,240);return['…işte böyle. Ben anlatırken dükkân dolmuş, baksana.',1];}],
    ['merdane','Susamı bol koyayım teyzem','Cömert el',function(s,h){h.al(2);h.et('d',10,110);return['Hah, şöyle! Eline sağlık, elin dert görmesin.',1];}]]},
{id:'y2',kim:'teyze',m:'Torunuma atkı ördüm, biraz uzun oldu. Fırının etrafını üç kez dolanıyor.',
 s:[['firin','Fırına saralım','Sıcak tutar',function(s,h){h.et('u',3.5,130);return['Aa, fırın hasta olmaz artık. Baksana nasıl pişiriyor!',1];}],
    ['altin','Vitrine asalım','Rengi de pek güzel',function(s,h){h.et('a',2.5,300);return['Simli iple ördüm. Simitler de ona özenip parlamaya başladı.',3];}]]},
{id:'s3',kim:'marti',m:'Gak. (Martı bacaya kondu, gagasında bir anahtar. Aşağıda kilitli, tozlu bir sandık var.)',
 s:[['el','Anahtarı kap','Çok yaklaşman gerek',function(s,h){if(h.nadir(.1)){h.ver(45);h.et('a',3,300);return['Klik! (Sandık açıldı. Yıllar önce saklanan altın simitler hâlâ sıcak.)',3];}return['(Martı anahtarı denize bıraktı, sen bakarken sürü tezgâha indi.)',0];}],
    ['merdane','Sandığı merdaneyle aç','Gürültü çıkabilir',function(s,h){if(h.nadir(.35)){h.ver(40);return['(Kapak fırladı. İçi eski simit bonosu dolu, hepsi geçerliymiş.)',1];}return['(Sandık açılmadı, merdane sekti, tepsiler devrildi. Martı alkışladı.)',2];}]]},
{id:'k3',kim:'kedi',k:function(s){return s.hat.kedi;},m:'Miyav! (Kedi bir yumak bulmuş. İp, fırının arkasındaki karanlığa doğru gidiyor.)',
 s:[['soru','İpi takip et','Karanlık biraz derin',function(s,h){if(h.nadir(.06)){h.et('u',12,180);return['(İpin ucunda unutulmuş ikinci bir fırın varmış. Hâlâ yanıyor!)',3];}return['(İp tepsilere dolanmış. Çektin, hepsi yere indi. Kedi seyretti.)',0];}],
    ['el','Yumağı sar','Sakin bir iş',function(s,h){h.et('d',7,150);return['Mırr. (Sardıkça ellerin açıldı.)',1];}]]},
{id:'g3',kim:'satici',m:'Üç bardak, bir susam. Gözünü ayırma. Hazır mısın? Ben hiç hazır olmadım ama hep başladım.',
 s:[['cay','Soldaki bardak','İçinden bir tıkırtı geldi sanki',bardak],['cay','Sağdaki bardak','Biraz fazla parlıyor',bardak],['kapi','Ben oynamam','Tezgâh boş kalmasın',function(s,h){return['Seyretmesi de güzeldir. Bir dahaki sefere.',0];}]]},
{id:'t3',kim:'turist',m:'Bu eski haritayı bavulumda buldum. Çarpı işareti tam sizin dükkânın altında. Wirklich!',
 s:[['merdane','Yeri kaz','Zemin yeni cilalandı',function(s,h){if(h.nadir(.06)){h.ver(75);return['Küp! Küp dolusu! Wunderbar! Ben yalnızca bir fotoğraf istiyorum.',3];}return['Su borusu çıktı. Bütün simitler yüzüyor, ja?',0];}],
    ['para','Haritayı satın al','Duvara da yakışır',function(s,h){if(h.nadir(.3)){h.et('u',6,180);return['Herkes haritayı görmeye geliyor. Ben de bir daha geldim!',1];}return['Haritanın arkası otobüs bileti çıktı. Otobüs de kalktı, para bende kaldı.',3];}]]},
{id:'c3',kim:'mucit',m:'Bu kutunun içinde ne olduğunu ben de bilmiyorum. Ben yaptım ama öğleden önceydi.',
 s:[['soru','Kutuyu aç','Hafifçe titriyor',function(s,h){if(h.nadir(.05)){h.et('u',20,120);return['Küçük bir güneş! Bunu mu kaybetmiştim? Fırına koy, çabuk!',3];}return['Küçük bir hortum! Ne varsa içine çekti, kapağı da kapandı.',2];}],
    ['kapi','Kutuyu dışarıda aç','Her ihtimale karşı',function(s,h){h.ver(9);return['Havai fişekmiş! Gösteriye gelen simit alıp gitti.',1];}]]},
{id:'r3',kim:'rakip',m:'Yazı tura atalım. Kazanan, bugün ötekinin kuyruğunu alır. Korktun mu?',
 s:[['para','Yazı','Para havada',yazitura],['altin','Tura','Para havada',yazitura],['kapi','Bahis yok','İş başına dön',function(s,h){return['Tahmin etmiştim. Para da cebime geri döndü.',0];}]]},
{id:'f3',kim:'hava',m:'Tarihî an: Gökyüzünde bir hortum var ama yuvarlak. Tam simit biçiminde. Canlı yayındayız!',
 s:[['kamera','Yaklaşıp çek','Şapkaları tutun',function(s,h){if(h.nadir(.1)){h.ver(45);h.et('a',4,240);return['Hortum altın simit savuruyor! Bunu söylerken ben bile inanmıyorum!',3];}return['Hortum tezgâhın üstünden geçti. Simitler şu an yayın alanımızın dışında.',2];}],
    ['kapi','İçeriden izleyelim','Sıcak ve güvenli',function(s,h){h.ver(12);return['Bütün sokak sizin camın önünde toplandı. Reyting harika, tepsiler boş!',1];}]]},
{id:'y3',kim:'teyze',m:'Evladım, piyango biletimi buldum ama gözlüğümü bulamadım. Şuna bir bakıver.',
 s:[['soru','Numarayı oku','Yazı çok küçük',function(s,h){if(h.nadir(.02)){h.ver(180);return['Çıkmış mı? Çıkmış! Yarısı senin evladım, gözün hakkı.',3];}return['Amorti bile yokmuş. Bileti de senin hesaba yazdırmıştım evladım.',0];}],
    ['cay','Önce çayını iç teyzem','Aceleye gelmez',function(s,h){h.et('u',2.5,200);return['Ah, ne iyi geldi. Bütün günümü burada geçireyim, arkadaşlarımı da çağırdım.',1];}]]},
{id:'i1',kim:'itfaiye',m:'Yangın ihbarı aldık! Duman bu bacadan çıkıyor. Dur… bu duman mis gibi kokuyor.',
 s:[['simit','Ekibe bir tepsi simit','Hortum kenarda dursun',function(s,h){h.al(2);h.et('u',3,200);return['Yanlış alarm ama doğru adres! Siren çala çala reklamınızı yapıyoruz.',1];}],
    ['ates','Fırını kontrol edin','Ateş biraz harlı',function(s,h){if(h.nadir(.4,.7)){h.et('d',18,120);return['Ateşin ayarını yaptım. Şimdi hamur ele yapışmıyor, uçuyor!',1];}return['Tedbiren biraz su sıktık. Biraz fazla sıktık. Simitler çorba oldu.',3];}]]},
{id:'i2',kim:'itfaiye',m:'Bizim merdiven kırk metre. Tabelanızı çatıya assak bütün şehir görür. Ne dersin?',
 s:[['merdane','Asalım gitsin','Yüksek ama sağlam',function(s,h){h.et('u',2.5,300);return['Asıldı! Üç mahalle öteden el sallıyorlar.',1];}],
    ['altin','Çatıda ne var, bir bakın','Uzun zamandır çıkan olmadı',function(s,h){if(h.nadir(.3)){h.ver(40);return['Oluğa altın simit dolmuş! Bir dokundum, hepsi aşağı!',3];}return['Üç top, bir uçurtma. İnerken merdiven vitrine girdi, kusura bakma.',3];}]]},
{id:'i3',kim:'itfaiye',m:'Kediyi ağaçtan indirdik, bu kez biz mahsur kaldık. Şurada biraz nefeslenebilir miyiz?',
 s:[['cay','Çaylar benden','On iki bardak',function(s,h){h.al(1);h.insaat(.75)||h.ver(10);return['Eline sağlık! Karşılığında biraz el attık, merdiven de bizden.',1];}],
    ['el','Hortumla susam yıkayalım','Tazyik biraz yüksek',function(s,h){h.et('a',3,240);return['Susamlar pırıl pırıl. Bazıları fazla pırıl pırıl, altın gibi.',3];}]]},
{id:'p1',kim:'postaci',m:'İki mektubunuz var. Biri kokulu, öteki biraz kıpırdıyor. Hangisini önce açayım?',
 s:[['kapi','Kokulu olanı','Zarfta un izi var',function(s,h){if(h.tarif(.6))return['Eski bir ustadan mektup: "Ateşi kıs, sabrı aç." Denediğin tarif hızlandı.',1];h.et('u',3,180);return['Uzak bir köyden toplu sipariş! Pul yerine susam yapıştırmışlar.',1];}],
    ['soru','Kıpırdayanı','Umarım iyi bir şeydir',function(s,h){if(h.nadir(.35,.7)){h.et('d',26,90);return['Zıplayan bir yay çıktı! Elini kaptırdın ama ritmi tutturdun.',3];}return['İçinde yüz kurbağa vardı. Hepsi aç gelmiş.',3];}]]},
{id:'p2',kim:'postaci',m:'Bu paket üç aydır bende, adres silinmiş. Üstünde yalnızca "Yuvarlak olana" yazıyor.',
 s:[['yildiz','Bizimdir o','Simit de yuvarlak',function(s,h){if(h.nadir(.4)){h.ver(34);return['Açın bakalım… Bir tepsi altın yaldızlı simit parası! Tam adresiymiş.',1];}return['Top çıktı. Sekti, sekti, tezgâhı boydan boya geçti.',2];}],
    ['kapi','Sahibini birlikte arayalım','Uzun bir yürüyüş',function(s,h){h.et('f',.75,240);return['Sahibi un toptancısıymış! Size özel fiyat veriyor.',1];}]]},
{id:'l1',kim:'muzik',m:'Hamurun sesi fa diyez, fırınınki si bemol. Bir araya gelince beste oluyor, duyuyor musun?',
 s:[['el','Tempoyu ben tutayım','Merdaneyle ritim',function(s,h){h.et('d',16,90);return['Bravo! Eller kendiliğinden gidiyor, orkestra peşinden yetişemiyor.',1];}],
    ['yildiz','Kapının önünde çal','Sokak dinlesin',function(s,h){h.et('u',3,220);return['Kalabalık şarkı bitmesin diye simit almaya devam ediyor.',1];}]]},
{id:'l2',kim:'muzik',m:'Kemanımın bir teli koptu. Konser on dakika sonra. Bana uzun, ince, dayanıklı bir şey lazım.',
 s:[['simit','Hamurdan tel çekelim','Delice ama olabilir',function(s,h){if(h.nadir(.35)){h.et('u',8,110);return['Çıtır bir ses! Dinleyen acıkıyor. Salon boşaldı, dükkân doldu!',3];}return['İlk notada yendi. Orkestra tadını beğendi, kalan tepsileri de aldı.',0];}],
    ['para','Yenisini alalım','Sanata destek',function(s,h){h.al(4);h.et('a',3,300);return['Çok naziksin. Konserden sonra çiçek yerine altın simit attılar, sana getirdim.',1];}]]},
{id:'d1',kim:'kaptan',m:'Rotayı simit kokusuna göre çizdim, pusulayı denize attım. Gemide yetmiş aç denizci var.',
 s:[['simit','Gemiyi doldur','Ambar geniş',function(s,h){h.ver(15);return['Yetmiş denizci, yüz kırk el, sıfır kırıntı. Helal olsun!',1];}],
    ['degirmen','Rüzgârını bize ödünç ver','Yelkenler büyük',function(s,h){h.et('u',4,110);return['Poyrazı bağladım, buyur kullan. Akşama geri alırım.',1];}]]},
{id:'d2',kim:'kaptan',m:'Fırtınada bir sandık yakaladık. Kilidi paslı, içi ağır. Yarı yarıya bölüşelim mi?',
 s:[['merdane','Merdaneyle kır','Bir, iki, üç',function(s,h){if(h.nadir(.09)){h.ver(60);return['Hazine! Deniz kızlarının simit parası. Yarısı senin, söz sözdür.',3];}return['Bir sandık dolusu ıslak çorap. Taşırken gemi de yan yattı, simitler denizde.',2];}],
    ['cay','Pası sirkeyle çöz','Sabır işi',function(s,h){h.ver(14);return['Kilit bozulmadan açıldı. Kilidin kendisi içindekinden kıymetliymiş!',1];}]]},
{id:'d3',kim:'kaptan',m:'Denizde yeni bir ada gördük, haritada yok. Tam ortası delik. Adını sen koyacaksın.',
 s:[['yildiz','Simit Adası','Akla ilk gelen',function(s,h){h.et('u',4,130);return['Haritaya yazıldı! Turist gemileri rotayı buraya kırdı.',1];}],
    ['soru','Susam Adası','Biraz daha gizemli',function(s,h){h.et('a',2.5,320);return['Adanın kumu susammış meğer. Bir avuç getirdim, arası parlıyor.',3];}]]},
{id:'w1',kim:'sihirbaz',m:'Bakın elimde hiçbir şey yok. Şimdi var. Şimdi yine yok. Peki simidiniz nerede?',
 s:[['kapi','Şapkanın içinde','Tavşan ağzını siliyor',function(s,h){if(h.nadir(.35)){h.et('u',9,90);return['Doğru! Şapkadan simit fışkırıyor, durduramıyorum!',3];}return['Tavşan yemiş. Hepsini. Tavşanı da ben kaybettim.',0];}],
    ['el','Kulağımın arkasında','Klasik numara',function(s,h){h.ver(11);return['Bak sen! Bir de altın para varmış, o da senin olsun.',1];}]]},
{id:'w2',kim:'sihirbaz',m:'Bir dükkânı ikiye kesip birleştireceğim. Kimse zarar görmeyecek. Büyük ihtimalle.',
 s:[['yildiz','Kes bakalım','Seyirciler nefesini tuttu',function(s,h){if(h.nadir(.4)){h.et('u',7,130);return['İkisi de çalışıyor! Bir dakika, hangisi asıl dükkândı?',3];}return['Kestim… Birleştirme sayfası kitaptan kopmuş. Kasa öteki yarıda kaldı.',3];}],
    ['para','Fiyatları kesin','Daha güvenli bir numara',function(s,h){h.et('f',.75,220);return['Abrakadabra! Etiketler küçüldü, ustalar şaşkın.',1];}]]},
{id:'w3',kim:'sihirbaz',m:'Üç dakikalığına zamanı durdurabilirim ama sonra biraz hızlı akar. Deneyelim mi?',
 s:[['soru','Durdur','Saatler huzursuz',function(s,h){if(h.insaat(.6)||h.tarif(.6))return['Biz durduk ama ustalar durmadı! Bir baktım iş yarılanmış.',1];h.ver(14);return['Herkes dondu, simitler pişmeye devam etti. En güzel numaram!',1];}],
    ['ates','Zamanı değil ateşi büyüle','Alevler mora döndü',function(s,h){h.et('d',12,140);return['Mor alev yakmaz, gıdıklar. Hamurlar kıkırdıyor!',3];}]]},
{id:'b1',kim:'robot',k:function(s){return s.adet[6]>0;},m:'Bip. Görev: Mutluluğu ölç. Ölçüm aracı: Simit. Sonuç: Hesaplanamadı. Tekrar deneniyor.',
 s:[['simit','Bir tane daha ver','Araştırma için',function(s,h){h.al(1);h.et('u',4,100);return['Bop! Mutluluk bulundu. Fabrikadaki kardeşlerime haber verdim, coştular.',1];}],
    ['insaat','Fişini kontrol et','Bir vidası gevşek',function(s,h){if(h.nadir(.4,.7)){h.et('u',5,180);return['Vida sıkıldı. Hız ayarı "makul" yerine "simit" konumuna alındı.',3];}return['Kapandım. Açıldım. Adımı unuttum. Simitleri de sildim. Geri dönüşüm kutusu boş.',0];}]]},
{id:'b2',kim:'robot',k:function(s){return s.adet[6]>0;},m:'Uyarı: Aşk tespit edildi. Hedef: Hamur yoğurma makinesi. Yardım isteniyor. Bip.',
 s:[['yildiz','Çiçek götür','Vidalı bir demet',function(s,h){h.et('u',3,240);return['Makine de beni seviyormuş! İkimiz de iki kat hızlı dönüyoruz.',1];}],
    ['cay','Kalp biçiminde simit','İnce işçilik',function(s,h){h.et('d',15,80);return['Duygu işlemcim ısındı. Bana öğrettiğin bu hareketi kaydediyorum.',1];}]]},
{id:'x1',kim:'uzayli',k:function(s){return s.adet[11]>0;},m:'Zübü! Sizin gezegende en akıllı canlı hangisi? Şu yuvarlak, susamlı olan mı?',
 s:[['simit','Evet, önderimiz odur','Saygıyla eğil',function(s,h){h.et('u',5,110);return['Zübü zübü! Önderinizi selamlamak için bütün filo iniyor, sıra olun!',1];}],
    ['el','Hayır, biziz','Biraz tereddütle',function(s,h){h.ver(15);return['Hahaha! Çok komik bir gezegen. Al, gülme parası.',3];}]]},
{id:'x2',kim:'uzayli',k:function(s){return s.adet[11]>0;},m:'Zübü zübü. Gemimin tekerleği patladı. Sizde tam bu ölçüde, ortası delik bir şey var galiba.',
 s:[['simit','Dört tane tak','Yedek de ver',function(s,h){if(h.nadir(.3)){h.ver(40);return['Uçuyor! Kalkarken geminin altından altın simit döküldü, sizde kalsın!',1];}return['Patladı! Dördü de. Yedekleri de. Bütün tepsileri denedik zübü.',2];}],
    ['insaat','Ustalar baksın','Uzay garantisi yok',function(s,h){if(h.insaat(.5))return['Ustalarınıza ışın aleti hediye ettim. İnşaatınız yarı süreye indi!',3];h.et('f',.75,240);return['Ustalarınız çok iyi. Ben de onlara uzay çivisi verdim, işler ucuzladı.',1];}]]},
{id:'x3',kim:'uzayli',k:function(s){return s.adet[11]>0;},m:'Sizden bir şey öğrendim: Çay! Bizde sıvılar içilmez, onlarla sohbet edilir. Seninki ne diyor?',
 s:[['cay','"Demlendim" diyor','Kulağını yaklaştır',function(s,h){h.et('u',3,260);return['Benimki de "Bir bardak daha" dedi! Anlaşıyoruz. Bütün gezegen dinlemeye geliyor.',1];}],
    ['yildiz','Bir şey demiyor','Çay utangaç',function(s,h){h.yildiz();return['Demek ki sır saklıyor. Bardağın dibinde küçük bir yıldız bıraktı, sana.',3];}]]}
];
// Bardak oyunu ve yazı tura: ikisinde de seçimin kendisi sonucu değiştirmez
function bardak(s,h){if(h.nadir(.3)){h.ver(38);return['Susam burada! Gözün keskinmiş. Ödülü hak ettin.',3];}return['Boş. Susam benim yenimdeymiş. Simitlerin de öyle.',0];}
function yazitura(s,h){if(h.nadir(.4)){h.et('u',6,200);return['Para da senden yana! Al kuyruğu, ama son simidi bana ayır.',2];}return['Ben kazandım! Kuyruk da benim, tepsiler de. İyi oyundu.',1];}
function kese(s,h){
  if(!h.nadir(.4))return['Kesenin dibi delikmiş. Simitlerini koyduğun gibi yola dökülmüş, geri dönüp toplayamam.',0];
  var r=O.rast(4);if(r===0){h.ver(38);return['Ağzına kadar dolu. Çarşıdakiler görmesin.',1];}
  if(r===1){h.et('d',28,70);return['Bir çift eldiven! Giyen duramaz, yoğurur da yoğurur.',1];}
  if(r===2){h.et('u',7,100);return['Eski bir ıslık. Üfle bakalım… Bütün fırın koşmaya başladı!',3];}
  h.et('a',5,300);return['Bir avuç altın susam. Ek bakalım, neler çıkacak.',3];}
var AD={k:'Taze koku',h:'Yeni nesil hevesi',c:'Sabah çayı',t:'Açılış töreni',n:'Nöbet değişimi',u:'Üretim',d:'Tıklama bonusu',a:'Altın simit'};
function sayi(c){return (Math.round(c*10)/10+'').replace('.',',');}
// Etkinin ekranda görünen kısa adı
O.simitEtkiAd=function(e){return e.k==='b'?'Yetişme Bonusu ×'+e.c:e.k==='f'?'Yapılar %'+Math.round((1-e.c)*100)+' ucuz':(e.k==='y'?E.YAPI[e.i]:AD[e.k])+(e.c<1?' yavaş':' ×'+sayi(e.c));};

/* Seçenek simgeleri, 64×64 */
function cz(x,n,f,w){x.beginPath();n.forEach(function(p,i){x[i?'lineTo':'moveTo'](p[0],p[1]);});if(f){x.closePath();x.fillStyle=f;x.fill();}x.lineWidth=w||2.6;x.stroke();}
function kr(x,X,Y,w,h,r,f){O.kutu(x,X,Y,w,h,r);x.fillStyle=f;x.fill();x.stroke();}
function cm(x,X,Y,r,f){x.beginPath();x.arc(X,Y,r,0,7);x.fillStyle=f;x.fill();x.stroke();}
function keseCiz(c){return function(x){x.beginPath();x.moveTo(-11,-10);x.quadraticCurveTo(-30,24,0,26);x.quadraticCurveTo(30,24,11,-10);x.closePath();x.fillStyle=c;x.fill();x.stroke();cz(x,[[-9,-12],[-14,-25],[14,-25],[9,-12]],c);x.strokeStyle='#ffd24a';x.lineWidth=5;x.beginPath();x.moveTo(-12,-11);x.lineTo(12,-11);x.stroke();};}
// Çizgi ayarı her simgede başta yapılır
var SIMGE={
  simit:function(x){O.simitBuyuk(x,27);},altin:function(x){O.simitBuyuk(x,27,true);},el:function(x){O.simitYapi(x,0);},firin:function(x){O.simitYapi(x,3);},degirmen:function(x){O.simitYapi(x,4);},uzay:function(x){O.simitYapi(x,11);},
  cay:function(x){O.simitYuk(x,{y:-2,e:-1});},merdane:function(x){x.lineWidth=2.2;x.save();x.rotate(-.75);kr(x,-18,-8,36,16,5,'#d9a05a');kr(x,-29,-3.5,11,7,3,'#7a4a26');kr(x,18,-3.5,11,7,3,'#7a4a26');x.fillStyle='rgba(255,255,255,.4)';x.fillRect(-14,-5,28,3);x.restore();},
  kapi:function(x){kr(x,-18,-27,36,54,3,'#7a4a26');kr(x,-13,-22,26,49,2,'#ffe9a8');cz(x,[[-13,-22],[6,-15],[6,29],[-13,27]],'#b8703a');cm(x,1,6,2.2,'#ffd24a');},
  kamera:function(x){kr(x,-12,-22,18,10,3,'#39424d');kr(x,-27,-15,54,37,6,'#4a5663');cm(x,0,4,13,'#8fc4de');cm(x,0,4,6.5,'#1c2630');x.fillStyle='#fff';x.beginPath();x.arc(-4,0,3,0,7);x.fill();kr(x,15,-10,7,5,1,'#e8503f');},
  ates:function(x){x.beginPath();x.moveTo(0,-30);x.bezierCurveTo(6,-14,24,-6,22,10);x.bezierCurveTo(20,32,-20,32,-22,10);x.bezierCurveTo(-22,0,-14,-4,-12,-14);x.bezierCurveTo(-6,-10,-6,-6,-5,-3);x.bezierCurveTo(4,-10,2,-22,0,-30);x.fillStyle='#f2542a';x.fill();x.stroke();x.beginPath();x.moveTo(1,-4);x.bezierCurveTo(5,4,13,8,11,16);x.bezierCurveTo(8,28,-10,27,-11,15);x.bezierCurveTo(-10,8,-2,6,1,-4);x.fillStyle='#ffd24a';x.fill();},
  yildiz:function(x){var n=[];for(var i=0;i<10;i++){var r=i%2?12:28,A=i*.6283-1.5708;n.push([Math.cos(A)*r,Math.sin(A)*r+2]);}cz(x,n,'#ffd24a');x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.ellipse(-6,-6,5,3,-.7,0,7);x.fill();},
  para:function(x){[14,6,-2].forEach(function(Y){x.beginPath();x.ellipse(-4,Y+4,20,8,0,0,7);x.fillStyle='#d99a1c';x.fill();x.stroke();x.beginPath();x.ellipse(-4,Y,20,8,0,0,7);x.fillStyle='#ffd24a';x.fill();x.stroke();});cm(x,15,-15,11,'#ffd24a');cm(x,15,-15,6,'#f0b429');},
  soru:function(x){cm(x,0,0,27,'#3d9be0');x.fillStyle='#fff';x.font='900 40px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('?',0,2);},
  insaat:function(x){x.beginPath();x.arc(0,8,24,3.14,0);x.closePath();x.fillStyle='#ffc83a';x.fill();x.stroke();kr(x,-30,7,60,9,4,'#f0a81f');kr(x,-6,-19,12,26,3,'#ffe08a');},
  kese1:keseCiz('#d8342c'),kese2:keseCiz('#2f78c4')};

for(var sk in SIMGE)(function(f){SIMGE[sk]=function(x){x.lineJoin=x.lineCap='round';x.lineWidth=2.6;x.strokeStyle='#2b1a10';f(x);};})(SIMGE[sk]);

/* Konuşma: solda kişi, sağda üstte yazı kutusu, altında iki uzun seçenek çubuğu */
O.simitKonus=function(a,s,o,h,resim,bitti){
  var kisi=O.simitKisi.K[o.kim],p=O.el('olay',document.getElementById('sahne')),hazir=false,kapandi=false,tz=0;
  p.style.setProperty('--ol',kisi.renk);
  O.el('ol-isin',p);var k=O.el('ol-kim y0',p,O.simitKisi.svg(o.kim)),sg=O.el('ol-sag',p),kt=O.el('ol-kutu',sg,'<b>'+kisi.ad+'</b>'),mt=O.el('ol-m',kt),ek=O.el('ol-ek',kt),alt=O.el('ol-alt'+(o.s.length>2?' uc':''),sg);
  // Metin yazılır gibi açılır, kutuya dokununca tamamı görünür
  function soyle(m){clearInterval(tz);var n=0;mt.innerHTML='<span></span><u></u>';var g=mt.firstChild,b=mt.lastChild;b.textContent=m;function koy(){g.textContent=m.slice(0,n);b.textContent=m.slice(n);}
    tz=setInterval(function(){n+=2;koy();if(n%6===0)O.nota(240+O.rast(60),.03);if(n>=m.length||!document.body.contains(p))clearInterval(tz);},30);mt.hepsi=function(){clearInterval(tz);n=m.length;koy();};}
  O.dokun(kt,function(){mt.hepsi();});
  function cubuk(im,b,c,fn){var e=O.el('ol-cb',alt);if(im)O.el('ol-im',e).appendChild(resim(SIMGE[im],5.4));O.el('ol-y',e,'<b>'+b+'</b>'+(c?'<small>'+c+'</small>':''));O.dokun(e,function(){if(hazir)fn(e);});return e;}
  function kapat(){if(kapandi)return;kapandi=true;clearInterval(tz);p.classList.add('git');setTimeout(function(){p.remove();},320);bitti();}
  soyle(o.m);setTimeout(function(){hazir=true;},650);
  o.s.forEach(function(q){cubuk(q[0],q[1],q[2],function(e){
    hazir=false;O.ses('tik');a.halka(e.firstChild,'#ffd24a',1.6);e.classList.add('sec');
    setTimeout(function(){
      if(kapandi)return;h.l=[];h.n=null;var c=q[3](s,h),iyi=c[1]!==2,nd=h.n;s.olay.n++;s.olay.son=[o.id].concat(s.olay.son).slice(0,9);
      if(nd){if(!nd.t)h.l.unshift(['Şans tutmadı',2]);h.oldu();alt.innerHTML='';alt.className='ol-alt';nd.k=nd.t?'':(h.l.filter(function(m){return m[1]===0;})[0]||[''])[0];nd.m=h.l.filter(function(m){return m[1]===1;}).map(function(m){var q=m[0].split(', ');return m[0][0]==='+'?m[0].slice(1)+' kazandın':q.length>1?q[1]+' boyunca '+q[0]:m[0];}).join(', ');O.simitCark(a,p,nd,function(){if(!kapandi)goster();});}else goster();
      function goster(){
      k.className='ol-kim y'+c[1]+' ol-tepki';soyle(c[0]);alt.innerHTML='';
      if(!h.l.length)h.l.push(['Bu kez bir şey çıkmadı',2]);
      ek.innerHTML=h.l.map(function(m){return '<i class="'+['kotu','iyi','bos'][+m[1]]+'">'+m[0]+'</i>';}).join('');
      if(!nd)O.ses(iyi?'iyi':'kotu');if(h.l.length&&h.l[0][1]!==2)a.patla(ek,h.l[0][1]?'#ffd24a':'#e8503f',26);
      cubuk(null,'Devam','',kapat).classList.add('tek');setTimeout(function(){hazir=true;},500);if(!nd)h.oldu();}
    },260);});});
  return kapat;
};
// Sıradaki ziyaretçi: koşulu tutan ve son gelenlerden olmayan
O.simitOlaySec=function(s){var l=OLAY.filter(function(o){return(!o.k||o.k(s))&&s.olay.son.indexOf(o.id)<0;}),sk=OLAY.filter(function(o){return o.id===s.olay.son[0];})[0],m=l.filter(function(o){return !sk||o.kim!==sk.kim;});return O.sec(m.length?m:l);};
O.simitOlaylar=OLAY;O.simitSimge=SIMGE;

/* Şans çarkı: düşük şanslı ödüllerde sonucu gösterir. İhtimal gizlidir: altın dilim her ödülde aynı genişliktedir.
   n: {t: tuttu mu, m: kazanılan ödülün yazısı}. Tutunca çark parlar ve büyük kutlama gelir, tutmayınca renk söner ve damga vurulur. */
O.simitCark=function(a,p,n,bitti){
  var c=O.el('',p,'').appendChild(document.createElement('canvas')),k=c.parentNode,B=p.getBoundingClientRect(),ol=O.oran(B.width),W=c.width=Math.round(B.width*ol),H=c.height=Math.round(B.height*ol),x=c.getContext('2d'),R=H*.33,CX=W*.67,CY=H*.5,D=Math.PI*2,w=D*.07,SURE=3.1,t=0,son=0,ses=-1,vur=0,pr=[],YZ='Ubuntu,"DejaVu Sans",sans-serif',N=24;
  k.className='ol-cark';
  // Altın dilim çarkın 0 açısında durur; ibrenin düşeceği yer tuttuysa dilimin içi, tutmadıysa dışıdır
  var yer=n.t?w*(.15+Math.random()*.7):w+(D-w)*(.012+Math.random()*.976),sonA=-Math.PI/2-yer-D*5;
  function kat(fn){var q=document.createElement('canvas');q.width=q.height=Math.ceil(R*2.4);var y=q.getContext('2d');y.translate(R*1.2,R*1.2);fn(y);return q;}
  function dilim(y,r,b,s,f){y.beginPath();y.moveTo(0,0);y.arc(0,0,r,b,s);y.closePath();y.fillStyle=f;y.fill();}
  function carkCiz(sonuk){return kat(function(y){
    var g,i;for(i=0;i<N;i++){g=y.createRadialGradient(0,0,R*.1,0,0,R);g.addColorStop(0,sonuk?'#3a3733':i%2?'#7a2f1c':'#5b2114');g.addColorStop(1,sonuk?(i%2?'#4d4944':'#403c38'):i%2?'#a8462a':'#84331e');dilim(y,R,i*D/N,(i+1)*D/N,g);}
    g=y.createRadialGradient(0,0,R*.1,0,0,R);g.addColorStop(0,sonuk?'#8c8472':'#fff3b8');g.addColorStop(.6,sonuk?'#7a725f':'#ffd24a');g.addColorStop(1,sonuk?'#6a6250':'#f09a12');dilim(y,R,0,w,g);
    y.strokeStyle=sonuk?'#a39a86':'#fffbe0';y.lineWidth=R*.012;y.beginPath();y.moveTo(Math.cos(w)*R,Math.sin(w)*R);y.lineTo(0,0);y.lineTo(R,0);y.stroke();});}
  var CK=carkCiz(false),SN=n.t?null:carkCiz(true),KN=kat(function(y){
    var g=y.createLinearGradient(0,-R,0,R);g.addColorStop(0,'#ffe9a0');g.addColorStop(.5,'#c98a1c');g.addColorStop(1,'#7a4a10');y.lineWidth=R*.13;y.strokeStyle='#2b1208';y.beginPath();y.arc(0,0,R*1.055,0,7);y.stroke();y.lineWidth=R*.09;y.strokeStyle=g;y.stroke();
    y.scale(R/33*.24,R/33*.24);O.simitBuyuk(y,33,true);});
  function yazi(m,b,Y,f,kn,al){x.save();x.globalAlpha=al;x.font='900 '+Math.round(b)+'px '+YZ;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=b*.22;x.strokeStyle=kn;x.strokeText(m,0,Y);x.fillStyle=f;x.fillText(m,0,Y);x.restore();}
  (function cevir(z){
    if(!document.body.contains(c))return;var d=son?Math.min((z-son)/1000,.06):0;son=z||0;t+=d;
    var q=Math.min(1,t/SURE),A=sonA*(1-Math.pow(1-q,3.2)),bit=t-SURE,s=Math.min(1,t*4),i;
    x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.translate(CX,CY);x.scale(.7+.3*s,.7+.3*s);x.globalAlpha=s;
    var tk=Math.floor(-A/(D/N));if(bit<0&&tk!==ses){ses=tk;O.nota(760+O.rast(60),.025);}
    if(bit>=0&&!vur){vur=1;if(n.t){O.ses('kazan');for(i=0;i<46;i++){var u=Math.random()*D,v=R*(.8+Math.random()*2.2);pr.push([0,-R,Math.cos(u)*v,Math.sin(u)*v-R*.5,.5+Math.random()*.8]);}}else{O.nota(300,.16);O.nota(235,.18,.16);O.nota(165,.4,.34);}}
    if(n.t&&bit>0){x.globalAlpha=.8*Math.min(1,bit*5);x.drawImage(O.duman('#ffd24a'),-R*1.9,-R*1.9,R*3.8,R*3.8);x.globalAlpha=1;}
    x.save();x.rotate(A);x.drawImage(CK,-R*1.2,-R*1.2);if(SN&&bit>0){x.globalAlpha=Math.min(1,bit*4);x.drawImage(SN,-R*1.2,-R*1.2);x.globalAlpha=s;}
    if(n.t&&bit>0){x.globalAlpha=.55+.45*Math.sin(bit*22);dilim(x,R,0,w,'#fffbe0');x.globalAlpha=1;}x.restore();
    x.drawImage(KN,-R*1.2,-R*1.2);
    for(i=0;i<20;i++){var y1=i*D/20,ya=bit>0?(n.t?Math.floor(bit*12+i)%2:0):(i+Math.floor(t*9))%4===0;x.fillStyle=ya?'#fffbe0':'#6b3d12';x.beginPath();x.arc(Math.cos(y1)*R*1.055,Math.sin(y1)*R*1.055,R*.022,0,7);x.fill();}
    var sek=bit<0?Math.sin(t*40)*.09*(1-q):0;x.save();x.translate(0,-R*1.13);x.rotate(sek);x.beginPath();x.moveTo(0,R*.25);x.lineTo(-R*.085,-R*.04);x.quadraticCurveTo(0,-R*.16,R*.085,-R*.04);x.closePath();x.fillStyle='#fff6dc';x.strokeStyle='#2b1208';x.lineWidth=R*.025;x.lineJoin='round';x.fill();x.stroke();x.restore();
    pr=pr.filter(function(o){o[4]-=d;if(o[4]<=0)return false;o[3]+=R*2.6*d;o[0]+=o[2]*d;o[1]+=o[3]*d;x.globalAlpha=Math.min(1,o[4]*3);x.drawImage(O.isik('#ffe08a'),o[0]-R*.05,o[1]-R*.05,R*.1,R*.1);return true;});x.globalAlpha=1;
    if(!n.t&&bit>.12){var b2=Math.min(1,(bit-.12)*6);x.save();x.rotate(-.1);x.scale(2-b2,2-b2);x.globalAlpha=b2;x.fillStyle='rgba(24,18,16,.9)';O.kutu(x,-R*.82,-R*.24,R*1.64,R*.48,R*.08);x.fill();x.lineWidth=R*.025;x.strokeStyle='#d8604f';x.stroke();yazi('TUTMADI',R*.3,R*.015,'#ff9484','#3a0f0a',b2);x.restore();if(n.k&&bit>.45){b2=Math.min(1,(bit-.45)*5);x.save();x.translate(0,R*.56);x.scale(1.5-b2*.5,1.5-b2*.5);yazi(n.k,Math.min(R*.21,R*3/n.k.length),0,'#ff6a55','#2a0805',b2);x.restore();}}
    if(bit>(n.t?.75:2.3)){k.remove();if(!n.t){bitti();return;}O.simitKutla(a,{b:'Şansın tuttu!',m:n.m,r:['#ffe27a','#a8460a'],sure:4.2,resim:function(y){O.simitBuyuk(y,30,true);}});setTimeout(bitti,3400);return;}
    requestAnimationFrame(cevir);
  })(0);
};

/* Büyük kutlama: ışınlar, altın yağmuru, dev yazı. o: {b: başlık, m: alt yazı, r: renkler [açık, koyu], sure, resim: çizim işlevi} */
O.simitKutla=function(a,o){
  O.simitKutla.son=Date.now()+(o.sure||3.4)*1000;
  var sahne=document.getElementById('sahne'),c=document.createElement('canvas'),x=c.getContext('2d'),B=sahne.getBoundingClientRect(),ol=O.oran(B.width),W=c.width=Math.round(B.width*ol),H=c.height=Math.round(B.height*ol),t=0,son=0,sure=o.sure||3.4,r=o.r||['#ffd24a','#8a3a00'],ad=0,sars=0,pr=[],hl=[],YZ='Ubuntu,"DejaVu Sans",sans-serif';
  c.className='konfeti';sahne.appendChild(c);
  // Değişmeyen parçalar bir kez çizilir
  function kat(w,h,fn){var k=document.createElement('canvas');k.width=w;k.height=h;fn(k.getContext('2d'));return k;}
  var cap=Math.round(Math.hypot(W,H)/2),IS=kat(cap*1.6,cap*1.6,function(y){y.scale(1.6,1.6);y.translate(cap/2,cap/2);var g=y.createRadialGradient(0,0,0,0,0,cap/2);g.addColorStop(0,r[0]);g.addColorStop(1,'rgba(0,0,0,0)');y.fillStyle=g;for(var i=0;i<14;i++){y.rotate(Math.PI/7);y.globalAlpha=i%2?.5:.28;y.beginPath();y.moveTo(0,0);y.lineTo(cap/2,-cap*.055);y.lineTo(cap/2,cap*.055);y.fill();}}),
    SM=[0,1].map(function(i){return kat(180,180,function(y){y.scale(2.5,2.5);y.translate(36,36);O.simitBuyuk(y,33,!i);});}),
    KR=kat(Math.round(W/2),Math.round(H/2),function(y){var w=W/2,h=H/2,g=y.createRadialGradient(w/2,h/2,h*.1,w/2,h/2,w*.62);g.addColorStop(0,'rgba(0,0,0,.15)');g.addColorStop(1,'rgba(8,4,2,.88)');y.fillStyle=g;y.fillRect(0,0,w,h);});
  function patlat(n,guc){hl.push({t:0,r:H*.75*guc});sars=.35*guc;for(var i=0;i<n*O.kalite;i++){var A=Math.random()*6.28,v=H*(.5+Math.random()*1.5)*guc,sm=i%3===0;pr.push({x:W/2,y:H*.46,u:Math.cos(A)*v,v:Math.sin(A)*v-H*.25,a:A,w:(Math.random()-.5)*12,r:sm?H*(.022+Math.random()*.03):H*(.006+Math.random()*.012),s:1.1+Math.random()*1.1,t:0,m:sm?(i%2?0:1):-1});}}
  function son2(){return Math.max(0,Math.min(1,(sure-t)*2.2));}
  // Yazı büyük başlar, çarpar gibi yerine oturur
  function yazi(m,Y,b,z){if(z<=0)return;var g=x.createLinearGradient(0,-b*.5,0,b*.5),q=z<.16?2.6-z/.16*1.75:z<.3?.85+(z-.16)/.14*.15:1+Math.sin(t*5)*.012;
    x.save();x.translate(W/2,Y);x.scale(q,q);x.globalAlpha=Math.min(1,z*9)*son2();x.font='900 '+Math.round(b)+'px '+YZ;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
    var gen=x.measureText(m).width;if(gen>W*.92)x.scale(W*.92/gen,W*.92/gen);
    x.lineWidth=b*.2;x.strokeStyle='rgba(20,8,0,.9)';x.strokeText(m,0,b*.05);x.lineWidth=b*.09;x.strokeStyle=r[1];x.strokeText(m,0,0);[[0,'#fff'],[.45,r[0]],[.52,r[1]],[.6,r[0]],[1,'#fff6d0']].forEach(function(k){g.addColorStop(k[0],k[1]);});x.fillStyle=g;x.fillText(m,0,0);x.restore();}
    function adim(){patlat(70,1);a.salla();O.gurultu(.5,500,.7);[523,659,784,1047,1319].forEach(function(f,n){O.nota(f,.25,n*.07);});}
  (function k(z){
    if(!document.body.contains(c)){O.simitKutla.son=0;return;}var d=son?Math.min((z-son)/1000,.06):0;son=z||0;t+=d;if(t>=sure){c.remove();return;}
    if(!ad){ad=1;adim();}
    x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);var g=Math.min(1,t*4)*son2();x.globalAlpha=g;x.drawImage(KR,0,0,W,H);
    sars=Math.max(0,sars-d);if(sars)x.translate((Math.random()-.5)*H*.06*sars,(Math.random()-.5)*H*.06*sars);
    x.save();x.globalAlpha=g*.85;x.translate(W/2,H*.46);x.rotate(t*.22);x.drawImage(IS,-cap*1.1,-cap*1.1,cap*2.2,cap*2.2);x.rotate(-t*.5);x.globalAlpha=g*.4;x.drawImage(IS,-cap*.8,-cap*.8,cap*1.6,cap*1.6);x.restore();
    var pl=H*(.5+Math.sin(t*4)*.02);x.globalAlpha=g*.55;x.drawImage(O.duman(r[0]),W/2-pl,H*.46-pl,pl*2,pl*2);
    hl=hl.filter(function(q){q.t+=d/.8;if(q.t>=1)return false;var R=q.r*(1-Math.pow(1-q.t,3));x.strokeStyle='#fff';[[.16,.18],[.06,.5],[.02,1]].forEach(function(w){x.globalAlpha=(1-q.t)*w[1];x.lineWidth=H*w[0]*(1-q.t)+1;x.beginPath();x.arc(W/2,H*.46,R,0,7);x.stroke();});return true;});
    // gökten süzülen simitler
    if(t>.2&&t<sure-.8&&pr.length<150*O.kalite)for(var n=0;n<1;n++)if(Math.random()<d*40)pr.push({x:Math.random()*W,y:-40,u:(Math.random()-.5)*H*.1,v:H*(.25+Math.random()*.4),a:Math.random()*6,w:(Math.random()-.5)*7,r:H*(.02+Math.random()*.035),s:3,t:0,m:Math.random()<.75?0:1});
    pr=pr.filter(function(q){q.t+=d;if(q.t>=q.s||q.y>H+60)return false;q.v+=H*.85*d;q.u*=Math.pow(.6,d);q.x+=q.u*d;q.y+=q.v*d;q.a+=q.w*d;x.globalAlpha=Math.min(1,(q.s-q.t)*2.5)*son2();x.save();x.translate(q.x,q.y);
      if(q.m<0){x.rotate(Math.atan2(q.v,q.u));var uz=q.r*2+Math.hypot(q.u,q.v)*.03;x.drawImage(O.isik(r[0]),-uz,-q.r,uz*2,q.r*2);}else{x.rotate(q.a);x.scale(1,.5+.5*Math.abs(Math.cos(q.a*1.3)));x.drawImage(SM[q.m],-q.r,-q.r,q.r*2,q.r*2);}x.restore();return true;});
    if(o.resim&&t>.08){var z2=Math.min(1,(t-.08)*4),ob=H*.0062*(z2<.8?z2*1.35:1.08-(z2-.8)*.4);x.save();x.globalAlpha=son2();x.translate(W/2,H*.3);x.scale(ob,ob);x.rotate(Math.sin(t*2)*.05);o.resim(x);x.restore();}
    {yazi(o.b,o.resim?H*.58:H*.46,H*(o.b.length>16?.1:.14),t-.1);if(o.m){var Y=o.resim?H*.71:H*.6;x.globalAlpha=son2()*Math.min(1,Math.max(0,t-.4)*4);x.font='bold '+Math.round(H*.042)+'px '+YZ;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=H*.012;x.strokeStyle='rgba(20,8,0,.9)';x.strokeText(o.m,W/2,Y);x.fillStyle='#fff';x.fillText(o.m,W/2,Y);}}
    var fl=.12-t;if(fl>0){x.globalAlpha=Math.min(.85,fl*5);x.fillStyle='#fff';x.fillRect(-20,-20,W+40,H+40);}x.globalAlpha=1;
    requestAnimationFrame(k);
  })(0);
};
})();
