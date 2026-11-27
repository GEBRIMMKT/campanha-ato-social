/* ============================================================
   Simulação interativa do Instagram reformulado · Ato Social
   Usa os dados das peças (POSTS, CARROSSEIS, STORIES, DESTAQUES, REELS)
   e as imagens exportadas (pasta indicada em opts.base).
   Interface ilustrativa: sem números de seguidores ou curtidas.
   ============================================================ */
var IGSim = (function(){
  var I = {
    grid:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg>',
    reels:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 8h18M8 3l3 5M14 3l3 5"/><path d="M10 11.5v5l4.5-2.5z" fill="currentColor"/></svg>',
    tag:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="10" r="3"/><path d="M6.5 19c1.2-3 3-4 5.5-4s4.3 1 5.5 4"/></svg>',
    heart:'<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 20s-7.5-4.6-9.2-9.1C1.6 7.6 3.8 4.5 7 4.5c2 0 3.5 1.2 5 3 1.5-1.8 3-3 5-3 3.2 0 5.4 3.1 4.2 6.4C19.5 15.4 12 20 12 20z"/></svg>',
    com:'<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M20.5 11.5a8.5 8.5 0 1 1-3.1-6.6A8.4 8.4 0 0 1 20.5 11.5zM20.5 20.5l-2.4-3.1"/></svg>',
    send:'<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21.5 3.5L10 14M21.5 3.5l-7 17-4.5-6.5-6.5-4.5z"/></svg>',
    save:'<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M5.5 3.5h13v17L12 15l-6.5 5.5z"/></svg>',
    car:'<svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M7 3h11a3 3 0 0 1 3 3v11h-2V6a1 1 0 0 0-1-1H7z"/><rect x="3" y="7" width="14" height="14" rx="2.5"/></svg>',
    rl:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 8h18"/><path d="M10 11.5v5l4.5-2.5z" fill="#fff"/></svg>',
    play:'<svg width="34" height="34" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg>',
    home:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.9"><path d="M3 10.5L12 3l9 7.5V21h-6v-6H9v6H3z"/></svg>',
    busca:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.9"><circle cx="10.5" cy="10.5" r="7"/><path d="M16 16l5 5"/></svg>',
    mais:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/></svg>',
    menu:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.9"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    volta:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg>'
  };
  var FEED=[['post','post-01'],['car','car-02'],['reel','reels-01'],['post','post-02'],['reel','reels-02'],['car','car-01'],['post','post-05'],['post','post-04'],['post','post-03'],['car','car-04'],['post','post-06'],['reel','reels-04'],['car','car-03'],['reel','reels-03'],['post','post-07'],['post','post-08'],['car','car-05'],['post','post-09']];
  var FIXADOS=3; /* as 3 primeiras publicações ficam fixadas no topo do perfil */
  I.pin='<svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M14.5 2.5l7 7-2.2.6-3.6 3.6.4 4.6-1.6 1.6-4.4-4.4-5.6 5.6-1.1-1.1 5.6-5.6-4.4-4.4 1.6-1.6 4.6.4 3.6-3.6z"/></svg>';
  var HOJE=['story-01','story-03','story-05','story-16','story-19'];
  var HL={'dest-01':['seq-a1','seq-a2','seq-a3','seq-a4','story-17'],'dest-02':['story-09','seq-b3','story-07'],'dest-03':['story-01','story-02','story-03','story-05'],'dest-04':['seq-c1','seq-c2','seq-c3','seq-c4'],'dest-05':['story-12'],'dest-06':['story-13','story-08','seq-b4'],'dest-07':['story-15'],'dest-08':['story-14','story-11']};
  var REELS_TXT={'reels-01':'Ninguém faz uma infância de uma vez. Este é o manifesto Ato a ato. 🧡 Qual vai ser o seu ato? Link na bio.','reels-02':'Chegar, brincar, criar, almoçar, colo. Um dia na creche em 30 segundos. Ajude a manter cada ato: link na bio.','reels-03':'Elas recebem, acolhem, ensinam e dão colo. Conheça quem faz o ato. 🧡','reels-04':'Ato 03: o almoço. É aqui que a sua doação chega, todos os dias. 🍽️','reels-05':'A primeira pintura a gente nunca esquece. Série Primeiras vezes. 💙','reels-06':'Vocês perguntaram, a gente respondeu! Mande a sua dúvida nos comentários. 💬'};
  function byId(arr,id){ for(var i=0;i<arr.length;i++) if(arr[i].id===id) return arr[i]; }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }

  function mount(root, o){
    o=o||{}; var B=o.base||'img/pecas/', LG=o.logo||'img/logo-original-simbolo.png', VID=o.video||{};
    function src(id){ return B+id+'.jpg'; }
    var mini='<span class="mini"><img src="'+LG+'" alt=""></span>';
    var h=''
    +'<div class="phone"><div class="ig">'
    +'<div class="ig-status"><span>9:41</span><span>●●● ▮</span></div>'
    +'<div class="ig-top">atosocialdaestrutural <span style="font-size:13px">⌄</span><span class="sp"></span><span class="ic">'+I.mais+'</span><span class="ic">'+I.menu+'</span></div>'
    +'<div class="ig-scroll">'
    + '<div class="ig-head"><button class="ig-av" data-hoje title="Ver Stories"><span><img src="'+LG+'" alt="Ato Social"></span></button>'
    + '<div class="ig-stats"><div><b>'+FEED.length+'</b><small>posts</small></div><div><b>—</b><small>seguidores</small></div><div><b>—</b><small>seguindo</small></div></div></div>'
    + '<div class="ig-bio"><div class="nm">Ato Social · Creche na Estrutural</div><div class="cat">Organização sem fins lucrativos</div>'
    + 'Creche filantrópica em Santa Luzia, Estrutural (DF) 🧡<br>90 crianças de 6 meses a 4 anos, em período integral<br>Sem ajuda do governo: tudo acontece ato a ato, com a comunidade<br>👇 Qual vai ser o seu ato?'
    + '<div><a>🔗 atosocial.com.br/seuato</a></div><div class="end">Rua SL-44, Qd 54, Lt 01 · Santa Luzia, Estrutural</div></div>'
    + '<span class="ig-sim">SIMULAÇÃO DE PROPOSTA · números ocultos</span>'
    + '<div class="ig-btns"><button class="az">Seguir</button><button>Mensagem</button><button>Contato</button></div>'
    + '<div class="ig-hl">'+(window.DESTAQUES||[]).map(function(d){ return '<button data-hl="'+d.id+'"><i><img src="'+src(d.id)+'" alt=""></i>'+d.nome+'</button>'; }).join('')+'</div>'
    + '<div class="ig-tabs"><button class="on" data-tab="grid">'+I.grid+'</button><button data-tab="reels">'+I.reels+'</button><button data-tab="tag">'+I.tag+'</button></div>'
    + '<div class="ig-conteudo"></div>'
    +'</div>'
    +'<div class="ig-nav"><span>'+I.home+'</span><span>'+I.busca+'</span><span>'+I.mais+'</span><span>'+I.reels.replace('currentColor','#111').replace('currentColor','#111')+'</span><span class="me"><img src="'+LG+'" alt=""></span></div>'
    +'<div class="ig-layer" hidden></div><div class="ig-story" hidden></div><div class="ig-reel" hidden></div>'
    +'</div></div>';
    root.innerHTML=h;
    var ig=root.querySelector('.ig'), cont=ig.querySelector('.ig-conteudo'), layer=ig.querySelector('.ig-layer'), story=ig.querySelector('.ig-story'), reel=ig.querySelector('.ig-reel');

    function grid(){ cont.innerHTML='<div class="ig-grid">'+FEED.map(function(f,i){ var id=f[1], cover=f[0]==='car'?id+'-p1':id;
      return '<button data-i="'+i+'"><img loading="lazy" src="'+src(cover)+'" alt="">'+(i<FIXADOS?'<span class="badge" title="Publicação fixada">'+I.pin+'</span>':f[0]==='car'?'<span class="badge">'+I.car+'</span>':f[0]==='reel'?'<span class="badge">'+I.rl+'</span>':'')+'</button>'; }).join('')+'</div>';
      cont.querySelectorAll('[data-i]').forEach(function(b){ b.onclick=function(){ var f=FEED[+b.getAttribute('data-i')]; if(f[0]==='reel') abreReel(f[1]); else abrePost(f[0],f[1]); }; }); }
    function reelsTab(){ var R=window.REELS||[]; cont.innerHTML='<div class="ig-grid reels">'+R.map(function(r){ return '<button data-r="'+r.id+'"><img loading="lazy" src="'+src(r.id)+'" alt=""><span class="views">'+I.play.replace('34','14').replace('34','14')+' prévia</span></button>'; }).join('')+'</div>';
      cont.querySelectorAll('[data-r]').forEach(function(b){ b.onclick=function(){ abreReel(b.getAttribute('data-r')); }; }); }
    function tagTab(){ cont.innerHTML='<div class="ig-vazio">'+I.tag+'<b>Fotos marcadas</b>Quando parceiros e voluntários marcarem a Ato Social, as publicações aparecem aqui.</div>'; }
    ig.querySelectorAll('[data-tab]').forEach(function(b){ b.onclick=function(){ ig.querySelectorAll('[data-tab]').forEach(function(x){x.classList.remove('on');}); b.classList.add('on'); var t=b.getAttribute('data-tab'); if(t==='grid') grid(); else if(t==='reels') reelsTab(); else tagTab(); }; });
    grid();

    /* post / carrossel */
    function abrePost(tipo,id){
      var meta=tipo==='car'?byId(window.CARROSSEIS||[],id):byId(window.POSTS||[],id); if(!meta) return;
      var imgs=tipo==='car'?meta.paginas.map(function(_,i){ return src(id+'-p'+(i+1)); }):[src(id)], n=imgs.length, at=0;
      layer.innerHTML='<div class="ig-lt"><button data-x>'+I.volta+'</button><div>Publicações<small>atosocialdaestrutural</small></div></div><div class="ig-pscroll">'
        +'<div class="ig-ph">'+mini+'<span>atosocialdaestrutural'+(FEED.slice(0,FIXADOS).some(function(f){return f[1]===id;})?'<small style="display:block;font-weight:400;color:#737373;font-size:12px">📌 Fixado</small>':'')+'</span><span class="sp"></span>•••</div>'
        +'<div class="ig-media"><div class="ig-track">'+imgs.map(function(s){return '<img src="'+s+'" alt="">';}).join('')+'</div>'+(n>1?'<span class="ig-cnt">1/'+n+'</span><button class="ig-arr e" hidden>‹</button><button class="ig-arr d">›</button>':'')+'</div>'
        +'<div class="ig-acts" style="position:relative">'+I.heart+I.com+I.send+'<span class="sp"></span>'+I.save+(n>1?'<div class="ig-dots">'+imgs.map(function(_,i){return '<i'+(i?'':' class="on"')+'></i>';}).join('')+'</div>':'')+'</div>'
        +'<div class="ig-cap fechada"><b>atosocialdaestrutural</b> '+esc(meta.legenda)+'</div><button class="ig-mais">mais</button>'
        +'<div class="ig-data">Simulação · data de publicação a definir</div></div>';
      layer.hidden=false; layer.querySelector('.ig-pscroll').scrollTop=0;
      var tr=layer.querySelector('.ig-track'), media=layer.querySelector('.ig-media');
      function vai(k){ at=Math.max(0,Math.min(n-1,k)); tr.style.transform='translateX('+(-100*at)+'%)'; var c=layer.querySelector('.ig-cnt'); if(c) c.textContent=(at+1)+'/'+n; layer.querySelectorAll('.ig-dots i').forEach(function(d,i){ d.classList.toggle('on',i===at); }); var e=layer.querySelector('.ig-arr.e'), d=layer.querySelector('.ig-arr.d'); if(e){ e.hidden=at===0; d.hidden=at===n-1; } }
      if(n>1){ layer.querySelector('.ig-arr.e').onclick=function(){ vai(at-1); }; layer.querySelector('.ig-arr.d').onclick=function(){ vai(at+1); };
        var x0=null; media.addEventListener('pointerdown',function(e){ x0=e.clientX; }); media.addEventListener('pointerup',function(e){ if(x0===null) return; var dx=e.clientX-x0; x0=null; if(Math.abs(dx)>30) vai(at+(dx<0?1:-1)); }); }
      layer.querySelector('.ig-mais').onclick=function(){ layer.querySelector('.ig-cap').classList.remove('fechada'); this.remove(); };
      layer.querySelector('[data-x]').onclick=function(){ layer.hidden=true; };
      root._igNav=function(dir){ if(!layer.hidden && n>1){ var k=at+dir; if(k<0||k>n-1) return false; vai(k); return true; } return false; };
    }

    /* stories */
    var timer=null, raf=null;
    function abreStories(ids, rotulo){
      var k=0, t0=0, dur=5000, pausado=false, dec=0;
      story.innerHTML='<img class="st" alt=""><div class="ig-bars">'+ids.map(function(){return '<i><b></b></i>';}).join('')+'</div>'
        +'<div class="ig-sh">'+mini+'<span>atosocialdaestrutural <small>· '+rotulo+'</small></span><span class="sp"></span><button data-x aria-label="Fechar">×</button></div>'
        +'<button class="ig-tap e" aria-label="Anterior"></button><button class="ig-tap d" aria-label="Próximo"></button>'
        +'<div class="ig-sf"><span>Enviar mensagem</span>'+I.heart.replace('#111','#fff').replace('currentColor','#fff')+I.send.replace('currentColor','#fff')+'</div>';
      story.hidden=false;
      var img=story.querySelector('img.st'), bars=story.querySelectorAll('.ig-bars b');
      function mostra(j){ if(j<0) j=0; if(j>=ids.length){ fecha(); return; } k=j; img.src=src(ids[k]); bars.forEach(function(b,i){ b.style.width=i<k?'100%':'0'; }); t0=performance.now(); dec=0; }
      function loop(t){ if(story.hidden) return; if(!pausado){ var p=(t-t0)/dur; if(p>=1){ mostra(k+1); } else if(bars[k]) bars[k].style.width=(p*100)+'%'; } raf=requestAnimationFrame(loop); }
      function fecha(){ story.hidden=true; cancelAnimationFrame(raf); root._igNav=null; }
      story.querySelector('.ig-tap.e').onclick=function(){ mostra(k-1); };
      story.querySelector('.ig-tap.d').onclick=function(){ mostra(k+1); };
      story.querySelector('[data-x]').onclick=fecha;
      story.onpointerdown=function(){ pausado=true; dec=performance.now(); }; story.onpointerup=function(){ pausado=false; t0+=performance.now()-dec; };
      mostra(0); raf=requestAnimationFrame(loop);
      root._igNav=function(dir){ mostra(k+dir); return true; };
    }
    ig.querySelector('[data-hoje]').onclick=function(){ abreStories(HOJE,'hoje'); this.classList.add('visto'); };
    ig.querySelectorAll('[data-hl]').forEach(function(b){ b.onclick=function(){ var id=b.getAttribute('data-hl'); abreStories(HL[id]||[], 'Destaque: '+b.textContent); }; });

    /* reels */
    function abreReel(id){
      var v=VID[id];
      reel.innerHTML=(v?'<video src="'+v+'" poster="'+src(id)+'" playsinline loop></video>':'<img src="'+src(id)+'" alt="">')
        +'<div class="grad"></div><div class="rt"><button data-x>‹</button>Reels</div>'
        +(v?'<button class="ig-play" data-play>'+I.play+'</button>':'<div class="ig-play" style="width:auto;height:auto;border-radius:16px;padding:10px 14px;font-size:12px;font-weight:600;text-align:center">capa e roteiro<br>na seção de Reels</div>')
        +'<div class="rs">'+I.heart.replace('currentColor','#fff')+I.com.replace('currentColor','#fff')+I.send.replace('currentColor','#fff')+'</div>'
        +'<div class="rc"><b>atosocialdaestrutural</b><br>'+esc(REELS_TXT[id]||'')+'</div>';
      reel.hidden=false;
      reel.querySelector('[data-x]').onclick=function(){ var vv=reel.querySelector('video'); if(vv) vv.pause(); reel.hidden=true; };
      var pb=reel.querySelector('[data-play]'); if(pb){ var vv=reel.querySelector('video'); pb.onclick=function(){ vv.play(); pb.hidden=true; }; vv.onclick=function(){ if(vv.paused){ vv.play(); pb.hidden=true; } else { vv.pause(); pb.hidden=false; } }; }
    }

    return { stories:function(){ abreStories(HOJE,'hoje'); }, destaque:function(id){ abreStories(HL[id]||[], 'Destaque'); }, post:abrePost, reel:abreReel,
      fechar:function(){ layer.hidden=true; story.hidden=true; reel.hidden=true; root._igNav=null; },
      viewerStories:function(ids,rot){ abreStories(ids,rot||''); } };
  }
  return { mount:mount, HL:HL, FEED:FEED };
})();
