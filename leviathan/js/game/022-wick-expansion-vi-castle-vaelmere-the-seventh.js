/* Leviathan game script 022 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION VI — Castle Vaelmere, the seventh
   shore; Ser Briony Hart, fifth berth; the Drowned Court and its four
   banners; a scripted sea battle with Odessa on deck; the seasonal
   fishing ladder; second-chapter shore leave; and the Listening Deep
   chord that ties storm, ember, frost and the Three Notes together.
   A layer over the proven core and Expansions II–V, in the same manner:
   extend the data, wrap the behaviour, break nothing that playtested
   well. LEV2 save codes from earlier voyages load unchanged; every new
   field defaults in through q.scenes / q.talk / q.aff, and new items,
   gear and Orbs ride the dynamic whitelists. Chest and pickup indices
   are appended, never moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff6(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed6(name){return npcs.filter(function(n){return n.name===name})[0]}
function castleUnlocked(){return flag("tempestBoss")||flag("castleVisited")}
function brionyJoined(){return flag("brionyJoined")}

/* ---------- new goods: crownfin & vaelberry, a court pie, castle gear,
   the Crown Orb ---------- */
function mealUse6(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The court approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.crownfin={name:"Crownfin",icon:"herb",color:"#e8c85a",
  desc:"A gold-finned fish from Vaelmere's dock, striped like a herald's sleeve. Bake it in a pie with vaelberry, or sell it to Rhea Salt."};
ITEMS.vaelberry={name:"Vaelberry",icon:"herb",color:"#a83a5e",
  desc:"Castle-garden fruit, dark red and honeyed, grown against a wall that has heard three centuries of weather. A cooking ingredient."};
ITEMS.crownPie={name:"Crownfin Pie",icon:"meal",color:"#e8c85a",
  desc:"Restores 65 HP and 24 MP. ATK +6, DEF +4 for 5 minutes. Maud Fenwick scores the crust with a crown, for luck and for showing off.",
  use:mealUse6(65,24,6,4,5,"Crownfin Pie")};
["crownfin","vaelberry","crownPie"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
GEAR.vaelblade={slot:"weapon",name:"Vaelmere Blade",icon:"sword",color:"#f2d98a",atk:26,sockets:3,
  desc:"The Drowned Court's own blade, kept for whoever raises the four banners true. It hums in G, and in weather, and in cold, and in hearth-fire. ATK +26 · 3 Orb sockets."};
GEAR.courtcoat={slot:"armor",name:"Court Coat",icon:"armor",color:"#7a3a5e",def:14,sockets:2,
  desc:"Vaelmere herald's coat, plum wool over riveted linen, cut for standing in weather and looking like you meant to. DEF +14 · 2 Orb sockets."};
GEAR.crowncharm={slot:"charm",name:"Crown Charm",icon:"charm",color:"#f2d98a",maxHp:12,maxMp:10,atk:2,
  desc:"A thumb-sized crown of Vaelmere gold. It is heavier than it looks, the way promises are. Max HP +12, Max MP +10, ATK +2."};
ORBS.crown={name:"Crown Orb",color:"#f2c85a",spell:"Crownfall",mp:9,
  desc:"Slot into weapon or armor to cast Crownfall (9 MP): a ring of herald-gold light that strikes and stuns every foe close by, and mends you as it falls."};
if(P.orbsOwned.crown==null)P.orbsOwned.crown=0;
SHOPS.crownkettle={title:"THE CROWN & KETTLE",
  greet:"Maud Fenwick sets out five mugs before you've finished ducking the doorframe. “Beds, broth, and a castle view. Sit, captain — the court can wait its turn.”",
  entries:[{kind:"service",id:"rest",price:24,name:"Rest until morning",icon:"moon",color:"#f2d98a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:14,name:"Court broth",icon:"meal",color:"#e8b88a",desc:"Restore 24 HP. Something in it is definitely crownfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"vaelberry",price:18},
           {kind:"item",id:"elixir",price:95}]};
SHOPS.corin={title:"CORIN'S ARMORY",
  greet:"Corin Ashdown lays a plum herald's coat across the counter like a flag. “Castle steel, captain. It has stood in weather for three hundred years and looks like it meant to.”",
  entries:[{kind:"gear",id:"courtcoat",price:640},{kind:"gear",id:"crowncharm",price:460},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:30},{kind:"sell",id:"gear",price:36}]};
SHOPS.iseult={title:"ISEULT'S PROVISIONS",
  greet:"Iseult Marr weighs vaelberries against a brass crown and finds the berries heavier. “Provisions, potions, and court gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"vaelberry",price:16},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"sell",id:"crownfin",price:44},{kind:"sell",id:"stormfin",price:38},
           {kind:"sell",id:"shell",price:28}]};
SHOPS.rhea={title:"RHEA SALT — FISH & LADDER",
  greet:"Rhea Salt mends a net with her teeth and one eyebrow raised. “Crownfin off this dock, captain, and the seasonal ladder board by the bollards. Pell, Bryn, me, and Sister Lowtide keep the rungs. Climb if you dare.”",
  entries:[{kind:"item",id:"rod",price:40},
           {kind:"sell",id:"crownfin",price:48},{kind:"sell",id:"stormfin",price:40},
           {kind:"sell",id:"gloomfish",price:55},{kind:"sell",id:"gullfish",price:120},
           {kind:"sell",id:"shell",price:28}]};
var _renderShop6=renderShop;
renderShop=function(){
  _renderShop6();
  var who={corin:"Corin",iseult:"Iseult",rhea:"Rhea"}[currentShop];
  if(!who)return;
  var body=$("shopBody");if(!body)return;
  var walker=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);
  var node;
  while((node=walker.nextNode())){
    if(node.nodeValue.indexOf("Ondine pays")>=0)
      node.nodeValue=node.nodeValue.split("Ondine pays").join(who+" pays");
  }
};
if(window.LEVIATHAN.recipes&&!window.LEVIATHAN.recipes.some(function(r){return r.meal==="crownPie"}))
  window.LEVIATHAN.recipes.push({meal:"crownPie",needs:{crownfin:1,vaelberry:1}});

