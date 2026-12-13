/* PERGUNTAS
   Questionários sem nota e sem certo ou errado: a cena e o texto mudam com o que a pessoa responde.
   Nada do que é escrito sai da página nem fica salvo. s.r guarda as respostas só enquanto a pergunta está aberta.
   Nó = igual ao das histórias. Gestos daqui: regua, escreve, escolhe, pedras, soltar, silencio, aperta. O último nó usa 'reflexo' (motor.js),
   que monta a página final com H.final(s) = {titulo, texto:[...]}. */
const PERGUNTAS={};
{
const TAU=Math.PI*2,rnd=s=>()=>(s=s*16807%2147483647)/2147483647,lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const limpa=t=>t.replace(/[{}|@\[\]]/g,'').replace(/\s+/g,' ').trim(),semPonto=t=>t.replace(/[.\s]+$/,''),num=n=>n.toLocaleString('pt-BR');
const ponto=t=>/[.!?…]$/.test(t)?t:t+'.',maiuscula=t=>t.charAt(0).toUpperCase()+t.slice(1);
const lugar=(W,H,livro)=>{const cel=W<700,banda=!livro&&W>H*1.2;return{cel,banda,x:W*(livro?(cel?.5:.8):banda?.82:.5),u:livro?(cel?H*.3:Math.min(H*.8,W*.42)):banda?H*.92:Math.min(H*.6,W*1.2)}};

/* ---------- formas de responder ---------- */
/* em tela pequena, as falas já lidas saem para a pergunta e as respostas caberem juntas */
const cabe=k=>{const v=k.linhas.parentElement,ls=[...k.linhas.querySelectorAll('.linha')];while(ls.length>1&&k.linhas.offsetHeight+(innerWidth<700?44:20)>v.clientHeight)ls.shift().style.display='none';k.rolar()};
const gestos={
  /* uma régua que mexe na cena enquanto é arrastada */
  regua(g,k){const s=k.s(),t0=performance.now(),d=k.cria('div','regua'),v=k.cria('output','valor'),i=k.cria('input'),b=k.botao('acao','É isso');i.type='range';i.min=g.min;i.max=g.max;i.step=1;i.value=g.valor;i.setAttribute('aria-label',g.nome);
    const p=()=>{const n=+i.value,t=g.fmt(n);v.textContent=t;i.setAttribute('aria-valuetext',t);i.style.setProperty('--p',(n-g.min)/(g.max-g.min));g.vivo?.(s,n)};i.oninput=()=>{p();Som.letra('pergunta')};p();
    d.append(v,i);if(g.polos){const q=k.cria('div','polos');q.append(k.cria('span','',g.polos[0]),k.cria('span','',g.polos[1]));d.append(q)}d.append(b);k.linhas.append(d);cabe(k);
    b.onclick=e=>{e.stopPropagation();if(!k.livre())return;s.r[g.k]=+i.value;s.t.push([g.nome,(performance.now()-t0)/1000]);k.ir(g.vai)}},
  escreve(g,k){const s=k.s(),f=k.cria('form','escrita'),i=k.cria('textarea'),a=k.cria('div'),b=k.botao('acao','Responder'),n=k.botao('pular',g.pular||'Prefiro guardar');b.type='submit';i.rows=g.curto?1:2;i.maxLength=g.max||90;i.setAttribute('aria-label',g.nome);i.autocomplete='off';i.spellcheck=false;
    const cresce=()=>{i.style.height='auto';i.style.height=i.scrollHeight+'px'};i.oninput=()=>{cresce();Som.letra('pergunta')};
    a.append(b,n);f.append(i,a);k.linhas.append(f);cabe(k);if(matchMedia('(pointer:fine)').matches)i.focus({preventScroll:true});
    const vai=t=>{if(!k.livre())return;s.r[g.k]=t;i.blur();k.ir(g.vai)};i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();f.requestSubmit()}};
    f.onsubmit=e=>{e.preventDefault();const t=limpa(i.value);t?vai(t):i.focus()};n.onclick=e=>{e.stopPropagation();vai('')}},
  escolhe(g,k){const s=k.s(),t0=performance.now(),d=k.cria('div','opcoes');for(const o of g.ops){const b=k.botao('',o.t);b.onclick=e=>{e.stopPropagation();if(!k.livre())return;s.r[g.k]=o.v;s.t.push([g.nome||'',(performance.now()-t0)/1000]);b.classList.add('foi');Som.sino(392);o.f?.(s);k.ir(g.vai)};d.append(b)}k.linhas.append(d);cabe(k)},
  /* encher a mochila */
  pedras(g,k){const s=k.s(),d=k.cria('div','pedras'),b=k.botao('acao','É isso que pesa'),set=new Set();b.disabled=true;
    for(const t of g.ops){const p=k.botao('pedra',t);p.setAttribute('aria-pressed','false');p.onclick=e=>{e.stopPropagation();if(set.has(t))set.delete(t);else if(set.size<4){set.add(t);Som.nota(95-set.size*9,.5,.3,'sine');Som.vibra(40)}else return;const on=set.has(t);p.setAttribute('aria-pressed',on);s.a.peso=set.size/4;b.disabled=!set.size;for(const x of d.children)x.classList.toggle('cheia',set.size===4&&x.getAttribute('aria-pressed')!=='true')};d.append(p)}
    b.onclick=e=>{e.stopPropagation();if(!k.livre())return;s.r.pedras=[...set];s.r.dono=[];k.ir(g.vai)};k.linhas.append(d);k.gesto.append(b);cabe(k)},
  /* segurar uma pedra até a mão abrir */
  soltar(g,k){const s=k.s(),d=k.cria('div','pedras'),paras=[];let foi=false;const n=k.botao('pular','Ainda não consigo');
    const vai=t=>{foi=true;s.r.solta=t;if(t){s.a.peso=(s.r.pedras.length-1)/4;s.a.queda=1;Som.golpe();Som.vibra(120);[0,420,760,1020,1230].forEach((m,i)=>setTimeout(()=>Som.nota(120-i*9,.25,.22/(i+1),'sine'),m))}k.ir(g.vai)};
    for(const t of s.r.pedras){const p=k.botao('pedra',t);p.setAttribute('aria-label','Segure para soltar: '+t);let v=0,para=()=>{};k.segura(p,()=>{if(foi)return;para=k.relogio(dt=>{v=Math.min(1,v+dt/2);p.style.setProperty('--p',v);if(v>=1&&!foi&&k.livre()){para();vai(t)}})},()=>{para();if(!foi){v=0;p.style.setProperty('--p',0)}});paras.push(()=>para());d.append(p)}
    n.onclick=e=>{e.stopPropagation();if(!foi&&k.livre())vai('')};k.linhas.append(d);k.gesto.append(k.cria('p','dica','Segure a pedra até a mão abrir.'),n);cabe(k);return()=>{foi=true;paras.forEach(f=>f())}},
  /* não fazer nada */
  silencio(g,k){const s=k.s(),c=k.cria('p','dica','Não toque em nada.');k.gesto.append(c);let t=0,foi=false;const sai=()=>{if(foi||!k.livre())return;foi=true;para();s.r.parou=Math.floor(Math.min(t,g.seg));k.ir(g.vai)};
    const para=k.relogio(dt=>{t+=dt;s.a.calma=lim(t/g.seg);if(t>=g.seg)sai()}),toca=()=>{if(t>.6)sai()};addEventListener('pointerdown',toca);addEventListener('keydown',toca);return()=>{foi=true;para();removeEventListener('pointerdown',toca);removeEventListener('keydown',toca)}},
  /* segurar até o fim */
  aperta(g,k){const s=k.s(),b=k.botao('aperta',g.t);let v=0,foi=false,para=()=>{};k.segura(b,()=>{if(foi)return;g.ini?.(s);para=k.relogio(dt=>{const a=v;v=Math.min(1,v+dt/g.seg);b.style.setProperty('--p',v);g.vivo?.(s,v,a);if(v>=1&&!foi&&k.livre()){foi=true;para();g.fim?.(s);const q=k.vez();setTimeout(()=>{if(q===k.vez())k.ir(g.vai)},g.depois||900)}})},()=>{para();if(!foi){v=0;b.style.setProperty('--p',0);g.solta?.(s)}});k.gesto.append(b);return()=>{foi=true;para()}}
};
const novo=(id,o)=>{PERGUNTAS[id]={pergunta:true,finais:1,gestos,estado:()=>({r:{},t:[]}),inicia:()=>{},...o}};

