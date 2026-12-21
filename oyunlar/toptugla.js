/* Top Yağmuru: nişan al, bütün topları arka arkaya fırlat. Tuğlanın sayısı kadar vuruş kırar; her turda duvar bir sıra iner. */
(function(){
var M=Math;
O.ekle({id:'toptugla',ad:'Top Yağmuru',tur:'hareket',renk:'#1d5f6e',nasil:'Parmağını sürükleyip nişan al, bırakınca toplar fırlar. Sayılar kalan vuruşu gösterir. Işıklı halkalar top kazandırır.',
ikon:'<rect x="10" y="10" width="24" height="18" rx="4" fill="#e8503f"/><rect x="38" y="10" width="24" height="18" rx="4" fill="#ffb41f"/><rect x="66" y="10" width="24" height="18" rx="4" fill="#3d9be0"/><rect x="10" y="32" width="24" height="18" rx="4" fill="#9a78e8"/><rect x="66" y="32" width="24" height="18" rx="4" fill="#3fbf7f"/><circle cx="50" cy="42" r="6" fill="#fff"/><circle cx="46" cy="58" r="6" fill="#d5ecf5"/><circle cx="42" cy="74" r="6" fill="#a5d3e4"/><circle cx="38" cy="90" r="6" fill="#74b6cc"/>',
basla:function(a){
  var W=760,H=640,N=8,KW=W/N,KH=52,UST=8,ALT=598,SAT=10,R=9,HZ=820,iz=[],top=[],puan=0,tur=0,say=[3,2,1][a.z],kaz=0,bx=W/2,yx=null,hal='nisan',ac=null,cik=0,cs=0,kay=0,gec=0,P=O.parca(),vur={},sesT=0,hizli=1;
  function renk(n){return 'hsl('+((200-n*7)%360+360)%360+',72%,'+(54-M.min(10,n*.15))+'%)';}
  function ekle(){
    tur++;var b=O.karistir(O.dizi(N,function(i){return i;})),n=M.min(N-1,[2,3,3][a.z]+O.rast(3)+(tur>15?1:0)),i,c;
    var agir=tur%10===0;if(agir){n=N-1;a.ucan(a.nokta(x,W/2,200,100),'Ağır sıra','#ff9a86',1);}
    for(i=0;i<n;i++){c=agir?tur*2:tur+(Math.random()<[.1,.2,.28][a.z]?tur:0);c=M.max(1,M.round(c*[.8,1,1.12][a.z]));var r0=Math.random(),t0=tur>6&&r0<.1?1:tur>3&&r0>.92?3:0;iz.push({i:b[i],s:-1,c:c,t:agir?0:t0});}
    iz.push({i:b[n],s:-1,o:1});
    // Işın ve dağıtıcı halkalar: top içinden geçer
    if(n<N-1&&tur>3&&Math.random()<.4)iz.push({i:b[n+1],s:-1,o:O.sec([2,2,3,3,4])});
    iz.forEach(function(q){q.s++;});kay=1;
  }
  function yaz(){a.durum('Tur: '+tur+' &nbsp; Top: '+say+' &nbsp; Puan: '+puan);}
  function aci(X,Y){var dx=X-bx,dy=M.min(-14,Y-ALT);var A=M.atan2(dy,dx);return M.max(-M.PI+.14,M.min(-.14,A));}
  var x=a.tuval(W,H,function(X,Y){if(hal==='nisan'&&kay<=0)ac=aci(X,Y);});
  x.sur=function(q,X,Y){if(hal!=='nisan'||ac===null)return;if(q===1){ac=aci(X,Y);return;}
    hal='ucus';cik=say;cs=0;yx=null;gec=0;hizli=1;};
  function kutu(q){return[q.i*KW+3,UST+q.s*KH+3-kay*KH,KW-6,KH-6];}
  function harita(){vur={};iz.forEach(function(q){vur[q.i+','+q.s]=q;});}
  function kir(q){puan+=q.t===3?6:1;if(q.t===3){var kk=kutu(q);a.ucan(a.nokta(x,kk[0]+kk[2]/2,kk[1],50),'+6','#ffd24a',.7);}iz.splice(iz.indexOf(q),1);delete vur[q.i+','+q.s];var k=kutu(q),n=a.nokta(x,k[0]+k[2]/2,k[1]+k[3]/2,60);a.patla(n,q.son||'#ffd24a',9);if(Date.now()-sesT>40){sesT=Date.now();O.gurultu(.12,900,.35);}
    if(q.t===1){a.halka(n,'#ff9a4a',2.6);a.patla(n,'#ff8a3a',26);a.salla();O.gurultu(.35,300,.8);for(var i=-1;i<2;i++)for(var j=-1;j<2;j++){var h=vur[(q.i+i)+','+(q.s+j)];if(h&&!h.o&&h!==q)vurul(h,M.max(3,tur));}}yaz();}
  function vurul(q,n){if(q.c<=0)return;q.son=renk(q.c);q.c-=n;q.p=1;if(q.c<=0)kir(q);}
  // Tek topun bir adımı: önce yatay sonra dikey, böylece köşede takılmaz
  function ilerle(p,d){
    var X=p.x+p.u*d,q;
    if(X<R){X=R;p.u=M.abs(p.u);}else if(X>W-R){X=W-R;p.u=-M.abs(p.u);}
    q=degen(X,p.y);if(q){p.u=-p.u;X=p.x;carpti(q,p);}p.x=X;
    var Y=p.y+p.v*d;if(Y<R){Y=R;p.v=M.abs(p.v);}
    q=degen(p.x,Y);if(q){p.v=-p.v;Y=p.y;carpti(q,p);}p.y=Y;
    var t=vur[M.floor(p.x/KW)+','+M.floor((p.y-UST)/KH)];
    if(t&&t.o>1){if(p.ic!==t){p.ic=t;t.dok=1;t.fl=1;var cx2=(t.i+.5)*KW,cy2=UST+(t.s+.5)*KH;
        if(t.o===4){var A=-M.PI*(.15+Math.random()*.7),hz=M.hypot(p.u,p.v);p.u=M.cos(A)*hz;p.v=M.sin(A)*hz;O.nota(980,.04);}
        else{iz.slice().forEach(function(q){if(!q.o&&(t.o===2?q.s===t.s:q.i===t.i))vurul(q,1);});O.nota(t.o===2?620:540,.05);}}
      return;}
    p.ic=null;
    if(t&&t.o===1){var cx=(t.i+.5)*KW,cy=UST+(t.s+.5)*KH;if(M.hypot(p.x-cx,p.y-cy)<26){iz.splice(iz.indexOf(t),1);delete vur[t.i+','+t.s];kaz++;var n=a.nokta(x,cx,cy,44);a.halka(n,'#9af0c8',1.3);a.patla(n,'#5fe0a8',10);a.ucan(n,'+1','#9af0c8',.8);O.nota(760+kaz*40,.12);}}
  }
  function carpti(q,p){vurul(q,1);if(Date.now()-sesT>45){sesT=Date.now();O.nota(360+M.min(700,gec*60),.035);}}
  function degen(X,Y){var i0=M.floor((X-R+3)/KW),i1=M.floor((X+R-3)/KW),s0=M.floor((Y-R-UST+3)/KH),s1=M.floor((Y+R-UST-3)/KH);for(var i=i0;i<=i1;i++)for(var s=s0;s<=s1;s++){var q=vur[i+','+s];if(q&&!q.o)return q;}return null;}
  function turBitti(){
    if(yx!==null)bx=yx;say+=kaz;kaz=0;ac=null;top=[];
    if(!iz.some(function(q){return !q.o;})){puan+=10;a.ucan(a.nokta(x,W/2,260,100),'Tertemiz! +10','#ffd24a',1);a.patla(a.nokta(x,W/2,260,120),'#ffd24a',40);O.ses('iyi');}
    iz=iz.filter(function(q){return !(q.o&&q.s>=SAT-1)&&!(q.o>1&&q.dok);});ekle();hal='nisan';harita();yaz();
    if(iz.some(function(q){return !q.o&&q.s>=SAT;})){hal='son';a.salla();iz.filter(function(q){return q.s>=SAT;}).forEach(function(q){a.patla(a.nokta(x,(q.i+.5)*KW,UST+q.s*KH,60),'#ff5a4a',14);});a.bitti('Duvar yere indi','Tur: '+tur+', puan: '+puan+'. '+a.rekor(puan),tur>=20,1100);}
  }
  ekle();if(a.z<2)ekle();harita();yaz();
  a.kare(function(d){
    if(kay>0)kay=M.max(0,kay-d*5);iz.forEach(function(q){if(q.p>0)q.p-=d*7;if(q.fl>0)q.fl-=d*3;});
    if(hal!=='ucus')return;gec+=d;hizli=gec>4?M.min(3.2,1+(gec-4)*.45):1;
    d*=hizli;cs-=d;while(cik>0&&cs<=0){cs+=.062;cik--;top.push({x:bx,y:ALT-R,u:M.cos(ac)*HZ,v:M.sin(ac)*HZ});}
    var n=M.ceil(HZ*d/(R*.8));
    for(var k=0;k<n;k++)for(var i=0;i<top.length;i++){var p=top[i];if(!p.y)continue;ilerle(p,d/n);
      // Neredeyse yatay giden top sonsuza dek gezmesin
      if(M.abs(p.v)<HZ*.045)p.v=(p.v<0?-1:1)*HZ*.07;
      if(p.y>ALT-R+2&&p.v>0){if(yx===null)yx=M.max(20,M.min(W-20,p.x));p.y=0;}}
    top=top.filter(function(p){return p.y;});if(!cik&&!top.length)turBitti();
  },function(){
    O.sabit(x,'fon',function(x){x.fillStyle=O.gecis(x,0,H,'#123846','#081820');x.fillRect(0,0,W,H);x.strokeStyle='rgba(140,220,240,.06)';x.lineWidth=2;for(var i=1;i<N;i++){x.beginPath();x.moveTo(i*KW,0);x.lineTo(i*KW,ALT);x.stroke();}var g=x.createLinearGradient(0,UST+SAT*KH-30,0,ALT);g.addColorStop(0,'rgba(232,80,63,0)');g.addColorStop(1,'rgba(232,80,63,.16)');x.fillStyle=g;x.fillRect(0,UST+SAT*KH-30,W,ALT-UST-SAT*KH+30);x.fillStyle='#0b2430';x.fillRect(0,ALT,W,H-ALT);x.fillStyle='#4fb8cf';x.fillRect(0,ALT,W,3);});
    x.textAlign='center';x.textBaseline='middle';
    iz.forEach(function(q){var k=kutu(q);
      if(q.o>1){var cx=k[0]+k[2]/2,cy=k[1]+k[3]/2,cl=q.o===4?'#ffd24a':'#ff6be0';
        if(q.fl>0){x.globalAlpha=q.fl;x.fillStyle=cl;if(q.o===2)x.fillRect(0,cy-5,W,10);else if(q.o===3)x.fillRect(cx-5,0,10,ALT);x.globalAlpha=1;}
        x.globalAlpha=q.dok?.45:.6;x.drawImage(O.isik(cl),cx-30,cy-30,60,60);x.globalAlpha=1;x.strokeStyle=cl;x.lineWidth=4;x.lineCap='round';x.beginPath();
        if(q.o===2){x.moveTo(cx-16,cy);x.lineTo(cx+16,cy);x.moveTo(cx-10,cy-6);x.lineTo(cx-16,cy);x.lineTo(cx-10,cy+6);x.moveTo(cx+10,cy-6);x.lineTo(cx+16,cy);x.lineTo(cx+10,cy+6);}
        else if(q.o===3){x.moveTo(cx,cy-16);x.lineTo(cx,cy+16);x.moveTo(cx-6,cy-10);x.lineTo(cx,cy-16);x.lineTo(cx+6,cy-10);x.moveTo(cx-6,cy+10);x.lineTo(cx,cy+16);x.lineTo(cx+6,cy+10);}
        else for(var j=0;j<6;j++){var A=j*1.047+Date.now()/600;x.moveTo(cx+M.cos(A)*5,cy+M.sin(A)*5);x.lineTo(cx+M.cos(A)*15,cy+M.sin(A)*15);}
        x.stroke();x.lineCap='butt';return;}
      if(q.o){var cx=k[0]+k[2]/2,cy=k[1]+k[3]/2,r=14+M.sin(Date.now()/220+q.i)*2;x.globalAlpha=.5;x.drawImage(O.isik('#5fe0a8'),cx-30,cy-30,60,60);x.globalAlpha=1;x.strokeStyle='#9af0c8';x.lineWidth=4;x.beginPath();x.arc(cx,cy,r+3,0,7);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(cx,cy,7,0,7);x.fill();return;}
      var c=q.t===1?'#e8703a':q.t===3?'#d9a520':renk(q.c),b=q.p>0?q.p*2.5:0;O.kutu(x,k[0]+b,k[1]+b,k[2]-b*2,k[3]-b*2,9);x.fillStyle=c;x.fill();
      O.damga(x,'par',k[2],k[3],function(x){x.beginPath();O.kutu(x,-k[2]/2,-k[3]/2,k[2],k[3],9);x.clip();x.fillStyle=O.gecis(x,-k[3]/2,k[3]/2,'rgba(255,255,255,.34)','rgba(0,0,20,.32)');x.fillRect(-k[2]/2,-k[3]/2,k[2],k[3]);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=3;O.kutu(x,-k[2]/2+1.5,-k[3]/2+1.5,k[2]-3,k[3]-3,8);x.stroke();},k[0]+k[2]/2,k[1]+k[3]/2);
      if(q.p>0){x.globalAlpha=q.p*.55;x.fillStyle='#fff';O.kutu(x,k[0],k[1],k[2],k[3],9);x.fill();x.globalAlpha=1;}
      if(q.t===3){x.fillStyle='rgba(255,250,200,.35)';x.beginPath();x.arc(k[0]+12,k[1]+12,4,0,7);x.fill();}
      if(q.t===1){x.strokeStyle='#ffe08a';x.lineWidth=3;x.setLineDash([7,5]);O.kutu(x,k[0]+6,k[1]+6,k[2]-12,k[3]-12,6);x.stroke();x.setLineDash([]);}
      x.font='900 25px Ubuntu,"DejaVu Sans",sans-serif';x.lineWidth=5;x.lineJoin='round';x.strokeStyle='rgba(5,15,25,.55)';x.strokeText(q.c,k[0]+k[2]/2,k[1]+k[3]/2+1);x.fillStyle='#fff';x.fillText(q.c,k[0]+k[2]/2,k[1]+k[3]/2+1);});
    function topC(X,Y,r){x.fillStyle='#eaf7fc';x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.fillStyle='rgba(40,110,140,.45)';x.beginPath();x.arc(X,Y,r,.4,2.7);x.fill();}
    if(ac!==null&&hal==='nisan'){ // ilk değdiği yere kadar noktalar
      var p={x:bx,y:ALT-R},u=M.cos(ac)*26,v=M.sin(ac)*26,uz=[26,17,10][a.z];
      for(var i=0;i<uz;i++){var son=false;for(var j=0;j<4;j++){p.x+=u/4;p.y+=v/4;if(p.x<R||p.x>W-R||p.y<R||degen(p.x,p.y)){son=true;break;}}x.globalAlpha=1-i/uz*.75;x.fillStyle='#9fe6f8';x.beginPath();x.arc(p.x,p.y,son?R:5-i*.1,0,7);if(son){x.strokeStyle='#9fe6f8';x.lineWidth=2.5;x.stroke();}else x.fill();if(son)break;}x.globalAlpha=1;}
    top.forEach(function(p){topC(p.x,p.y,R);});
    if(hal==='nisan'||cik>0){topC(bx,ALT-R,R+(hal==='nisan'?2:0));x.font='bold 22px Ubuntu,"DejaVu Sans",sans-serif';x.fillStyle='#bfeaf6';x.fillText('×'+(hal==='nisan'?say:cik),M.max(30,M.min(W-30,bx)),ALT+22);}
    if(yx!==null&&hal==='ucus')topC(yx,ALT-R,R);
    return false;
  });
}});
})();
