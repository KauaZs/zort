/* DESABAFO
   Escreva o que pesa. Cada letra vive um pouco e depois vai embora: queima, voa ou escorre.
   Nada é guardado nem enviado: o texto só existe na caixa de digitação enquanto as letras vivem.
   A caixa de texto fica invisível por cima da tela e guarda só as letras vivas; o desenho é feito no canvas. */
{
const $=q=>document.querySelector(q),sec=$('#desabafo'),cv=$('#des-tela'),ta=$('#des-texto'),fim=$('#des-fim'),g=cv.getContext('2d');
const VIDA=2.6,SAI=.35,calmo=()=>document.documentElement.classList.contains('calmo');
let modo='fogo',W=0,H=0,dpr=1,fs=32,lh=46,larg=600,x0=0,y0=0,topo=64,fundo=400;
let vivas=[],mortas=[],cinzas=[],pen={x:0,l:0},rola=0,valor='',compondo=false,ultimo=-99,total=0,calor=0,ant=0,rodando=false,agora=0;
const FONTE=()=>`400 ${fs}px Fraunces, Georgia, serif`;

/* medidas: o texto ocupa uma faixa central e acompanha o teclado do celular */
function mede(){const r=sec.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;
  fs=W<700?25:Math.min(36,W/26);lh=fs*1.5;larg=Math.min(W-48,780);x0=(W-larg)/2;topo=W<700?70:76;
  const vis=(visualViewport?.height??innerHeight)-r.top;fundo=Math.min(H-44,vis-24);y0=topo+Math.max(20,(fundo-topo)*.2);pontos.clear()}

/* os pontos de tinta de cada letra, para ela se desfazer em pedaços */
const pontos=new Map(),oc=document.createElement('canvas'),og=oc.getContext('2d',{willReadFrequently:true});
function tinta(c){const k=c+fs;if(pontos.has(k))return pontos.get(k);const s=Math.ceil(fs*1.8);oc.width=oc.height=s;og.clearRect(0,0,s,s);og.font=FONTE();og.fillStyle='#fff';og.fillText(c,fs*.2,fs*1.25);
  const d=og.getImageData(0,0,s,s).data,p=[];for(let y=0;y<s;y+=2)for(let x=0;x<s;x+=2)if(d[(y*s+x)*4+3]>110)p.push([x-fs*.2,y-fs*1.25]);pontos.set(k,p);return p}
const largura=c=>{g.font=FONTE();return c==='\n'?0:g.measureText(c).width};
const yDe=l=>y0+l*lh-rola+fs;

/* uma letra nasce */
function poe(c){if(!vivas.length&&!mortas.length){pen={x:0,l:0};rola=0}else if(!vivas.length&&pen.x>0)pen={x:0,l:pen.l+1}
  if(c==='\n'){vivas.push({c,x:pen.x,l:pen.l,w:0,t:agora});pen={x:0,l:pen.l+1};return}
  let w=largura(c);if(c===' '&&pen.x===0&&pen.l>0)w=0;
  if(c!==' '&&pen.x+w>larg){let i=vivas.length;while(i>0&&vivas[i-1].c!==' '&&vivas[i-1].c!=='\n'&&vivas[i-1].l===pen.l)i--;const p=vivas.slice(i);
    if(p.length&&p[0].x>0){const dx=p[0].x;for(const v of p){v.de={x:v.x,l:v.l,t:agora};v.x-=dx;v.l++}pen={x:pen.x-dx,l:pen.l+1}}else pen={x:0,l:pen.l+1}}
  vivas.push({c,x:pen.x,l:pen.l,w,t:agora});pen.x+=w}

/* a caixa de texto mudou: apaga do ponto que mudou em diante e escreve o novo */
function sincroniza(){const v=ta.value;let p=0;while(p<valor.length&&p<v.length&&valor[p]===v[p])p++;
  if(p<vivas.length){pen={x:vivas[p].x,l:vivas[p].l};for(const x of vivas.splice(p))mortas.push({...x,m:agora,leve:1})}
  for(const c of v.slice(p)){poe(c);if(c.trim())total++}valor=v;ultimo=agora;fim.classList.remove('on')}

/* a letra vai embora */
function solta(v){mortas.push({...v,m:agora});if(calmo()||!v.c.trim())return;const pt=tinta(v.c),n=Math.min(pt.length,W<700?22:30),x=x0+v.x,y=yDe(v.l);calor=Math.min(1,calor+.08);
  for(let i=0;i<n;i++){const[a,b]=pt[Math.floor(Math.random()*pt.length)],r=Math.random(),q=Math.random();
    cinzas.push(modo==='fogo'?{x:x+a,y:y+b,vx:(r-.5)*30,vy:-(30+q*95),ay:-10,vida:.7+r*1.1,tam:1.3+q*2.2,s:r*9,i:0}
      :modo==='vento'?{x:x+a,y:y+b,vx:110+r*280,vy:(q-.5)*40,ay:0,vida:1+r*.9,tam:1.3+q*1.6,s:r*9,i:0}
      :{x:x+a,y:y+b,vx:(r-.5)*12,vy:10+q*50,ay:420+r*200,vida:.8+r*.8,tam:1.2+q*1.7,s:r*9,i:0})}
  if(cinzas.length>3200)cinzas.splice(0,cinzas.length-3200);
  if(modo==='fogo')Som.chiado(.06,.012,'bandpass',1800+Math.random()*1600);else if(modo==='vento')Som.chiado(.18,.008,'bandpass',700+Math.random()*500,2400);else Som.nota(1300+Math.random()*900,.07,.006)}

/* fundos: brasa, vento, chuva */
const riscos=Array.from({length:40},(_,i)=>({x:Math.random(),y:Math.random(),v:.15+Math.random()*.5,c:.3+Math.random()*.7,i}));
function ceu(t){if(modo==='fogo'){g.fillStyle='#0d0806';g.fillRect(0,0,W,H);const q=g.createRadialGradient(W/2,H*1.05,0,W/2,H*1.05,H*.95);q.addColorStop(0,`rgba(255,110,30,${.15+calor*.22+Math.sin(t*7)*.012})`);q.addColorStop(1,'rgba(255,80,10,0)');g.fillStyle=q;g.fillRect(0,0,W,H)}
  else if(modo==='vento'){g.fillStyle='#0c1213';g.fillRect(0,0,W,H);g.strokeStyle='rgba(190,215,205,.07)';g.lineWidth=1.5;for(const r of riscos){const x=((r.x+t*r.v*.35)%1.3-.15)*W,y=r.y*H+Math.sin(t*.8+r.i)*14;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+60*r.c,y-8,x+140*r.c,y);g.stroke()}}
  else{g.fillStyle='#070c14';g.fillRect(0,0,W,H);g.strokeStyle='rgba(150,190,235,.13)';g.lineWidth=1;for(const r of riscos){const y=((r.y+t*(.5+r.v))%1.1-.05)*H,x=r.x*W;g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y+18+r.c*16);g.stroke()}}}

