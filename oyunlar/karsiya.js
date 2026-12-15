O.ekle({id:'karsiya',ad:'Karşıya Geç',tur:'hareket',renk:'#3f6b54',nasil:'Parmağını kaydır ya da oklara bas. Yolda araçlardan kaç, nehirde kütüklerin üstüne bas.',
ikon:'<path d="M0 12h100v26H0z" fill="#2f7fb5"/><path d="M0 38h100v12H0zM0 86h100v14H0z" fill="#5c9a4a"/><path d="M0 50h100v36H0z" fill="#39424d"/><path d="M6 67h16v3H6zM42 67h16v3H42zM78 67h16v3H78z" fill="#f2f5f7"/><rect x="12" y="18" width="40" height="13" rx="6" fill="#8a5a33"/><rect x="58" y="53" width="26" height="12" rx="3" fill="#e8503f"/><rect x="14" y="72" width="26" height="12" rx="3" fill="#ffb41f"/><circle cx="50" cy="92" r="7" fill="#f2f5f7"/>',
basla:function(a){
  var N=13,S=11,B=60,W=N*B,H=S*B,can=3,tur=0,k={x:6,y:S-1,g:0,X:6*B+30,Y:(S-1)*B+30},h=[.75,1.1,1.5][a.z],sira=[],P=O.parca(),oldu=0;
  // satır: tur 0 çim, 1 yol, 2 nehir
  var sat=O.dizi(S,function(r){
    if(r===0||r===5||r===S-1)return{t:0};
    var su=r<5,yon=r%2?1:-1,v=yon*(su?55+r*9:85+(r*37%4)*22)*h,n=su?[3,3,2][a.z]:[2,2,3][a.z],g=su?[4,3.2,3][a.z]:r===7?2.2:1.3,d=[];
    for(var i=0;i<n;i++)d.push({x:(i*(N+5)/n+r*1.7)*B,g:g*B,c:O.sec(['#e8503f','#ffb41f','#3d9be0','#e8edf1','#9a78e8'])});
    return{t:su?2:1,v:v,d:d};
  });
  var x=a.tuval(W,H,null),Wt=W+5*B;
  a.yonler(function(y){if(sira.length<2)sira.push(y);});
  function yazi(){a.durum('Geçiş: '+tur+' &nbsp; '+'♥'.repeat(can));}
  function ol(){
    if(oldu>0)return;can--;oldu=.8;sira=[];O.ses('kotu');P.sac(k.X,k.Y,'#f2f5f7',22,200);yazi();
    if(can<=0)a.bitti('Canın bitti','Karşıya '+tur+' kez geçtin. '+a.rekor(tur),tur>4);
  }
  yazi();
  a.kare(function(d){
    sat.forEach(function(s){if(s.t)s.d.forEach(function(o){o.x+=s.v*(1+tur*.06)*d;if(s.v>0&&o.x>W+B*.5)o.x-=Wt;if(s.v<0&&o.x+o.g<-B*.5)o.x+=Wt;});});
    if(oldu>0){oldu-=d;if(oldu<=0){k.X=6*B+30;k.Y=H-30;k.y=S-1;k.g=0;}return;}
    if(k.g>0){k.g-=d;var b=Math.min(1,d/.11);k.X+=k.dx*b;k.Y+=k.dy*b;if(k.g<=0)k.Y=k.y*B+30;}
    else if(sira.length){
      var y=sira.shift(),ny=k.y+(y===0?-1:y===2?1:0),nx=k.X+(y===1?B:y===3?-B:0);
      if(ny>=0&&ny<S&&nx>10&&nx<W-10){k.dx=nx-k.X;k.dy=(ny-k.y)*B;k.y=ny;k.g=.11;O.nota(480,.05);}
    }
    var s=sat[k.y];
    if(k.g<=0){
      if(s.t===2){var u=s.d.filter(function(o){return k.X>o.x-8&&k.X<o.x+o.g+8;})[0];if(u){k.X+=s.v*(1+tur*.06)*d;if(k.X<0||k.X>W)ol();}else ol();}
      if(k.y===0){tur++;O.ses('iyi');P.sac(k.X,k.Y,'#ffb41f',20,200);k.X=6*B+30;k.Y=H-30;k.y=S-1;sira=[];yazi();}
    }
    if(s.t===1&&s.d.some(function(o){return k.X+13>o.x&&k.X-13<o.x+o.g;}))ol();
  },function(d){
    O.sabit(x,'alan',function(x){sat.forEach(function(s,r){
      var Y=r*B,i;x.fillStyle=s.t===0?'#477f42':s.t===1?'#333c46':r%2?'#22699c':'#286fa3';x.fillRect(0,Y,W,B);
      if(s.t===0){x.fillStyle='#54924d';for(i=0;i<N;i+=2)x.fillRect(i*B,Y,B,B);for(i=0;i<N;i++)if((i*5+r)%4===0&&i!==6){x.fillStyle=['#f4e06a','#f2f5f7','#e56fb1'][i%3];[[14,16],[40,38],[22,46]].forEach(function(q){x.fillRect(i*B+q[0],Y+q[1],5,5);});}}
      if(s.t===1&&r<9){x.fillStyle='#aeb8c1';for(i=0;i<N;i++)x.fillRect(i*B+12,Y+B-2,30,3);}
      if(s.t===1&&(r===6||r===9)){x.fillStyle='#8d98a3';x.fillRect(0,r===6?Y:Y+B-5,W,5);}
    });});
    sat.forEach(function(s,r){
      var Y=r*B,i;
      if(s.t===2){x.fillStyle='rgba(255,255,255,.14)';for(i=0;i<7;i++)x.fillRect((i*130+r*50+Date.now()/40*(s.v>0?1:-1)%130),Y+14+i%3*14,36,3);}
      if(s.t)s.d.forEach(function(o){
        if(s.t===2){x.fillStyle='#7a4c2b';O.kutu(x,o.x,Y+9,o.g,B-18,18);x.fill();x.fillStyle='#96633c';x.fillRect(o.x+16,Y+17,o.g-32,5);x.fillRect(o.x+26,Y+32,o.g-60,4);x.fillStyle='#cfa274';x.beginPath();x.ellipse(o.x+o.g-9,Y+B/2,8,18,0,0,7);x.fill();}
        else{
          x.fillStyle='rgba(0,0,0,.35)';O.kutu(x,o.x+3,Y+13,o.g,B-20,10);x.fill();x.fillStyle=o.c;O.kutu(x,o.x,Y+9,o.g,B-20,10);x.fill();
          var on=s.v>0;x.fillStyle='#16222e';if(o.g>100){x.fillRect(on?o.x+o.g-30:o.x+16,Y+14,14,B-30);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(on?o.x+6:o.x+38,Y+13,o.g-46,B-28);}
          else{x.fillRect(o.x+o.g*(on?.62:.22),Y+14,12,B-30);x.fillRect(o.x+o.g*(on?.18:.7),Y+15,8,B-32);}
          x.fillStyle='#ffe9a8';x.fillRect(on?o.x+o.g-5:o.x,Y+13,5,9);x.fillRect(on?o.x+o.g-5:o.x,Y+B-26,5,9);
        }
      });
    });
    x.fillStyle='rgba(255,180,31,.9)';x.font='bold 30px sans-serif';x.textAlign='center';x.fillText('VARIŞ',W/2,41);
    if(oldu<=0){var zip=k.g>0?1.2:1;x.save();x.translate(k.X,k.Y);x.scale(zip,zip);x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(2,4,20,18,0,0,7);x.fill();
      x.fillStyle='#e8503f';x.beginPath();x.ellipse(0,2,21,14,0,0,7);x.fill();x.fillStyle='#f0c9a0';x.beginPath();x.arc(0,-2,12,0,7);x.fill();x.fillStyle='#ffb41f';x.beginPath();x.arc(0,-3,13,3.1,6.4);x.fill();x.fillRect(-15,-5,30,4);x.restore();}
    P.ciz(x,d);
  });
}});
