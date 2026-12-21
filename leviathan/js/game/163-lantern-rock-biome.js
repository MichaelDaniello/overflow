/* =====================================================================
   WICK — LANTERN ROCK, A FULL BIOME (islands are biomes, not stops)
   Mike's pillar: town + overworld exploration + cave systems + dark
   towers; the ship is travel and progression gating. Lantern Rock is
   the template pass, built biome-first, not reskin-only:
   - the rock grown into a real islet: landing dock, cobble yard,
     keeper's cottage (enterable chart room), tide pools, rocky shore
     paths, fishing, painted lighthouse with a live beam sweep
   - NEW: the Tide Caves beneath the rock — low-shore mouth, chambers,
     black water, Tideclamps and a wraith, treasure, a lore tablet,
     and a rope-ladder shortcut back up to the yard
   - NEW: the tower climb — base, landings with sea windows, a wraith
     on the mid landing, and the lamp room: tend the light, or listen
   - Maren Quill's painted sheet + recruitment, Frost Orb state sprite
     on its frost plinth, storm-lantern gate untouched
   - painted props atlas (286 KB) + chart-room backdrop (375 KB),
     lazy-loaded on approach; ground/wraith/crab/reliquary art shared
     with the Gulvane/Sothmere layers. Saves: new flags ride in
     P.q.scenes, new chests/pickups are appended — old LEV2 codes load
     unchanged, new codes carry the biome. No softlocks: every chamber
     walks back out, death still wakes at the inn, ship never stranded.
   ===================================================================== */