function quadro(ms){if(sec.hidden){rodando=false;return}agora=ms/1000;const dt=Math.min(.05,agora-(ant||agora));ant=agora;calor*=.985;
  /* as mais velhas vão embora, uma de cada vez e na ordem em que nasceram */
  if(!compondo){let k=0;while(k<vivas.length&&agora-vivas[k].t>VIDA)k++;if(k){const s=ta.selectionStart;for(const v of vivas.splice(0,k))solta(v);ta.value=ta.value.slice(k);valor=ta.value;const n=Math.max(0,s-k);ta.setSelectionRange(n,n)}}
  rola+=(Math.max(0,(pen.l-1)*lh)-rola)*(1-Math.exp(-dt*7));g.setTransform(dpr,0,0,dpr,0,0);ceu(agora);g.save();g.font=FONTE();g.textBaseline='alphabetic';
  /* letras vivas: nascem subindo e, perto do fim, já mostram como vão embora */
  for(const v of vivas){if(!v.c.trim())continue;const a=Math.min(1,(agora-v.t)/.18),f=Math.max(0,(agora-v.t-(VIDA-.7))/.7);let x=x0+v.x,y=yDe(v.l)+(1-a)*7;
    if(v.de){const k=Math.min(1,(agora-v.de.t)/.25),e=k*k*(3-2*k);x=x0+v.de.x+(v.x-v.de.x)*e;y=yDe(v.de.l)+(yDe(v.l)-yDe(v.de.l))*e;if(k>=1)v.de=null}
    g.globalAlpha=a;g.shadowBlur=0;if(calmo()){g.fillStyle='#f1e8cf';g.fillText(v.c,x,y);continue}
    if(modo==='fogo'){g.fillStyle=f>0?`rgb(255,${Math.round(232-f*92)},${Math.round(207-f*170)})`:'#f1e8cf';if(f>0){g.shadowColor='#ff6a00';g.shadowBlur=f*16}}
    else if(modo==='vento'){g.fillStyle='#e9eee4';x+=Math.sin(agora*30+v.x)*f*2.2}else{g.fillStyle=f>0?`rgb(${Math.round(241-f*80)},${Math.round(232-f*30)},${Math.round(207+f*40)})`:'#f1e8cf';y+=f*f*3}
    g.fillText(v.c,x,y)}
  g.shadowBlur=0;
  /* letras que acabaram de sair: somem rápido, a tinta continua nas partículas */
  mortas=mortas.filter(m=>{const k=(agora-m.m)/(calmo()?.9:m.leve?.2:SAI);if(k>=1)return false;if(!m.c.trim())return true;g.globalAlpha=(1-k)*(m.leve?.6:1);
    g.fillStyle=modo==='fogo'&&!m.leve?'#ffb347':modo==='chuva'&&!m.leve?'#9fc6e8':'#f1e8cf';const x=x0+m.x+(modo==='vento'&&!m.leve?k*k*40:0),y=yDe(m.l)+(modo==='chuva'&&!m.leve?k*10:0)-(modo==='fogo'&&!m.leve?k*6:0);g.fillText(m.c,x,y);return true});
  /* brasa, areia ou gota */
  if(modo==='fogo')g.globalCompositeOperation='lighter';
  cinzas=cinzas.filter(p=>{p.i+=dt;const k=p.i/p.vida;if(k>=1)return false;p.vx+=(modo==='fogo'?Math.sin(p.i*6+p.s)*22:modo==='vento'?Math.sin(p.i*3+p.s)*40:0)*dt;p.vy+=(p.ay+(modo==='vento'?Math.sin(p.i*4+p.s)*30:0))*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    g.globalAlpha=1-k;if(modo==='fogo'){g.fillStyle=k<.2?'#fff2b0':k<.5?'#ffb347':'#ff5a1f';g.fillRect(p.x,p.y,p.tam,p.tam)}else if(modo==='vento'){g.fillStyle='#dfe6da';g.fillRect(p.x,p.y,p.tam*1.6,p.tam*.8)}else{g.fillStyle='#a9cdf0';g.fillRect(p.x,p.y,p.tam*.8,p.tam+Math.min(14,p.vy*.025))}return true});
  g.globalCompositeOperation='source-over';g.globalAlpha=1;
  /* cursor, convite e despedida */
  const foco=document.activeElement===ta;if(foco&&Math.floor(agora*1.8)%2===0){g.fillStyle='#ffb347';g.fillRect(x0+pen.x+1,yDe(pen.l)-fs*.85,2,fs*1.05)}
  if(!vivas.length&&!mortas.length&&!total){g.globalAlpha=.55;g.font=`italic 400 ${fs}px Fraunces, Georgia, serif`;g.fillStyle='#f1e8cf';g.fillText('Escreva o que está pesando.',x0+(foco?8:0),yDe(0));if(!foco){g.globalAlpha=.4;g.font=`500 ${Math.round(fs*.55)}px ${getComputedStyle(document.body).getPropertyValue('--ui')||'sans-serif'}`;g.fillText(matchMedia('(pointer:coarse)').matches?'Toque aqui para começar.':'Clique aqui para começar.',x0,yDe(0)+fs*1.2)}g.globalAlpha=1}
  if(total>=40&&!vivas.length&&!mortas.length&&agora-ultimo>VIDA+4&&!fim.classList.contains('on'))fim.classList.add('on');
  g.restore();requestAnimationFrame(quadro)}

