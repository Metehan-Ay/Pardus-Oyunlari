/* Bilgi yarışması. Satır: soru|doğru|yanlış|yanlış|yanlış */
(function(){
var S=[
`Dünyanın en büyük okyanusu hangisidir?|Büyük Okyanus|Atlas Okyanusu|Hint Okyanusu|Arktik Okyanusu
Güneş'e en yakın gezegen hangisidir?|Merkür|Venüs|Mars|Dünya
İstiklal Marşı'nın şairi kimdir?|Mehmet Akif Ersoy|Namık Kemal|Ziya Gökalp|Yahya Kemal Beyatlı
Türkiye'nin en büyük gölü hangisidir?|Van Gölü|Tuz Gölü|Beyşehir Gölü|Eğirdir Gölü
Suyun kimyasal formülü nedir?|H₂O|CO₂|O₂|NaCl
Bir futbol takımı sahaya kaç oyuncuyla çıkar?|11|10|9|12
Fransa'nın başkenti neresidir?|Paris|Lyon|Marsilya|Nice
Cumhuriyet hangi yıl ilan edildi?|1923|1920|1919|1938
Satrançta yalnızca çapraz giden taş hangisidir?|Fil|Kale|At|Piyon
İnsan vücudunda kanı pompalayan organ hangisidir?|Kalp|Akciğer|Karaciğer|Böbrek
Peri bacalarıyla ünlü bölge hangisidir?|Kapadokya|Pamukkale|Efes|Ihlara dışı Ege
Mona Lisa tablosunu kim yapmıştır?|Leonardo da Vinci|Pablo Picasso|Vincent van Gogh|Michelangelo
Dünyanın uydusu hangisidir?|Ay|Titan|Europa|Phobos
Japonya'nın para birimi nedir?|Yen|Won|Yuan|Dolar
Olimpiyat bayrağında kaç halka vardır?|5|4|6|7
Hangi hayvan memelidir?|Yunus|Köpekbalığı|Timsah|Penguen
Sümela Manastırı hangi ildedir?|Trabzon|Rize|Artvin|Giresun
Pardus hangi çekirdeği kullanan bir işletim sistemidir?|Linux|Windows NT|XNU|MS-DOS
Nasreddin Hoca'nın türbesi hangi ilçededir?|Akşehir|Ürgüp|Safranbolu|Beypazarı
Bir yılda kaç mevsim vardır?|4|3|2|6`,
`Çaldıran Savaşı hangi yıl yapılmıştır?|1514|1453|1517|1526
Periyodik tabloda Fe hangi elementtir?|Demir|Flor|Fosfor|Fransiyum
'Saatleri Ayarlama Enstitüsü' kimin eseridir?|Ahmet Hamdi Tanpınar|Oğuz Atay|Sabahattin Ali|Orhan Pamuk
Avustralya'nın başkenti neresidir?|Canberra|Sidney|Melbourne|Perth
Işık saniyede yaklaşık kaç kilometre yol alır?|300.000|30.000|3.000.000|150.000
Türkiye'nin en uzun nehri hangisidir?|Kızılırmak|Fırat|Sakarya|Yeşilırmak
İnsan DNA'sı kaç kromozom çiftinden oluşur?|23|21|24|46
'Kürk Mantolu Madonna' kimin romanıdır?|Sabahattin Ali|Yaşar Kemal|Reşat Nuri Güntekin|Kemal Tahir
Newton'ın ikinci yasası hangisidir?|F = m·a|E = m·c²|P = V·I|V = I·R
Malazgirt Savaşı'nda Selçuklu ordusunun başında kim vardı?|Alparslan|Melikşah|Tuğrul Bey|Kılıç Arslan
Göbeklitepe hangi ildedir?|Şanlıurfa|Mardin|Gaziantep|Diyarbakır
Nobel Edebiyat Ödülü'nü alan ilk Türk yazar kimdir?|Orhan Pamuk|Yaşar Kemal|Nâzım Hikmet|Aziz Nesin
Nobel Kimya Ödülü alan Türk bilim insanı kimdir?|Aziz Sancar|Cahit Arf|Gazi Yaşargil|Oktay Sinanoğlu
Bir baytta kaç bit vardır?|8|4|16|10
Güneş sistemindeki en büyük gezegen hangisidir?|Jüpiter|Satürn|Neptün|Uranüs
Fransız İhtilali hangi yıl başladı?|1789|1776|1815|1848
Hangisi bir programlama dilidir?|Python|Photoshop|Ethernet|Chrome
Brezilya'da resmî dil hangisidir?|Portekizce|İspanyolca|İngilizce|Fransızca
Kanın pıhtılaşmasını sağlayan hücreler hangileridir?|Trombositler|Alyuvarlar|Akyuvarlar|Nöronlar
Basketbolda üç sayı çizgisinin gerisinden atılan basket kaç sayıdır?|3|2|1|4`,
`Karlofça Antlaşması hangi yıl imzalandı?|1699|1718|1683|1774
Atom numarası 79 olan element hangisidir?|Altın|Gümüş|Platin|Cıva
'Tutunamayanlar' romanının yazarı kimdir?|Oğuz Atay|Yusuf Atılgan|Adalet Ağaoğlu|Bilge Karasu
Mimar Sinan'ın 'ustalık eserim' dediği yapı hangisidir?|Selimiye Camii|Süleymaniye Camii|Şehzade Camii|Mihrimah Sultan Camii
Kazakistan'ın başkenti neresidir?|Astana|Almatı|Bişkek|Taşkent
Enigma şifresinin çözümünde çalışan matematikçi kimdir?|Alan Turing|John von Neumann|Kurt Gödel|Claude Shannon
İkilik sistemde 1010 sayısı onlukta kaçtır?|10|8|12|5
Mariana Çukuru hangi okyanustadır?|Büyük Okyanus|Atlas Okyanusu|Hint Okyanusu|Arktik Okyanusu
Osmanlı'da ilk matbaayı kuran devlet adamı kimdir?|İbrahim Müteferrika|Evliya Çelebi|Kâtip Çelebi|Piri Reis
'Suç ve Ceza' romanının başkişisi kimdir?|Raskolnikov|Mişkin|Karamazov|Oblomov
Elektrik direncinin birimi nedir?|Ohm|Volt|Watt|Farad
Hangi gezegen kendi ekseninde yan yatmış gibi döner?|Uranüs|Satürn|Mars|Venüs
Cahit Arf'ın adı hangi alanla anılır?|Matematik|Kimya|Tıp|Gök bilimi
Linux çekirdeğini ilk geliştiren kimdir?|Linus Torvalds|Richard Stallman|Dennis Ritchie|Bill Gates
Divânu Lugâti't-Türk'ün yazarı kimdir?|Kaşgarlı Mahmud|Yusuf Has Hacib|Ahmed Yesevi|Edib Ahmed Yükneki
Hücrede enerji üretiminin büyük bölümü nerede gerçekleşir?|Mitokondri|Ribozom|Golgi aygıtı|Lizozom
Dokuzuncu Senfoni'nin bestecisi olan ve işitme kaybı yaşayan besteci kimdir?|Beethoven|Mozart|Bach|Chopin
İstanbul'un Fethi sırasında Bizans imparatoru kimdi?|XI. Konstantinos|I. Justinianus|IV. Romanos Diogenes|I. Aleksios
Hangi gaz atmosferde en çok bulunur?|Azot|Oksijen|Argon|Karbondioksit
Aspirinin etken maddesi hangisidir?|Asetilsalisilik asit|Parasetamol|İbuprofen|Sitrik asit`].map(function(b){return b.split('\n').map(function(s){return s.split('|');});});
S[0][10][4]='Nemrut';
O.bilgiSoru=S;
O.ekle({id:'bilgi',ad:'Bilgi Yarışması',tur:'kart',iki:true,ikiZor:true,renk:'#2f4f8c',nasil:'Doğru şıkka dokun. Tek kişide üç yanlışta biter, iki kişide herkese 8 soru gelir.',
ikon:'<path d="M50 8a42 42 0 1 0 .1 0z" fill="#ffb41f"/><path d="M36 40q0-16 15-16t15 14q0 9-9 14-6 4-6 11" fill="none" stroke="#0a1016" stroke-width="9" stroke-linecap="round"/><circle cx="51" cy="76" r="6" fill="#0a1016"/>',
basla:function(a){
  var s=O.karistir(S[a.z].slice()),n=0,p=[0,0],sira=0,can=3,kilit=false,kok=O.el('',a.orta);kok.style.cssText='width:100%;height:100%;display:flex;flex-direction:column;justify-content:center';
  var q=O.el('',kok),t=O.el('tuslar',kok);q.style.cssText='background:#1d2b38;border-radius:1rem;border-left:.7rem solid #ffb41f;padding:2.2rem;font-size:2.7rem;font-weight:bold;line-height:1.3;text-align:center;margin:0 .25rem 1.2rem;min-height:14rem;display:flex;align-items:center;justify-content:center';t.style.gridTemplateColumns='1fr 1fr';
  function yaz(){a.durum(a.iki?'Kırmızı '+p[0]+' – Sarı '+p[1]+' &nbsp; Sıra: '+(sira?'Sarı':'Kırmızı'):'Doğru: '+p[0]+' &nbsp; '+'♥'.repeat(can));}
  function sor(){
    kilit=false;var k=s[n++];q.textContent=k[0];q.style.borderColor=a.iki?(sira?'#ffb41f':'#e8503f'):'#ffb41f';t.innerHTML='';yaz();
    var es=O.karistir([1,2,3,4]).map(function(i,j){var e=O.el('tus',t,'<span style="color:#ffb41f;margin-right:1rem">'+'ABCD'[j]+'</span>'+k[i]);e.style.cssText='min-height:8rem;font-size:2.1rem;text-align:center;padding:0 1rem';
      O.dokun(e,function(){
        if(kilit||a.bittiMi())return;kilit=true;var d=i===1;e.style.background=d?'#3fbf7f':'#e8503f';if(d){p[sira]++;O.ses('iyi');var m=e.getBoundingClientRect();[.15,.5,.85].forEach(function(f,i){a.patla({x:m.left+m.width*f,y:m.top+m.height/2,b:m.height*.6},'#3fbf7f',11,i*60);});a.ucan(e,'Doğru!','#fff',.4);}else{O.ses('kotu');a.salla();if(!a.iki)can--;}
        es.forEach(function(x){if(x.d)x.e.style.background='#3fbf7f';});yaz();
        a.sure(function(){
          if(a.iki){if(n>=16){var f=p[0]-p[1];a.bitti(f?(f>0?'Kırmızı':'Sarı')+' kazandı!':'Berabere!',p[0]+' – '+p[1],true);return;}sira=1-sira;}
          else if(!can||n>=s.length){a.bitti(can?'Bütün soruları bitirdin!':'Yarışma bitti','Doğru: '+p[0]+'. '+a.rekor(p[0]),p[0]>=10);return;}
          sor();},d?900:2000);
      });return{e:e,d:i===1};});
  }
  sor();
}});
})();
