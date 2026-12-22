/* Mangala: 2×6 kuyu, 4'er taş, Türk mangalası kuralları. 0-5 alt sıra, 6 alt hazine, 7-12 üst sıra, 13 üst hazine. */
(function(){
function dagit(s,i){ // adımları da döndürür ki ekranda taş taş gösterilsin
  var k=s.k.slice(),ben=s.sira,hz=ben?13:6,el=k[i],adim=[],j=i;
  if(el===1)k[i]=0;else{k[i]=1;el--;}
  adim.push(k.slice());
  while(el>0){j=(j+1)%14;if(j===(ben?6:13))continue;k[j]++;el--;adim.push(k.slice());}
  var benim=ben?j>6&&j<13:j<6,sira=1-ben;
  if(j===hz)sira=ben;
  else if(!benim&&k[j]%2===0){k[hz]+=k[j];k[j]=0;}
  else if(benim&&k[j]===1&&k[12-j]){k[hz]+=1+k[12-j];k[j]=k[12-j]=0;}
  var a=0,b=0;for(var n=0;n<6;n++){a+=k[n];b+=k[7+n];}
  // Taşı biten, karşıda kalan taşları da alır
  if(!a||!b){k[a?13:6]+=a+b;for(n=0;n<6;n++)k[n]=k[7+n]=0;}
  adim.push(k.slice());return{s:{k:k,sira:sira},adim:adim};
}
var K={
  hamleler:function(s){var h=[];for(var i=0;i<6;i++){var j=s.sira*7+i;if(s.k[j])h.push(j);}return h;},
  oyna:function(s,i){return dagit(s,i).s;},
  kazanan:function(s){var t=0;for(var i=0;i<6;i++)t+=s.k[i]+s.k[7+i];return t?null:s.k[6]===s.k[13]?-1:s.k[6]>s.k[13]?0:1;},
  puan:function(s){var d=(s.k[6]-s.k[13])*4;for(var i=0;i<6;i++)d+=s.k[i]-s.k[7+i];return s.sira?-d:d;}
};
O.mangalaK=K;
O.ekle({id:'mangala',ad:'Mangala',tur:'masa',iki:true,renk:'#8a5428',nasil:'Kendi sırandan bir kuyuya dokun, taşlar dağılsın. Son taş hazinene düşerse bir daha oynarsın.',
ikon:'<rect x="4" y="24" width="92" height="52" rx="16" fill="#5d3417"/><g fill="#2e180a"><circle cx="32" cy="38" r="8"/><circle cx="50" cy="38" r="8"/><circle cx="68" cy="38" r="8"/><circle cx="32" cy="62" r="8"/><circle cx="50" cy="62" r="8"/><circle cx="68" cy="62" r="8"/><rect x="9" y="32" width="12" height="36" rx="6"/><rect x="79" y="32" width="12" height="36" rx="6"/></g><g fill="#ffb41f"><circle cx="30" cy="37" r="3"/><circle cx="35" cy="41" r="3"/><circle cx="68" cy="60" r="3"/><circle cx="85" cy="44" r="3"/><circle cx="85" cy="54" r="3"/></g><circle cx="50" cy="62" r="3" fill="#3d9be0"/>',
basla:function(a){
  var W=1000,H=420,M,gos=null,vurgu=-1,RN=['#e8503f','#ffb41f','#3d9be0','#3fbf7f','#e8edf1','#9a78e8'];
  var ters=a.mac&&a.mac.ben===1; // kendi sıran hep altta
  function yer(i){if(ters)i=(i+7)%14;return i===6?{x:930,y:210}:i===13?{x:70,y:210}:i<6?{x:195+i*122,y:300}:{x:195+(12-i)*122,y:120};}
  var x=a.tuval(W,H,function(X,Y){
    if(!M||M.kilitli||gos)return;
    for(var i=0;i<14;i++){var p=yer(i);if(i!==6&&i!==13&&Math.abs(X-p.x)<60&&Math.abs(Y-p.y)<88&&K.hamleler(M.s).indexOf(i)>=0){M.oyna(i);return;}}
  },ciz);
  function ciz(x){
    if(!M)return;var k=gos||M.s.k,h=M.kilitli||gos?[]:K.hamleler(M.s);
    var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#a8693a');g.addColorStop(.5,'#8a5128');g.addColorStop(1,'#6a3a1a');x.fillStyle=g;O.kutu(x,0,0,W,H,50);x.fill();
    x.strokeStyle='rgba(0,0,0,.13)';x.lineWidth=3;for(var i=0;i<9;i++){x.beginPath();x.moveTo(20,30+i*45);x.bezierCurveTo(300,10+i*50,600,60+i*42,W-20,28+i*46);x.stroke();}
    for(i=0;i<14;i++){
      var p=yer(i),hz=i===6||i===13;x.fillStyle=h.indexOf(i)>=0?'#ffb41f':vurgu===i?'#f2f5f7':'#5a2f12';
      if(hz){O.kutu(x,p.x-49,p.y-154,98,308,48);x.fill();x.fillStyle='#371b09';O.kutu(x,p.x-44,p.y-149,88,298,44);x.fill();}
      else{x.beginPath();x.arc(p.x,p.y,56,0,7);x.fill();var r=x.createRadialGradient(p.x,p.y+14,6,p.x,p.y,52);r.addColorStop(0,'#5d3214');r.addColorStop(1,'#2b1406');x.fillStyle=r;x.beginPath();x.arc(p.x,p.y,51,0,7);x.fill();}
      var n=k[i];for(var j=0;j<Math.min(n,hz?40:18);j++){var A=j*2.4,R=hz?0:Math.min(34,9.5*Math.sqrt(j));O.kure(x,hz?p.x-27+j%4*18:p.x+Math.cos(A)*R,hz?p.y+118-Math.floor(j/4)*23:p.y+Math.sin(A)*R,hz?9.5:10,RN[(j*5+i)%6]);}
      var ty=hz?p.y-112:p.y>210?p.y+84:p.y-68;x.fillStyle='rgba(20,9,3,.8)';O.kutu(x,p.x-25,ty-20,50,32,10);x.fill();x.fillStyle='#fff';x.font='bold 25px sans-serif';x.textAlign='center';x.fillText(n,p.x,ty+5);
    }
  }
  M=a.masa({K:K,s:{k:[4,4,4,4,4,4,0,4,4,4,4,4,4,0],sira:0},adlar:['Alt sıra','Üst sıra'],d:[1,4,10],ciz:function(m){M=m;ciz(x);},ek:function(s){return s.k[6]+' – '+s.k[13];}});
  var asil=M.oyna;
  M.oyna=function(i){
    if(a.mac&&M.s.sira===a.mac.ben){a.mac.gonder(i);M.gitti=true;} // karşı tahta canlandırmanın bitmesini beklemesin
    var d=dagit(M.s,i).adim,n=0;M.kilitli=true;
    (function ilerle(){
      if(n<d.length){var once=n?d[n-1]:M.s.k;vurgu=-1;d[n].forEach(function(v,q){if(v>once[q])vurgu=q;});gos=d[n++];ciz(x);O.nota(300+n*22,.05);a.sure(ilerle,n===d.length?320:190);}
      else{gos=null;vurgu=-1;var e=M.s,s0=e.sira;asil(i);[6,13].forEach(function(q){var f=M.s.k[q]-e.k[q],p=yer(q),n=a.nokta(x,p.x,p.y,80);if(f>0)a.ucan(n,'+'+f,'#ffd24a',f>1?1:.7);if(f>1){a.patla(n,'#ffd24a',Math.min(26,8+f*2));a.halka(n,'#ffd24a',1.5);O.ses('iyi');}});if(M.s.sira===s0&&K.kazanan(M.s)===null)a.ucan(a.nokta(x,500,210,90),'Bir daha!','#fff',.8,150);}
    })();
  };
}});
})();
