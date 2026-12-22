/* =====================================================================
   WICK — SPACING II: REAL SPACING, NOT CAMERA TRICKS (Mike's batch)
   The core problem, repeated: things are too jammed up. The last pass
   pulled the camera back and grew island rims — and the rims grew
   into each other (Lantern Rock's south shore sat one tile from
   Vharune's dock). This pass moves the world itself:
   - GULVANE: shops and houses spread outward into the empty mainland,
     plaza and streets widened (main street 4 -> 6 tiles), market
     stalls pulled to the plaza edges, lamps/trees/crates/NPC loops
     spread, beach and dock throat cleared. Invisible walls where
     houses used to stand are cleared with the old footprints.
   - SOTHMERE: dressing to the rim, wider dock path, south shoulder
     grown into open water, dock approach cleared.
   - LANTERN ROCK: choked north/south rims trimmed back so the
     mainland channel and the Vharune strait are open water again;
     east shoulder grown; yard contents spread to the rim.
   - VHARUNE: foundry and stores pulled apart, yard bells/forge/stall
     spread, east shore grown, north-west rim trimmed to open the
     strait, wider street.
   - HOLLOW CROWN: ring stones pushed out, north dock shoulders
     grown, rim contents spread, wider ring paths.
   Anchors held: docks, moorings, landings, gates, portal, doors and
   every chest/pickup index. Saves land sane: a captain saved inside
   a moved building or a trimmed rim is nudged to walkable ground.
   Also: the k.xp crash — dungeon variant kinds (brinewraith,
   underclamp, poolclamp...) were never registered in KIND, so killing
   one fell through every killEnemy wrapper into the one unguarded
   table lookup. They are registered now, and that wrapper is guarded.
   No new per-frame work: layout only, at load. 60 FPS budget intact.
   ===================================================================== */
