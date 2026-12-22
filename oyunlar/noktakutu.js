(function(){
var N=5,E=N*(N+1); // yatay çizgiler 0..E-1, dikeyler E..2E-1
function kenar(k){var r=Math.floor(k/N),c=k%N;return[r*N+c,(r+1)*N+c,E+r*(N+1)+c,E+r*(N+1)+c+1];}
function kutular(e){
  if(e<E){var r=Math.floor(e/N),c=e%N;return[r>0?(r-1)*N+c:-1,r<N?r*N+c:-1].filter(function(x){return x>=0;});}
  var R=Math.floor((e-E)/(N+1)),C=(e-E)%(N+1);return[C>0?R*N+C-1:-1,C<N?R*N+C:-1].filter(function(x){return x>=0;});
}
function dolu(c,k){return kenar(k).filter(function(e){return c[e];}).length;}
var K={
  hamleler:function(s){var h=[];s.c.forEach(function(v,i){if(!v)h.push(i);});return h;},
  oyna:function(s,e){
    var c=s.c.slice(),k=s.k.slice(),al=false;c[e]=s.sira+1;
    kutular(e).forEach(function(b){if(dolu(c,b)===4){k[b]=s.sira+1;al=true;}});
    return{c:c,k:k,sira:al?s.sira:1-s.sira};
  },
  kazanan:function(s){if(s.c.indexOf(0)>=0)return null;var n=say(s);return n[0]>n[1]?0:1;}
};
function say(s){var n=[0,0];s.k.forEach(function(v){if(v)n[v-1]++;});return n;}
function zincir(s){ // rakibin art arda alacağı kutu sayısı
  var n=0,e;do{e=alan(s);if(e>=0){var y=K.oyna(s,e);n+=y.k.filter(Boolean).length-s.k.filter(Boolean).length;s=y;}}while(e>=0);return n;
}
function alan(s){for(var k=0;k<N*N;k++)if(dolu(s.c,k)===3)return kenar(k).filter(function(e){return !s.c[e];})[0];return -1;}
function sec(s,mod){
  var h=O.karistir(K.hamleler(s)),e=alan(s);
  if(!mod&&Math.random()<.3)return h[0];
  if(e>=0)return e;
  var g=h.filter(function(e){return kutular(e).every(function(b){return dolu(s.c,b)<2;});});
  if(g.length)return g[0];
  if(mod<2)return h[0];
  var iyi=h[0],en=99;h.forEach(function(e){var z=zincir(K.oyna(s,e));if(z<en){en=z;iyi=e;}});return iyi;
}
O.ekle({id:'noktakutu',ad:'Nokta Kutu',tur:'masa',iki:true,renk:'#b5563f',nasil:'İki nokta arasına dokunup çizgi çek. Kutuyu kapatan onu alır ve bir daha oynar.',
ikon:'<path d="M20 20h30v30H20z" fill="#ffb41f"/><path d="M20 20h30v30H20zM50 50h30" stroke="#f2f5f7" stroke-width="6" fill="none"/>'+[20,50,80].map(function(y){return[20,50,80].map(function(x){return '<circle cx="'+x+'" cy="'+y+'" r="6.5" fill="#f2f5f7"/>';}).join('');}).join(''),
basla:function(a){
  var eski={},M,W=N*100+80,RN=[O.RENK.kirmizi,O.RENK.amber];
  function ciz(x){
    if(!M)return;var zg=x.createLinearGradient(0,0,W,W);zg.addColorStop(0,'#26394b');zg.addColorStop(1,'#16222d');x.fillStyle=zg;x.fillRect(0,0,W,W);
    M.s.k.forEach(function(v,k){if(v){var kx=40+k%N*100,ky=40+Math.floor(k/N)*100;x.globalAlpha=.85;x.fillStyle=RN[v-1];O.kutu(x,kx+9,ky+9,82,82,14);x.fill();x.globalAlpha=.2;x.fillStyle='#fff';O.kutu(x,kx+9,ky+9,82,34,14);x.fill();x.globalAlpha=1;}});
    x.lineCap='round';
    M.s.c.forEach(function(v,e){
      var d=e>=E,r=Math.floor((d?e-E:e)/(d?N+1:N)),c=(d?e-E:e)%(d?N+1:N);
      x.beginPath();x.moveTo(40+c*100,40+r*100);x.lineTo(40+(c+(d?0:1))*100,40+(r+(d?1:0))*100);
      x.lineWidth=v?13:5;x.strokeStyle=v?(M.son===e?O.RENK.yazi:RN[v-1]):O.RENK.cizgi;x.stroke();
    });
    for(var r=0;r<=N;r++)for(var c=0;c<=N;c++){[[14,3,'rgba(0,0,0,.45)'],[12.5,0,'#cfdbe6'],[8,-2.5,'#fff']].forEach(function(q){x.fillStyle=q[2];x.beginPath();x.arc(40+c*100,40+r*100+q[1],q[0],0,7);x.fill();});}
  }
  var x=a.tuval(W,W,function(px,py){
    if(!M||M.kilitli)return;
    var X=(px-40)/100,Y=(py-40)/100,en=.36,e=-1;
    M.s.c.forEach(function(v,i){
      var d=i>=E,r=Math.floor((d?i-E:i)/(d?N+1:N)),c=(d?i-E:i)%(d?N+1:N),u=Math.abs(X-(c+(d?0:.5)))+Math.abs(Y-(r+(d?.5:0)));
      if(!v){var m=d?Math.abs(X-c):Math.abs(Y-r),b=d?Y-r:X-c;if(b>0&&b<1&&m<en){en=m;e=i;}}
    });
    if(e>=0)M.oyna(e);
  },ciz);
  M=a.masa({K:K,s:{c:O.dizi(2*E,0),k:O.dizi(N*N,0),sira:0},adlar:['Kırmızı','Sarı'],sec:sec,ciz:function(m){M=m;ciz(x);m.s.k.forEach(function(v,k){if(v&&!eski[k]){eski[k]=1;var n=a.nokta(x,90+k%N*100,90+Math.floor(k/N)*100,90);a.patla(n,RN[v-1],14);a.halka(n,'#fff',.8);O.ses('iyi');}});},
    ek:function(s){var n=say(s);return n[0]+' – '+n[1];}});
}});
})();
