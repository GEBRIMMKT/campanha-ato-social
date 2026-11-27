/* ============================================================
   STORIES · 1080 × 1920  (área segura: 250 a 1640 px de altura)
   + CAPAS DE DESTAQUES + CAPAS DE REELS
   Os stickers (enquete, quiz, caixa, link, contagem) são simulações
   visuais: na publicação real, use os stickers nativos do Instagram.
   ============================================================ */
var SH=1920;
function stMarca(cor){ return box('left:64px;top:250px', lgbox(44)); }
function grad(dir,a,b){ return box('inset:0;background:linear-gradient('+dir+','+a+','+b+')'); }
function poll(q,a,b,st){ return box(st,'<div class="stk poll"><div class="q">'+q+'</div><span class="op">'+a+'</span><span class="op">'+b+'</span></div>'); }
function quiz(q,ops,st){ return box(st,'<div class="stk poll quiz" style="width:680px"><div class="q" style="background:'+C.anil+';color:#fff;margin:-34px -34px 26px;padding:30px;border-radius:34px 34px 0 0">'+q+'</div>'+ops.map(function(o,i){return '<span class="op"><b>'+'ABC'[i]+'</b>'+o+'</span>';}).join('')+'</div>'); }
function qbox(q,cor,st,txtc){ return box(st,'<div class="stk qbox"><div class="top" style="background:'+cor+';color:'+(txtc||'#fff')+'">'+q+'</div><div class="in">Digite algo...</div></div>'); }
function eslider(q,em,st){ return box(st,'<div class="stk slider"><div class="q">'+q+'</div><div class="tr"><span>'+em+'</span></div></div>'); }
function contagem(t,st){ return box(st,'<div class="stk count"><div class="t">'+t+'</div><div class="d"><div>[d]<small>dias</small></div><div>[h]<small>horas</small></div><div>[m]<small>min</small></div></div><div class="r">🔔 Lembrar</div></div>'); }
function stTxt(st,html){ return box(st,html); }
function miniPeca(fn,w,h,s,st){ return box(st,'<div style="width:'+w*s+'px;height:'+h*s+'px;overflow:hidden;border-radius:26px;box-shadow:0 24px 60px rgba(0,0,0,.25)"><div class="pc" style="width:'+w+'px;height:'+h+'px;transform:scale('+s+');transform-origin:0 0">'+fn()+'</div></div>'); }
function papel(c){ return 'background-color:'+(c||C.manteiga)+';background-image:linear-gradient(rgba(45,42,110,.07) 2px,transparent 2px),linear-gradient(90deg,rgba(45,42,110,.07) 2px,transparent 2px);background-size:54px 54px'; }
function lista(items){ return items.map(function(t){ return '<div style="display:flex;gap:22px;align-items:center;margin:18px 0"><span style="width:44px;height:44px;border-radius:12px;border:5px solid '+C.anil+';flex:none"></span><span>'+t+'</span></div>'; }).join(''); }

