/* ============================================================
   POSTS ESTÁTICOS · 1080 × 1350
   Edite títulos e legendas aqui; o layout está no campo html.
   ============================================================ */
function rodape(cor, opts){ opts=opts||{}; return '<div class="ft" style="color:'+cor+';'+(opts.st||'')+'">'+(opts.semLogo?'<span></span>':lgbox(opts.h||54, opts.lgst||''))+'<span class="handle">@atosocialdaestrutural</span></div>'; }
var W=1080, H=1350;
var POSTS = [
{ id:'post-01', nome:'Lançamento da campanha', pilar:'Seu ato',
  objetivo:'Apresentar a campanha e o conceito “Ato a ato” e convidar para a primeira ação.',
  titulo:'Ato a ato, uma infância inteira.', cta:'Qual vai ser o seu ato? Link na bio.',
  legenda:'Uma infância não acontece de uma vez. Ela vem aos poucos: no colo de quem recebe, no prato servido na mesa colorida, na tinta azul que escapa do papel, no abraço da hora de ir embora.\n\nAqui na creche da Ato Social, em Santa Luzia, na Estrutural, 90 crianças crescem assim, um pequeno cuidado depois do outro. E cada um desses cuidados existe porque alguém escolheu agir.\n\nHoje começa a campanha Ato a ato. Nos próximos meses, você vai conhecer os atos do nosso dia e descobrir como fazer parte deles.\n\nQual vai ser o seu ato? 🧡 Link na bio.\n\n#AtoAAto #AtoSocial #Estrutural #PrimeiraInfância #Brasília',
  html: function(){ return ''
   + foto(1219,'height:960px;object-position:50% 28%')
   + svg(W,H,'<path d="M0,930 C240,860 520,990 780,915 C900,880 1000,885 1080,905 L1080,1350 L0,1350 Z" fill="'+C.creme+'"/>'+fio('M-40,935 C240,865 520,995 780,920 C900,885 1000,890 1120,910',30))
   + box('left:64px;top:64px', tagt('Nova campanha'))
   + box('left:72px;top:985px;width:950px','<div class="h1" style="font-size:98px">Ato a ato, uma infância <span class="hl">inteira.</span></div>')
   + rodape(C.anil);
  }},
{ id:'post-02', nome:'90 crianças', pilar:'Um dia em atos',
  objetivo:'Conhecimento: mostrar quem a creche atende, com dados reais e sem expor o rosto das crianças.',
  titulo:'90 crianças. Um dia inteiro. Muitos atos.', cta:'Acompanhe a série Um dia em atos.',
  legenda:'São 90 crianças, de 6 meses a 4 anos, que passam o dia com a gente em período integral. Cada carinha deste post representa uma delas, porque cuidar também é proteger a imagem de quem a gente ama.\n\nPor trás desse número tem chegada, brincadeira, almoço, descoberta e colo. Tem um dia inteiro, todos os dias.\n\nQuer ver como é? Acompanhe a série Um dia em atos aqui no perfil. 🧡\n\n#AtoAAto #UmDiaEmAtos #AtoSocial',
  html: function(){ return ''
   + box('left:72px;top:78px;width:940px','<div class="h2" style="font-size:88px"><span style="color:'+C.laranja+'">90 crianças.</span><br>Um dia inteiro.<br><span class="hl">Muitos</span> atos.</div>')
   + box('left:72px;top:418px;width:900px','<div class="ps" style="color:'+C.tinta+'">Cada carinha representa uma criança de 6 meses a 4 anos, em período integral.</div>')
   + box('left:72px;top:540px', caras(90,74,8,11,3))
   + svg(W,H, linha('M940,500 C1010,470 1050,420 1030,360', C.laranja, 6)+ponto(1030,352,10,C.laranja))
   + rodape(C.anil,{st:'bottom:44px'});
  }},
{ id:'post-03', nome:'O almoço de hoje', pilar:'Um dia em atos',
  objetivo:'Rotina e alimentação: mostrar o cuidado diário e onde a doação chega.',
  titulo:'O almoço de hoje é cuidado na mesa.', cta:'Doe para o almoço de amanhã.',
  legenda:'Ato 03 do nosso dia: o almoço. 🍽️\n\nMesa colorida, prato servido, mãozinhas ocupadas. É um dos atos mais importantes do dia e um dos que mais dependem de você.\n\nQuando você doa, é aqui que a sua ajuda chega: na mesa, todos os dias.\n\nQuer garantir o almoço de amanhã? O link está na bio.\n\n#OAlmoçoDeHoje #AtoAAto #AtoSocial',
  html: function(){ return '<div class="abs" style="inset:0;background:'+C.salvia+'"></div>'
   + box('left:72px;top:72px', tag('03','almoço'))
   + box('left:72px;top:170px;width:940px','<div class="h1" style="font-size:96px">O almoço de hoje é <span class="hl">cuidado</span> na mesa.</div>')
   + fotoBox(1405,'left:72px;top:520px;width:936px;height:640px','round-lg shadow','object-position:50% 60%')
   + svg(W,H,fio('M-40,1190 C200,1120 420,1240 640,1170 C820,1110 960,1150 1120,1120',28))
   + box('right:96px;top:470px;transform:rotate(4deg)','<div class="note hand" style="font-size:34px;color:'+C.terracota+';padding:22px 30px">série<br>“O almoço de hoje”</div>')
   + rodape(C.anil,{st:'bottom:46px'});
  }},
{ id:'post-04', nome:'Quem faz o ato', pilar:'Quem faz o ato',
  objetivo:'Humanizar a equipe e gerar confiança (evolução da série “As tias”).',
  titulo:'Por trás de cada ato, tem alguém que cuida.', cta:'Conte nos comentários quem cuidou de você.',
  legenda:'Elas recebem, acolhem, ensinam e dão colo. A série Quem faz o ato vai apresentar as pessoas que transformam a rotina da creche em cuidado.\n\nConta pra gente nos comentários: quem cuidou de você quando você era pequeno? 🧡\n\n#QuemFazOAto #AtoAAto #AtoSocial',
  html: function(){ return foto(1142,'object-position:50% 30%','pb')
   + box('inset:0;background:linear-gradient(180deg,rgba(45,42,110,0) 35%,rgba(45,42,110,.78) 62%,'+C.anil+' 86%)')
   + box('left:64px;top:64px', lgbox(54))
   + box('left:72px;top:812px','<div class="hand" style="font-size:40px;color:'+C.sol+';transform:rotate(-3deg)">série Quem faz o ato</div>')
   + box('left:72px;top:880px;width:950px','<div class="h1" style="font-size:94px;color:'+C.creme+'">Por trás de cada ato, tem <span class="hl">alguém</span> que cuida.</div>')
   + rodape(C.creme,{semLogo:true,st:'bottom:50px'});
  }},
{ id:'post-05', nome:'Doação recorrente', pilar:'Seu ato',
  objetivo:'Converter seguidores em doadores recorrentes (meta da campanha: 60).',
  titulo:'Doar todo mês é garantir o ato de amanhã.', cta:'Doe todo mês: link na bio.',
  legenda:'O cuidado aqui não para: acontece todos os dias. Por isso, a ajuda que mais faz diferença é a que também não para.\n\nCom uma doação mensal, de qualquer valor, você ajuda a creche a planejar o mês com tranquilidade e recebe, todo mês, o relatório Atos do mês, mostrando para onde foi cada real.\n\nNossa meta é reunir 60 doadores recorrentes. Você pode ser um deles. 🧡\n\nLink na bio → Doe todo mês.\n\n#AtoAAto #DoaçãoRecorrente #AtoSocial',
  html: function(){ return '<div class="abs" style="inset:0;background:'+C.laranja+'"></div>'
   + fotoBox(1409,'right:-150px;top:-120px;width:760px;height:760px','circ','object-position:50% 30%')
   + svg(W,H,'<circle cx="710" cy="260" r="398" fill="none" stroke="'+C.sol+'" stroke-width="14" stroke-dasharray="4 30" stroke-linecap="round"/>')
   + box('left:72px;top:690px;width:960px','<div class="h1" style="font-size:96px;color:'+C.creme+'">Doar todo mês é garantir o ato de <span class="hl">amanhã.</span></div>')
   + box('left:72px;top:1040px','<span class="pill cr">Seja doador recorrente <span class="ar">→</span></span>')
   + box('left:72px;top:1145px;width:940px','<div class="ps" style="color:'+C.creme+'">Meta da campanha: <b>60 doadores recorrentes.</b></div>')
   + rodape(C.creme,{st:'bottom:46px'});
  }},
{ id:'post-06', nome:'Voluntariado', pilar:'Seu ato',
  objetivo:'Captar voluntários com um convite concreto e possível.',
  titulo:'Seu tempo também é um ato.', cta:'Inscreva-se: link na bio.',
  legenda:'Nem toda ajuda cabe no PIX. Às vezes ela cabe numa manhã, numa tarde ou num talento: contar histórias, organizar doações, fotografar, fazer pequenos reparos.\n\nSe você mora em Brasília e quer viver a rotina da creche de perto, preencha o formulário de voluntariado no link da bio. A equipe entra em contato para combinar o melhor jeito de você participar.\n\n#VoluntariadoDF #AtoAAto #AtoSocial',
  html: function(){ return '<div class="abs" style="inset:0;background:'+C.sol+'"></div>'
   + box('left:72px;top:92px;width:940px','<div class="h1" style="font-size:104px">Seu tempo também é um <span class="hl cr">ato.</span></div>')
   + fotoBox(1254,'right:72px;top:420px;width:560px;height:700px','arch shadow','object-position:45% 50%')
   + box('left:72px;top:470px;display:flex;flex-direction:column;gap:18px;align-items:flex-start','<span class="pill cr">uma manhã</span><span class="pill cr">uma tarde</span><span class="pill cr">um talento</span>')
   + box('left:72px;top:830px;width:330px','<div class="ps" style="font-size:31px">Inscreva-se e viva a rotina da creche de perto.</div>')
   + svg(W,H, linha('M110,1060 C180,1000 260,1110 340,1050 S420,990 440,1010',C.anil,7)+ponto(444,1012,11,C.laranja))
   + rodape(C.anil,{st:'bottom:46px'});
  }},
{ id:'post-07', nome:'Assine um ato (empresas)', pilar:'Seu ato',
  objetivo:'Abrir conversa com empresas (meta da campanha: 2 parcerias corporativas).',
  titulo:'Sua empresa pode assinar um ato.', cta:'Peça o material de parceria pelo WhatsApp.',
  legenda:'Empresas também podem fazer parte do dia das nossas crianças. Com o programa Assine um ato, sua empresa apoia um momento concreto da rotina, como o almoço, o brincar ou o aprender, e acompanha o impacto com transparência.\n\nTem uma empresa em Brasília e quer conversar? Chama a gente no WhatsApp do link da bio e enviamos o material de parceria. 🤝\n\n#AssineUmAto #ResponsabilidadeSocial #AtoSocial',
  html: function(){
   function tk(n,l,id,rot,x,y,cor){ return box('left:'+x+'px;top:'+y+'px;width:300px;transform:rotate('+rot+'deg)','<div style="background:'+C.creme+';border-radius:28px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.35)"><div style="height:250px;position:relative;overflow:hidden">'+foto(id)+'</div><div style="border-top:5px dashed '+C.salvia+';padding:24px 26px 28px"><div class="k" style="font-size:20px;color:'+cor+'">Ato '+n+'</div><div class="h4" style="font-size:44px;margin-top:6px">'+l+'</div></div></div>'); }
   return '<div class="abs" style="inset:0;background:'+C.anil+'"></div>'
   + box('left:72px;top:96px;width:950px','<div class="h1" style="font-size:100px;color:'+C.creme+'">Sua empresa pode <span class="hl">assinar</span> um ato.</div>')
   + tk('02','brincar',1154,-6,60,560,C.laranja) + tk('03','almoço',1396,3,390,520,C.terracota) + tk('04','criar',1331,-2,720,580,C.laranja)
   + box('left:72px;top:1060px;width:940px','<div class="ps" style="color:'+C.creme+'">Programa <b>Assine um ato</b>: apoie um momento da rotina e acompanhe o impacto.</div>')
   + rodape(C.creme,{st:'bottom:46px'});
  }},
{ id:'post-08', nome:'Comunidade', pilar:'Atos do mês',
  objetivo:'Mostrar a realidade (sem ajuda do governo) de forma digna e mobilizadora.',
  titulo:'Sem ajuda do governo. Com a ajuda de muita gente.', cta:'Faça parte da comunidade que mantém a creche.',
  legenda:'“Nós não temos ajuda do governo, sobrevivemos apenas com a ajuda da comunidade.”\n\nÉ assim desde 2023, quando a creche começou. Cada dia que acontece aqui é resultado de gente que escolheu agir: quem doa, quem empresta o tempo, quem indica, quem compartilha.\n\nA comunidade é grande e sempre cabe mais um. 🧡\n\n#AtoAAto #Estrutural #SantaLuzia #AtoSocial',
  html: function(){ return foto(1366,'height:820px;object-position:50% 40%')
   + svg(W,H,'<path d="M0,770 C300,700 620,820 1080,740 L1080,1350 L0,1350 Z" fill="'+C.manteiga+'"/>'+fio('M-40,772 C300,702 620,822 1120,738',26))
   + box('left:64px;top:64px', lgbox(54))
   + box('left:72px;top:840px;width:940px','<div class="h2" style="font-size:72px">Sem ajuda do governo. Com a ajuda de <span class="hl">muita</span> gente.</div>')
   + box('left:72px;top:1060px;width:900px','<div style="display:flex;gap:18px"><div class="it" style="font-size:120px;line-height:.8;color:'+C.laranja+'">“</div><div class="it" style="font-size:36px;line-height:1.25;color:'+C.tinta+'">Nós não temos ajuda do governo, sobrevivemos apenas com a ajuda da comunidade.<div class="k" style="font-size:20px;margin-top:14px;font-style:normal;color:'+C.terracota+'">Ato Social</div></div></div>')
   + rodape(C.anil,{semLogo:true,st:'bottom:40px'});
  }},
{ id:'post-09', nome:'Compartilhar também é um ato', pilar:'Seu ato',
  objetivo:'Ampliar o alcance com o ato mais simples: enviar para alguém.',
  titulo:'Compartilhar também é um ato.', cta:'Envie para alguém que sempre pergunta como ajudar.',
  legenda:'Nem todo mundo pode doar agora, e tudo bem. Compartilhar este post já leva a creche até alguém que talvez possa.\n\nManda para aquela amiga que sempre pergunta como ajudar. 💌\n\n#AtoAAto #AtoSocial',
  html: function(){ return '<div class="abs" style="inset:0;background:'+C.pessego+'"></div>'
   + box('left:72px;top:96px;width:940px','<div class="h1 round" style="font-size:112px;line-height:.98">Compar&shy;tilhar também é um <span class="hl it" style="font-family:var(--f-serif)">ato.</span></div>')
   + svg(W,H, linha('M170,930 C260,800 420,1010 540,880 S800,760 900,860',C.anil,8)+ponto(170,930,14,C.anil)+ponto(540,880,14,C.anil)+ponto(900,860,14,C.anil))
   + fotoBox(1206,'left:80px;top:800px;width:190px;height:190px','circ','object-position:50% 25%','')
   + fotoBox(1226,'left:445px;top:745px;width:190px;height:190px','circ','object-position:50% 25%')
   + fotoBox(1173,'left:805px;top:735px;width:190px;height:190px','circ','object-position:50% 30%')
   + box('left:72px;top:1050px;width:860px','<div class="p" style="font-size:36px">Envie para alguém que sempre pergunta <b>como ajudar.</b></div>')
   + rodape(C.anil,{st:'bottom:46px'});
  }}
];
