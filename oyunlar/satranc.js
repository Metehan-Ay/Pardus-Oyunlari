/* Satranç: rok, geçerken alma, vezir çıkma, mat, pat, 50 hamle ve üç tekrar dahil. */
(function(){
// Seviyeler motorun kendisiyle oynattığı yüzlerce maçla aralıklandı; resmî Elo değil, yaklaşık karşılıktır.
var SEV=[[400,1,430],[600,1,220],[800,1,95],[1000,2,120],[1200,2,33],[1400,3,28],[1600,4,22],[1800,5,14],[2000,6,0],[2200,20,0]];
O.satrancSev=SEV;
// Motor arka planda çalışır ki tahta donmasın. Tarayıcı buna izin vermezse aynı motor doğrudan kullanılır.
var isci=null,yerel=null,bekleyen=null,no=0;
function motor(s,o,cb){
  bekleyen={no:++no,cb:cb};
  function dogrudan(){var b=bekleyen;if(!yerel)yerel=O.satrancMotoru();setTimeout(function(){if(bekleyen===b){bekleyen=null;b.cb(yerel.sec(s,o));}},60);}
  if(isci===null)try{
    isci=new Worker(URL.createObjectURL(new Blob(['self.O={};var M=('+O.satrancMotoru+')();onmessage=function(e){var c=M.sec(e.data.s,e.data.o);c.no=e.data.no;postMessage(c);};'],{type:'text/javascript'})));
    isci.onmessage=function(e){if(bekleyen&&bekleyen.no===e.data.no){var b=bekleyen;bekleyen=null;b.cb(e.data);}};
    isci.onerror=function(){isci=false;if(bekleyen)dogrudan();};
  }catch(e){isci=false;}
  if(isci)isci.postMessage({s:s,o:o,no:no});else dogrudan();
}
var AT=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],CAP=[[-1,-1],[-1,1],[1,-1],[1,1]],DUZ=[[-1,0],[1,0],[0,-1],[0,1]],HEP=CAP.concat(DUZ);
var DEGER=[0,100,320,330,500,900,0];
function saldiri(t,i,w){ // i karesine w rengi (1 beyaz, -1 siyah) saldırıyor mu
  var r=i>>3,c=i&7,k,R,S,v;
  for(k=-1;k<2;k+=2){R=r+w;S=c+k;if(R>=0&&R<8&&S>=0&&S<8&&t[R*8+S]===w)return true;}
  for(k=0;k<8;k++){R=r+AT[k][0];S=c+AT[k][1];if(R>=0&&R<8&&S>=0&&S<8&&t[R*8+S]===2*w)return true;}
  for(k=0;k<8;k++){
    var y=HEP[k],n=1;R=r+y[0];S=c+y[1];
    while(R>=0&&R<8&&S>=0&&S<8){
      v=t[R*8+S]*w;
      if(v){if(v===5||(v===6&&n===1)||v===(k<4?3:4))return true;break;}
      R+=y[0];S+=y[1];n++;
    }
  }
  return false;
}
function sahta(s,sira){var w=sira?-1:1;return saldiri(s.t,s.t.indexOf(6*w),-w);}
function uret(s,sadeceAlma){
  var t=s.t,w=s.sira?-1:1,h=[];
  function ekle(a,b,x){if(sadeceAlma&&!t[b]&&x!=='ep')return;h.push({a:a,b:b,x:x});}
  for(var i=0;i<64;i++){
    var v=t[i]*w;if(v<=0)continue;
    var r=i>>3,c=i&7,k,R,S;
    if(v===1){
      R=r-w;
      if(!t[R*8+c]){ekle(i,R*8+c);if(r===(w>0?6:1)&&!t[(r-2*w)*8+c])ekle(i,(r-2*w)*8+c,'cift');}
      for(k=-1;k<2;k+=2){S=c+k;if(S<0||S>7)continue;var j=R*8+S;if(t[j]*w<0)ekle(i,j);else if(j===s.ep)ekle(i,j,'ep');}
      continue;
    }
    var Y=v===2?AT:v===3?CAP:v===4?DUZ:HEP;
    for(k=0;k<Y.length;k++){
      R=r+Y[k][0];S=c+Y[k][1];
      while(R>=0&&R<8&&S>=0&&S<8){
        var q=t[R*8+S]*w;if(q>0)break;
        ekle(i,R*8+S);if(q<0||v===2||v===6)break;
        R+=Y[k][0];S+=Y[k][1];
      }
    }
    if(v===6&&!sadeceAlma){
      var b=w>0?60:4,kk=w>0?1:4,kv=w>0?2:8;
      if(i===b&&(s.rok&(kk|kv))&&!saldiri(t,b,-w)){
        if((s.rok&kk)&&!t[b+1]&&!t[b+2]&&t[b+3]===4*w&&!saldiri(t,b+1,-w))ekle(b,b+2,'rok');
        if((s.rok&kv)&&!t[b-1]&&!t[b-2]&&!t[b-3]&&t[b-4]===4*w&&!saldiri(t,b-1,-w))ekle(b,b-2,'rok');
      }
    }
  }
  return h;
}
var ROK={60:3,63:1,56:2,4:12,7:4,0:8};
var K={
  hamleler:function(s,alma){
    var h=uret(s,alma).filter(function(x){return !sahta(K.oyna(s,x),s.sira);});
    function d(x){var y=Math.abs(s.t[x.b]);return y?10*DEGER[y]-DEGER[Math.abs(s.t[x.a])]+1e4:0;}
    return h.sort(function(p,q){return d(q)-d(p);});
  },
  oyna:function(s,h){
    var t=s.t.slice(),v=t[h.a],w=v>0?1:-1,al=t[h.b];
    t[h.a]=0;t[h.b]=v*w===1&&(h.b<8||h.b>55)?(h.v||5)*w:v; // h.v: terfide seçilen taş
    if(h.x==='ep')t[h.b+8*w]=0;
    if(h.x==='rok'){if(h.b>h.a){t[h.b+1]=0;t[h.b-1]=4*w;}else{t[h.b-2]=0;t[h.b+1]=4*w;}}
    return{t:t,sira:1-s.sira,rok:s.rok&~((ROK[h.a]||0)|(ROK[h.b]||0)),ep:h.x==='cift'?h.a-8*w:-1,bos:al||v*w===1?0:s.bos+1};
  },
  kazanan:function(s){
    if(!K.hamleler(s).length)return sahta(s,s.sira)?1-s.sira:-1;
    var g=s.t.filter(function(v){return v&&Math.abs(v)!==6;});
    if(s.bos>=100||!g.length||(g.length===1&&(Math.abs(g[0])===2||Math.abs(g[0])===3))||s.uc)return -1;
    return null;
  },
  puan:function(s){
    var p=0,agir=0,i,v,n;
    for(i=0;i<64;i++){n=Math.abs(s.t[i]);if(n>1&&n<6)agir+=DEGER[n];}
    for(i=0;i<64;i++){
      v=s.t[i];if(!v)continue;n=Math.abs(v);
      var r=v>0?7-(i>>3):i>>3,c=i&7,m=3.5-Math.max(Math.abs(c-3.5),Math.abs(r-3.5));
      var d=DEGER[n]+(n===1?r*r*1.5+(c>2&&c<5?r*5:0):n===2?m*12:n===3?m*7+(r?8:0):n===4?(r===6?20:0):n===5?m*3:agir>2600?(r===0?(c===6||c===2?35:0):-30*r):m*12);
      p+=v>0?d:-d;
    }
    return s.sira?-p:p;
  },
  puanla:function(s,a,b){ // taş alışverişi bitene kadar bak
    var p=K.puan(s);if(p>=b)return p;if(p>a)a=p;
    var h=K.hamleler(s,true);
    for(var i=0;i<h.length;i++){var v=-K.puanla(K.oyna(s,h[i]),-b,-a);if(v>a)a=v;if(a>=b)break;}
    return a;
  }
};
O.satrancK=K;
// Taş çizimleri: Colin M.L. Burnett (cburnett), GPLv2+. Lichess ve Wikipedia aynı taşları kullanır.
var TAS={'1':'<path fill="#fff" stroke="#000" stroke-linecap="round" stroke-width="1.5" d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"/>',
'-1':'<path stroke="#000" stroke-linecap="round" stroke-width="1.5" d="M22.5 9a4 4 0 0 0-3.22 6.38 6.48 6.48 0 0 0-.87 10.65c-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47a6.46 6.46 0 0 0-.87-10.65A4.01 4.01 0 0 0 22.5 9z"/>',
'2':'<g fill="none" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path fill="#fff" d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path fill="#fff" d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><path fill="#000" d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0m5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5"/></g>',
'-2':'<g fill="none" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path fill="#000" d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path fill="#000" d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.04-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-1-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-2 2.5-3c1 0 1 3 1 3"/><path fill="#ececec" stroke="#ececec" d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0m5.43-9.75a.5 1.5 30 1 1-.86-.5.5 1.5 30 1 1 .86.5"/><path fill="#ececec" stroke="none" d="m24.55 10.4-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34s-5.79-6.64-9.19-7.16z"/></g>',
'3':'<g fill="none" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><g fill="#fff" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path stroke-linejoin="miter" d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5"/></g>',
'-3':'<g fill="none" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><g fill="#000" stroke-linecap="butt"><path d="M9 36c3.4-1 10.1.4 13.5-2 3.4 2.4 10.1 1 13.5 2 0 0 1.6.5 3 2-.7 1-1.6 1-3 .5-3.4-1-10.1.5-13.5-1-3.4 1.5-10.1 0-13.5 1-1.4.5-2.3.5-3-.5 1.4-2 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path stroke="#ececec" stroke-linejoin="miter" d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5"/></g>',
'4':'<g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path stroke-linecap="butt" d="M9 39h27v-3H9zm3-3v-4h21v4zm-1-22V9h4v2h5V9h5v2h5V9h4v5"/><path d="m34 14-3 3H14l-3-3"/><path stroke-linecap="butt" stroke-linejoin="miter" d="M31 17v12.5H14V17"/><path d="m31 29.5 1.5 2.5h-20l1.5-2.5"/><path fill="none" stroke-linejoin="miter" d="M11 14h23"/></g>',
'-4':'<g fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path stroke-linecap="butt" d="M9 39h27v-3H9zm3.5-7 1.5-2.5h17l1.5 2.5zm-.5 4v-4h21v4z"/><path stroke-linecap="butt" stroke-linejoin="miter" d="M14 29.5v-13h17v13z"/><path stroke-linecap="butt" d="M14 16.5 11 14h23l-3 2.5zM11 14V9h4v2h5V9h5v2h5V9h4v5z"/><path fill="none" stroke="#ececec" stroke-linejoin="miter" stroke-width="1" d="M12 35.5h21m-20-4h19m-18-2h17m-17-13h17M11 14h23"/></g>',
'5':'<g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0m16.5-4.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0"/><path stroke-linecap="butt" d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14z"/><path stroke-linecap="butt" d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path fill="none" d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0"/></g>',
'-5':'<g fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><g stroke="none"><circle cx="6" cy="12" r="2.75"/><circle cx="14" cy="9" r="2.75"/><circle cx="22.5" cy="8" r="2.75"/><circle cx="31" cy="9" r="2.75"/><circle cx="39" cy="12" r="2.75"/></g><path stroke-linecap="butt" d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5z"/><path stroke-linecap="butt" d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path fill="none" stroke-linecap="butt" d="M11 38.5a35 35 1 0 0 23 0"/><path fill="none" stroke="#ececec" d="M11 29a35 35 1 0 1 23 0m-21.5 2.5h20m-21 3a35 35 1 0 0 22 0m-23 3a35 35 1 0 0 24 0"/></g>',
'6':'<g fill="none" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path stroke-linejoin="miter" d="M22.5 11.63V6M20 8h5"/><path fill="#fff" stroke-linecap="butt" stroke-linejoin="miter" d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path fill="#fff" d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10z"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0"/></g>',
'-6':'<g fill="none" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path stroke-linejoin="miter" d="M22.5 11.6V6"/><path fill="#000" stroke-linecap="butt" stroke-linejoin="miter" d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path fill="#000" d="M11.5 37a22.3 22.3 0 0 0 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10z"/><path stroke-linejoin="miter" d="M20 8h5"/><path stroke="#ececec" d="M32 29.5s8.5-4 6-9.7C34.1 14 25 18 22.5 24.6v2.1-2.1C20 18 9.9 14 7 19.9c-2.5 5.6 4.8 9 4.8 9"/><path stroke="#ececec" d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0"/></g>'};
function tas(v){return O.svg(TAS[v],'0 0 45 45');}
/* Açılış adları: hamleler "kareden kareye" yazılır, en uzun eşleşen gösterilir */
var ACILIS={};
('e2e4|Şah Piyonu Açılışı;e2e4e7e5|Açık Oyun;e2e4e7e5g1f3b8c6|Şah Atı Açılışı;e2e4e7e5g1f3b8c6f1b5|İspanyol Açılışı;e2e4e7e5g1f3b8c6f1b5a7a6|İspanyol: Morphy Savunması;e2e4e7e5g1f3b8c6f1b5g8f6|İspanyol: Berlin Savunması;e2e4e7e5g1f3b8c6f1c4|İtalyan Açılışı;e2e4e7e5g1f3b8c6f1c4f8c5|İtalyan: Giuoco Piano;e2e4e7e5g1f3b8c6f1c4f8c5b2b4|Evans Gambiti;e2e4e7e5g1f3b8c6f1c4g8f6|İki At Savunması;e2e4e7e5g1f3b8c6f1c4g8f6f3g5|İki At: Kızarmış Ciğer hattı;e2e4e7e5g1f3b8c6d2d4|İskoç Açılışı;e2e4e7e5g1f3b8c6b1c3|Üç At Açılışı;e2e4e7e5g1f3b8c6b1c3g8f6|Dört At Açılışı;e2e4e7e5g1f3g8f6|Rus Savunması (Petrov);e2e4e7e5g1f3d7d6|Philidor Savunması;e2e4e7e5f2f4|Şah Gambiti;e2e4e7e5f2f4e5f4|Kabul Edilen Şah Gambiti;e2e4e7e5b1c3|Viyana Açılışı;e2e4e7e5f1c4|Fil Açılışı;e2e4e7e5d2d4|Merkez Oyunu;e2e4e7e5d1h5|Çoban Matı denemesi;e2e4c7c5|Sicilya Savunması;e2e4c7c5b1c3|Kapalı Sicilya;e2e4c7c5c2c3|Sicilya: Alapin;e2e4c7c5d2d4|Sicilya: Smith-Morra;e2e4c7c5g1f3d7d6|Sicilya: Modern hatlar;e2e4c7c5g1f3d7d6d2d4c5d4f3d4g8f6b1c3a7a6|Sicilya: Najdorf;e2e4c7c5g1f3d7d6d2d4c5d4f3d4g8f6b1c3g7g6|Sicilya: Ejderha;e2e4c7c5g1f3b8c6|Sicilya: Eski hat;e2e4c7c5g1f3e7e6|Sicilya: Fransız hattı;e2e4e7e6|Fransız Savunması;e2e4e7e6d2d4d7d5e4e5|Fransız: İlerleme;e2e4e7e6d2d4d7d5b1c3f8b4|Fransız: Winawer;e2e4c7c6|Caro-Kann Savunması;e2e4c7c6d2d4d7d5e4e5|Caro-Kann: İlerleme;e2e4d7d5|İskandinav Savunması;e2e4g8f6|Alekhine Savunması;e2e4d7d6|Pirc Savunması;e2e4g7g6|Modern Savunma;e2e4b7b6|Owen Savunması;e2e4b8c6|Nimzowitsch Savunması;d2d4|Vezir Piyonu Açılışı;d2d4d7d5|Kapalı Oyun;d2d4d7d5c2c4|Vezir Gambiti;d2d4d7d5c2c4d5c4|Kabul Edilen Vezir Gambiti;d2d4d7d5c2c4e7e6|Reddedilen Vezir Gambiti;d2d4d7d5c2c4c7c6|Slav Savunması;d2d4d7d5c1f4|Londra Sistemi;d2d4d7d5g1f3g8f6c1f4|Londra Sistemi;d2d4g8f6|Hint Savunması;d2d4g8f6c1f4|Londra Sistemi;d2d4g8f6g1f3e7e6c1f4|Londra Sistemi;d2d4g8f6c1g5|Trompowsky Atağı;d2d4g8f6c2c4g7g6|Şah Hint Savunması;d2d4g8f6c2c4g7g6b1c3d7d5|Grünfeld Savunması;d2d4g8f6c2c4e7e6b1c3f8b4|Nimzo-Hint Savunması;d2d4g8f6c2c4e7e6g1f3b7b6|Vezir Hint Savunması;d2d4g8f6c2c4e7e6g2g3|Katalan Açılışı;d2d4g8f6c2c4c7c5|Benoni Savunması;d2d4g8f6c2c4e7e5|Budapeşte Gambiti;d2d4f7f5|Hollanda Savunması;d2d4e7e5|Englund Gambiti;c2c4|İngiliz Açılışı;c2c4e7e5|İngiliz: Ters Sicilya;g1f3|Réti Açılışı;f2f4|Bird Açılışı;b2b3|Larsen Açılışı;b2b4|Sokolsky Açılışı;g2g4|Grob Atağı;g2g3|Şah Fianketosu').split(';').forEach(function(s){var p=s.split('|');ACILIS[p[0]]=p[1];});
var HARF=['','','A','F','K','V','Ş'],SURE=[[0,0],[3,2],[5,3],[10,0],[10,5],[15,10]],SIMGE={bas:'M22 14v72M82 14L38 50l44 36z',geri:'M70 14L26 50l44 36z',ileri:'M30 14l44 36-44 36z',son:'M78 14v72M18 14l44 36-44 36z'};
function kare(i){return 'abcdefgh'[i&7]+(8-(i>>3));}
/* Hamlenin yazılışı: At A, Fil F, Kale K, Vezir V, Şah Ş */
function yazilis(s,h){
  var v=Math.abs(s.t[h.a]),y=K.oyna(s,h),al=s.t[h.b]||h.x==='ep',m,son=sahta(y,y.sira)?(K.hamleler(y).length?'+':'#'):'';
  if(h.x==='rok')m=h.b>h.a?'O-O':'O-O-O';
  else if(v===1)m=(al?kare(h.a)[0]+'x':'')+kare(h.b)+(h.b<8||h.b>55?'='+HARF[h.v||5]:'');
  else{var b=K.hamleler(s).filter(function(x){return x.b===h.b&&x.a!==h.a&&s.t[x.a]===s.t[h.a];}),k='';if(b.length){if(!b.some(function(x){return(x.a&7)===(h.a&7);}))k=kare(h.a)[0];else if(!b.some(function(x){return x.a>>3===h.a>>3;}))k=kare(h.a)[1];else k=kare(h.a);}m=HARF[v]+k+(al?'x':'')+kare(h.b);}
  return m+son;
}
/* Ön hamle: rakip oynamadan önce taşın gidebileceği bütün kareler; yoldaki taşlara bakılmaz */
function onKareler(s,i){
  var v=Math.abs(s.t[i]),w=s.t[i]>0?1:-1,r=i>>3,c=i&7,o=[];function ek(R,S){if(R>=0&&R<8&&S>=0&&S<8)o.push(R*8+S);}
  if(v===1){ek(r-w,c);ek(r-w,c-1);ek(r-w,c+1);if(r===(w>0?6:1))ek(r-2*w,c);return o;}
  (v===2?AT:v===3?CAP:v===4?DUZ:HEP).forEach(function(y){for(var n=1;n<(v===2||v===6?2:8);n++)ek(r+y[0]*n,c+y[1]*n);});
  if(v===6&&i===(w>0?60:4)){if(s.rok&(w>0?1:4))ek(r,c+2);if(s.rok&(w>0?2:8))ek(r,c-2);}return o;
}
function kazanma(p){return 50+50*(2/(1+Math.exp(-.00368208*Math.max(-1500,Math.min(1500,p))))-1);} // puanı kazanma yüzdesine çevirir
function puanYaz(p){if(Math.abs(p)>29000)return(p<0?'−':'')+'M'+Math.ceil((30000-Math.abs(p))/2);return(p<0?'−':'+')+(Math.abs(p)/100).toFixed(1);}
function bulKonum(q){var t=[];q[0].replace(/\d+|[a-zA-Z]/g,function(m){if(/\d/.test(m))for(var i=0;i<+m;i++)t.push(0);else{var n='pnbrqk'.indexOf(m.toLowerCase())+1;t.push(m===m.toUpperCase()?n:-n);}});return{t:t,sira:q[1],rok:q[2],ep:q[3],bos:0};}

O.ekle({id:'satranc',ad:'Satranç',tur:'masa',iki:true,ikiZor:true,zorYok:true,renk:'#6a5fa8',nasil:'Taşını sürükle ya da taşa, sonra kareye dokun. Sıra rakipteyken yaptığın hamle ön hamle olur, rakip oynayınca hemen oynanır.',
ikon:'<g transform="scale(2.2)">'+TAS[2]+'</g>',
basla:function(a){
  var elo=+O.oku('satranc.elo')||800,benim=+O.oku('satranc.benim')||800,mac=+O.oku('satranc.mac')||0,sureNo=+O.oku('satranc.sure')||0,renk=O.oku('satranc.renk')||'0';
  var S,KON,HAM,SAN,bak=0,mod='giris',ben=0,cevir=false,sec=-1,hed=[],on=null,saat=[0,0],ek=0,yardim=false,bitis=null,oklar=[],an=null,dusunuyor=false,sure=null,bulNo=0,bul=null,bulAdim=0,dene=0;
  function basKonum(){return{t:[-4,-2,-3,-5,-6,-3,-2,-4,-1,-1,-1,-1,-1,-1,-1,-1].concat(O.dizi(32,0),[1,1,1,1,1,1,1,1,4,2,3,5,6,3,2,4]),sira:0,rok:15,ep:-1,bos:0};}
  function sifirla(s){S=s||basKonum();KON=[S];HAM=[];SAN=[];bak=0;sec=-1;hed=[];on=null;oklar=[];an=null;bitis=null;yardim=false;dusunuyor=false;}
  function insan(r){return a.iki||r===ben;}
  function canli(){return bak===KON.length-1;}
  function sev(){return SEV.filter(function(v){return v[0]===elo;})[0]||SEV[2];}

  /* ---- Tahta ---- */
  var g=a.izgara(8,8,function(j){bas(yer(j));}),bar=O.el('',g.el,'<i></i><b></b>'),ust=O.el('',g.el);
  g.el.className+=' sat';g.el.style.cssText+=';position:relative;box-shadow:0 0 0 .5rem #2b3138,0 .7rem 2rem .4rem rgba(0,0,0,.5)';ust.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:6';
  bar.className='sat-bar';bar.style.display='none';
  function yer(j){return cevir?63-j:j;}
  function kr(i){return g.h[cevir?63-i:i];}
  a.tasi(g,function(j){bas(yer(j));},function(j){var i=yer(j);if(!secilir(i))return null;if(sec!==i)bas(i);return sec===i?g.h[j].firstChild:null;});
  // 1 hamle yapabilir, 2 ön hamle yapabilir
  function secilir(i){
    if(mod==='oyun'&&!bitis&&canli()){var v=S.t[i]*(S.sira?-1:1);if(insan(S.sira))return v>0?1:0;return S.t[i]*(ben?-1:1)>0?2:0;}
    if(mod==='bulmaca'&&bul&&!dusunuyor&&S.sira===ben)return S.t[i]*(S.sira?-1:1)>0?1:0;return 0;
  }
  function hedefler(){hed=[];if(sec<0)return;var k=secilir(sec);if(k===1)hed=K.hamleler(S).filter(function(x){return x.a===sec;});else if(k===2)hed=onKareler(S,sec).map(function(b){return{a:sec,b:b,on:true};});if(!hed.length)sec=-1;}
  function bas(i){
    if(terfi){terfi.remove();terfi=null;}
    if(!canli()&&mod==='oyun'&&!bitis){git(KON.length-1);return;}
    var h=hed.filter(function(x){return x.b===i;})[0];
    if(h){
      var ter=Math.abs(S.t[h.a])===1&&(h.b<8||h.b>55);sec=-1;hed=[];
      if(h.on){on={a:h.a,b:h.b};O.nota(380,.06);ciz();return;}
      if(ter){terfiSor(h);ciz();return;}hamle(h);return;
    }
    if(on){on=null;O.nota(240,.06);}
    sec=sec===i||!secilir(i)?-1:i;hedefler();ciz();
  }
  var terfi=null;
  function terfiSor(h){
    var e=kr(h.b),b=e.offsetWidth,as=e.offsetTop>b*3,w=S.sira?-1:1;terfi=O.el('',g.el);
    terfi.style.cssText='position:absolute;z-index:8;background:#f2f5f7;border-radius:.5rem;box-shadow:0 .5rem 1.5rem rgba(0,0,0,.7);left:'+e.offsetLeft+'px;top:'+(as?e.offsetTop-3*b:e.offsetTop)+'px;width:'+b+'px';
    [5,2,4,3].forEach(function(v){var t=O.el('h',terfi,tas(v*w));t.style.borderBottom='1px solid #c9d2da';O.dokun(t,function(q){if(q.stopPropagation)q.stopPropagation();terfi.remove();terfi=null;h.v=v;hamle(h);});});
  }
  var eski=[],resL={};
  function tasResim(v){if(!resL[v]){var i=resL[v]=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(tas(v).replace('<svg ','<svg width="160" height="160" '));}return resL[v];}
  [1,2,3,4,5].forEach(function(v){tasResim(v);tasResim(-v);});
  function ciz(){
    var s=KON[bak],son=bak?HAM[bak-1]:null,ac=bak===KON.length-1,sah=sahta(s,s.sira)?s.t.indexOf(s.sira?-6:6):-1;
    for(var j=0;j<64;j++){
      var i=yer(j),v=s.t[i],koyu=((i>>3)+i)%2,e=g.h[j],h=ac&&hed.filter(function(x){return x.b===i;})[0],r=koyu?'#b58863':'#f0d9b5';
      if(son&&(son.a===i||son.b===i))r=koyu?'#aaa23a':'#cdd26a';if(i===sah)r='#e2604f';if(ac&&on&&(on.a===i||on.b===i))r=koyu?'#5d7a94':'#8aa5bb';if(ac&&i===sec)r=koyu?'#5f8a4a':'#83a85f';
      var k=v+'.'+(cevir?1:0);if(eski[j]!==k){eski[j]=k;e.innerHTML=(v?tas(v):'')+(j>55?'<u class="kor" style="right:6%;bottom:2%">'+'abcdefgh'[i&7]+'</u>':'')+(j%8?'':'<u class="kor" style="left:5%;top:2%">'+(8-(i>>3))+'</u>');e.style.color=koyu?'#f0d9b5':'#b58863';}
      e.style.background=r;e.className='h'+(h?' hedef'+(h.on?' on':'')+(v||h.x==='ep'?' al':''):'');
    }
    okCiz();
  }
  function okCiz(){
    var h='';if(canli()||an)oklar.forEach(function(o){
      if(o.k!==undefined&&o.k!==bak)return;var p=cevir?63-o.a:o.a,q=cevir?63-o.b:o.b,x0=(p&7)+.5,y0=(p>>3)+.5,x1=(q&7)+.5,y1=(q>>3)+.5,u=Math.hypot(x1-x0,y1-y0),dx=(x1-x0)/u,dy=(y1-y0)/u;
      h+='<g opacity=".78" fill="'+o.c+'" stroke="'+o.c+'"><path d="M'+(x0+dx*.2)+' '+(y0+dy*.2)+'L'+(x1-dx*.38)+' '+(y1-dy*.38)+'" stroke-width=".17" stroke-linecap="round"/><path stroke="none" d="M'+(x1-dx*.06)+' '+(y1-dy*.06)+'L'+(x1-dx*.5-dy*.24)+' '+(y1-dy*.5+dx*.24)+'L'+(x1-dx*.5+dy*.24)+' '+(y1-dy*.5-dx*.24)+'z"/></g>';});
    ust.innerHTML=h?O.svg(h,'0 0 8 8'):'';if(h)ust.firstChild.style.cssText='width:100%;height:100%';
  }
  function kay(nereden,nereye){a.kaydir(g,cevir?63-nereden:nereden,cevir?63-nereye:nereye);}

  /* ---- Hamle akışı ---- */
  function anahtar(s){return s.t.join()+s.sira+s.rok+'/'+s.ep;}
  function sonucNe(){
    if(!K.hamleler(S).length)return sahta(S,S.sira)?{k:1-S.sira,m:'Şah mat.'}:{k:-1,m:'Pat: oynayacak hamle kalmadı.'};
    if(S.bos>=100)return{k:-1,m:'50 hamledir taş alınmadı, piyon sürülmedi.'};if(K.kazanan(S)===-1)return{k:-1,m:'Mat edecek taş kalmadı.'};
    var n=0,x=anahtar(S);KON.forEach(function(s){if(anahtar(s)===x)n++;});return n>2?{k:-1,m:'Aynı konum üç kez tekrarlandı.'}:null;
  }
  function yurut(h){ // tahtayı ve kaydı ilerletir, ses ve efekt verir
    var vu=S.t[h.b]||(h.x==='ep'?1:0),vs=S.sira;SAN.push(yazilis(S,h));HAM.push(h);S=K.oyna(S,h);KON.push(S);bak=KON.length-1;sec=-1;hed=[];oklar=[];ciz();kay(h.a,h.b);if(h.x==='rok')kay(h.b>h.a?h.a+3:h.a-4,(h.a+h.b)/2);
    if(vu){var ep=h.x==='ep'?h.b+(vs?-8:8):h.b,A=kr(h.a).getBoundingClientRect(),B=kr(h.b).getBoundingClientRect();a.parcala(kr(ep),tasResim(vu<0||h.x==='ep'&&!vs?-Math.abs(vu):vu),vs?'#ffe9b8':'#ffb347',Math.atan2(B.top-A.top,B.left-A.left),130);a.sure(function(){O.gurultu(.16,700,.6);O.nota(190,.12);},130);}else O.nota(520,.06);
    if(sahta(S,S.sira)){a.halka(kr(S.t.indexOf(S.sira?-6:6)),'#e8503f',1.7,200);O.nota(760,.12,.05);}
  }
  function hamle(h){
    if(mod==='bulmaca'){bulHamle(h);return;}
    if(bitis)return;var r=S.sira;yurut(h);if(sure&&HAM.length>1)saat[r]+=ek;kaydet();var s=sonucNe();if(s){bitir(s);return;}
    panelYaz();
    if(!insan(S.sira))rakip();
    else if(on){var o=on;on=null;a.sure(function(){if(bitis||!canli())return;var x=K.hamleler(S).filter(function(q){return q.a===o.a&&q.b===o.b;})[0];if(x){if(Math.abs(S.t[x.a])===1&&(x.b<8||x.b>55))x.v=5;hamle(x);}else{O.nota(200,.1);ciz();}},70);}
    ciz();
  }
  function rakip(){
    var v=sev(),b=Date.now(),s=S,kal=saat[S.sira],ms=sure?Math.max(60,Math.min(1800,kal*25+ek*500)):1800;dusunuyor=true;
    motor(s,{derinlik:v[1],sapma:v[2],ms:ms,gecmis:KON.slice(-11,-1)},function(c){
      var bekle=sure&&kal<20?200:HAM.length<6?450:550+Math.random()*(sure?700:350);
      a.sure(function(){if(S!==s||bitis)return;dusunuyor=false;hamle(K.hamleler(s).filter(function(x){return x.a===c.a&&x.b===c.b;})[0]);},Math.max(0,bekle-(Date.now()-b)));});
  }
  var sonT=0,uyar=0;
  a.tekrar(function(){
    var t=Date.now(),d=Math.min(1,(t-sonT)/1000);sonT=t;if(mod!=='oyun'||!sure||bitis||!HAM.length)return;var r=S.sira;saat[r]-=d;
    if(saat[r]<10&&insan(r)&&Math.ceil(saat[r])!==uyar){uyar=Math.ceil(saat[r]);O.nota(900,.04);}
    if(saat[r]<=0){saat[r]=0;var ta=S.t.filter(function(q){return q*(r?1:-1)>0;}).length;bitir(ta>1?{k:1-r,m:'Süre bitti.'}:{k:-1,m:'Süre bitti ama rakibin mat edecek taşı yok.'});return;}
    saatYaz();
  },100);

  /* ---- Yan panel ---- */
  var pn=O.el('',a.panel()),P={};pn.style.cssText='width:100%;height:100%;display:flex;flex-direction:column;justify-content:center';
  function tus(ata,yazi,fn,css){var e=O.el('tus',ata,yazi);e.style.cssText='min-height:3.7rem;font-size:1.35rem;'+(css||'');O.dokun(e,fn);return e;}
  function baslik(m){O.el('',pn,m).style.cssText='font-size:1.1rem;color:#93a7b8;margin:.35rem .3rem 0';}
  function sutun(n){var e=O.el('tuslar',pn);e.style.gridTemplateColumns='repeat('+n+',1fr)';return e;}
  function giris(){
    mod='giris';sure=null;sifirla();cevir=false;bar.style.display='none';ciz();pn.innerHTML='';P={};a.durum('');
    if(!a.iki){
      O.el('',pn,'Senin Elon<br><b style="font-size:2.4rem;color:#ffb41f;line-height:1.1">'+benim+'</b> &nbsp; '+(mac?mac+' maç':'ilk maçın')).style.cssText='background:#1d2b38;border-radius:.8rem;padding:.35rem .7rem;text-align:center;margin:0 .25rem;font-size:1.1rem;color:#93a7b8';
      baslik('Rakibin gücü');var q=O.el('tuslar',pn);q.style.gridTemplateColumns='1fr 1.5fr 1fr';
      var eksi=tus(q,'−',function(){el(-200);},'font-size:2rem'),orta=O.el('',q);tus(q,'+',function(){el(200);},'font-size:2rem');orta.style.cssText='display:flex;align-items:center;justify-content:center;font-size:2.5rem;font-weight:bold';
      function el(d){elo=Math.max(400,Math.min(2200,elo+d));O.yaz('satranc.elo',elo);O.ses('tik');orta.innerHTML=elo;}orta.innerHTML=elo;tus(pn,'Bana denk rakip',function(){elo=Math.max(400,Math.min(2200,Math.round(benim/200)*200));el(0);});
      baslik('Rengin');secenek(['Beyaz','Rastgele','Siyah'],['0','r','1'],function(){return renk;},function(v){renk=v;O.yaz('satranc.renk',v);},3);
    }
    baslik('Süre (dakika + hamle başı saniye)');secenek(SURE.map(function(s){return s[0]?s[0]+'+'+s[1]:'Süresiz';}),[0,1,2,3,4,5],function(){return sureNo;},function(v){sureNo=v;O.yaz('satranc.sure',v);},3);
    tus(pn,'Maça başla',function(){baslat();},'background:#3fbf7f;color:#0a1016;min-height:4.6rem;font-size:1.8rem;margin-top:.5rem');
    var y=yarim();if(y)tus(pn,'Yarım kalan maça dön<small>'+Math.ceil(y.h.length/2)+'. hamle</small>',function(){baslat(y);},'background:#ffb41f;color:#0a1016');
    if(!a.iki&&O.satrancBul)tus(pn,'Bulmacalar<small>'+Math.min(O.satrancBul.length,+O.oku('satranc.bul')||0)+' çözüldü</small>',function(){bulmaca(Math.min(O.satrancBul.length-1,+O.oku('satranc.bul')||0));},'min-height:3.7rem');
  }
  function secenek(ad,deg,oku,yaz,n){var q=sutun(n),l=ad.map(function(m,i){return tus(q,m,function(){yaz(deg[i]);O.ses('tik');boya();});});function boya(){l.forEach(function(e,i){e.className='tus'+(String(oku())===String(deg[i])?' secili':'');});}boya();}
  function anaht(){return 'satranc.yarim'+(a.iki?2:1);}
  function yarim(){try{var y=JSON.parse(O.oku(anaht())||'null');return y&&y.h.length?y:null;}catch(e){return null;}}
  function kaydet(){O.yaz(anaht(),bitis?'':JSON.stringify({h:HAM.map(function(h){return[h.a,h.b,h.v||0];}),ben:ben,elo:elo,sure:sureNo,saat:saat,y:yardim}));}
  function baslat(y){
    sifirla();mod='oyun';ben=a.iki?0:renk==='r'?O.rast(2):+renk;
    if(y){ben=y.ben;elo=y.elo;sureNo=y.sure;yardim=y.y;}
    sure=SURE[sureNo][0]?SURE[sureNo]:null;ek=sure?sure[1]:0;saat=sure?[sure[0]*60,sure[0]*60]:[0,0];cevir=!a.iki&&ben===1;
    if(y){y.h.forEach(function(q){var h=K.hamleler(S).filter(function(x){return x.a===q[0]&&x.b===q[1];})[0];if(q[2])h.v=q[2];SAN.push(yazilis(S,h));HAM.push(h);S=K.oyna(S,h);KON.push(S);});bak=KON.length-1;saat=y.saat;}
    sonT=Date.now();O.ses('tik');macPanel();ciz();if(!insan(S.sira))rakip();
  }
  function oyuncuKutu(){var e=O.el('oyuncu',pn);e.style.cssText='min-height:4rem;flex:none;font-size:1.3rem';return e;}
  function macPanel(){
    pn.innerHTML='';P={};P.u=oyuncuKutu();P.ac=O.el('',pn);P.ac.style.cssText='flex:none;font-size:1.12rem;color:#93a7b8;padding:.25rem .4rem;min-height:1.9rem;white-space:nowrap;overflow:hidden';
    P.l=O.el('',pn);P.l.style.cssText='flex:1 1 0;min-height:0;background:#16212b;border-radius:.6rem;margin:0 .25rem;overflow:hidden;position:relative';P.li=O.el('',P.l);
    // Hamle listesi parmakla kaydırılır, hamleye dokununca o ana gidilir
    var y0=0,s0=0,k0=false;O.surukle(P.l,function(t,X,Y){if(t===0){y0=Y;s0=P.l.scrollTop;k0=false;return;}if(Math.abs(Y-y0)>10)k0=true;if(k0)P.l.scrollTop=s0+y0-Y;if(t===2&&!k0){var e=document.elementFromPoint(X,Y),n=e&&e.getAttribute('data-n');if(n)git(+n);}});
    P.gr=O.el('',pn);P.gr.style.cssText='flex:none;margin:.3rem .25rem 0;display:none;position:relative';
    O.surukle(P.gr,function(t,X){if(t===2||!an)return;var r=P.gr.getBoundingClientRect();git(Math.max(0,Math.min(KON.length-1,Math.round((X-r.left)/r.width*(KON.length-1)))));});
    var nv=sutun(4);nv.style.flex='none';[['bas',function(){git(0);}],['geri',function(){git(bak-1);}],['ileri',function(){git(bak+1);}],['son',function(){git(KON.length-1);}]].forEach(function(q){tus(nv,O.svg('<path d="'+SIMGE[q[0]]+'" fill="currentColor" stroke="currentColor" stroke-width="9" stroke-linejoin="round"/>'),q[1]).firstChild.style.cssText='width:1.8rem;height:1.8rem';});
    P.b=O.el('',pn);P.b.style.flex='none';P.a=oyuncuKutu();dugmeler();panelYaz();
  }
  function dugmeler(){
    P.b.innerHTML='';var q=O.el('tuslar',P.b);q.style.gridTemplateColumns='1fr 1fr';var c='min-height:3.5rem;font-size:1.25rem';
    if(bitis){
      tus(q,'Yeni maç',giris,c+';background:#3fbf7f;color:#0a1016');P.an=tus(q,an?'Analiz sürüyor':'Maçı analiz et',analiz,c+(an?'':';background:#ffb41f;color:#0a1016'));tus(q,'Tahtayı çevir',don,c+';grid-column:span 2');return;
    }
    tus(q,'Geri al',geriAl,c);if(!a.iki)tus(q,'İpucu',ipucu,c);tus(q,'Tahtayı çevir',don,c);
    tus(q,a.iki?'Berabere':'Beraberlik iste',beraber,c);var tr=tus(q,'Terk et',function(){if(bitis)return;if(!tr.emin){tr.emin=true;tr.innerHTML='Emin misin?';tr.style.background='#e8503f';a.sure(function(){tr.emin=false;tr.innerHTML='Terk et';tr.style.background='';},2500);return;}bitir({k:a.iki?1-S.sira:1-ben,m:(a.iki?['Beyaz','Siyah'][S.sira]+' terk etti.':'Maçı terk ettin.')});},c+(a.iki?';grid-column:span 2':';grid-column:span 2'));
  }
  function don(){cevir=!cevir;eski=[];O.ses('tik');ciz();panelYaz();}
  function git(n){
    n=Math.max(0,Math.min(KON.length-1,n));if(n===bak)return;var ileri=n===bak+1,geri=n===bak-1,h=HAM[ileri?n-1:n];bak=n;sec=-1;hed=[];ciz();if(ileri)kay(h.a,h.b);else if(geri&&KON[n].t[h.a])kay(h.b,h.a);O.nota(420,.04);panelYaz();
  }
  function saatYazi(t){if(t<10)return '0:0'+Math.max(0,t).toFixed(1);t=Math.ceil(t);return Math.floor(t/60)+':'+('0'+t%60).slice(-2);}
  function saatYaz(){[['u',cevir?0:1],['a',cevir?1:0]].forEach(function(q){var e=P[q[0]]&&P[q[0]].querySelector('.st');if(!e)return;var t=saatYazi(saat[q[1]]);if(e.son!==t){e.son=t;e.innerHTML=t;e.style.background=saat[q[1]]<20?'#c9383a':S.sira===q[1]&&!bitis?'#f2f5f7':'#101820';e.style.color=S.sira===q[1]&&!bitis&&saat[q[1]]>=20?'#0a1016':'#f2f5f7';}});}
  function panelYaz(){
    if(!P.u)return;var s=KON[bak],TT=[0,8,2,2,2,1,1],D5=[0,1,3,3,5,9,0];
    [['u',cevir?0:1],['a',cevir?1:0]].forEach(function(q){
      var r=q[1],w=r?-1:1,al='',fark=0,v;for(v=1;v<6;v++){var bz=s.t.filter(function(x){return x===v*w;}).length,on_=s.t.filter(function(x){return x===-v*w;}).length;fark+=(bz-on_)*D5[v];for(var i=on_;i<TT[v];i++)al+='<em>'+tas(-v*w)+'</em>';}
      var ad=a.iki?['Beyaz','Siyah'][r]:r===ben?'Sen ('+benim+')':'Bilgisayar ('+elo+')',e=P[q[0]];
      e.className='oyuncu'+(S.sira===r&&!bitis?' sirada':'');e.innerHTML='<span>'+ad+(an&&an.dog?' <small style="color:#ffd24a">%'+an.dog[r]+' doğruluk</small>':'')+'<br><span class="alinan">'+al+(fark>0?'<small>+'+fark+'</small>':'')+'</span></span>'+(sure?'<b class="st"></b>':'');});
    saatYaz();
    var k='',ad='';for(var n=0;n<bak&&n<12;n++){k+=kare(HAM[n].a)+kare(HAM[n].b);if(ACILIS[k])ad=ACILIS[k];}
    var not_=an&&an.not&&an.not[bak];P.ac.innerHTML=not_?'<b style="color:'+not_.c+'">'+not_.m+'</b>'+(not_.iyi?' En iyisi: <b style="color:#8fd68a">'+not_.iyi+'</b>':''):ad||'&nbsp;';
    var h='<div class="sat-liste">';for(n=0;n<SAN.length;n+=2)h+='<u>'+(n/2+1)+'</u>'+huc(n)+(n+1<SAN.length?huc(n+1):'<b></b>');P.li.innerHTML=h+'</div>';
    function huc(n){var t=an&&an.not&&an.not[n+1];return '<b data-n="'+(n+1)+'" class="'+(bak===n+1?'bu':'')+'"'+(t&&t.i?' style="color:'+t.c+'"':'')+'>'+SAN[n]+(t&&t.i?t.i:'')+'</b>';}
    var bu=P.li.querySelector('.bu');if(bu)P.l.scrollTop=bu.offsetTop-P.l.clientHeight*.55;else P.l.scrollTop=0;
    if(an)anYaz();
    if(mod==='oyun')a.durum(bitis?bitis.k<0?'Berabere':(a.iki?['Beyaz','Siyah'][bitis.k]+' kazandı':bitis.k===ben?'Kazandın':'Kaybettin'):!canli()?'Geçmişe bakıyorsun':on?'Ön hamle hazır':a.iki?'Sıra: '+['Beyaz','Siyah'][S.sira]:S.sira===ben?(sahta(S,S.sira)?'Şah! ':'')+'Sıra sende':'Bilgisayar düşünüyor');
  }
  var ciz0=ciz;ciz=function(){ciz0();if(mod==='oyun'&&P.u)panelDurum();};
  function panelDurum(){if(!bitis&&canli()&&!a.iki&&S.sira!==ben)a.durum(on?'Ön hamle hazır':'Bilgisayar düşünüyor');}

  function geriAl(){
    if(bitis||!HAM.length)return;var n=a.iki?1:S.sira===ben?2:1;if(HAM.length<n||(!a.iki&&HAM.length-n===0&&ben===1&&n===2))return;
    KON.length-=n;HAM.length-=n;SAN.length-=n;S=KON[KON.length-1];bak=KON.length-1;yardim=true;dusunuyor=false;on=null;sec=-1;hed=[];oklar=[];kaydet();O.ses('tik');ciz();panelYaz();if(!insan(S.sira))rakip();
  }
  function ipucu(){if(bitis||S.sira!==ben||!canli())return;var s=S;yardim=true;a.durum('Bakıyorum…');motor(s,{derinlik:12,sapma:0,ms:700,gecmis:KON.slice(-11,-1)},function(c){if(S!==s)return;oklar=[{a:c.a,b:c.b,c:'#3d9be0'}];okCiz();a.durum('Bu maç Elonu etkilemez');});}
  function beraber(){
    if(bitis)return;if(a.iki){bitir({k:-1,m:'Anlaşmalı beraberlik.'});return;}if(S.sira!==ben)return;var s=S;a.durum('Bilgisayar düşünüyor');
    motor(s,{derinlik:8,sapma:0,ms:500},function(c){if(S!==s)return;if(HAM.length>20&&c.puan>-40)bitir({k:-1,m:'Bilgisayar beraberliği kabul etti.'});else{a.durum('Kabul etmedi, oyna');O.ses('kotu');}});
  }
  function pencere(b,m,dl){var p=O.el('perde',a.kok),k=O.el('sonuc',p,'<h2>'+b+'</h2><p>'+m+'</p>'),d=O.el('',k),ok=false;a.sure(function(){ok=true;},350);dl.forEach(function(q,i){O.dokun(O.el('dugme'+(i?'':' ana'),d,q[0]),function(){if(!ok)return;p.remove();q[1]();});});}
  function bitir(s){
    bitis=s;on=null;sec=-1;hed=[];oklar=[];kaydet();var iyi=a.iki||s.k<0||s.k===ben,ek_='';
    if(!a.iki&&!yardim){var so=s.k<0?.5:s.k===ben?1:0,f=Math.round((mac<10?40:24)*(so-1/(1+Math.pow(10,(elo-benim)/400))));benim=Math.max(100,benim+f);mac++;O.yaz('satranc.benim',benim);O.yaz('satranc.mac',mac);ek_='<br>Elon: '+benim+' ('+(f<0?'−':'+')+Math.abs(f)+')';}else if(!a.iki)ek_='<br>Yardım aldığın için Elo değişmedi.';
    ciz();dugmeler();panelYaz();O.ses(iyi?'kazan':'bitti');if(s.k>=0&&iyi)a.kutla();
    a.sure(function(){pencere(s.k<0?'Berabere!':a.iki?['Beyaz','Siyah'][s.k]+' kazandı!':s.k===ben?'Kazandın!':'Bilgisayar kazandı',s.m+ek_,[['Maçı analiz et',analiz],['Yeni maç',giris],['Tahtaya bak',function(){}]]);},1200);
  }

  /* ---- Analiz: her konum motorla değerlendirilir, kazanma yüzdesi düşüren hamleler işaretlenir ---- */
  function analiz(){
    if(an||!bitis||!HAM.length)return;var n=0;an={p:[],iyi:[],not:[]};dugmeler();P.gr.style.display='';bar.style.display='';
    (function sira(){
      if(!an||mod!=='oyun')return;var s=KON[n],son=K.hamleler(s).length===0;
      function al(p,c){an.p[n]=s.sira?-p:p;an.iyi[n]=c;if(n)isaret(n);n++;panelYaz();if(n<KON.length)sira();else bitti();}
      if(son)a.sure(function(){al(sahta(s,s.sira)?-30000:0,null);},10);else motor(s,{derinlik:14,sapma:0,ms:260,gecmis:KON.slice(Math.max(0,n-10),n)},function(c){al(c.puan,c);});
    })();
    function isaret(n){
      var w=n%2?1:-1,d=Math.max(0,(kazanma(an.p[n-1])-kazanma(an.p[n]))*w),c=an.iyi[n-1],h=HAM[n-1],ay=c&&c.a===h.a&&c.b===h.b,q=ay||d<10?null:d>=30?['??','#ff6a55','Vahim hata.']:d>=20?['?','#ff9f43','Hata.']:['?!','#f2d04a','Kusurlu.'];
      (an.dus=an.dus||[[],[]])[n%2?0:1].push(Math.max(0,Math.min(100,103.1668*Math.exp(-.04354*(ay?0:d))-3.1669)));
      if(q){var iy=K.hamleler(KON[n-1]).filter(function(x){return x.a===c.a&&x.b===c.b;})[0];an.not[n]={i:q[0],c:q[1],m:SAN[n-1]+' '+q[2],iyi:iy?yazilis(KON[n-1],iy):''};}
    }
    function bitti(){an.dog=an.dus.map(function(l){return l.length?Math.round(l.reduce(function(x,y){return x+y;},0)/l.length):100;});P.an.innerHTML='Analiz bitti';P.an.style.cssText+=';background:;color:;opacity:.6';O.ses('iyi');panelYaz();}
    if(bak===KON.length-1)panelYaz();
  }
  function anYaz(){
    var n=KON.length-1,h='',p=an.p;for(var i=0;i<p.length;i++)h+=(i?'L':'M')+(i/n*100).toFixed(1)+' '+(30-kazanma(p[i])*.3).toFixed(1);
    var nk='';an.not.forEach(function(q,i){if(q&&q.i!=='?!')nk+='<circle cx="'+(i/n*100)+'" cy="'+(30-kazanma(p[i])*.3)+'" r="1.300" fill="'+q.c+'"/>';});
    P.gr.innerHTML='<svg viewBox="0 0 100 30" preserveAspectRatio="none" style="width:100%;height:6rem;background:#39424d;border-radius:.5rem"><path d="'+h+'L'+((p.length-1)/n*100)+' 30L0 30z" fill="#e8edf2"/><path d="M0 15h100" stroke="#e8961a" stroke-width=".3"/>'+nk+'<path d="M'+(bak/n*100)+' 0v30" stroke="#e8961a" stroke-width=".7"/></svg>';
    var v=p[bak];if(v!==undefined){bar.firstChild.style.height=kazanma(v)+'%';bar.lastChild.innerHTML=puanYaz(v);if(cevir)bar.className='sat-bar ters';else bar.className='sat-bar';}
    var c=an.iyi[bak];oklar=c?[{a:c.a,b:c.b,c:'#3f9a4d',k:bak}]:[];okCiz();
  }

  /* ---- Bulmacalar: tek çözümlü matlar ---- */
  // Kolaydan zora giden diziliş üçerli karıştırılır ki kaç hamle gerektiği sıradan anlaşılmasın
  function sirasi(n){var U=O.satrancBul.length,s=sirasi.l;if(!s){s=sirasi.l=O.dizi(U,function(i){return i;}).sort(function(p,q){return p+(p*37%U)*.45-q-(q*37%U)*.45;});}return s[n];}
  function bulNot(t,m){P.not.className='bulnot '+(t==='v'?'iyi':t==='x'?'kotu':'');P.not.innerHTML=(t?O.svg(t==='v'?'<path d="M14 54l24 24 48-54" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>':'<path d="M22 22l56 56M78 22L22 78" stroke="currentColor" stroke-width="16" stroke-linecap="round"/>'):'')+'<span>'+m+'</span>';}
  function rozet(i,iyi){var e=kr(i),r=O.el('satroz '+(iyi?'iyi':'kotu'),g.el,O.svg(iyi?'<path d="M20 52l22 22 38-44" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>':'<path d="M28 28l44 44M72 28L28 72" stroke="#fff" stroke-width="14" stroke-linecap="round"/>')),b=e.offsetWidth;r.style.left=e.offsetLeft+b*.64+'px';r.style.top=e.offsetTop-b*.14+'px';r.style.width=r.style.height=b*.5+'px';a.sure(function(){r.remove();},iyi?900:600);}
  function bulmaca(n){
    mod='bulmaca';bulNo=n;bul=O.satrancBul[sirasi(n)];sifirla(bulKonum(bul));sure=null;ben=S.sira;cevir=ben===1;eski=[];bulAdim=0;dene=0;pn.innerHTML='';P={};
    var cz=+O.oku('satranc.bul')||0;
    O.el('bulmaca',pn,tas(ben?-6:6)+'<div><b>'+(ben?'Siyah':'Beyaz')+' oynar</b><span>En iyi hamleyi bul</span></div>');
    P.not=O.el('bulnot',pn);bulNot('','Bulmaca '+(n+1));
    var q=sutun(3);tus(q,'Önceki',function(){if(bulNo)bulmaca(bulNo-1);},'min-height:4.6rem;'+(bulNo?'':'opacity:.4'));tus(q,'Baştan',function(){bulmaca(bulNo);},'min-height:4.6rem');tus(q,'Sonraki',function(){if(bulNo<Math.min(O.satrancBul.length-1,cz))bulmaca(bulNo+1);else O.ses('kotu');},'min-height:4.6rem;'+(bulNo<cz?'':'opacity:.4'));
    (P.coz=O.el('not',pn,cz+' bulmaca çözüldü')).style.cssText='margin:1rem 0 .4rem';tus(pn,'Maça dön',giris);
    a.durum('Bulmaca '+(n+1));ciz();
  }
  function bulHamle(h){
    var c=bul[4][bulAdim],y=K.oyna(S,h),mat=!K.hamleler(y).length&&sahta(y,y.sira);
    if(!mat&&(h.a!==c[0]||h.b!==c[1]||(h.v&&h.v!==5))){ // yanlış hamle görünür, sonra geri alınır
      var es=S;dene++;dusunuyor=true;yurut(h);rozet(h.b,false);bulNot('x','Bu hamle değil');O.ses('kotu');
      a.sure(function(){if(mod!=='bulmaca'||KON[KON.length-2]!==es)return;KON.pop();HAM.pop();SAN.pop();S=es;bak=KON.length-1;sec=-1;hed=[];dusunuyor=false;ciz();kay(h.b,h.a);},650);return;
    }
    yurut(h);bulAdim++;rozet(h.b,true);
    if(mat||bulAdim>=bul[4].length){var en=+O.oku('satranc.bul')||0;bul=null;bulNot('v',dene?'Çözüldü':'İlk denemede çözüldü');if(bulNo>=en){O.yaz('satranc.bul',bulNo+1);P.coz.textContent=bulNo+1+' bulmaca çözüldü';}O.ses('kazan');a.kutla();a.sure(function(){if(mod!=='bulmaca')return;pencere('Çözüldü!',bulNo+1>=O.satrancBul.length?'Bütün bulmacaları çözdün.':'Bulmaca '+(bulNo+1)+' tamam.',(bulNo+1<O.satrancBul.length?[['Sonraki bulmaca',function(){bulmaca(bulNo+1);}]]:[]).concat([['Maça dön',giris]]));},900);return;}
    bulNot('v','Doğru, devam et');O.ses('iyi');
    dusunuyor=true;var d=bul[4][bulAdim],s=S;a.sure(function(){if(S!==s)return;dusunuyor=false;bulAdim++;yurut(K.hamleler(S).filter(function(x){return x.a===d[0]&&x.b===d[1];})[0]);},550);
  }
  giris();
}});
})();