var STORIES = [
/* ---------------- individuais ---------------- */
{ id:'story-01', grupo:'Individuais', nome:'Bom dia na creche', objetivo:'Criar um ritual diário de presença e lembrar que o cuidado acontece todos os dias.',
  texto:'Bom dia, Santa Luzia! · Ato 01: chegar', direcao:'Foto real do início do dia, luz natural, criança em destaque; texto grande no alto.', recurso:'Barra de emoji: “Como começou o seu dia?”', cta:'Responder com a barra de emoji.',
  html:function(){ return foto(1409,'object-position:50% 30%')+grad('180deg','rgba(45,42,110,.75) 0%','rgba(45,42,110,0) 45%')+stMarca()
   + stTxt('left:72px;top:360px;width:940px','<div class="h1" style="font-size:118px;color:'+C.creme+'">Bom dia, <span class="hl">Santa Luzia!</span></div>')
   + stTxt('left:72px;top:720px', tag('01','chegar'))
   + eslider('Como começou o seu dia?','☀️','left:230px;top:1330px'); } },
{ id:'story-02', grupo:'Individuais', nome:'Bastidores da rotina', objetivo:'Mostrar a preparação por trás dos atos e medir o interesse do público por bastidores.',
  texto:'Bastidores: mesa posta para o almoço', direcao:'Plano aberto da mesa pronta; nota manuscrita como “anotação da equipe”.', recurso:'Enquete: “Quer ver mais bastidores?”', cta:'Votar na enquete.',
  html:function(){ return foto(1407,'object-position:40% 50%')+grad('180deg','rgba(0,0,0,0) 55%','rgba(0,0,0,.35)')+stMarca()
   + stTxt('left:72px;top:380px;transform:rotate(-3deg)','<div class="note"><div class="hand" style="font-size:50px;color:'+C.terracota+'">bastidores</div><div class="h3" style="font-size:58px;margin-top:6px">mesa posta para<br>o almoço</div></div>')
   + poll('Quer ver mais bastidores?','Quero! 👀','Mostra o cardápio 🍽️','left:220px;top:1180px'); } },
{ id:'story-03', grupo:'Individuais', nome:'Atividade do dia', objetivo:'Registrar as atividades pedagógicas e gerar interação leve.',
  texto:'Hoje teve tinta azul por todo lado 💙', direcao:'Detalhe das mãos e da tinta, sem foco no rosto; texto em caixa anil.', recurso:'Barra de emoji: “Quanto você ama arte de criança?”', cta:'Interagir com a barra.',
  html:function(){ return foto(1335,'object-position:50% 50%')+stMarca()
   + stTxt('left:72px;top:420px;width:820px','<div style="background:'+C.anil+';padding:40px 46px;border-radius:40px"><div class="k" style="color:'+C.sol+'">Ato 03 · criar</div><div class="h2" style="font-size:80px;color:'+C.creme+';margin-top:16px">Hoje teve tinta azul por todo lado 💙</div></div>')
   + eslider('Quanto você ama arte de criança?','💙','left:230px;top:1300px'); } },
{ id:'story-04', grupo:'Individuais', nome:'Primeiras vezes', objetivo:'Mostrar momentos de aprendizado e despertar memória afetiva no público.',
  texto:'Primeiras vezes · A primeira pintura a gente nunca esquece.', direcao:'Foto P&B em arco sobre creme; título em fonte arredondada.', recurso:'Caixa de perguntas: “Qual é a sua lembrança mais antiga da escola?”', cta:'Responder na caixa de perguntas.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.creme+'"></div>'+stMarca()
   + fotoBox(1313,'left:150px;top:360px;width:780px;height:760px','arch shadow','object-position:50% 40%','pb')
   + stTxt('left:72px;top:1150px;width:940px;text-align:center','<div class="round" style="font-size:110px;color:'+C.laranja+'">Primeiras vezes</div><div class="h4" style="font-size:50px;margin-top:14px">A primeira pintura a gente nunca esquece.</div>')
   + qbox('Qual é a sua lembrança mais antiga da escola?',C.laranja,'left:220px;top:1400px'); } },
{ id:'story-05', grupo:'Individuais', nome:'O almoço de hoje', objetivo:'Mostrar a alimentação diária e ligar o almoço à doação.',
  texto:'O almoço de hoje · Cardápio: [prato do dia]', direcao:'Foto da mesa com os pratos; ficha de cardápio em cartão creme.', recurso:'Link: “Doe para o almoço de amanhã”.', cta:'Tocar no link.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.salvia+'"></div>'+stMarca()
   + fotoBox(1396,'left:72px;top:340px;width:936px;height:760px','round-lg shadow','object-position:45% 55%')
   + stTxt('left:72px;top:1140px', tag('03','almoço'))
   + stTxt('left:72px;top:1230px;width:940px','<div class="h1" style="font-size:96px">O almoço de <span class="hl">hoje</span></div>')
   + stTxt('right:80px;top:1020px;transform:rotate(4deg)','<div class="note"><div class="hand" style="font-size:36px;color:'+C.terracota+'">cardápio</div><div class="h4" style="font-size:40px" ><span class="ph-txt">[prato do dia]</span></div></div>')
   + linkStk('Doe para o almoço de amanhã','left:120px;top:1480px'); } },
{ id:'story-06', grupo:'Individuais', nome:'Quem faz o ato (equipe)', objetivo:'Apresentar a equipe e aproximar o público das pessoas que cuidam.',
  texto:'Quem faz o ato · Tia [nome] · [função e tempo de casa]', direcao:'Retrato P&B da profissional com criança; nome em destaque.', recurso:'Caixa de perguntas: “Mande um recado para a tia”.', cta:'Mandar um recado.',
  html:function(){ return foto(1145,'object-position:45% 30%','pb')+grad('180deg','rgba(45,42,110,0) 40%','rgba(45,42,110,.92) 75%')+stMarca()
   + stTxt('left:72px;top:1010px','<div class="hand" style="font-size:52px;color:'+C.sol+'">quem faz o ato</div>')
   + stTxt('left:72px;top:1090px;width:940px','<div class="h1" style="font-size:110px;color:'+C.creme+'">Tia <span class="hl">[nome]</span></div><div class="ps" style="color:'+C.creme+';margin-top:16px">[função] · [tempo] cuidando por aqui</div>')
   + qbox('Mande um recado para a tia 🧡',C.sol,'left:220px;top:1400px',C.anil); } },
{ id:'story-07', grupo:'Individuais', nome:'Lista de atos da semana', objetivo:'Divulgar necessidades reais da semana de forma organizada.',
  texto:'Lista de atos da semana: [item 1] [item 2] [item 3] [item 4]', direcao:'Papel quadriculado, checklist manuscrito; itens preenchidos pela equipe.', recurso:'Link: “Como doar”.', cta:'Tocar em “Como doar”.',
  html:function(){ return '<div class="abs" style="inset:0;'+papel()+'"></div>'+stMarca()
   + stTxt('left:72px;top:380px;width:940px','<div class="h1" style="font-size:104px">Lista de atos da <span class="hl">semana</span></div>')
   + stTxt('left:72px;top:720px;width:936px;transform:rotate(-1.5deg)','<div class="note" style="padding:50px 56px"><div class="h4" style="font-size:52px;line-height:1.3">'+lista(['<span class="ph-txt">[item 1]</span>','<span class="ph-txt">[item 2]</span>','<span class="ph-txt">[item 3]</span>','<span class="ph-txt">[item 4]</span>'])+'</div><div class="ps" style="margin-top:24px;color:'+C.tinta+'">Entrega combinada pelo WhatsApp.</div></div>')
   + linkStk('Como doar','left:330px;top:1450px'); } },
{ id:'story-08', grupo:'Individuais', nome:'Meta de arrecadação', objetivo:'Mostrar o andamento de uma campanha de arrecadação com transparência.',
  texto:'Campanha: [nome da ação] · Já temos [valor] de [meta]', direcao:'Fundo amarelo, barra de progresso grande, carinhas.', recurso:'Link: “Quero ajudar”.', cta:'Tocar no link.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.sol+'"></div>'+stMarca()
   + stTxt('left:72px;top:380px;width:940px','<div class="k">Campanha</div><div class="h1" style="font-size:100px;margin-top:16px"><span class="ph-txt" style="color:'+C.anil+'">[nome da ação]</span></div>')
   + stTxt('left:72px;top:720px;width:936px','<div class="card" style="padding:50px"><div style="display:flex;justify-content:space-between" class="h4"><span>Já temos</span><span>Meta</span></div><div style="display:flex;justify-content:space-between;margin-top:10px" class="h2"><span class="ph-txt">[valor]</span><span class="ph-txt">[valor]</span></div><div class="bar" style="margin-top:30px;height:48px"><span style="width:58%"></span></div><div class="ps" style="margin-top:20px;color:'+C.tinta+'">Atualizado em <span class="ph-txt">[data]</span></div></div>')
   + stTxt('left:150px;top:1180px', caras(5,140,20,5,51))
   + linkStk('Quero ajudar','left:330px;top:1460px'); } },
{ id:'story-09', grupo:'Individuais', nome:'Doação recorrente', objetivo:'Incentivar a doação mensal (meta: 60 doadores recorrentes).',
  texto:'Doar todo mês = o ato de amanhã garantido.', direcao:'Fundo laranja, foto em círculo com anel pontilhado; frase-conceito.', recurso:'Link: “Doe todo mês”.', cta:'Tocar no link.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.laranja+'"></div>'+stMarca()
   + fotoBox(1226,'left:240px;top:340px;width:600px;height:600px','circ','object-position:50% 25%')
   + svg(1080,SH,'<circle cx="540" cy="640" r="345" fill="none" stroke="'+C.sol+'" stroke-width="14" stroke-dasharray="4 30" stroke-linecap="round"/>')
   + stTxt('left:72px;top:1040px;width:940px;text-align:center','<div class="h1" style="font-size:96px;color:'+C.creme+'">Doar todo mês = o ato de amanhã <span class="hl">garantido.</span></div>')
   + linkStk('Doe todo mês','left:345px;top:1470px'); } },
{ id:'story-10', grupo:'Individuais', nome:'Convite ao voluntariado', objetivo:'Convidar voluntários com uma chamada direta.',
  texto:'Seu tempo também é um ato.', direcao:'Foto da equipe com crianças; cartão creme com a frase.', recurso:'Link: “Quero ser voluntário”.', cta:'Tocar no link.',
  html:function(){ return foto(1254,'object-position:45% 50%')+stMarca()
   + stTxt('left:72px;top:1000px;width:936px','<div class="card" style="padding:50px 54px"><div class="h1" style="font-size:96px">Seu tempo também é um <span class="hl">ato.</span></div></div>')
   + linkStk('Quero ser voluntário','left:230px;top:1460px'); } },
{ id:'story-11', grupo:'Individuais', nome:'Agradecimento ao doador', objetivo:'Reconhecer publicamente quem ajudou (com autorização) e reforçar o vínculo.',
  texto:'Obrigado, @[doador]! Seu ato virou [almoço / tinta / colo] por aqui.', direcao:'Fundo creme, menção em destaque, foto sorridente em círculo.', recurso:'Menção (@) ao doador.', cta:'Doador repostar o Story.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.creme+'"></div>'+stMarca()
   + fotoBox(1230,'left:300px;top:360px;width:480px;height:480px','circ shadow','object-position:50% 25%')
   + stTxt('left:72px;top:900px;width:936px;text-align:center','<div class="round" style="font-size:150px;color:'+C.laranja+'">Obrigado,</div>')
   + stTxt('left:0;right:0;top:1090px;text-align:center','<span class="mention">@[doador]</span>')
   + stTxt('left:110px;top:1230px;width:860px;text-align:center','<div class="h3" style="font-size:58px">Seu ato virou <span class="hl">[almoço · tinta · colo]</span> por aqui. 🧡</div>'); } },
{ id:'story-12', grupo:'Individuais', nome:'Empresa parceira', objetivo:'Dar visibilidade às empresas do programa Assine um ato.',
  texto:'Esta empresa assinou um ato · [logo da empresa] · Ato 03 · almoço de [mês]', direcao:'Fundo anil, espaço reservado para a logo da empresa parceira.', recurso:'Marcação da empresa (@).', cta:'Conhecer a empresa / Assine um ato.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.anil+'"></div>'+stMarca()
   + stTxt('left:72px;top:400px;width:940px','<div class="h1" style="font-size:100px;color:'+C.creme+'">Esta empresa <span class="hl">assinou</span> um ato</div>')
   + '<div class="slot" style="left:190px;top:780px;width:700px;height:400px;background:'+C.creme+';border-color:'+C.salvia+'">[logo da empresa parceira]</div>'
   + stTxt('left:0;right:0;top:1250px;text-align:center', tag('03','almoço de [mês]','so'))
   + stTxt('left:72px;top:1380px;width:940px;text-align:center','<div class="ps" style="color:'+C.creme+'">Sua empresa também pode assinar um ato. Fale com a gente.</div>'); } },
{ id:'story-13', grupo:'Individuais', nome:'Transparência (Atos do mês)', objetivo:'Divulgar o relatório mensal e levar ao carrossel de transparência.',
  texto:'Saiu o relatório Atos do mês!', direcao:'Papel quadriculado; miniatura do carrossel do relatório.', recurso:'Link: “Ver relatório”.', cta:'Abrir o relatório.',
  html:function(){ return '<div class="abs" style="inset:0;'+papel(C.salvia)+'"></div>'+stMarca()
   + stTxt('left:72px;top:360px;width:940px','<div class="h1" style="font-size:96px">Saiu o <span class="hl cr">Atos do mês!</span></div>')
   + miniPeca(CARROSSEIS[2].paginas[0],1080,1350,.62,'left:205px;top:640px;transform:rotate(-3deg)')
   + linkStk('Ver relatório','left:340px;top:1520px'); } },
{ id:'story-14', grupo:'Individuais', nome:'Natal (data comemorativa)', objetivo:'Organizar a campanha de Natal com cuidado à imagem das crianças.',
  texto:'O ato mais esperado do ano · Adote uma cartinha de Natal', direcao:'Fundo anil com estrelas desenhadas; aviso de proteção de identidade.', recurso:'Link: “Adotar uma cartinha”.', cta:'Tocar no link.',
  html:function(){ var st=''; for(var i=0;i<14;i++){ st+=box('left:'+Math.round(rnd(i+3)*1000)+'px;top:'+Math.round(260+rnd(i+9)*1300)+'px;opacity:.9', ico('natal',[C.sol,C.pessego,C.salvia][i%3],60+Math.round(rnd(i)*50),7)); }
   return '<div class="abs" style="inset:0;background:'+C.anil+'"></div>'+st+stMarca()
   + stTxt('left:72px;top:420px;width:940px','<div class="hand" style="font-size:56px;color:'+C.sol+'">Natal na creche</div><div class="h1" style="font-size:104px;color:'+C.creme+';margin-top:10px">O ato mais esperado do <span class="hl">ano</span></div>')
   + stTxt('left:72px;top:900px;width:936px','<div class="card" style="padding:46px 50px"><div class="h3" style="font-size:60px">Adote uma cartinha de Natal</div><div class="ps" style="margin-top:20px;color:'+C.tinta+'">As cartinhas mostram só o primeiro nome da criança, sem foto, para proteger a identidade de cada uma.</div></div>')
   + linkStk('Adotar uma cartinha','left:240px;top:1460px'); } },
{ id:'story-15', grupo:'Individuais', nome:'Evento: Ato aberto', objetivo:'Divulgar o Dia de Portas Abertas e gerar lembretes.',
  texto:'Ato aberto · Dia de Portas Abertas · [data]', direcao:'Fundo sálvia, título grande, fio colorido.', recurso:'Contagem regressiva nativa.', cta:'Ativar o lembrete.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.salvia+'"></div>'+stMarca()
   + svg(1080,SH,fio(onda(880,70,1080),40))
   + stTxt('left:72px;top:400px;width:940px','<div class="round" style="font-size:160px;line-height:.95">Ato<br>aberto</div>')
   + stTxt('left:72px;top:960px;width:940px','<div class="h3" style="font-size:60px">Dia de Portas Abertas: venha conhecer a creche de perto.</div><div class="ps" style="margin-top:14px">Santa Luzia · Estrutural (DF)</div>')
   + contagem('Ato aberto · <span class="ph-txt">[data]</span>','left:230px;top:1290px'); } },
{ id:'story-16', grupo:'Individuais', nome:'Enquete', objetivo:'Ouvir o público e decidir o próximo conteúdo com ele.',
  texto:'Qual ato você quer ver amanhã?', direcao:'Foto de brincadeira em tela cheia; enquete no terço inferior.', recurso:'Enquete com 2 opções.', cta:'Votar.',
  html:function(){ return foto(1186,'object-position:50% 40%')+grad('180deg','rgba(45,42,110,.8) 0%','rgba(45,42,110,0) 42%')+stMarca()
   + stTxt('left:72px;top:380px;width:940px','<div class="h1" style="font-size:92px;color:'+C.creme+';text-shadow:0 4px 30px rgba(0,0,0,.35)">Qual ato você quer ver <span class="hl">amanhã?</span></div>')
   + poll('Escolha o próximo Story 👇','Brincadeira 🚲','Almoço 🍽️','left:220px;top:1180px'); } },
{ id:'story-17', grupo:'Individuais', nome:'Quiz', objetivo:'Ensinar um dado real sobre a creche de forma divertida.',
  texto:'Quiz: quantas crianças a creche atende? (resposta: 90)', direcao:'Fundo amarelo com carinhas; sticker de quiz.', recurso:'Quiz nativo (resposta correta: 90).', cta:'Responder ao quiz.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.sol+'"></div>'+stMarca()
   + stTxt('left:72px;top:380px;width:940px','<div class="round" style="font-size:160px">Quiz!</div><div class="h3" style="font-size:56px;margin-top:10px">Teste o quanto você conhece a creche.</div>')
   + quiz('Quantas crianças a creche atende?',['30 crianças','60 crianças','90 crianças'],'left:200px;top:860px')
   + stTxt('left:120px;top:1420px', caras(6,120,24,6,61)); } },
{ id:'story-18', grupo:'Individuais', nome:'Caixa de perguntas', objetivo:'Abrir espaço para dúvidas e gerar pauta para os próximos Stories.',
  texto:'Pergunte o que quiser sobre a creche', direcao:'Fundo pêssego, caixa grande no centro.', recurso:'Caixa de perguntas.', cta:'Enviar uma pergunta.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.pessego+'"></div>'+stMarca()
   + stTxt('left:72px;top:400px;width:940px','<div class="h1" style="font-size:104px">Pergunte o que quiser sobre a <span class="hl cr">creche</span></div>')
   + qbox('Sua pergunta para a Ato Social 💬',C.anil,'left:220px;top:900px')
   + stTxt('left:72px;top:1260px;width:940px;text-align:center','<div class="ps">As respostas saem nos próximos Stories.</div>')
   + svg(1080,SH, linha('M200,1420 C320,1360 420,1500 540,1430 S760,1360 880,1430',C.anil,7)+ponto(880,1430,12,C.laranja)); } },
{ id:'story-19', grupo:'Individuais', nome:'Repost do feed', objetivo:'Levar o público dos Stories para o post novo do feed.',
  texto:'Post novo no perfil! Toque para ver.', direcao:'Miniatura do post sobre fundo sálvia, seta desenhada.', recurso:'Compartilhamento do post no Story.', cta:'Tocar na miniatura.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.manteiga+'"></div>'+stMarca()
   + stTxt('left:72px;top:360px;width:940px','<div class="h1" style="font-size:96px">Post novo no <span class="hl">perfil!</span></div>')
   + miniPeca(POSTS[0].html,1080,1350,.66,'left:184px;top:640px;transform:rotate(2deg)')
   + stTxt('left:330px;top:1600px','<div class="hand" style="font-size:44px;color:'+C.terracota+'">toque para ver ↑</div>'); } },
{ id:'story-20', grupo:'Individuais', nome:'Contagem para o lançamento', objetivo:'Criar expectativa para o lançamento da campanha.',
  texto:'Algo novo vem aí... · Lançamento Ato a ato · [data]', direcao:'Fundo anil, fio colorido, poucas palavras.', recurso:'Contagem regressiva nativa.', cta:'Ativar o lembrete.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.anil+'"></div>'+stMarca()
   + svg(1080,SH,fio('M-60,1080 C200,880 420,1260 620,1010 S920,820 1140,980',44))
   + stTxt('left:72px;top:420px;width:940px','<div class="h1" style="font-size:110px;color:'+C.creme+'">Algo novo vem <span class="hl">aí...</span></div>')
   + contagem('Lançamento · Ato a ato','left:230px;top:1260px'); } },

