/* Kaçış Odası, 16-19. bölümler: Eski Köşk, Radyo Stüdyosu, Botanik Sera, Gözlemevi */
(function(){
var M=Math;
function durak(l){return l.map(function(q){return '<stop offset="'+q[0]+'" stop-color="'+q[1]+'"'+(q[2]===undefined?'':' stop-opacity="'+q[2]+'"')+'/>';}).join('');}
function ra(id,l,ek){return '<radialGradient id="'+id+'" '+(ek||'')+'>'+durak(l)+'</radialGradient>';}
function dg(id,l,ek){return '<linearGradient id="'+id+'" x1="0" y1="0" '+(ek||'x2="0" y2="1"')+'>'+durak(l)+'</linearGradient>';}
function oval(x,y,a,b,c,ek){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'"'+(ek||'')+'/>';}
function grup(t,ic){return '<g transform="'+t+'">'+ic+'</g>';}
function sinif(s,ic){return '<g class="'+s+'">'+ic+'</g>';}
function sus(ic){return '<g pointer-events="none">'+ic+'</g>';}
function f1(v){return M.round(v*10)/10;}
// Sahnenin dışına taşan çizim görünmez
function sahne(s){return '<clipPath id="k4sah"><rect width="1400" height="860"/></clipPath><g clip-path="url(#k4sah)">'+s+'</g>';}
function sirali(n){return O.dizi(n,function(i){return i;});}
// Yakın pencerede sürüklenen tuval: dokunuş kutuya düşer, resim her değişimde yeniden çizilir (16 birim = 1rem)
function tuval(K,b,w,h,ciz,fn){
  var g=K.ac(b),r=O.el('kc-dalga',g),T={g:g,r:r,yz:function(){r.innerHTML=O.svg(ciz(),'0 0 '+w+' '+h).replace('<svg ','<svg style="pointer-events:none;width:'+f1(M.min(w/16,28.5*w/h))+'rem;max-width:100%;height:auto;max-height:none" ');}};
  r.style.touchAction='none';r.setAttribute('data-w',w);T.yz();
  if(fn)O.surukle(r,function(t,X,Y){var q=r.getBoundingClientRect();if(q.width)fn(t,(X-q.left)/q.width*w,(Y-q.top)/q.height*h);});
  return T;
}
// 100x100 dolu simgeler
var SI={
 ucgen:'M50 10L92 86H8z',daire:'M50 10a40 40 0 1 0 .1 0z',kare:'M14 14h72v72H14z',yildiz:'M50 6l13 30 32 3-24 21 7 32-28-17-28 17 7-32L5 39l32-3z',altigen:'M50 6l39 22v44L50 94 11 72V28z',
 arti:'M37 10h26v27h27v26H63v27H37V63H10V37h27z',kalp:'M50 90L13 50a21 21 0 0 1 37-28 21 21 0 0 1 37 28z',damla:'M50 6c22 30 31 43 31 57a31 31 0 0 1-62 0c0-14 9-27 31-57z',
 ay:'M64 10a42 42 0 1 0 26 58A36 36 0 1 1 64 10z',tac:'M10 28l21 22 19-36 19 36 21-22-8 56H18z',yaprak:'M50 6c36 20 40 58 4 84v8h-8v-8C10 64 14 26 50 6z',
 anahtar:'M30 14a24 24 0 1 0 17 41l31 31 8-8-7-7 9-9-9-9-9 9-13-13A24 24 0 0 0 30 14zm0 13a11 11 0 1 1 0 22 11 11 0 0 1 0-22z',
 gul:'M50 10a17 17 0 0 1 17 15 17 17 0 0 1 17 27 17 17 0 0 1-14 25 17 17 0 0 1-20 10 17 17 0 0 1-20-10 17 17 0 0 1-14-25 17 17 0 0 1 17-27 17 17 0 0 1 17-15zm0 27a13 13 0 1 0 .1 0z',
 simsek:'M58 4L20 56h24l-8 40 44-56H54z',nota:'M38 18l46-10v58a15 13 0 1 1-9-12V28L47 34v42a15 13 0 1 1-9-12z',dalga:'M6 62q11-44 22 0t22 0 22 0 22 0v-24q-11 44-22 0t-22 0-22 0-22 0z',
 balik:'M6 50q26-36 58-8l26-20q-8 28 0 56L64 58q-32 28-58-8zm22-8a5 5 0 1 0 .1 0z',gemi:'M46 6v54H12zM54 16l32 44H54zM8 68h84L78 92H22z',kartal:'M50 30l10-14 8 8-6 8q20-10 34-6-6 34-34 40l4 26-16-10-16 10 4-26Q10 60 4 26q14-4 34 6z',kule:'M26 94V40h-8V12h14v10h10V12h16v10h10V12h14v28h-8v54H60V72a10 10 0 0 0-20 0v22z',
 gunes:'M50 28a22 22 0 1 0 .1 0zM46 4h8v16h-8zM46 80h8v16h-8zM4 46h16v8H4zM80 46h16v8H80zM14 20l6-6 11 11-6 6zM69 75l6-6 11 11-6 6zM80 14l6 6-11 11-6-6zM25 69l6 6-11 11-6-6z',bulut:'M26 78a20 20 0 0 1-2-40 26 26 0 0 1 50-4 22 22 0 0 1 2 44z'};
function simge(a,c,ek){return '<path d="'+SI[a]+'" fill="'+c+'" fill-rule="evenodd"'+(ek||'')+'/>';}
function sim(a,x,y,b,c,ek){return grup('translate('+f1(x-b/2)+' '+f1(y-b/2)+') scale('+f1(b)/100+')',simge(a,c,ek));}

/* ---- 16. Eski Köşk ---- */
O.kacisOda(16,function(K){
  var z=K.z,yol=K.yol,kutu=K.kutu,top=K.top,yazi=K.yazi,yer=K.yer,tasi=K.tasi,W=K.W,H=K.H;
  var P=3+z,AM=K.kar(['gul','ay','tac','anahtar','yaprak'],5),YN=O.dizi(P,function(){return O.rast(4);}),kisi=K.kar(sirali(5),5),dis=K.kar(sirali(P),P),
      don_=dis.map(function(p){return (YN[p]+1+O.rast(3))%4;}),cekmece=false;
  for(var q=1;q<P;q++)if(YN[q]===YN[q-1]&&q===P-1&&YN.every(function(v){return v===YN[0];})){YN[q]=(YN[q]+1)%4;don_[dis.indexOf(q)]=(YN[q]+2)%4;}
  // Defter: G×G simge, üstüne delikli kart gelir; kartın delik numaraları okuma sırasıdır
  var TS=['ucgen','daire','kare','yildiz','altigen','arti','kalp','damla'],TN=[262,294,330,349,392,440,494,523],G=z>1?5:4,m=4+M.min(z,1),defter=O.dizi(G*G,function(){return O.rast(8);}),delik,kose=O.rast(4),kDon=0,ezgi,kartVar=false,kartDon,kartX=0,kartY=0,otur=false,ezgiOldu=false;
  function hucre(i,k){var r=M.floor(i/G),c=i%G;while(k-->0){var t=r;r=c;c=G-1-t;}return r*G+c;}
  function oku_(k){return delik.map(function(i){return defter[hucre(i,k)];});}
  do{delik=K.kar(sirali(G*G),m);}while([1,2,3].some(function(k){return oku_(k).join()===oku_(0).join();}));
  // Kartın gülü 0. köşede (sol üst); sayfanın gülü kose'de: doğru dönüş kose kadar
  ezgi=oku_(kose);kartDon=(kose+1+O.rast(3))%4;
  // Raf: eşyaların soldan sağa yeri kâhyanın notundan çıkar
  var E=[{a:'Vazo',i:'vazonun'},{a:'Çan',i:'çanın'},{a:'Kum saati',i:'kum saatinin'},{a:'Şamdan',i:'şamdanın'},{a:'Fener',i:'fenerin'}],k=z>1?5:4,es=K.kar(sirali(5),k),yr=K.kar(sirali(k),k),not,raf,rafAcik=false;
  do{not=mantik();}while(not.length>6);
  do{raf=K.kar(sirali(k),k);}while(raf.every(function(e,i){return yr[e]===i;})||raf.filter(function(e,i){return yr[e]===i;}).length>1);
  function permler(n){var s=[];(function f(l,k){if(!k.length){s.push(l);return;}k.forEach(function(v,i){f(l.concat(v),k.slice(0,i).concat(k.slice(i+1)));});})([],sirali(n));return s;}
  function mantik(){
    var A=[],n=k,ad=function(i){return E[es[i]].a;},in_=function(i){return E[es[i]].i;},kc=function(s){return s.charAt(0).toLowerCase()+s.slice(1);};
    function ekle(m,t){if(t(yr))A.push({m:m,t:t});}
    sirali(n).forEach(function(i){
      if(!z){ekle(ad(i)+' en solda.',function(p){return p[i]===0;});ekle(ad(i)+' en sağda.',function(p){return p[i]===n-1;});}
      ekle(ad(i)+' uçta değil.',function(p){return p[i]>0&&p[i]<n-1;});if(z)ekle(ad(i)+' uçlardan birinde.',function(p){return p[i]===0||p[i]===n-1;});
      sirali(n).forEach(function(j){if(i===j)return;
        if(z<2)ekle(ad(i)+', '+in_(j)+' hemen sağında.',function(p){return p[i]===p[j]+1;});
        ekle(ad(i)+', '+in_(j)+' solunda bir yerde.',function(p){return p[i]<p[j];});
        if(i<j)ekle(ad(i)+' ile '+kc(ad(j))+' yan yana değil.',function(p){return M.abs(p[i]-p[j])>1;});
        if(i<j&&z>1)ekle(ad(i)+' ile '+kc(ad(j))+' yan yana.',function(p){return M.abs(p[i]-p[j])===1;});});});
    A=O.karistir(A);var S=[],h=permler(n);
    A.forEach(function(q){if(h.length<2)return;var y=h.filter(q.t);if(y.length<h.length){h=y;S.push(q);}});
    for(var i=S.length-1;i>=0;i--){var d=S.slice(0,i).concat(S.slice(i+1));if(permler(n).filter(function(p){return d.every(function(q){return q.t(p);});}).length===1)S=d;}
    S.permler=permler(n);return S;
  }
  K.esya('o16kart','Delikli kart','<path d="M12 14h76v72H12z" fill="#b98a4a"/><path d="M12 14h76v72H12z" fill="none" stroke="#5d3c14" stroke-width="5"/><path d="M22 24h14v14H22zM62 24h14v14H62zM42 44h14v14H42zM22 64h14v14H22zM64 62h14v14H64z" fill="#2a1a0a"/><path d="M16 18h68" stroke="#e8c88a" stroke-width="3"/>');
  K.esya('o16anahtar','Gümüş anahtar','<circle cx="28" cy="30" r="17" fill="none" stroke="#aebbc6" stroke-width="10"/><circle cx="28" cy="30" r="5" fill="#8a2f3c"/><path d="M40 42l42 42M66 68l12-12M76 78l12-12" stroke="#aebbc6" stroke-width="10" stroke-linecap="round"/><path d="M17 22q5-7 13-6M44 43l34 34" stroke="#fff" stroke-width="3" fill="none"/>');

  /* çizimler */
  function altin(x,y,w,h,r){return kutu(x,y,w,h,'url(#o16alt)',r||4)+kutu(x+3,y+3,w-6,h-6,'none',r||3,' stroke="#fff0b0" stroke-opacity=".5" stroke-width="2"');}
  function portre(p,yn){ // 160x200
    var dx=[0,1,0,-1][yn],dy=[-1,0,1,0][yn],i=kisi[p],hx=80+dx*8,hy=80+dy*5,ten=['#f0c9a4','#e3b088','#f4d2b2','#d6a27c','#efc8a6'][i],kiy=['#5b3a72','#23262e','#2f6a4a','#24476e','#6a3a28'][i],sac=['#b9b4b0','#2b1d14','#b4522a','#4a3524','#e9e4dc'][i],s;
    s=altin(-16,-16,192,232,8)+kutu(-6,-6,172,212,'#3a2208',3)+kutu(0,0,160,200,'url(#o16pz)');
    if(i===0)s+=top(hx,hy-46,20,sac)+oval(hx,hy-10,42,44,sac);if(i===2)s+=yol('M'+(hx-34)+' '+(hy-8)+'q-14 44-4 84M'+(hx+34)+' '+(hy-8)+'q14 44 4 84',0,16,sac)+oval(hx,hy-8,40,42,sac);
    s+=yol('M4 200q6-54 52-64l24-6 24 6q46 10 52 64z',kiy)+yol('M18 200q2-34 26-50M142 200q-2-34-26-50',0,4,'rgba(255,255,255,.14)')+yol('M66 116h28v24q-14 14-28 0z',ten)+yol('M66 122q14 14 28 2v8q-14 12-28 0z','rgba(90,40,20,.25)');
    if(i===0)s+=O.dizi(7,function(j){return top(56+j*8,142+M.sin(j/6*3.14)*12,4,'#fff6e6');}).join('');
    if(i===1)s+=yol('M62 136l18 14 18-14 4 30-22 34-22-34z','#f3eee2')+yol('M80 150l-12-9v18zM80 150l12-9v18z','#a82f36');
    if(i===2)s+=yol('M56 138q24 22 48 0l6 12q-30 24-60 0z','#e9e2cc')+top(80,154,6,'#e0b64a');
    if(i===3)s+=yol('M60 136l20 24 20-24 14 8-34 50-34-50z','#e6dfcd')+O.dizi(3,function(j){return top(124,160+j*14,3.5,'#e0b64a');}).join('');
    if(i===4)s+=yol('M58 136l22 20 22-20v18l-22 14-22-14z','#d8c9a4');
    s+=oval(hx,hy,34,42,ten)+oval(hx-dx*14,hy+4,18,36,'rgba(120,60,30,.14)')+oval(hx-35+dx*3,hy+2,6,10,ten)+oval(hx+35+dx*3,hy+2,6,10,ten);
    if(i===0)s+=yol('M'+(hx-35)+' '+(hy-6)+'q4-38 35-38t35 38q-16-26-35-26t-35 26z',sac);
    if(i===1)s+=yol('M'+(hx-34)+' '+(hy-18)+'q34-16 68 0v-10h-68z',sac)+kutu(hx-46,hy-32,92,9,'#15171c',4)+kutu(hx-30,hy-78,60,48,'#1c1f26',5)+kutu(hx-30,hy-44,60,9,'#8c2f38');
    if(i===2)s+=yol('M'+(hx-35)+' '+(hy-2)+'q0-42 35-42t35 42q-8-24-28-28-24 2-42 28z',sac);
    if(i===3)s+=yol('M'+(hx-34)+' '+(hy+2)+'q4 42 34 46 30-4 34-46-10 20-20 18h-28q-12 0-20-18z',sac)+yol('M'+(hx-38)+' '+(hy-20)+'q38-18 76 0l4-22q-42-22-84 0z','#1f3a5c')+kutu(hx-38,hy-26,76,9,'#e0b64a',4);
    if(i===4)s+=yol('M'+(hx-34)+' '+(hy+6)+'q2 48 34 56 32-8 34-56-12 20-22 16h-24q-14 4-22-16z',sac)+yol('M'+(hx-35)+' '+hy+'q-6-14 0-26M'+(hx+35)+' '+hy+'q6-14 0-26',0,8,sac);
    [-1,1].forEach(function(t){var ex=hx+t*14+dx*4,ey=hy-3+dy*3;s+=oval(ex,ey,10,7.5,'#fffdf6',' stroke="#7a4a30" stroke-width="1.5"')+top(ex+dx*5.6,ey+dy*3.6,4.6,'#2a1a12')+top(ex+dx*5.6-1.4,ey+dy*3.6-1.6,1.4,'#fff')+yol('M'+(ex-10)+' '+(ey-13)+'q10-6 20 0',0,3,i===4?'#cfc8bd':i===0?'#8c8682':'#3a2418');if(i===4)s+=top(ex,ey,13,'none',' stroke="#c9a24a" stroke-width="2.5"');});
    s+=yol('M'+(hx+dx*7)+' '+(hy+1)+'q'+(dx*7||4)+' 10 '+(dx*3||1)+' 14',0,3,'#a8694a')+(i===1?yol('M'+(hx-20+dx*5)+' '+(hy+24)+'q12-12 20-4 8-8 20 4-10 2-20-1-10 3-20 1z',sac):yol('M'+(hx-9+dx*5)+' '+(hy+26)+'q9 5 18 0',0,3.4,i===3||i===4?'#7a3a2c':'#b4574e'));
    return s+yol('M0 0h160L0 90z','rgba(255,255,255,.07)')+altin(48,206,64,40,5)+sim(AM[p],80,226,30,'#3a2208');
  }
  function kadran(d,x,y,r){var p=dis[d];return top(x+r*.05,y+r*.09,r*1.08,'rgba(0,0,0,.35)')+top(x,y,r*1.05,'#5d4210')+top(x,y,r,'url(#o16alt)')+top(x,y,r*.84,'#2c4a42',' stroke="#5d4210" stroke-width="'+r*.04+'"')+[0,1,2,3].map(function(i){return grup('rotate('+i*90+' '+x+' '+y+')',top(x,y-r*.92,r*.05,'#5d4210'));}).join('')+
    grup('rotate('+don_[d]*90+' '+x+' '+y+')',yol('M'+x+' '+(y-r*.78)+'l'+r*.2+' '+r*.3+'h-'+r*.4+'z','#ffe08a')+oval(x,y,r*.36,r*.36,'#ffe08a')+top(x,y,r*.28,'#fffdf2')+top(x,y-r*.12,r*.15,'#2a1a12'))+sim(AM[p],x,y+r*1.5,r*.72,'#5d4210');}
  function esyaCiz(e){return [
    '<path d="M36 8h28l-4 16q26 12 26 40 0 24-22 32H36Q14 88 14 64q0-28 26-40z" fill="#2f6fa8"/><path d="M18 56q32 14 64 0" stroke="#f4e3b0" stroke-width="5" fill="none"/><path d="M34 66l16 14 16-14" stroke="#f4e3b0" stroke-width="4" fill="none"/><path d="M28 44q4-12 14-16" stroke="#cfe8ff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M34 8h32" stroke="#f0c65a" stroke-width="6" stroke-linecap="round"/>',
    '<path d="M50 8v10" stroke="#8a6414" stroke-width="7"/><circle cx="50" cy="8" r="7" fill="none" stroke="#e0b64a" stroke-width="4"/><path d="M50 16c24 0 26 28 30 52l8 12H12l8-12c4-24 6-52 30-52z" fill="#d9a72c"/><path d="M34 30q-6 20-8 38" stroke="#fff0b8" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M20 68h60" stroke="#8a6414" stroke-width="4"/><circle cx="50" cy="88" r="8" fill="#8a6414"/>',
    '<path d="M22 6h56v10H22zM22 84h56v10H22z" fill="#8a4f24"/><path d="M28 16v68M72 16v68" stroke="#6a3a18" stroke-width="5"/><path d="M34 18h32q2 20-12 32 14 12 12 32H34q-2-20 12-32-14-12-12-32z" fill="#dff1f7" opacity=".7"/><path d="M39 32h22q-4 10-11 16-7-6-11-16zM36 82q2-14 14-18 12 4 14 18z" fill="#e8b04a"/><path d="M50 48v18" stroke="#e8b04a" stroke-width="2"/>',
    '<path d="M24 94h52l-10-10H34zM46 40h8v46h-8z" fill="#b9c3cc"/><path d="M18 34v8q0 18 32 18t32-18v-8" fill="none" stroke="#b9c3cc" stroke-width="7"/><path d="M12 16h12v20H12zM44 12h12v28H44zM76 16h12v20H76z" fill="#fbf3dc"/><path d="M18 0q7 9 0 14-7-5 0-14zM50-4q7 9 0 14-7-5 0-14zM82 0q7 9 0 14-7-5 0-14z" fill="#ffb41f"/><path d="M48 44v38" stroke="#fff" stroke-width="2"/>',
    '<path d="M34 22a16 16 0 0 1 32 0" fill="none" stroke="#55626c" stroke-width="5"/><path d="M26 34l10-14h28l10 14z" fill="#3c4851"/><path d="M28 34h44v46H28z" fill="#ffd98a"/><path d="M50 44q14 16 0 30-14-14 0-30z" fill="#ff9a2e"/><path d="M28 34h44v46H28zM50 34v8M22 80h56v12H22z" fill="none" stroke="#3c4851" stroke-width="6"/><path d="M22 80h56v12H22z" fill="#3c4851"/>'][es[e]];}
  function tus_(x,y,w,h,i,bas){return kutu(x+2,y,w-4,h,bas?'#e9dcbc':'url(#o16fil)',8)+kutu(x+6,y+h-(bas?10:18),w-12,bas?6:12,'#c9b88e',5)+sim(TS[i],x+w/2,y+h*.75,w*.42,'#4a2c14');}

  return{gizli:{yn:YN,dis:dis,don:don_,ezgi:ezgi,ts:TS,kose:kose,kartDon:kartDon,yr:yr,raf:raf,not:not,k:k,P:P},ad:'Eski Köşk',giris:'Şömine yanıyor ama köşkte kimse yok.',
  ciz:function(){
    var fx=620-(P-1)*68,s='<defs>'+dg('o16duv',[[0,'#17332e'],[.55,'#2f5a4e'],[1,'#1b3a33']])+dg('o16ah',[[0,'#6a3f22'],[.5,'#4b2a14'],[1,'#2f190b']])+dg('o16ahy',[[0,'#3a1f0f'],[.2,'#7a4826'],[.5,'#5c3419'],[.8,'#6d3f20'],[1,'#2c1609']],'x2="1" y2="0"')+dg('o16ze',[[0,'#4a2b16'],[1,'#8a5a32']])+
      dg('o16alt',[[0,'#fbe6a2'],[.3,'#d9a93c'],[.55,'#8f6414'],[.8,'#e2b64c'],[1,'#7a5410']],'x2="1" y2="1"')+dg('o16mer',[[0,'#efe8da'],[.5,'#cdc2ae'],[1,'#9a8d78']])+dg('o16merx',[[0,'#8f836f'],[.3,'#efe8da'],[.7,'#d4c9b4'],[1,'#857963']],'x2="1" y2="0"')+dg('o16gok',[[0,'#0b1838'],[.6,'#25477c'],[1,'#5b83b0']])+dg('o16per',[[0,'#4d0f1c'],[.18,'#a02a3c'],[.34,'#5c1220'],[.52,'#b0344a'],[.7,'#64141f'],[.86,'#99283a'],[1,'#420c17']],'x2="1" y2="0"')+
      dg('o16pi',[[0,'#5b2a1c'],[.12,'#2a120c'],[1,'#160907']])+dg('o16fil',[[0,'#fffdf4'],[.8,'#f3ead2'],[1,'#d8c9a2']])+dg('o16huz',[[0,'#bcd8ff',.2],[.8,'#bcd8ff',0]])+dg('o16kar',[[0,'#c99a58'],[.5,'#b08040'],[1,'#94682e']],'x2="1" y2="1"')+dg('o16gum',[[0,'#f4f8fb'],[.4,'#a9b5bf'],[.7,'#66737e'],[1,'#c3ced6']],'x2="1" y2="1"')+dg('o16duman',[[0,'#0c0807'],[1,'#1d100a']])+dg('o16alv',[[0,'#ffdf6a',.2],[.35,'#ffb52e'],[.75,'#ff7a1c'],[1,'#d6420f']])+
      ra('o16pz',[[0,'#8a6a42'],[1,'#33210f']],'cx=".5" cy=".4" r=".75"')+ra('o16ates',[[0,'#ffb45a',.6],[.45,'#ff8a2e',.24],[1,'#ff7a1c',0]])+ra('o16mum',[[0,'#ffe9a8',.75],[1,'#ffc45a',0]])+ra('o16ay',[[0,'#fffbe6'],[.32,'#fff3c4'],[.34,'#dfeaff',.5],[1,'#dfeaff',0]])+
      '<pattern id="o16des" width="92" height="124" patternUnits="userSpaceOnUse"><path d="M46 8q22 22 0 46-22-24 0-46zM46 54q-30-6-34 22 22 6 34-14 12 20 34 14-4-28-34-22zM46 66v34M0 100q10-16 20 0M92 100q-10-16-20 0" fill="none" stroke="#d8c07a" stroke-width="2.4" opacity=".26"/><path d="M46 18q10 14 0 28-10-14 0-28z" fill="#d8c07a" opacity=".2"/></pattern></defs>';
    // duvar, tavan pervazı, lambri, parke
    s+=kutu(0,0,W,650,'url(#o16duv)')+kutu(0,0,W,650,'url(#o16des)')+kutu(0,0,W,30,'#2c170a')+kutu(0,30,W,14,'url(#o16alt)')+kutu(0,44,W,10,'#4a2a14')+kutu(0,54,W,20,'#000',0,' opacity=".22"');
    s+=kutu(0,492,W,158,'url(#o16ah)')+kutu(0,484,W,12,'#8a5830')+kutu(0,496,W,5,'#24110a')+O.dizi(12,function(i){return kutu(12+i*118,516,98,108,'#3a2010',3)+kutu(18+i*118,522,86,96,'url(#o16ah)',2)+yol('M'+(19+i*118)+' 617v-94h84',0,2,'rgba(255,214,160,.28)');}).join('')+kutu(0,632,W,18,'#24110a');
    s+=kutu(0,650,W,210,'url(#o16ze)')+[672,700,736,782,840].map(function(y){return kutu(0,y,W,2.5,'#2a1509',0,' opacity=".55"');}).join('')+O.dizi(21,function(i){return yol('M'+(i*140-700)+' 860L'+(250+i*45)+' 650',0,2.2,'rgba(30,14,6,.55)');}).join('')+kutu(0,650,W,26,'#000',0,' opacity=".25"');
    // halı
    s+=yol('M250 862L390 728H870L1030 862z','#6a1b26')+yol('M280 852L408 736H852L998 852z','none',4,'#d9b45a')+yol('M330 850L436 748H824L946 850z','#7d2430')+oval(630,800,150,34,'#d9b45a',' opacity=".55"')+oval(630,800,128,27,'#24474a')+oval(630,800,84,16,'#d9b45a',' opacity=".7"')+O.dizi(15,function(i){return yol('M'+(420+i*30)+' 742l8 5-8 5-8-5z','#d9b45a');}).join('');
    // pencere
    s+='<clipPath id="o16pk"><path d="M78 470V212a86 86 0 0 1 172 0V470z"/></clipPath>'+yol('M62 484V212a102 102 0 0 1 204 0V484z','#2c170a')+'<g clip-path="url(#o16pk)">'+kutu(70,100,190,380,'url(#o16gok)')+O.dizi(22,function(i){return top(84+i*53%166,124+i*37%190,1+i%3*.6,'#fff',' opacity=".75"');}).join('')+top(196,204,92,'url(#o16ay)')+oval(150,250,70,9,'#0f2146',' opacity=".6"')+oval(214,268,60,7,'#0f2146',' opacity=".5"')+yol('M70 480v-60q40-34 90-18t100-22v100z','#0c1c30')+yol('M108 470q8-90-10-170M100 360q-24-20-30-54M104 330q22-14 30-46M106 396q30-20 44-60',0,7,'#081322')+'</g>'+yol('M164 126v346M78 230h172M78 350h172',0,7,'#3b2010')+yol('M78 470V212a86 86 0 0 1 172 0V470z',0,7,'#6d4122')+kutu(50,472,228,18,'#7a4a26',4);
    s+=yol('M24 88H128Q120 260 62 340q26 80 14 300H18z','url(#o16per)')+yol('M304 88H204q6 172 62 252-22 80-10 300h52z','url(#o16per)')+yol('M58 330q14 14 26 16M270 330q-14 14-26 16',0,9,'url(#o16alt)')+kutu(4,76,322,14,'url(#o16alt)',7)+top(6,83,13,'#d9a93c')+top(324,83,13,'#d9a93c');
    s+=sus(yol('M96 490H238L420 850H210z','url(#o16huz)'));
    // yuvarlak masa ve not
    s+=oval(165,776,104,15,'#000',' opacity=".4"')+yol('M156 640h20l6 96 40 30H108l40-30z','url(#o16ahy)')+oval(165,642,112,25,'#2c1609')+oval(165,634,112,25,'#8a5630')+oval(165,632,98,19,'#6d3f20')+top(224,520,70,'url(#o16mum)')+
      yer('not',kutu(70,560,150,100,'transparent')+grup('translate(140 628) skewX(-24) rotate(-4)',kutu(-52,-13,104,28,'#f3e6c4',2)+O.dizi(3,function(i){return kutu(-42,-8+i*7,80-i*18,2.6,'#8a6a42');}).join(''))+yol('M190 606q26-56 44-60-6 30-36 64z','#e9eef4',2,'#8fa0b0'))+kutu(214,590,20,40,'#f6ecd2',3)+sinif('kc-titre',yol('M224 590q-11-15 0-34 11 19 0 34z','#ffcf5a'))+oval(224,632,22,6,'#c9962c');
    // avize
    s+=yol('M1062 0v84',0,5,'#8f6414')+top(1062,150,120,'url(#o16mum)')+yol('M982 140q6 40 80 40t80-40M1012 128q8 34 50 34t50-34',0,7,'url(#o16alt)')+yol('M1062 80q18 40 0 104-18-64 0-104z','url(#o16alt)')+top(1062,192,8,'#fbe6a2')+[982,1012,1112,1142].map(function(x,i){var y=i%3?128:140;return kutu(x-5,y-28,10,28,'#f6ecd2',2)+yol('M'+x+' '+(y-28)+'q-7-10 0-22 7 12 0 22z','#ffcf5a');}).join('');
    // portreler
    s+=yer('portre',sirali(P).map(function(p){var x=fx+p*136,b=p%2?.56:.64;return kutu(x-52,94,112,266,'transparent')+yol('M'+(x-20)+' '+(p%2?122:98)+'L'+x+' 74l20 '+(p%2?48:24),0,2.5,'#caa24a')+kutu(x-80*b-4,(p%2?122:98)+6,160*b+22,226*b+8,'#000',4,' opacity=".35"')+tasi(x-80*b,p%2?132:108,b,portre(p,YN[p]));}).join(''));
    // şömine
    s+=oval(620,722,260,14,'#000',' opacity=".45"')+kutu(392,700,456,24,'url(#o16mer)',3)+kutu(420,486,80,214,'url(#o16merx)')+kutu(740,486,80,214,'url(#o16merx)')+[434,754].map(function(x){return kutu(x,506,52,176,'none',4,' stroke="#a89a82" stroke-width="4"')+yol('M'+(x+26)+' 530q18 24 0 50-18-26 0-50zM'+(x+26)+' 584v66','none',4,'#a89a82');}).join('')+
      yol('M500 700V486h240v214z','url(#o16mer)')+yol('M514 700V560q0-54 106-54t106 54v140z','url(#o16duman)')+O.dizi(5,function(i){return kutu(520,556+i*28,200,3,'#38201a',0,' opacity=".8"');}).join('')+top(620,672,120,'url(#o16ates)')+
      yol('M548 690h146M560 676l120 12M684 672l-124 16',0,17,'#3b1d0e')+yol('M556 688h40M640 690h40',0,5,'#ff7a1c')+sinif('kc-titre',yol('M556 688q-14-40 12-70 4 24 18 30-6-50 32-92 0 44 26 62 4-14 2-30 40 44 22 100z','url(#o16alv)'))+yol('M592 688q-8-26 12-44 4 12 12 14 0-28 14-40 2 24 14 34 10 16-2 36z','#fff0a0')+yol('M528 702v-26M560 702v-30M680 702v-30M712 702v-26M520 686h200',0,5,'#0e0a08')+
      yer('somine',kutu(406,414,428,76,'url(#o16mer)',3)+kutu(406,482,428,6,'#8f836f')+kutu(384,384,472,30,'url(#o16mer)',5)+kutu(384,408,472,6,'#8f836f')+sirali(P).map(function(d){return kadran(d,620+(d-(P-1)/2)*78,440,22);}).join('')+(cekmece?kutu(596,392,48,18,'#1c120a',2)+kutu(590,404,60,12,'url(#o16alt)',2):''));
    s+=[404,836].map(function(x){return kutu(x-6,342,12,40,'#f6ecd2',2)+yol('M'+x+' 342q-8-11 0-25 8 14 0 25z','#ffcf5a')+yol('M'+(x-14)+' 384h28l-8-8h-12z','url(#o16alt)');}).join('')+sus(top(620,560,300,'url(#o16ates)'));
    // piyano
    s+=oval(1015,718,160,13,'#000',' opacity=".5"')+kutu(886,424,262,290,'url(#o16pi)',5)+kutu(874,412,286,18,'#6a3222',5)+kutu(874,412,286,5,'#b0714c',3)+kutu(904,444,226,100,'#24100a',4)+kutu(906,446,222,96,'none',4,' stroke="#6a3222" stroke-width="3"')+
      yer('defter',kutu(955,430,124,114,'transparent')+yol('M962 538V462q28-10 54 2 26-12 54-2v76q-28-10-54 2-26-12-54-2z','#f4ead0')+yol('M1016 464v76',0,3,'#b8a67c')+O.dizi(8,function(i){return sim(TS[defter[i]],976+i%2*24+(i>3?50:0),482+M.floor(i%4/2)*28,15,'#5d3c24');}).join('')+(kartVar?kutu(1022,470,42,56,'#b98a4a',2,' stroke="#5d3c14" stroke-width="3"'):''))+
      yer('piyano',kutu(870,544,294,62,'#34160d',5)+kutu(880,552,274,40,'#160907')+O.dizi(16,function(i){return kutu(884+i*16.6,554,15.6,36,i%8===7?'#efe5cc':'url(#o16fil)',2);}).join('')+O.dizi(15,function(i){return i%7===2||i%7===6?'':kutu(895+i*16.6,554,9,21,'#120a08',2);}).join('')+kutu(870,592,294,12,'#6a3222',4)+kutu(886,606,18,104,'#24100a',3)+kutu(1130,606,18,104,'#24100a',3)+kutu(914,618,206,84,'#24100a',4)+(ezgiOldu?kutu(930,630,174,60,'#0c0504',4)+kutu(930,682,174,10,'#6a3222'):kutu(930,630,174,60,'none',4,' stroke="#5a2a1c" stroke-width="3"')))+
      yol('M1002 700v12h10v-12M1022 700v12h10v-12',0,5,'#caa24a')+oval(912,404,22,6,'#caa24a')+kutu(904,366,16,36,'#f6ecd2',2)+yol('M912 366q-8-11 0-25 8 14 0 25z','#ffcf5a')+top(912,352,60,'url(#o16mum)',' pointer-events="none"');
    s+=oval(1010,800,84,11,'#000',' opacity=".45"')+yol('M950 752l-12 50M1070 752l12 50M976 756v40M1044 756v40',0,9,'#2c1609')+yol('M930 740q80-26 160 0v14q-80 18-160 0z','#5c1220')+yol('M936 738q74-22 148 0-74 14-148 0z','#a02a3c');
    // gizli geçit ve raf
    if(rafAcik){
      s+=yer('gecit',kutu(1172,112,206,606,'#120b08')+yol('M1186 716V250q86-110 172 0v466z','#0a1018')+O.dizi(7,function(i){return kutu(1190+i*9,684-i*40,164-i*18,42,['#7d7468','#6a6258'][i%2]);}).join('')+O.dizi(7,function(i){return kutu(1190+i*9,684-i*40,164-i*18,7,'#c2b59c');}).join('')+top(1272,330,150,'url(#o16mum)')+top(1272,330,96,'url(#o16mum)')+tasi(1246,290,.52,'<path d="M34 22a16 16 0 0 1 32 0" fill="none" stroke="#b8c2c9" stroke-width="5"/><path d="M28 34h44v46H28z" fill="#ffd98a" stroke="#3c4851" stroke-width="6"/><path d="M50 44q14 16 0 30-14-14 0-30z" fill="#ff9a2e"/>')+
        O.dizi(6,function(i){return yol('M'+(1200+i*29)+' '+(236-M.sin((i+.5)/6*3.14)*44)+'V714',0,8,'#2b2f35')+yol('M'+(1198+i*29)+' '+(240-M.sin((i+.5)/6*3.14)*44)+'V712',0,2,'#7f8a94');}).join('')+yol('M1190 330h164M1190 600h164',0,9,'#2b2f35')+yol('M1250 450v-18a22 22 0 0 1 44 0v18',0,9,'#8793a0')+kutu(1234,446,76,80,'url(#o16gum)',10)+kutu(1239,451,66,70,'none',8,' stroke="#5a6670" stroke-width="2"')+top(1272,478,10,'#1a0f06')+yol('M1272 480l-7 28h14z','#1a0f06'))+yol('M1378 108l22-22v660l-22-26z','url(#o16ahy)');
    }else s+=yer('raf',oval(1276,722,112,12,'#000',' opacity=".5"')+kutu(1172,112,208,606,'url(#o16ahy)',4)+yol('M1160 112h232l-14-18h-204z','#7a4826')+kutu(1186,126,180,132,'#1c0e06')+kutu(1186,272,180,136,'#1c0e06')+kutu(1186,422,180,132,'#1c0e06')+kutu(1186,568,180,136,'#1c0e06')+[258,408,554,704].map(function(y){return kutu(1180,y,192,14,'#8a5630',2)+kutu(1180,y,192,3,'#c48a58');}).join('')+
      [258,554,704].map(function(y,j){var x=1190,t='',i=0;while(x<1346){var g=15+(i*7+j*5)%12,h=74+(i*17+j*9)%38;t+=kutu(x,y-h,g,h,['#7a2f2c','#2f4f6a','#5d6a34','#7a5a24','#4a3560','#285a50'][(i*5+j)%6],2)+kutu(x+3,y-h+12,g-6,3.5,'#e2c06a')+kutu(x+3,y-20,g-6,3.5,'#e2c06a');x+=g+1.6;i++;}return t;}).join('')+
      raf.map(function(e,i){return tasi(1187+i*(178/k)+(178/k-(k>4?38:46))/2,k>4?369:360,k>4?.4:.5,esyaCiz(e));}).join('')+kutu(1160,326,14,60,'url(#o16alt)',5)+top(1167,322,13,'#e2b64c')+top(1163,318,4,'#fff6d0'));
    return sahne(s);
  },
  is:{
    portre:function(){tuval(K,'Portreler',960,330,function(){return kutu(0,0,960,330,'url(#o16duv)',10)+kutu(0,0,960,330,'url(#o16des)',10)+sirali(P).map(function(p){return tasi(480+(p-(P-1)/2)*188-(P>4?70:77),P>4?40:34,P>4?.88:.96,portre(p,YN[p]));}).join('');});},
    not:function(){var h=130+not.length*52;tuval(K,'Kâhyanın notu',760,h,function(){return yol('M10 14Q380-4 748 12l6 '+(h-28)+'Q380 '+(h+2)+' 6 '+(h-10)+'z','#f1e2bc',3,'#b89a5e')+yol('M20 '+(h-60)+'q40 30 90 48M740 30q-30 40-20 90','none',3,'rgba(140,100,40,.3)')+yazi(380,64,32,'Raftaki yerler, soldan sağa','#6a2a1c')+kutu(200,80,360,3,'#b89a5e')+not.map(function(q,i){return yazi(380,130+i*52,30,q.m,'#3a2410');}).join('');});},
    somine:function(){
      if(cekmece){K.de('Şöminenin küçük çekmecesi boş.');return;}
      var a=960/P,T=tuval(K,'Şöminenin üstü',960,320,function(){return kutu(0,0,960,320,'url(#o16mer)',10)+yol('M40 60q120 40 220 10t260 30 400-30M80 280q200-50 380-10t440-20','none',3,'rgba(120,104,82,.35)')+kutu(10,10,940,300,'none',8,' stroke="#8f836f" stroke-width="5"')+sirali(P).map(function(d){return kadran(d,a*(d+.5),128,76);}).join('');},function(t,x){
        if(t)return;var d=M.max(0,M.min(P-1,M.floor(x/a)));don_[d]=(don_[d]+1)%4;O.gurultu(.07,900,.5);T.yz();
        if(don_.every(function(v,i){return v===YN[dis[i]];}))K.oldu(T.r,function(){cekmece=true;K.ver('o16kart');K.ciz();});});
    },
    defter:function(){
      if(K.kullan('o16kart')){kartVar=true;otur=false;K.ciz();}
      var c=G>4?80:92,b=G*c,gx=68,gy=(496-b)/2,kx=kartX||(G>4?510:540),ky=kartY||gy,bx=0,by=0,ox,oy,tut=false;
      function kosesi(q,x,y){return [[x-20,y-20],[x+b+20,y-20],[x+b+20,y+b+20],[x-20,y+b+20]][q];}
      var T=tuval(K,'Defter',kartVar?960:560,496,function(){
        var g=kosesi(kose,gx,gy),s=kutu(kartVar?6:12,4,b+118,488,'#4a2412',10)+kutu(kartVar?14:20,8,b+102,480,'#f4ead0',6)+yol('M'+(gx-44)+' 8v480','none',3,'#d6c49a')+O.dizi(G+1,function(i){return kutu(gx,gy+i*c-1,b,2,'#c9b48a')+kutu(gx+i*c-1,gy,2,b,'#c9b48a');}).join('')+defter.map(function(d,i){return sim(TS[d],gx+(i%G+.5)*c,gy+(M.floor(i/G)+.5)*c,c*.52,'#5d3c24');}).join('')+sim('gul',g[0],g[1],36,'#a02a3c');
        if(kartVar){var x=kx,y=ky,kk=kosesi(kartDon,x,y),d='M'+x+' '+y+'h'+b+'v'+b+'h-'+b+'z',no='';delik.forEach(function(h,i){var q=hucre(h,kartDon),X=x+q%G*c,Y=y+M.floor(q/G)*c;d+='M'+(X+9)+' '+(Y+9)+'v'+(c-18)+'h'+(c-18)+'v-'+(c-18)+'z';no+=yazi(X+c-16,Y+c-1,0,'','#000')+top(X+13,Y+13,15,'#3a2208')+yazi(X+13,Y+20,20,i+1,'#ffe08a');});
          s+='<path d="'+d+'" transform="translate(6 8)" fill-rule="evenodd" fill="#000" opacity=".28"/>'+top(kk[0],kk[1],25,'#5d3c14')+'<path d="'+d+'" fill-rule="evenodd" fill="url(#o16kar)" stroke="#5d3c14" stroke-width="3"/>'+kutu(x+5,y+5,b-10,b-10,'none',3,' stroke="#6d471a" stroke-width="2" stroke-dasharray="9 6" opacity=".55"')+yol('M'+(x+4)+' '+(y+b-4)+'V'+(y+4)+'h'+(b-8),0,2.5,'#e8c88a')+top(kk[0],kk[1],22,'#d9ab66')+sim('gul',kk[0],kk[1],36,'#a02a3c')+no;}
        return s;
      },function(t,x,y){
        if(!kartVar)return;if(t===0){tut=x>kx-40&&x<kx+b+40&&y>ky-40&&y<ky+b+40;bx=x;by=y;ox=kx;oy=ky;return;}if(!tut)return;
        kx=M.max(46,M.min(914-b,ox+x-bx));ky=M.max(2,M.min(494-b,oy+y-by));
        if(t===2){if(M.abs(x-bx)+M.abs(y-by)<14){kx=ox;ky=oy;kartDon=(kartDon+1)%4;O.gurultu(.09,1500,.4);}else if(M.abs(kx-gx)+M.abs(ky-gy)<90){kx=gx;ky=gy;O.gurultu(.06,700,.5);}kartX=kx;kartY=ky;}
        T.yz();
      });
    },
    piyano:function(){
      if(ezgiOldu){K.de('Piyanonun gizli gözü boş.');return;}
      var bas=-1,ton=0,T=tuval(K,'Piyano',960,430,function(){
        return kutu(0,0,960,430,'url(#o16pi)',10)+kutu(20,14,920,64,'#24100a',6)+O.dizi(ezgi.length,function(i){return top(480+(i-(ezgi.length-1)/2)*54,46,15,'#120a08')+top(480+(i-(ezgi.length-1)/2)*54,46,11,i<ton?'#ffcf5a':'#4a2a1c');}).join('')+kutu(22,86,916,8,'#7d2430')+O.dizi(8,function(i){return tus_(28+i*113,94,113,316,i,bas===i);}).join('')+[0,1,3,4,5].map(function(i){return kutu(28+(i+1)*113-32,94,64,164,'#0c0606',6)+kutu(28+(i+1)*113-24,98,48,144,'#2f201c',5);}).join('');
      },function(t,x){
        if(t===2){bas=-1;T.yz();}if(t)return;var i=M.floor((x-28)/113);if(i<0||i>7)return;bas=i;O.nota(TN[i],.45);dene(i,T.r);T.yz();});
      var dene=K.sirayla(T.r,ezgi,function(){ezgiOldu=true;K.ver('o16anahtar');K.ciz();},function(i,ok){ton=ok?ton+1:0;});
    },
    raf:function(){
      var a=780/k,s=-1,sx=0,sy=0,kol=0,T=tuval(K,'Raf',960,360,function(){
        return kutu(0,0,960,360,'url(#o16ahy)',10)+kutu(24,24,790,270,'#1c0e06',4)+kutu(24,24,790,40,'#000',4,' opacity=".4"')+kutu(14,290,810,26,'#8a5630',3)+kutu(14,290,810,5,'#c48a58',2)+sirali(k).map(function(i){return oval(29+a*(i+.5),286,a*.36,7,'#000',' opacity=".5"');}).join('')+
          raf.map(function(e,i){return i===s?'':tasi(29+a*(i+.5)-76,134,1.52,esyaCiz(e));}).join('')+kutu(850,40,80,280,'#2c1609',8)+kutu(882,70,16,220,'#120a05',8)+kutu(876,90+kol*110,28,60,'url(#o16alt)',8)+top(890,96+kol*110,32,'url(#o16alt)')+top(880,86+kol*110,8,'#fff6d0')+(s>=0?tasi(sx-80,sy-84,1.6,esyaCiz(raf[s])):'');
      },function(t,x,y){
        if(t===0){if(x>836){kol=1;O.gurultu(.12,400,.6);T.yz();if(raf.every(function(e,i){return yr[e]===i;}))K.oldu(T.r,function(){rafAcik=true;O.gurultu(.6,200,.7);K.de('Raf kapı gibi açıldı.');K.ciz();});else{K.hata(T.r);K.a.sure(function(){kol=0;if(K.acikMi(T.r))T.yz();},350);}return;}
          s=M.max(0,M.min(k-1,M.floor((x-29)/a)));}
        if(s<0)return;sx=x;sy=y;
        if(t===2){var h=M.max(0,M.min(k-1,M.floor((x-29)/a))),e=raf[s];raf[s]=raf[h];raf[h]=e;s=-1;O.gurultu(.05,800,.5);}T.yz();
      });
    },
    gecit:function(){if(K.kullan('o16anahtar'))K.gecti();else K.de('Parmaklığın gümüş renkli bir kilidi var.');}
  }};
});

/* ---- 17. Radyo Stüdyosu ---- */
O.kacisOda(17,function(K){
  var z=K.z,yol=K.yol,kutu=K.kutu,top=K.top,yazi=K.yazi,yer=K.yer,tasi=K.tasi,W=K.W,H=K.H;
  // Kablolar: camın ardında çalgıdan duvardaki numaralı prize iner
  var N=z?5:4,CA=K.kar(sirali(5),N),priz=K.kar(sirali(N),N),ara=O.dizi(z>1?2:1,function(){return K.kar(sirali(N),N);}),ust=K.kar(sirali(N),N),bagli={},panel=false;
  // Mikser: her gösterge birkaç kanalın toplamını gösterir, ibreler yeşile gelecek
  var C=z?4:3,kume,hedef,ayar,gizliAyar,denge=false,KAN=K.kar(sirali(5),C);
  function det(A){A=A.map(function(r){return r.slice();});var n=A.length,d=1;for(var i=0;i<n;i++){var p=i;while(p<n&&M.abs(A[p][i])<1e-9)p++;if(p===n)return 0;var t=A[i];A[i]=A[p];A[p]=t;d*=A[i][i];for(var j=i+1;j<n;j++){var f=A[j][i]/A[i][i];for(var k=i;k<n;k++)A[j][k]-=f*A[i][k];}}return d;}
  do{kume=O.dizi(C,function(i){return K.kar(sirali(C),z>1&&i<2?3:2).sort();});}while(!det(kume.map(function(s){return sirali(C).map(function(c){return s.indexOf(c)>=0?1:0;});})));
  function toplam(a,s){return s.reduce(function(t,c){return t+a[c];},0);}
  do{gizliAyar=O.dizi(C,function(){return 1+O.rast(5);});hedef=kume.map(function(s){return toplam(gizliAyar,s);});ayar=O.dizi(C,function(){return O.rast(7);});}while(kume.filter(function(s,i){return toplam(ayar,s)===hedef[i];}).length>0);
  // Plaklar: istek mesajı tek plağı anlatır
  var KS=['ucgen','daire','kare','yildiz','altigen'],KA=['üçgen','daire','kare','yıldız','altıgen'],R=6+z*2,plak,istek,mesaj,elde=-1,pikapta=false;
  do{plak=K.kar(sirali(60),R).map(function(v,i){return{s:v%5,n:1+M.floor(v/5)%3,d:M.floor(v/15)%2,c:M.floor(v/30),r:i};});istek=O.rast(R);mesaj=istekYaz();}while(mesaj.length<2+M.min(z,1)||mesaj.length>5);
  function istekYaz(){
    var h=plak[istek],SA=['Bir','İki','Üç'],A=[];function e(m,t){A.push({m:m,t:t});}
    KA.forEach(function(a,i){if(i===h.s){if(!z)e('Kapağında '+a+' var.',function(p){return p.s===i;});}else if(z)e('Kapağında '+a+' yok.',function(p){return p.s!==i;});});
    [1,2,3].forEach(function(n){if(n===h.n){if(z<2)e(SA[n-1]+' şeridi var.',function(p){return p.n===n;});}else e(SA[n-1]+' şeritli değil.',function(p){return p.n!==n;});});
    e('Şeritleri '+(h.d?'dikey.':'yatay.'),function(p){return p.d===h.d;});e(h.c?'Kapağında beyaz çerçeve var.':'Kapağında çerçeve yok.',function(p){return p.c===h.c;});
    var L=plak,S=[];O.karistir(A).forEach(function(q){var y=L.filter(q.t);if(y.length<L.length){L=y;S.push(q);}});
    for(var i=S.length-1;i>=0;i--){var d=S.slice(0,i).concat(S.slice(i+1));if(plak.filter(function(p){return d.every(function(q){return q.t(p);});}).length===1)S=d;}return S;
  }
  // Pikap: plaktaki simge dışarıdaki rakama denk gelir, afiş bir eşi gösterir
  var PS=K.kar(['nota','simsek','kalp','yildiz','dalga','ucgen','kare','daire'],8),RK=K.kar([1,2,3,4,5,6,7,8,9],8),of=O.rast(8),afis=O.rast(8),dizi=K.kar(sirali(8).filter(function(i){return i!==afis;}),3+M.min(z,1)),kod=dizi.map(function(i){return RK[(i+of)%8];}),aci=((of+1+O.rast(7))%8)*45;
  K.esya('o17plak','Plak','<circle cx="50" cy="50" r="45" fill="#14161c"/><circle cx="50" cy="50" r="38" fill="none" stroke="#3a3f4c" stroke-width="3"/><circle cx="50" cy="50" r="30" fill="none" stroke="#3a3f4c" stroke-width="3"/><circle cx="50" cy="50" r="18" fill="#ef7e2b"/><circle cx="50" cy="50" r="4" fill="#14161c"/><path d="M22 34q8-14 22-18M78 66q-8 14-22 18" stroke="#8f98ac" stroke-width="4" fill="none" stroke-linecap="round"/>');

  /* çizimler */
  function calgi(c){return [
    '<path d="M44 58h12v34H44zM26 90h48v8H26z" fill="#5a6472"/><rect x="30" y="4" width="40" height="58" rx="20" fill="#c9d2dc"/><path d="M32 18h36M32 28h36M32 38h36M42 6v52M50 4v56M58 6v52" stroke="#6b7684" stroke-width="2.4"/><path d="M24 36v8q0 26 26 26t26-26v-8" fill="none" stroke="#e0b64a" stroke-width="5"/><path d="M36 16q3-8 10-10" stroke="#fff" stroke-width="4" fill="none"/>',
    '<path d="M52 2l12 4-10 46-12-3z" fill="#4a2a16"/><path d="M50 0l18 5-2 10-18-5z" fill="#2a170b"/><path d="M34 46q14-6 20 6 22 4 18 24 0 22-28 22T18 78q-2-14 10-18 2-10 6-14z" fill="#d1622a"/><path d="M34 46q14-6 20 6 22 4 18 24 0 22-28 22T18 78q-2-14 10-18 2-10 6-14z" fill="none" stroke="#6b2a10" stroke-width="4"/><circle cx="44" cy="70" r="9" fill="#2a120a"/><path d="M34 86h22M58 8L44 86" stroke="#f0dcb0" stroke-width="2.6"/><path d="M26 66q0-6 8-8" stroke="#ffb98a" stroke-width="4" fill="none"/>',
    '<path d="M18 44v36q0 14 32 14t32-14V44z" fill="#b9323e"/><path d="M18 44v36q0 14 32 14t32-14V44" fill="none" stroke="#e0b64a" stroke-width="4"/><ellipse cx="50" cy="44" rx="32" ry="12" fill="#f4efe2" stroke="#e0b64a" stroke-width="4"/><path d="M30 54v34M50 58v34M70 54v34" stroke="#e0b64a" stroke-width="3"/><path d="M10 8l38 32M90 10L54 38" stroke="#d9b07a" stroke-width="6" stroke-linecap="round"/><circle cx="49" cy="41" r="4" fill="#f6e4c2"/><circle cx="53" cy="39" r="4" fill="#f6e4c2"/>',
    '<path d="M18 66l-8 32M82 66l8 32M24 96l52-26M76 96L24 70" stroke="#6b7684" stroke-width="5"/><rect x="2" y="32" width="96" height="36" rx="5" fill="#2a3040"/><rect x="7" y="48" width="86" height="18" fill="#f6f1e4"/><path d="M19 48v18M31 48v18M43 48v18M55 48v18M67 48v18M79 48v18" stroke="#2a3040" stroke-width="2"/><path d="M19 48v10M31 48v10M55 48v10M67 48v10M79 48v10" stroke="#14171f" stroke-width="6"/><circle cx="14" cy="40" r="3" fill="#ff5c7a"/><circle cx="24" cy="40" r="3" fill="#ffc83a"/><path d="M60 40h30" stroke="#4be0d0" stroke-width="4"/>',
    '<path d="M4 34q0-4 6-4l52 12q18-2 34-22v60q-16-20-34-22L10 64q-6 0-6-4z" fill="#e0a92c"/><path d="M96 20v60" stroke="#8f6414" stroke-width="6" stroke-linecap="round"/><path d="M30 38v-16M40 40V24M50 42V26M26 62q0 22 16 22t16-22" stroke="#b98518" stroke-width="6" fill="none"/><path d="M12 38l48 10" stroke="#fff0b8" stroke-width="4"/>'][CA[c]===undefined?0:CA[c]];}
  function cal(c,x,y,b){return grup('translate('+(x-b/2)+' '+(y-b/2)+') scale('+b/100+')',calgi(c));}
  function kx(i){return 960/N*(i+.5);}
  function kabin(){ // 960x496
    var s=kutu(0,0,960,496,'url(#o17kab)')+kutu(0,0,960,170,'url(#o17sun2)')+top(480,60,420,'url(#o17sic)')+kutu(0,150,960,346,'url(#o17sah)')+kutu(0,150,960,9,'#e0a05a')+O.dizi(6,function(i){return kutu(0,196+i*44,960,2,'#1c1016',0,' opacity=".35"');}).join('')+kutu(0,418,960,78,'#241c2e')+kutu(0,418,960,4,'#6d5a86'),r=['#ff7a59','#ffc83a','#58d6c4','#b18cff','#ff8fc0'];
    CA.forEach(function(_,i){s+=oval(kx(i),160,62,9,'#000',' opacity=".4"');});
    CA.forEach(function(_,i){var l=[i].concat(ara.map(function(a){return a[i];}),[priz[i]]),n=l.length-1,h=(416-150)/n,d='M'+f1(kx(i))+' 150';for(var j=0;j<n;j++){var y0=150+j*h,x0=kx(l[j]),x1=kx(l[j+1]);d+='C'+f1(x0)+' '+f1(y0+h*.62)+' '+f1(x1)+' '+f1(y0+h*.38)+' '+f1(x1)+' '+f1(y0+h);}s+=yol(d,0,17,'#160e18')+yol(d,0,11,z?z>1?'#d8cfe6':i%2?'#ffc83a':'#58d6c4':r[i])+yol(d,0,3,'rgba(255,255,255,.5)');});
    CA.forEach(function(_,i){s+=cal(i,kx(i),104,112);});
    return s+O.dizi(N,function(i){return kutu(kx(i)-46,410,92,80,'#3a3048',10)+kutu(kx(i)-46,410,92,4,'#8f7bab',2)+top(kx(i),424,14,'#120c18')+yazi(kx(i),480,40,i+1,'#fff3d0');}).join('');
  }
  function kapak(p,b){var c=[['#e2473b','#7d1f2c'],['#2f86d6','#163a70'],['#f0a429','#96500f'],['#35a564','#145038'],['#8b5bd0','#3c2170'],['#ef6e9b','#86214e'],['#2bb3b0','#0f4f57'],['#5d6b80','#232c3c'],['#c4612c','#5c2410'],['#a3b23a','#49551a']][p.r],s=kutu(3,5,170,170,'#000',4,' opacity=".4"')+kutu(0,0,170,170,c[1],4)+yol('M0 0h170L0 170z',c[0])+top(85,64,46,'#fff6e0')+sim(KS[p.s],85,64,58,'#2a1a30');
    for(var i=0;i<p.n;i++)s+=p.d?kutu(85-p.n*13+i*26+5,120,16,38,'#fff6e0',2):kutu(30,140-p.n*8+i*16+2,110,9,'#fff6e0',2);
    return s+(p.c?kutu(7,7,156,156,'none',2,' stroke="#fff" stroke-width="6"'):'')+kutu(0,0,170,170,'none',4,' stroke="#000" stroke-opacity=".35" stroke-width="3"');}
  function disk(x,y,r,a,tek){ // tek: afişteki tek eş
    var s=top(x,y,r,'#262b38')+top(x,y,r*.985,'none',' stroke="#7d879c" stroke-width="'+r*.02+'"')+top(x,y,r*.8,'#0c0d12')+[.77,.72,.67,.46,.42].map(function(q){return top(x,y,r*q,'none',' stroke="#2c3140" stroke-width="'+r*.012+'"');}).join('')+yol('M'+x+' '+y+'L'+(x-r*.5)+' '+(y-r*.6)+'A'+r*.78+' '+r*.78+' 0 0 1 '+(x-r*.3)+' '+(y-r*.72)+'zM'+x+' '+y+'L'+(x+r*.5)+' '+(y+r*.6)+'A'+r*.78+' '+r*.78+' 0 0 1 '+(x+r*.3)+' '+(y+r*.72)+'z','rgba(190,205,240,.13)');
    RK.forEach(function(n,i){var b=i*M.PI/4,X=x+M.sin(b)*r*.89,Y=y-M.cos(b)*r*.89;if(tek===undefined||i===(tek+of)%8)s+=yazi(f1(X),f1(Y+r*.055),r*.16,n,'#ffe3a0');else s+=top(f1(X),f1(Y),r*.02,'#7d879c');});
    PS.forEach(function(p,i){var b=(i*45+a)*M.PI/180,X=x+M.sin(b)*r*.57,Y=y-M.cos(b)*r*.57;if(tek===undefined||i===tek)s+=top(f1(X),f1(Y),r*.15,'#efe6ff')+sim(p,X,Y,r*.2,'#3a1f5c');});
    return s+top(x,y,r*.3,'#ef7e2b')+top(x,y,r*.3,'none',' stroke="#8a3a10" stroke-width="'+r*.02+'"')+top(x,y,r*.03,'#0c0d12');
  }
  function gosterge(x,y,r,s,hd,v,on){ // ibreli gösterge
    var m=s.length*6,A=function(t){return (t/m*116-58)*M.PI/180;},p=function(t,q){return f1(x+M.sin(A(t))*q)+' '+f1(y-M.cos(A(t))*q);},w=.42;
    return yol('M'+(x-r*1.02)+' '+(y+r*.2)+'V'+(y-r*1.12)+'h'+r*2.04+'V'+(y+r*.2)+'z',on?'url(#o17gos)':'#3a3550',4,'#0c0a14')+(on?yol('M'+p(hd-w,r*.74)+'A'+r*.74+' '+r*.74+' 0 0 1 '+p(hd+w,r*.74)+'L'+p(hd+w,r*1.02)+'A'+r*1.02+' '+r*1.02+' 0 0 0 '+p(hd-w,r*1.02)+'z','#1f9d57',2,'#0c4a28'):'')+O.dizi(m+1,function(t){return yol('M'+p(t,r*.8)+'L'+p(t,r*.93),0,t%6?1.6:3.4,'#2a1a30');}).join('')+yol('M'+x+' '+y+'L'+p(on?v:0,r*.96),0,r*.05,'#d22c3c')+top(x,y,r*.1,'#1a1424')+yol('M'+(x-r*.95)+' '+(y-r*1.06)+'h'+r*1.3+'l-'+r*.5+' '+r*.5+'h-'+r*.8+'z','rgba(255,255,255,.12)');
  }

  return{gizli:{N:N,ust:ust,priz:priz,C:C,ayar:gizliAyar,kume:kume,hedef:hedef,plak:plak,istek:istek,mesaj:mesaj,kod:kod,R:R},ad:'Radyo Stüdyosu',giris:'Yayın kesilmiş, stüdyonun kapısı kendiliğinden kilitlenmiş.',
  ciz:function(){
    var s='<defs>'+dg('o17duv',[[0,'#2a1c44'],[.6,'#3c2560'],[1,'#22153a']])+dg('o17ze',[[0,'#2c2036'],[1,'#14101c']])+dg('o17kab',[[0,'#7a4a3a'],[1,'#3a2430']])+dg('o17sah',[[0,'#7d4a30'],[1,'#3c2028']])+ra('o17sic',[[0,'#ffd08a',.55],[1,'#ff9a4a',0]])+dg('o17msa',[[0,'#8a5636'],[.5,'#6d3f28'],[1,'#4a281a']])+dg('o17mon',[[0,'#5a3020'],[1,'#25121a']])+dg('o17mik',[[0,'#454c60'],[.5,'#2e3344'],[1,'#1c202c']])+dg('o17kap',[[0,'#6a3c7a'],[.5,'#8a4f98'],[1,'#4a2858']],'x2="1" y2="0"')+dg('o17met',[[0,'#8d97aa'],[.5,'#4c5466'],[1,'#7d879c']],'x2="1" y2="1"')+dg('o17gos',[[0,'#fff3cf'],[1,'#f0c56a']])+dg('o17cam',[[0,'#d6f0ff',.2],[.4,'#d6f0ff',.03],[1,'#d6f0ff',.1]],'x2="1" y2="1"')+
      ra('o17kir',[[0,'#ff5a5a',.7],[1,'#ff2a4a',0]])+ra('o17mor',[[0,'#b06aff',.5],[1,'#8a3aff',0]])+ra('o17tur',[[0,'#ffb46a',.5],[1,'#ff8a3a',0]])+
      '<pattern id="o17sun" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M0 0h60L30 30z" fill="#6a48a0"/><path d="M60 0v60L30 30z" fill="#33215a"/><path d="M0 60h60L30 30z" fill="#1e1238"/><path d="M0 0v60l30-30z" fill="#4a3080"/></pattern><pattern id="o17sun2" width="54" height="54" patternUnits="userSpaceOnUse"><path d="M0 0h54L27 27z" fill="#a8644a"/><path d="M54 0v54L27 27z" fill="#6a3a34"/><path d="M0 54h54L27 27z" fill="#4a2630"/><path d="M0 0v54l27-27z" fill="#8a4e40"/></pattern></defs>';
    s+=kutu(0,0,W,700,'url(#o17duv)')+kutu(0,60,W,420,'url(#o17sun)')+kutu(0,60,W,420,'url(#o17duv)',0,' opacity=".35"')+kutu(0,0,W,60,'#150d24')+kutu(0,56,W,6,'#5a3f88')+kutu(0,480,W,14,'#150d24')+O.dizi(40,function(i){return kutu(i*36,494,33,200,i%2?'#4a2c3c':'#432736')+kutu(i*36,494,3,200,'#7a4a55',0,' opacity=".6"');}).join('')+kutu(0,690,W,170,'url(#o17ze)')+O.dizi(9,function(i){return yol('M'+(i*220-180)+' 860L'+(260+i*110)+' 690',0,2,'rgba(160,120,220,.14)');}).join('')+kutu(0,690,W,18,'#000',0,' opacity=".4"');
    s+=[150,1240].map(function(x){return yol('M'+(x-22)+' 26h44l12 34h-68z','#0c0814')+oval(x,60,32,7,'#ffe3b0')+yol('M'+(x-30)+' 62L'+(x-150)+' 690h300L'+(x+30)+' 62z','url(#o17tur)',0).replace('/>',' opacity=".22" pointer-events="none"/>');}).join('');
    // kapı
    s+=yer('kapi',oval(150,708,140,14,'#000',' opacity=".5"')+kutu(34,170,232,534,'#150d24',10)+kutu(48,184,204,516,'url(#o17kap)',6)+kutu(48,184,6,516,'#c08ad0',0,' opacity=".6"')+kutu(66,200,168,484,'none',6,' stroke="#37194a" stroke-width="5"')+top(150,310,62,'#150d24')+top(150,310,50,'#0f2436')+yol('M112 280a50 50 0 0 1 60-14l-60 72a50 50 0 0 1 0-58z','rgba(190,230,255,.28)')+O.dizi(8,function(i){var b=i*.785;return top(f1(150+M.sin(b)*56),f1(310-M.cos(b)*56),4,'#8d97aa');}).join('')+kutu(92,430,116,118,'#1b2030',9)+kutu(100,438,100,30,'#0a1a14',4)+yazi(150,462,28,O.dizi(kod.length,'•').join(' '),'#7be08a')+O.dizi(9,function(i){return kutu(106+i%3*32,476+M.floor(i/3)*22,26,17,'#58627a',3);}).join('')+kutu(216,560,14,90,'url(#o17met)',6));
    // afiş
    s+=yer('afis',kutu(274,178,120,164,'transparent')+kutu(280,186,112,152,'#0c0814',2,' opacity=".5"')+tasi(276,182,.373,afisCiz()));
    // kabin camı
    s+=kutu(396,100,680,366,'#0f0a18',12)+kutu(402,104,668,356,'url(#o17met)',9)+'<clipPath id="o17ck"><rect x="416" y="116" width="640" height="331" rx="6"/></clipPath>'+yer('kabin','<g clip-path="url(#o17ck)">'+tasi(416,116,.6667,kabin())+kutu(416,116,640,331,'url(#o17cam)')+yol('M520 116h70L460 447h-44V390z','rgba(255,255,255,.07)')+'</g>');
    // yayın lambası
    s+=(denge?top(736,70,150,'url(#o17kir)',' pointer-events="none"'):'')+kutu(604,28,264,62,'#0c0814',10)+kutu(612,36,248,46,denge?'#e8283c':'#4a1a26',7)+(denge?sinif('kc-titre',yazi(736,71,33,'YAYINDA','#fff')):yazi(736,71,33,'YAYINDA','#8a4452'))+kutu(616,38,240,9,'#fff',4,' opacity=".16"');
    // plak rafı
    s+=oval(1244,722,160,13,'#000',' opacity=".5"')+yer('raf',kutu(1096,106,296,612,'url(#o17msa)',6)+kutu(1108,118,272,588,'#1c0f14')+O.dizi(4,function(r){return kutu(1108,214+r*108,272,12,'#8a5636')+kutu(1108,214+r*108,272,3,'#d09a6a')+kutu(1108,118+r*108,272,14,'#000',0,' opacity=".35"');}).join('')+plak.map(function(p,i){return i===istek&&pikapta||i===elde?'':tasi(1118+i%3*88,130+M.floor(i/3)*108,.49,kapak(p));}).join('')+O.dizi(4-M.ceil(R/3),function(r){var t='',y=538-r*108;for(var i=0;i<30;i++)t+=i%11===7?'':kutu(1114+i*8.7,y-84+(i*7+r*3)%12,7.4,84-(i*7+r*3)%12,['#8b5bd0','#e9e0cc','#c4612c','#2f86d6','#5d6b80','#35a564','#e2473b'][(i*2+r)%7]);return t;}).join('')+O.dizi(2,function(j){var t=kutu(1114+j*134,560,128,142,'#120a10');for(var i=0;i<16;i++)t+=kutu(1117+j*134+i*7.7,568+(i*5+j*3)%9,6.4,134-(i*5+j*3)%9,['#e2473b','#f0a429','#2f86d6','#e9e0cc','#35a564','#8b5bd0','#5d6b80'][(i*3+j)%7]);return t;}).join('')+kutu(1240,556,8,150,'#8a5636'));
    // masa
    s+=oval(690,846,480,16,'#000',' opacity=".5"')+yol('M300 548H1080L1140 640H240z','url(#o17msa)')+yol('M300 548H1080','none',4,'#d09a6a')+O.dizi(5,function(i){return yol('M'+(288-i*10)+' '+(566+i*16)+'q260 '+(i%2?8:-6)+' 420 0t'+(380+i*18)+' 0',0,1.6,'rgba(40,16,10,.4)');}).join('')+kutu(236,640,908,14,'#a86c46',3)+kutu(250,654,880,192,'url(#o17mon)',4)+kutu(628,672,230,160,'#1c0d14',4)+kutu(884,672,230,160,'#1c0d14',4)+[628,884].map(function(x){return kutu(x+8,680,214,144,'#4a2630',4)+kutu(x+70,744,90,14,'url(#o17met)',6);}).join('');
    s+=yer('panel',kutu(268,668,336,168,'#0c0a14',8)+kutu(274,674,324,156,'url(#o17mik)',6)+O.dizi(N,function(i){var a=300/N;return cal(ust[i],286+a*(i+.5),700,38)+top(286+a*(i+.5),734,11,'#0a0a10',' stroke="#c9a24a" stroke-width="4"')+top(286+a*(i+.5),794,11,'#0a0a10',' stroke="#8d97aa" stroke-width="4"')+(panel?yol('M'+(286+a*(i+.5))+' 734C'+(286+a*(i+.5))+' 780 '+(286+a*(priz[ust[i]]+.5))+' 750 '+(286+a*(priz[ust[i]]+.5))+' 794',0,6,['#ff7a59','#ffc83a','#58d6c4','#b18cff','#ff8fc0'][i]):'');}).join('')+[[282,682],[590,682],[282,822],[590,822]].map(function(q){return top(q[0],q[1],4,'#8d97aa');}).join(''));
    // telesekreter
    s+=yer('tele',kutu(296,540,130,92,'transparent')+oval(362,626,72,9,'#000',' opacity=".4"')+yol('M304 566h116l12 54q0 6-8 6H300q-8 0-8-6z','url(#o17mik)')+yol('M300 548q62-18 124 0l4 20q-16 8-30-2-36-10-72 0-14 10-30 2z','#14161f')+yol('M306 550q56-14 112 0',0,3,'#6a7388')+kutu(312,580,62,26,'#0f3a30',4)+yazi(343,600,20,'1','#7be08a')+sinif('kc-titre',top(394,592,9,'#ff4a5a'))+top(394,592,15,'#ff4a5a',' opacity=".25"'));
    // mikser
    s+=yer('mikser',oval(640,630,196,10,'#000',' opacity=".45"')+yol('M476 478H804L834 626H446z','#0c0a14')+yol('M482 484H798L826 620H454z','url(#o17mik)')+yol('M482 484H798','none',3,'#8d97aa')+O.dizi(C,function(i){return gosterge(520+i*(C>3?56:74),522,C>3?24:27,kume[i],hedef[i],toplam(ayar,kume[i]),panel);}).join('')+kutu(738,494,56,34,panel?denge?'#0f3a30':'#123048':'#0a0c12',3)+(denge?yazi(766,519,24,'♪','#7be08a'):'')+O.dizi(22,function(i){return top(488+i%11*28-M.floor(i/11)*4,546+M.floor(i/11)*18,5.5,['#ff7a59','#58d6c4','#ffc83a','#b18cff'][i%4],panel?'':' opacity=".4"');}).join('')+O.dizi(11,function(i){return kutu(482+i*29,578,4,34,'#07080c',2)+kutu(476+i*29,580+(i<C?6-ayar[i]:(i*5)%7)*4,16,9,'#dfe6f0',2);}).join(''));
    // pikap
    s+=yer('pikap',oval(955,630,120,9,'#000',' opacity=".45"')+yol('M850 540H1040L1074 622H836z','#1b1520')+yol('M854 544H1036L1068 614H844z','url(#o17met)')+oval(940,578,82,29,'#0c0d12')+oval(940,575,76,26,'#262b38')+(pikapta?oval(940,573,70,23,'#0c0d12')+oval(940,573,50,16,'none',' stroke="#3a4054" stroke-width="2"')+oval(940,573,22,7.5,'#ef7e2b')+yol('M898 562q20-10 40-11',0,3,'rgba(255,255,255,.4)'):oval(940,574,64,20,'#3a4054'))+oval(940,572,3,2,'#fff')+top(1034,556,9,'#dfe6f0')+yol('M1034 556L1024 592 990 586',0,5,'#dfe6f0')+top(864,606,6,denge?'#7be08a':'#5a2a36'));
    s+=sus(top(300,470,240,'url(#o17mor)'))+sus(top(1180,560,180,'url(#o17mor)'));
    // ön planda kulaklık
    return sahne(s+oval(1230,836,96,12,'#000',' opacity=".5"')+yol('M1150 800q-4-86 78-86t78 86',0,16,'#14161f')+yol('M1156 780q6-58 72-58',0,4,'#6a7388')+kutu(1134,782,36,56,'#ef7e2b',14)+kutu(1286,782,36,56,'#ef7e2b',14)+kutu(1140,788,9,42,'#ffc08a',4)+yol('M1304 836q30 24 96 10',0,6,'#14161f'));
  },
  is:{
    kabin:function(){tuval(K,'Camın arkası',960,496,kabin);},
    afis:function(){tuval(K,'Afiş',300,410,afisCiz,null);},
    panel:function(){
      if(panel){K.de('Bütün kablolar takılı.');return;}bagli={};
      var s=-1,sx,sy,T=tuval(K,'Kablo paneli',960,470,function(){
        var c=['#ff7a59','#ffc83a','#58d6c4','#b18cff','#ff8fc0'],b=kutu(0,0,960,470,'url(#o17mik)',12)+kutu(14,14,932,196,'#1a1d29',8)+kutu(14,330,932,126,'#1a1d29',8)+[[28,28],[932,28],[28,442],[932,442]].map(function(q){return top(q[0],q[1],7,'#8d97aa');}).join('');
        ust.forEach(function(q,i){b+=cal(q,kx(i),78,104)+top(kx(i),170,30,'#c9a24a')+top(kx(i),170,20,'#07080c')+top(kx(i),370,30,'#8d97aa')+top(kx(i),370,20,'#07080c')+yazi(kx(i),444,36,i+1,'#fff3d0');});
        ust.forEach(function(q,i){var X=s===i?sx:bagli[q]===undefined?null:kx(bagli[q]),Y=s===i?sy:370,A=kx(i);if(X===null){b+=top(A,170,15,c[i]);return;}var d='M'+A+' 170C'+A+' '+(Y+60)+' '+X+' '+(Y-140)+' '+X+' '+Y;b+=yol(d,0,20,'rgba(0,0,0,.45)')+yol(d,0,13,c[i])+yol(d,0,3,'rgba(255,255,255,.5)')+top(X,Y,17,c[i])+top(X,Y,8,'#fff');});return b;
      },function(t,x,y){
        var i=M.max(0,M.min(N-1,M.floor(x/960*N)));
        if(t===0){s=-1;if(y<260)s=i;else for(var k in bagli)if(bagli[k]===i)s=ust.indexOf(+k);if(s<0)return;delete bagli[ust[s]];}
        if(s<0)return;sx=x;sy=M.max(180,y);
        if(t===2){if(y>300&&M.abs(x-kx(i))<80){for(var j in bagli)if(bagli[j]===i)delete bagli[j];bagli[ust[s]]=i;O.gurultu(.05,2400,.5);}s=-1;}
        T.yz();if(t===2&&Object.keys(bagli).length===N){if(priz.every(function(p,c){return bagli[c]===p;}))K.oldu(T.r,function(){panel=true;K.de('Mikserin ışıkları yandı.');K.ciz();});else{K.hata(T.r);bagli={};K.a.sure(function(){if(K.acikMi(T.r))T.yz();},450);}}
      });
    },
    mikser:function(){
      if(!panel){K.de('Mikser kapalı.');return;}
      if(denge){var w=dizi.length*130+60;tuval(K,'Mikserin ekranı',w,210,function(){return kutu(0,0,w,210,'#0a0c12',14)+kutu(12,12,w-24,186,'#0f3a30',8)+O.dizi(9,function(i){return kutu(12,20+i*20,w-24,2,'#7be08a',0,' opacity=".07"');}).join('')+dizi.map(function(d,i){return sim(PS[d],95+i*130,105,84,'#9dffb4')+(i<dizi.length-1?yol('M'+(152+i*130)+' 95l12 10-12 10',0,5,'#4aa86a'):'');}).join('');});return;}
      var a=960/C,s=-1,T=tuval(K,'Mikser',960,496,function(){
        return kutu(0,0,960,496,'url(#o17mik)',12)+kume.map(function(u,i){return gosterge(a*(i+.5),138,104,u,hedef[i],toplam(ayar,u),true)+u.map(function(c,j){return cal(KAN[c],a*(i+.5)+(j-(u.length-1)/2)*50,186,40);}).join('')+(i?kutu(a*i-1,12,2,472,'#0c0d14'):'');}).join('')+kutu(12,214,936,3,'#0c0d14')+
          ayar.map(function(v,i){var X=a*(i+.5),Y=446-v*32;return cal(KAN[i],X-74,350,72)+kutu(X-8,236,16,228,'#07080c',8)+O.dizi(7,function(t){return kutu(X+22,445-t*32,t%3?14:22,3,'#8d97aa');}).join('')+kutu(X-36,Y-19,72,42,'#000',6,' opacity=".4"')+kutu(X-36,Y-22,72,42,s===i?'#fff':'#dfe6f0',6)+kutu(X-36,Y-4,72,6,'#d22c3c')+kutu(X-32,Y-19,64,4,'#fff',2);}).join('');
      },function(t,x,y){
        if(t===0)s=y>216?M.max(0,M.min(C-1,M.floor(x/a))):-1;if(s<0)return;var v=M.max(0,M.min(6,M.round((446-y)/32))),k=s;
        if(v!==ayar[k]){ayar[k]=v;O.nota(200+v*50,.05);}if(t===2)s=-1;T.yz();
        if(t===2&&kume.every(function(u,i){return toplam(ayar,u)===hedef[i];}))K.oldu(T.r,function(){denge=true;K.de('Yayın lambası yandı.');K.ciz();});
      });
    },
    tele:function(){var h=150+mesaj.length*52;tuval(K,'Telesekreter',760,h,function(){return kutu(0,0,760,h,'url(#o17mik)',14)+kutu(18,18,724,h-36,'#0f3a30',8)+yazi(380,68,30,'Bir plak istiyorum ama adını unuttum.','#ffe3a0')+kutu(120,88,520,2,'#4aa86a')+mesaj.map(function(q,i){return yazi(380,138+i*52,32,q.m,'#9dffb4');}).join('');});},
    raf:function(){
      if(pikapta){K.de('İstenen plak pikapta.');return;}
      var kol=R/2,a=960/kol,b=M.min(180,a-26),T=tuval(K,'Plaklar',960,452,function(){return kutu(0,0,960,452,'url(#o17msa)',10)+kutu(10,10,940,432,'#1c0f14',6)+[212,428].map(function(y){return kutu(10,y,940,14,'#8a5636')+kutu(10,y,940,4,'#d09a6a');}).join('')+plak.map(function(p,i){return i===elde?'':tasi(a*(i%kol+.5)-b/2,M.floor(i/kol)*216+212-b,b/170,kapak(p));}).join('');},function(t,x,y){
        if(t)return;var i=M.max(0,M.min(kol-1,M.floor(x/a)))+(y>226?kol:0);if(i===elde)return;var eski=elde;elde=i;K.kapat();if(eski<0)K.ver('o17plak');else K.de('Eldeki plak değiştirildi.');});
    },
    pikap:function(){
      if(!denge){K.de('Pikaba ses gitmiyor.');return;}
      if(!pikapta){if(!K.kullan('o17plak')){K.de('Pikabın üstü boş.');return;}
        if(elde!==istek){elde=-1;O.ses('kotu');K.ciz();K.de('Plak çizik, iğne atladı. Plak rafa geri kondu.');return;}
        elde=-1;pikapta=true;K.ciz();}
      var son=null,T=tuval(K,'Pikap',960,496,function(){return kutu(0,0,960,496,'url(#o17met)',14)+kutu(12,12,936,472,'#1d202b',10)+top(480,252,240,'#000',' opacity=".4"')+disk(480,248,236,aci)+top(836,96,44,'#4c5466')+top(836,96,30,'#dfe6f0')+yol('M836 96L852 330 770 392',0,14,'#0c0d12')+yol('M836 96L852 330 770 392',0,8,'#dfe6f0')+grup('translate(764 396) rotate(-38)',kutu(-26,-13,46,26,'#ef7e2b',5))+top(110,410,30,'#4c5466')+top(110,410,20,'#7be08a')+top(110,90,34,'#4c5466')+top(110,90,26,'#8d97aa')+yol('M110 90V68',0,6,'#1d202b');},function(t,x,y){
        var b=M.atan2(x-480,248-y)*180/M.PI;if(t===0){var u=M.sqrt((x-480)*(x-480)+(y-248)*(y-248));son=u<240&&u>24?b:null;return;}if(son===null)return;
        aci+=b-son;son=b;if(t===2){aci=(M.round(aci/45)*45%360+360)%360;son=null;O.gurultu(.05,900,.5);}T.yz();});
    },
    kapi:function(){K.sifre('Stüdyo kapısı',kod,K.gecti);}
  }};
  function afisCiz(){return kutu(0,0,300,410,'#ffb43a',4)+yol('M0 0h300L0 250z','#ff7a4a')+O.dizi(9,function(i){var b=i*.698,k=function(t){var X=M.sin(t),Y=-M.cos(t),q=M.min(X?150/M.abs(X):1e4,Y<0?220/-Y:190/Y);return f1(150+X*q)+' '+f1(220+Y*q);};return yol('M150 220L'+k(b-.1)+'L'+k(b+.1)+'z','rgba(255,255,255,.14)');}).join('')+kutu(8,8,284,394,'none',3,' stroke="#fff3cf" stroke-width="4"')+kutu(40,24,220,46,'#3a1f5c',6)+yazi(150,57,30,'PLAK GECESİ','#fff3cf')+top(156,232,128,'#000',' opacity=".3"')+disk(150,226,128,of*45,afis)+yazi(150,390,24,'Bu gece yayındayız','#3a1f5c');}
});

/* ---- 18. Botanik Sera ---- */
O.kacisOda(18,function(K){
  var z=K.z,yol=K.yol,kutu=K.kutu,top=K.top,yazi=K.yazi,yer=K.yer,tasi=K.tasi,W=K.W,H=K.H;
  // Borular: yönler 1 yukarı, 2 sağ, 4 aşağı, 8 sol. Kaynaktan (sol) iki çıkışa (sağ) su gidecek
  var X=5+z,Y=z>1?5:4,boru,donus,kay=O.rast(Y),cik=K.kar(sirali(Y),2),su=false;
  function dondur(m,k){while(k-->0)m=(m<<1&15)|m>>3;return m;}
  function akan(dn){var on={},q=[];if(dondur(boru[kay*X],dn[kay*X])&8){q=[kay*X];on[kay*X]=1;}
    while(q.length){var i=q.pop(),x=i%X,y=M.floor(i/X),m=dondur(boru[i],dn[i]);[[1,0,-1,4],[2,1,0,8],[4,0,1,1],[8,-1,0,2]].forEach(function(d){if(!(m&d[0]))return;var a=x+d[1],b=y+d[2],j=b*X+a;if(a<0||b<0||a>=X||b>=Y||on[j]||!(dondur(boru[j],dn[j])&d[3]))return;on[j]=1;q.push(j);});}return on;}
  function cikti(dn){var on=akan(dn);return cik.map(function(r){var i=r*X+X-1;return !!(on[i]&&dondur(boru[i],dn[i])&2);});}
  function boruKur(){
    var ana=[],gor={},yg=[kay*X];gor[kay*X]=1;ana[kay*X]=-1;
    while(yg.length){var i=yg[yg.length-1],x=i%X,y=M.floor(i/X),L=[[0,-1],[1,0],[0,1],[-1,0]].filter(function(d){var a=x+d[0],b=y+d[1];return a>=0&&b>=0&&a<X&&b<Y&&!gor[b*X+a];});if(!L.length){yg.pop();continue;}var d=L[O.rast(L.length)],j=(y+d[1])*X+x+d[0];gor[j]=1;ana[j]=i;yg.push(j);}
    boru=O.dizi(X*Y,0);boru[kay*X]=8;cik.forEach(function(r){var i=r*X+X-1;boru[i]|=2;while(ana[i]>=0){var p=ana[i],f=i-p,y=f===1?[2,8]:f===-1?[8,2]:f>1?[4,1]:[1,4];boru[p]|=y[0];boru[i]|=y[1];i=p;}});
    boru=boru.map(function(m){return m||[5,3,3,7][O.rast(4)];});
  }
  do{boruKur();donus=boru.map(function(){return O.rast(4);});}while(cikti(donus).some(Boolean)||Object.keys(akan(donus)).length>3);
  // Kurbağa: yaprağın sayısı kadar düz atlar
  var GX=[4,5,6][z],GY=z>1?5:4,nil,KB=O.rast(GY)*GX,TH,tohum=false;
  function komsu(i){var x=i%GX,y=M.floor(i/GX),n=nil[i];return [[0,-n],[n,0],[0,n],[-n,0]].map(function(d){return[x+d[0],y+d[1]];}).filter(function(q){return q[0]>=0&&q[1]>=0&&q[0]<GX&&q[1]<GY;}).map(function(q){return q[1]*GX+q[0];});}
  function uzak(){var D={},q=[KB];D[KB]=0;while(q.length){var i=q.shift();if(i===TH)continue;komsu(i).forEach(function(j){if(!(j in D)){D[j]=D[i]+1;q.push(j);}});}return D;}
  do{nil=O.dizi(GX*GY,function(){return 1+O.rast(z?3:2+O.rast(2));});TH=O.rast(GY)*GX+GX-1;}while(!(uzak()[TH]>=4+z));
  // Tohum çizelgesi: desen -> toprak işareti ve su
  var DS=K.kar(sirali(5),4),SA=K.kar(['gunes','ay','bulut','yildiz'],4),KP=[[5,3],[7,4],[8,5,3]][z],LT,to=O.rast(4),dolu,elSu=0,suLt=0,ekili=-1,buyudu=false;
  function kapUzak(){var D={},b=KP.map(function(){return 0;}),q=[b],R={};D[b.join()]=0;while(q.length){var s=q.shift(),u=D[s.join()];s.forEach(function(v){if(v&&!(v in R))R[v]=u;});function ek(t){if(!(t.join() in D)){D[t.join()]=u+1;q.push(t);}}
    s.forEach(function(v,i){var t=s.slice();t[i]=KP[i];ek(t);t=s.slice();t[i]=0;ek(t);s.forEach(function(w,j){if(i===j)return;var d=M.min(v,KP[j]-w),t=s.slice();t[i]-=d;t[j]+=d;ek(t);});});}return R;}
  (function(){var R=kapUzak(),A=Object.keys(R).map(Number).filter(function(v){return KP.indexOf(v)<0;}),zor=A.filter(function(v){return R[v]>=[2,4,3][z];});LT=O.dizi(4,function(){return A[O.rast(A.length)];});LT[to]=zor[O.rast(zor.length)];if(z>1){A=K.kar(A.filter(function(v){return v!==LT[to];}),3);LT=LT.map(function(v,i){return i===to?v:A.pop();});}
    LT.forEach(function(v,i){while(i!==to&&A.length>1&&LT[i]===LT[to])LT[i]=A[O.rast(A.length)];});})();
  // En zor hâlde yalnız bir tohumun suyu yazar, ötekiler birbirine göre verilir; ekilecek tohum zincirin sonunda
  var ZN=z>1?K.kar(sirali(4).filter(function(i){return i!==to;}),3).concat(to):[];
  dolu=KP.map(function(){return 0;});
  // Filizin yaprakları alttan üste kapı sırasıdır
  var n=4+M.min(z,1),YP=K.kar(sirali(7),n),tab=K.kar(sirali(7),7),yuva=O.dizi(n,-1);
  var LE=['M50 98V84C14 70 4 40 22 20 34 8 46 14 50 26 54 14 66 8 78 20 96 40 86 70 50 84z',
    'M50 98V88C36 66 36 30 50 2 64 30 64 66 50 88z',
    'M48 98V84L22 90 46 72 12 74 46 58 8 54 46 44 14 34 46 30 26 14 47 18 50 2 53 18 74 14 54 30 86 34 54 44 92 54 54 58 88 74 54 72 78 90 52 84V98z',
    'M48 98V78L24 84 28 70 4 62 16 52 8 32 26 36 32 22 42 34 50 4 58 34 68 22 74 36 92 32 84 52 96 62 72 70 76 84 52 78V98z',
    'M48 98V88A40 40 0 1 1 52 88V98z',
    'M48 98V84L4 40Q26 8 47 14L50 40 53 14Q74 8 96 40L52 84V98z',
    'M48 98V88C10 84 0 50 16 26L34 40 28 16Q36 6 46 6L48 34 54 6Q64 6 72 16L66 40 84 26C100 50 90 84 52 88V98z'],
    LR=[['#8fd66a','#2f7d3a'],['#6cc7a0','#1f6b58'],['#a8d85a','#4a7d1f'],['#ffb35a','#b0501c'],['#7fd08a','#22683f'],['#ffe07a','#b38a1c'],['#5fb87a','#174f38']];
  function yaprak(i,x,y,b,a,duz){return grup('translate('+x+' '+y+') rotate('+(a||0)+') scale('+b/100+') translate(-50 -98)','<path d="'+LE[i]+'" fill="'+(duz||'url(#o18l'+i+')')+'"'+(duz?'':' stroke="'+LR[i][1]+'" stroke-width="3" stroke-linejoin="round"')+'/>'+(duz?'':yol(['M50 84V30M50 66L28 40M50 66L72 40','M50 88V12M50 60L43 46M50 60L57 46','M50 84V10','M50 78V20M50 72L16 58M50 72L84 58M50 66L28 40M50 66L72 40','M50 88V20M50 66L24 44M50 66L76 44','M50 84L16 38M50 84L30 24M50 84L70 24M50 84L84 38','M50 88V44M50 74L22 58M50 74L78 58'][i],0,2.4,LR[i][1])));}
  function desen(d,c){return ['<path d="M28 22v56M42 12v76M58 12v76M72 22v56" stroke="C" stroke-width="7"/>','<circle cx="36" cy="32" r="8" fill="C"/><circle cx="62" cy="38" r="8" fill="C"/><circle cx="40" cy="58" r="8" fill="C"/><circle cx="64" cy="66" r="8" fill="C"/>','<path d="M20 50h60M50 10v80" stroke="C" stroke-width="10"/>','<path d="M24 34l13-12 13 12 13-12 13 12M20 56l15-12 15 12 15-12 15 12M26 76l12-12 12 12 12-12 12 12" stroke="C" stroke-width="6" fill="none"/>','<circle cx="50" cy="50" r="25" fill="none" stroke="C" stroke-width="7"/><circle cx="50" cy="50" r="9" fill="C"/>'][d].replace(/C/g,c||'#5a2f14');}
  function tane(d){return '<path d="M50 4c26 14 36 34 36 52 0 24-16 40-36 40S14 80 14 56C14 38 24 18 50 4z" fill="#e2a85a"/>'+desen(d)+'<path d="M50 4c26 14 36 34 36 52 0 24-16 40-36 40S14 80 14 56C14 38 24 18 50 4z" fill="none" stroke="#6b3a18" stroke-width="5"/><path d="M26 46q4-16 14-24" stroke="#fff0cc" stroke-width="5" fill="none" stroke-linecap="round"/>';}
  K.esya('o18tohum','Tohum',tane(DS[to]));
  function suEsya(v){K.esya('o18su',v+' litre su','<path d="M22 40h50l-6 48H28z" fill="#4f9e86"/><path d="M26 56h42l-4 32H30z" fill="#5fc4ee"/><path d="M66 60L92 34M70 72L94 40" stroke="#3d7d6a" stroke-width="7"/><path d="M86 26l14 12" stroke="#3d7d6a" stroke-width="9" stroke-linecap="round"/><path d="M26 42Q4 46 14 70l14 6" stroke="#3d7d6a" stroke-width="7" fill="none"/><path d="M20 40h54" stroke="#cdeee2" stroke-width="6"/>');}
  suEsya(0);

  /* çizimler */
  function boruCiz(c,az){ // c: göz boyu; sol üst köşe 0,0
    var on=akan(donus),ck=cikti(donus),s='';
    function boru_(d,su_){return yol(d,0,f1(c*.36),'#22382f')+yol(d,0,f1(c*.29),su_?'#2f9fd6':'#a9785a')+(az?'':yol(d,0,c*.11,su_?'#9fe6ff':'#e0b494'));}
    s+=boru_('M'+-c*.55+' '+c*(kay+.5)+'H0',true);cik.forEach(function(r,i){s+=boru_('M'+c*X+' '+c*(r+.5)+'h'+c*.55,ck[i]);});
    boru.forEach(function(m,i){var x=f1((i%X+.5)*c),y=f1((M.floor(i/X)+.5)*c),k=dondur(m,donus[i]),d='',u=f1(c*.46);if(k&1)d+='M'+x+' '+y+'v-'+u;if(k&2)d+='M'+x+' '+y+'h'+u;if(k&4)d+='M'+x+' '+y+'v'+u;if(k&8)d+='M'+x+' '+y+'h-'+u;
      s+=kutu(f1(x-c*.47),f1(y-c*.47),f1(c*.94),f1(c*.94),'#dfe9dc',f1(c*.08))+(az?'':kutu(x-c*.47,y-c*.47,c*.94,c*.94,'none',c*.08,' stroke="#8fa892" stroke-width="'+c*.03+'"'))+boru_(d,on[i])+top(x,y,f1(c*.18),on[i]?'#2f9fd6':'#a9785a',' stroke="#22382f" stroke-width="'+f1(c*.04)+'"')+(az?'':top(x-c*.05,y-c*.05,c*.05,'#fff',' opacity=".5"'));});
    return s;
  }
  function kurbaga(x,y,b){return tasi(x-b/2,y-b*.62,b/100,'<ellipse cx="50" cy="84" rx="40" ry="8" opacity=".3"/><path d="M14 74q-8-24 16-26M86 74q8-24-16-26" stroke="#2f7a34" stroke-width="15" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="62" rx="32" ry="24" fill="#58b548"/><ellipse cx="50" cy="70" rx="20" ry="13" fill="#d8efa0"/><circle cx="32" cy="34" r="13" fill="#58b548"/><circle cx="68" cy="34" r="13" fill="#58b548"/><circle cx="32" cy="32" r="8" fill="#fff8d8"/><circle cx="68" cy="32" r="8" fill="#fff8d8"/><circle cx="33" cy="32" r="4.5" fill="#1a1a14"/><circle cx="69" cy="32" r="4.5" fill="#1a1a14"/><path d="M34 54q16 10 32 0" stroke="#255f28" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M22 82h14M64 82h14" stroke="#2f7a34" stroke-width="8" stroke-linecap="round"/>');}
  function nilufer(x,y,r,a){return grup('translate('+x+' '+y+') rotate('+a+')',oval(3,5,r,r*.94,'#0c3a44',' opacity=".45"')+'<path d="M0 0L'+f1(r*.94)+' '+f1(-r*.34)+'A'+r+' '+r+' 0 1 0 '+f1(r*.94)+' '+f1(r*.34)+'z" fill="url(#o18nil)" stroke="#1f6a3a" stroke-width="2.5"/>'+O.dizi(7,function(i){var b=.9+i*.75;return yol('M0 0L'+f1(M.cos(b)*r*.86)+' '+f1(M.sin(b)*r*.86),0,1.6,'rgba(20,80,40,.55)');}).join(''));}
  function cicek(x,y,b){return grup('translate('+x+' '+y+') scale('+b/100+')',O.dizi(8,function(i){return grup('rotate('+i*45+')','<path d="M0 0C-18-16-14-40 0-50 14-40 18-16 0 0z" fill="#ff9cc4" stroke="#c24f86" stroke-width="2"/>');}).join('')+O.dizi(8,function(i){return grup('rotate('+(i*45+22)+')','<path d="M0 0C-11-10-9-26 0-33 9-26 11-10 0 0z" fill="#ffd3e4"/>');}).join('')+top(0,0,12,'#ffc83a'));}
  function saksi(i,x,y,b){return tasi(x,y,b,oval(50,112,50,8,'#000',' opacity=".35"')+yol('M8 30h84l-12 80H20z','url(#o18kil)')+kutu(2,14,96,22,'url(#o18kil)',5)+kutu(2,14,96,6,'#ffc49a',3,' opacity=".6"')+oval(50,16,43,7,'#3a2416')+oval(50,15,38,5,'#5a3a22')+top(50,70,24,'#fff1d6')+sim(SA[i],50,70,34,'#7a3a18')+(ekili===i?yol('M50 14q-2-12 0-20',0,5,'#5fae3a')+yaprak(1,50,-2,22,-40)+yaprak(1,50,-2,22,40):''));}
  function filiz(){ // 400x470, yapraklar alttan üste
    var s=yol('M200 470C182 400 218 340 200 270S214 150 200 84',0,16,'#2f6b2a')+yol('M200 470C182 400 218 340 200 270S214 150 200 84',0,8,'#7cc45a');
    YP.forEach(function(p,i){var y=424-i*(320/n),d=i%2?1:-1;s+=yol('M200 '+y+'q'+d*20+'-4 '+d*34+'-12',0,7,'#4f9a3f')+yaprak(p,200+d*30,y-10,n>5?112:124,d*62);});return s+cicek(200,58,104);
  }
  function kap(i,x,y,g,h,v){var c=KP[i],yu=v===undefined?dolu[i]:v,b=(h-16)/c;return oval(x+g/2,y+h,g*.52,9,'#000',' opacity=".3"')+kutu(x,y,g,h,'#dff3f4',10,' opacity=".28"')+(yu?kutu(x+5,y+h-6-yu*b,g-10,yu*b,'url(#o18suy)',6)+oval(x+g/2,y+h-6-yu*b,g/2-5,6,'#bff0ff'):'')+O.dizi(c-1,function(q){return kutu(x+g-30,y+h-7-(q+1)*b,24,3,'#e9fbff');}).join('')+kutu(x,y,g,h,'none',10,' stroke="#d5eef0" stroke-width="6"')+yol('M'+(x+g)+' '+(y+24)+'q34 8 0 '+M.min(74,h-34)+'',0,h>90?9:6,'#d5eef0')+kutu(x+12,y+16,8,h-44,'#fff',4,' opacity=".5"');}
  function kapiCiz(x,y){ // 200x330
    var s=kutu(x-16,y-16,232,348,'#24483c',12)+kutu(x-11,y-11,222,340,'#4f8a70',9)+kutu(x,y,200,330,'url(#o18cam)')+yol('M'+x+' '+(y+300)+'q60-60 100-20t100-20v70H'+x+'z','#6fae7a')+yol('M'+(x+100)+' '+y+'v330M'+x+' '+(y+90)+'h200M'+(x+50)+' '+y+'v90M'+(x+150)+' '+y+'v90','none',12,'#24483c')+yol('M'+(x+100)+' '+y+'v330M'+x+' '+(y+90)+'h200M'+(x+50)+' '+y+'v90M'+(x+150)+' '+y+'v90','none',7,'#4f8a70');return s+kutu(x+4,y+204,192,60,'#24483c',9)+kutu(x+7,y+207,186,54,'#c9a24a',7)+kutu(x+10,y+210,180,48,'#2c5a4a',6)+O.dizi(n,function(i){var w=172/n;return top(x+14+w*(i+.5),y+234,M.min(15,w/2-2),'#17372c',' stroke="#c9a24a" stroke-width="2.5"');}).join('')+top(x+100,y+290,9,'#c9a24a');
  }
  function dal(id,r){return '<g id="'+id+'"><path d="M0 0Q14-90 0-190" fill="none" stroke="#1c5a34" stroke-width="5"/>'+O.dizi(9,function(j){var h=-30-j*18,u=56-j*3.4;return '<path d="M'+f1(6-j*.6)+' '+h+'q'+f1(u*.6)+'-12 '+f1(u)+' '+(18-j)+'-'+f1(u*.6)+'-6-'+f1(u)+'-6zM'+f1(6-j*.6)+' '+h+'q-'+f1(u*.6)+'-12-'+f1(u)+' '+(18-j)+' '+f1(u*.6)+'-6 '+f1(u)+'-6z" fill="'+r+'"/>';}).join('')+'</g>';}
  function palmiye(x,y,b,a){return grup('translate('+x+' '+y+') rotate('+(a||0)+') scale('+b+')',O.dizi(7,function(i){return '<use href="#o18d'+i%2+'" transform="rotate('+(i*26-78)+')"/>';}).join(''));}

  return{gizli:{z:z,X:X,Y:Y,boru:boru,donus:donus,cikti:cikti,GX:GX,GY:GY,nil:nil,KB:KB,TH:TH,komsu:komsu,KP:KP,LT:LT,to:to,DS:DS,YP:YP,tab:tab,n:n},ad:'Botanik Sera',giris:'Sera kurumak üzere, cam kapı da kapalı.',
  ciz:function(){
    var cx=700,cy=430,s='<defs>'+dal('o18d0','#3fa45a')+dal('o18d1','#2f8a48')+dg('o18gok',[[0,'#8fd0dc'],[.5,'#cdeed8'],[1,'#f3f7cf']])+ra('o18gun',[[0,'#fffbe0',.95],[.4,'#fff3b0',.4],[1,'#fff3b0',0]])+dg('o18cam',[[0,'#bfe9ea'],[.6,'#d9f3da'],[1,'#8fc79a']])+dg('o18yer',[[0,'#8a7a58'],[1,'#5a4a34']])+dg('o18yol',[[0,'#e6dcc0'],[1,'#b0a17e']])+dg('o18cal',[[0,'#3f9a58'],[1,'#155036']])+dg('o18cal2',[[0,'#246a44'],[1,'#0c3a2a']])+dg('o18tas',[[0,'#d5cdb8'],[.5,'#a39a84'],[1,'#6d6654']])+dg('o18suy',[[0,'#7fdcf4'],[1,'#1f7fb8']])+ra('o18gol',[[0,'#5fc8dc'],[.7,'#2288a4'],[1,'#125a74']])+ra('o18nil',[[0,'#a4e07a'],[1,'#3f9a4a']])+dg('o18kil',[[0,'#b8582c'],[.3,'#e88a52'],[.7,'#c9683a'],[1,'#8a3c1c']],'x2="1" y2="0"')+dg('o18ahs',[[0,'#b98a58'],[1,'#7a5230']])+dg('o18pir',[[0,'#fbe6a2'],[.4,'#c99a38'],[1,'#7a5410']],'x2="1" y2="1"')+dg('o18isi',[[0,'#fffbd8',.5],[1,'#fffbd8',0]])+ra('o18sis',[[0,'#fff',.6],[1,'#fff',0]])+LR.map(function(c,i){return dg('o18l'+i,[[0,c[0]],[1,c[1]]]);}).join('')+'</defs>';
    // cam tonoz: arka kemerden öne açılan kaburgalar
    function kemer(o){return 'M'+f1(cx-330*o)+' '+f1(cy+190*o)+'V'+f1(cy-40*o)+'A'+f1(330*o)+' '+f1(300*o)+' 0 0 1 '+f1(cx+330*o)+' '+f1(cy-40*o)+'V'+f1(cy+190*o);}
    s+=kutu(0,0,W,H,'url(#o18gok)')+top(420,40,430,'url(#o18gun)');
    s+=yol('M380 620V500q40-60 90-30 30-70 90-40 40-50 80-10 70-50 110 0 60-40 100 10 60-20 90 40 60-10 80 40v110z','#a9d8b4')+yol('M370 620v-70q50-40 100-10t120-10 110 10 130-10 110 20 100 0v80z','#7dbd8c');
    [1,1.32,1.75,2.3].forEach(function(o,i){s+=yol(kemer(o),'none',9+i*5,'#9fbfae')+yol(kemer(o),'none',5+i*3,'#f2f8f0');});
    s+=O.dizi(9,function(i){var b=M.PI*(i/8),x=M.cos(b),y=M.sin(b),x0=cx-330*x,y0=cy-40-300*y,x1=cx-330*2.6*x,y1=cy-(40+300*y)*2.6+0;return yol('M'+f1(x0)+' '+f1(y0)+'L'+f1(x1)+' '+f1(y1),0,i%2?5:9,'#f2f8f0');}).join('')+yol('M370 390H1030M480 200V600M590 150V600M810 150V600M920 200V600',0,5,'#f2f8f0');
    s+=yol('M430 150q90-60 180-86l-20 40q-80 24-150 74z','rgba(255,255,255,.35)')+yol('M860 90q90 50 130 130l-24-6q-40-70-110-104z','rgba(255,255,255,.3)');
    // yer
    s+=yol('M0 860V640L370 596h660l370 44v220z','url(#o18yer)')+yol('M600 598h200l330 262H290z','url(#o18yol)')+[618,650,696,760].map(function(y,i){var w=100+(y-598)*1.18;return yol('M'+f1(cx-w)+' '+y+'H'+f1(cx+w*1.02),0,2+i*.7,'rgba(90,74,48,.45)');}).join('')+yol('M660 598L560 860M740 598L870 860',0,3,'rgba(90,74,48,.4)');
    s+=yol('M0 700V420q60-60 120-20 50-70 110-10 60-30 90 40 60 0 60 70v110q-120 20-380 90z','url(#o18cal2)')+yol('M1400 700V400q-70-50-120 0-60-50-110 10-60-20-90 50-50 10-50 60v90q120 20 370 90z','url(#o18cal2)');
    s+=yer('kapi',kapiCiz(600,288)+oval(700,622,130,9,'#000',' opacity=".2"'))+sus([[596,300,150],[602,380,170],[596,470,140],[806,320,-150],[800,410,-170],[806,520,-150]].map(function(q,i){return yaprak([0,4,1][i%3],q[0],q[1],46,q[2]);}).join('')+yol('M592 270q-16 120 4 330M808 270q18 150-4 330',0,6,'#3f8a4a'));
    s+=palmiye(70,470,1.25,14)+palmiye(1330,470,1.2,-14)+yol('M60 700q14-120 6-236l18 0q0 120 8 236zM1318 700q8-120 2-236h18q-2 110 10 236z','#6d4a2c')+O.dizi(9,function(i){return yol('M62 '+(490+i*24)+'q12 8 26 0M1320 '+(490+i*24)+'q10 8 20 0',0,3,'#4a2f1a');}).join('')+[[300,560,-20],[360,590,14],[430,600,-8],[1000,600,10],[1070,588,-14]].map(function(q,i){return yaprak([6,2,0,5,6][i],q[0],q[1],[130,110,84,84,120][i],q[2]);}).join('');
    // boru panosu
    var c=150/Y*.98,bw=c*X;s+=oval(190,690,170,14,'#000',' opacity=".4"')+yer('boru',kutu(190-bw/2-44,446,bw+88,196,'#1f3a30',12)+kutu(190-bw/2-38,452,bw+76,184,'url(#o18pir)',9)+kutu(190-bw/2-28,462,bw+56,164,'#2f5546',5)+tasi(190-bw/2,544-c*Y/2,1,boruCiz(c,1)))+[110,250].map(function(x){return kutu(x,642,22,50,'#6d6654')+kutu(x+4,642,5,50,'#d5cdb8');}).join('');
    // havuz
    s+=oval(440,786,252,68,'#000',' opacity=".35"')+oval(440,772,250,70,'url(#o18tas)')+O.dizi(22,function(i){var b=i*.2856;return yol('M'+f1(440+M.cos(b)*212)+' '+f1(766+M.sin(b)*52)+'L'+f1(440+M.cos(b)*249)+' '+f1(772+M.sin(b)*69),0,2.4,'rgba(60,54,40,.5)');}).join('')+
      yer('havuz',oval(440,764,212,52,'#4a4232')+(su?oval(440,768,204,46,'url(#o18gol)')+[[330,762,38],[420,748,30],[500,772,40],[580,756,30],[400,790,32]].map(function(q){return oval(q[0]+3,q[1]+4,q[2],q[2]*.36,'#0c3a44',' opacity=".4"')+oval(q[0],q[1],q[2],q[2]*.36,'#5fb458')+yol('M'+q[0]+' '+q[1]+'l'+q[2]*.9+' -6',0,2.4,'#1f6a3a');}).join('')+yol('M280 776q40 10 80 0M470 802q50 8 90-4',0,3,'rgba(255,255,255,.5)')+(tohum?'':cicek(580,744,52)):yol('M280 770l50-14 40 20 60-22 50 26 60-20 50 16M370 776l-10 26M480 782l20 22M430 754l6-24',0,3,'#2a2418')+oval(440,784,120,14,'#5d5340'))+kurbaga(330,756,76));
    s+=yer('tabela',grup('translate(384 76)',kutu(262,620,106,96,'transparent')+kutu(304,686,12,46,'#6b4526')+kutu(260,622,104,68,'url(#o18ahs)',6)+kutu(260,622,104,5,'#e2bb88',3)+oval(284,668,14,6,'#5fb458')+oval(312,668,11,5,'none',' stroke="#4a2c14" stroke-width="2"')+oval(341,668,14,6,'#5fb458')+yol('M284 656q28-34 54-4M330 646l9 8 2-12',0,4,'#4a2c14')));
    // çizelge
    s+=yol('M1118 40v84M1282 40v84',0,4,'#6d6654')+yer('cizelge',tasi(1094,122,.42,cizelge()));
    // saksılar
    s+=yer('masa2','')+[0,1,2,3].map(function(i){return yer('s'+i,kutu(730+i*98,596,94,136,'transparent')+saksi(i,734+i*98,612,.86));}).join('');
    if(buyudu)s+=yer('filiz',kutu(734+to*98-22,340,130,280,'transparent')+tasi(777+to*98-124,332,.62,filiz()));
    // musluk ve kaplar
    s+=oval(1262,800,150,13,'#000',' opacity=".4"')+yer('musluk',kutu(1146,486,226,290,'transparent')+kutu(1318,470,20,150,'url(#o18pir)',6)+yol('M1328 486h-70q-20 0-20 22v16',0,18,'#a8782a')+yol('M1326 482h-68q-14 0-17 14',0,5,'#fbe6a2')+kutu(1282,456,34,10,'url(#o18pir)',4)+kutu(1294,464,10,16,'#a8782a')+(su?yol('M1238 530v76',0,8,'#7fdcf4')+yol('M1236 530v76',0,2.5,'#fff'):'')+kutu(1132,646,256,20,'url(#o18ahs)',4)+kutu(1132,646,256,5,'#e2bb88',3)+kutu(1146,666,18,130,'#6b4526')+kutu(1356,666,18,130,'#6b4526')+kutu(1156,724,212,12,'#8a5f38')+KP.map(function(v,i){var h=30+v*9,g=z>1?46:56;return kap(i,1150+i*(z>1?66:86),646-h,g,h);}).join('')+tasi(1300,570,.82,'<path d="M22 40h50l-6 48H28z" fill="#4f9e86"/><path d="M26 44l5 40" stroke="#a5dcc8" stroke-width="5"/><path d="M66 60L92 34" stroke="#3d7d6a" stroke-width="7"/><path d="M84 26l14 12" stroke="#3d7d6a" stroke-width="9" stroke-linecap="round"/><path d="M26 42Q4 46 14 70l14 6" stroke="#3d7d6a" stroke-width="7" fill="none"/><path d="M20 40h54" stroke="#cdeee2" stroke-width="6"/>'));
    // ışık, sis, ön plan yaprakları
    s+=sus(yol('M330 0h120L700 860H420z','url(#o18isi)')+yol('M560 0h70L1010 860H830z','url(#o18isi)')+yol('M150 0h80L260 700H90z','url(#o18isi)')+(su?sinif('kc-suz',oval(420,690,330,60,'url(#o18sis)')+oval(980,560,300,50,'url(#o18sis)')):'')+
      yaprak(6,-20,880,260,38,'#0b3326')+yaprak(2,120,900,190,4,'#0d3c2c')+yaprak(6,1420,890,230,-34,'#0b3326')+yaprak(1,1330,890,150,-8,'#0d3c2c')+yaprak(6,20,-20,220,140,'#0f4632')+yaprak(2,170,-30,150,176,'#0f4632')+[[540,300],[880,250]].map(function(q,i){return sinif('kc-suz',grup('translate('+q[0]+' '+q[1]+') rotate('+(i?20:-18)+')',yol('M0 0q-26-26-34-6t32 12q-24 8-14 20t18-22z',i?'#ff9a4a':'#5a8ce8',2,'#2a2030')+yol('M2 0q26-26 34-6T4 6q24 8 14 20T0 4z',i?'#ffbe6a':'#8ab4ff',2,'#2a2030')+yol('M1-6v26',0,4,'#2a2030')));}).join(''));
    return sahne(s);
  },
  is:{
    boru:function(){
      if(su){K.de('Borular suyla dolu.');return;}
      var c=z>1?89:106,ox=(960-c*X)/2,oy=(486-c*Y)/2,T=tuval(K,'Borular',960,486,function(){var k=[['damla','#7fdcf4'],['gul','#ff9cc4'],['damla','#7fdcf4']];return kutu(0,0,960,486,'#2f5546',14)+kutu(8,8,944,470,'none',10,' stroke="#c99a38" stroke-width="6"')+tasi(ox,oy,1,boruCiz(c))+
        top(ox-c*.55-34,oy+c*(kay+.5),34,'url(#o18pir)')+O.dizi(6,function(i){return grup('rotate('+i*60+' '+(ox-c*.55-34)+' '+(oy+c*(kay+.5))+')',kutu(ox-c*.55-38,oy+c*(kay+.5)-34,8,34,'#7a5410',3));}).join('')+top(ox-c*.55-34,oy+c*(kay+.5),10,'#c0392b')+cik.map(function(r,i){var X0=ox+c*X+c*.55+36,Y0=oy+c*(r+.5);return top(X0,Y0,36,'#17372c')+(i?sim('damla',X0,Y0,46,'#7fdcf4'):oval(X0,Y0+6,26,13,'#5fc8dc')+cicek(X0,Y0-4,34));}).join('');},function(t,x,y){
        if(t)return;var a=M.floor((x-ox)/c),b=M.floor((y-oy)/c);if(a<0||b<0||a>=X||b>=Y)return;donus[b*X+a]=(donus[b*X+a]+1)%4;O.gurultu(.06,1100,.5);T.yz();
        if(cikti(donus).every(Boolean))K.oldu(T.r,function(){su=true;O.gurultu(.7,1600,.5);K.de('Su geldi, havuz doldu.');K.ciz();});});
    },
    havuz:function(){
      if(!su){K.de('Havuz kurumuş, kurbağa kıpırdamıyor.');return;}if(tohum){K.de('Kurbağa çiçeğin yanında güneşleniyor.');return;}
      var a=960/GX,b=480/GY,r=M.min(a,b)*.44,yr=KB,T=tuval(K,'Havuz',960,480,function(){
        return kutu(0,0,960,480,'url(#o18gol)',14)+O.dizi(12,function(i){return yol('M'+(i*83%900+10)+' '+(i*137%440+30)+'q30 10 60 0',0,3,'rgba(255,255,255,.22)');}).join('')+nil.map(function(v,i){var X0=(i%GX+.5)*a,Y0=(M.floor(i/GX)+.5)*b;return nilufer(X0,Y0,r,(i*47)%80-40)+(i===TH?cicek(X0,Y0,r*2.1):yazi(X0-r*.12,Y0+r*.3,f1(r*.86),v,'#fffde6',' stroke="#1f5a2c" stroke-width="7" paint-order="stroke"'));}).join('')+kurbaga((yr%GX+.5)*a+r*.62,(M.floor(yr/GX)+.5)*b-r*.18,r*1.25);
      },function(t,x,y){
        if(t)return;var i=M.max(0,M.min(GY-1,M.floor(y/b)))*GX+M.max(0,M.min(GX-1,M.floor(x/a)));if(i===yr)return;
        if(komsu(yr).indexOf(i)<0){K.hata(T.r);return;}yr=i;O.nota(260,.08);O.nota(390,.08,.07);T.yz();
        if(i===TH)K.oldu(T.r,function(){tohum=true;K.ver('o18tohum');K.ciz();});
        else if(!komsu(i).length){O.gurultu(.3,900,.6);K.a.sure(function(){if(yr===i&&K.acikMi(T.r)){yr=KB;T.yz();K.de('Kurbağa suya düştü, kıyıya yüzdü.');}},500);}
      });
      O.dokun(O.el('dugme',T.g,'<span>Kıyıya dön</span>'),function(){O.ses('tik');yr=KB;T.yz();});T.g.lastChild.style.cssText='margin-top:.6rem;min-height:3.4rem';
      T.r.firstChild.style.width='48rem';
      var eski=T.yz;T.yz=function(){eski();T.r.firstChild.style.width='48rem';};
    },
    tabela:function(){tuval(K,'Tabela',760,300,function(){return kutu(0,0,760,300,'url(#o18ahs)',12)+[60,150,240].map(function(y){return yol('M10 '+y+'q180-14 360 0t380 0',0,2,'rgba(74,44,20,.35)');}).join('')+[2,0,0].map(function(v,i){var x=130+i*250;return i===1?oval(x,220,74,34,'none',' stroke="#4a2c14" stroke-width="5" stroke-dasharray="12 9"'):nilufer(x,220,70,-20).replace('rotate(-20)','scale(1 .5) rotate(-20)');}).join('')+yazi(118,240,54,2,'#fffde6',' stroke="#1f5a2c" stroke-width="7" paint-order="stroke"')+kurbaga(166,192,104)+yol('M200 140Q380-20 616 158M616 158l-34-8M616 158l0-36','none',9,'#4a2c14');});},
    cizelge:function(){tuval(K,'Tohum çizelgesi',480,496,function(){return cizelge();});},
    musluk:function(){
      if(!su){K.de('Musluk kuru.');return;}if(elSu){K.de('Sulama kabı dolu, elde.');return;}
      var m=KP.length,g=m>2?104:120,XK=KP.map(function(_,i){return 250+i*(m>2?160:220)+(m>2?0:30);}),HK=KP.map(function(v){return 60+v*27;}),TB=410,s=-1,sx,sy,bx,by;
      function hedef_(x,y){if(x<220)return 'm';if(x>740)return y<250?'k':'g';for(var i=0;i<m;i++)if(i!==s&&x>XK[i]-26&&x<XK[i]+g+50)return i;return null;}
      var T=tuval(K,'Musluk',960,480,function(){
        var a=kutu(0,0,960,480,'#2f5546',14)+O.dizi(8,function(i){return kutu(0,i*52+4,960,48,i%2?'#35604f':'#315a4a');}).join('')+kutu(0,410,960,70,'url(#o18ahs)')+kutu(0,410,960,8,'#e2bb88');
        a+=kutu(24,40,26,370,'url(#o18pir)',8)+yol('M36 84h74q34 0 34 36v24',0,32,'#a8782a')+yol('M40 76h68q26 0 30 24',0,8,'#fbe6a2')+kutu(68,28,64,16,'url(#o18pir)',7)+kutu(92,40,16,30,'#a8782a')+yol('M144 150v18',0,14,'#7fdcf4')+sim('damla',144,214,46,'#7fdcf4')+
          grup('translate(766 40) scale(1.7)','<path d="M22 40h50l-6 48H28z" fill="#4f9e86"/><path d="M26 44l5 40" stroke="#a5dcc8" stroke-width="5"/><path d="M66 60L92 34" stroke="#3d7d6a" stroke-width="7"/><path d="M84 26l14 12" stroke="#3d7d6a" stroke-width="9" stroke-linecap="round"/><path d="M26 42Q4 46 14 70l14 6" stroke="#3d7d6a" stroke-width="7" fill="none"/><path d="M20 40h54" stroke="#cdeee2" stroke-width="6"/>')+kutu(760,196,184,9,'#8a5f38',3)+
          oval(850,436,84,24,'#17372c')+oval(850,432,84,22,'#8d9a94')+oval(850,434,72,17,'#22382f')+O.dizi(5,function(i){return kutu(800+i*22,424,8,20,'#8d9a94',4);}).join('');
        KP.forEach(function(v,i){if(i===s)return;a+=kap(i,XK[i],TB-HK[i],g,HK[i])+yazi(XK[i]+g/2,458,34,dolu[i]+' / '+v,'#fff8e0',' stroke="#4a2c14" stroke-width="6" paint-order="stroke"');});
        if(s>=0)a+=kap(s,sx-bx,sy-by,g,HK[s]);return a;
      },function(t,x,y){
        if(t===0){s=-1;KP.forEach(function(_,i){if(x>XK[i]-20&&x<XK[i]+g+40&&y>TB-HK[i]-30)s=i;});if(s<0)return;bx=x-XK[s];by=y-TB+HK[s];}
        if(s<0)return;sx=x;sy=y;
        if(t===2){var h=hedef_(x-bx+g/2,y),k=s,al=0;s=-1;
          if(h==='m'){dolu[k]=KP[k];O.gurultu(.4,1700,.5);}else if(h==='g'){if(dolu[k])O.gurultu(.4,900,.5);dolu[k]=0;}else if(h==='k'){if(dolu[k]){al=dolu[k];dolu[k]=0;}}else if(h!==null){var d=M.min(dolu[k],KP[h]-dolu[h]);dolu[k]-=d;dolu[h]+=d;if(d)O.gurultu(.25,1300,.5);}
          if(al){suLt=al;elSu=1;suEsya(al);K.kapat();K.ver('o18su');K.ciz();return;}}
        T.yz();
      });
    },
    filiz:function(){tuval(K,'Filiz',560,480,function(){return kutu(0,0,560,480,'url(#o18gok)',12)+top(420,60,260,'url(#o18gun)')+yol('M0 480V380q80-50 160-10t180-10 220 10v110z','#8fc79a')+tasi(80,10,1,filiz());});},
    s0:function(){sak(0);},s1:function(){sak(1);},s2:function(){sak(2);},s3:function(){sak(3);},
    kapi:function(){
      if(yuva.indexOf(-1)>=0)yuva=O.dizi(n,-1);
      var a=720/n,bt=960/7,s=-1,ge=-1,sx,sy,T=tuval(K,'Kapının üstü',960,440,function(){
        var b=kutu(0,0,960,440,'#2c5a4a',14)+kutu(8,8,944,424,'none',10,' stroke="#c9a24a" stroke-width="6"')+yol('M120 118H840',0,12,'#17372c')+yol('M120 118H840',0,6,'#7cc45a')+yol('M30 100h62l-10 66H40z','url(#o18kil)')+kutu(24,88,74,18,'url(#o18kil)',5)+cicek(896,118,86);
        yuva.forEach(function(v,i){var x=120+a*(i+.5);b+=top(x,118,58,'url(#o18pir)')+top(x,118,48,'#17372c');if(v>=0&&i!==ge)b+=yaprak(v,x,160,84);});
        b+=kutu(20,244,920,176,'#e9f0ea',12)+kutu(20,244,920,176,'none',12,' stroke="#9fbfae" stroke-width="5"');tab.forEach(function(v,i){if(yuva.indexOf(v)<0&&v!==s)b+=yaprak(v,20+920/7*(i+.5),396,120);});
        return b+(s>=0?yaprak(s,sx,sy+62,124):'');
      },function(t,x,y){
        var i=M.floor((x-120)/a);
        if(t===0){s=-1;if(y>236){var q=tab[M.max(0,M.min(6,M.floor((x-20)/(920/7))))];if(yuva.indexOf(q)<0)s=q;}else if(i>=0&&i<n&&yuva[i]>=0){s=yuva[i];yuva[i]=-1;}if(s<0)return;}
        if(s<0)return;sx=x;sy=y;
        if(t===2){if(y<230&&i>=0&&i<n){yuva[i]=s;O.gurultu(.05,900,.5);}s=-1;}T.yz();
        if(t===2&&yuva.indexOf(-1)<0){if(yuva.join()===YP.join())K.oldu(T.r,K.gecti);else{K.hata(T.r);yuva=O.dizi(n,-1);K.a.sure(function(){if(K.acikMi(T.r))T.yz();},450);}}
      });
    }
  }};
  function sak(i){
    if(buyudu&&i===to){K.oda.is.filiz();return;}
    if(K.secili()==='o18tohum'){if(i!==to){O.ses('kotu');K.de('Tohum bu toprakta tutunamadı, yüzeye çıktı.');return;}K.kullan('o18tohum');ekili=i;O.gurultu(.2,700,.5);K.ciz();K.de('Tohum toprağa kondu.');return;}
    if(K.secili()==='o18su'){if(ekili!==i){K.de('Bu saksıda yalnız toprak var.');return;}K.kullan('o18su');elSu=0;
      if(suLt!==LT[to]){O.ses('kotu');K.de('Toprak suyu içti ama filiz boy atmadı.');return;}buyudu=true;O.ses('kazan');K.ciz();K.de('Filiz boy attı ve çiçek açtı.');return;}
    K.de(ekili===i?'Küçük bir filiz var.':'Saksıda toprak var, üstünde bir işaret.');
  }
  function cizelge(){return kutu(0,0,480,496,'url(#o18ahs)',12)+kutu(12,12,456,472,'#fbf5de',6)+kutu(12,12,456,64,'#3f8a5a',6)+yazi(240,56,34,'TOHUMLAR','#fffbe6')+DS.map(function(d,i){var y=92+i*98;return kutu(24,y,432,88,i%2?'#eef0cf':'#e3edc9',8)+tasi(44,y+8,.72,tane(d))+yol('M136 '+(y+44)+'h30M156 '+(y+34)+'l12 10-12 10',0,5,'#7a5a2c')+tasi(186,y+10,.68,yol('M8 30h84l-12 66H20z','url(#o18kil)')+kutu(2,12,96,22,'url(#o18kil)',5)+top(50,64,22,'#fff1d6')+sim(SA[i],50,64,32,'#7a3a18'))+(function(){var q=ZN.indexOf(i),f=q>0?LT[i]-LT[ZN[q-1]]:0;return sim('damla',q>0?288:302,y+44,q>0?46:56,'#2f9fd6')+(q>0?tasi(322,y+18,.52,tane(DS[ZN[q-1]]))+yazi(416,y+58,42,(f>0?'+ ':'− ')+M.abs(f),'#1f5a7a'):yazi(380,y+62,50,LT[i],'#1f5a7a'));})();}).join('');}
});

/* ---- 19. Gözlemevi ---- */
O.kacisOda(19,function(K){
  var z=K.z,yol=K.yol,kutu=K.kutu,top=K.top,yazi=K.yazi,yer=K.yer,tasi=K.tasi,W=K.W,H=K.H,TAU=M.PI*2;
  // Gezegen düzeneği: sekiz durak, yerler günlükteki cümlelerden çıkar
  var GZ=[{a:'Halkalı',b:'halkalıdan',c:'halkalının'},{a:'Çizgili',b:'çizgiliden',c:'çizgilinin'},{a:'Benekli',b:'benekliden',c:'beneklinin'},{a:'Aylı',b:'aylıdan',c:'aylının'}],k=z?4:3,gz=K.kar(sirali(4),k),gYer,gun,gs,duzen=false;
  function hepsi(){var l=[],i,v,s;for(i=0;i<M.pow(8,k);i++){s=[];v=i;for(var j=0;j<k;j++){s.push(v%8);v=v>>3;}l.push(s);}return l;}
  function gunluk(){
    var A=[],HP=hepsi(),SA=['','bir','iki','üç'];function e(m,t){if(t(gYer))A.push({m:m,t:t});}
    function f(p,q){return (p-q+8)%8;}var cp=O.rast(k);
    sirali(k).forEach(function(i){var a=GZ[gz[i]].a;
      if(i===cp){if(z<2){[1,2,3].forEach(function(d){e(a+', yıldızdan saat yönünde '+SA[d]+' durak ileride.',function(p){return p[i]===d;});});e(a+', tam yıldızın olduğu durakta.',function(p){return p[i]===0;});}e(a+', yıldızın tam karşısında.',function(p){return p[i]===4;});}
      if(z>1){e(a+', yıldızın hemen yanındaki duraklardan birinde.',function(p){return p[i]===1||p[i]===7;});e(a+', tam yıldızın olduğu durakta.',function(p){return p[i]===0;});}
      sirali(k).forEach(function(j){if(i===j)return;var g=GZ[gz[j]];
        [1,2,3].forEach(function(d){e(a+', '+g.b+' saat yönünde '+SA[d]+' durak ileride.',function(p){return f(p[i],p[j])===d;});});
        if(i<j){e(a+', '+g.c+' tam karşısında.',function(p){return f(p[i],p[j])===4;});if(z)e(a+' ile '+g.a.charAt(0).toLowerCase()+g.a.slice(1)+' yan yana duraklarda.',function(p){return f(p[i],p[j])===1||f(p[i],p[j])===7;});}});});
    if(z>1)A.sort(function(p,q){return (/ileride/.test(p.m)?1:0)-(/ileride/.test(q.m)?1:0)||O.rast(3)-1;});else A=O.karistir(A);
    var S=[],L=HP;A.forEach(function(q){if(L.length<2)return;var y=L.filter(q.t);if(y.length<L.length){L=y;S.push(q);}});if(L.length!==1)return null;
    for(var i=S.length-1;i>=0;i--){var d=S.slice(0,i).concat(S.slice(i+1));if(HP.filter(function(p){return d.every(function(q){return q.t(p);});}).length===1)S=d;}
    return S.length>=k&&S.length<=6?O.karistir(S):null;
  }
  do{gYer=K.kar(sirali(8),k);gun=gunluk();}while(!gun);
  do{gs=K.kar(sirali(8),k);}while(gs.some(function(v,i){return v===gYer[i];}));
  // Aynalar: ışık soldan girer, sağdaki kristale varacak. 0 "/", 1 "\"
  var MX=[6,7,8][z],MY=z?5:4,ayna,ay0,giris,cikis,kristal=false,isik=false;
  function iz(a){var x=-1,y=giris,dx=1,dy=0,P=[[-1,giris]],n=0;while(n++<300){x+=dx;y+=dy;if(x<0||y<0||x>=MX||y>=MY){P.push([x,y]);return{p:P,ok:x===MX&&y===cikis};}var v=a[y*MX+x];if(v>=0){P.push([x,y]);var t=dx;if(v){dx=dy;dy=t;}else{dx=-dy;dy=-t;}}}return{p:P,ok:false};}
  function aynaKur(){
    var n=[7,9,11][z],yr=K.kar(sirali(MX*MY),n),r,A;giris=O.rast(MY);ayna=O.dizi(MX*MY,-1);yr.forEach(function(i){ayna[i]=O.rast(2);});
    cikis=-9;r=iz(ayna);var s=r.p[r.p.length-1];if(s[0]!==MX||r.p.length-2<4+z)return false;cikis=s[1];
    // en az kaç ayna çevrilmeli: başlangıcı buna göre seç
    var iyi=[];for(var m=0;m<1<<n;m++){A=ayna.slice();yr.forEach(function(i,j){if(m>>j&1)A[i]=1-A[i];});if(iz(A).ok)iyi.push(m);}
    if(!iyi.length)return false;var ad=[];for(var d=0;d<40&&!ad.length;d++){m=O.rast(1<<n);var en=99;for(var q=0;q<iyi.length&&en>2+z;q++){var b=0,v=m^iyi[q];while(v){b++;v&=v-1;}if(b<en)en=b;}if(en>=3+z)ad.push(m);}
    if(!ad.length)return false;m=ad[0];yr.forEach(function(i,j){if(m>>j&1)ayna[i]=1-ayna[i];});ay0=ayna.slice();return true;
  }
  while(!aynaKur()){}
  // Atlas: altı takımyıldız, her birinin bir amblemi var
  var AM=K.kar([['kartal','kartal'],['balik','balık'],['tac','taç'],['gemi','gemi'],['anahtar','anahtar'],['kule','kule']],6),L=4+M.min(z,1),TY,hd=O.rast(6),hd2=z>1?(hd+1+O.rast(5))%6:-1,LV=K.kar(sirali(6),6),lDon=LV.map(function(){return z>1?O.rast(4)*2:0;});
  function kesis(a,b,c,d){function s(p,q,r){return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);}return s(a,b,c)*s(a,b,d)<0&&s(c,d,a)*s(c,d,b)<0;}
  function sekilUret(){for(;;){var P=[],t=0;while(P.length<L&&t++<200){var a=M.random()*TAU,r=100*M.sqrt(M.random()),q=[M.cos(a)*r,M.sin(a)*r];if(P.every(function(p){return uz(p,q)>=(L>5?58:66);}))P.push(q);}if(P.length<L)continue;
    var o=ort(P);P=P.map(function(p){return[p[0]-o[0],p[1]-o[1]];});if(P.some(function(p){return uz(p,[0,0])>100;}))continue;var ok=true;for(var i=0;i+1<L;i++){if(uz(P[i],P[i+1])>150)ok=false;for(var j=i+2;j+1<L;j++)if(kesis(P[i],P[i+1],P[j],P[j+1]))ok=false;}if(ok)return P;}}
  function uz(p,q){return M.sqrt((p[0]-q[0])*(p[0]-q[0])+(p[1]-q[1])*(p[1]-q[1]));}
  function ort(P){var x=0,y=0;P.forEach(function(p){x+=p[0];y+=p[1];});return[x/P.length,y/P.length];}
  function cev(p,d){var a=d*M.PI/4,c=M.cos(a),s=M.sin(a);return[p[0]*c-p[1]*s,p[0]*s+p[1]*c];}
  function fark(A,B){var en=1e9;for(var d=0;d<8;d++){var u=0;A.forEach(function(p){var c=cev(p,d),b=1e9;B.forEach(function(q){b=M.min(b,uz(c,q));});u=M.max(u,b);});en=M.min(en,u);}return en;}
  TY=[];while(TY.length<6){var yeni=sekilUret();if(TY.every(function(t){return fark(yeni,t.p)>34&&fark(t.p,yeni)>34;})&&[1,2,3,4,5,6,7].every(function(d){return M.max.apply(0,yeni.map(function(p){var c=cev(p,d);return M.min.apply(0,yeni.map(function(q){return uz(c,q);}));}))>24;}))TY.push({p:yeni});}
  var OL=.82;
  TY.forEach(function(t){t.no=K.kar(sirali(L),L);t.ev=O.dizi(L,function(){return O.rast(6);});t.don=O.rast(8);
    // evre simgesi, öteki yıldızlardan en uzak yana konur
    var kon=[];t.ek=t.p.map(function(p,i){var en=-1,iyi;for(var a=0;a<16;a++){var q=[p[0]+M.cos(a*TAU/16)*37,p[1]+M.sin(a*TAU/16)*37],u=1e9;t.p.forEach(function(r,j){if(j!==i)u=M.min(u,uz(q,r));});kon.forEach(function(r){u=M.min(u,uz(q,r));});if(uz(q,[0,0])>124)u-=60;if(u>en){en=u;iyi=q;}}kon.push(iyi);return iyi;});});
  // Kapı tekerleri: h hangi amblemin takımyıldızı, n çevresindeki nokta sayısı. En zor hâlde kapı iki takımyıldızı birden ister
  var TK=z>1?K.kar(sirali(L),3).sort().map(function(i){return{h:0,n:i};}).concat(K.kar(sirali(L),3).sort().map(function(i){return{h:1,n:i};})):O.dizi(L,function(i){return{h:0,n:i};}),TS=TK.length,
      kod=TK.map(function(q){var t=TY[q.h?hd2:hd];return t.ev[t.no.indexOf(q.n)];}),teker;do{teker=O.dizi(TS,function(){return O.rast(6);});}while(teker.some(function(v,i){return v===kod[i];}));
  // Gökyüzü: aranan takımyıldız ve benzerleri
  var gokte=(z>1?[hd,hd2]:[hd]).concat(K.kar(sirali(6).filter(function(i){return i!==hd&&i!==hd2;}),z>1?2:1+z)),gYerleri,tek;
  function gokKur(){var P=[];for(var i=0;i<gokte.length;i++){var t=0,q;do{q=[125+O.rast(710),122+O.rast(252)];}while(t++<300&&!P.every(function(p){return uz(p,q)>212;}));if(t>300)return null;P.push(q);}return P;}
  do{gYerleri=gokKur();}while(!gYerleri);
  tek=[];O.dizi(400,function(){var q=[24+O.rast(912),20+O.rast(456)];if(tek.length<44&&gYerleri.every(function(p){return uz(p,q)>116;})&&tek.every(function(p){return uz(p,q)>26;}))tek.push(q);});
  var elde=-1,takili=-1,lx=480,ly=248,ld=0,oturdu=false;
  K.esya('o19kristal','Kristal','<path d="M50 4l32 22v44L50 96 18 70V26z" fill="#6fd8e8"/><path d="M50 4l32 22-20 14H38L18 26z" fill="#d6fbff"/><path d="M38 40h24l-12 56z" fill="#a6eef6"/><path d="M18 26l20 14 12 56-32-26z" fill="#3fb2cc"/><path d="M50 4l32 22v44L50 96 18 70V26z" fill="none" stroke="#1d6f88" stroke-width="4"/>');
  K.esya('o19levha','Cam levha','<circle cx="50" cy="50" r="42" fill="#9fdcec" opacity=".45"/><circle cx="50" cy="50" r="42" fill="none" stroke="#d9a93c" stroke-width="8"/><path d="M28 62l16-28 20 14 12-18" stroke="#eafcff" stroke-width="3" fill="none"/><circle cx="28" cy="62" r="5" fill="#fff"/><circle cx="44" cy="34" r="5" fill="#fff"/><circle cx="64" cy="48" r="5" fill="#fff"/><circle cx="74" cy="32" r="5" fill="#fff"/>');

  /* çizimler */
  function evre(e,x,y,r){ // 0 yeni, 1 sağ hilal, 2 sağ yarım, 3 dolun, 4 sol yarım, 5 sol hilal
    var s=top(x,y,r,'#1a2440',' stroke="#e9d9a0" stroke-width="'+f1(r*.13)+'"'),q=r*.84;if(e===3)return s+top(x,y,q,'#fff3c4')+top(x-q*.3,y-q*.2,q*.2,'#e0cc90')+top(x+q*.3,y+q*.3,q*.14,'#e0cc90');if(!e)return s;
    var g=e<3?1:0;return s+'<path d="M'+f1(x)+' '+f1(y-q)+'A'+f1(q)+' '+f1(q)+' 0 0 '+g+' '+f1(x)+' '+f1(y+q)+(e===2||e===4?'z':'A'+f1(q*1.25)+' '+f1(q*1.25)+' 0 0 '+(1-g)+' '+f1(x)+' '+f1(y-q)+'z')+'" fill="#fff3c4"/>';}
  function gezegen(g,x,y,r){var c=[['#f3cf8a','#b9742c'],['#ffb07a','#b2452c'],['#a6e39a','#2f7d5a'],['#9cc8ff','#2f57a8']][g],s=top(x,y,r,'url(#o19g'+g+')');
    if(g===1)s+=[-.45,0,.45].map(function(h){var w=M.sqrt(1-h*h)*r*.96;return yol('M'+f1(x-w)+' '+f1(y+h*r)+'q'+f1(w)+' '+f1(r*.22)+' '+f1(w*2)+' 0','none',r*.17,c[1]);}).join('');
    if(g===2)s+=[[-.4,-.35,.2],[.35,-.45,.14],[.1,.1,.26],[-.5,.35,.15],[.5,.4,.18]].map(function(q){return top(f1(x+q[0]*r),f1(y+q[1]*r),f1(q[2]*r),c[1]);}).join('');
    if(g===0)s+=yol('M'+f1(x-r*.95)+' '+f1(y+r*.05)+'C'+f1(x-r*2.6)+' '+f1(y+r*1.1)+' '+f1(x+r*1.4)+' '+f1(y+r*.7)+' '+f1(x+r*.98)+' '+f1(y-r*.15)+'','none',0)+grup('rotate(-16 '+x+' '+y+')','<path d="M'+f1(x-r*.92)+' '+f1(y-r*.1)+'A'+f1(r*1.6)+' '+f1(r*.5)+' 0 1 0 '+f1(x+r*.92)+' '+f1(y-r*.1)+'" fill="none" stroke="#ffe9b8" stroke-width="'+f1(r*.2)+'"/>');
    if(g===3)s+=yol('M'+f1(x-r*.6)+' '+f1(y-r*.1)+'q'+f1(r*.5)+'-'+f1(r*.4)+' '+f1(r)+' 0t'+f1(r*.4)+' '+f1(r*.2),'none',r*.14,'#dcecff')+top(f1(x+r*1.15),f1(y-r*.95),f1(r*.36),'#f2efe2')+top(f1(x+r*1.05),f1(y-r*1.02),f1(r*.1),'#b9b4a0');
    return s+oval(f1(x-r*.35),f1(y-r*.45),f1(r*.24),f1(r*.14),'#fff',' opacity=".6"');}
  function duzenek(cx,cy,R,b,p){ // b: basıklık
    var s='';for(var i=0;i<8;i++){var a=i*TAU/8,X=cx+M.sin(a)*R,Y=cy-M.cos(a)*R*b;s+=yol('M'+cx+' '+cy+'L'+f1(X)+' '+f1(Y),0,R*.008,'rgba(255,224,150,.4)');}
    for(i=0;i<k;i++){var q=R*(.38+.5*i/(k-1));s+=oval(cx,cy,q,q*b,'none',' stroke="#7a5410" stroke-width="'+R*.04+'"')+oval(cx,cy,q,q*b,'none',' stroke="#e2b64c" stroke-width="'+R*.02+'"');}
    for(i=0;i<8;i++){a=i*TAU/8;X=cx+M.sin(a)*R;Y=cy-M.cos(a)*R*b;s+=i?top(f1(X),f1(Y),R*.035,'#e2b64c'):sim('yildiz',X,Y,R*.2,'#ffe08a',' stroke="#7a5410" stroke-width="5"');}
    s+=top(cx,cy,R*.36,'url(#o19gun)')+top(cx,cy,R*.13,'#ffd75a')+top(cx-R*.04,cy-R*.04,R*.04,'#fffbe0');
    return s+p.map(function(v,i){var q=R*(.38+.5*i/(k-1)),a=v*TAU/8;return gezegen(gz[i],f1(cx+M.sin(a)*q),f1(cy-M.cos(a)*q*b),f1(R*(b<1?.1:.092)));}).join('');
  }
  function aynalar(c){
    var s=kutu(-c*.06,-c*.06,c*(MX+.12),c*(MY+.12),'#0c1626',c*.08),r=iz(ayna),i,d='';for(i=0;i<MX*MY;i++)s+=kutu(f1(i%MX*c+c*.03),f1(M.floor(i/MX)*c+c*.03),f1(c*.94),f1(c*.94),(i%MX+M.floor(i/MX))%2?'#1b3050':'#16283f',c*.05);
    r.p.forEach(function(p,j){var u=p[0]<0?-.5:p[0]>=MX?MX+.1:p[0]+.5,v=p[1]<0?-.12:p[1]>=MY?MY+.12:p[1]+.5;d+=(j?'L':'M')+f1(u*c)+' '+f1(v*c);});
    ayna.forEach(function(v,i){if(v<0)return;var x=(i%MX+.5)*c,y=(M.floor(i/MX)+.5)*c,q=c*.32,e=v?1:-1;s+=top(f1(x),f1(y),c*.44,'#0c1626')+top(f1(x),f1(y),c*.42,'url(#o19pir)')+top(f1(x),f1(y),c*.36,'#223a5c')+yol('M'+f1(x-q)+' '+f1(y-q*e)+'L'+f1(x+q)+' '+f1(y+q*e),0,c*.15,'#0c1626')+yol('M'+f1(x-q)+' '+f1(y-q*e)+'L'+f1(x+q)+' '+f1(y+q*e),0,c*.1,'#cfe6f6');});
    s+=yol(d,'none',c*.17,'rgba(255,232,150,.2)')+yol(d,'none',c*.09,'rgba(255,232,150,.45)')+yol(d,'none',c*.035,'#fffbe2');
    var ky=(cikis+.5)*c;return s+(kristal?grup('translate('+f1(MX*c+c*.02)+' '+f1(ky-c*.4)+') scale('+c*.008+')',(r.ok?top(50,50,90,'url(#o19gun)'):'')+K.ESYA.o19kristal[1]):'')+grup('translate('+f1(-c*.86)+' '+f1((giris+.5)*c)+')',top(0,0,c*.34,'url(#o19pir)')+top(0,0,c*.24,'#fffbe2')+yol('M'+c*.24+' -'+c*.12+'h'+c*.16+'v'+c*.24+'h-'+c*.16+'z','url(#o19pir)'));
  }
  function takim(i,x,y,b,d,cizgi,c){var P=TY[i].p.map(function(p){var q=cev(p,d);return[f1(x+q[0]*b),f1(y+q[1]*b)];});return (cizgi?yol('M'+P.map(function(p){return p.join(' ');}).join('L'),'none',3,c||'#8fb4e8'):'')+P.map(function(p){return top(p[0],p[1],14*M.max(b,.6),'rgba(255,255,255,.16)')+top(p[0],p[1],7.5*M.max(b,.6),'#fffbe6');}).join('');}
  function levha(i,x,y,r,b,d,cizgi){return top(x+3,y+5,r,'#000',' opacity=".35"')+top(x,y,r,'#123a56')+top(x,y,r,'url(#o19cam)')+top(x,y,r,'none',' stroke="url(#o19pir)" stroke-width="'+f1(r*.09)+'"')+takim(i,x,y,b,d,cizgi,'#9fdcec')+yol('M'+f1(x-r*.66)+' '+f1(y-r*.3)+'q'+f1(r*.2)+'-'+f1(r*.4)+' '+f1(r*.56)+'-'+f1(r*.44),'none',r*.05,'rgba(255,255,255,.5)');}
  function kapiCiz(x,y){ // 190x360
    var s=yol('M'+(x-18)+' '+(y+376)+'V'+(y+84)+'a113 113 0 0 1 226 0v292z','url(#o19pir)')+yol('M'+(x-6)+' '+(y+376)+'V'+(y+86)+'a101 101 0 0 1 202 0v290z','#0f1c30')+yol('M'+x+' '+(y+372)+'V'+(y+88)+'a95 95 0 0 1 190 0v284z','url(#o19kap)');
    s+=yol('M'+(x+95)+' '+(y+4)+'v368','none',4,'#0f1c30')+top(x+95,y+96,58,'#0f1c30')+top(x+95,y+96,54,'url(#o19pir)')+top(x+95,y+96,46,'#122848')+O.dizi(12,function(i){var a=i*TAU/12;return yol('M'+f1(x+95+M.sin(a)*36)+' '+f1(y+96-M.cos(a)*36)+'L'+f1(x+95+M.sin(a)*44)+' '+f1(y+96-M.cos(a)*44),0,3,'#e2b64c');}).join('')+evre(1,x+95,y+96,28);
    s+=kutu(x+8,y+186,174,72,'#0f1c30',8)+kutu(x+11,y+189,168,66,'url(#o19pir)',7)+kutu(x+16,y+194,158,56,'#122848',5);var w=150/TS;teker.forEach(function(v,i){s+=evre(v,f1(x+20+w*(i+.5)),y+222,M.min(14,w/2-1.5));});
    return s+[290,330].map(function(h){return kutu(x+16,y+h,68,26,'none',4,' stroke="#0f1c30" stroke-width="3"')+kutu(x+106,y+h,68,26,'none',4,' stroke="#0f1c30" stroke-width="3"');}).join('')+top(x+84,y+278,6,'#e2b64c')+top(x+106,y+278,6,'#e2b64c');
  }
  function teleskop(){ // yatay, namlu sağa; merkez 0,0
    return kutu(-250,-26,70,52,'url(#o19tup)',6)+kutu(-284,-17,40,34,'#1a2230',6)+kutu(-296,-22,16,44,'url(#o19tup)',5)+kutu(-186,-46,250,92,'url(#o19tup)',8)+kutu(60,-58,230,116,'url(#o19tup)',6)+kutu(286,-72,70,144,'url(#o19tup)',8)+oval(356,0,20,72,'#7a5410')+oval(356,0,15,62,'#1c3f66')+oval(353,-14,8,34,'#8fd0ff',' opacity=".7"')+[[-190,96],[-60,104],[58,124],[180,124],[282,152]].map(function(q){return kutu(q[0],-q[1]/2,14,q[1],'#6d4a10',3)+kutu(q[0]+2,-q[1]/2,4,q[1],'#ffeeb0',2,' opacity=".8"');}).join('')+kutu(-150,-74,190,22,'url(#o19tup)',8)+kutu(-164,-70,18,14,'#1a2230',3)+kutu(-110,-54,12,12,'#6d4a10')+kutu(0,-54,12,12,'#6d4a10')+kutu(-180,-40,240,8,'#fff8d0',4,' opacity=".45"')+kutu(66,-50,214,9,'#fff8d0',4,' opacity=".45"')+O.dizi(8,function(i){return top(80+i*27,46,3,'#6d4a10');}).join('');}
  function disli(x,y,r,n){return O.dizi(n,function(i){return grup('rotate('+f1(i*360/n)+' '+x+' '+y+')',kutu(x-r*.09,y-r*1.12,r*.18,r*.24,'#a87a24',2));}).join('')+top(x,y,r,'url(#o19pir)')+top(x,y,r*.72,'#1b2c46')+O.dizi(5,function(i){return grup('rotate('+i*72+' '+x+' '+y+')',kutu(x-r*.07,y-r*.8,r*.14,r*.8,'#c9983a'));}).join('')+top(x,y,r*.22,'url(#o19pir)');}

  return{gizli:{z:z,k:k,gYer:gYer,gs:gs,gun:gun,hepsi:hepsi,MX:MX,MY:MY,ayna:ayna,iz:iz,giris:giris,cikis:cikis,AM:AM,hd:hd,hd2:hd2,TS:TS,ZOR:z>1,LV:LV,TY:TY,L:L,fark:fark,gYerleri:gYerleri,gokte:gokte,kod:kod,teker:teker},ad:'Gözlemevi',giris:'Kubbe açık kalmış, gökyüzü pırıl pırıl.',
  ciz:function(){
    var s='<defs>'+ra('o19kub',[[0,'#3a5c84'],[.45,'#223a5e'],[1,'#0d1830']],'cx=".5" cy=".95" r="1"')+dg('o19gok',[[0,'#0a0e2a'],[.45,'#1d2560'],[.8,'#4a3f8a'],[1,'#8a6aa8']])+dg('o19pir',[[0,'#fbe6a2'],[.35,'#d9a93c'],[.65,'#8f6414'],[1,'#d9a93c']],'x2="1" y2="1"')+dg('o19tup',[[0,'#8f6414'],[.18,'#fbe6a2'],[.4,'#d9a93c'],[.75,'#8a5c12'],[1,'#4a3008']])+dg('o19kap',[[0,'#1f4a5e'],[.5,'#2c6a80'],[1,'#163546']],'x2="1" y2="0"')+dg('o19duv',[[0,'#24466a'],[1,'#142a46']])+ra('o19yer',[[0,'#4a6a8a'],[.6,'#2a4260'],[1,'#141f34']],'cx=".5" cy=".3" r=".8"')+dg('o19ah',[[0,'#8a5630'],[1,'#4a2a16']])+dg('o19sut',[[0,'#1b2b44'],[.35,'#5a7698'],[.6,'#3a5474'],[1,'#121d30']],'x2="1" y2="0"')+dg('o19cam',[[0,'#d6f6ff',.4],[.5,'#d6f6ff',.05],[1,'#d6f6ff',.2]],'x2="1" y2="1"')+
      ra('o19gun',[[0,'#fff0a0',.9],[.4,'#ffc84a',.35],[1,'#ffb02a',0]])+ra('o19lam',[[0,'#ffd98a',.5],[1,'#ffb04a',0]])+ra('o19sam',[[0,'#cfd6ff',.5],[1,'#9a8ae0',0]])+dg('o19huz',[[0,'#cfe0ff',.3],[1,'#cfe0ff',0]])+[['#ffe3ae','#c98434'],['#ffc49a','#d2603a'],['#c9f2b8','#4a9a6a'],['#bcdcff','#3a68c0']].map(function(c,i){return ra('o19g'+i,[[0,c[0]],[1,c[1]]],'cx=".35" cy=".3" r=".8"');}).join('')+
      '<clipPath id="o19yar"><path d="M716-10H1016Q1012 210 936 400H806Q770 190 716-10z"/></clipPath></defs>';
    // kubbe
    s+=kutu(0,0,W,520,'url(#o19kub)');
    s+=O.dizi(15,function(i){var a=(i-7)*.225,x=700+M.sin(a)*1150,y=-60+(1-M.cos(a))*40;return yol('M'+f1(700+(i-7)*8)+' -60Q'+f1(700+(i-7)*62)+' 120 '+f1(700+(i-7)*112)+' 470','none',7,'#14243e')+yol('M'+f1(704+(i-7)*8)+' -60Q'+f1(704+(i-7)*62)+' 120 '+f1(704+(i-7)*112)+' 470','none',2,'#5f86b0');}).join('')+[90,220,350].map(function(y,i){return yol('M-20 '+(y+90-i*18)+'Q700 '+(y-90+i*30)+' 1420 '+(y+90-i*18),'none',5,'#14243e')+yol('M-20 '+(y+94-i*18)+'Q700 '+(y-86+i*30)+' 1420 '+(y+94-i*18),'none',1.6,'#5f86b0');}).join('');
    // açıklık
    s+=yol('M700-10H1034Q1030 220 950 414H792Q756 200 700-10z','#0b1526')+'<g clip-path="url(#o19yar)">'+kutu(700,-10,340,430,'url(#o19gok)')+grup('rotate(24 870 180)',oval(870,180,60,270,'url(#o19sam)')+oval(880,150,30,220,'url(#o19sam)')+oval(860,240,26,120,'url(#o19sam)'))+O.dizi(90,function(i){return top(720+i*97%310,i*53%410,1+i%4*.6,['#fff','#ffe9b8','#cfe0ff'][i%3],' opacity="'+(.45+i%5*.12)+'"');}).join('')+[[790,60],[960,96],[850,190],[930,300]].map(function(q,i){return (i<2?sinif('kc-titre',yol('M'+q[0]+' '+(q[1]-13)+'l3 10 10 3-10 3-3 10-3-10-10-3 10-3z','#fff')):yol('M'+q[0]+' '+(q[1]-11)+'l2 9 9 2-9 2-2 9-2-9-9-2 9-2z','#fff'));}).join('')+yol('M806 420v-34q30-22 60-8t70-10v52z','#0f1834')+'</g>'+yol('M716-10Q770 190 806 400H936Q1012 210 1016-10','none',9,'url(#o19pir)')+yol('M716-10Q770 190 806 400H936Q1012 210 1016-10','none',2.5,'#fff0b0');
    // kornişle duvar
    s+=kutu(0,464,W,206,'url(#o19duv)')+kutu(0,452,W,20,'url(#o19pir)')+kutu(0,456,W,4,'#fff6d0',0,' opacity=".6"')+kutu(0,472,W,14,'#000',0,' opacity=".3"')+O.dizi(8,function(i){return kutu(14+i*182,500,150,140,'#0f2038',6)+kutu(18+i*182,504,142,132,'url(#o19duv)',5)+sim(['yildiz','ay'][i%2],89+i*182,570,46,'#3a6490');}).join('')+kutu(0,654,W,16,'#0c1626');
    // zemin mozaiği
    s+=kutu(0,670,W,190,'url(#o19yer)')+oval(700,790,520,104,'#1b2c46')+oval(700,790,506,98,'none',' stroke="#d9a93c" stroke-width="5"')+oval(700,790,430,80,'none',' stroke="#d9a93c" stroke-width="2.5"')+O.dizi(16,function(i){var a=i*TAU/16,b=i%2?300:420,u=a+.2,v=a-.2;return '<path d="M700 790L'+f1(700+M.cos(u)*130)+' '+f1(790+M.sin(u)*25)+'L'+f1(700+M.cos(a)*b)+' '+f1(790+M.sin(a)*b*.186)+'z" fill="#d9b45a"/><path d="M700 790L'+f1(700+M.cos(v)*130)+' '+f1(790+M.sin(v)*25)+'L'+f1(700+M.cos(a)*b)+' '+f1(790+M.sin(a)*b*.186)+'z" fill="#7a5a20"/>';}).join('');
    s+=sus(yol('M806 404H936L1010 860H560z','url(#o19huz)'));
    // duvarda ışıyan amblem
    if(isik)s+=yer('amblem',(z>1?[[hd,1112,176,'I'],[hd2,1112,340,'II']]:[[hd,1105,300,'']]).map(function(q){return top(q[1],q[2],118,'url(#o19gun)')+top(q[1],q[2],68,'rgba(255,240,170,.16)',' stroke="#ffe9a0" stroke-width="4"')+sim(AM[q[0]][0],q[1],q[2],86,'#fff3b8')+(q[3]?top(q[1]+62,q[2]-46,24,'#7a5410')+yazi(q[1]+62,q[2]-36,28,q[3],'#fff6d0'):'');}).join(''))+sus(yol('M842 690L1044 262 1160 350z','rgba(255,236,160,.13)'));
    // kapı
    s+=yer('kapi',kapiCiz(1190,316)+oval(1285,700,130,12,'#000',' opacity=".45"'));
    // levha dolabı
    s+=oval(1062,716,112,12,'#000',' opacity=".45"')+yer('dolap',kutu(962,488,196,224,'url(#o19ah)',8)+kutu(954,480,212,16,'#a86c3c',5)+kutu(972,502,176,196,'#241208',4)+kutu(972,594,176,10,'#8a5630')+kutu(972,690,176,10,'#8a5630')+LV.map(function(v,i){return v===elde||v===takili?'':levha(v,1002+i%3*58,550+M.floor(i/3)*98,25,.17,lDon[i],!z);}).join('')+yol('M974 504h60l-60 90z','rgba(214,246,255,.12)'));
    // teleskop
    s+=oval(640,762,190,22,'#000',' opacity=".5"')+yer('teleskop',oval(640,748,170,26,'#0c1626')+oval(640,740,170,26,'url(#o19sut)')+oval(640,736,150,20,'#3a5474')+yol('M584 736l24-190h64l24 190z','url(#o19sut)')+yol('M590 700h100M598 640h84','none',5,'#d9a93c')+disli(640,540,62,16)+grup('translate(640 500) rotate(-46)',kutu(-110,20,16,120,'url(#o19pir)',5)+kutu(-128,126,52,44,'#2a3c56',8)+teleskop())+kutu(612,476,56,70,'url(#o19pir)',12)+top(640,510,18,'#1b2c46')+top(640,510,10,'#e2b64c')+(takili>=0?top(462,690,20,'#9fdcec',' stroke="#d9a93c" stroke-width="5"'):''));
    // gezegen düzeneği
    s+=oval(200,748,140,15,'#000',' opacity=".5"')+yer('duzenek',kutu(40,360,320,350,'transparent')+yol('M168 520h64l14 180 46 40H108l46-40z','url(#o19ah)')+yol('M172 524h14l-14 176-38 34h-18l44-40z','rgba(255,220,170,.25)')+kutu(150,612,100,56,duzen?'#0c0a10':'#6d3f20',5,' stroke="#d9a93c" stroke-width="4"')+(duzen?kutu(142,650,116,30,'#8a5630',4)+top(200,666,6,'#e2b64c'):top(200,640,7,'#e2b64c'))+oval(200,520,60,14,'url(#o19pir)')+kutu(194,440,12,80,'url(#o19pir)')+duzenek(200,440,160,.42,gs));
    // günlük sehpası
    s+=oval(398,744,64,9,'#000',' opacity=".45"')+yer('gunluk',kutu(344,560,110,130,'transparent')+kutu(348,628,100,12,'#a86c3c',3)+yol('M362 640l-8 100M434 640l8 100M370 700h56',0,9,'#5d3418')+yol('M350 626l10-34q20-10 38 0 20-10 38 0l10 34q-26-8-48 0-24-8-48 0z','#f4ead0',3,'#8a6a42')+yol('M398 592v34M366 602l22-2M364 612l24-2M410 600l22 2M412 610l22 2',0,2.6,'#8a6a42')+top(398,570,34,'url(#o19lam)'));
    // aynalı masa (önde)
    var c=30;s+=oval(840,846,200,14,'#000',' opacity=".5"')+yer('masa',kutu(700,664,300,180,'transparent')+yol('M720 700H966L1000 806H686z','url(#o19ah)')+yol('M686 806h314v16H686z','#5d3418')+yol('M704 822v30M982 822v30',0,16,'#4a2a16')+grup('translate('+f1(843-c*MX*.86/2)+' 708) scale(.86 '+f1(6/MY*.5)+')',aynalar(c)));
    // atlas kürsüsü (önde)
    s+=oval(500,846,110,12,'#000',' opacity=".5"')+yer('atlas',kutu(410,716,180,136,'transparent')+yol('M480 790h40l10 56h-60z','#5d3418')+yol('M408 800l28-70h128l28 70z','#6d3f20')+yol('M420 790l22-62q30-12 58 0 28-12 58 0l22 62q-40-14-80 0-40-14-80 0z','#142a56',3,'#d9a93c')+yol('M500 728v62','none',3,'#d9a93c')+[[448,744],[470,758],[452,774],[520,746],[546,752],[534,772]].map(function(q){return top(q[0],q[1],3.4,'#fff3c4');}).join('')+yol('M448 744l22 14-18 16M520 746l26 6-12 20','none',1.6,'#8fb4e8'));
    // lambalar
    s+=[[60,540],[1180,250]].map(function(q,i){return i?'':sus(top(q[0],q[1],120,'url(#o19lam)'))+kutu(q[0]-5,q[1],10,40,'url(#o19pir)',3)+oval(q[0],q[1]-10,20,26,'#fff0c0')+yol('M'+(q[0]-22)+' '+(q[1]-10)+'a22 28 0 0 1 44 0v14h-44z','none',4,'#d9a93c');}).join('');
    return sahne(s);
  },
  is:{
    gunluk:function(){var h=136+gun.length*50;tuval(K,'Günlük',960,h,function(){return kutu(0,0,960,h,'#5d3418',12)+yol('M14 14Q240 2 480 16 720 2 946 14V'+(h-14)+'Q720 '+(h-26)+' 480 '+(h-10)+' 240 '+(h-26)+' 14 '+(h-14)+'z','#f4ead0')+kutu(150,82,660,3,'#c9b48a')+yazi(480,66,32,'Gezegen düzeneğinin bu geceki hali','#1f4a6a')+gun.map(function(q,i){return yazi(480,130+i*50,30,q.m,'#3a2a1c');}).join('');});},
    duzenek:function(){
      if(duzen){K.de('Düzeneğin çekmecesi boş.');return;}
      var s=-1,cx=480,cy=248,R=218,T=tuval(K,'Gezegen düzeneği',960,496,function(){return kutu(0,0,960,496,'url(#o19duv)',14)+disli(110,120,74,16)+disli(196,216,46,12)+disli(850,380,74,16)+disli(764,284,46,12)+O.dizi(40,function(i){return top(i*211%940+10,i*97%480+8,1.6,'#cfe0ff',' opacity=".5"');}).join('')+top(cx,cy,R+26,'#0c1626')+top(cx,cy,R+22,'#14284a',' stroke="url(#o19pir)" stroke-width="7"')+duzenek(cx,cy,R,1,gs);},function(t,x,y){
        if(t===0){s=-1;var en=62;gs.forEach(function(v,i){var q=R*(.38+.5*i/(k-1)),a=v*TAU/8,u=uz([x,y],[cx+M.sin(a)*q,cy-M.cos(a)*q]);if(u<en){en=u;s=i;}});return;}
        if(s<0)return;if(uz([x,y],[cx,cy])>20){var v=(M.round(M.atan2(x-cx,cy-y)/TAU*8)+8)%8;if(v!==gs[s]){gs[s]=v;O.gurultu(.05,1300,.4);T.yz();}}
        if(t===2){s=-1;if(gs.join()===gYer.join())K.oldu(T.r,function(){duzen=true;K.ver('o19kristal');K.ciz();});}
      });
    },
    masa:function(){
      if(!kristal){if(!K.kullan('o19kristal')){K.de('Masanın kenarındaki altıgen yuva boş.');return;}kristal=true;K.ciz();}
      if(isik){K.de('Işık kristalden duvara vuruyor.');return;}
      var c=[108,92,92][z],ox=(960-c*MX)/2,oy=(496-c*MY)/2,T=tuval(K,'Aynalı masa',960,496,function(){return kutu(0,0,960,496,'url(#o19ah)',14)+kutu(8,8,944,480,'none',10,' stroke="#d9a93c" stroke-width="4"')+tasi(ox,oy,1,aynalar(c));},function(t,x,y){
        if(t)return;var a=M.floor((x-ox)/c),b=M.floor((y-oy)/c),i=b*MX+a;if(a<0||b<0||a>=MX||b>=MY||ayna[i]<0)return;ayna[i]=1-ayna[i];O.nota(520,.06);T.yz();
        if(iz(ayna).ok)K.oldu(T.r,function(){isik=true;K.ciz();K.de('Kristal parladı, kubbenin duvarında '+(z>1?'iki':'bir')+' şekil belirdi.');});});
    },
    amblem:function(){K.de(z>1?'Duvarda ışıktan iki şekil var: birinci '+AM[hd][1]+', ikinci '+AM[hd2][1]+'.':'Duvarda ışıktan bir '+AM[hd][1]+' var.');},
    atlas:function(){tuval(K,'Yıldız atlası',960,496,function(){return kutu(0,0,960,496,'#6d3f20',12)+kutu(12,10,936,476,'#142a56',6)+kutu(476,10,8,476,'#0b1a38')+kutu(22,20,444,456,'none',4,' stroke="#d9a93c" stroke-width="2.5"')+kutu(494,20,444,456,'none',4,' stroke="#d9a93c" stroke-width="2.5"')+sirali(6).map(function(i){var x=[96,246,392][i%3],X=(i<3?0:472)+[130,358,244][i%3],Y=i%3===2?364:132;return top(X,Y,104,'#0f2148',' stroke="#5a7cc0" stroke-width="2"')+sim(AM[i][0],X,Y,176,'#2f4f92',' opacity=".75"')+takim(i,X,Y,.9,0,true)+top(X-92,Y+(i%3===2?74:-82),24,'#d9a93c')+sim(AM[i][0],X-92,Y+(i%3===2?74:-82),32,'#142a56');}).join('');});},
    dolap:function(){
      tuval(K,'Cam levhalar',960,480,function(){return kutu(0,0,960,480,'url(#o19ah)',12)+kutu(14,14,932,452,'#241208',6)+[232,452].map(function(y){return kutu(14,y,932,14,'#8a5630')+kutu(14,y,932,4,'#d09a6a');}).join('')+LV.map(function(v,i){return v===takili||v===elde?'':levha(v,160+i%3*320,124+M.floor(i/3)*222,102,.78,lDon[i],!z);}).join('');},function(t,x,y){
        if(t)return;var i=M.max(0,M.min(2,M.floor(x/320)))+(y>236?3:0);if(LV[i]===takili||LV[i]===elde)return;var eski=elde;elde=LV[i];K.kapat();if(eski<0)K.ver('o19levha');else K.de('Eldeki levha değiştirildi.');});
    },
    teleskop:function(){
      if(K.kullan('o19levha')){takili=elde;elde=-1;lx=480;ly=248;do{ld=O.rast(8);}while(gokte.indexOf(takili)>=0&&ld===TY[takili].don);oturdu=false;K.ciz();K.de('Levha merceğin önüne oturdu.');}
      var bx,by,ox,oy,tut=false,T=tuval(K,'Teleskop',960,496,function(){
        var s=kutu(0,0,960,496,'url(#o19pir)',60)+kutu(12,12,936,472,'#0c1626',52)+kutu(16,16,928,464,'url(#o19gok)',48)+oval(300,200,260,70,'url(#o19sam)')+oval(660,300,240,80,'url(#o19sam)')+tek.map(function(q,i){return top(q[0],q[1],1.6+i%4*.8,['#fff','#ffe9b8','#cfe0ff'][i%3],' opacity=".7"');}).join('');
        gokte.forEach(function(g,j){var t=TY[g];s+=t.p.map(function(p,i){var q=cev(p,t.don),X=f1(gYerleri[j][0]+q[0]*OL),Y=f1(gYerleri[j][1]+q[1]*OL),m=t.no[i]+1;return top(X,Y,7,'#fffbe6')+O.dizi(m,function(u){var a=u*TAU/m-M.PI/2;return top(f1(X+M.cos(a)*15),f1(Y+M.sin(a)*15),3.4,'#ffd75a');}).join('');}).join('');});
        if(takili>=0){var t=TY[takili],P=t.p.map(function(p){var q=cev(p,ld);return[f1(lx+q[0]*OL),f1(ly+q[1]*OL)];});s+=top(lx,ly,118,'#9fdcec',' opacity=".13"')+top(lx,ly,118,'none',' stroke="url(#o19pir)" stroke-width="8"')+yol('M'+P.map(function(p){return p.join(' ');}).join('L'),'none',oturdu?5:2.5,oturdu?'#ffe08a':'#9fdcec')+P.map(function(p){return top(p[0],p[1],11,'none',' stroke="#eafcff" stroke-width="2.5"');}).join('')+t.ek.map(function(p,i){var q=cev(p,ld);return evre(t.ev[i],f1(lx+q[0]*OL),f1(ly+q[1]*OL),13);}).join('');}
        return s;
      },function(t,x,y){
        if(takili<0)return;if(t===0){tut=uz([x,y],[lx,ly])<130;bx=x;by=y;ox=lx;oy=ly;return;}if(!tut)return;
        lx=M.max(80,M.min(880,ox+x-bx));ly=M.max(80,M.min(416,oy+y-by));oturdu=false;
        if(t===2){tut=false;if(M.abs(x-bx)+M.abs(y-by)<14){lx=ox;ly=oy;ld=(ld+1)%8;O.gurultu(.07,1500,.4);}
          gokte.forEach(function(g,j){if(g===takili&&ld===TY[g].don&&uz([lx,ly],gYerleri[j])<24){lx=gYerleri[j][0];ly=gYerleri[j][1];oturdu=true;O.nota(660,.2);O.nota(990,.3,.12);}});}
        T.yz();
      });
    },
    kapi:function(){
      var a=900/TS,T=tuval(K,'Kapının tekerleri',960,430,function(){return kutu(0,0,960,430,'url(#o19kap)',14)+kutu(8,8,944,414,'none',10,' stroke="url(#o19pir)" stroke-width="7"')+teker.map(function(v,i){var X=30+a*(i+.5),w=M.min(150,a-18),s=top(X,60,24,'#0f1c30')+top(X,60,6,'#fffbe6')+(z>1?yazi(X+(TK[i].h?44:40),72,34,['I','II'][TK[i].h],'#ffe08a'):'')+O.dizi(TK[i].n+1,function(u){var b=u*TAU/(TK[i].n+1)-M.PI/2;return top(f1(X+M.cos(b)*15),f1(60+M.sin(b)*15),3.6,'#ffd75a');}).join('');
        return s+kutu(X-w/2-6,96,w+12,310,'url(#o19pir)',14)+kutu(X-w/2,102,w,298,'#0c1626',10)+kutu(X-w/2,182,w,138,'#1b3050')+grup('translate(0 0)',yol('M'+(X-22)+' 156l22-24 22 24zM'+(X-22)+' 346l22 24 22-24z','#e2b64c',4,'#7a5410'))+evre(v,X,251,M.min(54,w/2-8))+kutu(X-w/2,102,w,10,'#000',0,' opacity=".5"');}).join('');},function(t,x,y){
        if(t||y<90)return;var i=M.max(0,M.min(TS-1,M.floor((x-30)/a)));teker[i]=(teker[i]+(y<251?5:1))%6;O.gurultu(.05,800,.5);T.yz();if(teker.join()===kod.join())K.oldu(T.r,K.gecti);});
    }
  }};
});
})();