/* entrada */
ta.addEventListener('compositionstart',()=>{compondo=true});
ta.addEventListener('compositionend',()=>{compondo=false;sincroniza()});
ta.addEventListener('input',sincroniza);
ta.addEventListener('keydown',()=>Som.liga());ta.addEventListener('pointerdown',()=>Som.liga());
for(const b of sec.querySelectorAll('[data-modo]'))b.onclick=()=>{modo=b.dataset.modo;for(const x of sec.querySelectorAll('[data-modo]'))x.setAttribute('aria-pressed',x===b);cinzas=[];ta.focus({preventScroll:true})};
new ResizeObserver(mede).observe(sec);visualViewport?.addEventListener('resize',mede);
fim.replaceChildren(...['O que você escreveu não ficou guardado em lugar nenhum. Nem aqui.','Se continuar pesado, o CVV conversa de graça, a qualquer hora, pelo telefone 188.'].map(t=>{const p=document.createElement('p');p.textContent=t;return p}));

window.Desabafo={abre(foco){mede();if(!rodando){rodando=true;ant=0;requestAnimationFrame(quadro)}if(foco)ta.focus({preventScroll:true})},
  fecha(){ta.value='';valor='';vivas=[];mortas=[];cinzas=[];total=0;fim.classList.remove('on');ta.blur()}};
}
