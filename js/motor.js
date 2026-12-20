/* Motor: lê os nós, anima as letras e conduz os gestos. */
{
const $=q=>document.querySelector(q),B=document.body,cria=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const livro=$('#livro'),linhas=$('#linhas'),gesto=$('#gesto'),achados=$('#achados'),seguir=$('#seguir'),hud=$('#hud'),veu=$('#veu'),fx=$('#fx'),texto=$('#texto');
const espera=ms=>new Promise(r=>setTimeout(r,ms));
let id,H,s,no,lista,li,ger=0,revela=null,travado=true,limpaGesto=()=>{},rachas=[];
const salvo=()=>{try{return JSON.parse(localStorage.getItem('zort'))||{}}catch{return{}}};
let memoria=salvo(),calmo=memoria.calmo??matchMedia('(prefers-reduced-motion:reduce)').matches;const pintaMov=()=>{document.documentElement.classList.toggle('calmo',calmo);$('#mov').textContent=calmo?'Ligar animações':'Animações ligadas'};pintaMov();const guarda=()=>{try{localStorage.setItem('zort',JSON.stringify(memoria))}catch{}};
const comNome=t=>t.replaceAll('@nome',s.nome||'você');

/* ---------- capa ---------- */
const capas={};
const TUDO={...HISTORIAS,...POEMAS,...PERGUNTAS},grupo=h=>h.poema?'poemas':h.pergunta?'perguntas':'historias';
for(const[k,h]of Object.entries(TUDO)){
  const b=cria('button','painel p-'+k);b.type='button';const cv=cria('canvas'),f=cria('span','ficha'),m=cria('span','meta');
  f.append(cria('strong','',h.titulo),...(h.poema?[cria('em','',h.poeta)]:[]),cria('span','',h.frase),m);if(h.poema){b.classList.add('ePoema');b.hidden=true}if(h.pergunta)b.classList.add('ePergunta');b.append(cv,f);$('#paineis').append(b);
  capas[k]={b,cv,m,h,c:Cenas.base[k](),quer:{x:.42,y:.74}};
  b.onclick=()=>{Som.liga();abrir(k)};
  b.onpointermove=e=>{const r=b.getBoundingClientRect();capas[k].quer={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height};capas[k].dentro=1};
  b.onpointerleave=()=>{capas[k].dentro=0};
}
function pintaCapa(){for(const[k,p]of Object.entries(capas)){const f=memoria[k]||[];if(p.h.poema){p.m.replaceChildren(cria('b','',p.h.emocao),f.length?'. Já sentido':'');continue}if(p.h.pergunta){p.m.replaceChildren(cria('b','',p.h.emocao),` em ${p.h.tempo}`+(f.length?'. Já respondido':''));continue}p.m.replaceChildren(cria('b','',p.h.emocao),` em ${p.h.tempo}`+(f.length?`. ${f.length} de ${p.h.finais} finais`:''));
  /* a capa lembra o que você fez */
  if(k==='saudade')p.c.vida=f.length?.45:1;if(k==='raiva')p.c.tensao=f.includes('heranca')?.8:0;if(k==='medo')p.c.perto=f.includes('achei')?0:f.length?1:.6}}

/* ---------- desenho ---------- */
const lim01=v=>Math.max(0,Math.min(.94,v));let qs=1,ant=0;const lerp=(o,k,v,f)=>o[k]+=(v-o[k])*(1-(1-f)**qs);
function quadro(ms){const t=ms/1000;qs=Math.min(60,(ms-ant)/16.7);ant=ms;
  if(id){for(const k in s.a)lerp(s.c,k,s.a[k],k==='lx'||k==='ly'?.22:k==='pressao'?.3:k==='casa'||k==='mx'||k==='my'?.12:k==='sonhos'||k==='astro'||k==='queda'||k==='uma'?.028:k==='toque'?.2:.045);
    if(id==='medo'){Som.p.tensao=s.c.tensao;livro.style.setProperty('--lx',s.c.lx*100+'%');livro.style.setProperty('--ly',s.c.ly*100+'%');livro.style.setProperty('--lr',Math.max(250,Math.min(innerWidth,innerHeight)*.56)*(.25+.75*s.c.on)+'px')}
    if(id==='raiva')Som.p.pressao=s.c.pressao;if(id==='guerra'||id==='farol')Som.p.tensao=s.a.tensao;
    const[g,W,A]=Cenas.ajusta($('#cena'),1.5);Cenas[id](g,W,A,t,s.c,true)}
  else for(const[k,p]of Object.entries(capas)){if(p.b.hidden)continue;if('mx'in p.c){lerp(p.c,'mx',p.dentro?p.quer.x:.5+Math.sin(t*.6)*.4,.08);lerp(p.c,'my',p.dentro?p.quer.y:.5,.08)}if(k==='tempo')lerp(p.c,'foi',p.dentro?lim01(p.quer.x):.28,.05);if(k==='bagagem')lerp(p.c,'peso',p.dentro?1:.4,.06);if(k==='espelho')lerp(p.c,'sep',p.dentro?1:.1,.06);if(k==='ligacao'){lerp(p.c,'toque',p.dentro?1:0,.1);lerp(p.c,'voo',p.dentro?1:0,.03);lerp(p.c,'fone',p.dentro?1:.15,.08)}if(k==='tabacaria')lerp(p.c,'sonhos',p.dentro?1:.22,.04);if(k==='autopsi')lerp(p.c,'trem',p.dentro?1:0,.06);if(k==='fanatismo')lerp(p.c,'astro',p.dentro?.9:.2,.05);if(k==='intimos')lerp(p.c,'boca',p.dentro?.8:0,.08);if(k==='fogo')lerp(p.c,'junto',p.dentro?1.2:.2,.05);if(k==='medo'){const q=p.dentro?p.quer:innerWidth<700?{x:.72,y:.55+Math.sin(t*.7)*.06}:{x:.45+Math.sin(t*.5)*.12,y:.68+Math.cos(t*.8)*.05};lerp(p.c,'lx',q.x,.08);lerp(p.c,'ly',q.y,.08)}
    if(k==='raiva')lerp(p.c,'pressao',p.dentro&&!calmo?.6:0,.05);if(k==='saudade')lerp(p.c,'tensao',p.dentro?.6:0,.05);
    const vr=p.cv.getBoundingClientRect();if(vr.right<0||vr.left>innerWidth||vr.bottom<0||vr.top>innerHeight)continue;const[g,W,A]=Cenas.ajusta(p.cv,1.25);if(W&&A)Cenas[k](g,W,A,t,p.c,false)}
  requestAnimationFrame(quadro)}

/* ---------- texto ---------- */
function palavra(t,marca,d){const[ef,tinta]=(marca||'').split('.'),w=cria('span','w'+(ef?' e-'+ef:'')+(tinta?' k-'+tinta:''));w.style.setProperty('--d',d+'ms');
  if(ef)[...t].forEach((ch,i)=>{const l=cria('span','l',ch);l.style.setProperty('--i',i);w.append(l)});else w.textContent=t;return w}
function pausa(t,marca){const ef=(marca||'').split('.')[0];if(H.poema)return 150+t.length*20+(ef==='lenta'?t.length*140:ef==='sussurra'?t.length*50:ef==='explode'?260:ef?160:0)+(/[.!?…:”]$/.test(t)?420:/[,;—]$/.test(t)?240:0);return 75+t.length*13+(ef==='lenta'?t.length*140:ef==='sussurra'?t.length*55:ef?90:0)+(/[.!?…:]$/.test(t)?330:/,$/.test(t)?150:0)}
function mostra(item){
  const o=typeof item==='string'?{t:item}:item,p=cria('p','linha '+(o.c||'')),v=cria('span');v.setAttribute('aria-hidden','true');
  for(const a of linhas.children)a.classList.add('velha');
  if(o.a)Object.assign(s.a,o.a);if(o.f)o.f();
  let d=120;const tempos=[];let fala='';
  const add=(t,ef)=>{for(const x of t.split(/\s+/).filter(Boolean)){
      v.append(palavra(x,ef,d),' ');fala+=x+' ';tempos.push(d);d+=pausa(x,ef)}};
  if(o.bilhete){ /* carta com lacunas no lugar do que se perdeu */
    const re=/\[(.+?)\]([.,]?)|([^\[]+)/g;let m;while(m=re.exec(o.t)){if(m[3])add(m[3]);else{const x=comNome(m[1]);if(s.guardou[m[1]])add(x+m[2],'cresce');else{const w=cria('span','w');w.style.setProperty('--d',d+'ms');const g=cria('span','vao');g.style.width=Math.max(2,x.length*.5)+'em';w.append(g,m[2]);v.append(w,' ');fala+='espaço em branco ';d+=260}}}
  }else for(const m of o.t.matchAll(/\{([\w.]+)\|([^}]*)\}|([^{]+)/g))m[1]?add(comNome(m[2]),m[1]):add(comNome(m[3]));
  p.append(v,cria('span','sr',fala));linhas.append(p);
  requestAnimationFrame(()=>texto.scrollTo({top:texto.scrollHeight,behavior:'smooth'}));
  const tms=tempos.map((x,i)=>i%2?0:setTimeout(()=>Som.letra(id),x));
  const g=ger,fim=()=>{if(g!==ger||!revela)return;tms.forEach(clearTimeout);clearTimeout(revela.tm);revela=null;rolar();depois()};
  revela={tm:setTimeout(fim,d+250),pula(){p.classList.add('pronto');fim()}};
  seguir.hidden=true;
}
/* nos poemas, o verso seguinte chega sozinho depois de um respiro */
let solo=true,respiro;
const agenda=()=>{clearTimeout(respiro);if(!H.poema||!solo)return;const u=linhas.lastElementChild,n=u?.textContent.length/2||20;respiro=setTimeout(()=>{if(!travado&&!revela&&!seguir.hidden)avanca()},1500+n*26+(li>=lista.length?1500:0))};
function depois(){if(H.poema&&!no.gesto)setTimeout(agenda);else if(H.poema&&li<lista.length)setTimeout(agenda);
  if(li<lista.length)seguir.hidden=false;else if(no.gesto)abreGesto();else seguir.hidden=false}
function avanca(){Som.liga();clearTimeout(respiro);if(travado)return;if(revela)return revela.pula();if(seguir.hidden)return;
  if(li<lista.length){if(id==='medo'&&innerWidth<700){s.a.lx=.5;s.a.ly=.5}mostra(lista[li++])}else ir(no.vai)}
async function ir(q){
  const g=ger;travado=true;seguir.hidden=true;limpaGesto();limpaGesto=()=>{};
  const dest=typeof q==='function'?q(s):q,prox=H.nos[dest];
  if(prox.ferir){await(ferir[prox.ferir]||H.ferir[prox.ferir])(kit);if(g!==ger)return}
  linhas.classList.add('fora');await espera(360);if(g!==ger)return;
  gesto.replaceChildren();achados.replaceChildren();B.classList.remove('procura');
  linhas.replaceChildren();linhas.classList.remove('fora');no=prox;
  if(id==='raiva')s.a.pressao=0;if(id!=='medo')s.a.tensao=0;
  no.entra?.(s);pintaHud();lista=typeof no.linhas==='function'?no.linhas(s):no.linhas;li=0;travado=false;
  if(lista.length)mostra(lista[li++]);else depois();
}
function pintaHud(){hud.replaceChildren();if(id!=='medo')return;for(let i=0;i<7;i++)hud.append(cria('i','fos'+(i<s.fosforos?'':' foi')));hud.append(cria('span','sr',s.fosforos+' fósforos'))}

/* ---------- quando dói ---------- */
function despenca(forca){if(calmo)return;for(const w of linhas.querySelectorAll('.w,.opcoes button,.eu'))w.animate([{},{transform:`translate(${(Math.random()-.5)*forca}px,${innerHeight*.9}px) rotate(${(Math.random()-.5)*forca}deg)`,opacity:.2}],{duration:900+Math.random()*700,easing:'cubic-bezier(.5,0,.9,.6)',fill:'forwards'})}
const apaga=async(ms,...cl)=>{const g=ger;veu.classList.remove('branco','lento');veu.classList.add(...cl,'on');await espera(ms);if(g===ger)veu.classList.remove('on')};
const ferir={
  async tiro(){Som.tiro();Som.silencio(4);Som.vibra(120);s.a.tensao=0;await apaga(2000)},
  async mina(){Som.mina();Som.silencio(5);Som.vibra([400,100,200]);if(!calmo){livro.classList.remove('tremor');void livro.offsetWidth;livro.classList.add('tremor')}await apaga(1900,calmo?'lento':'branco','branco')},
  async branco(){Som.silencio(5);await apaga(3600,'branco','lento');Som.porta()},
  async porta(){Som.silencio(5);Som.perda();despenca(160);s.a.luz=.3;await espera(1900)},
  async chama(){const era=s.a.on;Som.apagar();Som.silencio(2.4);Som.vibra([60,80,400]);s.a.on=0;s.c.on=0;veu.classList.add('on');const g=ger;await espera(2300);if(g!==ger)return;veu.classList.remove('on');s.a.on=era},
  async petalas(){Som.silencio(5);Som.perda();Som.vibra(500);s.a.tensao=1;s.a.vida=.2;B.classList.add('perda');despenca(320);await espera(2400)},
  async grito(){Som.golpe();Som.estilhaco();Som.silencio(3.5);Som.vibra([200,50,300]);if(!calmo){livro.classList.remove('tremor');void livro.offsetWidth;livro.classList.add('tremor')}
    racha();despenca(900);gesto.replaceChildren();await espera(1700)},
  async mudo(){s.esc=(s.esc||1)*.86;Som.silencio(2);livro.style.setProperty('--esc',s.esc);for(const e of linhas.children)e.animate([{},{transform:'scale(.2)',opacity:0}],{duration:900,fill:'forwards'});await espera(900)}
};
function racha(){const x=Math.random()<.5?.04+Math.random()*.1:.86+Math.random()*.1,y=.4+Math.random()*.35,r=[];
  for(let i=0;i<9;i++){let a=i/9*6.28+Math.random()*.5,px=x,py=y;const l=[[px,py]];for(let j=0;j<9;j++){a+=(Math.random()-.5)*.7;px+=Math.cos(a)*(.02+j*.012);py+=Math.sin(a)*(.03+j*.018);l.push([px,py]);if(Math.random()<.22){const a2=a+(Math.random()<.5?.8:-.8);r.push([[px,py],[px+Math.cos(a2)*.06,py+Math.sin(a2)*.09]])}}r.push(l)}
  rachas.push(...r);pintaRachas()}
function pintaRachas(){const[g,W,A]=Cenas.ajusta(fx,2);g.clearRect(0,0,W,A);for(const[c,w,o]of[['rgba(20,0,0,.85)',2.5,0],['rgba(255,255,255,.75)',1,1.6]]){g.strokeStyle=c;g.lineWidth=w;for(const l of rachas){g.beginPath();l.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x*W+o,y*A+o));g.stroke()}}}

