/* Paketi tek dosyada toplar: yayin/surum.json + yayin/paket-<sürüm>.json. Kullanım: node .github/yayin.js <sürüm> <çıkış klasörü> */
const fs=require('fs'),path=require('path'),vm=require('vm'),kok=path.join(__dirname,'..');
const v=+process.argv[2],cikis=process.argv[3];if(!(v>1e9)||!cikis)throw new Error('sürüm ve klasör gerekli');
const w={};vm.runInNewContext(fs.readFileSync(path.join(kok,'oyunlar/liste.js'),'utf8'),{window:w});
// Aynı işlev oyunlar/guncelle.js içinde de vardır, ikisi birlikte değişmeli
function ozet(m){let a=2166136261,b=5381;for(let i=0;i<m.length;i++){const c=m.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b,33)^c;}return (a>>>0).toString(16)+'-'+(b>>>0).toString(16);}
const oku=d=>fs.readFileSync(path.join(kok,'oyunlar',d),'utf8');
const js=w.PARDUS_LISTE.map(ad=>{const m=oku(ad+'.js');new vm.Script(m,{filename:ad+'.js'});return[ad,m];});
// Acil kapatma: ACIL-KAPAT.txt varsa oyunların yerine .github/acil/kapat.js gider, tahtalar beklemeden açar
const AF=path.join(kok,'ACIL-KAPAT.txt'),acil=fs.existsSync(AF),sil=acil&&/^\s*S[Iİ]L\s*$/i.test(fs.readFileSync(AF,'utf8'));
const kapali=()=>fs.readFileSync(path.join(__dirname,'acil/kapat.js'),'utf8').replace('/*SIL*/false',String(sil));
const KCSS='html,body{margin:0;height:100%;background:#101820;color:#e6edf3;font-family:Ubuntu,DejaVu Sans,sans-serif}.karo{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100%;text-align:center;padding:0 8vw;box-sizing:border-box}.karo h1{color:#ffb41f;font-size:6vh;margin:0 0 2vh}.karo p{font-size:3vh;margin:1vh 0;line-height:1.4}';
const m=JSON.stringify(acil?{v,css:KCSS,js:[['kapat',kapali()],['guncelle',oku('guncelle.js')]]}:{v,css:oku('ortak.css'),js});
fs.mkdirSync(cikis,{recursive:true});fs.writeFileSync(path.join(cikis,'paket-'+v+'.json'),m);
fs.writeFileSync(path.join(cikis,'surum.json'),JSON.stringify(Object.assign({v,boy:m.length,ozet:ozet(m)},acil?{acil:1}:{})));
console.log('sürüm',v,acil?(sil?'ACİL: KAPAT VE SİL':'ACİL: KAPAT'):js.length+' dosya',m.length,'harf');
