/* POEMAS
   Todos em domínio público, com texto conferido no Wikisource e ortografia atualizada.
   Cada verso é texto com marcas ou {t, a, f, c}: a = para onde a cena vai, f = algo que acontece, c = classe.
   Marcas: {efeito|texto}, {efeito.cor|texto} ou {.cor|texto}. As cores a, b e c são de cada poema, em poemas.css.
   Efeitos próprios daqui: queima, onda, brilha, afunda, explode, gira, rasga, flutua, bate. */
const POEMAS={};
{
const rnd=s=>()=>(s=s*16807%2147483647)/2147483647,TAU=Math.PI*2;
const semente=(s,n,k)=>{const r=rnd(s);return Array.from({length:n},()=>Array.from({length:k},r))};
const lugar=(W,H,livro)=>{const cel=W<700,banda=!livro&&W>H*1.2;return{cel,banda,x:W*(livro?(cel?.5:.79):banda?.85:.5),y:H*(livro?(cel?.79:.5):banda?.5:.7),u:livro?(cel?Math.min(H*.16,W*.36):Math.min(H*.36,W*.19)):banda?H*.33:Math.min(H*.25,W*.4)}};
const trilha=(esc,ms,o={})=>({ac,amb,ruidoBuf,ganho})=>{
  const f=ac.createBiquadFilter(),g=ganho(0,amb);f.type='lowpass';f.frequency.value=o.brilho||420;f.connect(g);g.gain.linearRampToValueAtTime(o.pad||.06,ac.currentTime+4);
  const os=[esc[0]/2,esc[0]/2*1.004,esc[2]/2].map(h=>{const w=ac.createOscillator();w.type=o.onda||'sawtooth';w.frequency.value=h;w.connect(f);w.start();return w});let b;
  if(o.vento){b=ac.createBufferSource();const q=ac.createBiquadFilter(),l=ac.createOscillator(),lg=ganho(o.vento*.6,ganho(1,amb).gain);q.type='lowpass';q.frequency.value=600;const vg=ganho(o.vento,amb);b.buffer=ruidoBuf;b.loop=true;b.connect(q).connect(vg);l.frequency.value=.16;l.connect(lg);lg.connect(vg.gain);b.start();l.start();os.push(l)}
  const r=rnd(o.s||5);let i=0;const tm=setInterval(()=>{i++;if(r()<(o.dens||.6)){const n=esc[r()*esc.length|0]*(r()<.3?2:1);Som.nota(n,o.dur||2.6,(o.vol||.07)*(1-Som.p.tensao*.4),o.voz||'triangle',amb)}if(i%8===1)Som.nota(esc[0]/2,3.5,.09,'sine',amb)},ms);
  return()=>{clearInterval(tm);os.forEach(w=>w.stop());b?.stop()}};
Som.trilha=trilha;
const classe=(...c)=>()=>document.body.classList.add(...c);

/* ---------- AUTOPSICOGRAFIA: máscara de teatro e trem de corda ---------- */
Cenas.autopsi=(g,W,H,t,c,livro)=>{
  const{x,y,u}=lugar(W,H,livro);g.fillStyle='#f6b80c';g.fillRect(0,0,W,H);g.fillStyle='#eda600';for(let i=0;i<18;i++){const a=i/18*TAU+t*.03,R=W+H;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R);g.lineTo(x+Math.cos(a+TAU/36)*R,y+Math.sin(a+TAU/36)*R);g.fill()}
  const m=1-c.trem;if(m>.02){g.save();g.translate(x,y);g.rotate(Math.sin(t*.8)*.05);g.scale(m,m);
    const cara=()=>{g.beginPath();g.moveTo(-u*.78,-u*.85);g.quadraticCurveTo(0,-u*.62,u*.78,-u*.85);g.quadraticCurveTo(u*.95,u*.35,0,u*1.08);g.quadraticCurveTo(-u*.95,u*.35,-u*.78,-u*.85)};
    g.save();g.translate(u*.07,u*.09);g.fillStyle='rgba(90,40,0,.35)';cara();g.fill();g.restore();
    const ab=c.dor*u*.16;for(const s of[-1,1]){g.save();g.translate(s*ab,0);g.rotate(s*c.dor*.09);g.beginPath();g.rect(s<0?-u*1.2:0,-u*1.2,u*1.2,u*2.6);g.clip();g.fillStyle=s<0?'#fffaf0':'#c4161c';cara();g.fill();
      const cor=s<0?'#1a1208':'#fffaf0';g.strokeStyle=g.fillStyle=cor;g.lineWidth=u*.05;g.lineCap='round';
      g.beginPath();g.ellipse(s*u*.36,-u*.18,u*.2,u*.1,s<0?-.15:-.35,0,TAU);g.fill();g.beginPath();g.moveTo(s*u*.18,-u*.44-(s<0?u*.04:0));g.quadraticCurveTo(s*u*.36,-u*(s<0?.62:.48),s*u*.6,-u*(s<0?.46:.32));g.stroke();
      g.beginPath();if(s<0){g.moveTo(-u*.45,u*.24);g.quadraticCurveTo(-u*.25,u*.62,0,u*.6);g.lineTo(0,u*.46);g.quadraticCurveTo(-u*.2,u*.44,-u*.45,u*.24)}else{g.moveTo(u*.4,u*.64);g.quadraticCurveTo(u*.25,u*.36,0,u*.4);g.lineTo(0,u*.54);g.quadraticCurveTo(u*.2,u*.5,u*.4,u*.64)}g.fill();
      if(s>0)for(let k=0;k<3;k++){const q=(t*.45+k/3)%1;g.globalAlpha=Math.sin(q*Math.PI);g.fillStyle='#7fd0ff';g.beginPath();g.ellipse(u*.38,-u*.02+q*u*.85,u*.045,u*.075,0,0,TAU);g.fill()}g.restore()}
    g.restore()}
  if(c.trem>.02){g.save();g.translate(x,y+u*.1);g.scale(c.trem,c.trem);const bat=1+Math.pow(Math.max(0,Math.sin(t*3.4)),8)*.07*c.bate,e=u/15*bat,P=a=>[16*Math.sin(a)**3*e,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*e];
    g.fillStyle='#c4161c';g.beginPath();for(let i=0;i<=90;i++)g[i?'lineTo':'moveTo'](...P(i/90*TAU));g.fill();
    g.strokeStyle='#6b3410';g.lineWidth=u*.05;g.lineCap='butt';for(let i=0;i<64;i++){const a=i/64*TAU,p=P(a),q=P(a+.02),d=Math.hypot(q[0]-p[0],q[1]-p[1])||1,nx=-(q[1]-p[1])/d*u*.085,ny=(q[0]-p[0])/d*u*.085;g.beginPath();g.moveTo(p[0]-nx,p[1]-ny);g.lineTo(p[0]+nx,p[1]+ny);g.stroke()}
    for(const k of[.965,1.035]){g.strokeStyle='#1a1208';g.lineWidth=u*.018;g.beginPath();for(let i=0;i<=90;i++){const p=P(i/90*TAU);g[i?'lineTo':'moveTo'](p[0]*k,p[1]*k)}g.stroke()}
    g.save();g.rotate(t*1.6);g.strokeStyle='#ffe08a';g.lineWidth=u*.07;g.beginPath();g.moveTo(0,0);g.lineTo(0,-u*.2);g.stroke();for(const s of[-1,1]){g.beginPath();g.arc(s*u*.12,-u*.28,u*.1,0,TAU);g.stroke()}g.restore();
    for(let k=3;k>=0;k--){const a=t*.75-k*.21,p=P(a),q=P(a+.03);g.save();g.translate(...p);g.rotate(Math.atan2(q[1]-p[1],q[0]-p[0]));g.fillStyle=['#10409c','#fffaf0','#1c8a4d','#fffaf0'][k];g.beginPath();g.roundRect(-u*.15,-u*.1,u*.3,u*.2,u*.03);g.fill();g.fillStyle='#1a1208';if(k)g.fillRect(-u*.08,-u*.045,u*.16,u*.09);else{g.beginPath();g.arc(u*.07,0,u*.05,0,TAU);g.fill();g.fillStyle='#ffe08a';g.fillRect(-u*.12,-u*.07,u*.08,u*.14)}g.restore()}
    for(let k=0;k<5;k++){const q=(t*.8+k/5)%1,p=P(t*.75-q*.35);g.fillStyle=`rgba(255,250,240,${.8*(1-q)})`;g.beginPath();g.arc(p[0],p[1]-q*u*.5,u*(.05+q*.13),0,TAU);g.fill()}g.restore()}
};
Cenas.base.autopsi=()=>({trem:0,dor:.25,bate:.4,tensao:0});
Som.mundos.autopsi=trilha([293.66,349.23,440,523.25,587.33],420,{dens:.75,dur:.7,vol:.07,voz:'triangle',pad:.02,s:9});
POEMAS.autopsi={titulo:'Autopsicografia',poeta:'Fernando Pessoa',ano:'1932',emocao:'Fingimento',frase:'A dor de verdade, vestida de dor de mentira.',nota:'Publicado na revista Presença. Pessoa escreveu como dezenas de pessoas diferentes. Aqui, explica como.',
  texto:[[{t:'O poeta é um {gira.a|fingidor.}',a:{dor:0}},'Finge tão {cresce|completamente}',{t:'Que chega a {gira.a|fingir} que é {bate.b|dor}',a:{dor:.5}},{t:'A {explode.b|dor} que {afunda.b|deveras sente.}',a:{dor:1},f:()=>Som.golpe()}],
    [{t:'E os que leem o que escreve,',a:{dor:.4}},'Na {.b|dor lida} {flutua|sentem bem,}',{t:'Não as {rasga.b|duas} que ele teve,',a:{dor:1}},{t:'Mas só a que {apaga|eles não têm.}',a:{dor:0}}],
    [{t:'E assim nas {gira.b|calhas de roda}',a:{trem:1},f:()=>Som.sino(587)},'{gira.b|Gira,} a entreter {sussurra|a razão,}','Esse {onda.b|comboio de corda}',{t:'Que se chama {bate.a|coração.}',a:{bate:1.8},c:'forte'}]]};

