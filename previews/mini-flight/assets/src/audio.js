// The music and mechanical accents are synthesised locally once per page.
// The four live motor voices read the same normalised rates as the propellers.
const TAU = Math.PI * 2;
const midi = n => 440 * 2 ** ((n-69)/12);
const clamp = x => Math.max(0,Math.min(1,x));
function randomSequence(seed) {
  let v=seed;
  return () => {v=(Math.imul(v,1664525)+1013904223)>>>0;return v/2147483648-1};
}
function score(ctx) {
  const sr=24000, length=Math.round(39.1*sr);
  const song=ctx.createBuffer(2,length,sr);
  const left=song.getChannelData(0),right=song.getChannelData(1);
  const noise=randomSequence(54123), samples=new Map();
  // The note cache contains only waveforms calculated from these oscillators.
  function play(at, kind, note, volume, pan=0) {
    const id=kind+' '+note;
    let data=samples.get(id);
    if (!data) {
      const duration={key:2.51,bass:1.65,reed:1.03,kick:.36,tap:.17,hat:.095,latch:.069}[kind];
      data=new Float32Array(Math.ceil(sr*duration));
      const w=TAU*midi(note);
      let prev=0;
      for (let j=0;j<data.length;j++) {
        const t=j/sr, x=t*w, a=noise(), high=a-prev;
        prev=a;
        const env=(rise,decay)=>clamp(t/rise)*Math.exp(-t*decay);
        const sin=Math.sin;
        let y=0;
        if (kind==='key') {
          const p=x+.007*sin(34*t);
          y=env(.009,.77)*(sin(p+.37*Math.exp(-6*t)*sin(2.008*p))+
            .12*sin(1.003*p)+.14*sin(2.002*p)*Math.exp(-2*t));
        } else if (kind==='bass') {
          y=env(.022,1.03)*(sin(x)+.56*sin(x/2)+.19*sin(x*2));
        } else if (kind==='reed') {
          const p=x+.27*sin(32*t)*clamp(t/.2);
          y=env(.028,3.3)*(sin(p)+.11*sin(2*p))+.17*env(.002,19)*sin(3.05*x);
        } else if (kind==='kick') {
          y=env(.002,13)*sin(TAU*53*t+9*(1-Math.exp(-t*44)))+.025*env(.001,75)*a;
        } else if (kind==='tap') {
          y=env(.0012,35)*(.62*sin(x)+.30*sin(x*2.31)+.28*a)+.13*env(.003,19)*high;
        } else if (kind==='hat') {
          y=env(.0017,52)*(.67*high+.14*sin(45879*t));
        } else {
          y=env(.0008,72)*(.6*high+sin(x*.97)+.3*sin(2.28*x));
        }
        data[j]=y*clamp((duration-t)/.055);
      }
      samples.set(id,data);
    }
    const offset=Math.round(at*sr), gl=volume*Math.sqrt(1-pan),gr=volume*Math.sqrt(1+pan);
    const n=Math.min(data.length,length-offset);
    for (let i=0; i<n; i++) {
      left[offset+i]+=data[i]*gl;
      right[offset+i]+=data[i]*gr;
    }
  }
  // Sixteen bars in A, 100 beats per minute. The upper voice alternates
  // question and response while the lower register keeps a steady pulse.
  const chords=[[57,64,68,71,73],[54,61,64,69,73],[50,57,61,66,69],[52,59,62,69,71]];
  const replies=[
    [[.35,88],[.64,85],[1.24,83],[1.84,85]],
    [[.04,81],[.97,85],[1.54,88]],
    [[.38,90],[.68,88],[1.55,85],[1.86,83]],
    [[.02,81],[.94,83],[1.51,80],[2.12,81]]
  ];
  for(let i=0; i<16; i++) {
    const t=2.4*i, c=chords[i%4], lens=[-.2,.19,-.29,.32];
    c.slice(1).forEach((n,j)=>play(t+.011*j,'key',n-12,.096-j*.006,lens[j]));
    play(t+.004,'bass',c[0]-12,.142);
    play(t+1.34,'bass',c[0]-12,.094);
    play(t+1.49,'key',c[2]-12,.039,.3);
    play(t+1.51,'key',c[4]-12,.036,-.2);
    play(t,'kick',0,.15);
    play(t+1.2,'kick',0,.117);
    if(i%2===0) play(t+.915,'kick',0,.057);
    for (let b of [.60,1.8]) play(t+b+.011,'tap',59,.092,-.05);
    for (let h=0; h<8; h++) play(t+h*.3+(h%2?.02:0),'hat',0,h%2?.027:.015,.27);
    for (const [delay,n] of replies[i%4]) {
      const shift=i%8>=4&&delay<.4 ? -12 : 0;
      play(t+delay,'reed',n+shift,.044,.13);
      play(t+delay+.226,'reed',n+shift,.008,-.52);
    }
  }
  for(const t of [.9,5,9.7,17.8,22.9,29,33.5]) play(t,'latch',78,.071);
  for(const t of [2.05,2.26,3.14,3.36,3.92,5.27,10.8,11.2,12.84,14.24,16.46,16.99,30.91,35.92,36.75,37.16,37.83]) {
    play(t,'latch',74,.041,-.12);
    play(t+.021,'latch',79,.027,.11);
  }
  play(31.06,'reed',88,.055);
  play(31.21,'reed',93,.046);
  for(let i=0;i<length;i++) {
    const fade=clamp(i/(.027*sr))*clamp((length-i)/(.94*sr));
    left[i]=Math.tanh(left[i]*1.2)*fade;
    right[i]=Math.tanh(right[i]*1.2)*fade;
  }
  return song;
}

