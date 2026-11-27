/* ============================================================
   Funções de desenho compartilhadas pelas peças "Ato a ato"
   (texto e layout de cada peça ficam em pecas-dados.js)
   ============================================================ */
var BASE = (typeof BASE_IMG !== 'undefined') ? BASE_IMG : 'img/';
var F = function(id){ return BASE + 'fotos/IDP-0' + id + '.jpg'; };
var MK = function(n){ return BASE + 'marca/' + n; };
var C = {sol:'#F6C445',manteiga:'#FCEFC7',creme:'#FFF9EE',salvia:'#A8CBB4',pessego:'#F2A88B',terracota:'#A4492C',anil:'#2D2A6E',laranja:'#EE6A3C',tinta:'#23214F'};
var PAL = [C.pessego,C.sol,C.salvia,C.laranja,C.creme];

function foto(id, st, cls){ return '<img class="cover '+(cls||'')+'" src="'+F(id)+'" style="'+(st||'')+'">'; }
function box(st, inner, cls){ return '<div class="abs '+(cls||'')+'" style="'+st+'">'+(inner||'')+'</div>'; }
function fotoBox(id, st, cls, imgst, imgcls){ return box('overflow:hidden;'+st, foto(id, imgst||'', imgcls||''), cls); }
function LOGO(h){ return '<img class="lg" src="'+MK('logo-original-simbolo.png')+'" style="height:'+(h||74)+'px" alt="Ato Social">'; }
function lgbox(h, st){ return '<div class="lgbox" style="'+(st||'')+'">'+LOGO(h||60)+'</div>'; }
function tag(n, label, cls){ return '<span class="tag '+(cls||'')+'"><i></i><b>Ato '+n+'</b>&nbsp;·&nbsp;'+label+'</span>'; }
function tagt(t, cls){ return '<span class="tag '+(cls||'')+'"><i></i>'+t+'</span>'; }
function svg(w,h,inner,st,vb){ return '<svg class="abs" style="left:0;top:0;overflow:visible;'+(st||'')+'" width="'+w+'" height="'+h+'" viewBox="'+(vb||('0 0 '+w+' '+h))+'">'+inner+'</svg>'; }
/* fio listrado (multicolorido) — elemento-assinatura da identidade */
function fio(d, w, cols, L){ cols=cols||PAL; w=w||34; L=L||110; var n=cols.length, s='';
  for(var i=0;i<n;i++){ s+='<path d="'+d+'" fill="none" stroke="'+cols[i]+'" stroke-width="'+w+'" stroke-dasharray="'+L+' '+(L*(n-1))+'" stroke-dashoffset="'+(-i*L)+'"/>'; } return s; }