/* ---------- QUATRO MIL SEMANAS: um dente-de-leão ---------- */
const rs=rnd(47),sementes=Array.from({length:190},(_,i)=>{const z=1-2*(i+.5)/190,a=i*2.39996;return{x:Math.sqrt(1-z*z)*Math.cos(a),y:Math.sqrt(1-z*z)*Math.sin(a),z,k:rs(),v:rs(),w:rs()}}).sort((a,b)=>a.z-b.z);
Cenas.tempo=(g,W,H,t,c,livro)=>{
  const{cel,banda,x,u}=lugar(W,H,livro),q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#a9e0cb');q.addColorStop(1,'#f3f6d2');g.fillStyle=q;g.fillRect(0,0,W,H);
  g.fillStyle='#fff8c9';g.beginPath();g.arc(x-u*.2,H-u*.5,u*.42*(1+c.calma*.25),0,TAU);g.fill();
  for(const[h,cor,f]of[[.2,'#8fcf9f',1.1],[.12,'#4fa47a',1.9],[.055,'#17553f',2.7]]){g.fillStyle=cor;g.beginPath();g.moveTo(0,H);for(let i=0;i<=W+20;i+=20)g.lineTo(i,H-H*h*(livro&&cel?.6:1)-Math.sin(i/W*f*3+f*2)*H*.025);g.lineTo(W+20,H);g.fill()}
  const ar=1+Math.sin(t*.9)*.025*(1+c.calma*2),bal=Math.sin(t*.7)*u*.025*(1+c.vento),hx=x+bal,hy=H-u*.68,R=u*.235*ar;
  g.strokeStyle='#17553f';g.lineWidth=u*.016;g.lineCap='round';g.beginPath();g.moveTo(x+u*.03,H);g.quadraticCurveTo(x-u*.05,H-u*.35,hx,hy);g.stroke();
  for(const d of[-1,1]){g.fillStyle='#17553f';g.beginPath();g.moveTo(x+u*.02,H);g.quadraticCurveTo(x+d*u*.2,H-u*.2,x+d*u*.3,H-u*.12);g.quadraticCurveTo(x+d*u*.14,H-u*.06,x+u*.02,H);g.fill()}
  const semente=(px,py,an,e,cor,al)=>{g.save();g.translate(px,py);g.rotate(an);g.scale(e,e);g.globalAlpha=al;g.strokeStyle=cor;g.lineWidth=u*.0032/Math.max(.5,e);g.beginPath();g.moveTo(0,0);g.lineTo(u*.085,0);for(let j=-3;j<=3;j++){g.moveTo(u*.085,0);g.lineTo(u*(.085+Math.cos(j*.36)*.045),u*Math.sin(j*.36)*.045)}g.stroke();g.fillStyle='#7a4a1e';g.beginPath();g.ellipse(0,0,u*.011,u*.0045,0,0,TAU);g.fill();g.restore()};
  for(const s of sementes){const f=lim((c.foi-s.k)*9),bx=hx+s.x*R*.55,by=hy+s.y*R*.55,an=Math.atan2(s.y,s.x);
    if(f<=0){semente(bx,by,an,.55+Math.hypot(s.x,s.y)*.6,s.z>0?'#ffffff':'#d9f0e2',1);continue}
    const L=(livro&&!cel?W*.75:W*.6),vx=-L*(.12+s.v*.88),vy=-H*(.08+s.w*.5),e=1-(1-f)**2,px=bx+vx*e+Math.sin(t*.35+s.v*20)*u*.05*e,py=by+vy*e+Math.sin(t*.6+s.w*20)*u*.045*e;semente(px,py,an*(1-e)-Math.PI/2*e+Math.sin(t+s.v*9)*.3*e,.9,'#ffffff',1-f*(livro?.62:.4))}
  g.fillStyle='#c5a45c';g.beginPath();g.arc(hx,hy,u*.034,0,TAU);g.fill();
  /* a semente desta semana */
  const f=lim(c.uma),e=f*f*(3-2*f),px=hx+u*.03-e*(livro&&!cel?W*.34:W*.2)+Math.sin(t)*u*.03*e,py=hy-R*.62-e*(livro?H*(cel?.1:.16):H*.1);g.save();g.lineCap='round';semente(px,py,-Math.PI/2+Math.sin(t*1.2)*.2*(e+.2),1.55+e*.9+Math.sin(t*2)*.04,'#f0500f',1);g.restore();g.globalAlpha=1;
};
Cenas.base.tempo=()=>({foi:.28,uma:0,calma:0,vento:0,tensao:0});
Som.mundos.tempo=Som.trilha([261.63,293.66,349.23,392,440],880,{dens:.5,dur:3.4,vol:.07,pad:.04,vento:.07,s:91});
const semanas=a=>Math.round(a*52/100)*100;
novo('tempo',{titulo:'Quatro mil semanas',emocao:'Tempo',tempo:'5 minutos',frase:'Uma vida cabe numa flor. Quantas sementes já voaram?',nos:{
  inicio:{linhas:['Uma vida longa tem umas {cresce.a|quatro mil semanas.}','Cada semente desta flor é um punhado das suas.','Quantos anos você tem?'],gesto:{tipo:'regua',k:'idade',nome:'Sua idade',min:10,max:95,valor:25,fmt:n=>n+' anos',vivo:(s,n)=>{s.a.foi=lim(n*52/4000,0,.94)},vai:'foram'}},
  foram:{linhas:s=>[s.r.idade>=77?'Você já passou das quatro mil. {brilha.a|Cada semana daqui em diante é um presente.}':`Umas {apaga|${num(semanas(s.r.idade))} semanas} já voaram.`,'De quantas você {lenta|se lembra?}'],gesto:{tipo:'escolhe',k:'lembra',ops:[{t:'De muitas',v:'muitas'},{t:'De algumas, muito bem',v:'algumas'},{t:'De quase nenhuma',v:'poucas'}],vai:'onde'}},
  onde:{linhas:s=>[{muitas:'Então você andou prestando atenção. {sussurra|Isso também é uma forma de riqueza.}',algumas:'São sempre poucas. {brilha.a|E costumam valer pelas outras.}',poucas:'Elas aconteceram mesmo assim. {sussurra|Com você dentro.}'}[s.r.lembra],'Pense num dia que você {brilha.a|viveria de novo} inteiro, sem mudar nada.','Onde você estava?'],gesto:{tipo:'escreve',k:'onde',nome:'Onde você estava nesse dia',vai:'sabia'}},
  sabia:{linhas:s=>[s.r.onde?{t:`{brilha.a|${ponto(s.r.onde)}}`,c:'eco'}:'Tudo bem. {sussurra|Alguns lugares a gente não conta.}','Enquanto aquilo acontecia, você {lenta|sabia} que ia sentir falta?'],gesto:{tipo:'escolhe',k:'sabia',ops:[{t:'Sabia',v:1},{t:'Só entendi depois',v:0}],vai:'alguem'}},
  alguem:{linhas:s=>[s.r.sabia?'Então você já sabe reconhecer um dia desses {cresce.a|por dentro.}':'A gente costuma reconhecer a felicidade {apaga|pelas costas.}','Agora pense em alguém que você ama e vê {frio|menos do que gostaria.}','Quantas vezes por ano vocês se encontram?'],gesto:{tipo:'regua',k:'vezes',nome:'Encontros por ano',min:0,max:52,valor:4,fmt:n=>n?n+(n>1?' vezes':' vez')+' por ano':'nenhuma vez',vai:'conta'}},
  conta:{linhas:s=>{const n=s.r.vezes*10,d=Math.max(1,Math.round(n*5/24));return n?[`Nesse ritmo, em dez anos, serão {cresce.a|${n} encontros.}`,`Se cada um durar uma tarde, dá {frio|${d===1?'pouco mais de um dia':`uns ${d} dias`}} ao lado dessa pessoa.`,'{apaga|Em dez anos.}']:['Nesse ritmo, em dez anos, será {apaga|nenhum encontro.}','Talvez já não seja possível. Talvez seja longe.','Ou talvez os dois estejam esperando {sussurra|o outro chamar primeiro.}']},vai:'parar'},
  parar:{linhas:['Agora, {lenta|vinte segundos} sem fazer nada.','Só olhe a flor respirar.'],gesto:{tipo:'silencio',seg:20,vai:'pensou'}},
  pensou:{linhas:s=>[s.r.parou>=20?'Vinte segundos inteiros {flutua|sem produzir nada.}':`Você ficou {frio|${s.r.parou} segundo${s.r.parou===1?'':'s'}.} Parar também se aprende.`,'O que {lenta|apareceu na sua cabeça} quando tudo ficou quieto?'],gesto:{tipo:'escreve',k:'pensou',nome:'O que apareceu na sua cabeça',vai:'proxima'}},
  proxima:{entra:s=>{s.a.calma=.3},linhas:s=>[s.r.pensou?'Foi isso que falou primeiro, {brilha.a|quando o barulho parou.}':'Fica entre você {sussurra|e a flor.}','A semente laranja é {cresce.a|a próxima semana.} Ela ainda está presa.','O que você faria com ela se lembrasse que {flutua|ela também voa?}'],gesto:{tipo:'escreve',k:'plano',nome:'O que você faria na próxima semana',vai:'soprar'}},
  soprar:{linhas:['Puxe o ar.',{t:'{cresce.a|Agora solte.}',c:'grande'}],gesto:{tipo:'aperta',t:'Segure para soprar',seg:2.6,ini:()=>Som.chiado(2.6,.22,'bandpass',900,1600),vivo:(s,v)=>{s.a.vento=v*3},solta:s=>{s.a.vento=0},fim:s=>{s.a.uma=1;s.a.vento=0;Som.sino(523);Som.sino(784)},depois:3000,vai:'fim'}},
  fim:{linhas:['Ela vai voar {flutua|de qualquer jeito.}','A direção {cresce.a|é com você.}'],gesto:{tipo:'reflexo'}}},
  final:s=>({titulo:'A próxima semana',texto:[
    s.r.onde?`O dia que você viveria de novo: ${ponto(semPonto(s.r.onde))}`:'Existe um dia que você viveria de novo, e ele é só seu.',
    s.r.sabia?'Você soube, enquanto acontecia, que aquilo era bom.':'Você só soube que aquilo era bom depois que passou. Deve haver algo assim acontecendo agora.',
    s.r.vezes?`Em dez anos, no ritmo de hoje, você vai ver quem ama umas ${s.r.vezes*10} vezes. Uma visita a mais por ano já muda essa conta.`:'Há alguém que você ama e não tem encontrado.',
    s.r.pensou&&`Quando tudo ficou quieto, apareceu: ${ponto(semPonto(s.r.pensou))}`,
    s.r.plano?`E, para a próxima semana, você escreveu: ${ponto(semPonto(s.r.plano))}`:'A próxima semana continua em branco. Também é um jeito de ela estar aberta.']})});

