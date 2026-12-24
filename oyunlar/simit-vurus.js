/* ×1000 "İlk ateş" sesleri: müzik ve çınlama yok, yalnız taş, rüzgâr ve ateş. Dosya yok, tarayıcı bir kez üretir. */
(function(){
var HAZ=null;
function uret(c){
  var R=c.sampleRate;
  function hs(){return Math.random()*2-1;}
  function ornek(sn,f){var n=Math.floor(R*sn),b=c.createBuffer(1,n,R),d=b.getChannelData(0),i,z={a:0,b:0,c:0,p:0};for(i=0;i<n;i++)d[i]=f(i/R,z,i/n);return b;}
  function dongu(sn,f){var b=ornek(sn+.5,f),d=b.getChannelData(0),n=Math.floor(R*sn),m=d.length-n,q=c.createBuffer(1,n,R),e=q.getChannelData(0),i;for(i=0;i<n;i++)e[i]=i<m?d[i]*i/m+d[n+i]*(1-i/m):d[i];return q;} // dikişsiz döner
  return{R:R,
    cat:ornek(.7,function(t,z){var h=hs();if(Math.random()<(t<.03?420:46*Math.exp(-t*9))/R)z.b=1;z.b*=.994;z.a+=.34*(h-z.a);z.p+=6.2832*(70+120*Math.exp(-t*40))/R;return(z.a*1.5+(h-z.a)*.35)*(Math.exp(-t*75)+z.b*.75*Math.exp(-t*4))+Math.sin(z.p)*.55*Math.exp(-t*20);}),
    dok:ornek(1.3,function(t,z){if(Math.random()<70*Math.exp(-t*2.6)/R){z.b=.3+Math.random()*.7;z.c=.15+Math.random()*.5;}z.b*=.9925;z.a+=(z.c||.3)*(hs()-z.a);return z.a*z.b*1.1;}),
    ruz:dongu(5,function(t,z){z.a+=.02*(1+.5*Math.sin(t*1.2566))*(hs()-z.a);z.b+=.003*(z.a-z.b);return(z.a-z.b)*5*(.62+.38*Math.sin(t*1.2566+1));}),
    cit:dongu(4,function(t,z){if(Math.random()<15/R){z.b=.25+Math.random()*.75;z.c=.985+Math.random()*.012;}z.b*=z.c||.99;var h=hs();z.a+=.5*(h-z.a);z.p+=.03*(h-z.p);return z.a*z.b*z.b*1.2+(z.a-z.p)*.022;}),
    ugu:dongu(4,function(t,z){z.a+=.028*(hs()-z.a);z.b+=.0015*(z.a-z.b);z.c+=.0009*(hs()-z.c);return(z.a-z.b)*4.6*(.75+Math.max(-.5,Math.min(.6,z.c*22)));}),
    tut:ornek(1.8,function(t,z){var k=Math.min(1,t/.16);z.a+=(.012+.2*k*Math.exp(-t*2.6))*(hs()-z.a);z.b+=.002*(z.a-z.b);return(z.a-z.b)*3.1*k*k*Math.exp(-t*2.3)*(.85+.15*Math.sin(t*70));}),
    cek:ornek(1,function(t,z,k){z.a+=(.015+.35*k*k)*(hs()-z.a);z.b+=.01*(z.a-z.b);return(z.a-z.b)*k*k*k*1.7*Math.min(1,(1-k)*60);}),
    kalp:ornek(.9,function(t,z){function v(u,g){return u<0?0:Math.sin(6.2832*(84*u+2.6*(1-Math.exp(-u*30))))*g*Math.exp(-u*13)*Math.min(1,u*300);}z.a+=.02*(hs()-z.a);return Math.tanh((v(t,1)+v(t-.25,.7))*1.7)*.8+z.a*.8*Math.exp(-t*20);}),
    yan:ornek(1.9,function(t,z){z.a+=(.4*Math.exp(-t*1.8)+.05)*(hs()-z.a);return z.a*Math.exp(-t*3.1);}), // taş kubbenin yankısı
    pat:ornek(3.6,function(t,z){z.a+=(.45*Math.exp(-t*3)+.012)*(hs()-z.a);z.b+=.0015*(z.a-z.b);z.p+=6.2832*(58+70*Math.exp(-t*7))/R;return Math.tanh((z.a-z.b)*3*Math.exp(-t*1.25)+Math.sin(z.p)*1.5*Math.exp(-t*1.9))*.85*Math.min(1,t*250);})
  };}
var ATES={cit:.45,ugu:.5,tut:.6}; // ateş sesleri öbürlerinin altında kalır
/* Düzey 777 gösterisine göre ölçülüp ayarlandı (tepe en çok .55, ortalama .08 dolayı). Tahta hoparlörünün veremediği 80 Hz altı kesilir,
   yoksa yalnız cızırtı yapar. guc: aynı anda duyulduğu yere göre kısma */
O.simitVurus=function(c,cikis,guc){
  if(!HAZ||HAZ.R!==c.sampleRate)HAZ=uret(c);
  var ana=c.createGain(),sik=c.createDynamicsCompressor(),kis=c.createGain(),bitti=false;
  ana.gain.value=.8;sik.threshold.value=-20;sik.ratio.value=10;sik.attack.value=.002;sik.release.value=.25;kis.gain.value=.4*(guc||1);var alt=c.createBiquadFilter(),yg=c.createGain();alt.type='highpass';alt.frequency.value=80;alt.Q.value=.6;ana.connect(alt);alt.connect(sik);sik.connect(kis);kis.connect(cikis);
  var yk=c.createConvolver();yk.buffer=HAZ.yan;yg.gain.value=.32;alt.connect(yk);yk.connect(yg);yg.connect(sik);
  function bas(b,t,g,h,don){var k=c.createBufferSource(),q=c.createGain();k.buffer=HAZ[b];k.playbackRate.value=h||1;k.loop=!!don;q.gain.value=g;k.connect(q);q.connect(ana);k.start(t);return[k,q];}
  return{c:c,
    cal:function(b,t,g,h){g*=ATES[b]||1;if(!bitti)bas(b,Math.max(t,c.currentTime),g,h);},
    // b sesi t anında başlar, gir saniyede açılır, sn saniye sürüp cik saniyede söner
    sur:function(b,t,sn,g,gir,cik,h){if(bitti)return;g*=ATES[b]||1;t=Math.max(t,c.currentTime);var q=bas(b,t,0,h,true),v=q[1].gain;v.setValueAtTime(0,t);v.linearRampToValueAtTime(g,t+gir);v.setValueAtTime(g,t+sn-cik);v.linearRampToValueAtTime(0,t+sn);q[0].stop(t+sn+.05);},
    kapat:function(){if(bitti)return;bitti=true;var n=c.currentTime;ana.gain.setValueAtTime(ana.gain.value,n);ana.gain.linearRampToValueAtTime(0,n+.5);setTimeout(function(){kis.disconnect();},700);}
  };
};
})();
