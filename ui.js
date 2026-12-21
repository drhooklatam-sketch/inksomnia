/* Sonidos de interfaz místicos (Web Audio, sin archivos) */
(function(){
  let ac=null,master=null,verb=null;
  function ctx(){
    if(!ac){try{
      ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.55;master.connect(ac.destination);
      // pequeña reverberación para que suene a cueva/templo
      const len=ac.sampleRate*2.2,buf=ac.createBuffer(2,len,ac.sampleRate);
      for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}
      verb=ac.createConvolver();verb.buffer=buf;const vg=ac.createGain();vg.gain.value=.35;verb.connect(vg).connect(master);
    }catch(e){return null}}
    if(ac.state==='suspended')ac.resume();return ac;
  }
  /* "braam" corto: sierras graves desafinadas con filtro que abre y cierra */
  function braam(base,dur,vol,open){
    const a=ctx();if(!a)return;const t=a.currentTime,g=a.createGain(),f=a.createBiquadFilter();
    f.type='lowpass';f.Q.value=4;f.frequency.setValueAtTime(base*1.5,t);f.frequency.exponentialRampToValueAtTime(base*open,t+dur*.35);f.frequency.exponentialRampToValueAtTime(base*1.2,t+dur);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+dur*.25);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    f.connect(g);g.connect(master);g.connect(verb);
    [1,1.006,2,1.5].forEach((m,i)=>{const o=a.createOscillator();o.type=i<2?'sawtooth':'triangle';o.frequency.value=base*m;const og=a.createGain();og.gain.value=i<2?1:.35;o.connect(og).connect(f);o.start(t);o.stop(t+dur+.05)});
  }
  const ui={
    hover(){braam(73.4,.45,.07,7)},          /* re grave, muy corto */
    click(){braam(55,.8,.12,11)},            /* la grave, un poco más largo */
    open(){braam(41.2,1.8,.16,16)},          /* mi grave, el más profundo */
    close(){braam(55,.6,.06,4)}
  };
  window.ui=ui;
  let last=0;
  document.addEventListener('pointerover',e=>{const a=e.target.closest('[data-snd]');if(!a||e.pointerType!=='mouse')return;if(a===ui._h)return;ui._h=a;const n=performance.now();if(n-last<180)return;last=n;ui.hover()});
  document.addEventListener('pointerout',e=>{if(e.target.closest('[data-snd]')===ui._h&&!e.relatedTarget?.closest?.('[data-snd]'))ui._h=null});
  document.addEventListener('pointerdown',e=>{if(e.target.closest('[data-snd]'))ui.click()});
})();
