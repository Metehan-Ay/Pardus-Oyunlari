/* Bilgi yarışması. Sorular bilgi-soru.js içinde, zorluk ve konuya göre ayrılmıştır. */
(function(){
var S=O.bilgiSoru,KR={'Coğrafya':'#3fa7d6','Tarih':'#c98a3a','Bilim':'#4fbf8b','Doğa':'#7fb13d','Edebiyat':'#b06fd0','Sanat ve Müzik':'#e56fb1','Sinema ve Televizyon':'#e8664f','Spor':'#f2a32c','Yemek':'#e0784a','Uzay ve Teknoloji':'#6f86e8','Dil ve Deyim':'#3fbfb4','Dünya Kültürü':'#d9b03a'};
O.ekle({id:'bilgi',ad:'Bilgi Yarışması',tur:'kart',iki:true,ikiZor:true,renk:'#2f4f8c',nasil:'Doğru şıkka dokun. Tek kişide üç yanlışta biter, iki kişide herkese 8 soru gelir.',
ikon:'<path d="M50 8a42 42 0 1 0 .1 0z" fill="#ffb41f"/><path d="M36 40q0-16 15-16t15 14q0 9-9 14-6 4-6 11" fill="none" stroke="#0a1016" stroke-width="9" stroke-linecap="round"/><circle cx="51" cy="76" r="6" fill="#0a1016"/>',
basla:function(a){
  var kat=Object.keys(S[a.z]),L={},tur=[],n=0,top=0,p=[0,0],sira=0,can=3,kilit=false,kok=O.el('',a.orta);kok.style.cssText='width:100%;height:100%;display:flex;flex-direction:column;justify-content:center';
  var q=O.el('bilsoru',kok),t=O.el('tuslar',kok);q.style.cssText='background:#1d2b38;border-radius:1rem;border-left:.7rem solid #ffb41f;padding:2.2rem;font-size:2.7rem;font-weight:bold;line-height:1.3;text-align:center;margin:0 .25rem 1.2rem;min-height:14rem;display:flex;align-items:center;justify-content:center';t.style.gridTemplateColumns='1fr 1fr';
  // Konular sırayla dolaşır; önce daha önce çıkmamış sorular gelir
  kat.forEach(function(k,i){var q=S[a.z][k];if(typeof q==='string')q=S[a.z][k]=q.split('\n').map(function(m){return m.split('|');});L[k]=O.taze('bilgi.'+a.z+'.'+i,q.length);top+=q.length;});
  function siradaki(){
    if(!tur.length)tur=O.karistir(kat.filter(function(k){return L[k].length;}));
    var k=tur.pop(),i=L[k].shift();O.goruldu('bilgi.'+a.z+'.'+kat.indexOf(k),i,S[a.z][k].length);n++;return{k:k,s:S[a.z][k][i]};
  }
  function yaz(){a.durum(a.iki?'Kırmızı '+p[0]+' – Sarı '+p[1]+' &nbsp; Sıra: '+(sira?'Sarı':'Kırmızı'):'Doğru: '+p[0]+' &nbsp; '+'♥'.repeat(can));}
  function sor(){
    kilit=false;var y=siradaki(),k=y.s;q.innerHTML='<i style="background:'+KR[y.k]+'">'+y.k+'</i><span></span>';q.lastChild.textContent=k[0];q.style.borderColor=a.iki?(sira?'#ffb41f':'#e8503f'):KR[y.k];t.innerHTML='';yaz();
    var es=O.karistir([1,2,3,4]).map(function(i,j){var e=O.el('tus',t,'<span style="flex:none;width:3.6rem;height:3.6rem;line-height:3.6rem;border-radius:50%;background:'+['#e8503f','#3d9be0','#3fbf7f','#9a78e8'][j]+';color:#fff;margin-right:1.2rem">'+'ABCD'[j]+'</span><span style="flex:1 1 0;text-align:left">'+k[i]+'</span>');e.style.cssText='min-height:8rem;font-size:2.1rem;text-align:center;padding:0 1.6rem';
      O.dokun(e,function(){
        if(kilit||a.bittiMi())return;kilit=true;var d=i===1;e.style.background=d?'#3fbf7f':'#e8503f';if(d){p[sira]++;O.ses('iyi');var m=e.getBoundingClientRect();[.15,.5,.85].forEach(function(f,i){a.patla({x:m.left+m.width*f,y:m.top+m.height/2,b:m.height*.6},'#3fbf7f',11,i*60);});a.ucan(e,'Doğru!','#fff',.4);}else{O.ses('kotu');a.salla();if(!a.iki)can--;}
        es.forEach(function(x){if(x.d)x.e.style.background='#3fbf7f';});yaz();
        a.sure(function(){
          if(a.iki){if(n>=16){var f=p[0]-p[1];a.bitti(f?(f>0?'Kırmızı':'Sarı')+' kazandı!':'Berabere!',p[0]+' – '+p[1],true);return;}sira=1-sira;}
          else if(!can||n>=top){a.bitti(can?'Bütün soruları bitirdin!':'Yarışma bitti','Doğru: '+p[0]+'. '+a.rekor(p[0]),p[0]>=10);return;}
          sor();},d?900:2000);
      });return{e:e,d:i===1};});
  }
  sor();
}});
})();