/* ---------- MAR PORTUGUÊS: azulejo que vira noite ---------- */
const estrelasMar=semente(17,90,3);
Cenas.marport=(g,W,H,t,c,livro)=>{
  const{cel,banda,x,u}=lugar(W,H,livro),n=c.ceu,az='#1238a8',hz=H*(livro?(cel?.74:.72):banda?.76:.66);g.fillStyle='#f4f7fc';g.fillRect(0,0,W,H);
  if(n>.01){const R=Math.hypot(W,H)*1.15*n;g.save();g.beginPath();g.arc(x,hz,R,0,TAU);g.clip();g.fillStyle='#081b5c';g.fillRect(0,0,W,H);g.fillStyle='#fff';for(const[a,b,s]of estrelasMar){const py=b*hz*.96;g.globalAlpha=.5+.5*Math.sin(t*2+s*20);g.beginPath();g.arc(a*W,py,.8+s*1.9,0,TAU);g.fill();g.globalAlpha*=.55;g.beginPath();g.ellipse(a*W+Math.sin(t*2+s*9)*3,hz+(hz-py)*(H-hz)/hz,1+s*2,.8+s,0,0,TAU);g.fill()}g.globalAlpha=1;g.restore()}
  const ag=c.agita*(1-n*.93);const onda=(y,amp,f,v,cor,risco)=>{const p=q=>y+Math.sin(q/W*f+t*v)*amp+Math.sin(q/W*f*2.3-t*v*.7)*amp*.45;g.beginPath();g.moveTo(0,H);for(let i=0;i<=W+12;i+=12)g.lineTo(i,p(i));g.lineTo(W+12,H);if(cor){g.fillStyle=cor;g.fill()}g.strokeStyle=risco;g.lineWidth=2.5;g.beginPath();for(let i=0;i<=W+12;i+=12)g[i?'lineTo':'moveTo'](i,p(i));g.stroke();return p};
  const A=H*.042*ag+1.5,al=1-n,fill=(a)=>al>.02?`rgba(${a},${al})`:0;
  onda(hz,A*.5,8,.7,fill('205,219,246'),n>.5?'rgba(190,212,255,.35)':'#5f80cf');const p=onda(hz+H*.045,A,7,.9,fill('150,178,232'),n>.5?'rgba(190,212,255,.3)':'#2c52bb');
  /* nau */
  const bx=x+Math.sin(t*.2)*u*.15,by=p(bx)+u*.04,k=u*.95,cor=n>.5?'#fff':az,pn=n>.5?'#c9d8ff':'#fff';g.save();g.translate(bx,by);g.rotate(Math.sin(t*.9)*.13*ag+Math.max(-.2,Math.min(.2,(p(bx+20)-p(bx-20))/70)));g.lineJoin='round';
  g.strokeStyle=cor;g.lineWidth=k*.028;for(const[mx,mh]of[[-.34,.75],[.04,1.02],[.4,.7]]){g.beginPath();g.moveTo(mx*k,-k*.12);g.lineTo(mx*k,-mh*k);g.stroke()}
  g.fillStyle=pn;g.lineWidth=k*.022;const vela=(vx,vy,w,h,cruz)=>{const b=.1+.06*Math.sin(t*2+vx*4);g.beginPath();g.moveTo((vx-w)*k,vy*k);g.lineTo((vx+w)*k,vy*k);g.quadraticCurveTo((vx+w+b)*k,(vy+h/2)*k,(vx+w)*k,(vy+h)*k);g.quadraticCurveTo(vx*k,(vy+h-.06)*k,(vx-w)*k,(vy+h)*k);g.quadraticCurveTo((vx-w+b)*k,(vy+h/2)*k,(vx-w)*k,vy*k);g.fill();g.stroke();if(cruz){g.save();g.strokeStyle='#c8242b';g.lineWidth=k*.045;g.beginPath();g.moveTo((vx+.04)*k,(vy+h*.18)*k);g.lineTo((vx+.04)*k,(vy+h*.78)*k);g.moveTo((vx-.1)*k,(vy+h*.46)*k);g.lineTo((vx+.18)*k,(vy+h*.46)*k);g.stroke();g.restore()}};
  vela(-.34,-.7,.15,.42);vela(.04,-.96,.2,.22);vela(.04,-.7,.25,.46,1);vela(.4,-.64,.13,.38);
  g.fillStyle=cor;g.beginPath();g.moveTo(-.72*k,-.3*k);g.lineTo(-.5*k,-.28*k);g.lineTo(-.46*k,-.14*k);g.lineTo(.45*k,-.14*k);g.lineTo(.52*k,-.22*k);g.lineTo(.86*k,-.34*k);g.quadraticCurveTo(.66*k,.14*k,.4*k,.16*k);g.lineTo(-.46*k,.16*k);g.quadraticCurveTo(-.66*k,.1*k,-.72*k,-.3*k);g.fill();g.strokeStyle=pn;g.lineWidth=k*.016;g.beginPath();g.moveTo(-.6*k,-.04*k);g.quadraticCurveTo(0,.05*k,.64*k,-.06*k);g.stroke();g.restore();
  onda(hz+H*.12,A*1.2,6,1.1,n>.5?0:`rgba(58,98,205,${al})`,n>.5?'rgba(190,212,255,.3)':az);onda(hz+H*.22,A*1.35,5,1.3,n>.5?0:`rgba(18,56,168,${al})`,n>.5?'rgba(190,212,255,.2)':'#0b2884');
  if(c.lagrima>.02){for(let i=0;i<16;i++){const q=(t*.28+i*.618)%1,lx=W*(.08+(i*.377%1)*.88),ly=q*hz,s=u*.06;g.globalAlpha=c.lagrima*Math.sin(q*Math.PI);g.fillStyle='#2f7cf0';g.beginPath();g.moveTo(lx,ly-s*1.7);g.quadraticCurveTo(lx+s*1.2,ly,lx,ly+s*.7);g.quadraticCurveTo(lx-s*1.2,ly,lx,ly-s*1.7);g.fill()}g.globalAlpha=1}
  /* rejunte dos azulejos */
  const z=Math.max(46,Math.min(W,H)*.135);g.strokeStyle=n>.5?'rgba(160,185,255,.13)':'rgba(255,255,255,.6)';g.lineWidth=2;g.beginPath();for(let i=z;i<W;i+=z){g.moveTo(i,0);g.lineTo(i,H)}for(let i=z;i<H;i+=z){g.moveTo(0,i);g.lineTo(W,i)}g.stroke();g.strokeStyle=n>.5?'rgba(0,0,20,.2)':'rgba(18,56,168,.12)';g.lineWidth=1;g.beginPath();for(let i=z+1.5;i<W;i+=z){g.moveTo(i,0);g.lineTo(i,H)}for(let i=z+1.5;i<H;i+=z){g.moveTo(0,i);g.lineTo(W,i)}g.stroke();
};
Cenas.base.marport=()=>({agita:.5,lagrima:0,ceu:0,tensao:0});
Som.mundos.marport=trilha([220,261.63,329.63,392,440],900,{dens:.6,dur:3.4,vol:.08,pad:.05,vento:.16,s:21});
POEMAS.marport={titulo:'Mar Português',poeta:'Fernando Pessoa',ano:'1934',emocao:'Saudade e coragem',frase:'Quantas lágrimas cabem num mar.',nota:'De Mensagem, o único livro em português que Pessoa publicou em vida.',
  texto:[[{t:'Ó {onda.b|mar salgado,} quanto do teu {brilha.b|sal}',a:{agita:.8}},{t:'São {cai.b|lágrimas} {cresce|de Portugal!}',a:{lagrima:1}},{t:'Por te cruzarmos, quantas {.a|mães} {cai.b|choraram,}',a:{agita:1.1}},'Quantos {.a|filhos} {apaga|em vão} {sussurra|rezaram!}','Quantas {.a|noivas} ficaram {lenta|por casar}',{t:'Para que fosses {cresce.a|nosso,} {onda.b|ó mar!}',a:{agita:1.5},f:()=>Som.chiado(2.4,.3,'lowpass',1600,200)}],
    [{t:'Valeu a pena? {explode.a|Tudo} {cresce|vale a pena}',a:{lagrima:.2,agita:.8},c:'forte'},'Se a {brilha.a|alma} não é {sussurra|pequena.}','Quem quer passar {flutua|além do Bojador}',{t:'Tem que passar {rasga.a|além da dor.}',a:{agita:1.7},f:()=>Som.golpe()},'Deus ao mar o {treme.a|perigo} e o {afunda.b|abismo} deu,',{t:'Mas nele é que {brilha.c|espelhou o céu.}',a:{ceu:1,lagrima:0,agita:.1},f:()=>{classe('noite')();Som.sino(659);Som.sino(880)},c:'forte'}]]};

