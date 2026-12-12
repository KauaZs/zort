/* CANAL DEZESSEIS: um farol, uma tempestade, uma voz no rádio. */
{
const rnd=s=>()=>(s=s*16807%2147483647)/2147483647;
const chuva=(()=>{const r=rnd(71);return Array.from({length:120},()=>[r(),r(),r()])})();
/* carta náutica do minijogo, em frações da tela */
const PORTO=[.13,.74],LARGADA=[.88,.26],PEDRAS=[[.72,.4],[.6,.24],[.58,.6],[.45,.44],[.43,.76],[.31,.58],[.28,.36],[.74,.68]];

function mar(g,W,H,t,c,livro){
  const cel=W<700,banda=!livro&&W>H*1.2,q=g.createLinearGradient(0,0,0,H*.7);
  q.addColorStop(0,'#03262b');q.addColorStop(1,'#1b6f6a');g.fillStyle=q;g.fillRect(0,0,W,H);
  if(c.manha>.01){const m=g.createLinearGradient(0,H*.3,0,H*.72);m.addColorStop(0,'rgba(255,170,130,0)');m.addColorStop(1,`rgba(255,160,125,${.75*c.manha})`);g.fillStyle=m;g.fillRect(0,0,W,H*.75)}
  /* nuvens */
  g.fillStyle='rgba(2,28,33,.5)';const r=rnd(19);for(let i=0;i<9;i++){const x=((r()+t*.006*(1+r()))%1.3-.15)*W,y=H*(.02+r()*.2),w=W*.12+H*.16;for(let k=0;k<4;k++){g.beginPath();g.ellipse(x+k*w*.3,y+Math.sin(k*2)*w*.06,w*.28,w*.13,0,0,7);g.fill()}}
  const u=livro?(cel?H*.27:Math.min(H*.56,W*.36)):banda?H*.78:Math.min(H*.52,W*1.05),x=W*(livro?(cel?.72:.81):banda?.82:.6),y=H*(livro?.82:.86);
  /* facho que varre */
  const a=Math.sin(t*.5),lx=x,ly=y-u*.86,cmp=Math.max(W,H)*1.1;
  if(c.luz>.02){g.save();g.beginPath();g.rect(0,0,W,H);g.clip();for(const d of[-1,1]){const ang=(d<0?Math.PI:0)+a*.28*d,ab=.1*(.45+.55*Math.abs(Math.cos(t*.5)));const f=g.createLinearGradient(lx,ly,lx+Math.cos(ang)*cmp,ly+Math.sin(ang)*cmp);f.addColorStop(0,`rgba(255,246,196,${.62*c.luz})`);f.addColorStop(1,'rgba(255,246,196,0)');g.fillStyle=f;g.beginPath();g.moveTo(lx,ly);g.lineTo(lx+Math.cos(ang-ab)*cmp,ly+Math.sin(ang-ab)*cmp);g.lineTo(lx+Math.cos(ang+ab)*cmp,ly+Math.sin(ang+ab)*cmp);g.fill()}g.restore()}
  const onda=(by,amp,cor,v,cris)=>{g.fillStyle=cor;g.beginPath();g.moveTo(0,H);const p=xx=>by+Math.sin(xx/W*(banda?9:7)+t*v)*amp+Math.sin(xx/W*17-t*v*1.4)*amp*.4;for(let i=0;i<=W+14;i+=14)g.lineTo(i,p(i));g.lineTo(W+14,H);g.fill();if(cris){g.strokeStyle='rgba(205,242,232,.5)';g.lineWidth=2;for(let k=0;k<7;k++){const s=((k*.157+t*.02)%1)*W;g.beginPath();for(let i=0;i<W*.07;i+=6)g[i?'lineTo':'moveTo'](s+i,p(s+i)+4);g.stroke()}}};
  const am=H*(.012+.014*c.tensao);onda(H*.7,am*.7,'#13524f',.7);
  if(c.barco>.02){const bx=W*(livro?(cel?.2:.6):.2),by=H*.72+Math.sin(t*1.3)*am*1.4;g.globalAlpha=c.barco;g.fillStyle='#062f33';g.beginPath();g.moveTo(bx-u*.07,by-u*.02);g.lineTo(bx+u*.07,by-u*.02);g.lineTo(bx+u*.045,by+u*.025);g.lineTo(bx-u*.045,by+u*.025);g.fill();g.fillRect(bx-1.5,by-u*.11,3,u*.1);const h=g.createRadialGradient(bx,by-u*.12,0,bx,by-u*.12,u*.1);h.addColorStop(0,'rgba(150,215,255,.95)');h.addColorStop(.2,'rgba(120,195,255,.5)');h.addColorStop(1,'rgba(120,195,255,0)');g.fillStyle=h;g.fillRect(bx-u*.1,by-u*.22,u*.2,u*.2);g.globalAlpha=1}
  onda(H*.76,am,'#0f4547',1,1);
  /* ilha e torre */
  g.fillStyle='#0a2b2e';g.beginPath();g.moveTo(x-u*.62,y+u*.16);g.quadraticCurveTo(x-u*.42,y-u*.03,x-u*.2,y-u*.02);g.lineTo(x+u*.2,y-u*.04);g.quadraticCurveTo(x+u*.44,y,x+u*.66,y+u*.16);g.fill();
  g.fillStyle='#174a49';g.beginPath();g.moveTo(x-u*.42,y+u*.06);g.quadraticCurveTo(x-u*.3,y-u*.01,x-u*.14,y-u*.01);g.lineTo(x-u*.2,y+u*.08);g.fill();
  const lado=k=>u*(.115-.045*k);const n=6,h=u*.76;for(let i=0;i<n;i++){const k=i/n,k2=(i+1)/n;g.fillStyle=i%2?'#f6efe2':'#d8382c';g.beginPath();g.moveTo(x-lado(k),y-h*k);g.lineTo(x+lado(k),y-h*k);g.lineTo(x+lado(k2),y-h*k2);g.lineTo(x-lado(k2),y-h*k2);g.fill()}
  g.fillStyle='rgba(3,38,43,.34)';g.beginPath();g.moveTo(x+lado(0)*.25,y);g.lineTo(x+lado(0),y);g.lineTo(x+lado(1),y-h);g.lineTo(x+lado(1)*.25,y-h);g.fill();
  g.fillStyle='#ffd980';for(const k of[.36,.62])g.fillRect(x-u*.016,y-h*k,u*.03,u*.045);g.fillStyle='#0a2b2e';g.beginPath();g.moveTo(x-u*.032,y);g.lineTo(x-u*.032,y-u*.075);g.arc(x,y-u*.075,u*.032,Math.PI,0);g.lineTo(x+u*.032,y);g.fill();
  g.fillStyle='#0c3437';g.fillRect(x-u*.105,y-h-u*.02,u*.21,u*.025);g.fillRect(x-u*.062,y-h-u*.15,u*.124,u*.13);g.fillStyle=c.luz>.1?'#fff3bd':'#31514f';g.fillRect(x-u*.05,y-h-u*.14,u*.1,u*.115);g.fillStyle='#0c3437';g.fillRect(x-u*.004,y-h-u*.14,u*.008,u*.12);
  g.fillStyle='#d8382c';g.beginPath();g.moveTo(x-u*.085,y-h-u*.145);g.quadraticCurveTo(x,y-h-u*.26,x+u*.085,y-h-u*.145);g.fill();g.fillRect(x-u*.005,y-h-u*.27,u*.01,u*.07);
  if(c.luz>.05){const f=g.createRadialGradient(lx,ly,0,lx,ly,u*.3);f.addColorStop(0,`rgba(255,248,205,${.85*c.luz})`);f.addColorStop(1,'rgba(255,248,205,0)');g.fillStyle=f;g.fillRect(lx-u*.3,ly-u*.3,u*.6,u*.6)}
  onda(H*(livro?.87:.91),am*1.3,'#08383c',1.35,1);onda(H*.945,am*1.2,'#042a2f',1.7);
  if(c.chuva>.02){g.strokeStyle=`rgba(196,236,230,${.3*c.chuva})`;g.lineWidth=1.3;g.beginPath();for(const[a1,b,s]of livro?chuva:chuva.slice(0,60)){const py=((b+t*(.9+s*.5))%1)*H,px=(((a1-t*.1-py/H*.12)%1)+1)%1*W;g.moveTo(px,py);g.lineTo(px-5,py+16+s*12)}g.stroke()}
}
/* visão de cima: só se vê o que a luz alcança */
function carta(g,W,H,t,c){
  const j=c.jogo;if(!j)return;g.save();g.globalAlpha=Math.min(1,c.guia);g.fillStyle='#04262b';g.fillRect(0,0,W,H);
  g.strokeStyle='rgba(120,190,180,.16)';g.lineWidth=2;for(let i=0;i<70;i++){const x=(i*.379%1)*W,y=(i*.618%1)*H+Math.sin(t+i)*3;g.beginPath();g.arc(x-6,y,6,Math.PI,0);g.arc(x+6,y,6,Math.PI,0);g.stroke()}
  const R=j.R,q=g.createRadialGradient(j.lx,j.ly,0,j.lx,j.ly,R);q.addColorStop(0,'rgba(255,244,190,.62)');q.addColorStop(.6,'rgba(190,225,170,.3)');q.addColorStop(1,'rgba(120,200,180,0)');g.fillStyle=q;g.fillRect(j.lx-R,j.ly-R,R*2,R*2);
  PEDRAS.forEach(([a,b],i)=>{const x=a*W,y=b*H,v=Math.max(0,1-Math.hypot(x-j.lx,y-j.ly)/(R*1.05));if(v<=0)return;g.globalAlpha=Math.min(1,v*2.2)*Math.min(1,c.guia);const z=j.rp;g.fillStyle='#021417';g.beginPath();for(let k=0;k<8;k++){const an=k/8*6.28,rr=z*(.78+.26*Math.sin(i*3+k*2.3));g[k?'lineTo':'moveTo'](x+Math.cos(an)*rr,y+Math.sin(an)*rr*.85)}g.fill();g.fillStyle='#3d6f69';g.beginPath();g.ellipse(x-z*.2,y-z*.24,z*.42,z*.24,-.4,0,7);g.fill();g.strokeStyle='rgba(225,250,240,.75)';g.lineWidth=2;g.beginPath();g.ellipse(x,y,z*(1.08+Math.sin(t*2+i)*.07),z*.96,0,.3,4.4);g.stroke()});
  g.globalAlpha=Math.min(1,c.guia);const px=PORTO[0]*W,py=PORTO[1]*H;g.fillStyle='#c99a5b';g.fillRect(px-j.rp*2.6,py-j.rp*.28,j.rp*3,j.rp*.56);g.fillStyle='#d8382c';g.beginPath();g.arc(px-j.rp*2,py,j.rp*.75,0,7);g.fill();g.fillStyle='#f6efe2';g.beginPath();g.arc(px-j.rp*2,py,j.rp*.48,0,7);g.fill();g.fillStyle='#ffe28a';g.beginPath();g.arc(px-j.rp*2,py,j.rp*.24,0,7);g.fill();
  g.strokeStyle='rgba(255,226,138,.85)';g.lineWidth=2;g.beginPath();g.arc(px,py,j.rp*(.9+.2*Math.sin(t*3)),0,7);g.stroke();
  g.save();g.translate(j.x,j.y);g.rotate(j.ang);const b=j.rp*.62;const h=g.createRadialGradient(0,0,0,0,0,b*3);h.addColorStop(0,'rgba(140,210,255,.75)');h.addColorStop(1,'rgba(140,210,255,0)');g.fillStyle=h;g.fillRect(-b*3,-b*3,b*6,b*6);g.fillStyle='#f6efe2';g.beginPath();g.moveTo(b*1.25,0);g.quadraticCurveTo(b*.3,-b*.75,-b,-b*.5);g.lineTo(-b,b*.5);g.quadraticCurveTo(b*.3,b*.75,b*1.25,0);g.fill();g.fillStyle='#3a8fd0';g.fillRect(-b*.6,-b*.28,b*.7,b*.56);g.restore();g.restore();
}
Cenas.farol=(g,W,H,t,c,livro)=>{if(c.guia<.99)mar(g,W,H,t,c,livro);if(c.guia>.01)carta(g,W,H,t,c)};
Cenas.base.farol=()=>({luz:1,tensao:0,barco:.0,manha:0,chuva:1,guia:0});

Som.mundos.farol=({ac,amb,ruidoBuf,ganho})=>{
  const b=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ganho(.2,amb),lfo=ac.createOscillator(),lg=ganho(.11,g.gain);b.buffer=ruidoBuf;b.loop=true;q.type='lowpass';q.frequency.value=520;lfo.frequency.value=.13;lfo.connect(lg);b.connect(q).connect(g);b.start();lfo.start();
  /* chiado do rádio, controlado pelo botão de sintonia */
  const e=ac.createBufferSource(),eq=ac.createBiquadFilter(),eg=ganho(0,amb);e.buffer=ruidoBuf;e.loop=true;eq.type='bandpass';eq.frequency.value=2300;eq.Q.value=.9;e.connect(eq).connect(eg);e.start();const o=ac.createOscillator(),og=ganho(0,amb);o.frequency.value=620;o.connect(og);o.start();
  Som.p.chiado=0;Som.p.sintonia=0;const m=[164.81,0,0,196,0,0,146.83,0,0,123.47,0,0,0,0];let i=0;
  const a=setInterval(()=>{const n=ac.currentTime;eg.gain.setTargetAtTime(Som.p.chiado*.2,n,.06);og.gain.setTargetAtTime(Som.p.sintonia*.05,n,.08);o.frequency.setTargetAtTime(430+Som.p.sintonia*230,n,.06)},60),d=setInterval(()=>{const f=m[i++%m.length];if(f){Som.nota(f,5,.07,'sine',amb);Som.nota(f*2.01,4,.025,'triangle',amb)}if(Som.p.tensao>.45)Som.nota(58,.2,.3*Som.p.tensao,'sine',amb,34)},700);
  return()=>{clearInterval(a);clearInterval(d);b.stop();lfo.stop();e.stop();o.stop()};
};

HISTORIAS.farol={titulo:'Canal dezesseis',emocao:'Solidão',tempo:'6 minutos',finais:3,
  frase:'Você cuida de um farol. Faz meses que ninguém fala com você. Hoje, o rádio respira.',
  estado:()=>({}),inicia:()=>{},
  nos:{
    inicio:{linhas:['Faz {frio|duzentos e doze dias} que ninguém diz o seu nome.','Você cuida do farol da Ilha do Meio. Acende às seis, apaga às seis. {sussurra|O mar não agradece.}','Hoje tem tempestade. E no rádio, no canal dezesseis, {treme|alguém está respirando.}'],
      gesto:{tipo:'sintonizar',dica:'Gire até a voz ficar limpa. E segure ali.',frase:'“Alguém? Tem alguém aí? Por favor.”',vai:'voz'}},
    voz:{linhas:['É uma voz de menina.',{t:'“Meu nome é Íris. Eu estou num barco. Não acho a terra.”',c:'fala'},'Faz tanto tempo que você não fala em voz alta que precisa {treme|lembrar como se começa.}'],
      gesto:{tipo:'opcoes',ops:[{t:'“Aqui é o farol. Eu estou com você.”',vai:'calma',tensao:0},{t:'“Identifique a embarcação.”',vai:'protocolo',tensao:.3},{t:'Não responder. Deve ser trote.',vai:'calou',tensao:.9}]}},
    calma:{linhas:[{t:'“Ai, que bom. Que bom. Como você se chama?”',c:'fala'},'Você abre a boca. Demora um pouco {lenta|para lembrar.}'],vai:'registro'},
    protocolo:{linhas:[{t:'“Estrela do Norte. Foi meu pai que pintou o nome. De azul.”',c:'fala'},'Você anota. {frio|Sua mão para no meio da palavra.}'],vai:'registro'},
    calou:{ferir:'estatica',entra:s=>{s.v.calou=1},linhas:['A menina espera. Dá para ouvir que ela está esperando.',{t:'“Tudo bem. Se tiver alguém aí, eu vou ficar falando, tá? É pior quando fica quieto.”',c:'fala'},'{frio|É. É pior quando fica quieto.}'],vai:'registro'},
    registro:{linhas:['No livro do farol, cada barco perdido tem uma linha. Você passa o dedo pela página mais antiga.',{t:'Estrela do Norte. Março de 1987. Três pessoas a bordo. Nenhuma encontrada.',c:'livro'},'Faz quase quarenta anos.'],vai:'luzinha'},
    luzinha:{entra:s=>{s.a.barco=1},linhas:['Você olha pela janela. Lá embaixo, no meio das ondas, {cresce|uma luzinha azul} sobe e desce.',{t:'“Eu estou vendo a sua luz! Fica com ela em mim?”',c:'fala'}],
      gesto:{tipo:'guiar',dica:'O barco segue a luz. Leve a Íris até o cais e desvie das pedras que aparecerem.',sim:'porto',nao:'pedra'}},
    porto:{entra:s=>{s.a.barco=0},linhas:['O barco encosta. Você desce os cento e dezoito degraus {cresce|correndo.}','Não tem barco nenhum. {frio|Só uma corda amarrada no cais, com o nó ainda molhado.}','E, na madeira, pegadas pequenas, {lenta|que vão até a porta do farol.}'],vai:'perde'},
    pedra:{ferir:'onda',entra:s=>{s.v.afundou=1;s.a.barco=0},linhas:['O rádio estala.',{t:'“Está entrando água. Não fica triste. Essa parte eu já conheço.”',c:'fala'},'{frio|Já conhece?}'],vai:'perde'},
    perde:{entra:s=>{s.a.tensao=.7},linhas:['Um trovão engole o canal. {apaga|A voz some.}'],gesto:{tipo:'sintonizar',dica:'O sinal está fugindo. Vá atrás dele.',foge:1,frase:'“Não desliga. Por favor, não desliga.”',vai:'ultima'}},
    ultima:{entra:s=>{s.a.chuva=.25;s.a.manha=.5},linhas:s=>[s.v.calou?'Você fala. Enfim, você fala: {cresce|estou aqui.}':'Estou aqui, você diz. {cresce|Estou aqui.}',{t:s.v.afundou?'“Toda noite de chuva eu chamo. E toda noite acaba na pedra. Mas hoje tinha alguém comigo.”':'“Toda noite de chuva eu chamo. Você foi a primeira pessoa que respondeu.”',c:'fala'},'São cinco e cinquenta. Às seis, você apaga o farol. {sussurra|É a regra.}'],
      gesto:{tipo:'opcoes',ops:[{t:'Apagar às seis, como sempre.',vai:'apagar',tensao:1},{t:'Deixar aceso e continuar conversando.',vai:'aceso',tensao:.4},{t:'Pegar a caneta e abrir o livro do farol.',vai:'livro',tensao:0}]}},
    livro:{entra:s=>{s.a.manha=1;s.a.chuva=0;Som.sino(523)},linhas:['Estrela do Norte. Três pessoas. Você risca {apaga|nenhuma encontrada.}',{t:'Íris, encontrada.',c:'livro'},'No rádio, uma respiração comprida, de quem finalmente põe uma mala no chão.',{t:'“Pode apagar a luz. Daqui eu já sei o caminho.”',c:'fala'},'E, antes do silêncio, {cresce|ela diz o seu nome.}'],gesto:{tipo:'fim',id:'encontrada',titulo:'Encontrada',texto:'Às vezes salvar alguém é só responder.'}},
    aceso:{entra:s=>{s.a.manha=0;s.a.chuva=1;s.a.barco=1},linhas:['Você não apaga. Nem nesse dia, nem no outro.','Vocês falam de tudo. Do cachorro dela, de manga verde com sal, de como era a sua mãe.','Meses depois, o barco de mantimentos encontra o farol aceso, o café posto {frio|e a cadeira vazia.}','No canal dezesseis, bem baixinho, {sussurra|duas vozes riem de alguma coisa.}'],gesto:{tipo:'fim',id:'duas',titulo:'Duas vozes',texto:'Nas noites de chuva, agora são duas luzinhas no mar.'}},
    apagar:{ferir:'estatica',entra:s=>{s.a.luz=0;s.a.manha=0;s.a.barco=0},linhas:['Seis horas. Você gira a chave. {apaga|A luz vai embora.}',{t:'“Ah. Tudo bem. Está tudo b”',c:'fala'},'Na chuva seguinte, você liga o rádio antes de escurecer. Na outra também.','{lenta|Só chiado.}','{frio|Duzentos e quarenta dias.}'],gesto:{tipo:'fim',id:'regra',titulo:'É a regra',texto:'Ela esperou quase quarenta anos por uma resposta. Você só precisava de mais um minuto.'}}
  },
  ferir:{
    async estatica(k){Som.chiado(1.5,.4,'bandpass',2600,900);Som.silencio(3.5);Som.vibra([40,40,40,40,300]);Som.p.chiado=0;Som.p.sintonia=0;k.livro.classList.add('sem-sinal');k.despenca(60);await k.espera(1700);k.livro.classList.remove('sem-sinal')},
    async onda(k){Som.golpe();Som.chiado(2.2,.5,'lowpass',2500,150);Som.silencio(3);Som.vibra([300,80,200]);k.treme();await k.apaga(2100)}
  },
  gestos:{
    /* rádio: a frase só se forma na frequência certa */
    sintonizar(g,k){
      const cx=k.cria('div','radio'),visor=k.cria('p','visor'),i=k.cria('input'),d=k.cria('p','dica',g.dica),fx=k.cria('p','linha fala ruido');
      fx.setAttribute('aria-hidden','true');i.type='range';i.min=0;i.max=1000;i.value=120;i.id='dial';i.setAttribute('aria-label','Sintonia do rádio');cx.append(visor,i);k.linhas.append(fx);k.gesto.append(d,cx);
      let alvo=560+Math.random()*300,firme=0,foi=false,tq=0;const base=alvo,lixo='#%/\\~*+=:;<>|^';
      const para=k.relogio(dt=>{if(foi)return;tq+=dt;if(g.foge)alvo=base-130+Math.sin(tq*.75)*190;
        const perto=Math.max(0,1-Math.abs(i.value-alvo)/230),claro=perto>.78;firme=claro?firme+dt:Math.max(0,firme-dt*1.5);Som.p.chiado=1-perto;Som.p.sintonia=perto;cx.style.setProperty('--s',perto);cx.style.setProperty('--f',Math.min(1,firme/1.6));
        visor.textContent=(156+i.value/1000*1.6).toFixed(3).replace('.',',')+' MHz';
        fx.textContent=[...g.frase].map((ch,n)=>ch===' '||(n*37%100)/100<perto*1.25?ch:lixo[Math.random()*lixo.length|0]).join('');
        if(firme>=1.6){foi=true;Som.p.chiado=.12;Som.p.sintonia=0;Som.sino(587);fx.textContent=g.frase;fx.classList.remove('ruido');const gg=k.vez();setTimeout(()=>{if(gg===k.vez()){Som.p.chiado=0;k.ir(g.vai)}},2400)}});
      k.rolar();return()=>{foi=true;para();Som.p.chiado=0;Som.p.sintonia=0}},
    /* guiar o barco com a luz */
    guiar(g,k){
      document.body.classList.add('procura');k.gesto.append(k.cria('p','dica',g.dica));const s=k.s(),W=innerWidth,H=innerHeight,m=Math.min(W,H),j=s.c.jogo={x:LARGADA[0]*W,y:LARGADA[1]*H,lx:LARGADA[0]*W,ly:LARGADA[1]*H,R:Math.max(120,m*.27),rp:Math.max(13,m*.038),ang:Math.PI};
      const a=k.botao('mira','');a.setAttribute('aria-label','Luz do farol. Arraste, ou use as setas do teclado.');k.achados.append(a);s.a.guia=1;s.a.tensao=.1;let foi=false,inv=2,tecla={};
      const move=e=>{j.lx=e.clientX;j.ly=e.clientY-(e.pointerType==='touch'?40:0)},des=e=>{if(/^Arrow/.test(e.key)){tecla[e.key]=1;e.preventDefault()}},sob=e=>{tecla[e.key]=0};
      a.addEventListener('pointermove',move);a.addEventListener('pointerdown',move);a.addEventListener('keydown',des);a.addEventListener('keyup',sob);a.onclick=e=>e.stopPropagation();a.focus({preventScroll:true});
      const para=k.relogio(dt=>{if(foi)return;dt=Math.min(dt,.1);inv-=dt;const v=m*.5*dt;j.lx=Math.max(0,Math.min(W,j.lx+((tecla.ArrowRight||0)-(tecla.ArrowLeft||0))*v));j.ly=Math.max(0,Math.min(H,j.ly+((tecla.ArrowDown||0)-(tecla.ArrowUp||0))*v));
        const dx=j.lx-j.x,dy=j.ly-j.y,d=Math.hypot(dx,dy);if(inv<0&&d>4){const p=Math.min(d,(W*.07+m*.04)*dt);j.x+=dx/d*p;j.y+=dy/d*p;let q=Math.atan2(dy,dx)-j.ang;q=Math.atan2(Math.sin(q),Math.cos(q));j.ang+=q*Math.min(1,dt*4)}
        const per=Math.min(...PEDRAS.map(([x,y])=>Math.hypot(x*W-j.x,y*H-j.y)));s.a.tensao=Math.max(.1,1-Math.max(0,per-j.rp*1.5)/(j.rp*3));
        if(per<j.rp*1.5){foi=true;k.ir(g.nao)}else if(Math.hypot(PORTO[0]*W-j.x,PORTO[1]*H-j.y)<j.rp*1.6){foi=true;Som.sino(659);k.ir(g.sim)}});
      return()=>{foi=true;para();s.a.guia=0;s.a.tensao=.1}}
  }
};
}
