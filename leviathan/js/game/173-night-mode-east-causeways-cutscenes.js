/* =====================================================================
   WICK — NIGHT MODE CYCLE 2: THE EAST CAUSEWAYS + CUTSCENES
   The washed-out east causeways are mended: Frostmere Reach and the
   Cindermere Coast are full biomes on foot, spread wide, painted HD
   (new frostmere/cindermere atlases, east folk + foe sheets — no
   procedural fallback in either biome), dark towers on both crags,
   road gates in place of currents (the Deep heard for Frostmere, the
   Vault thawed for Cindermere), road races and road travelers where
   the regatta and sea encounters used to be, and a sailing-dialogue
   sweep across the early and mid route.
   Plus the cutscene system: scripted movement paths, facing, emotes,
   pauses, camera pans, letterbox, dialogue synced to staging,
   skippable and replayable — opening in the captain's house (Wren
   wakes him; downstairs, his mother meets his "...friend?"), first
   road departure, Maren at Lantern Rock, the Hollow Crown arrival,
   and road-camp beats. Captain/Wren is a slow burn told in choices
   and regard, never a meter; the rest of the crew's warmth is its
   own. Saves are additive: flags ride P.q.scenes, indices appended.
   Canon held: bright coast, dark underneath, listening not killing.
   ===================================================================== */