/* ---------- geography: Castle Vaelmere, southwest past Sothmere ---------- */
var CASTLE={x:24,y:112,rx:13.5,ry:8.2};
(function carveVaelmere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-CASTLE.x)/CASTLE.rx,ey=(y+.5-CASTLE.y)/CASTLE.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-28.5)/2.2,py=(y+.5-117.3)/1.2;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
  }
  stamp(worldTiles,34,110,4,4,T.DOCK);
  stampPath(worldTiles,34,111,24,111,1.1,T.DIRT);
  stampPath(worldTiles,24,111,24,109,1,T.DIRT);
  stampPath(worldTiles,24,111,15,109,1,T.DIRT);
  stampPath(worldTiles,24,112,15,115,1,T.DIRT);
  stampPath(worldTiles,24,113,31,116,1,T.DIRT);
  stampPath(worldTiles,24,112,24,117,1,T.DIRT);
  stampPath(worldTiles,24,114,28,114,1,T.DIRT);
  stampPath(worldTiles,15,115,13,118,1,T.DIRT);
  stampPath(worldTiles,31,116,33,117,1,T.DIRT);
  BUILDINGS.push(
    {x:19,y:103,w:10,h:6,wall:"#f7ecd8",roof:"#7a3a5e",roofD:"#5e2c48",
     sign:"CASTLE VAELMERE",signBg:"#4a2440",awning:"#a83a5e",chimney:true,tower:true,door:"#4a2440"},
    {x:12,y:106,w:5,h:3,wall:"#eef7e8",roof:"#4a8a6a",roofD:"#386e54",
     sign:"ISEULT'S PROVISIONS",signBg:"#2e5a44",awning:"#4a8a6a",door:"#2e5a44"},
    {x:12,y:112,w:5,h:3,wall:"#f2eaf8",roof:"#5e4a7a",roofD:"#4a3862",
     sign:"CORIN'S ARMORY",signBg:"#3a2c52",door:"#3a2c52"},
    {x:29,y:113,w:6,h:3,wall:"#fff2d8",roof:"#b85a3a",roofD:"#96462c",
     sign:"CROWN & KETTLE",signBg:"#6e3a28",awning:"#e8a13a",chimney:true,door:"#5e3a26"});
  for(y=102;y<124;y++)for(x=8;x<42;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  BUILDINGS.slice(-4).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[35,111],[33,111],[30,110],[24,110],[23,110],[25,110],[27,112],
    [14,109],[15,115],[31,116],[33,109],[24,117],[13,118],[33,117],[28,114],
    [35,109],[24,114],[17,111],[20,112]];
  for(y=104;y<121;y++)for(x=11;x<38;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*4.7,y*3.9)>.76){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.4,s:.9+hash2(y,x)*.35,castle:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=102;y<124;y++)for(x=8;x<42;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  LAMPS.push({x:30,y:112},{x:21,y:111},{x:27,y:110});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:32,y:114,barrel:true},{x:16,y:110,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:14,y:119,s:1.2,castle:true},{x:34,y:117,s:1.1,castle:true});
  ROCKS.slice(-2).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:33,y:108,lean:.18});
  worldSolid[108][33]=true;
  SIGNS.push({x:30,y:110,name:"Vaelmere Board",lines:[
    "CASTLE VAELMERE — SEVENTH SHORE",
    "Queen Alis holds audience in the courtyard. Provisions northwest, armory southwest, the Crown & Kettle southeast, and the Drowned Court below the south stones.",
    "— M. Fenwick, castellan. Visitors who can stand the weather get the good prices. Visitors who can't get broth."]});
  worldSolid[110][30]=true;
  SIGNS.push({x:22,y:117,name:"Court Stone",lines:[
    "THE DROWNED COURT",
    "Four banners keep the reliquary: storm, frost, ember, tide — weather, cold, hearth, home. Raise them true and take only what the court gives back. The Herald below keeps the order, and the grudge."]});
  worldSolid[117][22]=true;
  worldSolid[118][24]=true;
  function reachable(tx,ty){
    var seen={},q=[[35,111]];seen["35,111"]=1;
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
  [[24,110],[14,109],[15,115],[31,116],[33,109],[24,117],[13,118],[33,117]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(35,tg[0]);cx<=Math.max(35,tg[0]);cx++)
        if(worldTiles[111][cx]!==T.SEA&&worldTiles[111][cx]!==T.SHALLOW)worldSolid[111][cx]=false;
      for(var cy=Math.min(111,tg[1]);cy<=Math.max(111,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].castle&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[118][24]=true;
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board: southwest past Sothmere, the listening current opens for crews who have silenced the Tempest Warden. Castle Vaelmere holds audience there. Chart's in your menu, captain. Press C.");

/* ---------- the Drowned Court, below the castle ---------- */
var courtMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[5,8],[11,8],[32,8],[38,8],[19,7],[24,7]]);
MAPS.court=courtMap;
MAP_TORCHES.court=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- the Gullwing's deck, for the sea battle ---------- */
var deckTiles=makeGrid(38,24,T.DWALL),deckSolid=makeGrid(38,24,true);
(function carveDeck(){
  stamp(deckTiles,3,3,32,18,T.DFLOOR);
  stamp(deckTiles,3,10,32,1,T.DIRT);
  var x,y;
  for(y=0;y<24;y++)for(x=0;x<38;x++)deckSolid[y][x]=(deckTiles[y][x]===T.DWALL);
  [[18,11],[18,12],[7,6],[30,6],[7,17],[30,17]].forEach(function(p){deckSolid[p[1]][p[0]]=true});
})();
MAPS.deck={tiles:deckTiles,solid:deckSolid,w:38,h:24,
  pillars:[[18,11],[7,6],[30,6],[7,17],[30,17]]};