/* ---------- TABACARIA: um quarto cinza e todos os sonhos ---------- */
const sonhos=semente(63,130,5),SC=['#ff3d68','#ffd02e','#27d3c3','#8a5cff','#ff8124','#7ee04a','#fff','#3f9dff'];
Cenas.tabacaria=(g,W,H,t,c,livro)=>{
  const{cel,banda}=lugar(W,H,livro),L=1-c.nada*.6,cz=v=>`rgb(${v*L*.96|0},${v*L|0},${v*L*1.04|0})`;g.fillStyle=cz(74);g.fillRect(0,0,W,H);const ch=H*.86;g.fillStyle=cz(48);g.fillRect(0,ch,W,H);
  const w=Math.min(W*(livro&&!cel?.2:.4),H*.4),h=w*1.3,x=W*(livro?(cel?.66:.78):banda?.82:.55),y=ch-h*(livro?1.35:1.25);g.fillStyle=cz(34);g.fillRect(x-w/2-10,y-10,w+20,h+20);g.fillStyle=cz(112);g.fillRect(x-w/2,y,w,h);
  /* a rua e a tabacaria do outro lado */
  g.fillStyle=cz(86);g.fillRect(x-w/2,y+h*.2,w,h*.8);g.fillStyle=cz(66);g.fillRect(x-w*.36,y+h*.52,w*.72,h*.48);g.fillStyle=cz(128);g.fillRect(x-w*.3,y+h*.67,w*.26,h*.2);g.fillStyle=cz(44);g.fillRect(x+w*.05,y+h*.67,w*.18,h*.33);for(let i=0;i<6;i++){g.fillStyle=cz(i%2?120:80);g.fillRect(x-w*.38+i*w*.127,y+h*.54,w*.127,h*.09)}for(let i=0;i<3;i++){g.fillStyle=cz(52);g.fillRect(x-w*.32+i*w*.24,y+h*.27,w*.13,h*.15)}
  g.fillStyle=cz(34);g.fillRect(x-4,y,8,h);g.fillRect(x-w/2,y+h*.48,w,7);
  /* ele, de chapéu e cigarro */
  const u=h*(cel?.75:.82),px=x-w*(cel?.75:.82),e=cz(16);g.fillStyle=e;g.beginPath();g.moveTo(px-u*.2,ch+H*.07);g.quadraticCurveTo(px-u*.24,ch-u*.5,px-u*.05,ch-u*.6);g.lineTo(px+u*.07,ch-u*.6);g.quadraticCurveTo(px+u*.22,ch-u*.48,px+u*.18,ch+H*.07);g.fill();g.beginPath();g.ellipse(px+u*.02,ch-u*.72,u*.085,u*.11,0,0,TAU);g.fill();g.beginPath();g.ellipse(px+u*.02,ch-u*.79,u*.17,u*.026,0,0,TAU);g.fill();g.fillRect(px-u*.08,ch-u*.92,u*.2,u*.13);g.fillRect(px+u*.1,ch-u*.685,u*.09,u*.012);g.fillStyle=`rgba(255,120,40,${.6+.4*Math.sin(t*2)})`;g.beginPath();g.arc(px+u*.195,ch-u*.68,u*.012,0,TAU);g.fill();
  g.strokeStyle='rgba(230,235,240,.22)';g.lineWidth=u*.016;g.beginPath();for(let i=0;i<24;i++)g[i?'lineTo':'moveTo'](px+u*.2+Math.sin(t*1.2+i*.4)*i*u*.003,ch-u*.7-i*u*.03);g.stroke();
  /* os sonhos saem da cabeça dele */
  if(c.sonhos>.01){const ox=px+u*.02,oy=ch-u*.85,D=Math.hypot(W,H);sonhos.forEach(([a,b,s,k,v],i)=>{const q=Math.min(1,Math.max(0,c.sonhos*1.6-k*.6)),an=a*TAU,r=D*(.06+b*.85)*(1-(1-q)**3),X=ox+Math.cos(an+t*.03*(v-.5))*r,Y=oy+Math.sin(an+t*.03*(v-.5))*r+Math.sin(t+i)*7,z=(6+s*(livro?30:15))*q;if(q<=0)return;g.save();g.translate(X,Y);g.rotate(t*(v-.5)+i);g.fillStyle=g.strokeStyle=SC[i%8];g.lineWidth=Math.max(2,z*.14);const f=i%6;g.beginPath();
    if(f===0){g.arc(0,0,z*.6,0,TAU);g.fill();g.beginPath();g.ellipse(0,0,z*1.1,z*.28,.4,0,TAU);g.stroke()}else if(f===1){for(let j=0;j<10;j++){const R=j%2?z*.38:z*.9;g.lineTo(Math.cos(j*TAU/10)*R,Math.sin(j*TAU/10)*R)}g.fill()}else if(f===2){g.moveTo(-z,-z*.1);g.quadraticCurveTo(-z*.5,-z*.8,0,0);g.quadraticCurveTo(z*.5,-z*.8,z,-z*.1);g.stroke()}else if(f===3){g.moveTo(-z*.8,z*.15);g.lineTo(z*.8,z*.15);g.lineTo(z*.45,z*.55);g.lineTo(-z*.45,z*.55);g.fill();g.beginPath();g.moveTo(0,z*.1);g.lineTo(0,-z*.8);g.lineTo(z*.6,z*.05);g.fill()}else if(f===4){for(let j=0;j<5;j++){g.beginPath();g.arc(Math.cos(j*TAU/5)*z*.45,Math.sin(j*TAU/5)*z*.45,z*.32,0,TAU);g.fill()}g.fillStyle='#fff3b0';g.beginPath();g.arc(0,0,z*.25,0,TAU);g.fill()}else{g.arc(0,0,z*.8,.6,TAU-.6);g.quadraticCurveTo(-z*.2,0,Math.cos(.6)*z*.8,Math.sin(.6)*z*.8);g.fill()}g.restore()})}
};
Cenas.base.tabacaria=()=>({nada:0,sonhos:0,tensao:0});
Som.mundos.tabacaria=trilha([196,233.08,293.66,311.13,392],1100,{dens:.45,dur:3.2,vol:.07,pad:.035,brilho:260,s:33});
POEMAS.tabacaria={titulo:'Tabacaria',trecho:1,poeta:'Álvaro de Campos (Fernando Pessoa)',ano:'1928',emocao:'Vazio e infinito',frase:'Um homem à janela. Nada. E, dentro dele, tudo.',nota:'São os quatro primeiros versos de um poema bem mais longo, assinado por Álvaro de Campos, um dos heterônimos de Pessoa.',
  texto:[[{t:'Não sou {afunda|nada.}',a:{nada:.35},c:'grande'}],[{t:'Nunca serei {apaga|nada.}',a:{nada:.65},c:'grande'}],[{t:'Não posso querer ser {apaga|nada.}',a:{nada:1},c:'grande',f:()=>Som.silencio(3)}],
    [{t:'À parte isso, {lenta|tenho em mim}'+' {explode.a|todos} {explode.b|os sonhos} {explode.c|do mundo.}',c:'grande sonho',a:{sonhos:.12},f:()=>{const s0=document.body.dataset.mundo;setTimeout(()=>{if(document.body.dataset.mundo!==s0)return;Zort.s().a.sonhos=1;Zort.s().a.nada=0;[392,493.88,587.33,783.99,987.77].forEach((n,i)=>setTimeout(()=>Som.sino(n),i*170))},2600)}}]]};

