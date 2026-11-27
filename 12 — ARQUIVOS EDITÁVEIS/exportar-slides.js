/* Exporta cada slide da apresentação em PNG 1920×1080 (modo exportação, sem animações).
   Uso: node exportar-slides.js <url-da-apresentação> <pasta-de-saída> [primeiro] [último]
   A apresentação precisa ser aberta por um servidor local (ex.: python3 -m http.server)
   para que o Chrome carregue todos os recursos. */
const {execFile}=require('child_process'), fs=require('fs'), path=require('path');
const CH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const [,,URL,OUT,a='1',b='66']=process.argv; fs.mkdirSync(OUT,{recursive:true});
const fila=[]; for(let i=+a;i<=+b;i++) fila.push(i);
let ativos=0,k=0,feitos=0;
function prox(){ while(ativos<4&&k<fila.length){ const n=fila[k++]; ativos++;
  execFile(CH,['--headless=new','--disable-gpu','--hide-scrollbars','--force-device-scale-factor=1','--virtual-time-budget=6000','--screenshot='+path.join(OUT,String(n).padStart(2,'0')+'.png'),'--window-size=1920,1080',URL+'?export=1#'+n],()=>{ ativos--; feitos++; process.stdout.write('\r'+feitos+'/'+fila.length); if(feitos===fila.length) console.log(' ok'); prox(); }); } }
prox();