/* ---------- O QUE VOCÊ CARREGA: mochila e montanha ---------- */
Cenas.bagagem=(g,W,H,t,c,livro)=>{
  const{cel,x,u}=lugar(W,H,livro);g.fillStyle='#8fcdf0';g.fillRect(0,0,W,H);g.fillStyle='#fff3c4';g.beginPath();g.arc(x+u*.18,H-u*(.98-.14*c.alto),u*.11,0,TAU);g.fill();
  g.fillStyle='#fff';for(let i=0;i<5;i++){const X=((i*.27+t*.006*(1+i%3))%1.3-.15)*W,Y=H-u*(.35+(i*.37%1)*.5)+c.alto*u*.35,r=u*(.035+i%3*.012);g.globalAlpha=.85;g.beginPath();g.arc(X,Y,r,0,TAU);g.arc(X+r*1.2,Y-r*.5,r*1.3,0,TAU);g.arc(X+r*2.6,Y,r,0,TAU);g.rect(X-r*.2,Y,r*3,r);g.fill()}g.globalAlpha=1;
  const morro=(h,amp,cor,f,desl)=>{g.fillStyle=cor;g.beginPath();g.moveTo(0,H+9);for(let i=0;i<=24;i++){const p=i/24;g.lineTo(p*W,H-u*h+desl*u-Math.abs(Math.sin(p*f*3.1+f))*u*amp)}g.lineTo(W,H+9);g.fill()};
  morro(.22,.26,'#b9b6d6',2.2,c.alto*.2);morro(.12,.22,'#8d7fae',3.1,c.alto*.24);
  /* a encosta */
  const sob=p=>H-u*.1-(p-x)*.42-u*.02*Math.sin(p/u*17);g.fillStyle='#c4502a';g.beginPath();g.moveTo(0,H+9);for(let i=0;i<=40;i++)g.lineTo(i/40*W,Math.min(H+9,sob(i/40*W)));g.lineTo(W,H+9);g.fill();g.strokeStyle='#8a2f16';g.lineWidth=u*.012;for(let i=0;i<9;i++){const X=x-u*.5+((i*.13-t*.02)%1.17+1.17)%1.17*u,Y=sob(X)+u*(.06+i%3*.05);g.beginPath();g.moveTo(X,Y);g.lineTo(X+u*.05,Y-u*.02);g.stroke()}
  /* quem sobe */
  const px=x-u*.02,py=sob(px),curva=.1+c.peso*.5,an=t*(2.2-c.peso*1.1),k=u*.5;g.save();g.translate(px,py);g.strokeStyle=g.fillStyle='#1d2350';g.lineCap=g.lineJoin='round';g.lineWidth=k*.1;
  for(const d of[0,Math.PI]){const f=Math.sin(an+d)*.16,sb=Math.max(0,Math.cos(an+d))*.06;g.beginPath();g.moveTo(0,-k*.4);g.lineTo(k*(.07+f*.6),-k*(.21+sb));g.lineTo(k*f,-k*sb-f*k*.4);g.lineTo(k*(f+.08),-k*sb-f*k*.4-k*.02);g.stroke()}
  g.translate(0,-k*.4);g.rotate(curva);g.lineWidth=k*.17;g.strokeStyle='#e9c21b';g.beginPath();g.moveTo(0,0);g.lineTo(0,-k*.34);g.stroke();
  g.fillStyle='#f0b48a';g.beginPath();g.arc(k*.04,-k*.6,k*.105,0,TAU);g.fill();g.fillStyle='#1d2350';g.beginPath();g.arc(k*.02,-k*.64,k*.115,Math.PI*.95,TAU*.99);g.fill();g.beginPath();g.ellipse(k*.13,-k*.635,k*.1,k*.018,.1,0,TAU);g.fill();
  const m=.6+c.peso*1.05;g.fillStyle='#157a5a';g.beginPath();g.roundRect(-k*(.09+.3*m),-k*(.2+.28*m),k*.3*m,k*.46*m,k*.08);g.fill();g.fillStyle='#0e5a42';g.beginPath();g.roundRect(-k*(.09+.25*m),-k*(.02+.12*m),k*.2*m,k*.17*m,k*.03);g.fill();
  const np=Math.round(c.peso*4);for(let i=0;i<np;i++){g.fillStyle=['#6b6f86','#555a74','#7d8199','#4a4e68'][i];g.beginPath();g.ellipse(-k*(.09+.07*m+(i%2)*.15*m),-k*(.22+.28*m+(i>1?.1:0)),k*.11,k*.085,i,0,TAU);g.fill()}
  g.strokeStyle='#e9c21b';g.lineWidth=k*.065;g.beginPath();g.moveTo(0,-k*.3);g.lineTo(k*.13,-k*.17);g.lineTo(k*.24,-k*(.26+Math.sin(an)*.03));g.stroke();g.restore();
  g.strokeStyle='#5a2f14';g.lineWidth=k*.03;const bx=px+k*.45;g.beginPath();g.moveTo(bx,sob(bx));g.lineTo(px+k*(.3+curva*.25),py-k*.66);g.stroke();
  /* a pedra que ficou para trás */
  if(c.queda>.01&&c.queda<.995){const q=c.queda,X=px-k*.3-q*u*1.1,Y=sob(X)-k*.09-Math.abs(Math.sin(q*12))*k*.25*(1-q);g.save();g.translate(X,Math.min(Y,H+k));g.rotate(-q*18);g.fillStyle='#4a4e68';g.beginPath();g.moveTo(-k*.11,0);g.lineTo(-k*.05,-k*.1);g.lineTo(k*.07,-k*.08);g.lineTo(k*.12,k*.03);g.lineTo(0,k*.1);g.fill();g.restore()}
};
Cenas.base.bagagem=()=>({peso:.5,queda:0,alto:0,tensao:0});
Som.mundos.bagagem=Som.trilha([196,220,261.63,293.66,329.63],760,{dens:.55,dur:2.8,vol:.07,pad:.05,vento:.13,s:37});
const donos={outro:'outra pessoa',vida:'a vida'};
novo('bagagem',{titulo:'O que você carrega',emocao:'Peso',tempo:'5 minutos',frase:'Nem toda pedra da sua mochila foi você que colocou.',inicia:s=>{s.a.peso=s.c.peso=.15},nos:{
  inicio:{linhas:['Você está subindo {lenta|faz tempo.}','Pouca gente pergunta, mas {afunda.a|a mochila pesa.}','O que tem dentro dela? {sussurra|Cabem até quatro.}'],gesto:{tipo:'pedras',vai:'dono',ops:['uma culpa antiga','o que esperam de mim','alguém que foi embora','o medo de falhar','a comparação com os outros','cuidar de todo mundo','algo que nunca contei','o dinheiro','a raiva de alguém','a pressa']}},
  dono:{linhas:s=>[{t:`{afunda.a|${maiuscula(s.r.pedras[s.r.dono.length])}.}`,c:'grande'},s.r.dono.length?'E esta, {lenta|quem colocou aí?}':'Quem colocou isso {lenta|aí dentro?}'],gesto:{tipo:'escolhe',k:'_',ops:[{t:'Eu',v:'eu'},{t:'Outra pessoa',v:'outro'},{t:'A vida',v:'vida'}],vai:s=>{s.r.dono.push(s.r._);return s.r.dono.length<s.r.pedras.length?'dono':'meio'}}},
  meio:{linhas:s=>{const n=s.r.pedras.length,o=s.r.dono.filter(x=>x==='outro').length,e=s.r.dono.filter(x=>x==='eu').length;return[o===n?(n>1?'{frio|Nenhuma} dessas pedras foi você que escolheu.':'Foi {frio|outra pessoa.} E quem sobe com ela é você.'):o?`${o===1?'{frio|Uma} delas veio':`{frio|${o}} delas vieram`} da mão de outra pessoa. {sussurra|E quem sobe com ${o===1?'ela':'elas'} é você.}`:e===n?'Você disse que tudo isso {treme.a|foi você.} Tem certeza de que não está carregando a parte de mais ninguém?':'A vida põe pedras {frio|sem pedir licença.}','Há quantos anos a mais antiga está aí?']},gesto:{tipo:'regua',k:'anos',nome:'Anos carregando',min:0,max:60,valor:5,fmt:n=>n===0?'menos de um ano':n===1?'um ano':n+' anos',vai:'serve'}},
  serve:{linhas:s=>[s.r.anos>=10?`{lenta|${s.r.anos} anos.} Há coisas que você aprendeu a fazer só para equilibrar esse peso.`:'Já é tempo bastante para o corpo {afunda|achar normal.}','Às vezes a gente não larga porque o peso também {frio|serve para alguma coisa.}','O que aconteceria se você chegasse {flutua|sem ele?}'],gesto:{tipo:'escolhe',k:'sem',ops:[{t:'Eu respiraria melhor',v:'leve'},{t:'Eu não saberia quem sou',v:'quem'},{t:'Alguém ficaria com raiva',v:'raiva'},{t:'Eu sentiria culpa por estar bem',v:'culpa'}],vai:'largar'}},
  largar:{entra:s=>{s.a.alto=.5},linhas:s=>[{leve:'Guarde essa frase. {brilha.a|Seu corpo já sabe a resposta.}',quem:'Talvez você seja {cresce.a|quem subiu,} e não o que subiu com você.',raiva:'Pode ser. {frio|E a raiva dela seria uma pedra dela.}',culpa:'Estar bem {cresce.a|não tira nada} de quem não está.'}[s.r.sem],'Aqui venta, e o caminho alarga. Dá para deixar {cresce.a|uma.}','Qual?'],gesto:{tipo:'soltar',vai:'caiu'}},
  caiu:{linhas:s=>s.r.solta?['{sussurra|Escute ela descendo.}',`${maiuscula(s.r.solta)} {frio|não sumiu.} Só não está mais {flutua|nas suas costas.}`,'Se amanhã ela voltar para a mochila, {lenta|você já sabe como abre a mão.}']:['Tudo bem. {lenta|Não é hora.}','Mas agora você sabe o nome de cada uma. {cresce.a|Antes, era só peso.}'],vai:'alca'},
  alca:{linhas:['Falta uma pergunta.','Se você pedisse, quem {cresce.a|seguraria uma alça} com você?'],gesto:{tipo:'escreve',k:'quem',curto:1,max:40,nome:'Quem seguraria uma alça',pular:'Não sei',vai:s=>s.r.quem?'sabe':'topo'}},
  sabe:{linhas:s=>[{t:`{brilha.a|${ponto(s.r.quem)}}`,c:'eco'},'Essa pessoa {lenta|sabe que pesa?}'],gesto:{tipo:'escolhe',k:'sabe',ops:[{t:'Sabe',v:'sim'},{t:'Acho que desconfia',v:'quase'},{t:'Não faz ideia',v:'nao'}],vai:'topo'}},
  topo:{entra:s=>{s.a.alto=1},linhas:s=>[!s.r.quem?'Não saber quem chamar {frio|também pesa.} Essa talvez seja a primeira pedra a mostrar para alguém.':s.r.sabe==='sim'?'Então você {cresce.a|não está subindo só.}':'Então talvez a próxima subida {lenta|comece com uma frase.}',{t:'Agora olhe {brilha.a|de que altura} você já está.',c:'grande'}],gesto:{tipo:'reflexo'}}},
  final:s=>({titulo:'O que havia na mochila',texto:[
    ...s.r.pedras.map((p,i)=>`${maiuscula(p)}. Quem colocou: ${s.r.dono[i]==='eu'?'você':donos[s.r.dono[i]]}.`),
    s.r.solta?`Hoje você abriu a mão para uma: ${s.r.solta}.`:'Hoje você não soltou nenhuma. Deu nome a elas, e isso conta.',
    {leve:'Sem esse peso, você respiraria melhor. Foi você quem disse.',quem:'Você teme não saber quem é sem esse peso. Vale perguntar do que você gostava antes dele.',raiva:'Você carrega algo para que outra pessoa não fique com raiva. Vale perguntar há quanto tempo.',culpa:'Você sentiria culpa por estar bem. Vale perguntar quem ensinou isso.'}[s.r.sem],
    s.r.quem&&(s.r.sabe==='sim'?`${maiuscula(semPonto(s.r.quem))} sabe que pesa.`:`${maiuscula(semPonto(s.r.quem))} talvez ainda não saiba que pesa. Pode começar assim: “Posso te contar uma coisa que eu carrego faz tempo?”`)]})});

