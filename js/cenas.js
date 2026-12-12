/* As três cenas. Cada uma desenha em qualquer tamanho (capa ou tela cheia). c = valores suavizados. */
const Cenas=(()=>{
  const rnd=s=>()=>(s=s*16807%2147483647)/2147483647;
  const mix=(a,b,k)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*k))})`};

  function medo(g,W,H,t,c,livro){
    const fy=H*.76;
    g.fillStyle='#5d7150';g.fillRect(0,0,W,fy);
    g.fillStyle='#51644a';for(let x=0;x<W;x+=44)g.fillRect(x,0,20,fy);
    g.fillStyle='#6f8560';for(let x=10;x<W;x+=44)for(let y=24;y<fy;y+=58){g.beginPath();g.ellipse(x,y,3.5,8,0,0,7);g.fill()}
    g.fillStyle='#4a3021';g.fillRect(0,fy,W,H-fy);
    g.strokeStyle='#33200f';g.lineWidth=2;for(let i=-12;i<=12;i++){g.beginPath();g.moveTo(W/2+i*W*.07,fy);g.lineTo(W/2+i*W*.17,H);g.stroke()}
    g.fillStyle='#3a271a';g.fillRect(0,fy-16,W,16);
    /* janela */
    const jw=Math.min(W*.18,150),jh=jw*1.3,jx=W*.47-jw/2,jy=livro?H*.17:H*.46;
    if(livro||W>300&&H>360){g.fillStyle='#7b6448';g.fillRect(jx-9,jy-9,jw+18,jh+18);g.fillStyle='#13202b';g.fillRect(jx,jy,jw,jh);
      const r=rnd(7);for(let i=0;i<9;i++){g.fillStyle=`rgba(255,${190+r()*50|0},110,.85)`;g.fillRect(jx+r()*jw*.92,jy+jh*(.45+r()*.48),4,5)}
      g.fillStyle='#7b6448';g.fillRect(jx+jw/2-3,jy,6,jh);g.fillRect(jx,jy+jh/2-3,jw,6)}
    /* porta */
    const ph=Math.min(H*.56,W*1.1),pw=ph*.44,px=W*.79-pw/2,py=fy-ph;
    g.fillStyle='#38261a';g.fillRect(px-13,py-13,pw+26,ph+13);g.fillStyle='#040505';g.fillRect(px,py,pw,ph);
    const ab=pw*(.42+.12*c.perto);
    const a=Math.min(1,c.perto),fh=ph*(.3+.16*a),fx=px+ab*.5;
    if(a>.02){g.globalAlpha=a;g.fillStyle='#232a27';g.beginPath();g.arc(fx,fy-fh,fh*.17,0,7);g.fill();g.beginPath();g.moveTo(fx-fh*.09,fy-fh*.86);g.quadraticCurveTo(fx-fh*.26,fy-fh*.5,fx-fh*.2,fy);g.lineTo(fx+fh*.2,fy);g.quadraticCurveTo(fx+fh*.26,fy-fh*.5,fx+fh*.09,fy-fh*.86);g.fill();g.globalAlpha=1}
    g.fillStyle='#744126';g.beginPath();g.moveTo(px+ab,py+8);g.lineTo(px+pw,py);g.lineTo(px+pw,fy);g.lineTo(px+ab,fy+9);g.fill();
    g.strokeStyle='#54301b';g.lineWidth=4;const dw=pw-ab;g.strokeRect(px+ab+dw*.2,py+ph*.1,dw*.6,ph*.32);g.strokeRect(px+ab+dw*.2,py+ph*.52,dw*.6,ph*.36);
    g.fillStyle='#d3b25c';g.beginPath();g.arc(px+ab+dw*.13,py+ph*.5,Math.max(3,pw*.035),0,7);g.fill();
    /* camas */
    const cama=(x,y,w,h,cor)=>{g.fillStyle='#0c0a08';g.fillRect(x,y+h*.4,w,h*.62);g.fillStyle='#3a2417';g.fillRect(x-9,y-h*.5,13,h*1.5);g.fillRect(x+w-4,y-h*.1,11,h*1.1);g.fillStyle='#cfc9b6';g.fillRect(x,y,w,h*.42);g.fillStyle=cor;g.fillRect(x+w*.28,y-h*.05,w*.72,h*.58);g.fillStyle='#e9e4d4';g.beginPath();g.ellipse(x+w*.14,y,w*.12,h*.15,0,0,7);g.fill()};
    cama(W*.2,fy-H*.07,W*.2,H*.11,'#3f6470');cama(W*.04,fy+H*.015,W*.28,H*.15,'#8e2f2a');
    /* escuridão */
    const on=c.on,fl=on*(1+Math.sin(t*9)*.018+Math.sin(t*23)*.012),R=Math.max(150,Math.min(W,H)*(livro?.62:.72))*fl*(1-c.tensao*.22)+1;
    const k=1-c.aurora,q=g.createRadialGradient(c.lx*W,c.ly*H,0,c.lx*W,c.ly*H,R);
    q.addColorStop(0,`rgba(20,14,4,${((livro?.4:.12)*on+(1-on)*.98)*k})`);q.addColorStop(.45,`rgba(8,9,6,${(.6*on+(1-on)*.98)*k})`);q.addColorStop(1,`rgba(3,6,5,${.972*k})`);
    g.fillStyle=q;g.fillRect(0,0,W,H);
    if(a>.15&&c.aurora<.3&&Math.sin(t*1.3)>-.9){g.fillStyle=`rgba(235,226,190,${a*.75})`;for(const d of[-1,1]){g.beginPath();g.arc(fx+d*fh*.065,fy-fh*1.01,Math.max(1.5,fh*.02),0,7);g.fill()}}
    if(c.aurora>.01){g.fillStyle=`rgba(244,231,190,${.8*c.aurora})`;g.fillRect(0,0,W,H)}
    /* fósforo */
    if(on>.04&&c.aurora<.6){const x=c.lx*W,y=c.ly*H+(livro&&W<700?150:0),e=(livro?1:1.25)*on,w=Math.sin(t*7)*2.5+Math.sin(t*17);
      g.save();g.translate(x,y);g.scale(e,e);g.strokeStyle='#d8bf92';g.lineWidth=4.5;g.beginPath();g.moveTo(0,2);g.lineTo(16,66);g.stroke();g.strokeStyle='#1a1411';g.beginPath();g.moveTo(0,0);g.lineTo(5,20);g.stroke();
      const f=(w2,h,cor)=>{g.fillStyle=cor;g.beginPath();g.moveTo(0,9);g.bezierCurveTo(-w2*1.3,4,-w2,-h*.4,w,-h);g.bezierCurveTo(w2,-h*.4,w2*1.3,4,0,9);g.fill()};
      f(13,44+Math.sin(t*13)*3,'rgba(255,140,30,.85)');f(8,30,'#ffd45c');f(4,15,'#fff6d8');g.restore()}
  }

  const arv=(()=>{const r=rnd(91),b=[],f=[];
    const rec=(x,y,a,l,w,d)=>{const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;b.push([x,y,x2,y2,w]);
      if(d<4)for(let i=0;i<4;i++)f.push({x:x2+(r()-.5)*.15,y:y2+(r()-.5)*.12,r:.011+r()*.016,c:r()*4|0,k:r()});
      if(d>0)for(const s of[-1,1])rec(x2,y2,a+s*(.24+r()*.34),l*(.72+r()*.12),w*.68,d-1)};
    rec(0,0,-1.6,.25,.042,6);return{b,f}})();
  const quedas=[];
  function saudade(g,W,H,t,c,livro){
    const n=c.noite,cel=W<700,q=g.createLinearGradient(0,0,0,H);
    q.addColorStop(0,mix('#ffd9a8','#221d47',n));q.addColorStop(.5,mix('#ffb59a','#54306b',n));q.addColorStop(1,mix('#f48fa0','#b04f76',n));
    g.fillStyle=q;g.fillRect(0,0,W,H);
    const S=Math.min(W,H),sx=W*(livro?.6:.28),sy=H*(.62+n*.6);
    g.fillStyle=mix('#fff0c9','#f0907f',n);g.beginPath();g.arc(sx,sy,S*.13,0,7);g.fill();
    const morro=(y,amp,f,cor,ph)=>{g.fillStyle=cor;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,y+Math.sin(x/W*f+ph)*amp);g.lineTo(W,H);g.fill()};
    morro(H*.74,H*.03,5,mix('#e87f96','#7a3a72',n),0);morro(H*.81,H*.025,4,mix('#c4557f','#572b62',n),2);morro(H*.9,H*.015,3,mix('#8f2f66','#3a1d4b',n),4);
    const E=livro?(cel?H*.27:Math.min(H*.76,W*.4)):Math.min(H*.6,W*.95),bx=W*(livro?(cel?.66:.82):(W>H*1.1?.82:.62)),by=H*.915,sw=x=>Math.sin(t*.7+x*4)*.006*(1+c.tensao*4);
    g.strokeStyle=mix('#571a3d','#22102f',n);g.lineCap='round';
    for(const[x,y,x2,y2,w]of arv.b){g.lineWidth=Math.max(1,w*E);g.beginPath();g.moveTo(bx+(x-sw(x)*y*1.5)*E,by+y*E);g.lineTo(bx+(x2-sw(x2)*y2*1.5)*E,by+y2*E);g.stroke()}
    const cores=['#a92a86','#c73f9b','#e263b0','#8a1f78'];
    arv.f.forEach((f,i)=>{const viva=f.k<c.vida;if(!viva){if(livro&&!c.caiu[i]){c.caiu[i]=1;if(quedas.length<240)quedas.push({x:bx+f.x*E,y:by+f.y*E,v:30+f.k*60,c:f.c,r:f.r*E,o:f.k*9})}return}
      if(livro)c.caiu[i]=0;g.fillStyle=cores[f.c];g.beginPath();g.ellipse(bx+(f.x-sw(f.x)*f.y*1.5)*E,by+f.y*E,f.r*E,f.r*E*.72,f.k*6,0,7);g.fill()});
    /* Alba, no banco, de amarelo */
    const A=E*.2,ax=bx-E*.3,ay=by+E*.03;
    g.fillStyle=mix('#571a3d','#22102f',n);g.fillRect(ax-A*.55,ay-A*.36,A*1.5,A*.07);g.fillRect(ax-A*.4,ay-A*.36,A*.07,A*.4);g.fillRect(ax+A*.75,ay-A*.36,A*.07,A*.4);
    g.fillRect(ax-A*.24,ay-A*.1,A*.1,A*.14);
    g.fillStyle=mix('#ffd23f','#d99a4a',n);g.beginPath();g.moveTo(ax+A*.04,ay-A*.92);g.quadraticCurveTo(ax+A*.36,ay-A*.8,ax+A*.34,ay-A*.36);g.lineTo(ax-A*.04,ay-A*.36);g.lineTo(ax-A*.06,ay-A*.06);g.lineTo(ax-A*.34,ay-A*.06);g.quadraticCurveTo(ax-A*.36,ay-A*.52,ax-A*.04,ay-A*.52);g.fill();
    g.fillStyle='#8a4a3c';g.beginPath();g.arc(ax+A*.06,ay-A*1.04,A*.15,0,7);g.fill();
    g.fillStyle='#f7ecec';g.beginPath();g.arc(ax+A*.11,ay-A*1.08,A*.15,0,7);g.arc(ax+A*.25,ay-A*1.17,A*.085,0,7);g.fill();g.fillStyle='#8a4a3c';g.beginPath();g.ellipse(ax,ay-A*1.02,A*.1,A*.12,0,0,7);g.fill();
    /* pétalas no ar */
    for(let i=0;i<14;i++){const k=(t*.05+i*.0714)%1;g.fillStyle=cores[i%4];g.beginPath();g.ellipse(bx-E*.4+i*E*.06+Math.sin(t+i)*18-k*70,by-E*.75+k*E*.78,E*.011+2,E*.006+1.5,t+i,0,7);g.fill()}
    if(livro)for(let i=quedas.length;i--;){const o=quedas[i];o.y+=o.v/60*1.8;o.x+=Math.sin(t*2+o.o)*1.6-.5;g.fillStyle=cores[o.c];g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.6,t*2+o.o,0,7);g.fill();if(o.y>H)quedas.splice(i,1)}
  }

  function raiva(g,W,H,t,c,livro){
    const faixa=!livro&&W>H*1.3,y0=H*(livro?.69:.62),p=c.pressao,tr=()=>(Math.random()-.5)*p*9;
    g.fillStyle=mix('#c4150c','#8f0703',Math.min(1,c.tensao+p*.5));g.fillRect(0,0,W,H);
    g.save();g.translate(tr(),tr());
    if(faixa){const x0=W*.68;g.fillStyle='#7c0a05';g.fillRect(x0-9,-20,14,H+40);g.fillStyle='#fbf4ea';g.fillRect(x0,-20,W,H+40);const z=20;g.fillStyle='rgba(206,22,12,.52)';for(let x=x0+10;x<W+z;x+=z*2)g.fillRect(x,-20,z,H+40);for(let y=-10;y<H+z;y+=z*2)g.fillRect(x0,y,W,z)}else{
    g.fillStyle='#7c0a05';g.fillRect(-20,y0-9,W+40,14);g.fillStyle='#fbf4ea';g.fillRect(-20,y0,W+40,H);
    const z=Math.max(22,Math.min(W,H)*.05);g.fillStyle='rgba(206,22,12,.52)';
    for(let x=0;x<W+z;x+=z*2)g.fillRect(x,y0,z,H);for(let y=y0+z*.5;y<H+z;y+=z*2)g.fillRect(-20,y,W+40,z)}
    const R=faixa?Math.min(W*.115,H*.19):Math.min((H-y0)*.33,W*(livro?.12:.19));let cy=faixa?H*.26:y0+(H-y0)*.54;
    const prato=(x,i)=>{const jx=x+tr()*.7,jy=cy+tr()*.7;
      g.fillStyle='rgba(60,0,0,.38)';g.beginPath();g.arc(jx+5,jy+8,R,0,7);g.fill();
      g.fillStyle='#fff';g.beginPath();g.arc(jx,jy,R,0,7);g.fill();g.strokeStyle='#2d4f9e';g.lineWidth=2.5;g.beginPath();g.arc(jx,jy,R*.9,0,7);g.stroke();g.fillStyle='#efe9e0';g.beginPath();g.arc(jx,jy,R*.68,0,7);g.fill();
      g.fillStyle='#fffdf5';g.beginPath();g.ellipse(jx-R*.2,jy-R*.12,R*.36,R*.3,.4,0,7);g.fill();g.fillStyle='#4b1f14';g.beginPath();g.ellipse(jx+R*.23,jy-R*.1,R*.3,R*.27,0,0,7);g.fill();g.fillStyle='#c9852f';g.beginPath();g.ellipse(jx+R*.02,jy+R*.32,R*.36,R*.18,-.2,0,7);g.fill();g.fillStyle='#4f8a35';g.beginPath();g.ellipse(jx-R*.38,jy+R*.23,R*.15,R*.1,.7,0,7);g.fill();
      g.strokeStyle='#8c8f96';g.lineCap='round';g.lineWidth=Math.max(3,R*.07);g.beginPath();g.moveTo(jx+R*1.2,jy-R*.6);g.lineTo(jx+R*1.2+i%2*3,jy+R*.7);g.stroke();g.lineWidth=Math.max(1.5,R*.03);for(const d of[-.09,0,.09]){g.beginPath();g.moveTo(jx+R*(1.2+d),jy-R*.85);g.lineTo(jx+R*(1.2+d*.8),jy-R*.5);g.stroke()}};
    (livro?(W<700?[.1,.9]:[.11,.3,.7,.89]):faixa?[.83,.83]:[.28,.76]).forEach((k,i)=>{if(faixa&&i)cy=H*.75;prato(W*k,i)});
    if(livro&&W>=700){const gx=W*.205+tr(),gy=y0+(H-y0)*.22;if(c.copo>.5){g.fillStyle='rgba(90,6,40,.75)';g.beginPath();g.ellipse(gx,gy+R*.5,R*.75,R*.45,.3,0,7);g.fill();g.fillStyle='rgba(225,242,248,.95)';for(let i=0;i<9;i++){const a=i*2.4,r=R*(.2+i*.07);g.beginPath();g.moveTo(gx+Math.cos(a)*r,gy+R*.4+Math.sin(a)*r);g.lineTo(gx+Math.cos(a+.3)*(r+14),gy+R*.4+Math.sin(a+.3)*(r+9));g.lineTo(gx+Math.cos(a+.6)*r,gy+R*.4+Math.sin(a+.5)*r);g.fill()}}
      else{g.fillStyle='rgba(60,0,0,.35)';g.beginPath();g.arc(gx+4,gy+6,R*.34,0,7);g.fill();g.fillStyle='#dff0f5';g.beginPath();g.arc(gx,gy,R*.34,0,7);g.fill();g.fillStyle='#6a0d35';g.beginPath();g.arc(gx,gy,R*.27,0,7);g.fill();g.fillStyle='#fff9';g.beginPath();g.arc(gx-R*.1,gy-R*.1,R*.06,0,7);g.fill()}}
    g.restore();
  }
  const base={medo:()=>({on:1,aurora:0,perto:.6,tensao:0,lx:.42,ly:.74}),saudade:()=>({vida:1,noite:0,tensao:0,caiu:{}}),raiva:()=>({pressao:0,tensao:0,copo:0})};
  const ajusta=(cv,max)=>{const d=Math.min(devicePixelRatio||1,max),W=cv.clientWidth,H=cv.clientHeight,w=Math.round(W*d),h=Math.round(H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);return[g,W,H]};
  return{medo,saudade,raiva,base,ajusta,limpa:()=>{quedas.length=0}};
})();