function rotorBank(ctx,out,noise) {
  return [-.52,.52,-.38,.38].map((pan,i)=>{
    const level=ctx.createGain(), stereo=ctx.createStereoPanner();
    level.gain.value=0;
    stereo.pan.value=pan;
    level.connect(stereo).connect(out);
    const motor=ctx.createOscillator(), harmonic=ctx.createOscillator();
    const timbre=ctx.createGain();
    timbre.gain.value=.27;
    motor.type='triangle';
    motor.connect(level);
    harmonic.connect(timbre).connect(level);
    const air=ctx.createBufferSource(),band=ctx.createBiquadFilter();
    band.type='bandpass';
    band.Q.value=1.15;
    air.buffer=noise;
    air.loop=true;
    air.connect(band).connect(level);
    motor.start();harmonic.start();air.start(0,i*.21);
    let last=-1;
    return {
      drive(speed,now) {
        if(Math.abs(speed-last)<.0001)return;
        last=speed;
        const hz=(48+148*speed)*(1+(i-1.5)*.004);
        motor.frequency.setTargetAtTime(hz,now,.023);
        harmonic.frequency.setTargetAtTime(2.002*hz,now,.023);
        band.frequency.setTargetAtTime(750+6*hz,now,.04);
        level.gain.setTargetAtTime(.025*speed,now,.032);
      },
      end(t) {motor.stop(t);harmonic.stop(t);air.stop(t)}
    };
  });
}

export function createSound() {
  let ctx, song, noise, active=false, run=null;
  function stop() {
    if(!run)return;
    const now=ctx.currentTime, end=now+.075;
    run.out.gain.setTargetAtTime(0,now,.011);
    run.music.stop(end);
    run.motors.forEach(m=>m.end(end));
    run=null;
  }
  function enable(on) {
    active=!!on;
    if(!active) {stop();return false}
    if(!ctx) {
      const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;
      if(!Audio) {active=false;return false}
      ctx=new Audio({latencyHint:'interactive'});
      const rnd=randomSequence(19041);
      noise=ctx.createBuffer(1,48000,24000);
      const a=noise.getChannelData(0);
      for(let i=0;i<a.length;i++)a[i]=rnd();
    }
    if (ctx.state!=='running')ctx.resume().catch(()=>{active=false;stop()});
    song??=score(ctx);
    return true;
  }
  function update(v,playing,rate=1) {
    if(!active||!playing||!v||rate<=0){stop();return}
    const now=ctx.currentTime, offset=v.t;
    if(!Number.isFinite(offset)||offset<0||offset>=song.duration){stop();return}
    // Seek, wrap and rate changes replace a voice with a short crossfade.
    if(run&&(run.rate!==rate||Math.abs(offset-run.offset-(now-run.start)*rate)>.125))stop();
    if(!run) {
      const music=ctx.createBufferSource(), out=ctx.createGain();
      out.gain.value=0;
      out.connect(ctx.destination);
      music.buffer=song;
      music.playbackRate.value=rate;
      music.connect(out);
      const motors=rotorBank(ctx,out,noise);
      music.start(now,offset);
      out.gain.setTargetAtTime(.8,now,.014);
      run={music,out,motors,start:now,offset,rate};
    }
    run.motors.forEach((m,i)=>m.drive(v.speed[i],now));
  }
  return {enable,update};
}
