/* Leviathan game script 019 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION V — the Tempest Reach & Galehaven,
   the sky-island Stormspire, Gullwing customization, crew shore leave,
   the Harbor Fishing Tournament, recipe mastery, and Odessa Rusk as a
   summonable ally =================
   A layer over the proven core and Expansions II–IV, in the same manner:
   extend the data, wrap the behaviour, break nothing that playtested
   well. LEV2 save codes from earlier voyages load unchanged; every new
   field defaults in through q.scenes / q.talk / q.aff, and new items,
   gear and Orbs ride the dynamic whitelists. Chest and pickup indices
   are appended, never moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff5(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function hasOrb5(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function npcNamed5(name){return npcs.filter(function(n){return n.name===name})[0]}
function stormUnlocked(){
  return flag("kilnBoss")||flag("stormVisited");
}

/* ---------- new goods: storm fish & fruit, a pie, storm gear, the Tempest Orb ---------- */
function mealUse5(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The wind approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.stormfin={name:"Stormfin",icon:"fish",color:"#7ab8e8",
  desc:"A Galehaven fish that runs before the weather and tastes faintly of rain on hot stone. Bake it in a pie with stormplum, or sell it to Bryn Hallow."};
ITEMS.stormplum={name:"Stormplum",icon:"herb",color:"#7a6ac8",
  desc:"Windfall fruit from Galehaven's bent orchard. Tart first, then sweet, then — briefly — electric. A cooking ingredient."};
ITEMS.stormPie={name:"Stormfin Pie",icon:"meal",color:"#a8c8e8",
  desc:"Restores 55 HP and 20 MP. ATK +5, DEF +3 for 5 minutes. The crust is scored like a wind rose, for luck.",
  use:mealUse5(55,20,5,3,5,"Stormfin Pie")};
["stormfin","stormplum","stormPie"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
GEAR.stormglass={slot:"weapon",name:"Stormglass Blade",icon:"sword",color:"#a8d8f2",atk:22,sockets:3,
  desc:"Lightning folded into bell-metal on a sky-island, where the metal learned weather. It hums in a key with rain in it. ATK +22 · 3 Orb sockets."};
GEAR.galecoat={slot:"armor",name:"Galehaven Coat",icon:"armor",color:"#4a6a9a",def:12,sockets:2,
  desc:"Stormweave canvas, oiled seams, and a lining cut to shed spray and argument alike. DEF +12 · 2 Orb sockets."};
GEAR.tempestcharm={slot:"charm",name:"Tempest Charm",icon:"charm",color:"#7ab8e8",maxHp:8,maxMp:8,atk:3,
  desc:"A glass drop that fell as lightning and landed as jewelry. Sanna Vey will not say how she caught it. Max HP +8, Max MP +8, ATK +3."};
ORBS.tempest={name:"Tempest Orb",color:"#6ab8f2",spell:"Stormfall",mp:8,
  desc:"Slot into weapon or armor to cast Stormfall (8 MP): the sky argues with every foe close by at once, and leaves them stunned in the rain."};
if(P.orbsOwned.tempest==null)P.orbsOwned.tempest=0;
SHOPS.sanna={title:"SANNA'S SAIL LOFT",
  greet:"Sanna Vey shakes out a stormweave sail and the whole loft smells of rain. “Canvas, coats, and charms, captain. Everything here has survived weather with opinions.”",
  entries:[{kind:"gear",id:"galecoat",price:520},{kind:"gear",id:"tempestcharm",price:380},
           {kind:"item",id:"stormplum",price:16},{kind:"item",id:"potion",price:18},
           {kind:"sell",id:"stormfin",price:36},{kind:"sell",id:"shell",price:30},
           {kind:"sell",id:"gear",price:36}]};
SHOPS.squall={title:"THE SQUALL & KETTLE",
  greet:"Petter Lund sets out four mugs before you've finished ducking the doorframe. “Beds, broth, and a roof the wind has tested personally. Sit, captain.”",
  entries:[{kind:"service",id:"rest",price:20,name:"Rest until morning",icon:"moon",color:"#f2d98a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:12,name:"Squall broth",icon:"meal",color:"#e8b88a",desc:"Restore 20 HP. Something in it is definitely stormfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"tonic",price:28},
           {kind:"item",id:"stormplum",price:14}]};
SHOPS.bryn={title:"BRYN HALLOW — FISH & TACKLE",
  greet:"Bryn Hallow mends a net with her teeth and one eyebrow raised. “Rod, line, fair prices, and tournament talk. The stormfin run before the weather, captain — so do I.”",
  entries:[{kind:"item",id:"rod",price:40},
           {kind:"sell",id:"stormfin",price:40},{kind:"sell",id:"silverfin",price:18},
           {kind:"sell",id:"bellperch",price:24},{kind:"sell",id:"gloomfish",price:55},
           {kind:"sell",id:"gullfish",price:120},{kind:"sell",id:"shell",price:28}]};
if(SHOPS.nils)SHOPS.nils.entries.push({kind:"sell",id:"stormfin",price:38});
var _renderShop5=renderShop;
renderShop=function(){
  _renderShop5();
  var who={sanna:"Sanna",bryn:"Bryn"}[currentShop];
  if(!who)return;
  var body=$("shopBody");if(!body)return;
  var walker=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);
  var node;
  while((node=walker.nextNode())){
    if(node.nodeValue.indexOf("Ondine pays")>=0)
      node.nodeValue=node.nodeValue.split("Ondine pays").join(who+" pays");
  }
};

/* ---------- geography: the Tempest Reach, south-southeast past Frostmere ---------- */
var STORM={x:124,y:116,rx:12,ry:6.8};
(function carveGalehaven(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-STORM.x)/STORM.rx,ey=(y+.5-STORM.y)/STORM.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.24&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* the rain pool, southeast */
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-129.5)/2.3,py=(y+.5-120.3)/1.25;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
  }
  stamp(worldTiles,110,114,4,4,T.DOCK);                /* west landing */
  stampPath(worldTiles,113,115,122,115,1.1,T.DIRT);    /* dock to plaza */
  stampPath(worldTiles,122,115,122,113,1,T.DIRT);      /* plaza to shop fronts */
  stampPath(worldTiles,122,115,131,115,1,T.DIRT);      /* east to the portal ring */
  stampPath(worldTiles,122,115,124,119,1,T.DIRT);      /* south to the plum garden */
  stampPath(worldTiles,124,119,130,119,1,T.DIRT);      /* east coffer */
  stampPath(worldTiles,115,115,115,112,1,T.DIRT);      /* north cache */
  BUILDINGS.push(
    {x:118,y:110,w:6,h:4,wall:"#eef2f8",roof:"#4a6a9a",roofD:"#38547e",
     sign:"SANNA'S SAIL LOFT",signBg:"#2e4466",awning:"#7ab8e8",door:"#2e4466"},
    {x:126,y:110,w:6,h:4,wall:"#fff2d8",roof:"#5a8ab8",roofD:"#466e96",
     sign:"SQUALL & KETTLE",signBg:"#3a5a7a",awning:"#5a8ab8",chimney:true,door:"#5e4630"},
    {x:117,y:118,w:5,h:3,wall:"#e8f0e8",roof:"#3a7a8a",roofD:"#2e6270",
     sign:"BRYN'S FISH SHACK",signBg:"#264e5a",door:"#264e5a"});
  for(y=106;y<124;y++)for(x=106;x<142;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[114,115],[117,115],[121,114],[129,114],[123,116],[131,115],
    [130,119],[115,112],[114,117],[124,119],[125,120],[117,113],[128,117]];
  for(y=110;y<123;y++)for(x=113;x<136;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.1)>.74){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.35,s:.9+hash2(y,x)*.35,storm:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=109;y<124;y++)for(x=109;x<138;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  LAMPS.push({x:116,y:114},{x:124,y:114},{x:130,y:116});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:115,y:118,barrel:true},{x:128,y:118,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:133,y:112,s:1.3,storm:true},{x:120,y:121,s:1.1,storm:true},
             {x:134,y:118,s:1.2,storm:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:114,y:120,lean:.2});
  worldSolid[120][114]=true;
  SIGNS.push({x:117,y:116,name:"Galehaven Board",lines:[
    "GALEHAVEN — TEMPEST REACH",
    "Sail loft and inn north, Bryn's fish shack south, the portal ring east. Mind the vanes above: dawn east, aurora north, deep south, hearth west.",
    "— S. Vey, storm-warden. Visitors who can stand the weather get the good prices."]});
  worldSolid[116][117]=true;
  SIGNS.push({x:131,y:113,name:"Portal Stone",lines:[
    "THE STORMSPIRE RING",
    "Step through and the sky holds you. Four vanes keep the reliquary: dawn to the east, aurora to the north, deep to the south, hearth to the west. Turn them true and take only what the storm gives back."]});
  worldSolid[113][131]=true;
  worldSolid[115][132]=true;                           /* portal ring (interact) */
  function reachable(tx,ty){
    var seen={},q=[[114,115]];seen["114,115"]=1;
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
  [[121,114],[129,114],[123,116],[131,115],[130,119],[115,112],[114,117]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(114,tg[0]);cx<=Math.max(114,tg[0]);cx++)
        if(worldTiles[115][cx]!==T.SEA&&worldTiles[115][cx]!==T.SHALLOW)worldSolid[115][cx]=false;
      for(var cy=Math.min(115,tg[1]);cy<=Math.max(115,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].storm&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[115][132]=true;
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board: past Frostmere, south-southeast, warm and cold currents argue and make weather. Crews that have silenced the Ember Warden may try for Galehaven on the Tempest Reach. Chart's in your menu, captain. Press C.");

/* ---------- the sky-island Stormspire, through the portal ring ---------- */
var skyTiles=makeGrid(44,32,T.SEA),skySolid=makeGrid(44,32,true);
var SKY_TREES=[],SKY_ROCKS=[];
(function carveSky(){
  var x,y;
  for(y=0;y<32;y++)for(x=0;x<44;x++){
    var ex=(x+.5-22)/19,ey=(y+.5-16)/13,ed=ex*ex+ey*ey;
    if(ed<1)skyTiles[y][x]=T.ISAND;
    if(ed<.58)skyTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.16)skyTiles[y][x]=T.SHALLOW;
  }
  for(y=0;y<32;y++)for(x=0;x<44;x++){
    var px=(x+.5-13)/2.6,py=(y+.5-21)/1.6;
    if(px*px+py*py<1)skyTiles[y][x]=T.DWATER;
  }
  stampPath(skyTiles,6,16,38,16,1.1,T.DIRT);           /* hearth vane to dawn vane */
  stampPath(skyTiles,22,25,22,6,1.1,T.DIRT);           /* portal to aurora vane */
  stampPath(skyTiles,22,10,10,9,1,T.DIRT);             /* stormglass reliquary */
  stampPath(skyTiles,22,10,34,9,1,T.DIRT);             /* east coffer */
  stampPath(skyTiles,16,16,16,20,1,T.DIRT);            /* rain pool */
  for(y=0;y<32;y++)for(x=0;x<44;x++){
    var t=skyTiles[y][x];
    skySolid[y][x]=(t===T.SEA||t===T.SHALLOW||t===T.DWATER);
  }
  var keepClear=[[22,24],[22,16],[22,11],[8,9],[36,9],[22,5],[8,16],[36,16],
    [22,6],[22,25],[14,12],[30,12],[16,20],[28,20],[12,20],[32,20]];
  for(y=4;y<29;y++)for(x=4;x<41;x++){
    if(skyTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    var h=hash2(x*3.7,y*5.9);
    if(h>.80){SKY_TREES.push({x:x,y:y,s:.9+hash2(y,x)*.4});skySolid[y][x]=true}
    else if(h<.06){SKY_ROCKS.push({x:x,y:y,s:1+hash2(x,y)*.4});skySolid[y][x]=true}
  }
  for(y=0;y<32;y++)for(x=0;x<44;x++)
    if(skyTiles[y][x]===T.DIRT)skySolid[y][x]=false;
  keepClear.forEach(function(p){
    if(skyTiles[p[1]][p[0]]!==T.SEA&&skyTiles[p[1]][p[0]]!==T.SHALLOW&&
       skyTiles[p[1]][p[0]]!==T.DWATER)skySolid[p[1]][p[0]]=false;
  });
  skySolid[4][21]=true;                                /* reliquary chest tile */
  function reachable(tx,ty){
    var seen={},q=[[22,24]];seen["22,24"]=1;
    while(q.length){
      var c=q.pop();
      if(c[0]===tx&&c[1]===ty)return true;
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
        var nx=c[0]+d[0],ny=c[1]+d[1],k=nx+","+ny;
        if(nx<0||ny<0||nx>=44||ny>=32||seen[k]||skySolid[ny][nx])return;
        seen[k]=1;q.push([nx,ny]);
      });
    }
    return false;
  }
  [[22,11],[10,9],[34,9],[8,16],[36,16],[22,6],[22,25]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(22,tg[0]);cx<=Math.max(22,tg[0]);cx++)
        if(skyTiles[16][cx]!==T.SEA&&skyTiles[16][cx]!==T.SHALLOW)skySolid[16][cx]=false;
      for(var cy=Math.min(16,tg[1]);cy<=Math.max(16,tg[1]);cy++)
        if(skyTiles[cy][tg[0]]!==T.SEA&&skyTiles[cy][tg[0]]!==T.SHALLOW)skySolid[cy][tg[0]]=false;
      for(var ti=SKY_TREES.length-1;ti>=0;ti--)
        if(Math.abs(SKY_TREES[ti].x-tg[0])<=1&&Math.abs(SKY_TREES[ti].y-tg[1])<=1)
          SKY_TREES.splice(ti,1);
    }
  });
})();
MAPS.sky={tiles:skyTiles,solid:skySolid,w:44,h:32,pillars:[]};
MAP_TORCHES.sky=[];

