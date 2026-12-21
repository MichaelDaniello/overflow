/* Leviathan game script 028 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION VIII — Aurelith, the Listening Above,
   the ninth shore; the Unstruck Belfry and its five chimes; second
   chapters for every crew personal quest; the Vaelmere trade-charter
   consequence arc; festival rival rematches; hold expansions at the
   Steamworks; and the Epilogue Voyage, every shore with the whole
   chord. A layer over the proven core and Expansions II–VII, in the
   same manner: extend the data, wrap the behaviour, break nothing
   that playtested well. LEV2 save codes from earlier voyages load
   unchanged; every new field defaults in through q.scenes / q.talk /
   q.aff, and new items, gear and Orbs ride the dynamic whitelists.
   Chest and pickup indices are appended, never moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff8(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed8(name){return npcs.filter(function(n){return n.name===name})[0]}
function aboveUnlocked(){return flag("unheardBoss")||flag("aboveVisited")}
function hasOrb8(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}

/* ---------- new goods: dawnfin & cloudberry, a dawn tart, aurel
   gear, keepsakes, and the Aurel Orb ---------- */
function mealUse8(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The Above approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.dawnfin={name:"Dawnfin",icon:"fish",color:"#ffd98a",
  desc:"A gold-pink fish from Aurelith's dock, warm as first light. Bake it in a tart with cloudberry, or sell it to Jonah Bright."};
ITEMS.cloudberry={name:"Cloudberry",icon:"herb",color:"#f2a8c8",
  desc:"Aurelith meadow fruit, pale gold and honeyed, grown where the rain falls upward on still mornings. A cooking ingredient."};
ITEMS.dawnTart={name:"Dawn Tart",icon:"meal",color:"#ffd98a",
  desc:"Restores 85 HP and 32 MP. ATK +8, DEF +6 for 5 minutes. Iona Vale glazes it until it holds the sunrise.",
  use:mealUse8(85,32,8,6,5,"Dawn Tart")};
ITEMS.plumPie={name:"Vaelmere Plum Pie",icon:"meal",color:"#a83a5e",
  desc:"Restores 60 HP and 22 MP. ATK +5, DEF +5 for 5 minutes. Maud's best berries, under the Queen's own seal — borrowed or otherwise.",
  use:mealUse8(60,22,5,5,5,"Vaelmere Plum Pie")};
GEAR.dawnblade={slot:"weapon",name:"Dawnblade",icon:"sword",color:"#ffd98a",atk:34,sockets:3,
  desc:"The Unstruck Belfry's own blade, kept for whoever rings the five chimes true. It holds tide, gale, below G, prism, and first light in one edge. ATK +34 · 3 Orb sockets."};
GEAR.aurelCoat={slot:"armor",name:"Aurel Coat",icon:"armor",color:"#f2e2c8",def:18,sockets:2,
  desc:"Aurelith dawncloth over riveted linen, cut for standing in first light and being listened to. DEF +18 · 2 Orb sockets."};
GEAR.dawnCharm={slot:"charm",name:"Dawn Charm",icon:"charm",color:"#ffd98a",maxHp:16,maxMp:14,atk:2,def:1,
  desc:"A thumb-sized sun of Aurelith glass, warm before sunrise. Max HP +16, Max MP +14, ATK +2, DEF +1."};
GEAR.chordShores={slot:"charm",name:"Chord of Shores",icon:"charm",color:"#ffe08a",maxHp:24,maxMp:18,atk:3,def:3,
  desc:"Given for the Epilogue Voyage: every shore, visited with the whole chord. Max HP +24, Max MP +18, ATK +3, DEF +3."};
GEAR.wrenLetter={slot:"charm",name:"Wren's Letter",icon:"charm",color:"#e8bc4e",maxHp:10,maxMp:10,atk:1,
  desc:"A reply, finally sent and finally answered. Max HP +10, Max MP +10, ATK +1."};
GEAR.marenMargin={slot:"charm",name:"Maren's Margin",icon:"charm",color:"#a8e2f8",maxHp:10,maxMp:12,def:1,
  desc:"The last page of the atlas, finished from inside the light. Max HP +10, Max MP +12, DEF +1."};
GEAR.tovaThaw={slot:"charm",name:"Tova's First Thaw",icon:"charm",color:"#b8f2ff",maxHp:12,maxMp:10,atk:1,
  desc:"Warm water, chosen on purpose. Max HP +12, Max MP +10, ATK +1."};
GEAR.brionyRibbon={slot:"charm",name:"Briony's Ribbon",icon:"charm",color:"#c86a9a",maxHp:12,maxMp:12,def:1,
  desc:"A herald's ribbon, announced and her own. Max HP +12, Max MP +12, DEF +1."};
ORBS.aurel={name:"Aurel Orb",color:"#ffd98a",spell:"Dawn Chorus",mp:10,
  desc:"From the Unstruck Belfry, above the Listening Deep. Slot it to cast Dawn Chorus (10 MP): first light chains foe to foe, harder with every voice, and the crew's magic mends in the ringing."};
["dawnfin","cloudberry","dawnTart","plumPie"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.aurel==null)P.orbsOwned.aurel=0;
SHOPS.dawnDrift={title:"THE DAWN & DRIFT",
  greet:"Iona Vale sets out five cups before you've finished ducking the doorframe. “Beds, broth, and a sunrise that holds still. Sit, captain — the meadow can wait its turn.”",
  entries:[{kind:"service",id:"rest",price:30,name:"Rest until morning",icon:"moon",color:"#f2d98a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:18,name:"Dawn broth",icon:"meal",color:"#e8b88a",desc:"Restore 30 HP. Something in it is definitely dawnfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"cloudberry",price:22},
           {kind:"item",id:"elixir",price:95}]};
SHOPS.aurelObs={title:"AUREL OBSERVATORY",
  greet:"Cassian Rue holds a coat up to the first light and the light behaves. “Dawncloth, captain. It has stood in the Above for three hundred years and looks like it meant to.”",
  entries:[{kind:"gear",id:"aurelCoat",price:980},{kind:"gear",id:"dawnCharm",price:680},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:34},{kind:"sell",id:"gear",price:40}]};
SHOPS.ruth={title:"RUTH CALDER — PROVISIONS",
  greet:"Ruth Calder weighs cloudberries against a brass chime and finds the berries heavier. “Provisions, potions, dawnfeathers for the trade, and meadow gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"cloudberry",price:20},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoAurel",price:85},
           {kind:"sell",id:"dawnfin",price:58},{kind:"sell",id:"glassfin",price:54},
           {kind:"sell",id:"shell",price:32}]};
