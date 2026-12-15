/* Kızma Birader: tek kişide üç bilgisayar rakip, iki kişide karşılıklı. */
(function(){
var Y=[[4,0],[4,1],[4,2],[4,3],[4,4],[3,4],[2,4],[1,4],[0,4],[0,5],[0,6],[1,6],[2,6],[3,6],[4,6],[4,7],[4,8],[4,9],[4,10],[5,10],[6,10],[6,9],[6,8],[6,7],[6,6],[7,6],[8,6],[9,6],[10,6],[10,5],[10,4],[9,4],[8,4],[7,4],[6,4],[6,3],[6,2],[6,1],[6,0],[5,0]];
var EV=[[[5,1],[5,2],[5,3],[5,4]],[[1,5],[2,5],[3,5],[4,5]],[[5,9],[5,8],[5,7],[5,6]],[[9,5],[8,5],[7,5],[6,5]]];
var US=[[0.6,0.6],[0.6,8.4],[8.4,8.4],[8.4,0.6]],RN=['#e8503f','#3d9be0','#ffb41f','#3fbf7f'],AD=['Kırmızı','Mavi','Sarı','Yeşil'];
var ZAR=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
O.ekle({id:'kizma',ad:'Kızma Birader',tur:'masa',iki:true,renk:'#a33f3f',nasil:'Zara dokun, sonra piyonunu seç. 6 gelince piyon çıkar ve bir daha atarsın.',
ikon:'<rect x="10" y="10" width="80" height="80" rx="8" fill="#f2f5f7"/><path d="M10 10h30v30H10z" fill="#e8503f"/><path d="M60 10h30v30H60z" fill="#3d9be0"/><path d="M60 60h30v30H60z" fill="#ffb41f"/><path d="M10 60h30v30H10z" fill="#3fbf7f"/><rect x="38" y="38" width="24" height="24" rx="5" fill="#20242a"/><g fill="#fff"><circle cx="44" cy="44" r="2.500"/><circle cx="56" cy="44" r="2.500"/><circle cx="50" cy="50" r="2.500"/><circle cx="44" cy="56" r="2.500"/><circle cx="56" cy="56" r="2.500"/></g>',
basla:function(a){
  var B=60,W=11*B,oyn=a.iki?[0,2]:[0,1,2,3],p=RN.map(function(){return[-1,-1,-1,-1];}),s=0,zar=0,hal='zar',hak=3,don=0,anim=null,sec=[];
  function insan(){return a.iki||s===0;}
  function yer(c,n,i){if(n<0)return[US[c][0]+(i>1?1:0),US[c][1]+(i%2)];if(n>39)return EV[c][n-40];return Y[(n+c*10)%40];}
  function hamleler(){var h=[];p[s].forEach(function(n,i){var y=n<0?(zar===6?0:-1):n+zar;if(y<0||y>43||p[s].indexOf(y)>=0)return;h.push(i);});return h;}
  function rakip(y,c){if(y>39)return null;var k=(y+c*10)%40;for(var q=0;q<4;q++)if(q!==c&&oyn.indexOf(q)>=0)for(var i=0;i<4;i++)if(p[q][i]>=0&&p[q][i]<40&&(p[q][i]+q*10)%40===k)return[q,i];return null;}
  function yaz(t){a.durum((a.iki||s?AD[s]:'Sen')+': '+t);}
  function at(){if(hal!=='zar')return;hal='doner';don=.55;O.gurultu(.3,1500,.35);}
  function oyna(i){
    var n=p[s][i],y=n<0?0:n+zar,yol=[yer(s,n,i)];if(n<0)yol.push(yer(s,0,i));else for(var k=n+1;k<=y;k++)yol.push(yer(s,k,i));
    hal='yurur';sec=[];anim={i:i,yol:yol,t:0,y:y};
  }
  function bitir(){
    var r=rakip(anim.y,s);if(r){var kq=yer(s,anim.y,anim.i),kn=a.nokta(x,(kq[1]+.5)*B,(kq[0]+.5)*B,60);a.patla(kn,RN[r[0]],26);a.halka(kn,'#fff',1.6);a.ucan(kn,'Kırdı!','#fff',.75);p[r[0]][r[1]]=-1;O.gurultu(.25,500,.6);a.salla();}
    p[s][anim.i]=anim.y;if(anim.y>39){var eq=yer(s,anim.y,0);a.patla(a.nokta(x,(eq[1]+.5)*B,(eq[0]+.5)*B,50),'#ffd24a',18);O.ses('iyi');}anim=null;
    if(p[s].every(function(n){return n>39;})){a.bitti(a.iki?AD[s]+' kazandı!':s?AD[s]+' bilgisayar kazandı':'Kazandın!','Dört piyon da eve girdi.',a.iki||!s);hal='son';return;}
    if(zar===6){hak=1;bekle();}else gec();
  }
  function gec(){s=oyn[(oyn.indexOf(s)+1)%oyn.length];hak=p[s].every(function(n){return n<0||n>39;})?3:1;bekle();}
  function bekle(){hal='zar';sec=[];yaz(insan()?'zara dokun':'oynuyor');if(!insan())a.sure(at,480);}
  function geldi(){
    zar=1+O.rast(6);O.nota(260+zar*40,.1);var h=hamleler();
    if(!h.length){hak--;yaz(zar+' geldi');hal='ara';a.sure(hak>0&&zar!==6?bekle:gec,700);return;}
    if(!insan()){hal='ara';a.sure(function(){oyna(akil(h));},420);return;}
    hal='sec';sec=h;yaz(zar+' geldi, piyon seç');if(h.length===1)a.sure(function(){if(hal==='sec')oyna(h[0]);},380);
  }
  function akil(h){
    if(a.z===0&&Math.random()<.6)return O.sec(h);
    var en=-1e9,iyi=h[0];h.forEach(function(i){
      var n=p[s][i],y=n<0?0:n+zar,u=y*.6+Math.random();if(rakip(y,s))u+=60+(p[rakip(y,s)[0]][rakip(y,s)[1]]);if(y>39)u+=35;if(n<0)u+=30;
      if(a.z>1&&y<40)[0,1].forEach(function(g){var kk=((g?n:y)+s*10)%40;if(n<0&&g)return;oyn.forEach(function(q){if(q!==s)p[q].forEach(function(m){if(m<0||m>39)return;var f=(kk-(m+q*10)%40+40)%40;if(f>0&&f<7)u+=g?14:-(8+y*.5);});});});
      if(u>en){en=u;iyi=i;}});return iyi;
  }
  function dokun(X,Yy){
    if(!insan())return;if(hal==='zar'){at();return;}
    if(hal==='sec'){var en=70,iyi=-1;sec.forEach(function(i){var q=yer(s,p[s][i],i),u=Math.hypot((q[1]+.5)*B-X,(q[0]+.5)*B-Yy);if(u<en){en=u;iyi=i;}});if(iyi>=0)oyna(iyi);}
  }
  function piyon(x,X,Yy,c,r){x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(X+3,Yy+15,17,8,0,0,7);x.fill();x.fillStyle=O.gecis(x,Yy-26,Yy+18,RN[c],'#1a1f26');x.beginPath();x.moveTo(X-16,Yy+14);x.quadraticCurveTo(X-5,Yy+2,X-6,Yy-9);x.lineTo(X+6,Yy-9);x.quadraticCurveTo(X+5,Yy+2,X+16,Yy+14);x.quadraticCurveTo(X,Yy+22,X-16,Yy+14);x.fill();O.kure(x,X,Yy-15,11,RN[c]);}
  var x=a.tuval(W,W,dokun);
  a.kare(function(d){
    if(don>0){don-=d;if(don<=0)geldi();}
    if(anim){var once=Math.floor(anim.t);anim.t+=d*8;if(Math.floor(anim.t)>once)O.nota(420,.04);if(anim.t>=anim.yol.length-1)bitir();}
  },function(){
    O.sabit(x,'tahta',function(x){x.fillStyle='#e9e2d0';x.fillRect(0,0,W,W);
    US.forEach(function(u,c){var X=c===1||c===2?7*B:0,Yy=c>1?7*B:0;x.fillStyle=RN[c];O.kutu(x,X+8,Yy+8,4*B-16,4*B-16,26);x.fill();x.fillStyle='rgba(255,255,255,.28)';O.kutu(x,X+18,Yy+18,4*B-36,4*B-36,20);x.fill();
      for(var i=0;i<4;i++){x.fillStyle='#f7f3e8';x.beginPath();x.arc((u[1]+i%2+.5)*B,(u[0]+(i>1?1:0)+.5)*B,24,0,7);x.fill();}});
    Y.forEach(function(q,i){x.fillStyle=i%10===0?RN[i/10]:'#fffdf6';x.strokeStyle='#5b5346';x.lineWidth=2.5;x.beginPath();x.arc((q[1]+.5)*B,(q[0]+.5)*B,24,0,7);x.fill();x.stroke();});
    EV.forEach(function(e,c){e.forEach(function(q){x.fillStyle=RN[c];x.globalAlpha=.75;x.beginPath();x.arc((q[1]+.5)*B,(q[0]+.5)*B,22,0,7);x.fill();x.globalAlpha=1;x.strokeStyle='#5b5346';x.stroke();});});
    });
    var l=[];oyn.forEach(function(c){p[c].forEach(function(n,i){var q=yer(c,n,i),z=0;if(anim&&c===s&&i===anim.i){var k=Math.min(anim.yol.length-2,Math.floor(anim.t)),f=Math.min(1,anim.t-k),u=anim.yol[k],v=anim.yol[k+1];q=[u[0]+(v[0]-u[0])*f,u[1]+(v[1]-u[1])*f];z=Math.sin(f*3.14)*16;}l.push([q[0],q[1],c,i,z]);});});
    l.sort(function(m,n){return m[0]-n[0];}).forEach(function(q){var X=(q[1]+.5)*B,Yy=(q[0]+.5)*B;if(q[2]===s&&sec.indexOf(q[3])>=0){x.strokeStyle='#0a1016';x.lineWidth=5;x.beginPath();x.arc(X,Yy,26+Math.sin(Date.now()/130)*3,0,7);x.stroke();}piyon(x,X,Yy-q[4],q[2]);});
    var m=W/2,z=don>0?1+Math.floor(Date.now()/60)%6:zar||6,ac=don>0?Math.sin(don*22)*.5:0;
    x.save();x.translate(m,m);x.rotate(ac);x.fillStyle=RN[s];O.kutu(x,-36,-36,72,72,16);x.fill();x.fillStyle='#fff';O.kutu(x,-29,-29,58,58,12);x.fill();x.fillStyle='#16222e';ZAR[z].forEach(function(i){x.beginPath();x.arc((i%3-1)*17,(Math.floor(i/3)-1)*17,5.5,0,7);x.fill();});x.restore();
    return hal==='zar'&&insan();
  });
  bekle();
}});
})();