(function(){
"use strict";
var HL={version:"lantern-biome-1",assets:{},loadMs:{},loaded:false};
window.__lanternBiome=HL;
if(window.LEVIATHAN)LEVIATHAN.lanternBiome=HL;
function flag(k){return !!(P.q&&P.q.scenes&&P.q.scenes[k])}
function setFlag(k){if(P.q&&P.q.scenes)P.q.scenes[k]=true}
function dark(){return clamp(-Math.sin(((P.q?P.q.dayT:.32)-.25)*Math.PI*2),0,1)}

/* ---------- lazy assets ---------- */
var imgs={};
function loadImg(key,src){
  if(imgs[key])return imgs[key];
  var im=new Image(),t0=performance.now();
  im.onload=function(){
    var done=function(){HL.assets[key]=true;HL.loadMs[key]=Math.round(performance.now()-t0)};
    if(im.decode)im.decode().then(done,done);else done();
  };
  im.onerror=function(){HL.assets[key]="failed"};
  im.src=src;imgs[key]=im;return im;
}
function ready(im){return im&&im.complete&&im.naturalWidth>0}
function loadLanternArt(){
  if(HL.loaded)return;HL.loaded=true;
  loadImg("props","assets/lantern-props-hd.webp");        /* 286 KB */
  loadImg("chart","assets/lantern-chartroom-hd.webp");    /* 375 KB */
  loadImg("captain","assets/captain-walk-hd.webp");       /* cached */
  loadImg("wren","assets/wren-walk-hd.webp");             /* cached */
  loadImg("ground","assets/undercroft-ground-hd.webp");   /* cached */
  if(window.__hdSothmere&&__hdSothmere.load)__hdSothmere.load();
}
HL.load=loadLanternArt;
function nearLantern(){
  if(P.map==="tidecave"||P.map==="lamp")return true;
  if(P.map!=="world")return false;
  return dist(P.x,P.y,95,67)<55||dist(ship.x,ship.y,95,67)<55;
}
var _landAtL=landAt;
landAt=function(sp){if(sp.id==="lantern")loadLanternArt();_landAtL(sp)};

/* =====================================================================
   GEOGRAPHY — the rock grown into a biome islet
   Landing, dock, ship mooring, lighthouse, Maren and the Frost cache
   keep their coordinates (saves land sane); the islet grows around
   them. Only sea/shallow tiles are claimed, so neighbouring shores
   and sailing channels are untouched.
   ===================================================================== */
(function carveLantern(){
  var x,y;
  for(y=56;y<=78;y++)for(x=83;x<=108;x++){
    var ex=(x+.5-95.5)/9,ey=(y+.5-67)/7.2,ed=ex*ex+ey*ey;
    var t=worldTiles[y][x];
    if(ed<1&&(t===T.SEA||t===T.SHALLOW)){
      worldTiles[y][x]=ed<.78?T.IGRASS:T.ISAND;
      worldSolid[y][x]=false;
    }else if(ed<.78&&t===T.ISAND){
      worldTiles[y][x]=T.IGRASS;   /* grass heart, sand only at the rim */
    }else if(ed>=1&&ed<1.2&&t===T.SEA){
      worldTiles[y][x]=T.SHALLOW;worldSolid[y][x]=true;
    }
  }
  function path(x1,y1,x2,y2,r,v){
    var steps=Math.ceil(dist(x1,y1,x2,y2)*2);
    for(var i=0;i<=steps;i++){
      var px=lerp(x1,x2,i/steps),py=lerp(y1,y2,i/steps);
      for(var j=Math.floor(py-r);j<=py+r;j++)for(var k=Math.floor(px-r);k<=px+r;k++){
        if(!worldTiles[j]||worldTiles[j][k]==null)continue;
        var tt=worldTiles[j][k];
        if(dist(k+.5,j+.5,px,py)<=r+.4&&tt!==T.SEA&&tt!==T.SHALLOW&&tt!==T.DOCK)
          worldTiles[j][k]=v;
      }
    }
  }
  path(91,65,93.5,66.5,1.05,T.PATH);      /* dock → yard */
  path(93.5,66.5,97,65.8,1.05,T.PATH);    /* yard → cottage door */
  path(97,65.8,98.5,67.6,.9,T.PATH);      /* cottage → Frost plinth */
  path(93.5,67.5,94.5,71.4,.95,T.DIRT);   /* yard → low shore / cave */
  path(94.5,71.4,100,71,.85,T.DIRT);      /* south shore path */
  path(98.5,67.6,101.5,70.2,.85,T.DIRT);  /* plinth → east tide pools */
  path(93,64.5,95.5,62.5,.8,T.DIRT);      /* north lookout path */
  /* solids: cottage, lighthouse base, cave mouth, dressing */
  function solid(px,py){if(worldSolid[py]&&worldSolid[py][px]!=null)worldSolid[py][px]=true}
  for(y=61;y<=64;y++)for(x=97;x<=101;x++)solid(x,y);       /* cottage */
  solid(92,65);solid(93,65);solid(92,66);solid(93,66);     /* lighthouse */
  solid(94,72);solid(95,72);                               /* cave mouth */
  solid(90,61);solid(102,68);                              /* pines */
  solid(96,69);                                            /* bench */
  solid(90,68);                                            /* crates */
  solid(100,68);                                           /* stone wall */
  LAMPS.push({x:96,y:64},{x:99,y:70});solid(96,64);solid(99,70);
  /* Maren keeps her post by the bench, clear of the tower door */
  if(typeof marenNPC!=="undefined"&&marenNPC&&!P.marenJoined){
    marenNPC.x=95.6;marenNPC.y=68.7;marenNPC.dir="left";
    if(marenNPC.lines&&marenNPC.lines.length<4)
      marenNPC.lines.push("Mind the low shore south of the yard, captain. The tide caves breathe under this rock — black water, old stone, and a ladder back up if you keep your nerve. And the tower's open to you. Keepers don't lock the light against friends.");
  }
  var board=SIGNS.filter(function(s){return s.name==="Lantern Rock Board"})[0];
  if(board&&board.lines.length<3)
    board.lines.push("Low on the board, in the same hand: 'Cottage door's open. Cave mouth's south, where the pools shine. Tower stairs are steep and the lamp room is worth them.'");
  if(window.LEVIATHAN&&LEVIATHAN.chartDests)
    LEVIATHAN.chartDests.forEach(function(d){
      if(d.id==="lantern"){d.rx=9;d.ry=7.2}
    });
})();

/* ---------- new maps: tide caves + tower ---------- */
MAPS.tidecave=makeCavern(40,28,
  [[17,23,6,4],[12,14,16,8],[3,7,10,8],[27,7,10,8],[15,2,10,7],
   [19,21,2,3],[7,12,2,5],[7,13,7,2],[31,12,2,5],[26,13,7,2],[19,8,2,7]],
  [[12,18,16,1,T.DWATER],[19,18,2,1,T.BRIDGE],[16,3,8,2,T.DWATER],[19,3,2,2,T.BRIDGE]],
  [[14,15],[25,15],[14,20],[25,20],[5,9],[10,9],[29,9],[34,9],[17,6],[22,6]]);
MAPS.lamp=makeCavern(26,24,
  [[8,18,10,5],[4,12,8,6],[8,7,10,5],[14,2,9,6],
   [10,16,2,3],[10,11,2,2],[16,7,2,3]],
  [],
  [[9,19],[16,19],[6,13],[9,8],[15,8],[16,3],[21,3]]);
MAP_TORCHES.tidecave=[[18,24],[21,24],[13,15],[26,15],[13,20],[26,20],[4,8],[11,8],[28,8],[35,8],[16,3],[23,3]];
MAP_TORCHES.lamp=[[9,19],[16,19],[5,13],[10,13],[9,8],[16,8],[15,3],[21,6]];

/* ---------- foes, treasure, pickups (appended: save indices hold) ---------- */
addEnemy("tideclamp","world",100,71,1.1);
addEnemy("tideclamp","tidecave",24,20,1.05);
addEnemy("wraith","world",103,70,1.05);
addEnemy("tideclamp","tidecave",14,17,1.1);
addEnemy("tideclamp","tidecave",30,11,1.15);
addEnemy("wraith","tidecave",20,10,1.15);
addEnemy("wraith","tidecave",7,9,1.1);
addEnemy("wraith","lamp",13,9,1.2);
addChest("tidecave",19,5,{gold:120},"Keeper's tide cache");
addChest("tidecave",6,9,{item:"tonic",amount:2},"Salt-crusted chest");
addChest("tidecave",31,9,{gear:"lanterncharm"},"Salt-sealed coffer");
addChest("lamp",21,5,{item:"tonic",amount:2},"Keeper's oil store");
addPickup("shell","world",101,72,1);
addPickup("herb","world",90,62,2);
addPickup("potion","tidecave",34,13,1);
addPickup("shell","tidecave",17,24,1);
var frostChest=chests.filter(function(c){return c.loot&&c.loot.orb==="frost"})[0];

/* ---------- transitions ---------- */
function enterCottage(){loadLanternArt();COT.openSoon=true;
  fadeSwap(function(){
    COT.open=true;COT.openSoon=false;
    COT.cap.x=210;COT.cap.y=612;COT.cap.dir="up";
    COT.wre.x=150;COT.wre.y=626;COT.wre.dir="right";
    COT.mar.x=272;COT.mar.y=630;COT.mar.dir="left";
    COT.trail=[];COT.click=null;clickTarget=null;
    toast("THE KEEPER'S COTTAGE","Charts, lamplight, and a kettle that never quite stops muttering.");
    setMusicLevel(.55);
  });
}
function exitCottage(){
  fadeSwap(function(){
    COT.open=false;COT.click=null;clickTarget=null;
    P.x=99;P.y=66.1;P.dir="down";placeFollowers();
    setMusicLevel(.66);updateObjective();
  });
}
function enterTideCave(){
  loadLanternArt();
  fadeSwap(function(){
    P.map="tidecave";P.x=20.5;P.y=25.6;P.dir="up";clickTarget=null;
    placeFollowers();
    if(!flag("lanternCave")){
      setFlag("lanternCave");gainXp(10,P.x,P.y);
      toast("THE TIDE CAVES","Black water under Lantern Rock. The light above you is already a rumor.",5600);
    }else toast("The Tide Caves","The rock breathes in, slow and salt.");
    setMusicLevel(.42);updateObjective();
  });
}
function exitTideCave(){
  fadeSwap(function(){
    P.map="world";P.x=94.5;P.y=71.2;P.dir="down";clickTarget=null;
    placeFollowers();toast("Back on the low shore","Tide pools shining, gulls unimpressed.");
    setMusicLevel(.66);updateObjective();
  });
}
function caveShortcut(){
  fadeSwap(function(){
    P.map="world";P.x=95.8;P.y=65.6;P.dir="down";clickTarget=null;
    placeFollowers();
    toast("Up the keeper's ladder","You surface in the cottage yard, blinking like a mole with a chart.");
    setMusicLevel(.66);updateObjective();
  });
}
function enterLamp(){
  loadLanternArt();
  fadeSwap(function(){
    P.map="lamp";P.x=13;P.y=21.6;P.dir="up";clickTarget=null;
    placeFollowers();
    if(!flag("lanternTower")){
      setFlag("lanternTower");gainXp(8,P.x,P.y);
      toast("THE EAST LIGHT","Stone stairs, sea windows, and the lamp turning above it all.",5600);
    }else toast("The East Light","The stairs remember your step.");
    setMusicLevel(.5);updateObjective();
  });
}
function exitLamp(){
  fadeSwap(function(){
    P.map="world";P.x=92.5;P.y=68.3;P.dir="down";clickTarget=null;
    placeFollowers();toast("Back in the yard","The beam sweeps on, steady as a heartbeat.");
    setMusicLevel(.66);updateObjective();
  });
}
HL.enterCottage=enterCottage;HL.exitCottage=exitCottage;
HL.enterTideCave=enterTideCave;HL.exitTideCave=exitTideCave;
HL.enterLamp=enterLamp;HL.exitLamp=exitLamp;

/* ---------- interacts ---------- */
staticInteract.push(
  {map:"world",x:99,y:65.4,r:2.2,label:"Enter the keeper's cottage",verb:"ENTER",fn:enterCottage},
  {map:"world",x:92.5,y:67.7,r:2.0,label:"Climb the lighthouse tower",verb:"CLIMB",fn:enterLamp},
  {map:"world",x:94.5,y:72.6,r:2.4,label:"Slip into the tide caves",verb:"ENTER",fn:enterTideCave},
  {map:"tidecave",x:20.5,y:26.6,r:2.2,label:"Climb back to the low shore",verb:"LEAVE",fn:exitTideCave},
  {map:"tidecave",x:15.6,y:3.6,r:2.2,label:"Take the keeper's ladder up",verb:"CLIMB",fn:caveShortcut},
  {map:"tidecave",x:22.5,y:6.2,r:2.1,label:"Read the tide tablet",verb:"READ",fn:function(){
    if(!flag("lanternTablet")){setFlag("lanternTablet");gainXp(8,P.x,P.y)}
    showDialogue("The Tide Tablet",[
      "'WE KEPT THE LIGHT ABOVE AND LISTENED BELOW. THE ROCK IS HOLLOW THE WAY A BELL IS HOLLOW — IT IS MEANT TO SOUND.'",
      "'IF THE WATER IN THE CAVE STANDS STILL, LEAVE. IF IT HUMS, STAY A WHILE. IT IS ONLY PRACTISING.'",
      "Underneath, newer, in Maren's hand: 'It hums in G down here too. — M.Q.'"]);
  }},
  {map:"lamp",x:13,y:22.6,r:2.2,label:"Step back out to the yard",verb:"LEAVE",fn:exitLamp},
  {map:"lamp",x:5.2,y:13.4,r:2.2,label:"Look out the sea window",verb:"LOOK",fn:function(){windowView("west")}},
  {map:"lamp",x:13,y:8.4,r:2.2,label:"Look out the sea window",verb:"LOOK",fn:function(){windowView("north")}},
  {map:"lamp",x:18.5,y:4.3,r:2.4,label:"Tend the great lamp",verb:"TEND",fn:tendLamp}
);
function windowView(side){
  var first=!flag("lampView");
  if(first){setFlag("lampView");gainXp(8,P.x,P.y)}
  var night=dark()>.35;
  showDialogue("The Sea Window",night?[
    "Dark water to the horizon, and the beam writing one bright sentence across it, over and over. Somewhere out there the Gullwing rides at her mooring, patient as a held breath.",
    "Wren, quietly: \"That's the whole job, isn't it. Keep the light turning so the dark has to explain itself.\""]:[
    "The whole coast in one frame: Gulvane's roofs west, Sothmere's stones southwest, and east — water the charts leave blank on purpose, glittering like it knows something.",
    "From up here the sea looks almost simple. Maren would say that's the tower lying to you, kindly."]);
}
function tendLamp(){
  if(flag("lampTended")){
    showDialogue("The Great Lamp",[
      "The lens turns, the wick burns clean, and the beam goes out over the dark water like a promise kept on schedule.",
      P.marenJoined?"Maren checks the trim out of habit, then catches herself and smiles. \"Crew now. Still a keeper.\"":"The keeper's log lies open: wind, weather, and one line underlined — 'it hums in G.'"]);
    return;
  }
  window.LEVIATHAN.playScene([{who:"The Great Lamp",
    text:"The lamp room hums with turning glass and warm oil. The keeper's tools lie ready, and below the floor the rock itself seems to be listening.",
    choice:[{label:"Trim the wick, keeper-fashion",
      effect:function(){
        setFlag("lampTended");P.inv.tonic+=1;gainXp(12,P.x,P.y);updateHUD();
        return["You trim the wick the way the log describes, and the flame stands up straighter, pleased with itself. The beam sharpens. Somewhere below, a gull approves.",
          "In the oil store you find a tonic the keeper won't miss. (Tonic +1)"];
      }},
     {label:"Just listen, a while",
      effect:function(){
        setFlag("lampTended");gainXp(12,P.x,P.y);
        if(typeof aff6==="function"&&P.marenJoined)aff6("Maren Quill",1);
        return["You stand in the turning light and listen: glass, oil, gulls, and under it all the deep keeping its one low note, patient as tide.",
          P.marenJoined?"Maren listens beside you. \"Eleven years I did this alone,\" she says. \"It sounds different with crew.\"":"Wren leans on the rail. \"Captain. When we sail past this light, it'll be watching our backs. I like that.\""];
      }}]}]);
}
/* fishing the tide pools, beside the dock spot that already exists */
var poolSpot={x:101.5,y:70.8,zone:"island",label:"Fish the Lantern tide pools"};
if(typeof FISH_SPOTS!=="undefined")FISH_SPOTS.push(poolSpot);
staticInteract.push({map:"world",x:poolSpot.x,y:poolSpot.y,r:2.3,
  label:poolSpot.label,verb:"FISH",fn:function(){startFishing(poolSpot)}});

/* =====================================================================
   PAINTED PROPS + DRESSING
   ===================================================================== */
var PROP={lighthouse:[0,0,.14,0,.72,1],cottage:[1,0,.02,.06,.96,.94],
  tidepool:[2,0,.04,.12,.92,.82],dockpost:[3,0,.2,.02,.66,.98],
  bench:[0,1,.03,.18,.94,.8],crates:[1,1,.05,.12,.9,.86],
  pine:[2,1,.02,.08,.96,.92],cavemouth:[3,1,.02,.14,.96,.86],
  plinth:[0,2,.04,.2,.92,.78],tablet:[1,2,.14,.1,.72,.9],
  gull:[2,2,.24,.08,.52,.92],wall:[3,2,.03,.3,.94,.68],
  lampapp:[0,3,.18,.04,.64,.96],bush:[1,3,.05,.14,.9,.84],
  driftwood:[2,3,.03,.22,.94,.76],steps:[3,3,.05,.14,.9,.86]};
function glowSpriteL(kind){
  if(glowSpriteL.cache&&glowSpriteL.cache[kind])return glowSpriteL.cache[kind];
  glowSpriteL.cache=glowSpriteL.cache||{};
  var c=document.createElement("canvas");c.width=c.height=128;
  var g=c.getContext("2d");
  var stops={warm:["rgba(255,222,150,.85)","rgba(255,205,120,.32)","rgba(255,205,120,0)"],
             frost:["rgba(190,240,255,.9)","rgba(120,200,255,.35)","rgba(120,200,255,0)"],
             teal:["rgba(120,240,230,.85)","rgba(70,200,210,.32)","rgba(70,200,210,0)"]}[kind];
  var gr=g.createRadialGradient(64,64,2,64,64,64);
  gr.addColorStop(0,stops[0]);gr.addColorStop(.4,stops[1]);gr.addColorStop(1,stops[2]);
  g.fillStyle=gr;g.fillRect(0,0,128,128);
  glowSpriteL.cache[kind]=c;return c;
}
function glowL(kind,x,y,r,alpha){
  ctx.save();ctx.globalAlpha=alpha;
  ctx.drawImage(glowSpriteL(kind),x-r,y-r,r*2,r*2);ctx.restore();
}
function drawPropL(name,cxTile,baseYTile,hTiles,opts){
  opts=opts||{};
  if(!ready(imgs.props))return false;
  var cell=PROP[name];
  var sx=(cell[0]+cell[2])*320,sy=(cell[1]+cell[3])*320;
  var sw=cell[4]*320,sh=cell[5]*320;
  var h=hTiles*TILE,w=h*sw/sh;
  ctx.save();
  if(opts.alpha!=null)ctx.globalAlpha=opts.alpha;
  ctx.translate(cxTile*TILE,baseYTile*TILE);
  if(opts.rot)ctx.rotate(opts.rot);
  if(opts.flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(imgs.props,sx,sy,sw,sh,-w/2,-h,w,h);
  ctx.restore();
  return true;
}
function behindL(x,y,halfW){
  return P.mode==="foot"&&P.y<y-.15&&P.y>y-3.4&&Math.abs(P.x-x)<halfW;
}
/* lighthouse: painted tower replaces the procedural one */
var _drawLighthouseL=drawLighthouse;
drawLighthouse=function(t){
  if(!ready(imgs.props)){_drawLighthouseL(t);return}
  ell(92.5*TILE,67.45*TILE,52,13,"rgba(16,70,100,.3)");
  var alpha=behindL(92.5,67.3,1.6)?.55:1;
  drawPropL("lighthouse",92.5,67.35,7.6,{alpha:alpha});
  if(alpha<1)return;
  glowL("warm",92.5*TILE,61.15*TILE,54,.55+.25*dark()+.07*Math.sin(t*6));
};
/* dressing, y-sorted with everything else */
var DRESS=[
  ["cottage",99.5,65.25,5.3],["cavemouth",94.5,73.25,3.5],
  ["tidepool",89.6,71.6,2.5],["tidepool",101.5,71.7,2.7],
  ["tidepool",97.8,62.2,2.1],
  ["pine",90.5,62.1,4.6],["pine",102.5,69.1,4.4],
  ["bench",96.5,70.05,1.85],["crates",90.5,69.05,1.9],
  ["wall",100.5,69.05,1.7],["wall",93.5,60.9,1.6],
  ["bush",95.2,63.6,1.6],["bush",103,66.6,1.5],["bush",91.8,70.4,1.45],
  ["driftwood",102.6,72.4,1.9],["gull",88.4,63.9,1.9],["gull",88.4,67.9,1.9],
  ["dockpost",88.2,64.1,2.0],["dockpost",91.8,63.6,2.0],
  ["plinth",98.5,68.4,1.5],["steps",95.8,66.15,1.55]
];
var _extraPropsL=window.__extraProps;
window.__extraProps=function(add,vis,t){
  if(_extraPropsL)_extraPropsL(add,vis,t);
  if(!ready(imgs.props))return;
  DRESS.forEach(function(p){
    if(!vis(p[1],p[2]))return;
    add(p[2],function(){
      shadow(p[1],p[2]+.04,p[3]*.38);
      var alpha=(p[0]==="cottage"&&behindL(p[1],p[2],3.4))?.45:1;
      var sway=p[0]==="pine"?Math.sin(t*1.15+p[1]*1.7)*.009:0;
      drawPropL(p[0],p[1],p[2]+.05,p[3],
        {alpha:alpha,rot:sway,flip:hash2(p[1],p[2])>.5&&p[0]!=="cottage"});
      if(p[0]==="dockpost")
        glowL("warm",(p[1]-.35)*TILE,(p[2]-1.25)*TILE,34,.5+.1*Math.sin(t*7+p[1]*3));
      if(p[0]==="cavemouth")
        glowL("teal",p[1]*TILE,(p[2]-1.15)*TILE,52,.4+.1*Math.sin(t*2.2));
      if(p[0]==="plinth"&&frostChest&&!frostChest.opened){
        glowL("frost",p[1]*TILE,(p[2]-1.55)*TILE,58,.6+.18*Math.sin(t*2.6));
        for(var i=0;i<6;i++){
          var ph=((t*.35+hash2(i,4))%1);
          ctx.globalAlpha=.5*(1-ph);
          circ(p[1]*TILE-20+hash2(i,9)*40,(p[2]-1.2)*TILE-ph*36,2.2,"#dff6ff");
        }
        ctx.globalAlpha=1;
      }
    });
  });
};

/* =====================================================================
   CAVE / TOWER GROUND — painted undercroft atlas, chunk-cached
   ===================================================================== */
var CS=8,CPT=48,chunkCacheL=new Map();
var CELL={floor:[0,0],wall:[1,0],mosaic:[2,0],moss:[0,1],water:[1,1],planks:[2,1]};
function buildChunkL(map,cx,cy){
  var m=MAPS[map];
  var c=document.createElement("canvas");c.width=c.height=CS*CPT;
  var g=c.getContext("2d");g.imageSmoothingEnabled=true;
  for(var ly=0;ly<CS;ly++)for(var lx=0;lx<CS;lx++){
    var tx=cx*CS+lx,ty=cy*CS+ly,dx=lx*CPT,dy=ly*CPT;
    if(tx<0||ty<0||tx>=m.w||ty>=m.h){
      g.fillStyle="#0d1626";g.fillRect(dx,dy,CPT+1,CPT+1);continue;
    }
    var type=m.tiles[ty][tx];
    var cell=type===T.DWALL?CELL.wall:type===T.DWATER?CELL.water:
             type===T.BRIDGE?CELL.planks:
             (map==="lamp"&&hash2(tx,ty)>.72)?CELL.moss:CELL.floor;
    var per=type===T.DWATER?5:type===T.BRIDGE?3:6,src=512/per;
    var bx=Math.floor(tx/per),by=Math.floor(ty/per);
    var fx=((tx%per)+per)%per,fy=((ty%per)+per)%per;
    if(bx%2!==0)fx=per-1-fx;
    if(by%2!==0)fy=per-1-fy;
    g.save();g.translate(dx+CPT/2,dy+CPT/2);
    g.scale(bx%2!==0?-1:1,by%2!==0?-1:1);
    g.drawImage(imgs.ground,cell[0]*512+fx*src+.5,cell[1]*512+fy*src+.5,
      src-1,src-1,-CPT/2-.5,-CPT/2-.5,CPT+1,CPT+1);
    g.restore();
    var h=hash2(tx*5+type,ty*3-type);
    g.fillStyle=h>.5?"rgba(190,240,235,"+((h-.5)*.05)+")"
                    :"rgba(6,18,34,"+((.5-h)*.08)+")";
    g.fillRect(dx,dy,CPT+1,CPT+1);
    if(type===T.DWALL){
      var below=(ty+1<m.h)?m.tiles[ty+1][tx]:T.DWALL;
      if(below!==T.DWALL){
        g.fillStyle="rgba(200,240,235,.22)";g.fillRect(dx,dy,CPT,5);
        var wg=g.createLinearGradient(0,dy+CPT-16,0,dy+CPT);
        wg.addColorStop(0,"rgba(4,12,24,0)");wg.addColorStop(1,"rgba(4,12,24,.5)");
        g.fillStyle=wg;g.fillRect(dx,dy+CPT-16,CPT,16);
      }else{g.fillStyle="rgba(4,12,24,.28)";g.fillRect(dx,dy,CPT+1,CPT+1)}
    }
  }
  for(var bi=0;bi<10;bi++){
    var bx2=hash2(cx*13+bi,cy*7)*CS*CPT,by2=hash2(cx*7,cy*13+bi)*CS*CPT;
    var br=42+hash2(bi,cx+cy)*100;
    var bg=g.createRadialGradient(bx2,by2,2,bx2,by2,br);
    bg.addColorStop(0,bi%2?"rgba(150,240,230,.06)":"rgba(6,20,38,.09)");
    bg.addColorStop(1,"rgba(0,0,0,0)");
    g.fillStyle=bg;g.beginPath();g.arc(bx2,by2,br,0,6.283);g.fill();
  }
  return c;
}
function caveGround(t,tx0,tx1,ty0,ty1){
  var map=P.map,m=MAPS[map];
  ctx.imageSmoothingEnabled=true;
  var cx0=Math.floor(tx0/CS),cx1=Math.floor(tx1/CS);
  var cy0=Math.floor(ty0/CS),cy1=Math.floor(ty1/CS);
  for(var cy=cy0;cy<=cy1;cy++)for(var cx=cx0;cx<=cx1;cx++){
    var key=map+":"+cx+":"+cy,ch=chunkCacheL.get(key);
    if(!ch){ch=buildChunkL(map,cx,cy);chunkCacheL.set(key,ch)}
    ctx.drawImage(ch,cx*CS*TILE,cy*CS*TILE,CS*TILE+.6,CS*TILE+.6);
  }
  /* living cave water */
  for(var ty=ty0;ty<=ty1;ty++)for(var tx=tx0;tx<=tx1;tx++){
    if(tx<0||ty<0||tx>=m.w||ty>=m.h||m.tiles[ty][tx]!==T.DWATER)continue;
    var x=tx*TILE,y=ty*TILE,h=hash2(tx,ty);
    ctx.strokeStyle="rgba(190,250,245,.38)";ctx.lineWidth=1.7;ctx.lineCap="round";
    for(var i=0;i<2;i++){
      var wy=y+7+((h*23+i*15+t*(8+i*4))%20);
      var wx=x+3+hash2(tx+i*9,ty)*7;
      ctx.beginPath();ctx.moveTo(wx,wy);
      ctx.quadraticCurveTo(wx+7,wy-3,wx+14,wy);
      ctx.quadraticCurveTo(wx+20,wy+2.6,wx+26,wy-.6);ctx.stroke();
    }
  }
  if(map==="tidecave"){
    /* spiral medallion in the north chamber, around the tablet */
    var mx=20.5*TILE,my=6.4*TILE,r=2.3*TILE;
    ctx.save();ctx.globalAlpha=.9;
    ctx.beginPath();ctx.arc(mx,my,r,0,6.283);ctx.clip();
    ctx.drawImage(imgs.ground,CELL.mosaic[0]*512,CELL.mosaic[1]*512,512,512,
      mx-r,my-r,r*2,r*2);
    ctx.restore();
    ctx.strokeStyle="rgba(140,240,230,"+(.3+.16*Math.sin(t*2.2))+")";
    ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(mx,my,r,0,6.283);ctx.stroke();
  }
}
var _groundChunksL=window.__groundChunks;
window.__groundChunks=function(t,tx0,tx1,ty0,ty1){
  if((P.map==="tidecave"||P.map==="lamp")&&ready(imgs.ground)){
    caveGround(t,tx0,tx1,ty0,ty1);return;
  }
  if(_groundChunksL)_groundChunksL(t,tx0,tx1,ty0,ty1);
  else for(var ty=ty0;ty<=ty1;ty++)for(var tx=tx0;tx<=tx1;tx++)
    drawTile(P.map,tx,ty,t);
};

/* =====================================================================
   THE KEEPER'S COTTAGE — enterable chart room (inn-pattern scene)
   ===================================================================== */
var COT={open:false,openSoon:false,
  cap:{x:210,y:612,dir:"up",phase:0,moving:false,swing:0},
  wre:{x:150,y:626,dir:"right",phase:0,moving:false},
  mar:{x:272,y:630,dir:"left",phase:0,moving:false},
  trail:[],click:null,cam:{x:0,y:0,zoom:1},
  colliders:[
    [0,0,960,120],[300,90,360,190],[560,120,400,210],
    [40,210,210,190],[180,320,350,160],[780,360,180,150],
    [620,500,180,120],[0,640,120,80],[330,640,630,80],
    [0,0,36,716],[924,0,36,716],[40,430,90,90]
  ],
  occluders:[{x:180,y:400,w:350,h:90,base:490},{x:620,y:540,w:180,h:80,base:620}]
};
HL.cottage=COT;
function cotCollide(x,y,r){
  var best=null,bd=0;
  COT.colliders.forEach(function(b){
    var nx=clamp(x,b[0],b[0]+b[2]),ny=clamp(y,b[1],b[1]+b[3]);
    var dx=x-nx,dy=y-ny,d2=dx*dx+dy*dy;
    if(d2>=r*r)return;
    var px,py,depth;
    if(d2>1e-9){var d=Math.sqrt(d2);depth=r-d;px=dx/d*depth;py=dy/d*depth}
    else{
      var l=x-b[0],rt=b[0]+b[2]-x,tp=y-b[1],bt=b[1]+b[3]-y;
      var m=Math.min(l,rt,tp,bt);depth=m+r;
      px=m===l?-depth:m===rt?depth:0;py=m===tp?-depth:m===bt?depth:0;
    }
    if(depth>bd){bd=depth;best={x:px,y:py}}
  });
  return best;
}
function cotMove(e,dx,dy,r){
  var steps=clamp(Math.ceil(Math.hypot(dx,dy)/5),1,32);
  e.x=clamp(e.x,34,926);e.y=clamp(e.y,44,700);
  for(var i=0;i<steps;i++){
    e.x+=dx/steps;e.y+=dy/steps;
    for(var j=0;j<4;j++){
      var p=cotCollide(e.x,e.y,r);
      if(!p)break;
      e.x+=p.x;e.y+=p.y;
    }
    e.x=clamp(e.x,34,926);e.y=clamp(e.y,44,700);
  }
}
function cotInteract(){
  var c=COT.cap;
  var spots=[
    {x:355,y:400,r:150,label:"Study Maren's great chart",verb:"CHART",fn:function(){
      if(!flag("lanternChart")){setFlag("lanternChart");gainXp(6,P.x,P.y)}
      showDialogue("The Great Chart",[
        "Eleven years of dark water in a careful hand: currents, bells, a ring of seven stones drawn from memory — and Lantern Rock itself, drawn larger than scale, with the tide caves inked in below like roots.",
        P.marenJoined?"In the margin, fresh ink: 'Crew of three. Chart from the deck now.'":"The keeper is out by the tower, if the kettle's warmth is any judge. Maren Quill charts waters nobody else will — go and meet her."]);
    }},
    {x:150,y:360,r:120,label:"Warm your hands at the hearth",verb:"REST",fn:function(){
      if(P.marenJoined){
        var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();SFX.heal();
        showDialogue("The Hearth",[
          "Maren's kettle, Maren's fire, and crew privileges. You rest until the gulls change shifts. HP and MP restored.",
          "\"Keeper's rule,\" Maren says. \"Nobody sails tired from my rock.\""]);
      }else showDialogue("The Hearth",[
        "The fire pops, the kettle mutters, and a keeper's coat hangs by the door, still smelling of salt and lamp oil.",
        "You are a guest here, and the chair by the fire is not yours yet. The keeper herself is out by the tower."]);
    }},
    {x:745,y:300,r:130,label:"Look through the telescope",verb:"LOOK",fn:function(){
      showDialogue("The Telescope",[
        "Gulvane's roofs, Sothmere's stones, and east — blank chart, bright water. The lens is polished the way other people polish silver.",
        "A pencilled note on the sill: 'If it stands up out there, write it down. Then come and tell me.'"]);
    }},
    {x:850,y:470,r:110,label:"The keeper's bed",verb:"REST",fn:function(){
      showDialogue("The Keeper's Bed",[P.marenJoined?
        "\"Mine,\" Maren says, without looking up from the chart. \"Crew bunks are aboard the Gullwing, captain. The hearth chair is yours, though.\"":
        "Neat as a chart fold, with a book face-down on the blanket. Not your bed, captain. Not yet your cottage, either."]);
    }},
    {x:210,y:664,r:95,label:"Step back out to the yard",verb:"LEAVE",fn:exitCottage}
  ];
  var best=null,bd=1e9;
  spots.forEach(function(s){
    var d=Math.hypot(c.x-s.x,c.y-s.y);
    if(d<s.r&&d<bd){bd=d;best=s}
  });
  return best;
}
var _currentInteractL=currentInteract;
currentInteract=function(){
  if(COT.open)return cotInteract();
  return _currentInteractL();
};
function updateCottage(dt){
  if(uiOpen)return;
  var iv=inputVector(),mx=iv.x,my=iv.y;
  if(iv.mag>.12)COT.click=null;
  else if(COT.click){
    var dx=COT.click.x-COT.cap.x,dy=COT.click.y-COT.cap.y,d=Math.hypot(dx,dy);
    if(d<12)COT.click=null;
    else{mx=dx/d;my=dy/d;iv.mag=1}
  }
  var run=(keys["shift"]||iv.mag>.94)?1.42:1;
  var speed=198*run;
  COT.cap.moving=iv.mag>.12;
  if(COT.cap.moving){
    if(Math.abs(mx)>Math.abs(my))COT.cap.dir=mx>0?"right":"left";
    else COT.cap.dir=my>0?"down":"up";
    cotMove(COT.cap,mx*speed*dt,my*speed*dt,17);
    COT.cap.phase+=dt*speed*.052;
    COT.trail.unshift({x:COT.cap.x,y:COT.cap.y});
    if(COT.trail.length>320)COT.trail.pop();
  }
  function follow(e,back){
    var target=null,acc=0;
    for(var i=1;i<COT.trail.length;i++){
      acc+=Math.hypot(COT.trail[i].x-COT.trail[i-1].x,COT.trail[i].y-COT.trail[i-1].y);
      if(acc>back){target=COT.trail[i];break}
    }
    e.moving=false;
    if(!target)return;
    var wdx=target.x-e.x,wdy=target.y-e.y,wd=Math.hypot(wdx,wdy);
    if(wd>7){
      e.moving=true;
      e.dir=Math.abs(wdx)>Math.abs(wdy)?(wdx>0?"right":"left"):(wdy>0?"down":"up");
      var wsp=clamp(wd*3.4,150,310);
      cotMove(e,wdx/wd*wsp*dt,wdy/wd*wsp*dt,15);
      e.phase+=dt*wsp*.052;
    }
  }
  if(P.wrenJoined)follow(COT.wre,86);
  if(P.marenJoined)follow(COT.mar,162);
  if(COT.cap.swing>0)COT.cap.swing-=dt;
}
var _updatePlayerL=updatePlayer;
updatePlayer=function(dt){
  if(COT.open){updateCottage(dt);return}
  _updatePlayerL(dt);
};
["updateNPCs","updateFollower","updateEnemies","updateProjectiles","updatePickups"]
.forEach(function(name){
  var prev=window[name];
  if(typeof prev!=="function")return;
  window[name]=function(dt){if(!COT.open)prev(dt)};
});
var _playerAttackL=playerAttack;
playerAttack=function(){
  if(COT.open){if(COT.cap.swing<=0){COT.cap.swing=.42;SFX.swing()}return}
  _playerAttackL();
};
var _castSpellL=castSpell;
castSpell=function(){
  if(COT.open)return;
  _castSpellL();
};
if(window.LEVIATHAN&&typeof LEVIATHAN.loadSaveCode==="function"){
  var _loadSaveL=LEVIATHAN.loadSaveCode;
  LEVIATHAN.loadSaveCode=function(code){
    COT.open=false;COT.openSoon=false;
    return _loadSaveL(code);
  };
}
cv.addEventListener("pointerdown",function(e){
  if(!COT.open||uiOpen)return;
  e.stopPropagation();e.preventDefault();
  var dpr=cv.dataset.dpr||1;
  COT.click={
    x:COT.cam.x+(e.clientX*dpr)/COT.cam.zoom,
    y:COT.cam.y+(e.clientY*dpr)/COT.cam.zoom
  };
},true);
function sheetSpriteL(im,row,col,x,feetY,hPx,flip){
  var cw=im.naturalWidth/4,ch=im.naturalHeight/4;
  var w=cw*hPx/ch;
  ctx.save();ctx.translate(x,feetY);
  if(flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(im,col*cw,row*ch,cw,ch,-w/2,-hPx,w,hPx);
  ctx.restore();
}
function renderCottage(t){
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.fillStyle="#1c1410";ctx.fillRect(0,0,cv.width,cv.height);
  var zoom=Math.max(cv.height/716,cv.width/960);
  var viewW=cv.width/zoom,viewH=cv.height/zoom;
  var camX=clamp(COT.cap.x-viewW/2,0,Math.max(0,960-viewW));
  var camY=clamp(COT.cap.y-viewH/2,0,Math.max(0,716-viewH));
  COT.cam={x:camX,y:camY,zoom:zoom};
  ctx.setTransform(zoom,0,0,zoom,-camX*zoom,-camY*zoom);
  ctx.imageSmoothingEnabled=true;
  var bg=imgs.chart;
  if(ready(bg))ctx.drawImage(bg,0,0,960,716);
  else{
    ctx.fillStyle="#3a2a1c";ctx.fillRect(0,0,960,716);
    ctx.fillStyle="#fff3d0";ctx.font="italic 30px Georgia,serif";ctx.textAlign="center";
    ctx.fillText("Lighting the lamps…",480,366);
  }
  [[150,320],[455,58],[300,90],[770,560],[800,400]].forEach(function(p,i){
    glowL("warm",p[0],p[1],86,.16+.05*Math.sin(t*7+i*2.3));
  });
  for(var i=0;i<12;i++){
    var ph=((t*.9+i/12)%1);
    ctx.globalAlpha=.75*(1-ph);
    circ(150+Math.sin(i*7+t*5)*15,330-ph*42,5-ph*2.4,i%2?"#f28a3a":"#ffe08a");
    ctx.globalAlpha=1;
  }
  var list=[{y:COT.cap.y,k:"cap"}];
  if(P.wrenJoined)list.push({y:COT.wre.y,k:"wre"});
  if(P.marenJoined)list.push({y:COT.mar.y,k:"mar"});
  COT.occluders.forEach(function(o){list.push({y:o.base,occ:o})});
  list.sort(function(a,b){return a.y-b.y});
  list.forEach(function(item){
    if(item.occ){
      if(ready(bg)){
        var o=item.occ,sx=bg.naturalWidth/960,sy=bg.naturalHeight/716;
        ctx.drawImage(bg,o.x*sx,o.y*sy,o.w*sx,o.h*sy,o.x,o.y,o.w,o.h);
      }
      return;
    }
    var e=item.k==="cap"?COT.cap:item.k==="wre"?COT.wre:COT.mar;
    ell(e.x,e.y+6,item.k==="cap"?46:40,11,"rgba(30,18,10,.42)");
    if(item.k==="mar"){
      ctx.save();ctx.translate(e.x,e.y);ctx.scale(1.9,1.9);ctx.translate(-e.x,-e.y);
      drawPerson(e.x/TILE,e.y/TILE,marenNPC.look,e.dir,e.phase*1.4,e.moving,
        {lantern:true,satchel:true});
      ctx.restore();
      return;
    }
    var im=item.k==="cap"?imgs.captain:imgs.wren;
    if(ready(im)){
      var row=e.dir==="down"?1:e.dir==="up"?2:0;
      var col=e.moving?Math.floor(e.phase)%4:1;
      if(item.k==="cap"&&COT.cap.swing>0){
        row=3;col=clamp(Math.floor((.42-COT.cap.swing)/.42*3.4),0,3);
      }
      sheetSpriteL(im,row,col,e.x,e.y+4,item.k==="cap"?146:136,e.dir==="left");
    }
  });
  var it=(!uiOpen)?cotInteract():null;
  if(it){
    var my=it.y-118+Math.sin(t*4)*5;
    ctx.fillStyle="#ffe08a";ctx.strokeStyle="rgba(90,60,10,.85)";ctx.lineWidth=2.4;
    ctx.beginPath();ctx.moveTo(it.x-13,my);ctx.lineTo(it.x+13,my);
    ctx.lineTo(it.x,my+18);ctx.closePath();ctx.fill();ctx.stroke();
  }
}

/* =====================================================================
   ATMOSPHERE — beam sweep, gulls, smoke, cave/tower dressing
   ===================================================================== */
function overlayL(t){
  var dpr=cv.dataset.dpr||1;
  var hd=window.__hdGulvane||{};
  var camX=cam.x+(hd.lookX||0),camY=cam.y+(hd.lookY||0);
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-camX*SCALE,VH*dpr/2-camY*SCALE);
  if(P.map==="world"&&nearLantern()){
    /* the beam: one bright sentence, written over and over */
    var lx=92.5*TILE,ly=61.15*TILE,a=t*.35;
    var len=17*TILE,spread=.16;
    ctx.save();
    ctx.globalAlpha=.07+.15*dark();
    ctx.fillStyle="#fff3b0";
    ctx.beginPath();ctx.moveTo(lx,ly);
    ctx.lineTo(lx+Math.cos(a-spread)*len,ly+Math.sin(a-spread)*len*.55);
    ctx.lineTo(lx+Math.cos(a+spread)*len,ly+Math.sin(a+spread)*len*.55);
    ctx.closePath();ctx.fill();
    ctx.globalAlpha=.05+.09*dark();
    ctx.beginPath();ctx.moveTo(lx,ly);
    ctx.lineTo(lx+Math.cos(a+Math.PI-spread)*len*.8,ly+Math.sin(a+Math.PI-spread)*len*.44);
    ctx.lineTo(lx+Math.cos(a+Math.PI+spread)*len*.8,ly+Math.sin(a+Math.PI+spread)*len*.44);
    ctx.closePath();ctx.fill();
    ctx.restore();
    /* cottage chimney smoke */
    for(var i=0;i<5;i++){
      var ph=((t*.16+i/5)%1);
      ctx.globalAlpha=.32*(1-ph);
      circ(101.1*TILE+ph*26+Math.sin(t*1.3+i*2)*3,60.6*TILE-ph*54,
        4.5+ph*11,"#f4f6f8");
      ctx.globalAlpha=1;
    }
    /* gulls circling the light */
    ctx.strokeStyle="rgba(255,255,255,.92)";ctx.lineWidth=2.8;ctx.lineCap="round";
    for(i=0;i<3;i++){
      var ga=t*(.16+i*.04)+i*2.2;
      var gx=(95+Math.cos(ga)*(6+i*2.2))*TILE;
      var gy=(66+Math.sin(ga)*(3+i*.8))*TILE-66-i*15;
      var flap=Math.sin(t*7+i*2)*6.5;
      ctx.beginPath();
      ctx.moveTo(gx-12,gy-flap);ctx.quadraticCurveTo(gx-4,gy+2,gx,gy);
      ctx.quadraticCurveTo(gx+4,gy+2,gx+12,gy-flap);ctx.stroke();
      circ(gx,gy+1,2.8,"#ffffff");
    }
    /* mooring rope to the Gullwing */
    if(P.mode==="foot"&&dist(ship.x,ship.y,86.2,65.5)<3){
      var sx=ship.x*TILE+34,sy=ship.y*TILE-6;
      var tx2=88.2*TILE,ty2=63.4*TILE;
      ctx.strokeStyle="rgba(216,188,140,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.moveTo(sx,sy);
      ctx.quadraticCurveTo((sx+tx2)/2,(sy+ty2)/2+24,tx2,ty2);ctx.stroke();
      glowL("warm",sx-24,sy-38,42,.4+.08*Math.sin(t*6));
    }
  }
  if(P.map==="tidecave"&&ready(imgs.props)){
    ell(22.5*TILE,6.9*TILE,30,8,"rgba(0,0,0,.42)");
    drawPropL("tablet",22.5,7.0,2.4,
      {alpha:(behindL(22.5,6.9,1.2)||(P.mode==="foot"&&Math.abs(P.x-22.5)<1.3&&P.y>6.2&&P.y<8.6))?.5:1});
    glowL("teal",22.5*TILE,5.9*TILE,46,.3+.08*Math.sin(t*2.4));
    drawPropL("steps",15.6,4.7,1.9,{flip:true});
    glowL("warm",15.6*TILE,3.4*TILE,40,.35+.07*Math.sin(t*6));
    /* drips + listening motes */
    ctx.fillStyle="rgba(190,250,245,.85)";
    for(var d=0;d<10;d++){
      var dx=4+hash2(d,3)*32,dy=3+hash2(3,d)*22;
      if(dist(P.x,P.y,dx,dy)>15)continue;
      var ph2=((t*.55+hash2(d,9))%1);
      ctx.globalAlpha=.65*(1-ph2);
      ctx.fillRect(dx*TILE,dy*TILE+ph2*46,2,4.4);
    }
    ctx.globalAlpha=1;
  }
  if(P.map==="lamp"&&ready(imgs.props)){
    /* the great lamp, turning */
    glowL("warm",18.5*TILE,3.3*TILE,110,.65+.15*Math.sin(t*5));
    ell(18.5*TILE,4.95*TILE,40,10,"rgba(0,0,0,.42)");
    drawPropL("lampapp",18.5,5.0,2.9,
      {alpha:(behindL(18.5,4.9,1.5)||(P.mode==="foot"&&Math.abs(P.x-18.5)<1.6&&P.y>4.2&&P.y<7.2))?.55:1});
    var ba=t*.9;
    ctx.save();ctx.globalAlpha=.12+.1*dark();ctx.fillStyle="#fff3b0";
    ctx.beginPath();ctx.moveTo(18.5*TILE,3.3*TILE);
    ctx.lineTo(18.5*TILE+Math.cos(ba)*190,3.3*TILE+Math.sin(ba)*70-18);
    ctx.lineTo(18.5*TILE+Math.cos(ba)*190,3.3*TILE+Math.sin(ba)*70+18);
    ctx.closePath();ctx.fill();ctx.restore();
    /* sea windows: bright glass on the landings */
    [[4.2,13.5],[13,7.3]].forEach(function(wp,i){
      glowL(dark()>.35?"frost":"warm",wp[0]*TILE,wp[1]*TILE,58,
        .4+.08*Math.sin(t*2+i*2));
      ctx.strokeStyle="rgba(220,245,255,.75)";ctx.lineWidth=2.4;
      ctx.strokeRect(wp[0]*TILE-17,wp[1]*TILE-34,34,46);
      ctx.beginPath();
      ctx.moveTo(wp[0]*TILE,wp[1]*TILE-34);ctx.lineTo(wp[0]*TILE,wp[1]*TILE+12);
      ctx.moveTo(wp[0]*TILE-17,wp[1]*TILE-11);ctx.lineTo(wp[0]*TILE+17,wp[1]*TILE-11);
      ctx.stroke();
    });
  }
}
var frameNoL=0;
var _renderL=render;
render=function(t){
  frameNoL++;
  if(!HL.loaded&&frameNoL%24===0&&P.started&&nearLantern())loadLanternArt();
  if(COT.open){
    if(P.map!=="world"||dist(P.x,P.y,99,65.4)>8){COT.open=false}
    else{renderCottage(t);return}
  }
  _renderL(t);
  if(P.started&&(HL.loaded||nearLantern()))overlayL(t);
};

/* ---------- objective + location label ---------- */
var _updateObjectiveL=updateObjective;
updateObjective=function(){
  if(P.map==="tidecave"){
    setObjective("The <b>Tide Caves</b> breathe under Lantern Rock — black water, old stone, and a keeper's ladder in the north chamber.");
    return;
  }
  if(P.map==="lamp"){
    setObjective("The <b>East Light</b>: landings, sea windows, and the great lamp turning above. Mind the mid landing.");
    return;
  }
  if(P.map==="world"&&P.visitedLantern&&dist(P.x,P.y,95,67)<14){
    if(!P.marenJoined){
      setObjective("<b>Lantern Rock</b>: Maren Quill keeps the east light — cottage, tide caves below, tower above. Talk to her by the bench.");
      return;
    }
    if(!flag("lanternCave")||!flag("lanternTower")){
      setObjective("<b>Lantern Rock</b> is a whole biome, captain — the tide caves breathe below the low shore, and the lamp room waits up the tower stairs.");
      return;
    }
  }
  _updateObjectiveL();
};
var _updatePromptL=updatePrompt;
updatePrompt=function(){
  _updatePromptL();
  var label=null;
  if(COT.open)label="The Keeper's Cottage";
  else if(P.map==="tidecave")label="The Tide Caves";
  else if(P.map==="lamp")label="The East Light";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,95,67)<13.5)
    label="Lantern Rock";
  else if(P.mode==="sail"&&dist(ship.x,ship.y,95,67)<11)
    label="Lantern Rock Water";
  if(label&&label!==lastLabel){
    lastLabel=label;
    if($("location"))$("location").textContent=label;
  }
};

/* ---------- verification harness ---------- */
function walkPathL(map,points,speed){
  var e={x:points[0][0],y:points[0][1]},maxPen=0,steps=0;
  for(var i=1;i<points.length;i++){
    var guard=0;
    while(dist(e.x,e.y,points[i][0],points[i][1])>.22&&guard++<1600){
      var dx=points[i][0]-e.x,dy=points[i][1]-e.y,d=Math.hypot(dx,dy)||1;
      moveEntity(e,dx/d*speed/60,dy/d*speed/60,.32,map);
      steps++;
      if(circleHitsSolid(map,e.x,e.y,.30))maxPen++;
    }
    if(guard>=1600)return{ok:false,at:[+e.x.toFixed(2),+e.y.toFixed(2)],
      target:points[i],steps:steps};
  }
  return{ok:true,end:[+e.x.toFixed(2),+e.y.toFixed(2)],steps:steps,solidFrames:maxPen};
}
HL.pathTest=function(){
  return{
    dockToCottage:walkPathL("world",[[91.5,65.5],[94,66.3],[97,66],[99,66.1]],3.6),
    dockToTower:walkPathL("world",[[91.5,65.5],[93,67.4],[92.5,68.3]],3.6),
    dockToCave:walkPathL("world",[[91.5,65.5],[94,67.6],[94.5,71.2]],3.6),
    dockToFrost:walkPathL("world",[[91.5,65.5],[95,66.4],[97.6,67.9]],3.6),
    dockToPools:walkPathL("world",[[91.5,65.5],[95,67],[99,69.8],[101.5,70.8]],3.6),
    caveEntranceToSanctum:walkPathL("tidecave",
      [[20.5,25.6],[20.5,21.5],[20.5,18.5],[20.5,15.5],[20.5,11.5],[20.5,7.2]],3.6),
    caveWestBranch:walkPathL("tidecave",
      [[20.5,15.5],[13,14.5],[8.5,14.5],[8.5,10.6]],3.6),
    caveEastBranch:walkPathL("tidecave",
      [[20.5,15.5],[27,14.5],[32.5,14.5],[32.5,10.6]],3.6),
    caveSanctumToLadder:walkPathL("tidecave",[[20.5,7.2],[17,6.2],[15.6,5.2],[15.6,3.9]],3.6),
    caveSanctumToExit:walkPathL("tidecave",
      [[20.5,7.2],[20.5,11.5],[20.5,15.5],[20.5,21.5],[20.5,26.2]],3.6),
    towerBaseToLamp:walkPathL("lamp",
      [[13,21.6],[11,19.5],[11,16.5],[8,14.5],[11,12.5],[11,10.5],
       [13,9.5],[17,8.5],[17,6.4],[18.5,5.9]],3.6),
    towerLampToExit:walkPathL("lamp",
      [[18.5,5.9],[17,6.4],[17,8.5],[13,9.5],[11,10.5],[11,12.5],
       [8,14.5],[11,16.5],[11,19.5],[13,21.6]],3.6)
  };
};
HL.collisionTest=function(){
  function scrape(sx,sy,dx,dy,frames,map){
    var e={x:sx,y:sy},solid=0;
    for(var i=0;i<frames;i++){
      moveEntity(e,dx/60,dy/60,.32,map);
      if(circleHitsSolid(map,e.x,e.y,.30))solid++;
    }
    return{from:[sx,sy],to:[+e.x.toFixed(2),+e.y.toFixed(2)],
      travelled:+dist(sx,sy,e.x,e.y).toFixed(2),solidFrames:solid};
  }
  return{
    lighthouseDiagonal:scrape(91.2,68.6,3.2,-3.2,90,"world"),
    cottageCorner:scrape(95.8,66.4,3.4,-2.6,90,"world"),
    caveMouthScrape:scrape(93.2,71.2,3.4,-1.2,90,"world"),
    plinthScrape:scrape(97.2,68.4,3.2,-2.2,90,"world"),
    cavePillar:scrape(13.1,16.9,3.2,-3.2,90,"tidecave"),
    caveBridge:scrape(17.5,18.5,3.6,.4,90,"tidecave"),
    towerWall:scrape(9.2,20.6,3.2,-3.2,90,"lamp")
  };
};
HL.state=function(){
  return{version:HL.version,loaded:HL.loaded,assets:HL.assets,loadMs:HL.loadMs,
    cottageOpen:COT.open,
    player:{x:+P.x.toFixed(2),y:+P.y.toFixed(2),map:P.map,mode:P.mode,dir:P.dir},
    ship:{x:+ship.x.toFixed(2),y:+ship.y.toFixed(2),tier:P.shipTier},
    maren:{joined:P.marenJoined,x:+marenNPC.x.toFixed(2),y:+marenNPC.y.toFixed(2)},
    frostOrb:{owned:P.orbsOwned.frost||0,cacheOpened:frostChest?!!frostChest.opened:null},
    flags:{cave:flag("lanternCave"),tower:flag("lanternTower"),
      tablet:flag("lanternTablet"),lampTended:flag("lampTended"),
      chart:flag("lanternChart")},
    prompt:(function(){var it=currentInteract();return it?it.label:null})(),
    perf:(window.__hdFinish&&__hdFinish.perf)?__hdFinish.perf():null};
};
})();
