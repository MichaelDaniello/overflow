/* Leviathan game script 001 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= LEVIATHAN — Gulvane Harbor (2D sprite slice) =================
   Original pixel-art-style sprites, tiles and music, drawn/synthesized in
   code. Bright coastal town, dark names underneath. */
var $=function(id){return document.getElementById(id)};
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
var lerp=function(a,b,t){return a+(b-a)*t};
var rand=function(a,b){return a+Math.random()*(b-a)};
var dist=function(ax,ay,bx,by){var dx=ax-bx,dy=ay-by;return Math.sqrt(dx*dx+dy*dy)};
function hash2(x,y){var h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)}

/* ---------- audio: master gain, click-free envelopes, attenuation ---------- */
var AC=null,masterGain=null,musicGain=null,sfxGain=null,muted=false;
var volMusic=.45,volSfx=.85,musicSceneLevel=.9;   /* session settings; music starts well under the effects */
function applyVolumes(){
  if(!AC)return;var t=AC.currentTime;
  if(masterGain)masterGain.gain.setTargetAtTime(muted?0:1,t,.015);
  if(musicGain)musicGain.gain.setTargetAtTime(volMusic*musicSceneLevel,t,.03);
  if(sfxGain)sfxGain.gain.setTargetAtTime(volSfx,t,.015);
}
function setMusicVolume(v){volMusic=clamp(v,0,1);applyVolumes()}
function setSfxVolume(v){volSfx=clamp(v,0,1);applyVolumes()}
function audio(){
  if(!AC){
    try{
      AC=new (window.AudioContext||window.webkitAudioContext)();
      masterGain=AC.createGain();masterGain.gain.value=muted?0:1;masterGain.connect(AC.destination);
      musicGain=AC.createGain();musicGain.gain.value=volMusic*musicSceneLevel;musicGain.connect(masterGain);
      sfxGain=AC.createGain();sfxGain.gain.value=volSfx;sfxGain.connect(masterGain);
    }catch(e){}
  }
  if(AC&&AC.state==="suspended")AC.resume();
  return AC;
}
function setMuted(m){
  muted=m;applyVolumes();   /* master gain silences even sounds already playing */
  var b=document.getElementById("muteToggle");
  if(b)b.textContent=m?"UNMUTE ALL":"MUTE ALL";
  var mb=document.getElementById("muteBtn");
  if(mb)mb.style.opacity=m?.5:1;
}
function atten(x,y,maxD){                              /* world sound falloff, tile units */
  if(typeof P==="undefined"||!P)return 1;
  var d=dist(x,y,P.x,P.y);
  if(d>=maxD)return 0;
  var k=1-d/maxD;return k*k;
}
function tone(f,dur,type,vol,slide,delay,dest){
  if(muted||!audio())return;
  vol=vol||.12;if(vol<=.002)return;
  var t=AC.currentTime+(delay||0);
  var o=AC.createOscillator(),g=AC.createGain();
  o.type=type||"sine";o.frequency.setValueAtTime(f,t);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t+dur);
  var atk=Math.min(.012,dur*.25);
  g.gain.setValueAtTime(0,t);
  g.gain.linearRampToValueAtTime(vol,t+atk);          /* no full-amplitude onset = no pop */
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g).connect(dest||sfxGain||masterGain);
  o.start(t);o.stop(t+dur+.03);
}
function noiseSfx(dur,vol,freq,delay){
  if(muted||!audio())return;
  vol=vol||.15;if(vol<=.002)return;
  var t=AC.currentTime+(delay||0);
  var len=Math.max(1,Math.floor(AC.sampleRate*dur));
  var buf=AC.createBuffer(1,len,AC.sampleRate);
  var d=buf.getChannelData(0),fadeIn=Math.max(1,len*.14);
  for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.min(1,i/fadeIn)*Math.pow(1-i/len,1.3);
  var s=AC.createBufferSource();s.buffer=buf;
  var f=AC.createBiquadFilter();f.type="bandpass";f.frequency.value=freq||900;f.Q.value=.8;
  var g=AC.createGain();g.gain.value=vol;
  s.connect(f).connect(g).connect(sfxGain||masterGain);
  s.start(t);
}
var lastClampSfx=0,lastSpraySfx=0;
var SFX={
  swing:function(){noiseSfx(.14,.10,1600)},
  hit:function(){noiseSfx(.12,.18,420);tone(120,.12,"triangle",.14,60)},
  hurt:function(){tone(210,.18,"sawtooth",.07,120)},
  spray:function(scale){
    scale=scale==null?1:scale;if(scale<=.01)return;
    var now=performance.now();if(now-lastSpraySfx<200)return;lastSpraySfx=now;
    noiseSfx(.5,.10*scale,2400);
  },
  clamp:function(scale){
    scale=scale==null?1:scale;if(scale<=.01)return;
    var now=performance.now();if(now-lastClampSfx<160)return;lastClampSfx=now;
    tone(90,.1,"triangle",.11*scale,55);noiseSfx(.08,.10*scale,700);
  },
  coin:function(){tone(1180,.09,"square",.04);tone(1560,.16,"square",.04,null,.07)},
  pickup:function(){tone(660,.1,"sine",.1);tone(880,.14,"sine",.1,null,.08);tone(1320,.2,"sine",.08,null,.16)},
  blip:function(){tone(520,.05,"square",.03)},
  heal:function(){[523,659,784].forEach(function(f,i){tone(f,.22,"sine",.09,null,i*.09)})},
  cast:function(){tone(880,.3,"sine",.09,1760);noiseSfx(.25,.05,3000)},
  level:function(){[523,659,784,1046,784,1046].forEach(function(f,i){tone(f,.26,"triangle",.13,null,i*.13)})},
  buy:function(){SFX.coin();tone(784,.18,"triangle",.09,null,.12)},
  deny:function(){tone(180,.16,"square",.055,140)},
  die:function(){tone(320,.5,"triangle",.12,70);noiseSfx(.4,.08,500)},
  splash:function(){noiseSfx(.3,.08,1100)}
};

