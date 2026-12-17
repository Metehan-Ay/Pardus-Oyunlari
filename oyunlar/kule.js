O.ekle({id:'kule',ad:'Kule Yap',tur:'hareket',renk:'#8c4a78',nasil:'Blok tam üste gelince dokun. Taşan parça kesilir, kuleyi olabildiğince yükselt.',
ikon:'<path d="M20 72h60v16H20z" fill="#ffb41f"/><path d="M24 54h52v16H24z" fill="#e8503f"/><path d="M28 36h44v16H28z" fill="#3d9be0"/><path d="M44 14h44v16H44z" fill="#3fbf7f"/>',
basla:function(a){
  var W=700,H=560,B=36,G=[270,230,190][a.z],k=[{x:(700-G)/2,w:G}],u,kam=0,parca=[],seri=0,yon=1;
  function renk(i){return 'hsl('+(i*13+10)%360+',65%,60%)';}
  function hiz(){return [170,240,330][a.z]+Math.min(k.length,40)*[5,7,9][a.z];}
  function yeni(){var s=k[k.length-1];yon=k.length%2?1:-1;u={x:yon>0?-s.w:W,w:s.w};}
  yeni();
  var x=a.tuval(W,H,function(){
    var s=k[k.length-1];
    u.x-=yon*hiz()*a.pay; // parmağın değdiği andaki yeri say
    var f=u.x-s.x;
    if(Math.abs(f)>=s.w){parca.push({x:u.x,w:s.w,y:k.length,v:0,c:renk(k.length),d:0});var n=k.length-1;u=null;a.bitti('Kule bitti','Yükseklik: '+n+'. '+a.rekor(n),n>=10);return;}
    if(Math.abs(f)<[9,7,5][a.z]){seri++;k.push({x:s.x,w:Math.min(G,s.w+(seri>2?12:0))});O.nota(440+seri*60,.2);var tn=a.nokta(x,s.x+s.w/2,H-60-(k.length-1)*B+kam+B/2,70);a.halka(tn,'#fff',1.2+Math.min(2,seri*.2));a.patla(tn,'#ffd24a',12+Math.min(14,seri*2));a.ucan(tn,seri>1?'Tam ×'+seri:'Tam!','#ffd24a',.7);}
    else{
      seri=0;var w=s.w-Math.abs(f),X=Math.max(u.x,s.x);
      parca.push({x:f>0?s.x+s.w:u.x,w:Math.abs(f),y:k.length,v:0,c:renk(k.length),d:0});k.push({x:X,w:w});O.ses('tik');
    }
    a.durum('Yükseklik: '+(k.length-1)+(seri>1?' &nbsp; Tam isabet ×'+seri:''));yeni();
  });
  a.durum('Dokununca blok bırakılır');
  a.kare(function(dt){
    if(u){u.x+=yon*hiz()*dt;if(u.x>W-u.w*.3)yon=-1;if(u.x<-u.w*.7)yon=1;}
    kam+=(Math.max(0,(k.length-6)*B)-kam)*Math.min(1,dt*6);
    O.sabit(x,'gok',function(x){var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#141838');g.addColorStop(.6,'#553066');g.addColorStop(1,'#d0665e');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#fff';for(var i=0;i<60;i++){x.globalAlpha=.25+i%4*.18;x.beginPath();x.arc(i*137%W,i*83%330,1.2,0,7);x.fill();}x.globalAlpha=1;x.fillStyle='#f6ecd0';x.beginPath();x.arc(570,95,34,0,7);x.fill();x.fillStyle='#1d1c44';x.beginPath();x.arc(584,86,30,0,7);x.fill();});
    if(kam<900)O.serit(x,'kent',W,300,function(x){[['#3d2858',26,170,0],['#241b42',20,110,5]].forEach(function(q){for(var i=0;i<q[1];i++){var w=W/q[1]+2,h=q[2]*(.45+((i*47+q[3]*13)%11)/14);x.fillStyle=q[0];x.fillRect(i*W/q[1],300-h,w,h);x.fillStyle='rgba(255,205,120,.75)';for(var a=0;a<h/17-1;a++)for(var b=0;b<3;b++)if((i*5+a*3+b*7+q[3])%4===0)x.fillRect(i*W/q[1]+5+b*9,300-h+7+a*17,4,7);}});},0,H-290+kam*.35);
    if(kam<60){x.fillStyle='#14122a';x.fillRect(0,H-26+kam,W,40);}
    function kutu(X,w,i,c,d){var Y=H-60-i*B+kam+(d||0);if(Y>H||Y<-B)return;x.save();O.kutu(x,X,Y,w,B-1,Math.min(5,w/2));x.clip();var g=x.createLinearGradient(0,Y,0,Y+B);g.addColorStop(0,'rgba(255,255,255,.28)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(20,10,50,.4)');x.fillStyle=c;x.fillRect(X,Y,w,B);x.fillStyle=g;x.fillRect(X,Y,w,B);x.fillStyle='rgba(255,255,255,.4)';x.fillRect(X,Y,w,3);g=x.createLinearGradient(X,0,X+w,0);g.addColorStop(0,'rgba(255,255,255,.14)');g.addColorStop(.6,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(10,5,40,.3)');x.fillStyle=g;x.fillRect(X,Y,w,B);x.restore();
      var n=Math.floor((w-10)/26),o=(w-n*26)/2;for(var j=0;j<n;j++){var y1=(i*7+j*5)%4;O.kutu(x,X+o+j*26+5.5,Y+9,15,17,3);x.fillStyle='rgba(20,14,50,.45)';x.fill();O.kutu(x,X+o+j*26+7,Y+10.5,12,14,2);x.fillStyle=y1?y1===2?'#ffe08a':'#fff3c4':'#2b2c52';x.fill();x.fillStyle='rgba(20,14,50,.35)';x.fillRect(X+o+j*26+12.4,Y+10.5,1.2,14);}}
    k.forEach(function(b,i){kutu(b.x,b.w,i,renk(i));});
    if(u)kutu(u.x,u.w,k.length,renk(k.length));
    parca.forEach(function(p){p.v+=1400*dt;p.d+=p.v*dt;kutu(p.x,p.w,p.y,p.c,p.d);});
    parca=parca.filter(function(p){return p.d<H+300;});
  });
}});