SHOPS.jonah={title:"JONAH BRIGHT — FISH & CHIMES",
  greet:"Jonah Bright mends a net with his teeth and one eyebrow raised. “Dawnfin off this dock, captain, warm as first light. The rematch board keeps the names; the gulls keep the score.”",
  entries:[{kind:"item",id:"rod",price:40},
           {kind:"sell",id:"dawnfin",price:62},{kind:"sell",id:"glassfin",price:56},
           {kind:"sell",id:"crownfin",price:54},{kind:"sell",id:"gullfish",price:130},
           {kind:"sell",id:"shell",price:32}]};
if(window.LEVIATHAN.recipes&&!window.LEVIATHAN.recipes.some(function(r){return r.meal==="dawnTart"}))
  window.LEVIATHAN.recipes.push({meal:"dawnTart",needs:{dawnfin:1,cloudberry:1}});

/* ---------- geography: Aurelith, the Listening Above, southeast
   past Port Serein where the above-current runs ---------- */
var AUREL={x:94,y:113,rx:9.5,ry:6};
(function carveAurelith(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-AUREL.x)/AUREL.rx,ey=(y+.5-AUREL.y)/AUREL.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-97.5)/2,py=(y+.5-114.6)/1.1;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
  }
  stamp(worldTiles,81,112,4,3,T.DOCK);
  stampPath(worldTiles,84,113,94,113,1.1,T.DIRT);
  stampPath(worldTiles,94,113,91,111,1,T.DIRT);
  stampPath(worldTiles,94,113,99,111,1,T.DIRT);
  stampPath(worldTiles,94,113,91,115,1,T.DIRT);
  stampPath(worldTiles,94,114,94,117,1,T.DIRT);
  stampPath(worldTiles,94,113,89,113,1,T.DIRT);
  stampPath(worldTiles,84,113,86,111,1,T.DIRT);
  BUILDINGS.push(
    {x:88,y:108,w:6,h:3,wall:"#fff6e0",roof:"#e8a13a",roofD:"#c47f24",
     sign:"DAWN & DRIFT",signBg:"#7a4a1e",awning:"#ffd98a",chimney:true,door:"#5e3a26"},
    {x:96,y:108,w:6,h:3,wall:"#fdf3e2",roof:"#7a6ac8",roofD:"#5e4ea8",
     sign:"AUREL OBSERVATORY",signBg:"#463078",awning:"#c8b8f2",door:"#463078",tower:true},
    {x:96,y:115,w:6,h:3,wall:"#fdf0dc",roof:"#d85a7a",roofD:"#b0425e",
     sign:"RUTH'S PROVISIONS",signBg:"#7a2c44",awning:"#f2a8c8",door:"#7a3a4a"});
  for(y=104;y<122;y++)for(x=76;x<108;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[85,113],[86,111],[91,111],[99,111],[91,115],[94,113],[94,117],
    [89,113],[92,115],[84,111],[99,118],[94,111],[97,114],[90,113]];
  for(y=107;y<120;y++)for(x=85;x<104;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*3.9)>.8){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,aurel:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=104;y<122;y++)for(x=76;x<108;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  LAMPS.push({x:90,y:113},{x:98,y:113},{x:94,y:115});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:85,y:114,barrel:true},{x:97,y:112,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:86,y:116,s:1.15,aurel:true},{x:102,y:111,s:1.25,aurel:true},
             {x:101,y:116,s:1.1,aurel:true},{x:89,y:118,s:1.05,aurel:true});
  ROCKS.slice(-4).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:85,y:110,lean:.16},{x:102,y:114,lean:-.13});
  worldSolid[110][85]=true;worldSolid[114][102]=true;
  SIGNS.push({x:87,y:110,name:"Aurelith Board",lines:[
    "AURELITH — THE LISTENING ABOVE, NINTH SHORE",
    "Inn and observatory north, provisions southeast, and the Unstruck Belfry below the south chimes. Mind the order: tide, gale, below G, prism, above.",
    "— I. Vale, innkeeper. Visitors who can stand the first light get the good prices. Visitors who can't get broth."]});
  worldSolid[110][87]=true;
  SIGNS.push({x:92,y:117,name:"Belfry Stone",lines:[
    "THE UNSTRUCK BELFRY",
    "Five chimes keep the reliquary: tide, gale, the note below G, prism, and above — azure, green, violet, bright, gold. Ring them true and take only what the dawn gives back. The First Listener below keeps the order, and the grudge."]});
  worldSolid[117][92]=true;
  worldSolid[118][94]=true;
  function reachable(tx,ty){
    var seen={},q=[[85,113]];seen["85,113"]=1;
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
  [[91,111],[99,111],[91,115],[94,117],[89,113],[86,111],[99,118]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(85,tg[0]);cx<=Math.max(85,tg[0]);cx++)
        if(worldTiles[113][cx]!==T.SEA&&worldTiles[113][cx]!==T.SHALLOW)worldSolid[113][cx]=false;
      for(var cy=Math.min(113,tg[1]);cy<=Math.max(113,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].aurel&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[118][94]=true;
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board: southeast past Port Serein, the above-current opens for crews who have silenced the Unheard below the Deep. Aurelith holds its first light there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint8(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Unstruck Belfry, below the meadow ---------- */
var belfryMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[5,8],[11,8],[32,8],[38,8],[19,7],[24,7]]);
MAPS.belfry=belfryMap;
MAP_TORCHES.belfry=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Aurelith folk ---------- */
addNPC({name:"Iona Vale",role:"Innkeeper · Dawn & Drift",x:91,y:111,
  look:{skin:"#e8c49a",hair:"#d8d2c2",bun:true,tunic:"#e8a13a",skirt:"#c47f24",apron:"#fff6e0"},
  lines:["Iona Vale. I keep the inn, the dock ledger, and the sunrise, in that order of difficulty. Five cups, captain — I count crews the way Odile counts glasses.",
    "Mind you don't go listening at the Belfry door after dark. Some guests swear the First Listener rehearses down there, in five notes. I tell them it's the chimes in the meadow. Mostly I believe that."]});
addNPC({name:"Cassian Rue",role:"Star-chart keeper · Aurel Observatory",x:99,y:111,lantern:true,
  look:{skin:"#f2e2cc",hair:"#463078",bun:true,headband:"#ffd98a",tunic:"#7a6ac8",skirt:"#5e4ea8",apron:"#fdf3e2"},
  lines:["Cassian Rue. I chart the sky the way Maren Quill charts the dark and Tova Renn charts the cold — from inside it, whenever a captain lets me. Sisters in trade, rivals in everything else.",
    "The Dawnblade is below, in the Belfry, and no — I won't sell you a copy. Some things the chimes keep. Tide, gale, below G, prism, above. Earn it properly."]});
addNPC({name:"Ruth Calder",role:"Provisioner · Aurelith",x:99,y:118,
  look:{skin:"#c98f66",hair:"#4a3423",bun:true,tunic:"#d85a7a",skirt:"#b0425e",apron:"#fdf0dc"},
  lines:["Ruth Calder. Provisions, potions, cloudberries from the meadow, and dawnfeathers for the trade — Ysolt in Gulvane pays ◆175 a crate and pretends she isn't excited.",
    "Eat before the dungeon. Maud's rule, Juna's rule, Hessa's rule, Odile's rule, Iona's rule — every shore says it because every shore is right."]});
addNPC({name:"Jonah Bright",role:"Fisher · Aurelith dock",x:84,y:111,rod:true,
  look:{skin:"#b8895e",hair:"#1e3a4a",headband:"#ffd98a",tunic:"#2a6a7a",pants:"#4a4238",satchel:true},
  lines:["Jonah Bright. I fish the dock, the warm pool, and anywhere the first light holds still long enough to lie to me. Dawnfin run gold here — warm as sunrise, twice as smug.",
    "The festival board keeps the names, and when the finals are fished the rivals demand rematches at Gulvane pier. Three catches, one name at a time. The gulls keep score and they are merciless."]});
addNPC({name:"Perrin Vale",role:"Chime-runner · Aurelith",x:94,y:112,lantern:true,
  waypoints:[[94,112],[92,113],[94,114],[95,114]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#8a5a2e",headband:"#ffd98a",tunic:"#f2d98a",pants:"#5e4a34"},
  lines:["I'm Perrin. I run messages for Iona when the light is right, which is always, because the light here has a schedule and opinions. Cassian's my aunt. She says the chimes are a lock the dawn picks.",
    "Tide, gale, below G, prism, above. Azure, green, violet, bright, gold. I sing it to the gulls. When all five stand true, something below stands up. Don't tell Iona I said that."]});

/* ---------- Aurelith & Belfry foes and treasure (appended) ---------- */
var KIND8={
  dawnclamp:{hp:132,xp:78,gold:[50,80],name:"Dawnclamp"},
  chimewraith:{hp:118,xp:82,gold:[52,84],name:"Chime Wraith"},
  cloudbrute:{hp:268,xp:112,gold:[74,112],name:"Cloudback Brute"},
  firstlistener:{hp:980,xp:650,gold:[760,940],name:"The First Listener"}
};
function addKind8(kind,map,x,y,scale){
  var base=(kind==="chimewraith"||kind==="firstlistener")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND8[kind].hp*(scale||1));
  return e;
}
addKind8("dawnclamp","world",88,117.5,1.25);
addKind8("chimewraith","world",101,117.5,1.25);
addKind8("cloudbrute","world",100,109,1.4);
addKind8("chimewraith","belfry",8,10,1.3);
addKind8("chimewraith","belfry",35,10,1.3);
addKind8("dawnclamp","belfry",16,20,1.35);
addKind8("dawnclamp","belfry",27,20,1.35);
addKind8("cloudbrute","belfry",21,13,1.5);
var firstBoss=addKind8("firstlistener","belfry",21,6,2.4);
addChest("world",86,117,{gold:380},"Aurelith coffer");
addChest("world",102,112,{item:"elixir",amount:1},"Meadow cache");
addChest("belfry",5,7,{gold:460},"Belfry offering coffer");
addChest("belfry",38,7,{gold:460},"Belfry offering coffer");
addChest("belfry",18,4,{gear:"dawnblade"},"Dawn reliquary");
addChest("belfry",21,3,{orb:"aurel"},"Aurel reliquary");
addPickup("cloudberry","world",90,116,2);
addPickup("cloudberry","world",91,117,2);
addPickup("potion","world",84,114,1);
addPickup("potion","belfry",12,20,1);
addPickup("tonic","belfry",31,20,1);
addPickup("cloudberry","belfry",21,18,1);

/* ---------- landing, the above-current gate, the doors ---------- */
LANDINGS.push({id:"aurelith",label:"Land at Aurelith",verb:"LAND",
  x:85.5,y:113.5,dir:"right",shipX:79.5,shipY:113.5,heading:Math.PI,music:.72,
  toast:"Ashore at Aurelith",sub:"Dawn meadow, glass chimes, and light with opinions."});
var _shipLocation8=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,79.5,113.5)<3)
    return"Moored at the Aurelith landing";
  return _shipLocation8();
};
var ABOVE_GATE={x:94,y:113,r:12.5,tier:9,name:"Aurelith",
  why:"The above-current sets her back like light off a mirror. Southeast past Serein the chart is blank until the Unheard has been silenced below the Deep — tide, gale, below G and prism only argue a channel open for a crew that has heard the whole chord from underneath."};