/* ---------------- sequência A: um ato por dia (recorrência) ---------------- */
{ id:'seq-a1', grupo:'Sequência A · Um ato por dia', nome:'A1 · Pergunta', objetivo:'Abrir a sequência com uma pergunta.', texto:'Sabe quantos atos cabem no dia de uma criança?', direcao:'Foto sorridente em tela cheia.', recurso:'—', cta:'Avançar.',
  html:function(){ return foto(1219,'object-position:50% 30%')+grad('180deg','rgba(45,42,110,0) 45%','rgba(45,42,110,.9) 80%')+stMarca()
   + stTxt('left:72px;top:1120px;width:940px','<div class="h1" style="font-size:100px;color:'+C.creme+'">Sabe quantos atos cabem no dia de uma <span class="hl">criança?</span></div>')
   + stTxt('right:72px;top:1560px','<div class="hand" style="font-size:42px;color:'+C.sol+'">toca para ver →</div>'); } },
{ id:'seq-a2', grupo:'Sequência A · Um ato por dia', nome:'A2 · Os atos', objetivo:'Mostrar a rotina como uma linha de atos.', texto:'Chegar. Brincar. Criar. Almoçar. Colo.', direcao:'Fio monolinha com fotos em círculo nos pontos.', recurso:'—', cta:'Avançar.',
  html:function(){ var pts=[[230,520,1129,'Chegar'],[770,760,1154,'Brincar'],[260,1000,1331,'Criar'],[780,1240,1405,'Almoçar'],[300,1480,1278,'Colo']], s='';
   pts.forEach(function(p){ s+=fotoBox(p[2],'left:'+(p[0]-120)+'px;top:'+(p[1]-120)+'px;width:240px;height:240px','circ shadow','object-position:50% 40%')+stTxt((p[0]<540?'left:'+(p[0]+150):'right:'+(1080-p[0]+150))+'px;top:'+(p[1]-50)+'px','<div class="round" style="font-size:80px">'+p[3]+'</div>'); });
   return '<div class="abs" style="inset:0;background:'+C.creme+'"></div>'+stMarca()+svg(1080,SH,fio('M230,380 C230,460 230,480 230,520 C230,640 770,620 770,760 C770,900 260,860 260,1000 C260,1140 780,1100 780,1240 C780,1380 300,1340 300,1480 L300,1640',30))+s; } },
{ id:'seq-a3', grupo:'Sequência A · Um ato por dia', nome:'A3 · Escala', objetivo:'Dar dimensão ao cuidado diário.', texto:'São 90 crianças, todos os dias, em período integral.', direcao:'Fundo amarelo com grade de carinhas.', recurso:'—', cta:'Avançar.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.sol+'"></div>'+stMarca()
   + stTxt('left:72px;top:380px;width:940px','<div class="h1" style="font-size:100px"><span style="color:'+C.laranja+'">90 crianças,</span> todos os dias, em período <span class="hl cr">integral.</span></div>')
   + stTxt('left:96px;top:900px', caras(48,104,16,8,71)); } },
{ id:'seq-a4', grupo:'Sequência A · Um ato por dia', nome:'A4 · Chamada', objetivo:'Converter em doação recorrente.', texto:'Para o dia de amanhã acontecer: doe todo mês.', direcao:'Fundo laranja, link central.', recurso:'Link: “Doe todo mês”.', cta:'Doar todo mês.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.laranja+'"></div>'+stMarca()
   + stTxt('left:72px;top:440px;width:940px','<div class="h1" style="font-size:108px;color:'+C.creme+'">Para o dia de amanhã acontecer, doe todo <span class="hl">mês.</span></div>')
   + linkStk('Doe todo mês','left:345px;top:1080px')
   + svg(1080,SH,fio(onda(1400,60,1080),36,[C.pessego,C.sol,C.salvia,C.anil,C.creme]))+stTxt('left:0;right:0;top:1500px;text-align:center', lgbox(70)); } },