/* ---------- AMOR É UM FOGO: chama quente, chama fria ---------- */
const brasas=semente(29,70,4);
Cenas.fogo=(g,W,H,t,c,livro)=>{
  const{x,u,cel}=lugar(W,H,livro),q=g.createLinearGradient(0,0,0,H),k=c.frio;q.addColorStop(0,'#1d0410');q.addColorStop(.55,k>.5?'#2b1450':'#5e0c1c');q.addColorStop(1,k>.5?'#164a86':'#d63a0c');g.fillStyle=q;g.fillRect(0,0,W,H);
  g.globalAlpha=1-Math.abs(k-.5)*2;const q2=g.createLinearGradient(0,H*.3,0,H);q2.addColorStop(0,'rgba(90,15,70,0)');q2.addColorStop(1,'rgba(150,50,90,.9)');g.fillStyle=q2;g.fillRect(0,0,W,H);g.globalAlpha=1;
  const chao=H*1.02,puxa=((c.mx||.5)-.5)*u*.8;
  const ch=(cx,w,h,cores,f,dir)=>cores.forEach((cor,i)=>{const e=1-i*.24,ww=w*e,hh=h*e*(1+Math.sin(t*5+f+i)*.035),s=Math.sin(t*2.2+f)*w*.16+dir+puxa*.5;g.fillStyle=cor;g.beginPath();g.moveTo(cx-ww*.85,chao);g.bezierCurveTo(cx-ww*1.35,chao-hh*.38,cx-ww*.15+s*.3,chao-hh*.5,cx-ww*.25+s*.6,chao-hh*.74);g.quadraticCurveTo(cx+s*.8,chao-hh*.86,cx+s,chao-hh);g.quadraticCurveTo(cx+ww*.55+s*.6,chao-hh*.7,cx+ww*.45+s*.3,chao-hh*.52);g.quadraticCurveTo(cx+ww*1.4,chao-hh*.36,cx+ww*.85,chao);g.fill()});
  const alt=(livro?(cel?H*.34:H*.78):H*.6)*(.8+c.forca*.25),pt=c.junto*u*.28;
  ch(x+u*.55-pt,u*.62,alt*(.5+.5*k),['#1c4fa8','#3f9ef0','#a9e2ff','#f2fcff'],2,-pt*.9);ch(x-u*.45+pt,u*.72,alt*(1-.4*k),['#d4210d','#ff6b12','#ffbe2e','#fff4c2'],0,pt*.9);
  for(const[a,b,s,v]of brasas){const z=(t*(.06+v*.1)+b)%1;g.globalAlpha=(1-z)*.9;g.fillStyle=a<.5+(.5-k)*.6?'#ffb13b':'#9adcff';g.beginPath();g.arc(x+(a-.5)*u*5+Math.sin(t*1.5+b*9)*14,H-z*H,1+s*2.6,0,TAU);g.fill()}g.globalAlpha=1;
};
Cenas.base.fogo=()=>({frio:0,forca:0,junto:0,tensao:0,mx:.5});
Som.mundos.fogo=trilha([246.94,293.66,369.99,440,493.88],760,{dens:.7,dur:2.4,vol:.07,pad:.05,vento:.07,s:41});
const quente={frio:.05},frio={frio:.95};
POEMAS.fogo={titulo:'Amor é um fogo',poeta:'Luís de Camões',ano:'século XVI',emocao:'Paixão em contradição',frase:'Cada verso arde e gela ao mesmo tempo.',nota:'O soneto foi publicado depois da morte de Camões, e os versos mudam de uma edição para outra. Este texto segue a edição de 1843.',
  texto:[[{t:'Amor é um {queima.a|fogo que arde} {sussurra.b|sem se ver;}',a:quente,f:()=>Som.riscar()},{t:'É {bate.a|ferida que dói} {apaga.b|e não se sente;}',a:{frio:.4}},{t:'É um {cresce.a|contentamento} {afunda.b|descontente;}',a:{frio:.7}},{t:'É {treme.a|dor que desatina} {flutua.b|sem doer;}',a:frio}],
    [{t:'É um {.b|não querer} {cresce.a|mais que bem querer;}',a:quente},{t:'É {lenta.b|solitário} andar {.a|por entre a gente;}',a:frio},{t:'É um {.b|não contentar-se} {brilha.a|de contente;}',a:{frio:.5}},{t:'É cuidar que {flutua.a|se ganha} {afunda.b|em se perder;}',a:{frio:.7}}],
    [{t:'É um {aperta.b|estar-se preso} {cresce.a|por vontade;}',a:{...quente,junto:.5}},{t:'É {.b|servir a quem vence} {cresce.a|o vencedor;}',a:{frio:.4,junto:.7}},{t:'É um ter {rasga.b|com quem nos mata} {brilha.a|lealdade.}',a:{...frio,forca:.5},f:()=>Som.golpe()}],
    [{t:'Mas como causar pode o seu favor',a:{frio:.5,junto:1,forca:.6}},'Nos {bate.a|mortais corações} conformidade,',{t:'Sendo a si tão {rasga.b|contrário} o mesmo {queima.a|Amor?}',a:{frio:.5,junto:1.25,forca:1.2},c:'forte',f:()=>{Som.riscar();Som.sino(740)}}]]};

