/* Pişti: bilgisayara karşı ya da sınıflar arası maçta. Eller gizli olduğu için aynı ekranda iki kişilik değildir.
   Maçta 0 hep ekranın altındaki oyuncudur, kk masadaki koltuğu verir; kartları tohum dağıtır, hamle atılan kartın numarasıdır. */
(function(){
function puanK(k){var d=k%13,r=Math.floor(k/13);return d===10||d===0?1:k===r*13+1&&r===3?2:d===9&&r===2?3:0;}
O.ekle({id:'pisti',ad:'Pişti',tur:'kart',renk:'#2b5d4a',nasil:'Kartını ortaya sürükle ya da dokun. Yerdeki son kartla aynı kartı ya da Vale at, yeri topla. Tek kartı alırsan pişti, 10 puan.',
ikon:'<g transform="rotate(-12 40 55)"><rect x="18" y="22" width="40" height="56" rx="5" fill="#fff"/><g transform="translate(27 40) scale(.22)" fill="#c8322b"><path d="M50 92C8 58 10 14 32 14c10 0 16 8 18 16 2-8 8-16 18-16 22 0 24 44-18 78z"/></g><text x="22" y="38" font-size="15" font-weight="bold" font-family="sans-serif" fill="#c8322b">J</text></g><g transform="rotate(10 60 55)"><rect x="44" y="22" width="40" height="56" rx="5" fill="#fff"/><g transform="translate(53 40) scale(.22)" fill="#16202a"><path d="M50 8C36 30 12 40 12 60c0 18 24 24 34 8-1 12-5 20-12 26h32c-7-6-11-14-12-26 10 16 34 10 34-8C88 40 64 30 50 8z"/></g><text x="48" y="38" font-size="15" font-weight="bold" font-family="sans-serif" fill="#16202a">J</text></g>',
basla:function(a){
  var mac=a.mac,B=mac?mac.yon:0,izle=!!mac&&mac.izle,AD=mac?[izle?mac.ad[B]:'Sen',mac.ad[1-B]]:['Sen','Bilgisayar'];function kk(p){return p^B;}function sure(f,ms){if(mac)mac.sure(f,ms);else a.sure(f,ms);}
  var d=(mac?mac.karistir:O.karistir)(O.dizi(52,function(i){return i;})),yer=[],el=[[],[]],al=[0,0],puan=[0,0],pis=[0,0],son=0,sira=B,kilit=true,gor=O.dizi(13,0),kap=0,tut=null;
  var kok=O.el('',a.orta),yazi=O.el('',kok);kok.style.cssText='position:absolute;left:0;top:0;right:0;bottom:0;background:radial-gradient(#2f7a5b,#174a36);border-radius:1rem;border:.5rem solid #4a2c15';yazi.style.cssText='position:absolute;left:0;right:0;text-align:center;font-size:2.4rem;font-weight:bold;color:#ffb41f;top:70%;z-index:80;text-shadow:0 .15rem .3rem #000';
  var ks=O.dizi(52,function(k){var e=O.el('kart',kok,'');e.style.transition='left .28s,top .28s,transform .28s';O.surukle(e,function(t,X,Y,ip){
    if(t===0){tut=!kilit&&sira===0&&!a.bittiMi()&&el[0].indexOf(k)>=0?{x:X,y:Y,l:e.offsetLeft,t:e.offsetTop}:null;if(tut){e.style.transition='none';e.style.zIndex=200;e.style.transform='scale(1.08)';}return;}
    if(!tut)return;var dx=X-tut.x,dy=Y-tut.y;
    if(t===1){e.style.left=tut.l+dx+'px';e.style.top=tut.t+dy+'px';return;}
    var gec=Math.hypot(dx,dy)<e.offsetHeight*.15||dy<-e.offsetHeight*.45;tut=null;e.offsetWidth;e.style.transition='left .28s,top .28s,transform .28s';if(gec&&!ip){if(mac)mac.gonder(k);at(k);}else ciz();
  },true);return e;}),yuz=O.dizi(52,null);
  function koy(k,X,Y,acik,z,ac,gizli){var W=kok.clientWidth,H=kok.clientHeight,g=Math.min(H*.205,W*.13),e=ks[k];e.style.width=g+'px';e.style.height=g*1.4+'px';e.style.left=(W*X-g/2)+'px';e.style.top=(H*Y-g*.7)+'px';e.style.zIndex=z;e.style.transform='rotate('+(ac||0)+'deg)';e.style.visibility=gizli?'hidden':'visible';if(yuz[k]!==acik){yuz[k]=acik;e.innerHTML=O.kartSvg(k,acik);}}
  var top=[[],[]];
  function ciz(){
    d.forEach(function(k,i){koy(k,.1,.5,false,i,0,i<d.length-6);});
    yer.forEach(function(k,i){var n=yer.length;koy(k,.5+(i-(n-1)/2)*Math.min(.03,.25/n),.47,i>=kap||i===n-1,60+i,(k*37%17)-8);});
    el[0].forEach(function(k,i){koy(k,.5+(i-(el[0].length-1)/2)*.15,.84,!izle,120+i);});
    el[1].forEach(function(k,i){koy(k,.5+(i-(el[1].length-1)/2)*.1,.15,false,120+i);});
    [0,1].forEach(function(s){top[s].forEach(function(k,i){koy(k,.9,s?.17:.8,false,i,(k%7)-3,i<top[s].length-4);});});
    a.durum(AD[0]+' '+puan[0]+' – '+puan[1]+' '+AD[1]+(mac&&!a.bittiMi()?' &nbsp; '+(sira===0&&!izle?'Sıra sende':'Sıra: '+AD[sira]):'')+(d.length?' &nbsp; Deste: '+d.length:' &nbsp; Son el'));
  }
  a.boyut(ciz);
  function dagit(ilk){if(ilk){while(d[d.length-1]%13===10)d.unshift(d.pop());for(var i=0;i<4;i++)yer.unshift(d.pop());kap=3;gor[yer[3]%13]++;}for(i=0;i<4;i++){el[kk(0)].push(d.pop());el[kk(1)].push(d.pop());}ciz();}
  function at(k){
    kilit=true;if(mac)mac.sonraki=kk(1-sira);var s=sira,ust=yer[yer.length-1];el[s].splice(el[s].indexOf(k),1);yer.push(k);gor[k%13]++;O.gurultu(.07,2600,.35);ciz();
    var alir=ust!==undefined&&(ust%13===k%13||k%13===10),tek=yer.length===2&&ust%13===k%13;
    sure(function(){
      if(alir){
        if(tek){puan[s]+=k%13===10?20:10;pis[s]++;yazi.textContent=AD[s]+': PİŞTİ!';O.ses('kazan');a.salla();a.patla(ks[k],'#ffd24a',40);a.patla(ks[k],'#e8503f',20);a.halka(ks[k],'#ffd24a',2.4);a.sure(function(){yazi.textContent='';},1300);}else{O.ses('tik');a.halka(ks[k],'#fff',1);}var pu=yer.reduce(function(t,q){return t+puanK(q);},0);if(!tek)a.ucan(ks[k],'+'+yer.length+' kart'+(pu?', '+pu+' puan':''),'#ffd24a',.32);
        yer.forEach(function(q){puan[s]+=puanK(q);});top[s]=top[s].concat(yer);al[s]+=yer.length;yer=[];kap=0;son=s;ciz();
      }
      sira=1-s;
      if(!el[0].length&&!el[1].length){
        if(d.length){sure(function(){dagit();devam();},500);return;}
        yer.forEach(function(q){puan[son]+=puanK(q);});top[son]=top[son].concat(yer);al[son]+=yer.length;yer=[];
        if(al[0]!==al[1])puan[al[0]>al[1]?0:1]+=3;ciz();
        var f=puan[0]-puan[1];if(mac)mac.son(f?kk(f>0?0:1):-1);a.bitti(f>0?'Kazandın!':f<0?AD[1]+' kazandı':'Berabere!',puan[0]+' – '+puan[1]+'. Piştiler: '+pis[0]+' – '+pis[1],f>=0,1200);return;
      }
      devam();
    },alir?620:330);
  }
  function devam(){
    if(mac){
      ciz();if(sira===0&&mac.bizde(kk(0))){kilit=false;return;}
      mac.al(kk(sira),function(q){at(el[sira].indexOf(+q)>=0?+q:el[sira][0]);},function(geri){geri(akil());});return;
    }
    if(sira===0){kilit=false;return;}a.sure(function(){at(akil());},600);
  }
  function akil(){
    var e=el[sira],u=yer[yer.length-1];if(a.z===0&&Math.random()<.45)return O.sec(e);
    if(u!==undefined){
      var ayni=e.filter(function(k){return k%13===u%13;})[0];if(ayni!==undefined)return ayni;
      var v=e.filter(function(k){return k%13===10;})[0],deger=yer.reduce(function(t,k){return t+puanK(k);},0);
      if(v!==undefined&&(yer.length>3||deger>0||a.z<2))return v;
    }
    var q=e.filter(function(k){return k%13!==10;});if(!q.length)return e[0];
    // Zorda: elden atarken rakipte bulunma ihtimali en düşük kartı seçer
    return q.sort(function(m,n){function p(k){var kal=4-gor[k%13]-e.filter(function(c){return c%13===k%13;}).length;return(a.z>1?kal*(yer.length?1:3):0)+puanK(k)*1.5;}return p(m)-p(n);})[0];
  }
  dagit(true);devam();
}});
})();
