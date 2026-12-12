/* CARTA PARA HELENA: cena e história. O mundo alterna entre o front (neve) e a casa (luz). */
{
const rnd=s=>()=>(s=s*16807%2147483647)/2147483647;
const neve=(()=>{const r=rnd(33);return Array.from({length:110},()=>[r(),r(),r(),r()])})();

function frente(g,W,H,t,c,livro){
  const cel=W<700,banda=!livro&&W>H*1.2,q=g.createLinearGradient(0,0,0,H*.85);
  q.addColorStop(0,'#0b1a2d');q.addColorStop(1,'#34597a');g.fillStyle=q;g.fillRect(0,0,W,H);
  /* clarões de artilharia atrás do morro */
  const cl=Math.max(0,Math.sin(t*1.1)*Math.sin(t*.43))*(.25+c.tensao*.5),fx=W*(.3+.3*Math.sin(Math.floor(t/6)*2.3)),f=g.createRadialGradient(fx,H*.66,0,fx,H*.66,Math.max(W,H)*.35);
  f.addColorStop(0,`rgba(255,150,80,${cl})`);f.addColorStop(1,'rgba(255,150,80,0)');g.fillStyle=f;g.fillRect(0,0,W,H);
  [[.6,.16,'#213d58',5],[.68,.11,'#2d4d6a',12],[.75,.07,'#40627f',27]].forEach(([y,a,cor,s])=>{const r=rnd(s*77);g.fillStyle=cor;g.beginPath();g.moveTo(0,H);const n=9;for(let i=0;i<=n;i++)g.lineTo(i/n*W,H*(y-(i%2?a*(.4+r()*.6):a*r()*.25)));g.lineTo(W,H);g.fill()});
  const chao=x=>H*(.83-.37*c.campo+Math.sin(x/W*4+1)*.016);
  const r=rnd(51);for(let i=0;i<22;i++){const x=r()*W,h=H*(.05+r()*.08),y=chao(x)+4;if(livro&&!cel&&x>W*.7&&x<W*.92)continue;g.fillStyle='#142b40';for(let k=0;k<3;k++){const w=h*(.34-k*.07),b=y-h*k*.27;g.beginPath();g.moveTo(x-w,b);g.lineTo(x,b-h*.5);g.lineTo(x+w,b);g.fill()}}
  g.fillStyle='#dfeaf1';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,chao(x));g.lineTo(W+20,H);g.fill();
  g.strokeStyle='#5c6f7e';g.lineWidth=3;for(let i=0;i<6;i++){const x=W*(.04+i*.11),y=chao(x);g.beginPath();g.moveTo(x-5,y+6);g.lineTo(x+3,y-30);g.stroke()}
  g.lineWidth=1.2;for(const d of[-24,-12]){g.beginPath();for(let x=W*.02;x<W*.62;x+=8)g.lineTo(x,chao(x)+d+Math.sin(x*.6)*3);g.stroke()}
  if(banda){const o=g.createLinearGradient(0,0,W*.8,0);o.addColorStop(0,'rgba(11,26,45,.93)');o.addColorStop(.7,'rgba(11,26,45,.75)');o.addColorStop(1,'rgba(11,26,45,0)');g.fillStyle=o;g.fillRect(0,0,W,H)}
  /* Antônio, com o cachecol que Helena tricotou */
  const u=livro?(cel?H*.25:Math.min(H*.5,W*.32)):banda?H*.72:Math.min(H*.42,W*.8),x=W*(livro?(cel?.68:.8):banda?.83:.6)+W*.75*c.campo,y=H*.925,resp=Math.sin(t*1.6)*u*.006;
  const tr=(cor,lw,...p)=>{g.strokeStyle=cor;g.lineWidth=lw*u;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](x+a*u,y+b*u));g.stroke()};
  const el=(cor,a,b,rx,ry,rot=0,i=0,fim=7)=>{g.fillStyle=cor;g.beginPath();g.ellipse(x+a*u,y+b*u,rx*u,ry*u,rot,i,fim);g.fill()};
  el('rgba(60,95,125,.4)',.02,.01,.5,.045);
  tr('#3b2a1e',.035,[.27,-.02],[.2,-.78]);tr('#191d1f',.017,[.2,-.78],[.175,-1.02]);
  g.fillStyle='#6d4b31';g.fillRect(x-.1*u,y-.23*u,.36*u,.23*u);g.fillStyle='#543823';g.fillRect(x-.1*u,y-.13*u,.36*u,.02*u);
  tr('#2f3a2d',.13,[.06,-.28],[-.25,-.3],[-.27,-.06]);el('#1c1714',-.31,-.03,.11,.045);
  g.fillStyle='#48553d';g.beginPath();g.moveTo(x+.21*u,y-.2*u);g.quadraticCurveTo(x+.27*u,y-.58*u,x+.07*u,y-.7*u+resp);g.quadraticCurveTo(x-.13*u,y-.66*u+resp,x-.12*u,y-.22*u);g.fill();
  g.fillStyle='#37432f';g.beginPath();g.moveTo(x+.21*u,y-.2*u);g.quadraticCurveTo(x+.27*u,y-.58*u,x+.07*u,y-.7*u+resp);g.quadraticCurveTo(x+.14*u,y-.4*u,x+.08*u,y-.21*u);g.fill();
  el('#b57a58',-.03,-.78,.085,.1);el('#b57a58',-.115,-.765,.022,.018);
  tr('#b32f2a',.075,[-.07,-.67],[.06,-.665]);tr('#8f211f',.055,[.06,-.66],[.1,-.46]);
  el('#4c5840',-.02,-.82,.145,.13,0,Math.PI,Math.PI*2);g.fillStyle='#3a4531';g.fillRect(x-.185*u,y-.825*u,.32*u,.025*u);el('#eef5f9',0,-.925,.085,.022);
  tr('#536047',.105,[.05,-.57],[.02,-.36],[-.17,-.41]);
  g.save();g.translate(x-.25*u,y-.46*u);g.rotate(-.25);g.fillStyle='#fff7df';g.fillRect(-.075*u,-.055*u,.15*u,.1*u);g.strokeStyle='#c9b98f';g.lineWidth=1;g.beginPath();g.moveTo(-.075*u,-.055*u);g.lineTo(0,.005*u);g.lineTo(.075*u,-.055*u);g.stroke();g.restore();el('#b57a58',-.2,-.41,.035,.03);
  el('#eef5f9',-.02,.055,.6,.06);
  g.fillStyle='rgba(255,255,255,.85)';for(const[a,b,s,k]of livro?neve:neve.slice(0,40)){const py=((b+t*(.03+s*.05))%1)*H,px=(((a+Math.sin(t*.4+k*6)*.02-t*.012)%1)+1)%1*W;g.beginPath();g.arc(px,py,livro?.8+s*2:.6+s*1.1,0,7);g.fill()}
}