/* ---------- QUANDO NINGUÉM OLHA: o espelho que repara ---------- */
Cenas.espelho=(g,W,H,t,c,livro)=>{
  const{cel,x,u}=lugar(W,H,livro);g.fillStyle='#ff9ec2';g.fillRect(0,0,W,H);g.fillStyle='#ff86b3';for(let i=-1;i<W/(u*.16)+1;i+=2)g.fillRect(i*u*.16,0,u*.16,H);const ch=H-u*.12;g.fillStyle='#c9245f';g.fillRect(0,ch,W,H-ch);
  const my=H-u*.6,rx=u*.3,ry=u*.43;g.fillStyle='#e0447f';g.beginPath();g.ellipse(x+u*.03,ch+u*.04,rx*1.1,u*.035,0,0,TAU);g.fill();
  g.strokeStyle='#4b0a2c';g.lineWidth=u*.03;g.lineCap='round';for(const d of[-1,1]){g.beginPath();g.moveTo(x+d*rx*.6,my+ry*.8);g.lineTo(x+d*rx*.95,ch+u*.04);g.stroke()}
  g.fillStyle='#4b0a2c';g.beginPath();g.ellipse(x,my,rx+u*.035,ry+u*.035,0,0,TAU);g.fill();g.fillStyle='#ffcf3f';g.beginPath();g.ellipse(x,my,rx+u*.018,ry+u*.018,0,0,TAU);g.fill();
  g.save();g.beginPath();g.ellipse(x,my,rx,ry,0,0,TAU);g.clip();const q=g.createLinearGradient(x,my-ry,x,my+ry);q.addColorStop(0,'#fff0f5');q.addColorStop(1,'#ffc4d8');g.fillStyle=q;g.fillRect(x-rx,my-ry,rx*2,ry*2);
  /* o reflexo se solta de quem olha */
  const sp=c.sep,k=u*.36,ox=(c.mx-.5)*k*.06,oy=(c.my-.5)*k*.05;const rosto=(dx,al,tri)=>{g.save();g.globalAlpha=al;g.translate(x+dx,my+u*.02);g.rotate(Math.sin(t*.8)*.02+tri*.13);
    g.fillStyle='#2b1a5e';g.beginPath();g.moveTo(-k*.75,k*1.3);g.quadraticCurveTo(-k*.72,k*.5,-k*.18,k*.42);g.lineTo(k*.18,k*.42);g.quadraticCurveTo(k*.72,k*.5,k*.75,k*1.3);g.fill();g.fillStyle='#a85a3c';g.fillRect(-k*.13,k*.15,k*.26,k*.36);
    g.fillStyle='#33101f';g.beginPath();g.ellipse(0,-k*.2,k*.46,k*.5,0,0,TAU);g.fill();g.fillStyle='#c67450';g.beginPath();g.ellipse(0,-k*.08,k*.34,k*.43,0,0,TAU);g.fill();g.fillStyle='#33101f';g.beginPath();g.moveTo(-k*.36,-k*.14);g.quadraticCurveTo(-k*.2,-k*.46,k*.08,-k*.45);g.quadraticCurveTo(k*.3,-k*.4,k*.36,-k*.12);g.quadraticCurveTo(k*.42,-k*.6,0,-k*.62);g.quadraticCurveTo(-k*.44,-k*.6,-k*.36,-k*.14);g.fill();
    const pis=Math.sin(t*.8)>.985?.1:1;for(const d of[-1,1]){g.fillStyle='#fff';g.beginPath();g.ellipse(d*k*.14,-k*.08,k*.075,k*.05*pis,0,0,TAU);g.fill();g.fillStyle='#1c0a14';g.beginPath();g.arc(d*k*.14+ox,-k*.08+oy,k*.036*pis,0,TAU);g.fill();g.strokeStyle='#33101f';g.lineWidth=k*.026;g.beginPath();g.moveTo(d*k*.07,-k*(.18+.05*tri));g.lineTo(d*k*.22,-k*(.18-.04*tri));g.stroke()}
    g.strokeStyle='#8c4128';g.lineWidth=k*.022;g.beginPath();g.moveTo(0,-k*.03);g.lineTo(k*.03,k*.08);g.lineTo(-k*.02,k*.09);g.stroke();g.strokeStyle='#7a1533';g.lineWidth=k*.034;g.beginPath();g.moveTo(-k*.12,k*(.2+.03*tri));g.quadraticCurveTo(0,k*(.27-.13*tri),k*.12,k*(.2+.03*tri));g.stroke();
    if(tri>.5){const l=(t*.3)%1;g.fillStyle='#7ccdf5';g.globalAlpha=al*Math.sin(l*Math.PI)*(tri-.5)*2;g.beginPath();g.ellipse(k*.15,-k*.02+l*k*.35,k*.02,k*.035,0,0,TAU);g.fill()}g.restore()};
  if(sp>.04)rosto(sp*k*.5,.45,-.3);rosto(-sp*k*.18,1,sp);g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.moveTo(x-rx,my+ry*.1);g.lineTo(x-rx*.1,my-ry);g.lineTo(x+rx*.2,my-ry);g.lineTo(x-rx,my+ry*.45);g.fill();g.restore();
  /* as costas de quem olha */
  const e=u*.3,X=x-u*(cel||!livro?.2:.27),Y=H+e*.12;g.fillStyle='#2b1a5e';g.beginPath();g.moveTo(X-e*.8,Y);g.quadraticCurveTo(X-e*.78,Y-e*.82,X-e*.18,Y-e*.92);g.lineTo(X+e*.18,Y-e*.92);g.quadraticCurveTo(X+e*.78,Y-e*.82,X+e*.8,Y);g.fill();g.fillStyle='#33101f';g.beginPath();g.ellipse(X+Math.sin(t*.8)*e*.02,Y-e*1.3,e*.4,e*.48,0,0,TAU);g.fill();
};
Cenas.base.espelho=()=>({sep:.5,mx:.5,my:.5,tensao:0});
Som.mundos.espelho=Som.trilha([220,277.18,329.63,369.99,440],930,{dens:.5,dur:3,vol:.07,pad:.05,s:83});
const faces=[{t:'A pessoa que dá conta',v:'conta'},{t:'A que faz todo mundo rir',v:'rir'},{t:'A que não incomoda',v:'quieta'},{t:'A que não precisa de ninguém',v:'forte'}],face={conta:'a que dá conta',rir:'a que faz todo mundo rir',quieta:'a que não incomoda',forte:'a que não precisa de ninguém'};
const lenta=s=>s.t.filter(x=>x[0]).reduce((a,b)=>b[1]>a[1]?b:a,['',0]);
novo('espelho',{titulo:'Quando ninguém olha',emocao:'Verdade',tempo:'6 minutos',frase:'Um espelho que repara em quanto você demora para responder.',nos:{
  inicio:{linhas:['Este espelho não vai dizer {frio|quem você é.}','Ele só presta atenção em {lenta|como você responde.}','Quando perguntam se está tudo bem, você diz a verdade?'],gesto:{tipo:'regua',k:'verdade',nome:'dizer a verdade quando perguntam se está tudo bem',min:0,max:10,valor:5,polos:['nunca','sempre'],fmt:n=>['Nunca','Quase nunca','Muito raramente','Raramente','Menos do que deveria','Metade das vezes','Um pouco mais que a metade','Muitas vezes','Na maioria das vezes','Quase sempre','Sempre'][n],vivo:(s,n)=>{s.a.sep=1-n/10},vai:'mostra'}},
  mostra:{linhas:s=>[s.r.verdade<=3?'Então o seu rosto {treme.a|aprendeu a responder} antes de você.':s.r.verdade<=7?'Às vezes sim, às vezes não. {sussurra|Depende de quem pergunta.}':'Isso é raro. {brilha.a|E dá trabalho.}','Qual dessas pessoas você {cresce|mostra mais?}'],gesto:{tipo:'escolhe',k:'mostra',nome:'qual pessoa você mostra mais',ops:faces,vai:'cansa'}},
  cansa:{entra:s=>{s.a.sep=Math.max(.45,s.a.sep)},linhas:['E qual delas {afunda.a|cansa mais?}'],gesto:{tipo:'escolhe',k:'cansa',nome:'qual pessoa cansa mais',ops:faces,vai:'elogio'}},
  elogio:{linhas:s=>[s.r.mostra===s.r.cansa?'{frio|A mesma.} Você mostra mais justamente a que mais cansa.':`Você mostra {cresce|${face[s.r.mostra]}.} E descansa dela carregando {afunda.a|${face[s.r.cansa]}.}`,'O que as pessoas elogiam em você {lenta|sem saber quanto custa?}'],gesto:{tipo:'escreve',k:'elogio',nome:'O que elogiam em você',vai:'opiniao'}},
  opiniao:{linhas:s=>[s.r.elogio?{t:`{brilha.a|${ponto(s.r.elogio)}}`,c:'eco'}:'Nem tudo precisa {sussurra|ser dito ao espelho.}',s.r.elogio?'Alguém já agradeceu {lenta|pelo preço,} e não só pelo resultado?':'De quem é a opinião que {treme.a|mais pesa} em você?',...(s.r.elogio?['De quem é a opinião que {treme.a|mais pesa} em você?']:[])],gesto:{tipo:'escolhe',k:'opiniao',nome:'de quem é a opinião que mais pesa',ops:[{t:'Da minha família',v:'da sua família'},{t:'De quem eu amo',v:'de quem você ama'},{t:'De gente que mal conheço',v:'de gente que você mal conhece'},{t:'A minha',v:'a sua'}],vai:'reparou'}},
  reparou:{linhas:s=>{const[q,n]=lenta(s);return n<5?['O espelho reparou: {frio|você respondeu tudo em poucos segundos.}','Foi porque já sabia, ou para {lenta|não ficar muito tempo ali?}']:['O espelho reparou numa coisa.',`Você demorou {cresce.a|${Math.round(n)} segundos} em uma pergunta: ${q}.`,'O que tinha ali?']},gesto:{tipo:'escolhe',k:'pausa',ops:[{t:'Vergonha',v:'vergonha'},{t:'Uma dúvida de verdade',v:'duvida'},{t:'Nada, eu só estava lendo',v:'nada'},{t:'Algo que não cabe num botão',v:'fundo'}],vai:'segredo'}},
  segredo:{linhas:s=>[{vergonha:'Vergonha costuma morar perto de {brilha.a|algo importante.}',duvida:'Ter dúvida sobre si é sinal de que {cresce.a|você ainda está olhando.}',nada:'Justo. {sussurra|Espelhos também exageram.}',fundo:'Quase nada {lenta|que importa} cabe.'}[s.r.pausa],'Se ninguém nunca fosse saber, o que você faria {flutua.a|mais vezes?}'],gesto:{tipo:'escreve',k:'segredo',nome:'O que você faria mais vezes',vai:'encarar'}},
  encarar:{linhas:s=>[s.r.segredo?'E por que isso {lenta|precisa de segredo?} {sussurra|Não responda. Só deixe a pergunta aí.}':'Esse fica {sussurra|do lado de dentro.}',{t:'{lenta|Agora olhe de volta.}',c:'grande'}],gesto:{tipo:'aperta',t:'Segure o olhar',seg:5,vivo:(s,v)=>{s.a.sep=Math.max(0,.75*(1-v))},solta:s=>{s.a.sep=.75},fim:()=>Som.sino(440),depois:1400,vai:'bem'}},
  bem:{linhas:['O reflexo {brilha.a|parou no lugar.}','Então, de novo, a primeira pergunta. Só que desta vez sem ninguém olhando.',{t:'Está {lenta|tudo bem?}',c:'grande'}],gesto:{tipo:'escolhe',k:'bem',ops:[{t:'Está',v:'sim'},{t:'Mais ou menos',v:'meio'},{t:'Não está',v:'nao'}],vai:'fim'}},
  fim:{linhas:s=>[{sim:'Que bom. {brilha.a|Repare como foi dizer isso sem precisar convencer ninguém.}',meio:'Mais ou menos {cresce.a|é uma resposta inteira.}',nao:'{lenta|Foi verdade,} e você disse. {sussurra|Isso já é diferente de ontem.}'}[s.r.bem],...(s.r.bem==='nao'?['Você não precisa resolver hoje. Só {cresce.a|não precisa ser só você} a saber disso.']:[])],gesto:{tipo:'reflexo'}}},
  final:s=>{const[q,n]=lenta(s);return{titulo:'O que o espelho viu',texto:[
    `Você mostra mais ${face[s.r.mostra]}.`+(s.r.mostra===s.r.cansa?' E é ela que mais cansa.':` Quem mais cansa é ${face[s.r.cansa]}.`),
    s.r.elogio&&`Elogiam em você, sem saber quanto custa: ${ponto(semPonto(s.r.elogio))}`,
    s.r.opiniao==='a sua'?'A opinião que mais pesa é a sua. Vale perguntar se ela é gentil.':`A opinião que mais pesa é ${s.r.opiniao}.`,
    n>=5&&`A pergunta em que você mais demorou: ${q}.`,
    s.r.segredo&&`Se ninguém fosse saber, você faria mais vezes: ${ponto(semPonto(s.r.segredo))}`,
    {sim:'Está tudo bem, e você disse isso sem plateia.',meio:'Está mais ou menos, e você disse isso sem enfeitar.',nao:'Não está tudo bem. Escolha uma pessoa e repita essa frase para ela hoje, do mesmo jeito.'}[s.r.bem]]}}});