/* ---------------- sequência B: necessidade da semana ---------------- */
{ id:'seq-b1', grupo:'Sequência B · Necessidade da semana', nome:'B1 · Gancho', objetivo:'Apresentar a necessidade.', texto:'Esta semana, um ato está faltando.', direcao:'Foto com sobreposição anil; frase curta.', recurso:'—', cta:'Avançar.',
  html:function(){ return foto(1412,'object-position:50% 40%')+box('inset:0;background:rgba(45,42,110,.55)')+stMarca()
   + stTxt('left:72px;top:700px;width:940px','<div class="h1" style="font-size:118px;color:'+C.creme+'">Esta semana, um ato está <span class="hl">faltando.</span></div>'); } },
{ id:'seq-b2', grupo:'Sequência B · Necessidade da semana', nome:'B2 · Contexto', objetivo:'Explicar o que falta e por quê (dados reais da equipe).', texto:'O que falta: [item] · Por quê: [contexto real]', direcao:'Ficha em papel quadriculado.', recurso:'—', cta:'Avançar.',
  html:function(){ return '<div class="abs" style="inset:0;'+papel()+'"></div>'+stMarca()
   + stTxt('left:72px;top:400px;width:936px','<div class="note" style="padding:56px"><div class="k" style="color:'+C.terracota+'">O que falta</div><div class="h2" style="margin-top:14px"><span class="ph-txt">[item]</span></div><div class="k" style="color:'+C.terracota+';margin-top:56px">Por quê</div><div class="h4" style="margin-top:14px;font-size:48px"><span class="ph-txt">[contexto real informado pela equipe]</span></div><div class="k" style="color:'+C.terracota+';margin-top:56px">Quanto precisamos</div><div class="h2" style="margin-top:14px"><span class="ph-txt">[quantidade]</span></div></div>'); } },
{ id:'seq-b3', grupo:'Sequência B · Necessidade da semana', nome:'B3 · Como ajudar', objetivo:'Facilitar a ação.', texto:'Como ajudar: PIX (CNPJ) ou entrega combinada pelo WhatsApp.', direcao:'Fundo laranja, cartão com a chave PIX.', recurso:'Link: “Doar agora”.', cta:'Doar agora.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.laranja+'"></div>'+stMarca()
   + stTxt('left:72px;top:400px;width:940px','<div class="h1" style="font-size:110px;color:'+C.creme+'">Como <span class="hl">ajudar</span></div>')
   + stTxt('left:72px;top:680px;width:936px','<div class="card" style="padding:50px"><div class="k" style="color:'+C.terracota+'">PIX · chave CNPJ</div><div class="h2" style="font-size:70px;margin-top:12px">50.980.453/0001-08</div><div class="ps" style="margin-top:26px;color:'+C.tinta+'">Ou combine a entrega do item pelo WhatsApp.</div></div>')
   + linkStk('Doar agora','left:350px;top:1250px'); } },
{ id:'seq-b4', grupo:'Sequência B · Necessidade da semana', nome:'B4 · Retorno', objetivo:'Mostrar o resultado e agradecer (fecha o ciclo de confiança).', texto:'Atualização: [x] de [meta]. Obrigado a quem fez esse ato!', direcao:'Barra de progresso e carinhas.', recurso:'Menções aos doadores (com autorização).', cta:'Compartilhar.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.salvia+'"></div>'+stMarca()
   + stTxt('left:72px;top:400px;width:940px','<div class="hand" style="font-size:54px;color:'+C.terracota+'">atualização</div><div class="h1" style="font-size:100px;margin-top:6px">Obrigado a quem fez esse <span class="hl cr">ato!</span></div>')
   + stTxt('left:72px;top:860px;width:936px','<div class="card" style="padding:50px"><div class="h3" style="font-size:56px"><span class="ph-txt">[x]</span> de <span class="ph-txt">[meta]</span></div><div class="bar" style="margin-top:28px;height:48px"><span style="width:82%;background:'+C.laranja+'"></span></div></div>')
   + stTxt('left:150px;top:1240px', caras(5,140,20,5,81)); } },

