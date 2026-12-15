O.ekle({id:'kus',ad:'Uçan Kuş',tur:'hareket',renk:'#4fa3c7',nasil:'Ekrana her dokunuşta kuş kanat çırpar. Direklerin arasından geç.',
ikon:'<circle cx="46" cy="52" r="26" fill="#ffd34d"/><path d="M68 48l22 8-22 8z" fill="#f08a24"/><circle cx="56" cy="43" r="6" fill="#fff"/><circle cx="58" cy="43" r="3" fill="#111"/><path d="M18 50q18-10 26 6-12 14-26-6z" fill="#f08a24"/>',
basla:function(a){
  var m=[[235,140,620,-265],[195,180,800,-300],[165,220,1000,-330]][a.z],ARA=m[0],HIZ=m[1],W=960,H=540,Y=H-40,y=240,v=0,d=[],puan=0,basladi=false,yol=0,kanat=0,X=230,R=20,bitti=false;
  function direk(x){d.push({x:x,y:60+O.rast(Y-ARA-120),g:false});}
  var x=a.tuval(W,H,function(){if(bitti)return;if(!basladi)a.durum('Puan: 0');basladi=true;v=m[3];kanat=.2;O.nota(500,.06);});
  a.durum('Başlamak için dokun');
  a.kare(function(dt){
    if(basladi){
      v+=m[2]*dt;y+=v*dt;yol+=HIZ*dt;kanat-=dt;
      if(!d.length||d[d.length-1].x<W-330)direk(W+40);
      d.forEach(function(k){k.x-=HIZ*dt;if(!k.g&&k.x+70<X){k.g=true;puan++;O.ses('iyi');a.ucan(a.nokta(x,X+60,y-30,50),'+1','#ffd24a',.7);a.durum('Puan: '+puan);}});
      if(d[0].x<-90)d.shift();
      if(y<R){y=R;v=0;}
      if(y>Y-R||d.some(function(k){return X+R-6>k.x&&X-R+6<k.x+70&&(y-R+6<k.y||y+R-6>k.y+ARA);})){bitti=true;O.gurultu(.3,600);var kn=a.nokta(x,X,y,50);a.patla(kn,'#ffd34d',26);a.patla(kn,'#f08a24',10);a.halka(kn,'#fff',1.6);a.salla();a.bitti('Çarptın','Puan: '+puan+'. '+a.rekor(puan),false);}
    }
  },function(){
    O.sabit(x,'gok',function(x){var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3a7fc0');g.addColorStop(.7,'#a9d8ea');g.addColorStop(1,'#fbe6bd');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='rgba(255,246,205,.45)';x.beginPath();x.arc(760,120,64,0,7);x.fill();x.fillStyle='#fff6d0';x.beginPath();x.arc(760,120,42,0,7);x.fill();});
    x.fillStyle='rgba(255,255,255,.75)';for(var i=0;i<4;i++){var b=((i*290-yol*.18)%1160+1160)%1160-100,by=80+i%2*70;x.beginPath();x.arc(b,by,24,0,7);x.arc(b+30,by-12,32,0,7);x.arc(b+64,by,25,0,7);x.rect(b,by-8,64,32);x.fill();}
    function tepe(k,hiz,r,h){var o=yol*hiz%W;for(var j=0;j<2;j++)O.serit(x,k,W,200,function(x){x.fillStyle=r;x.beginPath();x.moveTo(0,200);for(var i=0;i<=W;i+=12){var u=i/W*6.2832;x.lineTo(i,200-h*(.62+.25*Math.sin(u*2+h)+.13*Math.sin(u*5)));}x.lineTo(W,200);x.fill();if(h<100)for(i=0;i<26;i++){var X=20+i*36.5,u2=X/W*6.2832,Y2=200-h*(.62+.25*Math.sin(u2*2+h)+.13*Math.sin(u2*5));x.fillStyle='#4b3a2a';x.fillRect(X-2,Y2-8,4,12);x.fillStyle=i%2?'#2f7a4c':'#3b8c55';x.beginPath();x.arc(X,Y2-17,12,0,7);x.fill();}},j*W-o,Y-198);}
    tepe('uzak',.12,'#7fb3a8',160);tepe('yakin',.35,'#5aa06a',92);
    function boru(X,Y0,h){x.fillStyle='#2f9a58';x.fillRect(X,Y0,70,h);x.fillStyle='#7fdc92';x.fillRect(X+8,Y0,9,h);x.fillStyle='#1f7441';x.fillRect(X+50,Y0,20,h);}
    function agiz(X,Y0){x.fillStyle='#36ab63';x.fillRect(X-7,Y0,84,26);x.fillStyle='#8fe8a2';x.fillRect(X,Y0,9,26);x.fillStyle='#1f7441';x.fillRect(X+55,Y0,22,26);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(X-7,Y0+23,84,3);}
    d.forEach(function(k){boru(k.x,0,k.y-20);agiz(k.x,k.y-26);boru(k.x,k.y+ARA+20,Y-k.y-ARA-20);agiz(k.x,k.y+ARA);});
    x.fillStyle='#c79a5b';x.fillRect(0,Y,W,40);x.fillStyle='#69b04f';x.fillRect(0,Y,W,12);x.fillStyle='#85cc64';for(i=0;i<26;i++)x.fillRect(((i*40-yol)%1040+1040)%1040-40,Y,20,6);
    x.save();x.translate(X,y);x.rotate(Math.max(-.4,Math.min(.9,v/700)));
    x.fillStyle='#f08a24';x.beginPath();x.moveTo(15,-5);x.lineTo(35,3);x.lineTo(15,9);x.fill();
    x.fillStyle='#ffd34d';x.beginPath();x.arc(0,0,R,0,7);x.fill();
    x.fillStyle='#fff';x.beginPath();x.arc(8,-7,6,0,7);x.fill();x.fillStyle='#111';x.beginPath();x.arc(10,-7,3,0,7);x.fill();
    x.fillStyle='#f08a24';x.beginPath();x.ellipse(-8,kanat>0?8:0,12,7,kanat>0?.6:-.3,0,7);x.fill();x.restore();
  });
}});