/* ---------- Galehaven folk ---------- */
addNPC({name:"Sanna Vey",role:"Storm-warden & sailmaker · Galehaven",x:121,y:114,action:"shop:sanna",lantern:true,
  look:{skin:"#d8a878",hair:"#3a4a5e",bun:true,headband:"#7ab8e8",tunic:"#4a6a9a",skirt:"#38547e",apron:"#eef2f8"},
  lines:["Sanna Vey. I keep Galehaven's weather the way Maren Quill keeps her light — by arguing with it daily. You're the Gullwing's captain. The wind spelled your lanterns out last night. It does that. Nobody knows why.",
    "East of town the portal ring holds a piece of sky with an island in it. Four vanes keep its reliquary: dawn east, aurora north, deep south, hearth west. Turn them true, captain, and take only what the storm gives back."]});
addNPC({name:"Petter Lund",role:"Innkeeper · The Squall & Kettle",x:129,y:114,action:"shop:squall",
  look:{skin:"#e8c49a",hair:"#8a8a92",bald:true,beard:true,tunic:"#5a8ab8",pants:"#4a4238",apron:"#fff2d8"},
  lines:["Petter Lund. Beds, broth, and a kettle that whistles in harmony with the wind. Four mugs, captain — I count crews the way Hallvard counts fingers.",
    "Mind you don't go listening at the portal ring after dark. Some guests swear the sky-island hums back. I tell them it's the wind in the vanes. Mostly I believe that."]});