SEA_GATES.push(ABOVE_GATE);
var _updateSailing8=updateSailing;
updateSailing=function(dt){
  var gi=SEA_GATES.indexOf(ABOVE_GATE);
  if(aboveUnlocked()&&gi>=0)SEA_GATES.splice(gi,1);
  if(!aboveUnlocked()&&gi<0)SEA_GATES.push(ABOVE_GATE);
  _updateSailing8(dt);
  if(!aboveUnlocked()){
    var dx=ship.x-ABOVE_GATE.x,dy=ship.y-ABOVE_GATE.y;
    var d=Math.sqrt(dx*dx+dy*dy);
    if(d<ABOVE_GATE.r){
      var base=Math.atan2(dy,dx),placed=false;
      for(var oi=0;oi<=20&&!placed;oi++){
        var offs=oi===0?[0]:[oi*.09,-oi*.09];
        for(var oj=0;oj<offs.length;oj++){
          var a=base+offs[oj];
          var bx=clamp(ABOVE_GATE.x+Math.cos(a)*ABOVE_GATE.r,3.5,144.5);
          var by=clamp(ABOVE_GATE.y+Math.sin(a)*ABOVE_GATE.r,55.5,120.5);
          if(!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
        }
      }
      if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
    }
  }
};
var _landAt8=landAt;
landAt=function(sp){
  _landAt8(sp);
  if(sp.id==="aurelith")setTimeout(function(){
    if(!flag("aboveVisited")){
      setFlag("aboveVisited");gainXp(32,P.x,P.y);
      toast("AURELITH — NINTH SHORE","An inn, an observatory, provisions, and the Unstruck Belfry below.",6200);
      scene([
        {who:"Aurelith, the Listening Above",text:"Dawn meadow, glass chimes holding the light in five notes, cloudberries on the garden wall — and below the south chimes, a door the first light keeps knocking on, politely, for three hundred years."},
        {who:"Ser Briony Hart",text:"Southeast, past Serein, exactly where the above-current runs. Cold shore, warm shore, storm shore, castle shore, bright shore, dawn shore, captain. The chart is learning light."},
        {who:"Wren Halloway",text:"Nine shores. Nine. Together, as always. And eat before the dungeon. Every shore's rule travels — this one just travels at sunrise."}],
        function(){updateObjective()});
    }
  },750);
};
function enterBelfry(){
  fadeSwap(function(){
    P.map="belfry";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(784,.9,"sine",.1,1568);
    if(!flag("enteredBelfry")){
      setFlag("enteredBelfry");gainXp(28,P.x,P.y);
      toast("THE UNSTRUCK BELFRY","Five chimes, bright water, and a Listener keeping the order.",6000);
      setTimeout(function(){scene([
        {who:"The Unstruck Belfry",text:"A hall below the meadow, chimes hanging in still air — tide, gale, below G, prism, above — and at the far end, a brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Tide, gale, below G, prism, above — azure, green, violet, bright, gold. Ring each chime in order, captain, and the reliquary opens. So does the Listener. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles under a dawn shore. Because the bright ones were getting predictable. Together, as always — and mind the water. The water minds back, in five notes."}])},700);
    }else toast("The Unstruck Belfry","The chimes have rearranged themselves. Politely, but at sunrise.");
    setMusicLevel(.5);updateObjective();
  });
}
function exitBelfry(){
  fadeSwap(function(){
    P.map="world";P.x=94.5;P.y=116.8;P.dir="down";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Aurelith's chimes hold the light once, above water this time.");
    setMusicLevel(.72);updateObjective();
  });
}
var CHIMES=[
  {id:"tide",x:6.5,y:9.5,color:"#3aa8d8",note:392,label:"Ring the tide chime (G)",name:"the tide chime"},
  {id:"gale",x:37.5,y:9.5,color:"#7ad8a8",note:587,label:"Ring the gale chime (the bell)",name:"the gale chime"},
  {id:"umbral",x:13.5,y:20.5,color:"#9a7ae8",note:196,label:"Ring the chime below G",name:"the chime below G"},
  {id:"prism",x:30.5,y:20.5,color:"#b8e8e2",note:784,label:"Ring the prism chime",name:"the prism chime"},
  {id:"above",x:22.5,y:12.5,color:"#ffd98a",note:1046,label:"Ring the above chime",name:"the above chime"}];
function ringChime(b){
  if(flag("chimesDone")){
    showDialogue("The chimes",["Tide, gale, below G, prism, above — the five chimes still stand true, and the belfry light braids through them companionably now."]);
    return;
  }
  var step=num("#chimeSeq");
  if(CHIMES[step]&&CHIMES[step].id!==b.id){
    setNum("#chimeSeq",0);
    SFX.deny();tone(147,.8,"sine",.12,98);
    showDialogue("The chimes",["The light falls slack and the notes clash mid-air. Tide, gale, below G, prism, above — azure, green, violet, bright, gold. Begin again, captain. The Listener is patient. The Listener is always patient."]);
    updateObjective();
    return;
  }
  step++;setNum("#chimeSeq",step);
  tone(b.note,1.4,"sine",.13);noiseSfx(.4,.05,1600);
  spawnBurst(b.x,b.y-1.4,b.color,28,2.3,.95,.09,-1.2);
  if(step<CHIMES.length){
    toast(b.name.charAt(0).toUpperCase()+b.name.slice(1)+" stands true",
      "Tide, gale, below G, prism, above. ("+step+" / 5 rung)",4200);
    updateObjective();
    return;
  }
  setFlag("chimesDone");gainXp(90,P.x,P.y);SFX.level();
  [98,196,392,587,784,1046].forEach(function(f,i){tone(f,1.8,"sine",.1,null,i*.18)});
  scene([
    {who:"The Unstruck Belfry",text:"Tide. Gale. Below G. Prism. Above. The five chimes settle, the still air braids through them in one whole chord — and the brightness at the far end of the hall stands up with it, listener-straight."},
    {who:"The First Listener",text:"WHO RINGS. WHO ANNOUNCES THE CREW OF THE GULLWING. WHO COMES INTO THE INSIDE OF THE DAWN—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in five notes! Captain — together, like always! The Aurel reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE FIRST LISTENER","Stand true, captain. Mind the first light.",6400)});
}
/* the portal between the Below and the Above: the current carries
   the Gullwing with the crew, so no one is ever stranded */
function portalToAbove(){
  if(!flag("unheardBoss")){
    showDialogue("The Listening Above",[
      "The dark above the sanctum is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for the whole chord, heard from underneath.",
      "Silence the Unheard first, captain: tide, gale, below G, prism, sounded true below the name. Then the Above will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=94.5;P.y=113.5;P.dir="down";clickTarget=null;
    ship.x=79.5;ship.y=113.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(784,1.1,"sine",.12,1568);
    if(!flag("aboveVisited")){
      setFlag("aboveVisited");gainXp(32,P.x,P.y);
      toast("AURELITH — NINTH SHORE","Through the Below, into the Above. The Gullwing rides the current with you.",6800);
      setTimeout(function(){scene([
        {who:"Aurelith, the Listening Above",text:"Dawn meadow, glass chimes, cloudberries — and the Gullwing settling at the west landing as if the current had carried her the whole way, politely, from underneath the name."},
        {who:"Wren Halloway",text:"Nine shores, captain, and the last one was above the deep all along. Together, as always. Eat before the dungeon — this shore's rule travels at sunrise."}])},700);
    }else toast("Aurelith, the Listening Above","The chimes were listening for you, specifically. In harmony, now.");
    setMusicLevel(.72);updateObjective();
  });
}
function portalToBelow(){
  fadeSwap(function(){
    P.map="below";P.x=20.5;P.y=8.5;P.dir="down";clickTarget=null;
    ship.x=58.5;ship.y=91.5;ship.heading=-Math.PI/2;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(73,1.2,"sine",.13,146);
    toast("The Listening Below","Below the inside of the name. The Gullwing waits at the Hollow Crown.");
    setMusicLevel(.26);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:94.5,y:118.5,r:2.4,label:"Enter the Unstruck Belfry",verb:"ENTER",fn:enterBelfry},
  {map:"belfry",x:22.5,y:30.4,r:2.4,label:"Climb back to Aurelith",verb:"LEAVE",fn:exitBelfry},
  {map:"belfry",x:22.5,y:15.5,r:2,label:"Read the belfry tablet",verb:"READ",fn:function(){
    showDialogue("Belfry Tablet",["'WE KEPT THE DAWN IN CHIMES SO THE SHORE WOULD REMEMBER THE FIRST NOTE. TIDE, GALE, BELOW G, PRISM, ABOVE. RING THEM TRUE AND TAKE ONLY WHAT THE DAWN GIVES BACK.'",
      "Underneath, in a chime-runner's careful hand: '— it hums at sunrise. — P.V.'"]);}},
  {map:"below",x:16.5,y:5.5,r:2.3,label:"Step through to the Listening Above",verb:"STEP IN",fn:portalToAbove},
  {map:"world",x:96.5,y:113.5,r:2.3,label:"Step through to the Listening Below",verb:"STEP IN",fn:portalToBelow},
  {map:"world",x:83.5,y:110.5,r:2.3,label:"Fish from the Aurelith dock",verb:"FISH",
   fn:function(){if(window.LEVIATHAN.startFishing)
     window.LEVIATHAN.startFishing({x:81,y:110.5,zone:"aurel",label:"Fish from the Aurelith dock"})}},
  {map:"world",x:92.5,y:115.5,r:2.3,label:"Cook at the Aurelith meadow fire",verb:"COOK",
   fn:function(){if(window.LEVIATHAN.openCooking)
     window.LEVIATHAN.openCooking("The Aurelith meadow fire")}},
  {map:"world",x:86.5,y:111.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Aurelith",
      window.LEVIATHAN.cargo?window.LEVIATHAN.cargo.lines():["Buy where it is made, sell where it is wanted."]);}});
CHIMES.forEach(function(b){
  staticInteract.push({map:"belfry",x:b.x,y:b.y,r:2.3,label:b.label,verb:"RING",
    fn:function(){ringChime(b)}});
});
clearPoint8(86.5,111.5);clearPoint8(92.5,115.5);clearPoint8(96.5,113.5);
window.LEVIATHAN.aboveUnlocked=aboveUnlocked;
window.LEVIATHAN.aboveGate=ABOVE_GATE;
window.LEVIATHAN.chimes=CHIMES;
window.LEVIATHAN.ringChime=ringChime;
window.LEVIATHAN.enterBelfry=enterBelfry;
window.LEVIATHAN.portalToAbove=portalToAbove;
window.LEVIATHAN.portalToBelow=portalToBelow;
window.LEVIATHAN.kind8=KIND8;
})();
