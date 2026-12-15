O.ekle({id:'boru',ad:'Su Borusu',tur:'zeka',renk:'#2b6f86',nasil:'Boruya dokununca döner. Kaynaktan çıkan su bütün borulara ulaşsın.',
ikon:'<g fill="none" stroke-width="17"><path d="M0 30h34q16 0 16 16v54" stroke="#93a7b8"/><path d="M50 60h50" stroke="#93a7b8"/></g><g fill="none" stroke-width="8"><path d="M0 30h34q16 0 16 16v54M50 62h50" stroke="#3d9be0"/></g><circle cx="16" cy="30" r="13" fill="#ffb41f"/>',
basla:function(a){
  var b=[[7,5],[9,6],[12,8]][a.z],W=b[0],H=b[1],n=W*H,D=[-W,1,W,-1],m=O.dizi(n,0),kay=Math.floor(H/2)*W+Math.floor(W/2),gor={},yg=[kay],dokunus=0;
  function kom(i,y){var j=i+D[y];return j<0||j>=n||(y===1&&i%W===W-1)||(y===3&&i%W===0)?-1:j;}
  gor[kay]=1;while(yg.length){var k=Math.random()<.65?yg.length-1:O.rast(yg.length),i=yg[k],y=O.karistir([0,1,2,3]).filter(function(y){var j=kom(i,y);return j>=0&&!gor[j];})[0];if(y===undefined){yg.splice(k,1);continue;}var j=kom(i,y);gor[j]=1;m[i]|=1<<y;m[j]|=1<<((y+2)%4);yg.push(j);}
  var aci=O.dizi(n,0),ilk=0;m=m.map(function(v,i){var r=O.rast(4);ilk+=r?1:0;for(;r--;)v=(v<<1&15)|v>>3;return v;});
  function dolu(){var g={},q=[kay];while(q.length){var i=q.pop();if(g[i])continue;g[i]=1;for(var y=0;y<4;y++){var j=kom(i,y);if((m[i]>>y&1)&&j>=0&&(m[j]>>((y+2)%4)&1))q.push(j);}}return g;}
  var g=a.izgara(W,H,function(i){
    m[i]=(m[i]<<1&15)|m[i]>>3;aci[i]+=90;dokunus++;O.gurultu(.05,1600,.3);
    var e=g.h[i].firstChild;e.style.transform='rotate('+aci[i]+'deg)';ciz();var ds=dolu(),yn=0;for(var q in ds)if(!once[q]&&yn<24){a.halka(g.h[q],'#46b4f0',.7,yn*28);a.patla(g.h[q],'#8fd3f7',3,yn*28);yn++;}once=ds;if(yn>2)O.nota(500+yn*20,.15);
    if(Object.keys(dolu()).length===n)a.bitti('Su her yere ulaştı!',dokunus+' dokunuşta. '+a.rekor(dokunus,true),true);
  });
  g.h.forEach(function(e,i){
    e.style.background=(i%W+Math.floor(i/W))%2?'#16222d':'#1a2835';var c='';for(var y=0;y<4;y++)if(m[i]>>y&1)c+='<path d="M50 50V0" transform="rotate('+y*90+' 50 50)"/>';
    var uc=[1,2,4,8].indexOf(m[i])>=0;
    e.innerHTML='<div style="width:100%;height:100%;transition:transform .13s">'+O.svg('<g stroke="#6f8291" stroke-width="32" stroke-linecap="butt">'+c+'</g><circle cx="50" cy="50" r="16" fill="#6f8291"/><g class="su" stroke="#33475a" stroke-width="16">'+c+'</g><circle class="su2" cx="50" cy="50" r="8" fill="#33475a"/>'+(i===kay?'<circle cx="50" cy="50" r="27" fill="#ffb41f"/><path d="M50 32q16 20 0 32-16-12 0-32z" fill="#1d5f8f"/>':uc?'<circle cx="50" cy="50" r="23" fill="#6f8291"/><circle class="su2" cx="50" cy="50" r="15" fill="#33475a"/>':''))+'</div>';});
  var once=dolu();function ciz(){var d=dolu();g.h.forEach(function(e,i){var c=d[i]?'#46b4f0':'#33475a';e.querySelector('.su').setAttribute('stroke',c);[].forEach.call(e.querySelectorAll('.su2'),function(q){q.setAttribute('fill',c);});});a.durum('Su ulaşan: '+Object.keys(d).length+' / '+n);}
  ciz();
}});