function casa(g,W,H,t,c){
  const cel=W<700,fy=H*.86,S=cel?H*.24:Math.min(H*.46,W*.3);
  g.fillStyle='#f2cd8c';g.fillRect(0,0,W,H);
  const mx=W*(cel?.24:.63),l=g.createRadialGradient(mx,fy-S*.75,0,mx,fy-S*.75,Math.max(W,H)*.75);l.addColorStop(0,`rgba(255,246,214,${.35+.5*c.luz})`);l.addColorStop(1,'rgba(214,140,70,.22)');g.fillStyle=l;g.fillRect(0,0,W,H);
  g.fillStyle='#c98b49';g.fillRect(0,fy-S*.1,W,S*.1);g.fillStyle='#5b2c1c';g.fillRect(0,fy,W,H-fy);g.strokeStyle='#45200f';g.lineWidth=2;for(let y=fy+18;y<H;y+=26){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
  /* porta azul de casa mineira */
  const ph=S*1.35,pw=ph*.42,px=W*.985-pw,py=fy-ph;g.fillStyle='#143a69';g.fillRect(px-S*.04,py-S*.04,pw+S*.08,ph+S*.04);g.fillStyle='#2362ad';g.fillRect(px,py,pw,ph);
  g.fillStyle='#1b5093';g.fillRect(px+pw*.14,py+ph*.52,pw*.72,ph*.38);g.fillStyle='#d4e2e6';g.fillRect(px+pw*.14,py+ph*.08,pw*.72,ph*.34);
  if(c.vulto>.02){g.save();g.beginPath();g.rect(px+pw*.14,py+ph*.08,pw*.72,ph*.34);g.clip();g.fillStyle=`rgba(34,40,48,${.85*Math.min(1,c.vulto)})`;const cx=px+pw*.5,cy=py+ph*.27;g.beginPath();g.arc(cx,cy,pw*.14,0,7);g.fill();g.fillRect(cx-pw*.2,cy-pw*.13,pw*.4,pw*.06);g.beginPath();g.ellipse(cx,cy-pw*.15,pw*.2,pw*.09,0,0,7);g.fill();g.beginPath();g.ellipse(cx,cy+pw*.4,pw*.32,pw*.26,0,0,7);g.fill();g.restore()}
  g.strokeStyle='#143a69';g.lineWidth=S*.018;g.beginPath();g.moveTo(px+pw*.5,py+ph*.08);g.lineTo(px+pw*.5,py+ph*.42);g.stroke();g.fillStyle='#e9c25b';g.beginPath();g.arc(px+pw*.09,py+ph*.5,S*.022,0,7);g.fill();
  /* retrato dele */
  const rx=W*(cel?.5:.74),ry=fy-S*1.28;if(!cel){g.fillStyle='#6b3a1e';g.beginPath();g.ellipse(rx,ry,S*.12,S*.15,0,0,7);g.fill();g.fillStyle='#e9dcc0';g.beginPath();g.ellipse(rx,ry,S*.095,S*.125,0,0,7);g.fill();g.fillStyle='#4c5840';g.beginPath();g.ellipse(rx,ry+S*.085,S*.06,S*.035,0,0,7);g.fill();g.fillStyle='#b57a58';g.beginPath();g.arc(rx,ry+S*.015,S*.04,0,7);g.fill();g.fillStyle='#4c5840';g.beginPath();g.ellipse(rx,ry-S*.005,S*.055,S*.045,0,Math.PI,7);g.fill()}
  /* mesa, dois pratos, lampião */
  const tw=S*.9,ty=fy-S*.46;g.fillStyle='#4a2415';g.fillRect(mx-tw*.43,ty,S*.05,S*.46);g.fillRect(mx+tw*.38,ty,S*.05,S*.46);g.fillStyle='#7a4122';g.fillRect(mx-tw*.5,ty-S*.02,tw,S*.06);
  for(const d of[-.31,.31]){g.fillStyle='#fffdf6';g.beginPath();g.ellipse(mx+tw*d,ty-S*.035,S*.13,S*.03,0,0,7);g.fill();g.fillStyle='#2362ad';g.beginPath();g.ellipse(mx+tw*d,ty-S*.04,S*.085,S*.016,0,0,7);g.fill()}
  const ch=1+Math.sin(t*8)*.06;g.fillStyle='#7b2420';g.beginPath();g.ellipse(mx,ty-S*.08,S*.075,S*.065,0,0,7);g.fill();g.fillStyle='rgba(255,252,235,.75)';g.beginPath();g.ellipse(mx,ty-S*.24,S*.065,S*.115,0,0,7);g.fill();g.fillStyle='#ef8a1d';g.beginPath();g.ellipse(mx,ty-S*.21,S*.02,S*.05*ch*(.4+.6*c.luz),0,0,7);g.fill();
  /* Helena */
  const x=W*(cel?.6:.8),y=fy,u=S;const tr=(cor,lw,...p)=>{g.strokeStyle=cor;g.lineWidth=lw*u;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](x+a*u,y+b*u));g.stroke()};
  tr('#4a2415',.04,[.2,0],[.2,-.75]);tr('#4a2415',.04,[.2,-.3],[-.12,-.3],[-.14,0]);
  g.fillStyle='#b32f2a';g.beginPath();g.moveTo(x+.15*u,y-.28*u);g.quadraticCurveTo(x+.21*u,y-.6*u,x+.07*u,y-.73*u);g.quadraticCurveTo(x-.04*u,y-.7*u,x-.05*u,y-.55*u);g.quadraticCurveTo(x-.16*u,y-.46*u,x-.09*u,y-.36*u);g.lineTo(x-.28*u,y-.33*u);g.quadraticCurveTo(x-.33*u,y-.18*u,x-.31*u,y-.05*u);g.lineTo(x-.1*u,y-.05*u);g.lineTo(x+.02*u,y-.25*u);g.fill();
  g.fillStyle='#8f211f';g.beginPath();g.moveTo(x+.15*u,y-.28*u);g.quadraticCurveTo(x+.21*u,y-.6*u,x+.07*u,y-.73*u);g.quadraticCurveTo(x+.1*u,y-.45*u,x+.04*u,y-.27*u);g.fill();
  g.fillStyle='#2b1712';g.beginPath();g.ellipse(x-.25*u,y-.02*u,.09*u,.03*u,0,0,7);g.fill();
  tr('#b9805e',.05,[.05,-.6],[.06,-.43],[-.13,-.43]);
  g.fillStyle='#b9805e';g.beginPath();g.ellipse(x+.01*u,y-.82*u,.075*u,.09*u,.15,0,7);g.fill();g.beginPath();g.ellipse(x-.068*u,y-.81*u,.02*u,.016*u,0,0,7);g.fill();
  g.fillStyle='#2b1712';g.beginPath();g.ellipse(x+.045*u,y-.865*u,.09*u,.075*u,.35,0,7);g.fill();g.beginPath();g.arc(x+.13*u,y-.8*u,.05*u,0,7);g.fill();
  g.fillStyle='#fffdf6';g.beginPath();g.ellipse(x-.19*u,y-.46*u,.05*u,.035*u,0,0,7);g.fill();tr('#6d4b31',.011,[-.11,-.5],[-.25,-.42+Math.sin(t*3)*.012]);tr('#6d4b31',.011,[-.26,-.52],[-.13,-.41]);
  if(c.luz<1){g.fillStyle=`rgba(90,50,60,${.3*(1-c.luz)})`;g.fillRect(0,0,W,H)}
}
Cenas.guerra=(g,W,H,t,c,livro)=>{if(c.casa<.99)frente(g,W,H,t,c,livro);if(c.casa>.01){const m=g.getTransform();if(c.casa<.99){g.save();g.beginPath();g.arc(W*.5,H*.8,Math.hypot(W,H)*c.casa,0,7);g.clip();casa(g,W,H,t,c);g.restore()}else casa(g,W,H,t,c);g.setTransform(m)}};
Cenas.base.guerra=()=>({casa:0,tensao:0,vulto:0,luz:1,campo:0});