(function(){
"use strict";
var L=window.LEVIATHAN||{};
function flag(k){return !!(P.q&&P.q.scenes&&P.q.scenes[k])}
function setFlag(k){if(P.q&&P.q.scenes)P.q.scenes[k]=true}
function aff(name,n){
  if(!P.q)return;
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function npcNamed(name){return npcs.filter(function(n){return n.name===name})[0]}
function hasOrb(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function frostOpen(){
  return P.shipTier>=3&&(P.enteredDeep||hasOrb("umbral")||P.q.finale||P.q.visitedFrost);
}
function emberOpen(){return P.q.vaultDone||flag("emberVisited")}

/* ---------- painted sheets (lazy, held; shadow-only until decoded) ---------- */
var imgs={};
["frost","cinder","folk","foes"].forEach(function(k){
  var im=new Image();
  im.src="assets/"+{frost:"frostmere-props-hd.webp",cinder:"cindermere-props-hd.webp",
    folk:"east-npcs-hd.webp",foes:"east-foes-hd.webp"}[k];
  imgs[k]=im;
});
function ready(im){return im&&im.complete&&im.naturalWidth>0}
var FPROP={post:[0,0],smithy:[1,0],tower:[2,0],arch:[3,0],pine:[0,1],
  spire:[1,1],brazier:[2,1],sled:[3,1],rocks:[0,2],rune:[1,2],sign:[2,2],
  crates:[3,2],crystal:[0,3],cottage:[1,3],icehole:[2,3],reliquary:[3,3]};
var CPROP={kilnforge:[0,0],inn:[1,0],kitchen:[2,0],tower:[3,0],arch:[0,1],
  pine:[1,1],lava:[2,1],brazier:[3,1],peppers:[0,2],sign:[1,2],crates:[2,2],
  rune:[3,2],spring:[0,3],cottage:[1,3],pots:[2,3],reliquary:[3,3]};
function drawCell(im,cell,cx,baseY,hTiles,opts){
  opts=opts||{};
  if(!ready(im))return false;
  var h=hTiles*TILE,w=h*(opts.wide||1);
  ctx.save();
  if(opts.alpha!=null)ctx.globalAlpha=opts.alpha;
  ctx.translate(cx*TILE,baseY*TILE);
  if(opts.rot)ctx.rotate(opts.rot);
  if(opts.flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(im,cell[0]*320,cell[1]*320,320,320,-w/2,-h*(312/320),w,h);
  ctx.restore();
  return true;
}
var glowCache={};
function glow(kind,x,y,r,alpha){
  if(!glowCache[kind]){
    var c=document.createElement("canvas");c.width=c.height=128;
    var g=c.getContext("2d");
    var stops={warm:["rgba(255,222,150,.85)","rgba(255,205,120,0)"],
      forge:["rgba(255,170,90,.9)","rgba(240,110,50,0)"],
      teal:["rgba(120,240,230,.85)","rgba(70,200,210,0)"],
      green:["rgba(170,255,210,.9)","rgba(90,220,160,0)"],
      gold:["rgba(255,230,160,.9)","rgba(242,205,114,0)"]}[kind];
    var gr=g.createRadialGradient(64,64,2,64,64,64);
    gr.addColorStop(0,stops[0]);gr.addColorStop(1,stops[1]);
    g.fillStyle=gr;g.fillRect(0,0,128,128);
    glowCache[kind]=c;
  }
  ctx.save();ctx.globalAlpha=alpha;
  ctx.drawImage(glowCache[kind],x-r,y-r,r*2,r*2);ctx.restore();
}
function plaque(cx,baseY,label,bg){
  var fs=12.5;
  ctx.font="800 "+fs+"px Cinzel,serif";
  while(ctx.measureText(label).width>190&&fs>8){
    fs-=.8;ctx.font="800 "+fs+"px Cinzel,serif";
  }
  var sw=ctx.measureText(label).width+30,sh=26,sx=cx-sw/2,sy=baseY-96;
  ctx.strokeStyle="#3a2c1e";ctx.lineWidth=3.4;ctx.lineCap="round";
  [-1,1].forEach(function(side){
    ctx.beginPath();
    ctx.moveTo(cx+side*(sw/2-14),sy+2);
    ctx.lineTo(cx+side*(sw/2-14),sy-13);ctx.stroke();
    circ(cx+side*(sw/2-14),sy-14,3.2,"#c8983a");
  });
  R(sx+3,sy+5,sw,sh,"rgba(30,20,12,.35)");
  R(sx-3,sy-3,sw+6,sh+6,"#4a3423");
  R(sx,sy,sw,sh,bg||"#5e4630");
  ctx.strokeStyle="#f2cd72";ctx.lineWidth=2;
  ctx.strokeRect(sx+3.5,sy+3.5,sw-7,sh-7);
  ctx.fillStyle="#fff3d0";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText(label,cx,sy+sh/2+1);
}
function behind(x,y,halfW){
  return P.mode==="foot"&&P.y<y-.15&&P.y>y-3.8&&Math.abs(P.x-x)<halfW;
}

/* ---------- geography: the east continent, spread ---------- */
function tileAt(x,y){return worldTiles[y]?worldTiles[y][x]:T.SEA}
function isSeaT(t){return t===T.SEA||t===T.SHALLOW}
var laid={};
function lay(x,y,t,solid){
  if(x<0||y<0||x>=MW||y>=MH)return;
  worldTiles[y][x]=t;worldSolid[y][x]=!!solid;
  laid[x+","+y]={t:t,s:!!solid};
}
/* verse shores keep their water; Galehaven keeps its channel */
function maskedEast(x,y){
  if(y>=109&&x>=104)return true;              /* Galehaven channel */
  if(x>=148)return true;                      /* Hookmere water */
  var shores=window.__SHORES||[];
  for(var i=0;i<shores.length;i++){
    var sh=shores[i];
    if(sh.x<100)continue;
    var dx=(x+.5-sh.x)/(sh.rx+1.6),dy=(y+.5-sh.y)/(sh.ry+1.6);
    if(dx*dx+dy*dy<1)return true;
  }
  return false;
}
var LOBES2=[
  [128,69,19.5,13],     /* Cindermere, spread */
  [126,97,19.5,11.8],   /* Frostmere, spread */
  [110,82,9,20],        /* the causeway country between */
  [104,68,8,6],         /* Lantern east approach */
  [104,93,8,6]          /* Vharune east approach */
];
(function stampEast(){
  var x,y,i;
  for(y=50;y<110;y++)for(x=96;x<150;x++){
    if(!isSeaT(tileAt(x,y))||maskedEast(x,y))continue;
    var dBest=1e9;
    for(i=0;i<LOBES2.length;i++){
      var b=LOBES2[i],dx=(x+.5-b[0])/b[2],dy=(y+.5-b[1])/b[3];
      var d=dx*dx+dy*dy;if(d<dBest)dBest=d;
    }
    if(dBest>=1)continue;
    if(dBest>.8&&hash2(x*1.93,y*1.47)<(dBest-.8)*3.2)continue;
    lay(x,y,T.IGRASS,false);
  }
  /* coast rim */
  var rim=[];
  for(y=50;y<110;y++)for(x=96;x<150;x++){
    if(!laid[x+","+y]||tileAt(x,y)!==T.IGRASS)continue;
    if(isSeaT(tileAt(x+1,y))||isSeaT(tileAt(x-1,y))||
       isSeaT(tileAt(x,y+1))||isSeaT(tileAt(x,y-1)))rim.push([x,y]);
  }
  rim.forEach(function(p){lay(p[0],p[1],T.ISAND,false)});
  for(y=50;y<110;y++)for(x=96;x<150;x++){
    if(tileAt(x,y)!==T.SEA||maskedEast(x,y))continue;
    var near=false;
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
      var nt=tileAt(x+d[0],y+d[1]);
      if(nt!==T.SEA&&nt!==T.SHALLOW)near=true;
    });
    if(near)lay(x,y,T.SHALLOW,true);
  }
  /* frozen lake: walkable ice now, with a fishing hole */
  for(y=99;y<108;y++)for(x=126;x<137;x++){
    var lx=(x+.5-131)/4.6,ly=(y+.5-103)/2.9;
    if(lx*lx+ly*ly<1&&tileAt(x,y)===T.SHALLOW)lay(x,y,T.ISAND,false);
  }
  /* lava pool stays molten and solid; hot spring rim walkable */
  for(y=64;y<73;y++)for(x=133;x<142;x++){
    var px=(x+.5-137)/3.2,py=(y+.5-68)/2.2;
    if(px*px+py*py<1)lay(x,y,T.SHALLOW,true);
  }
})();
function stampRoad2(points,r,tile){
  for(var i=0;i<points.length-1;i++){
    var x1=points[i][0],y1=points[i][1],x2=points[i+1][0],y2=points[i+1][1];
    var steps=Math.ceil(dist(x1,y1,x2,y2)*2);
    for(var s=0;s<=steps;s++){
      var cx=lerp(x1,x2,s/steps),cy=lerp(y1,y2,s/steps);
      for(var yy=Math.floor(cy-r);yy<=cy+r;yy++)
      for(var xx=Math.floor(cx-r);xx<=cx+r;xx++){
        if(dist(xx+.5,yy+.5,cx,cy)>r+.4)continue;
        var t=tileAt(xx,yy);
        if(t===T.DOCK||t===T.PLAZA)continue;
        if(isSeaT(t)&&maskedEast(xx,yy)&&tile!==T.BRIDGE)continue;
        if(worldSolid[yy]&&worldSolid[yy][xx]&&!isSeaT(t))continue;
        lay(xx,yy,tile,false);
      }
    }
  }
}
var ROADS2=[
  {pts:[[100,68],[106,68],[112,68],[117,68]],r:1.8,tile:T.DIRT},   /* Lantern→Kilnwatch */
  {pts:[[100,92],[105,94],[110,96],[115,96]],r:1.8,tile:T.DIRT},   /* Vharune→Rimewatch */
  {pts:[[112,70],[111,78],[111,86],[112,94]],r:1.7,tile:T.DIRT},   /* causeway country N-S */
  {pts:[[123,68],[128,64],[133,62],[138,62]],r:1.5,tile:T.DIRT},   /* Kilnwatch→basalt tower */
  {pts:[[118,73],[116,79],[118,85]],r:1.4,tile:T.DIRT},            /* ash fields loop */
  {pts:[[126,93],[131,90],[136,88],[139,88]],r:1.5,tile:T.DIRT},   /* Rimewatch→rime tower */
  {pts:[[122,99],[128,102],[131,103]],r:1.4,tile:T.DIRT},          /* frozen lake */
  {pts:[[133,95],[137,93],[139,92]],r:1.4,tile:T.DIRT},            /* east hamlet */
  {pts:[[123,75],[120,79],[119,82]],r:1.4,tile:T.DIRT},            /* pepper terraces */
  {pts:[[116,65],[113,61],[114,57]],r:1.4,tile:T.DIRT}             /* kiln-yard north */
];
ROADS2.forEach(function(rd){stampRoad2(rd.pts,rd.r,rd.tile)});
/* causeway bridges where the road crosses open water */
stampRoad2([[103,68],[110,68]],1.8,T.BRIDGE);
stampRoad2([[103,93],[109,95.4]],1.8,T.BRIDGE);

/* ---------- road gates in place of currents ---------- */
function rectTiles(x0,y0,x1,y1){
  var a=[];for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++)a.push([x,y]);return a;
}
var GATES2=[
  {id:"frostgate",x:106.5,y:94,ix:104.5,iy:93.5,tiles:rectTiles(105,91,107,97),
   name:"The Rime Causeway",label:"Examine the rime causeway gate",
   openFn:frostOpen,
   why:"Rime ice stands across the causeway in a white wall, and the gate bell is frozen mid-swing. Maren's chalk on the post: “The ice lets go for a crew that has stood in the Listening Deep and heard it answer. Crown first, captain. Then east.”",
   open:"The rime wall has slumped into meltwater and good stone. Frostmere Reach is a walk away, under a rehearsing sky."},
  {id:"embergate",x:108.5,y:68,ix:106.5,iy:68,tiles:rectTiles(107,65,109,71),
   name:"The Ember Causeway",label:"Examine the ember causeway gate",
   openFn:emberOpen,
   why:"Ash drifts bank the causeway gate to the crossbar, warm as a held coal, and something in the drift breathes in, slowly. Tova's mark is carved under the latch: “The mountain lets go for a crew that thawed the cold first. Vault, captain. Then Cindermere.”",
   open:"The ash has settled into a grey road, warm underfoot. Kilnwatch smoke rises ahead, and Mount Cinder breathes in."},
  {id:"embergateS",x:111.5,y:76,ix:111.5,iy:78.5,tiles:rectTiles(109,74,113,75),
   name:"The Ash Drift",label:"Examine the ash drift",
   openFn:emberOpen,
   why:"The drift across the north road is banked high and breathing warm. Tova's mark again: “Vault first, captain. The mountain keeps its own order.”",
   open:"The drift has settled. The north road walks to Kilnwatch."}
];
function assertGates2(){
  GATES2.forEach(function(g){
    var open=g.openFn();
    g.tiles.forEach(function(t){
      if(worldTiles[t[1]]&&worldTiles[t[1]][t[0]]!=null)
        worldSolid[t[1]][t[0]]=!open;
    });
  });
}
GATES2.forEach(function(g){
  staticInteract.push({map:"world",x:g.ix,y:g.iy,r:3.6,label:g.label,verb:"EXAMINE",
    fn:function(){
      showDialogue(g.name,[g.openFn()?g.open:g.why]);
      if(!g.openFn())SFX.deny();
    }});
});
assertGates2();

/* ---------- dressing: painted props, spread out ---------- */
var myProps2=[];
function addProp2(arr,obj){
  arr.push(obj);myProps2.push(obj);
  if(worldSolid[obj.y]&&worldSolid[obj.y][obj.x]!=null)worldSolid[obj.y][obj.x]=true;
}
function nearRoad2(x,y){
  for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++){
    var t=tileAt(x+dx,y+dy);
    if(t===T.DIRT||t===T.PATH||t===T.BRIDGE||t===T.DOCK)return true;
  }
  return false;
}
(function dressEast(){
  var x,y,h;
  for(y=52;y<109;y++)for(x=98;x<148;x++){
    if(!laid[x+","+y])continue;
    var t=tileAt(x,y);
    if(t!==T.IGRASS||nearRoad2(x,y))continue;
    if(worldSolid[y][x])continue;
    h=hash2(x*3.7,y*2.9);
    var frost=y>=84,cinder=y<80;
    if(dist(x,y,122,94)<10||dist(x,y,123,68)<10)continue;
    if(h<.038)addProp2(TREES,{x:x,y:y,pine:true,s:.9+hash2(x,y*3)*.35,
      frost:frost||undefined,ember:cinder||undefined,east2:true});
    else if(h>.972)addProp2(ROCKS,{x:x,y:y,s:1+hash2(y*7,x)*.5,
      frost:frost||undefined,ember:cinder||undefined,east2:true});
  }
  /* road lamps along both causeways */
  [[103,66],[109,66],[114,66],[103,91],[108,92],[113,94],[110,80],[110,88],
   [120,66],[124,91],[130,89],[135,86],[128,63],[134,60],[117,76],[121,101]
  ].forEach(function(p){
    var spots=[p,[p[0]-2,p[1]],[p[0]+2,p[1]],[p[0],p[1]-2],[p[0],p[1]+2]];
    for(var i=0;i<spots.length;i++){
      var t=tileAt(spots[i][0],spots[i][1]);
      if(isSeaT(t)||t===T.DIRT||t===T.BRIDGE||t===T.DOCK)continue;
      if(worldSolid[spots[i][1]]&&worldSolid[spots[i][1]][spots[i][0]])continue;
      addProp2(LAMPS,{x:spots[i][0],y:spots[i][1],east2:true});return;
    }
  });
})();
var SIGNS2=[
  {x:104,y:65,name:"Ember Causeway Signpost",lines:["EMBER CAUSEWAY — MENDED","Kilnwatch and Mount Cinder east; the Emberdeep below the mountain. Ash, ember, flame, heart — the mountain breathes in, and so should you.","Tova's mark: 'Vault first. The mountain keeps its own order.'"]},
  {x:102,y:90,name:"Rime Causeway Signpost",lines:["RIME CAUSEWAY — MENDED","Rimewatch and the Thawing Vault east; Tova Renn keeps the kettle on regardless. Ice, tide, bell, aurora — the order the sky taught the shore.","Maren's margin: 'Blank on the chart meant not yet, captain. Not never.'"]},
  {x:110,y:82,name:"Causeway Country Signpost",lines:["THE CAUSEWAY COUNTRY","North: Kilnwatch, when the ash lets go. South: Rimewatch, when the rime lets go. West: home. The kettle at the midpoint is kept by whoever passed last.","Someone has carved a small bell, and under it, a smaller flame."]},
  {x:137,y:90,name:"Rimewatch East Signpost",lines:["RIMEWATCH EAST","Cottages, the frozen lake, and the old rime tower on the crag. The tower bell rings during aurora weather. Nobody rings it."]},
  {x:136,y:64,name:"Basalt Tower Signpost",lines:["THE BASALT TOWER","Kilnwatch's dark tower. The bell rings during ashfall. Nobody rings it. Sella says that's the mountain clearing its throat."]}
];
SIGNS2.forEach(function(s){
  var spots=[[s.x,s.y],[s.x-2,s.y],[s.x+2,s.y],[s.x,s.y-2],[s.x,s.y+2],[s.x-3,s.y],[s.x+3,s.y]];
  for(var i=0;i<spots.length;i++){
    var t=tileAt(spots[i][0],spots[i][1]);
    if(isSeaT(t)||t===T.DIRT||t===T.BRIDGE||t===T.DOCK)continue;
    if(worldSolid[spots[i][1]]&&worldSolid[spots[i][1]][spots[i][0]])continue;
    s.x=spots[i][0];s.y=spots[i][1];s.east2=true;
    SIGNS.push(s);myProps2.push(s);
    if(worldSolid[s.y])worldSolid[s.y][s.x]=true;
    return;
  }
});
/* old washed-out signs learn the mended roads */
SIGNS.forEach(function(s){
  if(s.name==="East Causeway Signpost")s.lines=[
    "EAST CAUSEWAY — MENDED","Cindermere Coast east over the ember causeway, when the ash lets go. Frostmere Reach southeast over the rime causeway, when the ice does.","Maren's margin: 'Blank on the chart meant not yet, captain. Not never.'"];
  if(s.name==="Frostmere Road Signpost")s.lines=[
    "EAST ROAD — MENDED","Frostmere Reach, east under a rehearsing sky. Rimewatch keeps the kettle on regardless."];
  if(s.name==="Frostmere Board")s.lines=[
    "FROSTMERE REACH — RIMEWATCH","Trading post and smithy east, the Thawing Vault below the north stones, braziers on the causeway road, cottages and the frozen lake east, the rime tower on the crag.","— H. Skerry. Visitors with all ten fingers get the good prices."];
  if(s.name==="Cindermere Board")s.lines=[
    "CINDERMERE COAST — KILNWATCH","Kilnforge north, Ashen Rest south, Juna's kitchen east, pepper terraces and the hot spring below, the Emberdeep under Mount Cinder, the basalt tower east. Mind the vents: ash, ember, flame, heart.","— S. Brand. Visitors who can stand the heat get the good prices."];
});

/* rest stops, tower climbs, spring, ice fishing */
function restStop2(x,y,name,line){
  staticInteract.push({map:"world",x:x,y:y,r:2.6,label:"Rest at "+name,verb:"REST",
    fn:function(){campScene(name,line)}});
}
restStop2(111.5,82.5,"the causeway kettle",
  "A roadside kettle at the midpoint of the causeway country, kept by whoever passed last. North the ash, south the rime, and the kettle exactly between, unimpressed by both.");
restStop2(139.5,93.5,"the Rimewatch east hearth",
  "A stone hearth by the east cottages, banked warm against the aurora weather. Someone has left rimeberries in the snow to keep.");
restStop2(118.5,80.5,"the ash-fields rest",
  "Driftwood benches in the ash fields, a rain barrel, and Mount Cinder breathing in somewhere above the smoke.");
staticInteract.push({map:"world",x:119.5,y:75.5,r:2.8,label:"Soak in the hot spring",verb:"REST",
  fn:function(){
    var st=stats();healPlayer(st.maxHp);restoreMp(st.maxMp);
    showDialogue("The hot spring",["Steam, pepper-garden air, and water the mountain keeps at exactly the temperature of forgiveness. The crew soaks until the road feels theoretical. (HP/MP restored)"]);
    SFX.heal();updateHUD();
  }});
staticInteract.push({map:"world",x:131.5,y:104.5,r:2.6,label:"Fish through the ice",verb:"FISH",
  fn:function(){if(L.startFishing)L.startFishing({x:131.5,y:103,zone:"frostmere",label:"Fish through the ice"})}});
function towerClimb(id,name,lines,gold){
  staticInteract.push({map:"world",
    x:id==="rime"?140.5:141.5,y:id==="rime"?89.5:63.5,r:3,
    label:"Climb "+name,verb:"CLIMB",
    fn:function(){
      if(flag("tower_"+id)){
        showDialogue(name,[lines[2]]);return;
      }
      setFlag("tower_"+id);
      gainXp(24,P.x,P.y);gainGold(gold,P.x,P.y);
      if(L.playScene)L.playScene([
        {who:name,text:lines[0]},
        {who:"Wren Halloway",text:lines[1]},
        {who:name,text:"In the bell chamber, under a drift of "+(id==="rime"?"snow":"ash")+", an offering bowl: ◆"+gold+" in old coin, left for whoever climbs and listens instead of ringing. (+24 XP)"}
      ]);
    }});
}
towerClimb("rime","The Rime Tower",[
  "The stair winds up through cold stone and older cold. At the top, the bell hangs green with age, and the whole Reach lies below: Rimewatch smoke, the frozen lake holding the sky, the causeway running west like a sentence home.",
  "Aurora weather tonight, by the look of that sky. If the bell rings itself, captain, I'm not arguing with it. I'm just going to stand here and be politely haunted.",
  "The rime tower keeps its view and its bell. The aurora rehearses overhead, and the stair remembers your boots."],
  140);
towerClimb("basalt","The Basalt Tower",[
  "The stair winds up through warm stone. At the top, the bell hangs black with ash, and the whole coast lies below: Kilnwatch smoke, pepper terraces, the lava pool breathing orange, the causeway running west like a sentence home.",
  "Ashfall coming, by the smell of it. If the bell rings itself, captain, Sella will call it the mountain clearing its throat, and for once I'll agree with her in public.",
  "The basalt tower keeps its view and its bell. Ash drifts past the arch, warm as breath."],
  160);

/* road foes + treasure in the spread (appended indices) */
function cloneFoe2(kind,x,y,scale,hp){
  var tpl=null;
  for(var i=0;i<enemies.length;i++){
    var e=enemies[i];
    if(e.kind===kind&&e.map==="world"&&e.homeX>-100){tpl=e;break}
  }
  if(!tpl)return;
  var c=Object.assign({},tpl);
  c.x=c.homeX=x+.5;c.y=c.homeY=y+.5;
  if(scale)c.scale=scale;
  if(hp)c.maxHp=hp;
  c.hp=c.maxHp;c.dead=0;c.state="idle";c.telegraph=0;c.lunge=0;c.flash=0;c.slowT=0;
  enemies.push(c);
}
[["frostclamp",108,88,1.1],["rimewraith",114,90,1.1],["frostclamp",138,99,1.15],
 ["icebrute",142,95,1.3],["rimewraith",135,86,1.15],["frostclamp",119,105,1.1],
 ["cinderclamp",108,72,1.1],["ashwing",114,74,1.1],["cinderclamp",117,83,1.1],
 ["magmabrute",142,68,1.3],["ashwing",136,58,1.15],["cinderclamp",121,57,1.05]
].forEach(function(f){cloneFoe2(f[0],f[1],f[2],f[3])});
addChest("world",140,86,{item:"elixir",amount:1},"Rime tower cache");
addChest("world",143,60,{gold:190},"Basalt tower cache");
addChest("world",111,80,{gold:90},"Causeway kettle cache");
addPickup("rimeberry","world",138,94,2);
addPickup("emberpepper","world",120,80,2);
addPickup("potion","world",112,84,1);

/* ---------- HD drawing: buildings, trees, rocks, signs, crates ---------- */
var BUILDING_CELL2={
  "RIMEWATCH TRADING POST":["frost","post","RIMEWATCH TRADING POST","#2e4a72",8.2],
  "SKERRY SMITHY":["frost","smithy","SKERRY SMITHY","#5e3a26",7.6],
  "SELLA'S KILNFORGE":["cinder","kilnforge","SELLA'S KILNFORGE","#6e3426",8.2],
  "THE ASHEN REST":["cinder","inn","THE ASHEN REST","#7a4426",7.8],
  "JUNA'S KITCHEN":["cinder","kitchen","JUNA'S KITCHEN","#2e5a2c",7.2]
};
var _drawBuilding2=drawBuilding;
drawBuilding=function(b,t){
  var def=BUILDING_CELL2[b.sign];
  if(!def){_drawBuilding2(b,t);return}
  var cx=b.x+b.w/2,baseY=b.y+b.h+.95;
  ell(cx*TILE,(baseY-.1)*TILE,(b.w+2.6)*TILE*.46,15,"rgba(24,44,64,.30)");
  var alpha=behind(cx,baseY,4.6)?.45:1;
  var atlas=def[0]==="frost"?imgs.frost:imgs.cinder;
  var cell=(def[0]==="frost"?FPROP:CPROP)[def[1]];
  if(!drawCell(atlas,cell,cx,baseY,def[4],{alpha:alpha}))return;
  if(alpha<1)return;
  glow(def[0]==="frost"?"warm":"forge",(cx+1.6)*TILE,(baseY-2.4)*TILE,64,
    .42+.12*Math.sin(t*8+cx));
  plaque(cx*TILE,baseY*TILE,def[2],def[3]);
};
var _drawTree2=drawTree;
drawTree=function(tr,t){
  if(tr.x<98){_drawTree2(tr,t);return}
  shadow(tr.x+.5,tr.y+1.02,.78*tr.s);
  var frost=tr.y>=84;
  var cell=(frost?FPROP:CPROP).pine;
  drawCell(frost?imgs.frost:imgs.cinder,cell,tr.x+.5,tr.y+1.06,3.15*tr.s,
    {rot:Math.sin(t*1.1+tr.x*1.7)*.008,flip:hash2(tr.x,tr.y)>.5});
};
var _drawLamp2=drawLamp;
drawLamp=function(l,t){
  if(l.x<98){_drawLamp2(l,t);return}
  var x=(l.x+.5)*TILE,y=(l.y+1)*TILE;
  glow("warm",x,y-72,56,.6+.08*Math.sin(t*7+l.x*3+l.y));
  ell(x,y+2,13,5,"rgba(24,44,64,.30)");
  /* painted signpost post + lantern head: no procedural lamp in the east */
  drawCell(l.y>=84?imgs.frost:imgs.cinder,(l.y>=84?FPROP:CPROP).sign,
    l.x+.5,l.y+1.04,2.25,{flip:hash2(l.x,l.y)>.5});
  circ(x,y-74,5,"#ffe9a8");
};
var _drawSign2=drawSign;
drawSign=function(s){
  if(s.x<98){_drawSign2(s);return}
  shadow(s.x+.5,s.y+1.02,.42);
  drawCell(s.y>=84?imgs.frost:imgs.cinder,(s.y>=84?FPROP:CPROP).sign,
    s.x+.5,s.y+1.05,2.0,{flip:hash2(s.x,s.y)>.5});
};
/* rocks + crates in the east: painted, via the extra-props hook chain */
var _crateProp2=window.__crateProp,_rockProp2=window.__rockProp;
window.__crateProp=function(c){
  if(c.x>=98){
    shadow(c.x+.5,c.y+1.02,.5);
    drawCell(c.y>=84?imgs.frost:imgs.cinder,(c.y>=84?FPROP:CPROP).crates,
      c.x+.5,c.y+1.06,1.9,{flip:hash2(c.x,c.y)>.5});
    return true;
  }
  return _crateProp2?_crateProp2(c):false;
};
window.__rockProp=function(r){
  if(r.x>=98){
    shadow(r.x+.5,r.y+1.02,.62*r.s);
    var frost=r.y>=84;
    drawCell(frost?imgs.frost:imgs.cinder,
      frost?(hash2(r.x,r.y)>.5?FPROP.spire:FPROP.rocks):CPROP.lava,
      r.x+.5,r.y+1.06,2.3*r.s,{flip:hash2(r.x,r.y)>.5});
    return true;
  }
  return _rockProp2?_rockProp2(r):false;
};
/* spread: thin the inherited east forest so towns can breathe */
TREES.forEach(function(tr){
  if(tr.x<98||tr.east2)return;
  var inTown=dist(tr.x,tr.y,122,94)<9.5||dist(tr.x,tr.y,123,68)<9.5;
  if(inTown||hash2(tr.x*1.31,tr.y*2.73)<.42){
    if(worldSolid[tr.y])worldSolid[tr.y][tr.x]=false;
    tr.x-=1000;tr.y-=1000;
  }
});
/* palms do not belong in the ash/snow east */
PALMS.forEach(function(p){if(p.x>=98){p.x-=1000;p.y-=1000}});
/* frost/ember flags fed procedural overlays; painted now */
TREES.forEach(function(tr){if(tr.x>=98){delete tr.frost;delete tr.ember}});
ROCKS.forEach(function(r){if(r.x>=98){delete r.frost;delete r.ember}});

/* dressing list: towers, arches, braziers, hamlets, gardens */
var DRESS2=[
  /* frostmere */
  ["frost","tower",140.5,90.2,8.6],
  ["frost","cottage",138.5,94.2,5.6],["frost","cottage",142.5,97.2,5.2],
  ["frost","sled",114.5,98.2,2.4],["frost","crystal",134.5,86.2,2.6],
  ["frost","crystal",118.5,104.2,2.2],["frost","rune",124.5,88.2,2.6],
  ["frost","rune",128.5,88.2,2.6],["frost","icehole",131.5,104.6,2.6],
  ["frost","reliquary",135.5,101.2,2.0],["frost","spire",116.5,90.2,3.2],
  ["frost","spire",144.5,92.2,3.6],
  /* cindermere */
  ["cinder","tower",141.5,64.2,8.6],
  ["cinder","cottage",114.5,62.2,5.4],["cinder","cottage",143.5,74.2,5.2],
  ["cinder","pots",118.5,65.2,2.4],["cinder","peppers",120.5,78.2,2.8],
  ["cinder","peppers",122.5,80.2,2.8],["cinder","peppers",118.5,82.2,2.6],
  ["cinder","spring",119.5,76.4,3.4],["cinder","lava",137.5,69.6,4.2],
  ["cinder","rune",130.5,64.2,2.6],["cinder","rune",134.5,64.2,2.6],
  ["cinder","reliquary",136.5,76.2,2.0]
];
var BRAZIERS2=[{x:116.5,y:93.5,lit:function(){return P.q.braziers.indexOf("dock")>=0}},
  {x:124.5,y:89.5,lit:function(){return P.q.braziers.indexOf("north")>=0}},
  {x:124.5,y:102.5,lit:function(){return P.q.braziers.indexOf("south")>=0}}];
var _extraProps2=window.__extraProps;
window.__extraProps=function(add,vis,t){
  if(_extraProps2)_extraProps2(add,vis,t);
  if(P.map!=="world")return;
  DRESS2.forEach(function(p){
    if(!vis(p[2],p[3]))return;
    add(p[3],function(){
      shadow(p[2],p[3]+.04,p[4]*.36);
      var frost=p[0]==="frost";
      var alpha=(p[1]==="tower"&&behind(p[2],p[3],3.6))?.45:1;
      drawCell(frost?imgs.frost:imgs.cinder,(frost?FPROP:CPROP)[p[1]],
        p[2],p[3]+.05,p[4],{alpha:alpha,flip:hash2(p[2],p[3])>.5&&p[1]!=="tower"});
      if(p[1]==="tower"&&alpha===1)
        glow(frost?"green":"forge",p[2]*TILE,(p[3]-5.4)*TILE,58,
          .5+.2*Math.sin(t*2.2+p[2]));
      if(p[1]==="arch")
        glow("teal",p[2]*TILE,(p[3]-2.2)*TILE,66,.5+.14*Math.sin(t*2.2));
      if(p[1]==="crystal")
        glow("green",p[2]*TILE,(p[3]-1.4)*TILE,54,.55+.16*Math.sin(t*2.6+p[2]));
      if(p[1]==="lava")
        glow("forge",p[2]*TILE,(p[3]-1.6)*TILE,84,.6+.16*Math.sin(t*3.1));
      if(p[1]==="spring")
        glow("teal",p[2]*TILE,(p[3]-1)*TILE,58,.4+.1*Math.sin(t*2.4));
    });
  });
  BRAZIERS2.forEach(function(b){
    if(!vis(b.x,b.y))return;
    add(b.y+.3,function(){
      shadow(b.x,b.y+.34,.5);
      drawCell(imgs.frost,FPROP.brazier,b.x,b.y+.36,2.3,{});
      if(b.lit())glow("forge",b.x*TILE,(b.y-.9)*TILE,72,.65+.14*Math.sin(t*9+b.x));
    });
  });
  /* gate posts, painted */
  GATES2.forEach(function(g){
    if(!vis(g.x,g.y))return;
    add(g.y+1.2,function(){
      var open=g.openFn();
      var frost=g.id==="frostgate";
      shadow(g.x,g.y+1.24,1.4);
      drawCell(frost?imgs.frost:imgs.cinder,(frost?FPROP:CPROP).sign,
        g.x-1.8,g.y+1.3,3.0,{});
      drawCell(frost?imgs.frost:imgs.cinder,(frost?FPROP:CPROP).sign,
        g.x+1.8,g.y+1.3,3.0,{flip:true});
      if(!open){
        /* the wall itself: rime spires / lava rock, painted */
        drawCell(frost?imgs.frost:imgs.cinder,frost?FPROP.spire:CPROP.lava,
          g.x,g.y+1.3,3.4,{alpha:.96});
        glow(frost?"teal":"forge",g.x*TILE,(g.y-.6)*TILE,60,.45+.12*Math.sin(t*2.4));
      }else{
        glow("warm",g.x*TILE,(g.y-.4)*TILE,54,.5+.1*Math.sin(t*7));
      }
    });
  });
  /* road-race checkpoint ring + traveler */
  if(race2&&vis(race2.cx,race2.cy))add(race2.cy,function(){
    var x=race2.cx*TILE,y=race2.cy*TILE;
    glow("gold",x,y-20,64,.7+.2*Math.sin(t*5));
    ctx.strokeStyle="rgba(255,224,138,.95)";ctx.lineWidth=3.4;
    ctx.beginPath();ctx.ellipse(x,y,30,13,0,0,6.283);ctx.stroke();
    ctx.font="800 15px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    ctx.strokeText(race2.label,x,y-52);
    ctx.fillStyle="#fff3d0";ctx.fillText(race2.label,x,y-52);
  });
  if(traveler&&vis(traveler.x,traveler.y))add(traveler.y,function(){
    drawPerson(traveler.x,traveler.y,traveler.look,traveler.dir,
      traveler.walkPh,traveler.moving,{lantern:true,satchel:true});
    ctx.font="800 13px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=4;
    var tx=traveler.x*TILE,ty=(traveler.y-2.1)*TILE;
    ctx.strokeText(traveler.name,tx,ty);
    ctx.fillStyle="#fff3d0";ctx.fillText(traveler.name,tx,ty);
  });
};

/* snow / ash ground tints, baked per chunk over the painted ground */
var tintCache2={};
function tintChunk(cx,cy){
  var key=cx+":"+cy;
  if(tintCache2[key])return tintCache2[key];
  var c=document.createElement("canvas");c.width=c.height=8*48;
  var g=c.getContext("2d"),any=false;
  for(var ly=0;ly<8;ly++)for(var lx=0;lx<8;lx++){
    var tx=cx*8+lx,ty=cy*8+ly;
    if(tx<98||tx>=150||ty<50||ty>=110)continue;
    var t=tileAt(tx,ty);
    if(isSeaT(t)||t===T.DOCK||t===T.PLAZA||t===T.PATH)continue;
    var frost=ty>=84,cinder=ty<80;
    if(!frost&&!cinder)continue;
    var col=null;
    if(frost)col=t===T.DIRT||t===T.BRIDGE?"rgba(214,232,246,.88)":
      t===T.ISAND?"rgba(226,242,252,.92)":"rgba(238,248,255,.94)";
    else col=t===T.DIRT||t===T.BRIDGE?"rgba(156,124,96,.96)":
      t===T.ISAND?"rgba(82,72,70,.96)":"rgba(176,148,118,.96)";
    g.fillStyle=col;
    g.fillRect(lx*48-1,ly*48-1,50,50);
    g.fillStyle=frost?"rgba(255,255,255,.28)":"rgba(158,130,102,.22)";
    g.beginPath();
    g.ellipse(lx*48+24,ly*48+26,30,20,hash2(tx,ty)*.6,0,6.283);
    g.fill();
    /* drift / ash speckle, baked */
    for(var i=0;i<7;i++){
      var hx=lx*48+hash2(tx*7+i,ty)*44+2,hy=ly*48+hash2(tx,ty*7+i)*44+2;
      g.fillStyle=frost?"rgba(255,255,255,.75)":
        (i%3?"rgba(90,72,60,.5)":"rgba(240,122,58,.55)");
      g.beginPath();g.ellipse(hx,hy,frost?7:4.5,frost?3:2.4,0,0,6.283);g.fill();
    }
    any=true;
  }
  tintCache2[key]=any?c:null;
  return tintCache2[key];
}
var _groundChunks2=window.__groundChunks;
if(_groundChunks2){
  window.__groundChunks=function(t,tx0,tx1,ty0,ty1){
    _groundChunks2(t,tx0,tx1,ty0,ty1);
    if(P.map!=="world"||tx1<98||ty1<50||ty0>=110)return;
    var cx0=Math.max(12,Math.floor(tx0/8)),cx1=Math.floor(tx1/8);
    var cy0=Math.max(6,Math.floor(ty0/8)),cy1=Math.min(13,Math.floor(ty1/8));
    for(var cy=cy0;cy<=cy1;cy++)for(var cx=cx0;cx<=cx1;cx++){
      var ov=tintChunk(cx,cy);
      if(ov)ctx.drawImage(ov,cx*8*TILE,cy*8*TILE,8*TILE+.6,8*TILE+.6);
    }
  };
}

/* ---------- painted folk + foes ---------- */
var FOLK_ROWS={"Tova Renn":0,"Hallvard Skerry":1,"Mira Skerry":2,
  "Sella Brand":3,"Tamsin Vale":4,"Juna Emberly":5,"Nils Ash":6,
  "Odessa Rusk":7};
var folkLook=new Map();
npcs.forEach(function(n){
  if(FOLK_ROWS[n.name]!=null)folkLook.set(n.look,FOLK_ROWS[n.name]);
});
var _drawPerson2=drawPerson;
drawPerson=function(x,y,look,dir,walkPh,moving,opts){
  opts=opts||{};
  var row=folkLook.get(look);
  if(row==null){_drawPerson2(x,y,look,dir,walkPh,moving,opts);return}
  if(!ready(imgs.folk)){shadow(x,y+.12,.44);return}
  var now=performance.now()/1000;
  var h=2.34*TILE,w=h,cx=x*TILE,feet=y*TILE+5;
  shadow(x,y+.12,.44);
  var col,flip=false;
  if(dir==="down")col=0;
  else if(dir==="up")col=3;
  else{col=moving?(Math.floor(walkPh*1.6)%2?2:1):1;flip=dir==="left"}
  var bob=moving?Math.abs(Math.sin(walkPh*2.6))*.05*TILE
                :Math.sin(now*1.8+x*2.1)*.012*TILE;
  ctx.save();
  ctx.translate(cx,feet-bob);
  if(flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(imgs.folk,col*256,row*256,256,256,-w/2,-h*(250/256),w,h);
  ctx.restore();
  if(opts.flash){
    ctx.fillStyle="rgba(255,90,70,.38)";
    ctx.beginPath();ctx.ellipse(cx,feet-h*.46,w*.30,h*.46,0,0,6.283);ctx.fill();
  }
};
var FOE_ROWS={frostclamp:0,rimewraith:1,icebrute:2,cinderclamp:3,
  ashwing:4,magmabrute:5,kilnwarden:5};
function drawFoe2(e,t){
  var row=FOE_ROWS[e.kind];
  if(row==null||!ready(imgs.foes)){
    ell(e.x*TILE,e.y*TILE+12,24*e.scale,7*e.scale,"rgba(8,34,44,.4)");
    return;
  }
  var big=e.kind==="kilnwarden"?1.7:1;
  var cx=e.x*TILE;
  var hover=(e.kind==="rimewraith"||e.kind==="ashwing"||e.kind==="kilnwarden")
    ?Math.sin(t*2.4+e.t)*4.5-8:0;
  var feet=e.y*TILE+10+hover;
  ell(cx,e.y*TILE+12,26*e.scale*big,7*e.scale,"rgba(8,34,44,.4)");
  if(e.kind==="rimewraith")glow("green",cx,feet-50*e.scale,56*e.scale,.32);
  if(e.kind==="ashwing"||e.kind==="kilnwarden")
    glow("forge",cx,feet-46*e.scale*big,60*e.scale*big,.36);
  var col=e.flash>0?3:(e.telegraph>0||e.lunge>0)?2:
    (e.moving?1+Math.floor(t*5+e.t)%2:Math.floor(t*1.6+e.t)%2);
  var h=2.5*e.scale*big*TILE,w=h*1.12;
  ctx.save();
  ctx.translate(cx,feet);
  if(e.dir==="right")ctx.scale(-1,1);
  if(e.flash>0)ctx.globalAlpha=.78;
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(imgs.foes,col*256,row*256,256,256,-w/2,-h,w,h);
  ctx.restore();
  if(e.telegraph>0){
    ctx.strokeStyle="rgba(242,205,114,.9)";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(cx,feet-h*.55,26+Math.sin(t*16)*4,0,6.283);ctx.stroke();
  }
  if(e.hp<e.maxHp&&e.hp>0){
    R(cx-22,feet-h-12,44,6,"rgba(10,30,44,.8)");
    R(cx-21,feet-h-11,42*clamp(e.hp/e.maxHp,0,1),4,"#f2cd72");
  }
}
var _drawTideclamp2=drawTideclamp,_drawWraith2=drawWraith;
drawTideclamp=function(e,t){
  if(FOE_ROWS[e.kind]!=null){drawFoe2(e,t);return}
  _drawTideclamp2(e,t);
};
drawWraith=function(e,t){
  if(FOE_ROWS[e.kind]!=null){drawFoe2(e,t);return}
  _drawWraith2(e,t);
};

/* ---------- sailing-dialogue sweep (early + mid route) ---------- */
var SWEEP=[
  [/sailing with the Gullwing/g,"walking the roads with the crew"],
  [/sails with you/g,"walks with you"],
  [/Frostmere sails with you/g,"Frostmere walks with you"],
  [/Take me aboard and Frostmere sails with you/g,"Take me on the road and Frostmere walks with you"],
  [/Aboard, then/g,"On the road, then"],
  [/fourth berth/g,"fourth place in the crew"],
  [/Fourth berth/g,"Fourth place in the crew"],
  [/we are sailing in the margin now/g,"we are walking in the margin now"],
  [/sail on, captain/gi,"walk on, captain"],
  [/Sail on, captain/g,"Walk on, captain"],
  [/Made port at/g,"Walked into"],
  [/made port at/g,"walked into"],
  [/rime channel/g,"rime causeway"],
  [/Rime channel/g,"Rime causeway"],
  [/ember current/g,"ember causeway"],
  [/warm current/g,"warm causeway"],
  [/cold channel/g,"cold causeway"],
  [/channel home/g,"causeway home"],
  [/run the rime channel/g,"run the rime causeway"],
  [/I run channels nobody else will/g,"I run causeways nobody else will"],
  [/chart the cold the way Maren charts the dark/g,"chart the cold the way Maren charts the dark"],
  [/your Gullwing handles like she's listening for a fourth pair of hands/g,"your crew walks like it's listening for a fourth pair of boots"],
  [/makes the Gullwing answer quicker/g,"reads rime and ash like print"],
  [/waiting for a ship with lanterns/g,"waiting for a crew with lanterns"],
  [/skiff is ice-locked/g,"sled is ice-locked"],
  [/skiff's ice-locked/g,"sled's ice-locked"],
  [/free Tova Renn's skiff/g,"free Tova Renn's sled"],
  [/my skiff floating free/g,"my sled sliding free"],
  [/a skiff cracks free of the ice/g,"a sled cracks free of the ice"],
  [/owe the Gullwing a berth's worth of gratitude/g,"owe this crew a road's worth of gratitude"],
  [/owe you a berth's worth of gratitude/g,"owe you a road's worth of gratitude"],
  [/rather pay it sailing than standing/g,"rather pay it walking than standing"],
  [/Race you there, duel you there, or sail with you there/g,"Race you there, duel you there, or walk with you there"],
  [/“Sail with you\?”/g,"“Walk with you?”"],
  [/Two ships, one chart/g,"Two crews, one chart"],
  [/Kilnwatch dock/g,"Kilnwatch gate"],
  [/dockside/g,"roadside"],
  [/Dockside/g,"Roadside"],
  [/moored astern/g,"camped across the road"],
  [/the Polite Knife pacing you/g,"the Polite Knife pacing you on the road"],
  [/Night water, hooded lanterns/g,"Night road, hooded lanterns"],
  [/across the water/g,"across the kettle"],
  [/toll for these waters/g,"toll for this road"],
  [/currents past Frostmere, warm ones/g,"causeways past Frostmere, warm ones"],
  [/past Frostmere the water changes color/g,"past Frostmere the ash changes color"],
  [/the water changes color — warm current, clear running/g,"the road changes color — warm ash, clear walking"],
  [/cold water or dark water/g,"cold roads or dark roads"],
  [/cold water and dark water are the same water/g,"cold roads and dark roads are the same road"],
  [/press <b>C<\/b> for the great chart/g,"press <b>C</b> for the great chart"],
  [/east-southeast, past the Crown/g,"east, past Vharune"],
  [/East-southeast, past the Crown/g,"East, past Vharune"],
  [/northeast, past Frostmere/g,"north, past Frostmere"],
  [/Northeast, past Frostmere/g,"North, past Frostmere"],
  [/lies northeast/g,"lies north"],
  [/lies east-southeast/g,"lies east"]
];
function sweepText(s){
  if(typeof s!=="string")return s;
  for(var i=0;i<SWEEP.length;i++)s=s.replace(SWEEP[i][0],SWEEP[i][1]);
  return s;
}
npcs.forEach(function(n){
  if(n.x<98&&n.name!=="Odessa Rusk"&&n.name!=="Tova Renn")return;
  if(n.lines)n.lines=n.lines.map(sweepText);
});
SIGNS.forEach(function(s){if(s.lines)s.lines=s.lines.map(sweepText)});
var _showDialogue2=showDialogue;
showDialogue=function(name,lines,onDone){
  _showDialogue2(name,(lines||[]).map(sweepText),onDone);
};
if(L.playScene){
  var _playScene2=L.playScene;
  L.playScene=function(lines,onDone){
    var mapped=(lines||[]).map(function(l){
      var c=Object.assign({},l);
      if(c.text)c.text=sweepText(c.text);
      if(c.choice)c.choice=c.choice.map(function(ch){
        var cc=Object.assign({},ch);
        if(cc.label)cc.label=sweepText(cc.label);
        if(cc.reply)cc.reply=cc.reply.map(sweepText);
        if(cc.effect){
          var eff=cc.effect;
          cc.effect=function(){
            var r=eff();
            return r&&r.length?r.map(sweepText):r;
          };
        }
        return cc;
      });
      return c;
    });
    _playScene2(mapped,onDone);
  };
}

/* ---------- chart, objective, labels, arrivals ---------- */
if(L.chartDests){
  L.chartDests.forEach(function(d){
    if(d.id==="frostmere"){
      d.gate="Rime causeway east from Vharune — mended, ice permitting";
      d.desc="Rimewatch, the Thawing Vault, and Tova Renn, rime-runner. East past Vharune, under a rehearsing sky.";
      d.rx=19.5;d.ry=11.8;
    }
    if(d.id==="cindermere"){
      d.gate="Ember causeway east from Lantern Rock — mended, ash permitting";
      d.desc="Kilnwatch, Mount Cinder, and the Emberdeep below it. East past Lantern Rock, where the mountain breathes in.";
      d.rx=19.5;d.ry=13;
    }
  });
}
var _updateObjective2=updateObjective;
updateObjective=function(){
  _updateObjective2();
  var q=P.q;if(!q)return;
  if(flag("emberVisited")&&!flag("ventsDone")&&P.map!=="kiln")
    setObjective("<b>Cindermere Coast:</b> Kilnwatch for gear and grub, then the <b>Emberdeep</b> below Mount Cinder — ash, ember, flame, heart. Eat before the dungeon.");
  else if(P.map==="kiln"&&!flag("ventsDone"))
    setObjective("The <b>Emberdeep</b>: stoke the four vents — <b>ash, ember, flame, heart</b> ("+(q.talk["#vents"]||0)+" / 4).");
  else if(q.vaultDone&&!flag("emberVisited"))
    setObjective("Tova has charted the <b>ember causeway</b>: the <b>Cindermere Coast</b> lies east past Lantern Rock, and north from Frostmere. Press <b>C</b> for the great chart.");
  else if(q.visitedFrost&&!q.tovaJoined)
    setObjective("<b>Frostmere Reach:</b> light the <b>three braziers</b> — causeway, north, south — to free Tova Renn's sled ("+q.braziers.length+" / 3).");
  else if(q.tovaJoined&&!q.vaultDone&&P.map!=="vault")
    setObjective("A <b>full crew</b> at last. The <b>Thawing Vault</b> below Frostmere's north stones keeps the Aurora Orb — ice, tide, bell, aurora.");
  else if(P.map==="vault"&&!q.vaultDone)
    setObjective("The <b>Thawing Vault</b>: sound the four rune stones — <b>ice, tide, bell, aurora</b> ("+q.vault.length+" / 4).");
  else if((P.enteredDeep||q.finale)&&!q.visitedFrost&&P.shipTier>=3)
    setObjective("Maren has charted the <b>rime causeway</b>: <b>Frostmere Reach</b> lies east past Vharune. Press <b>C</b> for the great chart.");
};
var _updatePrompt2=updatePrompt;
updatePrompt=function(){
  _updatePrompt2();
  if(P.map==="home"){
    if(lastLabel!=="Home"){lastLabel="Home";if($("location"))$("location").textContent="Home"}
    return;
  }
  if(P.map!=="world"||P.mode!=="foot"||!P.started)return;
  var label=null;
  if(dist(P.x,P.y,126,97)<20&&dist(P.x,P.y,126,97)<=dist(P.x,P.y,128,69))
    label=dist(P.x,P.y,124,95)<9?"Rimewatch":
    dist(P.x,P.y,140,89)<7?"The Rime Tower":"Frostmere Reach";
  else if(dist(P.x,P.y,128,69)<20)label=dist(P.x,P.y,124,68)<9?"Kilnwatch":
    dist(P.x,P.y,141,63)<7?"The Basalt Tower":"Cindermere Coast";
  else if(P.x>100&&P.x<118&&P.y>60&&P.y<102)
    label=P.y<74?"The Ember Causeway":P.y>88?"The Rime Causeway":"The Causeway Country";
  if(label&&label!==lastLabel){
    lastLabel=label;
    if($("location"))$("location").textContent=label;
  }
};
/* arrivals on foot */
var arrivalTick=0;
function arrivalCheck(){
  if(!P.started||P.map!=="world"||P.mode!=="foot"||cutscene.active)return;
  if(!P.q.visitedFrost&&dist(P.x,P.y,126,97)<15){
    P.q.visitedFrost=true;gainXp(16,P.x,P.y);
    toast("FROSTMERE REACH","Rimewatch, the Thawing Vault, and a rime-runner whose sled is ice-locked.",6000);
    if(L.playScene)L.playScene([
      {who:"Frostmere Reach",text:"Snow on the pines, smoke from Rimewatch, a frozen lake holding the sky's reflection hostage — and above it all, faint in daylight, the aurora rehearsing."},
      {who:"Maren Quill",text:"East past Vharune, exactly where my chart used to go blank. Captain, we are walking in the margin now."},
      {who:"Wren Halloway",text:"Trading post, smithy, vault under the north stones — and someone by the causeway gate who looks like she's been waiting for a crew with lanterns. Together, as always."}]);
    updateObjective();
  }
  if(!flag("emberVisited")&&dist(P.x,P.y,128,69)<15){
    setFlag("emberVisited");gainXp(18,P.x,P.y);
    toast("CINDERMERE COAST","Kilnwatch, Mount Cinder, and the Emberdeep below it.",6000);
    if(L.playScene)L.playScene([
      {who:"Cindermere Coast",text:"Ash on the pines, smoke from the kilnforge, a hot spring steaming by the pepper terraces — and above it all, Mount Cinder, breathing in so slowly you feel it in your ribs."},
      {who:"Tova Renn",text:"East past Lantern, exactly where the warm causeway runs. Cold shore, warm shore, captain. The chart is learning manners."},
      {who:"Wren Halloway",text:"Gear, grub, then the mountain. In that order. Juna's rule, and mine."}]);
    updateObjective();
  }
}

/* ---------- road races (the regatta, ashore and racing) ---------- */
var race2=null;
var RACES2=[
  {id:"crossroads",name:"Gulvane → the Crossroads",rival:"Odessa Rusk",par:95,prize:90,
   pts:[[62.5,52.5],[45.5,52.5],[44.5,62.5],[55.5,72.5]]},
  {id:"marsh",name:"the Crossroads → Vharune",rival:"Corin Ashdown",par:120,prize:130,
   pts:[[55.5,72.5],[68.5,85.5],[75.5,90.5],[86.5,88.5]]},
  {id:"east",name:"Rimewatch → Kilnwatch",rival:"Odessa Rusk",par:150,prize:220,
   pts:[[115.5,96.5],[111.5,86.5],[111.5,76.5],[115.5,68.5],[122.5,68.5]]}
];
function raceBoard(){
  if(race2){
    showDialogue("The Road Regatta",["A race is already on the road: "+race2.route.name+
      " against "+race2.route.rival+". "+Math.floor(race2.t)+" seconds gone, par "+
      race2.route.par+". Run, captain."]);
    return;
  }
  var lines=RACES2.map(function(r){
    return r.name+" — against "+r.rival+", par "+r.par+"s, purse ◆"+r.prize+
      (flag("roadRace_"+r.id)?" · won":"");
  }).join("\n");
  var choices=RACES2.map(function(r){
    return{label:"Race: "+r.name,effect:function(){
      race2={route:r,i:0,t:0,cx:r.pts[0][0],cy:r.pts[0][1],label:"START"};
      toast("ROAD REGATTA — "+r.name.toUpperCase(),
        "Follow the gold rings. Par "+r.par+"s against "+r.rival+".",5200);
      SFX.level();
      return["“On your mark,” says the board, in Odessa's impeccable hand. “Boots, not canvas. The road keeps the time.”"];
    }};
  });
  choices.push({label:"Not today",effect:function(){return["The board chalks it down as weather. Race any time."]}});
  if(L.playScene)L.playScene([{who:"The Shore-to-Shore Road Regatta",
    text:"Chalked fresh: “The regatta is ashore and racing, captains. Gold rings on the road, par times, purses. Bring boots. — O.R.”\n"+lines,
    choice:choices}]);
}
[[68.5,57.5],[113.5,68.5],[116.5,94.5],[55.5,70.5]].forEach(function(p){
  staticInteract.push({map:"world",x:p[0],y:p[1],r:2.6,
    label:"The Road Regatta board",verb:"RACE",fn:raceBoard});
});
/* retire the old sea-regatta boards in the east/early route */
staticInteract.forEach(function(it){
  if(it.map==="world"&&/Shore-to-Shore Regatta board/.test(it.label||"")&&
     it.x<150&&it.y>50){
    it.fn=raceBoard;it.label="The Road Regatta board";
  }
});
function raceTick(dt){
  if(!race2||P.map!=="world"||P.mode!=="foot")return;
  race2.t+=dt;
  if(dist(P.x,P.y,race2.cx,race2.cy)<2.2){
    race2.i++;
    if(race2.i>=race2.route.pts.length){
      var r=race2.route,t=race2.t;race2=null;
      if(t<=r.par){
        var first=!flag("roadRace_"+r.id);
        setFlag("roadRace_"+r.id);
        gainGold(r.prize,P.x,P.y);gainXp(14,P.x,P.y);
        toast("ROAD REGATTA — WON",""+r.name+" in "+Math.floor(t)+"s, par "+r.par+
          "s. Purse ◆"+r.prize+(first?"":" (again)")+". "+r.rival+" applauds, once, precisely.",6400);
        SFX.level();
      }else{
        toast("ROAD REGATTA — "+r.rival.toUpperCase()+" TAKES IT",
          Math.floor(t)+"s against par "+r.par+"s. The board chalks it patiently. Race again any time.",5600);
      }
      updateHUD();
      return;
    }
    race2.cx=race2.route.pts[race2.i][0];
    race2.cy=race2.route.pts[race2.i][1];
    race2.label=race2.i===race2.route.pts.length-1?"FINISH":"RING "+race2.i;
    tone(880,.18,"sine",.06,1320);
    toast("Regatta — "+race2.label+" · "+Math.floor(race2.t)+"s / par "+race2.route.par+"s");
  }
  if(race2&&race2.t>race2.route.par*2.2){
    toast("Regatta abandoned — "+race2.route.name,"The board chalks it down as weather.");
    race2=null;
  }
}

/* ---------- road travelers (sea encounters, on boots) ---------- */
var traveler=null,travelerTimer=55;
var TRAVELERS=[
  {name:"the Brine Ledger",who:"Marta Ledger, road merchant",
   look:{skin:"#e8c49a",hair:"#5e4630",bun:true,tunic:"#c8a84a",skirt:"#8a6a3a",satchel:true},
   lines:["Marta Ledger, of the Brine Ledger — I used to freight by water; now the roads carry me and I carry everything else. Shells, brass, gossip: I buy all three.",
     "Word travels faster than boots, captain: the east causeways are mended, and the kettle at the midpoint has opinions about everyone who passes."],
   gift:function(){gainGold(25,P.x,P.y);return"She pays ◆25 for news of the road, counted twice, fairly. (+◆25)"}},
  {name:"the Little Bell",who:"Pellin, fisher of the road ponds",
   look:{skin:"#d8a878",hair:"#8a8a92",hat:"#4a7ab8",tunic:"#4a7a8a",pants:"#4a4238"},
   lines:["Pellin. I fish the road ponds and the lake through the ice, and I walk between them like the fish owe me money. They do. Slowly.",
     "Rimeberries keep in snow, peppers keep in ash, and captains keep walking. That's the whole of my philosophy, and it's fed me for years."],
   gift:function(){P.inv.rimeberry=(P.inv.rimeberry||0)+2;updateHUD();return"He presses two rimeberries on you, still cold. “Picked frozen, eaten thawing.” (+2 Rimeberries)"}},
  {name:"the Gull Post",who:"Sanna Post, mail runner",
   look:{skin:"#c98f66",hair:"#2a2118",headband:"#2a9d8f",tunic:"#e8d8a8",pants:"#4a6a8a",satchel:true},
   lines:["Sanna Post, Gull Post road runner. Letters town to town, faster than the mail packet ever was, and I don't get seasick. Mostly.",
     "Half my satchel is for Rimewatch and Kilnwatch now the causeways are mended. The other half is people writing to ask if it's true. It is. I tell them so, in person, with their letters."],
   gift:function(){gainXp(10,P.x,P.y);return"She trades road news for road news, and both of you leave smarter. (+10 XP)"}},
  {name:"the Polite Knife",who:"Captain Odessa Rusk, on the road",
   look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true},
   lines:["Gullwing. The road keeps introducing us now — tolls, races, kettles. A toll for this stretch: ◆30, and we shall pretend this was a social call.",
     "Or race me at the board, or walk with me to the next kettle and tell me what the stones said. Choose, captain. I insist on manners, even ashore."],
   gift:function(){
     if(P.gold>=30){P.gold-=30;updateHUD();return"You pay the toll. She bows, precisely. “A pleasure, as always.” (−◆30)"}
     return"She looks at your purse, then at you, and waives it with a wave. “On the house, Gullwing. Race me instead.”";
   }}
];
function spawnTraveler(){
  if(traveler||P.map!=="world"||P.mode!=="foot"||cutscene.active)return;
  var t=TRAVELERS[Math.floor(Math.random()*TRAVELERS.length)];
  var a=Math.random()*Math.PI*2;
  var x=P.x+Math.cos(a)*16,y=P.y+Math.sin(a)*16;
  if(x<4||x>146||y<8||y>108)return;
  if(isSeaT(tileAt(Math.floor(x),Math.floor(y))))return;
  traveler={name:t.name,who:t.who,look:t.look,lines:t.lines,gift:t.gift,
    x:x,y:y,dir:"down",walkPh:0,moving:true,life:75,met:false};
}
function travelerTick(dt){
  if(!traveler){
    travelerTimer-=dt;
    if(travelerTimer<=0){travelerTimer=90+Math.random()*70;spawnTraveler()}
    return;
  }
  traveler.life-=dt;
  if(traveler.life<=0||P.map!=="world"){traveler=null;return}
  var dx=P.x-traveler.x,dy=P.y-traveler.y,d=Math.sqrt(dx*dx+dy*dy);
  if(d>2.4){
    var sp=2.2;
    moveEntity(traveler,dx/d*sp*dt,dy/d*sp*dt,.3,"world");
    traveler.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    traveler.moving=true;traveler.walkPh+=dt*sp*2.3;
  }else{
    traveler.moving=false;
    traveler.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
  }
}
var _currentInteract2=currentInteract;
currentInteract=function(){
  if(traveler&&P.map==="world"&&P.mode==="foot"&&
     dist(P.x,P.y,traveler.x,traveler.y)<2.6){
    return{label:"Talk to "+traveler.who,verb:"TALK",
      mx:traveler.x,my:traveler.y-1.5,fn:function(){
        var tr=traveler;
        showDialogue(tr.who,tr.lines.slice(),function(){
          if(!tr.met){tr.met=true;showDialogue(tr.who,[tr.gift()])}
        });
      }};
  }
  return _currentInteract2();
};

/* ---------- road camps: crew warmth, and Wren, slowly ---------- */
var CAMP_BEATS=[
  {id:"camp1",lines:function(){return[
    {who:"The road camp",text:"Kettle on, boots off, the road going quiet around you. Wren sits with her back to a stone, sling across her knees, watching the light go the color of weak tea."},
    {who:"Wren Halloway",text:"Orb-runner's rule: never carry two Orbs that dream in the same key, never sleep with your satchel for a pillow, and never — she looks at you — let the captain make the tea. You make it like a punishment.",choice:[
      {label:"“Your tea, then. I'll keep the fire.”",effect:function(){aff("Wren Halloway",2);
        return["“Deal.” She makes it properly, which in Wren's hands means strong enough to stand a spoon in. She hands you the first cup without looking, the way she has since you were both nine and stealing plums. Some things don't need saying. This is one of them, and she knows you know."]}},
      {label:"“I make excellent tea.”",effect:function(){aff("Wren Halloway",1);
        return["“You make tea like the tide makes decisions: eventually, and all over everything.” She drinks it anyway. She always drinks it anyway."]}},
      {label:"Sit quiet a while",effect:function(){aff("Wren Halloway",1);
        return["You sit quiet. The kettle ticks as it cools. Somewhere under the road, very far down, something old is listening, and for once it can listen to two people not saying anything, together."]}}
    ]}]}},
  {id:"camp2",lines:function(){return[
    {who:"The road camp",text:"Maren charts by lantern-light, tongue between her teeth. Tova mends a strap with her teeth and one eyebrow. Wren is re-fletching sling stones she does not need, which means she is thinking."},
    {who:"Wren Halloway",text:"Scout's report, captain: road's clear, crew's fed, captain's brooding at a professional standard. Also — she holds up a sling stone, perfectly round — I found this. It's yours. For luck. Don't make it a thing.",choice:[
      {label:"“It's a thing, Wren.”",effect:function(){aff("Wren Halloway",2);
        return["“It's a stone.” But she is smiling into the fire so you won't see, and failing, the way she fails at exactly one thing. “Carry it anyway. Orb-runners carry luck for other people. It's most of the job.”"]}},
      {label:"Pocket it without a word",effect:function(){aff("Wren Halloway",2);
        return["You pocket it. She nods once, satisfied, and goes back to her stones. Maren, without looking up from her chart, draws a very small heart in the margin and then, thinking better of it, turns it into a compass rose."]}},
      {label:"“Luck's your department.”",effect:function(){aff("Wren Halloway",1);
        return["“Luck, scouting, Orb-running, wake-up calls.” She counts them off. “One day I'll invoice you, captain. It'll be itemized. It'll be devastating.”"]}}
    ]}]}},
  {id:"camp3",lines:function(){return[
    {who:"The road camp",text:"Late. The crew asleep in a row like punctuation. Wren takes first watch without being asked, the way she takes most things: early, and personally."},
    {who:"Wren Halloway",text:"You should sleep, captain. I'll wake you if the dark starts listening back. That's the arrangement. That's always been the arrangement.",choice:[
      {label:"“Wake me for second watch. Properly.”",effect:function(){aff("Wren Halloway",2);
        return["“Properly,” she agrees, and something in the word has years in it. “Boots, kettle, no mercy. Sleep, captain. I've got the road.”"]}},
      {label:"“Stay up with me a little.”",effect:function(){aff("Wren Halloway",2);
        return["She shifts over on the stone to make room, which there already was. “A little,” she says. The stars do their slow arithmetic. Neither of you says the thing, and the not-saying is warm as the fire."]}},
      {label:"Sleep",effect:function(){aff("Wren Halloway",1);
        return["You sleep. True to her word, she wakes you for second watch with a boot, a kettle, and no mercy whatsoever."]}}
    ]}]}}
];
function campScene(name,line){
  var st=stats();
  var healed=healPlayer(Math.ceil(st.maxHp*.5));
  var mp=restoreMp(Math.ceil(st.maxMp*.5));
  SFX.heal();updateHUD();
  var beat=null;
  for(var i=0;i<CAMP_BEATS.length;i++)
    if(!flag(CAMP_BEATS[i].id)){beat=CAMP_BEATS[i];break}
  var restLine=(healed||mp)?
    "The crew eats, mends, and watches the road go by. (+HP/MP)":
    "The crew is already hale. The kettle, however, is non-negotiable.";
  if(beat&&P.wrenJoined&&L.playScene){
    setFlag(beat.id);
    L.playScene([{who:name,text:line+" "+restLine}].concat(beat.lines()));
  }else{
    showDialogue(name,[line,restLine]);
  }
}

/* ---------- the captain's house (interior) ---------- */
var HOME_W=24,HOME_H=16;
(function buildHome(){
  var tiles=makeGrid(HOME_W,HOME_H,T.DFLOOR);
  var solid=makeGrid(HOME_W,HOME_H,false);
  var x,y;
  for(y=0;y<HOME_H;y++)for(x=0;x<HOME_W;x++){
    if(x<1||y<1||x>=HOME_W-1||y>=HOME_H-1){tiles[y][x]=T.DWALL;solid[y][x]=true}
  }
  /* upstairs bedroom (north), stairs, downstairs kitchen (south) */
  for(x=1;x<HOME_W-1;x++){if(x!==18&&x!==19){solid[7][x]=true;tiles[7][x]=T.DWALL}}
  [[3,2],[4,2],[3,3],[4,3],            /* bed */
   [8,2],[9,2],                        /* desk */
   [14,2],[15,2],[16,2],               /* shelf */
   [2,10],[3,10],[4,10],[2,11],        /* hearth */
   [10,11],[11,11],[12,11],[10,12],[11,12],[12,12], /* table */
   [19,10],[20,10],[21,10],            /* counter */
   [5,13],[6,13]                       /* bench */
  ].forEach(function(p){solid[p[1]][p[0]]=true});
  MAPS.home={tiles:tiles,solid:solid,w:HOME_W,h:HOME_H,pillars:[]};
  MAP_TORCHES.home=[];
})();
var mother={name:"Elowen",x:11.5,y:10.2,dir:"down",walkPh:0,moving:false,
  look:{skin:"#e8c49a",hair:"#8a7a6a",bun:true,tunic:"#7a9a6a",skirt:"#5e7a4e",apron:"#fff2d8"}};
var homeBackdrop=null;
function paintHome(){
  if(homeBackdrop)return homeBackdrop;
  var S=2,c=document.createElement("canvas");
  c.width=HOME_W*TILE*S;c.height=HOME_H*TILE*S;
  var g=c.getContext("2d");g.scale(S,S);
  function rr(x,y,w,h,col){g.fillStyle=col;g.fillRect(x*TILE,y*TILE,w*TILE,h*TILE)}
  function ell2(x,y,rx,ry,col){
    g.fillStyle=col;g.beginPath();
    g.ellipse(x*TILE,y*TILE,rx*TILE,ry*TILE,0,0,6.283);g.fill();
  }
  /* floorboards */
  rr(0,0,HOME_W,HOME_H,"#8a5f3a");
  for(var y=0;y<HOME_H;y++)for(var x=0;x<HOME_W;x++){
    var h=hash2(x*3.1,y*5.7);
    rr(x,y,1,1,h>.5?"#96683f":"#7f5734");
    g.fillStyle="rgba(60,38,20,.55)";
    g.fillRect(x*TILE,(y+1)*TILE-2,TILE,2);
    g.fillRect(x*TILE+((x+y)%2)*16,y*TILE,2,TILE);
    g.fillStyle="rgba(255,220,170,.10)";
    g.fillRect(x*TILE,y*TILE+3,TILE,3);
  }
  /* walls: plaster + timber, wainscot */
  rr(0,0,HOME_W,1.6,"#e8d8b8");rr(0,HOME_H-1,HOME_W,1,"#e8d8b8");
  rr(0,0,1,HOME_H,"#e0cda6");rr(HOME_W-1,0,1,HOME_H,"#e0cda6");
  rr(0,6.6,HOME_W,.9,"#e8d8b8");
  for(var bx=0;bx<HOME_W;bx+=4){rr(bx,0,.28,1.6,"#6e4a2c");rr(bx,6.6,.28,.9,"#6e4a2c")}
  rr(0,1.45,HOME_W,.18,"#6e4a2c");rr(0,7.35,HOME_W,.18,"#6e4a2c");
  /* dawn windows */
  [[6,0.25],[12,0.25],[20,0.25],[4,13.9],[16,13.9]].forEach(function(w){
    var gr=g.createLinearGradient(0,w[1]*TILE,0,(w[1]+1.3)*TILE);
    gr.addColorStop(0,"#ffe9b8");gr.addColorStop(1,"#f2b878");
    g.fillStyle=gr;g.fillRect(w[0]*TILE,w[1]*TILE,1.5*TILE,1.25*TILE);
    g.strokeStyle="#6e4a2c";g.lineWidth=4;
    g.strokeRect(w[0]*TILE,w[1]*TILE,1.5*TILE,1.25*TILE);
    g.beginPath();
    g.moveTo((w[0]+.75)*TILE,w[1]*TILE);g.lineTo((w[0]+.75)*TILE,(w[1]+1.25)*TILE);
    g.stroke();
    ell2(w[0]+.75,w[1]+2.6,1.5,.8,"rgba(255,224,160,.20)");
  });
  /* rugs */
  ell2(7,4.6,3.4,1.5,"#a8483a");ell2(7,4.6,2.9,1.2,"#c85a4a");
  ell2(11.5,12.6,3.6,1.4,"#3a6a8a");ell2(11.5,12.6,3.1,1.1,"#4a7a9a");
  /* bed with quilt */
  rr(2.7,1.8,2.6,2.6,"#6e4a2c");rr(2.85,1.95,2.3,2.3,"#fff2d8");
  rr(2.85,2.9,2.3,1.35,"#3a7a8a");
  for(var qx=0;qx<4;qx++)for(var qy=0;qy<2;qy++)
    rr(2.95+qx*.55,3+qy*.6,.42,.48,(qx+qy)%2?"#4a8a9a":"#f2cd72");
  rr(3,2.05,1.1,.62,"#ffffff");
  /* desk + letter + chart */
  rr(7.8,1.85,2.4,1.15,"#7a5230");rr(8,1.95,1.1,.8,"#f7ecd2");
  g.strokeStyle="#8a6a4a";g.lineWidth=2;
  g.beginPath();g.arc(8.55*TILE,2.35*TILE,11,0,6.283);g.stroke();
  circ2(9.8,2.25,.16,"#2a4a7a");
  function circ2(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x*TILE,y*TILE,r*TILE,0,6.283);g.fill()}
  /* shelf with Orbs-that-aren't (jars, books) */
  rr(13.8,1.8,3.4,.9,"#6e4a2c");
  ["#c85a4a","#3a7a8a","#e8a13a","#58a84a","#7a5ac8"].forEach(function(col,i){
    rr(14+i*.55,1.92,.4,.66,col);
  });
  circ2(16.7,2.2,.26,"#b8e2f8");
  /* stairs */
  for(var si=0;si<5;si++)rr(17.8,6.9-si*.0,2.4,.18,"#5e4028");
  rr(17.8,6.55,2.4,1.1,"#7a5230");
  for(var sj=0;sj<4;sj++)rr(17.8,6.65+sj*.26,2.4,.09,"#5e4028");
  /* hearth with fire */
  rr(1.7,9.7,3.4,2.2,"#7a7a82");rr(2.1,10.1,2.6,1.5,"#3a3438");
  ell2(3.4,11.1,.85,.5,"#e07a3a");ell2(3.4,11.05,.5,.34,"#f2cd72");
  ell2(3.4,11.6,2.2,.9,"rgba(255,190,110,.22)");
  rr(2.6,10.85,1.6,.28,"#5e4028");
  /* table + breakfast */
  rr(9.8,10.8,3.4,1.9,"#7a5230");rr(9.95,10.95,3.1,1.6,"#96683f");
  ell2(10.8,11.6,.42,.3,"#fff6e8");ell2(12.3,11.6,.42,.3,"#fff6e8");
  ell2(11.55,11.35,.5,.34,"#c89864");
  circ2(11.55,12.05,.2,"#8a5f3a");
  /* counter + kettle */
  rr(18.8,9.8,3.6,1.2,"#6e4a2c");
  ell2(20,10.35,.45,.36,"#4a4a52");ell2(21.3,10.4,.34,.28,"#b8b8c0");
  /* bench, door mat, boots */
  rr(4.8,12.9,2.2,.7,"#7a5230");
  rr(10.8,14.1,2.4,.8,"#a8483a");
  rr(9.6,14.25,.5,.62,"#4a3423");rr(10.2,14.25,.5,.62,"#4a3423");
  /* hanging herbs + lantern */
  [6,8,15].forEach(function(hx){
    g.strokeStyle="#4a6a3a";g.lineWidth=3;
    g.beginPath();g.moveTo(hx*TILE,7.5*TILE);g.lineTo(hx*TILE,8.3*TILE);g.stroke();
    ell2(hx,8.55,.34,.42,"#58a84a");
  });
  ell2(12,8.6,1.6,.9,"rgba(255,224,160,.20)");
  circ2(12,8.35,.22,"#ffe9a8");
  /* picture: the Gullwing, framed */
  rr(10.4,.3,2.2,1.15,"#6e4a2c");rr(10.55,.42,1.9,.92,"#a8d8e8");
  g.fillStyle="#7a4a28";g.beginPath();
  g.moveTo(10.85*TILE,1.15*TILE);g.lineTo(12.15*TILE,1.15*TILE);
  g.lineTo(11.9*TILE,1.32*TILE);g.lineTo(11.1*TILE,1.32*TILE);g.closePath();g.fill();
  g.fillStyle="#fff6e0";g.beginPath();
  g.moveTo(11.5*TILE,.55*TILE);g.lineTo(11.5*TILE,1.1*TILE);
  g.lineTo(12.05*TILE,1.08*TILE);g.closePath();g.fill();
  homeBackdrop=c;
  return c;
}
function drawHome(t){
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.fillStyle="#2a1e14";ctx.fillRect(0,0,cv.width,cv.height);
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(paintHome(),0,0,HOME_W*TILE,HOME_H*TILE);
  /* hearth flicker */
  glow("forge",3.4*TILE,11*TILE,74,.5+.14*Math.sin(t*9));
  glow("warm",12*TILE,8.4*TILE,58,.42+.08*Math.sin(t*7));
  var actors=[
    {y:mother.y,fn:function(){
      drawPerson(mother.x,mother.y,mother.look,mother.dir,mother.walkPh,mother.moving,{});
    }},
    {y:wrenNPC.y,fn:function(){
      drawPerson(wrenNPC.x,wrenNPC.y,wrenNPC.look,wrenNPC.dir,wrenNPC.walkPh,wrenNPC.moving,{satchel:true});
    }},
    {y:P.y,fn:function(){
      drawPerson(P.x,P.y,PLAYER_LOOK,P.dir,P.walkPh,P.moving,{sword:false});
    }}
  ];
  actors.sort(function(a,b){return a.y-b.y});
  actors.forEach(function(a){a.fn()});
  drawEmotes(t);
}
staticInteract.push({map:"world",x:37.5,y:44.6,r:2.6,
  label:"Home — the captain's house",verb:"ENTER",
  fn:function(){
    if(L.playScene)L.playScene([{who:"Home",
      text:"The pink-roofed house south of the plaza. Your mother's herbs in the window, your boots by the door, and Wren's spare sling stones in a bowl by the mat, because she has a key and no shame about it.",
      choice:[
        {label:"Go in and rest",effect:function(){
          enterHome();var st=stats();healPlayer(st.maxHp);restoreMp(st.maxMp);updateHUD();
          return["Beds, broth, and your mother pretending she wasn't waiting up. (HP/MP restored)"];
        }},
        {label:"Replay the opening — the morning it started",effect:function(){
          setTimeout(function(){playOpening(true)},60);return null;
        }},
        {label:"Not just now",effect:function(){return["The house keeps. It has practice."]}}
      ]}]);
  }});
staticInteract.push({map:"home",x:12,y:14.2,r:2.4,
  label:"Step out into Gulvane",verb:"LEAVE",
  fn:function(){exitHome()}});
staticInteract.push({map:"home",x:11.5,y:11.6,r:2.6,
  label:"Talk to your mother",verb:"TALK",
  fn:function(){
    showDialogue("Elowen — your mother",[
      "There's my captain. Roads treating you well? Wren treating you well? Don't answer the second one too fast, love, it gives you away.",
      "She was here at dawn again, you know. Scout's hours. Orb-runner's hours. Whatever she calls them, they're the hours of someone who checks your door first. Eat something before you go. Both of you."]);
  }});
function enterHome(){
  P.map="home";P.mode="foot";P.x=12;P.y=13.4;P.dir="up";
  mother.x=11.5;mother.y=10.2;mother.dir="down";
  wrenNPC.x=13.2;wrenNPC.y=12.6;wrenNPC.dir="left";
  clickTarget=null;cam.x=P.x*TILE;cam.y=P.y*TILE;
  updateObjective();
}
function exitHome(){
  P.map="world";P.mode="foot";P.x=37.5;P.y=45.2;P.dir="down";
  clickTarget=null;placeFollowers();
  cam.x=P.x*TILE;cam.y=P.y*TILE;
  updateObjective();
}

/* ---------- cutscene system ---------- */
var cutscene={active:false,id:null,steps:[],i:0,actors:{},cam:null,
  emotes:[],onDone:null,skipTo:null,raf:0,last:0};
var skipBtn2=document.createElement("button");
skipBtn2.id="skipCutscene";skipBtn2.type="button";skipBtn2.textContent="SKIP ▸▸";
skipBtn2.style.cssText="position:fixed;right:16px;top:calc(12px + 7vh);z-index:30;"+
  "display:none;padding:10px 18px;border-radius:999px;border:2px solid #f2cd72;"+
  "background:rgba(10,32,56,.88);color:#fff3d0;font-family:'Alegreya Sans',sans-serif;"+
  "font-weight:800;letter-spacing:.08em;cursor:pointer";
document.body.appendChild(skipBtn2);
var _oldSkip=document.getElementById("skipIntro");if(_oldSkip)_oldSkip.remove();
function actorOf(name){
  if(name==="captain")return P;
  if(name==="wren")return wrenNPC;
  if(name==="maren")return marenNPC;
  if(name==="mother")return mother;
  if(name==="tova")return npcNamed("Tova Renn");
  return npcNamed(name)||P;
}
function emote(actor,kind){
  cutscene.emotes.push({actor:actor,kind:kind,t:0});
}
function drawEmotes(t){
  cutscene.emotes=cutscene.emotes.filter(function(e){return e.t<1.6});
  cutscene.emotes.forEach(function(e){
    var x=e.actor.x*TILE,y=(e.actor.y-2.5)*TILE-Math.sin(Math.min(1,e.t)*Math.PI)*8;
    ctx.font="800 22px 'Alegreya Sans',sans-serif";ctx.textAlign="center";
    ctx.strokeStyle="rgba(10,40,70,.85)";ctx.lineWidth=5;
    var glyph={bang:"!",heart:"♥",zzz:"z z",note:"♪",sweat:"…",bulb:"✦"}[e.kind]||"!";
    ctx.strokeText(glyph,x,y);
    ctx.fillStyle=e.kind==="heart"?"#ffb8c8":"#ffe08a";
    ctx.fillText(glyph,x,y);
  });
}
function playCutscene(id,steps,onDone,skipTo){
  if(cutscene.active)return false;
  cutscene.active=true;cutscene.id=id;cutscene.steps=steps;cutscene.i=0;
  cutscene.onDone=onDone||null;cutscene.skipTo=skipTo||null;
  cutscene.cam=null;cutscene.emotes=[];
  uiOpen=true;clickTarget=null;
  document.body.classList.add("scene");
  skipBtn2.style.display="block";
  cutscene.last=performance.now();
  var tick=function(now){
    if(!cutscene.active)return;
    var dt=Math.min(.05,(now-cutscene.last)/1000);cutscene.last=now;
    cutscene.emotes.forEach(function(e){e.t+=dt});
    if(cutscene.moving){
      var m=cutscene.moving;
      var target=m.path[m.pi];
      var dx=target[0]-m.actor.x,dy=target[1]-m.actor.y;
      var d=Math.sqrt(dx*dx+dy*dy);
      if(d<.22){m.actor.x=target[0];m.actor.y=target[1];
        m.pi++;
        if(m.pi>=m.path.length){
          m.actor.moving=false;cutscene.moving=null;
          nextStep();
        }
      }else{
        var sp=m.speed||2.6;
        m.actor.x+=dx/d*sp*dt;m.actor.y+=dy/d*sp*dt;
        m.actor.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
        m.actor.moving=true;m.actor.walkPh+=dt*sp*2.3;
        if(m.actor===P)P.moving=true;
      }
    }
    if(cutscene.waiting!=null){
      cutscene.waiting-=dt;
      if(cutscene.waiting<=0){cutscene.waiting=null;nextStep()}
    }
    if(cutscene.camTarget){
      var ct=cutscene.camTarget;
      cutscene.cam=cutscene.cam||{x:cam.x/TILE,y:cam.y/TILE};
      var k=1-Math.pow(.02,dt);
      cutscene.cam.x=lerp(cutscene.cam.x,ct[0],k);
      cutscene.cam.y=lerp(cutscene.cam.y,ct[1],k);
    }
    cutscene.raf=requestAnimationFrame(tick);
  };
  cutscene.raf=requestAnimationFrame(tick);
  nextStep();
  return true;
}
function nextStep(){
  if(!cutscene.active)return;
  uiOpen=true;clickTarget=null;
  if(cutscene.i>=cutscene.steps.length){endCutscene(false);return}
  var s=cutscene.steps[cutscene.i++];
  if(s.fn)s.fn();
  if(s.face){var a=actorOf(s.face[0]);a.dir=s.face[1]}
  if(s.emote)emote(actorOf(s.emote[0]),s.emote[1]);
  if(s.cam){cutscene.camTarget=s.cam;if(!cutscene.cam)cutscene.cam={x:s.cam[0],y:s.cam[1]}}
  if(s.camFollow)cutscene.camTarget=null,cutscene.cam=null;
  if(s.move){
    cutscene.moving={actor:actorOf(s.move[0]),path:s.move[1],pi:0,speed:s.speed};
    return;
  }
  if(s.wait!=null){cutscene.waiting=s.wait;return}
  if(s.say){
    if(s.say.choice&&L.playScene){
      L.playScene([{who:s.say.who,text:s.say.text,choice:s.say.choice}],
        function(){nextStep()});
    }else{
      showDialogue(s.say.who,[s.say.text],function(){nextStep()});
    }
    return;
  }
  nextStep();
}
function endCutscene(skipped){
  if(!cutscene.active)return;
  var done=cutscene.onDone,skipTo=cutscene.skipTo;
  cutscene.active=false;cutscene.moving=null;cutscene.waiting=null;
  cutscene.cam=null;cutscene.camTarget=null;cutscene.emotes=[];
  cancelAnimationFrame(cutscene.raf);
  document.body.classList.remove("scene");
  skipBtn2.style.display="none";
  var dlg=$("dialogue");if(dlg)dlg.classList.remove("show");
  var cp=document.getElementById("choicePanel");
  if(cp)cp.classList.remove("show");
  uiOpen=false;P.moving=false;
  if(skipped&&skipTo)skipTo();
  if(done)done(skipped);
}
skipBtn2.addEventListener("click",function(){audio();SFX.blip();endCutscene(true)});
document.addEventListener("keydown",function(e){
  if(cutscene.active&&e.key==="Escape"){e.stopPropagation();endCutscene(true)}
},true);
/* camera + home render + emotes over the world */
var _render2=render;
render=function(t){
  if(cutscene.active&&cutscene.cam){
    cam.x=cutscene.cam.x*TILE;cam.y=cutscene.cam.y*TILE;
  }
  if(P.map==="home"){drawHome(t);return}
  _render2(t);
  if(cutscene.emotes.length){
    var dpr=cv.dataset.dpr||1;
    ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
    drawEmotes(t);
  }
};

/* ---------- opening: the morning it started ---------- */
function openingSteps(){
  return[
  {fn:function(){
      P.map="home";P.mode="foot";P.x=3.9;P.y=3.4;P.dir="right";P.moving=false;
      wrenNPC.x=20.5;wrenNPC.y=12.8;wrenNPC.dir="left";
      mother.x=11.5;mother.y=10.2;mother.dir="down";
      cam.x=7*TILE;cam.y=4.5*TILE;
      if(P.q&&P.q.scenes)P.q.scenes.introSeen=true;
    },cam:[7,4.5],emote:["captain","zzz"]},
  {wait:1.1},
  {say:{who:"Home",text:"Dawn, and the house smells of broth and lamp oil. Upstairs, the captain of the Gullwing is asleep in his own bed, in his own house, with a letter sealed in blue wax on the desk and absolutely no intention of waking up for it."}},
  {move:["wren",[[18.6,12.8],[18.6,7.6],[18.6,4.6],[10.5,4.6],[6.2,4.4]]],speed:3.1},
  {face:["wren","left"],emote:["wren","bang"]},
  {say:{who:"Wren Halloway",text:"Up. The mail packet's gone, the letter's read itself twice out of boredom, and your mother has made enough breakfast for a crew of six. There are two of us, captain. Two."}},
  {emote:["captain","bang"],wait:.5},
  {move:["captain",[[5.2,4.4]]],speed:1.6},
  {face:["captain","right"],face2:null},
  {say:{who:"You",text:"Wren is already armed. Wren is always already armed. She has a key to this house, a bowl for her sling stones by the door, and opinions about your sleep schedule that she delivers like weather reports.",choice:[
    {label:"“You have a key. You could knock.”",effect:function(){aff("Wren Halloway",1);
      return["“I did knock. Yesterday. You were asleep then too, so I let myself in and read the letter.” She holds it up. Blue wax, careful hand. “The Gullwing is yours, captain. Hull, debts, tired boiler and all. And one town circled: Sothmere, southwest down the south road. 'Start there. Don't go alone.'”"]}},
    {label:"“How long have you been standing there?”",effect:function(){aff("Wren Halloway",2);
      return["“Long enough to count your snores. Fourteen. A personal best.” She holds up the letter — blue wax, careful hand. “The Gullwing is yours, captain. Hull, debts, tired boiler and all. One town circled: Sothmere. 'Start there. Don't go alone.' As if you'd dare.”"]}},
    {label:"“Five more minutes.”",effect:function(){aff("Wren Halloway",1);
      return["“Five more minutes and your mother feeds your share to the gulls and tells them your secrets.” She holds up the letter. “Gullwing's yours, captain. Debts and all. Sothmere's circled. 'Don't go alone.' The old captain knew us too well.”"]}}
  ]}},
  {move:["wren",[[10.5,4.6],[18.6,4.6],[18.6,7.6]]],speed:3.0},
  {move:["captain",[[10.5,4.8],[18.6,4.8],[18.6,8.6],[14.5,10.8]]],speed:2.9},
  {fn:function(){wrenNPC.x=13.4;wrenNPC.y=10.9;wrenNPC.dir="left"},
   cam:[11.5,11],emote:["mother","heart"]},
  {face:["captain","up"]},
  {say:{who:"Elowen — your mother",text:"There's my captain, vertical at last. Sit. Eat. And Wren, love, sit where I can see you — is that your... friend... going to want the good jam, or shall I pretend I didn't make it?"}},
  {emote:["wren","sweat"],wait:.6},
  {say:{who:"Wren Halloway",text:"Friend, scout, and Orb-runner, in that order on weekdays. I run the shore roads ahead of crews — read the crab sign, mark the washed bridges, carry Orbs between towns in a padded satchel so they don't dream at each other. The harbor pays me. The roads tolerate me. Your son feeds me, when he remembers he's a captain."}},
  {say:{who:"Elowen — your mother",text:"Orb-runner. Hm. When I was your age we called it 'the girl who checks his door at dawn.' Eat, both of you. A crew of two, a ship with debts, and a road to Sothmere — you'll want the good jam. I made it for the... friend."}},
  {say:{who:"You",text:"Breakfast, then destiny. The Gullwing waits in her harbor bay, lanterns lit, kettle on — home, these days, while the roads do the traveling. The expedition fund at Tomas Vane's Steamworks mends them: lanterns for the dark road east, stores for the bridges, the Mk II for the Crown pumps.",choice:[
    {label:"“Then we pay her off together. Same as always.”",effect:function(){aff("Wren Halloway",2);
      return["“Same as always.” Wren bumps your shoulder with hers, hard enough to count as punctuation. Your mother, buttering toast with great focus, says nothing at all, loudly."]}},
    {label:"“You could still walk away, Wren.”",effect:function(){aff("Wren Halloway",1);
      return["She stares at you like you've suggested walking to Sothmere barefoot. “Walk away? Captain, I've been crew since I was nine and hiding in her sail locker. You're stuck with me. The gulls have voted. Your mother has voted.” “I have,” says your mother."]}},
    {label:"“First, more jam. Then destiny.”",effect:function(){aff("Wren Halloway",1);aff("Elowen",1);
      return["“Priorities,” Wren says, passing the jam before you finish asking, the way she passes everything: early, and exactly where your hand was going to be."]}}
  ]}},
  {move:["mother",[[11.5,11.8]]],speed:1.4},
  {say:{who:"Elowen — your mother",text:"Gear up in the shops, read the board if you're feeling civic, mind the Tideclamps on the south beach. And Wren — bring him home in the same number of pieces. That's the whole of my asking."}},
  {say:{who:"Wren Halloway",text:"Same number of pieces, Elowen. Scout's honor. Southwest, captain — together, as always."}},
  {move:["wren",[[12.6,12.8],[12,13.8]]],speed:2.8},
  {move:["captain",[[12,12.6],[12,13.9]]],speed:2.8},
  {fn:function(){
      exitHome();
      P.x=37.5;P.y=45.2;P.dir="down";
      wrenNPC.x=36.4;wrenNPC.y=45.4;wrenNPC.dir="right";
      cam.x=42*TILE;cam.y=40*TILE;
    },cam:[42,40]},
  {move:["captain",[[42,44],[45.5,40],[45.5,34.5]]],speed:3.0},
  {fn:function(){wrenNPC.x=44.4;wrenNPC.y=35.3;wrenNPC.dir="right"},camFollow:true}
  ];
}
function playOpening(replay){
  playCutscene("opening",openingSteps(),function(){
    placeFollowers();updateObjective();
    toast("GULVANE HARBOR","Explore freely — shops around the plaza, message board on the dock road, the Gullwing home at the pier, and the south road when you're ready. Talk to Wren anytime.",5600);
  },function(){
    /* skip: wake in Gulvane, letter read, breakfast eaten */
    if(P.q&&P.q.scenes)P.q.scenes.introSeen=true;
    P.map="world";P.mode="foot";P.x=45.5;P.y=33.5;P.dir="down";
    placeFollowers();cam.x=P.x*TILE;cam.y=P.y*TILE;
  });
}
window.__introScene=function(){playOpening(false)};
document.addEventListener("click",function(e){
  var b=e.target&&e.target.closest?e.target.closest("[data-replay-intro]"):null;
  if(b){e.stopPropagation();e.preventDefault();playOpening(true)}
},true);

/* ---------- early-route cutscene beats ---------- */
function roadDeparture(){
  if(flag("roadDeparture"))return;
  setFlag("roadDeparture");
  var px=P.x,py=P.y;
  playCutscene("road-departure",[
    {fn:function(){wrenNPC.x=px+1.6;wrenNPC.y=py+.4;wrenNPC.dir="down"},
     cam:[px,py+5],emote:["wren","note"]},
    {move:["wren",[[px+.5,py+4.5]]],speed:3.4},
    {face:["wren","up"],emote:["wren","bang"]},
    {say:{who:"Wren Halloway",text:"South road, captain. Sothmere southwest, stones humming in G, crabs with the right of way. Scout's report: the road's clear, the kettle at the crossroads is kept, and you're doing the face."}},
    {say:{who:"You",text:"The face, apparently, is the one you make at the start of every road that matters. Wren has been reading it since you were both knee-high and stealing plums off the inn roof.",choice:[
      {label:"“Lead on, scout.”",effect:function(){aff("Wren Halloway",2);
        return["“Lead on,” she repeats, pleased in a way she'll deny at the kettle. She falls in half a step ahead — scout's place, where she can see trouble first and you can see her. That's the arrangement. That's always been the arrangement."]}},
      {label:"“Together, as always.”",effect:function(){aff("Wren Halloway",2);
        return["“Together,” she says, and bumps your shoulder with hers as she passes, hard enough to count as punctuation. The road unrolls south. Somewhere under it, very far down, something old is listening. It can wait until Sothmere."]}},
      {label:"“What face?”",effect:function(){aff("Wren Halloway",1);
        return["“That face. The captain face. It suits you.” She is already walking. “Come on. The stones won't hum themselves.”"]}}
    ]}},
    {camFollow:true,fn:function(){placeFollowers()}}
  ],function(){placeFollowers();updateObjective()},function(){placeFollowers()});
}
function marenMeeting(){
  if(flag("marenMeeting")||P.marenJoined)return;
  setFlag("marenMeeting");
  var px=P.x,py=P.y;
  playCutscene("maren-meeting",[
    {fn:function(){marenNPC.x=92.5;marenNPC.y=64.5;marenNPC.dir="down"},
     cam:[94,66]},
    {move:["maren",[[93.5,66.5],[px+1.8,py+.3]]],speed:2.7},
    {face:["maren","left"],emote:["maren","note"]},
    {say:{who:"Maren Quill",text:"Mind the step. Maren Quill — I keep the east light, and I chart the roads it can't reach. You're the Gullwing's captain. The lanterns gave you away; Tomas's work, I'd know it anywhere."}},
    {say:{who:"Wren Halloway",text:"Wren Halloway, scout and Orb-runner. This is the part where she shows you the chart with the honest blank in it, captain. It's a good chart. I've seen it. Twice. She keeps it in a tube like a secret."}},
    {say:{who:"Maren Quill",text:"Sothmere hums in G, Vharune's bells ring under water, and south of everything there's a ring of stones holding a light the marsh won't reflect. I've charted all of it and walked none of it. A keeper stays. That's the rule. ...It was the rule. Talk to me properly, captain, and we'll see about the rest."}},
    {camFollow:true,fn:function(){placeFollowers()}}
  ],function(){placeFollowers();updateObjective()},function(){placeFollowers()});
}
function hollowArrival(){
  if(flag("hollowArrival"))return;
  setFlag("hollowArrival");
  playCutscene("hollow-arrival",[
    {cam:[58,99.5],wait:1.0},
    {fn:function(){wrenNPC.x=P.x+1.5;wrenNPC.y=P.y+.3;wrenNPC.dir="down"},
     emote:["wren","bang"]},
    {say:{who:"The Hollow Crown",text:"Seven stones, no door — and a light standing in the ring that is not reflected in the marsh. The causeway pumps hum in G behind you, keeping time with something that is not the pumps."}},
    {say:{who:"Wren Halloway",text:"Scout's report, captain, and I want it noted I said this calmly: the light is looking at us. Not shining. Looking. Orb-runners have a rule about that, and the rule is 'let the captain go first.'"}},
    {say:{who:"You",text:"She says it lightly, and stands exactly where she always stands: half a step ahead, between you and the trouble, sling loose in her hand. Some arrangements don't need saying.",choice:[
      {label:"Step up beside her",effect:function(){aff("Wren Halloway",2);
        return["You step up beside her, shoulder to shoulder, the way you've stood at every strange shore since you were nine. “Together, then,” she says quietly. “As always.” The light in the ring does something that might, in a kinder physics, be called making room."]}},
      {label:"“Stay behind me, Wren.”",effect:function(){aff("Wren Halloway",1);
        return["“Behind you,” she repeats, in the tone of a woman filing this under 'captain, being a captain.' She moves half a step back. Exactly half. “Fine. But if it hums at you, I'm humming back.”"]}},
      {label:"Listen first",effect:function(){aff("Wren Halloway",1);
        return["You listen. Under the pumps, under the marsh, a note so low it's mostly a decision. Wren listens too, head cocked, scout-fashion. “G,” she says. “It's always G. One day it'll be a chord, and we'll be in it.”"]}}
    ]}},
    {camFollow:true,fn:function(){placeFollowers()}}
  ],function(){placeFollowers();updateObjective()},function(){placeFollowers()});
}
var triggerTick=0;
function triggerCheck(){
  if(!P.started||P.map!=="world"||P.mode!=="foot"||cutscene.active||uiOpen)return;
  if(!flag("roadDeparture")&&P.y>54&&P.y<62&&P.x>38&&P.x<50){roadDeparture();return}
  if(!flag("marenMeeting")&&!P.marenJoined&&dist(P.x,P.y,94,66)<9){marenMeeting();return}
  if(!flag("hollowArrival")&&P.shipTier>=3&&dist(P.x,P.y,58,99.5)<10.5){hollowArrival();return}
}

/* ---------- save migration + re-assert ---------- */
function reassertEast(){
  for(var k in laid){
    var p=k.split(","),x=+p[0],y=+p[1],rec=laid[k];
    var cur=tileAt(x,y);
    if(!isSeaT(rec.t)&&isSeaT(cur)){
      worldTiles[y][x]=rec.t;worldSolid[y][x]=rec.s;
    }
  }
  myProps2.forEach(function(o){
    if(o.x<-100)return;
    if(worldSolid[o.y]&&worldSolid[o.y][o.x]!=null)worldSolid[o.y][o.x]=true;
  });
  assertGates2();
}
if(typeof L.loadSaveCode==="function"){
  var _loadSave2=L.loadSaveCode;
  L.loadSaveCode=function(code){
    var want=null;
    try{
      var parts=String(code||"").trim().split(".");
      if(parts.length===3&&parts[0]==="LEV2"){
        var data=JSON.parse(decodeURIComponent(escape(atob(parts[1]))));
        if(data&&data.P)want={x:Number(data.P.x),y:Number(data.P.y),map:data.P.map};
      }
    }catch(e){}
    var ok=_loadSave2(code);
    if(!ok)return ok;
    reassertEast();
    if(want&&want.map==="world"&&want.x>=98&&want.x<150&&want.y>=50&&want.y<110&&
       !isSeaT(tileAt(Math.floor(want.x),Math.floor(want.y)))&&
       !worldSolid[Math.floor(want.y)][Math.floor(want.x)]){
      /* east saves wake where they slept, not at a western gate */
      P.map="world";P.mode="foot";P.x=want.x;P.y=want.y;
      placeFollowers();cam.x=P.x*TILE;cam.y=P.y*TILE;
    }
    if(P.map==="home"){
      mother.x=11.5;mother.y=10.2;
      if(!P.q.scenes.introSeen)P.q.scenes.introSeen=true;
    }
    if(P.map==="world"&&P.x>=98&&isSeaT(tileAt(Math.floor(P.x),Math.floor(P.y)))){
      /* a sailing save in the east wakes at the nearest town gate */
      var gates=[[115.5,96.5],[114.5,67.5],[86.5,88.5]];
      var best=gates[0],bd=1e9;
      gates.forEach(function(g){
        var d=dist(P.x,P.y,g[0],g[1]);if(d<bd){bd=d;best=g}
      });
      P.x=best[0];P.y=best[1];P.mode="foot";placeFollowers();
      cam.x=P.x*TILE;cam.y=P.y*TILE;
    }
    return ok;
  };
}
setInterval(function(){
  reassertEast();
  arrivalCheck();
  triggerCheck();
},700);
var lastTick2=performance.now();
setInterval(function(){
  var now=performance.now();
  var dt=Math.min(.1,(now-lastTick2)/1000);lastTick2=now;
  if(P.started&&!uiOpen&&!cutscene.active){
    raceTick(dt);travelerTick(dt);
  }
},100);

/* ---------- verification harness ---------- */
function bfs2(from,to){
  var seen={},q=[[Math.floor(from[0]),Math.floor(from[1])]];
  seen[q[0][0]+","+q[0][1]]=1;
  var tx=Math.floor(to[0]),ty=Math.floor(to[1]);
  while(q.length){
    var cur=q.shift(),x=cur[0],y=cur[1];
    if(x===tx&&y===ty)return true;
    var dirs=[[1,0],[-1,0],[0,1],[0,-1]];
    for(var i=0;i<4;i++){
      var nx=x+dirs[i][0],ny=y+dirs[i][1],k=nx+","+ny;
      if(seen[k]||nx<0||ny<0||nx>=MW||ny>=MH)continue;
      if(worldSolid[ny][nx])continue;
      seen[k]=1;q.push([nx,ny]);
    }
  }
  return false;
}
L.east={
  gates:GATES2,
  pathTest:function(){
    var plaza=[45.5,33.5];
    var dests={rimewatch:[122,96],vaultDoor:[126,90],rimeTower:[139,89],
      frozenLake:[131,103],kilnwatch:[122,68],emberDoor:[131,67],
      basaltTower:[140,63],causewayKettle:[111,82],galehaven:[124,116]};
    var out={frostOpen:frostOpen(),emberOpen:emberOpen()};
    Object.keys(dests).forEach(function(k){out[k]=bfs2(plaza,dests[k])});
    return out;
  },
  audit:function(){
    var wet={lamps:0,signs:0,trees:0,palms:0,crates:0,rocks:0};
    function chk(arr,key){
      arr.forEach(function(o){
        if(o.x>=98&&o.x<150&&o.y>=50&&o.y<110&&isSeaT(tileAt(o.x,o.y)))wet[key]++;
      });
    }
    chk(LAMPS,"lamps");chk(SIGNS,"signs");chk(TREES,"trees");
    chk(PALMS,"palms");chk(CRATES,"crates");chk(ROCKS,"rocks");
    return wet;
  }
};
L.cutscenes={
  play:playCutscene,
  replay:function(id){
    if(id==="opening")playOpening(true);
    else if(id==="road"){delete P.q.scenes.roadDeparture;roadDeparture()}
    else if(id==="maren"){delete P.q.scenes.marenMeeting;marenMeeting()}
    else if(id==="hollow"){delete P.q.scenes.hollowArrival;hollowArrival()}
  },
  state:function(){
    return{active:cutscene.active,id:cutscene.id,step:cutscene.i,
      map:P.map,x:+P.x.toFixed(2),y:+P.y.toFixed(2)};
  },
  skip:function(){endCutscene(true)}
};
L.version="wick-night-2-east-causeways-cutscenes";
})();
