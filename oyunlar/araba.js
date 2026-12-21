/* Araba yarışı: arkadan bakışla üç şeritli düz yol, ufka uzanır. Dokunulan şeride geçilir. */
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
  var gl=x.createLinearGradient(0,-80,0,-10);gl.addColorStop(0,'rgba(255,255,255,.28)');gl.addColorStop(.5,'rgba(255,255,255,0)');gl.addColorStop(1,'rgba(0,0,0,.22)');x.fillStyle=gl;O.kutu(x,-51,-48,102,38,10);x.fill();
  x.fillStyle='rgba(255,255,255,.2)';x.fillRect(-46,-47,92,5);x.fillStyle='rgba(0,0,0,.28)';x.fillRect(-51,-20,102,9);
  x.fillStyle=fren?'#ff3b30':'#b3261e';x.fillRect(-47,-38,20,9);x.fillRect(27,-38,20,9);
  x.fillStyle='#f2f5f7';x.fillRect(-15,-33,30,10);x.fillStyle='#16222e';x.fillRect(-10,-30,20,4);x.restore();
}
O.arabaCiz=araba;
O.ekle({id:'araba',ad:'Araba Yarışı',tur:'hareket',renk:'#8c2f39',nasil:'Geçmek istediğin şeride dokun ya da parmağını sürükle. Araçlara çarpma, altınları topla.',
ikon:'<path d="M38 8h24l34 84H4z" fill="#39424d"/><path d="M49 12h2l1 14h-4zM48 34h4l1 18h-6z" fill="#f2f5f7"/><path d="M33 66l7-16q10-3 20 0l7 16z" fill="#ffb41f"/><path d="M37 65l5-12q8-2 16 0l5 12z" fill="#16222e"/><rect x="27" y="64" width="46" height="18" rx="5" fill="#ffb41f"/><path d="M29 69h9v5h-9zM62 69h9v5h-9z" fill="#b3261e"/><path d="M29 82h9v6h-9zM62 82h9v6h-9z" fill="#111"/>',
basla:function(a){
  var M=Math,W=960,H=540,UF=200,D=9,HIZ=[[20,36],[28,50],[38,68]][a.z],can=3-a.z,seri=1,X=0,yol=0,egri=0,nes=[],son=0,altin=0,gecen=0,hiz=HIZ[0],dokunmaz=0,P=O.parca(),ceviri=0;
  var RN=['#3d9be0','#3fbf7f','#e8edf1','#9a78e8','#e8503f','#42c5c9'];
  var x=a.tuval(W,H,function(px){var y=px<W/3?0:px<W*2/3?1:2;if(y!==seri){seri=y;O.gurultu(.12,500,.12);}});
  x.sur=function(t,X){if(t===1){var y=X<W/3?0:X<W*2/3?1:2;if(y!==seri){seri=y;O.gurultu(.12,500,.12);}}};
  function yer(sx,s){return W/2+(sx*330-X*250)*s;} // düz yol: kenarlar ufuktaki tek noktaya gider
  function puan(){return Math.floor(yol/10)+altin*10;}
  function yazi(){a.durum(Math.floor(hiz*3.2)+' km/s &nbsp; Puan: '+puan()+' &nbsp; '+'♥'.repeat(can));}
  a.kare(function(d){
    hiz+=(Math.min(HIZ[1],HIZ[0]+yol/90)-hiz)*Math.min(1,d*.8);yol+=hiz*d;dokunmaz-=d;
    var fark=seri-1-X,git=Math.min(Math.abs(fark),d*[4.6,5,5.6][a.z]);X+=fark<0?-git:git;ceviri+=((Math.abs(fark)>.05?(fark>0?1:-1):0)-ceviri)*Math.min(1,d*10);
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
    // Gökyüzü, uzak dağlar ve çimen sabit; göz yormasın diye sade renkler
    O.sabit(x,'gok',function(x){
      var g=x.createLinearGradient(0,0,0,UF);g.addColorStop(0,'#5d8fc4');g.addColorStop(1,'#cfe0ea');x.fillStyle=g;x.fillRect(0,0,W,UF+1);
      x.fillStyle='rgba(255,255,255,.55)';[[160,60,40],[420,40,30],[700,72,46],[880,36,26]].forEach(function(b){x.beginPath();x.ellipse(b[0],b[1],b[2]*1.8,b[2]*.45,0,0,7);x.ellipse(b[0]+b[2]*.6,b[1]-b[2]*.25,b[2],b[2]*.42,0,0,7);x.fill();});
      [['#9fb3c2',58,0,.9],['#7f97a8',40,2.3,1],['#61806f',22,4.1,1]].forEach(function(k){x.fillStyle=k[0];x.beginPath();x.moveTo(0,UF);for(var i=0;i<=W;i+=8)x.lineTo(i,UF-k[1]*(.6+.4*Math.sin(i/(90+k[1])+k[2])+.2*Math.sin(i/31+k[2]*2)));x.lineTo(W,UF);x.fill();});
      g=x.createLinearGradient(0,UF,0,H);g.addColorStop(0,'#7c9a6a');g.addColorStop(.25,'#5f8a4e');g.addColorStop(1,'#3f6e37');x.fillStyle=g;x.fillRect(0,UF,W,H-UF);
      g=x.createLinearGradient(0,UF-14,0,UF+26);g.addColorStop(0,'rgba(210,225,232,0)');g.addColorStop(.4,'rgba(210,225,232,.6)');g.addColorStop(1,'rgba(210,225,232,0)');x.fillStyle=g;x.fillRect(0,UF-14,W,40);});
    function py(s){return UF+(H-UF)*s;}
    function dortgen(u0,u1,s0,s1,r){x.fillStyle=r;x.beginPath();x.moveTo(yer(0,s0)+u0*s0,py(s0));x.lineTo(yer(0,s0)+u1*s0,py(s0));x.lineTo(yer(0,s1)+u1*s1,py(s1));x.lineTo(yer(0,s1)+u0*s1,py(s1));x.fill();}
    var SB=1.25; // ekranın altına kadar
    // Çimende ilerledikçe akan, çok hafif şeritler
    var bl=12,ky=yol%(bl*2);for(var i=0;i<12;i++){var z0=i*bl*2-ky,z1=z0+bl;if(z1<-D*.2)continue;var s0=D/(M.max(z0,-D*.2)+D),s1=D/(z1+D);x.fillStyle='rgba(255,255,255,.035)';x.fillRect(0,py(s1),W,py(s0)-py(s1));}
    // Yol: omuz, asfalt, kenar çizgileri tek parça; ufukta kesilmez
    dortgen(-560,560,0,SB,'#8b8a7c');dortgen(-505,505,0,SB,'#4b5159');
    var ag=x.createLinearGradient(0,UF,0,H);ag.addColorStop(0,'rgba(200,215,222,.55)');ag.addColorStop(.18,'rgba(200,215,222,0)');ag.addColorStop(1,'rgba(0,0,0,.08)');
    x.fillStyle=ag;x.beginPath();x.moveTo(yer(0,0)-505*0,UF);x.lineTo(yer(0,SB)+505*SB,py(SB));x.lineTo(yer(0,SB)-505*SB,py(SB));x.fill();
    dortgen(-492,-480,0,SB,'#e9edf0');dortgen(480,492,0,SB,'#e9edf0');
    // Şerit çizgileri: kesik, yol ile birlikte akar
    var cu=14,ck=yol%cu;for(i=0;i<16;i++){var a0=i*cu-ck,a1=a0+cu*.45;if(a1<-D*.5)continue;var t0=D/(M.max(a0,-D*.5)+D),t1=D/(a1+D);[-1,1].forEach(function(t){dortgen(t*166-5,t*166+5,t1,t0,'rgba(240,243,245,.92)');});}
    // Kenardaki ağaçlar ve direkler uzaktan yakına; uzakta yavaşça belirir
    for(i=11;i>=0;i--){
      var z=i*14-yol%14;if(z<-7)continue;var s=D/(z+D);if(s>1.7)continue;var Y=py(s),nn=Math.floor(yol/14)+i,al=Math.min(1,(150-z)/40);x.globalAlpha=al;
      [-1,1].forEach(function(t){
        var k=yer(t*(2.05+(nn*7%3)*.4),s);if(k<-140||k>W+140)return;
        if((nn+(t>0?1:0))%4){x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(k,Y,70*s,12*s,0,0,7);x.fill();x.fillStyle='#4a3428';x.fillRect(k-7*s,Y-70*s,14*s,70*s);
          var tg=x.createLinearGradient(k-75*s,0,k+75*s,0);tg.addColorStop(0,'#2f6b3e');tg.addColorStop(.45,'#3f8a4c');tg.addColorStop(1,'#245633');x.fillStyle=tg;
          x.beginPath();x.moveTo(k-78*s,Y-50*s);x.lineTo(k,Y-240*s);x.lineTo(k+78*s,Y-50*s);x.fill();x.beginPath();x.moveTo(k-58*s,Y-140*s);x.lineTo(k,Y-300*s);x.lineTo(k+58*s,Y-140*s);x.fill();}
        else{x.fillStyle='#8c969e';x.fillRect(k-4*s,Y-300*s,8*s,300*s);x.fillRect(t<0?k:k-80*s,Y-300*s,80*s,7*s);x.fillStyle='#f4f1e4';x.fillRect(k+(t<0?50:-80)*s,Y-294*s,30*s,8*s);}
      });
      x.globalAlpha=1;
    }
    nes.sort(function(p,q){return q.z-p.z;});
    function ciz(o){var s=D/(o.z+D),Y=UF+(H-UF)*s-30*s,k=yer(o.s,s);if(s>1.5||s<.03)return;x.globalAlpha=Math.max(0,Math.min(1,(150-o.z)/35));
      if(o.al){x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(k,Y+24*s,24*s,6*s,0,0,7);x.fill();O.para(x,k,Y-40*s,30*s,yol/9);}
      else araba(x,k,Y,175*s,o.c,true);x.globalAlpha=1;}
    nes.filter(function(o){return o.z>0;}).forEach(ciz);
    if(dokunmaz<=0||Math.floor(dokunmaz*9)%2){x.save();x.translate(yer(X,1),H-26);x.rotate(ceviri*.07);araba(x,0,0,178,'#ffb41f',false);x.restore();}
    nes.filter(function(o){return o.z<=0;}).forEach(ciz);
    P.ciz(x,d);yazi();
  });
}});
})();
