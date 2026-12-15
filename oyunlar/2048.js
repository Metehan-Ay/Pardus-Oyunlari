(function(){
var R={2:'#dfe7ee',4:'#b9d3e8',8:'#ffd27a',16:'#ffb41f',32:'#f58a3c',64:'#e8503f',128:'#c9418a',256:'#9a78e8',512:'#5f6fe0',1024:'#3d9be0',2048:'#3fbf7f'};
O.ekle({id:'2048',ad:'2048',tur:'zeka',renk:'#c2703a',nasil:'Parmağını kaydır ya da oklara bas, aynı sayılar birleşir. Kolayda geniş, zorda dar alan vardır.',
ikon:'<rect x="12" y="12" width="36" height="36" rx="6" fill="#dfe7ee"/><rect x="52" y="12" width="36" height="36" rx="6" fill="#ffb41f"/><rect x="12" y="52" width="36" height="36" rx="6" fill="#9a78e8"/><rect x="52" y="52" width="36" height="36" rx="6" fill="#3fbf7f"/><g font-size="26" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#0a1016"><text x="30" y="39">2</text><text x="70" y="39">0</text><text x="30" y="79">4</text><text x="70" y="79">8</text></g>',
basla:function(a){
  var n=5-a.z,N=n*n,hedef=[2048,2048,256][a.z],t=O.dizi(N,0),puan=0,kazandi=false,g=a.izgara(n,n,null,'bosluklu');
  function yeni(){var b=[];t.forEach(function(v,i){if(!v)b.push(i);});var i=O.sec(b);t[i]=Math.random()<.9?2:4;return i;}
  function kaydir(y,t){
    var d=O.dizi(N,0),p=0,yol=[],bir=[];
    for(var k=0;k<n;k++){
      var h=O.dizi(n,function(j){return y===0?j*n+k:y===2?(n-1-j)*n+k:y===3?k*n+j:k*n+n-1-j;}),s=0,son=-1;
      h.forEach(function(i){
        if(!t[i])return;
        if(son>=0&&d[h[son]]===t[i]){d[h[son]]*=2;p+=d[h[son]];bir.push(h[son]);yol.push([i,h[son]]);son=-1;}
        else{d[h[s]]=t[i];yol.push([i,h[s]]);son=s;s++;}
      });
    }
    return{t:d,p:p,bir:bir,yol:yol,oldu:d.join()!==t.join()};
  }
  a.yonler(function(y){
    var s=kaydir(y,t);if(!s.oldu)return;
    t=s.t;puan+=s.p;O.ses('tik');if(s.p)O.nota(330+Math.log(s.p)*60,.12);
    ciz([],t);s.yol.forEach(function(q){if(q[0]!==q[1])a.kaydir(g,q[0],q[1],110);});
    var e=yeni();boya(e);g.h[e].className='h bel';s.bir.forEach(function(i){g.h[i].className='h bel';var c=R[t[i]]||'#f2f5f7';a.patla(g.h[i],c,t[i]>60?14:7,90);if(t[i]>31)a.halka(g.h[i],c,.9,90);a.ucan(g.h[i],'+'+t[i],'#fff',.34,90);});
    if(!kazandi&&t.indexOf(hedef)>=0){kazandi=true;O.ses('kazan');a.durum(hedef+' yaptın! Devam et.');}
    if([0,1,2,3].every(function(y){return !kaydir(y,t).oldu;}))
      a.bitti(kazandi?hedef+' yaptın!':'Yer kalmadı','Puan: '+puan+'. '+a.rekor(puan),kazandi);
  },true);
  function boya(i){
    var v=t[i],e=g.h[i];e.className='h';e.style.background=O.RENK.panel;
    e.innerHTML=v?'<div style="width:100%;height:100%;border-radius:12%;display:flex;align-items:center;justify-content:center;color:'+(v>16&&v!==512?'#fff':'#0a1016')+';background:'+(R[v]||'#f2f5f7')+';font-size:calc(var(--h)*'+(v>999?.32:v>99?.4:.48)+');box-shadow:inset 0 calc(var(--h)*-.06) 0 rgba(0,0,0,.15)">'+v+'</div>':'';
  }
  function ciz(){for(var i=0;i<N;i++)boya(i);a.durum('Puan: '+puan+' &nbsp; Hedef: '+hedef);}
  yeni();yeni();ciz();
}});
})();
