/* Kaçış Odası, 4-7. bölümler: Deniz Feneri, Tren Vagonu, Saatçi Dükkânı, Sinema Makine Dairesi.
   Yakın pencerelerde dokunma koordinatla çözülür (T.pen): çizim 1000x530 birimdir, her sürükleme yalnız dokunarak da yapılabilir. */
(function(){
var M=Math;
function arac(K){
  var O=K.O,T={};
  T.rad=function(id,l,ek){return '<radialGradient id="'+id+'" '+(ek||'')+'>'+l.map(function(q){return '<stop offset="'+q[0]+'" stop-color="'+q[1]+'" stop-opacity="'+(q[2]===undefined?1:q[2])+'"/>';}).join('')+'</radialGradient>';};
  T.golge=function(x,y,a,b,o){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" opacity="'+(o||.35)+'"/>';};
  T.elips=function(x,y,a,b,c,ek){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'"'+(ek||'')+'/>';};
  T.percin=function(l,c){return l.map(function(q){return K.top(q[0],q[1],q[2]||5,c||'#d9b45a')+K.top(q[0]-1.5,q[1]-1.5,(q[2]||5)*.4,'#fff',' opacity=".6"');}).join('');};
  T.damar=function(x,y,w,h,n,c,dik){var s='',i,p;for(i=0;i<n;i++){p=(i+.5)/n;s+=dik?'M'+(x+w*p).toFixed(0)+' '+(y+h*.03).toFixed(0)+'q'+(i%2?5:-5)+' '+(h*.4).toFixed(0)+' '+(i%3-1)*3+' '+(h*.94).toFixed(0):'M'+(x+w*(.02+i%3*.05)).toFixed(0)+' '+(y+h*p).toFixed(0)+'q'+(w*.4).toFixed(0)+' '+(i%2?4:-4)+' '+(w*(.94-i%3*.07)).toFixed(0)+' '+(i%3-1)*2;}return K.yol(s,0,1.6,c||'rgba(0,0,0,.28)');};
  T.don=function(a,x,y,ic){return '<g transform="rotate('+a+' '+x+' '+y+')">'+ic+'</g>';};
  // Motorda svg'ler dokunmaya kapalı; sahnedeki parçalar burada açılır
  T.sahne=function(d,ic){return '<defs>'+d+'<clipPath id="k1kes"><path d="M0 0h1400v860H0z"/></clipPath></defs><g pointer-events="auto" clip-path="url(#k1kes)">'+ic+'</g>';};
  T.ust=function(ic){return '<g pointer-events="none">'+ic+'</g>';};
  T.pen=function(b,cz,tip){
    var d=O.el('',K.ac(b)),p={d:d};d.style.cssText='width:51rem;height:27.03rem';
    // Dokunulan öğe hep d olsun: çizim yenilenince parmağın altındaki parça silinip sürükleme kopmasın
    p.yz=function(){d.innerHTML='<div style="pointer-events:none">'+O.svg(cz(),'0 0 1000 530').replace('<svg ','<svg style="pointer-events:none" ')+'</div>';};p.yz();
    if(tip)O.surukle(d,function(t,X,Y,ip){var r=d.getBoundingClientRect();tip(t,(X-r.left)/r.width*1000,(Y-r.top)/r.height*530,ip);},true);
    return p;
  };
  T.nokta=function(d,e){var r=d.getBoundingClientRect(),q=e.touches?e.touches[0]:e;return[(q.clientX-r.left)/r.width*1000,(q.clientY-r.top)/r.height*530];};
  T.yakin=function(l,x,y,r){var b=-1,m=r*r;l.forEach(function(q,i){var u=(q[0]-x)*(q[0]-x)+(q[1]-y)*(q[1]-y);if(u<=m){m=u;b=i;}});return b;};
  T.dizin=function(n){return O.dizi(n,function(i){return i;});};
  T.karis=function(n){return O.karistir(T.dizin(n));};
  // Pirinç düğme
  T.dugme=function(x,y,w,h,m){return K.kutu(x,y+6,w,h,'#4a3208',14)+K.kutu(x,y,w,h,'#d9a83c',14)+K.kutu(x+5,y+4,w-10,h*.42,'#fbe3a0',10,' opacity=".6"')+K.yazi(x+w/2,y+h/2+11,31,m,'#2c1c04');};
  return T;
}

/* ---- 4. Deniz Feneri ----
   Gemideki flamalar + duvardaki flama çizelgesi > sandığın harfli kilidi > mercek > lambanın aynaları > ışıkta görünen adalar > harita > dümen kolu ve rota > yerdeki kapak */
var HARF='ADEİKLMNRSYZ',SOZ=[['KALE','MASA','SERİ','YAKA','DERS','LİRA','İNEK','KEDİ','YELE'],['LİMAN','DENİZ','MERAK','SAKİN','KANAL','ELMAS','KALEM','MASAL','YAMAN'],['YELKEN','İSKELE','KAYMAK','MERKEZ','DALYAN','SARMAL','LEYLEK']];
var SU=8,SA=5; // ayna ızgarası
function isikYolu(q,ay){ // q: {gir: satır}, ay: {hücre: 0 '/' 1 '\'}; dönen: geçilen hücreler ve çıkış
  var x=0,y=q,dx=1,dy=0,l=[],n=0,g;
  while(x>=0&&x<SU&&y>=0&&y<SA&&n++<200){g=y*SU+x;l.push(g);if(ay[g]!==undefined){var t=dx;if(ay[g]){dx=dy;dy=t;}else{dx=-dy;dy=-t;}}x+=dx;y+=dy;}
  return{l:l,x:x,y:y};
}
function aynaKur(O,z){
  for(;;){
    var ay={},gir=O.rast(SA),i,g,hep=6+z*2+(z>1?1:0);
    for(i=0;i<hep;i++)ay[O.rast(SU*SA)]=O.rast(2);
    var r=isikYolu(gir,ay),gor={},v=0,bos=[];r.l.forEach(function(h){if(ay[h]!==undefined){if(!gor[h])v++;}else if(!gor[h])bos.push(h);gor[h]=1;});
    if(r.x!==SU||v<4+z||Object.keys(ay).length<hep-1)continue;
    var kris=O.karistir(bos.filter(function(h){return h%SU>0;})).slice(0,1+z),cz={};if(kris.length<1+z)continue;
    for(g in ay){cz[g]=ay[g];ay[g]=O.rast(2);}
    var o={gir:gir,cik:r.y,ay:ay,cz:cz,kris:kris};if(!aynaTamam(o))return o;
  }
}
function aynaTamam(o){var r=isikYolu(o.gir,o.ay);return r.x===SU&&r.y===o.cik&&o.kris.every(function(k){return r.l.indexOf(k)>=0;});}
var YX=[0,1,1,1,0,-1,-1,-1],YY=[-1,-1,0,1,1,1,0,-1];
function rotaKur(O,n){ // sekiz yönde ayaklar; ızgara 8x4, çizgiler birbirine değmez
  for(;;){
    var x=O.rast(9),y=O.rast(5),p=[[x,y]],yn=[],dol={},ok=true;dol[x+','+y]=1;
    for(var i=0;i<n&&ok;i++){var d=O.rast(8),u=2+O.rast(2);if(i&&(d===yn[i-1]||(d+4)%8===yn[i-1])){ok=false;break;}
      for(var k=0;k<u;k++){var X=x+YX[d],Y=y+YY[d];if(X<0||X>8||Y<0||Y>4||dol[X+','+Y]){ok=false;break;}
        if(d%2)dol['c'+M.min(x,X)+','+M.min(y,Y)]=(dol['c'+M.min(x,X)+','+M.min(y,Y)]||0)+1;if(dol['c'+M.min(x,X)+','+M.min(y,Y)]>1){ok=false;break;}x=X;y=Y;dol[x+','+y]=1;}
      yn.push(d);p.push([x,y]);}
    if(ok)return{p:p,yon:yn};
  }
}
function adaKur(O,z){ // ada = tepe sayısı + ağaç + ev + kule; benzerleri birbirinden tek ayrıntıyla ayrılır
  var hep=O.karistir(O.dizi(24,function(i){return i;})),k=2+(z>1?1:0),n=6+z*2,hed=hep.slice(0,k),l=hed.slice();
  function fark(a,b){return(a%3!==b%3)+((a/3|0)%2!==(b/3|0)%2)+((a/6|0)%2!==(b/6|0)%2)+((a/12|0)!==(b/12|0));}
  hep.slice(k).sort(function(a,b){function e(q){return M.min.apply(M,hed.map(function(h){return fark(h,q);}));}return e(a)-e(b);}).slice(0,n-k).forEach(function(q){l.push(q);});
  return{hedef:hed,liste:O.karistir(l)};
}
O.kacisOda(4,function(K){
  var z=K.z,T=arac(K),kutu=K.kutu,top=K.top,yazi=K.yazi,yol=K.yol,gec=K.gec,yer=K.yer,tasi=K.tasi,soz=SOZ[z][O.rast(SOZ[z].length)].split(''),fl=T.karis(12),
    kod=soz.map(function(h){return fl[HARF.indexOf(h)];}),tek,sandik=false,takili=false,isik=false,ayna=aynaKur(O,z),ada=adaKur(O,z),rota=rotaKur(O,3+z),haritaT=false,isr=[],kolVar=false,aci=0,bas=[];
  do{tek=soz.map(function(){return O.rast(12);});}while(tek.some(function(t,i){return HARF[t]===soz[i];}));
  K.esya('o4mercek','Cam mercek','<circle cx="50" cy="50" r="42" fill="#b98a2c"/><circle cx="50" cy="50" r="34" fill="#9fdcec"/><circle cx="50" cy="50" r="24" fill="none" stroke="#e9fbff" stroke-width="3"/><circle cx="50" cy="50" r="13" fill="#e9fbff"/><path d="M24 44q4-16 20-20" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M50 8v8M50 84v8M8 50h8M84 50h8" stroke="#ffe3a0" stroke-width="5"/>');
  K.esya('o4kol','Dümen kolu','<path d="M46 6q-10 14-3 28l-3 20h20l-3-20q7-14-3-28z" fill="#c8322b" stroke="#7a1612" stroke-width="3"/><path d="M46 14q-4 9 0 18" stroke="#ff9a8a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M40 54h20v10H40z" fill="#e0b64a"/><path d="M44 64h12v30H44z" fill="#8a5a2c"/>');
  // 12 flama: her biri renkten bağımsız, deseniyle de ayrılır
  function flama(i,x,y,b){
    var k='#d3342c',m='#2467b8',s='#f3bf2a',c='#17202a',w='#f6f3ea',g='#2f9a5a',r=function(X,Y,W,H,C){return kutu(X,Y,W,H,C);},Z=r(0,0,90,64,w);
    return tasi(x,y,b,[Z+r(0,0,45,64,k),r(0,0,90,64,m)+r(37,0,16,64,w)+r(0,24,90,16,w),r(0,0,90,64,s)+top(45,32,19,c),Z+yol('M45 4L86 32 45 60 4 32z',k),Z+r(0,0,30,32,m)+r(60,0,30,32,m)+r(30,32,30,32,m),r(0,0,90,64,s)+r(18,0,18,64,m)+r(54,0,18,64,m),Z+r(0,0,90,13,c)+r(0,26,90,12,c)+r(0,51,90,13,c),Z+r(0,0,90,64,m)+r(24,16,42,32,w),r(0,0,90,64,k)+yol('M0 0h12L90 55v9H78L0 9zM90 0H78L0 55v9h12L90 9z',s),Z+yol('M0 0L62 32 0 64z',g),r(0,0,45,32,s)+r(45,0,45,32,c)+r(0,32,45,32,k)+r(45,32,45,32,m),r(0,0,90,64,c)+top(45,32,24,s)+top(45,32,12,k)][i]+'<path d="M0 0h90v64H0z" fill="none" stroke="#0b1118" stroke-width="2.5"/><path d="M12 0v64M34 0v64" stroke="#000" stroke-width="7" opacity=".08"/>');
  }
  function ad(i,x,y,b,r,k){ // ada
    var t=i%3+1,s='M-120 6L'+(t===1?'-70 -34 -10 -112 12 -118 40 -84 84 -30':t===2?'-92 -44 -52 -102 -36 -106 0 -46 34 -86 52 -88 92 -26':'-100 -40 -72 -78 -58 -80 -28 -36 -6 -104 12 -106 34 -38 58 -72 74 -72 98 -24')+' 120 6z',ty=t===1?-114:t===2?-103:-103,tx=t===1?2:t===2?-44:3;
    return tasi(x,y,b,yol(s,r,3,k)+((i/3|0)%2?yol('M-106 -8v-26M-106 -78l20 34h-40zM-106 -60l24 38h-48z',r,3,k):'')+((i/6|0)%2?yol('M78 -14v-34l24 -22 24 22v34zM112 -58v-20h8v28',r,3,k)+kutu(97,-38,12,14,k):'')+((i/12|0)?yol('M'+(tx-11)+' '+(ty+12)+'l4 -46h14l4 46zM'+(tx-12)+' '+(ty-34)+'h24l-12 -18z',r,3,k):''));
  }
  function dalga(y,g,u,r,c){var s='M-20 '+y,i;for(i=0;i<1040/u;i++)s+='q'+u*.3+' '+-g+' '+u*.5+' 0t'+u*.5+' 0';return yol(s+'V540H-20z',r)+yol(s,0,3,c);}
  function gemi(x,y,b){
    var n=kod.length,w=n*100;
    return tasi(x,y,b,yol('M-330 40h640l50-60h40l-60 130h-600z','url(#o4gem)')+yol('M-318 62h650','none',7,'#c8322b')+kutu(-210,-40,190,82,'#d8d3c4',4)+kutu(-190,-86,120,48,'#b9b3a2',4)+[0,1,2,3].map(function(i){return kutu(-196+i*44,-20,26,26,'#ffd98a',3);}).join('')+kutu(-176,-72,92,20,'#ffd98a',3)+yol('M-10 40v-96h60v96z','#a33a2c')+kutu(-14,-60,68,16,'#1a222a')+yol('M-300 40v-260M300 -10v-210',0,9,'#26323b')+yol('M-300 -206Q0 -190 300 -206',0,4,'#d9cbb0')+
    kod.map(function(q,i){var X=-w/2+i*100+5;return yol('M'+(X+45)+' -200v12',0,3,'#d9cbb0')+flama(q,X,-189,1);}).join(''));
  }
  function deniz(yk){
    var s=kutu(0,0,1000,530,'url(#o4gok)')+top(770,95,150,'url(#o4ay)')+top(770,95,30,'#eef4f2')+
      yol('M-20 120q60-70 160-46 60-60 170-20 90-40 170 20 90 0 100 50H-20z','#16233c')+yol('M560 150q60-60 150-34 60-46 150-6 80-20 160 40v30H560z','#1c2c49')+yol('M-20 60q90-50 200-20 130-50 260 10 120-40 240 6 130-40 340 0V-10H-20z','#0a1224')+
      '<g class="kc-titre">'+yol('M196 60l-34 74 30-4-38 92 74-112-32 4 26-54z','#f4fbff')+'</g>'+dalga(300,16,130,'#2c5870','#6f9db2');
    if(isik)s+=yol('M1010 60L-10 170V390L1010 130z','url(#o4huz)')+ada.hedef.map(function(q,i){var X=1000*(i+.5)/ada.hedef.length;if(!yk)X=500+(X-500)*.56;return ad(q,X,330,yk?1.18:.78,'#0e1a26','#ffe9a8');}).join('');
    else s+=gemi(500,yk?286:296,yk?1:.62);
    s+=dalga(352,20,170,'#1f465c','#5a8ba2')+dalga(410,26,220,'#153347','#457488')+dalga(474,30,280,'#0c2231','#2f566a');
    for(var i=0,y='';i<46;i++)y+='M'+(i*137%1000)+' '+(i*89%470)+'l-9 34';return s+yol(y,0,2,'rgba(210,230,245,.28)');
  }
  function cizelge(x,y,w,h,kol){
    var sr=12/kol,cw=(w-24)/kol,ch=(h-24)/sr,b=M.min(cw*.8/90,ch*.56/64);
    return yol('M'+x+' '+(y+6)+'q'+w*.3+' -10 '+w*.55+' -3t'+w*.45+' 0l4 '+h*.5+' -5 '+h*.5+'q-'+w*.4+' 8 -'+w*.6+' 1t-'+w*.4+' 1l3 -'+h*.5+'z','url(#o4kag)',2,'#8a6a34')+O.dizi(12,function(j){var X=x+12+cw*(j%kol+.5),Y=y+12+ch*(j/kol|0);return flama(fl[j],X-45*b,Y+ch*.08,b)+yazi(X,Y+ch*.92,ch*.27,HARF[j],'#3a2410');}).join('');
  }
  function lens(){
    var i,s=T.golge(930,712,120,16,.5)+yol('M862 706l22-110h92l22 110z','url(#o4dem)')+kutu(850,696,160,20,'#26343f',5)+kutu(896,520,68,84,'url(#o4dem)')+T.percin([[880,706],[930,706],[980,706],[908,590],[952,590]],'#7f93a2')+
      yol('M846 500C814 400 814 300 846 206H1014C1046 300 1046 400 1014 500z',isik?'url(#o4camI)':'url(#o4cam)',4,'#6b4a10');
    for(i=0;i<13;i++){var y=222+i*22,e=M.sin((y-200)/300*3.14)*20;if(y>280&&y<424)s+=yol('M'+(850-e)+' '+y+'q12 5 24 6M'+(1010+e)+' '+y+'q-12 5 -24 6',0,3,'rgba(235,250,255,.6)');else s+=yol('M'+(850-e)+' '+y+'Q930 '+(y+15)+' '+(1010+e)+' '+y,0,3,'rgba(235,250,255,.5)');}
    s+=yol('M868 206Q838 350 868 500M992 206Q1022 350 992 500',0,7,'#b98a2c')+top(930,352,72,'url(#o4pir)')+top(930,352,60,'#1b1206')+(takili?top(930,352,56,isik?'url(#o4par)':'url(#o4mer)')+top(930,352,40,'none',' stroke="rgba(255,255,255,.6)" stroke-width="3"')+top(930,352,24,'none',' stroke="rgba(255,255,255,.7)" stroke-width="3"'):top(930,352,40,'none',' stroke="#5a4210" stroke-width="3" stroke-dasharray="8 7"'));
    return s+kutu(836,496,188,30,'url(#o4pir)',8)+T.percin([[856,511],[930,511],[1004,511]],'#fff0b8')+yol('M834 208Q930 96 1026 208z','url(#o4pir)',3,'#6b4a10')+yol('M872 186Q896 160 922 152',0,6,'rgba(255,255,255,.55)')+kutu(918,104,24,28,'url(#o4pir)',6)+top(930,98,13,'#e0b64a');
  }
  function dumen(x,y,r,a,kol){
    var s='',i;for(i=0;i<8;i++){if(!i&&!kol)continue;s+=T.don(a+i*45,x,y,kutu(x-r*.045,y-r*.98,r*.09,r*.98,i?'#8a5a2c':'#c8322b',r*.03)+yol('M'+(x-r*.05)+' '+(y-r*.84)+'q'+-r*.05+' '+-r*.1+' '+r*.02+' '+-r*.24+'h'+r*.06+'q'+r*.07+' '+r*.14+' '+r*.02+' '+r*.24+'z',i?'#a87038':'#e2473b',r*.012,'#2b1608'));}
    return s+top(x,y,r*.68,'none',' stroke="#3b210e" stroke-width="'+r*.19+'"')+top(x,y,r*.68,'none',' stroke="#9a6230" stroke-width="'+r*.15+'"')+top(x,y,r*.73,'none',' stroke="#d9a35c" stroke-width="'+r*.02+'"')+O.dizi(8,function(i){var b=(a+i*45+22)*.01745;return top(x+M.sin(b)*r*.68,y-M.cos(b)*r*.68,r*.025,'#e0b64a');}).join('')+top(x,y,r*.24,'#4a3208')+top(x,y,r*.21,'url(#o4pir)')+top(x-r*.06,y-r*.07,r*.05,'#fff',' opacity=".6"');
  }
  function sandikC(){
    return T.golge(204,742,160,18,.55)+(sandik?yol('M64 588l20-78q120-30 240 0l20 78z','url(#o4ah)',4,'#1f0f05')+yol('M84 584l14-60q106-24 212 0l14 60z','#1b0d05')+kutu(66,586,276,30,'#120803')+yol('M84 600q40-22 90-6t150-6v20H84z','#7a2a2c'):yol('M64 616v-34q8-60 70-66h140q62 6 70 66v34z','url(#o4ah)',4,'#1f0f05')+T.damar(76,530,256,76,5)+yol('M118 616v-94M290 616v-94',0,18,'#3d4c57')+yol('M112 616v-92M284 616v-92',0,3,'#8b9aa6'))+
      kutu(64,612,280,122,'url(#o4ah)',4)+T.damar(68,616,272,114,7)+kutu(64,612,280,12,'#3d4c57')+kutu(64,722,280,12,'#3d4c57')+kutu(109,612,18,122,'#3d4c57')+kutu(281,612,18,122,'#3d4c57')+T.percin([[118,632],[118,712],[290,632],[290,712],[76,618],[332,618],[76,728],[332,728]],'#8b9aa6')+
      (sandik?'':kutu(148,618,112,46,'url(#o4pir)',8)+soz.map(function(_,i){var w=100/soz.length;return kutu(154+i*w,626,w-3,30,'#2b1d0a',3)+yazi(154+i*w+w/2-1.5,649,20,HARF[tek[i]],'#ffe3a0');}).join(''));
  }
  function masa(){
    return T.golge(1236,756,170,16,.5)+yol('M1096 620h30v128h-30zM1346 620h30v128h-30z','#3b210e')+yol('M1066 566L1130 500H1400V566z','url(#o4ms)')+T.damar(1110,504,280,58,5)+kutu(1066,564,334,56,'#5d3816',3)+kutu(1066,564,334,6,'#c98d50')+kutu(1130,574,206,40,haritaT?'#160b04':'#7a4a22',4)+(haritaT?yol('M1146 612v-26l170-6v32z','#e8d6a4'):top(1233,594,9,'#e0b64a'))+
      yol('M1118 556L1164 508H1352L1340 556z','url(#o4kag)',2,'#8a6a34')+yol('M1160 540q20-20 44-10t30-10M1262 524q24-10 40 4t24 2',0,3,'#8a6a34')+T.elips(1190,526,12,5,'#7fa88a')+T.elips(1290,544,15,6,'#7fa88a')+T.elips(1240,540,9,4,'#7fa88a')+
      // pusula ve fener
      T.elips(1366,540,24,11,'#8a641c')+T.elips(1366,536,24,11,'#e0b64a')+T.elips(1366,536,18,8,'#f6f3ea')+yol('M1354 540l24-8',0,3,'#c8322b');
  }
  function kapak(){
    return T.elips(690,768,214,68,'#0a1016')+T.elips(690,758,206,62,'#4c5c68')+T.elips(690,754,198,57,'url(#o4dem)')+T.elips(690,754,176,48,'none',' stroke="#1b262f" stroke-width="4"')+O.dizi(12,function(i){var b=i*.5236;return top(690+M.cos(b)*187,754+M.sin(b)*52,5,'#9fb0bd');}).join('')+kutu(876,738,40,30,'#26343f',5)+
      '<g transform="translate(690 744) scale(1 .4)">'+dumen(0,0,128,0,kolVar)+'</g>';
  }
  function duvar(){
    var s='',i,j,y,d='',v='';for(i=0;i<12;i++){y=i*56;d+='M0 '+y+'Q700 '+(y+34)+' 1400 '+y;for(j=0;j<13;j++){var X=j*116+(i%2)*58,e=X/1400,b=y+34*2*e*(1-e);v+='M'+X+' '+b.toFixed(0)+'v56';if((i*7+j*5)%6===0)s+=kutu(X+3,(b+3).toFixed(0),110,50,(i+j)%2?'#3b566a':'#1a2b38',6,' opacity=".45"');}}
    return s+yol(d+v,0,5,'#101d28')+'<g transform="translate(0 4)">'+yol(d,0,2,'rgba(150,190,210,.2)')+'</g>';
  }
  return{gizli:{soz:soz,fl:fl,tek:tek,ayna:ayna,ada:ada,rota:rota,HARF:HARF},ad:'Deniz Feneri',giris:'Fırtına sürüyor. Fener sönmüş, merdiven kapağı kapalı.',
  ciz:function(){
    var i,m='';for(i=0;i<7;i++)m+=yol('M'+(1120+i*44)+' '+(440-i*56)+'h62l10 14v14h-72z','#51697a',2,'#0f1b25')+kutu(1120+i*44,454-i*56,72,16,'#2a3d4b');
    return T.sahne(gec('o4dv',['#2a4354','#182a38','#0d1822'])+gec('o4gok',['#070d1e','#182a4a','#3b5d80','#7d9aa8'])+gec('o4gem',['#41525f','#1a252e'])+gec('o4kag',['#f3e4b8','#d9bf82'])+gec('o4dem',['#74889a','#3b4c5a','#232f39'])+gec('o4ah',['#96602f','#6b3f1b','#4a2810'])+gec('o4ms',['#a06a38','#7a4a22'])+gec('o4pir',['#f7dc94','#d0a03a','#7a5414'])+gec('o4cam',['#9fc8cf','#4d7f8c','#22434f','#6fa3ae'],'x2="1" y2=".3"')+gec('o4camI',['#fff6cf','#ffd977','#d99a35','#ffe9a8'],'x2="1" y2=".3"')+gec('o4zem',['#33454f','#1b2831','#0e161c'])+
      gec('o4huz',['rgba(255,240,180,.85)','rgba(255,232,160,.35)','rgba(255,232,160,.08)'],'x2="0" y2="0" gradientTransform="rotate(0)"').replace('x1="0" y1="0" x2="0" y2="0"','x1="1" y1="0" x2="0" y2="0"')+
      T.rad('o4ay',[[0,'#dfeaf2',.55],[.5,'#dfeaf2',.16],[1,'#dfeaf2',0]])+T.rad('o4par',[[0,'#fff'],[.5,'#fff3bf'],[1,'#ffc93c']])+T.rad('o4mer',[[0,'#f2fdff'],[1,'#6fb6c8']])+T.rad('o4hal',[[0,'#fff0b0',.85],[.35,'#ffd467',.35],[1,'#ffb41f',0]])+T.rad('o4fen',[[0,'#ffcf73',.6],[1,'#ff9a2e',0]])+'<clipPath id="o4pc"><path d="M318 512V270Q318 104 540 104T762 270V512z"/></clipPath>',
      kutu(0,0,1400,672,'url(#o4dv)')+duvar()+T.ust(m)+yol('M1150 440v-114M1238 328v-114M1326 216v-114',0,6,'#0d161e')+yol('M1126 356L1420 -18',0,10,'#3b210e')+yol('M1126 353L1420 -21',0,5,'#a87038')+
      kutu(0,652,1400,208,'url(#o4zem)')+yol('M0 652Q700 690 1400 652V640H0z','#0d1822')+yol('M0 700Q700 740 1400 700M0 776Q700 830 1400 776',0,3,'#0b1217')+O.dizi(11,function(i){return yol('M'+(170+i*106)+' 662L'+(-500+i*240)+' 860',0,3,'#0b1217');}).join('')+
      yer('cizelge',T.golge(168,452,100,8,.25)+cizelge(56,140,214,316,3)+top(64,150,5,'#c8322b')+top(262,150,5,'#c8322b'))+
      // Pencere
      yol('M270 546V268Q270 60 540 60T810 268V546z','#0d1822')+yol('M282 540V268Q282 72 540 72T798 268V540z','#5b7688')+yol('M318 512V270Q318 104 540 104T762 270V512z','#070d14')+O.dizi(9,function(i){var b=(i+.5)*.349;return yol('M'+(540-M.cos(b)*226).toFixed(0)+' '+(270-M.sin(b)*170).toFixed(0)+'L'+(540-M.cos(b)*262).toFixed(0)+' '+(270-M.sin(b)*202).toFixed(0),0,4,'#22343f');}).join('')+
      yer('pencere','<g clip-path="url(#o4pc)">'+tasi(140,96,.8,deniz())+'</g>'+yol('M540 104V512M318 300H762',0,10,'#16212b')+yol('M536 104V512M318 296H762',0,2,'#5f7a8b')+yol('M318 512V270Q318 104 540 104T762 270V512z','none',10,'#16212b'))+kutu(264,512,552,34,'#6d8899',4)+kutu(264,512,552,7,'#a9c3d1',3)+kutu(280,546,520,12,'#0b151d')+
      (isik?T.ust('<g class="kc-titre">'+yol('M900 330L300 170V500L900 376z','url(#o4huz)')+'</g>'):'')+
      yer('lamba',(isik?top(930,352,250,'url(#o4hal)'):top(930,352,120,'url(#o4ay)',' opacity=".25"'))+lens())+(isik?T.ust('<g class="kc-don">'+yol(O.dizi(8,function(i){var b=i*.7854;return'M'+(930+M.cos(b)*84).toFixed(0)+' '+(352+M.sin(b)*84).toFixed(0)+'L'+(930+M.cos(b)*122).toFixed(0)+' '+(352+M.sin(b)*122).toFixed(0);}).join(''),0,6,'rgba(255,244,196,.75)')+'</g>'):'')+
      top(1250,420,190,'url(#o4fen)')+'<g class="kc-salla">'+yol('M1250 300v56',0,4,'#0b1217')+yol('M1226 372q24-34 48 0z','#b98a2c')+kutu(1230,372,40,54,'#ffd98a',4)+yol('M1250 418q-14-14 0-38 14 24 0 38z','#ff9a2e')+yol('M1230 372v54M1250 372v10M1270 372v54',0,4,'#5a3c10')+kutu(1222,424,56,11,'#b98a2c',3)+'</g>'+
      yer('masa',masa())+yer('sandik',sandikC())+yer('kapak',kapak())+
      T.ust(yol('M430 800q-60-30-20-56t90 6 20 60-90 14-30-60 60-14',0,12,'#8a6a3a')+yol('M430 796q-56-28-18-52t84 6',0,3,'#c9a86a')));
  },
  is:{
    cizelge:function(){T.pen('Duvardaki çizelge',function(){return cizelge(30,15,940,500,6);});},
    pencere:function(){T.pen('Pencere',function(){return deniz(1);});},
    sandik:function(){
      if(sandik){K.de('Sandık boş.');return;}
      var n=soz.length,w=130,x0=(n>5?450:500)-n*w/2,p=T.pen('Harfli kilit',function(){
        return kutu(x0-34,96,n*w+68,316,'#5d3816',22)+T.damar(x0-24,104,n*w+48,300,9)+kutu(x0-14,112,n*w+28,284,'url(#o4pir)',16)+tek.map(function(t,i){var X=x0+i*w+8;return kutu(X,126,w-16,256,'#1b1206',10)+kutu(X+4,206,w-24,98,'#f3e4b8',6)+yazi(X+w/2-8,176,46,HARF[(t+11)%12],'#8a6a34')+yazi(X+w/2-8,282,76,HARF[t],'#2a180a')+yazi(X+w/2-8,360,46,HARF[(t+1)%12],'#8a6a34')+kutu(X,126,w-16,40,'#000',10,' opacity=".35"')+kutu(X,342,w-16,40,'#000',10,' opacity=".35"')+
          yol('M'+(X+w/2-8)+' 24l38 48h-76z','#e0b64a',4,'#5a3c10')+yol('M'+(X+w/2-8)+' 500l38-48h-76z','#e0b64a',4,'#5a3c10');}).join('')+T.dugme(n>5?904:890,214,n>5?92:100,92,'Aç');
      },function(t,x,y){
        if(t)return;if(x>880&&y>190&&y<330){if(tek.every(function(q,i){return HARF[q]===soz[i];}))K.oldu(p.d,function(){sandik=true;K.ver('o4mercek');K.ciz();});else K.hata(p.d);return;}
        var i=M.floor((x-x0)/w);if(i<0||i>=n)return;tek[i]=(tek[i]+(y<255?11:1))%12;O.gurultu(.04,1800,.4);O.nota(300+tek[i]*20,.04);p.yz();
      });
    },
    lamba:function(){
      if(isik){K.de('Fener yanıyor.');return;}
      if(!takili){if(!K.kullan('o4mercek')){K.de('Lambanın ortasındaki yuva boş.');return;}takili=true;K.ciz();K.de('Mercek yuvasına oturdu.');}
      var H=100,X0=100,Y0=15,p=T.pen('Aynalar',function(){
        var r=isikYolu(ayna.gir,ayna.ay),s=kutu(X0-16,2,832,526,'#6b4a10',16)+kutu(X0-8,8,816,514,'#0e1a24',10),i,d;
        for(i=0;i<SU*SA;i++)s+=kutu(X0+i%SU*H+3,Y0+(i/SU|0)*H+3,94,94,(i+(i/SU|0))%2?'#152634':'#1a2e3e',8);
        d='M40 '+(Y0+ayna.gir*H+50);r.l.forEach(function(h){d+='L'+(X0+h%SU*H+50)+' '+(Y0+(h/SU|0)*H+50);});d+='L'+(r.x===SU?940:X0+r.x*H+(r.x<0?100:50))+' '+(Y0+r.y*H+(r.y<0?92:r.y===SA?8:50));
        s+=yol(d,0,22,'rgba(255,212,103,.22)')+yol(d,0,9,'#ffd467')+yol(d,0,3,'#fffbe6');
        s+=ayna.kris.map(function(h){var x=X0+h%SU*H+50,y=Y0+(h/SU|0)*H+50,v=r.l.indexOf(h)>=0;return(v?top(x,y,44,'url(#o4hal)'):'')+yol('M'+x+' '+(y-34)+'l24 22-10 42h-28l-10-42z',v?'#fff3bf':'#4d8ea3',4,v?'#ffb41f':'#bfeaff')+yol('M'+(x-24)+' '+(y-12)+'h48M'+x+' '+(y-34)+'l-8 22 8 42 8-42z',0,2.5,v?'#d99a35':'#bfeaff');}).join('');
        for(var g in ayna.ay){var x=X0+g%SU*H+50,y=Y0+(g/SU|0)*H+50;s+=top(x,y,42,'none',' stroke="#b98a2c" stroke-width="5"')+T.don(ayna.ay[g]?45:-45,x,y,kutu(x-40,y-3,80,13,'#5d6f7c',3)+kutu(x-40,y-8,80,10,'#e9f6fb',3))+top(x,y,7,'#d9a83c');}
        return s+top(44,Y0+ayna.gir*H+50,60,'url(#o4hal)')+kutu(4,Y0+ayna.gir*H+14,66,72,'url(#o4pir)',12)+top(37,Y0+ayna.gir*H+50,24,'#fff6cf')+kutu(926,Y0+ayna.cik*H+6,70,88,'url(#o4pir)',12)+top(961,Y0+ayna.cik*H+50,29,'#0b1118')+top(961,Y0+ayna.cik*H+50,21,r.x===SU&&r.y===ayna.cik?'#fff3bf':'#244052');
      },function(t,x,y){
        if(t)return;var c=M.floor((x-X0)/H),r=M.floor((y-Y0)/H),g=r*SU+c;if(c<0||c>=SU||r<0||r>=SA||ayna.ay[g]===undefined)return;
        ayna.ay[g]=1-ayna.ay[g];O.nota(520+c*40,.06);p.yz();if(aynaTamam(ayna))K.oldu(p.d,function(){isik=true;K.ciz();K.de('Fenerin ışığı denize vurdu.');});
      });
    },
    masa:function(){
      if(haritaT){rotaAc();return;}
      var L=ada.liste,n=L.length,kol=n/2,yr=L.map(function(_,i){return[35+930/kol*(i%kol+.5),(i<kol?208:438)+(i*53%3-1)*12];}),b=n>8?.64:.78,p=T.pen('Deniz haritası',function(){
        return kutu(6,6,988,518,'url(#o4kag)',8)+kutu(22,22,956,486,'none',4,' stroke="#8a6a34" stroke-width="4"')+yol(O.dizi(9,function(i){return'M'+(100+i*100)+' 24v482';}).join('')+'M24 145h952M24 265h952M24 385h952',0,1.5,'rgba(110,80,36,.35)')+yol(O.dizi(14,function(i){return'M'+(50+i*149%880)+' '+(60+i*97%420)+'q10-10 20 0t20 0';}).join(''),0,2.5,'rgba(60,110,130,.45)')+
        L.map(function(q,i){var P=yr[i],v=isr.indexOf(i)>=0;return T.elips(P[0],P[1]+4,120*b+12,20,'rgba(70,130,150,.35)')+(v?T.elips(P[0],P[1]-52*b,140*b,104*b,'rgba(200,50,43,.16)',' stroke="#c8322b" stroke-width="6"'):'')+ad(q,P[0],P[1],b,'#a5824a','#4a2f12');}).join('');
      },function(t,x,y){
        if(t)return;var i=T.yakin(yr.map(function(q){return[q[0],q[1]-50*b];}),x,y,105);if(i<0)return;var k=isr.indexOf(i);if(k>=0)isr.splice(k,1);else isr.push(i);O.nota(400+i*30,.06);p.yz();
        if(isr.length===ada.hedef.length){if(isr.every(function(q){return ada.hedef.indexOf(L[q])>=0;}))K.oldu(p.d,function(){haritaT=true;K.ver('o4kol');K.ciz();});else{K.hata(p.d);isr=[];K.a.sure(function(){if(K.acikMi(p.d))p.yz();},400);}}
      });
    },
    kapak:function(){
      if(!kolVar){if(!K.kullan('o4kol')){K.de('Kapağın dümeninde bir kol eksik.');return;}kolVar=true;O.gurultu(.2,600,.5);K.ciz();K.de('Kol yerine oturdu.');}
      var n=rota.yon.length,b0=0,a0=0,ilk=null,tut=false;bas=[];var p=T.pen('Kapağın dümeni',function(){
        return kutu(0,0,1000,530,'url(#o4dem)',16)+T.percin([[24,24,8],[976,24,8],[24,506,8],[976,506,8]],'#9fb0bd')+top(420,265,256,'#16212b')+top(420,265,246,'#2b3b47')+O.dizi(8,function(i){return T.don(i*45,420,265,yol('M420 24l12 20h-24z',i?'#8fa3b0':'#f2f5f7'));}).join('')+dumen(420,265,206,aci,true)+
        kutu(760,60,170,410,'#16212b',18)+O.dizi(n,function(i){var Y=265+(i-(n-1)/2)*74;return top(845,Y,29,'#0a1016')+top(845,Y,22,i<bas.length?'#ffd467':'#31434f')+(i<bas.length?top(838,Y-7,6,'#fff',' opacity=".7"'):'');}).join('');
      },function(t,x,y){
        var dx=x-420,dy=y-265,r=M.sqrt(dx*dx+dy*dy),A=M.atan2(dx,-dy)*57.2958;
        if(t===0){tut=false;if(r<62){bas.push(((M.round(aci/45)%8)+8)%8);O.nota(300+bas.length*70,.09);p.yz();if(bas.length===n){if(bas.join()===rota.yon.join())K.oldu(p.d,K.gecti);else{K.hata(p.d);bas=[];K.a.sure(function(){if(K.acikMi(p.d))p.yz();},400);}}}else if(r<270){tut=true;b0=aci;a0=A;ilk=[x,y];}return;}
        if(!tut)return;aci=b0+A-a0;if(t===2){tut=false;if(M.abs(x-ilk[0])+M.abs(y-ilk[1])<12)aci=A;aci=M.round(aci/45)*45;O.gurultu(.06,900,.4);}p.yz();
      });
    }
  }};
  function rotaAc(){
    var P=rota.p.map(function(q){return[100+q[0]*100,65+q[1]*100];}),s=P[0],e=P[P.length-1];
    T.pen('Çekmecedeki kâğıt',function(){return kutu(6,6,988,518,'url(#o4kag)',8)+yol(O.dizi(9,function(i){return'M'+(100+i*100)+' 30v470';}).join('')+O.dizi(5,function(i){return'M50 '+(65+i*100)+'h900';}).join(''),0,1.5,'rgba(110,80,36,.35)')+
      yol('M'+P.map(function(q){return q.join(' ');}).join('L'),0,9,'#8a2f2c',1).replace('/>',' stroke-dasharray="22 16"/>')+P.slice(1,-1).map(function(q){return top(q[0],q[1],11,'#8a2f2c');}).join('')+
      yol('M'+(e[0]-24)+' '+(e[1]-24)+'l48 48m0-48l-48 48',0,12,'#c8322b')+top(s[0],s[1],33,'#f3e4b8',' stroke="#3a2410" stroke-width="4"')+yol('M'+(s[0]-22)+' '+(s[1]+6)+'h44l-8 14h-28zM'+s[0]+' '+(s[1]+2)+'v-26l16 20z','#3a2410');});
  }
});

/* ---- 5. Tren Vagonu ----
   Hamalın notu > raftaki bavulların sırası > delikli bilet > gazetedeki harf yerine sayılar > kondüktör dolabı > makas kolu + afişteki son durak > raylar > istasyondaki işaret direkleri > kapının kolları */
var BAD=['Kırmızı','Mavi','Sarı','Yeşil','Mor','Turuncu'];
function permler(n){var s=[];(function f(l,k){if(!k.length){s.push(l);return;}k.forEach(function(q,i){f(l.concat(q),k.slice(0,i).concat(k.slice(i+1)));});})([],O.dizi(n,function(i){return i;}));return s;}
var KURAL={ // [doğru mu, yazı]; a,b bavul, q: bavulun yeri
  sol:[function(q,a,b){return q[b]-q[a]===1;},'@ bavul, # bavulun hemen solunda.'],sag:[function(q,a,b){return q[a]-q[b]===1;},'@ bavul, # bavulun hemen sağında.'],
  once:[function(q,a,b){return q[a]<q[b];},'@ bavul, # bavulun solunda bir yerde.'],ayri:[function(q,a,b){return M.abs(q[a]-q[b])>1;},'@ ile # bavul yan yana değil.'],
  ara:[function(q,a,b){return M.abs(q[a]-q[b])===2;},'@ ile # bavul arasında tek bavul var.'],uc:[function(q,a,b,n){return q[a]===0||q[a]===n-1;},'@ bavul iki uçtan birinde.'],icte:[function(q,a,b,n){return q[a]>0&&q[a]<n-1;},'@ bavul uçlarda değil.']};
function notKur(O,z){ // tek dizilişi kalan en kısa ipucu listesi
  var n=4+z,P=permler(n).map(function(p){var q=[];p.forEach(function(c,i){q[c]=i;});return{p:p,q:q};});
  for(;;){
    var d=P[O.rast(P.length)],l=[],kal=P,sayac={},a,b,k,hep=[];
    for(k in KURAL)for(a=0;a<n;a++)for(b=0;b<n;b++){if(a===b)continue;if((k==='uc'||k==='icte')&&b!==(a?0:1))continue;if((k==='ayri'||k==='ara')&&a>b)continue;if(KURAL[k][0](d.q,a,b,n))hep.push([k,a,b]);}
    O.karistir(hep).forEach(function(r){if(kal.length<2)return;var k=r[0],s=k==='sol'||k==='sag'?'yan':k;if((sayac[s]||0)>=(s==='yan'?z>1?1:2:s==='once'?2:1))return;var y=kal.filter(function(p){return KURAL[k][0](p.q,r[1],r[2],n);});if(y.length<kal.length){kal=y;l.push(r);sayac[s]=(sayac[s]||0)+1;}});
    if(kal.length>1)continue;
    for(k=l.length-1;k>=0;k--){var y=l.slice(0,k).concat(l.slice(k+1));if(P.filter(function(p){return y.every(function(r){return KURAL[r[0]][0](p.q,r[1],r[2],n);});}).length===1)l=y;}
    if(l.length>=3+(z>1?1:0)&&l.length<=6)return{p:d.p,l:l};
  }
}
function rayKur(O,z){ // t: 0 düz, 1 dönemeç; d: çeyrek dönüş. Düz 0: yukarı-aşağı, dönemeç 0: yukarı-sağ
  var X=5+z,Y=4,en=X+3+z,tar=0;
  for(;;){
    var gir=O.rast(Y),cik=O.rast(Y),yol=[],gor={},ok;
    ok=(function f(x,y){ if(x===X)return y===cik&&yol.length>=en;if(x<0||y<0||y>=Y||gor[y*X+x]||yol.length>en+5||++tar%4000===0)return false;var g=y*X+x;gor[g]=1;yol.push(g);var d=O.karistir([[1,0],[0,1],[0,-1],[-1,0]]);for(var i=0;i<4;i++){if(x+d[i][0]===X&&y!==cik)continue;if(f(x+d[i][0],y+d[i][1]))return true;}yol.pop();delete gor[g];return false;})(0,gir);
    if(!ok)continue;
    var t=O.dizi(X*Y,function(){return O.rast(3)?1:0;}),d=O.dizi(X*Y,function(){return O.rast(4);}),cz={};
    yol.forEach(function(g,i){var o=i?yon(yol[i-1],g,X):1,s=i<yol.length-1?yon(g,yol[i+1],X):1,a=(o+2)%4;t[g]=(a+2)%4===s?0:1;cz[g]=t[g]?((a+1)%4===s?a:s):a%2;});
    var R={X:X,Y:Y,gir:gir,cik:cik,t:t,d:d,cz:cz,yol:yol};if(rayIz(R).cik!==cik)return R;
  }
  function yon(a,b,X){return b===a+1?1:b===a-1?3:b>a?2:0;}
}
function rayIz(R){ // trenin gittiği yol
  var x=0,y=R.gir,gel=3,l=[],n=0;
  while(x>=0&&x<R.X&&y>=0&&y<R.Y&&n++<60){var g=y*R.X+x,d=R.d[g],u=R.t[g]?[d,(d+1)%4]:[d%2,d%2+2],i=u.indexOf(gel);if(i<0)return{l:l,cik:-1};l.push(g);var c=u[1-i];x+=[0,1,0,-1][c];y+=[-1,0,1,0][c];gel=(c+2)%4;}
  return{l:l,cik:x===R.X?y:-1};
}
var GX=12,GY=6; // gazete ızgarası
function biletKur(O,z){ // bilet 5x3: işaretli delik + sayı delikleri; her delik ayrı sütunda, okuma sırası çizgiyle basılı
  var n=4+M.min(z,1),im=O.rast(5),s=O.karistir(O.dizi(5,function(i){return i;})).slice(0,n).sort(),dl,k,ic,i;
  do{dl=s.map(function(c){return[c,O.rast(3)];});k=O.rast(3);}while(dl.some(function(q){return q[0]===im&&q[1]===k;})||dl.every(function(q){return q[1]===dl[0][1];}));
  var tam=O.karistir([0,1,2,3,4]),bas=[O.rast(GX-4),O.rast(GY-2)],iz=O.dizi(GX*GY,function(){return 1+O.rast(9);}),yer={},ky=(bas[1]+k)*GX+bas[0]+im;yer[ky]=tam[0];
  ic=dl.map(function(q){return(bas[1]+q[1])*GX+bas[0]+q[0];});
  for(i=1;i<4+(z>1?1:0);){var h=O.rast(GX*GY);if(yer[h]!==undefined||ic.indexOf(h)>=0)continue;yer[h]=tam[i++];}
  return{dl:dl,im:im,k:k,sk:tam[0],bas:bas,iz:iz,yer:yer,kod:ic.map(function(h){return iz[h];})};
}
O.kacisOda(5,function(K){
  var z=K.z,T=arac(K),kutu=K.kutu,top=K.top,yazi=K.yazi,yol=K.yol,gec=K.gec,yer=K.yer,tasi=K.tasi,n=4+z,not=notKur(O,z),dizi,raf=false,bl=biletKur(O,z),biletV=false,bx=7.7,by=2.8,dolap=false,ray=rayKur(O,z),kolV=false,durak=T.karis(5).slice(0,4),ist=false,
    m=4+z,dir=O.dizi(m,function(){return O.rast(3);}),ds=T.karis(5).slice(0,m>5?5:m),ks,kol=O.dizi(m,function(){return 1;}),RN=K.RENK;
  do{dizi=T.karis(n);}while(dizi.join()===not.p.join());
  if(m>5)ds.push(5);ks=O.karistir(ds.slice());while(dir.every(function(q){return q===1;}))dir[O.rast(m)]=0; // ds: direklerin şekli, ks: kolların şekli
  function sek(i,c,k){return i<5?K.sekil(i,c,k):yol('M34 10h32v24h24v32H66v24H34V66H10V34h24z','none',k||9,c);}
  var BL='<path d="M8 24h84v14a12 12 0 0 0 0 24v14H8V62a12 12 0 0 0 0-24z" fill="#f0dcae" stroke="#8a6a34" stroke-width="3"/><path d="M20 32v36" stroke="#b5342c" stroke-width="5"/><circle cx="38" cy="42" r="6" fill="#241a10"/><circle cx="52" cy="58" r="6" fill="#241a10"/><circle cx="68" cy="42" r="6" fill="#241a10"/>';
  K.esya('o5bilet','Delikli bilet',BL);
  K.esya('o5kol','Makas kolu','<path d="M30 92l34-66" stroke="#4d5c68" stroke-width="12" stroke-linecap="round"/><path d="M29 88l33-64" stroke="#aebcc7" stroke-width="4" stroke-linecap="round"/><circle cx="68" cy="18" r="13" fill="#c8322b"/><circle cx="64" cy="13" r="4" fill="#ffb0a4"/><path d="M18 88l24 10" stroke="#26343f" stroke-width="12" stroke-linecap="round"/>');
  function bavul(c,x,y,w,h){
    var r=RN[c];return kutu(x+w*.33,y-h*.13,w*.34,h*.2,'none',8,' stroke="#a86a38" stroke-width="'+w*.06+'"')+kutu(x,y,w,h,r,w*.08)+kutu(x,y,w,h,'url(#o5glg)',w*.08)+kutu(x+w*.04,y+h*.05,w*.92,h*.9,'none',w*.06,' stroke="rgba(255,240,210,.45)" stroke-width="2" stroke-dasharray="6 5"')+kutu(x+w*.14,y,w*.1,h,'#4a2a14')+kutu(x+w*.76,y,w*.1,h,'#4a2a14')+kutu(x+w*.13,y+h*.2,w*.12,h*.12,'#e0b64a',2)+kutu(x+w*.75,y+h*.2,w*.12,h*.12,'#e0b64a',2)+
      top(x+w/2,y+h*.55,w*.21,'#fbf3dc',' stroke="#2b1508" stroke-width="2"')+tasi(x+w*.375,y+h*.55-w*.125,w*.0025,sek(c,'#2b1508',12));
  }
  // İşaret direği: d 0 kol yukarıda, 1 düz, 2 aşağıda
  function direk(x,y,b,s,d){return tasi(x,y,b,T.golge(0,2,34,6,.5)+kutu(-6,-250,12,252,'#20262e')+kutu(-3,-250,3,252,'#77848f')+kutu(-18,-6,36,10,'#20262e',3)+T.don([-45,0,45][d],0,-226,kutu(-4,-238,86,24,'#d8342b',3)+kutu(54,-238,12,24,'#fff')+kutu(-4,-238,86,24,'none',3,' stroke="#2b0d0a" stroke-width="3"'))+top(0,-226,12,'#e0b64a',' stroke="#5a3c10" stroke-width="3"')+kutu(-32,-132,64,64,'#f6f0dc',8,' stroke="#20262e" stroke-width="4"')+tasi(-24,-124,.48,sek(s,'#20262e',12)));}
  function manzara(){
    var s,i;
    if(ist){
      s=kutu(0,0,1000,530,'url(#o5ak)')+top(150,250,120,'url(#o5gun)')+yol('M-20 330q140-70 300-20t300-20 440 10v120H-20z','#3b2a4a')+O.dizi(16,function(i){return top(20+i*173%980,20+i*47%130,1.6,'#fff',' opacity=".7"');}).join('');
      s+=kutu(0,352,1000,178,'url(#o5per)')+kutu(0,352,1000,9,'#d9b98a')+kutu(0,404,1000,5,'#f3c93c')+yol(O.dizi(9,function(i){return'M'+(i*140-60)+' 530L'+(80+i*105)+' 361';}).join(''),0,2,'rgba(0,0,0,.25)');
      return s+dir.map(function(d,i){var X=1000*(i+.5)/m-24;return direk(X,452,1.4,ds[i],d);}).join('')+[0,1000].map(function(x){return top(x,120,150,'url(#o5lam)');}).join('');
    }
    s=kutu(0,0,1000,530,'url(#o5gok)')+top(640,236,240,'url(#o5gun)')+top(640,236,48,'#fff0bc')+[[120,90,150],[330,60,110],[840,100,170],[560,130,90]].map(function(q){return T.elips(q[0],q[1],q[2],11,'#ffb98a',' opacity=".5"')+T.elips(q[0]+30,q[1]+13,q[2]*.7,7,'#ffd9a8',' opacity=".55"');}).join('')+
      yol('M-10 290l110-90 90 60 130-110 120 100 90-50 150 80 120-70 210 90v120H-10z','#7a4468')+yol('M320 150l-52 44 30-6 20 14 26-18 34 10z','#ffd0a8',0)+yol('M-10 310q160-70 340-10t360-10 330 0v80H-10z','#5a3450')+yol('M-10 350q200-46 420-6t600-16v210H-10z','#6a4a2a')+
      yol('M620 340q-120 26-40 50t-180 60-120 90h330q-70-40 40-90t50-70-50-40z','#ffcf8a')+yol('M620 340q-60 26 0 46t-120 60-100 90h60q40-50 130-90t70-60-30-46z','#fff3cf',0)+yol('M-10 400q140-30 280 6v130H-10zM700 420q160-40 320-14v130H640z','#4a3420');
    for(i=0;i<9;i++)s+=yol('M'+(40+i*118)+' '+(392+i%3*16)+'q8-46 0-66 26 18 18 66z','#2f2a24');
    return s+'<g>'+[0,1,2,3].map(function(i){return yol('M'+(60+i*420)+' 540V120M'+(20+i*420)+' 150h80M'+(28+i*420)+' 176h64',0,11,'#24161a')+yol('M'+(30+i*420)+' 144q210 60 420 0M'+(90+i*420)+' 170q190 56 384 0',0,2.5,'#24161a');}).join('')+'<animateTransform attributeName="transform" type="translate" from="0 0" to="-420 0" dur="4s" repeatCount="indefinite"/></g>';
  }
  function afis(x,y,b){return tasi(x,y,b,kutu(-8,-8,216,316,'#3b1a0e',4)+kutu(0,0,200,300,'url(#o5af)')+top(100,120,86,'#ffe9b0')+yol('M0 210l60-40 50 30 90-50v150H0z','#1f5a66')+yol('M0 246l200-30v84H0z','#123c47')+tasi(56,74,.88,sek(durak[ray.cik],'#b5342c',13))+yazi(100,34,23,'SON DURAK','#7a1f1a')+yol('M20 282l80-52 80 52M44 282l56-40 56 40',0,4,'#ffe9b0'));}
  function yastik(x,y,w,h){return kutu(x,y,w,h,'url(#o5kad)',14)+O.dizi(M.round(w/46),function(i){return yol('M'+(x+24+i*46)+' '+(y+8)+'v'+(h-16),0,3,'rgba(50,5,14,.45)');}).join('')+O.dizi(M.round(w/46)-1,function(i){return top(x+47+i*46,y+h*.45,4,'#d9a83c');}).join('')+kutu(x+8,y+5,w-16,6,'rgba(255,190,170,.35)',3);}
  function gaz(b){ // gazete ızgarası, 1000x530 içinde 12x6 göz
    var i,s=kutu(100,26,800,478,'#ece4cc',4)+yazi(500,68,30,'AKŞAM POSTASI','#2b2118')+yol('M120 80h760M120 86h760',0,2,'#2b2118');
    for(i=0;i<GX*GY;i++){var X=110+i%GX*65,Y=96+(i/GX|0)*65;s+=kutu(X+2,Y+2,61,61,(i+(i/GX|0))%2?'#e2d8ba':'#f3ecd8',4)+(bl.yer[i]===undefined?yazi(X+32.5,Y+46,38,bl.iz[i],'#2b2118'):tasi(X+10,Y+10,.45,sek(bl.yer[i],'#b5342c',12)));}return s;
  }
  function bilet(){ // delikler evenodd ile gerçekten delik
    var X=110+bx*65,Y=96+by*65,d='M'+(X-16)+' '+(Y-16)+'h357v227h-357z',o=function(c,r){return'M'+(X+c*65+5)+' '+(Y+r*65+32.5)+'a27.5 27.5 0 1 0 55 0a27.5 27.5 0 1 0-55 0z';};bl.dl.forEach(function(q){d+=o(q[0],q[1]);});d+=o(bl.im,bl.k);
    var P=bl.dl.map(function(q){return[X+q[0]*65+32.5,Y+q[1]*65+32.5];}),L='',i;for(i=0;i<P.length-1;i++){var a=P[i],b=P[i+1],u=M.sqrt((b[0]-a[0])*(b[0]-a[0])+(b[1]-a[1])*(b[1]-a[1])),e=(b[0]-a[0])/u,f=(b[1]-a[1])/u,g=[b[0]-e*30,b[1]-f*30];L+='M'+(a[0]+e*30).toFixed(1)+' '+(a[1]+f*30).toFixed(1)+'L'+g[0].toFixed(1)+' '+g[1].toFixed(1)+'M'+(g[0]-e*9-f*7).toFixed(1)+' '+(g[1]-f*9+e*7).toFixed(1)+'L'+g[0].toFixed(1)+' '+g[1].toFixed(1)+'L'+(g[0]-e*9+f*7).toFixed(1)+' '+(g[1]-f*9-e*7).toFixed(1);}
    var ix=X+bl.im*65+32.5,iy=Y+bl.k*65+32.5;
    return '<path d="'+d+'" fill="#7d2430" stroke="#ffe3a0" stroke-width="3" fill-rule="evenodd"/>'+yol(L,0,4.5,'#ffe3a0')+top(P[0][0],P[0][1],28,'none',' stroke="#ffe3a0" stroke-width="5"')+top(ix,iy,28,'none',' stroke="#7be0ff" stroke-width="6"')+kutu(X+331,Y+66,58,64,'#7d2430',8,' stroke="#ffe3a0" stroke-width="3"')+kutu(X+326,Y+69,14,58,'#7d2430')+tasi(X+339,Y+77,.42,sek(bl.sk,'#7be0ff',13));
  }
  function rayKare(t,d,x,y,s,v){var c=s/2,k=v?'#ffd467':'#aebcc7',g='';if(t){for(var i=0;i<4;i++){var a=(100+i*23)*.01745;g+='M'+(s+M.cos(a)*s*.3).toFixed(1)+' '+(M.sin(a)*s*.3).toFixed(1)+'L'+(s+M.cos(a)*s*.7).toFixed(1)+' '+(M.sin(a)*s*.7).toFixed(1);}g=yol(g,0,s*.07,'#6b4526')+yol('M'+s*.62+' 0A'+s*.38+' '+s*.38+' 0 0 0 '+s+' '+s*.38+'M'+s*.38+' 0A'+s*.62+' '+s*.62+' 0 0 0 '+s+' '+s*.62,0,s*.055,k);}
    else g=yol('M'+s*.3+' '+s*.14+'h'+s*.4+'M'+s*.3+' '+s*.38+'h'+s*.4+'M'+s*.3+' '+s*.62+'h'+s*.4+'M'+s*.3+' '+s*.86+'h'+s*.4,0,s*.07,'#6b4526')+yol('M'+s*.38+' 0v'+s+'M'+s*.62+' 0v'+s,0,s*.055,k);
    return '<g transform="translate('+x+' '+y+') rotate('+d*90+' '+c+' '+c+')">'+g.replace(/stroke-linecap="round"/g,'stroke-linecap="butt"')+'</g>';}
  function lok(x,y,b){return tasi(x,y,b,kutu(0,26,70,38,'#b5342c',5)+kutu(4,2,30,30,'#8a2420',4)+kutu(10,8,18,16,'#ffe3a0',2)+kutu(50,8,12,20,'#20262e')+kutu(46,4,20,7,'#20262e',2)+top(18,68,11,'#20262e')+top(18,68,4,'#e0b64a')+top(50,68,11,'#20262e')+top(50,68,4,'#e0b64a')+top(71,44,6,'#ffd467'));}
  return{gizli:{not:not.p,dizi:dizi,bl:bl,ray:ray,ds:ds,ks:ks,dir:dir},ad:'Tren Vagonu',giris:'Kompartımanın kapısı dışarıdan sürgülenmiş. Tren hâlâ yolda.',
  ciz:function(){
    var kx=[72,218];
    return T.sahne(gec('o5dv',['#7a3a20','#5a2614','#3b160b'])+gec('o5tv',['#e8d3a8','#b98f5a'])+gec('o5gok',['#4a2f5e','#a8486a','#ee7d45','#ffc873','#ffe3a4'])+gec('o5ak',['#1c1d42','#4a3566','#b0587a','#f0a070'])+gec('o5per',['#b08a68','#6b4a3a'])+gec('o5kad',['#a02a38','#7a1826','#4d0c18'])+gec('o5per2',['#6e1420','#b03a44','#7a1826','#b03a44','#5a0f1a'],'x2="1" y2="0"')+gec('o5hal',['#5a1a20','#2b0a10'])+gec('o5pir',['#f7dc94','#d0a03a','#7a5414'])+gec('o5ms',['#a35a30','#6b2f16'])+gec('o5kp',['#6b2f18','#94492a','#6b2f18'],'x2="1" y2="0"')+gec('o5cam',['#ffe0a8','#e0a070','#b57860'],'x2="1" y2="1"')+gec('o5glg',['rgba(255,255,255,.22)','rgba(0,0,0,0)','rgba(0,0,0,.35)'])+gec('o5af',['#f3dcae','#e8b878'])+gec('o5car',['#fbf4e2','#d8c6a4'])+gec('o5dem',['#51606c','#26313a'])+
      T.rad('o5gun',[[0,'#fff3c4',.95],[.3,'#ffd27a',.5],[1,'#ff9a4a',0]])+T.rad('o5lam',[[0,'#ffe9b0',.8],[1,'#ffb050',0]])+gec('o5huz',['rgba(255,196,110,.5)','rgba(255,170,90,0)'])+'<clipPath id="o5pc"><rect x="452" y="172" width="506" height="296" rx="34"/></clipPath>',
      kutu(0,0,1400,700,'url(#o5dv)')+yol('M0 0H1400V96Q700 26 0 96z','url(#o5tv)')+yol('M0 96Q700 26 1400 96',0,12,'#b98a2c')+yol('M0 92Q700 22 1400 92',0,3,'#ffe9b0')+O.dizi(6,function(i){return yol('M'+(i*280)+' 0v'+(94-M.sin(i/5*3.14)*30).toFixed(0),0,4,'rgba(90,50,20,.35)');}).join('')+
      O.dizi(8,function(i){return T.damar(i*175,110,170,440,3,'rgba(30,8,2,.3)',1);}).join('')+kutu(0,560,1400,140,'#4a1c0e')+kutu(0,552,1400,12,'url(#o5pir)')+O.dizi(8,function(i){return kutu(18+i*176,582,144,96,'none',6,' stroke="#7a3a20" stroke-width="5"');}).join('')+
      // Halı
      kutu(0,694,1400,166,'url(#o5hal)')+kutu(0,690,1400,8,'#2b0f08')+yol('M-60 860L150 712H1250L1460 860z','#7a1e2a')+yol('M10 860L190 724H1210L1390 860',0,5,'#d9a83c')+O.dizi(7,function(i){var X=250+i*150;return yol('M'+X+' 790l'+(44+(X-700)*.02)+'-24 44 24-44 26z','#a83a3a',3,'#d9a83c');}).join('')+
      // Kapı
      yer('kapi',kutu(34,150,232,560,'#2b0f08',8)+kutu(46,164,208,540,'url(#o5kp)',5)+kutu(64,186,172,238,'#2b0f08',12)+kutu(72,194,156,222,'url(#o5cam)',8)+yol('M150 230l40 74-40 74-40-74zM150 204v26M150 378v26',0,4,'rgba(255,250,230,.7)')+yol('M84 210l50 0-46 90z','rgba(255,255,255,.3)')+kutu(64,446,172,156,'#2b1208',8)+kutu(70,452,160,144,'url(#o5dem)',6)+O.dizi(m,function(i){var X=150+(i-(m-1)/2)*(144/m);return kutu(X-3,464,6,120,'#0e1419',3)+top(X,480+kol[i]*44,144/m*.38,'#c8322b')+top(X-3,476+kol[i]*44,3,'#fff',' opacity=".6"');}).join('')+kutu(92,634,116,16,'url(#o5pir)',8)+T.percin([[58,176],[242,176],[58,692],[242,692]]))+
      // Dolap ve pano
      yer('dolap',kutu(288,156,136,166,'#2b0f08',6)+(dolap?kutu(296,164,120,150,'#160805',4)+kutu(296,236,120,6,'#7a3a20')+yol('M416 164l14-10v170l-14-10z','#94492a')+kutu(306,206,46,30,'#d8c6a4',2)+kutu(362,196,30,40,'#1f5a66',2):kutu(296,164,120,150,'url(#o5ms)',4)+T.damar(300,168,112,142,5)+kutu(312,200,88,52,'#16100c',6)+yazi(356,237,30,O.dizi(bl.kod.length,'•').join(' '),'#ffd467')+top(404,284,7,'#e0b64a')+yol('M340 276h32v24h-32zM356 268v8',0,4,'#d9a83c')))+
      yer('pano',kutu(288,342,136,196,'#2b0f08',6)+kutu(296,350,120,180,'#1c2a30',4)+[0,1,2,3].map(function(i){var Y=376+i*30;return yol('M306 '+(376+ray.gir*30)+'C350 '+(376+ray.gir*30)+' 340 '+Y+' 384 '+Y,0,4,ist&&i===ray.cik?'#ffd467':'#6f8794')+top(396,Y,9,ist&&i===ray.cik?'#7be08a':'#c8322b');}).join('')+kutu(326,496,60,16,'#0d1418',8)+(kolV?yol('M356 504l22-30',0,9,'#8b9aa6')+top(380,470,10,'#c8322b'):top(356,504,6,'#46565f')))+
      // Bavul rafı ve pencere
      kutu(436,152,538,336,'#2b0f08',44)+kutu(442,158,526,324,'url(#o5pir)',42)+yer('pencere','<g clip-path="url(#o5pc)">'+tasi(415,166,.58,manzara())+'</g>')+yol('M470 190L560 180 500 450 470 440z','rgba(255,255,255,.1)')+kutu(452,172,506,296,'none',34,' stroke="#2b0f08" stroke-width="7"')+
      T.ust(yol('M440 158H520Q520 330 446 420 452 470 440 486z','url(#o5per2)',2,'#3b0710')+yol('M970 158H890Q890 330 964 420 958 470 970 486z','url(#o5per2)',2,'#3b0710')+kutu(436,404,26,14,'#d9a83c',5)+kutu(948,404,26,14,'#d9a83c',5)+yol('M452 178L958 178 1180 860H180z','url(#o5huz)',0).replace('/>',' opacity=".42"/>'))+
      yer('raf',kutu(440,34,530,112,'rgba(30,8,4,.45)',6)+dizi.map(function(c,i){var w=M.min(104,500/n);return bavul(c,705+(i-(n-1)/2)*w-w*.44,raf?56:52,w*.88,76);}).join('')+kutu(430,130,550,14,'url(#o5pir)',6)+O.dizi(8,function(i){return kutu(450+i*72,136,5,16,'#8a641c');}).join('')+(raf?'':kutu(934,100,38,36,'url(#o5pir)',6)+top(953,114,6,'#2b1508')+kutu(950,114,6,14,'#2b1508')))+
      // Masa, koltuklar
      T.golge(705,716,330,14,.5)+yastik(446,520,150,90)+yastik(816,520,150,90)+kutu(438,604,166,40,'url(#o5kad)',12)+kutu(808,604,166,40,'url(#o5kad)',12)+kutu(446,642,150,66,'#4a1c0e',4)+kutu(816,642,150,66,'#4a1c0e',4)+
      yer('gazete',kutu(690,560,30,142,'#5a2614')+kutu(650,696,110,14,'#2b0f08',5)+yol('M612 548L632 516H778L798 548z','url(#o5ms)')+kutu(612,546,186,16,'#8a4526',4)+kutu(612,546,186,4,'#d99a60')+yol('M634 542l12-62 92-4 14 64z','#ece4cc',2,'#8a7a5a')+yol('M646 480l92-4 1 5-94 5z','#cfc4a4')+yol('M654 492l76-3',0,6,'#2b2118')+O.dizi(4,function(i){return yol('M'+(651-i*2)+' '+(504+i*9)+'l'+(82+i*4)+' -3',0,3,'#8a7a5a');}).join('')+(biletV?yol('M676 500l46-3 5 30-49 3z','#7d2430',2,'#ffe3a0'):''))+
      T.ust(kutu(758,496,24,34,'#d8a03c',4)+yol('M752 498h36l-8-22h-20z','#ffe3a0')+top(770,494,70,'url(#o5lam)'))+
      // Afiş, not, yataklar
      yer('afis',afis(1000,170,.44))+
      yol('M1112 118h288v590h-288z','#3b160b')+kutu(1112,118,14,590,'url(#o5pir)')+[[190,150],[470,158]].map(function(q){return kutu(1126,q[0]-60,274,q[1]+44,'#240b06')+yol('M1126 '+(q[0]+q[1]*.42)+'h274v'+q[1]*.45+'h-274z','url(#o5car)')+yol('M1190 '+(q[0]+q[1]*.42)+'h210v'+q[1]*.4+'q-60-14-110-4t-100 2z','#8a1f2e')+yol('M1210 '+(q[0]+q[1]*.5)+'h190M1206 '+(q[0]+q[1]*.6)+'h194',0,4,'#d9a83c')+yol('M1132 '+(q[0]+q[1]*.46)+'q4-34 30-34t44 6 4 40q-38 10-74-4z','#fffaf0',2,'#cbb994')+kutu(1126,q[0]+q[1]*.84,274,24,'url(#o5ms)',4)+yol('M1330 '+(q[0]-60)+'h70v'+(q[1]*.9+50)+'q-20-20-44-20 10-90-26-'+(q[1]+16)+'z','url(#o5per2)');}).join('')+
      yol('M1262 706L1236 306M1318 706L1300 306M1258 640h58M1254 580h58M1250 520h56M1246 460h56M1241 400h60M1238 344h62',0,9,'#c99a34')+yol('M1260 706L1234 306M1316 706L1298 306',0,2.5,'#fff0b8')+
      yer('not',T.golge(1048,480,46,6,.15)+yol('M1000 356l94-6 4 122-92 6z','#fbf3dc',2,'#b9a478')+yol('M1012 376l70-4M1012 394l72-4M1013 412l60-3M1014 430l70-4M1015 448l50-3',0,4,'#6b5a3a')+top(1047,358,6,'#c8322b'))+
      T.ust('<g class="kc-salla">'+yol('M1060 76v22',0,4,'#8a641c')+yol('M1034 126q26-46 52 0z','url(#o5pir)')+T.elips(1060,127,25,7,'#fff3c4')+'</g>'+top(1060,132,110,'url(#o5lam)',' opacity=".75"')));
  },
  is:{
    pencere:function(){T.pen('Pencere',manzara);},
    afis:function(){T.pen('Duvardaki afiş',function(){return afis(338,20,1.62);});},
    not:function(){
      T.pen('Hamalın notu',function(){var h=74,u=not.l.length,y0=120;return kutu(40,6,920,518,'#fbf3dc',6)+kutu(40,6,920,64,'#b5342c',6)+yazi(500,51,34,'SOLDAN SAĞA RAF DÜZENİ','#fff')+not.l.map(function(r,i){var Y=y0+i*((530-y0-10)/u<h?(530-y0-6)/u:h),t=KURAL[r[0]][1].replace('@',BAD[r[1]]).replace('#',BAD[r[2]].toLocaleLowerCase('tr')),iki=t.indexOf(BAD[r[2]].toLocaleLowerCase('tr'))>=0;return bavul(r[1],70,Y-24,58,44)+(iki?bavul(r[2],140,Y-24,58,44):'')+yazi(226,Y+10,31,t,'#2b1508',' style="text-anchor:start"')+yol('M70 '+(Y+34)+'H930',0,1.5,'rgba(120,90,50,.35)');}).join('');});
    },
    raf:function(){
      if(raf){K.de('Bavullar yerli yerinde.');return;}
      var s=-1,w=M.min(168,860/n),x0=450-w*n/2,tut=null,p=T.pen('Bavul rafı',function(){
        var c=dizi.map(function(c,i){if(tut&&tut.i===i&&tut.o)return'';return bavul(c,x0+i*w+w*.06,377-w*.92-(s===i?26:0),w*.88,w*.92);}).join('');
        return kutu(0,0,1000,530,'url(#o5dv)',14)+T.damar(20,20,960,300,7)+kutu(x0-18,100,w*n+36,300,'rgba(20,5,2,.5)',10)+O.dizi(n,function(i){return kutu(x0+i*w+6,366,w-12,8,'rgba(0,0,0,.45)',4);}).join('')+kutu(x0-40,376,w*n+80,26,'url(#o5pir)',10)+O.dizi(n+1,function(i){return kutu(x0+i*w-5,398,10,54,'#8a641c')+top(x0+i*w,456,10,'#d0a03a');}).join('')+c+(tut&&tut.o?bavul(dizi[tut.i],tut.x-w*.44,tut.y-w*.46,w*.88,w*.92):'')+T.dugme(894,210,96,110,'Sürgü').replace('font-size="31"','font-size="25"');
      },function(t,x,y,ip){
        var i=M.floor((x-x0)/w);if(i<0||i>=n||y<110||y>420)i=-1;
        if(t===0){tut=null;if(x>880&&y>190&&y<340){if(dizi.join()===not.p.join())K.oldu(p.d,function(){raf=true;K.ver('o5bilet');K.ciz();});else K.hata(p.d);return;}if(i<0)return;if(s>=0&&s!==i){tak(s,i);s=-1;p.yz();return;}s=s===i?-1:i;tut={i:i,x:x,y:y,X:x,Y:y,o:false};O.ses('tik');p.yz();}
        else if(tut){if(t===1&&(tut.o||M.abs(x-tut.X)+M.abs(y-tut.Y)>18)){tut.o=true;tut.x=x;tut.y=y;p.yz();}else if(t===2){var o=tut;tut=null;if(o.o){s=-1;if(!ip&&i>=0&&i!==o.i)tak(o.i,i);p.yz();}}}
      });
      function tak(a,b){var q=dizi[a];dizi[a]=dizi[b];dizi[b]=q;O.gurultu(.08,500,.5);}
    },
    gazete:function(){
      if(!biletV&&K.kullan('o5bilet')){biletV=true;K.ciz();}
      if(!biletV){T.pen('Masadaki gazete',gaz);return;}
      var bs=null,p=T.pen('Gazete ve bilet',function(){return gaz()+bilet();},function(t,x,y){
        var X=110+bx*65,Y=96+by*65;
        if(t===0){bs=null;if(x>X-20&&x<X+345&&y>Y-20&&y<Y+248)bs=[x-X,y-Y];return;}
        if(!bs)return;bx=M.max(-1.4,M.min(8,(x-bs[0]-110)/65));by=M.max(-1,M.min(3.4,(y-bs[1]-96)/65));if(t===2){var a=M.round(bx),b=M.round(by);if(a>=0&&a<=GX-5&&b>=0&&b<=GY-3){bx=a;by=b;}O.ses('tik');bs=null;}p.yz();
      });
    },
    dolap:function(){if(dolap)K.de('Dolapta başka bir şey yok.');else K.sifre('Kondüktör dolabı',bl.kod,function(){dolap=true;K.ver('o5kol');K.ciz();});},
    pano:function(){
      if(ist){K.de('Tren istasyonda.');return;}
      if(!kolV){if(!K.kullan('o5kol')){K.de('Ray panosunun kolu yok.');return;}kolV=true;O.gurultu(.2,600,.5);K.ciz();K.de('Kol panoya oturdu.');}
      var H=112,X0=500-ray.X*H/2,Y0=41,son=-1,p=T.pen('Ray panosu',function(){
        var r=rayIz(ray),s=kutu(0,0,1000,530,'url(#o5dem)',14)+kutu(X0-10,Y0-10,ray.X*H+20,ray.Y*H+20,'#0d1418',10),i;
        for(i=0;i<ray.t.length;i++){var x=X0+i%ray.X*H,y=Y0+(i/ray.X|0)*H;s+=kutu(x+2,y+2,H-4,H-4,'#2c3f36',7)+kutu(x+2,y+2,H-4,5,'#46604f',4);}
        for(i=0;i<ray.t.length;i++)s+=rayKare(ray.t[i],ray.d[i],X0+i%ray.X*H,Y0+(i/ray.X|0)*H,H,r.l.indexOf(i)>=0);
        s+=yol('M0 '+(Y0+ray.gir*H+H*.38)+'H'+X0+'M0 '+(Y0+ray.gir*H+H*.62)+'H'+X0,0,6,'#ffd467')+lok(M.max(4,X0-96),Y0+ray.gir*H+4,1.05);
        for(i=0;i<4;i++){var Y=Y0+i*H+H/2,E=X0+ray.X*H;s+=kutu(E+8,Y-46,82,92,'#f3e4b8',10,' stroke="'+(r.cik===i?i===ray.cik?'#7be08a':'#e2473b':'#5a3c10')+'" stroke-width="6"')+tasi(E+20,Y-29,.58,sek(durak[i],'#2b1508',12));}
        return s;
      },function(t,x,y){
        if(t)return;var c=M.floor((x-X0)/H),r=M.floor((y-Y0)/H),g=r*ray.X+c;if(c<0||c>=ray.X||r<0||r>=ray.Y)return;ray.d[g]=(ray.d[g]+1)%4;O.gurultu(.06,1200,.5);var k=rayIz(ray).cik;p.yz();
        if(k===ray.cik)K.oldu(p.d,function(){ist=true;K.ciz();K.de('Tren istasyona girdi ve durdu.');});else if(k>=0&&k!==son)O.ses('kotu');son=k;
      });
    },
    kapi:function(){
      if(!ist){K.de('Tren yoldayken kapı kolları kilitli.');return;}
      var w=132,x0=450-w*m/2,YK=[190,300,410],i0=-1,p=T.pen('Kapının kolları',function(){
        return kutu(0,0,1000,530,'url(#o5kp)',14)+T.damar(10,10,980,510,8)+kutu(x0-14,24,w*m+28,480,'url(#o5dem)',12)+ks.map(function(s,i){var X=x0+i*w+w/2,Y=YK[kol[i]];return kutu(X-36,36,72,72,'#f6f0dc',10,' stroke="#0e1419" stroke-width="4"')+tasi(X-27,45,.54,sek(s,'#20262e',12))+kutu(X-13,150,26,300,'#0a0f13',13)+YK.map(function(y){return yol('M'+(X-46)+' '+y+'h16M'+(X+30)+' '+y+'h16',0,5,'#8fa3b0');}).join('')+kutu(X-6,300,12,M.max(1,M.abs(Y-300)),'#6b7c86').replace('y="300"','y="'+M.min(300,Y)+'"')+T.elips(X+4,Y+10,44,40,'rgba(0,0,0,.4)')+top(X,Y,41,'#8a1c18')+top(X,Y-3,37,'#d8342b')+T.elips(X-10,Y-18,15,9,'#fff',' opacity=".45"');}).join('')+T.dugme(x0+w*m+26,232,94,110,'Aç');
      },function(t,x,y){
        if(t===0){i0=-1;if(x>x0+w*m+16&&y>200&&y<370){if(ks.every(function(s,i){return kol[i]===dir[ds.indexOf(s)];}))K.oldu(p.d,K.gecti);else K.hata(p.d);return;}i0=M.floor((x-x0)/w);if(i0<0||i0>=m||y<120){i0=-1;return;}}
        if(i0<0)return;var k=y<245?0:y<355?1:2;if(k!==kol[i0]){kol[i0]=k;O.gurultu(.05,800,.5);p.yz();}
      });
    }
  }};
});

/* ---- 6. Saatçi Dükkânı ----
   Guguklu saatler + levha > küçük dişli > dişli zinciri > çanların kepengi açılır; terazi > kurma anahtarı > müzik kutusunun silindiri > çanlar > dev kadranın kapağı */
var DR=[36,45,54,63,72]; // dişli yarıçapları
function zincirKur(O,z){
  var n=3+z;
  for(;;){
    var b=O.dizi(n+2,function(){return O.rast(5);}),p=[[90,170+O.rast(60)]],ok=true,i,j;
    for(i=1;i<n+2&&ok;i++){var u=DR[b[i]]+DR[b[i-1]],a=(O.rast(121)-60)*.01745,x=p[i-1][0]+u*M.cos(a),y=p[i-1][1]+u*M.sin(a);if(x>1000-DR[b[i]]-12||y<DR[b[i]]+26||y>330-DR[b[i]])ok=false;p.push([x,y]);for(j=0;j<i-1;j++)if(M.sqrt((p[j][0]-x)*(p[j][0]-x)+(p[j][1]-y)*(p[j][1]-y))<DR[b[i]]+DR[b[j]]+16)ok=false;}
    if(!ok)continue;var sag=1000-90-p[n+1][0];if(sag<-60)continue;p=p.map(function(q){return[q[0]+M.max(0,sag/2),q[1]];});
    var ic=b.slice(1,-1),eks=ic[O.rast(n)],tep=ic.slice();tep.splice(tep.indexOf(eks),1);if(ic.every(function(q){return q===ic[0];}))continue;
    var fz=z===1?2:1;while(fz){j=O.rast(5);if(j!==eks){tep.push(j);fz--;}}
    return{b:b,p:p,eks:eks,tep:O.karistir(tep)};
  }
}
function saatKur(O,z){ // aynı sabahın saatleri; zor oyunda bazı kadranlar yan dönük asılı
  var n=4+z,l;
  for(;;){l=O.dizi(n,function(){return[1+O.rast(11),5*O.rast(12)];}).map(function(q){return q[0]*60+q[1];});if(z)l[1]=(l[0]/60|0)*60+5*O.rast(12);
    var s=l.slice().sort(function(a,b){return a-b;}),ok=true;for(var i=1;i<n;i++)if(s[i]-s[i-1]<20)ok=false;if(!ok)continue;O.karistir(l);if(l.join()===l.slice().sort(function(a,b){return a-b;}).join())continue;break;}
  return{l:l,dn:l.map(function(_,i){return z>1&&i%2?[90,180,270][O.rast(3)]:0;}),sira:l.map(function(_,i){return i;}).sort(function(a,b){return l[a]-l[b];})};
}
function agirKur(O,z){
  var n=4+z,k=2+z-(z>1?1:0)+O.rast(z>1?2:1);
  var l=O.karistir([1,2,3,4,5,6,7,8,9,10,11,12]).slice(0,n);return{l:l,hed:O.karistir(l.slice()).slice(0,k).reduce(function(a,b){return a+b;},0)};
}
O.kacisOda(6,function(K){
  var z=K.z,T=arac(K),kutu=K.kutu,top=K.top,yazi=K.yazi,yol=K.yol,gec=K.gec,yer=K.yer,tasi=K.tasi,st=saatKur(O,z),kus=false,otmus=[],zn=zincirKur(O,z),tak=zn.p.slice(1,-1).map(function(){return-1;}),ekli=false,doner=false,
    ag=agirKur(O,z),kefe=[],terazi=false,mz=false,cn=5+z,ezgi=O.dizi(cn,function(){return O.rast(5);}),yonS=O.rast(2),can=T.karis(5),cs=T.karis(5); // can: çanların dizilişi, cs: çanın şekli
  for(var e_=1;e_<cn;e_++)if(ezgi[e_]===ezgi[e_-1])ezgi[e_]=(ezgi[e_]+1+O.rast(3))%5;
  function rom(i){return['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][i];}
  // Dişli çark
  function cark(x,y,r,c,k){
    var n=M.round(r*.36),d='',i,a,R=r+5,q=r-5,u=6.2832/n,f=function(a,r){return(x+M.cos(a)*r).toFixed(1)+' '+(y+M.sin(a)*r).toFixed(1);};
    for(i=0;i<n;i++){a=i*u;d+=(i?'L':'M')+f(a,q)+'L'+f(a+u*.14,R)+'L'+f(a+u*.44,R)+'L'+f(a+u*.58,q);}
    var s=yol(d+'z',c,2,k||'#4a3208')+top(x,y,r*.78,'none',' stroke="rgba(255,250,215,.45)" stroke-width="2"');
    for(i=0;i<5;i++){a=i*1.2566+.3;s+=yol('M'+f(a+.32,r*.32)+'L'+f(a+.16,r*.68)+'A'+r*.68+' '+r*.68+' 0 0 1 '+f(a+1.1,r*.68)+'L'+f(a+.94,r*.32)+'z','rgba(28,16,4,.72)');}
    return s+top(x,y,r*.27,'#8a641c')+top(x,y,r*.18,'#f7dc94')+top(x,y,r*.08,'#2b1c06');
  }
  K.esya('o6disli','Küçük dişli',cark(50,50,38,'#e0a83c'));
  K.esya('o6kurma','Kurma anahtarı','<path d="M50 48v44" stroke="#8a641c" stroke-width="13"/><path d="M47 50v40" stroke="#ffe9a8" stroke-width="4"/><path d="M50 50C20 60 6 40 12 24s30-14 38 10c8-24 32-26 38-10s-8 36-38 26z" fill="#e0b64a" stroke="#6b4a10" stroke-width="4"/><circle cx="27" cy="33" r="8" fill="#23302c"/><circle cx="73" cy="33" r="8" fill="#23302c"/><path d="M42 84h16v10H42z" fill="#e0b64a" stroke="#6b4a10" stroke-width="3"/>');
  function kadran(x,y,r,dk,dn,az){ // az: sahnedeki küçük hâli, sayısız
    var h=dk/720*360,m=dk%60*6;return T.don(dn,x,y,top(x,y,r,'#4a2a10')+top(x,y,r*.93,'#fbf3dc')+yol(O.dizi(12,function(i){var b=i*.5236,a=az?.62:i%3?.8:.74;return'M'+(x+M.sin(b)*r*a).toFixed(1)+' '+(y-M.cos(b)*r*a).toFixed(1)+'L'+(x+M.sin(b)*r*.88).toFixed(1)+' '+(y-M.cos(b)*r*.88).toFixed(1);}).join(''),0,+(r*.04).toFixed(1),'#5a3a1c')+(az?'':O.dizi(12,function(i){var b=i*.5236;return yazi((x+M.sin(b)*r*.66).toFixed(1),(y-M.cos(b)*r*.66+r*.075).toFixed(1),(r*.21).toFixed(1),i||12,'#3a2410');}).join(''))+T.don(h,x,y,yol('M'+x+' '+(y+r*.1)+'L'+x+' '+(y-r*.42),0,r*.1,'#2a180a'))+T.don(m,x,y,yol('M'+x+' '+(y+r*.12)+'L'+x+' '+(y-r*.68),0,r*.045,'#2a180a'))+top(x,y,r*.08,'#b5342c'));
  }
  function guguk(i,x,y,b,acik){ // 100x150 ev biçimli saat
    var g=['#6b3a1c','#7a4426','#5a3a20','#81502a','#6b4a2a','#734022'][i%6];
    return tasi(x,y,b,yol('M12 118V48L50 14 88 48V118z',g,2,'#24100a')+T.damar(16,54,68,62,3,'rgba(20,8,2,.4)',1)+yol('M2 54L50 8 98 54 90 62 50 24 10 62z','#3f5f3a',2,'#1a2a18')+yol('M14 50q8-10 16-10M70 40q10 2 16 10',0,4,'#7fa05a')+top(50,14,6,'#a83a2c')+(acik?kutu(38,28,24,22,'#140a04',3)+yol('M40 46q0-14 12-14 8 0 9 7l8 2-8 4q-2 6-10 6z','#4aa0d8',1.5,'#123048')+top(53,37,2,'#111')+yol('M61 38l9 2-9 4z','#f0b429'):kutu(38,30,24,20,'#2b1508',3)+kutu(40,32,20,18,g,2)+yol('M50 32v18',0,1.5,'#24100a'))+
      kutu(6,112,88,9,'#3f5f3a',3)+yol('M34 121v22M66 121v30',0,2,'#c9a24a')+yol('M29 142h10l-2 18h-6zM61 150h10l-2 18h-6z','#5a3a1c',1.5,'#24100a')+'<g class="'+(b<1.2?'kc-salla':'')+'">'+yol('M50 121v22',0,2.5,'#d9a83c')+top(50,148,7,'#e0b64a',' stroke="#6b4a10" stroke-width="1.5"')+'</g>')+kadran(x+50*b,y+84*b,29*b,st.l[i],st.dn[i],b<1.4);
  }
  function canc(i,x,y,b){var r=[.62,.74,.86,.98,1.1][i]*b;return tasi(x,y,r,kutu(-5,-10,10,16,'#4a3208',3)+yol('M-10 4q-30 6-32 44-2 24-14 34h112q-12-10-14-34-2-38-32-44z','url(#o6can)',2.5,'#5a3c08')+yol('M-24 26q-8 16-8 34',0,6,'rgba(255,255,255,.55)')+kutu(-58,80,116,9,'#c9962c',4)+top(0,95,9,'#6b4a10'))+tasi(x-15*b,y+32*r,.3*b,K.sekil(cs[i],'#3a2206',13));}
  function vida(x,y,b,v){return tasi(x,y,b,kutu(-13,-46,26,12,'url(#o6pir)',3)+yol('M-10 -34h20l12 12v54q0 6-6 6h-32q-6 0-6-6v-54z','url(#o6pir)',2,'#5a3c08')+yol('M-15 -18v46',0,4,'rgba(255,255,255,.5)')+yazi(2,18,30,v,'#2b1c06'));}
  function agirlik(x,y,b,v){return vida(x,y,b*(.86+v*.022),v);}
  function kutuP(x,y,b,ac){return tasi(x,y,b,kutu(-52,-58,104,58,'url(#o6ah)',6,' stroke="#24100a" stroke-width="3"')+kutu(-52,-58,104,12,'#c9962c',4)+kutu(-52,-10,104,10,'#c9962c',4)+(ac?kutu(-40,-44,80,32,'#120803',3):yol('M-10 -34a10 10 0 0 1 20 0v6h-20z','none',5,'#f7dc94')+kutu(-16,-32,32,22,'#e0b64a',4)));}
  function teraziC(x,y,b,egim){
    var a=egim*.01745,L=170,X1=-L*M.cos(a),Y1=-L*M.sin(a)-210,X2=-X1,Y2=L*M.sin(a)-210,kf=function(X,Y,ic){return yol('M'+X+' '+Y+'l-66 112M'+X+' '+Y+'l66 112',0,3,'#d9b45a')+ic+yol('M'+(X-78)+' '+(Y+112)+'h156q-10 34-78 34t-78-34z','url(#o6pir)',2,'#5a3c08');};
    var ic='',tp=0;kefe.forEach(function(k){tp+=1;});kefe.forEach(function(k,i){ic+=agirlik(X2+(i-(tp-1)/2)*M.min(46,120/tp),Y2+82,.72,ag.l[k]);});
    return tasi(x,y,b,T.golge(0,6,120,12,.4)+yol('M-90 4q10-30 60-34h60q50 4 60 34z','url(#o6pir)',2,'#5a3c08')+kutu(-9,-214,18,190,'url(#o6pir)',4)+kf(X1,Y1,kutuP(X1,Y1+112,1,terazi))+kf(X2,Y2,ic)+T.don(egim,0,-210,yol('M-176 -210Q-90 -232 0 -222 90 -232 176 -210 90 -206 0 -198-90 -206-176 -210z','url(#o6pir)',2.5,'#5a3c08'))+top(0,-210,15,'#e0b64a',' stroke="#5a3c08" stroke-width="3"')+T.don(egim*1.6,0,-210,yol('M0 -200v78',0,4,'#b5342c')));
  }
  function egim(){var t=0;kefe.forEach(function(k){t+=ag.l[k];});return M.max(-16,M.min(16,(t-ag.hed)*1.7));}
  function muzik(x,y,b){return tasi(x,y,b,T.golge(80,96,96,10,.45)+(mz?yol('M0 40L16 -26H144L160 40z','#5a1f2e',3,'#1d0a10')+yol('M12 36L25 -18H135L148 36z','#8a3448'):yol('M0 40q0-26 18-28h124q18 2 18 28z','url(#o6ah)',3,'#24100a')+yol('M20 22h120',0,3,'rgba(255,220,160,.4)'))+kutu(0,40,160,54,'url(#o6ah)',5,' stroke="#24100a" stroke-width="3"')+(mz?kutu(16,26,128,24,'url(#o6pir)',10)+O.dizi(14,function(i){return top(26+i*8.4,32+i*7%14,2,'#3a2206');}).join(''):'')+yol('M30 66q20-16 50 0t50 0',0,4,'#e0b64a')+top(80,67,8,'#1d0a10',' stroke="#e0b64a" stroke-width="4"'));}
  function buyukKadran(){
    var x=700,y=292,s=top(x,y,262,'#0d1512')+top(x,y,252,'url(#o6dem)')+top(x,y,226,'url(#o6kad)');
    s+=O.dizi(12,function(i){return T.don(i*30,x,y,kutu(x-3,y-226,6,150,'#26332e'));}).join('')+top(x,y,150,'none',' stroke="#26332e" stroke-width="7"')+top(x,y,78,'none',' stroke="#26332e" stroke-width="7"');
    s+=O.dizi(12,function(i){var b=(i*30+0)*.01745,X=x-M.sin(b)*189,Y=y-M.cos(b)*189;return'<g transform="translate('+X.toFixed(1)+' '+Y.toFixed(1)+') scale(-1 1) rotate('+(i*30)+')">'+top(0,0,25,'rgba(255,246,214,.85)')+yazi(0,13,34,rom(i),'#1c2621')+'</g>';}).join('');
    // Arkadan görünen akrep ve yelkovan, sonra camdaki kapak
    s+=T.don(-52,x,y,yol('M'+x+' '+(y+34)+'v-150l-14-14 14-34 14 34-14 14',0,11,'#141c19'))+T.don(64,x,y,yol('M'+x+' '+(y+44)+'V'+(y-168)+'l-9-10 9-26 9 26-9 10',0,8,'#141c19'))+top(x,y,22,'#141c19')+top(x,y,12,'#c9962c');
    return s+kutu(x-58,y+66,116,152,'rgba(255,250,225,.35)',8,' stroke="#141c19" stroke-width="9"')+kutu(x-58,y+66,116,152,'none',8,' stroke="#c9962c" stroke-width="3"')+top(x+38,y+146,9,'#e0b64a',' stroke="#5a3c08" stroke-width="3"')+kutu(x-68,y+86,16,24,'#8a641c',3)+kutu(x-68,y+172,16,24,'#8a641c',3);
  }
  function makine(){
    var g=[[128,250,62,'#c98f34',1],[238,304,58,'#9aa7ad'],[152,382,68,'#dba63e'],[270,428,56,'#b87838',1],[180,520,72,'#c98f34'],[300,560,50,'#9aa7ad']],s=yol('M40 176h330v512h-330z','rgba(8,18,14,.55)')+kutu(34,166,342,20,'url(#o6dem)',4)+kutu(34,672,342,24,'url(#o6dem)',4)+kutu(34,166,20,520,'url(#o6dem)',4)+kutu(356,166,20,520,'url(#o6dem)',4);
    s+=g.map(function(q,i){var c=T.golge(q[0]+6,q[1]+10,q[2]+4,q[2]+4,.35);if(i===3&&!doner)return top(q[0],q[1],12,'#2b3833')+top(q[0],q[1],6,'#c9962c');c+=cark(q[0],q[1],q[2],q[3]);return doner&&(q[4]||0)?T.golge(q[0]+6,q[1]+10,q[2]+4,q[2]+4,.35)+'<g class="kc-don">'+cark(q[0],q[1],q[2],q[3])+'</g>':c;}).join('');
    return T.golge(206,704,190,14,.5)+s+T.percin([[44,176],[366,176],[44,684],[366,684]],'#a7b8b0')+yol('M206 128v40',0,10,'#4a5a54')+kutu(150,112,112,24,'url(#o6dem)',6);
  }
  function tezgah(){return T.golge(1170,800,250,16,.5)+kutu(946,640,24,156,'#2b1508')+kutu(1356,640,24,156,'#2b1508')+kutu(972,640,384,110,'#4a2a14',3)+[982,1112,1242].map(function(x){return kutu(x,654,116,40,'#6b3f1f',4)+kutu(x,700,116,40,'#6b3f1f',4)+top(x+58,674,6,'#e0b64a')+top(x+58,720,6,'#e0b64a');}).join('')+kutu(930,612,470,30,'url(#o6ah)',5)+T.damar(940,616,450,22,3)+kutu(930,612,470,5,'#c98d50',3);}
  function kepenk(){
    var s=kutu(486,566,428,166,'#0d1512',8)+kutu(494,574,412,150,'#1b2b25',5)+kutu(478,556,444,18,'url(#o6dem)',5);
    s+=can.map(function(c,i){return canc(c,540+i*80,594,.66);}).join('')+yol('M500 588h400',0,7,'#8a641c');
    return s+(doner?kutu(494,574,412,18,'url(#o6dem)',3):kutu(494,574,412,150,'url(#o6dem)',3)+O.dizi(8,function(i){return kutu(494,574+i*19,412,3,'#0f1916')+kutu(494,578+i*19,412,2,'rgba(200,230,215,.25)');}).join('')+kutu(676,704,48,12,'#c9962c',5));
  }
  return{gizli:{st:st,zn:zn,tak:tak,DR:DR,ag:ag,ezgi:ezgi,can:can,yon:yonS},ad:'Saatçi Dükkânı',giris:'Kulenin saati durmuş. Balkona çıkan cam kapak sımsıkı kapalı.',
  ciz:function(){
    var n=st.l.length,D=n<5?[[956,96],[1156,96],[956,318],[1156,318]].map(function(q){return[q[0]+20,q[1],1.3];}):[[946,96],[1088,122],[1230,96],[946,310],[1088,336],[1230,310]].map(function(q){return[q[0]+(n===5&&q[1]>300?70:0),q[1],1.12];});
    return T.sahne(gec('o6dv',['#2f5a4a','#1f4236','#10261f'])+gec('o6ze',['#5a3a20','#2b1a0c'])+gec('o6ah',['#8a5228','#5d3416','#3b1f0c'])+gec('o6pir',['#fbe7a8','#d9a83c','#8a5f18'])+gec('o6can',['#8a5f18','#f7dc94','#d9a83c','#7a5010'],'x2="1" y2="0"')+gec('o6dem',['#8c9c96','#4f605a','#2b3833'])+T.rad('o6kad',[[0,'#fffbe2'],[.55,'#ffeeb4'],[1,'#e6b85e']])+T.rad('o6isi',[[0,'#ffeeb0',.6],[1,'#ffdf90',0]])+T.rad('o6lam',[[0,'#ffe9a8',.75],[1,'#ffc860',0]])+gec('o6huz',['rgba(255,236,170,.22)','rgba(255,236,170,0)']),
      kutu(0,0,1400,730,'url(#o6dv)')+O.dizi(24,function(i){return kutu(i*60+10,0,16,730,i%2?'rgba(255,240,190,.045)':'rgba(0,0,0,.12)');}).join('')+O.dizi(20,function(i){var x=70+i%7*210,y=60+(i/7|0)*200;return yol('M'+x+' '+y+'q12-22 0-40-12 18 0 40zM'+x+' '+y+'q22 2 32 20-24 0-32-20zM'+x+' '+y+'q-22 2-32 20 24 0 32-20z','rgba(217,180,90,.13)');}).join('')+
      kutu(0,730,1400,130,'url(#o6ze)')+kutu(0,716,1400,16,'#6b3f1f')+kutu(0,716,1400,4,'#c98d50')+O.dizi(12,function(i){return yol('M'+(i*190-340)+' 860L'+(120+i*106)+' 732',0,3,'rgba(0,0,0,.35)');}).join('')+
      top(700,292,470,'url(#o6isi)')+yer('kadran',buyukKadran())+T.ust(yol('M560 520L380 860H1020L840 520z','url(#o6huz)')+T.elips(700,806,320,34,'rgba(255,232,165,.16)'))+
      yer('makine',makine())+yer('can',kepenk())+
      yer('guguk',D.slice(0,n).map(function(q,i){return guguk(i,q[0],q[1],q[2],kus&&i===st.sira[0]);}).join(''))+
      kutu(894,14,276,70,'#5a3c08',8)+kutu(898,17,268,62,'url(#o6pir)',6)+yazi(1032,43,24,'ERKEN ÖTEN ÖNCE','#3a2206')+yazi(1032,69,22,'1’den 12’ye','#3a2206')+T.percin([[908,68,4],[1156,68,4]],'#fff0b8')+
      tezgah()+yer('terazi',kutu(972,480,190,130,'transparent')+teraziC(1066,610,.5,terazi?0:egim()))+yer('muzik',muzik(1212,522,.95))+
      T.ust(yol('M1376 612v-50q0-26-34-28',0,7,'#c9962c')));
  },
  is:{
    kadran:function(){K.de('Camdaki kapağın mandalı çanlara bağlı.');},
    guguk:function(){
      if(kus){K.de('Guguk kuşu dışarıda kaldı.');return;}
      var n=st.l.length,b=n>4?1.55:2.1,yr=n>4?st.l.map(function(_,i){return[n<6?i<3?170+i*330:335+(i-3)*330:170+i%3*330,i<3?0:266];}):st.l.map(function(_,i){return[130+i*247,70];}),ot=[],p;
      p=T.pen('Guguklu saatler',function(){return kutu(0,0,1000,530,'url(#o6dv)',14)+O.dizi(17,function(i){return kutu(i*60+8,0,14,530,'rgba(0,0,0,.12)');}).join('')+st.l.map(function(_,i){return n>4?guguk2(i,yr[i][0],yr[i][1]+6,ot.indexOf(i)>=0):guguk(i,yr[i][0]-50*b,yr[i][1],b,ot.indexOf(i)>=0);}).join('');});
      // Çok saat olunca yalnız ev ve kadran çizilir, kadran büyük kalır
      function guguk2(i,x,y,a){return tasi(x,y,1,yol('M-118 250V96L0 4 118 96V250z','#6b3a1c',3,'#24100a')+T.damar(-110,110,220,136,5,'rgba(20,8,2,.4)',1)+yol('M-140 104L0 -4 140 104 126 116 0 20-126 116z','#3f5f3a',3,'#1a2a18')+(a?kutu(-24,28,48,42,'#140a04',5)+tasi(-104,-22,2,yol('M40 46q0-14 12-14 8 0 9 7l8 2-8 4q-2 6-10 6z','#4aa0d8',1.5,'#123048')+top(53,37,2,'#111')+yol('M61 38l9 2-9 4z','#f0b429')):kutu(-24,30,48,40,'#2b1508',5)+yol('M0 32v36',0,3,'#6b3a1c'))+kadran(0,158,88,st.l[i],st.dn[i]));}
      var bs=K.sirayla(p.d,st.sira,function(){kus=true;K.ver('o6disli');K.ciz();},function(i,t){if(t)ot.push(i);else ot=[];p.yz();});
      O.dokun(p.d,function(e){var q=T.nokta(p.d,e),x=q[0],y=q[1],i=T.yakin(yr.map(function(q){return n>4?[q[0],q[1]+130]:[q[0],q[1]+165];}),x,y,150);if(i>=0&&ot.indexOf(i)<0)bs(i,p.d);});
    },
    makine:function(){
      if(doner){K.de('Çarklar dönüyor.');return;}
      if(!ekli&&K.kullan('o6disli')){ekli=true;zn.tep.push(zn.eks);K.de('Küçük dişli tepsiye kondu.');}
      var P=zn.p,n=P.length,s=-1,tut=null,w=1000/M.max(5,zn.tep.length),p=T.pen('Dişli düzeni',function(){
        var q='',i;for(i=0;i<n;i++){q+=top(P[i][0]+5,P[i][1]+7,16,'rgba(0,0,0,.4)')+top(P[i][0],P[i][1],15,'#26332e')+top(P[i][0],P[i][1],8,'#c9962c');}
        q+=cark(P[0][0],P[0][1],DR[zn.b[0]],'#9aa7ad')+cark(P[n-1][0],P[n-1][1],DR[zn.b[n-1]],'#9aa7ad');
        tak.forEach(function(t,i){if(t>=0&&!(tut&&tut.o&&tut.t===t))q+=cark(P[i+1][0],P[i+1][1],DR[zn.tep[t]],'#dba63e');});
        return kutu(0,0,1000,350,'#1b2b25',12)+kutu(8,8,984,334,'none',8,' stroke="#4f605a" stroke-width="6"')+O.dizi(9,function(i){return yol('M'+(i*118+30)+' 14v322',0,1.5,'rgba(160,200,180,.12)');}).join('')+q+yol('M'+(P[0][0]-30)+' '+(P[0][1]-DR[zn.b[0]]-20)+'q30-18 60 0l-4-12m4 12l-12 3',0,5,'#ffd467')+
          kutu(0,362,1000,168,'#3b1f0c',12)+kutu(8,370,984,152,'url(#o6ah)',8)+zn.tep.map(function(g,t){var x=w*(t+.5);return T.elips(x,446,DR[4]+4,DR[4]+4,'rgba(20,8,2,.4)')+(tak.indexOf(t)>=0||(tut&&tut.o&&tut.t===t)?'':(s===t?top(x,446,DR[g]+9,'none',' stroke="#fff3bf" stroke-width="5"'):'')+cark(x,446,DR[g],'#dba63e'));}).join('')+(tut&&tut.o?cark(tut.x,tut.y,DR[zn.tep[tut.t]],'#f0c050'):'');
      },function(t,x,y,ip){
        var c=T.yakin(P.slice(1,-1),x,y,48),g=y>362?M.floor(x/w):-1;if(g>=zn.tep.length)g=-1;
        if(t===0){tut=null;if(c>=0&&s>=0){koy(c,s);s=-1;bak();return;}if(c>=0&&tak[c]>=0){tut={t:tak[c],c:c,x:x,y:y,X:x,Y:y,o:false};return;}if(g>=0&&tak.indexOf(g)<0){s=s===g?-1:g;O.ses('tik');tut={t:g,c:-1,x:x,y:y,X:x,Y:y,o:false};p.yz();}return;}
        if(!tut)return;
        if(t===1){if(tut.o||M.abs(x-tut.X)+M.abs(y-tut.Y)>16){if(!tut.o){tut.o=true;s=-1;}tut.x=x;tut.y=y;p.yz();}return;}
        var o=tut;tut=null;if(!o.o){if(o.c>=0){tak[o.c]=-1;O.ses('tik');p.yz();}return;}
        if(!ip){if(o.c>=0)tak[o.c]=-1;if(c>=0)koy(c,o.t);}bak();
      });
      function koy(c,t){tak[c]=t;O.gurultu(.07,1500,.5);}
      function bak(){p.yz();if(tak.some(function(t){return t<0;}))return;if(tak.every(function(t,i){return zn.tep[t]===zn.b[i+1];}))K.oldu(p.d,function(){doner=true;K.ciz();K.de('Çarklar döndü, ortadaki kepenk kalktı.');});else K.hata(p.d);}
    },
    terazi:function(){
      if(terazi){K.de('Terazi dengede, kutu açık.');return;}
      var n=ag.l.length,w=M.min(130,940/n),x0=500-w*n/2,p=T.pen('Terazi',function(){
        return kutu(0,0,1000,530,'url(#o6dv)',14)+kutu(0,396,1000,134,'url(#o6ah)',0)+T.damar(10,404,980,120,5)+teraziC(500,404,1.28,egim())+ag.l.map(function(v,i){var X=x0+w*(i+.5);return T.elips(X,506,38,9,'rgba(0,0,0,.4)')+(kefe.indexOf(i)>=0?T.elips(X,502,30,7,'none',' stroke="#c98d50" stroke-width="3"'):agirlik(X,470,.98,v));}).join('');
      },function(t,x,y){
        if(t)return;var i;if(y>400){i=M.floor((x-x0)/w);if(i<0||i>=n)return;var k=kefe.indexOf(i);if(k>=0)kefe.splice(k,1);else kefe.push(i);}else if(x>560&&kefe.length)kefe.pop();else return;
        O.gurultu(.08,700,.5);p.yz();if(M.abs(egim())<.1)K.oldu(p.d,function(){terazi=true;K.ver('o6kurma');K.ciz();});
      });
    },
    muzik:function(){
      if(!mz){if(!K.kullan('o6kurma')){K.de('Müzik kutusunun kurma deliği boş.');return;}mz=true;K.ciz();ezgi.forEach(function(q,i){O.nota([784,659,587,494,392][q],.3,.2+i*.3);});}
      T.pen('Müzik kutusunun silindiri',function(){
        var sag=yonS,x0=sag?70:250,w=680/cn,s=kutu(0,0,1000,530,'url(#o6ah)',14)+T.damar(10,10,980,510,8)+kutu(x0-20,40,720,450,'#5a3c08',26)+kutu(x0-14,46,708,438,'url(#o6pir)',22),i,X=sag?x0+720:x0-190;
        for(i=0;i<5;i++)s+=yol('M'+(x0-6)+' '+(96+i*84)+'h692',0,2,'rgba(90,60,8,.45)');
        s+=ezgi.map(function(q,i){var u=sag?cn-1-i:i,x=x0+w*(u+.5),y=96+q*84;return T.elips(x+5,y+8,20,20,'rgba(60,36,4,.45)')+top(x,y,19,'#3a2206')+top(x-5,y-6,7,'#e9c46a');}).join('');
        // tarak: her dişin ucunda çanın şekli
        for(i=0;i<5;i++)s+=kutu(sag?X-34:X+124,96+i*84-9,80,18,'#c9d6d0',4)+kutu(X+(sag?40:0)+4,96+i*84-37,96,74,'#fbf3dc',10,' stroke="#3a2206" stroke-width="4"')+tasi(X+(sag?40:0)+28,96+i*84-25,.5,K.sekil(cs[i],'#3a2206',12));
        return s+[0,1,2].map(function(i){var x=x0+170+i*170;return yol(sag?'M'+(x-26)+' 506h52l-16-13m16 13l-16 13':'M'+(x+26)+' 506h-52l16-13m-16 13l16 13',0,7,'#ffd467');}).join('');
      });
    },
    can:function(){
      if(!doner){K.de('Kepenk kapalı.');return;}
      var c=0,sal=-1,p=T.pen('Çanlar',function(){return kutu(0,0,1000,530,'#14231e',14)+top(500,120,420,'url(#o6isi)',' opacity=".5"')+kutu(40,84,920,24,'url(#o6ah)',8)+can.map(function(q,i){var X=120+i*190;return yol('M'+X+' 100v50',0,8,'#c9962c')+T.don(sal===i?9:0,X,120,canc(q,X,160,1.7));}).join('')+O.dizi(cn,function(i){return top(500+(i-(cn-1)/2)*56,476,15,i<c?'#ffd467':'#2f4a40',' stroke="#5a7a6c" stroke-width="3"');}).join('');});
      // Yanlış çan da çalar; ezgi bitince denetlenir
      var cal=[];O.dokun(p.d,function(e){var q=T.nokta(p.d,e),x=q[0],y=q[1],i=M.floor((x-25)/190);if(i<0||i>4||y<90||y>440||cal.length>=cn)return;sal=i;cal.push(can[i]);c=cal.length;O.nota([784,659,587,494,392][can[i]],.5);p.yz();
        if(c===cn){if(cal.join()===ezgi.join())K.oldu(p.d,K.gecti);else{K.hata(p.d);K.a.sure(function(){cal=[];c=0;sal=-1;if(K.acikMi(p.d))p.yz();},450);}}});
    }
  }};
});

/* ---- 7. Sinema Makine Dairesi ----
   Neon tabela + karışım afişi > renk camlı dolap > ampul; ışık masasındaki kareler > film; ikisi projektöre > film yolu şeması > makaralar > perdedeki kareler > kapının ışıklı panosu */
var HIK=4;
function yolKur(O,z){ // makaralar 4x3 ızgarada kayık durur; film m tanesinden geçer, ötekilere yaklaşmaz
  var m=4+z,n=7+z,i,j;
  for(;;){
    var h=O.karistir(O.dizi(12,function(i){return i;})).slice(0,n),p=h.map(function(q){return[215+q%4*190+O.rast(41)-20,105+(q/4|0)*160+O.rast(31)-15];}),s=O.karistir(O.dizi(n,function(i){return i;})).slice(0,m),L=[[75,120]].concat(s.map(function(i){return p[i];}),[[925,410]]),ok=true;
    for(i=0;i<L.length-1&&ok;i++){for(j=0;j<n;j++)if(p[j]!==L[i]&&p[j]!==L[i+1]&&uzak(p[j],L[i],L[i+1])<52)ok=false;if(i&&uzak(L[i+1],L[i-1],L[i])<60||i&&uzak(L[i-1],L[i],L[i+1])<60)ok=false;if(i<L.length-2&&uzak([925,410],L[i],L[i+1])<80||i&&uzak([75,120],L[i],L[i+1])<80)ok=false;}
    if(ok)return{p:p,s:s};
  }
  function uzak(q,a,b){var x=b[0]-a[0],y=b[1]-a[1],t=M.max(0,M.min(1,((q[0]-a[0])*x+(q[1]-a[1])*y)/(x*x+y*y)));x=a[0]+x*t-q[0];y=a[1]+y*t-q[1];return M.sqrt(x*x+y*y);}
}
function kareKur(O,z){ // sonuç = A + B (orta ve zorda − C)
  var N=z>1?5:4,g=N*N,a=[4,5,7][z],b=[4,5,7][z],c=[0,3,4][z],hep=function(){return O.karistir(O.dizi(g,function(i){return i;}));},A=hep().slice(0,a),B=hep().slice(0,b),bir=O.dizi(g,function(i){return i;}).filter(function(i){return A.indexOf(i)>=0||B.indexOf(i)>=0;}),C=O.karistir(bir.slice()).slice(0,c);
  return{N:N,A:A,B:B,C:C,son:bir.filter(function(i){return C.indexOf(i)<0;})};
}
O.kacisOda(7,function(K){
  var z=K.z,T=arac(K),kutu=K.kutu,top=K.top,yazi=K.yazi,yol=K.yol,gec=K.gec,yer=K.yer,tasi=K.tasi,pn=3+z,hed=O.karistir(z?[1,2,3,4,5,6,7]:[1,2,3,4,5,6]).slice(0,pn),cam=hed.map(function(){return 0;}),dolap=false,
    n=4+z,hk=T.karis(HIK),kareler=O.karistir(O.dizi(n,function(i){return[hk[0],i/(n-1)];}).concat(O.dizi(z?2:1,function(i){return[hk[1],[.2,.8][i]];}))),seri=T.dizin(n).map(function(){return-1;}),film=false,ampulV=false,filmV=false,yl=yolKur(O,z),don=false,kr=kareKur(O,z),pano=[],ters=z>0;
  var RK=['#e8eef5','#e5383b','#f7c531','#f08a24','#2f7de0','#8a4fd0','#3aa655','#7a4a2c']; // 1 kırmızı, 2 sarı, 4 mavi; toplamları karışım
  if(hed.every(function(q){return q===1||q===2||q===4;}))hed[0]=3+O.rast(2)*2;
  K.esya('o7ampul','Projektör ampulü','<circle cx="50" cy="40" r="32" fill="#fff3bf"/><circle cx="50" cy="40" r="32" fill="none" stroke="#c9a24a" stroke-width="4"/><path d="M36 40l7 10 7-14 7 14 7-10" stroke="#ef7e2b" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M30 28q6-12 18-12" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M36 68h28v20H36z" fill="#9fb0bd"/><path d="M36 74h28M36 81h28" stroke="#566675" stroke-width="3"/><path d="M42 88h16v7H42z" fill="#26343f"/>');
  K.esya('o7film','Film makarası',makara(50,50,42,'#8fa3b0'));
  function makara(x,y,r,c){return top(x,y,r,'#14101f')+top(x,y,r*.95,c||'#7a8894')+top(x,y,r*.88,'none',' stroke="rgba(255,255,255,.4)" stroke-width="'+r*.04+'"')+[0,1,2,3,4].map(function(i){var a=i*1.2566-.4;return top((x+M.cos(a)*r*.55).toFixed(1),(y+M.sin(a)*r*.55).toFixed(1),+(r*.22).toFixed(1),'#1d1630');}).join('')+top(x,y,r*.17,'#c9a24a')+top(x,y,r*.07,'#14101f');}
  // Renk camı: desen, karışımdaki ana renkleri de gösterir (kırmızı dik çizgi, sarı nokta, mavi yatay çizgi)
  function camc(x,y,w,h,k,q){
    var s=kutu(x,y,w,h,RK[k],q||8),i,j,a=w*.09,d='rgba(10,6,24,.5)';
    if(k&1)s+=yol([.2,.4,.6,.8].map(function(f){return'M'+(x+w*f).toFixed(1)+' '+(y+a)+'v'+(h-2*a).toFixed(1);}).join(''),0,w*.045,d);
    if(k&4)s+=yol([.2,.4,.6,.8].map(function(f){return'M'+(x+a)+' '+(y+h*f).toFixed(1)+'h'+(w-2*a).toFixed(1);}).join(''),0,w*.045,d);
    if(k&2)for(i=0;i<3;i++)for(j=0;j<3;j++)s+=top((x+w*(.3*i+.2)).toFixed(1),(y+h*(.3*j+.2)).toFixed(1),+(w*.07).toFixed(1),'#fff8dc',w<70?'':' stroke="rgba(10,6,24,.6)" stroke-width="'+(w*.02).toFixed(1)+'"');
    return s+kutu(x+w*.06,y+h*.06,w*.88,h*.12,'rgba(255,255,255,.3)',4);
  }
  // Film karesi: 110x90. 0 mum, 1 çiçek, 2 kardan adam, 3 elma; t 0 baş, 1 son
  function kare(k,x,y,b){
    var h=k[0],t=k[1],s='',i;
    if(h===0){i=54-t*42;s=kutu(0,0,110,90,'#26304e')+top(55,72-i,26,'rgba(255,200,90,.3)')+kutu(43,80-i,24,i,'#f3e4c4',3)+yol('M43 '+(84-i)+'q4 '+(6+t*4)+' 6 0',0,5,'#fff8e4')+yol('M55 '+(80-i)+'v-5',0,2.5,'#2b1c0e')+yol('M55 '+(76-i)+'q-9-9 0-20 9 11 0 20z','#ffb41f')+T.elips(55,81,14+t*16,4+t*1.5,'#f3e4c4')+kutu(20,83,70,5,'#c9962c',2);}
    else if(h===1){i=8+t*42;s=kutu(0,0,110,90,'#a8dcea')+kutu(0,76,110,14,'#5a3a20')+yol('M55 78v-'+i,0,4,'#2f8a4a')+(t>.15?yol('M55 72q-14-2-16-13 14 0 16 13z','#3aa655'):'')+(t>.45?yol('M55 60q14-2 16-13-14 0-16 13z','#3aa655'):'')+(t>.7?O.dizi(6,function(j){var a=j*1.047;return top(55+M.cos(a)*9*(t*1.6-.5),78-i+M.sin(a)*9*(t*1.6-.5),7*(t*1.6-.6),'#e8508a');}).join('')+top(55,78-i,5,'#ffd24a'):T.elips(55,76-i,4+t*4,6+t*4,'#5fbf6a'));}
    else if(h===2){i=1-t*.82;s=kutu(0,0,110,90,'#8ec2e8')+top(92,16,10+t*3,'#ffd24a')+kutu(0,76,110,14,t<.5?'#f2f7fb':'#8fbf7a')+T.elips(55,79,20+t*26,4+t*4,'#dcecf6')+T.elips(55,78-16*i,18*(.5+i*.5),17*i,'#fff',' stroke="#a9bccb" stroke-width="1.5"')+top(55,78-38*i,11*(.35+i*.65),'#fff',' stroke="#a9bccb" stroke-width="1.5"')+kutu(55-9*i,78-59*i,18*i,11*i,'#26304e')+kutu(55-13*i,78-49*i,26*i,3,'#26304e')+yol('M55 '+(78-38*i)+'l'+14*i+' 3-14 2z','#ef7e2b');}
    else{i=t*46;s=kutu(0,0,110,90,'#f0cf9a')+kutu(0,72,110,18,'#a5683a')+yol('M55 28c14-10 32 0 30 20-2 18-14 28-22 26q-8-3-16 0c-8 2-20-8-22-26-2-20 16-30 30-20z','#d8342b')+yol('M36 34q-6 6-5 16',0,4,'#ff9a8a')+yol('M55 30q0-10 6-14',0,3.5,'#5a3a20')+(t>0?yol('M'+(92-i)+' 18q-9 6-6 14-9 5-5 14-7 7 0 14-3 8 5 14h20V18z','#f0cf9a')+kutu(88-i,72,24+i,3,'#a5683a')+(t>.6?yol('M55 38q8 8 2 22 5 6 2 10',0,4,'#fbf0d0'):''):'');}
    return '<g transform="translate('+x+' '+y+') scale('+b+')">'+s+'<path d="M0 0h110v90H0z" fill="none" stroke="#0e0a18" stroke-width="4"/></g>';
  }
  function izgara(l,x,y,b,c){var s=kutu(x-6,y-6,kr.N*b+12,kr.N*b+12,'#181026',6),i;for(i=0;i<kr.N*kr.N;i++)s+=kutu(x+i%kr.N*b+2,y+(i/kr.N|0)*b+2,b-4,b-4,l.indexOf(i)>=0?c:'#352a50',b*.12);return s;}
  function perdeIc(x,y,w,h){ // filmin perdeye vuran kareleri
    var u=z?3:2,b=w/(u*(kr.N+1.7)),G=kr.N*b,s='',l=[kr.A,kr.B,kr.C].slice(0,u),a=(w-u*G)/(u+1);
    l.forEach(function(q,i){var X=x+a+i*(G+a),Y=y+(h-G)/2;s+=izgara(q,X,Y,b,['#ffd467','#7be0ff','#ff7ab8'][i]);if(i)s+=yol('M'+(X-a/2-b*.42)+' '+(y+h/2)+'h'+b*.84+(i===1?'M'+(X-a/2)+' '+(y+h/2-b*.42)+'v'+b*.84:''),0,b*.24,'#2a1c44');});return s;
  }
  function salon(){ // 1000x530: perde ve koltuklar
    var s=kutu(0,0,1000,530,'#150d26')+yol('M0 0h150l-20 420H0zM1000 0H850l20 420h130z','url(#o7per)')+O.dizi(5,function(i){return yol('M'+(16+i*30)+' 0l-8 420M'+(984-i*30)+' 0l8 420',0,3,'rgba(20,2,20,.5)');}).join('')+yol('M130 0h740v34q-92 46-185 0-92 46-185 0-92 46-185 0-92 46-185 0z','#8a1f4a')+yol('M130 34q92 46 185 0 92 46 185 0 92 46 185 0 92 46 185 0',0,5,'#e0a83c');
    s+=kutu(160,66,680,316,'#0a0614',6)+kutu(170,74,660,300,don?'#fff6de':'#4a3d66',4);
    s+=don?'<g>'+perdeIc(170,74,660,300)+'</g>':yol('M170 74h200L250 374h-80z','rgba(255,255,255,.05)');
    for(var r=0;r<3;r++)for(var i=0;i<9+r;i++){var X=500+(i-(8+r)/2)*(104+r*8),Y=424+r*40;s+=yol('M'+(X-40)+' '+(Y+80)+'v-60q0-24 24-24h32q24 0 24 24v60z',['#3a1636','#4a1a40','#5e204c'][r],2,'#1a0818')+yol('M'+(X-26)+' '+(Y+6)+'q26-10 52 0',0,4,'rgba(255,160,200,.25)');}
    return s;
  }
  function tabela(x,y,b){var w=108;return tasi(x,y,b,kutu(0,0,pn*w+34,140,'#160c28',22,' stroke="#ff4fa0" stroke-width="7"')+kutu(9,9,pn*w+16,122,'none',15,' stroke="#ffb3d6" stroke-width="2"')+hed.map(function(k,i){return kutu(19+i*w,18,104,104,'rgba(255,255,255,.14)',14)+camc(25+i*w,24,92,92,k,8);}).join(''));}
  function karisim(x,y,b){var S=[[1,2,3],[2,4,6],[1,4,5]];if(z)S.push([1,2,4,7]);return tasi(x,y,b,kutu(-7,-7,314,z?414:324,'#0e0a18',4)+kutu(0,0,300,z?400:310,'#efe6d2')+kutu(0,0,300,44,'#6a2f8a')+yazi(150,32,26,'RENK CAMLARI','#fff')+S.map(function(q,i){var u=q.length,bw=u>3?48:62,st=u>3?70:92,x0=u>3?12:18,Y=60+i*84;return q.map(function(k,j){return camc(x0+j*st,Y+(62-bw)/2,bw,bw,k,6)+(j?yazi(x0+j*st-(st-bw)/2,Y+42,28,j===u-1?'=':'+','#2a1c44'):'');}).join('');}).join(''));}
  function sema(x,y,b){ // makinenin arkadan görünüşü (kolayda önden)
    var L=[[75,120]].concat(yl.s.map(function(i){return yl.p[i];}),[[925,410]]),f=function(q){return[ters?1000-q[0]:q[0],q[1]];};L=L.map(f);
    var o=L.slice(1).map(function(q,i){var p=L[i],X=(p[0]+q[0])/2,Y=(p[1]+q[1])/2,a=M.atan2(q[1]-p[1],q[0]-p[0])*57.3;return'<g transform="translate('+X.toFixed(0)+' '+Y.toFixed(0)+') rotate('+a.toFixed(0)+')"><path d="M-10-15L14 0-10 15z" fill="#fff"/></g>';}).join('');
    return tasi(x,y,b,kutu(0,0,1000,530,'#17407a',8)+yol(O.dizi(19,function(i){return'M'+(50+i*50)+' 0v530';}).join('')+O.dizi(10,function(i){return'M0 '+(40+i*50)+'h1000';}).join(''),0,1,'rgba(200,225,255,.16)')+kutu(14,14,972,502,'none',4,' stroke="#cfe2ff" stroke-width="4"')+
      yol('M'+L.map(function(q){return q[0].toFixed(0)+' '+q[1].toFixed(0);}).join('L'),0,7,'#ffd467')+yl.p.map(function(q){q=f(q);return top(q[0],q[1],24,'#17407a',' stroke="#fff" stroke-width="5"')+top(q[0],q[1],6,'#fff');}).join('')+[L[0],L[L.length-1]].map(function(q){return top(q[0],q[1],58,'#17407a',' stroke="#fff" stroke-width="6"')+top(q[0],q[1],20,'none',' stroke="#fff" stroke-width="5"');}).join('')+o+
      kutu(ters?345:385,14,ters?310:230,44,'#cfe2ff')+yazi(500,46,28,ters?'ARKADAN GÖRÜNÜŞ':'ÖNDEN','#17407a'));
  }
  function projektor(){
    var s=T.golge(706,772,190,18,.55)+yol('M640 566h132l54 200h-34l-40-150h-92l-40 150h-34z','url(#o7dem)',3,'#120c1e')+kutu(588,548,236,26,'url(#o7dem)',6);
    // Makara kolları ve makaralar
    s+=yol('M700 330L770 226M730 540l92 74',0,20,'#2b2440')+yol('M700 326L768 224',0,5,'#8a80a8');
    s+=(don?'<g class="kc-don">':'<g>')+(filmV?makara(778,204,78,'#8fa3b0'):yol('M778 126a78 78 0 1 0 .1 0','none',5,'#4a4166')+top(778,204,14,'#c9a24a'))+'</g>'+top(826,620,44,'#14101f')+makara(826,620,40,'#6f7d8a');
    s+=kutu(596,312,250,232,'url(#o7dem)',18)+kutu(596,312,250,232,'none',18,' stroke="#120c1e" stroke-width="4"')+kutu(604,318,234,8,'rgba(255,255,255,.35)',4)+kutu(616,342,118,176,'#1a1430',10)+(filmV?yol('M730 352Q640 360 668 400T650 470 726 508',0,9,'#4a3a2a')+yol('M730 352Q640 360 668 400T650 470 726 508',0,2,'#c9a24a').replace('/>',' stroke-dasharray="4 7"/>'):'')+[[668,372],[640,424],[694,440],[660,488]].map(function(q){return top(q[0],q[1],13,'#8a80a8')+top(q[0],q[1],5,'#14101f');}).join('');
    s+=kutu(750,342,80,92,'#120c1e',8)+(ampulV?top(790,388,44,'url(#o7amp)')+top(790,384,20,'#fff3bf')+kutu(780,402,20,16,'#9fb0bd',2):yol('M776 412h28M790 412v-16',0,5,'#4a4166')+top(790,382,18,'none',' stroke="#4a4166" stroke-width="3" stroke-dasharray="6 5"'))+O.dizi(5,function(i){return kutu(756,450+i*13,68,6,'#120c1e',3);}).join('')+T.percin([[606,532],[836,532],[606,326],[836,326]],'#a79fc4');
    // Mercek
    return s+kutu(544,384,56,76,'url(#o7dem)',6)+kutu(512,374,38,96,'url(#o7pir)',6)+T.elips(512,422,14,48,'#120c1e')+T.elips(511,422,10,40,don?'#fffbe2':'#4d7fa0')+(don?top(505,422,90,'url(#o7amp)'):'')+[[770,520,'#ff4fa0'],[800,520,'#7be08a'],[740,520,'#ffd467']].map(function(q){return top(q[0],q[1],8,q[2]);}).join('');
  }
  return{gizli:{hed:hed,kareler:kareler,yl:yl,kr:kr},ad:'Sinema Makine Dairesi',giris:'Son seans bitmiş, makine dairesinin kapısı kapanmış.',
  ciz:function(){
    return T.sahne(gec('o7dv',['#3a2358','#271742','#170d2a'])+gec('o7ze',['#2f2142','#150d22'])+gec('o7per',['#7a1840','#a82a58','#5a1030'])+gec('o7dem',['#8d84a8','#544b70','#2b2440'])+gec('o7pir',['#fbe7a8','#d9a83c','#8a5f18'])+gec('o7ms',['#5d4a78','#33264a'])+gec('o7kp',['#6a2348','#8f3560','#5a1a3c'],'x2="1" y2="0"')+'<linearGradient id="o7huz" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff6d0" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9b0" stop-opacity=".18"/></linearGradient>'+
      T.rad('o7amp',[[0,'#fff8dc',.95],[.35,'#ffe08a',.45],[1,'#ffc040',0]])+T.rad('o7pem',[[0,'#ff4fa0',.55],[1,'#ff4fa0',0]])+T.rad('o7cam',[[0,'#36d8ff',.42],[1,'#36d8ff',0]])+'<clipPath id="o7pc"><rect x="52" y="126" width="440" height="300" rx="16"/></clipPath>',
      kutu(0,0,1400,720,'url(#o7dv)')+
      // Ses yalıtım kaplaması
      O.dizi(60,function(i){var x=i%15*96-20,y=(i/15|0)*180;return yol('M'+x+' '+y+'l48 40v100l-48 40z','rgba(255,255,255,.028)')+yol('M'+(x+96)+' '+y+'l-48 40v100l48 40z','rgba(0,0,0,.13)');}).join('')+
      kutu(0,700,1400,160,'url(#o7ze)')+kutu(0,692,1400,12,'#0f0819')+O.dizi(10,function(i){return yol('M'+(i*220-300)+' 860L'+(150+i*122)+' 704',0,2,'rgba(255,79,160,.14)');}).join('')+
      T.ust(T.elips(760,70,420,190,'url(#o7pem)')+T.elips(1230,240,260,300,'url(#o7cam)'))+
      kutu(32,106,480,340,'#0f0819',26)+kutu(38,112,468,328,'url(#o7dem)',22)+yer('perde','<g clip-path="url(#o7pc)">'+tasi(2,126,.55,salon())+'</g>'+kutu(52,126,440,300,'none',16,' stroke="#120c1e" stroke-width="6"')+yol('M80 140l80 0-70 270-26 0z','rgba(255,255,255,.06)'))+
      (don?T.ust('<g class="kc-titre">'+yol('M506 384L96 168V332L506 460z','url(#o7huz)')+'</g>'):'')+
      yer('tabela',yol('M640 0v34M860 0v34',0,6,'#0f0819')+tabela(750-(pn*108+34)*.42,30,.84))+
      yer('projektor',projektor())+
      yer('sema',T.golge(960,322,80,6,.25)+sema(884,190,.17)+T.percin([[892,198,4],[1046,198,4],[892,272,4],[1046,272,4]],'#ff8abf'))+
      yer('karisim',karisim(908,306,.36))+
      // Renk camlı dolap
      yer('dolap',T.golge(972,752,104,13,.5)+kutu(884,484,176,262,'#120c1e',8)+kutu(890,490,164,250,'url(#o7ms)',6)+(dolap?kutu(900,500,144,230,'#0c0716',4)+kutu(900,610,144,8,'#544b70')+makara(938,574,30,'#6f7d8a')+makara(1004,690,34,'#8a7a5a')+makara(934,696,28,'#6f7d8a')+yol('M1054 490l26-14v262l-26 2z','#44365e'):kutu(902,510,140,52,'#0c0716',6)+hed.map(function(_,i){var w=132/pn;return camc(906+i*w+1,516,w-3,40,cam[i],4);}).join('')+kutu(960,590,24,60,'url(#o7pir)',8)+kutu(902,672,140,4,'rgba(0,0,0,.4)')+kutu(902,692,140,4,'rgba(0,0,0,.4)')))+
      // Kapı
      T.golge(1226,714,150,12,.5)+kutu(1096,196,260,514,'#120c1e',8)+kutu(1106,96+110,240,504,'url(#o7kp)',4)+[0,1,2,3].map(function(i){return kutu(1118,218+i*122,216,110,'none',8,' stroke="rgba(255,190,220,.18)" stroke-width="3"');}).join('')+
      T.ust('<g class="kc-titre">'+kutu(1126,112,200,66,'#0c1a26',14,' stroke="#36d8ff" stroke-width="6"')+yazi(1226,158,40,'ÇIKIŞ','#a8f0ff')+'</g>')+
      yer('kapi',kutu(1130,280,192,192,'#120c1e',12)+kutu(1136,286,180,180,'url(#o7dem)',8)+izgara(pano,1226-kr.N*(z>1?15:19),376-kr.N*(z>1?15:19),z>1?30:38,'#ffd467')+kutu(1130,500,192,16,'url(#o7pir)',8)+T.golge(1226,522,90,5,.4))+
      // Işık masası
      T.golge(270,786,240,16,.55)+yol('M70 640l-26 142h24l34-142zM470 640l26 142h-24l-34-142z','#1a1230')+yer('masa',yol('M30 634L86 552H458L510 634z','url(#o7ms)',3,'#120c1e')+yol('M84 622L120 566H424L458 622z',film?'#5a5070':'#fff3d0')+(film?'':kareler.slice(0,5).map(function(k,i){return kare(k,132+i*62-(i%2)*4,572+i%2*8,.42);}).join('')+top(270,594,190,'url(#o7amp)',' opacity=".5" pointer-events="none"'))+kutu(28,634,484,34,'url(#o7ms)',6)+kutu(28,634,484,5,'rgba(255,255,255,.25)',3)+kutu(60,646,90,12,'#120c1e',4)+makara(470,590,34,'#6f7d8a')));
  },
  is:{
    perde:function(){T.pen(don?'Perde':'Salon',salon);},
    tabela:function(){var w=pn*108+34;T.pen('Neon tabela',function(){return kutu(0,0,1000,530,'url(#o7dv)',14)+T.elips(500,265,520,300,'url(#o7pem)')+tabela(500-w*.75,160,1.5);});},
    sema:function(){T.pen('Film yolu şeması',function(){return sema(0,0,1);});},
    karisim:function(){T.pen('Duvardaki afiş',function(){return z?karisim(313,10,1.25):karisim(280,15,1.5);});},
    dolap:function(){
      if(dolap){K.de('Dolapta boş makaralar kaldı.');return;}
      var w=M.min(170,800/pn),x0=440-w*pn/2,p=T.pen('Renk camlı dolap',function(){
        return kutu(0,0,1000,530,'url(#o7ms)',14)+kutu(x0-14,14,w*pn+28,502,'#120c1e',14)+cam.map(function(c,i){var X=x0+i*w;return top(X+w/2,78,86,'url(#o7amp)',' opacity=".5"')+camc(X+w/2-56,24,112,112,c,10)+kutu(X+w/2-56,24,112,112,'none',10,' stroke="#a79fc4" stroke-width="5"')+[1,2,4].map(function(k,j){var Y=154+j*120,v=c&k;return kutu(X+w/2-55,Y+(v?0:0),110,110,v?'#ffd467':'#2b2440',14)+camc(X+w/2-46,Y+9,92,92,k,8)+(v?'':kutu(X+w/2-46,Y+9,92,92,'rgba(18,12,30,.62)',8));}).join('');}).join('')+T.dugme(888,214,98,100,'Aç');
      },function(t,x,y){
        if(t)return;if(x>870&&y>190&&y<340){if(cam.join()===hed.join())K.oldu(p.d,function(){dolap=true;K.ver('o7ampul');K.ciz();});else K.hata(p.d);return;}
        var i=M.floor((x-x0)/w),j=M.floor((y-149)/120);if(i<0||i>=pn||j<0||j>2)return;cam[i]^=[1,2,4][j];O.nota(360+j*90,.06);p.yz();
      });
    },
    masa:function(){
      if(film){K.de('Işık masası boş.');return;}
      var u=kareler.length,sw=M.min(156,980/n),x0=500-sw*n/2,w=960/u,s=-1,tut=null,b=M.min(1.2,(sw-14)/110),p=T.pen('Işık masası',function(){
        var i,q=kutu(0,0,1000,530,'#fff0c8',14)+top(500,265,560,'url(#o7amp)')+kutu(x0-16,34,sw*n+32,190,'#1d1428',8);for(i=0;i<M.floor((sw*n+16)/30);i++)q+=kutu(x0-6+i*30,42,16,14,'#fff0c8',3)+kutu(x0-6+i*30,202,16,14,'#fff0c8',3);
        seri.forEach(function(t,i){var X=x0+i*sw+sw/2;q+=kutu(X-55*b-3,130-45*b-3,110*b+6,90*b+6,'#3a2c50',6);if(t>=0&&!(tut&&tut.o&&tut.t===t))q+=kare(kareler[t],X-55*b,130-45*b,b);});
        kareler.forEach(function(k,t){if(seri.indexOf(t)>=0||tut&&tut.o&&tut.t===t)return;var X=20+w*(t+.5),Y=390+(t%2?26:-26);q+=T.golge(X+4,Y+52,50,6,.18)+T.don((t*37%9)-4,X,Y,(s===t?kutu(X-66,Y-55,132,110,'#ff4fa0',8):'')+kare(k,X-55*1.05,Y-45*1.05,1.05));});
        return q+(tut&&tut.o?kare(kareler[tut.t],tut.x-60,tut.y-50,1.1):'');
      },function(t,x,y,ip){
        var c=y<250?M.floor((x-x0)/sw):-1,g=y>290?M.floor((x-20)/w):-1;if(c<0||c>=n)c=-1;if(g>=u)g=-1;
        if(t===0){tut=null;if(c>=0&&s>=0){koy(c,s);s=-1;bak();return;}if(c>=0&&seri[c]>=0){tut={t:seri[c],c:c,x:x,y:y,X:x,Y:y,o:false};return;}if(g>=0&&seri.indexOf(g)<0){s=s===g?-1:g;O.ses('tik');tut={t:g,c:-1,x:x,y:y,X:x,Y:y,o:false};p.yz();}return;}
        if(!tut)return;
        if(t===1){if(tut.o||M.abs(x-tut.X)+M.abs(y-tut.Y)>16){if(!tut.o){tut.o=true;s=-1;}tut.x=x;tut.y=y;p.yz();}return;}
        var o=tut;tut=null;if(!o.o){if(o.c>=0){seri[o.c]=-1;O.ses('tik');p.yz();}return;}
        if(!ip){var eski=c>=0?seri[c]:-1;if(o.c>=0)seri[o.c]=c>=0?eski:-1;if(c>=0)koy(c,o.t);}bak();
      });
      function koy(c,t){seri[c]=t;O.gurultu(.05,2200,.4);}
      function bak(){p.yz();if(seri.some(function(t){return t<0;}))return;if(seri.every(function(t,i){return kareler[t][0]===hk[0]&&kareler[t][1]===i/(n-1);}))K.oldu(p.d,function(){film=true;K.ver('o7film');K.ciz();});else K.hata(p.d);}
    },
    projektor:function(){
      if(don){K.de('Projektör çalışıyor.');return;}
      if(!ampulV&&K.kullan('o7ampul')){ampulV=true;O.nota(700,.1);K.ciz();K.de('Ampul yuvasına takıldı.');return;}
      if(!filmV&&K.kullan('o7film')){filmV=true;O.gurultu(.2,900,.4);K.ciz();K.de('Makara koluna takıldı.');return;}
      if(!ampulV||!filmV){K.de(!ampulV&&!filmV?'Projektörün ampulü ve filmi yok.':!ampulV?'Projektörün ampulü yok.':'Projektörde film yok.');return;}
      var l=[],uc=null,p=T.pen('Projektörün içi',function(){
        var L=[[75,120]].concat(l.map(function(i){return i===99?[925,410]:yl.p[i];})),d='M'+L.map(function(q){return q[0]+' '+q[1];}).join('L')+(uc?'L'+uc[0].toFixed(0)+' '+uc[1].toFixed(0):'');
        return kutu(0,0,1000,530,'#1a1430',14)+kutu(8,8,984,514,'none',10,' stroke="#544b70" stroke-width="8"')+T.percin([[26,26,7],[974,26,7],[26,504,7],[974,504,7]],'#a79fc4')+O.dizi(6,function(i){return kutu(180+i*112,20,70,6,'#0c0716',3)+kutu(180+i*112,504,70,6,'#0c0716',3);}).join('')+yol(d,0,20,'#0c0716')+yol(d,0,16,'#8a6a44')+yol(d,0,9,'#c9a24a').replace('/>',' stroke-dasharray="3 13"/>')+
          yl.p.map(function(q,i){var v=l.indexOf(i)>=0;return top(q[0]+4,q[1]+6,36,'rgba(0,0,0,.4)')+top(q[0],q[1],34,v?'#c9a24a':'#8a80a8')+top(q[0],q[1],25,v?'#ffe08a':'#b9b0d0')+top(q[0],q[1],10,'#1a1430');}).join('')+makara(75,120,64,'#8fa3b0')+makara(925,410,64,l.indexOf(99)>=0?'#ffd467':'#8fa3b0');
      },function(t,x,y,ip){
        var i=T.yakin(yl.p.concat([[925,410]]),x,y,70);if(i===yl.p.length)i=99;var yeni=false;
        if(t===1){uc=[x,y];p.yz();return;}
        uc=null;if(!ip&&i>=0&&l.indexOf(i)<0){l.push(i);yeni=true;O.nota(300+l.length*45,.07);}else if(t===0&&i>=0&&l[l.length-1]===i){l.pop();O.ses('tik');}p.yz();
        if(yeni&&i===99){if(l.slice(0,-1).join()===yl.s.join())K.oldu(p.d,function(){don=true;K.ciz();K.de('Projektör çalıştı, perdeye bir şey düştü.');});else{K.hata(p.d);K.a.sure(function(){l=[];if(K.acikMi(p.d))p.yz();},400);}}
      });
    },
    kapi:function(){
      var N=kr.N,b=N>4?94:112,x0=400-N*b/2,y0=265-N*b/2,p=T.pen('Işıklı pano',function(){return kutu(0,0,1000,530,'url(#o7kp)',14)+kutu(x0-22,y0-22,N*b+44,N*b+44,'url(#o7dem)',12)+izgara(pano,x0,y0,b,'#ffd467')+T.dugme(780,205,150,120,'Aç');},function(t,x,y){
        if(t)return;if(x>750&&y>180&&y<350){if(pano.slice().sort().join()===kr.son.slice().sort().join())K.oldu(p.d,K.gecti);else K.hata(p.d);return;}
        var c=M.floor((x-x0)/b),r=M.floor((y-y0)/b),i=r*N+c,k;if(c<0||c>=N||r<0||r>=N)return;k=pano.indexOf(i);if(k>=0)pano.splice(k,1);else pano.push(i);O.nota(380+i*14,.06);p.yz();
      });
    }
  }};
});
})();