addNPC({name:"Bryn Hallow",role:"Fisher · Galehaven dock",x:114,y:117,rod:true,
  look:{skin:"#c98f66",hair:"#2a2118",headband:"#3a7a8a",tunic:"#3a7a8a",pants:"#4a4238",satchel:true},
  lines:["Bryn Hallow. I fish the dock, the rain pool, and anywhere the weather holds still long enough to lie to me. Stormfin run before the squalls here — silver as gossip, twice as quick.",
    "Old Pell's Harbor Tournament board stands by my shack and his pier both. Five catches, points for rarity, prizes for nerve. Enter, captain. The gulls keep score and they are merciless."]});
addNPC({name:"Lio Vey",role:"Kite-runner · Galehaven",x:128,y:117,lantern:true,
  look:{skin:"#e8b88a",hair:"#4a3423",headband:"#f2cd72",tunic:"#e8a13a",pants:"#5e4a34"},
  lines:["I'm Lio. I run messages by kite when the wind's right, which is always, because the wind here has a schedule and opinions. Sanna's my aunt. She says the sky-island vanes are a lock the weather picks.",
    "Dawn east, aurora north, deep south, hearth west. I sing it to the kites. When all four point true, something up there stands up. Don't tell Sanna I said that."]});

/* ---------- Tempest foes & treasure (appended: old save indices hold) ---------- */
var STORM_KIND={
  stormclamp:{hp:96,xp:48,gold:[30,52],name:"Stormclamp"},
  galewing:{hp:82,xp:52,gold:[32,54],name:"Galewing"},
  thunderbrute:{hp:195,xp:76,gold:[48,78],name:"Thunderback Brute"},
  tempestwarden:{hp:560,xp:280,gold:[320,400],name:"The Tempest Warden"}
};
function addStorm(kind,map,x,y,scale){
  var base=(kind==="galewing"||kind==="tempestwarden")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(STORM_KIND[kind].hp*(scale||1));
  return e;
}
addStorm("stormclamp","world",130,119,1.1);
addStorm("galewing","world",134,112,1.1);
addStorm("thunderbrute","world",127,121,1.3);
addStorm("galewing","sky",14,12,1.2);
addStorm("galewing","sky",30,12,1.2);
addStorm("stormclamp","sky",16,20,1.2);
addStorm("stormclamp","sky",28,20,1.2);
addStorm("thunderbrute","sky",22,13,1.35);
var tempestWarden=addStorm("tempestwarden","sky",21,8,2.1);
addChest("world",131,120,{gold:240},"Rain-crusted coffer");
addChest("world",115,112,{item:"elixir",amount:1},"Galehaven cache");
addChest("sky",8,9,{gear:"stormglass"},"Stormglass reliquary");
addChest("sky",36,9,{gold:320},"Sky-offering coffer");
addChest("sky",21,4,{orb:"tempest"},"Tempest reliquary");
addPickup("stormplum","world",125,120,2);
addPickup("stormplum","world",126,120,2);
addPickup("potion","world",114,118,1);
addPickup("potion","sky",12,20,1);
addPickup("tonic","sky",32,20,1);
addPickup("stormplum","sky",22,18,1);