MAP_TORCHES.deck=[[5,5],[32,5],[5,18],[32,18]];

/* ---------- Vaelmere folk ---------- */
addNPC({name:"Queen Alis Vaelmere",role:"Queen · Castle Vaelmere",x:23,y:110,lantern:true,
  look:{skin:"#e8c49a",hair:"#3a2c4a",bun:true,headband:"#f2d98a",tunic:"#7a3a5e",skirt:"#5e2c48",cloak:"#4a2440"},
  lines:["Queen Alis Vaelmere, and you are the Gullwing's captain — the crew that pointed the storm true, thawed the cold, and breathed with the mountain. My heralds have been arguing about you for weeks. I win the argument: welcome.",
    "Below this castle is the Drowned Court, where my house kept the fourth note of the deep's chord and the Herald who guards it. Four banners: storm, frost, ember, tide. Raise them true, captain, and take what the court gives back."]});
addNPC({name:"Ser Briony Hart",role:"Tide-knight & herald · Castle Vaelmere",x:25,y:110,lantern:true,
  look:{skin:"#d8a878",hair:"#6e2c3a",headband:"#f2d98a",tunic:"#a83a5e",pants:"#4a3444",cloak:"#7a3a5e",satchel:true},
  lines:["Ser Briony Hart, tide-knight and herald of Vaelmere. I announce ships, I chart the listening current, and I throw a fair standard-spark. You're the Gullwing's captain. The banners spelled your lanterns out last night. They do that. Nobody knows why.",
    "The Queen holds audience in the courtyard — speak with her first, captain, that's the order of things. Then, if the Gullwing has a fifth berth and a use for a herald, ask me again."]});
