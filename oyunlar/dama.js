/* Türk daması: yatay-dikey hareket, en çok taşı alma zorunluluğu, uzun giden dama. */
(function(){
var DR=[-1,0,1,0],DC=[0,1,0,-1];
function git(i,y){var r=(i>>3)+DR[y],c=(i&7)+DC[y];return r<0||r>7||c<0||c>7?-1:r*8+c;}
function yonler(v){return Math.abs(v)===2?[0,1,2,3]:v>0?[0,1,3]:[2,1,3];}
function yemeler(t,i,v,gelen,yol,ye,cikti){
  var buldu=false;
  yonler(v).forEach(function(y){
    if(gelen!==null&&y===(gelen+2)%4)return;
    var j=git(i,y);
    if(Math.abs(v)===2)while(j>=0&&!t[j])j=git(j,y);
    if(j<0||t[j]*v>=0)return;
    var k=git(j,y),av=t[j];
    while(k>=0&&!t[k]){
      buldu=true;t[j]=0;
      yemeler(t,k,v,y,yol.concat(k),ye.concat(j),cikti);
      t[j]=av;
      if(Math.abs(v)===1)break;
      k=git(k,y);
    }
  });
  if(!buldu&&ye.length)cikti.push({yol:yol,ye:ye});
}
var K={
  hamleler:function(s){
    var is=s.sira?-1:1,y=[],h=[],t=s.t.slice(),i;
    for(i=0;i<64;i++)if(t[i]*is>0){var v=t[i];t[i]=0;yemeler(t,i,v,null,[i],[],y);t[i]=v;}
    if(y.length){var m=Math.max.apply(null,y.map(function(x){return x.ye.length;}));return y.filter(function(x){return x.ye.length===m;});}
    for(i=0;i<64;i++)if(t[i]*is>0)yonler(t[i]).forEach(function(d){
      var j=git(i,d);while(j>=0&&!t[j]){h.push({yol:[i,j],ye:[]});if(Math.abs(t[i])===1)break;j=git(j,d);}});
    return h;
  },
  oyna:function(s,h){
    var t=s.t.slice(),v=t[h.yol[0]],son=h.yol[h.yol.length-1];
    t[h.yol[0]]=0;h.ye.forEach(function(i){t[i]=0;});
    if(v===1&&son<8)v=2;if(v===-1&&son>55)v=-2;
    t[son]=v;return{t:t,sira:1-s.sira,bos:h.ye.length||Math.abs(v)===1?0:s.bos+1};
  },
  kazanan:function(s){
    var a=0,b=0,A=0,B=0;s.t.forEach(function(v){if(v>0){a++;if(v>1)A++;}if(v<0){b++;if(v<-1)B++;}});
    if(!a)return 1;if(!b)return 0;
    var h=K.hamleler(s);if(!h.length)return 1-s.sira;
    if(s.bos>=40||(A===1&&B===1&&a+b===2&&!h[0].ye.length))return -1;
    return null;
  },
  puan:function(s){var p=0;s.t.forEach(function(v,i){var r=i>>3;if(v===1)p+=100+(7-r)*3;else if(v===-1)p-=100+r*3;else if(v)p+=v>0?420:-420;});return s.sira?-p:p;}
};
O.damaK=K;
var TAC='<path d="M26 66V36l12 12 12-18 12 18 12-12v30z" fill="#0a1016"/>';
O.ekle({id:'dama',ad:'Dama',tur:'masa',iki:true,renk:'#8a5a33',nasil:'Taşını sürükle ya da taşa, sonra yeşil noktaya dokun. Taş alma varsa almak zorunludur, en çok alan yol seçilir.',
ikon:'<path d="M10 10h40v40H10zM50 50h40v40H50z" fill="#f0d9b0"/><path d="M50 10h40v40H50zM10 50h40v40H10z" fill="#5d3a1f"/><circle cx="30" cy="70" r="15" fill="#e8503f"/><circle cx="70" cy="30" r="15" fill="#ffb41f"/>',
basla:function(a){
  var M,yol=[],secenek=[];
  function bas(i){
    if(!M||M.kilitli)return;
    var d=yol.length,uygun=d?secenek.filter(function(h){return h.yol[d]===i;}):[];
    if(uygun.length){
      yol.push(i);secenek=uygun;
      if(uygun[0].yol.length===yol.length){var h=uygun[0];yol=[];secenek=[];M.oyna(h);}else{O.ses('tik');ciz(M);}
      return;
    }
    var son=d&&i!==yol[0]?secenek.filter(function(h){return h.yol[h.yol.length-1]===i;}):[]; // birden çok taş alırken doğrudan son kareye de bırakılabilir
    if(son.length===1){yol=[];secenek=[];M.oyna(son[0]);return;}
    if(d>1)return; // çoklu alma sürüyor
    secenek=K.hamleler(M.s).filter(function(h){return h.yol[0]===i;});
    yol=secenek.length?[i]:[];ciz(M);
    if(!yol.length&&M.s.t[i]*(M.s.sira?-1:1)>0){var al=K.hamleler(M.s);if(al.length&&al[0].ye.length){O.ses('kotu');a.ucan(g.h[i],'Önce taş alınmalı','#ffd24a',.42);al.forEach(function(h,n){if(!n||al[n-1].yol[0]!==h.yol[0])a.halka(g.h[h.yol[0]],'#fff',1);});}}
  }
  var g=a.izgara(8,8,bas);
  a.tasi(g,bas,function(i){if(!M||M.kilitli)return null;if(yol[yol.length-1]!==i)bas(i);return yol[yol.length-1]===i?g.h[i].firstChild:null;});
  if(a.mac&&a.mac.ben===1){g.ters=true;g.el.classList.add('ters');} // kendi taşların hep altta
  var gosterilen=null;
  function ciz(M){
    var t=M.s.t.slice(),d=yol.length,oynar={};
    if(d>1){t[yol[d-1]]=t[yol[0]];t[yol[0]]=0;for(var k=0;k<d-1;k++)t[secenek[0].ye[k]]=0;}
    if(!M.kilitli)K.hamleler(M.s).forEach(function(h){oynar[h.yol[0]]=h.ye.length;});
    g.h.forEach(function(e,i){
      var v=t[i],acik=((i>>3)+i)%2===0;
      e.innerHTML=v?'<div class="tas p'+(v>0?0:1)+'">'+(Math.abs(v)===2?O.svg(TAC):'')+'</div>':'';
      e.className='h'+(secenek.some(function(h){return h.yol[d]===i;})?' hedef':'');
      e.style.background=d&&yol[d-1]===i?O.RENK.mavi:M.son&&(M.son.yol[0]===i||M.son.yol[M.son.yol.length-1]===i)?'#c9b04a':acik?'linear-gradient(135deg,#f6e3bf,#e8cb98)':'linear-gradient(135deg,#a8703f,#8a5529)';
      if(oynar[i]&&!d)e.firstChild.style.boxShadow='0 0 0 calc(var(--h)*.06) #fff';
    });
    if(M.son&&M.son!==gosterilen){gosterilen=M.son;var Y=M.son.yol,rk=M.s.t[Y[Y.length-1]]>0?'#ffb41f':'#e8503f';M.son.ye.forEach(function(i,n){a.patla(g.h[i],rk,13,90+n*110);a.halka(g.h[i],'#fff',.9,90+n*110);});if(M.son.ye.length){O.gurultu(.15,900,.5);if(M.son.ye.length>1)a.ucan(g.h[Y[Y.length-1]],M.son.ye.length+' taş!','#fff',.6,200);}if(M.s.t[Y[Y.length-1]]*M.s.t[Y[Y.length-1]]===4&&M.dama!==Y[0]){a.halka(g.h[Y[Y.length-1]],'#ffd24a',1.5,220);}M.dama=Y[Y.length-1];a.kaydir(g,Y[M.iki||M.s.sira?Y.length-2:0],Y[Y.length-1],240);}
  }
  g.el.style.boxShadow='0 0 0 .5rem #4a2c15,0 .7rem 2rem .4rem rgba(0,0,0,.5)';
  M=a.masa({K:K,s:{t:O.dizi(64,function(i){var r=i>>3;return r===1||r===2?-1:r===5||r===6?1:0;}),sira:0,bos:0},adlar:['Kırmızı','Sarı'],d:[1,4,10],ciz:ciz});
}});
})();
