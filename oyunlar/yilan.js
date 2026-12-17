O.ekle({id:'yilan',ad:'Yılan',tur:'hareket',renk:'#3f8f4f',nasil:'Parmağını kaydırarak ya da oklarla yılanı yemlere götür. Duvara ve kendine çarpma.',
ikon:'<path d="M16 78h40V52H30V26h44" fill="none" stroke="#c9f2a5" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><circle cx="76" cy="23" r="3.5" fill="#0a1016"/><circle cx="80" cy="70" r="9" fill="#e8503f"/>',
basla:function(a){
  var W=20,H=14,B=30,y=[[6,7],[5,7],[4,7]],yon=1,sira=[],yem,puan=0,D=[[0,-1],[1,0],[0,1],[-1,0]],basladi=false;
  function yeniYem(){do yem=[O.rast(W),O.rast(H)];while(y.some(function(p){return p[0]===yem[0]&&p[1]===yem[1];}));}
  yeniYem();
  var MS=[205,140,95][a.z],pay=[90,70,45][a.z],gec=0,hedef=MS,g0=null,kuy=null;
  // Başın ekrandaki yeri: kaldığı noktadan köşeye, oradan yeni kareye; geride kaldıysa çabuk yetişir
  function bas(){
    var k=y[0],o=y[1]||k;if(!g0)return[k[0],k[1]];
    var f=Math.min(1,gec/MS),u=Math.hypot(g0[0]-o[0],g0[1]-o[1]),t=f+u*Math.min(1,f*2.6);
    if(t<u)return[g0[0]+(o[0]-g0[0])*t/u,g0[1]+(o[1]-g0[1])*t/u,1];
    t=Math.min(1,t-u);return[o[0]+(k[0]-o[0])*t,o[1]+(k[1]-o[1])*t];
  }
  // Yılan kareler arasında kayarak ilerler
  function ciz(x){
    O.sabit(x,'cim',function(x){for(var i=0;i<W*H;i++){x.fillStyle=(i%W+Math.floor(i/W))%2?'#7fb84f':'#89c258';x.fillRect(i%W*B,Math.floor(i/W)*B,B,B);}});
    var ex=yem[0]*B+B/2,ey=yem[1]*B+B/2,z=1+Math.sin(Date.now()/220)*.07;x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(ex,ey+11,10,4,0,0,7);x.fill();x.save();x.translate(ex,ey);x.scale(z,z);O.kure(x,0,1,B*.38,'#e8402f');x.strokeStyle='#5b3a22';x.lineWidth=2.5;x.beginPath();x.moveTo(0,-8);x.lineTo(2,-15);x.stroke();x.fillStyle='#2f8a3c';x.beginPath();x.ellipse(7,-13,6,3,-.4,0,7);x.fill();x.restore();
    var f=Math.min(1,gec/MS),n=y.length,hb=bas(),s=y[n-1],ku=kuy||s,d=D[yon];if(!basladi)f=1;
    var p=[hb].concat(y.slice(hb[2]?2:1));p.push([ku[0]+(s[0]-ku[0])*f,ku[1]+(s[1]-ku[1])*f]);p=p.map(function(q){return[q[0]*B+B/2,q[1]*B+B/2];});
    x.lineCap=x.lineJoin='round';[['rgba(0,0,0,.22)',.8,3],['#2d5bb8',.8,0],['#4f86e8',.6,0],['rgba(255,255,255,.28)',.16,-5]].forEach(function(r){x.strokeStyle=r[0];x.lineWidth=B*r[1];x.beginPath();p.forEach(function(q,i){x[i?'lineTo':'moveTo'](q[0],q[1]+r[2]);});x.stroke();});
    var X=p[0][0],Y=p[0][1];x.fillStyle='#2d5bb8';x.beginPath();x.arc(X,Y,B*.46,0,7);x.fill();x.fillStyle='#4f86e8';x.beginPath();x.arc(X,Y,B*.36,0,7);x.fill();
    [-1,1].forEach(function(s){var a1=X+d[0]*5+d[1]*s*7,b1=Y+d[1]*5+d[0]*s*7;x.fillStyle='#fff';x.beginPath();x.arc(a1,b1,5.5,0,7);x.fill();x.fillStyle='#111';x.beginPath();x.arc(a1+d[0]*2,b1+d[1]*2,2.8,0,7);x.fill();});
  }
  var x=a.tuval(W*B,H*B,null,ciz);
  // Dokunuş sıradaki adımı beklemez: yılan bulunduğu kareye ulaşmak üzereyse hemen, değilse kısa sürede döner
  a.yonler(function(n){
    var s=sira.length?sira[sira.length-1]:yon;if(!basladi&&n===3)return;
    if(!basladi){basladi=true;a.durum('Puan: '+puan);if(n!==yon)sira.push(n);gec=hedef;git();return;}
    if(n===s||n===(s+2)%4||sira.length>2)return;
    sira.push(n);O.gurultu(.02,1500,.12);if(sira.length===1){hedef=Math.min(hedef,MS*.35);if(gec>=hedef)git();}
  },false,.02);
  a.durum('Başlamak için oka dokun');
  function carpar(k){return k[0]<0||k[1]<0||k[0]>=W||k[1]>=H||y.some(function(p,i){return i<y.length-1&&p[0]===k[0]&&p[1]===k[1];});}
  function git(){
    if(a.bittiMi())return;
    var yn=sira.length?sira[0]:yon,k=[y[0][0]+D[yn][0],y[0][1]+D[yn][1]],ye=k[0]===yem[0]&&k[1]===yem[1],b=bas();
    // Çarpmak üzereyken son anda dönebilmek için çok kısa bir pay
    if(carpar(k)&&!sira.length&&gec<MS+pay)return;
    if(sira.length)yon=sira.shift();
    g0=b;gec=0;hedef=sira.length?MS*.45:MS;kuy=ye?y[y.length-1]:y.pop();
    if(carpar(k)||y.some(function(p){return p[0]===k[0]&&p[1]===k[1];})){a.salla();O.gurultu(.25,600,.5);y.forEach(function(p,n){a.patla(a.nokta(x,p[0]*B+15,p[1]*B+15,B),'#4f86e8',4,n*25);});a.bitti('Çarptın','Puan: '+puan+'. '+a.rekor(puan),false);return;}
    y.unshift(k);
    if(ye){var yb=a.nokta(x,yem[0]*B+15,yem[1]*B+15,B*1.3);a.patla(yb,'#e8503f',14);a.halka(yb,'#ffd24a',1.1);a.ucan(yb,'+1','#ffd24a',.9);puan++;O.ses('iyi');a.durum('Puan: '+puan);if(y.length===W*H){a.bitti('Tahtayı doldurdun!','Puan: '+puan,true);return;}yeniYem();}
  }
  a.kare(function(d){if(!basladi)return;gec+=d*1000;if(gec>=hedef)git();},function(){ciz(x);return !basladi;});
}});