/* ---------- FANATISMO: um astro que ocupa o céu inteiro ---------- */
const astros=semente(77,120,4);
Cenas.fanatismo=(g,W,H,t,c,livro)=>{
  const{x,u,cel,banda}=lugar(W,H,livro),cy=H*(livro?(cel?.72:.46):banda?.5:.64);g.fillStyle='#26061f';g.fillRect(0,0,W,H);
  for(const[a,b,s,k]of astros){const v=k>c.morte?1:0,q=Math.max(0,Math.min(1,(k-c.morte)*6+.0));if(!v&&q<=0)continue;g.fillStyle=s>.6?'#ffd36b':'#ffc3dc';g.globalAlpha=q*(.5+.5*Math.sin(t*2+k*30));g.beginPath();g.arc(a*W,b*H*.9+(1-q)*120,.8+s*2,0,TAU);g.fill()}g.globalAlpha=1;
  const R=u*(.55+c.astro*.5)+Math.max(0,c.astro-1)*Math.hypot(W,H),p=1+Math.sin(t*1.7)*.012*(1+c.tensao*2);
  for(let i=4;i>0;i--){g.fillStyle=`rgba(255,60,120,${.075})`;g.beginPath();g.arc(x,cy,R*p+i*u*(.12+.05*Math.sin(t*1.7+i)),0,TAU);g.fill()}
  const q=g.createRadialGradient(x-R*.3,cy-R*.35,R*.05,x,cy,R);q.addColorStop(0,c.astro>1.5?'#b81650':'#ff4f86');q.addColorStop(1,'#8c0b3f');g.fillStyle=q;g.beginPath();g.arc(x,cy,R*p,0,TAU);g.fill();
  g.strokeStyle='rgba(255,211,107,.75)';g.lineWidth=2;for(let i=0;i<3;i++){const a=t*(.1+i*.04)+i*2,rr=R*(1.25+i*.22);g.beginPath();g.ellipse(x,cy,rr,rr*.3,-.35+i*.18,0,TAU);g.stroke();const X=Math.cos(a)*rr,Y=Math.sin(a)*rr*.3,ro=-.35+i*.18;g.fillStyle='#ffd36b';g.beginPath();g.arc(x+X*Math.cos(ro)-Y*Math.sin(ro),cy+X*Math.sin(ro)+Y*Math.cos(ro),u*.035,0,TAU);g.fill()}
  /* ela, de rastros */
  const e=u*.5,X=x-u*(cel||!livro?.5:.85),Y=H*.965;g.fillStyle='#14020f';g.beginPath();g.moveTo(0,H);g.quadraticCurveTo(W*.5,H*.93,W,H*.955);g.lineTo(W,H);g.fill();g.beginPath();g.moveTo(X-e*.55,Y);g.quadraticCurveTo(X-e*.45,Y-e*.36,X-e*.05,Y-e*.4);g.quadraticCurveTo(X+e*.02,Y-e*.62,X+e*.08,Y-e*.7);g.lineTo(X+e*.2,Y-e*.64);g.quadraticCurveTo(X+e*.2,Y-e*.25,X+e*.14,Y);g.fill();g.beginPath();g.ellipse(X+e*.16,Y-e*.82,e*.1,e*.13,.35,0,TAU);g.fill();g.beginPath();g.ellipse(X+e*.06,Y-e*.8,e*.12,e*.15,.5,0,TAU);g.fill();g.strokeStyle='#14020f';g.lineWidth=e*.07;g.lineCap='round';g.beginPath();g.moveTo(X+e*.12,Y-e*.6);g.lineTo(X+e*.42,Y-e*(.78+.06*Math.sin(t)));g.stroke();
};
Cenas.base.fanatismo=()=>({astro:0,morte:0,tensao:0});
Som.mundos.fanatismo=trilha([207.65,246.94,311.13,369.99,415.3],840,{dens:.6,dur:3.6,vol:.08,pad:.06,s:57});
POEMAS.fanatismo={titulo:'Fanatismo',poeta:'Florbela Espanca',ano:'1923',emocao:'Adoração',frase:'Um amor que cresce até não caber mais nada no céu.',nota:'Do Livro de Sóror Saudade. Florbela morreu no dia em que fazia 36 anos.',
  texto:[[{t:'Minh’alma, de {flutua.a|sonhar-te,} anda {apaga|perdida.}',a:{astro:.15}},{t:'Meus olhos andam {apaga.b|cegos} {brilha.a|de te ver.}',a:{astro:.3}},{t:'Não és sequer razão do meu viver',a:{astro:.4}},{t:'Pois que tu és já {explode.a|toda a minha vida!}',a:{astro:.65},c:'forte'}],
    [{t:'Não vejo nada assim {treme.a|enlouquecida...}',a:{tensao:1}},'Passo no mundo, {brilha.a|meu Amor,} a ler',{t:'No {sussurra.b|misterioso livro} do teu ser',a:{astro:.78}},'A {lenta|mesma história} tantas vezes lida!...'],
    [{t:'“Tudo no mundo é {treme.b|frágil,} {apaga|tudo passa...”}',a:{morte:.3}},'Quando me dizem isto, toda a graça',{t:'Duma boca {brilha.b|divina} {cresce.a|fala em mim!}',a:{astro:.95}}],
    [{t:'E, olhos postos em ti, digo {afunda|de rastros:}',a:{astro:1}},{t:'“Ah! podem {flutua.b|voar mundos,} {cai.b|morrer astros,}',a:{morte:1.2},f:()=>{Som.perda();Som.silencio(2)}},{t:'Que tu és {cresce|como Deus:} {explode.b|princípio} {explode.b|e fim!...”}',a:{astro:2},c:'forte',f:()=>{Som.golpe();Som.sino(415)}}]]};

