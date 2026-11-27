/* ============================================================
   Motor da apresentação · navegação, abas, galerias e visualizadores
   ============================================================ */
(function(){
var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var P='assets/img/pecas/';
var Q=new URLSearchParams(location.search), EXPORT=Q.has('export');
if(EXPORT) document.body.classList.add('export');
var palco=$('#palco'), S=$$('.sl'), atual=0;

/* elementos gerados (carinhas, fios, brilhos) */
$$('[data-gen]').forEach(function(el){ try{ el.innerHTML=(new Function('return '+el.getAttribute('data-gen')))(); }catch(e){ console.warn(e); } });
$$('[data-gen-svg]').forEach(function(el){ try{ el.innerHTML=(new Function('return '+el.getAttribute('data-gen-svg')))(); }catch(e){ console.warn(e); } });

/* escala */
function escala(){ var k=Math.min(innerWidth/1920, innerHeight/1080); document.documentElement.style.setProperty('--zk',Math.max(.55,Math.min(1,k*1.3))); palco.style.transform='translate('+(-960*k)+'px,'+(-540*k)+'px) scale('+k+')'; }
addEventListener('resize',escala); escala();

/* navegação */
function vai(n,semHash){ n=Math.max(0,Math.min(S.length-1,n)); if(S[atual]){ S[atual].classList.remove('on'); $$('video',S[atual]).forEach(function(v){ v.pause(); }); }
  atual=n; S[n].classList.add('on'); $('#barra').style.width=((n+1)/S.length*100)+'%'; $('#num').textContent=(n+1)+' / '+S.length;
  if(!semHash) history.replaceState(null,'',location.pathname+location.search+'#'+(n+1)); $$('#menu a').forEach(function(a,i){ a.classList.toggle('at',i===n); }); }
function prox(){ vai(atual+1); } function ant(){ vai(atual-1); }
$('#bProx').onclick=prox; $('#bAnt').onclick=ant; $('#bMenu').onclick=function(){ $('#menu').classList.toggle('aberto'); }; $('#bTela').onclick=tela;
function tela(){ if(!document.fullscreenElement){ if(document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); } else document.exitFullscreen(); }
function aberto(id){ return $(id).classList.contains('aberto'); }
addEventListener('keydown',function(e){
  if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if(e.key==='Escape'){ fechaSV(); fechaDet(); $('#menu').classList.remove('aberto'); if(window.SIM) SIM.fechar(); return; }
  if(aberto('#sv')){ if(e.key==='ArrowRight') svVai(1); if(e.key==='ArrowLeft') svVai(-1); return; }
  if(aberto('#det')){ if(detNav&&(e.key==='ArrowRight'||e.key==='ArrowLeft')) detNav(e.key==='ArrowRight'?1:-1); return; }
  if(aberto('#menu')) return;
  var ig=$('#igsim'); if(ig&&S[atual].contains(ig)&&ig._igNav&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){ if(ig._igNav(e.key==='ArrowRight'?1:-1)) return; }
  if(['ArrowRight','PageDown',' ','Enter'].indexOf(e.key)>=0){ e.preventDefault(); prox(); }
  else if(['ArrowLeft','PageUp','Backspace'].indexOf(e.key)>=0){ e.preventDefault(); ant(); }
  else if(e.key==='Home') vai(0); else if(e.key==='End') vai(S.length-1);
  else if(e.key==='f'||e.key==='F') tela(); else if(e.key==='m'||e.key==='M') $('#menu').classList.toggle('aberto');
});
var ocioso; addEventListener('mousemove',function(){ $('#ui').classList.remove('ocioso'); clearTimeout(ocioso); ocioso=setTimeout(function(){ $('#ui').classList.add('ocioso'); },2600); });
$('#menu').innerHTML='<button class="fechar" aria-label="Fechar">×</button><div class="lst">'+S.map(function(s,i){ return '<a data-i="'+i+'"><span>'+('0'+(i+1)).slice(-2)+'</span>'+s.getAttribute('data-t')+'</a>'; }).join('')+'</div>';
$('#menu .fechar').onclick=function(){ $('#menu').classList.remove('aberto'); };
$$('#menu a').forEach(function(a){ a.onclick=function(){ vai(+a.getAttribute('data-i')); $('#menu').classList.remove('aberto'); }; });

/* abas */
$$('[data-abas]').forEach(function(g){ var bs=$$('.abas button',g), ps=$$('[data-painel]',g);
  function mostra(k){ bs.forEach(function(b,i){ b.classList.toggle('on',i===k); }); ps.forEach(function(p,i){ p.classList.toggle('on',i===k); }); }
  bs.forEach(function(b,i){ b.onclick=function(){ mostra(i); }; }); g._aba=mostra; });

/* antes × depois */
$$('.ba').forEach(function(ba){ var dep=$('.dep',ba), al=$('.alca',ba), arr=false;
  function pos(x){ var r=ba.getBoundingClientRect(), p=Math.max(2,Math.min(98,(x-r.left)/r.width*100)); dep.style.clipPath='inset(0 0 0 '+p+'%)'; al.style.left=p+'%'; }
  ba.addEventListener('pointerdown',function(e){ arr=true; ba.setPointerCapture(e.pointerId); pos(e.clientX); });
  ba.addEventListener('pointermove',function(e){ if(arr) pos(e.clientX); }); ba.addEventListener('pointerup',function(){ arr=false; }); });

/* miniaturas (slide 2) e grade “depois” do Instagram */
var mn=$('#mini-novo'); if(mn) mn.innerHTML=['post-01','car-02-p1','post-03','post-05','car-01-p1','post-07','post-02','car-04-p5'].map(function(id){ return '<div class="peca" style="border-radius:10px"><img src="'+P+id+'.jpg" alt=""></div>'; }).join('');
var bg=$('#baGrid'); if(bg) bg.innerHTML=IGSim.FEED.slice(0,10).map(function(f){ var id=f[0]==='car'?f[1]+'-p1':f[1]; return '<img src="'+P+id+'.jpg" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:4px">'; }).join('');

/* camada de detalhe */
var detNav=null;
function abreDet(html,larga){ var b=$('#detBox'); b.className='box'+(larga?' larga':''); b.innerHTML='<button class="fx" aria-label="Fechar">×</button>'+html; $('.fx',b).onclick=fechaDet; $('#det').classList.add('aberto'); }
function fechaDet(){ $('#det').classList.remove('aberto'); $$('#det video').forEach(function(v){ v.pause(); }); detNav=null; }
$('#det').addEventListener('click',function(e){ if(e.target.id==='det') fechaDet(); });
function painelTexto(o){ return '<div><span class="kick">'+(o.kick||'')+'</span><h3>'+o.nome+'</h3>'+(o.objetivo?'<h4>Objetivo</h4><p>'+o.objetivo+'</p>':'')+(o.titulo?'<h4>Título</h4><p><b>'+o.titulo+'</b></p>':'')+(o.roteiro?'<h4>Página a página</h4><ol>'+o.roteiro.map(function(r){return '<li>'+r+'</li>';}).join('')+'</ol>':'')+(o.cta?'<h4>Chamada para ação</h4><p>'+o.cta+'</p>':'')+(o.legenda?'<h4>Legenda</h4><p class="leg">'+o.legenda+'</p>':'')+'</div>'; }
function abrePost(i){ var p=POSTS[i]; abreDet('<div class="midia"><img src="'+P+p.id+'.jpg" alt=""><div class="setas"><button id="dA">‹</button><span class="mini">'+(i+1)+' de '+POSTS.length+'</span><button id="dP">›</button></div></div>'+painelTexto({kick:'Post · '+p.pilar,nome:p.nome,objetivo:p.objetivo,titulo:p.titulo,cta:p.cta,legenda:p.legenda}));
  $('#dA').disabled=i===0; $('#dP').disabled=i===POSTS.length-1; $('#dA').onclick=function(){ abrePost(i-1); }; $('#dP').onclick=function(){ abrePost(i+1); };
  detNav=function(d){ var k=i+d; if(k>=0&&k<POSTS.length) abrePost(k); }; }
function abreCar(i,pg){ var c=CARROSSEIS[i], n=c.paginas.length, k=pg||0;
  abreDet('<div class="midia"><div class="slider"><div class="trilho">'+c.paginas.map(function(_,j){ return '<img src="'+P+c.id+'-p'+(j+1)+'.jpg" alt="">'; }).join('')+'</div></div><div class="setas"><button id="dA">‹</button><div class="pts">'+c.paginas.map(function(){return '<i></i>';}).join('')+'</div><button id="dP">›</button></div></div>'+painelTexto({kick:'Carrossel · '+n+' páginas',nome:c.nome,objetivo:c.objetivo,roteiro:c.roteiro,cta:c.cta,legenda:c.legenda}));
  var tr=$('#det .trilho'), sl=$('#det .slider');
  function ir(j){ k=Math.max(0,Math.min(n-1,j)); tr.style.transform='translateX('+(-100*k)+'%)'; $$('#det .pts i').forEach(function(p,x){ p.classList.toggle('on',x===k); }); $('#dA').disabled=k===0; $('#dP').disabled=k===n-1; $$('#det ol li').forEach(function(li,x){ li.style.fontWeight=x===k?'800':'500'; li.style.color=x===k?'#EE6A3C':''; }); }
  $('#dA').onclick=function(){ ir(k-1); }; $('#dP').onclick=function(){ ir(k+1); };
  var x0=null; sl.onpointerdown=function(e){ x0=e.clientX; }; sl.onpointerup=function(e){ if(x0===null) return; var d=e.clientX-x0; x0=null; if(Math.abs(d)>25) ir(k+(d<0?1:-1)); };
  detNav=function(d){ ir(k+d); }; ir(k); }
function abreReel(i){ var r=REELS_IDEIAS[i];
  abreDet('<div class="midia v">'+(r.previa?'<video src="assets/video/previa-reels-manifesto.mp4" poster="'+P+r.id+'.jpg" controls playsinline></video><p class="mini" style="margin-top:8px">Prévia editada com a narração original da creche.</p>':'<img src="'+P+r.id+'.jpg" alt="">')+'</div><div><span class="kick">Reels · '+r.canal+' · '+r.duracao+'</span><h3>'+r.nome+'</h3><h4>Gancho</h4><p>'+r.gancho+'</p><h4>Roteiro</h4><ol>'+r.roteiro.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ol><h4>Texto na tela</h4><p>'+r.texto+'</p><h4>Edição</h4><p>'+r.edicao+'</p><h4>Direção de imagem</h4><p>'+r.direcao+'</p><h4>Cenas aproveitáveis do vídeo atual</h4><p>'+r.cenas+'</p><h4>Chamada para ação</h4><p>'+r.cta+'</p><h4>Legenda</h4><p>'+r.legenda+'</p></div>');
  detNav=function(d){ var k=i+d; if(k>=0&&k<REELS_IDEIAS.length) abreReel(k); }; }

/* galerias do feed */
var gp=$('#galPosts'); if(gp){ gp.innerHTML=POSTS.map(function(p,i){ return '<button data-i="'+i+'" style="width:290px;height:362px"><img src="'+P+p.id+'.jpg" alt=""><span class="rot">'+p.nome+'</span></button>'; }).join('')+'<div class="card m" style="width:290px;height:362px;display:flex;flex-direction:column;justify-content:center"><div class="kick">9 posts</div><p class="txt" style="margin-top:10px">Lançamento, rotina, equipe, doação recorrente, voluntariado, empresas, comunidade e compartilhamento.</p><p class="mini" style="margin-top:12px">Formato 1080 × 1350 · arquivos na pasta 04.</p></div>';
  $$('button',gp).forEach(function(b){ b.onclick=function(){ abrePost(+b.getAttribute('data-i')); }; }); }
var gc=$('#galCar'); if(gc){ gc.innerHTML=CARROSSEIS.map(function(c,i){ return '<div><div class="gal"><button data-i="'+i+'" style="width:100%;height:398px"><img src="'+P+c.id+'-p1.jpg" alt=""><span class="qt">1/'+c.paginas.length+'</span></button></div><div style="display:flex;gap:5px;margin-top:12px">'+c.paginas.map(function(_,j){ return '<img data-i="'+i+'" data-p="'+j+'" src="'+P+c.id+'-p'+(j+1)+'.jpg" alt="" style="width:40px;height:50px;object-fit:cover;border-radius:5px;cursor:pointer">'; }).join('')+'</div><div class="t4" style="margin-top:12px">'+c.nome+'</div><p class="mini">'+c.paginas.length+' páginas · '+c.pilar+'</p></div>'; }).join('');
  $$('button',gc).forEach(function(b){ b.onclick=function(){ abreCar(+b.getAttribute('data-i')); }; }); $$('img[data-p]',gc).forEach(function(m){ m.onclick=function(){ abreCar(+m.getAttribute('data-i'),+m.getAttribute('data-p')); }; }); }
var gr=$('#galReels'); if(gr){ gr.innerHTML=REELS_IDEIAS.map(function(r,i){ return '<div style="width:266px"><div class="gal"><button data-i="'+i+'" style="width:266px;height:473px"><img src="'+P+r.id+'.jpg" alt="">'+(r.previa?'<span class="qt">▶ prévia</span>':'')+'</button></div><div class="t4" style="margin-top:12px">'+r.nome+'</div><p class="mini">'+r.gancho+'</p></div>'; }).join('');
  $$('button',gr).forEach(function(b){ b.onclick=function(){ abreReel(+b.getAttribute('data-i')); }; }); }

/* visualizador de Stories */
var svIds=[],svK=0,svT0=0,svRaf=null,svPausa=false,DUR=5200;
function meta(id){ return STORIES.filter(function(x){return x.id===id;})[0]||DESTAQUES.filter(function(x){return x.id===id;})[0]||{}; }
function abreSV(ids,t){ svIds=ids; svPausa=false; $('#svPausa').textContent='❚❚ pausar'; $('#svTit').textContent=t||''; $('#sv').classList.add('aberto'); $('#svBars').innerHTML=ids.map(function(){return '<i><b></b></i>';}).join(''); svMostra(0); cancelAnimationFrame(svRaf); svRaf=requestAnimationFrame(svLoop); }
function svMostra(k){ if(k<0) k=0; if(k>=svIds.length){ fechaSV(); return; } svK=k; var id=svIds[k], m=meta(id); $('#svImg').src=P+id+'.jpg'; $$('#svBars b').forEach(function(b,i){ b.style.width=i<k?'100%':'0'; }); svT0=performance.now();
  $('#svNome').textContent=m.nome||id; $('#svObj').textContent=m.objetivo||'—'; $('#svTxt').textContent=m.texto||m.conteudo||'—'; $('#svDir').textContent=m.direcao||'—'; $('#svRec').textContent=m.recurso||'—'; $('#svCta').textContent=m.cta||'—'; $('#svPos').textContent=(k+1)+' de '+svIds.length; }
function svLoop(t){ if(!aberto('#sv')) return; if(!svPausa){ var p=(t-svT0)/DUR; if(p>=1) svMostra(svK+1); else { var b=$$('#svBars b')[svK]; if(b) b.style.width=(p*100)+'%'; } } svRaf=requestAnimationFrame(svLoop); }
function svVai(d){ svMostra(svK+d); } function fechaSV(){ $('#sv').classList.remove('aberto'); cancelAnimationFrame(svRaf); }
$('#svE').onclick=$('#svAnt').onclick=function(){ svVai(-1); }; $('#svD').onclick=$('#svProx').onclick=function(){ svVai(1); }; $('#svX').onclick=fechaSV;
$('#svPausa').onclick=function(){ svPausa=!svPausa; this.textContent=svPausa?'▶ continuar':'❚❚ pausar'; if(!svPausa){ var b=$$('#svBars b')[svK]; svT0=performance.now()-(parseFloat(b&&b.style.width)||0)/100*DUR; } };
$('#sv').addEventListener('click',function(e){ if(e.target.id==='sv') fechaSV(); });

$$('[data-stories]').forEach(function(g){ var ids=g.getAttribute('data-stories').split(',');
  g.innerHTML=ids.map(function(id,i){ return '<div style="width:166px"><div class="gal"><button data-k="'+i+'" style="width:166px;height:295px"><img src="'+P+id+'.jpg" alt=""></button></div><div class="t4" style="font-size:15px;margin-top:10px">'+(meta(id).nome||id)+'</div></div>'; }).join('');
  $$('button',g).forEach(function(b){ b.onclick=function(){ var k=+b.getAttribute('data-k'); abreSV(ids.slice(k).concat(ids.slice(0,k)),'Stories'); }; }); });
var gs=$('#galSeq'); if(gs){ [['Sequência A','Um ato por dia','Pergunta → os atos → a escala → doe todo mês.'],['Sequência B','Necessidade da semana','Gancho → contexto real → como ajudar → retorno.'],['Sequência C','Voluntário por um dia','Convite → o que faz → como funciona → inscrição.']].forEach(function(s){
    var ids=STORIES.filter(function(x){ return x.grupo.indexOf(s[0])===0; }).map(function(x){ return x.id; });
    var d=document.createElement('div'); d.style.cssText='display:grid;grid-template-columns:330px repeat(4,108px);gap:14px;align-items:center';
    d.innerHTML='<div><div class="kick">'+s[0]+'</div><div class="t3" style="margin-top:4px">'+s[1]+'</div><p class="mini">'+s[2]+'</p><button class="chip" style="margin-top:10px;background:var(--laranja);color:var(--creme)">▶ assistir</button></div>'+ids.map(function(id){ return '<img src="'+P+id+'.jpg" alt="" style="width:108px;border-radius:10px;box-shadow:0 8px 18px rgba(35,33,79,.16)">'; }).join('');
    $('button',d).onclick=function(){ abreSV(ids,s[0]+' · '+s[1]); }; gs.appendChild(d); }); }
var gd=$('#galDest'); if(gd){ gd.innerHTML=DESTAQUES.map(function(d){ return '<button data-d="'+d.id+'" style="text-align:center"><span style="display:block;width:128px;height:128px;margin:0 auto;border-radius:50%;padding:5px;border:3px solid rgba(45,42,110,.2)"><img src="'+P+d.id+'.jpg" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover"></span><b class="t4" style="display:block;margin-top:10px">'+d.nome+'</b><span class="mini" style="display:block;margin-top:2px">'+d.conteudo+'</span></button>'; }).join('');
  $$('button',gd).forEach(function(b){ b.onclick=function(){ abreSV(IGSim.HL[b.getAttribute('data-d')]||[],'Destaque · '+$('b',b).textContent); }; }); }

/* pilares */
var pl=$('#pilares'); if(pl) pl.innerHTML=[['Um dia em atos','rotina e bastidores',35,'#A8CBB4'],['Seu ato','doação, voluntariado, empresas',20,'#EE6A3C'],['Atos do mês','transparência e necessidades',20,'#F6C445'],['Quem faz o ato','equipe e parceiros',15,'#F2A88B'],['Infância em foco','brincar, aprender, datas',10,'#2D2A6E']].map(function(p){ return '<div><div style="display:flex;justify-content:space-between"><span class="t4" style="font-size:18px">'+p[0]+' <span class="mini">· '+p[1]+'</span></span><span class="round" style="font-size:20px;color:var(--anil)">'+p[2]+'%</span></div><div style="height:10px;border-radius:5px;background:rgba(45,42,110,.1);margin-top:5px;overflow:hidden"><span style="display:block;height:100%;width:'+(p[2]/35*100)+'%;background:'+p[3]+'"></span></div></div>'; }).join('');

/* calendário */
function calHTML(){ var K=CALENDARIO, h=['seg','ter','qua','qui','sex','sáb','dom'].map(function(d){ return '<div class="ds">'+d+'</div>'; }).join(''); for(var i=0;i<K.inicioSemana-1;i++) h+='<div class="dia vz"></div>';
  for(var d=1;d<=K.dias;d++){ h+='<div class="dia"><span class="n">'+d+'</span>'+(K.eventos[d]||[]).map(function(e){ return '<span class="ev '+e[0]+'">'+e[1]+'</span>'; }).join('')+'</div>'; } return h; }
function abreCal(){ abreDet('<div><span class="kick">Calendário editorial de exemplo</span><h3>Dezembro de 2026</h3><div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 14px"><span class="tag" style="background:var(--laranja);color:#fff">Reels</span><span class="tag an">TikTok</span><span class="tag" style="background:var(--pessego)">Carrossel</span><span class="tag" style="background:var(--sol)">Post</span><span class="tag sa">Stories</span><span class="tag cr" style="border:1.5px dashed var(--terracota)">Ação e mídia</span><span class="mini" style="align-self:center">Stories acontecem todos os dias.</span></div><div class="cal">'+calHTML()+'</div></div>',true); }
if($('#bCal')) $('#bCal').onclick=abreCal;

/* Instagram simulado */
var igs=$('#igsim'); if(igs) window.SIM=IGSim.mount(igs,{base:P,logo:'assets/img/marca/logo-original-simbolo.png',video:{'reels-01':'assets/video/previa-reels-manifesto.mp4'}});

/* iframes do site (carregados só fora da exportação) */
$$('iframe[data-src]').forEach(function(f){ if(!EXPORT) f.src=f.getAttribute('data-src'); });

/* início */
var h0=parseInt((location.hash||'#1').slice(1),10)||1; vai(h0-1,true);
if(EXPORT){ var ab=+(Q.get('aba')||0); var g=$('[data-abas]',S[atual]); if(g&&g._aba) g._aba(ab); if(Q.has('cal')) abreCal(); if(Q.get('det')==='car') abreCar(+(Q.get('i')||0)); }
})();
