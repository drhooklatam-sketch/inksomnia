/* Sonidos de interfaz estilo menú de videojuego (Web Audio, sin archivos) */
(function(){
  let ac=null,master=null;
  function ctx(){
    if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.5;master.connect(ac.destination)}catch(e){return null}}
    if(ac.state==='suspended')ac.resume();return ac;
  }
  function voice(freq,dur,type,vol,sweep){
    const a=ctx();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();
    o.type=type;o.frequency.setValueAtTime(freq,t);if(sweep)o.frequency.exponentialRampToValueAtTime(freq*sweep,t+dur*.8);
    f.type='lowpass';f.frequency.value=freq*4;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.connect(f).connect(g).connect(master);o.start(t);o.stop(t+dur+.05);
  }
  const ui={
    hover(){voice(1320,.18,'sine',.05);voice(2640,.12,'sine',.015)},
    click(){voice(660,.35,'triangle',.09);voice(990,.5,'sine',.05)},
    open(){voice(55,1.6,'sawtooth',.12,1.6);voice(110,1.2,'sine',.10,1.5);voice(880,.9,'sine',.03)},
    close(){voice(330,.5,'sine',.06,.5)}
  };
  window.ui=ui;
  let last=0;
  document.addEventListener('pointerover',e=>{const a=e.target.closest('[data-snd]');if(!a||e.pointerType!=='mouse')return;const n=performance.now();if(n-last<60)return;last=n;ui.hover()});
  document.addEventListener('pointerdown',e=>{if(e.target.closest('[data-snd]'))ui.click()});
})();
