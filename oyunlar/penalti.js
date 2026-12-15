/* Penaltı: 5'er atış, eşitlikte seri devam eder. */
O.ekle({id:'penalti',ad:'Penaltı Atışları',tur:'hareket',iki:true,ikiZor:true,renk:'#2c7a45',nasil:'Kalede topu göndereceğin yere dokun. Köşeye yaklaştıkça dışarı gitme riski artar.',
ikon:'<path d="M10 62V18h80v44" fill="none" stroke="#f2f5f7" stroke-width="6"/><path d="M13 30h74M13 42h74M13 54h74M25 20v42M38 20v42M50 20v42M62 20v42M75 20v42" stroke="#f2f5f7" stroke-width="1.5" opacity=".6"/><circle cx="50" cy="80" r="13" fill="#f2f5f7"/><path d="M50 73l7 5-3 8h-8l-3-8z" fill="#20242a"/>',
basla:function(a){
  var W=1000,H=560,K={x:220,y:120,w:560,h:215},gol=[[],[]],sira=0,hal='nisan',t=0,top,kal,hedef,yz='',ipucu=null,bekle=0,P=O.parca();
  function ad(s){return a.iki?['Kırmızı','Sarı'][s]:['Sen','Bilgisayar'][s];}
  function kaleci(){return !a.iki&&sira===1;}
  function sifir(){hal='nisan';t=0;top={x:500,y:500};kal={x:500,y:270,hx:500,hy:270};yz='';
    if(kaleci()){hedef={x:K.x+40+O.rast(K.w-80),y:K.y+35+O.rast(K.h-60)};var sol=hedef.x<500;ipucu=(Math.random()<[.95,.75,.55][a.z])===sol?'sola':'sağa';}
    yaz();}
  function yaz(){a.durum(kaleci()?'Kaleci sensin. Rakip '+ipucu+' bakıyor':'Vuran: '+ad(sira));}
  var x=a.tuval(W,H,function(X,Y){
    if(hal!=='nisan')return;
    if(kaleci()){kal.hx=Math.max(K.x+25,Math.min(K.x+K.w-25,X));kal.hy=Math.max(K.y+30,Math.min(290,Y));}
    else{
      var s=[12,24,36][a.z],n=function(){return(Math.random()+Math.random()-1)*s*1.5;};
      hedef={x:Math.max(90,Math.min(910,X))+n(),y:Math.max(40,Math.min(325,Y))+n()*.7};
      var bil=Math.random()<[.22,.4,.56][a.z],yan=O.rast(3);
      kal.hx=bil?hedef.x+(Math.random()-.5)*70:[320,500,680][yan];kal.hy=bil?hedef.y:190+O.rast(90);
    }
    hal='ucus';t=0;O.gurultu(.12,900,.8);
  });
  function sonuc(){
    var disari=hedef.x<K.x+10||hedef.x>K.x+K.w-10||hedef.y<K.y+8,u=Math.hypot((hedef.x-kal.hx)/(kaleci()?[125,105,92][a.z]:[78,90,100][a.z]),(hedef.y-kal.hy)/95);
    var direk=disari&&hedef.x>K.x-16&&hedef.x<K.x+K.w+16&&hedef.y>K.y-16,iyi=!disari&&u>1;
    gol[sira].push(iyi);yz=iyi?'GOL!':disari?(direk?'Direk!':'Dışarı!'):'Kurtardı!';
    if(iyi){O.ses('kazan');P.sac(hedef.x,hedef.y,'#ffb41f',30,260);}else{O.ses('kotu');if(!disari)hedef={x:hedef.x+(hedef.x-500)*.4,y:400};}
    hal='son';bekle=1.5;a.salla();
  }
  function say(s){return gol[s].filter(Boolean).length;}
  function kontrol(){
    var n0=gol[0].length,n1=gol[1].length,s0=say(0),s1=say(1),k=null;
    if(n0<=5&&n1<=5){if(s0>s1+5-n1)k=0;if(s1>s0+5-n0)k=1;}
    if(n0===n1&&n0>=5&&s0!==s1)k=s0>s1?0:1;
    if(k!==null){a.bitti(a.iki?ad(k)+' kazandı!':k?'Bilgisayar kazandı':'Kazandın!',s0+' – '+s1,a.iki||!k);return;}
    sira=1-sira;sifir();
  }
  sifir();
  a.kare(function(d){
    t+=d;
    if(hal==='ucus'){
      var k=Math.min(1,t/.55);top.x=500+(hedef.x-500)*k;top.y=500+(hedef.y-500)*k-Math.sin(k*3.14)*26;
      var m=Math.max(0,Math.min(1,(t-.1)/.42));kal.x=500+(kal.hx-500)*m;kal.y=270+(kal.hy-270)*m;
      if(k>=1)sonuc();
    }else if(hal==='son'){bekle-=d;top.y+=(Math.min(325,hedef.y+140)-top.y)*Math.min(1,d*4);if(bekle<=0)kontrol();}
  },function(d){
    O.sabit(x,'stat',function(x){x.fillStyle=O.gecis(x,0,300,'#14202f','#2a4058');x.fillRect(0,0,W,H);
    for(var i=0;i<240;i++){x.fillStyle=['#e8503f','#ffb41f','#3d9be0','#dfe7ee','#5b6874'][i*7%5];x.globalAlpha=.5;x.beginPath();x.arc(i%40*25+(Math.floor(i/40)%2)*12+8,24+Math.floor(i/40)*27,8,0,7);x.fill();}x.globalAlpha=1;
    x.fillStyle='#1b2c3d';x.fillRect(0,190,W,60);x.fillStyle='#ffb41f';x.font='bold 26px sans-serif';x.textAlign='center';for(i=0;i<5;i++)x.fillText('PARDUS',100+i*200,228);
    for(i=0;i<8;i++){x.fillStyle=i%2?'#2f8a48':'#2a7d41';x.fillRect(0,250+i*40,W,40);}
    x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=5;x.beginPath();x.moveTo(60,H);x.lineTo(150,338);x.lineTo(850,338);x.lineTo(940,H);x.stroke();x.fillStyle='#fff';x.beginPath();x.ellipse(500,508,12,5,0,0,7);x.fill();
    x.fillStyle='rgba(10,16,22,.35)';x.fillRect(K.x,K.y,K.w,K.h);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1.5;x.beginPath();for(i=0;i<=28;i++){x.moveTo(K.x+i*20,K.y);x.lineTo(K.x+i*20,K.y+K.h);}for(i=0;i<=10;i++){x.moveTo(K.x,K.y+i*21);x.lineTo(K.x+K.w,K.y+i*21);}x.stroke();
    x.strokeStyle='#f2f5f7';x.lineWidth=13;x.lineJoin='round';x.beginPath();x.moveTo(K.x,K.y+K.h+3);x.lineTo(K.x,K.y);x.lineTo(K.x+K.w,K.y);x.lineTo(K.x+K.w,K.y+K.h+3);x.stroke();
      [90,910].forEach(function(X){var g=x.createRadialGradient(X,6,4,X,6,190);g.addColorStop(0,'rgba(255,255,230,.55)');g.addColorStop(1,'rgba(255,255,230,0)');x.fillStyle=g;x.fillRect(X-200,0,400,200);});});
    var i;if(hal==='son'&&yz==='GOL!'){x.fillStyle='#fff';for(i=0;i<9;i++){x.beginPath();x.arc(O.rast(W),10+O.rast(150),3+Math.random()*6,0,7);x.fill();}}
    // kaleci
    var e=(kal.x-500)/280,hv=Math.max(0,(270-kal.y)/130);x.save();x.translate(kal.x,kal.y);x.rotate(e*1.15);x.lineCap='round';
    x.strokeStyle='#16222e';x.lineWidth=17;x.beginPath();x.moveTo(-10,22);x.lineTo(-17,62);x.moveTo(10,22);x.lineTo(17,62);x.stroke();
    x.strokeStyle='#f58a3c';x.lineWidth=15;x.beginPath();x.moveTo(-18,-20);x.lineTo(-40-hv*4,-32-hv*38-Math.abs(e)*26);x.moveTo(18,-20);x.lineTo(40+hv*4,-32-hv*38-Math.abs(e)*26);x.stroke();
    x.fillStyle='#f58a3c';O.kutu(x,-23,-32,46,60,12);x.fill();x.fillStyle='#16222e';x.font='bold 24px sans-serif';x.fillText('1',0,6);x.fillStyle='#f0c9a0';x.beginPath();x.arc(0,-48,16,0,7);x.fill();x.fillStyle='#3b2416';x.beginPath();x.arc(0,-52,16,3.2,6.3);x.fill();
    x.fillStyle='#3fbf7f';[-1,1].forEach(function(s){x.beginPath();x.arc(s*(41+hv*4),-35-hv*38-Math.abs(e)*26,11,0,7);x.fill();});x.restore();
    // top
    var r=hal==='nisan'?24:24-9*Math.min(1,t/.55);if(hal==='son')r=15;x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(top.x,hal==='nisan'?522:Math.max(340,top.y+r),r,r*.35,0,0,7);x.fill();
    x.save();x.translate(top.x,top.y);x.rotate(hal==='ucus'?t*14:0);O.kure(x,0,0,r,'#f7f8f9');x.fillStyle='#20242a';x.beginPath();for(i=0;i<5;i++)x.lineTo(Math.cos(i*1.257-1.57)*r*.4,Math.sin(i*1.257-1.57)*r*.4);x.fill();for(i=0;i<5;i++){x.beginPath();x.arc(Math.cos(i*1.257-1.57)*r*.9,Math.sin(i*1.257-1.57)*r*.9,r*.2,0,7);x.fill();}x.restore();
    if(hal==='nisan'&&kaleci()){x.fillStyle='rgba(10,16,22,.8)';O.kutu(x,250,425,500,48,12);x.fill();x.fillStyle='#f2f5f7';x.font='bold 24px sans-serif';x.fillText('Atlamak istediğin yere dokun',500,457);}
    [0,1].forEach(function(s){
      var X=s?W-320:20;x.fillStyle='rgba(10,16,22,.82)';O.kutu(x,X,14,300,62,12);x.fill();x.fillStyle=s?'#ffb41f':'#e8503f';x.font='bold 21px sans-serif';x.textAlign='left';x.fillText(ad(s)+'  '+say(s),X+16,38);
      var n=Math.max(5,gol[s].length),b=gol[s].slice(-8);for(var i=0;i<Math.min(8,n);i++){x.fillStyle=b[i]===undefined?'#3a5166':b[i]?'#3fbf7f':'#e8503f';x.beginPath();x.arc(X+26+i*34,57,10,0,7);x.fill();}x.textAlign='center';});
    P.ciz(x,d);
    if(yz){x.font='bold 96px sans-serif';x.lineWidth=12;x.strokeStyle='#0a1016';x.strokeText(yz,500,450);x.fillStyle=yz==='GOL!'?'#ffb41f':'#f2f5f7';x.fillText(yz,500,450);}
    return hal==='nisan';
  });
}});