/* ---------------- sequência C: voluntário por um dia ---------------- */
{ id:'seq-c1', grupo:'Sequência C · Voluntário por um dia', nome:'C1 · Convite', objetivo:'Despertar o desejo de participar.', texto:'E se você passasse uma tarde aqui?', direcao:'Foto da equipe com criança.', recurso:'—', cta:'Avançar.',
  html:function(){ return foto(1292,'object-position:50% 40%')+grad('180deg','rgba(45,42,110,.85) 0%','rgba(45,42,110,0) 45%')+stMarca()
   + stTxt('left:72px;top:380px;width:940px','<div class="h1" style="font-size:108px;color:'+C.creme+'">E se você passasse uma tarde <span class="hl">aqui?</span></div>'); } },
{ id:'seq-c2', grupo:'Sequência C · Voluntário por um dia', nome:'C2 · O que faz', objetivo:'Mostrar atividades possíveis.', texto:'O que um voluntário faz: contar histórias, organizar doações, apoiar eventos, fotografar.', direcao:'Fundo amarelo, lista com ícones de ponto.', recurso:'—', cta:'Avançar.',
  html:function(){ function it(t){ return '<div style="display:flex;gap:26px;align-items:center;margin:30px 0"><span style="width:34px;height:34px;border-radius:50%;background:'+C.laranja+';flex:none"></span><span class="h3" style="font-size:62px">'+t+'</span></div>'; }
   return '<div class="abs" style="inset:0;background:'+C.sol+'"></div>'+stMarca()
   + stTxt('left:72px;top:380px;width:940px','<div class="h1" style="font-size:96px">O que um voluntário <span class="hl cr">faz</span></div>')
   + stTxt('left:72px;top:720px;width:940px', it('conta histórias')+it('organiza doações')+it('apoia eventos')+it('fotografa a rotina'))
   + stTxt('left:72px;top:1420px;width:900px','<div class="ps">As atividades são combinadas com a equipe da creche.</div>'); } },
{ id:'seq-c3', grupo:'Sequência C · Voluntário por um dia', nome:'C3 · Como funciona', objetivo:'Tirar barreiras: mostrar que é simples.', texto:'1. Inscreva-se 2. A equipe entra em contato 3. Vocês combinam o melhor dia', direcao:'Fundo creme, passos numerados no fio.', recurso:'—', cta:'Avançar.',
  html:function(){ function st(n,t,y){ return stTxt('left:72px;top:'+y+'px;width:936px','<div style="display:flex;gap:34px;align-items:center"><div class="round" style="width:150px;height:150px;border-radius:50%;background:'+C.laranja+';color:'+C.creme+';display:grid;place-items:center;font-size:90px;flex:none">'+n+'</div><div class="h3" style="font-size:58px">'+t+'</div></div>'); }
   return '<div class="abs" style="inset:0;background:'+C.creme+'"></div>'+stMarca()
   + stTxt('left:72px;top:380px;width:940px','<div class="h1" style="font-size:100px">Como <span class="hl">funciona</span></div>')
   + svg(1080,SH, linha('M147,760 L147,1340',C.salvia,10))
   + st(1,'Inscreva-se pelo link da bio',690) + st(2,'A equipe entra em contato',960) + st(3,'Vocês combinam o melhor dia',1230); } },
{ id:'seq-c4', grupo:'Sequência C · Voluntário por um dia', nome:'C4 · Chamada', objetivo:'Converter em inscrição.', texto:'Topa? · Inscreva-se', direcao:'Fundo pêssego, enquete e link.', recurso:'Enquete + link “Inscreva-se”.', cta:'Inscrever-se.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.pessego+'"></div>'+stMarca()
   + stTxt('left:72px;top:380px;width:940px','<div class="round" style="font-size:160px;line-height:1">Topa?</div>')
   + poll('Você seria voluntário?','Topo! 🙋','Me conta mais','left:220px;top:720px')
   + linkStk('Inscreva-se','left:350px;top:1300px'); } },

