/* Todo o som é sintetizado na hora: nenhum arquivo de áudio. */
const Som=(()=>{
  let ac,master,amb,ruidoBuf,parar=()=>{},mudo=false;
  const p={tensao:0,perda:0,pressao:0};
  function liga(){
    if(ac){if(ac.state==='suspended')ac.resume().catch(()=>{});return}
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    ac=new C();master=ac.createGain();master.gain.value=mudo?0:.8;
    const lim=ac.createDynamicsCompressor();master.connect(lim).connect(ac.destination);
    amb=ac.createGain();amb.connect(master);
    ruidoBuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);
    const d=ruidoBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  }
  const ganho=(v,dest)=>{const g=ac.createGain();g.gain.value=v;g.connect(dest);return g};
  function nota(f,dur,vol,tipo='sine',dest=master,f2){
    if(!ac)return;const o=ac.createOscillator(),g=ganho(0,dest),t=ac.currentTime;
    o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.connect(g);o.start();o.stop(t+dur+.05);
  }
  function chiado(dur,vol,tipo,f1,f2=f1){
    if(!ac)return;const b=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ganho(0,master),t=ac.currentTime;
    b.buffer=ruidoBuf;b.loop=true;q.type=tipo;q.frequency.setValueAtTime(f1,t);q.frequency.exponentialRampToValueAtTime(f2,t+dur);
    g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    b.connect(q).connect(g);b.start();b.stop(t+dur);
  }
  const mundos={
    medo(){
      const b=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ganho(.22,amb),lfo=ac.createOscillator(),lg=ganho(90,q.frequency);
      b.buffer=ruidoBuf;b.loop=true;q.type='lowpass';q.frequency.value=210;lfo.frequency.value=.11;lfo.connect(lg);b.connect(q).connect(g);b.start();lfo.start();
      let tm;const bate=()=>{const v=.12+p.tensao*.5;nota(62,.16,v,'sine',amb,36);setTimeout(()=>nota(52,.2,v*.7,'sine',amb,32),190);tm=setTimeout(bate,1250-p.tensao*720)};tm=setTimeout(bate,900);
      return()=>{clearTimeout(tm);b.stop();lfo.stop()};
    },
    saudade(){
      /* caixinha de música que esquece notas conforme Alba esquece palavras */
      const eco=ac.createDelay(1),fb=ganho(.38,eco);eco.delayTime.value=.46;eco.connect(fb);eco.connect(amb);
      const m=[440,0,523.25,587.33,659.25,0,587.33,523.25,392,0,440,523.25,493.88,0,392,0,349.23,0,440,523.25,659.25,0,783.99,659.25,587.33,0,523.25,493.88,440,0,0,0];
      let i=0;const tm=setInterval(()=>{const f=m[i++%m.length];if(!f||Math.random()<p.perda*.6)return;
        const d=1+(Math.random()-.5)*p.perda*.03;nota(f*d,2,.085,'triangle',amb);nota(f*d,1.5,.05,'sine',eco);if(i%8===1)nota(f/4,3,.09,'sine',amb)},430);
      return()=>clearInterval(tm);
    },
    guerra(){
      /* vento no front, relógio de parede em casa; o coração aparece com o perigo */
      p.casa=0;const b=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ganho(.1,amb),lfo=ac.createOscillator(),lg=ganho(160,q.frequency);
      b.buffer=ruidoBuf;b.loop=true;q.type='bandpass';q.Q.value=1.4;q.frequency.value=430;lfo.frequency.value=.09;lfo.connect(lg);b.connect(q).connect(g);b.start();lfo.start();
      const m=[220,0,261.63,246.94,0,196,220,0,174.61,0,196,164.81,0,0];let i=0,k=0,tm;
      const rel=setInterval(()=>{g.gain.setTargetAtTime(p.casa?.015:.13,ac.currentTime,.8);if(p.casa)nota(k++%2?1500:1850,.05,.03,'square',amb);const f=m[(i++>>1)%m.length];if(i%2&&f){nota(f,3,.07,'triangle',amb);nota(f/2,3.4,.06,'sine',amb)}},1000);
      const bate=()=>{if(p.tensao>.15){const v=.1+p.tensao*.6;nota(64,.15,v,'sine',amb,36);setTimeout(()=>nota(54,.18,v*.7,'sine',amb,32),130)}tm=setTimeout(bate,1200-p.tensao*850)};tm=setTimeout(bate,800);
      return()=>{clearInterval(rel);clearTimeout(tm);b.stop();lfo.stop()};
    },
    raiva(){
      const q=ac.createBiquadFilter(),g=ganho(.05,amb),os=[48,48.8].map(f=>{const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f;o.connect(q);o.start();return o});
      q.type='lowpass';q.Q.value=5;q.connect(g);
      const tm=setInterval(()=>{q.frequency.setTargetAtTime(95+p.pressao*1300,ac.currentTime,.06);g.gain.setTargetAtTime(.07+p.pressao*.2,ac.currentTime,.06);if(Math.random()<.015)nota(2400+Math.random()*1500,.25,.025,'sine',amb)},60);
      return()=>{clearInterval(tm);os.forEach(o=>o.stop())};
    }
  };
  return{p,liga,mundos,nota:(f,d,v,tp,dest,f2)=>nota(f,d,v,tp,dest||master,f2),chiado,
    ambiente(id){parar();parar=()=>{};Object.assign(p,{tensao:0,perda:0,pressao:0});if(!ac)return;amb.gain.cancelScheduledValues(0);amb.gain.setValueAtTime(0,ac.currentTime);amb.gain.linearRampToValueAtTime(1,ac.currentTime+2.5);if(mundos[id])parar=mundos[id]({ac,amb,ruidoBuf,ganho})},
    silencio(seg){if(!ac)return;const t=ac.currentTime;amb.gain.cancelScheduledValues(t);amb.gain.setValueAtTime(0,t);amb.gain.setValueAtTime(0,t+seg);amb.gain.linearRampToValueAtTime(1,t+seg+3)},
    letra(id){if(!ac)return;if(id==='medo')chiado(.05,.025,'bandpass',900+Math.random()*700);else if(id==='saudade')nota(880+Math.random()*90,.1,.008);else if(id==='guerra')chiado(.03,.03,'highpass',2600);else if(id==='farol')nota(1250,.025,.018,'square');else if(id==='baile')nota(660+Math.random()*260,.06,.035,'triangle');else if(id==='raiva')nota(105,.07,.11,'square',master,50);else nota(520+Math.random()*180,.08,.01,'triangle')},
    riscar(){chiado(.5,.35,'highpass',1800,5200);setTimeout(()=>chiado(.9,.12,'bandpass',900,300),260)},
    apagar(){chiado(.35,.3,'lowpass',1400,120);nota(44,2.2,.5,'sine',master,26)},
    golpe(){nota(95,.8,.9,'sine',master,28);chiado(.35,.5,'lowpass',900,90)},
    estilhaco(){chiado(.9,.4,'highpass',3000,6500);for(let i=0;i<14;i++)setTimeout(()=>nota(1800+Math.random()*4200,.35,.05),i*45*Math.random()*2);nota(3900,5,.018)},
    tiro(){chiado(.25,.9,'lowpass',6000,200);nota(120,.5,.7,'sine',master,30);setTimeout(()=>chiado(1.6,.07,'lowpass',700,120),260)},
    mina(){nota(70,1.6,1,'sine',master,22);chiado(1.4,.7,'lowpass',1800,60);nota(3600,6,.022)},
    porta(){for(const d of[0,260,520])setTimeout(()=>{nota(150,.12,.6,'sine',master,70);chiado(.06,.25,'lowpass',900,200)},d)},
    sino(f=659){nota(f,2.4,.14,'triangle');nota(f*1.5,2,.05)},
    perda(){[659,587,494,392,330,220].forEach((f,i)=>setTimeout(()=>nota(f,1.2,.09,'triangle'),i*210))},
    vibra(x){try{navigator.vibrate&&navigator.vibrate(x)}catch{}},
    alternar(){mudo=!mudo;liga();if(master)master.gain.value=mudo?0:.8;return mudo}
  };
})();