/* ---------- original town theme: 8-bar loop, lookahead scheduler ---------- */
/* "Gulvane Morning" — G major, sunny on top, one borrowed shadow in bar 7. */
var MUSIC={
  bpm:112,step:0,nextTime:0,timer:null,playing:false,
  chords:[ /* root(bass midi), pad/arp tones */
    {root:43,tones:[59,62,67]},  /* G  */
    {root:40,tones:[59,64,67]},  /* Em */
    {root:48,tones:[60,64,67]},  /* C  */
    {root:50,tones:[62,66,69]},  /* D  */
    {root:43,tones:[59,62,67]},  /* G  */
    {root:40,tones:[59,64,67]},  /* Em */
    {root:45,tones:[57,60,64]},  /* Am */
    {root:50,tones:[62,66,69]}   /* D  */
  ],
  melody:[ /* 8 eighth-notes per bar, midi, 0 = rest */
    [79,78,76,74,76,79,81,79],
    [76,74,72,74,76,0,74,71],
    [72,76,79,76,81,79,76,74],
    [74,78,81,78,79,78,74,0],
    [79,81,83,81,79,76,74,76],
    [76,79,76,74,72,74,71,74],
    [72,76,81,79,76,74,72,74],
    [74,71,74,78,79,0,74,0]
  ]
};
function midiHz(m){return 440*Math.pow(2,(m-69)/12)}
function musicNote(midi,t,dur,type,vol){
  var o=AC.createOscillator(),g=AC.createGain();
  o.type=type;o.frequency.value=midiHz(midi);
  g.gain.setValueAtTime(0,t);
  g.gain.linearRampToValueAtTime(vol,t+.015);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g).connect(musicGain);
  o.start(t);o.stop(t+dur+.05);
}
function scheduleMusic(){
  if(!AC)return;
  var spb=60/MUSIC.bpm/2;                              /* eighth note */
  if(MUSIC.nextTime<AC.currentTime-.12)MUSIC.nextTime=AC.currentTime+.06; /* tab was hidden: skip, don't stack */
  while(MUSIC.nextTime<AC.currentTime+.28){
    var bar=Math.floor(MUSIC.step/8)%8,beat=MUSIC.step%8,t=MUSIC.nextTime;
    var ch=MUSIC.chords[bar];
    var mel=MUSIC.melody[bar][beat];
    if(mel){
      musicNote(mel,t,spb*1.7,"triangle",.105);        /* lead */
      musicNote(mel+12,t,spb*1.2,"sine",.022);         /* sparkle octave */
    }
    musicNote(ch.tones[beat%3]+(beat>=6?12:0),t,spb*1.4,"sine",.032); /* harp arp */
    if(beat===0){
      musicNote(ch.root,t,spb*3.6,"triangle",.10);     /* bass root */
      ch.tones.forEach(function(tn){musicNote(tn-12,t,spb*7.6,"sine",.016)}); /* pad */
    }
    if(beat===4)musicNote(ch.root+7,t,spb*3.4,"triangle",.075);        /* bass fifth */
    MUSIC.step++;MUSIC.nextTime+=spb;
  }
}
function startMusic(){
  if(MUSIC.playing||!audio())return;
  MUSIC.playing=true;MUSIC.step=0;MUSIC.nextTime=AC.currentTime+.08;
  scheduleMusic();
  MUSIC.timer=setInterval(scheduleMusic,90);
}
function setMusicLevel(v){                              /* scene level, scaled by the player's music slider */
  musicSceneLevel=v;
  if(AC&&musicGain)musicGain.gain.setTargetAtTime(volMusic*v,AC.currentTime,.6);
}

