/* Şehrin görünümü. Yapılar yalnız sayıları ya da gündüz-gece değişince ayrı bir tuvale çizilir;
   her karede sadece hareket eden parçalar yenilenir. */
O.sehirCiz=function(a,x,W,H,al){
  var on=document.createElement('canvas'),c=on.getContext('2d'),anahtar='',duman=[],donen=[],OL=1;
  function rs(n){var v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v);}
  function kat(n,en){return n<=0?0:Math.min(en,1+Math.floor(Math.log(n)/Math.log(3.2)));}
  function kutu(X,Y,w,h,r){c.fillStyle=r;c.fillRect(X,Y-h,w,h);c.fillStyle='rgba(0,0,0,.2)';c.fillRect(X+w*.62,Y-h,w*.38,h);}
  function cam(X,Y,w,h,sx,sy,g,no){for(var i=0;i<sx;i++)for(var j=0;j<sy;j++){var y=rs(no*9+i*3+j*7)<(g?.65:.0);c.fillStyle=g?(y?'#ffd97a':'#26384a'):'#a9c9de';c.fillRect(X+w*(i+.28)/sx,Y-h+h*(j+.3)/sy,w*.46/sx,h*.42/sy);}}
  function ev(X,Y,s,cag,g,no){
    if(cag<3){var w=30*s,h=20*s;kutu(X,Y,w,h,['#d9b98a','#e3cfa8','#cfa882'][no%3]);c.fillStyle=cag?'#b5482f':'#9a7a45';c.beginPath();c.moveTo(X-5*s,Y-h);c.lineTo(X+w/2,Y-h-17*s);c.lineTo(X+w+5*s,Y-h);c.fill();c.fillStyle='#5b3a22';c.fillRect(X+w*.4,Y-12*s,7*s,12*s);c.fillStyle=g?'#ffd97a':'#7fa3b8';c.fillRect(X+4*s,Y-15*s,6*s,6*s);}
    else{var k=cag<6?3+no%3:5+Math.floor(rs(no)*(cag-2)),W1=(cag<6?34:38)*s,H1=k*14*s;kutu(X,Y,W1,H1,(cag<6?['#c98f6b','#d8c3a0','#a9674f','#b9b2a3']:['#7f95a8','#5d7a94','#c4ced6','#48627a'])[no%4]);cam(X,Y,W1,H1,3,k,g,no);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(X-2,Y-H1-3*s,W1+4,3*s);if(cag>6&&no%3===0){c.fillStyle='#8497a6';c.fillRect(X+W1/2-1,Y-H1-22*s,2.5,20*s);}}
  }
  function arka(s,g,aks){
    duman=[];donen=[];var n=s.adet,cag=Math.floor(s.pr/3),i,X;
    // gökyüzü
    var k=g?['#0b1430','#27365f','#4a4a78']:aks?['#34508a','#d9825f','#ffcf8f']:['#3f8fd0','#8cc5e8','#dff0f5'],gr=c.createLinearGradient(0,0,0,400);gr.addColorStop(0,k[0]);gr.addColorStop(.65,k[1]);gr.addColorStop(1,k[2]);c.fillStyle=gr;c.fillRect(0,0,W,H);
    if(g){c.fillStyle='#fff';for(i=0;i<90;i++){c.globalAlpha=.3+rs(i)*.7;c.fillRect(rs(i+.3)*W,rs(i+.6)*300,2,2);}c.globalAlpha=1;c.fillStyle='#f4f1dc';c.beginPath();c.arc(800,95,34,0,7);c.fill();c.fillStyle='rgba(0,0,0,.09)';c.beginPath();c.arc(790,88,8,0,7);c.arc(812,104,6,0,7);c.fill();}
    else{c.fillStyle='rgba(255,244,200,.35)';c.beginPath();c.arc(800,aks?250:100,62,0,7);c.fill();c.fillStyle='#fff3c4';c.beginPath();c.arc(800,aks?250:100,40,0,7);c.fill();}
    // dağlar
    [['#6d86a3',330,90,0],['#54708a',360,70,3],['#3f6a5c',395,45,7]].forEach(function(m){c.fillStyle=g?'#1b2a44':m[0];if(g&&m[3]===7)c.fillStyle='#17302f';c.beginPath();c.moveTo(0,H);for(i=0;i<=W;i+=20)c.lineTo(i,m[1]-m[2]*(Math.sin(i/130+m[3])*.6+Math.sin(i/57+m[3]*2)*.3+.3));c.lineTo(W,H);c.fill();});
    var cim=c.createLinearGradient(0,390,0,H);cim.addColorStop(0,g?'#24463a':'#6fae58');cim.addColorStop(1,g?'#16301f':'#3f7d3c');c.fillStyle=cim;c.fillRect(0,405,W,H-405);
    // deniz
    c.fillStyle=g?'#163457':'#3b8fc4';c.beginPath();c.moveTo(W,430);c.quadraticCurveTo(850,440,800,500);c.quadraticCurveTo(770,545,840,566);c.lineTo(W,570);c.fill();c.strokeStyle=g?'#2d5580':'#bfe2f0';c.lineWidth=3;c.stroke();
    // uzay üssü
    var u=kat(n[9],5);if(u){c.fillStyle='#8a939c';c.fillRect(846,404,150,9);for(i=0;i<u;i++){if(i===0){c.strokeStyle='#c8402f';c.lineWidth=3;c.beginPath();for(var j=0;j<7;j++){c.moveTo(918,404-j*17);c.lineTo(932,387-j*17);c.moveTo(932,404-j*17);c.lineTo(918,387-j*17);}c.moveTo(918,404);c.lineTo(918,285);c.moveTo(932,404);c.lineTo(932,285);c.stroke();if(s.pr<30)O.roketCiz(c,895,404,.95);}else{X=[0,952,862,976,848][i];c.fillStyle='#dfe7ee';c.beginPath();c.arc(X,404,14,3.14,6.29);c.fill();c.strokeStyle='#dfe7ee';c.beginPath();c.moveTo(X,392);c.lineTo(X+7,372);c.stroke();}}}
    // maden: soldaki tepe
    if(n[4]){c.fillStyle=g?'#3b3a40':'#8d7f72';c.beginPath();c.moveTo(0,432);c.lineTo(0,330);c.lineTo(48,296);c.lineTo(96,345);c.lineTo(150,432);c.fill();c.fillStyle='rgba(0,0,0,.15)';c.beginPath();c.moveTo(48,296);c.lineTo(96,345);c.lineTo(150,432);c.lineTo(70,432);c.fill();for(i=0;i<kat(n[4],4);i++){X=14+i*32;c.fillStyle='#5b3a22';c.fillRect(X,408,22,24);c.fillStyle='#0f1318';c.fillRect(X+4,413,14,19);}c.strokeStyle='#2b2420';c.lineWidth=2;c.beginPath();c.moveTo(0,434);c.lineTo(180,434);c.stroke();}
    // santral ve teknopark arka sırada
    for(i=0;i<kat(n[7],4);i++){X=178+i*52;c.fillStyle='#c9d2d9';c.beginPath();c.moveTo(X,432);c.quadraticCurveTo(X+13,392,X+6,352);c.lineTo(X+38,352);c.quadraticCurveTo(X+31,392,X+44,432);c.fill();c.fillStyle='rgba(0,0,0,.14)';c.beginPath();c.moveTo(X+24,432);c.lineTo(X+24,352);c.lineTo(X+38,352);c.quadraticCurveTo(X+31,392,X+44,432);c.fill();c.fillStyle='#d8503f';c.fillRect(X+6,352,32,6);duman.push([X+22,350,1.5]);}
    for(i=0;i<kat(n[8],6);i++){X=405+i*66;var h=[150,190,128,215,165,140][i];gr=c.createLinearGradient(X,0,X+46,0);gr.addColorStop(0,g?'#1f4a6b':'#7cc3e6');gr.addColorStop(1,g?'#14304a':'#3f7fa8');c.fillStyle=gr;c.beginPath();c.moveTo(X,432);c.lineTo(X,432-h);c.lineTo(X+46,432-h-(i%2?24:0));c.lineTo(X+46,432);c.fill();cam(X,432,46,h,4,Math.floor(h/15),g,i+40);}
    // evler: projeler ilerledikçe sıklaşır ve yükselir
    var es=4+s.pr;for(i=0;i<es;i++){var sr=i%2;X=170+((i*97)%610);ev(X,sr?478:452,sr?1.05:.85,cag,g,i);}
    for(i=0;i<kat(n[5],4);i++){X=188+i*92;kutu(X,520,74,30,'#8a5f52');c.fillStyle='#6b4a41';for(j=0;j<3;j++){c.beginPath();c.moveTo(X+j*25,490);c.lineTo(X+j*25+25,476);c.lineTo(X+j*25+25,490);c.fill();}c.fillStyle='#a5776a';c.fillRect(X+8,448,9,44);c.fillRect(X+24,456,9,36);duman.push([X+12,446,1]);duman.push([X+28,454,.8]);cam(X,520,74,20,6,1,g,i+90);}
    for(i=0;i<kat(n[3],4);i++){X=570+i*54;kutu(X,520,44,24,'#b9894f');c.fillStyle='#5e6a75';c.beginPath();c.moveTo(X-4,496);c.lineTo(X+22,480);c.lineTo(X+48,496);c.fill();c.fillStyle=g?'#ffb347':'#3b2a1c';c.fillRect(X+14,504,16,16);}
    for(i=0;i<kat(n[2],5);i++){X=330+i*58;c.fillStyle='#7a4f2d';c.fillRect(X+2,534,3,24);c.fillRect(X+41,534,3,24);c.fillStyle='#9a6a3d';c.fillRect(X,546,46,12);for(j=0;j<6;j++){c.fillStyle=j%2?'#f2f5f7':['#e8503f','#3d9be0','#3fbf7f','#ffb41f','#9a78e8'][i];c.beginPath();c.moveTo(X-2+j*8.4,534);c.lineTo(X+3+j*7.200,522);c.lineTo(X+10.200+j*7.200,522);c.lineTo(X+6.400+j*8.4,534);c.fill();}for(j=0;j<5;j++){c.fillStyle=['#e8503f','#ffb41f','#7fae3f'][j%3];c.beginPath();c.arc(X+8+j*7.500,545,3.5,0,7);c.fill();}}
    // liman
    var l=kat(n[6],4);if(l){c.fillStyle='#8a6a4a';c.fillRect(806,512,120,8);for(i=0;i<5;i++)c.fillRect(812+i*26,518,5,16);for(i=0;i<l;i++){X=828+i*40;c.fillStyle='#e0a020';c.fillRect(X,462,5,50);c.fillRect(X-16,462,42,5);c.strokeStyle='#e0a020';c.lineWidth=2;c.beginPath();c.moveTo(X+22,466);c.lineTo(X+22,486);c.stroke();c.fillStyle=['#e8503f','#3d9be0','#3fbf7f','#9a78e8'][i];c.fillRect(X+10,498,22,14);}}
    // tarlalar ve değirmenler ön sırada
    for(i=0;i<kat(n[0],6);i++){X=6+i%3*62;var y=470+Math.floor(i/3)*44;c.fillStyle=['#c9a23a','#7fae3f','#a8843a'][(i+1)%3];c.beginPath();c.moveTo(X+12,y);c.lineTo(X+62,y);c.lineTo(X+54,y+36);c.lineTo(X-4,y+36);c.fill();c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=2;c.beginPath();for(j=1;j<5;j++){c.moveTo(X+12+j*10,y);c.lineTo(X-4+j*11.6,y+36);}c.stroke();}
    if(n[0]){c.fillStyle='#a63a2c';c.fillRect(14,434,34,28);c.fillStyle='#6b2219';c.beginPath();c.moveTo(9,436);c.lineTo(31,418);c.lineTo(53,436);c.fill();c.fillStyle='#f2f5f7';c.fillRect(25,446,12,16);}
    for(i=0;i<kat(n[1],4);i++){X=226+i*30-(i%2)*8;y=574-(i%2)*10;X=212+i*34;c.fillStyle='#e9e2d0';c.beginPath();c.moveTo(X-9,y);c.lineTo(X-6,y-40);c.lineTo(X+6,y-40);c.lineTo(X+9,y);c.fill();c.fillStyle='#7a4f2d';c.beginPath();c.moveTo(X-8,y-40);c.lineTo(X,y-53);c.lineTo(X+8,y-40);c.fill();donen.push([X,y-42]);}
    for(i=0;i<14;i++){X=rs(i+50)*W;y=586+rs(i+70)*6;if(X>180){c.fillStyle='#5b3a22';c.fillRect(X-2,y-12,4,12);c.fillStyle=g?'#1d4a33':'#2f7a45';c.beginPath();c.arc(X,y-20,11,0,7);c.arc(X+7,y-14,8,0,7);c.fill();}}
    // yol
    c.fillStyle=cag<4?'#b58f5f':'#39424d';c.fillRect(0,594,W,46);c.fillStyle=cag<4?'rgba(0,0,0,.12)':'#e8edf1';for(i=0;i<14;i++)c.fillRect(i*76+12,615,cag<4?22:34,4);
  }
  a.kare(function(){},function(d){
    var q=al(d),s=q.s,sa=new Date().getHours(),g=sa>=19||sa<6,ak=!g&&(sa>=17||sa<7);
    var k=s.adet.map(function(n,i){return kat(n,6);}).join()+s.pr+g+ak+x.canvas.width;
    if(k!==anahtar){anahtar=k;OL=x.canvas.width/W;on.width=x.canvas.width;on.height=x.canvas.height;c.setTransform(OL,0,0,OL,0,0);arka(s,g,ak);}
    x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(on,0,0);x.restore();
    x.fillStyle=g?'rgba(160,175,210,.14)':'rgba(255,255,255,.55)';for(var i=0;i<4;i++){var X=(i*310+q.t*(5+i*2))%(W+200)-100,Y=60+i%2*55+i*9;x.beginPath();x.ellipse(X,Y,52,14,0,0,7);x.ellipse(X+12,Y-11,28,15,0,0,7);x.fill();}
    duman.forEach(function(m,j){for(var i=0;i<3;i++){var f=(q.t*.22+i/3+j*.17)%1;x.fillStyle='rgba(225,230,235,'+(.42*(1-f))+')';x.beginPath();x.arc(m[0]+f*26,m[1]-f*56,(5+f*13)*m[2],0,7);x.fill();}});
    x.strokeStyle='#5b3a22';x.lineWidth=3;donen.forEach(function(m,j){x.beginPath();for(var i=0;i<4;i++){var A=q.t*1.3+j+i*1.571;x.moveTo(m[0],m[1]);x.lineTo(m[0]+Math.cos(A)*23,m[1]+Math.sin(A)*23);}x.stroke();});
    if(s.adet[6]){X=1060-(q.t*9)%260;x.fillStyle='#a33a30';x.beginPath();x.moveTo(X-34,546);x.lineTo(X+36,546);x.lineTo(X+27,560);x.lineTo(X-27,560);x.fill();x.fillStyle='#f2f5f7';x.fillRect(X+8,532,17,14);x.fillStyle='#3d9be0';x.fillRect(X-24,537,14,9);x.fillStyle='#ffb41f';x.fillRect(X-9,537,14,9);}
    if(q.kervan){X=q.kervan.x;Y=q.kervan.y;x.fillStyle='rgba(255,210,74,'+(.28+.14*Math.sin(q.t*6))+')';x.beginPath();x.arc(X,Y-4,62,0,7);x.fill();x.fillStyle='#3d6fb5';O.kutu(x,X-46,Y-26,62,38,6);x.fill();x.fillStyle='#e8503f';O.kutu(x,X+14,Y-16,28,28,6);x.fill();x.fillStyle='#bfe2f0';x.fillRect(X+26,Y-11,12,11);x.fillStyle='#ffd24a';x.font='bold 24px sans-serif';x.textAlign='center';x.fillText('₺',X-15,Y+2);x.fillStyle='#16222e';[-30,0,30].forEach(function(u){x.beginPath();x.arc(X+u,Y+13,8,0,7);x.fill();});}
    if(q.kutla>0&&s.pr>=30){var v=9-q.kutla;O.roketCiz(x,895,404-v*v*12,.95,true);}
    x.textAlign='center';x.font='bold 30px sans-serif';q.art.forEach(function(p){x.globalAlpha=Math.min(1,p.t*2);x.lineWidth=6;x.strokeStyle='#0a1016';x.strokeText(p.m,p.x,p.y);x.fillStyle='#ffd24a';x.fillText(p.m,p.x,p.y);x.globalAlpha=1;});
    x.fillStyle='rgba(10,16,22,.78)';O.kutu(x,16,14,s.bit?390:250,s.bit?72:48,12);x.fill();x.textAlign='left';x.fillStyle='#f2f5f7';x.font='bold 25px sans-serif';x.fillText(q.cag,32,46);
    if(s.bit){x.font='17px sans-serif';x.fillStyle='#ffb41f';x.fillText(q.bas[s.pr]+' yapılıyor',32,72);}
    if(q.not){x.fillStyle='rgba(10,16,22,.85)';O.kutu(x,200,112,600,56,14);x.fill();x.fillStyle='#ffd24a';x.font='bold 25px sans-serif';x.textAlign='center';x.fillText(q.not,500,149);}
  },20);
};
O.roketCiz=function(x,X,Y,s,ates){
  x.save();x.translate(X,Y);x.scale(s,s);
  if(ates){x.fillStyle='#ffb41f';x.beginPath();x.moveTo(-9,0);x.lineTo(0,50+Math.random()*25);x.lineTo(9,0);x.fill();x.fillStyle='#fff2cf';x.beginPath();x.moveTo(-5,0);x.lineTo(0,26);x.lineTo(5,0);x.fill();}
  x.fillStyle='#e8503f';x.beginPath();x.moveTo(-11,-34);x.lineTo(-24,0);x.lineTo(24,0);x.lineTo(11,-34);x.fill();
  x.fillStyle='#f2f5f7';x.beginPath();x.moveTo(0,-118);x.quadraticCurveTo(15,-92,13,-50);x.lineTo(11,0);x.lineTo(-11,0);x.lineTo(-13,-50);x.quadraticCurveTo(-15,-92,0,-118);x.fill();
  x.fillStyle='rgba(0,0,0,.14)';x.beginPath();x.moveTo(0,-118);x.quadraticCurveTo(15,-92,13,-50);x.lineTo(11,0);x.lineTo(2,0);x.fill();
  x.fillStyle='#e8503f';x.beginPath();x.moveTo(0,-118);x.quadraticCurveTo(9,-103,11,-90);x.lineTo(-11,-90);x.quadraticCurveTo(-9,-103,0,-118);x.fill();x.fillStyle='#3d9be0';x.beginPath();x.arc(0,-70,6,0,7);x.fill();x.fillStyle='#16222e';x.fillRect(-12,-30,24,4);x.restore();
};
