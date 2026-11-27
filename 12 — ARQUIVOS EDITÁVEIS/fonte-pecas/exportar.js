/* Exporta todas as peças em PNG (tamanho real) usando o Google Chrome instalado.
   Uso:  node exportar.js            (exporta tudo)
         node exportar.js post-03    (exporta só as peças cujo id começa com "post-03")
   Requer: Google Chrome em /Applications. */
const fs=require('fs'), path=require('path'), vm=require('vm'), {execFile}=require('child_process');
const AQUI=__dirname, ENTREGA=path.resolve(AQUI,'..','..');
const CH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ctx={console}; vm.createContext(ctx);
['pecas-base.js','pecas-posts.js','pecas-carrosseis.js','pecas-stories.js'].forEach(f=>vm.runInContext(fs.readFileSync(path.join(AQUI,f),'utf8')+'\n;this.POSTS=typeof POSTS!=="undefined"?POSTS:this.POSTS;this.CARROSSEIS=typeof CARROSSEIS!=="undefined"?CARROSSEIS:this.CARROSSEIS;this.STORIES=typeof STORIES!=="undefined"?STORIES:this.STORIES;this.DESTAQUES=typeof DESTAQUES!=="undefined"?DESTAQUES:this.DESTAQUES;this.REELS=typeof REELS!=="undefined"?REELS:this.REELS;',ctx));
const limpa=s=>s.replace(/[\/:]/g,'-').replace(/\s+/g,' ').trim();
const L=[];
ctx.POSTS.forEach(p=>L.push({id:p.id,w:1080,h:1350,out:path.join('04 — POSTS ESTÁTICOS',`${p.id} — ${limpa(p.nome)}.png`)}));
ctx.CARROSSEIS.forEach(c=>c.paginas.forEach((_,i)=>L.push({id:`${c.id}-p${i+1}`,w:1080,h:1350,out:path.join('05 — CARROSSÉIS',`${c.id} — ${limpa(c.nome)}`,`página ${String(i+1).padStart(2,'0')}.png`)})));
ctx.STORIES.forEach(s=>{ let sub = s.grupo.startsWith('Sequência') ? path.join('Sequências',limpa(s.grupo.replace(' · ',' — '))) : s.grupo; L.push({id:s.id,w:1080,h:1920,out:path.join('06 — STORIES',sub,`${s.id} — ${limpa(s.nome)}.png`)}); });
ctx.DESTAQUES.forEach(d=>L.push({id:d.id,w:1080,h:1920,out:path.join('07 — DESTAQUES','Capas (1080x1920)',`${d.id} — ${limpa(d.nome)}.png`)}));
ctx.REELS.forEach(r=>L.push({id:r.id,w:1080,h:1920,out:path.join('08 — REELS E VÍDEOS','Capas de Reels',`${r.id} — ${limpa(r.nome)}.png`)}));
fs.writeFileSync(path.join(AQUI,'lista-exportacao.json'),JSON.stringify(L,null,1));
const filtro=process.argv[2]; const fila=L.filter(x=>!filtro||x.id.startsWith(filtro));
const url=id=>'file://'+encodeURI(path.join(AQUI,'pecas.html')).replace(/#/g,'%23')+'#'+id;
let ativos=0, i=0, feitos=0;
function prox(){ while(ativos<4 && i<fila.length){ const p=fila[i++]; const dest=path.join(ENTREGA,p.out); fs.mkdirSync(path.dirname(dest),{recursive:true}); ativos++;
  execFile(CH,['--headless=new','--disable-gpu','--hide-scrollbars','--force-device-scale-factor=1','--virtual-time-budget=5000',`--screenshot=${dest}`,`--window-size=${p.w},${p.h}`,url(p.id)],()=>{ ativos--; feitos++; process.stdout.write(`\r${feitos}/${fila.length} ${p.id}        `); if(feitos===fila.length) console.log('\nconcluído'); prox(); }); } }
prox();