/* ---------------- modelos reutilizáveis ---------------- */
{ id:'modelo-01', grupo:'Modelos reutilizáveis', nome:'Modelo · Bom dia', objetivo:'Modelo diário: trocar a foto e o ato do dia.', texto:'Bom dia! · Ato do dia: [ato]', direcao:'Foto do dia no espaço reservado.', recurso:'Barra de emoji ou enquete.', cta:'Interagir.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.creme+'"></div>'+stMarca()+'<div class="slot" style="left:72px;top:340px;width:936px;height:900px">foto do dia<br>(vertical, luz natural)</div>'
   + stTxt('left:72px;top:1290px;width:940px','<div class="round" style="font-size:130px">Bom dia!</div>')
   + stTxt('left:72px;top:1470px', tagt('Ato do dia · <span class="ph-txt">[ato]</span>')); } },
{ id:'modelo-02', grupo:'Modelos reutilizáveis', nome:'Modelo · O almoço de hoje', objetivo:'Modelo diário da série O almoço de hoje.', texto:'O almoço de hoje · Cardápio: [prato]', direcao:'Foto da mesa no espaço reservado.', recurso:'Link de doação.', cta:'Doar.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.salvia+'"></div>'+stMarca()+'<div class="slot" style="left:72px;top:340px;width:936px;height:760px;background-color:rgba(255,249,238,.5)">foto da mesa<br>(plano aberto)</div>'
   + stTxt('left:72px;top:1140px', tag('03','almoço'))
   + stTxt('left:72px;top:1230px;width:940px','<div class="h1" style="font-size:96px">O almoço de <span class="hl">hoje</span></div>')
   + stTxt('left:72px;top:1360px','<div class="note"><span class="hand" style="font-size:34px;color:'+C.terracota+'">cardápio:</span> <span class="h4 ph-txt">[prato do dia]</span></div>'); } },
{ id:'modelo-03', grupo:'Modelos reutilizáveis', nome:'Modelo · Necessidade', objetivo:'Modelo para pedidos pontuais com transparência.', texto:'Estamos precisando de: [item] · [quantidade]', direcao:'Ícone ou foto do item.', recurso:'Link “Como doar”.', cta:'Doar.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.sol+'"></div>'+stMarca()
   + stTxt('left:72px;top:380px;width:940px','<div class="h1" style="font-size:100px">Estamos precisando de:</div>')
   + '<div class="slot" style="left:72px;top:720px;width:936px;height:500px;background-color:rgba(255,249,238,.6)">[item] · [quantidade]<br>foto ou ilustração do item</div>'
   + linkStk('Como doar','left:330px;top:1330px'); } },
{ id:'modelo-04', grupo:'Modelos reutilizáveis', nome:'Modelo · Obrigado', objetivo:'Modelo de agradecimento com menção.', texto:'Obrigado, @[nome]!', direcao:'Foto opcional em círculo.', recurso:'Menção (@).', cta:'Repostar.',
  html:function(){ return '<div class="abs" style="inset:0;background:'+C.creme+'"></div>'+stMarca()+'<div class="slot circ" style="left:290px;top:380px;width:500px;height:500px;border-radius:50%">foto<br>(opcional)</div>'
   + stTxt('left:0;right:0;top:960px;text-align:center','<div class="round" style="font-size:150px;color:'+C.laranja+'">Obrigado,</div>')
   + stTxt('left:0;right:0;top:1160px;text-align:center','<span class="mention">@[nome]</span>')
   + svg(1080,SH,fio(onda(1450,50,1080),34)); } }
];

