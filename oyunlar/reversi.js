(function(){
var Y=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
var A=[120,-20,20,5,5,20,-20,120,-20,-40,-5,-5,-5,-5,-40,-20,20,-5,15,3,3,15,-5,20,5,-5,3,3,3,3,-5,5];
function cevir(t,i,ben){
  if(t[i])return[];var R=i>>3,C=i&7,h=[];
  Y.forEach(function(y){var r=R+y[0],c=C+y[1],b=[];
    while(r>=0&&r<8&&c>=0&&c<8&&t[r*8+c]===3-ben){b.push(r*8+c);r+=y[0];c+=y[1];}
    if(b.length&&r>=0&&r<8&&c>=0&&c<8&&t[r*8+c]===ben)h=h.concat(b);});
  return h;
}
function yerler(t,ben){var h=[];for(var i=0;i<64;i++)if(!t[i]&&cevir(t,i,ben).length)h.push(i);return h;}
function say(t){var n=[0,0,0];t.forEach(function(v){n[v]++;});return n;}
var K={
  hamleler:function(s){return s.son?[]:yerler(s.t,s.sira+1);},
  oyna:function(s,i){
    var t=s.t.slice(),ben=s.sira+1;cevir(t,i,ben).forEach(function(j){t[j]=ben;});t[i]=ben;
    var r=1-s.sira,son=false,pas=false;
    if(!yerler(t,r+1).length){if(yerler(t,ben).length){r=s.sira;pas=true;}else son=true;}
    return{t:t,sira:r,son:son,pas:pas};
  },
  kazanan:function(s){if(!s.son)return null;var n=say(s.t);return n[1]===n[2]?-1:n[1]>n[2]?0:1;},
  puan:function(s){var p=0,ben=s.sira+1;s.t.forEach(function(v,i){if(v){var d=A[i<32?i:(7-(i>>3))*8+(i&7)];p+=v===ben?d:-d;}});
    return p+8*(yerler(s.t,ben).length-yerler(s.t,3-ben).length);}
};
O.ekle({id:'reversi',ad:'Reversi',tur:'masa',iki:true,renk:'#2e8b57',nasil:'Rakip pulları iki pulunun arasına al, senin olsun. Sonda pulu çok olan kazanır.',
ikon:'<path d="M50 12v76M12 50h76" stroke="#1d5c39" stroke-width="5"/><circle cx="30" cy="30" r="16" fill="#f2f5f7"/><circle cx="70" cy="30" r="16" fill="#15191d"/><circle cx="30" cy="70" r="16" fill="#15191d"/><circle cx="70" cy="70" r="16" fill="#f2f5f7"/>',
basla:function(a){
  var M,g=a.izgara(8,8,function(i){if(M&&!M.kilitli&&K.hamleler(M.s).indexOf(i)>=0)M.oyna(i);},'bosluklu');
  var t=O.dizi(64,0);t[27]=t[36]=2;t[28]=t[35]=1;
  var sonH=null,eski=O.dizi(64,0);
  g.el.style.boxShadow='0 0 0 .5rem #16402b,0 .7rem 2rem .4rem rgba(0,0,0,.5)';
  M=a.masa({K:K,s:{t:t,sira:0},adlar:['Siyah','Beyaz'],d:[1,3,9],ek:function(s){var n=say(s.t);return 'Siyah '+n[1]+' – Beyaz '+n[2]+(s.pas?', rakip pas geçti':'');},ciz:function(M){
    var h=M.kilitli?[]:K.hamleler(M.s);
    g.h.forEach(function(e,i){
      var v=M.s.t[i];
      if(v!==eski[i]){e.innerHTML='<div class="tas" style="background:'+(v===1?'#20262c':'#eef1f3')+'"></div>';eski[i]=v;e.className='h cevir';if(M.son!==undefined&&M.son!==null&&i!==M.son)e.firstChild.style.animationDelay=(Math.max(Math.abs((i>>3)-(M.son>>3)),Math.abs((i&7)-(M.son&7)))*.07)+'s';}
      else e.className='h'+(h.indexOf(i)>=0?' hedef':'');
      e.style.background=M.son===i?'#5cbd86':'linear-gradient(135deg,#349a62,#267a4b)';
    });
    if(M.son!==null&&M.son!==sonH){sonH=M.son;a.halka(g.h[M.son],'#fff',1);a.patla(g.h[M.son],M.s.t[M.son]===1?'#20262c':'#eef1f3',7);}
  }});
}});
})();