/* ---------- gestos ---------- */
/* segurar com dedo, mouse ou teclado; devolve limpeza */
function segura(el,ini,fim){let on=false;const a=e=>{if(e.type==='keydown'&&(e.repeat||!/^( |Enter)$/.test(e.key)))return;e.preventDefault();e.stopPropagation();el.focus({preventScroll:true});if(on)return;on=true;try{el.setPointerCapture(e.pointerId)}catch{}ini()};
  const b=e=>{if(e.type==='keyup'&&!/^( |Enter)$/.test(e.key))return;if(on){on=false;e.preventDefault?.();fim()}};
  el.addEventListener('pointerdown',a);el.addEventListener('keydown',a);for(const t of['pointerup','pointercancel','keyup','blur'])el.addEventListener(t,b);el.addEventListener('contextmenu',e=>e.preventDefault())}
/* conta o tempo de pressão */
function relogio(fn){let ant=performance.now();const tm=setInterval(()=>{const n=performance.now();fn((n-ant)/1000);ant=n},16);return()=>clearInterval(tm)}
const botao=(c,t)=>{const b=cria('button',c,t);b.type='button';return b};
const sente=(b,o)=>{const base=s.a.tensao;for(const e of['pointerenter','focus'])b.addEventListener(e,()=>{s.a.tensao=o.tensao||0});for(const e of['pointerleave','blur'])b.addEventListener(e,()=>{s.a.tensao=base})};
function abreGesto(){const g=no.gesto;gesto.replaceChildren();seguir.hidden=true;limpaGesto=(gestos[g.tipo]||H.gestos[g.tipo])(g,kit)||(()=>{})}
const rolar=()=>setTimeout(()=>texto.scrollTo({top:texto.scrollHeight,behavior:'smooth'}),30);
/* o que uma história pode usar para criar seus próprios gestos e dores */
const treme=()=>{if(calmo)return;livro.classList.remove('tremor');void livro.offsetWidth;livro.classList.add('tremor')};
const kit={livro,linhas,gesto,achados,cria,botao,segura,relogio,espera,despenca,apaga,treme,ir:q=>ir(q),rolar:()=>rolar(),s:()=>s,vez:()=>ger,livre:()=>!travado};
const FRASES=[['medo','Eu estou com medo, Lena.'],['volto','Eu volto. Eu prometo.'],['outro','Se eu não voltar, seja feliz com outro.'],['amor','Amo você desde a chuva na estação.']];
const gestos={
  /* o que a pessoa respondeu, devolvido numa página só dela */
  reflexo(){const g=ger,f=memoria[id]=memoria[id]||[];if(!f.length)f.push('lido');guarda();const b=botao('acao','Ler o que você respondeu');gesto.append(b);
    b.onclick=async e=>{e.stopPropagation();b.disabled=true;linhas.classList.add('fora');await espera(500);if(g!==ger)return;gesto.replaceChildren();linhas.classList.remove('fora');B.classList.add('inteiro');Som.sino(330);
      const r=H.final(s),ps=r.texto.filter(Boolean),d=cria('div','inteira'),ac=cria('div'),co=botao('','Copiar'),de=botao('','Responder de novo'),sai=botao('','Outras perguntas');de.onclick=()=>abrir(id);sai.onclick=fecha;
      const corpo=cria('section');corpo.append(cria('h2','',r.titulo),...ps.map(x=>cria('p','estrofe',x)));
      co.onclick=async()=>{const t=[r.titulo,...ps].join('\n\n');try{await navigator.clipboard.writeText(t);co.textContent='Copiado'}catch{const q=getSelection();q.removeAllRanges();const a=document.createRange();a.selectNodeContents(corpo);q.addRange(a);co.textContent='Texto selecionado'}};
      ac.append(co,de,sai);d.append(corpo,cria('p','nota','Suas respostas não foram salvas nem enviadas. Elas somem quando você sair daqui.'),ac,cria('p','nota','Se alguma pergunta mexeu demais com você, o CVV conversa de graça, a qualquer hora, pelo telefone 188.'));linhas.replaceChildren(d);texto.scrollTop=0;co.focus({preventScroll:true})}},
  /* depois do último verso, o poema inteiro para reler com calma */
  poema(){const g=ger;$('#auto').hidden=true;let foi=false;const f=memoria[id]=memoria[id]||[];if(!f.length)f.push('lido');guarda();
    const abre=async()=>{if(foi)return;foi=true;clearTimeout(tm);linhas.classList.add('fora');await espera(500);if(g!==ger)return;gesto.replaceChildren();linhas.classList.remove('fora');B.classList.add('inteiro');
      const d=cria('div','inteira'),ac=cria('div'),de=botao('','Sentir de novo'),sai=botao('','Outros poemas');de.onclick=()=>abrir(id);sai.onclick=fecha;ac.append(de,sai);
      d.append(cria('h2','',H.titulo),cria('p','autor',`${H.poeta}, ${H.ano}${H.trecho?' (trecho)':''}`),...H.limpo.map(e=>cria('p','estrofe',e.join('\n'))),cria('p','nota',H.nota),ac);linhas.replaceChildren(d);texto.scrollTop=0;de.focus({preventScroll:true})};
    const tm=setTimeout(()=>{if(solo)abre()},5200),b=botao('','Ler o poema inteiro');b.style.cssText='min-height:44px;border-bottom:2px solid';b.onclick=e=>{e.stopPropagation();abre()};gesto.append(b);return()=>{foi=true;clearTimeout(tm)}},
  /* três passos na neve: ouvir o perigo antes de pisar */
  campo(g){B.classList.add('procura');s.a.campo=1;const d=cria('p','dica',g.dica),c=cria('p','conta-passos');gesto.append(d);let n=0,ok=true;
    const passo=()=>{achados.replaceChildren(c);c.textContent=['Primeiro passo','Segundo passo','Último passo'][n];const per=[n===2?.55:.15,n===2?.72:.4,1].sort(()=>Math.random()-.5);
      per.forEach((p,i)=>{const b=botao('neve','Escutar');let desde=0;b.style.left=[18,50,82][i]+'%';b.style.top=[70,63,56][n]+(i===1?3:0)+'%';b.style.setProperty('--dor',p);b.style.setProperty('--bat',(1.35-p*.95)+'s');b.setAttribute('aria-label','Neve '+['à esquerda','no meio','à direita'][i]);
        const ouve=()=>{if(desde||!ok)return;for(const x of achados.querySelectorAll('.neve'))if(x!==b)x.dispatchEvent(new Event('cala'));desde=performance.now();b.classList.add('ouve');s.a.tensao=p;Som.vibra(p>.9?[60,60,60,60,60]:p>.5?[50,120,50]:30);setTimeout(()=>{if(desde)b.textContent='Pisar'},900)},cala=()=>{desde=0;b.classList.remove('ouve');b.textContent='Escutar';if(ok)s.a.tensao=.1};
        b.addEventListener('pointerenter',ouve);b.addEventListener('focus',ouve);b.addEventListener('cala',cala);b.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')cala()});
        b.onclick=e=>{e.stopPropagation();if(!ok)return;if(!desde){ouve();return}if(performance.now()-desde<900)return;Som.letra('medo');if(p===1){ok=false;ir(g.nao)}else if(++n>2){ok=false;s.a.tensao=0;ir(g.sim)}else{s.a.tensao=.1;passo()}};achados.append(b)})};
    passo();return()=>{ok=false;s.a.campo=0}},
  /* riscar duas frases */
  carta(g){const f=cria('div','folha'),d=cria('p','dica',g.dica),b=botao('acao','Entregar ao capelão'),r=new Set();for(const x of linhas.children)x.style.display='none';f.append(cria('p','','Minha Lena,'));b.disabled=true;
    for(const[k,t]of FRASES){const l=botao('');l.append(cria('span','',t));l.setAttribute('aria-pressed','false');l.onclick=e=>{e.stopPropagation();if(r.has(k))r.delete(k);else if(r.size<2)r.add(k);else return;Som.riscar();const on=r.has(k);l.classList.toggle('riscada',on);l.setAttribute('aria-pressed',on);b.disabled=r.size!==2};f.append(l)}
    b.onclick=e=>{e.stopPropagation();if(travado)return;for(const[k]of FRASES)s.carta[k]=!r.has(k);ir(g.vai)};linhas.append(f);gesto.append(d,b);rolar()},
  /* a porta que ninguém quer abrir */
  limiar(g){const b=botao('acao',g.botao);gesto.append(cria('p','dica',g.dica),b);b.onclick=e=>{e.stopPropagation();if(!travado)ir(g.vai)};let i=0;
    const tm=setInterval(()=>{if(i>=g.memorias.length)return;for(const a of linhas.children)a.classList.add('velha');const p=cria('p','linha');g.memorias[i].split(' ').forEach((x,j)=>p.append(palavra(x,'',j*130),' '));linhas.append(p);if(++i===g.memorias.length)Som.porta();rolar()},6000);
    return()=>clearInterval(tm)},
  /* a carta contra a luz */
  contraluz(g){const f=cria('div','folha luz'),b=botao('acao','Segure contra a luz');f.append(cria('p','','Minha Lena,'));for(const[k,t]of FRASES){const p=cria('p',s.carta[k]?'':'oculta');p.append(cria('span','',t));f.append(p)}f.append(cria('p','','Do seu Antônio.'));linhas.append(f);gesto.append(cria('p','dica',g.dica),b);
    let p=0,foi=false,para=()=>{};segura(b,()=>{if(foi)return;para=relogio(dt=>{p=Math.min(1,p+dt/3.5);f.style.setProperty('--p',p);if(p>=1&&!foi){foi=true;para();Som.sino(440);b.remove();gesto.replaceChildren();const c=botao('acao','Dobrar a carta');c.onclick=e=>{e.stopPropagation();if(!travado)ir(g.vai)};setTimeout(()=>{if(f.isConnected)gesto.append(c)},1800)}})},()=>para());return()=>{para()}},
  riscar(g){const b=botao('','Arraste para riscar');b.id='lixa';let x0=null,tent=0,ok=false;
    const acende=()=>{if(ok)return;ok=true;Som.riscar();Som.vibra(60);s.a.on=1;s.fosforos--;B.classList.add('aceso');ir(g.vai)};
    b.onpointerdown=e=>{x0=e.clientX;b.setPointerCapture(e.pointerId)};b.onpointermove=e=>{if(x0!=null&&Math.abs(e.clientX-x0)>130)acende()};
    b.onpointerup=()=>{x0=null};b.onclick=e=>{if(ok)return;if(e.detail===0||++tent>1)acende();else{Som.riscar();b.textContent='Quase. De novo'}};
    gesto.append(b)},
  procurar(g){B.classList.add('procura');gesto.append(cria('p','dica',g.dica));
    for(const o of g.ops){const pode=!o.pode||o.pode(s),b=botao('achado',pode?o.t:o.nao);b.disabled=!pode;b.style.left=Math.min(.78,Math.max(.22,o.x))*100+'%';b.style.top=o.y*100+'%';sente(b,o);
      b.addEventListener('focus',()=>{s.a.lx=o.x;s.a.ly=o.y});b.onclick=e=>{e.stopPropagation();if(!travado)ir(o.vai)};achados.append(b)}},
  respirar(g){const d=cria('p','dica','Segure até ele ir embora.'),b=botao('anel'),i=cria('i','','Segure');b.append(i);gesto.append(d,b);let p=0,foi=false,para=()=>{};
    segura(b,()=>{i.textContent='shhh';para=relogio(dt=>{p+=dt/g.seg;b.style.setProperty('--p',Math.min(1,p));s.a.tensao=.5+Math.min(1,p)*.5;s.a.perto=Math.sin(Math.min(1,p)*3.14);if(p>=1&&!foi){foi=true;para();s.a.perto=.2;ir(g.sim)}})},()=>{if(!foi&&p>.03){foi=true;para();ir(g.nao)}});
    return()=>{foi=true;para()}},
  nome(g){const f=cria('form','nome'),i=cria('input'),b=botao('','É assim');b.type='submit';i.id='nome';i.maxLength=16;i.autocomplete='off';i.setAttribute('aria-label','Como sua avó chama você');f.append(i,b);linhas.append(f);i.focus({preventScroll:true});
    f.onsubmit=e=>{e.preventDefault();const n=i.value.replace(/[{}|@\[\]]/g,'').trim();if(!n){i.focus();return}s.nome=n;i.blur();ir(g.vai)}},
  palavras(g){const p=cria('p','linha fala'),bs=[];let feito=false,paras=[];gesto.append(cria('p','dica',g.dica));
    for(const m of g.frase.matchAll(/\[(.+?)\]([.,]?)|([^\[]+)/g)){if(m[3]){p.append(m[3]);continue}
      const b=botao('seg'),t=comNome(m[1]);b.setAttribute('aria-label','Segurar a palavra '+t);[...t].forEach((c,i)=>{const l=cria('span','l',c);l.style.setProperty('--i',i);b.append(l)});bs.push(b);p.append(b,m[2]);
      let v=0,para=()=>{};segura(b,()=>{if(feito)return;b.classList.add('p');Som.sino(440);para=relogio(dt=>{v+=dt/1.3;b.style.setProperty('--p',v);if(v>=1&&!feito){feito=true;para();s.guardou[m[1]]=1;b.classList.add('ficou');Som.sino(659);Som.vibra(40);
          const gg=ger;setTimeout(()=>{if(gg!==ger)return;Som.perda();bs.filter(x=>x!==b).forEach(x=>x.classList.add('perdida'));setTimeout(()=>{if(gg===ger)ir(g.vai)},3000)},500)}});paras.push(()=>para())},
        ()=>{if(feito)return;para();v=0;b.style.setProperty('--p',0);b.classList.remove('p')})}
    linhas.append(p);rolar();return()=>{feito=true;paras.forEach(f=>f())}},
  opcoes(g){const d=cria('div','opcoes');for(const o of g.ops){const pode=!o.pode||o.pode(s),b=botao('',pode?o.t:o.nao);b.disabled=!pode;sente(b,o);b.onclick=e=>{e.stopPropagation();if(!travado)ir(o.vai)};d.append(b)}linhas.append(d);rolar()},
  falar(g){const d=cria('p','dica',g.dica),b=botao('','Segure');b.id='ar';const eu=cria('p','eu');linhas.append(eu);gesto.append(d,b);let p=0,foi=false,para=()=>{};
    const qual=()=>g.ops[p<.3?0:p<.72?1:2];
    const solta=()=>{para();if(foi)return;if(p<.05){p=0;s.a.pressao=0;eu.textContent='';for(const e of linhas.children)e.style.display='';b.textContent='Segure';return}foi=true;b.disabled=true;const o=qual(),gg=ger;d.remove();setTimeout(()=>{if(gg===ger)ir(o.vai)},1500)};
    segura(b,()=>{if(foi)return;p=0;let cheio=0;for(const e of linhas.children)if(e!==eu)e.style.display='none';
      para=relogio(dt=>{p=Math.min(1,p+dt/4);b.style.setProperty('--p',p);s.a.pressao=p*p;eu.style.setProperty('--p',p);eu.textContent=qual().t;eu.classList.toggle('alto',p>=.72);b.textContent=p<.3?'Baixo':p<.72?'Firme':'Grito';if(p>=1&&(cheio+=dt)>1.2)solta()})},solta);
    return()=>{foi=true;para()}},
  fim(g){const f=memoria[id]=memoria[id]||[],novo=!f.includes(g.id);if(novo)f.push(g.id);guarda();
    const gg=ger;const b=botao('','Ver o que ficou');b.style.cssText='min-height:44px;border-bottom:2px solid';gesto.append(b);
    if(id==='raiva')gesto.style.bottom='34vh';
    b.onclick=async()=>{b.remove();linhas.classList.add('fora');await espera(500);if(gg!==ger)return;linhas.classList.remove('fora');
      const d=cria('div','fim'),acoes=cria('div'),de=botao('','Viver de novo'),sai=botao('','Outras histórias');de.onclick=()=>abrir(id);sai.onclick=fecha;acoes.append(de,sai);
      d.append(cria('h2','',g.titulo),cria('p','',g.texto),cria('p','conta',f.length<H.finais?`Você viveu ${f.length} de ${H.finais} finais.`:'Você viveu todos os finais.'),acoes);linhas.replaceChildren(d);texto.scrollTop=0;livro.style.setProperty('--esc',1);Som.sino(330);de.focus({preventScroll:true})};
  }
};

/* ---------- abrir e fechar ---------- */
function zera(){ger++;clearTimeout(respiro);$('#auto').hidden=true;if(revela){clearTimeout(revela.tm);revela=null}limpaGesto();limpaGesto=()=>{};travado=true;rachas=[];Cenas.limpa();B.className='';veu.className='';livro.classList.remove('tremor');livro.style.removeProperty('--esc');gesto.style.bottom='';linhas.classList.remove('fora');for(const e of[linhas,gesto,achados,hud])e.replaceChildren();seguir.hidden=true}
function abrir(k){zera();id=k;H=TUDO[k];const c=Cenas.base[k](),{caiu,...a}=c;s={c,a,v:{},...H.estado()};H.inicia(s);
  B.dataset.mundo=k;B.classList.toggle('poema',!!H.poema);B.classList.toggle('questao',!!H.pergunta);solo=true;$('#auto').hidden=!H.poema;$('#auto').textContent='Pausar';if(H.dica){const v=ger;setTimeout(()=>{if(v===ger)hud.append(cria('p','toque',H.dica))},2400)}$('#capa').hidden=true;livro.hidden=false;livro.style.animation='none';void livro.offsetWidth;livro.style.animation='';pintaRachas();Som.ambiente(k);
  const g=ger;setTimeout(()=>{if(g===ger)ir('inicio')},700)}
function fecha(){const k=id;zera();id=null;B.dataset.mundo='capa';livro.hidden=true;$('#capa').hidden=false;Som.ambiente('');pintaCapa();$('.p-'+k)?.focus({preventScroll:true})}
$('#sair').onclick=fecha;
$('#mudo').onclick=e=>{const m=Som.alternar();e.currentTarget.textContent=m?'Som desligado':'Som ligado'};
$('#mov').onclick=()=>{calmo=memoria.calmo=!calmo;pintaMov();guarda()};
livro.addEventListener('click',e=>{if(e.target===seguir||!e.target.closest('button,input,form,.inteira'))avanca()});
livro.addEventListener('pointermove',e=>{if(id&&'mx'in s.a){s.a.mx=e.clientX/innerWidth;s.a.my=e.clientY/innerHeight}if(id!=='medo')return;s.toque=e.pointerType!=='mouse';s.a.lx=e.clientX/innerWidth;s.a.ly=e.clientY/innerHeight-(s.toque?.18:0)});
addEventListener('keydown',e=>{if(!id||e.target.closest('button,input,textarea'))return;if(e.key===' '||e.key==='Enter'){e.preventDefault();avanca()}});
addEventListener('resize',()=>{if(id)pintaRachas()});
/* galeria da capa */
const gal=$('#paineis'),setas=()=>{const m=gal.scrollWidth-gal.clientWidth;$('#andar').hidden=m<8;$('#volta').disabled=gal.scrollLeft<8;$('#vai').disabled=gal.scrollLeft>m-8};
$('#vai').onclick=()=>gal.scrollBy({left:gal.clientWidth*.7,behavior:'smooth'});$('#volta').onclick=()=>gal.scrollBy({left:-gal.clientWidth*.7,behavior:'smooth'});
gal.addEventListener('scroll',setas,{passive:true});gal.addEventListener('wheel',e=>{if(innerWidth>700&&!e.ctrlKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();gal.scrollLeft+=e.deltaY}},{passive:false});
new ResizeObserver(setas).observe(gal);
/* abas: histórias, poemas e perguntas */
const daqui=()=>({'#poemas':'poemas','#perguntas':'perguntas','#desabafo':'desabafo'})[location.hash]||'historias';
const aba=(n,foco)=>{const des=n==='desabafo';gal.hidden=des;$('#desabafo').hidden=!des;if(des)Desabafo.abre(foco);else Desabafo.fecha();for(const p of Object.values(capas))p.b.hidden=grupo(p.h)!==n;for(const b of document.querySelectorAll('#abas button'))b.setAttribute('aria-pressed',b.dataset.aba===n);gal.scrollTo(0,0);setas()};
for(const b of document.querySelectorAll('#abas button'))b.onclick=()=>{aba(b.dataset.aba,true);try{history.replaceState(null,'','#'+b.dataset.aba)}catch{}};
addEventListener('hashchange',()=>{if(!id)aba(daqui())});
$('#auto').onclick=e=>{e.stopPropagation();solo=!solo;e.currentTarget.textContent=solo?'Pausar':'Seguir sozinho';if(solo&&!revela)agenda();else clearTimeout(respiro)};
window.Zort={s:()=>s,treme};
pintaCapa();aba(daqui());requestAnimationFrame(quadro);
}