/* ---------- VERSOS ÍNTIMOS: a pantera espera ---------- */
Cenas.intimos=(g,W,H,t,c,livro)=>{
  const{x,u:U,cel,banda}=lugar(W,H,livro),u=U*(1+c.perto*.28),y=H*(livro?(cel?.72:.47):banda?.5:.66);g.fillStyle=mixc('#3a3f12','#6d0b0b',c.sangue);g.fillRect(0,0,W,H);
  g.fillStyle='rgba(8,10,3,.35)';for(let i=0;i<14;i++){const bx=i/14*W,w=W*.035;g.beginPath();g.moveTo(bx,0);g.lineTo(bx+w,0);g.quadraticCurveTo(bx+w*.4+Math.sin(i+t*.3)*8,H*.4,bx+w*1.2,H);g.lineTo(bx+w*.2,H);g.quadraticCurveTo(bx-w*.3+Math.sin(i+t*.3)*8,H*.4,bx,0);g.fill()}
  if(c.fosforo>.02){const q=g.createRadialGradient(x-U*1.1,y+U*.75,0,x-U*1.1,y+U*.75,U*3.2);q.addColorStop(0,`rgba(255,170,50,${.75*c.fosforo})`);q.addColorStop(1,'rgba(255,170,50,0)');g.fillStyle=q;g.fillRect(0,0,W,H)}
  g.save();g.translate(x,y+Math.sin(t*1.1)*u*.02);const P='#0b0d05',S=mixc('#1d210d','#2d0907',c.sangue);
  g.fillStyle=P;g.beginPath();g.ellipse(0,u*1.15,u*1.15,u*.85,0,0,TAU);g.fill();for(const s of[-1,1]){g.beginPath();g.ellipse(s*u*.62,-u*.62,u*.27,u*.3,s*.5,0,TAU);g.fill();g.fillStyle=S;g.beginPath();g.ellipse(s*u*.61,-u*.6,u*.15,u*.18,s*.5,0,TAU);g.fill();g.fillStyle=P}
  g.beginPath();g.moveTo(0,-u*.8);g.bezierCurveTo(u*.6,-u*.85,u*.95,-u*.3,u*.78,u*.2);g.bezierCurveTo(u*.7,u*.55,u*.42,u*.82,0,u*.86);g.bezierCurveTo(-u*.42,u*.82,-u*.7,u*.55,-u*.78,u*.2);g.bezierCurveTo(-u*.95,-u*.3,-u*.6,-u*.85,0,-u*.8);g.fill();
  g.fillStyle=S;g.beginPath();g.moveTo(-u*.15,-u*.4);g.quadraticCurveTo(0,-u*.5,u*.15,-u*.4);g.lineTo(u*.2,u*.2);g.lineTo(-u*.2,u*.2);g.fill();for(const s of[-1,1]){g.beginPath();g.ellipse(s*u*.2,u*.42,u*.26,u*.19,s*.2,0,TAU);g.fill()}
  const b=c.boca*u*.36;if(b>1){g.fillStyle='#4a0606';g.beginPath();g.ellipse(0,u*.56+b*.5,u*.3,b,0,0,TAU);g.fill();g.fillStyle='#c22a22';g.beginPath();g.ellipse(0,u*.6+b*.95,u*.17,b*.42,0,0,TAU);g.fill();g.fillStyle='#f5efcf';for(const s of[-1,1]){g.beginPath();g.moveTo(s*u*.1,u*.5);g.lineTo(s*u*.23,u*.5);g.lineTo(s*u*.15,u*.5+b*1.05);g.fill();g.beginPath();g.moveTo(s*u*.1,u*.56+b*1.42);g.lineTo(s*u*.19,u*.56+b*1.3);g.lineTo(s*u*.14,u*.56+b*.7);g.fill()}}
  g.fillStyle='#000';g.beginPath();g.moveTo(-u*.14,u*.16);g.lineTo(u*.14,u*.16);g.quadraticCurveTo(u*.08,u*.32,0,u*.34);g.quadraticCurveTo(-u*.08,u*.32,-u*.14,u*.16);g.fill();
  const pis=Math.sin(t*.9)>.985?.08:1,ol=((c.mx??.5)*W-x)/W*.09,oy=((c.my??.5)*H-y)/H*.05;for(const s of[-1,1]){g.save();g.translate(s*u*.36,-u*.14);g.rotate(s*-.28);g.scale(1,pis);const q=g.createRadialGradient(0,0,0,0,0,u*.42);q.addColorStop(0,`rgba(215,242,5,${.35*c.olho})`);q.addColorStop(1,'rgba(215,242,5,0)');g.fillStyle=q;g.fillRect(-u*.42,-u*.42,u*.84,u*.84);g.fillStyle=mixc('#d7f205','#ff5a1c',c.sangue);g.beginPath();g.moveTo(-u*.21,0);g.quadraticCurveTo(0,-u*.17*c.olho,u*.21,0);g.quadraticCurveTo(0,u*.15*c.olho,-u*.21,0);g.fill();g.fillStyle='#000';g.beginPath();g.ellipse(Math.max(-.08,Math.min(.08,ol))*u*1.2,oy*u,u*(.035+.03*c.fosforo*-.5),u*.11*c.olho,0,0,TAU);g.fill();g.restore()}
  g.strokeStyle='rgba(235,235,200,.35)';g.lineWidth=1.5;for(const s of[-1,1])for(let i=0;i<3;i++){g.beginPath();g.moveTo(s*u*.3,u*(.38+i*.06));g.quadraticCurveTo(s*u*.7,u*(.28+i*.1),s*u*1.05,u*(.3+i*.16)+Math.sin(t*2+i)*3);g.stroke()}g.restore();
  if(c.fosforo>.02){const fx=x-U*1.1,fy=y+U*.75;g.strokeStyle='#e6cf9c';g.lineWidth=U*.04;g.beginPath();g.moveTo(fx,fy);g.lineTo(fx-U*.12,fy+U*.55);g.stroke();for(const[w,h,k]of[[.1,.42,'#ff7a1c'],[.06,.27,'#ffd75a']]){g.fillStyle=k;g.beginPath();g.moveTo(fx-w*U,fy);g.quadraticCurveTo(fx-w*U,fy-h*U*.5,fx+Math.sin(t*9)*4,fy-h*U*c.fosforo);g.quadraticCurveTo(fx+w*U,fy-h*U*.5,fx+w*U,fy);g.fill()}}
  /* lama */
  const ly=H*(1-.15*c.lama);g.fillStyle='#17130a';g.beginPath();g.moveTo(0,H);for(let i=0;i<=W+20;i+=20)g.lineTo(i,ly+Math.sin(i*.012+t*.5)*9);g.lineTo(W+20,H);g.fill();g.fillStyle='#31280f';for(let i=0;i<9;i++){const q=(t*.25+i*.31)%1;g.beginPath();g.ellipse((i*.173%1)*W,ly+26+i%3*16,8+q*18,(3+q*6)*c.lama,0,0,TAU);g.fill()}
};
const mixc=(a,b,k)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),D=p(b);return`rgb(${A.map((v,i)=>Math.round(v+(D[i]-v)*Math.max(0,Math.min(1,k))))})`};
Cenas.base.intimos=()=>({perto:0,olho:.75,boca:0,fosforo:0,lama:.25,sangue:0,tensao:0,mx:.5,my:.5});
Som.mundos.intimos=trilha([146.83,174.61,207.65,220,293.66],980,{dens:.5,dur:3,vol:.08,pad:.08,brilho:300,vento:.06,s:13});
POEMAS.intimos={titulo:'Versos íntimos',poeta:'Augusto dos Anjos',ano:'1901',emocao:'Desilusão',frase:'A pantera olha para onde você for.',nota:'Do livro Eu, o único que ele publicou. Morreu dois anos depois, aos 30.',
  texto:[[{t:'{explode.a|Vês?!} Ninguém assistiu ao {cresce|formidável}',a:{olho:1.2},f:()=>Som.golpe()},{t:'Enterro de tua {apaga|última quimera.}',a:{olho:.7}},{t:'Somente a Ingratidão — {treme.a|esta pantera} —',a:{perto:.5,olho:1.3}},'Foi tua companheira {aperta.a|inseparável!}'],
    [{t:'Acostuma-te à {afunda.b|lama} que te espera!',a:{lama:1}},'O Homem, que, nesta terra {sussurra|miserável,}','Mora, entre {treme.a|feras,} sente {lenta|inevitável}',{t:'Necessidade de também {explode.a|ser fera.}',a:{perto:1,boca:.55,olho:1.4},f:()=>{Som.nota(70,1.4,.5,'sawtooth',undefined,42);Som.vibra(400)}}],
    [{t:'Toma um {queima.c|fósforo.} {queima.c|Acende} teu cigarro!',a:{fosforo:1,boca:0},f:()=>Som.riscar()},{t:'O {brilha.c|beijo,} amigo, é a véspera do {cai.b|escarro,}',a:{sangue:.35}},{t:'A mão que {flutua.c|afaga} é a mesma que {rasga.b|apedreja.}',a:{sangue:.6},f:()=>Som.golpe()}],
    [{t:'Se a alguém causa inda pena a tua {bate.b|chaga,}',a:{fosforo:.3,sangue:.75}},'{rasga.b|Apedreja} essa mão vil que te {flutua.c|afaga,}',{t:'{explode.b|Escarra} nessa boca {sussurra.c|que te beija!}',a:{sangue:1,boca:1,perto:1.3,fosforo:0},c:'forte',f:()=>{Som.golpe();Som.silencio(2.5);Zort.treme()}}]]};

