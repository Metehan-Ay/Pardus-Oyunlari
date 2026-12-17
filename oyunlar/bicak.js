/* Bıçak Atma: dönen hedefe bıçakları birbirine değdirmeden sapla. Her beşinci hedef özel biçimli ve daha oynaktır. */
(function(){
var M=Math,PI2=M.PI*2;
// Dönüş düzenleri: zamana göre hız çarpanı
var DUZ=[function(){return 1;},function(t){return M.sin(t*.9)*1.5;},function(t){return t%4<2.6?1.15:-.8;},function(t){return .35+M.abs(M.sin(t*1.1))*1.5;},function(t){return t%3.2<.55?0:1.35;},function(t){return M.cos(t*.7)+M.cos(t*1.9)*.9;}];
var HED=[['Kütük','#d9a868','#a8713a','#6b4220'],['Peynir','#ffe48a','#f2c03a','#b5800f'],['Karpuz','#ff8a7a','#e0303a','#1f7a3a'],['Kalkan','#cfdbe6','#7f94a8','#3c4c5c'],['Simit','#f0b562','#c9772b','#7a3f12']];
function bicak(x,b){ // ucu (0,0), sapı aşağıda; b: boy
  var g=x.createLinearGradient(-9,0,9,0);g.addColorStop(0,'#f6fafd');g.addColorStop(.48,'#cfdae4');g.addColorStop(.52,'#94a5b5');g.addColorStop(1,'#66788a');
  x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(9,14,9,30);x.lineTo(9,58);x.lineTo(-9,58);x.lineTo(-9,30);x.quadraticCurveTo(-9,14,0,0);x.fillStyle=g;x.fill();x.strokeStyle='#2b3743';x.lineWidth=1.6;x.stroke();
  O.kutu(x,-13,56,26,8,3);x.fillStyle='#e0b04a';x.fill();x.stroke();
  g=x.createLinearGradient(-8,0,8,0);g.addColorStop(0,'#e8604a');g.addColorStop(.5,'#b52e22');g.addColorStop(1,'#701610');O.kutu(x,-8,64,16,40,6);x.fillStyle=g;x.fill();x.stroke();
  x.fillStyle='#ffd98a';[74,84,94].forEach(function(Y){x.beginPath();x.arc(0,Y,2.2,0,7);x.fill();});
}
function hedefCiz(x,k,R){
  var h=HED[k],g,i;x.save();
  g=x.createRadialGradient(-R*.3,-R*.35,R*.1,0,0,R);g.addColorStop(0,h[1]);g.addColorStop(.8,h[2]);g.addColorStop(1,h[3]);
  x.beginPath();x.arc(0,0,R,0,7);x.fillStyle=g;x.fill();
  if(k===0){x.strokeStyle='rgba(90,50,20,.5)';for(i=1;i<6;i++){x.lineWidth=2+i%2;x.beginPath();for(var A=0;A<=6.3;A+=.2)x.lineTo(M.cos(A)*R*(i/6.4)*(1+M.sin(A*3+i)*.035),M.sin(A)*R*(i/6.4)*(1+M.cos(A*2+i)*.04));x.stroke();}x.lineWidth=R*.12;x.strokeStyle='#5a3518';x.beginPath();x.arc(0,0,R*.94,0,7);x.stroke();x.lineWidth=2;x.strokeStyle='rgba(255,220,170,.25)';for(i=0;i<40;i++){x.beginPath();x.moveTo(M.cos(i*.157)*R*.89,M.sin(i*.157)*R*.89);x.lineTo(M.cos(i*.157)*R*.98,M.sin(i*.157)*R*.98);x.stroke();}}
  if(k===1)[[-.4,-.3,.2],[.35,-.45,.13],[.45,.3,.22],[-.2,.5,.16],[0,0,.12],[-.65,.2,.1]].forEach(function(p){x.beginPath();x.arc(p[0]*R,p[1]*R,p[2]*R,0,7);x.fillStyle='#c9931c';x.fill();x.beginPath();x.arc(p[0]*R+2,p[1]*R+4,p[2]*R*.88,0,7);x.fillStyle='#e0a928';x.fill();});
  if(k===2){x.lineWidth=R*.09;x.strokeStyle='#1f7a3a';x.beginPath();x.arc(0,0,R*.955,0,7);x.stroke();x.lineWidth=R*.05;x.strokeStyle='#e9f6cf';x.beginPath();x.arc(0,0,R*.885,0,7);x.stroke();x.fillStyle='#2a1512';for(i=0;i<18;i++){x.save();x.rotate(i*2.4);x.translate(0,-R*(.28+.45*((i*7%18)/18)));x.beginPath();x.ellipse(0,0,R*.022,R*.045,0,0,7);x.fill();x.restore();}}
  if(k===3){x.lineWidth=R*.1;x.strokeStyle='#e0b04a';x.beginPath();x.arc(0,0,R*.93,0,7);x.stroke();x.strokeStyle='#55687a';x.lineWidth=5;x.beginPath();x.arc(0,0,R*.6,0,7);x.stroke();x.fillStyle='#e0b04a';x.beginPath();for(i=0;i<16;i++){var r=i%2?R*.2:R*.5;x.lineTo(M.cos(i*PI2/16)*r,M.sin(i*PI2/16)*r);}x.fill();for(i=0;i<12;i++){x.beginPath();x.arc(M.cos(i*PI2/12)*R*.93,M.sin(i*PI2/12)*R*.93,R*.03,0,7);x.fillStyle='#7a5512';x.fill();}}
  if(k===4){x.fillStyle='#fff0c0';for(i=0;i<70;i++){x.save();x.rotate(i*2.4);x.translate(0,-R*(.52+.4*((i*11%70)/70)));x.rotate(i);x.beginPath();x.ellipse(0,0,R*.018,R*.036,0,0,7);x.fill();x.restore();}x.globalCompositeOperation='destination-out';x.beginPath();x.arc(0,0,R*.36,0,7);x.fill();x.globalCompositeOperation='source-over';x.strokeStyle='#6b360e';x.lineWidth=5;x.beginPath();x.arc(0,0,R*.37,0,7);x.stroke();}
  x.strokeStyle='rgba(25,12,5,.7)';x.lineWidth=3;x.beginPath();x.arc(0,0,R-1,0,7);x.stroke();x.restore();
}
function elma(x){x.fillStyle='#5c3a1c';x.fillRect(-1.5,-24,3,9);var g=x.createRadialGradient(-6,-6,2,0,0,17);g.addColorStop(0,'#ff9a8a');g.addColorStop(.5,'#e0303a');g.addColorStop(1,'#8c121c');x.fillStyle=g;x.beginPath();x.arc(0,0,16,0,7);x.fill();x.strokeStyle='#4a0a10';x.lineWidth=1.6;x.stroke();x.fillStyle='#5fbf55';x.beginPath();x.ellipse(7,-19,7,3.5,-.5,0,7);x.fill();x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.ellipse(-6,-7,4,2.4,-.6,0,7);x.fill();}
O.ekle({id:'bicak',ad:'Bıçak Atma',tur:'hareket',renk:'#5b3a6e',nasil:'Dokununca bıçak fırlar. Bütün bıçakları dönen hedefe sapla, saplanmış bir bıçağa çarptırma. Elmalar fazladan puan verir.',
ikon:'<circle cx="50" cy="38" r="30" fill="#a8713a"/><circle cx="50" cy="38" r="20" fill="none" stroke="#6b4220" stroke-width="3"/><circle cx="50" cy="38" r="9" fill="none" stroke="#6b4220" stroke-width="3"/><path d="M50 56l6 12v12H44V68z" fill="#dfe8ef"/><path d="M43 80h14v4H43z" fill="#e0b04a"/><path d="M46 84h8v13h-8z" fill="#b52e22"/><path d="M18 14l12 8-5 7-12-9z" fill="#dfe8ef"/><path d="M13 20L3 12l5-6 10 8z" fill="#b52e22"/>',
basla:function(a){
  var W=1000,H=640,CX=500,CY=246,R=148,UC=24,puan=0,bol=0,kal=0,top=0,sap=[],elm=[],A=0,t=0,ucan=null,kirik=[],hal='oyna',sarsV=0,duz,hz,yon=1,gel=0,dus=null,ES=[.175,.195,.215][a.z],SUR=.085,k=0;
  var x=a.tuval(W,H,at);
  function don(T){return hz*duz(T)*yon;}
  function kur(){
    bol++;var oz=bol%5===0;k=oz?1+(bol/5-1)%4:0;sap=[];elm=[];top=kal=M.min([11,12,13][a.z],[5,6,7][a.z]+M.floor(bol*.55)%6+(oz?1:0));
    duz=DUZ[bol<3?0:oz?2+O.rast(4):O.rast(M.min(DUZ.length,1+M.floor(bol/2)))];hz=([1.5,1.95,2.4][a.z]+M.min(bol,24)*.045)*(oz?1.12:1);yon=O.rast(2)?1:-1;t=0;gel=0;hal='oyna';
    var n=bol<2?0:M.min(4,O.rast(2+a.z)+(bol>6?1:0)),bas=Math.random()*6,i;for(i=0;i<n;i++)sap.push({a:bas+i*PI2/n+.2,e:1});
    for(i=0;i<1+O.rast(2+(oz?2:0));i++){var b=Math.random()*PI2;if(sap.every(function(q){return fark(q.a,b)>.34;})&&elm.every(function(q){return fark(q,b)>.5;}))elm.push(b);}
    yaz();
  }
  function fark(p,q){var f=M.abs((p-q)%PI2);return f>M.PI?PI2-f:f;}
  function yaz(){a.durum('Puan: '+puan+' &nbsp; Hedef: '+bol);}
  function at(){if(hal!=='oyna'||kal<=0||ucan&&ucan.t<.6||gel<.8)return;ucan={t:M.min(.6,a.pay/SUR*.6)};kal--;O.gurultu(.07,2600,.2);}
  function vardi(){
    ucan=null;var b=M.PI/2-A,carp=sap.some(function(q){return fark(q.a,b)<ES;}),n=a.nokta(x,CX,CY+R,70);
    if(carp){hal='bitti';dus={x:CX,y:CY+R-UC,u:(Math.random()-.5)*500,v:-250,a:0,w:9+O.rast(6)};a.patla(n,'#dfe8ef',26);O.gurultu(.2,3200,.6);O.nota(1900,.12);O.nota(1500,.2,.05);a.salla();a.bitti('Bıçak bıçağa çarptı','Puan: '+puan+', hedef: '+bol+'. '+a.rekor(puan),bol>7,1300);return;}
    sap.push({a:b});puan++;sarsV=1;O.gurultu(.07,420,.7);O.nota(150,.08);a.patla(n,HED[k][1],9);
    elm=elm.filter(function(q){if(fark(q,b)>.24)return true;puan+=3;a.patla(n,'#ff6a5a',22);a.ucan(n,'+3','#ff9a8a',.8);O.nota(880,.14);O.nota(1180,.2,.07);return false;});
    if(!kal){hal='kir';puan+=k?5:2;dagit();a.ucan(a.nokta(x,CX,CY,90),k?'Harika! +5':'+2','#ffd24a',k?1:.8);O.gurultu(.4,700,.8);[523,659,784].forEach(function(f,i){O.nota(f,.16,i*.07);});a.sure(kur,850);}
    yaz();
  }
  // Hedef parçalara ayrılır, bıçaklar savrulur
  function dagit(){var n=a.nokta(x,CX,CY,150);a.patla(n,HED[k][1],34);a.halka(n,'#fff3d0',1.5);a.salla();
    kirik=O.dizi(7,function(i){var b=A+i*PI2/7+.4;return{p:i,x:CX,y:CY,a:A,u:M.cos(b)*260,v:M.sin(b)*260-220,w:(Math.random()-.5)*7};}).concat(sap.map(function(q){var b=A+q.a;return{b:1,x:CX+M.cos(b)*(R-UC),y:CY+M.sin(b)*(R-UC),a:b-M.PI/2,u:M.cos(b)*380,v:M.sin(b)*300-260,w:(Math.random()-.5)*14};}));sap=[];elm=[];}
  kur();
  a.kare(function(d){
    if(hal==='oyna'){t+=d;gel=M.min(1,gel+d*4);A+=don(t)*d;if(ucan){ucan.t+=d/SUR;if(ucan.t>=1)vardi();}}
    sarsV=M.max(0,sarsV-d*9);
    kirik=kirik.filter(function(q){q.v+=1500*d;q.x+=q.u*d;q.y+=q.v*d;q.a+=q.w*d;return q.y<H+200;});
  },function(d){
    if(dus){dus.v+=1600*d;dus.x+=dus.u*d;dus.y+=dus.v*d;dus.a+=dus.w*d;}
    O.sabit(x,'fon',function(x){
      x.fillStyle=O.gecis(x,0,H,'#3a2450','#150c22');x.fillRect(0,0,W,H);
      // Sahne perdesi ve ışık
      for(var i=0;i<2;i++)for(var j=0;j<5;j++){var X=i?W-(j+1)*34:j*34,g=x.createLinearGradient(X,0,X+34,0);g.addColorStop(0,'#7a1c34');g.addColorStop(.5,'#b8324c');g.addColorStop(1,'#5a1026');x.fillStyle=g;x.beginPath();x.moveTo(X,0);x.lineTo(X+34,0);x.lineTo(X+34+(i?6:-6)*j*.4,H);x.lineTo(X+(i?6:-6)*j*.4,H);x.fill();}
      x.fillStyle='#e0b04a';x.fillRect(0,0,W,9);var g2=x.createRadialGradient(CX,CY,30,CX,CY,380);g2.addColorStop(0,'rgba(255,214,150,.4)');g2.addColorStop(1,'rgba(255,214,150,0)');x.fillStyle=g2;x.fillRect(0,0,W,H);
      x.fillStyle=O.gecis(x,560,H,'#6b4426','#2e1a0d');x.fillRect(0,590,W,50);x.fillStyle='rgba(255,220,170,.2)';x.fillRect(0,590,W,3);
    });
    function bic(X,Y,b,o){x.save();x.translate(X,Y);x.rotate(b);if(o)x.globalAlpha=o;O.damga(x,'bic',34,220,function(x){bicak(x);},0,0);x.restore();}
    if(hal!=='kir'){
      var o=.55+.45*gel,SY=CY-sarsV*9;
      x.save();x.translate(CX,SY);x.scale(o,o);x.globalAlpha=gel;
      sap.forEach(function(q){var b=A+q.a;bic(M.cos(b)*(R-UC),M.sin(b)*(R-UC),b-M.PI/2);});
      elm.forEach(function(q){var b=A+q;x.save();x.translate(M.cos(b)*(R+13),M.sin(b)*(R+13));x.rotate(b+M.PI/2);O.damga(x,'elma',40,56,elma,0,0);x.restore();});
      x.rotate(A);O.damga(x,'hed'+k,R*2+8,R*2+8,function(x){hedefCiz(x,k,R);},0,0);x.restore();
      if(sarsV>0){x.globalAlpha=sarsV*.35;x.fillStyle='#fff';x.beginPath();x.arc(CX,SY,R,0,7);x.fill();x.globalAlpha=1;}
    }
    kirik.forEach(function(q){if(q.b){bic(q.x,q.y,q.a);return;}x.save();x.translate(q.x,q.y);x.rotate(q.a);x.beginPath();x.moveTo(0,0);x.arc(0,0,R,q.p*PI2/7,(q.p+1)*PI2/7);x.closePath();x.clip();O.damga(x,'hed'+k,R*2+8,R*2+8,function(x){hedefCiz(x,k,R);},0,0);x.restore();});
    // Bekleyen ve uçan bıçak
    var Y0=512,Y1=CY+R-UC;
    if(ucan){var u=M.min(1,ucan.t),Y=Y0+(Y1-Y0)*u;x.globalAlpha=.35;x.drawImage(O.isik('#cfe4ff'),CX-10,Y+60,20,150*(1-u)+40);x.globalAlpha=1;bic(CX,Y,0);}
    else if(kal>0&&hal==='oyna')bic(CX,Y0+(1-gel)*90,0);
    if(dus)bic(dus.x,dus.y,dus.a);
    // Kalan bıçaklar solda dizili durur
    for(var i=0;i<top;i++){x.save();x.translate(292,560-i*32);x.rotate(M.PI/2);x.scale(.62,.62);x.globalAlpha=i<kal?1:.22;O.damga(x,i<kal?'bic':'bicB',34,220,i<kal?function(x){bicak(x);}:function(x){x.globalAlpha=1;bicak(x);x.globalCompositeOperation='source-atop';x.fillStyle='#0a0612';x.fillRect(-20,0,40,110);},0,0);x.restore();}
    // Beşlik ilerleme: son nokta özel hedef
    for(i=0;i<5;i++){var n=(bol-1)%5,X=CX-80+i*40;x.beginPath();x.arc(X,34,i===4?13:9,0,7);x.fillStyle=i<n?'#ffd24a':i===n?'#fff':'rgba(255,255,255,.2)';x.fill();if(i===4){x.strokeStyle='#e8503f';x.lineWidth=3;x.stroke();}}
  });
}});
})();
