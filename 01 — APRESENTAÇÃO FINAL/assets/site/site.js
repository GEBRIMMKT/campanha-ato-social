/* Protótipo do site Ato Social — interações de demonstração (nada é enviado) */
(function(){
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* menu celular */
  var bg=$('#burger'), mn=$('#menu');
  bg.addEventListener('click',function(){ mn.classList.toggle('aberto'); bg.classList.toggle('x'); });
  $$('#menu a').forEach(function(a){ a.addEventListener('click',function(){ mn.classList.remove('aberto'); bg.classList.remove('x'); }); });

  /* menu ativo conforme a rolagem */
  var secs=$$('main section[id]');
  function ativo(){ var y=window.scrollY+140, id=''; secs.forEach(function(s){ if(s.offsetTop<=y) id=s.id; }); $$('#menu a').forEach(function(a){ a.classList.toggle('ativo', a.getAttribute('href')==='#'+id); }); }
  window.addEventListener('scroll',ativo,{passive:true});

  /* aparecer ao rolar */
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('vis'); $$('.barra span',e.target).forEach(function(b){ b.style.width=b.getAttribute('data-w'); }); io.unobserve(e.target); } }); },{threshold:.12});
  $$('.barra span').forEach(function(b){ b.setAttribute('data-w',b.style.width); b.style.width='0'; });
  if(/captura/.test(location.search)){ $$('.rv').forEach(function(el){ el.style.transition='none'; el.classList.add('vis'); }); document.documentElement.style.scrollBehavior='auto'; $$('.barra span').forEach(function(b){ b.style.transition='none'; b.style.width=b.getAttribute('data-w'); }); }
  else $$('.rv').forEach(function(el){ io.observe(el); });

  /* um dia em atos */
  var ATOS=[['01','Chegar','Todo dia começa com alguém que recebe, com calma e com colo.','IDP-01129'],['02','Brincar','Bola, carrinho, chão colorido: brincar é o primeiro jeito de aprender.','IDP-01154'],['03','Criar','Tinta azul, papel no chão e muita concentração.','IDP-01335'],['04','Almoçar','Prato servido na mesa colorida: o cuidado também se come.','IDP-01405'],['05','Colo','Entre um ato e outro, tem sempre um abraço por perto.','IDP-01278'],['06','Até amanhã','E amanhã, tudo de novo. Cada ato depende de quem apoia a creche.','IDP-01409']];
  var dl=$('#diaLinha');
  ATOS.forEach(function(a,i){ var b=document.createElement('button'); b.innerHTML='<i>'+a[0]+'</i>'+a[1]; b.addEventListener('click',function(){ mostra(i); }); dl.appendChild(b); });
  function mostra(i){ var a=ATOS[i], img=$('#diaImg'); $$('#diaLinha button').forEach(function(b,j){ b.classList.toggle('on',j===i); });
    img.classList.add('troca'); setTimeout(function(){ img.src='img/fotos/'+a[3]+'.jpg'; img.onload=function(){ img.classList.remove('troca'); }; },250);
    $('#diaTag').innerHTML='<i></i><b>Ato '+a[0]+'</b> · '+a[1].toLowerCase(); $('#diaTit').textContent=a[1]; $('#diaTxt').textContent=a[2]; }
  mostra(0);

  /* galeria + lightbox */
  var FOTOS=['IDP-01206','IDP-01396','IDP-01310','IDP-01173','IDP-01363','IDP-01292','IDP-01340','IDP-01186','IDP-01412','IDP-01230','IDP-01251','IDP-01407'];
  var g=$('#gal'), lb=$('#lb'), li=$('#lbImg'), at=0;
  FOTOS.forEach(function(f,i){ var b=document.createElement('button'); b.innerHTML='<img loading="lazy" src="img/fotos/'+f+'.jpg" alt="Rotina da creche">'; b.addEventListener('click',function(){ abreLb(i); }); g.appendChild(b); });
  function abreLb(i){ at=(i+FOTOS.length)%FOTOS.length; li.src='img/fotos/'+FOTOS[at]+'.jpg'; lb.hidden=false; }
  $('#lbE').addEventListener('click',function(){ abreLb(at-1); }); $('#lbD').addEventListener('click',function(){ abreLb(at+1); });
  $('[data-fechar-lb]').addEventListener('click',function(){ lb.hidden=true; });
  lb.addEventListener('click',function(e){ if(e.target===lb) lb.hidden=true; });

  /* modais */
  function abre(id){ var m=document.getElementById(id); if(!m) return; m.hidden=false; if(id==='doacao') passo(1); }
  $$('[data-abrir]').forEach(function(b){ b.addEventListener('click',function(e){ e.preventDefault(); abre(b.getAttribute('data-abrir')); }); });
  $$('.modal').forEach(function(m){ m.addEventListener('click',function(e){ if(e.target===m||e.target.hasAttribute('data-fechar')) m.hidden=true; }); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ $$('.modal').forEach(function(m){ m.hidden=true; }); lb.hidden=true; } if(!lb.hidden){ if(e.key==='ArrowLeft') abreLb(at-1); if(e.key==='ArrowRight') abreLb(at+1); } });

  /* fluxo de doação (simulação) */
  var freq='mensal', valor='R$ 50';
  function passo(n){ $$('#doacao .passo').forEach(function(p){ p.hidden = p.getAttribute('data-p')!=String(n); }); $$('#doacao .passos span').forEach(function(s,i){ s.classList.toggle('on', i<n); }); }
  $$('#doacao [data-ir]').forEach(function(b){ b.addEventListener('click',function(){ passo(+b.getAttribute('data-ir')); }); });
  function imp(){ $('#impacto').innerHTML = valor==='Outro' ? 'Você escolhe o valor. <b>Todo ato conta.</b>' : (freq==='mensal' ? 'Com <b>'+valor+' por mês</b>, você ajuda a manter os atos do dia, todos os meses.' : 'Com <b>'+valor+'</b>, você faz um ato hoje. Que tal repetir todo mês?'); }
  $$('.seg button').forEach(function(b){ b.addEventListener('click',function(){ $$('.seg button').forEach(function(x){x.classList.remove('on');}); b.classList.add('on'); freq=b.getAttribute('data-freq'); imp(); }); });
  $$('.valores button').forEach(function(b){ b.addEventListener('click',function(){ $$('.valores button').forEach(function(x){x.classList.remove('on');}); b.classList.add('on'); valor=b.textContent; imp(); }); });
  $('#copiar').addEventListener('click',function(){ var b=this; try{ navigator.clipboard.writeText('50980453000108'); }catch(e){} b.textContent='Chave copiada!'; setTimeout(function(){ b.textContent='Copiar chave'; },1800); });

  /* formulário de voluntariado (simulação: nada é enviado nem guardado) */
  $('#formVol').addEventListener('submit',function(e){ e.preventDefault(); var f=this, n=f.nome.value.trim(); if(!n){ f.nome.focus(); f.nome.style.borderColor='#EE6A3C'; return; }
    $('#volOk').hidden=false; f.reset(); f.nome.style.borderColor=''; });
})();