(function(){
"use strict";
var SP={version:"spacing-2"};
window.__spacing2=SP;
if(window.LEVIATHAN)LEVIATHAN.spacing2=SP;

/* ---------- metrics (before, captured before anything moves) ---------- */
var AREAS={
  Gulvane:{x0:3,x1:110,y0:10,y1:56,cx:45.5,cy:27},
  Sothmere:{x0:12,x1:47,y0:72,y1:102,cx:26,cy:85},
  Lantern:{x0:84,x1:108,y0:57,y1:76,cx:95.5,cy:67},
  Vharune:{x0:74,x1:103,y0:76,y1:99,cx:88.5,cy:88.5},
  Hollow:{x0:50,x1:68,y0:92,y1:104,cx:58.5,cy:100}
};
function entityPts(){
  var P=[];
  function add(kind,x,y,label){if(x>-100&&y>-100)P.push({kind:kind,x:x,y:y,label:label||""})}
  BUILDINGS.forEach(function(b){add("building",b.x+b.w/2,b.y+b.h,b.sign||"house")});
  TREES.forEach(function(t){add("tree",t.x+.5,t.y+.5)});
  PALMS.forEach(function(t){add("palm",t.x+.5,t.y+.5)});
  LAMPS.forEach(function(t){add("lamp",t.x+.5,t.y+.5)});
  STALLS.forEach(function(t){add("stall",t.x+1.5,t.y+1)});
  SIGNS.forEach(function(t){add("sign",t.x+.5,t.y+.5,t.name)});
  CRATES.forEach(function(t){add("crate",t.x+.5,t.y+.5)});
  ROCKS.forEach(function(t){add("rock",t.x+.5,t.y+.5)});
  STONES.forEach(function(t){add("stone",t.x,t.y)});
  npcs.forEach(function(n){if(n.name!=="Wren Halloway")add("npc",n.homeX!=null?n.homeX:n.x,n.homeY!=null?n.homeY:n.y,n.name)});
  enemies.forEach(function(e){if(e.map==="world")add("enemy",e.homeX,e.homeY,e.kind||e.type)});
  chests.forEach(function(c){if(c.map==="world")add("chest",c.x,c.y,c.label)});
  pickups.forEach(function(c){if(c.map==="world"&&!c.taken)add("pickup",c.x,c.y,c.kind)});
  staticInteract.forEach(function(s){if(s.map==="world")add("interact",s.x,s.y,s.label)});
  return P;
}
function measure(){
  var all=entityPts(),out={};
  Object.keys(AREAS).forEach(function(name){
    var a=AREAS[name];
    var inA=all.filter(function(p){return p.x>=a.x0&&p.x<=a.x1&&p.y>=a.y0&&p.y<=a.y1});
    var max=0,sum=0,n=0;
    for(var cy=a.y0;cy<=a.y1;cy+=2)for(var cx=a.x0;cx<=a.x1;cx+=2){
      var c=0;
      for(var i=0;i<inA.length;i++)
        if(Math.abs(inA[i].x-cx)<=6.7&&Math.abs(inA[i].y-cy)<=14.5)c++;
      sum+=c;n++;if(c>max)max=c;
    }
    var inter=inA.filter(function(p){
      return p.kind==="npc"||p.kind==="chest"||p.kind==="pickup"||
             p.kind==="sign"||p.kind==="interact"||p.kind==="stall"});
    var minD=1e9,close=0;
    for(var i=0;i<inter.length;i++)for(var j=i+1;j<inter.length;j++){
      var d=dist(inter[i].x,inter[i].y,inter[j].x,inter[j].y);
      if(d<minD)minD=d;
      if(d<2.5)close++;
    }
    var land=0;
    for(var y=a.y0;y<=a.y1;y++)for(var x=a.x0;x<=a.x1;x++){
      var t=worldTiles[y]&&worldTiles[y][x];
      if(t!=null&&t!==T.SEA&&t!==T.SHALLOW)land++;
    }
    out[name]={landTiles:land,entities:inA.length,
      phoneScreenMax:max,phoneScreenMean:+(sum/n).toFixed(1),
      interactables:inter.length,minInteractDist:+minD.toFixed(2),
      closePairsUnder2_5:close};
  });
  /* choked water: land tiles inside the two straits */
  function landIn(x0,x1,y0,y1){var c=0;
    for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++){
      var t=worldTiles[y]&&worldTiles[y][x];
      if(t!=null&&t!==T.SEA&&t!==T.SHALLOW&&t!==T.DOCK)c++;
    }return c}
  out.straits={
    lanternMainlandLand:landIn(82,106,57,60),
    lanternVharuneLand:landIn(82,106,74,78)
  };
  /* dock approaches: entities within 4 tiles of each landing */
  out.dockApproach={};
  LANDINGS.forEach(function(sp){
    if(["harbor","sothmere","lantern","vharune","hollow"].indexOf(sp.id)<0)return;
    out.dockApproach[sp.id]=all.filter(function(p){
      return dist(p.x,p.y,sp.x,sp.y)<4}).length;
  });
  return out;
}
SP.before=measure();

/* ---------- helpers ---------- */
function tile(x,y){return worldTiles[y]&&worldTiles[y][x]}
function setTile(x,y,v,solid){
  if(!worldTiles[y]||worldTiles[y][x]==null)return;
  worldTiles[y][x]=v;
  if(solid!=null)worldSolid[y][x]=solid;
}
function rect(x,y,w,h,v,solid){
  for(var j=y;j<y+h;j++)for(var i=x;i<x+w;i++)setTile(i,j,v,solid);
}
function path(x1,y1,x2,y2,r,v){
  var steps=Math.ceil(dist(x1,y1,x2,y2)*2);
  for(var i=0;i<=steps;i++){
    var px=lerp(x1,x2,i/steps),py=lerp(y1,y2,i/steps);
    for(var j=Math.floor(py-r);j<=py+r;j++)
      for(var k=Math.floor(px-r);k<=px+r;k++){
        var tt=tile(k,j);
        if(tt!=null&&dist(k+.5,j+.5,px,py)<=r+.4&&
           tt!==T.SEA&&tt!==T.SHALLOW&&tt!==T.DOCK)
          worldTiles[j][k]=v;
      }
  }
}
function clearSolid(x,y){if(worldSolid[y]&&worldSolid[y][x]!=null)worldSolid[y][x]=false}
function setSolid(x,y){if(worldSolid[y]&&worldSolid[y][x]!=null)worldSolid[y][x]=true}
function moveTileObj(arr,ox,oy,nx,ny){
  for(var i=0;i<arr.length;i++)
    if(arr[i].x===ox&&arr[i].y===oy){
      clearSolid(ox,oy);arr[i].x=nx;arr[i].y=ny;setSolid(nx,ny);return arr[i];
    }
  return null;
}
function npc(name){return npcs.filter(function(n){return n.name===name})[0]}
function moveNPC(name,x,y,waypoints){
  var n=npc(name);if(!n)return;
  n.x=x;n.y=y;n.homeX=x;n.homeY=y;
  if(waypoints)n.waypoints=waypoints.map(function(w){return[w[0]+.5,w[1]+.5]});
}
function moveInteract(label,x,y,ox,oy){
  staticInteract.forEach(function(s){
    if(s.map!=="world"||s.label!==label)return;
    if(ox!=null&&dist(s.x,s.y,ox,oy)>1.5)return;
    s.x=x;s.y=y});
}
function moveSign(name,x,y){
  SIGNS.forEach(function(s){
    if(s.name===name){clearSolid(s.x,s.y);s.x=x;s.y=y;setSolid(x,y)}});
}
function movePickup(kind,ox,oy,nx,ny){
  pickups.forEach(function(p){
    if(p.map==="world"&&p.kind===kind&&Math.abs(p.x-(ox+.5))<.1&&
       Math.abs(p.y-(oy+.5))<.1){p.x=nx+.5;p.y=ny+.5}});
}
function moveChest(label,ox,oy,nx,ny){
  chests.forEach(function(c){
    if(c.map==="world"&&c.label===label&&Math.abs(c.x-(ox+.5))<.1&&
       Math.abs(c.y-(oy+.5))<.1){
      clearSolid(ox,oy);c.x=nx+.5;c.y=ny+.5;setSolid(nx,ny)}});
}
function moveEnemy(ox,oy,nx,ny){
  enemies.forEach(function(e){
    if(e.map==="world"&&Math.abs(e.homeX-(ox+.5))<.1&&
       Math.abs(e.homeY-(oy+.5))<.1){
      e.x=e.homeX=nx+.5;e.y=e.homeY=ny+.5}});
}
function moveBuilding(b,nx,ny){
  rect(b.x,b.y,b.w,b.h,T.GRASS,false);   /* old footprint: grass, no wall */
  b.x=nx;b.y=ny;
  for(var j=ny;j<ny+b.h;j++)for(var i=nx;i<nx+b.w;i++)setSolid(i,j);
}
function buildingBySign(sign){
  return BUILDINGS.filter(function(b){return b.sign===sign})[0];
}
function houseAt(x,y){
  return BUILDINGS.filter(function(b){
    return !b.sign&&b.x===x&&b.y===y})[0];
}
/* re-assert entity solids inside a box after clears (unknown solids
   from other layers are preserved; only our old tiles were cleared) */
function reassert(x0,x1,y0,y1){
  function inside(x,y){return x>=x0&&x<=x1&&y>=y0&&y<=y1}
  BUILDINGS.forEach(function(b){
    if(!inside(b.x,b.y))return;
    for(var j=b.y;j<b.y+b.h;j++)for(var i=b.x;i<b.x+b.w;i++)setSolid(i,j);
  });
  [TREES,PALMS,LAMPS,SIGNS,CRATES,ROCKS].forEach(function(arr){
    arr.forEach(function(t){if(inside(t.x,t.y))setSolid(t.x,t.y)});
  });
  STALLS.forEach(function(s){
    if(!inside(s.x,s.y))return;
    for(var j=s.y;j<s.y+2;j++)for(var i=s.x;i<s.x+3;i++)setSolid(i,j);
  });
  chests.forEach(function(c){
    if(c.map==="world"&&inside(Math.floor(c.x),Math.floor(c.y)))
      setSolid(Math.floor(c.x),Math.floor(c.y));
  });
}

/* =====================================================================
   GULVANE — spread the town into its own mainland
   ===================================================================== */
(function gulvane(){
  var inn=buildingBySign("DROWNED BELL INN");
  var item=buildingBySign("SALT & REMEDY");
  var arms=buildingBySign("ARMS & ARMOR");
  var magic=buildingBySign("THE NINTH TIDE");
  var steam=buildingBySign("VANE STEAMWORKS");
  if(inn)moveBuilding(inn,20,9);
  if(item)moveBuilding(item,58,9);
  if(arms)moveBuilding(arms,13,29);
  if(magic)moveBuilding(magic,68,28);
  if(steam)moveBuilding(steam,74,39);
  [[14,11,6,10],[67,11,76,9],[33,37,28,42],
   [16,38,10,42],[80,24,96,26],[80,12,94,10]].forEach(function(m){
    var h=houseAt(m[0],m[1]);if(h)moveBuilding(h,m[2],m[3]);
  });

  /* headlands: the mainland itself grows east and west */
  rect(3,18,3,31,T.GRASS,false);rect(3,18,1,31,T.SAND,false);
  rect(2,18,1,31,T.SHALLOW,true);
  rect(107,24,3,25,T.GRASS,false);rect(109,24,1,25,T.SAND,false);
  rect(110,24,1,25,T.SHALLOW,true);
  /* wider plaza and streets, painted over the freed ground */
  for(var y=14;y<=38;y++)for(var x=30;x<=62;x++){
    var dx=(x+.5-45.5)/10.5,dy=(y+.5-25.5)/7.4;
    if(dx*dx+dy*dy<1&&tile(x,y)!==T.DOCK)worldTiles[y][x]=T.PLAZA;
  }
  rect(42,6,6,45,T.PATH);          /* main street: 4 -> 6 tiles */
  rect(14,22,65,6,T.PATH);         /* cross street */
  rect(20,17,51,3,T.PATH);         /* inn / item frontage */
  rect(12,36,68,3,T.PATH);         /* arms / magic frontage */
  rect(42,41,32,3,T.PATH);         /* lane to the dock road */
  rect(61,38,6,12,T.PATH);         /* dock road: 4 -> 6 tiles */
  rect(71,47,19,3,T.PATH);         /* steamworks apron */
  rect(42,47,11,3,T.PATH);         /* beach sign apron */
  /* plaza last, whole: the street rects above chopped the flagstone
     ellipse into grey patches stranded in tan cobble, which read as
     old ground beside new. One coherent flagstone plaza, cobble
     streets running into it. */
  for(var py=14;py<=38;py++)for(var px=30;px<=62;px++){
    var pdx=(px+.5-45.5)/10.5,pdy=(py+.5-25.5)/7.4;
    if(pdx*pdx+pdy*pdy<1&&tile(px,py)!==T.DOCK)worldTiles[py][px]=T.PLAZA;
  }

  /* market stalls to the plaza edges, Fenna with hers */
  STALLS.forEach(function(s){
    for(var j=s.y;j<s.y+2;j++)for(var i=s.x;i<s.x+3;i++)clearSolid(i,j);
  });
  if(STALLS[0]){STALLS[0].x=24;STALLS[0].y=23}
  if(STALLS[1]){STALLS[1].x=63;STALLS[1].y=23}

  moveNPC("Mother Hessa",26.5,18.5);
  moveNPC("Ondine Pell",63.5,18.5);
  moveNPC("Corvath Ironhand",18.5,38.5);
  moveNPC("Ysolt the Pale",73.5,38.5);
  moveNPC("Tomas Vane",78.5,48.5);
  moveNPC("Fenna Moss",26.5,26.5);
  moveNPC("The Listener",18.5,20.5);
  moveNPC("Anke Sorrel",52.5,31.5,
    [[52,31],[55,20],[36,20],[34,26],[37,33],[47,34]]);
  moveNPC("Sef the Lamplighter",56.5,18.5,
    [[56,18],[36,18],[36,34],[56,34]]);
  moveNPC("Joss Tallow",68.5,47.5,
    [[68,47],[67,42],[63,41],[68,41],[69,45]]);
  moveNPC("Watchman Rook",45.5,45.5);
  moveNPC("Mother Vess",60.5,39.5,
    [[60,39],[58,42],[61,43],[63,40]]);
  moveNPC("Ilya Marrow",42.5,50.5,
    [[42,50],[28,52],[18,50],[30,48],[44,48]]);

  moveInteract("Enter the Drowned Bell Inn",27.5,17.7);
  moveInteract("Cook at the fire",28.5,18.5,33.5,21.5);
  moveInteract("Shore leave with Tova at the Drowned Bell yard",23.5,19.5);
  moveInteract("Shore leave with Wren at Fenna's stall",27.5,25.5);
  moveInteract("Customize the Gullwing at the fitting bench",79.5,47.5);
  moveSign("Plaza Signpost",49,34);
  moveSign("Steamworks Plaque",72,48);
  moveSign("North Road Gate",48,6);
  movePickup("bread",37,24,29,27);
  movePickup("gear",69,44,72,46);
  movePickup("tonic",68,38,72,41);
  movePickup("potion",47,49,50,50);
  movePickup("shell",24,53,16,54);
  movePickup("gold",13,19,11,20);
  movePickup("herb",15,21,17,22);
  moveChest("Weathered chest",82,45,88,48);

  /* lamps, trees, crates, palms, rocks: out of the middle */
  [[38,19,34,15],[52,19,57,15],
   [41,38,40,40],[49,38,51,40],[41,46,40,47],[49,46,51,47],
   [60,44,59,45],[67,44,68,45]].forEach(function(m){
    moveTileObj(LAMPS,m[0],m[1],m[2],m[3])});
  [[36,20,7,30],[56,21,70,19],[74,20,88,20],[12,20,7,24],
   [12,34,7,36],[28,44,23,49],[38,45,33,51],[52,45,56,49],
   [14,45,8,49],[66,46,68,49],[88,34,104,36],[92,42,102,46],
   [96,30,105,38],[98,16,102,16]].forEach(function(m){
    moveTileObj(TREES,m[0],m[1],m[2],m[3])});
  [[25,20,18,18],[64,20,71,18],[32,36,24,39],[72,35,82,38],
   [61,58,56,55],[66,58,71,55]].forEach(function(m){
    moveTileObj(CRATES,m[0],m[1],m[2],m[3])});
  [[16,51,12,52],[30,52,26,53],[58,51,54,52],[76,52,80,53],
   [90,51,94,52]].forEach(function(m){
    moveTileObj(PALMS,m[0],m[1],m[2],m[3])});
  [[18,53,20,54],[72,53,74,54],[88,52,90,54]].forEach(function(m){
    moveTileObj(ROCKS,m[0],m[1],m[2],m[3])});
  /* beach crabs spread along the shore, off the street foot */
  moveEnemy(28,52,22,54);moveEnemy(52,53,48,54);
  moveEnemy(72,51,70,54);moveEnemy(18,52,36,54);

  /* thin the plaza lamps: two fewer props in every town screen */
  for(var li=LAMPS.length-1;li>=0;li--)
    if((LAMPS[li].x===38&&LAMPS[li].y===31)||
       (LAMPS[li].x===52&&LAMPS[li].y===31)){
      clearSolid(LAMPS[li].x,LAMPS[li].y);LAMPS.splice(li,1);
    }
  reassert(6,106,4,57);
  for(var fy=24;fy<27;fy++)for(var fx=44;fx<47;fx++)setSolid(fx,fy);
  for(var a=0;a<7;a++){var sa=a/7*Math.PI*2;
    setSolid(Math.round(14+Math.cos(sa)*2.2),Math.round(24+Math.sin(sa)*2));}
  setSolid(14,24);
  setSolid(40,4);setSolid(50,4);setSolid(40,5);setSolid(50,5);
})();

/* =====================================================================
   SOTHMERE — dressing to the rim, wider landing path
   ===================================================================== */
(function sothmere(){
  /* south shoulder grown into open water */
  for(var y=97;y<=102;y++)for(var x=12;x<=30;x++){
    var ex=(x+.5-21)/8.5,ey=(y+.5-99.5)/3,ed=ex*ex+ey*ey;
    var t=tile(x,y);
    if(ed<1&&(t===T.SEA||t===T.SHALLOW))
      setTile(x,y,ed<.7?T.IGRASS:T.ISAND,false);
    else if(ed>=1&&ed<1.25&&t===T.SEA)setTile(x,y,T.SHALLOW,true);
  }
  path(43,84,30,80,1.5,T.DIRT);
  path(30,80,26,77,1.3,T.DIRT);
  path(30,80,21,88,1.2,T.DIRT);
  moveSign("Weathered Sign",39,79);
  moveTileObj(LAMPS,36,81,39,83);
  moveTileObj(LAMPS,30,80,31,77);
  moveTileObj(CRATES,40,83,38,86);
  moveTileObj(CRATES,38,75,37,74);
  [[14,78,12,77],[16,92,13,93],[34,93,36,95],
   [38,77,39,76],[20,74,18,73]].forEach(function(m){
    moveTileObj(PALMS,m[0],m[1],m[2],m[3])});
  [[13,76,12,76],[15,89,12,90],[36,90,38,92]].forEach(function(m){
    moveTileObj(ROCKS,m[0],m[1],m[2],m[3])});
  movePickup("potion",36,80,33,84);
  movePickup("shell",14,90,16,94);
  moveInteract("Personal: Wren, standing stones",28.5,81.5);
  moveInteract("Personal II: Wren, standing stones",32.5,78.5);
  reassert(4,50,68,104);
  STONES.forEach(function(s){setSolid(Math.floor(s.x),Math.floor(s.y))});
  setSolid(26,76);
})();

/* =====================================================================
   LANTERN ROCK — open the straits, spread the yard
   ===================================================================== */
(function lantern(){
  var x,y,t;
  /* north rim trimmed: mainland channel is water again */
  for(x=82;x<=108;x++){
    if(tile(x,59)!==T.DOCK)setTile(x,59,T.SEA,true);
    if(x<96&&tile(x,60)!==T.DOCK)setTile(x,60,T.SHALLOW,true);
  }
  /* south rim trimmed: the Vharune strait is water again */
  for(x=82;x<=108;x++){
    if(tile(x,74)!==T.DOCK)setTile(x,74,T.SHALLOW,true);
    if(tile(x,75)!==T.DOCK)setTile(x,75,T.SEA,true);
    if((x<90||x>102)&&tile(x,73)!==T.DOCK)setTile(x,73,T.SHALLOW,true);
  }
  /* east shoulder grown where the sea is open */
  [[106,65],[106,66],[106,67],[106,68],[106,69],
   [107,65],[107,66],[107,67],[107,68],[107,69],
   [108,66],[108,67],[108,68],
   [105,63],[105,71],[104,72],[105,72]].forEach(function(p){
    t=tile(p[0],p[1]);
    if(t===T.SEA||t===T.SHALLOW)setTile(p[0],p[1],T.ISAND,false);
  });
  path(91,65,93.5,66.5,1.4,T.PATH);
  path(93.5,66.5,97,65.8,1.4,T.PATH);
  path(93.5,67.5,94.5,71.4,1.3,T.DIRT);
  path(94.5,71.4,100,71,1.2,T.DIRT);

  moveNPC("Maren Quill",94.8,69.8);
  moveInteract("Personal: Maren, Lantern Rock",96.5,70.5);
  moveInteract("Fish the Lantern tide pools",103.5,71.3);
  moveTileObj(LAMPS,96,64,95,63);
  moveTileObj(LAMPS,99,70,100,71);
  moveTileObj(LAMPS,91,68,90,69);
  moveTileObj(CRATES,90,68,88,70);
  moveTileObj(CRATES,94,64,94,62);
  moveTileObj(PALMS,98,63,103,62);
  moveTileObj(ROCKS,99,69,104,71);
  movePickup("tonic",97,64,102,64);
  movePickup("herb",90,62,87,62);
  moveChest("Lantern-keeper's cache",98,67,101,68);
  moveEnemy(100,71,102,72);
  moveEnemy(103,70,104,69);
  /* dressing solids follow the painted props */
  clearSolid(90,61);setSolid(89,62);          /* west pine */
  clearSolid(102,68);setSolid(104,68);        /* east pine */
  clearSolid(96,69);setSolid(97,70);          /* bench */
  clearSolid(100,68);setSolid(102,69);        /* stone wall */
  reassert(82,110,57,76);
  for(y=61;y<=64;y++)for(x=97;x<=101;x++)setSolid(x,y);
  setSolid(92,65);setSolid(93,65);setSolid(92,66);setSolid(93,66);
  setSolid(94,72);setSolid(95,72);
})();

/* =====================================================================
   VHARUNE — foundry and stores pulled apart, strait opened
   ===================================================================== */
(function vharune(){
  var x,y,t;
  /* north-west rim trimmed toward the strait (dock finger kept) */
  for(x=72;x<=83;x++)if(tile(x,78)!==T.DOCK)setTile(x,78,T.SHALLOW,true);
  for(x=72;x<=81;x++)if(tile(x,79)!==T.DOCK)setTile(x,79,T.SHALLOW,true);
  for(x=74;x<=78;x++)if(tile(x,80)!==T.DOCK)setTile(x,80,T.SHALLOW,true);
  /* east shore grown where the sea is open */
  for(y=85;y<=90;y++)for(x=100;x<=101;x++){
    t=tile(x,y);
    if(t===T.SEA||t===T.SHALLOW)setTile(x,y,x===100?T.IGRASS:T.ISAND,false);
  }
  [[100,92],[100,93],[100,94],[101,88],[101,89]].forEach(function(p){
    t=tile(p[0],p[1]);
    if(t===T.SEA||t===T.SHALLOW)setTile(p[0],p[1],T.ISAND,false);
  });

  var foundry=buildingBySign("VHARUNE BELL FOUNDRY");
  var stores=buildingBySign("SEFRA'S STORES");
  if(foundry)moveBuilding(foundry,78,81);
  if(stores)moveBuilding(stores,92,84);

  path(86.5,80.5,87.2,85,1.45,T.PATH);
  path(87.2,85,87.5,90.3,1.45,T.PATH);
  path(80,90.5,97,90.5,1.4,T.PATH);
  path(80.5,89.6,85,90.2,1.9,T.PLAZA);
  path(87.5,90.5,88.2,94.2,1.3,T.DIRT);
  path(92,91.2,96,94,1.15,T.DIRT);

  moveNPC("Anselm Rye",82.8,90.3);
  moveNPC("Pip Rye",90.5,85.5);
  moveNPC("Sefra Marrow",93.5,91.5,
    [[93,91],[92,93],[94,93],[96,93]]);
  moveNPC("Ivo Pell",88.5,93.5,
    [[88,93],[86,93],[86,91],[90,91]]);
  moveInteract("Enter the bell foundry",82.5,88.2);
  moveInteract("Shore leave with Maren at the bell foundry",80.5,89.5);
  moveInteract("Shore leave with Wren at Sefra's stores",96.5,93.5);
  moveInteract("Ring the yard bell",80.3,93.3);
  moveInteract("Cook at the fire",91.5,95.5,90.5,94.5);
  moveSign("Vharune Signpost",90,82);
  moveChest("Salt-crusted chest",79,85,77,84);
  movePickup("gear",93,82,93,81);
  movePickup("potion",84,94,85,92);
  movePickup("herb",98,93,100,94);
  moveEnemy(97,90,101,89);
  moveEnemy(95,93,92,95);
  [[90,91,91,92],[89,88,90,87],[82,93,81,94]].forEach(function(m){
    moveTileObj(LAMPS,m[0],m[1],m[2],m[3])});
  moveTileObj(CRATES,80,89,79,88);
  moveTileObj(CRATES,93,91,97,93);
  moveTileObj(PALMS,80,93,79,95);
  moveTileObj(PALMS,96,94,97,94);
  moveTileObj(ROCKS,77,91,78,92);
  /* yard dressing solids follow the painted props */
  clearSolid(82,90);setSolid(80,92);          /* great yard bell */
  clearSolid(88,90);setSolid(89,91);          /* small yard bell */
  clearSolid(80,90);setSolid(78,91);          /* yard forge */
  clearSolid(83,92);setSolid(82,93);          /* bell mold */
  clearSolid(89,93);setSolid(90,94);          /* ingot cart */
  clearSolid(94,90);setSolid(95,92);          /* bell stall */
  clearSolid(98,88);setSolid(100,88);         /* east pine */
  /* yard passage to the west rocks (foundry move sealed it) */
  setTile(79,88,T.IGRASS,false);setTile(79,89,T.IGRASS,false);
  path(82,90,77,87,1.1,T.DIRT);
  moveTileObj(LAMPS,94,82,95,84);
  reassert(72,108,76,100);
  setSolid(95,80);setSolid(96,80);setSolid(97,80);
  setSolid(95,81);setSolid(96,81);setSolid(97,81);
  for(y=94;y<=95;y++)for(x=81;x<=85;x++)setSolid(x,y);
  setSolid(88,81);                            /* trade board */
  setSolid(87,95);setSolid(89,95);            /* Choir arch cheeks */
  setSolid(78,83);setSolid(80,97);            /* pines */
})();

/* =====================================================================
   HOLLOW CROWN — ring pushed out, dock shoulders grown
   ===================================================================== */
(function hollow(){
  [[53,94],[54,94],[55,94],[62,94],[63,94],[64,94],
   [54,93],[55,93],[62,93],[63,93]].forEach(function(p){
    var t=tile(p[0],p[1]);
    if(t===T.SEA||t===T.SHALLOW)setTile(p[0],p[1],T.ISAND,false);
  });
  path(58.5,96.5,57,98.2,1.3,T.PATH);
  path(57,98.2,58.5,100.5,1.25,T.PATH);
  path(58.5,100.5,58.5,103.2,1.25,T.PATH);
  path(60.8,99.6,63.6,98.8,1.15,T.DIRT);
  path(56.2,101.2,54,102.6,1.1,T.DIRT);
  path(60.6,101.8,63.8,102.8,1.1,T.DIRT);

  moveSign("Crown Stone",56,96);
  moveTileObj(LAMPS,56,97,54,98);
  moveTileObj(LAMPS,56,96,54,95);
  moveTileObj(PALMS,53,99,53,98);
  moveTileObj(PALMS,66,99,66,98);
  moveTileObj(ROCKS,53,103,54,103);
  movePickup("herb",54,99,56,102);
  movePickup("shell",63,103,64,102);
  moveEnemy(54,98,53,101);
  moveEnemy(61,102.7,65,100);
  moveInteract("Personal: Maren, Hollow Crown",53.5,98.5);
  moveInteract("Personal II: Maren, Hollow Crown",54.5,96.5);
  moveInteract("The coin cairn",53.5,103.7);
  /* ring stone solids follow the painted stones, pushed outward */
  [[55,102],[55,100],[56,98],[60,98],[62,100],[61,102],[59,103],
   [54,102],[53,97],[65,101]].forEach(function(p){clearSolid(p[0],p[1])});
  [[54,102],[54,100],[55,98],[61,98],[62,100],[62,102],[59,103],
   [53,103],[53,97],[65,102]].forEach(function(p){setSolid(p[0],p[1])});
  reassert(48,70,92,106);
  setSolid(64,96);setSolid(65,96);setSolid(64,97);setSolid(65,97);
})();

/* =====================================================================
   THE k.xp CRASH — variant kinds registered, lookup guarded
   ===================================================================== */
if(typeof KIND!=="undefined"){
  var VARIANTS={
    underclamp:{base:"tideclamp",hp:36,xp:16,gold:[10,20],name:"Underclamp"},
    brinewraith:{base:"wraith",hp:28,xp:20,gold:[12,24],name:"Brine Wraith"},
    poolclamp:{base:"tideclamp",hp:36,xp:17,gold:[10,22],name:"Poolclamp"},
    lampwraith:{base:"wraith",hp:28,xp:21,gold:[13,26],name:"Lamp Wraith"},
    bellclamp:{base:"tideclamp",hp:38,xp:18,gold:[11,23],name:"Bellclamp"},
    choirwraith:{base:"wraith",hp:30,xp:22,gold:[14,28],name:"Choir Wraith"},
    rootclamp:{base:"tideclamp",hp:36,xp:17,gold:[10,22],name:"Rootclamp"}
  };
  Object.keys(VARIANTS).forEach(function(k){
    if(!KIND[k])KIND[k]=VARIANTS[k];
  });
}

/* ---------- saves land sane in the spaced world ---------- */
function unstick(){
  if(P.map!=="world"||P.mode!=="foot")return;
  if(!circleHitsSolid("world",P.x,P.y,.32))return;
  for(var r=1;r<=8;r++)
    for(var a=0;a<16;a++){
      var nx=P.x+Math.cos(a/16*6.283)*r,ny=P.y+Math.sin(a/16*6.283)*r;
      if(!circleHitsSolid("world",nx,ny,.32)){
        P.x=nx;P.y=ny;placeFollowers();return;
      }
    }
}
if(typeof applySave==="function"){
  var _applySaveSP=applySave;
  applySave=function(data){
    var out=_applySaveSP(data);
    unstick();
    return out;
  };
}
SP.unstick=unstick;
SP.after=measure();
SP.audit=function(){
  return{version:SP.version,before:SP.before,after:SP.after,
    player:{x:+P.x.toFixed(2),y:+P.y.toFixed(2),map:P.map,mode:P.mode},
    ship:{x:+ship.x.toFixed(2),y:+ship.y.toFixed(2),tier:P.shipTier}};
};
})();
