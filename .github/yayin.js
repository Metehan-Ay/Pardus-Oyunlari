/* Paketi tek dosyada toplar: yayin/surum.json + yayin/paket-<sürüm>.json. Kullanım: node .github/yayin.js <sürüm> <çıkış klasörü> */
const fs=require('fs'),path=require('path'),vm=require('vm'),kok=path.join(__dirname,'..');
const v=+process.argv[2],cikis=process.argv[3];if(!(v>1e9)||!cikis)throw new Error('sürüm ve klasör gerekli');
const w={};vm.runInNewContext(fs.readFileSync(path.join(kok,'oyunlar/liste.js'),'utf8'),{window:w});
// Aynı işlev oyunlar/guncelle.js içinde de vardır, ikisi birlikte değişmeli
function ozet(m){let a=2166136261,b=5381;for(let i=0;i<m.length;i++){const c=m.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b,33)^c;}return (a>>>0).toString(16)+'-'+(b>>>0).toString(16);}
const oku=d=>fs.readFileSync(path.join(kok,'oyunlar',d),'utf8');
const js=w.PARDUS_LISTE.map(ad=>{const m=oku(ad+'.js');new vm.Script(m,{filename:ad+'.js'});return[ad,m];});
const m=JSON.stringify({v,css:oku('ortak.css'),js});
fs.mkdirSync(cikis,{recursive:true});fs.writeFileSync(path.join(cikis,'paket-'+v+'.json'),m);
fs.writeFileSync(path.join(cikis,'surum.json'),JSON.stringify({v,boy:m.length,ozet:ozet(m)}));
console.log('sürüm',v,js.length+' dosya',m.length,'harf');
