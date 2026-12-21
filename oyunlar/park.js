/* Park Kurtarma: bölümler rastgele üretilir, çözülebildiği ve en az hamle sayısı hesaplanarak doğrulanır. */
(function(){
var N=6,ER=2,M=Math; // tahta boyu ve çıkış sırası zorluğa göre değişir
function izgara(c,k){var g=O.dizi(N*N,-1);c.forEach(function(v,i){for(var j=0;j<v.u;j++)g[v.y?v.s*N+k[i]+j:(k[i]+j)*N+v.s]=i;});return g;}
function komsu(c,k,fn){var g=izgara(c,k);c.forEach(function(v,i){[-1,1].forEach(function(y){for(var m=1;m<N;m++){var p=k[i]+(y<0?-m:m),u=y<0?p:p+v.u-1;if(u<0||u>=N||g[v.y?v.s*N+u:u*N+v.s]>=0)break;var n=k.slice();n[i]=p;fn(n);}});});}
function coz(c,k0,sinir){var gor={},q=[k0],d=[0];gor[k0.join('')]=1;for(var i=0;i<q.length&&i<sinir;i++){if(q[i][0]===N-2)return d[i];komsu(c,q[i],function(n){var a=n.join('');if(!gor[a]){gor[a]=1;q.push(n);d.push(d[i]+1);}});}return -1;}
function uret(z){
  var en=null,b=Date.now(),H=[[4,8],[7,12],[8,14]][z];
  while(Date.now()-b<[500,900,1500][z]){
    var c=[{y:true,s:ER,u:2}],k=[O.rast(2)],g=izgara(c,k),n=Math.round((8+O.rast(4))*N*N/36);
    for(var t=0;t<60&&c.length<n;t++){var v={y:Math.random()<.45,s:O.rast(N),u:Math.random()<.68?2:3},p=O.rast(N-v.u+1);if(t<N-5&&N>6){v={y:false,s:3+t*2,u:Math.random()<.5?2:3};p=M.max(0,M.min(N-v.u,ER-O.rast(v.u)));} /* çıkış yolunu kesen dikey araçlar */if(v.y&&v.s===ER)continue;var ok=true;for(var j=0;j<v.u;j++)if(g[v.y?v.s*N+p+j:(p+j)*N+v.s]>=0)ok=false;if(ok){c.push(v);k.push(p);g=izgara(c,k);}}
    var d=coz(c,k,10000);if(d>0){var f=d<H[0]?H[0]-d:d>H[1]?d-H[1]:0;if(!en||f<en.f)en={c:c,k:k,d:d,f:f};if(!f)break;}
  }
  return en||uret(z); // hiç çözülebilir bölüm çıkmadıysa yeniden dene
}
O.parkUret=uret;
var RN=['#e8503f','#3d9be0','#3fbf7f','#ffb41f','#9a78e8','#42c5c9','#e8edf1','#f58a3c','#c9418a','#7fae3f','#5f6fe0','#b5854f','#8497a6','#2f9a8f','#d9c84a'];
O.ekle({id:'park',ad:'Park Kurtarma',tur:'zeka',renk:'#4a5563',nasil:'Aracı sürükle ya da araca, sonra gideceği yere dokun. Kırmızı arabayı sağdaki çıkışa ulaştır.',
ikon:'<rect x="8" y="8" width="84" height="84" rx="8" fill="#2b343d"/><rect x="14" y="40" width="38" height="20" rx="6" fill="#e8503f"/><rect x="58" y="14" width="20" height="46" rx="6" fill="#3d9be0"/><rect x="14" y="66" width="60" height="20" rx="6" fill="#ffb41f"/><rect x="14" y="14" width="38" height="20" rx="6" fill="#3fbf7f"/><path d="M84 42l12 8-12 8z" fill="#f2f5f7"/>',
basla:function(a){
  N=[5,6,7][a.z];ER=N>6?3:2;
  var b=uret(a.z),c=b.c,k=b.k.slice(),sec=-1,hamle=0,B=80,K=26,W=N*B+2*K+50,H=N*B+2*K,g=k.slice(),cik=0,gecmis=[],sr=null;
  function uygun(i){var l=[],v=c[i],z=izgara(c,k);[-1,1].forEach(function(y){for(var m=1;m<N;m++){var p=k[i]+y*m,u=y<0?p:p+v.u-1;if(u<0||u>=N||z[v.y?v.s*N+u:u*N+v.s]>=0)break;l.push({p:p,h:v.y?v.s*N+u:u*N+v.s});}});return l;}
  var x=a.tuval(W,H,function(X,Y){
    if(cik)return;var s=Math.floor((X-K)/B),r=Math.floor((Y-K)/B);if(r<0||r>N-1||s<0)return;
    if(s>N-1){if(r===ER&&sec===0)s=N-1;else return;}
    var i=izgara(c,k)[r*N+s];
    if(i>=0){sec=i;O.ses('tik');var l=uygun(i).map(function(q){return q.p;}).concat(k[i]);sr={i:i,b:c[i].y?X:Y,k:k[i],o:false,en:Math.min.apply(null,l),cok:Math.max.apply(null,l)};return;}
    if(sec<0)return;var h=uygun(sec).filter(function(q){return q.h===r*N+s;})[0];if(h)git(h.p);
  });
  x.sur=function(t,X,Y){
    if(!sr)return;var f=((c[sr.i].y?X:Y)-sr.b)/B;if(Math.abs(f)>.12)sr.o=true;kirli=8;
    if(sr.o)sr.g=Math.max(sr.en,Math.min(sr.cok,sr.k+f));
    if(t===2){var q=sr;sr=null;if(cik)return;if(q.o){g[q.i]=q.g;var p=Math.round(q.g);if(p!==k[q.i])git(p);}else{var l=uygun(q.i);if(l.length===1)git(l[0].p);}}
  };
  function git(p){gecmis.push(k.slice());k[sec]=p;hamle++;O.gurultu(.14,600,.25);yaz();if(sec===0&&p===N-2){cik=.01;a.bitti('Çıktın!',hamle+' hamlede. En kısa çözüm '+b.d+' hamleydi.',true,1300);}}
  function yaz(){a.durum('Hamle: '+hamle+' &nbsp; En az: '+b.d);}yaz();
  var p=a.panel(),q=O.el('tus',p,'Geri al');q.style.width='100%';O.dokun(q,function(){if(gecmis.length&&!cik){k=gecmis.pop();hamle++;yaz();}});
  function arac(v,n,i){
    x.save();x.translate(v.y?K+n*B:K+v.s*B,v.y?K+v.s*B:K+n*B);var L=v.u*B;if(!v.y){x.translate(B,0);x.rotate(Math.PI/2);}
    x.fillStyle='rgba(0,0,0,.4)';O.kutu(x,9,13,L-14,B-20,15);x.fill();x.fillStyle=RN[i%15];O.kutu(x,6,9,L-12,B-18,15);x.fill();
    x.fillStyle='rgba(255,255,255,.22)';O.kutu(x,12,12,L-24,9,4);x.fill();x.fillStyle='rgba(0,0,0,.18)';x.fillRect(14,B-18,L-28,6);
    x.fillStyle='#16222e';if(v.u===2){O.kutu(x,L-58,16,18,B-32,6);x.fill();O.kutu(x,24,18,14,B-36,5);x.fill();x.fillStyle='rgba(255,255,255,.14)';x.fillRect(42,17,L-104,B-34);}else{O.kutu(x,L-42,15,16,B-30,5);x.fill();x.fillStyle='rgba(0,0,0,.16)';x.fillRect(16,16,L-72,B-32);x.fillStyle='rgba(255,255,255,.2)';for(var j=0;j<4;j++)x.fillRect(30+j*38,18,4,B-36);}
    x.fillStyle='#fff2b8';x.fillRect(L-11,17,5,12);x.fillRect(L-11,B-29,5,12);x.fillStyle='#7a1f18';x.fillRect(6,17,4,10);x.fillRect(6,B-27,4,10);
    if(i===sec&&!cik){x.strokeStyle='#fff';x.lineWidth=4;O.kutu(x,4,7,L-8,B-14,16);x.stroke();}x.restore();
  }
  // Sonuç ekranı gelene dek çıkış canlandırılsın diye ayrı döngü kullanılır
  var son=0,once=0,kirli=8;(function dongu(t){if(!x.canvas.parentNode)return;var d=son?Math.min((t-son)/1000,.1):0;son=t||0;
    if(!cik&&kirli<=0&&O.uyan<once){requestAnimationFrame(dongu);return;}once=t||0;kirli--;if(O.uyan>=once-400)kirli=8;
    O.sabit(x,'yer',function(x){x.fillStyle='#5d6873';O.kutu(x,0,0,W-50,H,16);x.fill();x.fillStyle='#2b343d';x.fillRect(K,K,N*B,N*B);x.fillRect(W-50-K,K+ER*B,K+50,B);
    x.strokeStyle='rgba(255,255,255,.13)';x.lineWidth=3;for(var i=1;i<N;i++){x.beginPath();x.moveTo(K+i*B,K);x.lineTo(K+i*B,K+N*B);x.moveTo(K,K+i*B);x.lineTo(K+N*B,K+i*B);x.stroke();}
    x.fillStyle='#ffb41f';x.beginPath();x.moveTo(W-42,K+ER*B+20);x.lineTo(W-12,K+(ER+.5)*B);x.lineTo(W-42,K+(ER+1)*B-20);x.fill();});
    if(cik)cik+=d*7;
    c.forEach(function(v,i){if(sr&&sr.o&&sr.i===i)g[i]=sr.g;else g[i]+=(k[i]-g[i])*(1-Math.exp(-d*16));arac(v,i===0&&cik?g[i]+cik:g[i],i);if(Math.abs(k[i]-g[i])>.004)kirli=3;});
    if(sec>=0&&!cik)uygun(sec).forEach(function(h){x.fillStyle='rgba(63,191,127,.95)';x.beginPath();x.arc(K+(h.h%N+.5)*B,K+(Math.floor(h.h/N)+.5)*B,13,0,7);x.fill();});
    requestAnimationFrame(dongu);})(0);
}});
})();
