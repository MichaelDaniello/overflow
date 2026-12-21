/* Leviathan game script 017 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion IV, continued — Cindermere Coast, beyond Frostmere */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function hasOrb4(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function emberUnlocked(){
  return P.shipTier>=3&&(P.q.vaultDone||flag("emberVisited"));
}
var EMBER={x:128,y:69,rx:12.5,ry:9};
(function carveCindermere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-EMBER.x)/EMBER.rx,ey=(y+.5-EMBER.y)/EMBER.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* the lava pool east, the hot spring southwest */
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var lx=(x+.5-137)/3.2,ly=(y+.5-68)/2.2;
    if(lx*lx+ly*ly<1)worldTiles[y][x]=T.SHALLOW;
    var sx=(x+.5-119)/2.6,sy=(y+.5-74)/1.9;
    if(sx*sx+sy*sy<1)worldTiles[y][x]=T.SHALLOW;
  }
  stamp(worldTiles,112,66,5,5,T.DOCK);                 /* west landing */
  stampPath(worldTiles,115,67,123,68,1.1,T.DIRT);
  stampPath(worldTiles,123,68,128,68,1,T.DIRT);        /* plaza to volcano path */
  stampPath(worldTiles,128,68,131,67,1,T.DIRT);        /* to the Emberdeep door */
  stampPath(worldTiles,123,68,123,75,1,T.DIRT);        /* south to inn & spring */
  stampPath(worldTiles,126,73,133,74,1,T.DIRT);        /* east shore */
  stampPath(worldTiles,133,74,136,75,1,T.DIRT);        /* east coffer */
  stampPath(worldTiles,127,64,125,61,1,T.DIRT);        /* north cache */
  stampPath(worldTiles,123,75,120,76,1,T.DIRT);        /* pepper garden */
  BUILDINGS.push(
    {x:120,y:63,w:7,h:5,wall:"#f7e8d2",roof:"#b8482f",roofD:"#96402a",
     sign:"SELLA'S KILNFORGE",signBg:"#6e3426",chimney:true,door:"#5e3426"},
    {x:120,y:70,w:7,h:5,wall:"#fff2d8",roof:"#e07a3a",roofD:"#bc5c32",
     sign:"THE ASHEN REST",signBg:"#7a4426",awning:"#e07a3a",chimney:true,door:"#7a4a28"},
    {x:129,y:71,w:6,h:4,wall:"#f2f7e2",roof:"#58a84a",roofD:"#427a38",
     sign:"JUNA'S KITCHEN",signBg:"#2e5a2c",awning:"#58a84a",door:"#4a6e3a"});
  for(y=56;y<83;y++)for(x=108;x<145;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[114,67],[117,68],[123,68],[126,69],[128,68],[131,67],[123,75],
    [131,75],[117,65],[115,70],[136,75],[125,61],[120,76],[133,74],[123,69]];
  for(y=61;y<78;y++)for(x=116;x<141;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*4.7,y*6.1)>.68){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.4,s:.95+hash2(y,x)*.4,ember:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=59;y<80;y++)for(x=110;x<143;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  LAMPS.push({x:118,y:66},{x:126,y:67},{x:132,y:70},{x:124,y:74});
  LAMPS.slice(-4).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:118,y:70,barrel:true},{x:128,y:70,barrel:false},{x:135,y:73,barrel:true});
  CRATES.slice(-3).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:134,y:63,s:1.4,ember:true},{x:130,y:61,s:1.2,ember:true},
             {x:138,y:72,s:1.3,ember:true},{x:117,y:73,s:1.1,ember:true});
  ROCKS.slice(-4).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:116,y:64,lean:.16},{x:139,y:76,lean:-.14});
  worldSolid[64][116]=true;worldSolid[76][139]=true;
  SIGNS.push({x:117,y:68,name:"Cindermere Board",lines:[
    "CINDERMERE COAST — KILNWATCH",
    "Kilnforge north, Ashen Rest south, Juna's kitchen east, the Emberdeep below Mount Cinder. Mind the vents: the mountain breathes in — ash, ember, flame, heart.",
    "— S. Brand. Visitors who can stand the heat get the good prices."]});
  worldSolid[68][117]=true;
  SIGNS.push({x:130,y:66,name:"Vent Stones",lines:[
    "THE EMBERDEEP",
    "Four vents keep the door: ash, ember, flame, heart — the order the mountain breathes in. Stoke them true below, and take only what the fire gives back."]});
  worldSolid[66][130]=true;
  worldSolid[66][132]=true;                            /* Emberdeep door (interact) */
  function reachable(tx,ty){
    var seen={},q=[[114,67]];seen["114,67"]=1;
    while(q.length){
      var c=q.pop();
      if(c[0]===tx&&c[1]===ty)return true;
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
        var nx=c[0]+d[0],ny=c[1]+d[1],k=nx+","+ny;
        if(nx<0||ny<0||nx>=MW||ny>=MH||seen[k]||worldSolid[ny][nx])return;
        seen[k]=1;q.push([nx,ny]);
      });
    }
    return false;
  }
  [[123,68],[131,67],[123,75],[131,75],[136,75],[125,61],[120,76],[117,65]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(114,tg[0]);cx<=Math.max(114,tg[0]);cx++)
        if(worldTiles[68][cx]!==T.SEA&&worldTiles[68][cx]!==T.SHALLOW)worldSolid[68][cx]=false;
      for(var cy=Math.min(68,tg[1]);cy<=Math.max(68,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].ember&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[66][132]=true;
})();
/* harbor board learns the newest shore, in-world */
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board: past Frostmere the ember current runs warm. Crews that have thawed the Vault may try for the Cindermere Coast, northeast. Chart's in your menu, captain. Press C.");

