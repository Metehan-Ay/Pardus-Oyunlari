/* Araba yarışı: üç şeritli, perspektifli yol. Dokunulan şeride geçilir. */
(function(){
// Arabanın arkadan görünüşü; genişlik g, alt orta nokta X,Y
function araba(x,X,Y,g,c,fren){
  if(g<3)return;x.save();x.translate(X,Y);x.scale(g/100,g/100);
  x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(0,0,58,9,0,0,7);x.fill();
  x.fillStyle='#111';x.fillRect(-48,-20,20,20);x.fillRect(28,-20,20,20);
  if(g<22){x.fillStyle=c;x.fillRect(-50,-42,100,34);x.fillStyle='#16222e';x.fillRect(-32,-66,64,26);x.restore();return;}
  x.fillStyle=c;x.beginPath();x.moveTo(-40,-44);x.lineTo(-30,-72);x.quadraticCurveTo(0,-80,30,-72);x.lineTo(40,-44);x.fill();
  x.fillStyle='#16222e';x.beginPath();x.moveTo(-33,-46);x.lineTo(-25,-67);x.quadraticCurveTo(0,-73,25,-67);x.lineTo(33,-46);x.fill();
  x.fillStyle='rgba(255,255,255,.14)';x.beginPath();x.moveTo(-20,-46);x.lineTo(-12,-69);x.lineTo(2,-70);x.lineTo(-6,-46);x.fill();
  x.fillStyle=c;O.kutu(x,-51,-48,102,38,10);x.fill();
  x.fillStyle='rgba(255,255,255,.2)';x.fillRect(-46,-47,92,5);x.fillStyle='rgba(0,0,0,.28)';x.fillRect(-51,-20,102,9);
  x.fillStyle=fren?'#ff3b30':'#b3261e';x.fillRect(-47,-38,20,9);x.fillRect(27,-38,20,9);
  x.fillStyle='#f2f5f7';x.fillRect(-15,-33,30,10);x.fillStyle='#16222e';x.fillRect(-10,-30,20,4);x.restore();
}
O.arabaCiz=araba;
O.ekle({id:'araba',ad:'Araba Yarışı',tur:'hareket',renk:'#8c2f39',nasil:'Geçmek istediğin şeride dokun ya da parmağını sürükle. Araçlara çarpma, altınları topla.',
ikon:'<path d="M38 8h24l34 84H4z" fill="#39424d"/><path d="M49 12h2l1 14h-4zM48 34h4l1 18h-6z" fill="#f2f5f7"/><path d="M33 66l7-16q10-3 20 0l7 16z" fill="#ffb41f"/><path d="M37 65l5-12q8-2 16 0l5 12z" fill="#16222e"/><rect x="27" y="64" width="46" height="18" rx="5" fill="#ffb41f"/><path d="M29 69h9v5h-9zM62 69h9v5h-9z" fill="#b3261e"/><path d="M29 82h9v6h-9zM62 82h9v6h-9z" fill="#111"/>',
basla:function(a){
  var W=960,H=540,UF=185,D=9,HIZ=[[20,36],[28,50],[38,68]][a.z],can=3-a.z,seri=1,X=0,yol=0,egri=0,nes=[],son=0,altin=0,gecen=0,hiz=HIZ[0],dokunmaz=0,P=O.parca(),ceviri=0;
  var RN=['#3d9be0','#3fbf7f','#e8edf1','#9a78e8','#e8503f','#42c5c9'];
  var x=a.tuval(W,H,function(px){var y=px<W/3?0:px<W*2/3?1:2;if(y!==seri){seri=y;O.gurultu(.12,500,.12);}});
  x.sur=function(t,X){if(t===1){var y=X<W/3?0:X<W*2/3?1:2;if(y!==seri){seri=y;O.gurultu(.12,500,.12);}}};
  function yer(sx,s){return W/2+(sx*330-X*250)*s+egri*Math.pow(Math.max(0,1-s),2.2)*330;}
  function puan(){return Math.floor(yol/10)+altin*10;}
  function yazi(){a.durum(Math.floor(hiz*3.2)+' km/s &nbsp; Puan: '+puan()+' &nbsp; '+'♥'.repeat(can));}
  a.kare(function(d){
    hiz+=(Math.min(HIZ[1],HIZ[0]+yol/90)-hiz)*Math.min(1,d*.8);yol+=hiz*d;dokunmaz-=d;
    var fark=seri-1-X,git=Math.min(Math.abs(fark),d*[4.6,5,5.6][a.z]);X+=fark<0?-git:git;ceviri+=((Math.abs(fark)>.05?(fark>0?1:-1):0)-ceviri)*Math.min(1,d*10);
    egri=Math.sin(yol/170)*.9+Math.sin(yol/67)*.35;
    // Her sırada en az bir şerit boş kalır; sıra aralığı şerit değiştirmeye yeter.
    if(yol>son){
      var n=Math.random()<[.25,.45,.6][a.z]?2:1,s=O.karistir([0,1,2]);
      for(var i=0;i<n;i++)nes.push({s:s[i]-1,z:150,v:.32,c:O.sec(RN)});
      if(Math.random()<.6)for(i=0;i<3;i++)nes.push({s:s[2]-1,z:150+i*6,v:0,al:true});
      son=yol+[46,44,46][a.z]+O.rast(22);
    }
    nes=nes.filter(function(o){
      var once=o.z;o.z-=hiz*(1-o.v)*d;
      if(o.al){if(once>-1&&o.z<1.5&&Math.abs(o.s-X)<.6){altin++;O.nota(990,.12);a.halka(a.nokta(x,yer(o.s,.9),H-80,60),'#ffd76a',1.1);P.sac(yer(o.s,.9),H-70,'#ffd76a',8,180);return false;}}
      else{
        if(o.z<2.2&&o.z>-2.2&&Math.abs(o.s-X)<.52&&dokunmaz<=0){
          can--;dokunmaz=1.8;hiz*=.45;O.gurultu(.5,700,.8);a.salla();P.sac(yer(X,1),H-60,'#ff8a3c',26,320);
          if(can<=0){yazi();a.bitti('Kaza yaptın','Puan: '+puan()+', geçtiğin araç: '+gecen+'. '+a.rekor(puan()),puan()>400);return false;}
          return false;
        }
        if(once>0&&o.z<=0)gecen++;
      }
      return o.z>-5;
    });
  },function(d){
    O.sabit(x,'gok',function(x){
      var g=x.createLinearGradient(0,0,0,UF);g.addColorStop(0,'#1a2350');g.addColorStop(.55,'#8a4a7a');g.addColorStop(1,'#ffab66');x.fillStyle=g;x.fillRect(0,0,W,UF+1);
      x.fillStyle='#fff';for(var i=0;i<40;i++){x.globalAlpha=.2+i%5*.12;x.fillRect(i*173%W,i*61%90,2,2);}x.globalAlpha=1;
      x.fillStyle=O.gecis(x,UF,H,'#2f5a46','#1d3a2b');x.fillRect(0,UF,W,H-UF);});
    O.serit(x,'ufuk',1400,150,function(x){
      x.fillStyle='rgba(255,220,160,.25)';x.beginPath();x.arc(860,112,66,0,7);x.fill();x.fillStyle='#ffe2ad';x.beginPath();x.arc(860,112,42,0,7);x.fill();
      [['#5b3f74',60,0],['#3a2f5e',36,3]].forEach(function(k){x.fillStyle=k[0];x.beginPath();x.moveTo(0,150);for(var i=0;i<=1400;i+=14)x.lineTo(i,150-k[1]*(.75+.45*Math.sin(i/97+k[2])+.25*Math.sin(i/37+k[2]*2)));x.lineTo(1400,150);x.fill();});
      for(var i=0;i<46;i++){var X=230+i*21,h=14+(i*37%9)*(Math.abs(i-23)<13?7:3);x.fillStyle=i%2?'#1c2140':'#232a4e';x.fillRect(X,150-h,18,h);x.fillStyle='#ffd27a';for(var j=0;j<h/9-1;j++)if((i*7+j*5)%3)x.fillRect(X+3+(i+j)%3*5,150-h+4+j*9,3,4);}
    },-220-egri*130,UF-150);
    // yol: ufuktan yakına çokgenler; kenarlar düz ve pürüzsüz kalır
    var nk=[],bolme=3.5,kay=yol%bolme,no=Math.floor(yol/bolme);
    for(var i=44;i>=-1;i--){var zz=i*bolme-kay;if(zz<-2.2)zz=-2.2;var ss=D/(zz+D);nk.push({s:ss,y:UF+(H-UF)*ss,c:yer(0,ss),t:(Math.floor((no+i)/2)%2+2)%2});}
    nk[0].y=UF;
    function serit(u0,u1,r,yalniz){x.fillStyle=r;x.beginPath();
      if(yalniz){for(var i=0;i<nk.length-1;i++){var p=nk[i],q=nk[i+1];if(q.t!==1)continue;x.moveTo(p.c+u0*p.s,p.y);x.lineTo(p.c+u1*p.s,p.y);x.lineTo(q.c+u1*q.s,q.y);x.lineTo(q.c+u0*q.s,q.y);}}
      else{nk.forEach(function(p,i){x[i?'lineTo':'moveTo'](p.c+u0*p.s,p.y);});for(i=nk.length-1;i>=0;i--)x.lineTo(nk[i].c+u1*nk[i].s,nk[i].y);}
      x.fill();}
    x.fillStyle='rgba(120,200,130,.09)';for(i=0;i<nk.length-1;i++)if(nk[i+1].t)x.fillRect(0,nk[i].y,W,nk[i+1].y-nk[i].y);
    serit(-540,540,'#c8402f');serit(-540,540,'#eef1f4',true);serit(-500,500,'#3a414b');
    serit(-488,-478,'#cfd6dc');serit(478,488,'#cfd6dc');serit(-170,-162,'#eef1f4',true);serit(162,170,'#eef1f4',true);
    // kenardaki direkler ve ağaçlar uzaktan yakına
    for(i=9;i>=0;i--){
      var z=i*16-yol%16;if(z<-6)continue;var s=D/(z+D);if(s>1.6)continue;var y=UF+(H-UF)*s;no=Math.floor(yol/16)+i;
      [-1,1].forEach(function(t){
        var k=yer(t*(2+(no*7%3)*.35),s);if(k<-120||k>W+120)return;
        if((no+(t>0?1:0))%3){x.fillStyle='#3b2c26';x.fillRect(k-7*s,y-70*s,14*s,70*s);x.fillStyle='#1d5a44';x.beginPath();x.moveTo(k-75*s,y-50*s);x.lineTo(k,y-270*s);x.lineTo(k+75*s,y-50*s);x.fill();x.fillStyle='#27745a';x.beginPath();x.moveTo(k-55*s,y-130*s);x.lineTo(k,y-290*s);x.lineTo(k+55*s,y-130*s);x.fill();}
        else{x.fillStyle='#7d8a96';x.fillRect(k-5*s,y-300*s,10*s,300*s);x.fillRect(t<0?k:k-90*s,y-300*s,90*s,9*s);x.fillStyle='#ffe9a8';x.fillRect(k+(t<0?55:-90)*s,y-292*s,35*s,10*s);}
      });
    }
    nes.sort(function(p,q){return q.z-p.z;});
    function ciz(o){var s=D/(o.z+D),Y=UF+(H-UF)*s-30*s,k=yer(o.s,s);if(s>1.5||s<.03)return;
      if(o.al){x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(k,Y+24*s,24*s,6*s,0,0,7);x.fill();O.para(x,k,Y-40*s,30*s,yol/9);}
      else araba(x,k,Y,175*s,o.c,true);}
    nes.filter(function(o){return o.z>0;}).forEach(ciz);
    if(dokunmaz<=0||Math.floor(dokunmaz*9)%2){x.save();x.translate(yer(X,1),H-26);x.rotate(ceviri*.07);araba(x,0,0,178,'#ffb41f',false);x.restore();}
    nes.filter(function(o){return o.z<=0;}).forEach(ciz);
    P.ciz(x,d);yazi();
  });
}});
})();
