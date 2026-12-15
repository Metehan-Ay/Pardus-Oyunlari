(function(){
var L={
'Hayvan':'ASLAN KAPLAN ZÜRAFA KARTAL PENGUEN TİMSAH KAPLUMBAĞA TAVŞAN KELEBEK YUNUS BALİNA KÖPEKBALIĞI LEYLEK SİNCAP KİRPİ TİLKİ GEYİK FİL GERGEDAN KANGURU PAPAĞAN BAYKUŞ KARINCA ÖRÜMCEK AHTAPOT PARS DEVEKUŞU KURBAĞA YENGEÇ BUKALEMUN',
'Şehir':'ANKARA İSTANBUL İZMİR ANTALYA TRABZON ERZURUM GAZİANTEP DİYARBAKIR ESKİŞEHİR ÇANAKKALE KONYA KAYSERİ SAMSUN ADANA MERSİN MALATYA VAN KARS RİZE ARTVİN MUĞLA EDİRNE BURSA SİVAS MARDİN ŞANLIURFA BALIKESİR NEVŞEHİR SİNOP KASTAMONU',
'Yiyecek':'ÇİLEK KARPUZ KAYISI PORTAKAL MANDALİNA ŞEFTALİ ÜZÜM ARMUT PATLICAN DOMATES SALATALIK HAVUÇ ISPANAK MERCİMEK BÖREK MANTI BAKLAVA SİMİT PEYNİR YOĞURT KURABİYE FINDIK CEVİZ İNCİR NAR KİRAZ BROKOLİ MAKARNA PEKMEZ GÖZLEME',
'Okul':'DEFTER KALEM SİLGİ CETVEL KİTAP SÖZLÜK ATLAS HARİTA MİKROSKOP LABORATUVAR KÜTÜPHANE TENEFFÜS ÖĞRETMEN BİLGİSAYAR MATEMATİK COĞRAFYA TARİH EDEBİYAT MÜZİK RESİM DENEY PERGEL ÇANTA KARNE SINIF BAYRAK PROJE TAHTA DERGİ ŞİİR'};
var ALF='ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
O.kelimeListe=L;O.kelimeAlf=ALF;
O.ekle({id:'kelime',ad:'Kelime Tahmini',tur:'kart',renk:'#3c7d8c',nasil:'Harflere dokunup gizli kelimeyi bul. Her yanlışta bir hak gider.',
ikon:'<g font-size="34" font-weight="bold" font-family="sans-serif" text-anchor="middle"><rect x="8" y="30" width="26" height="40" rx="4" fill="#f2f5f7"/><rect x="37" y="30" width="26" height="40" rx="4" fill="#1d2b38"/><rect x="66" y="30" width="26" height="40" rx="4" fill="#ffb41f"/><g fill="#0a1016"><text x="21" y="62">K</text><text x="79" y="62">Ş</text></g><text x="50" y="62" fill="#f2f5f7">?</text></g>',
basla:function(a){
  var HAK=[8,6,5][a.z],tur=O.sec(Object.keys(L)),k=O.sec(L[tur].split(' ').filter(function(w){return a.z===0?w.length<8:a.z===1?w.length>4:w.length>6;})),acik={},yanlis=0;
  if(!a.z)acik[k[0]]=true; // kolayda ilk harf açık başlar
  var kok=O.el('',a.orta);kok.style.cssText='width:100%;text-align:center';
  var b=O.el('',kok),w=O.el('',kok),t=O.el('tuslar',kok);
  b.style.cssText='display:flex;justify-content:center;height:4.5rem;margin-bottom:1.5rem';
  w.style.cssText='display:flex;justify-content:center;margin:0.5rem 0 1.25rem';
  function yerles(){var yatay=a.orta.clientWidth>a.orta.clientHeight;t.style.gridTemplateColumns='repeat('+(yatay?10:6)+',1fr)';ciz();}
  function ciz(){
    b.innerHTML=O.dizi(HAK,function(i){return '<div style="width:4.5rem;height:4.5rem">'+O.svg('<path d="M50 88C8 56 10 18 32 18c10 0 16 8 18 14 2-6 8-14 18-14 22 0 24 38-18 70z" fill="'+(i<HAK-yanlis?'#e8503f':'#26384a')+'"/>')+'</div>';}).join('');
    var g=Math.min(a.orta.clientWidth*.95/k.length,window.innerHeight*.17);
    w.innerHTML=k.split('').map(function(h){var g1=acik[h]||a.bittiMi()||yanlis>=HAK;return '<div style="width:'+g*.86+'px;height:'+g+'px;margin:0 '+g*.06+'px;border-bottom:'+g*.07+'px solid #ffb41f;font-size:'+g*.72+'px;font-weight:bold;line-height:'+g+'px;color:'+(acik[h]?'#f2f5f7':'#e8503f')+'">'+(g1?h:'')+'</div>';}).join('');
    a.durum('İpucu: '+tur);
  }
  ALF.split('').forEach(function(h){
    var e=O.el('tus',t,h),basildi=false;
    O.dokun(e,function(){
      if(basildi||a.bittiMi())return;basildi=true;e.className='tus sonuk';
      if(k.indexOf(h)>=0){acik[h]=true;O.ses('iyi');a.patla(e,O.RENK.yesil,10);k.split('').forEach(function(c,i){if(c===h){a.patla(w.children[i],'#ffd24a',10,60);a.halka(w.children[i],'#ffd24a',.8,60);}});e.style.background=O.RENK.yesil;}else{yanlis++;O.ses('kotu');a.patla(b.children[HAK-yanlis],'#e8503f',16);a.salla();}
      ciz();
      if(yanlis>=HAK)a.bitti('Hakkın bitti','Kelime: '+k,false);
      else if(k.split('').every(function(h){return acik[h];}))a.bitti('Bildin!',k,true);
    });
  });
  a.boyut(yerles);
}});
})();