addNPC({name:"Maud Fenwick",role:"Castellan & innkeeper · Crown & Kettle",x:31,y:116,
  look:{skin:"#e8c49a",hair:"#8a8a92",bun:true,tunic:"#b85a3a",skirt:"#96462c",apron:"#fff2d8"},
  lines:["Maud Fenwick. I keep the castle, the kettle, and the Queen's diary, in that order of difficulty. Five mugs, captain — I count crews the way Hallvard counts fingers.",
    "Mind you don't go listening at the Court door after dark. Some guests swear the Herald rehearses down there. I tell them it's the tide in the stones. Mostly I believe that."]});
addNPC({name:"Corin Ashdown",role:"Armorer · Castle Vaelmere",x:15,y:115,
  look:{skin:"#b8895e",hair:"#2a2118",bald:true,beard:true,tunic:"#5e4a7a",pants:"#3a3444",apron:"#8a6a4a"},
  lines:["Corin Ashdown. Castle steel, herald's coats, and charms that weigh what promises weigh. Have a look at the racks, captain.",
    "The Vaelmere Blade is below, in the Court, and no — I won't sell you a copy. Some things the banners keep. Storm, frost, ember, tide. Earn it properly."]});
addNPC({name:"Iseult Marr",role:"Provisioner · Castle Vaelmere",x:14,y:109,
  look:{skin:"#f2e2cc",hair:"#4a3423",bun:true,tunic:"#4a8a6a",skirt:"#386e54",apron:"#eef7e8"},
  lines:["Iseult Marr. Provisions, potions, vaelberries from the castle wall, and court gossip at no extra charge. The Queen asked about your crew twice, captain. Twice is a state visit.",
    "Eat before the dungeon. Maud's rule, Juna's rule, Hessa's rule — every shore says it because every shore is right."]});
