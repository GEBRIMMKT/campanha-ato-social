/* ============================================================
   CARROSSÉIS · 1080 × 1350 por página
   O fio atravessa as páginas: ao deslizar, a linha continua.
   ============================================================ */
function cont(i,n,cor){ return '<span class="k" style="font-size:22px;color:'+cor+'">'+('0'+(i+1)).slice(-2)+' / '+('0'+n).slice(-2)+'</span>'; }
function fioC(i,n,y,a,w,cols){ var Wt=1080*n; return svg(1080,1350, fio(onda(y,a||55,Wt),w||30,cols), '', (i*1080)+' 0 1080 1350'); }
function linhaC(i,n,d,cor,w){ return svg(1080,1350, linha(d,cor,w||7), '', (i*1080)+' 0 1080 1350'); }
function rodC(i,n,cor,extra){ return '<div class="ft" style="color:'+cor+';bottom:50px">'+(extra||cont(i,n,cor))+'<span class="handle">@atosocialdaestrutural</span></div>'; }
function arrasta(cor){ return '<span class="hand" style="font-size:38px;color:'+cor+'">arrasta →</span>'; }

/* ---------- 1 · Um dia em atos ---------- */
function diaPg(i,n,num,verbo,txt,id,pos,bg,forma){
  return function(){ return '<div class="abs" style="inset:0;background:'+bg+'"></div>'
   + box('left:72px;top:72px', tag(num,verbo.toLowerCase()))
   + box('right:72px;top:86px', cont(i,n,C.anil))
   + fotoBox(id,'left:72px;top:160px;width:936px;height:700px', forma, 'object-position:'+pos)
   + box('left:72px;top:888px;width:940px','<div class="h1 round" style="font-size:128px;line-height:1">'+verbo+'</div>')
   + box('left:72px;top:1030px;width:900px','<div class="p" style="font-size:36px;color:'+C.tinta+'">'+txt+'</div>')
   + fioC(i,n,1222,40,26)
   + '<div class="ft" style="bottom:40px;color:'+C.anil+'">'+(i<n-1?arrasta(C.terracota):'<span></span>')+'<span class="handle">@atosocialdaestrutural</span></div>'; };
}
var CAR1_N=7;
var CARROSSEIS = [
{ id:'car-01', nome:'Um dia em atos', pilar:'Um dia em atos',
  objetivo:'Transformar a rotina em narrativa: mostrar o dia da creche como uma sequência de atos e ligar a rotina à doação recorrente.',
  legenda:'Um dia na creche da Ato Social tem muitos atos. Arrasta para ver alguns deles 👉\n\nChegar, brincar, criar, almoçar, ganhar colo... e voltar no dia seguinte para começar tudo de novo. São 90 crianças, em período integral, vivendo esses atos todos os dias.\n\nCada um deles depende de quem apoia a creche. Para manter o dia de amanhã, seja doador recorrente: link na bio. 🧡\n\n#UmDiaEmAtos #AtoAAto #AtoSocial',
  cta:'Seja doador recorrente: link na bio.',
  roteiro:['Capa: pergunta que gera curiosidade','Ato 01 · Chegar','Ato 02 · Brincar','Ato 03 · Criar','Ato 04 · Almoçar','Ato 05 · Colo','Encerramento e chamada para doação recorrente'],
  paginas:[
   function(){ var i=0,n=CAR1_N; return ''
    + box('left:72px;top:72px','<div class="hand" style="font-size:40px;color:'+C.terracota+';transform:rotate(-2deg)">série Um dia em atos</div>')
    + box('right:72px;top:86px', cont(i,n,C.anil))
    + box('left:72px;top:150px;width:950px','<div class="h1" style="font-size:96px">Quantos <span class="hl">atos</span> cabem em um dia na creche?</div>')
    + fotoBox(1409,'left:72px;top:520px;width:470px;height:600px','arch shadow','object-position:50% 30%')
    + fotoBox(1331,'left:584px;top:500px;width:400px;height:400px','circ shadow','object-position:50% 40%')
    + fotoBox(1405,'left:600px;top:930px;width:410px;height:230px','round-lg shadow','object-position:50% 55%')
    + fioC(i,n,1222,40,26)
    + '<div class="ft" style="bottom:40px;color:'+C.anil+'">'+arrasta(C.terracota)+'<span class="handle">@atosocialdaestrutural</span></div>'; },
   diaPg(1,CAR1_N,'01','Chegar','Todo dia começa com alguém que recebe, com calma e com colo.',1129,'50% 35%',C.manteiga,'round-lg'),
   diaPg(2,CAR1_N,'02','Brincar','Bola, carrinho, chão colorido: brincar é o primeiro jeito de aprender.',1154,'50% 35%',C.creme,'arch'),
   diaPg(3,CAR1_N,'03','Criar','Tinta azul, papel no chão e muita concentração.',1335,'50% 50%',C.manteiga,'round-lg'),
   diaPg(4,CAR1_N,'04','Almoçar','Prato servido na mesa colorida: o cuidado também se come.',1396,'50% 60%',C.creme,'blob2'),
   diaPg(5,CAR1_N,'05','Colo','Entre um ato e outro, tem sempre um abraço por perto.',1278,'50% 35%',C.manteiga,'round-lg'),
   function(){ var i=6,n=CAR1_N; return '<div class="abs" style="inset:0;background:'+C.laranja+'"></div>'
    + box('right:72px;top:86px', cont(i,n,C.creme))
    + box('left:72px;top:72px', tag('06','até amanhã','an'))
    + box('left:72px;top:200px;width:940px','<div class="h1" style="font-size:112px;color:'+C.creme+'">E amanhã, tudo de <span class="hl">novo.</span></div>')
    + box('left:72px;top:520px;width:880px','<div class="p" style="font-size:40px;color:'+C.creme+'">Para que cada ato continue acontecendo, seja doador recorrente da creche.</div>')
    + box('left:72px;top:720px','<span class="pill cr">Doe todo mês: link na bio <span class="ar">→</span></span>')
    + box('left:72px;top:880px', caras(6,130,22,6,11))
    + fioC(i,n,1222,40,26,[C.pessego,C.sol,C.salvia,C.anil,C.creme])
    + '<div class="ft" style="bottom:40px;color:'+C.creme+'">'+lgbox(52)+'<span class="handle">@atosocialdaestrutural</span></div>'; }
  ]},

/* ---------- 2 · Qual vai ser o seu ato? ---------- */
{ id:'car-02', nome:'Qual vai ser o seu ato?', pilar:'Seu ato',
  objetivo:'Organizar todas as formas de ajudar num só lugar, salvável e fácil de compartilhar.',
  legenda:'Todo mundo pode fazer parte do dia de 90 crianças. Arrasta e escolhe o seu jeito 👉\n\n01 Doe todo mês\n02 Doe itens\n03 Doe tempo\n04 Traga sua empresa\n05 Compartilhe\n\nSalva este post para quando precisar. Qual vai ser o seu ato? 🧡\n\n#AtoAAto #ComoAjudar #AtoSocial',
  cta:'Salve, escolha o seu ato e acesse o link na bio.',
  roteiro:['Capa com a pergunta-assinatura','01 Doe todo mês (doação recorrente + PIX)','02 Doe itens (lista da semana nos Stories)','03 Doe tempo (voluntariado)','04 Traga sua empresa (Assine um ato)','05 Compartilhe + chamada final'],
  paginas:(function(){ var n=6, d='M-80,1120 C300,980 600,1180 1000,1080 S1700,940 2100,1100 S2900,1200 3300,1060 S4100,960 4400,1110 S5200,1180 5600,1040 S6300,980 6600,1100';
   function pg(i,bg,num,numCor,tit,txt,extra,cor){ cor=cor||C.anil; return function(){ return '<div class="abs" style="inset:0;background:'+bg+'"></div>'
     + box('right:72px;top:86px', cont(i,n,cor))
     + box('left:60px;top:40px','<div class="round" style="font-size:240px;line-height:1;color:'+numCor+'">'+num+'</div>')
     + box('left:72px;top:400px;width:940px','<div class="h1" style="font-size:100px;color:'+cor+'">'+tit+'</div>')
     + box('left:72px;top:640px;width:900px','<div class="p" style="font-size:38px;color:'+cor+'">'+txt+'</div>')
     + (extra||'')
     + linhaC(i,n,d,cor,8)
     + rodC(i,n,cor,'<span class="k" style="font-size:22px;color:'+cor+'">Qual vai ser o seu ato?</span>'); }; }
   return [
    function(){ var i=0; return '<div class="abs" style="inset:0;background:'+C.anil+'"></div>'
      + box('right:72px;top:86px', cont(i,n,C.creme))
      + box('left:64px;top:64px', lgbox(54))
      + box('left:72px;top:250px;width:940px','<div class="h1" style="font-size:132px;color:'+C.creme+'">Qual vai ser o <span class="hl">seu</span> ato?</div>')
      + box('left:72px;top:700px;width:880px','<div class="p" style="font-size:40px;color:'+C.creme+'">5 jeitos de fazer parte do dia de 90 crianças.</div>')
      + box('left:72px;top:860px', caras(5,150,28,5,21))
      + linhaC(i,n,d,C.sol,8)
      + rodC(i,n,C.creme,arrasta(C.sol)); },
    pg(1,C.laranja,'01',C.sol,'Doe todo mês','Doação recorrente, de qualquer valor, pelo link da bio. É a ajuda que garante o planejamento do mês.',
      box('left:72px;top:880px;width:640px','<div class="card" style="padding:34px 40px"><div class="k" style="font-size:20px;color:'+C.terracota+'">Prefere PIX? Chave CNPJ</div><div class="h4" style="font-size:52px;margin-top:10px">50.980.453/0001-08</div></div>'),C.creme),
    pg(2,C.sol,'02',C.creme,'Doe itens','Alimentos e materiais da lista da semana, publicada nos Stories (destaque “Doe”). A entrega é combinada pelo WhatsApp.',
      box('right:72px;top:860px','<div class="note" style="width:430px;transform:rotate(3deg)"><div class="hand" style="font-size:34px;color:'+C.terracota+'">lista da semana</div><div class="ps" style="margin-top:12px;line-height:1.7">☐ [item 1]<br>☐ [item 2]<br>☐ [item 3]</div></div>')),
    pg(3,C.salvia,'03',C.creme,'Doe tempo','Seja voluntário: uma manhã, uma tarde ou um talento. A inscrição está no link da bio.',
      fotoBox(1292,'right:72px;top:830px;width:330px;height:330px','circ shadow','object-position:50% 35%')),
    pg(4,C.pessego,'04',C.creme,'Traga sua empresa','Com o programa Assine um ato, sua empresa apoia um momento da rotina e acompanha o impacto com transparência.',
      box('left:72px;top:900px', tag('03','almoço','an')+'&nbsp;&nbsp;'+tag('02','brincar'))),
    pg(5,C.creme,'05',C.sol,'Compartilhe','Envie este post para alguém. Às vezes, o ato que faltava está a um envio de distância.',
      box('left:72px;top:880px','<span class="pill la">Salve e compartilhe <span class="ar">↗</span></span>'))
   ]; })()},

/* ---------- 3 · Atos do mês (modelo de transparência) ---------- */
{ id:'car-03', nome:'Atos do mês (transparência)', pilar:'Atos do mês', modelo:true,
  objetivo:'Prestar contas todo mês (evolução do “Contas do mês”), dando motivo concreto para a doação recorrente. Modelo: os campos entre colchetes são preenchidos com dados reais da instituição.',
  legenda:'Atos do mês · [mês]\n\nTransparência é como a gente cuida de quem cuida. Neste relatório você vê o que entrou, o que virou cuidado e quanto falta para as metas da campanha.\n\n[Resumo em uma frase do mês]\n\nObrigado a cada pessoa e empresa que fez parte. Quer que o próximo relatório tenha o seu ato? Link na bio. 🧡\n\n#AtosDoMês #Transparência #AtoAAto',
  cta:'Seja parte do próximo relatório: link na bio.',
  roteiro:['Capa do relatório do mês','Por que mostramos as contas','O que entrou','O que virou cuidado','Metas da campanha','Agradecimento e chamada'],
  paginas:(function(){ var n=6, papel='background-color:'+C.manteiga+';background-image:linear-gradient(rgba(45,42,110,.07) 2px,transparent 2px),linear-gradient(90deg,rgba(45,42,110,.07) 2px,transparent 2px);background-size:54px 54px';
   function base(i,inner){ return '<div class="abs" style="inset:0;'+papel+'"></div>'+box('left:72px;top:72px', tagt('Atos do mês · <span class="ph-txt">[mês]</span>'))+box('right:72px;top:86px', cont(i,n,C.anil))+inner+fioC(i,n,1205,34,24)+rodC(i,n,C.anil,'<span class="hand" style="font-size:30px;color:'+C.terracota+'">modelo mensal</span>'); }
   function linhaV(l,v,c,w){ return '<div style="margin-bottom:34px"><div style="display:flex;justify-content:space-between" class="h4"><span>'+l+'</span><span class="ph-txt">'+v+'</span></div><div class="bar" style="margin-top:14px"><span style="width:'+w+'%;background:'+c+'"></span></div></div>'; }
   return [
    function(){ return base(0, box('left:72px;top:190px;width:940px','<div class="round" style="font-size:150px;line-height:.95;color:'+C.anil+'">Atos<br>do mês</div><div class="h3" style="margin-top:34px">Para onde foi <span class="hl">cada</span> doação.</div>')
      + '<img class="abs" src="'+MK('el-sol.png')+'" style="right:60px;top:170px;width:300px">'
      + box('left:72px;top:760px', caras(10,150,22,5,33))); },
    function(){ return base(1, box('left:72px;top:200px;width:920px','<div class="h1" style="font-size:92px">Por que a gente mostra as <span class="hl">contas?</span></div><div class="p" style="margin-top:50px;font-size:40px;color:'+C.tinta+'">Porque confiança se constrói ato a ato. Todo mês, este relatório mostra o que entrou, o que virou cuidado e quanto falta para as metas.</div>')); },
    function(){ function st(l,v,c){ return '<div class="card" style="background:'+c+';padding:34px 40px;margin-bottom:22px"><div class="k" style="font-size:20px">'+l+'</div><div class="h2" style="font-size:66px;margin-top:10px"><span class="ph-txt" style="color:'+C.anil+'">'+v+'</span></div></div>'; }
      return base(2, box('left:72px;top:180px;width:936px','<div class="h2" style="margin-bottom:40px">O que <span class="hl">entrou</span></div>'+st('Doações em dinheiro','R$ [valor]',C.creme)+st('Doadores recorrentes','[número]',C.creme)+st('Doações de itens','[descrição]',C.creme))); },
    function(){ return base(3, box('left:72px;top:180px;width:936px','<div class="h2" style="margin-bottom:56px">O que virou <span class="hl">cuidado</span></div>'+linhaV('Alimentação','R$ [valor]',C.laranja,62)+linhaV('Material pedagógico','R$ [valor]',C.sol,34)+linhaV('Cuidado e manutenção','R$ [valor]',C.salvia,46)+'<div class="ps" style="color:'+C.tinta+'">As barras são ilustrativas: refletem os valores reais quando preenchidas.</div>')); },
    function(){ function meta(l,v){ return '<div style="margin-bottom:46px"><div class="h4" style="display:flex;justify-content:space-between"><span>'+l+'</span><span class="ph-txt">'+v+'</span></div><div class="bar" style="margin-top:14px;border:3px dashed rgba(45,42,110,.35);background:transparent"></div></div>'; }
      return base(4, box('left:72px;top:180px;width:936px','<div class="h2" style="margin-bottom:24px">Metas da campanha <span class="hl">Ato a ato</span></div><div class="ps" style="margin-bottom:50px;color:'+C.tinta+'">Acompanhamento das metas em 4 meses.</div>'+meta('60 doadores recorrentes','[x] / 60')+meta('2 empresas parceiras','[x] / 2')+meta('+40% na arrecadação digital','[x]%'))); },
    function(){ return base(5, box('left:72px;top:200px;width:940px','<div class="h1" style="font-size:110px">Obrigado por cada <span class="hl">ato.</span></div><div class="p" style="margin-top:44px;font-size:40px;color:'+C.tinta+'">Quer que o próximo relatório tenha o seu? Seja doador recorrente.</div><div style="margin-top:50px"><span class="pill la">Link na bio <span class="ar">→</span></span></div>') + box('right:72px;top:860px', lgbox(70))); }
   ]; })()},

/* ---------- 4 · Nossa história ---------- */
{ id:'car-04', nome:'Nossa história', pilar:'Um dia em atos',
  objetivo:'Contar a origem da creche com as palavras da própria instituição, gerando reconhecimento e credibilidade.',
  legenda:'Como nasceu a creche da Santa Luzia? Arrasta 👉\n\nEm 2023, vendo a necessidade básica das crianças da região, começou a fundação da creche. Ela foi inaugurada para atender 90 crianças de 6 meses a 4 anos, em período integral.\n\nNosso objetivo é acolher as famílias, proteger as crianças, educar, cuidar e transformar suas vidas. Sem ajuda do governo, a creche se mantém com a ajuda da comunidade.\n\nO próximo capítulo tem o seu ato. 🧡 Link na bio.\n\n#NossaHistória #AtoAAto #AtoSocial',
  cta:'Faça parte do próximo capítulo: link na bio.',
  roteiro:['Capa: como nasceu a creche','2023: o começo','90 crianças, de 6 meses a 4 anos, em período integral','Nosso objetivo','Sem ajuda do governo','O próximo capítulo tem o seu ato'],
  paginas:(function(){ var n=6; return [
    function(){ return foto(1137,'object-position:45% 30%','pb')+box('inset:0;background:linear-gradient(180deg,rgba(45,42,110,0) 30%,rgba(45,42,110,.85) 70%)')
      + box('left:64px;top:64px', lgbox(54)) + box('right:72px;top:86px', cont(0,n,C.creme))
      + box('left:72px;top:800px','<div class="hand" style="font-size:42px;color:'+C.sol+'">nossa história</div>')
      + box('left:72px;top:870px;width:940px','<div class="h1" style="font-size:100px;color:'+C.creme+'">Como nasceu a creche da <span class="hl">Santa Luzia</span></div>')
      + rodC(0,n,C.creme,arrasta(C.sol)); },
    function(){ return '<div class="abs" style="inset:0;background:'+C.creme+'"></div>' + box('right:72px;top:86px', cont(1,n,C.anil))
      + box('left:56px;top:110px','<div class="round" style="font-size:250px;line-height:1;color:'+C.laranja+'">2023</div>')
      + svg(1080,1350, linha('M72,560 L1008,560',C.anil,6)+ponto(200,560,20,C.sol,C.anil)+ponto(560,560,12,C.anil)+ponto(900,560,12,C.anil))
      + box('left:72px;top:660px;width:920px','<div class="it" style="font-size:58px;line-height:1.2;color:'+C.anil+'">“O início da fundação da creche se deu em 2023, vendo a necessidade básica das crianças.”</div>')
      + fioC(1,n,1210,34,24) + rodC(1,n,C.anil); },
    function(){ return '<div class="abs" style="inset:0;background:'+C.manteiga+'"></div>' + fotoBox(1363,'left:0;top:0;width:1080px;height:700px','','object-position:50% 45%')
      + box('right:72px;top:86px','<span style="background:'+C.creme+';padding:10px 16px;border-radius:99px">'+cont(2,n,C.anil)+'</span>')
      + box('left:72px;top:760px;width:940px','<div class="h1" style="font-size:86px"><span style="color:'+C.laranja+'">90 crianças</span> de 6 meses a 4 anos, em período <span class="hl">integral.</span></div>')
      + box('left:72px;top:1080px;width:900px','<div class="ps" style="color:'+C.tinta+'">Foi para isso que a creche de educação infantil foi inaugurada.</div>')
      + fioC(2,n,1210,34,24) + rodC(2,n,C.anil); },
    function(){ function pl(t,c){ return '<span class="pill" style="background:'+c+';color:'+C.anil+';font-size:40px;padding:26px 40px">'+t+'</span>'; }
      return '<div class="abs" style="inset:0;background:'+C.salvia+'"></div>' + box('right:72px;top:86px', cont(3,n,C.anil))
      + box('left:72px;top:160px;width:940px','<div class="h1" style="font-size:110px">Nosso <span class="hl cr">objetivo</span></div>')
      + box('left:72px;top:470px;width:940px;display:flex;flex-wrap:wrap;gap:22px', pl('acolher as famílias',C.creme)+pl('proteger as crianças',C.sol)+pl('educar',C.pessego)+pl('cuidar',C.creme)+pl('transformar suas vidas',C.sol))
      + fioC(3,n,1210,34,24) + rodC(3,n,C.anil); },
    function(){ return '<div class="abs" style="inset:0;background:'+C.anil+'"></div>' + box('right:72px;top:86px', cont(4,n,C.creme))
      + box('left:72px;top:150px','<div class="it" style="font-size:240px;line-height:.8;color:'+C.sol+'">“</div>')
      + box('left:72px;top:360px;width:940px','<div class="it" style="font-size:76px;line-height:1.15;color:'+C.creme+'">Nós não temos ajuda do governo. Sobrevivemos apenas com a ajuda da comunidade.</div>')
      + box('left:72px;top:900px','<div class="k" style="color:'+C.sol+'">Ato Social</div>')
      + fioC(4,n,1210,34,24) + rodC(4,n,C.creme); },
    function(){ return '<div class="abs" style="inset:0;background:'+C.creme+'"></div>' + fotoBox(1244,'right:0;top:0;width:560px;height:1350px','','object-position:50% 30%')
      + box('right:72px;top:86px','<span style="background:'+C.creme+';padding:10px 16px;border-radius:99px">'+cont(5,n,C.anil)+'</span>')
      + box('left:72px;top:200px;width:470px','<div class="h1" style="font-size:82px">O próximo capítulo tem o seu <span class="hl">ato.</span></div>')
      + box('left:72px;top:780px','<span class="pill la">Link na bio <span class="ar">→</span></span>')
      + box('left:72px;top:1000px', lgbox(66))
      + fioC(5,n,1210,34,24); }
  ]; })()},

/* ---------- 5 · Manifesto ---------- */
{ id:'car-05', nome:'Manifesto Ato a ato', pilar:'Seu ato',
  objetivo:'Publicar o manifesto da campanha em formato de leitura, para ser salvo e compartilhado.',
  legenda:'Ninguém faz uma infância de uma vez. 🧡\n\nEste é o manifesto da campanha Ato a ato. Leia até o fim e, se fizer sentido para você, compartilhe.\n\nQual vai ser o seu ato? Link na bio.\n\n#AtoAAto #Manifesto #AtoSocial',
  cta:'Compartilhe o manifesto e escolha o seu ato.',
  roteiro:['Ninguém faz uma infância de uma vez.','Ela vem aos poucos...','Na tinta azul que escapa do papel...','90 crianças crescem assim','Os atos de quem apoia','Ato a ato. Qual vai ser o seu?'],
  paginas:(function(){ var n=6;
   function fp(i,id,pos,txt,cls,fs){ return function(){ return foto(id,'object-position:'+pos, cls||'')+box('left:0;right:0;bottom:0;height:640px;background:linear-gradient(180deg,rgba(45,42,110,0),rgba(45,42,110,.92) 55%)')
     + box('right:72px;top:86px','<span style="background:'+C.creme+';padding:10px 16px;border-radius:99px">'+cont(i,n,C.anil)+'</span>')
     + box('left:72px;bottom:190px;width:936px','<div class="h2" style="font-size:'+(fs||72)+'px;color:'+C.creme+'">'+txt+'</div>')
     + fioC(i,n,1262,26,20) + '<div class="ft" style="bottom:40px;color:'+C.creme+'"><span class="k" style="font-size:20px;color:'+C.sol+'">Manifesto · Ato a ato</span><span class="handle"></span></div>'; }; }
   return [
    function(){ return '<div class="abs" style="inset:0;background:'+C.creme+'"></div>'+fotoBox(1206,'left:72px;top:72px;width:936px;height:720px','round-lg','object-position:50% 30%')
      + box('left:72px;top:850px;width:940px','<div class="h1" style="font-size:104px">Ninguém faz uma infância de uma <span class="hl">vez.</span></div>')
      + fioC(0,n,1262,26,20) + '<div class="ft" style="bottom:40px;color:'+C.anil+'"><span class="k" style="font-size:20px;color:'+C.terracota+'">Manifesto · Ato a ato</span>'+arrasta(C.terracota)+'</div>'; },
    fp(1,1129,'50% 35%','Ela vem aos poucos. No colo de quem recebe de manhã. No prato servido na mesa colorida.'),
    fp(2,1335,'50% 50%','Na tinta azul que escapa do papel. No abraço da hora de ir embora.'),
    function(){ return '<div class="abs" style="inset:0;background:'+C.sol+'"></div>'+box('right:72px;top:86px', cont(3,n,C.anil))
      + box('left:72px;top:150px;width:940px','<div class="h1" style="font-size:96px">Aqui na Estrutural, 90 crianças crescem assim:</div>')
      + box('left:72px;top:560px;width:940px','<div class="it" style="font-size:66px;line-height:1.15">um pequeno cuidado depois do outro.</div>')
      + box('left:72px;top:800px', caras(18,92,14,9,41))
      + fioC(3,n,1262,26,20,[C.pessego,C.creme,C.salvia,C.laranja,C.anil]) + '<div class="ft" style="bottom:40px"><span class="k" style="font-size:20px;color:'+C.terracota+'">Manifesto · Ato a ato</span><span></span></div>'; },
    fp(4,1251,'50% 40%','Uma doação que chega todo mês. Uma tarde de voluntariado. Uma empresa que decide estar perto. Um compartilhamento que leva a gente mais longe.','pb',58),
    function(){ return '<div class="abs" style="inset:0;background:'+C.anil+'"></div>'+box('right:72px;top:86px', cont(5,n,C.creme))
      + box('left:72px;top:200px;width:940px','<div class="h1" style="font-size:92px;color:'+C.creme+'">É assim que se faz uma infância inteira: <span class="hl" style="color:'+C.sol+'">ato a ato.</span></div>')
      + box('left:72px;top:720px;width:940px','<div class="h2" style="font-size:72px;color:'+C.creme+'">Qual vai ser o <span class="hl">seu?</span></div>')
      + fioC(5,n,1262,26,20) + '<div class="ft" style="bottom:40px;color:'+C.creme+'">'+lgbox(52)+'<span class="handle">@atosocialdaestrutural</span></div>'; }
   ]; })()}
];
