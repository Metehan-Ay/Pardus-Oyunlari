/* Satranç motoru: yinelemeli derinleşen alfa-beta, konum tablosu, boş hamle, sıralama ve sakinlik araması.
   Kendi kendine yeten tek işlev olarak yazıldı; tarayıcıda arka planda (Worker) çalıştırılır. */
(window.O||self.O).satrancMotoru=function(){
  'use strict';
  var T=new Int8Array(128),yan=1,rok=0,ep=-1,bos=0,sah=[0,0],h1=0,h2=0,mg=0,eg=0,faz=0;
  var DG=[0,100,320,330,500,950,0],FZ=[0,0,1,1,2,4,0];
  var P={1:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,27,27,10,5,5,0,0,0,25,25,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-25,-25,10,10,5,0,0,0,0,0,0,0,0],
  2:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
  3:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
  4:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
  5:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
  6:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20]};
  var SON=[-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50];
  var MG=[],EG=[],Z1=[],Z2=[],i,v,tohum=20251;
  function rs(){tohum^=tohum<<13;tohum^=tohum>>>17;tohum^=tohum<<5;return tohum|0;}
  for(v=-6;v<7;v++){var m=new Int16Array(128),e=new Int16Array(128),a=new Int32Array(128),b=new Int32Array(128);
    for(i=0;i<128;i++){a[i]=rs();b[i]=rs();if(v&&!(i&136)){var q=Math.abs(v),r=i>>4,k=(v>0?r:7-r)*8+(i&7);m[i]=(DG[q]+P[q][k])*(v>0?1:-1);e[i]=(DG[q]+(q===6?SON[k]:q===1?(7-(k>>3))*9-10:P[q][k]))*(v>0?1:-1);}}
    MG[v+6]=m;EG[v+6]=e;Z1[v+6]=a;Z2[v+6]=b;}
  var ZR=[],ZE=[],ZS=rs();for(i=0;i<16;i++)ZR.push(rs());for(i=0;i<129;i++)ZE.push(rs());
  var AT=[-33,-31,-18,-14,14,18,31,33],CP=[-17,-15,15,17],DZ=[-16,-1,1,16],HP=CP.concat(DZ);
  var RK=new Uint8Array(128).fill(15);RK[116]=12;RK[119]=14;RK[112]=13;RK[4]=3;RK[7]=11;RK[0]=7;
  function koy(s,v){T[s]=v;h1^=Z1[v+6][s];h2^=Z2[v+6][s];mg+=MG[v+6][s];eg+=EG[v+6][s];faz+=FZ[v<0?-v:v];if(v===6)sah[0]=s;else if(v===-6)sah[1]=s;}
  function al(s){var v=T[s];T[s]=0;h1^=Z1[v+6][s];h2^=Z2[v+6][s];mg-=MG[v+6][s];eg-=EG[v+6][s];faz-=FZ[v<0?-v:v];}
  function saldiri(s,w){
    var i,j,v;if(!((s+16*w+1)&136)&&T[s+16*w+1]===w)return true;if(!((s+16*w-1)&136)&&T[s+16*w-1]===w)return true;
    for(i=0;i<8;i++){j=s+AT[i];if(!(j&136)&&T[j]===2*w)return true;}
    for(i=0;i<8;i++){var d=HP[i],n=1;j=s+d;while(!(j&136)){v=T[j]*w;if(v){if(v===5||(v===6&&n===1)||v===(i<4?3:4))return true;break;}j+=d;n++;}}
    return false;
  }
  // hamle: nereden | nereye<<7 | terfi<<14 | tür<<17 (1 geçerken, 2 rok, 4 çift)
  function uret(alma){
    var L=[],w=yan,s,j,k;
    for(s=0;s<120;s++){if(s&136){s+=7;continue;}
      var v=T[s]*w;if(v<=0)continue;
      if(v===1){
        var r=s>>4,son=r===(w>0?1:6);j=s-16*w;
        if(!T[j]){if(son){L.push(s|j<<7|5<<14);if(!alma)L.push(s|j<<7|2<<14);}else if(!alma){L.push(s|j<<7);if(r===(w>0?6:1)&&!T[j-16*w])L.push(s|(j-16*w)<<7|4<<17);}}
        for(k=-1;k<2;k+=2){var q=j+k;if(q&136)continue;if(T[q]*w<0)L.push(s|q<<7|(son?5<<14:0));else if(q===ep)L.push(s|q<<7|1<<17);}
      }else{
        var D=v===2?AT:v===3?CP:v===4?DZ:HP;
        for(k=0;k<D.length;k++){j=s+D[k];while(!(j&136)){var h=T[j]*w;if(h>0)break;if(h<0||!alma)L.push(s|j<<7);if(h||v===2||v===6)break;j+=D[k];}}
        if(v===6&&!alma){var a=w>0?1:4,b=w>0?2:8;if((rok&(a|b))&&!saldiri(s,-w)){if((rok&a)&&!T[s+1]&&!T[s+2]&&T[s+3]===4*w&&!saldiri(s+1,-w))L.push(s|(s+2)<<7|2<<17);if((rok&b)&&!T[s-1]&&!T[s-2]&&!T[s-3]&&T[s-4]===4*w&&!saldiri(s-1,-w))L.push(s|(s-2)<<7|2<<17);}}
      }
    }
    return L;
  }
  var GR=[],gecmis=[];
  function yap(m){
    var a=m&127,b=m>>7&127,t=m>>14&7,f=m>>17,w=yan,v=T[a],al_=T[b];
    GR.push(m,al_,rok,ep,bos,h1,h2);gecmis.push(h1);
    al(a);if(al_)al(b);koy(b,t?t*w:v);if(f===1)al(b+16*w);if(f===2){if(b>a){al(b+1);koy(b-1,4*w);}else{al(b-2);koy(b+1,4*w);}}
    h1^=ZR[rok]^ZE[ep+1];rok&=RK[a]&RK[b];ep=f===4?a-16*w:-1;h1^=ZR[rok]^ZE[ep+1]^ZS;bos=al_||v===w?0:bos+1;yan=-w;
    return !saldiri(sah[w>0?0:1],-w);
  }
  function geri(){
    var H2=GR.pop(),H1=GR.pop(),b0=GR.pop(),e0=GR.pop(),r0=GR.pop(),al_=GR.pop(),m=GR.pop(),a=m&127,b=m>>7&127,f=m>>17,v;gecmis.pop();
    yan=-yan;var w=yan;v=m>>14&7?w:T[b];al(b);koy(a,v);if(al_)koy(b,al_);if(f===1)koy(b+16*w,-w);if(f===2){if(b>a){al(b-1);koy(b+1,4*w);}else{al(b+1);koy(b-2,4*w);}}
    rok=r0;ep=e0;bos=b0;h1=H1;h2=H2;
  }
  var WP=new Int8Array(10),BP=new Int8Array(10);
  function deger(){
    var f=faz>24?24:faz,p=(mg*f+eg*(24-f))/24,s,v,wf=0,bf=0,c;
    WP.fill(9);BP.fill(-1);var WE=0,BE=0;
    for(s=16;s<112;s++){if(s&136){s+=7;continue;}v=T[s];if(v===1){c=(s&7)+1;if(WP[c]<9)p-=12;if((s>>4)<WP[c])WP[c]=s>>4;}else if(v===-1){c=(s&7)+1;if(BP[c]>=0)p+=12;if((s>>4)>BP[c])BP[c]=s>>4;}}
    // geçer piyon, yarı açık hatta kale, fil çifti
    for(c=1;c<9;c++){var r=WP[c];if(r<9){var g=true;for(s=16;s<r<<4;s++){if(s&136){s+=7;continue;}if(T[s]===-1&&Math.abs((s&7)+1-c)<2){g=false;break;}}if(g)p+=[0,90,60,35,20,12,8,0][r]*(1.6-f/24);}
      r=BP[c];if(r>=0){g=true;for(s=(r+1)<<4;s<112;s++){if(s&136){s+=7;continue;}if(T[s]===1&&Math.abs((s&7)+1-c)<2){g=false;break;}}if(g)p-=[0,8,12,20,35,60,90,0][r]*(1.6-f/24);}}
    for(s=0;s<120;s++){if(s&136){s+=7;continue;}v=T[s];if(v===3)wf++;else if(v===-3)bf++;else if(v===4&&WP[(s&7)+1]===9)p+=12;else if(v===-4&&BP[(s&7)+1]<0)p-=12;}
    if(wf>1)p+=30;if(bf>1)p-=30;
    return (yan>0?p:-p)+8|0;
  }
  var TT={},N=1<<18,TK=new Int32Array(N),TH=new Int32Array(N),TS=new Int16Array(N),TD=new Int8Array(N),TB=new Int8Array(N);
  var dugum=0,enDugum=1e9,bitis=0,DUR={},kil=[],tarih=new Int32Array(1<<14);
  function sirala(L,tm,d){
    var n=L.length,S=new Array(n),i;for(i=0;i<n;i++){var m=L[i],b=T[m>>7&127],a=T[m&127];S[i]=m===tm?1e9:b?1e6+Math.abs(b)*100-Math.abs(a):m>>14&7?9e5:kil[d]===m?8e5:tarih[m&16383];}
    for(i=1;i<n;i++){var s=S[i],q=L[i],j=i-1;while(j>=0&&S[j]<s){S[j+1]=S[j];L[j+1]=L[j];j--;}S[j+1]=s;L[j+1]=q;}
  }
  function sakin(a,b,d){
    if((++dugum&1023)===0&&(Date.now()>bitis||dugum>enDugum))throw DUR;
    var p=deger();if(p>=b||d>12)return p;if(p>a)a=p;
    var L=uret(true);sirala(L,0,0);
    for(var i=0;i<L.length;i++){var v=T[L[i]>>7&127];if(p+DG[v<0?-v:v]+200<a&&!(L[i]>>14&7))continue;if(!yap(L[i])){geri();continue;}var s=-sakin(-b,-a,d+1);geri();if(s>a){a=s;if(a>=b)return a;}}
    return a;
  }
  function tekrar(){var n=gecmis.length;for(var i=n-2;i>=0&&i>=n-bos;i-=2)if(gecmis[i]===h1)return true;return false;}
  function ara(d,a,b,ply,bosOlur){
    if((++dugum&1023)===0&&(Date.now()>bitis||dugum>enDugum))throw DUR;
    if(ply&&(bos>=100||tekrar()))return 0;
    var sk=saldiri(sah[yan>0?0:1],-yan);if(sk)d++;if(d<=0)return sakin(a,b,0);
    var x=h1&(N-1),tm=0;if(TK[x]===h1&&TH[x]===h2){tm=TM[x];if(TD[x]>=d&&ply){var t=TS[x],f=TB[x];if(Math.abs(t)<28000&&(f===0||(f===1&&t>=b)||(f===2&&t<=a)))return t;}}
    if(bosOlur&&!sk&&d>2&&faz>3&&b<28000&&deger()>=b){
      var e0=ep,H=h1;h1^=ZE[ep+1]^ZE[0]^ZS;ep=-1;yan=-yan;gecmis.push(H);var s;try{s=-ara(d-3,-b,-b+1,ply+1,false);}finally{gecmis.pop();yan=-yan;ep=e0;h1=H;}if(s>=b)return b;}
    var L=uret(false),n=0,en=-32000,em=0,a0=a;sirala(L,tm,ply);
    for(var i=0;i<L.length;i++){
      var m=L[i],sessiz=!T[m>>7&127]&&!(m>>14&7);if(!yap(m)){geri();continue;}n++;
      var p;if(n===1)p=-ara(d-1,-b,-a,ply+1,true);else{var k=n>4&&d>2&&sessiz&&!sk?(n>12?2:1):0;p=-ara(d-1-k,-a-1,-a,ply+1,true);if(p>a&&(k||p<b))p=-ara(d-1,-b,-a,ply+1,true);}
      geri();
      if(p>en){en=p;em=m;if(p>a)a=p;}
      if(a>=b){if(sessiz){kil[ply]=m;tarih[m&16383]+=d*d;}break;}
    }
    if(!n)return sk?-30000+ply:0;
    TK[x]=h1;TH[x]=h2;TD[x]=d;TS[x]=en;TB[x]=en>=b?1:en<=a0?2:0;TM[x]=em;return en;
  }
  var TM=new Int32Array(N);
  function kur(s,gec){
    T.fill(0);h1=h2=mg=eg=faz=0;yan=1;for(var i=0;i<64;i++)if(s.t[i])koy((i>>3)*16+(i&7),s.t[i]);
    rok=s.rok;ep=s.ep<0?-1:(s.ep>>3)*16+(s.ep&7);bos=s.bos;yan=s.sira?-1:1;h1^=ZR[rok]^ZE[ep+1];if(yan<0)h1^=ZS;GR=[];gecmis=gec||[];kil=[];tarih.fill(0);
  }
  function cev(m){var a=m&127,b=m>>7&127;return{a:(a>>4)*8+(a&7),b:(b>>4)*8+(b&7)};}
  // o: {derinlik, ms, sapma, gaf, oyun, son}. son: rakibin az önce taş aldığı kare; geri alma gözden kaçmaz. oyun: maçta oynanıyor, belli hamlede süre harcanmaz. sapma: her hamlenin puanına eklenen rastgele yanılgı (santipiyon). gaf: gözden kaçırma olasılığı; o hamlede yalnız bir adım bakılır, yanılgı büyür
  function sec(s,o){
    var dal=o.gaf&&Math.random()<o.gaf,sp=dal?Math.max(o.sapma,160):o.sapma,enD=dal?1:o.derinlik,bas=Date.now(),sabit=0,onceki=0;
    var eskiG=(o.gecmis||[]).map(function(g){kur(g);return h1;});
    kur(s,eskiG);dugum=0;enDugum=o.dugum||1e9;bitis=Date.now()+o.ms;
    var L=uret(false).filter(function(m){if((m>>14&7)===2)return false;var k=yap(m);geri();return k;});
    if(dal&&o.son>=0&&L.some(function(m){return cev(m).b===o.son;})){dal=false;sp=o.sapma;enD=o.derinlik;}
    var P=L.map(function(){return 0;}),iyi=L[0],der=0,en0=0,i;
    for(i=L.length-1;i>0;i--){var j=Math.random()*(i+1)|0,y=L[i];L[i]=L[j];L[j]=y;}
    sirala(L,0,0);
    try{if(L.length>1||!o.oyun)for(var d=1;d<=enD;d++){
      if(d>1&&!sp&&o.oyun){var gc=Date.now()-bas;if(gc>o.ms*.55||sabit>4&&gc>o.ms*.25)break;} // bitmeyecek derinliğe başlanmaz, belli hamlede beklenmez
      var a=-32000,Q=[],bu=null;
      for(i=0;i<L.length;i++){yap(L[i]);var p;try{if(sp||!i)p=-ara(d-1,-32000,sp?32000:-a,1,true);else{p=-ara(d-1,-a-1,-a,1,true);if(p>a)p=-ara(d-1,-32000,-a,1,true);}}finally{while(GR.length)geri();}Q.push(p);if(p>a){a=p;bu=L[i];}}
      P=Q;iyi=bu;der=d;en0=a;sabit=iyi===onceki?sabit+1:0;onceki=iyi;if(!sp){L.splice(L.indexOf(iyi),1);L.unshift(iyi);}if(a>29000)break;
    }}catch(e){if(e!==DUR)throw e;if(bu)iyi=bu;}
    if(sp&&der){var en=-1e9;L.forEach(function(m,i){var u=Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.283*Math.random()),q=P[i]+u*sp;if(q>en){en=q;iyi=m;}});}
    var c=cev(iyi);c.puan=en0;c.derinlik=der;c.dugum=dugum;return c;
  }
  function perft(s,d){kur(s);return(function f(d){var n=0,L=uret(false);for(var i=0;i<L.length;i++){if((L[i]>>14&7)===2)continue;if(yap(L[i]))n+=d>1?f(d-1):1;geri();}return n;})(d);}
  return{sec:sec,perft:perft,deger:function(s){kur(s);return deger();}};
};
