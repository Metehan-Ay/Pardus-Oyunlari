(function(){
var RN=['#e8503f','#3d9be0','#3fbf7f','#ffb41f','#9a78e8','#e56fb1','#42c5c9','#f58a3c','#e8edf1','#8a6a4a'];
function olur(t,i,j){var a=t[i],b=t[j];return i!==j&&a.length>0&&b.length<4&&(!b.length||b[b.length-1]===a[a.length-1]);}
function cozulur(t){ // derinlik öncelikli arama, süre sınırlı
  var gor={},n=0;
  function bit(t){return t.every(function(q){return !q.length||(q.length===4&&q.every(function(c){return c===q[0];}));});}
  return (function ara(t,d){
    if(bit(t))return true;if(++n>15000||d>400)return false;var a=t.map(function(q){return q.join('');}).sort().join('|');if(gor[a])return false;gor[a]=1;
    for(var i=0;i<t.length;i++){var q=t[i];if(!q.length||(q.length===4&&q.every(function(c){return c===q[0];})))continue;var bos=false;
      for(var j=0;j<t.length;j++)if(olur(t,i,j)){if(!t[j].length){if(bos||q.every(function(c){return c===q[0];}))continue;bos=true;}var y=t.map(function(p){return p.slice();});while(olur(y,i,j))y[j].push(y[i].pop());if(ara(y,d+1))return true;}}
    return false;
  })(t,0);
}
O.ekle({id:'tup',ad:'Renkli Tüpler',tur:'zeka',renk:'#4b3f78',nasil:'Topu sürükle ya da bir tüpe, sonra gideceği tüpe dokun. Her tüpte tek renk kalsın.',
ikon:[[0,1,0],[3,3,3],[1,0,1]].map(function(t,i){var X=14+i*27;return '<path d="M'+X+' 14v62a9 9 0 0 0 18 0V14" fill="rgba(255,255,255,.12)" stroke="#f2f5f7" stroke-width="3"/>'+t.map(function(c,j){return '<circle cx="'+(X+9)+'" cy="'+(76-j*17)+'" r="7.500" fill="'+RN[c]+'"/>';}).join('');}).join(''),
basla:function(a){
  var R=[5,7,9][a.z],n=R+2,t,sec=-1,hamle=0,gec=[];
  do{var h=O.karistir(O.dizi(R*4,function(i){return i%R;}));t=O.dizi(n,function(i){return i<R?h.slice(i*4,i*4+4):[];});}while(!cozulur(t));
  var ilk=JSON.stringify(t),sat=n>7?2:1,sut=Math.ceil(n/sat),G=100,W=sut*G+20,H=sat*270,an=null;
  function yer(i){return{x:10+(i%sut)*G+G/2+(Math.floor(i/sut)&&n%sut?G/2*(sut-n%sut):0),y:Math.floor(i/sut)*270};}
  var bsl=-1,su=null;
  function tupNo(X,Y){for(var j=0;j<n;j++){var p=yer(j);if(Math.abs(X-p.x)<G/2&&Y>=p.y&&Y<p.y+270)return j;}return -1;}
  function bas(X,Y){
    if(an)return;var i=-1;for(var j=0;j<n;j++){var p=yer(j);if(Math.abs(X-p.x)<G/2&&Y>=p.y&&Y<p.y+270)i=j;}if(i<0)return;
    if(sec<0){if(t[i].length){sec=i;O.nota(440,.07);}}
    else if(sec===i)sec=-1;
    else if(olur(t,sec,i)){gec.push(JSON.stringify(t));var c=t[sec].pop();an={c:c,i:sec,j:i,t:0};hamle++;sec=-1;}
    else sec=t[i].length?i:-1;
    ciz();
  }
  var x=a.tuval(W,H,function(X,Y){bsl=tupNo(X,Y);su=null;bas(X,Y);},function(){ciz();});
  x.sur=function(q,X,Y){
    if(an||bsl<0||!t[bsl].length)return;var p=yer(bsl);
    if(!su&&Math.hypot(X-p.x,0)<G*.35)return;
    if(q===1){su=[X,Y];sec=bsl;ciz();}else{su=null;var j=tupNo(X,Y);if(j>=0&&j!==bsl&&olur(t,bsl,j)){sec=bsl;bas(X,Y);if(an)an.t=.6;}else{sec=-1;ciz();}}
  };
  function top(X,Y,c){O.kure(x,X,Y,23,RN[c]);}
  function ciz(){
    if(!x)return;O.sabit(x,'raf',function(x){x.fillStyle=O.gecis(x,0,H,'#22313f','#15202a');x.fillRect(0,0,W,H);x.fillStyle='#5b4030';for(var i=0;i<sat;i++)x.fillRect(0,i*270+262,W,8);});
    t.forEach(function(q,i){var p=yer(i);x.fillStyle='rgba(255,255,255,.07)';x.strokeStyle=i===sec?'#ffb41f':'#93a7b8';x.lineWidth=5;x.beginPath();x.moveTo(p.x-29,p.y+50);x.lineTo(p.x-29,p.y+232);x.arc(p.x,p.y+232,29,Math.PI,0,true);x.lineTo(p.x+29,p.y+50);x.fill();x.stroke();x.fillStyle=x.strokeStyle;x.fillRect(p.x-36,p.y+45,72,7);
      q.forEach(function(c,k){if(su&&i===sec&&k===q.length-1)return;top(p.x,k===q.length-1&&i===sec?p.y+24:p.y+234-k*48,c);});x.fillStyle='rgba(255,255,255,.16)';x.fillRect(p.x-21,p.y+62,6,150);});
    if(su&&sec>=0&&t[sec].length)top(su[0],su[1]-20,t[sec][t[sec].length-1]);
    if(an){var s=yer(an.i),e=yer(an.j),k=an.t,Y0=s.y+24,Y1=e.y+24,hy=e.y+234-t[an.j].length*48;if(k<.6){var f=k/.6;top(s.x+(e.x-s.x)*f,Y0+(Y1-Y0)*f-Math.sin(f*3.14)*14,an.c);}else top(e.x,Y1+(hy-Y1)*(k-.6)/.4,an.c);}
  }
  a.kare(function(d){if(!an)return;an.t+=d/.26;if(an.t>=1){t[an.j].push(an.c);O.nota(620,.06);var tj=t[an.j],pj=yer(an.j);if(tj.length===4&&tj.every(function(c){return c===tj[0];})){O.ses('iyi');for(var k=0;k<4;k++)a.patla(a.nokta(x,pj.x,pj.y+234-k*48,46),RN[an.c],9,k*60);a.halka(a.nokta(x,pj.x,pj.y+150,120),RN[an.c],1.1);}else a.halka(a.nokta(x,pj.x,pj.y+282-tj.length*48,46),RN[an.c],.8);an=null;
    if(t.every(function(q){return !q.length||(q.length===4&&q.every(function(c){return c===q[0];}));}))a.bitti('Renkleri ayırdın!',hamle+' hamlede. '+a.rekor(hamle,true),true);}ciz();yaz();});
  function yaz(){a.durum('Hamle: '+hamle);}yaz();ciz();
  var p=O.el('tuslar',a.panel());[['Geri al',function(){if(gec.length){t=JSON.parse(gec.pop());hamle++;}}],['Baştan dene',function(){t=JSON.parse(ilk);gec=[];hamle=0;}]].forEach(function(q){O.dokun(O.el('tus',p,q[0]),function(){if(an||a.bittiMi())return;q[1]();sec=-1;ciz();yaz();});});
}});
})();