/* ---------- the Emberdeep ---------- */
MAPS.kiln=makeCavern(40,30,
  [[16,23,8,6],[11,13,18,9],[3,5,11,8],[26,5,11,8],[16,2,8,7],
   [19,20,2,4],[7,11,2,5],[7,15,5,2],[30,11,2,5],[28,15,5,2],[19,7,2,7]],
  [[11,17,18,1,T.DWATER],[19,17,2,1,T.BRIDGE],[16,3,8,2,T.DWATER],[19,3,2,2,T.BRIDGE]],
  [[14,14],[25,14],[14,20],[25,20],[5,7],[11,7],[28,7],[34,7]]);
MAP_TORCHES.kiln=[[17,24],[22,24],[12,14],[27,14],[12,20],[27,20],[4,6],[12,6],[27,6],[35,6],[17,3],[22,3]];

/* ---------- Cindermere folk ---------- */
addNPC({name:"Sella Brand",role:"Forgemaster · Kilnwatch",x:123,y:69,action:"shop:kilnforge",
  look:{skin:"#b8895e",hair:"#2a2118",headband:"#e0452f",tunic:"#8a4a3a",pants:"#4a3826",apron:"#5e4630",satchel:true},
  lines:["Sella Brand. I fold volcanic glass into bell-metal and the metal complains in a warmer key than Mira Skerry's. Emberglass, we call it. Sisters in trade, rivals in everything else.",
    "The Emberdeep below Mount Cinder keeps the best of it — a blade, and an Orb the color of a coal remembering fire. Four vents guard them: ash, ember, flame, heart. In that order, captain. The mountain breathes in, and so should you."]});
addNPC({name:"Tamsin Vale",role:"Innkeeper · The Ashen Rest",x:123,y:76,action:"shop:ashenrest",
  look:{skin:"#e8c49a",hair:"#8a4a2e",bun:true,tunic:"#e07a3a",skirt:"#b85a3a",apron:"#fff2d8"},
  lines:["Tamsin Vale. Beds, broth, and the hot spring out back — the spring fixes what the mountain breaks, and the broth fixes the rest.",
    "Mind you don't go listening at the vent stones after dark. Some guests swear the mountain breathes in its sleep. I tell them it's the tide in the lava. Mostly I believe that."]});