/* ---------- items, gear, orbs ---------- */
var ITEMS={
  potion:{name:"Potion",icon:"potion",color:"#e0654f",desc:"Restores 26 HP. Tastes of cherries and iron.",use:function(){return healPlayer(26)}},
  tonic:{name:"Tonic",icon:"tonic",color:"#4a9ad8",desc:"Restores 10 MP. Fizzes faintly, even sealed.",use:function(){return restoreMp(10)}},
  herb:{name:"Bitter Herb",icon:"herb",color:"#6ab85a",desc:"Restores 12 HP. Mother Vess grows them by the garden wall.",use:function(){return healPlayer(12)}},
  bread:{name:"Harbor Loaf",icon:"bread",color:"#e0b878",desc:"Restores 9 HP. Fenna's morning bake, still warm.",use:function(){return healPlayer(9)}},
  shell:{name:"Spiral Shell",icon:"shell",color:"#e8d8b8",desc:"A perfect spiral from the south beach. Ondine pays well for these."},
  gear:{name:"Brass Gear",icon:"gear",color:"#e8bc4e",desc:"A toothed steamworks gear, cut for a Gullwing-sized boiler. Tomas fits each one into the refit for ◆20 of work — hand it over at Vane Steamworks, or fit it from MENU → CREW & SHIP, while the Gullwing is moored in Gulvane. Ondine will also buy them, if you'd rather have the gold."}
};
var GEAR={
  traveler:{slot:"weapon",name:"Traveler's Sword",icon:"sword",color:"#d8e4ea",atk:4,sockets:2,desc:"Your starting blade. Two empty sockets hum faintly in the guard."},
  cutlass:{slot:"weapon",name:"Brass Cutlass",icon:"sword",color:"#e8bc4e",atk:8,sockets:2,desc:"Corvath's harbor steel, brass-bound. ATK +8 · 2 Orb sockets."},
  sailcloth:{slot:"armor",name:"Sailcloth Vest",icon:"armor",color:"#e0d4b8",def:2,sockets:1,desc:"Stiff, salt-cured, dependable. DEF +2 · 1 Orb socket."},
  coat:{slot:"armor",name:"Riveted Watch Coat",icon:"armor",color:"#8aa8b8",def:5,sockets:2,desc:"Iron-riveted oilcloth, watch-issue. DEF +5 · 2 Orb sockets."},
  shellCharm:{slot:"charm",name:"Shell Charm",icon:"charm",color:"#e8d8b8",maxHp:10,desc:"Carved from a shell that survived the deep. Max HP +10."},
  goggles:{slot:"charm",name:"Steam Goggles",icon:"charm",color:"#e8bc4e",maxMp:6,def:1,desc:"Vane-made lenses. The fog looks thinner through them. Max MP +6, DEF +1."}
};
var ORBS={
  ember:{name:"Ember Orb",color:"#f07a3a",spell:"Flame Bolt",mp:4,desc:"Slot into weapon or armor to cast Flame Bolt (4 MP): a hissing bolt of fire."},
  tide:{name:"Tide Orb",color:"#3aa8d8",spell:"Tide Jet",mp:4,desc:"Slot into weapon or armor to cast Tide Jet (4 MP): a hammering jet of seawater that knocks foes back."},
  mend:{name:"Mend Orb",color:"#6ac85a",spell:"Mend",mp:5,desc:"Slot into weapon or armor to cast Mend (5 MP): knits wounds with green, salt-smelling light."},
  gale:{name:"Gale Orb",color:"#7ad8a8",spell:"Gale Shear",mp:5,desc:"Slot into weapon or armor to cast Gale Shear (5 MP): a cutting gust that hurls foes backward."},
  frost:{name:"Frost Orb",color:"#a8e2f8",spell:"Frost Shard",mp:5,desc:"Slot into weapon or armor to cast Frost Shard (5 MP): a shard of harbor ice that slows whatever it strikes."},
  umbral:{name:"Umbral Orb",color:"#9a7ae8",spell:"Umbral Nova",mp:8,desc:"A rare Orb, dark as deep water. Slot it to cast Umbral Nova (8 MP): a ring of humming shadow that strikes everything close."}
};
var SHOPS={
  inn:{title:"DROWNED BELL INN",greet:"Mother Hessa wipes a mug that is already clean. “Beds, broth, and no questions about the bell.”",
    entries:[
      {kind:"service",id:"rest",price:15,name:"Rest until morning",icon:"moon",color:"#f2d98a",desc:"Fully restore HP and MP."},
      {kind:"service",id:"meal",price:8,name:"Harbor stew",icon:"meal",color:"#e8b88a",desc:"Restore 16 HP. Something in it is definitely fish."}]},
  item:{title:"SALT & REMEDY — ITEMS",greet:"Ondine lines the bottles by color, then by mood. “Stock up before the beach, love.”",
    entries:[
      {kind:"item",id:"potion",price:20},{kind:"item",id:"tonic",price:30},
      {kind:"item",id:"herb",price:12},{kind:"item",id:"bread",price:8},
      {kind:"sell",id:"shell",price:25},{kind:"sell",id:"gear",price:30}]},
  gear:{title:"ARMS & ARMOR",greet:"Corvath doesn't look up from the whetstone. “Steel, leather, and charms. No humming merchandise.”",
    entries:[
      {kind:"gear",id:"cutlass",price:120},{kind:"gear",id:"coat",price:100},
      {kind:"gear",id:"shellCharm",price:80},{kind:"gear",id:"goggles",price:90}]},
  magic:{title:"THE NINTH TIDE — MAGIC",greet:"Ysolt watches the Orbs on their velvet cushion. They watch back, in their way. “Choose with care.”",
    entries:[
      {kind:"orb",id:"ember",price:70},{kind:"orb",id:"tide",price:110},
      {kind:"orb",id:"mend",price:120},{kind:"item",id:"tonic",price:26}]},
  workshop:{title:"VANE STEAMWORKS",greet:"Tomas shouts over the boiler. “Brass, fittings, and the Gullwing fund — that's the shop!”",
    entries:[
      {kind:"item",id:"gear",price:35},
      {kind:"service",id:"fitGear",price:0,name:"Fit a Brass Gear to the Gullwing",icon:"gear",color:"#e8bc4e",desc:"Tomas works one gear from your satchel into the boiler: ◆20 toward the refit, no gold needed. The Gullwing must be moored in Gulvane — he can't fit parts to a ship that isn't here."},
      {kind:"service",id:"fund",price:25,name:"Gullwing refit fund",icon:"ship",color:"#e8bc4e",desc:"Pay ◆25 toward the refit (◆150 total): storm lanterns, fuel tanks, then the Mk II engine. Fitting happens here, with the Gullwing moored in Gulvane."}]}
};
var ICON_PATHS={
  potion:'<path d="M10 2h4v3.4c2.6.9 4.2 3.1 4.2 6C18.2 15.4 15.6 18 12 18s-6.2-2.6-6.2-6.6c0-2.9 1.6-5.1 4.2-6V2z" fill="COLOR"/><path d="M7.6 12.4h8.8c-.5 2.5-2.2 4-4.4 4s-3.9-1.5-4.4-4z" fill="#fff" opacity=".45"/>',
  tonic:'<path d="M10 2h4v3.4c2.6.9 4.2 3.1 4.2 6C18.2 15.4 15.6 18 12 18s-6.2-2.6-6.2-6.6c0-2.9 1.6-5.1 4.2-6V2z" fill="COLOR"/><path d="M12 6l1.1 3.4L16.5 10l-3.4 1.1L12 14.5l-1.1-3.4L7.5 10l3.4-.6z" fill="#fff" opacity=".8"/>',
  herb:'<path d="M12 21c0-6 1-10 4-14 1.8-2.4 4-4 6-4.4C21.6 8 19 13 14.5 15.6 12.8 16.6 12 18.4 12 21z" fill="COLOR"/><path d="M12 21c-.4-4-2-7.4-5-9.6C5 9.8 3.4 8.6 2 8.2c.6 4.6 3 8.4 6.6 10.2C10.4 19.2 11.6 20 12 21z" fill="COLOR" opacity=".65"/>',
  bread:'<path d="M4 15c-1.4-1-2-2.4-2-4C2 7.6 6.5 5 12 5s10 2.6 10 6c0 1.6-.6 3-2 4v3H4v-3z" fill="COLOR"/><path d="M8 9l2 2M12.5 8.4l2 2M17 9l1.6 1.6" stroke="#7a5a34" stroke-width="1.6" stroke-linecap="round"/>',
  shell:'<path d="M12 3a9 9 0 1 1-9 9c0-4 3-7 7-7 3.4 0 6 2.6 6 6 0 2.8-2.2 5-5 5-2.2 0-4-1.8-4-4 0-1.7 1.3-3 3-3" fill="none" stroke="COLOR" stroke-width="2.4" stroke-linecap="round"/>',
  gear:'<path d="M12 8.5A3.5 3.5 0 1 0 12 15.5 3.5 3.5 0 1 0 12 8.5zm8.9 5.1l2 .8-1.4 3.4-2.1-.6a8 8 0 0 1-2 1.6l.3 2.2h-3.7l-.3-2.2a8 8 0 0 1-2.3-.7l-1.6 1.5-2.6-2.6 1.5-1.6a8 8 0 0 1-.7-2.3L5.8 13l.8-3.6 2.2.4a8 8 0 0 1 1.6-1.8L9.6 5.9l3.3-1.6 1 2a8 8 0 0 1 2.4.2l1.4-1.7 3 2.2-1.3 1.8a8 8 0 0 1 1.2 2.1l2.2.2-.5 3.7-2.1-.4a8 8 0 0 1-.8 1.2z" fill="COLOR" transform="scale(.92) translate(1 0)"/>',
  sword:'<path d="M19.5 2.5l2 2L11 15l-2.6-.6L7.8 11.8 19.5 2.5z" fill="COLOR"/><path d="M6.4 13.2l4.4 4.4-1.8 1.8-4.4-4.4zM4.6 17.6l1.8 1.8-2.2 2.2-1.8-1.8z" fill="#8a6a44"/>',
  armor:'<path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3z" fill="COLOR"/><path d="M12 4.6L6 6.8V11c0 3.8 2.4 7.2 6 8.6V4.6z" fill="#fff" opacity=".22"/>',
  charm:'<circle cx="12" cy="14" r="6.5" fill="COLOR"/><path d="M12 2v5.5M8.5 4.5L12 8l3.5-3.5" stroke="#e8bc4e" stroke-width="2" fill="none"/><circle cx="9.8" cy="11.8" r="1.8" fill="#fff" opacity=".55"/>',
  orb:'<circle cx="12" cy="12" r="8.5" fill="COLOR"/><circle cx="9" cy="8.6" r="2.6" fill="#fff" opacity=".65"/><path d="M5 15.5c4.4 2.4 9.6 2.4 14 0" stroke="#fff" stroke-width="1.4" fill="none" opacity=".4"/>',
  moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" fill="COLOR"/>',
  meal:'<path d="M3 17h18a9 9 0 0 0-18 0z" fill="COLOR"/><path d="M12 8V5.5M9 5.5h6" stroke="COLOR" stroke-width="2" stroke-linecap="round"/>',
  ship:'<path d="M3 15h18l-2.4 4.5H6L3 15z" fill="COLOR"/><path d="M12 3v12M12 3l6 8h-6M12 6L7 11h5" stroke="COLOR" stroke-width="2" fill="none"/>'
};
function iconSVG(kind,color){
  return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(ICON_PATHS[kind]||ICON_PATHS.orb).split("COLOR").join(color||"#e8bc4e")+'</svg>';
}