/* ---------- landing, the storm-current gate, the portal, the vanes ---------- */
LANDINGS.push({id:"galehaven",label:"Land at Galehaven",verb:"LAND",
  x:114.5,y:115.5,dir:"right",shipX:109.5,shipY:115.5,heading:Math.PI,music:.64,
  toast:"Ashore at Galehaven",sub:"Bent pines, kite strings, and weather with opinions."});
var _shipLocation5=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,109.5,115.5)<3)
    return"Moored at the Galehaven landing";
  return _shipLocation5();
};
var STORM_GATE={x:124,y:116,r:22,tier:6,name:"the Tempest Reach",
  why:"The storm current sets her back like weather with a grudge. Past Frostmere the chart is blank until the Ember Warden has been silenced — the warm and cold currents only argue a channel open for a crew that has breathed with the mountain."};
SEA_GATES.push(STORM_GATE);
var _updateSailing5=updateSailing;
updateSailing=function(dt){
  var gi=SEA_GATES.indexOf(STORM_GATE);
  if(stormUnlocked()&&gi>=0)SEA_GATES.splice(gi,1);
  if(!stormUnlocked()&&gi<0)SEA_GATES.push(STORM_GATE);
  _updateSailing5(dt);
  /* outward-only storm clamp, navigable point on the circle: the ring
     overlaps Frostmere's south shore, so never wedge her into land */
  if(!stormUnlocked()){
    var dx=ship.x-STORM_GATE.x,dy=ship.y-STORM_GATE.y;
    var d=Math.sqrt(dx*dx+dy*dy);
    if(d<STORM_GATE.r){
      var base=Math.atan2(dy,dx),placed=false;
      for(var oi=0;oi<=20&&!placed;oi++){
        var offs=oi===0?[0]:[oi*.09,-oi*.09];
        for(var oj=0;oj<offs.length;oj++){
          var a=base+offs[oj];
          var bx=clamp(STORM_GATE.x+Math.cos(a)*STORM_GATE.r,3.5,144.5);
          var by=clamp(STORM_GATE.y+Math.sin(a)*STORM_GATE.r,55.5,120.5);
          if(!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
        }
      }
      if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
    }
  }
};
var _landAt5=landAt;
landAt=function(sp){
  _landAt5(sp);
  if(sp.id==="galehaven")setTimeout(function(){
    if(!flag("stormVisited")){
      setFlag("stormVisited");gainXp(20,P.x,P.y);
      toast("GALEHAVEN — TEMPEST REACH","Sail loft, inn, fish shack, and a portal ring holding a piece of sky.",6200);
      scene([
        {who:"Galehaven",text:"Bent pines, kite strings humming over the roofs, a rain pool holding the sky's reflection hostage — and east of town, a ring of stones holding a light the sea does not reflect, because the sea is not what it's reflecting."},
        {who:"Tova Renn",text:"South-southeast, past Frostmere, exactly where warm and cold argue. Cold shore, warm shore, storm shore, captain. The chart is learning weather."},
        {who:"Wren Halloway",text:"Sailmaker, innkeeper, fisher, kite-runner — and a portal to a sky-island, because of course there is. Together, as always. And eat before the dungeon. Juna's rule travels."}]);
      updateObjective();
    }
  },750);
};
function enterSky(){
  fadeSwap(function(){
    P.map="sky";P.x=22.5;P.y=24.5;P.dir="up";clickTarget=null;placeFollowers();
    SFX.cast();tone(659,.9,"sine",.1,1318);
    if(!flag("enteredSky")){
      setFlag("enteredSky");gainXp(18,P.x,P.y);
      toast("THE STORMSPIRE ISLES","An island in the sky, vanes in the wind, and weather keeping time.",6000);
      setTimeout(function(){scene([
        {who:"The Stormspire Isles",text:"Grass underfoot, cloud under that, and four great vanes turning slow at the island's points — dawn, aurora, deep, and hearth, each waiting to be pointed true."},
        {who:"Maren Quill",text:"Dawn east, aurora north, deep south, hearth west. Sanna's rhyme, captain. Turn each vane to its compass point and the reliquary opens. My charts have a sky margin now."},
        {who:"Wren Halloway",text:"Puzzles in the sky. Because the warm and cold ones were getting predictable. Together, as always — and mind the edge. The edge minds back."}])},700);
    }else toast("The Stormspire Isles","The vanes have rearranged themselves. Politely, but windily.");
    setMusicLevel(.5);updateObjective();
  });
}
function exitSky(){
  fadeSwap(function(){
    P.map="world";P.x=130.5;P.y=115.8;P.dir="left";clickTarget=null;placeFollowers();
    SFX.cast();toast("Back through the ring","Galehaven's weather resumes its argument.");
    setMusicLevel(.64);updateObjective();
  });
}
var DIRS=["north","east","south","west"];
var VANES=[
  {id:"dawn",x:36.5,y:16.5,sol:1,color:"#f2cd72",note:659,label:"Turn the dawn vane",name:"the dawn vane"},
  {id:"aurora",x:22.5,y:6.5,sol:0,color:"#8af5c8",note:784,label:"Turn the aurora vane",name:"the aurora vane"},
  {id:"deep",x:26.5,y:24.5,sol:2,color:"#6ab8f2",note:392,label:"Turn the deep vane",name:"the deep vane"},
  {id:"hearth",x:8.5,y:16.5,sol:3,color:"#f28a4a",note:523,label:"Turn the hearth vane",name:"the hearth vane"}];
/* scrambled at the start of every fresh voyage; a loaded save code
   overwrites q.talk wholesale, so a voyage in progress keeps its vanes */
setNum("#vane_dawn",0);setNum("#vane_aurora",1);
setNum("#vane_deep",3);setNum("#vane_hearth",2);
function vaneDir(v){
  var d=num("#vane_"+v.id);
  return ((d%4)+4)%4;
}
function vanesTrue(){
  return VANES.every(function(v){return vaneDir(v)===v.sol});
}
function turnVane(v){
  if(flag("vanesDone")){
    showDialogue("The vanes",["Dawn east, aurora north, deep south, hearth west — the four vanes still point true, and the wind braids through them companionably now."]);
    return;
  }
  var d=(vaneDir(v)+1)%4;
  setNum("#vane_"+v.id,d);
  tone(v.note,1.2,"sine",.13);noiseSfx(.4,.06,1400);
  spawnBurst(v.x,v.y-1.4,v.color,24,2.2,.9,.09,-1.2);
  var trueCount=VANES.filter(function(x){return vaneDir(x)===x.sol}).length;
  if(!vanesTrue()){
    toast(v.name.charAt(0).toUpperCase()+v.name.slice(1)+" points "+DIRS[d],
      "Dawn east, aurora north, deep south, hearth west. ("+trueCount+" / 4 true)",4200);
    updateObjective();
    return;
  }
  setFlag("vanesDone");gainXp(44,P.x,P.y);SFX.level();
  scene([
    {who:"The Stormspire Isles",text:"Dawn east. Aurora north. Deep south. Hearth west. The four vanes settle, the wind braids through them in one chord — and the dark in the north of the island stands up with it."},
    {who:"The Tempest Warden",text:"WHO TURNS. WHO POINTS THE WIND TRUE. WHO COMES INTO THE INSIDE OF THE WEATHER—"},
    {who:"Wren Halloway",text:"Crew of the Gullwing, that's who! Captain — together, like always! The Tempest reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE TEMPEST WARDEN","Point true, captain. Mind the lightning.",6000)});
}
staticInteract.push(
  {map:"world",x:131.5,y:115.5,r:2.4,label:"Step through the Stormspire ring",verb:"STEP IN",fn:enterSky},
  {map:"sky",x:22.5,y:26.5,r:2.4,label:"Step back through the ring to Galehaven",verb:"RETURN",fn:exitSky},
  {map:"sky",x:22.5,y:12.5,r:2,label:"Read the wind tablet",verb:"READ",fn:function(){
    showDialogue("Wind Tablet",["'WE KEPT THE SKY'S WEATHER IN STONE SO THE SHORE WOULD REMEMBER RAIN. DAWN EAST, AURORA NORTH, DEEP SOUTH, HEARTH WEST. TURN THEM TRUE AND TAKE ONLY WHAT THE STORM GIVES BACK.'",
      "Underneath, in a kite-runner's careful hand: '— it hums in weather. — L.V.'"]);}}
);
VANES.forEach(function(v){
  staticInteract.push({map:"sky",x:v.x,y:v.y,r:2.3,label:v.label,verb:"TURN",
    fn:function(){turnVane(v)}});
});
window.LEVIATHAN.stormUnlocked=stormUnlocked;
window.LEVIATHAN.stormGate=STORM_GATE;
window.LEVIATHAN.vanes=VANES;
window.LEVIATHAN.vaneDir=vaneDir;
window.LEVIATHAN.turnVane=turnVane;
window.LEVIATHAN.enterSky=enterSky;
window.LEVIATHAN.skyDecor={trees:SKY_TREES,rocks:SKY_ROCKS};
})();
