/* CORREIO ELEGANTE: uma festa junina, um bilhete anônimo e muita vergonha. */
{
const rnd=s=>()=>(s=s*16807%2147483647)/2147483647;
const gotas=(()=>{const r=rnd(43);return Array.from({length:130},()=>[r(),r(),r()])})();
const BT=.6; /* segundos por batida */
const FLAG=['#ffd21f','#ff4f7b','#35d07f','#ff8a1f','#fff6e0'];

Cenas.baile=(g,W,H,t,c,livro)=>{
  const cel=W<700,banda=!livro&&W>H*1.2,q=g.createLinearGradient(0,0,0,H*.85);q.addColorStop(0,'#101f6e');q.addColorStop(1,'#2d5bd0');g.fillStyle=q;g.fillRect(0,0,W,H);
  const r=rnd(8);g.fillStyle='#fff6e0';for(let i=0;i<40;i++){g.globalAlpha=(.4+.4*Math.sin(t*2+i))*(1-c.chuva);g.beginPath();g.arc(r()*W,r()*H*.55,1+r()*1.2,0,7);g.fill()}g.globalAlpha=1;
  const pulso=Math.abs(Math.sin(Math.PI*(performance.now()/1000-(Som.p.t0||0)/1000)/BT));
  /* bandeirinhas */
  const corda=(y0,barriga,n,tam,f)=>{const p=k=>[k*W*1.06-W*.03,y0+Math.sin(k*Math.PI)*barriga+Math.sin(t*1.4+k*9+f)*3];g.strokeStyle='#fff6e0';g.lineWidth=1.6;g.beginPath();for(let i=0;i<=30;i++)g[i?'lineTo':'moveTo'](...p(i/30));g.stroke();for(let i=0;i<n;i++){const[x,y]=p((i+.5)/n);g.save();g.translate(x,y);g.rotate(Math.sin(t*2.2+i+f)*.16*(1+c.chuva));g.fillStyle=FLAG[(i+f)%5];g.beginPath();g.moveTo(-tam*.5,0);g.lineTo(tam*.5,0);g.lineTo(tam*.5,tam*1.25);g.lineTo(0,tam*.85);g.lineTo(-tam*.5,tam*1.25);g.fill();g.restore()}};
  const tam=Math.max(13,Math.min(W,H)*(livro?.032:.06)),n=Math.max(6,Math.round(W/(tam*1.75)));
  if(livro)corda(H*.075,H*.02,n,tam,0);else{const y=banda?H*.66:H*.5;corda(y,H*.035,n,tam,0);corda(y+tam*2,H*.04,n,tam,3)}
  /* chão, barracas */
  const chao=H*(livro?.84:.87);g.fillStyle='#a8452a';g.fillRect(0,chao,W,H);g.fillStyle='#8d351f';for(let i=0;i<26;i++){g.beginPath();g.ellipse(r()*W,chao+r()*(H-chao),14+r()*26,3+r()*3,0,0,7);g.fill()}
  const u=livro?(cel?H*.2:Math.min(H*.36,W*.23)):banda?H*.56:Math.min(H*.3,W*.55);
  const barraca=(x,w,a,b)=>{const h=w*.82,y=chao;g.fillStyle='#6b2717';g.fillRect(x-w*.46,y-h*.42,w*.92,h*.42);g.fillStyle='#ffe2a0';g.fillRect(x-w*.42,y-h*.72,w*.84,h*.3);g.fillStyle='#4d1a10';g.fillRect(x-w*.46,y-h*.75,w*.04,h*.75);g.fillRect(x+w*.42,y-h*.75,w*.04,h*.75);for(let i=0;i<6;i++){g.fillStyle=i%2?a:b;g.beginPath();g.moveTo(x-w*.4+i*w*.8/6,y-h);g.lineTo(x-w*.4+(i+1)*w*.8/6,y-h);const l=x-w*.52+i*w*1.04/6,d=w*1.04/6;g.lineTo(l+d,y-h*.68);g.arc(l+d/2,y-h*.68,d/2,0,Math.PI);g.fill()}};
  const lv=livro&&!cel;if(livro)barraca(W*(cel?.16:.1),u*(cel?.6:.48),'#ff4f7b','#fff6e0');if(lv)barraca(W*.32,u*.42,'#35d07f','#fff6e0');
  /* fogueira */
  const fx=W*(livro?(cel?.42:.54):banda?.62:.2),fy=chao+(H-chao)*.35,fu=u*.42,fg=1-c.chuva*.85;
  if(fg>.2){const h=g.createRadialGradient(fx,fy-fu*.4,0,fx,fy-fu*.4,fu*3);h.addColorStop(0,`rgba(255,170,50,${.5*fg})`);h.addColorStop(1,'rgba(255,170,50,0)');g.fillStyle=h;g.fillRect(fx-fu*3,fy-fu*3.4,fu*6,fu*6)}
  g.lineCap='round';g.lineWidth=fu*.17;for(const[a,b,cor]of[[-.5,.5,'#5a2413'],[.5,-.5,'#6f3018'],[-.3,.2,'#5a2413']]){g.strokeStyle=cor;g.beginPath();g.moveTo(fx+a*fu,fy);g.lineTo(fx+b*fu*.5,fy-fu*.5);g.stroke()}
  const ch=(w,h,cor,f)=>{g.fillStyle=cor;g.beginPath();g.moveTo(fx-w*fu,fy-fu*.05);g.bezierCurveTo(fx-w*fu*1.2,fy-h*fu*.5,fx-w*fu*.1,fy-h*fu*.5,fx+Math.sin(t*6+f)*fu*.07,fy-h*fu*(1+Math.sin(t*9+f)*.06));g.bezierCurveTo(fx+w*fu*.2,fy-h*fu*.5,fx+w*fu*1.2,fy-h*fu*.4,fx+w*fu,fy-fu*.05);g.fill()};
  ch(.42,1.35*fg,'#ff6a1a',0);ch(.28,.95*fg,'#ffb21f',2);ch(.14,.55*fg,'#fff0a8',4);
  if(c.chuva>.3){g.fillStyle='rgba(225,232,245,.3)';for(let i=0;i<4;i++){const k=(t*.3+i*.25)%1;g.beginPath();g.arc(fx+Math.sin(t+i)*10,fy-fu*.4-k*u*.8,fu*(.14+k*.25),0,7);g.fill()}}
  /* as duas pessoas */
  const gente=(x,lado,cam,calca,chapeu,pele,f)=>{const pulo=c.danca*pulso*u*.07,inc=c.danca*Math.sin(Math.PI*(performance.now()/1000)/BT/2+f)*.09;g.save();g.translate(x,chao+(H-chao)*.42-pulo);g.rotate(inc);g.scale(lado,1);const R=(a,b,w,h,cor)=>{g.fillStyle=cor;g.fillRect(a*u,b*u,w*u,h*u)};
    g.fillStyle='rgba(60,15,5,.3)';g.beginPath();g.ellipse(0,pulo,u*.2,u*.03,0,0,7);g.fill();
    R(-.1,-.36,.085,.34,calca);R(.02,-.36,.085,.34,calca);R(-.11,-.03,.12,.035,'#3a1710');R(.02,-.03,.12,.035,'#3a1710');R(-.095,-.18,.05,.05,'#ffd21f');
    g.save();g.beginPath();g.roundRect(-.13*u,-.68*u,.26*u,.35*u,.05*u);g.clip();R(-.13,-.68,.26,.35,cam);g.globalAlpha=.4;for(let i=0;i<4;i++){R(-.13+i*.075,-.68,.026,.35,'#14081e');R(-.13,-.66+i*.09,.26,.026,'#14081e')}g.globalAlpha=1;g.restore();
    g.strokeStyle=cam;g.lineWidth=.075*u;g.beginPath();g.moveTo(.09*u,-.62*u);g.lineTo((.2+.07*c.danca)*u,(-.5-.1*c.danca)*u);g.stroke();g.beginPath();g.moveTo(-.1*u,-.62*u);g.lineTo(-.17*u,-.42*u);g.stroke();
    g.fillStyle=pele;g.beginPath();g.arc((.22+.07*c.danca)*u,(-.49-.11*c.danca)*u,.035*u,0,7);g.arc(-.17*u,-.4*u,.035*u,0,7);g.fill();g.beginPath();g.arc(.01*u,-.79*u,.105*u,0,7);g.fill();g.fillStyle='#2a0f14';g.beginPath();g.arc(.065*u,-.8*u,.013*u,0,7);g.fill();g.strokeStyle='#2a0f14';g.lineWidth=.012*u;g.beginPath();g.arc(.055*u,-.765*u,.035*u,.2,1.9);g.stroke();g.fillStyle='rgba(255,79,123,.55)';g.beginPath();g.arc(.03*u,-.75*u,.026*u*(1+c.tensao),0,7);g.fill();
    g.fillStyle=chapeu;g.beginPath();g.ellipse(0,-.87*u,.19*u,.035*u,-.07,0,7);g.fill();g.beginPath();g.roundRect(-.085*u,-1.0*u,.17*u,.14*u,[.06*u,.06*u,0,0]);g.fill();R(-.085,-.9,.17,.025,'#ff4f7b');g.restore()};
  const px=W*(livro?(cel?.66:.8):banda?.84:.62),sep=u*(.27+(cel&&livro?.2:.36)*(1-c.perto));
  if(livro&&c.perto>.6&&c.chuva>.3){const w=u*1.15,y=chao+(H-chao)*.42-u*1.17;g.fillStyle='#ffd21f';g.beginPath();g.moveTo(px-w*.62,y+u*.12);g.quadraticCurveTo(px,y-u*.2,px+w*.62,y+u*.12);g.quadraticCurveTo(px,y+u*.0,px-w*.62,y+u*.12);g.fill();g.strokeStyle='#4d1a10';g.lineWidth=u*.025;for(const d of[-.6,.6]){g.beginPath();g.moveTo(px+w*d,y+u*.1);g.lineTo(px+w*d,chao+(H-chao)*.4);g.stroke()}}
  gente(px-sep,1,'#ff8a1f','#28408f','#e8bf6a','#8f5638',0);gente(px+sep,-1,'#e8315d','#234a3a','#d9a648','#c98a5e',1.6);
  if(c.chuva>.02){g.strokeStyle=`rgba(210,228,255,${.5*c.chuva})`;g.lineWidth=1.5;g.beginPath();for(const[a,b,s]of gotas){const py=((b+t*(1+s*.5))%1)*H,x=(((a-t*.03)%1)+1)%1*W;g.moveTo(x,py);g.lineTo(x-3,py+17+s*11)}g.stroke()}
};
Cenas.base.baile=()=>({danca:.6,chuva:0,perto:.75,tensao:0});

Som.mundos.baile=({ac,amb})=>{
  /* forró: zabumba, triângulo e sanfona, presos à mesma batida do jogo de dança */
  Som.p.chuva=0;Som.p.t0=performance.now()+300;let n=0,ref=Som.p.t0;const passo=BT*1000/4,mel=[392,0,392,440,493.88,0,440,392,329.63,0,329.63,392,440,0,0,0,440,0,440,493.88,523.25,0,493.88,440,392,0,369.99,440,392,0,0,0],bx=[98,98,110,73.42];
  const tm=setInterval(()=>{if(ref!==Som.p.t0){ref=Som.p.t0;n=0}while(performance.now()>=ref+n*passo){const v=1-Som.p.chuva*.75,k=n%4,f=mel[(n>>1)%mel.length];
      if(k===0)Som.nota(n%8?96:78,.2,.42*v,'sine',amb,46);if(k===3)Som.nota(210,.06,.14*v,'triangle',amb,120);Som.nota(5200,k===2?.16:.04,(k===2?.026:.011)*v,'square',amb);
      if(n%2===0&&f){Som.nota(f,.26,.032*v,'sawtooth',amb);Som.nota(f*1.005,.26,.028*v,'square',amb);Som.nota(f/2,.24,.02*v,'sawtooth',amb)}if(k===0)Som.nota(bx[(n>>4)%4],.4,.1*v,'triangle',amb);n++;if(performance.now()-ref-n*passo>1000)n=Math.ceil((performance.now()-ref)/passo)}},20);
  return()=>clearInterval(tm);
};

const A=['Seu sorriso','Seu chapéu torto','Sua risada de porquinho'],B=['ilumina','derrete','assusta'],C=['o meu coração.','esta festa.','as galinhas.'];
HISTORIAS.baile={titulo:'Correio elegante',emocao:'Paixão',tempo:'4 minutos',finais:4,
  frase:'Noite de São João. Um bilhete sem assinatura e onze passos até Dani.',
  estado:()=>({bilhete:''}),inicia:s=>{s.a.danca=s.c.danca=.25;s.a.perto=s.c.perto=0},
  nos:{
    inicio:{linhas:['Noite de São João. Cheiro de milho, de fogueira {sussurra|e de pipoca queimada.}','Do outro lado do arraial, de camisa xadrez e chapéu torto, {cresce|está Dani.}','Você ensaiou a semana inteira uma frase linda. {cai|Esqueceu tudo.}','Sobrou o correio elegante: um bilhete sem assinatura, entregue por uma criança que cobra um real.'],gesto:{tipo:'bilhete',dica:'Toque nas palavras para trocar.',vai:'leu'}},
    leu:{linhas:s=>[{t:'“'+s.bilhete+'”',c:'fala'},s.v.tom<2?'Dani lê, fica da cor da bandeirinha e guarda o bilhete no bolso da camisa. {cresce|No da esquerda.}':s.v.tom<4?'Dani lê duas vezes. Ri. Olha em volta, {cresce|procurando quem foi.}':'Dani lê e {treme|cospe o quentão.} Ri tanto que precisa se apoiar na barraca da pamonha.','Você se esconde atrás de um espantalho. {sussurra|Era o padre.}'],vai:'quadrilha'},
    quadrilha:{entra:s=>{s.a.danca=.7},linhas:['A sanfona puxa. Alguém berra: {grita|olha a quadrilha!}','Os pares se formam. Dani está sem par. Suas pernas vão {lenta|sem pedir licença.}'],gesto:{tipo:'ritmo',dica:'Toque quando o anel encostar no círculo.',sim:'dancou',nao:'pisou'}},
    dancou:{entra:s=>{s.a.perto=1;s.a.danca=1;Som.sino(659)},linhas:['Dois pra lá, dois pra cá. {cresce|O chão some.}','Dani gira, volta, e a mão encaixa na sua como se vocês tivessem ensaiado.','Ninguém aqui ensaiou nada. {sussurra|Você está suando até no cotovelo.}'],vai:'chuva'},
    pisou:{ferir:'tropeco',entra:s=>{s.a.perto=1;s.a.danca=.3},linhas:[{t:'{grita|Crec.}',c:'grande'},'Era o pé de Dani.',{t:'“É assim que você tira alguém pra dançar?”',c:'fala'},'Dani está mancando. {cresce|E, sabe-se lá por quê, rindo.}'],vai:'chuva'},
    chuva:{entra:s=>{s.a.danca=.6},linhas:['{grita|Olha a chuva!} berra o marcador. {cresce|É mentira!} respondem todos.','{frio|Não era.}'],vai:'lona'},
    lona:{entra:s=>{s.a.chuva=1;s.a.danca=0;s.a.perto=1;Som.p.chuva=1;Som.golpe()},linhas:['Cai o mundo. O arraial corre. Vocês dois vão parar embaixo da mesma lona, {aperta|que é pequena.}','Dani tira do bolso o bilhete molhado e olha bem para você.',{t:'“Você sabe quem escreveu isto aqui?”',c:'fala'}],
      gesto:{tipo:'coragem',ops:[{t:'“Fui eu.”',foge:3,vai:'fui'},{t:'“Se eu disser que fui eu, você ri?”',vai:'ri'},{t:'“Acho que foi o Zé da Pamonha.”',vai:'ze'}]}},
    fui:{entra:s=>{s.a.tensao=1;Som.sino(784)},linhas:['Saiu. {cresce|Saiu!} Você disse em voz alta.','Dani não fala nada. Só vira o bilhete. No verso tem outra letra, escrita antes da chuva:',{t:'“Eu vi você escrevendo. Torci para ser pra mim.”',c:'fala'}],gesto:{tipo:'fim',id:'verso',titulo:'No verso',texto:'A chuva durou vinte minutos. O resto ainda não acabou.'}},
    ri:{entra:s=>{s.a.tensao=1;Som.sino(659)},linhas:[{t:'“Rio.”',c:'fala'},'E ri. Ri de jogar a cabeça para trás, {cresce|com a risada de porquinho e tudo.}','Mas, enquanto ri, {lenta|pega na sua mão.} E a chuva já parou faz tempo.'],gesto:{tipo:'fim',id:'lona',titulo:'A lona era pequena',texto:'Nenhum dos dois reparou que já dava para sair.'}},
    ze:{ferir:'tropeco',linhas:['Dani olha para a barraca. O Zé da Pamonha tem setenta e quatro anos. {cresce|Ele acena.}',{t:'“Ah. Que pena.”',c:'fala'},'Que pena. {treme|Que PENA?}','A chuva para. Dani vai embora {frio|bem devagar, como quem dá tempo.}'],gesto:{tipo:'coragem',ops:[{t:'“FUI EU!”',foge:2,vai:'grito'},{t:'Ano que vem eu falo.',vai:'ano'}]}},
    grito:{entra:s=>{s.a.chuva=0;Som.p.chuva=0;s.a.danca=1},linhas:[{t:'{grita|Fui eu!}',c:'grande'},'A festa inteira para. A sanfona para. {sussurra|Até as galinhas.}','Dani volta correndo pela lama e escorrega no último metro. Você segura. {cai|Caem os dois.}'],gesto:{tipo:'fim',id:'lama',titulo:'Lama até o joelho',texto:'É a foto de vocês dois que fica na geladeira até hoje.'}},
    ano:{entra:s=>{s.a.perto=0;s.a.danca=0;s.a.chuva=0;Som.p.chuva=.7},linhas:s=>['No outro ano tem festa de novo. Tem milho, tem fogueira, tem pipoca queimada.','Dani veio. {frio|De mãos dadas com alguém que falou.}','No bolso do seu casaco, o rascunho ainda está lá:',{t:'“'+s.bilhete+'”',c:'fala'}],gesto:{tipo:'fim',id:'ano',titulo:'Ano que vem',texto:'Coragem também tem prazo de validade.'}}
  },
  ferir:{async tropeco(k){Som.golpe();for(let i=0;i<4;i++)setTimeout(()=>Som.nota(300-i*45,.22,.16,'square',undefined,120),i*110);Som.silencio(1.6);Som.vibra([120,60,120]);k.treme();k.despenca(260);await k.espera(1300)}},
  gestos:{
    bilhete(g,k){const f=k.cria('div','cordel'),e=k.botao('acao','Mandar o bilhete'),i=[Math.random()*3|0,Math.random()*3|0,Math.random()*3|0];
      [A,B,C].forEach((l,n)=>{const b=k.botao('troca',l[i[n]]);b.onclick=ev=>{ev.stopPropagation();i[n]=(i[n]+1)%3;b.textContent=l[i[n]];Som.letra('raiva');if(b.animate)b.animate([{transform:'rotateX(80deg)'},{transform:'none'}],{duration:220})};f.append(b)});
      e.onclick=ev=>{ev.stopPropagation();if(!k.livre())return;const s=k.s();s.bilhete=[A[i[0]],B[i[1]],C[i[2]]].join(' ');s.v.tom=i[0]+i[1]+i[2];k.ir(g.vai)};for(const x of k.linhas.children)x.classList.add('velha');k.linhas.append(f);k.gesto.append(k.cria('p','dica',g.dica),e);k.rolar()},
    /* dança: doze batidas */
    ritmo(g,k){document.body.classList.add('procura');const b=k.botao('tambor','Passo!'),p=k.cria('p','conta-passos','Prepara…');k.achados.append(p,b);k.gesto.append(k.cria('p','dica',g.dica));b.focus({preventScroll:true});
      const N=12,t0=performance.now()+BT*4000;Som.p.t0=performance.now();Som.p.t0=t0-BT*4000;let foi=false,certo=0;const usado=new Set(),s=k.s();
      const bate=e=>{if(e.type==='keydown'&&(e.repeat||!/^( |Enter)$/.test(e.key)))return;e.preventDefault();e.stopPropagation();if(foi)return;const x=(performance.now()-t0)/(BT*1000),n=Math.round(x),bom=Math.abs(x-n)<.3&&n>=0&&n<N&&!usado.has(n);if(n>=0&&n<N)usado.add(n);else return;if(bom)certo++;p.textContent=bom?(n>>1)%2?'Dois pra cá':'Dois pra lá':'Ai!';b.classList.remove('bom','ruim');void b.offsetWidth;b.classList.add(bom?'bom':'ruim');s.a.perto=certo/N;if(!bom)Som.nota(140,.15,.2,'square',undefined,70);else Som.nota(784,.12,.08,'triangle')};
      b.addEventListener('pointerdown',bate);b.addEventListener('keydown',bate);b.onclick=e=>e.stopPropagation();
      const para=k.relogio(()=>{if(foi)return;const x=(performance.now()-t0)/(BT*1000);b.style.setProperty('--f',1-((x%1)+1)%1);if(x<0)p.textContent=['Vai!','Um…','Dois…','Três…'][Math.min(3,Math.floor(-x))]||'Prepara…';if(x>N){foi=true;k.ir(certo>=7?g.sim:g.nao)}});
      return()=>{foi=true;para()}},
    /* a frase certa foge de você */
    coragem(g,k){const d=k.cria('div','opcoes'),s=k.s(),medo=['“Fu…”','“Fui… ali.”','“F… frio, né?”'];for(const o of g.ops){const b=k.botao('',o.t);let n=o.foge||0,ult=0;
        const foge=()=>{n--;ult=performance.now();Som.nota(520+n*90,.14,.09,'triangle',undefined,900);b.textContent=n>0||o.t.length>9?medo[n%3]:o.t;if(!n)b.textContent=o.t;b.style.transform=n?`translate(${(n%2?1:-1)*30+60}px,${n%2?-6:6}px) rotate(${n%2?3:-3}deg)`:'none';s.a.tensao=1;setTimeout(()=>{b.textContent=o.t},900)};
        b.onclick=e=>{e.stopPropagation();if(!k.livre())return;if(n>0){foge();return}if(performance.now()-ult<250)return;k.ir(o.vai)};d.append(b)}
      k.linhas.append(d);k.rolar();if(g.ops[0].foge)k.gesto.append(k.cria('p','dica','A frase certa é tímida. Insista.'))}
  }
};
/* ordem na capa: alterna climas para ninguém sair só chorando */
const ordem=['guerra','baile','medo','farol','saudade','raiva'],tudo={...HISTORIAS};for(const k in tudo)delete HISTORIAS[k];for(const k of ordem)HISTORIAS[k]=tudo[k];
}
