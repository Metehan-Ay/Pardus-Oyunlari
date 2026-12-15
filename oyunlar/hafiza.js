(function(){
var R=[
'<path d="M50 10l12 27 29 3-22 20 6 29-25-15-25 15 6-29L9 40l29-3z" fill="#e8a317"/>',
'<path d="M50 88C8 56 10 18 32 18c10 0 16 8 18 14 2-6 8-14 18-14 22 0 24 38-18 70z" fill="#d93a4a"/>',
'<circle cx="50" cy="50" r="21" fill="#f08a24"/><path d="M50 8v14M50 78v14M8 50h14M78 50h14M20 20l10 10M70 70l10 10M80 20L70 30M30 70L20 80" stroke="#f08a24" stroke-width="7"/>',
'<path d="M62 12a40 40 0 1 0 26 54A34 34 0 0 1 62 12z" fill="#5865b8"/>',
'<path d="M50 12L10 48h12v38h56V48h12z" fill="#b5563f"/><path d="M42 60h16v26H42z" fill="#f2f5f7"/>',
'<path d="M43 62h14v28H43z" fill="#7a4a24"/><path d="M50 6L22 38h12L16 66h68L66 38h12z" fill="#2e8b57"/>',
'<path d="M10 50C28 22 56 24 72 46L92 30v40L72 54C56 76 28 78 10 50z" fill="#2a8fc0"/><circle cx="30" cy="46" r="5" fill="#fff"/>',
'<g fill="#d25fa5"><circle cx="50" cy="26" r="16"/><circle cx="72" cy="42" r="16"/><circle cx="64" cy="68" r="16"/><circle cx="36" cy="68" r="16"/><circle cx="28" cy="42" r="16"/></g><circle cx="50" cy="50" r="13" fill="#ffd34d"/>',
'<path d="M10 52a40 40 0 0 1 80 0z" fill="#7b4fc0"/><path d="M50 52v28q0 10-12 8" stroke="#333" stroke-width="6" fill="none"/>',
'<path d="M14 62V48l16-4 10-18h28l12 18 10 4v14z" fill="#d93a4a"/><circle cx="32" cy="64" r="11" fill="#222"/><circle cx="70" cy="64" r="11" fill="#222"/><path d="M44 32h10v12H38zM58 32h8l7 12H58z" fill="#cfeaf5"/>',
'<path d="M50 30C30 14 10 36 20 64c6 18 18 28 30 20 12 8 24-2 30-20C90 36 70 14 50 30z" fill="#58a83a"/><path d="M50 30q0-14 12-20" stroke="#7a4a24" stroke-width="6" fill="none"/>',
'<path d="M12 62h76L74 84H26z" fill="#7a4a24"/><path d="M47 10h6v50h-6z" fill="#444"/><path d="M57 14l28 42H57zM43 22L20 56h23z" fill="#2a8fc0"/>',
'<circle cx="50" cy="50" r="38" fill="#f4f4f4" stroke="#222" stroke-width="4"/><path d="M50 32l17 12-6 20H39l-6-20zM50 32V13M67 44l19-6M61 64l12 17M39 64L27 81M33 44l-19-6" fill="#222" stroke="#222" stroke-width="4"/>',
'<path d="M30 14v50a14 13 0 1 1-8-12V14l58-8v48a14 13 0 1 1-8-12V22z" fill="#1f6fb2"/>',
'<path d="M50 6c18 16 22 34 18 56H32C28 40 32 22 50 6z" fill="#d9dee2"/><circle cx="50" cy="36" r="9" fill="#2a8fc0"/><path d="M32 46L16 72l16-4zM68 46l16 26-16-4z" fill="#d93a4a"/><path d="M40 66h20l-10 28z" fill="#f08a24"/>'];
O.hafizaResim=R;
O.ekle({id:'hafiza',ad:'Hafıza Kartları',tur:'zeka',iki:true,ikiZor:true,renk:'#b5762a',nasil:'İki karta dokun. Aynıysa açık kalır ve bir daha oynarsın, değilse yerini aklında tut.',
ikon:'<rect x="10" y="22" width="38" height="56" rx="6" fill="#f2f5f7"/><g transform="translate(13 34) scale(.32)">'+R[14]+'</g><rect x="53" y="22" width="38" height="56" rx="6" fill="#20435f"/><path d="M62 40q2-9 12-8M80 44q5 8-2 14M66 66q-6-2-6-9" stroke="#ffb41f" stroke-width="5" fill="none" stroke-linecap="round"/>',
basla:function(a){
  var iki=a.iki,b=[[4,3],[5,4],[6,5]][a.z],n=b[0]*b[1],d=O.karistir(R.map(function(_,i){return i;})).slice(0,n/2);
  var k=O.karistir(d.concat(d)),acik=[],bulunan=O.dizi(n,false),deneme=0,sira=0,p=[0,0],kilit=false;
  var g=a.izgara(b[0],b[1],function(i){
    if(kilit||bulunan[i]||acik.indexOf(i)>=0)return;
    goster(i,true);acik.push(i);O.ses('tik');
    if(acik.length<2)return;
    deneme++;var x=acik[0],y=acik[1];
    if(k[x]===k[y]){
      bulunan[x]=bulunan[y]=true;[x,y].forEach(function(q){a.patla(g.h[q],'#ffd24a',14,160);a.halka(g.h[q],'#3fbf7f',.85,160);});acik=[];p[sira]++;O.ses('iyi');
      g.h[x].firstChild.style.background=g.h[y].firstChild.style.background=iki?(sira?'#ffdf9a':'#f6b3aa'):'#bfe8cf';
    }else{kilit=true;sira=1-sira;a.sure(function(){goster(x,false);goster(y,false);acik=[];kilit=false;yazi();},1000);return;}
    yazi();
    if(bulunan.indexOf(false)<0){
      if(!iki)a.bitti('Hepsini buldun!',deneme+' denemede bitirdin. '+a.rekor(deneme,true),true);
      else if(p[0]===p[1])a.bitti('Berabere!',p[0]+' – '+p[1],true);
      else a.bitti((p[0]>p[1]?'Kırmızı':'Sarı')+' kazandı!',p[0]+' – '+p[1],true);
    }
  });
  g.el.style.boxShadow='none';
  var ARKA='<path d="M28 34q2-14 18-13M66 26q10 14-2 24M42 58q-12 0-16-11M32 84q0-14 15-16M74 66q8 12 0 20" fill="none" stroke="#ffb41f" stroke-width="5" stroke-linecap="round" opacity=".8"/>';
  function goster(i,ac){g.h[i].innerHTML='<div style="width:92%;height:92%;border-radius:10%;padding:8%;background:'+(ac?'#f2f5f7':'linear-gradient(150deg,#2d5d84,#1a3850)')+';box-shadow:0 .2rem .5rem rgba(0,0,0,.45)">'+O.svg(ac?R[k[i]]:ARKA)+'</div>';g.h[i].className='h cevir';}
  function yazi(){a.durum(iki?'Kırmızı '+p[0]+' – Sarı '+p[1]+' &nbsp; Sıra: '+(sira?'Sarı':'Kırmızı'):'Deneme: '+deneme);}
  for(var i=0;i<n;i++)goster(i,false);
  yazi();
}});
})();
