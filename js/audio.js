class AudioSystem{
  constructor(){this.ctx=null;this.master=.45;this.lastStep=0}
  init(){if(!this.ctx)this.ctx=new(window.AudioContext||window.webkitAudioContext)()}
  tone(freq=100,dur=.08,type='sine',gain=.08){if(!this.ctx||!this.master)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,this.ctx.currentTime);g.gain.setValueAtTime(gain*this.master,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+dur);o.connect(g).connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+dur)}
  shot(kind){this.tone(kind==='Flamethrower'?70:kind==='Shotgun'?45:110,.1,'sawtooth',.12)}
  pickup(){this.tone(650,.12,'sine',.08)} hurt(){this.tone(48,.25,'square',.1)}
  ambience(){if(!this.ctx)return;this.tone(32,2.5,'sine',.018)}
  creature(type){const cues={crawler:[190,.06,'square'],drowned:[46,.7,'sawtooth'],stalker:[520,.28,'sine'],host:[88,.35,'square'],brute:[31,.65,'square'],screamer:[960,.8,'sawtooth'],mimic:[260,.16,'square'],hunter:[340,.1,'sawtooth'],deepone:[24,1.1,'sine'],angler:[720,.45,'sine'],parasite:[610,.08,'square'],leviathan:[18,2,'sawtooth']};const c=cues[type];if(c)this.tone(c[0],c[1],c[2],type==='screamer'?.15:.05)}
}