addNPC({name:"Nico Fenwick",role:"Page · Castle Vaelmere",x:27,y:112,lantern:true,
  waypoints:[[27,112],[24,111],[21,112],[24,113]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#4a3423",headband:"#a83a5e",tunic:"#e8a13a",pants:"#5e4a34"},
  lines:["I'm Nico. I run messages for the Queen when the banners are right, which is always, because the banners here have a schedule and opinions. Maud's my aunt. She says the Court banners are a lock the tide picks.",
    "Storm, frost, ember, tide. I sing it to the gulls. When all four stand true, something below stands up. Don't tell Maud I said that."]});
addNPC({name:"Rhea Salt",role:"Fisher · Vaelmere dock",x:33,y:109,rod:true,
  look:{skin:"#c98f66",hair:"#1e3a4a",headband:"#e8c85a",tunic:"#2a6a7a",pants:"#4a4238",satchel:true},
  lines:["Rhea Salt. I fish the dock, the pond, and anywhere the current holds still long enough to lie to me. Crownfin run gold here — striped as heralds, twice as smug.",
    "The seasonal ladder board stands by the bollards, and by Pell's pier and Bryn's shack both. Four seasons, four rival fishers, five catches a rung. Climb, captain. The gulls keep score and they are merciless."]});

/* ---------- Court foes & treasure (appended: old save indices hold) ---------- */
var COURT_KIND={
  courtclamp:{hp:100,xp:56,gold:[36,58],name:"Courtclamp"},
  bannerwraith:{hp:88,xp:60,gold:[38,62],name:"Banner Wraith"},
  heraldbrute:{hp:210,xp:88,gold:[56,88],name:"Heraldback Brute"},
  drownedherald:{hp:540,xp:340,gold:[380,480],name:"The Drowned Herald"}
};
function addCourt(kind,map,x,y,scale){
  var base=(kind==="bannerwraith"||kind==="drownedherald")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(COURT_KIND[kind].hp*(scale||1));
  return e;
}
addCourt("courtclamp","world",16,119.5,1.15);
addCourt("bannerwraith","world",33,118.5,1.15);
addCourt("heraldbrute","world",14,119,1.3);
addCourt("bannerwraith","court",8,10,1.2);
addCourt("bannerwraith","court",35,10,1.2);
addCourt("courtclamp","court",16,20,1.25);
addCourt("courtclamp","court",27,20,1.25);
addCourt("heraldbrute","court",21,13,1.4);
var heraldBoss=addCourt("drownedherald","court",21,6,2.2);
addChest("world",13,118,{gold:280},"Castle coffer");
addChest("world",33,117,{item:"elixir",amount:1},"Vaelmere cache");
addChest("court",5,7,{gold:340},"Court offering coffer");
addChest("court",38,7,{gold:340},"Court offering coffer");
addChest("court",18,4,{gear:"vaelblade"},"Vaelmere reliquary");
addChest("court",21,3,{orb:"crown"},"Crown reliquary");
addPickup("vaelberry","world",27,114,2);
addPickup("vaelberry","world",28,115,2);
addPickup("potion","world",34,114,1);
addPickup("potion","court",12,20,1);
addPickup("tonic","court",31,20,1);
addPickup("vaelberry","court",21,18,1);

/* ---------- landing, the listening-current gate, the Court door ---------- */
LANDINGS.push({id:"vaelmere",label:"Land at Castle Vaelmere",verb:"LAND",
  x:35.5,y:111.5,dir:"left",shipX:40.5,shipY:111.5,heading:0,music:.68,
  toast:"Ashore at Castle Vaelmere",sub:"Banners, kettle smoke, and a queen holding audience."});
var _shipLocation6=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,40.5,111.5)<3)
    return"Moored at the Vaelmere landing";
  return _shipLocation6();
};
var CASTLE_GATE={x:24,y:112,r:21,tier:7,name:"Castle Vaelmere",
  why:"The listening current sets her back like a herald clearing his throat. Southwest past Sothmere the chart is blank until the Tempest Warden has been silenced — the storm, the cold and the ember only argue a channel open for a crew that has pointed the wind true."};
