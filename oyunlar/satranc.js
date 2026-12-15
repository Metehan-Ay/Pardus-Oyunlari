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
    t[h.a]=0;t[h.b]=v*w===1&&(h.b<8||h.b>55)?5*w:v;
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
O.ekle({id:'satranc',ad:'Satranç',tur:'masa',iki:true,ikiZor:true,zorYok:true,renk:'#6a5fa8',nasil:'Taşını sürükle ya da taşa, sonra gideceği kareye dokun. Rakibin gücünü Elo ile seç, kazandıkça kendi Elon artar.',
ikon:'<g transform="scale(2.2)">'+TAS[2]+'</g>',
basla:function(a){
  var M,sec=-1,hedef=[],gecmis={};
  function anahtar(s){return s.t.join()+s.sira+s.rok+'/'+s.ep;}
  // Üç tekrar yalnız tahtada oynanan konumlardan sayılır, aramada değil.
  var KU={hamleler:K.hamleler,puan:K.puan,puanla:K.puanla,kazanan:K.kazanan,oyna:K.oyna};
  function bas(i){
    if(!M||M.kilitli)return;
    var h=hedef.filter(function(x){return x.b===i;})[0];
    if(h){sec=-1;hedef=[];M.oyna(h);return;}
    hedef=sec===i?[]:K.hamleler(M.s).filter(function(x){return x.a===i;});
    sec=hedef.length?i:-1;ciz(M);
  }
  var g=a.izgara(8,8,bas);
  a.tasi(g,bas,function(i){if(!M||M.kilitli||M.s.t[i]*(M.s.sira?-1:1)<=0)return null;if(sec!==i)bas(i);return sec===i?g.h[i].firstChild:null;});
  var gosterilen=null;
  function ciz(M){
    var sah=sahta(M.s,M.s.sira)?M.s.t.indexOf(M.s.sira?-6:6):-1;
    g.h.forEach(function(e,i){
      var v=M.s.t[i],h=hedef.some(function(x){return x.b===i;});
      e.innerHTML=(v?tas(v):'')+(i>55?'<u class="kor" style="right:6%;bottom:2%">'+'abcdefgh'[i-56]+'</u>':'')+(i%8?'':'<u class="kor" style="left:5%;top:2%">'+(8-i/8)+'</u>');e.style.color=((i>>3)+i)%2?'#f0d9b5':'#b58863';e.className='h'+(h?' hedef':'');
      e.style.background=i===sah?'#e2604f':i===sec?'#7b9b4c':M.son&&(M.son.a===i||M.son.b===i)?(((i>>3)+i)%2?'#aaa23a':'#cdd26a'):((i>>3)+i)%2?'#b58863':'#f0d9b5';
    });
    if(M.son&&M.son!==gosterilen){gosterilen=M.son;a.kaydir(g,M.son.a,M.son.b);if(M.son.x==='rok')a.kaydir(g,M.son.b>M.son.a?M.son.a+3:M.son.a-4,(M.son.a+M.son.b)/2);}
  }
  g.el.style.boxShadow='0 0 0 .5rem #2b3138,0 .7rem 2rem .4rem rgba(0,0,0,.5)';
  var elo=+O.oku('satranc.elo')||800,benim=+O.oku('satranc.benim')||800,mac=+O.oku('satranc.mac')||0,gec=[],yaz;
  function sev(){return SEV.filter(function(v){return v[0]===elo;})[0]||SEV[2];}
  if(!a.iki){
    var p=a.panel(),kut=O.el('',p),sat=O.el('tuslar',p),eksi=O.el('tus',sat,'−'),orta=O.el('',sat),arti=O.el('tus',sat,'+');
    kut.style.cssText='background:#1d2b38;border-radius:.8rem;padding:1rem 1.4rem;width:97%;text-align:center;margin-bottom:.8rem;font-size:1.25rem;color:#93a7b8';
    sat.style.gridTemplateColumns='1fr 1.5fr 1fr';orta.style.cssText='display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:2.8rem;font-weight:bold';
    yaz=function(){orta.innerHTML='<span style="font-size:1.1rem;color:#93a7b8">Rakip Elo</span>'+elo;kut.innerHTML='Senin Elon<br><b style="font-size:3.2rem;color:#ffb41f;line-height:1.2">'+benim+'</b><br>'+(mac?mac+' maç':'İlk maçın');};yaz();
    [[eksi,-200],[arti,200]].forEach(function(q){O.dokun(q[0],function(){var y=Math.max(400,Math.min(2200,elo+q[1]));if(y!==elo){O.yaz('satranc.elo',y);O.ac(O.oyunlar.filter(function(o){return o.id==='satranc';})[0]);}});});
    var denk=O.el('tus',p,'Bana denk rakip');denk.style.cssText='width:97%;font-size:1.5rem';O.dokun(denk,function(){O.yaz('satranc.elo',Math.max(400,Math.min(2200,Math.round(benim/200)*200)));O.ac(O.oyunlar.filter(function(o){return o.id==='satranc';})[0]);});
    var ger=O.el('tus',p,'Hamleyi geri al');ger.style.cssText='width:97%;font-size:1.5rem';O.dokun(ger,function(){if(!gec.length||M.kilitli||a.bittiMi())return;M.s=gec.pop();M.son=null;geriAldi=true;sec=-1;hedef=[];ciz(M);a.durum('Sıra sende (bu maç Elonu etkilemez)');});
  }
  var geriAldi=false,hat=[];
  M=a.masa({K:KU,s:{t:[-4,-2,-3,-5,-6,-3,-2,-4,-1,-1,-1,-1,-1,-1,-1,-1].concat(O.dizi(32,0),[1,1,1,1,1,1,1,1,4,2,3,5,6,3,2,4]),sira:0,rok:15,ep:-1,bos:0},
    adlar:['Beyaz','Siyah'],ciz:ciz,
    dusun:function(m,cb){
      var v=sev(),b=Date.now(),s=m.s;
      motor(s,{derinlik:v[1],sapma:v[2],ms:1800,gecmis:hat.slice(-10)},function(c){
        a.sure(function(){cb(K.hamleler(s).filter(function(x){return x.a===c.a&&x.b===c.b;})[0]);},Math.max(0,650-(Date.now()-b)));});
    },
    bitti:function(k,ek){
      var sonuc=k<0?.5:k===0?1:0,fark=0;
      if(!geriAldi){fark=Math.round((mac<10?40:24)*(sonuc-1/(1+Math.pow(10,(elo-benim)/400))));benim=Math.max(100,benim+fark);mac++;O.yaz('satranc.benim',benim);O.yaz('satranc.mac',mac);yaz();}
      a.bitti(k<0?'Berabere!':k?'Bilgisayar kazandı':'Kazandın!',(ek?ek+'<br>':'')+(geriAldi?'Geri alma kullandığın için Elo değişmedi.':'Elon: '+benim+' ('+(fark<0?'−':'+')+Math.abs(fark)+')'),k<1,1400);
    },
    ek:function(s){
      var n=K.hamleler(s).length,s1=sahta(s,s.sira);
      return n?(s1?'Şah!':''):(s1?'Şah mat.':'Pat: oynayacak hamle kalmadı.');
    }});
  var asil=M.oyna;
  M.oyna=function(h){
    var vu=M.s.t[h.b],vs=M.s.sira;if(M.s.sira===0)gec.push(M.s);hat.push(M.s);
    var y=K.oyna(M.s,h),k=anahtar(y);gecmis[k]=(gecmis[k]||0)+1;
    KU.oyna=function(){KU.oyna=K.oyna;if(gecmis[k]>=3)y.uc=true;return y;};
    asil(h);
    if(vu){a.patla(g.h[h.b],vs?'#f2f5f7':'#39424d',14,150);a.halka(g.h[h.b],'#ffd24a',.9,150);O.gurultu(.12,800,.5);}
    if(sahta(M.s,M.s.sira))a.halka(g.h[M.s.t.indexOf(M.s.sira?-6:6)],'#e8503f',1.7,200);
  };
}});
})();