/* fio contínuo (monolinha) com pontos = atos */
function linha(d, c, w){ return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+(w||8)+'" stroke-linecap="round" stroke-linejoin="round"/>'; }
function ponto(x,y,r,c,ring){ return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"'+(ring?' stroke="'+ring+'" stroke-width="6"':'')+'/>'; }
function onda(y, a, W, x0){ W=W||1080; a=a||60; x0=x0||0; var s='M'+(x0-60)+','+y; var seg=W/2; for(var x=x0-60;x<x0+W+60;x+=seg){ var up=(Math.round((x-x0)/seg)%2===0)?-a:a; s+=' Q'+(x+seg/2)+','+(y+up)+' '+(x+seg)+','+y; } return s; }

/* carinhas desenhadas (representam as crianças sem expor rostos) */
var CARA_C = [C.sol,C.pessego,C.salvia,C.laranja,C.manteiga,C.anil];
function cara(c, v, s, ln){ ln = ln || (c===C.anil ? C.creme : C.tinta); var d='', dots='<circle cx="39" cy="52" r="3.6" fill="'+ln+'" stroke="none"/><circle cx="61" cy="52" r="3.6" fill="'+ln+'" stroke="none"/>';
  switch(v%7){
   case 0: d=dots+'<path d="M38,64 Q50,76 62,64"/>'; break;
   case 1: d='<path d="M32,53 Q38,46 44,53"/><path d="M56,53 Q62,46 68,53"/><path d="M40,65 Q50,73 60,65"/>'; break;
   case 2: d=dots+'<path d="M40,63 L60,63 Q60,78 50,78 Q40,78 40,63 Z" fill="'+ln+'"/>'; break;
   case 3: d='<path d="M27,26 c0,-11 12,-11 11,0 c0,-11 12,-11 11,0 c0,-11 12,-11 11,0 c0,-11 12,-11 11,0"/>'+dots+'<path d="M38,65 Q50,75 62,65"/>'; break;
   case 4: d='<path d="M47,16 C40,4 60,2 57,12 C55,20 44,15 51,9"/><path d="M32,53 Q38,46 44,53"/><path d="M56,53 Q62,46 68,53"/><path d="M38,64 Q50,76 62,64"/>'; break;
   case 5: d='<circle cx="39" cy="52" r="3.6" fill="'+ln+'" stroke="none"/><path d="M55,52 L67,52"/><path d="M38,64 Q53,75 64,62"/>'; break;
   case 6: d='<path d="M40,19 L42,30 M50,17 L50,29 M60,19 L58,30"/>'+dots+'<path d="M36,63 Q50,80 64,63 Z" fill="'+ln+'"/>'; break;
  }
  return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 100 100" style="overflow:visible"><circle cx="50" cy="55" r="38" fill="'+c+'"/><g fill="none" stroke="'+ln+'" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round">'+d+'</g></svg>'; }
function rnd(seed){ var x=Math.sin(seed*9301+49297)*233280; return x-Math.floor(x); }
function caras(n, s, gap, cols, seed){ var h='<div style="display:grid;grid-template-columns:repeat('+cols+','+s+'px);gap:'+gap+'px">'; for(var i=0;i<n;i++){ var r=rnd(i+(seed||1)); h+='<div style="transform:rotate('+Math.round((r-.5)*16)+'deg)">'+cara(CARA_C[Math.floor(rnd(i*3+7)*6)], Math.floor(r*7), s)+'</div>'; } return h+'</div>'; }

/* ícones em linha (destaques e cartões) */
var ICO = {
 casa:'<path d="M20,52 L50,26 L80,52"/><path d="M28,46 L28,80 L72,80 L72,46"/><path d="M50,72 C40,64 36,58 40,53 C43,49 48,50 50,54 C52,50 57,49 60,53 C64,58 60,64 50,72 Z"/>',
 doe:'<path d="M50,74 C30,60 20,50 22,38 C24,28 38,24 46,34 L50,39 L54,34 C62,24 76,28 78,38 C80,50 70,60 50,74 Z"/><path d="M14,84 L34,84 C40,84 44,80 50,80 L70,80"/>',
 dia:'<circle cx="50" cy="50" r="15"/><path d="M50,18 L50,26 M50,74 L50,82 M18,50 L26,50 M74,50 L82,50 M27,27 L33,33 M67,67 L73,73 M73,27 L67,33 M33,67 L27,73"/>',
 vol:'<path d="M36,82 L36,48 C36,44 42,44 42,48 L42,30 C42,26 48,26 48,30 L48,26 C48,22 54,22 54,26 L54,30 C54,26 60,26 60,30 L60,58 C66,50 74,54 70,60 L60,76 C56,80 52,82 46,82 Z"/>',
 emp:'<path d="M24,82 L24,30 L52,22 L52,82"/><path d="M52,40 L76,46 L76,82"/><path d="M18,82 L82,82"/><path d="M34,38 L42,38 M34,50 L42,50 M34,62 L42,62 M62,56 L68,56 M62,68 L68,68"/>',
 contas:'<path d="M26,82 L26,58 M44,82 L44,42 M62,82 L62,50 M80,82 L80,30"/><path d="M20,30 L40,22 L58,34 L82,16"/>',
 visite:'<path d="M50,84 C38,68 28,56 28,42 C28,28 38,18 50,18 C62,18 72,28 72,42 C72,56 62,68 50,84 Z"/><circle cx="50" cy="42" r="9"/>',
 natal:'<path d="M50,16 L58,38 L82,38 L62,52 L70,76 L50,62 L30,76 L38,52 L18,38 L42,38 Z"/>',
 link:'<path d="M42,58 L58,42"/><path d="M46,34 L54,26 C62,18 74,18 80,26 C86,32 86,42 78,50 L70,58"/><path d="M54,66 L46,74 C38,82 26,82 20,74 C14,68 14,58 22,50 L30,42"/>',
 seta:'<path d="M20,50 L78,50 M58,30 L80,50 L58,70"/>'
};
function ico(k, c, s, w){ return '<svg width="'+(s||100)+'" height="'+(s||100)+'" viewBox="0 0 100 100"><g fill="none" stroke="'+c+'" stroke-width="'+(w||6)+'" stroke-linecap="round" stroke-linejoin="round">'+ICO[k]+'</g></svg>'; }
var LINKICO = '<svg viewBox="0 0 100 100"><g fill="none" stroke="#2b6de8" stroke-width="10" stroke-linecap="round">'+ICO.link+'</g></svg>';
function linkStk(t, st){ return box(st, '<span class="link">'+LINKICO+t+'</span>'); }

/* proposta de logo (conceitual) — usada só onde indicado */
function logoProposta(a,t,h,soc,dot){ a=a||C.laranja; t=t||C.anil; h=h||C.laranja; soc=soc||C.anil; dot=dot||C.sol;
 return '<svg viewBox="40 40 480 300" style="width:100%;height:auto;display:block"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M168,128 C150,110 128,104 108,108 C74,115 56,146 60,178 C64,212 92,232 122,228 C146,225 162,208 168,186 M168,124 L168,204 C168,222 176,232 192,232" stroke="'+a+'" stroke-width="30"/><path d="M232,62 L232,196 C232,224 250,234 274,230 M202,122 L264,122" stroke="'+t+'" stroke-width="30"/><path d="M350,262 C370,246 394,226 418,200 C444,172 462,150 458,128 C454,104 426,96 408,108 C396,116 390,126 386,134 C382,126 376,116 364,108 C346,96 318,104 314,128 C310,150 328,172 354,200 C378,226 402,246 422,262" stroke="'+h+'" stroke-width="30"/></g><circle cx="494" cy="84" r="16" fill="'+dot+'"/><g fill="none" stroke="'+soc+'" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" transform="translate(248,292)"><path d="M30,6 C26,0 18,-1 12,0 C4,2 2,10 8,14 C14,18 26,19 30,26 C33,33 26,40 16,40 C9,40 3,37 0,33"/><ellipse cx="62" cy="20" rx="18" ry="20"/><path d="M124,6 C119,1 112,0 106,0 C94,1 88,10 88,20 C88,31 95,40 107,40 C114,40 120,37 124,33"/><path d="M144,4 L144,40"/><path d="M196,6 C190,0 182,-1 176,0 C166,3 162,12 162,21 C163,32 170,40 180,40 C188,40 194,35 196,28 M196,2 L196,40"/><path d="M222,-22 L222,40"/></g><circle cx="392" cy="279" r="7.5" fill="'+soc+'"/></svg>'; }