SEA_GATES.push(CASTLE_GATE);
var _updateSailing6=updateSailing;
updateSailing=function(dt){
  var gi=SEA_GATES.indexOf(CASTLE_GATE);
  if(castleUnlocked()&&gi>=0)SEA_GATES.splice(gi,1);
  if(!castleUnlocked()&&gi<0)SEA_GATES.push(CASTLE_GATE);
  _updateSailing6(dt);
  if(!castleUnlocked()){
    var dx=ship.x-CASTLE_GATE.x,dy=ship.y-CASTLE_GATE.y;
    var d=Math.sqrt(dx*dx+dy*dy);
    if(d<CASTLE_GATE.r){
      var base=Math.atan2(dy,dx),placed=false;
      for(var oi=0;oi<=20&&!placed;oi++){
        var offs=oi===0?[0]:[oi*.09,-oi*.09];
        for(var oj=0;oj<offs.length;oj++){
          var a=base+offs[oj];
          var bx=clamp(CASTLE_GATE.x+Math.cos(a)*CASTLE_GATE.r,3.5,144.5);
          var by=clamp(CASTLE_GATE.y+Math.sin(a)*CASTLE_GATE.r,55.5,120.5);
          if(!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
        }
      }
      if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
    }
  }
};
var _landAt6=landAt;
landAt=function(sp){
  _landAt6(sp);
  if(sp.id==="vaelmere")setTimeout(function(){
    if(!flag("castleVisited")){
      setFlag("castleVisited");gainXp(24,P.x,P.y);
      toast("CASTLE VAELMERE — SEVENTH SHORE","A queen, a herald, shops, and the Drowned Court below.",6200);
      scene([
        {who:"Castle Vaelmere",text:"Plum banners over a bright courtyard, kettle smoke, vaelberries on the castle wall — and below the south stones, a door the tide keeps knocking on, politely, for three hundred years."},
        {who:"Tova Renn",text:"Southwest, past Sothmere, exactly where the listening current runs. Cold shore, warm shore, storm shore, castle shore, captain. The chart is learning manners."},
        {who:"Wren Halloway",text:"A queen holding audience and a herald watching our lanterns. Together, as always. And eat before the dungeon. Every shore's rule travels."}],
        function(){updateObjective()});
    }
  },750);
};
function enterCourt(){
  fadeSwap(function(){
    P.map="court";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(392,.9,"sine",.1,784);
    if(!flag("enteredCourt")){
      setFlag("enteredCourt");gainXp(20,P.x,P.y);
      toast("THE DROWNED COURT","Four banners, black water, and a Herald keeping the order.",6000);
      setTimeout(function(){scene([
        {who:"The Drowned Court",text:"A hall below the castle, banners hanging in still air — storm, frost, ember, tide — and at the far end, a dark that stands the way heralds stand: waiting to be announced."},
        {who:flag("brionyJoined")?"Ser Briony Hart":"The court banners",text:"Storm, frost, ember, tide — weather, cold, hearth, home. Raise each banner in order, captain, and the reliquary opens. So does the Herald. This house has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles under a castle. Because the sky ones were getting predictable. Together, as always — and mind the water. The water minds back."}])},700);
    }else toast("The Drowned Court","The banners have rearranged themselves. Politely, but heraldically.");
    setMusicLevel(.46);updateObjective();
  });
}
function exitCourt(){
  fadeSwap(function(){
    P.map="world";P.x=24.5;P.y=116.8;P.dir="down";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Vaelmere's banners snap once, above water this time.");
    setMusicLevel(.68);updateObjective();
  });
}
var BANNERS=[
  {id:"storm",x:6.5,y:9.5,color:"#6ab8f2",note:659,label:"Raise the storm banner",name:"the storm banner"},
  {id:"frost",x:37.5,y:9.5,color:"#b8f2ff",note:784,label:"Raise the frost banner",name:"the frost banner"},
  {id:"ember",x:13.5,y:20.5,color:"#f28a4a",note:523,label:"Raise the ember banner",name:"the ember banner"},
  {id:"tide",x:30.5,y:20.5,color:"#3aa8d8",note:392,label:"Raise the tide banner",name:"the tide banner"}];
function raiseBanner(b){
  if(flag("bannersDone")){
    showDialogue("The banners",["Storm, frost, ember, tide — the four banners still stand true, and the court air braids through them companionably now."]);
    return;
  }
  var step=num("#bannerSeq");
  if(BANNERS[step]&&BANNERS[step].id!==b.id){
    setNum("#bannerSeq",0);
    SFX.deny();tone(196,.7,"sine",.12,147);
    showDialogue("The banners",["The cloth falls slack and the notes clash mid-air. Storm, frost, ember, tide — weather, cold, hearth, home. Begin again, captain. The Herald is patient. The Herald is always patient."]);
    updateObjective();
    return;
  }
  step++;setNum("#bannerSeq",step);
  tone(b.note,1.2,"sine",.13);noiseSfx(.4,.06,1200);
  spawnBurst(b.x,b.y-1.4,b.color,26,2.2,.9,.09,-1.2);
  if(step<BANNERS.length){
    toast(b.name.charAt(0).toUpperCase()+b.name.slice(1)+" stands true",
      "Storm, frost, ember, tide. ("+step+" / 4 raised)",4200);
    updateObjective();
    return;
  }
  setFlag("bannersDone");gainXp(52,P.x,P.y);SFX.level();
  scene([
    {who:"The Drowned Court",text:"Storm. Frost. Ember. Tide. The four banners settle, the still air braids through them in one chord — and the dark at the far end of the hall stands up with it, herald-straight."},
    {who:"The Drowned Herald",text:"WHO RAISES. WHO ANNOUNCES THE CREW OF THE GULLWING. WHO COMES INTO THE INSIDE OF THE CHORD—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself! Captain — together, like always! The Crown reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE DROWNED HERALD","Stand true, captain. Mind the announcement.",6000)});
}
staticInteract.push(
  {map:"world",x:24.5,y:118.5,r:2.4,label:"Enter the Drowned Court",verb:"ENTER",fn:enterCourt},
  {map:"court",x:22.5,y:30.4,r:2.4,label:"Climb back to Castle Vaelmere",verb:"LEAVE",fn:exitCourt},
  {map:"court",x:22.5,y:12.5,r:2,label:"Read the court tablet",verb:"READ",fn:function(){
    showDialogue("Court Tablet",["'WE KEPT THE FOURTH NOTE IN BANNERS SO THE SHORE WOULD REMEMBER THE CHORD. STORM, FROST, EMBER, TIDE. RAISE THEM TRUE AND TAKE ONLY WHAT THE COURT GIVES BACK.'",
      "Underneath, in a page's careful hand: '— it hums in heraldry. — N.F.'"]);}},
  {map:"world",x:36.5,y:111.5,r:2.3,label:"Fish from the Vaelmere dock",verb:"FISH",
   fn:function(){if(window.LEVIATHAN.startFishing)
     window.LEVIATHAN.startFishing({x:38,y:111.5,zone:"castle",label:"Fish from the Vaelmere dock"})}},
  {map:"world",x:26.5,y:113.5,r:2.3,label:"Cook at the castle garden fire",verb:"COOK",
   fn:function(){if(window.LEVIATHAN.openCooking)
     window.LEVIATHAN.openCooking("The castle garden fire")}});
BANNERS.forEach(function(b){
  staticInteract.push({map:"court",x:b.x,y:b.y,r:2.3,label:b.label,verb:"RAISE",
    fn:function(){raiseBanner(b)}});
});

/* ---------- the fifth follower: Ser Briony Hart ---------- */
var brionyNPC=npcNamed6("Ser Briony Hart");
var _placeFollowers6=placeFollowers;
placeFollowers=function(){
  _placeFollowers6();
  if(brionyJoined()&&brionyNPC){brionyNPC.x=P.x;brionyNPC.y=P.y+2.2}
};
var brionyShotCd=0;
var _updateFollower6=updateFollower;
updateFollower=function(dt){
  _updateFollower6(dt);
  if(!brionyJoined()||P.mode!=="foot"||!brionyNPC)return;
  var n=brionyNPC;brionyShotCd-=dt;
  var dv=dirVec(P.dir);
  var tx=P.x-dv[0]*5.2+dv[1]*1.1,ty=P.y-dv[1]*5.2-dv[0]*1.1+.25;
  var dx=tx-n.x,dy=ty-n.y,d=Math.sqrt(dx*dx+dy*dy);
  if(d>15){n.x=tx;n.y=ty;d=0}
  n.moving=false;
  if(d>.55){
    var sp=clamp(d*2.4,2.2,7.8);
    moveEntity(n,dx/d*sp*dt,dy/d*sp*dt,.3,P.map);
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.moving=true;n.walkPh+=dt*sp*2.3;
  }
  var target=nearestEnemy(10.5);
  if(target&&brionyShotCd<=0){
    brionyShotCd=3.2;
    spawnProjectile(n.x,n.y-.8,target.x,target.y-.4,"ember",
      Math.round(rand(10,15)),1.1,true);
    tone(740,.22,"triangle",.04,1108);
  }
};
var _currentInteract6=currentInteract;
currentInteract=function(){
  var it=_currentInteract6();
  /* banners, boards, cannon and the like outrank crew small-talk:
     followers trail close enough to steal the prompt otherwise */
  if(it&&it.label.indexOf("— your crew")>0&&P.mode==="foot"){
    var bestS=null,bestSD=1e9;
    staticInteract.forEach(function(si){
      if(si.map!==P.map)return;
      var d=dist(P.x,P.y,si.x,si.y);
      if(d<si.r&&d<bestSD){bestSD=d;bestS=si}
    });
    if(bestS)return{label:bestS.label,verb:bestS.verb,
      mx:bestS.x,my:bestS.y-1.2,fn:bestS.fn};
  }
  if(brionyJoined()&&P.mode==="foot"&&brionyNPC&&dist(P.x,P.y,brionyNPC.x,brionyNPC.y)<2){
    if(!it||it.label.indexOf("Talk to Ser Briony")===0)
      return{label:"Talk to Ser Briony Hart — your crew",verb:"TALK",
        mx:brionyNPC.x,my:brionyNPC.y-1.5,fn:function(){talkTo(brionyNPC)}};
  }
  return it;
};
function joinBrionyScene(){
  scene([
    {who:"Ser Briony Hart",text:"The Queen has had her audience, the banners have had their say, and I have had three hundred years of house tradition telling me a herald stays. Captain, I would rather announce the Gullwing from her own deck."},
    {who:"Ser Briony Hart",text:"Fifth berth, if you'll have me. I chart the listening current the way Maren charts the dark and Tova charts the cold.",choice:[
      {label:"“Welcome aboard, herald.”",
       effect:function(){aff6("Ser Briony Hart",2);return["“Then Vaelmere sails with you.” She shoulders her pack and her standard both. “Five berths, captain. The sea just got smaller, and considerably better announced.”"]}},
      {label:"“The Gullwing has been listening for a fifth pair of hands.”",
       effect:function(){aff6("Ser Briony Hart",2);return["“Ships do that.” She grins. “So do castles. Let's go and be listened to — properly, with banners.”"]}}]}],
    function(){
      if(brionyJoined())return;
      setFlag("brionyJoined");placeFollowers();SFX.level();
      toast("SER BRIONY HART JOINS THE CREW","Tide-knight and herald of Vaelmere. The party is five.",6200);
      gainXp(22,P.x,P.y);updateObjective();updateHUD();
    });
}
if(window.LEVIATHAN.combos&&!window.LEVIATHAN.combos.some(function(c){return c.id==="standard"}))
  window.LEVIATHAN.combos.push({id:"standard",name:"Herald's Standard",crew:"Ser Briony Hart",cost:60,color:"#f2c85a",
    desc:"Briony raises the standard and the whole crew stands true: herald-gold light over every foe close by, and the crew mended in the announcement.",
    unlocked:function(){return brionyJoined()&&((P.q.aff["Ser Briony Hart"]||0)>=2||flag("heraldBoss"))},
    hint:"Briony must take the fifth berth; regard or the silenced Herald unlocks it."});
var _triggerCombo6=window.LEVIATHAN.triggerCombo;
function standardSelected6(){
  var combos=window.LEVIATHAN.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="standard"&&sel.unlocked());
}
function triggerCombo6(){
  var combos=window.LEVIATHAN.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  if(!sel||sel.id!=="standard"||!sel.unlocked())return _triggerCombo6();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  var charge=window.LEVIATHAN.comboCharge?window.LEVIATHAN.comboCharge():0;
  if(charge<sel.cost){
    toast(sel.name+" needs "+sel.cost+" charge","Charge "+Math.floor(charge)+" / 100 — it builds as the crew fights. Land hits, take hits, together.",4200);
    SFX.deny();return false;
  }
  var foes=enemies.filter(function(e){
    return e.map===P.map&&e.hp>0&&dist(P.x,P.y,e.x,e.y)<8});
  if(!foes.length){
    toast(sel.name+" held","No foe in reach — Briony keeps the standard furled for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,52,3.8,1,.11,-1.4);
  [392,523,659,784].forEach(function(f,i){tone(f,.32,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    if(brionyNPC)spawnProjectile(brionyNPC.x,brionyNPC.y-.8,e.x,e.y-.4,"ember",1,1,true);
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(30,42))+P.lv*2,dx/d,dy/d,2.4,true);
    e.stunT=Math.max(e.stunT||0,1.2);
  });
  healPlayer(14);restoreMp(6);
  toast("HERALD'S STANDARD","Briony, announcing: “Crew of the Gullwing — stand true!”",4600);
  SFX.hit();updateHUD();
  return true;
}
window.LEVIATHAN.triggerCombo=triggerCombo6;
/* the proven combo button and G key call the earlier layer's own
   triggerCombo, so intercept in the capture phase when the standard
   is the selected technique */
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&standardSelected6()){
    e.preventDefault();e.stopPropagation();audio();triggerCombo6();
  }
},true);
var _ensureHUD6a=ensureHUD;
ensureHUD=function(){
  _ensureHUD6a();
  var b=$("comboBtn");
  if(b&&!b.dataset.standardHook){
    b.dataset.standardHook="1";
    b.addEventListener("pointerdown",function(e){
      if(standardSelected6()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();triggerCombo6();
      }
    },true);
  }
};
window.LEVIATHAN.castleUnlocked=castleUnlocked;
window.LEVIATHAN.castleGate=CASTLE_GATE;
window.LEVIATHAN.banners=BANNERS;
window.LEVIATHAN.raiseBanner=raiseBanner;
window.LEVIATHAN.enterCourt=enterCourt;
window.LEVIATHAN.brionyJoined=brionyJoined;
window.LEVIATHAN.joinBriony=joinBrionyScene;
})();