addNPC({name:"Juna Emberly",role:"Cook · Juna's Kitchen Garden",x:131,y:76,
  look:{skin:"#c98f66",hair:"#3a2c20",bun:true,tunic:"#58a84a",skirt:"#427a38",apron:"#fff2d8"},
  lines:["Juna Emberly. Peppers, herbs, and strong opinions about both. A crew that eats together sails together — that's not a saying, that's logistics.",
    "Bring me fish and a cook-fire and I'll teach the fire manners. Grilled silverfin for the sword arm, chowder for the ribs, emberkoi skewers for courage. Eat before the dungeon, captain. Always before."]});
addNPC({name:"Nils Ash",role:"Fisher · Kilnwatch dock",x:117,y:65,rod:true,
  look:{skin:"#d8a878",hair:"#d8d2c2",bald:true,beard:true,hat:"#b85a3a",tunic:"#4a7a8a",pants:"#4a4238"},
  lines:["Nils Ash. I fish the dock, the spring, and anywhere the water holds still long enough to lie to me. Emberkoi in the spring, silverfin off the pier, gloomfish after dark if you're patient and polite.",
    "Old Pell in Gulvane taught me the rod when I was small enough to be bait. If he hasn't given you his spare yet, ask him. Or buy mine — I keep spares for captains."]});
addNPC({name:"Odessa Rusk",role:"Captain · the Polite Knife",x:115,y:70,lantern:true,
  look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true},
  lines:["Captain Odessa Rusk, of the Polite Knife. Tolls, races, rescues, duels — the sea keeps introducing us, Gullwing. One begins to suspect it has plans."]});

/* ---------- Cindermere foes & treasure (appended: old save indices hold) ---------- */
var EMBER_KIND={
  cinderclamp:{hp:88,xp:40,gold:[24,44],name:"Cinderclamp"},
  ashwing:{hp:74,xp:44,gold:[26,46],name:"Ashwing"},
  magmabrute:{hp:170,xp:64,gold:[40,68],name:"Magmaback Brute"},
  kilnwarden:{hp:430,xp:220,gold:[260,320],name:"The Ember Warden"}
};
function addEmber(kind,map,x,y,scale){
  var base=(kind==="ashwing"||kind==="kilnwarden")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(EMBER_KIND[kind].hp*(scale||1));
  return e;
}
addEmber("cinderclamp","world",136,74,1.1);
addEmber("cinderclamp","world",124,77,1.05);
addEmber("ashwing","world",133,61,1.1);
addEmber("magmabrute","world",135,71,1.3);
addEmber("cinderclamp","kiln",24,15,1.2);
addEmber("ashwing","kiln",8,9,1.2);
addEmber("ashwing","kiln",32,9,1.2);
addEmber("magmabrute","kiln",19,11,1.35);
var kilnWarden=addEmber("kilnwarden","kiln",18,8,2.0);
addChest("world",137,75,{gold:210},"Ash-crusted coffer");
addChest("world",125,61,{item:"elixir",amount:1},"Kilnwatch cache");
addChest("kiln",8,7,{gear:"emberglass"},"Emberglass reliquary");
addChest("kiln",31,7,{gold:280},"Fire-offering coffer");
addChest("kiln",19,3,{orb:"cinder"},"Cinder reliquary");
addPickup("emberpepper","world",120,76,2);
addPickup("emberpepper","world",121,76,2);
addPickup("potion","world",116,66,1);
addPickup("potion","kiln",12,20,1);
addPickup("tonic","kiln",27,20,1);
addPickup("emberpepper","kiln",20,25,1);

/* ---------- landing, the ember current gate, vents ---------- */
LANDINGS.push({id:"cindermere",label:"Land on the Cindermere Coast",verb:"LAND",
  x:114.5,y:67.5,dir:"right",shipX:110.5,shipY:67.5,heading:Math.PI,music:.66,
  toast:"Ashore on the Cindermere Coast",sub:"Kiln smoke, pepper gardens, and a mountain breathing in."});
