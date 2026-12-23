/* Kaçış Odası, 12-15. bölümler: Denizaltı, Kutup İstasyonu, Banka Kasası, Sihirbazın Sahnesi.
   Yakın pencerelerin çoğu 1000x540 birimlik tek bir tuvaldir (ped): dokunulan nokta bu birimlerle gelir, parçaların yeri hesapla bulunur. */
(function(){
var M=Math;
function rad(id,l,ek){return '<radialGradient id="'+id+'" '+(ek||'')+'>'+l.map(function(q){return '<stop offset="'+q[0]+'" stop-color="'+q[1]+'"'+(q[2]===undefined?'':' stop-opacity="'+q[2]+'"')+'/>';}).join('')+'</radialGradient>';}
function oval(x,y,a,b,c,ek){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'"'+(ek||'')+'/>';}
function golge(x,y,a,b,o){return oval(x,y,a,b,'#000',' opacity="'+(o||.35)+'"');}
function don(a,x,y,ic){return '<g transform="rotate('+a+' '+x+' '+y+')">'+ic+'</g>';}
function ped(K,b,fn){
  var g=K.ac(b),e=O.el('k3',g),p={g:g,e:e,bit:false,yz:function(s){e.innerHTML=O.svg(s,'0 0 1000 540').replace('<svg ','<svg style="display:block;width:100%;height:100%;pointer-events:none" ');}};
  e.style.cssText='width:51rem;height:27.5rem;cursor:pointer;touch-action:none';
  p.oldu=function(f){p.bit=true;K.oldu(e,f);};
  if(fn)O.surukle(e,function(t,X,Y,ip){if(p.bit||!K.acikMi(e))return;var r=e.getBoundingClientRect();fn(t,(X-r.left)/r.width*1000,(Y-r.top)/r.height*540,ip);},true);
  return p;
}
function bak(K,b,s){var p=ped(K,b);p.e.style.cursor='default';p.yz(s);return p;}
function icte(x,y,a,b,w,h){return x>=a&&x<=a+w&&y>=b&&y<=b+h;}
function yakin(x,y,a,b,r){return (x-a)*(x-a)+(y-b)*(y-b)<=r*r;}

O.kacisOda(12,function(K){ // Denizaltı
  var z=K.z,kutu=K.kutu,yer=K.yer,top=K.top,yazi=K.yazi,yol=K.yol,gec=K.gec,tasi=K.tasi,kar=K.kar,A='ABCDEFGH';
  // Vanalar: i. gösterge i. ve i+1. vananın toplamını gösterir, sonuncu yalnız kendi vanasını
  var n=z>1?4:3,hv=O.dizi(n,function(){return 1+O.rast(5);}),v=O.dizi(n,0);
  function olc(l){return l.map(function(q,i){return q+(l[i+1]||0);});}
  do{v=O.dizi(n,function(){return O.rast(6);});}while(olc(v).some(function(q,i){return q===olc(hv)[i];}));
  // Sonar: 8 dilim, h halka; haritada işaretler, ekranda sıralı yankılar aynı yerlerde
  var h=z?4:3,hrt={},m=3+z,hd=z?1+O.rast(7):0,yer_=kar(O.dizi(8*h,function(i){return i;}),9+z*3);
  yer_.forEach(function(c,i){hrt[c]=i<6?i:O.rast(6);});
  var yanki=kar(yer_,m);if(yanki.every(function(c){return !hrt[c];}))hrt[yanki[0]]=1+O.rast(5);
  var teker=O.dizi(m,0);
  // Flamalar: her birinin yönü tablodadır; kapı kolları aynı yönlere çevrilir
  var yd=z?8:4,fy=kar(O.dizi(yd,function(i){return i*8/yd;}),yd),fl=kar(O.dizi(yd,function(i){return i;}),3+z),kol=O.dizi(3+z,0),gemi=O.rast(3),bak_=[1000,0,900][gemi];
  var guc=false,dolap=false,aldi=0,takili=false;
  K.esya('perkol','Periskop kolu','<path d="M14 84l40-40" stroke="#8b9aa6" stroke-width="15" stroke-linecap="round"/><path d="M12 80l38-38" stroke="#dfe8ee" stroke-width="4" stroke-linecap="round"/><path d="M50 26l24 24" stroke="#59666f" stroke-width="17" stroke-linecap="round"/><path d="M62 38l22-22" stroke="#c23a2e" stroke-width="18" stroke-linecap="round"/><path d="M64 30l14-14" stroke="#ff9c8c" stroke-width="4" stroke-linecap="round"/>');

  function gost(x,y,r,d,ad){var a=(-135+d*27)*M.PI/180;return top(x,y+r*.06,r*1.08,'#000',' opacity=".35"')+top(x,y,r*1.06,'url(#o12pr)')+top(x,y,r*.9,'#10181c')+top(x,y,r*.86,'#f3ecd4')+yol('M'+(x+M.sin(1.413)*r*.66)+' '+(y-M.cos(1.413)*r*.66)+'A'+r*.66+' '+r*.66+' 0 0 1 '+(x+r*.467)+' '+(y+r*.467),0,r*.1,'#d9483a')+yol(O.dizi(11,function(i){var b=(-135+i*27)*M.PI/180,s=M.sin(b),c=-M.cos(b);return 'M'+(x+s*r*.82).toFixed(1)+' '+(y+c*r*.82).toFixed(1)+'L'+(x+s*r*.7).toFixed(1)+' '+(y+c*r*.7).toFixed(1);}).join(''),0,r*.035,'#2a2018')+(r>40?O.dizi(11,function(i){var b=(-135+i*27)*M.PI/180,s=M.sin(b),c=-M.cos(b);return yazi((x+s*r*.54).toFixed(1),(y+c*r*.54+r*.06).toFixed(1),r*.19,i,'#2a2018');}).join(''):'')+(ad?yazi(x,y+r*.6,r*.3,ad,'#0f4a58'):'')+yol('M'+(x-M.sin(a)*r*.16)+' '+(y+M.cos(a)*r*.16)+'L'+(x+M.sin(a)*r*.72)+' '+(y-M.cos(a)*r*.72),0,r*.06,'#b3261c')+top(x,y,r*.1,'#2a2018')+yol('M'+(x-r*.6)+' '+(y-r*.35)+'A'+r*.7+' '+r*.7+' 0 0 1 '+(x-r*.1)+' '+(y-r*.72),0,r*.07,'rgba(255,255,255,.55)');}
  function vana(x,y,r,a){return '<g transform="translate('+x+' '+y+') rotate('+a+')">'+top(0,r*.07,r,'none',' stroke="#000" stroke-opacity=".35" stroke-width="'+r*.24+'"')+O.dizi(5,function(i){return '<path d="M0 0V'+-r+'" transform="rotate('+i*72+')" stroke="#8f1f17" stroke-width="'+r*.17+'"/>';}).join('')+top(0,0,r,'none',' stroke="#a3261b" stroke-width="'+r*.24+'"')+top(0,0,r*1.03,'none',' stroke="#ff7a63" stroke-width="'+r*.06+'" opacity=".8"')+top(0,0,r*.25,'url(#o12pr)')+top(0,-r,r*.09,'#ffd9a0')+'</g>';}
  var SIM=['<path d="M50 26v58M30 40h40M16 62q6 24 34 24t34-24" fill="none" stroke="C" stroke-width="10" stroke-linecap="round"/><circle cx="50" cy="18" r="9" fill="none" stroke="C" stroke-width="7"/>','<path d="M8 50q30-34 62-4l22-18v44L70 54q-32 30-62-4z" fill="C"/><circle cx="26" cy="46" r="5" fill="Z"/>','<path d="M50 6l13 30 32 3-24 21 7 32-28-17-28 17 7-32L5 39l32-3z" fill="C"/><circle cx="50" cy="52" r="7" fill="Z"/>','<path d="M50 88L12 46q2-32 38-34 36 2 38 34z" fill="C"/><path d="M50 82V18M46 80L28 26M54 80l18-54" stroke="Z" stroke-width="5" fill="none"/>','<circle cx="50" cy="50" r="26" fill="none" stroke="C" stroke-width="10"/><path d="M50 6v88M6 50h88M19 19l62 62M81 19L19 81" stroke="C" stroke-width="8" stroke-linecap="round"/>','<path d="M16 48q0-36 34-36t34 36z" fill="C"/><path d="M26 50q-8 18 2 38M42 50q-8 20 2 42M58 50q8 20-2 42M74 50q8 18-2 38" fill="none" stroke="C" stroke-width="7" stroke-linecap="round"/>'];
  function sim(i,x,y,b,c,zem){return tasi(x-50*b,y-50*b,b,SIM[i].replace(/"C"/g,'"'+c+'"').replace(/"Z"/g,'"'+zem+'"'));}
  function ku(c,x,y,r,d){var a=((c>>3?0:0)+(c%8+.5)*45+(d||0))*M.PI/180,q=(M.floor(c/8)+1.5)/(h+1)*r;return [x+M.sin(a)*q,y-M.cos(a)*q];}
  function agi(x,y,r,c,yc,d,b){return O.dizi(h+1,function(i){return top(x,y,r*(i+1)/(h+1),'none',' stroke="'+c+'" stroke-width="'+(r>100?2.5:1.5)+'"');}).join('')+O.dizi(8,function(i){var a=(i*45+d)*M.PI/180;return yol('M'+(x+M.sin(a)*r/(h+1))+' '+(y-M.cos(a)*r/(h+1))+'L'+(x+M.sin(a)*r)+' '+(y-M.cos(a)*r),0,r>100?2:1,c);}).join('')+(b?O.dizi(8,function(i){var a=((i+.5)*45+d)*M.PI/180;return yazi((x+M.sin(a)*r*1.12).toFixed(1),(y-M.cos(a)*r*1.12+b*.35).toFixed(1),b,A[i],yc);}).join('')+O.dizi(h,function(i){var a=d*M.PI/180,q=(i+1.5)/(h+1)*r,X=x+M.sin(a)*q,Y=y-M.cos(a)*q;return top(X,Y,15,yc)+yazi(X,Y+8,22,i+1,'#06151a');}).join(''):'');}
  function harita(x,y,r,b){return top(x,y,r*1.02,'url(#o12de)')+agi(x,y,r,'#3f6f7a','#17404a',hd*45,b).replace(/#06151a/g,'#f2e6c2')+yer_.map(function(c){var q=ku(c,x,y,r,hd*45);return sim(hrt[c],q[0],q[1],r*(z?.0017:.002),'#7a2f1c','#e6d5a4');}).join('');}
  function sonar(x,y,r,b){return top(x,y,r*1.02,'#04130f')+top(x,y,r,'url(#o12so)')+agi(x,y,r,'#2c9a72','#7dffc4',0,b)+(b?'':'<g class="kc-don">'+top(x,y,r,'none')+'<path d="M'+x+' '+y+'V'+(y-r)+'A'+r+' '+r+' 0 0 1 '+(x+r*.7)+' '+(y-r*.71)+'z" fill="#7dffc4" opacity=".28"/></g>')+yanki.map(function(c,i){var q=ku(c,x,y,r);return top(q[0],q[1],b?24:6,'#c8ffe6')+(b?yazi(q[0],q[1]+11,30,i+1,'#04231a'):'');}).join('');}
  var FL=[['#d8382c','<path d="M0 0h60L30 22z" fill="#fff"/>'],['#2463b8','<circle cx="30" cy="22" r="12" fill="#ffd23f"/>'],['#ffd23f','<path d="M0 15h60v14H0z" fill="#1b2330"/>'],['#fff','<path d="M22 0h16v44H22zM0 15h60v14H0z" fill="#d8382c"/>'],['#1f8a56','<path d="M0 0l60 44M60 0L0 44" stroke="#fff" stroke-width="10"/>'],['#1b2330','<path d="M30 3l26 19-26 19L4 22z" fill="#fff"/>'],['#fff','<path d="M0 0h30v22H0zM30 22h30v22H30z" fill="#2463b8"/>'],['#e8792a','<path d="M0 0h20v44H0zM40 0h20v44H40z" fill="#4a2468"/>']];
  function flama(i,x,y,b){return tasi(x,y,b,'<clipPath id="o12f'+i+'"><path d="M0 0h60v44H0z"/></clipPath><path d="M0 0h60v44H0z" fill="'+FL[i][0]+'"/><g clip-path="url(#o12f'+i+')">'+FL[i][1]+'</g><path d="M0 0h60v44H0z" fill="none" stroke="#0b1218" stroke-width="2"/>');}
  function ok(x,y,r,q,c){return don(q*45,x,y,yol('M'+x+' '+(y-r)+'l'+r*.75+' '+r*.8+'h'+-r*.42+'v'+r*1.1+'h'+-r*.66+'v'+-r*1.1+'h'+-r*.42+'z',c));}
  function afis(x,y,w,hh,sz){var s=kutu(x,y,w,hh,'#efe3c0',w*.02)+kutu(x+w*.02,y+hh*.03,w*.96,hh*.94,'none',w*.015,' stroke="#17404a" stroke-width="'+w*.008+'"');for(var i=0;i<yd;i++){var X=x+w*(.055+i%4*.23),Y=y+hh*((yd>4?.1:.3)+M.floor(i/4)*.45);s+=flama(i,X,Y+hh*.05,w*.00185)+ok(X+w*.166,Y+hh*.05+w*.04,w*.036,fy[i],'#17404a');}return s;}
  function dug(x,y,w,hh,t,c){return kutu(x,y+5,w,hh,'#06090c',16)+kutu(x,y,w,hh,c||'#3b5160',16)+kutu(x+4,y+4,w-8,hh*.4,'#fff',12,' opacity=".12"')+yazi(x+w/2,y+hh/2+15,42,t,'#fff');}
  function zemin(){return kutu(0,0,1000,540,'url(#o12pn)',22)+[[24,24],[976,24],[24,516],[976,516]].map(function(q){return top(q[0],q[1],9,'url(#o12pr)');}).join('');}
  function deniz(x,y,r){return '<clipPath id="o12lk"><circle cx="'+x+'" cy="'+y+'" r="'+r+'"/></clipPath><g clip-path="url(#o12lk)">'+kutu(x-r,y-r,2*r,2*r,'url(#o12dn)')+O.dizi(5,function(i){return yol('M'+(x-r*.7+i*r*.36)+' '+(y-r)+'l'+r*.12+' 0l'+(r*(.1+i*.1))+' '+r*2+'h'+-r*.34+'z','rgba(190,240,255,.10)');}).join('')+
    yol('M'+(x-r)+' '+(y+r*.62)+'q'+r*.3+' '+-r*.3+' '+r*.7+' '+-r*.06+'t'+r*.7+' '+-r*.04+' '+r*.6+' '+-r*.1+'v'+r+'h'+-2*r+'z','#062a36')+O.dizi(5,function(i){var X=x-r*.75+i*r*.38;return yol('M'+X+' '+(y+r)+'q'+-r*.12+' '+-r*.25+' 0 '+-r*.42+'t'+(i%2?-1:1)*r*.05+' '+-r*.26,0,r*.05,i%2?'#1c6b52':'#2a8a62');}).join('')+
    '<g class="kc-suz">'+[[-.3,-.2,1],[.12,-.36,.7],[.32,-.02,.85]].map(function(q){return tasi(x+q[0]*r-r*.2*q[2],y+q[1]*r,r*.0042*q[2],'<path d="M4 26Q30 0 62 20L84 6v40L62 32Q30 52 4 26z" fill="#ffb14a"/><path d="M30 12q8 14 0 28M44 13q8 13 0 26" stroke="#fff" stroke-width="5" fill="none"/><circle cx="16" cy="23" r="4" fill="#12222a"/>');}).join('')+'</g>'+O.dizi(7,function(i){return top(x+r*(.45+(i*.37)%.4),y+r*(.5-i*.2),r*(.02+i%3*.012),'none',' stroke="#c8f2ff" stroke-width="2" opacity=".7"');}).join('')+'</g>';}
  function boru(d,w,c1,c2,c3){return yol(d,0,w+6,'#0a1216')+yol(d,0,w,c1)+yol(d,0,w*.62,c2)+yol(d,0,w*.18,c3);}
  function flans(x,y,w,hh){return kutu(x,y,w,hh,'url(#o12pr)',4)+kutu(x+3,y+hh/2-2,w-6,4,'#000',2,' opacity=".3"');}
  function kolc(x,y,r,q,no){return top(x,y+r*.08,r*.52,'#000',' opacity=".4"')+top(x,y,r*.5,'url(#o12pr)')+don(q*45,x,y,kutu(x-r*.13,y-r*1.02,r*.26,r*1.02,'#d8a12c',r*.13)+kutu(x-r*.09,y-r*.96,r*.07,r*.8,'#fff0b0',r*.04)+top(x,y-r*.92,r*.2,'#c23a2e')+top(x-r*.05,y-r*.98,r*.06,'#fff',' opacity=".6"'))+top(x,y,r*.28,'#26343c')+(r>50?yazi(x,y+r*.12,r*.34,no,'#ffe3a0'):'');}
  return{gizli:{hv:hv,v:v,yanki:yanki,hrt:hrt,fl:fl,fy:fy,yd:yd,gemi:gemi,bak:bak_,m:m},ad:'Denizaltı',giris:'Alarm çalıyor, kapı su geçirmez şekilde kapanmış.',
  ciz:function(){
    var ren=['#4bb4c8','#7c96a2'];
    return '<defs>'+gec('o12dv',['#0b1a20','#2f4d57','#456a75','#31505a','#14262d'])+gec('o12ze',['#28383f','#0c1417'])+gec('o12pn',['#4a626c','#2b3f48','#1f3038'])+gec('o12kp',['#6d8791','#a7bcc3','#6a838d','#3b515a'],'x2="1" y2=".25"')+gec('o12kn',['#5b7681','#33494f','#1c2b31'])+gec('o12pk',['#22313a','#8ea5af','#dbe6ea','#7d949e','#26363e'],'x2="1" y2="0"')+gec('o12dn',['#5cd0e6','#1c86a6','#0b4764','#062a3e'])+
      rad('o12pr',[[0,'#fff3c8'],[.35,'#d9a94a'],[.8,'#8a5a1c'],[1,'#5a3810']],'cx=".35" cy=".3" r=".8"')+rad('o12de',[[0,'#f3e6bd'],[.8,'#dcc68e'],[1,'#b99a5c']])+rad('o12so',[[0,'#0f5c43'],[.7,'#083526'],[1,'#04201a']])+rad('o12al',[[0,guc?'#8dffb0':'#ff5a3c',.75],[.35,guc?'#4be07a':'#ff2a14',.28],[1,'#ff2a14',0]])+rad('o12ka',[[0,'#ff2a14',.05],[1,'#b80f04',.34]],'cx=".13" cy=".2" r="1"')+rad('o12is',[[0,'#aef0ff',.5],[1,'#aef0ff',0]])+'</defs>'+
      K.kutu(0,0,1400,700,'url(#o12dv)')+O.dizi(5,function(i){return kutu(0,90+i*130,1400,3,'#0a161b',0,' opacity=".5"')+kutu(0,93+i*130,1400,2,'#7fa2ae',0,' opacity=".25"');}).join('')+
      '<defs><g id="o12pe">'+O.dizi(9,function(i){return top(2,50+i*76,4.5,'#8fa9b3')+top(3,52+i*76,3,'#24363e');}).join('')+'</g></defs>'+[345,664,812,1066].map(function(x){return kutu(x-13,0,26,700,'#1b2d34')+kutu(x-13,0,5,700,'#6d8e99',0,' opacity=".7"')+'<use href="#o12pe" x="'+x+'"/>';}).join('')+
      // tavan boruları
      boru('M0 34H1400',30,'#8a4b22','#c87a3e','#ffd0a0')+boru('M0 76H1012q20 0 20 20v18',18,'#2c5a4a','#4a9078','#bff0dc')+boru('M1400 74H1240q-16 0-16 16v30',18,'#5a6a72','#93a5ae','#fff')+[230,560,940,1300].map(function(x){return flans(x,14,20,42);}).join('')+
      // zemin ızgarası
      kutu(0,700,1400,160,'url(#o12ze)')+kutu(0,694,1400,8,'#7f98a2')+O.dizi(15,function(i){return yol('M'+(i*200-700)+' 860L'+(i*100)+' 702',0,3,'rgba(150,190,200,.16)');}).join('')+[724,752,790,832].map(function(y){return kutu(0,y,1400,2,'#9fc0cc',0,' opacity=".16"');}).join('')+
      // kapak
      golge(186,756,170,16,.45)+yer('kapak','<rect x="36" y="196" width="296" height="552" rx="140" fill="#101b20"/><rect x="42" y="200" width="284" height="542" rx="136" fill="#24363e" stroke="#89a2ac" stroke-width="4"/><rect x="66" y="226" width="236" height="490" rx="112" fill="url(#o12kp)" stroke="#1a282e" stroke-width="5"/><rect x="84" y="246" width="200" height="450" rx="96" fill="none" stroke="#dfeaee" stroke-opacity=".4" stroke-width="4"/>'+O.dizi(18,function(i){var a=i*20*M.PI/180;return top(184+M.sin(a)*128,471-M.cos(a)*(i%9===0?256:256-M.abs(M.sin(a))*70+ (M.abs(M.cos(a))<.4?-10:0)),5,'#93aab3');}).join('')+kol.slice(0,4).map(function(q,i){return kolc([122,246,122,246][i],[330,330,612,612][i],30,q);}).join('')+vana(184,470,66,18))+
      oval(184,150,150,110,'url(#o12al)',guc?'':' class="kc-titre"')+kutu(150,166,68,14,'#1a282e',4)+yol('M158 166v-22q26-34 52 0v22z',guc?'#46d07a':'#ff3a24',3,'#1a282e')+yol('M170 158v-14q6-10 14-12',0,5,'rgba(255,255,255,.7)')+
      // lomboz
      yer('lomboz',top(500,290,152,'#0a1418',' opacity=".5"')+top(500,284,150,'url(#o12kn)')+top(500,284,146,'none',' stroke="#9db7c0" stroke-width="3"')+top(500,284,118,'#0a161b')+deniz(500,284,112)+top(500,284,113,'none',' stroke="#d9a94a" stroke-width="8"')+yol('M420 244q22-52 76-60',0,10,'rgba(255,255,255,.45)')+O.dizi(12,function(i){var a=i*30*M.PI/180;return top(500+M.sin(a)*133,284-M.cos(a)*133,8,'url(#o12pr)');}).join(''))+'<path d="M420 400L330 860H760L590 400z" fill="#8fe8ff" opacity=".07" pointer-events="none"/>'+
      // basınç levhası
      yer('levha',kutu(356,456,264,122,'#000',8,' opacity=".35"')+kutu(352,450,264,122,'url(#o12de)',8)+kutu(359,457,250,108,'none',5,' stroke="#7a5a1c" stroke-width="3"')+yazi(484,486,24,'BASINÇ','#5a3810')+olc(hv).map(function(q,i){return gost(484+(i-(n-1)/2)*(n>3?62:80),527,30,q);}).join(''))+
      // dolap
      golge(502,790,160,14,.5)+yer('dolap',kutu(362,624,280,160,'url(#o12kn)',10)+kutu(362,624,280,20,'#8ea5af',8,' opacity=".6"')+kutu(376,654,252,118,dolap?'#0a1216':'#2b3f48',6,' stroke="#15232a" stroke-width="4"')+(dolap?(aldi?'':tasi(450,660,1.05,K.ESYA.perkol[1])):kutu(400,680,204,58,'#0c1519',8)+teker.map(function(q,i){var w=196/m,X=404+i*w;return kutu(X+2,684,w-4,50,'#e9dfc2',4)+sim(q,X+w/2,709,.34,'#17404a','#e9dfc2');}).join('')+top(616,709,7,'#ff5a3c')))+
      // periskop
      yer('peri',kutu(706,0,68,430,'url(#o12pk)')+kutu(694,96,92,26,'url(#o12kn)',4)+kutu(694,300,92,22,'url(#o12kn)',4)+kutu(688,392,104,130,'url(#o12kp)',16)+kutu(688,392,104,130,'none',16,' stroke="#16242a" stroke-width="4"')+top(740,446,34,'#0a1216')+top(740,446,25,takili?'#2f86a6':'#122028')+top(731,437,7,'#fff',' opacity=".5"')+kutu(652,470,40,20,'#26343c',8)+(takili?kutu(790,470,40,20,'#26343c',8)+kutu(812,462,34,36,'#c23a2e',9):top(794,480,10,'#05090b')+top(794,480,10,'none',' stroke="#d9a94a" stroke-width="4"'))+kutu(630,462,34,36,'#c23a2e',9)+kutu(704,522,72,16,'#26343c',5))+
      // duvar haritası ve flamalar
      yer('harita',kutu(836,120,204,212,'#000',6,' opacity=".35"')+kutu(832,114,204,212,'#efe3c0',5)+kutu(838,120,192,200,'none',3,' stroke="#17404a" stroke-width="2"')+harita(934,220,88)+top(842,124,5,'#d8382c')+top(1026,124,5,'#d8382c'))+
      yer('flama',kutu(1088,124,280,176,'#000',6,' opacity=".35"')+afis(1084,118,280,176))+
      // sonar masası
      golge(938,770,150,14,.5)+yer('sonar',yol('M812 760l16-250q2-18 20-18h180q18 0 20 18l16 250z','url(#o12kn)',4,'#101c21')+yol('M830 512q2-14 18-14h180q16 0 18 14',0,4,'#a7bcc3')+top(938,470,104,'#101c21')+top(938,466,102,'url(#o12kp)')+top(938,466,86,'#04130f')+(guc?oval(938,466,84,84,'#0f5c43')+sonar(938,466,80):top(938,466,80,'#0b1613')+yol('M878 430q18-32 54-40',0,8,'rgba(255,255,255,.16)'))+O.dizi(10,function(i){return kutu(850+i%5*38,600+M.floor(i/5)*40,24,24,guc?['#ffb41f','#4be07a','#d8382c'][i%3]:'#22323a',5,' stroke="#0c1519" stroke-width="3"');}).join('')+kutu(846,696,184,42,'#1a282e',6)+O.dizi(7,function(i){return kutu(858+i*24,704,12,26,'#0a1216',3);}).join(''))+
      // vana takımı
      yer('vana',kutu(1092,330,282,410,'#0f1a1f',14,' opacity=".6"')+kutu(1088,324,282,410,'url(#o12pn)',14,' stroke="#0f1a1f" stroke-width="4"')+O.dizi(n,function(i){var X=1229+(i-(n-1)/2)*(n>3?66:86);return boru('M'+X+' 720V420',14,'#8a4b22','#c87a3e','#ffd0a0');}).join('')+boru('M1110 540H1348',14,'#2c5a4a','#4a9078','#bff0dc')+olc(v).map(function(q,i){var X=1229+(i-(n-1)/2)*(n>3?66:86);return gost(X,406,n>3?31:38,q)+vana(X,636,n>3?27:34,v[i]*40);}).join(''))+
      (guc?'':'<rect width="1400" height="860" fill="url(#o12ka)" pointer-events="none"/>');
  },
  is:{
    lomboz:function(){bak(K,'Lomboz',zemin()+top(500,270,258,'url(#o12kn)')+deniz(500,270,222)+top(500,270,224,'none',' stroke="#d9a94a" stroke-width="14"')+yol('M330 200q50-110 160-128',0,16,'rgba(255,255,255,.4)'));},
    levha:function(){bak(K,'Basınç levhası',kutu(0,0,1000,540,'url(#o12de)',22)+kutu(18,18,964,504,'none',14,' stroke="#7a5a1c" stroke-width="6"')+yazi(500,90,50,'BASINÇ','#5a3810')+olc(hv).map(function(q,i){return gost(500+(i-(n-1)/2)*(n>3?236:300),300,n>3?106:130,q,A[i]);}).join('')+kutu(200,470,600,6,'#7a5a1c',3,' opacity=".5"'));},
    harita:function(){bak(K,'Deniz haritası',kutu(0,0,1000,540,'#efe3c0',22)+kutu(14,14,972,512,'none',14,' stroke="#17404a" stroke-width="4"')+harita(500,270,222,38)+[[50,90],[60,130],[50,170],[800,390],[810,430],[800,470]].map(function(q){return yol('M'+q[0]+' '+q[1]+'q18-20 36 0t36 0 36 0 36 0',0,6,'#c9b37a');}).join(''));},
    flama:function(){bak(K,'İşaret flamaları',afis(0,0,1000,540));},
    vana:function(){
      if(guc){K.de('Basınç dengede.');return;}
      var w=n>3?236:300,X=O.dizi(n,function(i){return 500+(i-(n-1)/2)*w;}),p=ped(K,'Vanalar',function(t,x,y){
        if(t)return;for(var i=0;i<n;i++)if(y>410&&M.abs(M.abs(x-X[i])-52)<=50){var d=v[i]+(x>X[i]?1:-1);if(d<0||d>5){O.ses('kotu');return;}v[i]=d;O.gurultu(.12,600+d*200,.5);yz();if(olc(v).join()===olc(hv).join())p.oldu(function(){guc=true;O.nota(196,.5);K.de('Alarm sustu, sonar çalışıyor.');K.ciz();});return;}
      });
      function yz(){
        var s=zemin();
        X.forEach(function(x,i){if(i)s+=boru('M'+x+' 320V236H'+(X[i-1]+38)+'V150',18,'#2c5a4a','#4a9078','#bff0dc')+flans(X[i-1]+22,196,32,16);s+=boru('M'+x+' 330V150',22,'#8a4b22','#c87a3e','#ffd0a0');});
        X.forEach(function(x,i){s+=gost(x,112,n>3?92:98,olc(v)[i],A[i])+flans(x-20,252,40,18)+vana(x,336,56,v[i]*40)+dug(x-102,422,100,96,'−','#3b5160')+dug(x+2,422,100,96,'+','#3b5160');});p.yz(s);
      }yz();
    },
    sonar:function(){if(!guc)K.de('Sonar kapalı.');else bak(K,'Sonar',zemin()+top(500,270,258,'#0a1216')+sonar(500,270,218,38));},
    dolap:function(){
      if(dolap){if(!aldi){aldi=1;K.ver('perkol');K.ciz();}else K.de('Dolap boş.');return;}
      var w=820/m,W1=M.min(150,w-16),X=O.dizi(m,function(i){return 40+w*(i+.5);}),p=ped(K,'Dolabın kilidi',function(t,x,y){
        if(t)return;if(x>866){if(teker.every(function(q,i){return q===hrt[yanki[i]];}))p.oldu(function(){dolap=true;K.de('Dolap açıldı.');K.ciz();});else K.hata(p.e);return;}
        X.forEach(function(q,i){if(M.abs(x-q)<w/2){teker[i]=(teker[i]+(y<270?5:1))%6;O.ses('tik');yz();}});
      });
      function yz(){p.yz(zemin()+X.map(function(x,i){return kutu(x-W1/2,46,W1,448,'#0a1216',18)+kutu(x-W1/2+8,132,W1-16,276,'url(#o12te)',8)+sim((teker[i]+5)%6,x,148,.62,'#9b9178','#cfc4a2').replace('<g ','<g opacity=".55" ')+sim((teker[i]+1)%6,x,392,.62,'#9b9178','#cfc4a2').replace('<g ','<g opacity=".55" ')+kutu(x-W1/2+8,200,W1-16,140,'#f6edd0',6)+sim(teker[i],x,270,1.15,'#17404a','#f6edd0')+yol('M'+(x-34)+' 108l34-40 34 40z','#ffb41f')+yol('M'+(x-34)+' 432l34 40 34-40z','#ffb41f');}).join('')+'<defs>'+gec('o12te',['#6d6550','#e9dfc2','#fff8e0','#e9dfc2','#6d6550'])+'</defs>'+kutu(880,130,86,280,'#0a1216',30)+kutu(902,150,42,150,'#8ea5af',18)+kutu(908,154,10,140,'#fff',5,' opacity=".5"')+top(923,320,40,'#c23a2e')+top(911,306,11,'#ff9c8c'));}yz();
    },
    peri:function(){
      if(!takili){if(K.kullan('perkol')){takili=true;O.gurultu(.2,500,.6);K.de('Kol yerine oturdu.');K.ciz();}else K.de('Periskopun bir kolu eksik.');return;}
      var bx=null,ilk=0,p=ped(K,'Periskop',function(t,x,y){if(t===0){bx=ilk=x;return;}if(bx===null)return;if(t===2&&M.abs(x-ilk)<8&&(x<200||x>800)){bak_=M.max(0,M.min(2000,bak_+(x<200?-250:250)));O.ses('tik');}bak_=M.max(0,M.min(2000,bak_+(bx-x)*1.4));bx=x;koy();if(t===2)bx=null;}),F=3+z;
      var gx=[480,1500,2520][gemi],fx=[1500,2520,480][gemi],yx=[2520,480,1500][gemi];
      p.yz('<defs>'+gec('o12gk',['#27406e','#7d6a94','#f0a070','#ffd9a0'])+gec('o12su',['#e79a68','#2f7690','#0c3a50'])+'<clipPath id="o12pc"><circle cx="500" cy="270" r="258"/></clipPath></defs>'+kutu(0,0,1000,540,'#05090b',22)+'<g clip-path="url(#o12pc)"><g data-p="1">'+kutu(-100,0,3200,330,'url(#o12gk)')+top(1010,300,60,'#fff2c4')+top(1010,300,110,'#fff2c4',' opacity=".25"')+O.dizi(9,function(i){return oval(120+i*360,70+i%3*46,120,14,'#ffe0c0',' opacity=".35"');}).join('')+
        yol('M-100 330q200-60 420-30t300 30zM1900 330q180-90 330-40t380 40z','#4a4668')+kutu(-100,326,3200,230,'url(#o12su)')+O.dizi(60,function(i){return kutu(-60+i*137%3100,340+i*29%190,50+i%4*26,4,'#ffe0b0',2,' opacity="'+(.12+i%4*.07)+'"');}).join('')+O.dizi(6,function(i){return kutu(1010-60+i*4,336+i*18,120-i*8,6,'#fff2c4',3,' opacity=".55"');}).join('')+
        // fener
        yol('M'+(fx-130)+' 346q40-60 130-54t130 54z','#2c2a38')+yol('M'+(fx-26)+' 296l10-150h32l10 150z','#f4ead8')+yol('M'+(fx-23)+' 256h46l-3-36h-40zM'+(fx-18)+' 186h36l-2-30h-32z','#d8382c')+kutu(fx-18,116,36,30,'#ffe9a0',4)+yol('M'+(fx-24)+' 116l24-26 24 26z','#8f1f17')+yol('M'+(fx+18)+' 130l220-50v90z','rgba(255,240,180,.35)')+
        // yelkenli
        yol('M'+(yx-90)+' 340h180q-14 34-50 34h-84q-34 0-46-34z','#7a3d1f')+yol('M'+yx+' 336V120',0,6,'#4a2c14')+yol('M'+(yx+6)+' 130q90 90 78 196h-78z','#fff6e4')+yol('M'+(yx-6)+' 160q-70 80-66 166h66z','#f3d9b4')+
        // flamalı gemi
        yol('M'+(gx-226)+' 340h460l-34 62h-392z','#24303c')+yol('M'+(gx-214)+' 376h434',0,8,'#c23a2e')+kutu(gx+30,276,130,66,'#eef2f4',6)+kutu(gx+50,236,86,44,'#dfe7ec',5)+O.dizi(4,function(i){return top(gx+50+i*30,310,9,'#2b4c60');}).join('')+kutu(gx+58,246,70,16,'#2b4c60',3)+kutu(gx+140,196,30,82,'#c23a2e',4)+kutu(gx+140,212,30,16,'#1b2330')+yol('M'+(gx+20)+' 336V96',0,7,'#3a2c20')+yol('M'+(gx+20)+' 104L'+(gx-222)+' 336M'+(gx+20)+' 104l200 232',0,2.5,'#2a2018')+yol('M'+(gx-F*36-18)+' 132H'+(gx+F*36+18),0,4,'#2a2018')+fl.map(function(f,i){var X=gx+(i-(F-1)/2)*74-32;return flama(f,X,136,1.06)+top(X+32,208,17,'#0b1218')+yazi(X+32,216,24,i+1,'#ffe3a0');}).join('')+
        O.dizi(5,function(i){return yol('M'+(300+i*560)+' '+(120+i%2*40)+'q12-14 22 0q12-14 24 0',0,5,'#2a2a3c');}).join('')+'</g>'+yol('M500 12v120M500 408v120M242 270h110M648 270h110',0,3,'#0b1218')+O.dizi(9,function(i){return kutu(380+i*30-1,262,3,i%2?10:18,'#0b1218');}).join('')+'</g>'+top(500,270,258,'none',' stroke="#1f3038" stroke-width="18"')+top(500,270,268,'none',' stroke="#7f98a2" stroke-width="3"')+'<path d="M130 230l-50 40 50 40M870 230l50 40-50 40" fill="none" stroke="#4a626c" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>');
      var ic=p.e.querySelector('[data-p]');function koy(){ic.setAttribute('transform','translate('+-bak_+' 0)');}koy();
    },
    kapak:function(){
      var k=kol.length,X=O.dizi(k,function(i){return 500+(i-(k-1)/2)*(k>4?190:220);}),tur=0,p=ped(K,'Kapının kolları',function(t,x,y){
        if(t)return;if(y>330){if(M.abs(x-500)>130)return;tur+=60;yz();if(kol.every(function(q,i){return q===fy[fl[i]];}))p.oldu(K.gecti);else{K.hata(p.e);O.gurultu(.2,300,.6);}return;}
        X.forEach(function(q,i){if(M.abs(x-q)<94){kol[i]=(kol[i]+8/yd)%8;O.gurultu(.08,900,.5);yz();}});
      });
      function yz(){p.yz(kutu(0,0,1000,540,'url(#o12kp)',22)+kutu(14,14,972,512,'none',16,' stroke="#26343c" stroke-width="5"')+kutu(20,176,960,30,'#26343c',8,' opacity=".5"')+X.map(function(x,i){return top(x,190,91,'#26343c',' opacity=".55"')+O.dizi(yd,function(j){return don(j*360/yd,x,190,kutu(x-3,100,6,14,'#e9dfc2',2));}).join('')+kolc(x,190,78,kol[i],i+1);}).join('')+vana(500,428,82,tur));}yz();
    }
  }};
});
O.kacisOda(13,function(K){ // Kutup İstasyonu
  var z=K.z,kutu=K.kutu,yer=K.yer,top=K.top,yazi=K.yazi,yol=K.yol,gec=K.gec,tasi=K.tasi,kar=K.kar;
  // Terazi: agir[i] i. paketin ağırlık sırası; sandık düğmelerine levhadaki yönde basılır
  var n=z?5:4,agir=kar(O.dizi(n,function(i){return i;}),n),ters=O.rast(2),sira=O.dizi(n,function(i){return agir.indexOf(ters?n-1-i:i);}),kefe=[-1,-1],dugme=kar(O.dizi(n,function(i){return i;}),n);
  // Soba borusu: her karo açık kenarlarının toplamı (1 üst, 2 sağ, 4 alt, 8 sol); sol alttan girer, sağ üstten çıkar
  var C=5+z,R=4,DX=[0,1,0,-1],DY=[-1,0,1,0],kr=[];
  function cev(q){return (q<<1&15)|(q>>3);}
  function izle(){var i=(R-1)*C,g=2,l=[],s=0;while(s++<99){var q=kr[i];if(!(q>>g&1))break;l.push(i);var c=[0,1,2,3].filter(function(d){return d!==g&&q>>d&1;})[0],x=i%C+DX[c],y=M.floor(i/C)+DY[c];if(x===C-1&&y===-1){l.tamam=true;break;}if(x<0||y<0||x>=C||y>=R)break;i=y*C+x;g=(c+2)%4;}return l;}
  function boruKur(){
    var en=[7,11,15][z],b=null,s=0;
    while(!b){
      var x=0,y=R-1,g=2,kul={},l={};s=0;
      while(true){kul[y*C+x]=1;s++;if(x===C-1&&y===0&&s>=en){l[y*C+x]=1|1<<g;b=l;break;}
        var c=kar([0,1,2,3].filter(function(d){var X=x+DX[d],Y=y+DY[d];return d!==g&&X>=0&&Y>=0&&X<C&&Y<R&&!kul[Y*C+X];}),1)[0];if(c===undefined)break;l[y*C+x]=1<<c|1<<g;x+=DX[c];y+=DY[c];g=(c+2)%4;}
    }
    var coz=O.dizi(C*R,function(i){return b[i]||(O.rast(3)?3:5);});
    do{kr=coz.map(function(q){for(var k=O.rast(4);k--;)q=cev(q);return q;});}while(izle().tamam||izle().length>2);return {yol:b,coz:coz};
  }
  var bk=boruKur();
  var MORS={A:'.-',B:'-...',D:'-..',E:'.',F:'..-.',G:'--.',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',R:'.-.',S:'...',T:'-',U:'..-',Y:'-.--'},harf=kar(Object.keys(MORS),z?12:8).sort(),cagri=kar(harf,2+M.min(z,1)),bant=[''];
  // z=2: yanıttaki noktalar gün sırasıyla değil işaretle gösterilir, kapıdaki sürgülerin işaretleri başka sırada durur
  var s=3+M.min(z,1),sv=5+z,isa=z>1?kar([0,1,2,3,4],s):null,cs=O.dizi(s,function(i){return i;}),derece=O.dizi(s,function(){return O.rast(sv);}),surgu=O.dizi(s,0);if(!derece.some(Boolean))derece[0]=2;if(isa){var cs0=cs.join();do{cs=kar(cs,s);}while(cs.join()===cs0);}
  var sandik=false,aldi=0,boru=false,ates=false,cevap=false,PR=['#c8473a','#3a78b8','#d99a2b','#3f8f5e','#7d5bb0'],PB=[1,.82,1.08,.76,.92];
  K.esya('kibrit','Kibrit','<path d="M14 40h60l14 12v34H28L14 74z" fill="#b8872e"/><path d="M14 40h60v34H14z" fill="#d9483a"/><path d="M22 48h44v18H22z" fill="#ffe3a0"/><path d="M36 56l14-6 8 8-14 5z" fill="#d9483a"/><path d="M40 38L58 10" stroke="#e8cf9a" stroke-width="6" stroke-linecap="round"/><path d="M58 12q-6-8 4-12 10 8 2 14z" fill="#ff8a2a"/>');

  function dugm(x,y,w,h,t,b){return kutu(x,y+6,w,h,'#1a0f08',14)+kutu(x,y,w,h,'url(#o13pr)',14)+kutu(x+6,y+6,w-12,h-12,'none',10,' stroke="#fff0c0" stroke-opacity=".5" stroke-width="3"')+(t?yazi(x+w/2,y+h/2+(b||34)*.36,b||34,t,'#3a1f0c'):'');}
  function tahta(){return kutu(0,0,1000,540,'url(#o13ta)',22)+O.dizi(5,function(i){return kutu(0,i*108,1000,4,'#1d0f07',0,' opacity=".55"')+yol('M0 '+(i*108+40)+'q240 '+(i%2?26:-20)+' 500 0t500 6M0 '+(i*108+74)+'q300 '+(i%2?-18:16)+' 620 0t380-4',0,2,'rgba(30,14,6,.28)')+oval(180+i*173%760,i*108+56,20,9,'none',' stroke="#2a150a" stroke-opacity=".4" stroke-width="3"');}).join('');}
  function paket(i,x,y,b){var w=104*PB[i],h=92*(PB[(i+2)%5]);return tasi(x,y,b,golge(0,2,w*.56,8,.35)+kutu(-w/2,-h,w,h,PR[i],6)+kutu(-w/2,-h,w,h*.16,'#fff',5,' opacity=".28"')+kutu(-w/2,-h*.14,w,h*.14,'#000',5,' opacity=".2"')+kutu(-w/2,-h*.94,9,h*.88,'#fff',3,' opacity=".18"')+top(0,-h/2,h*.36,'#f7ecd2')+tasi(-h*.24,-h*.74,h*.0048,K.sekil(i,'#2a1810',11)));}
  function terazi(x,y,b,ic){ // kefeler terazinin eğimine göre iner
    var a=kefe[0]<0&&kefe[1]<0?0:kefe[0]<0?1:kefe[1]<0?-1:agir[kefe[0]]>agir[kefe[1]]?-1:1,t=a*.2,X=M.cos(t)*250,Y=M.sin(t)*250;
    return tasi(x,y,b,golge(0,402,170,14,.4)+yol('M-120 400q10-34 60-40h120q50 6 60 40z','url(#o13pr)',4,'#4a2c0c')+yol('M-13 364L-8 30h16l5 334z','url(#o13pr)',3,'#4a2c0c')+'<g transform="rotate('+t*180/M.PI+')">'+yol('M-258 4q130-34 258-22 128-12 258 22l-4 10q-126-20-254-12-128-8-254 12z','url(#o13pr)',3,'#4a2c0c')+top(-252,8,9,'#6b4410')+top(252,8,9,'#6b4410')+yol('M-7 10h14l-7 70z','#8a2a1c')+'</g>'+top(0,0,20,'url(#o13pr)')+yol('M-60 96a62 62 0 0 0 120 0',0,5,'#8a5a1c')+yol('M0 104v16',0,6,'#3a1f0c')+
      [-1,1].map(function(k,i){var px=X*k,py=Y*k+8,q=kefe[i];return yol('M'+(px-92)+' '+(py+196)+'L'+px+' '+py+'l92 196',0,3,'#6b4a1c')+(q>=0&&ic!==false?paket(q,px,py+200,1):'')+yol('M'+(px-108)+' '+(py+194)+'h216q-16 40-70 44h-76q-54-4-70-44z','url(#o13pr)',3,'#4a2c0c')+yol('M'+(px-98)+' '+(py+201)+'h196',0,3,'rgba(255,245,200,.7)');}).join(''));
  }
  function aurora(x,y,w,h,id){return '<clipPath id="'+id+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/></clipPath><g clip-path="url(#'+id+')">'+kutu(x,y,w,h,'url(#o13gk)')+O.dizi(40,function(i){return top(x+(i*.317%1)*w,y+(i*.223%.62)*h,w*(.0016+i%3*.0011),'#fff',' opacity="'+(.35+i%4*.18)+'"');}).join('')+
    '<g class="kc-suz">'+[['#4dffb0',.02,.16,.5],['#35d6e8',.3,.06,.46],['#b06bff',.55,.2,.42]].map(function(q,i){var a=x+q[1]*w,b=y+q[2]*h,l=w*.46,t=h*q[3];return '<path d="M'+a+' '+b+'c'+l*.25+' '+-h*.12+' '+l*.4+' '+h*.14+' '+l*.62+' '+h*.02+'s'+l*.3+' '+-h*.1+' '+l*.42+' '+h*.02+'Q'+(a+l*.6)+' '+(b+t*2)+' '+a+' '+b+'z" fill="url(#o13a'+i+')"/>';}).join('')+'</g>'+
    yol('M'+x+' '+(y+h*.74)+'l'+w*.16+' '+-h*.2+' '+w*.1+' '+h*.1+' '+w*.17+' '+-h*.24+' '+w*.2+' '+h*.26+' '+w*.12+' '+-h*.12+' '+w*.25+' '+h*.2+'v'+h+'h'+-w+'z','#3a5a86')+yol('M'+(x+w*.33)+' '+(y+h*.6)+'l'+w*.1+' '+-h*.2+' '+w*.12+' '+h*.16+' '+-w*.07+' '+-h*.02+' '+-w*.05+' '+h*.05+'z','#c9e4ff')+yol('M'+x+' '+(y+h*.78)+'q'+w*.3+' '+-h*.09+' '+w*.6+' '+-h*.01+'t'+w*.4+' '+-h*.02+'v'+h+'h'+-w+'z','url(#o13kr)');}
  function penguen(x,y,b){return tasi(x,y,b,golge(0,0,34,6,.25)+yol('M-26-34q-4-62 26-66 30 4 26 66 0 32-26 34-26-2-26-34z','#182433')+yol('M-17-30q-2-34 17-40 19 6 17 40-2 24-17 26-15-2-17-26z','#f4f9ff')+yol('M-25-58q-18 18-14 34l14-10zM25-58q18 18 14 34L25-34z','#182433')+top(-8,-80,4,'#fff')+top(8,-80,4,'#fff')+yol('M-7-73h14L0-62z','#ffae35')+yol('M-18 0q8-8 14 0zM4 0q8-8 14 0z','#ffae35'));}
  function disari(x,y,w,h,id,buyuk){return aurora(x,y,w,h,id)+tasi(x+w*.5,y+h*.86,w/900,yol('M-190 6q0-150 190-154T190 6z','#dcefff')+yol('M-190 6q0-150 190-154 40 0 80 14-150 0-170 140z','#fff',0)+yol('M-150-70h300M-186-20H186M-60-140v70M50-142v72M-110-70v50M0-70v50M110-70v50',0,3,'#9cc0e0')+yol('M-46 8q0-70 46-72t46 72z','#2a4468')+yol('M250 10v-190',0,12,'#6b4424')+kutu(-150,-262,300,116,'#3a2110',10)+kutu(-154,-268,300,116,'#8a5a30',10)+kutu(-144,-258,280,96,'none',6,' stroke="#e8c892" stroke-width="4"')+yol('M-100-152v30M100-152v30',0,12,'#6b4424')+yol('M-158-264q40-22 90-10t100-8 118 14l-4 12h-300z','#fff')+(buyuk?yazi(-4,-184,74,cagri.join(' '),'#fff3d6'):cagri.map(function(q,i){return kutu(-4+(i-(cagri.length-1)/2)*56-16,-226,32,38,'#fff3d6',4,' opacity=".75"');}).join(''))+yol('M250-180l74 26-74 26z','#e2473b'))+penguen(x+w*.2,y+h*.95,w*.0011)+penguen(x+w*.27,y+h*.97,w*.0009)+penguen(x+w*.84,y+h*.96,w*.0012)+'</g>';}
  function buzlu(x,y,w,h){var S='';for(var i=0;i<9;i++){var X=x+(i*.283%1)*w,Y=y+(i*.417%1)*h,r=w*(.07+i%3*.03);for(var j=0;j<6;j++)S+='<path transform="translate('+X.toFixed(0)+' '+Y.toFixed(0)+') rotate('+(j*60+i*17)+')" d="M0 0V'+-r.toFixed(0)+'M0 '+(-r*.45).toFixed(0)+'l'+(r*.24).toFixed(0)+' '+(-r*.24).toFixed(0)+'M0 '+(-r*.45).toFixed(0)+'l'+(-r*.24).toFixed(0)+' '+(-r*.24).toFixed(0)+'"/>';}return kutu(x,y,w,h,'url(#o13bz)')+'<g stroke="#fff" stroke-width="'+w*.006+'" stroke-linecap="round" fill="none" opacity=".75">'+S+'</g>';}
  function mors(x,y,w,h){var k=harf.length,c=k>8?3:2,r=k/c;return kutu(x,y,w,h,'#f2e7c9',w*.02)+kutu(x+w*.02,y+h*.03,w*.96,h*.94,'none',w*.012,' stroke="#8a3a24" stroke-width="'+w*.006+'"')+yazi(x+w/2,y+h*.14,h*.09,'MORS','#8a3a24')+harf.map(function(q,i){var X=x+w*(.06+M.floor(i/r)*.94/c),Y=y+h*(.29+i%r*.185),p=X+w*.09;return yazi(X+w*.02,Y+h*.035,h*.1,q,'#2a1810')+MORS[q].split('').map(function(m){var e=m==='-'?w*.042:w*.018,S=kutu(p,Y-h*.02,e,h*.04,'#1f4a6b',h*.02);p+=e+w*.011;return S;}).join('');}).join('');}
  function boruC(q,x,y,c,sic){var u=c/2,p='',X=x+u,Y=y+u,l=[0,1,2,3].filter(function(d){return q>>d&1;});var d=l[1]-l[0]===2?'M'+(X+DX[l[0]]*u)+' '+(Y+DY[l[0]]*u)+'L'+(X+DX[l[1]]*u)+' '+(Y+DY[l[1]]*u):'M'+(X+DX[l[0]]*u)+' '+(Y+DY[l[0]]*u)+'Q'+X+' '+Y+' '+(X+DX[l[1]]*u)+' '+(Y+DY[l[1]]*u);p=yol(d,0,c*.42,'#0c1013')+yol(d,0,c*.36,sic?'#8a4a22':'#37424a')+yol(d,0,c*.22,sic?'#c9743a':'#566570')+yol(d,0,c*.06,sic?'#ffd0a0':'#a9bac4');
    return p.replace(/stroke-linecap="round"/g,'stroke-linecap="butt"')+l.map(function(k){var w=c*.5,t=c*.09;return k%2?kutu(k===1?x+c-t:x,Y-w/2,t,w,'url(#o13mt)',2):kutu(X-w/2,k===0?y:y+c-t,w,t,'url(#o13mt)',2);}).join('');}
  function termo(x,y,h,q,ad){var st=(h-80)/(sv-1);return kutu(x-44,y,88,h,'#1a0f08',44,' opacity=".35"')+kutu(x-40,y-4,80,h,'#eef6fb',40)+kutu(x-9,y+20,18,h-50,'#c5d8e4',9)+top(x,y+h-34,26,'#d8382c')+kutu(x-6,y+h-60-(q)*st,12,30+q*st,'#d8382c',6)+O.dizi(sv,function(i){return kutu(x+13,y+h-62-i*st,14,4,'#2a4a5e',2);}).join('');}
  function alev(x,y,b){return tasi(x,y,b,yol('M-40 0q-26-40 4-72 2 20 14 22-6-50 26-84 0 34 20 50 6-10 4-24 34 40 14 88-10 22-42 24-30 0-40-4z','#ff7a1f')+yol('M-24 0q-14-28 6-46 4 16 12 14-2-28 14-46 4 26 16 36 12 18 0 34-10 12-26 12-16 0-22-4z','#ffc23a')+yol('M-10 0q-8-16 6-28 10-4 14 10 4 12-4 20z','#fff3b8'));}
  function tavan(){var t='';for(var i=0;i<11;i++){var y=40+i*58;t+=kutu(0,y,1400,58,'url(#o13ku)')+kutu(0,y+54,1400,5,'#140a05',0,' opacity=".75"')+kutu(0,y+7,1400,3,'#ffd9a0',0,' opacity=".16"')+yol('M'+(i*131%500)+' '+(y+30)+'q150-9 310 0t340-3',0,2,'rgba(20,8,2,.35)')+oval(140+i*317%1200,y+30,18,8,'#3a1d0c',' opacity=".5"');}return t;}
  return{gizli:{agir:agir,sira:sira,dugme:dugme,bk:bk,kr:kr,C:C,mors:MORS,cagri:cagri,derece:derece,sv:sv,cs:cs,isa:isa,h:isa?380:440},ad:'Kutup İstasyonu',giris:'Dışarısı eksi kırk, soba sönmüş, kapı donmuş.',
  ciz:function(){
    return '<defs>'+gec('o13ku',['#4a2a16','#8a5630','#6d4022','#3a200f'])+gec('o13ze',['#5a371d','#24130a'])+gec('o13ta',['#7a4a28','#5a3218'])+gec('o13gk',['#050b24','#0f2350','#1f4a74'])+gec('o13kr',['#ffffff','#a9cdee','#6d9acb'])+gec('o13a0',['rgba(77,255,176,0)','rgba(77,255,176,.85)','rgba(77,255,176,0)'])+gec('o13a1',['rgba(53,214,232,0)','rgba(53,214,232,.75)','rgba(53,214,232,0)'])+gec('o13a2',['rgba(176,107,255,0)','rgba(190,120,255,.75)','rgba(176,107,255,0)'])+gec('o13bz',['rgba(224,243,255,.95)','rgba(150,198,232,.93)','rgba(214,238,255,.97)'],'x2="1" y2="1"')+gec('o13mt',['#23292e','#8b9aa3','#23292e'],'x2="1" y2="0"')+gec('o13so',['#14181b','#454f57','#6b7780','#363f46','#0f1214'],'x2="1" y2="0"')+gec('o13kp',['#6b4a34','#8d684b','#6b4a34'],'x2="1" y2="0"')+gec('o13tas',['#7d8489','#4b5156'])+
      rad('o13pr',[[0,'#ffedb0'],[.4,'#d9a63c'],[1,'#8a5a1c']],'cx=".3" cy=".25" r=".95"')+rad('o13is',[[0,'#ffb04a',.75],[.4,'#ff7a1f',.28],[1,'#ff7a1f',0]])+rad('o13sg',[[0,'#07142c',0],[1,'#07142c',.62]],'cx=".18" cy=".32" r=".95"')+rad('o13la',[[0,'#ffe2a0',.7],[1,'#ffb04a',0]])+'</defs>'+
      tavan()+kutu(0,0,1400,52,'#2a160a')+kutu(0,46,1400,8,'#8a5630')+[120,500,1010,1330].map(function(x){return yol('M'+x+' 0h54l-8 66h-38z','#4a2a16',3,'#1a0c05')+kutu(x+9,58,36,5,'#a87544');}).join('')+
      kutu(0,678,1400,182,'url(#o13ze)')+kutu(0,672,1400,9,'#a87544')+O.dizi(12,function(i){return yol('M'+(i*260-720)+' 860L'+(i*122)+' 682',0,3,'rgba(10,4,1,.55)');}).join('')+O.dizi(10,function(i){return kutu(i*151%1300,700+i*47%140,60,2,'#d9a06a',0,' opacity=".18"');}).join('')+
      // halı
      oval(690,806,420,46,'#5a1f1c')+oval(690,802,420,46,'#a83a30')+oval(690,802,376,38,'none',' stroke="#f0d9a8" stroke-width="7" stroke-dasharray="26 14"')+oval(690,802,300,28,'#7a2822')+oval(690,802,190,16,'none',' stroke="#f0d9a8" stroke-width="5"')+
      // pencere
      yer('cam',kutu(44,120,412,300,'#1a0c05',8,' opacity=".5"')+kutu(38,112,412,300,'#8a5630',8)+kutu(44,118,400,288,'none',6,' stroke="#c98d56" stroke-width="4"')+(ates?disari(64,138,360,248,'o13p1'):aurora(64,138,360,248,'o13p1')+'</g>'+buzlu(64,138,360,248))+kutu(238,138,12,248,'#6d4022')+kutu(64,256,360,10,'#6d4022')+yol('M64 386v-26q60-18 110 4t116-8 134 8v22z','#f4fbff')+kutu(26,406,436,20,'#a87544',5)+kutu(26,420,436,8,'#3a1d0c',4))+
      yol('M30 104q210-22 428 0',0,8,'#3a1d0c')+[[28,1],[464,-1]].map(function(q){return yol('M'+q[0]+' 104q'+q[1]*76+' 60 '+q[1]*30+' 150 '+q[1]*-14+' 80 '+q[1]*-6+' 150h'+q[1]*-20+'z','#8f2f28',3,'#3f110d')+yol('M'+(q[0]+q[1]*10)+' 112q'+q[1]*22+' 80 0 280',0,4,'rgba(255,180,160,.3)');}).join('')+
      // masa
      golge(246,770,240,14,.5)+kutu(40,560,24,206,'#4a2a16')+kutu(424,560,24,206,'#4a2a16')+kutu(50,560,388,60,'#5a3218')+kutu(60,570,170,42,'#7a4a28',4)+kutu(246,570,180,42,'#7a4a28',4)+top(145,592,7,'#d9a63c')+top(336,592,7,'#d9a63c')+kutu(24,542,440,22,'#a87544',5)+kutu(24,542,440,6,'#e0b080',3,' opacity=".7"')+
      yer('telgraf',kutu(48,524,176,20,'#3a1d0c',4)+kutu(56,452,84,74,'#4a2a16',6)+kutu(62,458,72,62,'#6d4022',5)+top(98,484,22,'#f2e7c9')+yol('M98 484l12-13',0,4,'#8a2a1c')+top(98,484,22,'none',' stroke="#d9a63c" stroke-width="5"')+top(76,512,4,ates?'#4be07a':'#5a2a26')+top(120,512,4,'#d9a63c')+kutu(154,514,60,10,'#d9a63c',3)+yol('M160 508L212 498',0,8,'#d9a63c')+top(212,492,12,'#1a1008')+top(208,488,4,'#8a7a6a')+(cevap?yol('M140 470q40-14 60 4 14 16 34 6v26q-24 8-40-8-20-14-54-2z','#f7f0dc',2,'#b9a878'):top(176,470,16,'#d9a63c')+top(176,470,8,'#6b4410')))+
      yer('terazi',O.dizi(n,function(i){return kefe.indexOf(i)<0?paket(i,100+i*(288/(n-1)),764,.6):'';}).join('')+terazi(344,404,.34))+
      // mors afişi, kar ayakkabısı
      yer('mors',kutu(490,140,206,176,'#000',4,' opacity=".35"')+don(-1.5,590,220,mors(486,134,206,176)+top(588,142,6,'#d8382c')))+
      don(16,560,440,oval(560,430,36,76,'none',' stroke="#c98d56" stroke-width="9"')+yol('M532 400h56M526 424h68M526 446h68M534 470h52M548 360v140M572 360v140',0,3,'#e8d0a0')+yol('M560 504v34',0,9,'#c98d56'))+don(-16,628,440,oval(628,430,36,76,'none',' stroke="#c98d56" stroke-width="9"')+yol('M600 400h56M594 424h68M594 446h68M602 470h52M616 360v140M640 360v140',0,3,'#e8d0a0')+yol('M628 504v34',0,9,'#c98d56'))+
      // sandık
      golge(590,768,132,13,.5)+yer('sandik',kutu(482,640,216,124,'#6d4022',6)+O.dizi(3,function(i){return kutu(482,640+i*41,216,3,'#2a150a');}).join('')+(sandik?yol('M482 640L500 566H680L698 640z','#4a2a16',3,'#1a0c05')+kutu(496,630,188,24,'#140a05',4)+(aldi?'':tasi(552,574,.72,K.ESYA.kibrit[1])):yol('M478 642q0-52 40-54h144q40 2 40 54z','#8a5630',3,'#2a150a')+yol('M496 608q4-12 26-13h136',0,4,'rgba(255,220,170,.4)'))+[512,652].map(function(x){return kutu(x,sandik?654:590,18,sandik?110:174,'url(#o13mt)',2);}).join('')+kutu(536,662,108,56,'url(#o13pr)',6)+O.dizi(n,function(i){return top(590+(i-(n-1)/2)*20,690,7,'#4a2c0c');}).join(''))+
      // soba
      kutu(730,440,276,300,'#5d6469',4)+O.dizi(5,function(i){return O.dizi(4,function(j){return kutu(733+j*69-(i%2?22:0)+(j===0&&i%2?22:0),443+i*60,(j===0&&i%2?44:66)-(j===3?(i%2?0:3):0),56,'url(#o13tas)',5);}).join('');}).join('')+oval(866,610,330,290,'url(#o13is)',ates?' class="kc-titre"':' opacity="0"')+kutu(716,738,304,24,'#7d8489',4)+
      yer('boru',kutu(792,54,154,392,'#000',0,' opacity="0"')+oval(868,60,58,12,'#23292e')+(boru?kutu(838,56,60,390,'url(#o13so)')+[130,230,330].map(function(y){return kutu(830,y,76,16,'url(#o13mt)',3);}).join(''):kutu(838,56,60,78,'url(#o13so)')+kutu(830,122,76,14,'url(#o13mt)',3)+don(24,850,214,kutu(820,170,60,84,'url(#o13so)',3)+kutu(812,166,76,14,'url(#o13mt)',3)+kutu(812,246,76,14,'url(#o13mt)',3))+don(-32,896,318,kutu(868,280,58,76,'url(#o13so)',3)+kutu(860,276,74,14,'url(#o13mt)',3))+kutu(838,388,60,58,'url(#o13so)')+kutu(830,384,76,14,'url(#o13mt)',3)+yol('M846 140l8 20M884 140l-6 26M848 384l10-18',0,4,'#0c0f11')))+
      yer('soba',golge(868,752,140,12,.6)+yol('M780 700l-14 48M956 700l14 48',0,16,'#1a1e21')+kutu(766,452,204,262,'url(#o13so)',16)+kutu(752,440,232,24,'url(#o13mt)',8)+kutu(752,440,232,6,'#c5d0d6',4,' opacity=".6"')+kutu(788,500,160,140,'#0c0f11',14)+(ates?kutu(796,508,144,124,'#5a1a08',10)+'<g class="kc-titre">'+alev(868,622,1.05)+alev(826,624,.6)+alev(910,624,.66)+'</g>':kutu(796,508,144,124,'#12171a',10)+yol('M822 616l92-14M820 600l88 18',0,16,'#3a2416'))+yol('M868 508v124M796 570h144',0,5,'#23292e')+kutu(788,500,160,140,'none',14,' stroke="#8b9aa3" stroke-width="6"')+kutu(944,556,20,34,'#d9a63c',6)+O.dizi(5,function(i){return kutu(806+i*26,662,16,28,ates?'#ff9a3a':'#0c0f11',5);}).join(''))+
      // kapı
      golge(1180,746,170,14,.5)+yer('kapi',kutu(1036,160,290,586,'#2a150a',8)+kutu(1046,170,270,574,'#a87544',6)+kutu(1062,186,238,558,'url(#o13kp)',3)+O.dizi(4,function(i){return kutu(1062+i*59.5+56,186,4,558,'#2a150a',0,' opacity=".7"')+yol('M'+(1086+i*59)+' 200q-8 160 4 300t-4 230',0,2,'rgba(30,14,6,.35)');}).join('')+[232,650].map(function(y){return kutu(1062,y,238,26,'url(#o13mt)',3)+[1080,1140,1220,1280].map(function(x){return top(x,y+13,5,'#c5d0d6');}).join('');}).join('')+top(1181,330,46,'#6b7780')+top(1181,330,36,ates?'url(#o13gk)':'#dff1ff')+(ates?yol('M1150 322q30-22 62 4',0,9,'rgba(77,255,176,.6)'):'')+kutu(1090,430,182,150,'#1a0f08',10)+kutu(1096,436,170,138,'url(#o13mt)',8)+surgu.map(function(q,i){var X=1181+(i-(s-1)/2)*30;return kutu(X-7,448,14,114,'#0f1316',7)+kutu(X-11,544-q*(92/(sv-1)),22,14,'#d8382c',4);}).join('')+
        (ates?'':yol('M1046 170h270v90q-16-50-40-46t-40 10-46-8-50 14-44-10-50 40z','#eef8ff',0,'',0)+yol('M1046 744v-60q40-28 84-4t84-6 102 10v60z','#eef8ff')+yol('M1100 440l22 34M1250 446l-20 30M1140 560l24-26M1230 566l-14-30',0,5,'#dff1ff')+kutu(1090,430,182,150,'#cfe9ff',10,' opacity=".5"')))+
      // fener
      '<g class="kc-salla">'+yol('M984 50v64',0,4,'#1a0c05')+oval(984,152,96,96,'url(#o13la)')+kutu(966,112,36,10,'#23292e',4)+yol('M966 122h36l8 56h-52z','#ffe9a8',4,'#23292e')+top(984,154,11,'#ff9a3a')+kutu(956,176,56,12,'#23292e',4)+'</g>'+
      (ates?'':'<rect width="1400" height="860" fill="url(#o13sg)" pointer-events="none"/>');
  },
  is:{
    mors:function(){bak(K,'Mors tablosu',mors(0,0,1000,540));},
    terazi:function(){
      var el=-1,ex=0,ey=0,bx=0,by=0,kay=false;function ev(i){return 500+(i-(n-1)/2)*170;}
      function kf(k){var a=kefe[0]<0&&kefe[1]<0?0:kefe[0]<0?1:kefe[1]<0?-1:agir[kefe[0]]>agir[kefe[1]]?-1:1,g=k?1:-1;return[500+M.cos(a*.2)*250*g*.84,46+(M.sin(a*.2)*250*g+208)*.84];}
      var p=ped(K,'Terazi',function(t,x,y,ip){
        if(t===0){el=-1;[0,1].forEach(function(k){var q=kf(k);if(kefe[k]>=0&&icte(x,y,q[0]-80,q[1]-110,160,130))el=kefe[k];});if(el<0)for(var i=0;i<n;i++)if(kefe.indexOf(i)<0&&icte(x,y,ev(i)-80,404,160,130))el=i;if(el<0)return;bx=x;by=y;ex=x;ey=y;kay=false;O.ses('tik');yz();return;}
        if(el<0)return;ex=x;ey=y;if(M.abs(x-bx)+M.abs(y-by)>16)kay=true;
        if(t===2){var o=kefe.indexOf(el),h=-1;if(!ip){if(kay)h=y<400?(x<500?0:1):-1;else if(o<0)h=kefe[0]<0?0:1;if(o>=0)kefe[o]=-1;if(h>=0)kefe[h]=el;O.gurultu(.1,400,.5);}el=-1;}yz();
      });
      function yz(){var gz=kefe.slice(),k=el>=0&&kay?kefe.indexOf(el):-1,s1=tahta()+kutu(0,494,1000,46,'#2a150a',0,' opacity=".5"');if(k>=0)kefe[k]=-1;s1+=terazi(500,46,.84);kefe=gz;for(var i=0;i<n;i++)if(kefe.indexOf(i)<0&&!(el===i&&kay))s1+=paket(i,ev(i),520,1);else s1+=oval(ev(i),518,46,8,'#1a0c05',' opacity=".4"');if(el>=0&&kay)s1+=paket(el,ex,ey+44,1.1);p.yz(s1);}yz();
    },
    sandik:function(){
      if(sandik){if(!aldi){aldi=1;K.ver('kibrit');K.ciz();}else K.de('Sandık boş.');return;}
      var l=[],w=n>4?178:210,p=ped(K,'Sandığın kilidi',function(t,x,y){if(t||y<240||y>450)return;dugme.forEach(function(i,j){if(M.abs(x-(500+(j-(n-1)/2)*w))<w/2&&l.indexOf(i)<0){{l.push(i);O.nota(420+l.length*80,.08);yz();if(l.length<n)return;if(l.join()===sira.slice(0,n).join())p.oldu(function(){sandik=true;K.de('Sandık açıldı.');K.ciz();});else{l=[];K.hata(p.e);yz();}}}});});
      function yz(){
        var tuy=tasi(0,0,1,yol('M-46 22Q-30-26 44-34 40 14-10 24l-22 0-20 18','#f7ecd2',4,'#4a2c0c')+yol('M-34 20Q0 0 34-26',0,3,'#4a2c0c')),ors=yol('M-54-26h100v18q-34 6-34 26l22 18h-74l20-18q0-20-34-26z','#4a2c0c',3,'#2a1808');
        p.yz(tahta()+kutu(230,34,540,134,'#1a0c05',14,' opacity=".5"')+kutu(224,28,540,134,'url(#o13pr)',14)+kutu(234,38,520,114,'none',9,' stroke="#4a2c0c" stroke-width="3"')+tasi(ters?660:326,94,1.1,tuy)+tasi(ters?326:660,94,1.1,ors)+yol('M410 94h160m-26-24l28 24-28 24',0,12,'#4a2c0c')+
          dugme.map(function(i,j){var X=500+(j-(n-1)/2)*w,v=l.indexOf(i)>=0;return top(X,350,82,'#1a0c05')+top(X,v?350:342,76,'url(#o13pr)')+top(X,v?350:342,60,v?'#ffe9a8':PR[i])+tasi(X-40,(v?350:342)-40,.8,K.sekil(i,v?'#4a2c0c':'#fff',11));}).join(''));
      }yz();
    },
    boru:function(){
      if(boru){K.de('Boru yerinde.');return;}
      var c=118,x0=(1000-C*c)/2,y0=34,p=ped(K,'Soba borusu',function(t,x,y){if(t)return;var i=M.floor((x-x0)/c),j=M.floor((y-y0)/c);if(i<0||j<0||i>=C||j>=R)return;kr[j*C+i]=cev(kr[j*C+i]);O.gurultu(.07,1100,.5);yz();if(izle().tamam)p.oldu(function(){boru=true;K.de('Boru bacaya bağlandı.');K.ciz();});});
      function yz(){var l=izle();p.yz(tahta()+kutu(x0-12,y0-12,C*c+24,R*c+24,'#1a0f08',12)+kr.map(function(q,i){var X=x0+i%C*c,Y=y0+M.floor(i/C)*c;return kutu(X+2,Y+2,c-4,c-4,(i+M.floor(i/C))%2?'#4a3324':'#523a29',6)+boruC(q,X+2,Y+2,c-4,l.indexOf(i)>=0);}).join('')+kutu(x0+c/2-30,y0+R*c,60,40,'url(#o13mt)')+kutu(x0+C*c-c/2-30,0,60,y0,'url(#o13mt)')+yol('M'+(x0+c/2-14)+' 534l14-16 14 16z','#ff8a2a')+yol('M'+(x0+C*c-c/2-14)+' 20l14-16 14 16z','#ff8a2a'));}yz();
    },
    soba:function(){if(ates){K.de('Soba gürül gürül yanıyor.');return;}if(!boru){K.de('Sobanın borusu dağılmış.');return;}if(K.kullan('kibrit')){ates=true;O.gurultu(.6,700,.6);K.de('Soba yandı, buzlar çözüldü.');K.ciz();}else K.de('Sobada odun var ama yanmıyor.');},
    cam:function(){if(!ates)K.de('Cam buz tutmuş, dışarısı görünmüyor.');else bak(K,'Pencere',kutu(0,0,1000,540,'#6d4022',22)+disari(26,26,948,488,'o13p2',1)+kutu(26,26,948,488,'none',4,' stroke="#c98d56" stroke-width="6"'));},
    telgraf:function(){
      if(!ates){K.de('Cihaz donmuş, çalışmıyor.');return;}if(cevap){serit();return;}bant=[''];
      var B=[[60,170],[250,230],[500,250],[770,170]],p=ped(K,'Telgraf',function(t,x,y){
        if(t||y<330||y>500)return;var k=-1;B.forEach(function(q,i){if(x>=q[0]&&x<=q[0]+q[1])k=i;});if(k<0)return;var u=bant.length-1;
        if(k<2){if(bant[u].length<4){bant[u]+=k?'-':'.';O.nota(700,k?.28:.09);}}
        else if(k===3){if(bant[u])bant[u]=bant[u].slice(0,-1);else if(u){bant.pop();}O.ses('tik');}
        else if(bant[u]){O.ses('tik');if(bant.length===cagri.length){yz();if(bant.every(function(q,i){return q===MORS[cagri[i]];}))p.oldu(function(){cevap=true;K.de('Telgraftan yanıt geldi.');K.ciz();});else{K.hata(p.e);bant=[''];K.a.sure(yz,350);}return;}bant.push('');}
        yz();
      });
      function yz(){var X=112;p.yz(tahta()+kutu(30,60,940,190,'#1a0c05',14,' opacity=".6"')+kutu(40,84,920,130,'#f7f0dc',4)+O.dizi(23,function(i){return top(60+i*40,96,5,'#c9b98a')+top(60+i*40,202,5,'#c9b98a');}).join('')+bant.map(function(b,i){var t=b.split('').map(function(m){var e=m==='-'?34:15,q=kutu(X,142,e,15,'#1f4a6b',7);X+=e+9;return q;}).join('');if(i<bant.length-1){t+=yol('M'+(X+7)+' 116v68',0,5,'#c8473a');X+=26;}return t;}).join('')+kutu(X,130,4,40,'#c8473a')+top(24,150,54,'url(#o13pr)')+top(24,150,20,'#4a2c0c')+top(976,150,54,'url(#o13pr)')+top(976,150,20,'#4a2c0c')+
        B.map(function(q,i){return dugm(q[0],330,q[1],150,i===2?'Harf bitti':i===3?'Sil':'',40)+(i===0?top(145,405,22,'#3a1f0c'):i===1?kutu(305,385,120,40,'#3a1f0c',20):'');}).join('')+O.dizi(cagri.length,function(i){return top(500+(i-(cagri.length-1)/2)*40,286,11,i<bant.length-1?'#ffd24a':'#1a0c05');}).join(''));}yz();
    },
    kapi:function(){
      if(!ates){K.de('Kapının kilidi buz içinde.');return;}
      var w=s>4?165:200,X=O.dizi(s,function(i){return 500+(i-(s-1)/2)*w;}),h=isa?380:440,st=(h-80)/(sv-1),el=-1,p=ped(K,'Kapının kilidi',function(t,x,y){
        if(t===0){el=-1;X.forEach(function(q,i){if(M.abs(x-q)<w/2)el=i;});}if(el<0)return;
        var v=M.max(0,M.min(sv-1,M.round((50+h-60-y)/st)));if(v!==surgu[el]){surgu[el]=v;O.nota(240+v*45,.05);yz();}
        if(t===2){el=-1;if(surgu.join()===derece.join())p.oldu(K.gecti);}
      });
      function yz(){p.yz(kutu(0,0,1000,540,'url(#o13kp)',22)+O.dizi(4,function(i){return kutu(i*250-3,0,6,540,'#2a150a');}).join('')+kutu(60,20,880,500,'#23292e',24)+kutu(68,28,864,484,'none',18,' stroke="#8b9aa3" stroke-width="5"')+X.map(function(x,i){return termo(x,50,h,surgu[i])+O.dizi(sv,function(j){return yazi(x-65,50+h-54-j*st,20,'−'+(sv-j)*5,'#a9bac4');}).join('')+kutu(x-42,50+h-77-surgu[i]*st,84,32,'#d9a63c',10)+kutu(x-36,50+h-73-surgu[i]*st,72,9,'#fff0c0',5,' opacity=".7"')+top(x,50+h-61-surgu[i]*st,5,'#6b4410')+(isa?top(x,470,36,'#f7ecd2')+tasi(x-24,444,.48,K.sekil(isa[i],'#2a1810',11)):'');}).join(''));}yz();
    }
  }};
  function serit(){var w=760/s,st=340/(sv-1);bak(K,'Gelen yanıt',kutu(0,0,1000,540,'#f7f0dc',10)+O.dizi(17,function(i){return top(18,24+i*31,7,'#c9b98a')+top(982,24+i*31,7,'#c9b98a');}).join('')+O.dizi(sv,function(i){return kutu(130,440-i*st,800,3,'#b9cbd6')+yazi(84,450-i*st,30,'−'+(sv-i)*5,'#2a4a5e');}).join('')+yol('M'+derece.map(function(d,i){return (150+w*(i+.5))+' '+(441-derece[cs[i]]*st);}).join('L'),0,7,'#c8473a')+derece.map(function(_,i){var d=derece[cs[i]],X=150+w*(i+.5);return kutu(X-1.5,441-d*st,3,d*st+20,'#c8473a',0,' opacity=".35"')+top(X,441-d*st,16,'#c8473a')+top(X,441-d*st,7,'#fff')+(isa?tasi(X-22,466,.44,K.sekil(isa[cs[i]],'#2a4a5e',12)):yazi(X,504,34,i+1+'.','#2a4a5e'));}).join(''));}
});
O.kacisOda(14,function(K){ // Banka Kasası
  var z=K.z,kutu=K.kutu,yer=K.yer,top=K.top,yazi=K.yazi,yol=K.yol,gec=K.gec,tasi=K.tasi,kar=K.kar;
  // Kiralık kasalar: ipuçları üretilir, tek dizilişe izin verecek kadar biriktirilir, fazlası atılır
  var AD=['Taç','Yıldız','Ay','Çan','Elmas'],EK=['tacın','yıldızın','ayın','çanın','elmasın'],n=z?5:4;
  function kucuk(e){return ['taç','yıldız','ay','çan','elmas'][e];}
  function dizilis(){var l=[];(function f(p,k){if(p.length===n){l.push(p);return;}for(var i=0;i<n;i++)if(k.indexOf(i)<0)f(p.concat(i),k.concat(i));})([],[]);return l;}
  var HEP=dizilis(),dogru=kar(HEP,1)[0]; // dogru[simge]=soldan kaçıncı kutu
  function kuralKur(){
    var h=[],a,b;
    for(a=0;a<n;a++){if(z<1)h.push([a,0,'s',AD[a]+' soldan '+(dogru[a]+1)+'. kutuda.']);h.push([a,0,'u',AD[a]+' uçlarda değil.']);for(b=0;b<n;b++)if(a!==b){h.push([a,b,'h',AD[a]+', '+EK[b]+' hemen sağında.']);h.push([a,b,'l',AD[a]+', '+EK[b]+' solunda bir yerde.']);if(a<b){h.push([a,b,'y',AD[a]+' ile '+kucuk(b)+' yan yana değil.']);h.push([a,b,'t',AD[a]+' ile '+kucuk(b)+' arasında tek kutu var.']);}}}
    function tut(k,p){var x=p[k[0]],y=p[k[1]];return k[2]==='s'?x===dogru[k[0]]:k[2]==='u'?x>0&&x<n-1:k[2]==='h'?x===y+1:k[2]==='l'?x<y:k[2]==='y'?M.abs(x-y)>1:M.abs(x-y)===2;}
    function say(l){return HEP.filter(function(p){return l.every(function(k){return tut(k,p);});}).length;}
    h=h.filter(function(k){return tut(k,dogru);});
    for(var d=0;d<400;d++){
      var l=[],t=HEP.length,kr=kar(h,h.length),dz=0;for(var i=0;i<kr.length&&t>1;i++){if((kr[i][2]==='h'||kr[i][2]==='s')&&++dz>1)continue;var s=say(l.concat([kr[i]]));if(s<t){l.push(kr[i]);t=s;}}
      if(t>1)continue;for(i=l.length;i--;){var c=l.filter(function(_,j){return j!==i;});if(say(c)===1)l=c;}
      if(l.length>=[2,3,4][z]&&l.length<=[4,4,5][z])return l;
    }
    return h.filter(function(k){return k[2]==='h';}).slice(0,n-1);
  }
  var kural=kuralKur(),yuva=O.dizi(n,-1);
  // Kilit çubukları: [yatay mı][çizgi][baş][boy]; ilk parça sağdaki yarıktan çıkar
  var CUB=[['1222 0002 0422 0302 1322 0442 0522 1042','1202 1113 1522 0232 0413 1442 0142 1022','1202 1322 1433 0412 0203 0133 1042','1202 1032 0322 1433 0503 1342 1303','1202 1402 0223 1532 0502 1432 0303','1222 1122 1142 0542 0113 1032 0422 0522','1202 1412 1013 1503 1112 1542 0513 1433','1202 0512 0542 1022 0222 1432 1302 1042','1222 0413 1512 0332 1442 1302 1532','1202 1402 0442 0312 1032 0523 0422 1302'],
  ['1212 1022 1442 0322 1312 1002 0502 0413 0242 0522','1202 0232 0102 0442 0302 0212 1042 1512 0412 0532','1212 0023 1042 0342 1342 0233 1012 0133 0302 0412','1212 0412 1312 1022 0142 0542 1532 1342 0323 0042','1212 0002 1433 0312 1542 0503 0242 1322 0132 1022','1212 0322 1442 0132 1103 1422 1013 0522 0502 0412','1202 0203 1513 1403 0503 0102 0422','1222 0132 1442 1132 1022 0513 1542 0232 0102 0332','1202 0513 1512 1542 1433 1022 0223 1112','1202 0132 1442 1103 0042 1422 0403 0322 1522 0522'],
  ['1202 1513 1013 0313 0412 0042 0232 1432 0532 0132 0212','1212 0303 1042 0042 0132 1332 1532 0002 1512 1442 1142 0522','1222 1012 0032 0332 0132 1502 0302 0522 0413 1532 1442','1202 1003 0313 0222 0502 0032 0522 1522 1413 0432','1222 0232 1432 0542 0122 1012 0413 1522 1502 1122 0502 0013','1202 0402 1103 0322 0222 0502 0242 0032 1022 1542 1432','1202 0142 1312 0413 1002 0302 0523 0322 0033 0202 1432','1212 1502 0233 1003 0032 0322 1442 1342 1102 0503 1132','1202 0032 1532 1113 0132 0402 0542 0512 0222 1422 0422','1202 0503 1112 1022 1132 0432 1413 1502 0002 1302 0222 1532']][z];
  var cub=CUB[O.rast(CUB.length)].split(' ').map(function(q){return q.split('').map(Number);}),ilkCub=cub.map(function(q){return q.slice();});
  // Filmler: yedi parçalı rakamların parçaları ve dönüş oku iki filme bölünür
  var F=3+z-(z>1?1:0),kod=[],yn=O.rast(2);for(var i=0,e=0;i<F;i++){var r;do{r=O.rast(10);}while(r===e);kod.push([(yn+i)%2?1:-1,r]);e=r;}
  // z=2: filmde rakam yerine simge vardır, rakam o simgenin kasasının içindedir
  var icNo=null,kodSim=null;if(z>1){icNo=kar([0,1,2,3,4,5,6,7,8,9],n);kodSim=kar([0,1,2,3,4],F);if(!icNo[dogru[kodSim[0]]])kodSim.reverse();kod.forEach(function(q,i){q[1]=icNo[dogru[kodSim[i]]];});}
  var SEG=[[1,1,1,0,1,1,1],[0,0,1,0,0,1,0],[1,0,1,1,1,0,1],[1,0,1,1,0,1,1],[0,1,1,1,0,1,0],[1,1,0,1,0,1,1],[1,1,0,1,1,1,1],[1,0,1,0,0,1,0],[1,1,1,1,1,1,1],[1,1,1,1,0,1,1]],bol=kod.map(function(q){var l=[],k=[0,0];SEG[q[1]].forEach(function(v,i){if(v)l.push(i);});l=kar(l,l.length);var o={};l.forEach(function(s,i){o[s]=i<2?i:O.rast(2);k[o[s]]++;});return o;});
  var kasa=false,cel=0,f1=false,f2=false,tam=false,fx=(O.rast(2)?1:-1)*(80+O.rast(48)),fy=(O.rast(2)?1:-1)*(60+O.rast(38)),adim=0,iz=[];
  function filmS(c){return '<path d="M12 20h76v60H12z" fill="'+c+'" opacity=".8"/><path d="M12 20h76v60H12z" fill="none" stroke="#dff4ff" stroke-width="4"/><path d="M18 26h7v7h-7zM31 26h7v7h-7zM44 26h7v7h-7zM57 26h7v7h-7zM70 26h7v7h-7zM18 67h7v7h-7zM31 67h7v7h-7zM44 67h7v7h-7zM57 67h7v7h-7zM70 67h7v7h-7z" fill="#0d1a26"/>';}
  K.esya('film1','Mavi film',filmS('#5aa9d8')+'<path d="M32 42v14M44 40h14M66 46v12" stroke="#0d1a26" stroke-width="6"/>');
  K.esya('film2','Yeşil film',filmS('#5fbf8f')+'<path d="M30 58h14M54 40v18M64 42h10" stroke="#0d1a26" stroke-width="6"/>');

  var SM=['<path d="M12 78L6 30l24 18L50 14l20 34 24-18-6 48z" fill="A"/><path d="M14 84h72v8H14z" fill="A"/><circle cx="50" cy="62" r="7" fill="B"/><circle cx="28" cy="66" r="5" fill="B"/><circle cx="72" cy="66" r="5" fill="B"/>','<path d="M50 5l13 31 33 3-25 21 8 33-29-18-29 18 8-33L4 39l33-3z" fill="A"/><path d="M50 22v28l24-6M50 50l14 24M50 50L36 74M50 50l-24-6" stroke="B" stroke-width="3" fill="none"/>','<path d="M64 8a44 44 0 1 0 24 62A36 36 0 1 1 64 8z" fill="A"/><circle cx="26" cy="46" r="5" fill="B"/><circle cx="36" cy="66" r="4" fill="B"/>','<path d="M50 8q8 0 8 9 20 6 20 34 0 16 10 25H12q10-9 10-25 0-28 20-34 0-9 8-9z" fill="A"/><circle cx="50" cy="86" r="9" fill="A"/><path d="M22 66h56" stroke="B" stroke-width="5"/>','<path d="M26 14h48l22 26-46 50L4 40z" fill="A"/><path d="M4 40h92M26 14l10 26 14 50 14-50 10-26M36 40l14-26 14 26" stroke="B" stroke-width="3.5" fill="none"/>'];
  function sim(e,x,y,b,c,d){return tasi(x-50*b,y-50*b,b,SM[e].replace(/"A"/g,'"'+(c||'url(#o14al)')+'"').replace(/"B"/g,'"'+(d||'#5a3a0c')+'"'));}
  function mermer(x,y,w,h,k){return kutu(x,y,w,h,'url(#o14me)',3)+yol('M'+(x+w*.1)+' '+y+'q'+w*.3+' '+h*.3+' '+w*.2+' '+h*.55+'t'+w*.3+' '+h*.45+'M'+(x+w*.8)+' '+y+'q'+-w*.24+' '+h*.24+' '+-w*.06+' '+h*.4,0,2,k||'rgba(150,120,90,.35)')+yol('M'+x+' '+(y+h*.7)+'q'+w*.4+' '+-h*.12+' '+w+' '+-h*.02,0,1.4,'rgba(150,120,90,.3)');}
  function kasaK(x,y,w,h,ac){return ac?kutu(x,y,w,h,'#120c06',3)+kutu(x+4,y+4,w-8,h-8,'#2a1d10',2)+yol('M'+x+' '+y+'l'+-w*.22+' '+h*.12+'v'+h*.84+'l'+w*.22+' '+h*.04+'z','url(#o14ce)',2,'#2c3338'):kutu(x,y,w,h,'#2c3338',3)+kutu(x+2,y+2,w-4,h-4,'url(#o14ce)',3)+kutu(x+5,y+5,w-10,h-10,'none',2,' stroke="#fff" stroke-opacity=".28" stroke-width="1.5"')+top(x+w*.76,y+h/2,M.min(w,h)*.1,'url(#o14al)')+kutu(x+w*.76-1,y+h/2-1,2,M.min(w,h)*.09,'#1a1208');}
  function kulce(x,y,b){return tasi(x,y,b,yol('M0 0l10-24h62l10 24z','url(#o14al)',1.5,'#7a5210')+yol('M10-24l6-8h62l-6 8z','#fff0b4',1,'#a87a1c')+yol('M82 0l-10-24 6-8 12 24z','#a8741a',1,'#7a5210')+kutu(24,-17,34,10,'#c98f22',2));}
  function donOk(x,y,r,d,c,ne){var s=d>0?1:-1,t='';if(ne!==1)t+=yol('M'+(x-r)+' '+y+'A'+r+' '+r+' 0 0 1 '+(x+r)+' '+y,0,r*.26,c);if(ne!==0)t+=yol('M'+(x+s*r)+' '+(y+r*.62)+'l'+-r*.5+' '+-r*.66+'h'+r+'z',c);return t;}
  function rakam(x,y,b,l,c){var S=['M8 0h44','M0 8v40','M60 8v40','M8 56h44','M0 64v40','M60 64v40','M8 112h44'];return '<g transform="translate('+(x-30*b)+' '+(y-56*b)+') scale('+b+')" fill="none" stroke="'+c+'" stroke-width="15" stroke-linecap="round">'+l.map(function(s){return '<path d="'+S[s]+'"/>';}).join('')+'</g>';}
  function film(k,ust){var c='#0d2236',w=660/F;return ust?kod.map(function(q,i){var X=500+(i-(F-1)/2)*(w-(F>3?22:40)),l=[];for(var s in bol[i])if(bol[i][s]===k)l.push(+s);return donOk(X,208,26,q[0],c,k)+(kodSim?'<clipPath id="o14y'+k+'"><path d="M'+k*50+' 0h50v100h-50z"/></clipPath>'+tasi(X-60,252,1.2,'<g clip-path="url(#o14y'+k+')">'+SM[kodSim[i]].replace(/"A"/g,'"'+c+'"').replace(/"B"/g,'"#e8f4ff"')+'</g>'):rakam(X,316,.98,l,c));}).join(''):kutu(150,120,700,300,k?'#58c48c':'#4f9fd4',10,' opacity=".42"')+kutu(150,120,700,300,'none',10,' stroke="'+(k?'#1f6e48':'#1c4f7a')+'" stroke-width="5"')+O.dizi(17,function(i){return kutu(166+i*40,130,22,18,'#f8fdff',4,' opacity=".8"')+kutu(166+i*40,392,22,18,'#f8fdff',4,' opacity=".8"');}).join('')+[[186,176],[814,176],[186,364],[814,364]].map(function(q){return k?top(q[0],q[1],15,'none',' stroke="'+c+'" stroke-width="5"'):yol('M'+(q[0]-10)+' '+q[1]+'h20M'+q[0]+' '+(q[1]-10)+'v20',0,5,c);}).join('');}
  function kadran(x,y,r){return '<g data-k="1" transform="rotate('+adim*36+' '+x+' '+y+')">'+top(x,y,r,'url(#o14ka)')+top(x,y,r*.97,'none',' stroke="#5a646b" stroke-width="'+r*.02+'"')+[1,0].map(function(ince){return yol(O.dizi(50,function(i){if(!(i%5)===!!ince)return '';var a=i*7.2*M.PI/180,u=i%5?.9:.84;return 'M'+(x+M.sin(a)*r*.96).toFixed(1)+' '+(y-M.cos(a)*r*.96).toFixed(1)+'L'+(x+M.sin(a)*r*u).toFixed(1)+' '+(y-M.cos(a)*r*u).toFixed(1);}).join(''),0,r*(ince?.012:.022),'#f4ead2');}).join('')+(r>60?O.dizi(10,function(i){return don(i*36,x,y,yazi(x,y-r*.64,r*.2,i,'#f4ead2'));}).join(''):'')+top(x,y,r*.5,'url(#o14ce)',' stroke="#20262a" stroke-width="'+r*.02+'"')+O.dizi(16,function(i){return don(i*22.5,x,y,kutu(x-r*.025,y-r*.49,r*.05,r*.1,'#4a545b',r*.02));}).join('')+top(x,y,r*.34,'url(#o14al)')+kutu(x-r*.05,y-r*.32,r*.1,r*.64,'#7a5210',r*.05)+'</g>';}
  function kapiC(){
    var x=700,y=392,s=oval(x,760,330,26,'#000',' opacity=".5"')+top(x,y,322,'#3a2608')+top(x,y,318,'url(#o14al)')+top(x,y,300,'#4a3210')+top(x,y,296,'url(#o14ce)')+top(x,y,276,'#1c2226');
    s+=O.dizi(24,function(i){var a=i*15*M.PI/180;return top(x+M.sin(a)*307,y-M.cos(a)*307,5,'#7a5210')+top(x+M.sin(a)*307-1,y-M.cos(a)*307-1.5,3.4,'#ffe9a8');}).join('')+O.dizi(12,function(i){return don(i*30+15,x,y,kutu(x-17,y-284,34,62,'#0e1214',6)+kutu(x-13,y-282,26,64,'url(#o14ce2)',6)+kutu(x-8,y-280,5,58,'#fff',2,' opacity=".6"'));}).join('');
    s+=top(x,y,236,'#0e1214')+top(x,y,230,'url(#o14ka2)')+O.dizi(12,function(i){return don(i*30,x,y,yol('M'+x+' '+y+'L'+(x-46)+' '+(y-224)+'Q'+x+' '+(y-234)+' '+(x+46)+' '+(y-224)+'z',i%3===0?'rgba(255,255,255,.20)':i%3===1?'rgba(0,0,0,.14)':'rgba(255,255,255,.05)'));}).join('')+top(x,y,228,'none',' stroke="#eef4f6" stroke-opacity=".6" stroke-width="3"')+top(x,y,176,'none',' stroke="#20262a" stroke-opacity=".55" stroke-width="5"')+top(x,y,172,'none',' stroke="#fff" stroke-opacity=".35" stroke-width="2"');
    // kol
    s+=O.dizi(5,function(i){return don(i*72+10,x,y-50,kutu(x-8,y-168,16,120,'#3a2608',8)+kutu(x-6,y-166,12,116,'url(#o14al)',6)+top(x,y-168,17,'#3a2608')+top(x,y-168,15,'url(#o14al)')+top(x-5,y-173,4,'#fff',' opacity=".8"'));}).join('')+top(x,y-50,38,'#3a2608')+top(x,y-50,35,'url(#o14al)')+top(x,y-50,18,'#7a5210')+top(x-3,y-53,14,'url(#o14al)');
    s+=top(x,y+124,66,'#14181b')+top(x,y+124,62,'url(#o14al)')+kadran(x,y+124,54)+yol('M'+(x-9)+' '+(y+62)+'h18l-9 14z','#e2473b');
    return s+[290,494].map(function(Y){return kutu(362,Y-32,62,64,'#23292d',8)+kutu(368,Y-28,50,56,'url(#o14ce2)',6)+kutu(374,Y-28,8,56,'#fff',3,' opacity=".5"');}).join('');
  }
  function pano(x,y,w,h){return kutu(x,y,w,h,'#4a2c12',w*.03)+kutu(x+w*.015,y+h*.02,w*.97,h*.96,'#7a4c22',w*.025)+kutu(x+w*.05,y+h*.07,w*.9,h*.88,'#fbf6e6',w*.01)+kutu(x+w*.36,y-h*.02,w*.28,h*.1,'url(#o14ce)',w*.015);}
  return{gizli:{n:n,dogru:dogru,kural:kural.map(function(k){return k[3];}),cub:ilkCub,kod:kod,icNo:icNo,kodSim:kodSim,fx:fx,fy:fy},ad:'Banka Kasası',giris:'Dev kapak arkanızdan kapandı, içerideki herkes gitmiş.',
  ciz:function(){
    return '<defs>'+gec('o14du',['#8d7350','#c4a877','#9c7f56'])+gec('o14me',['#fffaf0','#ece0cb','#d8c6a6'],'x2="1" y2="1"')+gec('o14ze',['#5a4a3c','#2a201a'])+gec('o14al',['#fff2b8','#e8b43c','#b57d18','#f0c85a'],'x2="1" y2="1"')+gec('o14ce',['#e8eef1','#a9b5bc','#6c7980','#b9c4ca'],'x2="1" y2="1"')+gec('o14ce2',['#4b565d','#dfe7eb','#6c7980'],'x2="1" y2="0"')+gec('o14su',['#b99c70','#fdf3dc','#d9c298','#8d7350'],'x2="1" y2="0"')+gec('o14ah',['#7a4420','#4a260f'])+gec('o14ye',['#6fd08e','#1c7a48','#0f4a2c'])+
      rad('o14ka',[[0,'#3c464d'],[.8,'#1d2428'],[1,'#0c1012']])+rad('o14ka2',[[0,'#f2f6f8'],[.45,'#aab6bd'],[.8,'#7d8a92'],[1,'#525e66']],'cx=".42" cy=".36" r=".75"')+rad('o14is',[[0,'#fff3c8',.75],[1,'#ffd98a',0]])+rad('o14im',[[0,'#fffbe8'],[.6,'#fff3c8'],[1,'#ffe0a0']])+'</defs>'+
      // duvar
      kutu(0,0,1400,690,'url(#o14du)')+O.dizi(4,function(i){return O.dizi(7,function(j){return mermer(j*234-(i%2?117:0)+2,i*172+2,230,168);}).join('');}).join('')+kutu(0,0,1400,690,'#6b4a20',0,' opacity=".26"')+
      kutu(0,0,1400,62,'#3a2810')+kutu(0,56,1400,12,'url(#o14al)')+O.dizi(28,function(i){return kutu(i*50+10,16,30,30,'#5a3f1a',3)+kutu(i*50+14,20,22,22,'#c9962c',2,' opacity=".55"');}).join('')+
      [[200,0],[1210,0]].map(function(q){return yol('M'+(q[0]-26)+' 62h52l130 640h-312z','rgba(255,236,180,.12)')+kutu(q[0]-34,58,68,12,'#fff3c8',4);}).join('')+
      // zemin
      kutu(0,690,1400,170,'url(#o14ze)')+O.dizi(13,function(i){return yol('M'+(i*230-680)+' 860L'+(i*116.6)+' 690',0,2,'rgba(255,225,160,.22)');}).join('')+[716,756,812].map(function(y){return kutu(0,y,1400,2,'#ffe1a0',0,' opacity=".16"');}).join('')+oval(700,800,300,60,'#ffdf90',' opacity=".13"')+oval(700,790,190,34,'#fff',' opacity=".08"')+kutu(0,680,1400,12,'url(#o14al)')+
      // sütunlar
      [[384,1],[964,1]].map(function(q){var x=q[0]-(q[0]<700?22:-22);return kutu(x-4,64,60,20,'url(#o14al)',3)+kutu(x+2,84,48,580,'url(#o14su)')+O.dizi(4,function(i){return kutu(x+9+i*10,90,3,570,'#7a5a30',2,' opacity=".35"');}).join('')+kutu(x-6,660,64,34,'url(#o14su)',4)+kutu(x-6,656,64,8,'url(#o14al)',3);}).join('')+
      yer('kapi',kapiC())+
      // kiralık kasalar
      '<defs><g id="o14k1">'+kasaK(0,0,46,56)+'</g><g id="o14k2">'+kasaK(0,0,46,28)+'</g></defs>'+yer('kasa',kutu(26,104,318,392,'#1a1208',6)+kutu(22,100,318,392,'#4a3210',6)+kutu(28,106,306,380,'#20160a',4)+O.dizi(6,function(i){var Y=112+i*62;return i===2?'':O.dizi(6,function(j){return '<use href="#o14k'+(i>4?2:1)+'" x="'+(34+j*50)+'" y="'+(Y+(i>2?28:0))+'"/>';}).join('');}).join('')+kutu(30,232,302,92,'url(#o14al)',4)+O.dizi(n,function(j){var w=290/n;return kasaK(36+j*w,240,w-6,76,kasa)+(kasa?(icNo?kutu(36+j*w+w*.25,268,w*.4,34,'url(#o14al)',4)+yazi(36+j*w+w*.45,293,24,icNo[j],'#3a2608'):''):kutu(36+j*w+w*.12,246,w*.62,w*.62>38?38:w*.6,'#2a1d10',4)+(yuva[j]>=0?sim(yuva[j],36+j*w+w*.43,246+(w*.62>38?19:w*.3),.3):''));}).join(''))+
      // tezgâh, külçeler, not
      golge(188,786,190,14,.5)+kutu(24,632,330,146,'url(#o14ah)',4)+[40,146,252].map(function(x){return kutu(x,652,92,110,'none',4,' stroke="#e8b43c" stroke-opacity=".55" stroke-width="3"');}).join('')+mermer(12,612,354,24)+kutu(12,634,354,5,'#000',0,' opacity=".35"')+[[176,612],[250,612],[213,582],[196,612]].slice(0,3).map(function(q){return kulce(q[0],q[1],.92);}).join('')+
      yer('not',don(-5,100,560,golge(100,612,60,6,.4)+pano(44,506,112,108)+O.dizi(kural.length,function(i){return sim(kural[i][0],64,532+i*16,.12,'#8a5a14')+kutu(76,530+i*16,46+i*13%20,5,'#8b8372',2);}).join('')))+
      // çelik dolap
      yer('dolap',kutu(1064,156,296,268,'#000',10,' opacity=".35"')+kutu(1056,148,296,268,'#20262a',10)+kutu(1062,154,284,256,'url(#o14ce)',8)+(cel?kutu(1076,168,256,228,'#0e1214',6)+(cel>1?kutu(1086,266,236,30,'#1c2226',4)+kutu(1290,262,42,38,'url(#o14al)',5):[[0,0,3],[0,1,2],[1,3,2]].map(function(q,i){return kutu(1090+i*76,184+i*20,30,160-i*24,'url(#o14ce2)',6);}).join('')+kutu(1086,266,120,30,'url(#o14al)',6)):kutu(1080,172,248,220,'none',5,' stroke="#4a545b" stroke-width="4"')+O.dizi(3,function(i){return kutu(1100,200+i*62,150,34,'#7d8a92',5,' stroke="#4a545b" stroke-width="3"')+kutu(1106,204+i*62,138,6,'#fff',3,' opacity=".35"');}).join('')+top(1292,282,26,'url(#o14al)')+top(1292,276,7,'#1a1208')+yol('M1288 280h8l4 18h-16z','#1a1208'))+[[1070,162],[1338,162],[1070,402],[1338,402]].map(function(q){return top(q[0],q[1],4,'#3a444a');}).join(''))+
      // ışıklı masa
      golge(1200,784,190,14,.5)+kutu(1036,600,24,180,'url(#o14ah)')+kutu(1340,600,24,180,'url(#o14ah)')+kutu(1044,596,312,70,'url(#o14ah)',4)+kutu(1060,612,280,36,'none',4,' stroke="#e8b43c" stroke-opacity=".6" stroke-width="3"')+kutu(1024,576,352,24,'#8a5228',5)+kutu(1024,576,352,6,'#d09a5a',3,' opacity=".7"')+
      yer('masa',yol('M1056 578L1086 506H1262L1240 578z','#2c3338',4,'#14181b')+yol('M1072 570L1096 514H1248L1230 570z','url(#o14im)')+(f1?yol('M1100 562L1118 524H1200L1186 562z','rgba(79,159,212,.6)',2,'#1c4f7a'):'')+(f2?(tam?yol('M1100 562L1118 524H1200L1186 562z','rgba(88,196,140,.45)',2,'#1f6e48'):yol('M1140 566L1158 530H1236L1222 566z','rgba(88,196,140,.6)',2,'#1f6e48')):'')+oval(1160,540,130,60,'url(#o14is)',' class="kc-titre" pointer-events="none"'))+
      kutu(1282,560,64,18,'url(#o14al)',8)+yol('M1314 562v-58',0,8,'#c9962c')+yol('M1262 506q4-40 52-42t52 42z','url(#o14ye)',3,'#0b3a20')+yol('M1278 494q8-20 34-22',0,5,'rgba(255,255,255,.5)')+oval(1314,508,48,7,'#fff6cc')+yol('M1268 510h92l24 66h-140z','rgba(255,240,170,.22)');
  },
  is:{
    'not':function(){bak(K,'Kasa görevlisinin notu',pano(0,14,1000,526)+kural.map(function(k,i){var y=116+(i+.5)*(390/kural.length);return sim(k[0],116,y,.6,'#a8741a','#fbf6e6')+'<text x="170" y="'+(y+13)+'" font-size="'+38+'" font-weight="bold" font-family="Ubuntu,DejaVu Sans,sans-serif" fill="#2a2018">'+k[3]+'</text>'+(i?kutu(80,y-195/kural.length,840,2,'#d8ccb0'):'');}).join(''));},
    kasa:function(){
      if(kasa&&icNo){bak(K,'Açık kasalar',kutu(0,0,1000,540,'url(#o14ah)',22)+kutu(24,24,952,492,'#20160a',12)+dogru.map(function(b,e){var x=500+(b-(n-1)/2)*184;return kutu(x-80,60,160,420,'url(#o14ce)',8,' stroke="#2c3338" stroke-width="4"')+kutu(x-60,78,120,124,'#2a1d10',10,' stroke="#e8b43c" stroke-width="4"')+sim(e,x,140,.96)+kutu(x-66,226,132,236,'#120c06',6)+kutu(x-50,300,100,130,'url(#o14al)',10)+kutu(x-42,308,84,114,'none',7,' stroke="#5a3a0c" stroke-width="3"')+yazi(x,394,82,icNo[b],'#3a2608');}).join(''));return;}
      if(kasa){K.de('Kutular boş.');return;}
      var w=160,X=O.dizi(n,function(i){return 440+(i-(n-1)/2)*w;}),el=-1,nrd=-1,ex=0,ey=0,bx=0,by=0,kay=false,p=ped(K,'Kiralık kasalar',function(t,x,y,ip){
        if(t===0){if(x>860){if(yuva.indexOf(-1)<0&&yuva.every(function(e,i){return dogru[e]===i;}))p.oldu(function(){kasa=true;K.ver('film1');K.ver('anahtar');K.de('Kutular açıldı, içinden bir film ve bir anahtar çıktı.');K.ciz();});else K.hata(p.e);return;}
          el=-1;nrd=-1;X.forEach(function(q,i){if(M.abs(x-q)<w/2){if(y<320&&yuva[i]>=0){el=yuva[i];nrd=i;}else if(y>370&&yuva.indexOf(i)<0)el=i;}});if(el<0)return;bx=ex=x;by=ey=y;kay=false;O.ses('tik');return;}
        if(el<0)return;ex=x;ey=y;if(M.abs(x-bx)+M.abs(y-by)>16)kay=true;
        if(t===2){var h=-1;if(!ip){if(!kay)h=nrd<0?yuva.indexOf(-1):-1;else if(y<350)X.forEach(function(q,i){if(M.abs(x-q)<=w/2)h=i;});if(nrd>=0)yuva[nrd]=h>=0?yuva[h]:-1;if(h>=0)yuva[h]=el;O.gurultu(.06,900,.4);}el=-1;}yz();
      });
      function yz(){p.yz(kutu(0,0,1000,540,'url(#o14ah)',22)+kutu(24,24,832,320,'#20160a',12)+X.map(function(x,i){return kutu(x-74,36,148,296,'url(#o14ce)',8,' stroke="#2c3338" stroke-width="4"')+kutu(x-66,44,132,280,'none',5,' stroke="#fff" stroke-opacity=".4" stroke-width="3"')+kutu(x-58,60,116,124,'#2a1d10',10)+kutu(x-58,60,116,124,'none',10,' stroke="url(#o14al)" stroke-width="5"')+yazi(x,226,28,i+1,'#3a444a')+top(x,270,20,'url(#o14al)')+top(x,265,5,'#1a1208')+yol('M'+(x-3)+' 268h6l3 13h-12z','#1a1208')+(yuva[i]>=0&&!(el===yuva[i]&&kay)?sim(yuva[i],x,122,.96):'');}).join('')+kutu(24,366,832,150,'#1a0f06',12)+X.map(function(x,i){return kutu(x-66,378,132,126,'#2e1a0b',10)+(yuva.indexOf(i)<0&&!(el===i&&kay)?sim(i,x,441,1.02):'');}).join('')+kutu(880,60,92,420,'#1a0f06',30)+kutu(906,90,40,240,'url(#o14ce2)',16)+top(926,350,42,'#3a2608')+top(926,350,38,'url(#o14al)')+top(914,338,10,'#fff',' opacity=".7"')+(el>=0&&kay?sim(el,ex,ey,1.15):''));}yz();
    },
    dolap:function(){
      if(cel>1){K.de('Dolap boş.');return;}if(!cel){if(K.kullan('anahtar')){cel=1;O.gurultu(.2,700,.6);K.de('Dolabın kapağı açıldı.');K.ciz();}else K.de('Çelik dolap anahtarla açılıyor.');return;}
      var c=80,x0=190,y0=30,el=-1,b0=0,mn=0,mx=0,sx=0,poz=0,p=ped(K,'Kilit çubukları',function(t,x,y){
        if(t===0){el=-1;if(x>810&&y>300){cub=ilkCub.map(function(q){return q.slice();});O.ses('tik');yz();return;}
          cub.forEach(function(q,i){var X=x0+(q[0]?q[2]:q[1])*c,Y=y0+(q[0]?q[1]:q[2])*c;if(icte(x,y,X,Y,q[0]?q[3]*c:c,q[0]?c:q[3]*c))el=i;});if(el<0)return;
          var q=cub[el],g={};cub.forEach(function(r,i){if(i!==el)for(var k=0;k<r[3];k++)g[r[0]?r[1]*6+r[2]+k:(r[2]+k)*6+r[1]]=1;});function dolu(u){return u<0||u>5||g[q[0]?q[1]*6+u:u*6+q[1]];}
          mn=mx=q[2];while(!dolu(mn-1))mn--;while(!dolu(mx+q[3]))mx++;b0=q[2];sx=q[0]?x:y;poz=b0;return;}
        if(el<0)return;var r=cub[el],d=((r[0]?x:y)-sx)/c;poz=M.max(mn,M.min(mx,b0+d));
        if(t===2){var yn=M.round(poz);if(yn!==b0)O.gurultu(.08,600,.5);r[2]=yn;el=-1;yz();if(cub[0][2]===4)p.oldu(function(){cel=2;K.ver('film2');K.ciz();});return;}
        var o=p.e.querySelector('[data-c="'+el+'"]');if(o)o.setAttribute('transform',r[0]?'translate('+(poz-b0)*c+' 0)':'translate(0 '+(poz-b0)*c+')');
      });
      function yz(){p.yz(kutu(0,0,1000,540,'url(#o14ce)',22)+kutu(x0-16,y0-16,6*c+32,6*c+32,'#14181b',12)+kutu(x0+6*c,y0+2*c+4,150,c-8,'#14181b',4)+kutu(x0+6*c+90,y0+2*c-12,60,c+24,'#3a2608',10)+kutu(x0+6*c+96,y0+2*c-6,48,c+12,'url(#o14al)',8)+kutu(x0+6*c+104,y0+2*c+14,32,c-28,'#14181b',4)+O.dizi(36,function(i){return kutu(x0+i%6*c+3,y0+M.floor(i/6)*c+3,c-6,c-6,'#222a2f',6);}).join('')+
        cub.map(function(q,i){var X=x0+(q[0]?q[2]:q[1])*c+5,Y=y0+(q[0]?q[1]:q[2])*c+5,w=(q[0]?q[3]*c:c)-10,h=(q[0]?c:q[3]*c)-10,G=i?'url(#o14ce2)':'url(#o14al)';return '<g data-c="'+i+'">'+kutu(X+3,Y+5,w,h,'#000',14,' opacity=".5"')+(i&&q[0]?don(90,X+w/2,Y+h/2,kutu(X+w/2-h/2,Y+h/2-w/2,h,w,G,14)):kutu(X,Y,w,h,G,14))+kutu(X+4,Y+4,w-8,h-8,'none',11,' stroke="#fff" stroke-opacity=".45" stroke-width="2.5"')+(i?(q[0]?top(X+18,Y+h/2,7,'#2c3338')+top(X+w-18,Y+h/2,7,'#2c3338'):top(X+w/2,Y+18,7,'#2c3338')+top(X+w/2,Y+h-18,7,'#2c3338')):yol('M'+(X+34)+' '+(Y+h/2)+'h'+(w-74)+'m-22-20l24 20-24 20',0,10,'#5a3a0c'))+'</g>';}).join('')+
        kutu(826,386,150,96,'#14181b',16)+kutu(826,380,150,96,'#3b4a54',16)+yazi(901,440,32,'Baştan','#fff')+[[60,60],[60,480],[120,60],[120,480]].map(function(q){return top(q[0],q[1],12,'#4a545b')+top(q[0]-2,q[1]-3,9,'#c5d0d6');}).join(''));}yz();
    },
    masa:function(){
      if(!f1&&K.kullan('film1')){f1=true;K.de('Mavi film masaya kondu.');K.ciz();return;}if(!f2&&K.kullan('film2')){f2=true;K.de('Yeşil film masaya kondu.');K.ciz();return;}
      if(!f1&&!f2){K.de('Işıklı masanın üstü boş.');return;}
      var bx=null,by=0,p=ped(K,'Işıklı masa',function(t,x,y){
        if(t===0){if(f1&&f2&&!tam&&icte(x,y,150+fx,120+fy,700,300)){bx=x;by=y;}return;}if(bx===null)return;
        fx=M.max(-128,M.min(128,fx+x-bx));fy=M.max(-98,M.min(98,fy+y-by));bx=x;by=y;
        if(t===2){bx=null;if(M.abs(fx)<22&&M.abs(fy)<22){fx=fy=0;tam=true;O.ses('iyi');K.de('Filmler üst üste oturdu.');yz();}}else koy();
      });
      function koy(){[].forEach.call(p.e.querySelectorAll('[data-f]'),function(o){o.setAttribute('transform','translate('+fx+' '+fy+')');});}
      function yz(){var g='<g data-f="1" transform="translate('+(tam?0:fx)+' '+(tam?0:fy)+')">';p.yz(kutu(0,0,1000,540,'#2c3338',22)+kutu(22,22,956,496,'url(#o14im)',12)+kutu(22,22,956,496,'none',12,' stroke="#fff" stroke-width="5"')+(f1?film(0):'')+(f2?g+film(1)+'</g>':'')+(f1?film(0,1):'')+(f2?g+film(1,1)+'</g>':''));}yz();
    },
    kapi:function(){
      var cx=300,cy=270,aci=null,rot=adim*36,dz=0,p=ped(K,'Kasa kadranı',function(t,x,y){
        if(t===0){if(x>585){if(y>380&&x<770){iz=[];O.ses('tik');yz();}else if(y>380){if(iz.length===F&&iz.every(function(q,i){return q[0]===kod[i][0]&&q[1]===kod[i][1];}))p.oldu(K.gecti);else{K.hata(p.e);iz=[];yz();}}return;}aci=M.atan2(y-cy,x-cx);rot=adim*36;dz=0;return;}
        if(aci===null)return;var a=M.atan2(y-cy,x-cx),d=(a-aci)*180/M.PI;if(d>180)d-=360;if(d<-180)d+=360;if((x-cx)*(x-cx)+(y-cy)*(y-cy)>1600){rot+=d;dz+=M.abs(d);}aci=a;
        if(t===2&&dz<3)rot+=x<cx?-36:36;var k=0;while(M.abs(rot/36-adim)>.6&&k++<9){var s=rot/36>adim?1:-1;adim+=s;O.gurultu(.03,2200,.4);islet(s);}
        if(t===2){aci=null;yz();}else{var o=p.e.querySelector('[data-k]');if(o)o.setAttribute('transform','rotate('+rot+' '+cx+' '+cy+')');liste();}
      });
      function islet(s){var u=iz[iz.length-1],r=((-adim)%10+10)%10;if(u&&u[0]===s)u[1]=r;else if(iz.length<F)iz.push([s,r]);else{K.hata(p.e);iz=[];}}
      function lst(){return O.dizi(F,function(i){var X=776+(i-(F-1)/2)*(F>3?92:112),q=iz[i];return kutu(X-42,130,84,200,'#0e1214',12,' stroke="#e8b43c" stroke-width="4"')+(q?donOk(X,190,22,q[0],'#ffd24a')+yazi(X,302,66,q[1],'#ffe9a8'):'');}).join('');}
      function liste(){var o=p.e.querySelector('[data-l]');if(o)o.innerHTML=O.svg(lst()).replace(/^<svg[^>]*>|<\/svg>$/g,'');}
      function yz(){p.yz(kutu(0,0,1000,540,'url(#o14ka2)',22)+top(cx,cy+6,256,'#000',' opacity=".4"')+top(cx,cy,252,'url(#o14al)')+top(cx,cy,238,'#14181b')+kadran(cx,cy,230)+yol('M'+(cx-22)+' 8h44l-22 40z','#e2473b',3,'#5a120c')+'<g data-l="1">'+lst()+'</g>'+kutu(600,396,170,104,'#14181b',16)+kutu(600,390,170,104,'#3b4a54',16)+yazi(685,454,34,'Sıfırla','#fff')+kutu(790,396,186,104,'#3a2608',16)+kutu(790,390,186,104,'url(#o14al)',16)+yazi(883,454,34,'Kolu çek','#3a2608'));}yz();
    }
  }};
});
O.kacisOda(15,function(K){ // Sihirbazın Sahnesi
  var z=K.z,kutu=K.kutu,yer=K.yer,top=K.top,yazi=K.yazi,yol=K.yol,gec=K.gec,tasi=K.tasi,kar=K.kar;
  // Kart karıştırma: afişte ilk diziliş ve yer değiştirmeler, programda açılış sırası
  var n=z?5:4,ilk=kar([0,1,2,3,4],n),tak=[],son;
  do{tak=[];son=ilk.slice();while(tak.length<3+z){var a=O.rast(n),b=O.rast(n),u=tak[tak.length-1];if(a>=b||u&&u[0]===a&&u[1]===b)continue;tak.push([a,b]);var t_=son[a];son[a]=son[b];son[b]=t_;}}while(son.filter(function(q,i){return q!==ilk[i];}).length<3);
  var prog=kar(ilk,n);
  // Ayna yolu: ışık soldan girer, bütün kristallerden geçip yıldıza varır. ayna: hücre -> 0 "/" ya da 1 "\"
  var C=9,R=5,DX=[0,1,0,-1],DY=[-1,0,1,0],DON=[[1,0,3,2],[3,2,1,0]],ay;
  function isik(m){var x=ay.bas%C,y=M.floor(ay.bas/C),d=1,l=[ay.bas],k={},s=0;while(s++<200){x+=DX[d];y+=DY[d];if(x<0||y<0||x>=C||y>=R){l.push([x,y]);break;}var i=y*C+x;l.push(i);if(i===ay.son){l.vardi=true;break;}if(i===ay.bas)break;if(ay.taslar.indexOf(i)>=0)k[i]=1;if(m[i]!==undefined)d=DON[m[i]][d];}l.kr=k;l.tamam=l.vardi&&ay.taslar.every(function(q){return k[q];});return l;}
  function aynaKur(){
    while(true){
      var x=0,y=O.rast(R),d=1,dol={},m={},duz=[],ok=true,bas=y*C;dol[bas]=1;
      for(var s=0;s<=3+z&&ok;s++){var u=1+O.rast(s%2?3:4);for(var q=0;q<=u;q++){x+=DX[d];y+=DY[d];var i=y*C+x;if(x<1||y<0||x>=C||y>=R||dol[i]){ok=false;break;}dol[i]=1;if(q<u)duz.push(i);}if(ok&&s<3+z){var e=O.rast(2);m[i]=e;d=DON[e][d];}}
      if(!ok||duz.length<2+z)continue;var bos=O.dizi(C*R,function(i){return i;}).filter(function(i){return !dol[i]&&i%C;});kar(bos,2+z).forEach(function(i){m[i]=O.rast(2);});
      ay={bas:bas,son:y*C+x,taslar:kar(duz,1+z),coz:m};if(!isik(m).tamam)continue;
      for(var j=0;j<40;j++){var g={};for(var h in m)g[h]=O.rast(2);var w=isik(g);if(!w.vardi&&Object.keys(w.kr).length<=z){ay.simdi=g;return;}}
    }
  }
  aynaKur();
  // Aksesuarlar: rafta numara etiketli, perdede gölgeleri dönmüş ya da ters
  var AK=[['#4d4768','M22 70V22q28-8 56 0v48z','#c8323c','M22 58q28 8 56 0v12q-28 8-56 0z','#5f5880','M4 72q46-16 92 0-8 14-46 14T4 72z'],
   ['#f4eee6','M30 92q-14-24 8-38-12-22-10-46 14 2 20 32 4-30 18-32 4 22-8 44 22 14 10 40z','#e88fa0','M36 16q6 8 8 22-8-8-8-22zM62 16q-4 8-6 22 6-8 6-22z','#1d1a26','M40 58h6v7h-6zM54 58h6v7h-6z'],
   ['#dfe8f4','M4 40l18-8q6-14 20-10 8 4 8 14 6-22 44-30-2 24-16 36l18 22-30-8q-20 16-40-2-10-8-10-18z','#ffae35','M4 40l16-7v10z','#1d1a26','M28 28h6v6h-6z'],
   ['#2f86c8','M36 8h28l-4 16q26 12 22 38-4 24-22 32H40Q22 86 18 62q-4-26 22-38z','#ffd24a','M20 50q30 12 60 0l2 12q-32 12-64 0z','#9ad0f4','M32 40q-6 10-4 24l-5 0q-2-16 9-24z'],
   ['#e8b43c','M22 8h56q2 40-22 46v24q18 2 20 14H24q2-12 20-14V54Q20 48 22 8z','#fff2b8','M30 14h8q0 20 8 30-14-6-16-30z','#c8323c','M46 26l8-8 8 8-8 10z'],
   ['#d99a2b','M4 34q18 0 26 14h36l4-10 8-4 6 8-4 10q14 4 14 20 0 6-12 6l-6-10q-8 18-30 18l12 8H30l10-8q-20-2-24-28Q12 44 4 34z','#fff2b8','M34 54h30l-4 8H38z','#7a4a10','M36 50h28v-4q-14-8-28 0z'],
   ['#e8dcc0','M42 30h16v48H42z','#d99a2b','M24 78h52v8q-10 8-26 8t-26-8zM74 80q18-4 14 8-6 8-16 2z','#ff9a2e','M50 4q12 14 6 24H44q-6-10 6-24z'],
   ['#7d4bc0','M50 18q30 0 32 34 0 26-32 28-32-2-32-28 2-34 32-34zM30 80h40l10 14H20z','#c9a8f4','M34 34q6-8 16-10-14 12-12 28-10-8-4-18z','#ffd24a','M58 44l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1z']];
  function ak(i,x,y,b,siyah){var q=AK[i],s='';for(var j=0;j<q.length;j+=2)s+='<path d="'+q[j+1]+'" fill="'+(siyah||q[j])+'"'+(siyah?'':j?'':' stroke="#1a1208" stroke-width="2.5" stroke-linejoin="round"')+'/>';return tasi(x-50*b,y-50*b,b,s);}
  var raf=kar(O.dizi(8,function(i){return i;}),8),no=kar([1,2,3,4,5,6,7,8,9],8),golgeler=kar(raf,3+z),aci=golgeler.map(function(){return [z?45*O.rast(8):0,O.rast(2)];}),kod=golgeler.map(function(q){return no[raf.indexOf(q)];}); // no[j]: rafın j. yerindeki etiket
  if(z<2)aci.forEach(function(q){q[0]=M.floor(q[0]/90)*90;});
  // z=2: gölgeler perdede karışık durur, altlarındaki işaretin programdaki sırası rakamın yeridir; dolabın içinde ikinci bir kilit vardır
  var gs=O.dizi(kod.length,function(i){return i;}),ici=false,yonS=O.rast(2),dug=kar(ilk,n),icSira=yonS?son.slice().reverse():son.slice();if(z>1){var gs0=gs.join();do{gs=kar(gs,gs.length);}while(gs.join()===gs0);while(dug.join()===icSira.join())dug=kar(ilk,n);}
  var kart=false,asa=0,kris=0,tas=false,isikli=false,acik=[];
  K.esya('asa','Sihirli değnek','<path d="M16 84L74 26" stroke="#15121c" stroke-width="13" stroke-linecap="round"/><path d="M18 80L70 28" stroke="#6a6480" stroke-width="3" stroke-linecap="round"/><path d="M16 84l9-9M65 35l9-9" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M80 4l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM54 6l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#ffd24a"/>');
  K.esya('kristal','Kristal','<path d="M50 6l30 24-8 44-22 20-22-20-8-44z" fill="#7fd8f4"/><path d="M50 6l10 28-10 60-10-60z" fill="#d8f6ff"/><path d="M50 6l30 24-20 4zM60 34l20-4-8 44z" fill="#3fa8d0"/><path d="M50 6l30 24-8 44-22 20-22-20-8-44z" fill="none" stroke="#eafaff" stroke-width="4" stroke-linejoin="round"/>');

  var KS=['<path d="M50 6q36 34 36 52 0 18-18 18-10 0-14-8 0 14 10 22H36q10-8 10-22-4 8-14 8-18 0-18-18Q14 40 50 6z" fill="#1d1a26"/>','<path d="M50 92Q8 58 8 34 8 12 28 12q14 0 22 16 8-16 22-16 20 0 20 22 0 24-42 58z" fill="#c8232f"/>','<path d="M50 4l34 46-34 46-34-46z" fill="#c8232f"/>','<path d="M50 6a20 20 0 0 1 17 30 20 20 0 1 1-11 34q2 14 10 20H34q8-6 10-20a20 20 0 1 1-11-34A20 20 0 0 1 50 6z" fill="#1d1a26"/>','<path d="M50 6l13 30 32 3-24 21 7 32-28-17-28 17 7-32L5 39l32-3z" fill="#d9921a"/>'];
  function kartc(x,y,w,s){var h=w*1.42;return kutu(x-w/2+w*.03,y-h/2+w*.05,w,h,'#000',w*.09,' opacity=".35"')+(s<0?kutu(x-w/2,y-h/2,w,h,'#fff8ea',w*.09)+kutu(x-w*.43,y-h/2+w*.07,w*.86,h-w*.14,'url(#o15ks)',w*.06)+yol('M'+x+' '+(y-h*.36)+'l'+w*.28+' '+h*.36+' '+-w*.28+' '+h*.36+' '+-w*.28+' '+-h*.36+'z',0,w*.03,'#ffd98a')+tasi(x-w*.18,y-w*.18,w*.0036,K.sekil(3,'#ffd98a',8)):kutu(x-w/2,y-h/2,w,h,'#fffdf4',w*.09)+kutu(x-w*.44,y-h/2+w*.06,w*.88,h-w*.12,'none',w*.06,' stroke="#c9a24a" stroke-width="'+w*.018+'"')+tasi(x-w*.31,y-w*.31,w*.0062,KS[s])+(w>60?tasi(x-w*.4,y-h/2+w*.1,w*.0016,KS[s])+don(180,x,y,tasi(x-w*.4,y-h/2+w*.1,w*.0016,KS[s])):''));}
  function cerceve(x,y,w,h){return kutu(x-w*.03,y-h*.03,w*1.06,h*1.06,'#2a1206',w*.03)+kutu(x-w*.02,y-h*.02,w*1.04,h*1.04,'url(#o15al)',w*.025)+kutu(x,y,w,h,'#f6e8c8',w*.012);}
  function karisim(x,y,w,h){var st=w*.17,X=function(i){return x+w/2+(i-(n-1)/2)*st;},k=tak.length,r=h*.66/k;return cerceve(x,y,w,h)+kutu(x+w*.02,y+h*.03,w*.96,h*.25,'#5a1626',w*.012)+ilk.map(function(s,i){return kartc(X(i),y+h*.155,h*.145,s);}).join('')+
    tak.map(function(t,j){var Y=y+h*.31+r*(j+.62),A=X(t[0]),B=X(t[1]),c=M.min(h*.03,r*.3);return (j%2?kutu(x+w*.02,Y-r*.62,w*.96,r,'#ead6aa'):'')+O.dizi(n,function(i){var v=t.indexOf(i)>=0;return kutu(X(i)-c*.72,Y-c,c*1.44,c*2,v?'#a3222f':'#c9b487',c*.25);}).join('')+yol('M'+(A+c)+' '+(Y-c*.6)+'Q'+(A+B)/2+' '+(Y-r*.72)+' '+(B-c)+' '+(Y-c*.6),0,w*.006,'#a3222f')+[[A+c*.9,1],[B-c*.9,-1]].map(function(q){return yol('M'+q[0]+' '+(Y-c*.3)+'l'+q[1]*w*.024+' '+-w*.004+' '+-q[1]*w*.013+' '+-w*.018+'z','#a3222f');}).join('');}).join('');}
  function program(x,y,w,h,buyuk){var s=cerceve(x,y,w,h)+kutu(x+w*.03,y+h*.03,w*.94,h*.94,'none',w*.01,' stroke="#7a1f2c" stroke-width="'+w*.006+'"');return s+(buyuk?yazi(x+w/2,y+h*.2,h*.11,'PROGRAM','#7a1f2c')+prog.map(function(q,i){var X=x+w/2+(i-(n-1)/2)*w*.18;return tasi(X-w*.06,y+h*.38,w*.0012,KS[q])+top(X,y+h*.78,h*.055,'#7a1f2c')+yazi(X,y+h*.805,h*.07,i+1,'#ffe9b8')+(i<n-1?yol('M'+(X+w*.075)+' '+(y+h*.49)+'l'+w*.02+' '+h*.02+' '+-w*.02+' '+h*.02,0,w*.006,'#b98a3a'):'');}).join(''):kutu(x+w*.2,y+h*.09,w*.6,h*.07,'#7a1f2c',4)+prog.map(function(q,i){var Y=y+h*(.22+i*.74/n);return tasi(x+w*.36,Y,w*.0028,KS[q])+top(x+w*.2,Y+w*.14,w*.045,'#7a1f2c');}).join(''));}
  function golgePerde(x,y,w,h){return kutu(x-w*.025,y-h*.05,w*1.05,h*1.1,'#2a1206',w*.02)+kutu(x-w*.017,y-h*.035,w*1.034,h*1.07,'url(#o15al)',w*.015)+kutu(x,y,w,h,isikli?'url(#o15pe)':'#4a4258',w*.01)+(isikli?gs.map(function(j,i){var q=golgeler[j],k=golgeler.length,X=x+w*(i+.5)/k,b=M.min(w/k*.0077,h*.0066),A=aci[j];return '<g transform="translate('+X+' '+(y+h*(z>1?.42:.46))+') rotate('+A[0]+') scale('+(A[1]?-1:1)+' 1)">'+ak(q,0,0,b,'#2a1c3a')+'</g>'+(z>1?tasi(X-h*.06,y+h*.82,h*.0012,KS[prog[j]]):w>500?yazi(X,y+h*.95,h*.08,i+1+'.','#6a4a1c'):'');}).join(''):O.dizi(6,function(i){return yol('M'+(x+w*(.1+i*.16))+' '+y+'q'+w*.03+' '+h*.5+' 0 '+h,0,w*.008,'rgba(0,0,0,.2)');}).join(''));}
  function rafc(x,y,w,h){var b=M.min(h*.0034,w*.00215),s=kutu(x,y,w,h,'#2a1206',w*.02)+kutu(x+w*.015,y+h*.025,w*.97,h*.95,'#3f1d10',w*.015);return s+[0,1].map(function(r){return kutu(x+w*.03,y+h*(.05+r*.47),w*.94,h*.4,'url(#o15ri)',w*.008)+O.dizi(4,function(j){var i=r*4+j,X=x+w*(.145+j*.2367),Y=y+h*(.05+r*.47);return oval(X,Y+h*.375,w*.07,h*.014,'#000',' opacity=".5"')+ak(raf[i],X,Y+h*.372-46*b,b);}).join('')+kutu(x+w*.01,y+h*(.43+r*.47),w*.98,h*.085,'url(#o15ra)',w*.006)+O.dizi(4,function(j){var i=r*4+j,X=x+w*(.145+j*.2367),Y=y+h*(.4725+r*.47);return kutu(X-w*.045,Y-h*.038,w*.09,h*.076,'url(#o15al)',w*.008)+yazi(X,Y+h*.026,h*.075,no[i],'#3a1408');}).join('');}).join('');}
  function kadife(x,w,h,k,ters){var s='',g=w/k;for(var i=0;i<k;i++){var a=i*g,b=a+g*1.15,B=ters?-1:1,X=function(q){return (x+B*q).toFixed(0);};s+='<path d="M'+X(a)+' 40C'+X(a*.95)+' 260 '+X(a*.5+4)+' 380 '+X(a*.42)+' 480C'+X(a*.5)+' 600 '+X(a*.78)+' 700 '+X(a*.8)+' '+h+'H'+X(b*.8)+'C'+X(b*.78)+' 700 '+X(b*.5)+' 600 '+X(b*.42)+' 480C'+X(b*.5+4)+' 380 '+X(b*.95)+' 260 '+X(b)+' 40z" fill="url(#o15ka)"/>';}return s;}
  function sapka(x,y,b){return tasi(x,y,b,oval(0,4,88,16,'#000',' opacity=".4"')+yol('M-52-6L-60-108q60-20 120 0L52-6q-52 16-104 0z','url(#o15sa)',3,'#0a0810')+yol('M-54-34l-2-20q56 16 112 0l-2 20q-54 16-108 0z','#b3202e')+oval(0,-110,60,14,'#0a0810')+oval(0,-110,60,14,'none',' stroke="#4a4460" stroke-width="4"')+yol('M-88-6q0-14 38-10 50 16 100 0 38-4 38 10-10 20-88 20T-88-6z','url(#o15sa)',3,'#0a0810')+yol('M-46-98l6 78',0,7,'rgba(255,255,255,.16)'));}
  return{gizli:{ilk:ilk,tak:tak,son:son,prog:prog,ay:ay,kod:kod,C:C,ic:z>1?icSira:null,dug:dug},ad:'Sihirbazın Sahnesi',giris:'Gösteri bitti, perde kapandı, sihirbaz ortadan kayboldu.',
  ciz:function(){
    return '<defs>'+gec('o15ar',['#1a1238','#33205e','#4a2a6e'])+gec('o15ka',['#4a0812','#a81a2a','#d8404a','#8f1420','#3f060e'],'x2="1" y2="0"')+gec('o15va',['#e04a52','#a01826','#5a0a14'])+gec('o15ze',['#a8683a','#6b3a1c','#341809'])+gec('o15al',['#fff0b4','#e0a838','#a86c14','#f0c860'],'x2="1" y2="1"')+gec('o15ks',['#8f1a2a','#4a0c18'],'x2="1" y2="1"')+gec('o15sa',['#14101c','#3f3850','#1a1624'],'x2="1" y2="0"')+gec('o15ri',['#1a0a06','#4a2414'])+gec('o15ra',['#a8683a','#5a2e14'])+gec('o15do',['#2a1450','#5a2f9a','#3a1c6e'],'x2="1" y2="0"')+gec('o15ay',['#dff0ff','#8fb0d8','#c9dcf4','#6d86b8'],'x2="1" y2="1"')+gec('o15or',['#5a1230','#a02a4e','#6a1638'],'x2="1" y2="0"')+gec('o15me',['#6b7288','#d4dae6','#5a6078'],'x2="1" y2="0"')+
      rad('o15pe',[[0,'#fffbe6'],[.6,'#ffe9b0'],[1,'#d9a860']])+rad('o15ha',[[0,'#fff0c0',.62],[1,'#fff0c0',0]])+rad('o15mo',[[0,'#8a5ad8',.55],[1,'#8a5ad8',0]])+rad('o15to',[[0,'#fff4cc'],[1,'#ffb84a']])+'</defs>'+
      kutu(0,0,1400,650,'url(#o15ar)')+O.dizi(13,function(i){return yol('M'+(150+i*90)+' 0q'+(i%2?14:-14)+' 330 0 650h34q'+(i%2?10:-10)+'-330 0-650z','rgba(0,0,0,.16)');}).join('')+O.dizi(34,function(i){var X=180+i*307%1040,Y=110+i*191%430;return tasi(X,Y,.1+i%4*.05,'<path d="'+K.SEKIL[3]+'" fill="#ffe39a" opacity="'+(.35+i%3*.2)+'"/>');}).join('')+oval(700,400,420,330,'url(#o15mo)')+
      // zemin
      yol('M0 860V690L150 640H1250L1400 690V860z','url(#o15ze)')+O.dizi(17,function(i){return yol('M'+(i*150-500)+' 860L'+(150+i*68.75)+' 640',0,2.5,'rgba(30,10,2,.5)');}).join('')+yol('M150 641H1250',0,4,'rgba(255,210,150,.45)')+
      // ışık huzmeleri
      '<g pointer-events="none"><path d="M330 60h50L880 770H500z" fill="url(#o15ha)" opacity=".5"/><path d="M1020 60h50L900 770H470z" fill="url(#o15ha)" opacity=".42"/><path d="M200 60h40L460 740H150z" fill="#d8b0ff" opacity=".10"/></g>'+oval(700,742,270,50,'#fff0c0',' opacity=".34"')+oval(330,734,200,36,'#e8c8ff',' opacity=".18"')+
      // dolap (çıkış)
      golge(700,744,150,18,.6)+yer('dolap',[610,790].map(function(x){return top(x,734,13,'#1a1208')+top(x,734,6,'url(#o15al)');}).join('')+yol('M592 206L700 132 808 206z','url(#o15do)',6,'#e0a838')+tasi(676,152,.48,'<path d="'+K.SEKIL[3]+'" fill="url(#o15al)"/>')+kutu(592,204,216,520,'url(#o15al)',6)+kutu(602,214,196,498,'#1f0f3a',4)+kutu(610,222,86,482,'url(#o15do)',3)+kutu(704,222,86,482,'url(#o15do)',3)+[[618,236],[712,236]].map(function(q){return kutu(q[0],q[1],70,240,'#1a0c30',35)+kutu(q[0]+4,q[1]+4,62,232,'url(#o15ay)',31)+yol('M'+(q[0]+16)+' '+(q[1]+190)+'L'+(q[0]+52)+' '+(q[1]+40)+'M'+(q[0]+16)+' '+(q[1]+130)+'L'+(q[0]+40)+' '+(q[1]+32),0,7,'rgba(255,255,255,.55)')+kutu(q[0]+4,q[1]+4,62,232,'none',31,' stroke="url(#o15al)" stroke-width="5"');}).join('')+[[653,630],[747,630]].map(function(q){return tasi(q[0]-28,q[1]-28,.56,'<path d="'+K.SEKIL[3]+'" fill="none" stroke="#ffd24a" stroke-width="6"/>');}).join('')+(ici?kutu(610,222,180,482,'#0d0618',3)+kutu(618,230,164,466,'url(#o15ar)',3)+yol('M610 222l-34 -14v506l34-10zM790 222l34-14v506l-34-10z','url(#o15do)',4,'#e0a838')+kutu(634,300,132,250,'url(#o15al)',10)+kutu(642,308,116,234,'#1f0f3a',7)+dug.map(function(q,i){return top(i<2?674+i*52:i<4?674+(i-2)*52:700,i<2?348:i<4?410:478,23,'#fff8ea')+tasi((i<4?674+i%2*52:700)-16,(i<2?348:i<4?410:478)-16,.32,KS[q]);}).join('')+'<g opacity="0">':'<g>')+kutu(652,504,96,66,'#14081f',10)+kutu(652,504,96,66,'none',10,' stroke="url(#o15al)" stroke-width="5"')+yazi(700,kod.length>4?546:550,kod.length>4?24:34,O.dizi(kod.length,'•').join(' '),'#ffd98a')+'</g>')+
      // afişler
      [[262,150],[462,150]].map(function(q){return yol('M'+(q[0]-60)+' 172L'+q[0]+' 96l60 76',0,5,'#e0a838')+top(q[0],96,7,'url(#o15al)');}).join('')+
      yer('afis',karisim(180,172,164,224))+yer('prog',program(394,172,136,224))+
      // masa ve kartlar
      '<g transform="translate(-16 0)">'+golge(330,764,170,18,.55)+yer('masa',yol('M190 548q-6 110-18 196 80 26 158 26t158-26q-12-86-18-196z','url(#o15or)')+O.dizi(7,function(i){return yol('M'+(212+i*39)+' 566q'+(i-3)*3+' 90 '+(i-3)*7+' 194',0,9,i%2?'rgba(255,170,190,.16)':'rgba(20,0,10,.28)');}).join('')+yol('M172 744q80 26 158 26t158-26',0,9,'#e0a838')+yol('M172 750q80 26 158 26t158-26',0,9,'#e0a838').replace('/>',' stroke-dasharray="1 15"/>')+oval(330,548,144,34,'#7a1a3a')+oval(330,544,144,34,'#b8345a')+oval(330,544,132,28,'none',' stroke="#ffd98a" stroke-width="3"')+O.dizi(n,function(i){var X=330+(i-(n-1)/2)*52;return tasi(X,540,1,'<g transform="scale(1 .62)">'+kartc(0,0,42,kart||acik.indexOf(i)>=0?son[i]:-1)+'</g>');}).join('')+(asa===1?don(24,330,520,kutu(258,500,144,10,'#15121c',5)+kutu(258,500,18,10,'#fff',5)+kutu(384,500,18,10,'#fff',5)):''))+'</g>'+
      // şapka
      '<g transform="translate(-15 0)">'+golge(545,762,62,10,.5)+yer('sapka',yol('M508 760l8-150h58l8 150z','url(#o15me)',3,'#2a2c3a')+kutu(496,594,98,20,'url(#o15al)',5)+kutu(498,748,94,16,'url(#o15al)',5)+(kris?'<g class="kc-suz">'+ak(2,552,452,.92)+'</g>':'')+sapka(545,590,.64)+(kris===1?tasi(514,476,.5,K.ESYA.kristal[1]):''))+'</g>'+
      // gölge perdesi
      yol('M1010 96v90M1190 96v90',0,5,'#e0a838')+yer('perde',golgePerde(974,184,250,196))+
      // spot
      (isikli?'<path d="M918 482L990 190V378L936 520z" fill="#fff0b0" opacity=".34" pointer-events="none"/>':'')+
      golge(890,762,70,10,.5)+yer('spot',yol('M890 580L842 760M890 580l48 180M890 580v176',0,10,'#23202e')+yol('M886 584L840 756',0,3,'rgba(255,255,255,.35)')+top(890,584,13,'url(#o15al)')+don(-38,890,520,kutu(828,478,108,86,'#14121c',12)+kutu(832,482,100,78,'url(#o15sa)',10)+O.dizi(4,function(i){return kutu(842+i*14,490,6,62,'#0a0810',3);}).join('')+yol('M932 474h22v94h-22z','url(#o15al)',3,'#4a2c08')+oval(955,521,13,45,isikli?'url(#o15to)':'#2a3448')+(tas?tasi(934,502,.38,K.ESYA.kristal[1]):oval(955,521,6,20,'#05060a'))))+
      // raf
      golge(1108,764,140,12,.5)+yer('raf',rafc(984,470,242,280))+
      // yan perdeler ve saçak
      '<g pointer-events="none">'+kutu(0,40,20,820,'#4a0812')+kadife(0,152,800,7)+kadife(1400,152,800,7,1)+[[0,1],[1400,-1]].map(function(q){return yol('M'+q[0]+' 466q'+q[1]*38+' 26 '+q[1]*74+' 0v26q'+-q[1]*36+' 26 '+-q[1]*74+' 0z','url(#o15al)',2,'#6b4410')+yol('M'+(q[0]+q[1]*58)+' 490l'+q[1]*10+' 56M'+(q[0]+q[1]*46)+' 494l0 60M'+(q[0]+q[1]*68)+' 486l'+q[1]*18+' 50',0,7,'#e0a838');}).join('')+
      kutu(0,0,1400,54,'#5a0a14')+O.dizi(7,function(i){var x=i*200;return yol('M'+x+' 0v52q100 96 200 0V0z','url(#o15va)')+[14,32,50].map(function(d){return yol('M'+(x+d*.5)+' '+(48-d*.6)+'Q'+(x+100)+' '+(128-d*1.5)+' '+(x+200-d*.5)+' '+(48-d*.6),0,5,d%4?'rgba(60,4,10,.4)':'rgba(255,150,150,.22)');}).join('')+yol('M'+x+' 52q100 96 200 0',0,8,'#e0a838');}).join('')+O.dizi(8,function(i){return yol('M'+(i*200-13)+' 40h26l8 60h-42z','url(#o15al)',2,'#7a4c0c')+top(i*200,42,15,'url(#o15al)');}).join('')+
      // ön ışıklar
      kutu(0,836,1400,24,'#1a0a04')+kutu(0,832,1400,6,'url(#o15al)')+O.dizi(12,function(i){var x=58+i*117;return oval(x,828,54,34,'url(#o15ha)')+yol('M'+(x-30)+' 852q0-34 30-34t30 34z','url(#o15al)',2,'#4a2c08')+oval(x,846,15,10,'#fff6cc');}).join('')+'</g>';
  },
  is:{
    afis:function(){bak(K,'Büyük karışım',karisim(30,16,940,508));},
    prog:function(){bak(K,'Gösteri programı',program(30,16,940,508,1));},
    raf:function(){bak(K,'Aksesuar rafı',rafc(0,0,1000,540));},
    perde:function(){if(!isikli)K.de('Perde karanlık.');else bak(K,'Gölge perdesi',golgePerde(28,30,944,480));},
    masa:function(){
      if(asa===1){asa=2;K.ver('asa');K.ciz();return;}if(kart){bak(K,'Masadaki kartlar',kutu(0,0,1000,540,'url(#o15or)',22)+kutu(16,16,968,508,'none',14,' stroke="url(#o15al)" stroke-width="6"')+son.map(function(q,i){var w=n>4?182:220;return kartc(500+(i-(n-1)/2)*w,270,w-24,q);}).join(''));return;}acik=[];
      var w=n>4?182:220,X=O.dizi(n,function(i){return 500+(i-(n-1)/2)*w;}),p=ped(K,'Masadaki kartlar',function(t,x,y){
        if(t||y<110||y>430)return;X.forEach(function(q,i){if(M.abs(x-q)>w/2||acik.indexOf(i)>=0||p.bit)return;acik.push(i);O.nota(420+acik.length*80,.08);yz();if(acik.length<n)return;if(acik.every(function(u,j){return son[u]===prog[j];}))p.oldu(function(){kart=true;asa=1;K.de('Masada bir değnek belirdi.');K.ciz();});else{p.bit=true;K.hata(p.e);K.a.sure(function(){acik=[];p.bit=false;if(K.acikMi(p.e))yz();},500);}});
      });
      function yz(){p.yz(kutu(0,0,1000,540,'url(#o15or)',22)+oval(500,270,470,238,'rgba(255,180,200,.14)')+kutu(16,16,968,508,'none',14,' stroke="url(#o15al)" stroke-width="6"')+[[60,60],[940,60],[60,480],[940,480]].map(function(q){return tasi(q[0]-24,q[1]-24,.48,'<path d="'+K.SEKIL[3]+'" fill="url(#o15al)"/>');}).join('')+X.map(function(x,i){return kartc(x,270,w-24,acik.indexOf(i)>=0?son[i]:-1);}).join(''));}yz();
    },
    sapka:function(){if(kris===1){kris=2;K.ver('kristal');K.ciz();return;}if(kris){K.de('Şapka artık boş.');return;}if(K.kullan('asa')){kris=1;O.nota(880,.2);O.nota(1175,.3,.15);K.de('Şapkadan bir güvercin ve bir kristal çıktı.');K.ciz();}else K.de('Şapkanın içi boş görünüyor.');},
    spot:function(){
      if(isikli){K.de('Işık perdeye vuruyor.');return;}if(!tas){if(K.kullan('kristal')){tas=true;O.gurultu(.12,1500,.4);K.de('Kristal yuvaya oturdu.');K.ciz();}else K.de('Merceğin önünde boş bir yuva var.');return;}
      var c=100,x0=50,y0=20,p=ped(K,'Aynalar',function(t,x,y){if(t)return;var i=M.floor((x-x0)/c),j=M.floor((y-y0)/c);if(i<0||j<0||i>=C||j>=R)return;j=j*C+i;if(ay.simdi[j]===undefined)return;ay.simdi[j]=1-ay.simdi[j];O.nota(620+ay.simdi[j]*90,.06);yz();if(isik(ay.simdi).tamam)p.oldu(function(){isikli=true;K.de('Işık perdeye ulaştı.');K.ciz();});});
      function me(i){return typeof i==='number'?[x0+(i%C+.5)*c,y0+(M.floor(i/C)+.5)*c]:[x0+(i[0]+.5)*c-(i[0]<0?-50:i[0]>=C?50:0),y0+(i[1]+.5)*c-(i[1]<0?-50:i[1]>=R?50:0)];}
      function yz(){
        var l=isik(ay.simdi),d='M'+l.map(function(i){return me(i).join(' ');}).join('L'),b=me(ay.bas),s=me(ay.son);
        p.yz(kutu(0,0,1000,540,'#2a1206',22)+kutu(8,8,984,524,'url(#o15al)',18)+kutu(x0-32,y0-6,C*c+64,R*c+12,'#150e2a',12)+O.dizi(C*R,function(i){return kutu(x0+i%C*c+3,y0+M.floor(i/C)*c+3,c-6,c-6,(i%C+M.floor(i/C))%2?'#221842':'#2a1e50',8);}).join('')+
          yol(d,0,26,'rgba(255,220,120,.18)')+yol(d,0,13,'rgba(255,220,120,.45)')+yol(d,0,5,'#fffbe0')+
          ay.taslar.map(function(i){var q=me(i),v=l.kr[i];return (v?top(q[0],q[1],42,'url(#o15ha)'):'')+yol('M'+q[0]+' '+(q[1]-32)+'l22 18-6 32-16 14-16-14-6-32z',v?'#c8f6ff':'#3a5f8a',4,v?'#fff':'#7fa8d0')+yol('M'+q[0]+' '+(q[1]-32)+'l7 20-7 44-7-44z',v?'#fff':'#5f8ab8');}).join('')+
          Object.keys(ay.simdi).map(function(i){var q=me(+i);return top(q[0],q[1],44,'#0d081c',' opacity=".55"')+don(ay.simdi[i]?45:-45,q[0],q[1],kutu(q[0]-46,q[1]-2,92,14,'#4a2c08',7)+kutu(q[0]-46,q[1]-8,92,13,'url(#o15ay)',6)+kutu(q[0]-42,q[1]-6,84,4,'#fff',2,' opacity=".8"')+top(q[0]-46,q[1],8,'url(#o15al)')+top(q[0]+46,q[1],8,'url(#o15al)'));}).join('')+
          kutu(b[0]-46,b[1]-34,64,68,'url(#o15sa)',12,' stroke="#e0a838" stroke-width="4"')+yol('M'+(b[0]+18)+' '+(b[1]-28)+'l22-10v76l-22-10z','url(#o15al)')+oval(b[0]+40,b[1],8,34,'url(#o15to)')+
          (l.tamam?top(s[0],s[1],48,'url(#o15ha)'):'')+tasi(s[0]-42,s[1]-42,.84,'<path d="'+K.SEKIL[3]+'" fill="'+(l.vardi?'#fff0b0':'#5a4a7a')+'" stroke="#ffd24a" stroke-width="6" stroke-linejoin="round"/>'));
      }yz();
    },
    dolap:function(){
      if(z<2){K.sifre('Aynalı dolabın kilidi',kod,K.gecti);return;}
      if(!ici){K.sifre('Aynalı dolabın kilidi',kod,function(){ici=true;K.de('Kapılar açıldı, dolabın içinde bir kilit daha var.');K.ciz();});return;}
      var l=[],w=178,p=ped(K,'Dolabın içi',function(t,x,y){if(t||y<290||y>500)return;dug.forEach(function(q,i){if(M.abs(x-(500+(i-(n-1)/2)*w))>w/2||l.indexOf(q)>=0||p.bit)return;l.push(q);O.nota(420+l.length*80,.08);yz();if(l.length<n)return;if(l.join()===icSira.slice(0,n).join())p.oldu(K.gecti);else{l=[];K.hata(p.e);yz();}});});
      function yz(){p.yz(kutu(0,0,1000,540,'url(#o15ar)',22)+kutu(12,12,976,516,'none',16,' stroke="url(#o15al)" stroke-width="7"')+kutu(210,40,580,220,'url(#o15al)',16)+kutu(222,52,556,196,'none',10,' stroke="#5a340a" stroke-width="3"')+yol('M330 146h340l44 62H286z','#7a1a3a',4,'#5a340a')+O.dizi(n,function(i){return yol('M'+(382+i*50)+' 158h34l'+(i-2)*4+' 38h-38z','#fff3d0',3,'#5a340a');}).join('')+(yonS?yol('M650 98H350m30-26l-32 26 32 26',0,14,'#5a340a'):yol('M350 98h300m-30-26l32 26-32 26',0,14,'#5a340a'))+dug.map(function(q,i){var X=500+(i-(n-1)/2)*w,v=l.indexOf(q)>=0,Y=v?404:396;return top(X,404,84,'#0d0618')+top(X,Y,78,'url(#o15al)')+top(X,Y,62,v?'#ffe9a0':'#fffdf4')+tasi(X-38,Y-38,.76,KS[q]);}).join(''));}yz();
    }
  }};
});
})();
