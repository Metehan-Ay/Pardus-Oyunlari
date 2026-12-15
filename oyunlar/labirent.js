O.ekle({id:'labirent',ad:'Labirent',tur:'zeka',renk:'#3b4a6b',nasil:'Oka bas, pars sonraki yol ayrımına kadar koşar. Bayrağa ulaş. Zorda yalnız çevreni görürsün.',
ikon:'<path d="M12 12h76v76H12zM30 12v40h20M50 30v22M68 12v20M68 50v38M30 70h22v18M68 50H88" fill="none" stroke="#f2f5f7" stroke-width="6"/><circle cx="21" cy="24" r="6" fill="#ffb41f"/><path d="M76 60v20M76 60l11 5-11 5" stroke="#e8503f" stroke-width="4" fill="#e8503f"/>',
basla:function(a){
  var b=[[13,9],[19,13],[25,17]][a.z],W=b[0],H=b[1],B=40,n=W*H,du=O.dizi(n,15),D=[-W,1,W,-1],gor={0:1},y=[0],adim=0,sure=0,yolu=[],iz={0:1},p={i:0,x:0,y:0};
  function kom(i,q){var j=i+D[q];return j<0||j>=n||(q===1&&i%W===W-1)||(q===3&&i%W===0)?-1:j;}
  while(y.length){var i=y[y.length-1],s=[0,1,2,3].filter(function(q){var j=kom(i,q);return j>=0&&!gor[j];});if(!s.length){y.pop();continue;}var q=O.sec(s),j=kom(i,q);gor[j]=1;du[i]&=~(1<<q);du[j]&=~(1<<((q+2)%4));y.push(j);}
  for(var k=0;k<n/14;k++){i=O.rast(n);q=O.rast(4);j=kom(i,q);if(j>=0){du[i]&=~(1<<q);du[j]&=~(1<<((q+2)%4));}}
  var x=a.tuval(W*B+8,H*B+8,null);
  a.yonler(function(q){
    if(yolu.length)return;var i=p.i,g=q;if(du[i]>>q&1){O.nota(140,.06);return;}
    for(;;){i+=D[g];yolu.push(i);if(i===n-1)break;var ac=[0,1,2,3].filter(function(y){return !(du[i]>>y&1)&&y!==(g+2)%4;});if(ac.length!==1)break;g=ac[0];}
    adim++;
  });
  a.kare(function(d){
    sure+=d;var k=d*17;while(yolu.length&&k>0){var j=yolu[0],X=j%W,Y=Math.floor(j/W),dx=X-p.x,dy=Y-p.y,u=Math.abs(dx)+Math.abs(dy);if(u<=k){p.x=X;p.y=Y;p.i=j;iz[j]=1;k-=u;yolu.shift();}else{p.x+=Math.sign(dx)*Math.min(k,Math.abs(dx));p.y+=Math.sign(dy)*Math.min(k,Math.abs(dy));k=0;}}
    if(p.i===n-1&&!yolu.length){var t=Math.round(sure);a.bitti('Çıkışı buldun!',t+' saniyede. '+a.rekor(t,true),true);}
  },function(){
    O.sabit(x,'duvar',function(x){x.fillStyle='#d9e0e6';x.fillRect(0,0,W*B+8,H*B+8);x.translate(4,4);
    for(var i=0;i<n;i++){x.fillStyle=iz[i]?'#f6d78c':(i%W+Math.floor(i/W))%2?'#e6ebef':'#f1f4f7';x.fillRect(i%W*B,Math.floor(i/W)*B,B,B);}
    x.strokeStyle='#22344a';x.lineWidth=7;x.lineCap='round';x.beginPath();for(i=0;i<n;i++){var X=i%W*B,Y=Math.floor(i/W)*B;if(du[i]&1){x.moveTo(X,Y);x.lineTo(X+B,Y);}if(du[i]&8){x.moveTo(X,Y);x.lineTo(X,Y+B);}if(du[i]&4&&i>=n-W){x.moveTo(X,Y+B);x.lineTo(X+B,Y+B);}if(du[i]&2&&i%W===W-1){x.moveTo(X+B,Y);x.lineTo(X+B,Y+B);}}x.stroke();},Object.keys(iz).length);x.save();x.translate(4,4);
    var bx=(W-.5)*B,by=(H-.5)*B;x.strokeStyle='#22344a';x.lineWidth=3;x.beginPath();x.moveTo(bx-6,by+14);x.lineTo(bx-6,by-14);x.stroke();x.fillStyle='#e8503f';x.beginPath();x.moveTo(bx-6,by-14);x.lineTo(bx+12,by-7);x.lineTo(bx-6,by);x.fill();
    var PX=(p.x+.5)*B,PY=(p.y+.5)*B;x.fillStyle='#e8961a';x.beginPath();x.arc(PX-8,PY-10,5,0,7);x.arc(PX+8,PY-10,5,0,7);x.fill();O.kure(x,PX,PY,13,'#ffb41f');x.fillStyle='#2a1a0c';x.beginPath();x.arc(PX-5,PY-2,2.4,0,7);x.arc(PX+5,PY-2,2.4,0,7);x.arc(PX,PY+4,2.6,0,7);x.fill();
    if(a.z===2){var g=x.createRadialGradient(PX,PY,B*2,PX,PY,B*4.6);g.addColorStop(0,'rgba(13,20,30,0)');g.addColorStop(1,'rgba(13,20,30,1)');x.fillStyle=g;x.fillRect(-4,-4,W*B+8,H*B+8);x.fillStyle='#e8503f';x.beginPath();x.arc(bx,by,6,0,7);x.fill();}
    x.restore();a.durum('Süre: '+Math.floor(sure)+' sn');
  });
}});