var _shipLocation4=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,110.5,67.5)<3)
    return"Moored at the Cindermere Coast landing";
  return _shipLocation4();
};
var EMBER_GATE={x:128,y:69,r:26,tier:5,name:"the Cindermere Coast",
  why:"The ember current sets her back like a warm hand on the bow. Past Frostmere the chart is blank until the Thawing Vault has been sounded true — Tova charts the warm channel only for a crew that has thawed the cold one."};
SEA_GATES.push(EMBER_GATE);
var _updateSailing4=updateSailing;
updateSailing=function(dt){
  var gi=SEA_GATES.indexOf(EMBER_GATE);
  if(emberUnlocked()&&gi>=0)SEA_GATES.splice(gi,1);
  if(!emberUnlocked()&&gi<0)SEA_GATES.push(EMBER_GATE);
  _updateSailing4(dt);
  /* outward-only ember clamp: the generic gate clamp can wedge against
     Lantern Rock's east shore, so find a navigable point on the circle
     and only ever push the Gullwing out, never pull her in */
  if(!emberUnlocked()){
    var dx=ship.x-EMBER_GATE.x,dy=ship.y-EMBER_GATE.y;
    var d=Math.sqrt(dx*dx+dy*dy);
    if(d<EMBER_GATE.r){
      var base=Math.atan2(dy,dx),placed=false;
      for(var oi=0;oi<=16&&!placed;oi++){
        var offs=oi===0?[0]:[oi*.09,-oi*.09];
        for(var oj=0;oj<offs.length;oj++){
          var a=base+offs[oj];
          var bx=clamp(EMBER_GATE.x+Math.cos(a)*EMBER_GATE.r,3.5,144.5);
          var by=clamp(EMBER_GATE.y+Math.sin(a)*EMBER_GATE.r,55.5,120.5);
          if(!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
        }
      }
      if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
    }
  }
};
var _landAt4=landAt;
landAt=function(sp){
  _landAt4(sp);
  if(sp.id==="cindermere")setTimeout(function(){
    if(!flag("emberVisited")){
      setFlag("emberVisited");gainXp(18,P.x,P.y);
      toast("CINDERMERE COAST","Kilnwatch, Mount Cinder, and the Emberdeep below it.",6000);
      scene([
        {who:"Cindermere Coast",text:"Ash on the pines, smoke from the kilnforge, a hot spring steaming by the pepper gardens — and above it all, Mount Cinder, breathing in so slowly you feel it in your ribs."},
        {who:"Tova Renn",text:"Northeast, past Frostmere, exactly where the warm current runs. Cold shore, warm shore, captain. The chart is learning manners."},
        {who:"Wren Halloway",text:"Forge, inn, kitchen garden, and a fisher who already looks like he's pricing our catch. Together, as always — and eat before the dungeon. Juna's rule, apparently. It's a good rule."}]);
      updateObjective();
    }
  },750);
};
function enterKiln(){
  fadeSwap(function(){
    P.map="kiln";P.x=19.5;P.y=27.5;P.dir="up";clickTarget=null;placeFollowers();
    if(!flag("enteredKiln")){
      setFlag("enteredKiln");gainXp(16,P.x,P.y);
      toast("THE EMBERDEEP","Heat in the stone, ash in the dark, and four vents keeping time.",5600);
      setTimeout(function(){scene([
        {who:"Tova Renn",text:"Ash, ember, flame, heart — the order the mountain breathes in. Stoke the four vents true, captain, and the reliquary opens. Sella will pretend she isn't jealous."},
        {who:"Wren Halloway",text:"Puzzles in the warm. Because the cold ones were getting predictable. Together, as always."}])},700);
    }else toast("The Emberdeep","The ash has rearranged itself. Politely, but warmly.");
    setMusicLevel(.4);updateObjective();
  });
}
function exitKiln(){
  fadeSwap(function(){
    P.map="world";P.x=131.5;P.y=67.8;P.dir="down";clickTarget=null;placeFollowers();
    toast("Back under the breathing mountain");setMusicLevel(.66);updateObjective();
  });
}
var VENTS=[
  {id:"ash",x:6.5,y:12.5,color:"#c8c0b2",note:262,label:"Stoke the ash vent",name:"the ash vent"},
  {id:"ember",x:33.5,y:12.5,color:"#f28a4a",note:330,label:"Stoke the ember vent",name:"the ember vent"},
  {id:"flame",x:13.5,y:20.5,color:"#e0452f",note:392,label:"Stoke the flame vent",name:"the flame vent"},
  {id:"heart",x:26.5,y:20.5,color:"#ffe08a",note:523,label:"Stoke the heart vent",name:"the heart vent"}];
var VENT_ORDER=["ash","ember","flame","heart"];
function ventProgress(){return clamp(P.q.talk["#vents"]||0,0,4)}
function stokeVent(v){
  if(flag("ventsDone")){
    showDialogue("The vents",["Ash, ember, flame, heart — the four breaths still braid through the Emberdeep, warm and companionable now."]);
    return;
  }
  tone(v.note,1.6,"sine",.15);tone(v.note*2,1,"sine",.05,null,.03);
  noiseSfx(.5,.07,600);
  spawnBurst(v.x,v.y-1,v.color,30,2.4,1,.1,-1.8);
  var n=ventProgress()+1;
  if(v.id!==VENT_ORDER[n-1]){
    P.q.talk["#vents"]=0;
    showDialogue("The vents",["The breath catches and dies in the stone. Ash first, then ember, then flame, then heart — the order the mountain breathes in. Begin again, captain."]);
    return;
  }
  P.q.talk["#vents"]=n;
  if(n<4){
    toast("A true breath ("+n+" / 4)","The Emberdeep is waking. "+(4-n)+" more.",3600);
    return;
  }
  setFlag("ventsDone");gainXp(40,P.x,P.y);SFX.level();
  scene([
    {who:"The Emberdeep",text:"Ash. Ember. Flame. Heart. The four breaths braid, the frozen channel in the sanctum cracks along a seam of orange light — and the dark in the north of the hall stands up with it."},
    {who:"The Ember Warden",text:"WHO STOKES. WHO BREATHES WITH THE MOUNTAIN. WHO COMES INTO THE INSIDE OF THE FIRE—"},
    {who:"Wren Halloway",text:"Crew of the Gullwing, that's who! Captain — together, like always! The Cinder reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE EMBER WARDEN","Breathe with the mountain, captain.",5600)});
}
staticInteract.push(
  {map:"world",x:131.5,y:66.8,r:2.3,label:"Enter the Emberdeep",verb:"ENTER",fn:enterKiln},
  {map:"kiln",x:19.5,y:28.6,r:2.2,label:"Climb back to Kilnwatch",verb:"LEAVE",fn:exitKiln},
  {map:"kiln",x:20.5,y:6,r:2,label:"Read the ember tablet",verb:"READ",fn:function(){
    showDialogue("Ember Tablet",["'WE KEPT THE MOUNTAIN'S HEART IN STONE SO THE SHORE WOULD REMEMBER WARMTH. ASH, EMBER, FLAME, HEART. STOKE THEM TRUE AND TAKE ONLY WHAT THE FIRE GIVES BACK.'",
      "Underneath, in a forgemaster's careful hand: '— it hums warm. — S.B.'"]);}}
);
VENTS.forEach(function(v){
  staticInteract.push({map:"kiln",x:v.x,y:v.y,r:2.3,label:v.label,verb:"STOKE",
    fn:function(){stokeVent(v)}});
});
window.LEVIATHAN.emberUnlocked=emberUnlocked;
window.LEVIATHAN.emberGate=EMBER_GATE;
})();