/* ---------------- capas de destaques ---------------- */
var DESTAQUES = [
 ['dest-01','Conheça','casa',C.sol,C.anil,'Quem somos, história (2023), 90 crianças, endereço.',['car-04 (Nossa história)','story-17 (Quiz)','seq-a1 a seq-a4']],
 ['dest-02','Doe','doe',C.laranja,C.creme,'Como doar: recorrente, PIX, itens da semana.',['seq-b3 (Como ajudar)','story-09 (Doação recorrente)','story-07 (Lista da semana)']],
 ['dest-03','Um dia','dia',C.salvia,C.anil,'A rotina em atos: chegada, brincar, criar, almoço, colo.',['story-01 (Bom dia)','story-03 (Atividade)','story-05 (Almoço)']],
 ['dest-04','Voluntários','vol',C.pessego,C.anil,'Como ser voluntário, passo a passo.',['seq-c1 a seq-c4']],
 ['dest-05','Empresas','emp',C.anil,C.sol,'Programa Assine um ato e empresas parceiras.',['story-12 (Empresa parceira)','post-07 repostado']],
 ['dest-06','Contas','contas',C.manteiga,C.anil,'Relatórios Atos do mês e metas da campanha.',['story-13 (Atos do mês)','story-08 (Meta)','seq-b4 (Retorno)']],
 ['dest-07','Visite','visite',C.terracota,C.creme,'Endereço, como chegar e o evento Ato aberto.',['story-15 (Ato aberto)']],
 ['dest-08','Natal','natal',C.creme,C.laranja,'Campanha de Natal (adote uma cartinha).',['story-14 (Natal)','story-11 (Obrigado)']]
].map(function(d){ return { id:d[0], nome:d[1], icone:d[2], bg:d[3], cor:d[4], conteudo:d[5], exemplos:d[6],
  html:function(){ return '<div class="abs" style="inset:0;background:'+d[3]+'"></div>'
   + svg(1080,1920,'<circle cx="540" cy="960" r="430" fill="none" stroke="'+d[4]+'" stroke-width="10" stroke-dasharray="3 34" stroke-linecap="round" opacity=".55"/>')
   + box('left:290px;top:710px', ico(d[2],d[4],500,5.5)); } }; });