/* ---------- OUVIR ESTRELAS: passe a mão no céu e elas cantam ---------- */
const ceu=semente(101,170,4),canto=new Float64Array(170),ESC=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5];
Cenas.estrelas=(g,W,H,t,c,livro)=>{
  const{cel,banda}=lugar(W,H,livro),q=g.createLinearGradient(0,0,0,H),s=c.sol;q.addColorStop(0,mixc('#2a0f5e','#5f6fc4',s));q.addColorStop(.6,mixc('#5b2a9c','#f39ab0',s));q.addColorStop(1,mixc('#a04bb8','#ffd9a0',s));g.fillStyle=q;g.fillRect(0,0,W,H);
  /* via láctea, como um pálio aberto */
  g.save();g.translate(W*.55,H*.36);g.rotate(-.42);const L=Math.hypot(W,H);for(let i=0;i<5;i++){g.fillStyle=`rgba(255,225,250,${(.035+.045*c.palio)*(1-s)})`;g.beginPath();g.ellipse(0,0,L*(.3+.35*c.palio),H*(.05+i*.035)*(.5+c.palio*.6),0,0,TAU);g.fill()}g.restore();
  const mx=c.mx*W,my=c.my*H;ceu.forEach(([a,b,r,k],i)=>{const x=a*W,y=b*H*.8,vis=Math.max(0,1-s*(1.1+k*.4));if(vis<=0)return;const d=Math.hypot(x-mx,y-my),pt=livro&&d<Math.min(W,H)*.075;if(pt&&t-canto[i]>1.4&&c.viva){canto[i]=t;Som.nota(ESC[i%8],1.6,.045,'sine');Som.nota(ESC[i%8]*2,1,.014,'sine')}
    const br=Math.max(0,1-(t-canto[i])/1.4),z=(1+r*2.1)*(1+br*2.6)*(1+c.fala*.35*Math.max(0,Math.sin(t*3+k*20)));g.globalAlpha=vis*(.55+.45*Math.sin(t*2+k*30)*(1-br)+br*.45);g.fillStyle=['#fff','#ffe27a','#9fe8ff','#ffb3e0'][i%4];if(r>.62||br>.1){g.beginPath();for(let j=0;j<8;j++){const R=j%2?z*.6:z*2.6,an=j*TAU/8;g.lineTo(x+Math.cos(an)*R,y+Math.sin(an)*R)}g.fill()}else{g.beginPath();g.arc(x,y,z,0,TAU);g.fill()}if(br>.02){g.strokeStyle=g.fillStyle;g.lineWidth=1.5;g.globalAlpha=br*.7;g.beginPath();g.arc(x,y,8+(1-br)*46,0,TAU);g.stroke()}});g.globalAlpha=1;
  if(s>.02){g.fillStyle=`rgba(255,240,200,${s})`;g.beginPath();g.arc(W*(cel?.35:.6),H*(1.12-.3*s),Math.min(W,H)*.14,0,TAU);g.fill()}
  /* janela aberta */
  const u=livro?(cel?H*.25:H*.6):banda?H*.75:H*.42,x=W*(livro?(cel?.72:.85):banda?.84:.62),y=H*(livro?(cel?.915:.94):.97),e=mixc('#160733','#4a2350',s),w=u*.3;g.fillStyle=e;g.fillRect(0,y,W,H-y);g.fillRect(x-w*1.25,y-u*.07,w*2.5,u*.07);g.lineWidth=u*.035;g.strokeStyle=e;g.beginPath();g.moveTo(x-w,y);g.lineTo(x-w,y-u*.75);g.arc(x,y-u*.75,w,Math.PI,0);g.lineTo(x+w,y);g.stroke();
  for(const d of[-1,1]){g.beginPath();g.moveTo(x+d*w,y-u*.02);g.lineTo(x+d*w*1.65,y+u*.03);g.lineTo(x+d*w*1.65,y-u*.8);g.lineTo(x+d*w,y-u*.78);g.closePath();g.stroke();g.beginPath();g.moveTo(x+d*w,y-u*.4);g.lineTo(x+d*w*1.65,y-u*.39);g.stroke()}
  g.fillStyle=e;g.beginPath();g.moveTo(x-u*.15,y);g.quadraticCurveTo(x-u*.16,y-u*.3,x-u*.04,y-u*.35);g.lineTo(x+u*.04,y-u*.35);g.quadraticCurveTo(x+u*.16,y-u*.3,x+u*.15,y);g.fill();g.beginPath();g.ellipse(x-u*.01,y-u*.43,u*.058,u*.072,-.3,0,TAU);g.fill();g.lineWidth=u*.045;g.lineCap='round';g.beginPath();g.moveTo(x-u*.1,y-u*.26);g.lineTo(x-u*.2,y-u*(.36+.05*c.fala));g.stroke();
};
Cenas.base.estrelas=()=>({palio:.3,fala:0,sol:0,tensao:0,mx:-1,my:-1,viva:0});
Som.mundos.estrelas=trilha([261.63,329.63,392,493.88,587.33],820,{dens:.65,dur:3,vol:.06,pad:.04,s:71});
POEMAS.estrelas={titulo:'Ouvir estrelas',poeta:'Olavo Bilac',ano:'1888',emocao:'Encantamento',frase:'Passe a mão pelo céu. Elas respondem.',nota:'É o soneto XIII de Via Láctea, do livro Poesias.',dica:'Passe o dedo ou o mouse pelas estrelas.',
  texto:[[{t:'“Ora (direis) {brilha.a|ouvir estrelas!} Certo',a:{viva:1,fala:.4}},{t:'{treme|Perdeste o senso!”} E eu vos direi, no entanto,',a:{fala:0}},{t:'Que, para {brilha.a|ouvi-las,} muita vez desperto',a:{fala:.6}},{t:'E {cresce.b|abro as janelas,} {flutua.b|pálido de espanto...}',a:{fala:1},f:()=>{[523,659,784,1046].forEach((n,i)=>setTimeout(()=>Som.sino(n),i*160))}}],
    [{t:'E {sussurra.a|conversamos} {lenta|toda a noite,} enquanto',a:{palio:.6}},{t:'A {brilha.b|via-láctea,} como um {cresce.b|pálio aberto,}',a:{palio:1.2}},{t:'{brilha.a|Cintila.} E, ao vir do {cresce.a|sol,} saudoso e em {cai.b|pranto,}',a:{sol:.45},f:classe('alva')},{t:'Inda as procuro pelo {apaga|céu deserto.}',a:{sol:1,fala:0}}],
    [{t:'Direis agora: “{treme|Tresloucado amigo!}',a:{sol:0,palio:.5},f:()=>document.body.classList.remove('alva')},'Que {sussurra.a|conversas} com elas? Que sentido',{t:'Tem o que dizem, quando estão {flutua.b|contigo?”}',a:{fala:.7}}],
    [{t:'E eu vos direi: “{explode.a|Amai} para entendê-las!',a:{fala:1.4,palio:1.1},f:()=>Som.sino(880),c:'forte'},'Pois só {bate.c|quem ama} pode ter ouvido',{t:'Capaz de {onda.a|ouvir} e de {brilha.a|entender estrelas.”}',a:{palio:1.5,fala:2},c:'forte',f:()=>{[523,659,784,988,1175,1568].forEach((n,i)=>setTimeout(()=>Som.sino(n),i*200))}}]]};

/* transforma cada poema no mesmo formato das histórias: uma estrofe por nó */
const limpo=v=>(typeof v==='string'?v:v.t).replace(/\{[\w.]*\|([^}]*)\}/g,'$1');
for(const[k,p]of Object.entries(POEMAS)){p.poema=true;p.finais=1;p.estado=()=>({});p.inicia=()=>{};p.limpo=p.texto.map(e=>e.map(limpo));p.nos={};
  p.texto.forEach((e,i)=>{const n=p.nos[i?'e'+i:'inicio']={linhas:e.map(v=>{const o=typeof v==='string'?{t:v}:v;return{...o,c:'verso '+(o.c||'')}})};if(i<p.texto.length-1)n.vai='e'+(i+1);else n.gesto={tipo:'poema'}})}
}