/* ---------- A LIGAÇÃO QUE VOCÊ NÃO FEZ: um orelhão e uma ficha ---------- */
Cenas.ligacao=(g,W,H,t,c,livro)=>{
  const{cel,x,u}=lugar(W,H,livro);g.fillStyle='#ff8a1f';g.fillRect(0,0,W,H);g.fillStyle='#ffab3d';g.beginPath();g.arc(x-u*.05,H-u*.42,u*.5,0,TAU);g.fill();g.fillStyle='#ffc95c';g.beginPath();g.arc(x-u*.05,H-u*.42,u*.34,0,TAU);g.fill();
  /* prédios e fios */
  g.fillStyle='#e8641a';const rp=rnd(19);for(let i=0;i*u*.17<W+u*.2;i++){const h=u*(.12+rp()*.26);g.fillRect(i*u*.17,H-u*.08-h,u*.155,h)}
  const fio=(p,k)=>(livro&&!cel?76+k*12:H-u*(.93+k*.05))+Math.sin(((p-x)/u*1.1+.5)*Math.PI)*-u*(livro&&!cel?.012:.03);g.strokeStyle='#151a52';g.lineWidth=Math.max(1.5,u*.005);for(let k=0;k<2;k++){g.beginPath();for(let i=0;i<=30;i++)g[i?'lineTo':'moveTo'](i/30*W,fio(i/30*W,k));g.stroke()}
  g.fillStyle='#151a52';for(let i=0;i<7;i++){const X0=x-u*.5+i*u*.14+(i%2)*u*.03,v=lim(c.voo*1.5-i*.07),X=X0-v*u*(.4+i*.1),Y=fio(X0,i%2)-u*.017-v*u*(.12+i%3*.09),as=v>.02?Math.sin(t*14+i)*u*.02:0;g.beginPath();g.ellipse(X,Y,u*.02,u*.012,-.25,0,TAU);g.fill();g.beginPath();g.arc(X+u*.017,Y-u*.01,u*.009,0,TAU);g.fill();if(v>.02&&v<1){g.lineWidth=u*.008;g.beginPath();g.moveTo(X,Y);g.lineTo(X-u*.015,Y-as);g.stroke()}}
  g.fillStyle='#151a52';g.fillRect(0,H-u*.08,W,u*.08+2);
  /* orelhão */
  const ox=x+u*.1,oy=H-u*.56,r=u*.23,tr=c.toque*Math.sin(t*60)*u*.004;g.save();g.translate(tr,0);g.fillStyle='#151a52';g.fillRect(ox-u*.014,oy,u*.028,u*.5);
  if(c.toque>.03)for(let i=0;i<3;i++){const q=(t*.9+i/3)%1;g.strokeStyle=`rgba(255,255,255,${(1-q)*c.toque})`;g.lineWidth=u*.01;g.beginPath();g.ellipse(ox,oy,r*(1.1+q*.9),r*(1.2+q*.9),0,Math.PI*1.12,Math.PI*1.88);g.stroke()}
  g.fillStyle='#1b47c9';g.beginPath();g.moveTo(ox-r*.92,oy+r*.72);g.bezierCurveTo(ox-r*1.35,oy-r*.7,ox-r*.6,oy-r*1.25,ox,oy-r*1.25);g.bezierCurveTo(ox+r*.6,oy-r*1.25,ox+r*1.35,oy-r*.7,ox+r*.92,oy+r*.72);g.quadraticCurveTo(ox,oy+r*.95,ox-r*.92,oy+r*.72);g.fill();
  g.fillStyle='#0b1a63';g.beginPath();g.moveTo(ox-r*.74,oy+r*.68);g.bezierCurveTo(ox-r*1.02,oy-r*.45,ox-r*.5,oy-r*.95,ox,oy-r*.95);g.bezierCurveTo(ox+r*.5,oy-r*.95,ox+r*1.02,oy-r*.45,ox+r*.74,oy+r*.68);g.quadraticCurveTo(ox,oy+r*.82,ox-r*.74,oy+r*.68);g.fill();g.strokeStyle='#6f9bff';g.lineWidth=u*.01;g.lineCap='round';g.beginPath();g.moveTo(ox-r*.96,oy-r*.2);g.quadraticCurveTo(ox-r*.86,oy-r*.85,ox-r*.4,oy-r*1.07);g.stroke();
  g.fillStyle='#c9d3e6';g.beginPath();g.roundRect(ox-r*.02,oy-r*.55,r*.52,r*.95,r*.06);g.fill();g.fillStyle='#151a52';for(let i=0;i<12;i++)g.fillRect(ox+r*(.08+i%3*.13),oy+r*(-.22+(i/3|0)*.13),r*.08,r*.08);g.fillStyle='#ffc95c';g.fillRect(ox+r*.1,oy-r*.46,r*.28,r*.13);g.restore();
  /* quem liga */
  const X=ox-u*.17,b=H-u*.07,e=u*.5,f=c.fone;g.fillStyle='#8b1238';g.beginPath();g.moveTo(X-e*.19,b-e*.22);g.quadraticCurveTo(X-e*.17,b-e*.78,X-e*.04,b-e*.82);g.lineTo(X+e*.05,b-e*.82);g.quadraticCurveTo(X+e*.17,b-e*.76,X+e*.17,b-e*.22);g.fill();g.fillStyle='#151a52';for(const d of[-.1,.04]){g.fillRect(X+e*d,b-e*.23,e*.075,e*.23);g.fillRect(X+e*d,b-e*.035,e*.13,e*.04)}
  g.fillStyle='#9a5233';g.beginPath();g.arc(X+e*.02,b-e*.94,e*.105,0,TAU);g.fill();g.fillStyle='#23102a';g.beginPath();g.arc(X-e*.01,b-e*.97,e*.115,Math.PI*.6,Math.PI*1.92);g.fill();
  g.strokeStyle='#8b1238';g.lineWidth=e*.07;const hx=X+e*(.28-.16*f),hy=b-e*(.62+.32*f);g.beginPath();g.moveTo(X+e*.06,b-e*.74);g.lineTo(X+e*(.17+.04*f),b-e*(.56+.1*f));g.lineTo(hx,hy);g.stroke();g.strokeStyle='#eef3ff';g.lineWidth=e*.045;g.beginPath();g.moveTo(hx,hy-e*.08);g.lineTo(hx+e*.015,hy+e*.09);g.stroke();g.lineWidth=e*.014;g.beginPath();g.moveTo(hx,hy+e*.09);g.quadraticCurveTo(hx+e*.05,hy+e*(.32+.02*Math.sin(t*2)),ox+r*.04,oy+r*.2);g.stroke();
};
Cenas.base.ligacao=()=>({toque:0,voo:0,fone:.15,tensao:0});
Som.mundos.ligacao=Som.trilha([174.61,220,261.63,293.66,349.23],870,{dens:.5,dur:3,vol:.07,pad:.05,vento:.05,s:29});
const tempos=['Alguns dias','Algumas semanas','Alguns meses','Um ano','Alguns anos','Muitos anos'],pessoa=s=>semPonto(s.r.quem)||'essa pessoa';
const entre={desculpa:'um pedido de desculpas',obrigado:'um obrigado',amo:'um “eu te amo”',briga:'uma briga que ninguém terminou',tempo:'só o tempo'};
novo('ligacao',{titulo:'A ligação que você não fez',emocao:'Coragem',tempo:'4 minutos',frase:'Um orelhão, uma ficha e uma pessoa.',nos:{
  inicio:{linhas:['Você tem {brilha.a|uma ficha.} Dá para uma ligação.','Não precisa ser a mais urgente. Só a pessoa que {lenta|apareceu agora} na sua cabeça.','Quem?'],gesto:{tipo:'escreve',k:'quem',curto:1,max:40,nome:'Quem você quer chamar',pular:'Prefiro não dizer o nome',vai:'pode'}},
  pode:{linhas:s=>[s.r.quem?{t:`{brilha.a|${ponto(maiuscula(s.r.quem))}}`,c:'eco'}:'Tudo bem. {sussurra|Você sabe quem é.}','Essa pessoa {lenta|ainda pode atender?}'],gesto:{tipo:'escolhe',k:'pode',ops:[{t:'Pode',v:'sim'},{t:'Não pode mais',v:'nao'},{t:'Não sei',v:'talvez'}],vai:'faz'}},
  faz:{linhas:s=>[...(s.r.pode==='nao'?['Esta ficha é antiga. {brilha.a|Ela funciona mesmo assim.}','Faz quanto tempo que você {lenta|não ouve essa voz?}']:[s.r.pode==='talvez'?'Não saber {frio|também é uma distância.}':'Então existe um número, {cresce.a|e alguém do outro lado.}','Faz quanto tempo que vocês não conversam {lenta|de verdade?}'])],gesto:{tipo:'regua',k:'faz',nome:'Há quanto tempo',min:0,max:5,valor:2,fmt:n=>tempos[n],vai:'entre'}},
  entre:{linhas:['O que ficou {frio|sem ser dito?}'],gesto:{tipo:'escolhe',k:'entre',ops:[{t:'Um pedido de desculpas',v:'desculpa'},{t:'Um obrigado',v:'obrigado'},{t:'Um “eu te amo”',v:'amo'},{t:'Uma briga que ninguém terminou',v:'briga'},{t:'Nada. Foi só o tempo',v:'tempo'}],vai:'frase'}},
  frase:{linhas:s=>[{desculpa:'Desculpa não apaga. {lenta|Mas avisa que você viu.}',obrigado:'Muita gente {apaga|nunca fica sabendo} o bem que fez.',amo:'Três palavras. {treme.a|E como pesam} antes de sair.',briga:'Às vezes os dois já esqueceram o motivo {frio|e só lembram do silêncio.}',tempo:'O tempo não briga com ninguém. {apaga|Só vai passando no meio.}'}[s.r.entre],'Escreva {cresce.a|a primeira frase.} Só ela.'],gesto:{tipo:'escreve',k:'frase',max:140,nome:'A primeira frase da ligação',pular:'Não acho as palavras',vai:'chama'}},
  chama:{linhas:['Agora coloque a ficha {lenta|e espere chamar.}'],gesto:{tipo:'aperta',t:'Segure o telefone',seg:9,ini:s=>{s.a.fone=1;Som.nota(1800,.08,.12,'triangle');Som.nota(2500,.12,.08,'triangle')},vivo:(s,v,a)=>{const n=x=>Math.floor((x*9+2.4)/3),on=v*9%3>.6&&v*9%3<1.9;s.a.toque=on?1:0;if(n(v)!==n(a)){Som.nota(425,1.1,.11,'sine');Som.vibra(200)}if(v>.3)s.a.voo=1},solta:s=>{s.a.fone=.15;s.a.toque=0;s.a.voo=0},fim:s=>{s.a.toque=0;Som.silencio(2.5)},depois:1600,vai:s=>s.r.pode==='nao'?'voz':'impede'}},
  voz:{linhas:s=>['Ninguém atende. {lenta|Você já sabia.}',s.r.frase?{t:`{flutua.a|“${s.r.frase}”}`,c:'eco'}:'Você não achou as palavras. {sussurra|E talvez essa pessoa conhecesse o seu silêncio.}',s.r.frase?'Mas a frase {cresce.a|saiu de você.} Ela estava parada aí fazia tempo.':'Ficar na linha {cresce.a|também é dizer.}','Se essa voz pudesse responder, {lenta|o que diria?}'],gesto:{tipo:'escreve',k:'resposta',max:140,nome:'O que essa voz diria',vai:'vozfim'}},
  vozfim:{linhas:s=>[s.r.resposta?{t:`{brilha.a|“${s.r.resposta}”}`,c:'eco'}:'Essa resposta {sussurra|é só de vocês.}',s.r.resposta?'Você sabia o que ela diria. {lenta|É assim que alguém continua.}':'Quem a gente amou muito {lenta|continua respondendo baixinho.}'],gesto:{tipo:'reflexo'}},
  impede:{linhas:s=>['Este orelhão é só um desenho. {frio|Ninguém vai atender aqui.}',s.r.frase?'Mas agora {cresce.a|você já tem a frase.}':'Mas você ficou na linha. {cresce.a|Já é mais do que ontem.}','O que impede você de ligar {lenta|de verdade?}'],gesto:{tipo:'escolhe',k:'impede',ops:[{t:'Nada, na verdade',v:'nada'},{t:'Orgulho',v:'orgulho'},{t:'Medo da resposta',v:'medo'},{t:'Não tenho mais como achar',v:'perdi'},{t:'Essa conversa não me faria bem',v:'mal'}],vai:'fim'}},
  fim:{linhas:s=>[{nada:'Então o telefone está {brilha.a|bem aí,} na sua mão ou ao seu lado.',orgulho:'Orgulho também espera o telefone tocar. {sussurra|Dos dois lados.}',medo:'A resposta pode doer. {lenta|O silêncio já dói faz tempo.}',perdi:'Então a frase {flutua|fica com você.} Escrever também é entregar.',mal:'Então {cresce.a|não ligue.} Querer bem de longe, ou nem querer, também é cuidar de si.'}[s.r.impede]],gesto:{tipo:'reflexo'}}},
  final:s=>{const nome=maiuscula(pessoa(s));return{titulo:s.r.impede==='mal'?'A ligação que não precisa ser feita':'O que você tem para dizer',texto:[
    s.r.pode==='nao'?`${nome} não pode mais atender. Faz ${tempos[s.r.faz].toLowerCase()} que você não ouve essa voz.`:`${nome}. Vocês não conversam de verdade há ${tempos[s.r.faz].toLowerCase()}.`,
    s.r.entre==='tempo'?'Entre vocês não ficou uma ferida, ficou só o tempo.':`Entre vocês ficou ${entre[s.r.entre]}.`,
    s.r.frase&&`A sua primeira frase: “${s.r.frase}”`,s.r.resposta&&`E a resposta que você ouviu por dentro: “${s.r.resposta}”`,
    s.r.pode==='nao'?'Essa conversa pode continuar numa carta, numa visita ou em voz alta, quando der saudade.':{nada:'Nada impede. Feche esta página e ligue.',orgulho:'O que impede é o orgulho. Uma mensagem curta costuma passar por baixo dele.',medo:'O que impede é o medo da resposta. Você controla a frase. A resposta é da outra pessoa.',perdi:'Você não tem mais como achar essa pessoa. A frase continua verdadeira.',mal:'Você sabe que essa conversa não faria bem. Respeitar isso também é coragem.'}[s.r.impede]]}}});
}