/* ---------------- capas de Reels ---------------- */
function reelsCapa(id,pos,cls,kick,tit,bg){ return function(){ return foto(id,'object-position:'+pos,cls||'')+grad('180deg','rgba(45,42,110,0) 35%','rgba(45,42,110,.88) 72%')
  + box('left:72px;top:330px', tagt('Reels','so'))
  + box('left:72px;top:1040px;width:936px','<div class="hand" style="font-size:52px;color:'+C.sol+'">'+kick+'</div><div class="h1" style="font-size:104px;color:'+C.creme+';margin-top:10px">'+tit+'</div>')
  + box('left:72px;top:1530px', lgbox(46)); }; }
var REELS = [
 {id:'reels-01',nome:'Manifesto Ato a ato',html:reelsCapa(1195,'50% 30%','','vídeo-manifesto','Ninguém faz uma infância de uma <span class="hl">vez.</span>')},
 {id:'reels-02',nome:'Um dia em 30 segundos',html:reelsCapa(1409,'50% 30%','','um dia em atos','Um dia na creche em <span class="hl">30 segundos</span>')},
 {id:'reels-03',nome:'Quem faz o ato',html:reelsCapa(1145,'45% 30%','pb','quem faz o ato','As mãos que <span class="hl">cuidam</span>')},
 {id:'reels-04',nome:'O almoço de hoje',html:reelsCapa(1405,'50% 55%','','ato 03','O almoço de <span class="hl">hoje</span>')},
 {id:'reels-05',nome:'Primeiras vezes',html:reelsCapa(1322,'50% 35%','pb','primeiras vezes','A primeira <span class="hl">pintura</span>')},
 {id:'reels-06',nome:'Perguntas que vocês fazem',html:reelsCapa(1298,'50% 35%','','responde aí','Perguntas que vocês <span class="hl">fazem</span>')}
];