const noFront=s=>{s.a.casa=0;document.body.classList.remove('casa');Som.p.casa=0};
const emCasa=s=>{s.a.casa=1;document.body.classList.add('casa');Som.p.casa=1};
const guerra={titulo:'Carta para Helena',emocao:'Espera',tempo:'7 minutos',finais:3,
  frase:'Ele, na neve, com uma carta fechada. Ela, em casa, com dois pratos na mesa.',
  estado:()=>({carta:{}}),inicia:()=>{},
  nos:{
    inicio:{entra:noFront,linhas:['Itália, dezembro de 1944. {frio|Dezoito graus abaixo de zero.}','Antônio nunca tinha visto neve. Em São João del-Rei, branco era só a cal das igrejas.','No bolso ele tem uma carta de Helena, que chegou hoje. {cresce|Ainda fechada.}','Do outro lado do vale, atiram em qualquer coisa que brilhe. {treme|Um fósforo basta.}'],
      gesto:{tipo:'opcoes',ops:[{t:'Riscar um fósforo. Só um segundo.',vai:'fosforo',tensao:1},{t:'Deixar para ler amanhã, com luz.',vai:'amanha',tensao:.3},{t:'Abrir no escuro e ler com os dedos.',vai:'dedos',tensao:.1}]}},
    fosforo:{entra:s=>{s.v.leu=1},linhas:['Um segundo. Ele lê uma linha só:',{t:'“Antônio, vai ser em maio. Você vai ser pai.”',c:'fala'},'Ele se vira, rindo, para contar ao Zé Mineiro.'],vai:'tiro'},
    tiro:{ferir:'tiro',entra:s=>{s.v.ze=1},linhas:['O fósforo ainda estava aceso.','{frio|O tiro era para ele. Acertou o Zé.}'],vai:'casa1'},
    amanha:{linhas:['{sussurra|Amanhã,} ele pensa. Amanhã tem luz.','Ao lado, encolhido, Zé Mineiro ri baixinho:',{t:'“Faz bem. Homem com carta pra ler não morre.”',c:'fala'}],vai:'casa1'},
    dedos:{entra:s=>{s.v.dedos=1},linhas:['Papel. Mais papel. E, no fundo do envelope, uma coisa de lã, menor que o polegar.','Ele demora. Vira do avesso. Enfia a ponta do dedo. {cresce|É um sapatinho.}','Antônio morde a luva para o Zé Mineiro {sussurra|não ouvir.}'],vai:'casa1'},
    casa1:{entra:emCasa,linhas:['São João del-Rei. A mesma noite, e faz calor.','Helena põe dois pratos na mesa. Ele embarcou em setembro. {sussurra|Ela não conseguiu parar.}','O rádio diz o nome de cada cidade da Itália. Nunca o nome dos homens.','Ela põe a mão na barriga e espera a resposta. {frio|Carta de mar demora dois meses.}'],vai:'ordem'},
    ordem:{entra:s=>{noFront(s);s.a.tensao=.3},linhas:s=>['De madrugada vem a ordem: abrir caminho até o pé do morro. O campo está {treme|minado.}',s.v.ze?'Antônio vai na frente. {frio|Atrás dele, o lugar do Zé continua vazio.}':'Antônio vai na frente. Zé Mineiro pisa onde ele pisar.'],
      gesto:{tipo:'campo',dica:'Passe a mão sobre a neve e espere. Onde o coração disparar, não pise.',sim:'passou',nao:'mina'}},
    passou:{linhas:['O último passo. Chão firme.','Ninguém respira. {cresce|Depois todos respiram.}'],vai:'papel'},
    mina:{ferir:'mina',entra:s=>{s.v.mao=s.v.ze;s.v.ze=1},linhas:s=>s.v.mao?['A neve sobe. {lenta|Demora muito para descer.}','Antônio procura a mão direita. {frio|Vai ter que escrever com a outra.}']:['{sussurra|Clique.}','Zé Mineiro empurra Antônio antes de entender o que está fazendo.','{frio|Depois, só a neve caindo. E ela está quente.}'],vai:'papel'},
    papel:{linhas:['Faltam quatro horas para o ataque. O capelão passa recolhendo as cartas.','{sussurra|Todo mundo sabe o que isso quer dizer.}'],
      gesto:{tipo:'carta',dica:'O papel é pequeno e a censura corta o resto. Risque duas frases que Helena não vai ler.',vai:'subida'}},
    subida:{linhas:['Doze de dezembro. Monte Castello. Neblina até o joelho.','Ele sobe contando os passos, como Helena conta os pontos do tricô. {lenta|Um. Dois. Três. Quatro.}','No vinte e sete, {apaga|ele perde a conta.}'],vai:'janeiro'},
    janeiro:{ferir:'branco',entra:s=>{emCasa(s);s.a.vulto=1},linhas:['Janeiro. Helena tricota o outro pé do sapatinho.',{t:'Batem na porta.',c:'grande'},'Pelo vidro, ela vê {frio|um quepe.}'],
      gesto:{tipo:'limiar',dica:'Enquanto ela não abrir, ele está vivo.',botao:'Abrir a porta',memorias:['O bolo ainda está no forno. Ele está vivo.','Ela alisa a toalha da mesa, bem devagar. Ele está vivo.','Ela lembra da estação, da chuva, do chapéu dele voando, dos dois correndo atrás. Ele está vivo.','Ela recomeça a carreira de pontos. Se não errar nenhum, é engano. Ele está vivo.','Batem de novo. Mais baixo.'],vai:'telegrama'}},
    telegrama:{ferir:'porta',entra:s=>{s.a.vulto=0;s.a.luz=.3},linhas:[{t:'LAMENTO COMUNICAR FALECIMENTO EM COMBATE SOLDADO ANTONIO REZENDE PT',c:'tele'},'O rapaz do quepe tem dezenove anos e decorou o que dizer no caminho. {frio|Mesmo assim, erra.}','Helena agradece. Oferece bolo. De noite, põe a mesa. {apaga|Dois pratos.}'],vai:'fevereiro'},
    fevereiro:{entra:s=>{s.a.luz=1;Som.sino(523)},linhas:['Em fevereiro, o carteiro sobe a ladeira correndo.','Um envelope da Itália. {cresce|A letra do Antônio.}','Helena grita, ri, acorda a rua inteira. {cresce|Está vivo! Foi engano! Está vivo!}'],vai:'data'},
    data:{entra:s=>{s.a.luz=.5;Som.silencio(4)},linhas:['Aí ela vê a data.',{t:'{lenta|11 de dezembro.}',c:'grande'},'{frio|A carta só demorou mais que a morte.}'],vai:'luz'},
    luz:{entra:s=>{s.a.luz=.8},linhas:[],gesto:{tipo:'contraluz',dica:'Tem duas frases riscadas. Segure a carta contra o lampião.',vai:'lida'}},
    lida:{linhas:s=>['Ela lê até o papel amolecer.',!s.carta.volto?'Ele tinha escrito {cresce|eu volto.} E riscou. {frio|Não quis mentir para ela.}':!s.carta.outro?'Ele tinha pedido que ela fosse feliz com outro. E riscou. {frio|Não conseguiu.}':'O que ele mais sentia, ele riscou. {frio|Achou que ela já soubesse.}'],vai:'maio'},
    maio:{entra:s=>{s.a.luz=1},linhas:s=>['Maio. A guerra acaba numa terça-feira, e todos os sinos de São João tocam juntos.','Debaixo dos sinos, {cresce|nasce uma menina.}',s.v.ze?'No mesmo mês, o correio traz as coisas dele numa caixa pequena.':'No mesmo mês, um homem de muletas aparece na porta. É o Zé Mineiro. Ele trouxe as coisas do Antônio, {sussurra|para não vir pelo correio.}'],vai:s=>s.v.leu?'fLeu':s.v.dedos?'fDedos':'fFechada'},
    fLeu:{linhas:s=>['Dentro, a carta dela, amassada de tanto ser dobrada. Uma linha só está chamuscada pelo fósforo:',{t:'“Você vai ser pai.”',c:'fala'},'{frio|Ele tinha beijado o papel ali até apagar a tinta.}',eco(s)],gesto:{tipo:'fim',id:'segundo',titulo:'Um segundo de luz',texto:'Ele foi pai por uma noite. Foi o tempo que teve.'}},
    fFechada:{linhas:s=>['Dentro, a carta dela, que atravessou o mar duas vezes.','{lenta|Ainda fechada.}','Helena lê em voz alta para a menina, no lugar dele: {cresce|você vai ser pai.}',eco(s)],gesto:{tipo:'fim',id:'fechada',titulo:'Ainda fechada',texto:'Ele deixou para ler quando tivesse luz. Nunca soube que tinha uma filha.'}},
    fDedos:{linhas:s=>['Na caixa não tem carta nenhuma. Só um bilhete do capelão:',{t:'“Foi enterrado com a mão fechada. Ninguém teve coragem de abrir. Parecia segurar um pouco de lã.”',c:'fala'},'No berço, a menina chuta o ar. {lenta|Um pé calçado.} {frio|O outro, não.}',eco(s)],gesto:{tipo:'fim',id:'la',titulo:'Um pé de lã',texto:'Ele nunca viu a filha. Morreu de mão dada com ela.'}}
  }};
/* a última frase depende do que ele deixou escrito na carta */
function eco(s){return s.carta.volto?'Todo dia, às seis, Helena leva a menina até a estação. {apaga|Ele prometeu.}':s.carta.outro?'Ela nunca se casou de novo. {apaga|Foi o único pedido dele que não cumpriu.}':'Quando a menina tem medo do trovão, Helena conta: seu pai também tinha medo. {apaga|E só contou para mim.}'}
const antes={...HISTORIAS};for(const k in antes)delete HISTORIAS[k];Object.assign(HISTORIAS,{guerra},antes);
}
