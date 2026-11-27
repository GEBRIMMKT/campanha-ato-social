/* ============================================================
   Grafismos de apoio (brilhos, flores, sóis, rabiscos)
   aplicados por cima das peças, nos espaços livres.
   Inspirados nas referências de posts e Stories infantis.
   ============================================================ */
function dsvg(x,y,s,inner,rot){ return '<svg class="abs" style="left:'+x+'px;top:'+y+'px;overflow:visible;transform:rotate('+(rot||0)+'deg)" width="'+s+'" height="'+s+'" viewBox="0 0 100 100">'+inner+'</svg>'; }
function brilho(x,y,s,c,rot){ return dsvg(x,y,s,'<path d="M50,0 C54,36 64,46 100,50 C64,54 54,64 50,100 C46,64 36,54 0,50 C36,46 46,36 50,0Z" fill="'+c+'"/>',rot); }
function flor(x,y,s,c,m,rot){ var p=''; for(var i=0;i<6;i++){ var a=i*Math.PI/3; p+='<circle cx="'+(50+28*Math.cos(a))+'" cy="'+(50+28*Math.sin(a))+'" r="20" fill="'+c+'"/>'; } return dsvg(x,y,s,p+'<circle cx="50" cy="50" r="15" fill="'+(m||C.creme)+'"/>',rot); }
function solzinho(x,y,s,c,rot){ var r=''; for(var i=0;i<8;i++){ var a=i*Math.PI/4; r+='<line x1="'+(50+30*Math.cos(a))+'" y1="'+(50+30*Math.sin(a))+'" x2="'+(50+46*Math.cos(a))+'" y2="'+(50+46*Math.sin(a))+'" stroke="'+c+'" stroke-width="7" stroke-linecap="round"/>'; } return dsvg(x,y,s,'<circle cx="50" cy="50" r="20" fill="'+c+'"/>'+r,rot); }
function rabisco(x,y,w,c,rot){ return '<svg class="abs" style="left:'+x+'px;top:'+y+'px;overflow:visible;transform:rotate('+(rot||0)+'deg)" width="'+w+'" height="'+(w*.3)+'" viewBox="0 0 200 60"><path d="M5,40 C25,5 45,5 50,30 S75,55 95,25 S135,0 145,30 S175,55 195,20" fill="none" stroke="'+c+'" stroke-width="9" stroke-linecap="round"/></svg>'; }
function pontinhos(x,y,c){ return dsvg(x,y,90,'<circle cx="15" cy="20" r="7" fill="'+c+'"/><circle cx="50" cy="8" r="5" fill="'+c+'"/><circle cx="80" cy="30" r="8" fill="'+c+'"/>'); }

var DECOR = {
 'post-01': brilho(930,90,70,C.creme,0)+brilho(1000,190,36,C.sol)+flor(905,985,100,C.sol,C.laranja,10),
 'post-02': brilho(950,80,64,C.sol)+brilho(1010,170,30,C.pessego),
 'post-03': flor(905,52,104,C.sol,C.laranja)+brilho(70,470,46,C.creme),
 'post-04': brilho(960,90,60,C.sol)+brilho(1010,180,30,C.creme),
 'post-05': brilho(86,520,64,C.creme)+brilho(190,600,34,C.sol),
 'post-06': brilho(405,392,60,C.creme)+brilho(960,1150,44,C.anil),
 'post-07': brilho(980,470,62,C.sol)+brilho(60,1010,36,C.pessego)+flor(900,1110,90,C.pessego,C.sol,15),
 'post-08': brilho(960,70,56,C.creme)+flor(925,840,90,C.laranja,C.sol),
 'post-09': flor(920,560,110,C.sol,C.laranja)+brilho(860,500,40,C.creme)+pontinhos(330,640,C.anil),
 'car-01-p1': brilho(990,460,52,C.sol)+brilho(540,480,30,C.laranja),
 'car-01-p7': brilho(950,200,60,C.sol)+brilho(1010,290,32,C.creme),
 'car-02-p1': brilho(930,180,70,C.sol)+brilho(1000,280,34,C.pessego)+flor(890,560,100,C.pessego,C.sol),
 'car-02-p2': flor(840,170,140,C.sol,C.creme,10),
 'car-02-p3': solzinho(830,150,160,C.laranja),
 'car-02-p4': flor(840,170,140,C.creme,C.sol,-8),
 'car-02-p5': brilho(860,170,120,C.creme)+brilho(970,300,50,C.sol),
 'car-02-p6': flor(840,170,140,C.laranja,C.sol,6),
 'car-03-p6': brilho(900,180,64,C.laranja),
 'car-04-p2': brilho(880,170,70,C.sol)+brilho(960,260,34,C.pessego),
 'car-04-p4': flor(860,170,130,C.creme,C.sol),
 'car-05-p4': brilho(930,110,60,C.creme),
 'story-09': brilho(110,420,60,C.creme)+brilho(900,960,48,C.sol),
 'story-11': flor(110,420,110,C.sol,C.laranja)+brilho(900,400,64,C.pessego)+rabisco(380,1420,320,C.salvia),
 'story-15': flor(860,330,130,C.creme,C.sol),
 'story-17': brilho(860,380,70,C.creme)+brilho(950,480,34,C.laranja),
 'story-18': flor(850,1400,130,C.creme,C.laranja),
 'story-20': brilho(880,330,70,C.sol)+brilho(960,430,34,C.pessego),
 'seq-a3': brilho(900,330,64,C.creme),
 'seq-a4': brilho(880,300,64,C.sol)+brilho(960,400,30,C.creme),
 'seq-b4': brilho(880,330,64,C.creme),
 'seq-c2': solzinho(840,300,140,C.laranja),
 'seq-c4': flor(800,330,140,C.sol,C.laranja),
 'dest-01': '', 'modelo-04': brilho(880,380,60,C.sol)
};
