/* Leviathan game script 045 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XII — Errata, the Shore of
   Corrections, the twelfth shore, written into the upper margin
   after the third verse; the Corrected Deep and its four proof
   ribbons; crew personal quests, third chapters; the season-final
   rematch ladder against the whole rival roster; and the fourth
   verse of the Still Water. Canon held: a correction is not a
   conquest, and Leviathan is still the name sailors give the deep,
   rumored, not proven — answered, never killed. All new state
   rides in P.q.talk / P.q.scenes / items / gear / orbs, so LEV2
   save codes carry it and old codes load unchanged. Chest and
   pickup indices are appended, never moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff12(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed12(name){return npcs.filter(function(n){return n.name===name})[0]}
function hasOrb12(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
var L=window.LEVIATHAN;
function ngCycle12(){return L.ngCycle?L.ngCycle():0}
/* Errata is charted only once the deep has answered three times:
   whatever the crew wrote, left blank, or kept silent in the
   margin has had a tide to become a place */
function errataUnlocked(){
  return flag("errataVisited")||flag("stillVerse3Met");
}

/* ---------- new goods: erratafin & proofberry, a second-draft
   stew, corrected gear, keepsakes, cargo, and the Errata Orb --- */
function mealUse12(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The correction approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.erratafin={name:"Erratafin",icon:"fish",color:"#e86a8a",
  desc:"A coral-and-white fish from Errata's dock, striped like a correction ribbon. Bake it in a stew with proofberry, or sell it to Oren Tallow."};
ITEMS.proofberry={name:"Proofberry",icon:"herb",color:"#c83a5e",
  desc:"Errata terrace fruit, coral-red and honeyed, grown where the margin learned to revise itself. A cooking ingredient — it stains, beautifully, and then apologizes."};
ITEMS.secondDraftStew={name:"Second Draft Stew",icon:"meal",color:"#e86a8a",
  desc:"Restores 125 HP and 48 MP. ATK +11, DEF +9 for 5 minutes. Ivo Marr writes the recipe twice and serves the better draft.",
  use:mealUse12(125,48,11,9,5,"Second Draft Stew")};
ITEMS.cargoErrata={name:"Corrected Charts",color:"#f2b8c8",icon:"shell",
  desc:"Cargo. Errata charts of shores that exist, corrected in six hands and one careful seventh. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.correctedBlade={slot:"weapon",name:"Corrected Blade",icon:"sword",color:"#e86a8a",atk:45,sockets:3,
  desc:"The Corrected Deep's own blade, kept for whoever hangs the four proof ribbons true. It holds tide, gale, below G, prism, above, dusk, margin — and the correction around them. ATK +45 · 3 Orb sockets."};
GEAR.proofedCoat={slot:"armor",name:"Proofed Coat",icon:"armor",color:"#6a5ac8",def:25,sockets:2,
  desc:"Errata proof-cloth over riveted linen, revised four times and stronger for every revision. DEF +25 · 2 Orb sockets."};
GEAR.errataCharm={slot:"charm",name:"Errata Charm",icon:"charm",color:"#f2b8c8",maxHp:22,maxMp:20,atk:2,def:2,
  desc:"A thumb-sized correction in coral glass and gold: 'here be listening — revised, politely.' Max HP +22, Max MP +20, ATK +2, DEF +2."};
GEAR.wrenAddress={slot:"charm",name:"Wren's Address",icon:"charm",color:"#e8bc4e",maxHp:14,maxMp:14,atk:2,
  desc:"A corrected address in Wren's grown hand: the Gullwing, wherever she is standing. Max HP +14, Max MP +14, ATK +2."};
GEAR.marenCorrection={slot:"charm",name:"Maren's Correction",icon:"charm",color:"#a8e2f8",maxHp:14,maxMp:16,def:2,
  desc:"One line of atlas margin, corrected by the deep and kept by its keeper. Max HP +14, Max MP +16, DEF +2."};
GEAR.tovaHearth={slot:"charm",name:"Tova's Hearth",icon:"charm",color:"#f28a6a",maxHp:16,maxMp:14,atk:2,
  desc:"A warm saltglass bead from Errata's mirror pool, carried for Frostmere. Max HP +16, Max MP +14, ATK +2."};
GEAR.brionyProclamation={slot:"charm",name:"Briony's Proclamation",icon:"charm",color:"#c86a9a",maxHp:16,maxMp:16,def:2,
  desc:"The twelfth-shore announcement, copied fair and tied with a plum ribbon. Max HP +16, Max MP +16, DEF +2."};
GEAR.odessaSignature={slot:"charm",name:"Odessa's Signature",icon:"charm",color:"#c83a4a",maxHp:14,maxMp:14,atk:3,
  desc:"Captain Odessa Rusk's name, signed by her own hand under her own nameplate. Manners impeccable, ink otherwise. Max HP +14, Max MP +14, ATK +3."};
GEAR.thirdChapter={slot:"charm",name:"The Third Chapter",icon:"charm",color:"#f2b85a",maxHp:20,maxMp:20,atk:3,def:3,
  desc:"Six berths, three chapters of personal matters, every choice landed kindly. Together, as always. Max HP +20, Max MP +20, ATK +3, DEF +3."};
GEAR.wholeRosterPennant={slot:"charm",name:"The Whole Roster Pennant",icon:"charm",color:"#e86a8a",maxHp:22,maxMp:18,atk:5,def:3,
  desc:"Won against every rival on the board — Pell to Odessa herself — in the season-final rematch ladder. The gulls have opinions, and for once they are all admiring. Max HP +22, Max MP +18, ATK +5, DEF +3."};
GEAR.fourthVerse={slot:"charm",name:"The Fourth Verse",icon:"charm",color:"#e86a8a",maxHp:36,maxMp:32,atk:5,def:5,
  desc:"Not a trophy. A verse — the deep's, or something in it, answered in errata order: below, gale, above, prism, tide. It hums in five notes when the water goes still. Max HP +36, Max MP +32, ATK +5, DEF +5."};
ORBS.errata={name:"Errata Orb",color:"#e86a8a",spell:"Emendation",mp:14,
  desc:"From the Corrected Deep, in the upper margin beyond Marginalia. Slot it to cast Emendation (14 MP): a correction lands after the argument — every foe close by is revised, slowed, and the crew mends in the revision."};
["erratafin","proofberry","secondDraftStew","cargoErrata"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.errata==null)P.orbsOwned.errata=0;
SHOPS.secondDraft={title:"THE SECOND DRAFT",
  greet:"Ivo Marr sets out six cups, counts them, and corrects the count to seven in case Odessa is ashore. “Beds, broth, and a shore that revised itself into being. Sit, captain — the terrace can wait its turn.”",
  entries:[{kind:"service",id:"rest",price:42,name:"Rest until morning",icon:"moon",color:"#e86a8a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:24,name:"Correction broth",icon:"meal",color:"#f2b8c8",desc:"Restore 42 HP. Something in it is definitely erratafin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"proofberry",price:28},
           {kind:"item",id:"elixir",price:98}]};
SHOPS.proofworks={title:"VALE PROOFWORKS",
  greet:"Prudence Vale holds a coat up to the light and the light behaves, then corrects the hem. “Proofed cloth, captain. Revised four times. Maren charts the dark, Willa minds the margins, I correct what both of them were too polite to fix.”",
  entries:[{kind:"gear",id:"proofedCoat",price:1450},{kind:"gear",id:"errataCharm",price:960},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:38},{kind:"sell",id:"gear",price:44}]};
SHOPS.oren={title:"OREN TALLOW — PROVISIONS",
  greet:"Oren Tallow weighs proofberries against a brass chart-weight, finds the berries heavier, and corrects the ledger. “Provisions, potions, corrected charts for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"proofberry",price:26},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoErrata",price:115},
           {kind:"sell",id:"erratafin",price:80},{kind:"sell",id:"marginfin",price:74},
           {kind:"sell",id:"shell",price:36}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoErrata"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoErrata",price:235});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoErrata"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoErrata",price:225});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="secondDraftStew"}))
  L.recipes.push({meal:"secondDraftStew",needs:{erratafin:1,proofberry:1}});

/* ---------- geography: Errata, the Shore of Corrections,
   northwest of Marginalia in the upper margin, where the third
   verse's answer had a tide to become a place. White saltglass,
   coral correction ribbons, mirror pools, proof pines. -------- */
var ERRATA={x:116,y:16,rx:9,ry:4.6};
(function carveErrata(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-ERRATA.x)/ERRATA.rx,ey=(y+.5-ERRATA.y)/ERRATA.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* correction terraces north and southeast, mirror pools between */
  stamp(worldTiles,109,12,16,4,T.IGRASS);
  stamp(worldTiles,117,17,8,4,T.ISAND);
  stamp(worldTiles,108,17,6,4,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-123)/1.7,py=(y+.5-20.4)/.75;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-110)/1.4,qy=(y+.5-14.4)/.65;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[20][123]=T.ISAND; /* Tova's pool edge */
  stamp(worldTiles,107,18,5,3,T.DOCK);
  stampPath(worldTiles,112,18,116,17,1.1,T.DIRT);
  stampPath(worldTiles,116,17,113,15,1,T.DIRT);
  stampPath(worldTiles,116,17,121,15,1,T.DIRT);
  stampPath(worldTiles,116,17,121,20,1,T.DIRT);
  stampPath(worldTiles,116,17,116,20,1,T.DIRT);
  stampPath(worldTiles,116,17,124,16,1,T.DIRT);
  stampPath(worldTiles,110,18,111,20,1,T.DIRT);
  BUILDINGS.push(
    {x:110,y:12,w:6,h:3,wall:"#fff6e8",roof:"#d85a7a",roofD:"#b0425e",
     sign:"THE SECOND DRAFT",signBg:"#6e2438",awning:"#f2b8c8",chimney:true,door:"#6e2438"},
    {x:118,y:12,w:6,h:3,wall:"#f2eef8",roof:"#6a5ac8",roofD:"#4e42a0",
     sign:"VALE PROOFWORKS",signBg:"#3a2e72",awning:"#f2b8c8",door:"#3a2e72",tower:true},
    {x:118,y:17,w:6,h:3,wall:"#f7ecd8",roof:"#e8a13a",roofD:"#c47f24",
     sign:"OREN'S PROVISIONS",signBg:"#6e4a1e",awning:"#e86a8a",door:"#6e4a1e"});
  for(y=8;y<21;y++)for(x=102;x<128;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* a shallow correction-channel keeps Errata its own shore:
     no walking to Marginalia before the third verse */
  for(x=110;x<128;x++){
    worldTiles[21][x]=T.SHALLOW;worldSolid[21][x]=true;
  }
  for(var ti=TREES.length-1;ti>=0;ti--)
    if(TREES[ti].y===21&&TREES[ti].x>=110&&TREES[ti].x<128)TREES.splice(ti,1);
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[112,17],[110,18],[111,20],[113,15],[115,15],[121,15],
    [116,16],[116,17],[119,20],[123,20],[124,15],[124,18],[123,16],
    [108,18],[114,18],[110,15],[109,16],[116,20],[112,20],[109,14],[124,14]];
  for(y=12;y<21;y++)for(x=108;x<126;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,errata:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=8;y<21;y++)for(x=102;x<128;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  LAMPS.push({x:114,y:16},{x:120,y:16},{x:116,y:19});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:109,y:17,barrel:true},{x:124,y:19,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:124,y:12,s:1.1,errata:true},{x:108,y:14,s:1,errata:true},
             {x:125,y:20,s:1.05,errata:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:108,y:18,lean:.16},{x:125,y:17,lean:-.13});
  worldSolid[18][108]=true;worldSolid[17][125]=true;
  SIGNS.push({x:110,y:16,name:"Errata Board",lines:[
    "ERRATA — THE SHORE OF CORRECTIONS, TWELFTH SHORE",
    "Inn and proofworks north, provisions southeast, and the Corrected Deep below the south stones. Mind the ribbons: gold lowest, violet above gold and below scarlet, teal highest, no two sharing a notch.",
    "— I. Marr, innkeeper. Visitors the deep has answered three times get the good prices. Visitors it hasn't get directions home, corrected."]});
  worldSolid[16][110]=true;
  SIGNS.push({x:112,y:20,name:"Correction Stone",lines:[
    "THE CORRECTED DEEP",
    "Four proof ribbons keep the reliquary: scarlet, gold, teal, violet. Hang each at its true height — gold lowest, violet above gold and below scarlet, teal highest, no two sharing a notch — and take only what the correction gives back. The Proofreader below keeps the draft, and the grudge."]});
  worldSolid[20][112]=true;
  worldSolid[20][116]=true;
  function reachable(tx,ty){
    var seen={},q=[[112,17]];seen["112,17"]=1;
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
  [[113,15],[121,15],[116,16],[119,20],[123,20],[124,15],[110,18],[111,20]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(112,tg[0]);cx<=Math.max(112,tg[0]);cx++)
        if(worldTiles[17][cx]!==T.SEA&&worldTiles[17][cx]!==T.SHALLOW)worldSolid[17][cx]=false;
      for(var cy=Math.min(17,tg[1]);cy<=Math.max(17,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].errata&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[20][116]=true;
  worldSolid[16][110]=true;
  worldSolid[20][112]=true;
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in coral ink: northwest of Marginalia, in the upper margin, the correction-current opens for crews the deep has answered three times. Errata holds the revision there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint12(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Corrected Deep, below the correction stones --- */
var errataDeepMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[14,15],[29,15],[14,21],[29,21],[5,8],[11,8],[32,8],[38,8],[19,7],[24,7]]);
MAPS.erratadeep=errataDeepMap;
MAP_TORCHES.erratadeep=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Errata folk ---------- */
addNPC({name:"Ivo Marr",role:"Innkeeper · The Second Draft",x:113,y:15,
  look:{skin:"#e8c49a",hair:"#6e2438",bun:true,tunic:"#d85a7a",skirt:"#a83a5e",apron:"#fff6e8"},
  lines:["Ivo Marr. I keep the inn, the dock ledger, and the correction, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Selene counts sunsets, and revise the count when the margin does.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Proofreader rehearses down there, revising. I tell them it's the ribbons settling. Mostly I believe that."]});
addNPC({name:"Prudence Vale",role:"Proofwright · Vale Proofworks",x:121,y:15,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a24",bun:true,headband:"#f2b8c8",tunic:"#6a5ac8",skirt:"#4e42a0",apron:"#f2eef8"},
  lines:["Prudence Vale. Maren charts the water her light can't reach, Willa minds the margins, and I correct what both of them were too polite to fix. Somebody has to mind the revision.",
    "The Corrected Blade is below, in the Deep, and no — I won't sell you a copy. Some things the ribbons keep. Gold lowest, violet above gold and below scarlet, teal highest. Earn it properly."]});
addNPC({name:"Oren Tallow",role:"Provisioner & fisher · Errata",x:119,y:20,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#e86a8a",tunic:"#e8a13a",pants:"#4a4238",satchel:true},
  lines:["Oren Tallow. Provisions, potions, proofberries from the terrace, and corrected charts for the trade — Ysolt in Gulvane pays ◆235 a crate and pretends she isn't excited. I correct that down in the ledger. She is excited.",
    "Erratafin run coral off this dock — striped like ribbons, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Kit Sorn",role:"Correction-runner · Errata",x:116,y:18,lantern:true,
  waypoints:[[116,18],[114,18],[116,19],[118,18]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#e86a8a",headband:"#f2b8c8",tunic:"#f2d98a",pants:"#6e2438"},
  lines:["I'm Kit. I run corrections for Ivo when the light is right, which is always, because the light here has a schedule and opinions. Prudence is my aunt. She says the ribbons are a lock the revision picks.",
    "Scarlet second-highest, gold lowest, teal highest, violet second-lowest — that's how they hang true, every listening. When all four stand at their heights, something below stands up. Don't tell Ivo I said that."]});

/* ---------- Errata & Deep foes and treasure (appended) --------- */
var KIND12={
  errataclamp:{hp:180,xp:104,gold:[66,104],name:"Errataclamp"},
  proofwraith:{hp:162,xp:108,gold:[70,108],name:"Proof Wraith"},
  erratabrute:{hp:360,xp:146,gold:[98,146],name:"Errata Brute"},
  proofreader:{hp:1080,xp:860,gold:[1000,1250],name:"The Proofreader"}
};
function addKind12(kind,map,x,y,scale){
  var base=(kind==="proofwraith"||kind==="proofreader")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND12[kind].hp*(scale||1));
  return e;
}
addKind12("errataclamp","world",108,15,1.25);
addKind12("proofwraith","world",124,13,1.25);
addKind12("erratabrute","world",122,20,1.4);
addKind12("proofwraith","erratadeep",8,10,1.3);
addKind12("proofwraith","erratadeep",35,10,1.3);
addKind12("errataclamp","erratadeep",16,20,1.35);
addKind12("errataclamp","erratadeep",27,20,1.35);
addKind12("erratabrute","erratadeep",21,13,1.5);
var errataBoss=addKind12("proofreader","erratadeep",21,6,2.4);
addChest("world",124,14,{gold:520},"Errata coffer");
addChest("world",109,14,{item:"elixir",amount:1},"Terrace cache");
addChest("erratadeep",5,7,{gold:620},"Correction offering coffer");
addChest("erratadeep",38,7,{gold:620},"Correction offering coffer");
addChest("erratadeep",18,4,{gear:"correctedBlade"},"Correction reliquary");
addChest("erratadeep",21,3,{orb:"errata"},"The errata reliquary");
addPickup("proofberry","world",111,19,2);
addPickup("proofberry","world",122,15,2);
addPickup("potion","erratadeep",12,20,1);
addPickup("tonic","erratadeep",31,20,1);
addPickup("proofberry","erratadeep",21,18,1);

/* ---------- landing, the correction-current gate, the doors --- */
LANDINGS.push({id:"errata",label:"Land at Errata",verb:"LAND",
  x:112.5,y:17.5,dir:"right",shipX:107.5,shipY:22.5,heading:Math.PI,music:.74,
  toast:"Ashore at Errata",sub:"Saltglass terraces, coral ribbons, and light with revisions."});
var _shipLocation12=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,107.5,22.5)<3)
    return"Moored at the Errata landing";
  return _shipLocation12();
};
var ERRATA_GATE={x:116,y:16,r:13,tier:12,name:"Errata",
  why:"The correction-current sets her back like a line being revised. Northwest of Marginalia the chart is blank until the deep has answered three times — the third verse corrects this shore into being, and only for a crew that has heard it."};
SEA_GATES.push(ERRATA_GATE);
var _updateSailing12=updateSailing;
updateSailing=function(dt){
  var gi=SEA_GATES.indexOf(ERRATA_GATE);
  if(errataUnlocked()&&gi>=0)SEA_GATES.splice(gi,1);
  if(!errataUnlocked()&&gi<0)SEA_GATES.push(ERRATA_GATE);
  _updateSailing12(dt);
  if(!errataUnlocked()){
    var dx=ship.x-ERRATA_GATE.x,dy=ship.y-ERRATA_GATE.y;
    var d=Math.sqrt(dx*dx+dy*dy);
    if(d<ERRATA_GATE.r){
      var base=Math.atan2(dy,dx),placed=false;
      for(var oi=0;oi<=24&&!placed;oi++){
        var offs=oi===0?[0]:[oi*.09,-oi*.09];
        for(var oj=0;oj<offs.length;oj++){
          var a=base+offs[oj];
          var bx=clamp(ERRATA_GATE.x+Math.cos(a)*ERRATA_GATE.r,3.5,144.5);
          var by=clamp(ERRATA_GATE.y+Math.sin(a)*ERRATA_GATE.r,14.5,120.5);
          if(!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
        }
      }
      if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
    }
  }
};
var _landAt12=landAt;
landAt=function(sp){
  if(sp.id==="errata"&&!errataUnlocked()){
    showDialogue("Errata, the Shore of Corrections",[
      "The correction-current sets the Gullwing back like a line being revised. Somewhere northwest of Marginalia there is a shore the chart politely omits — Maren's upper margin for it is blank, for now.",
      "“Third-verse water, captain,” Wren says. “Answer the Still Water in margin order, and whatever we write there becomes a place. Not before.”"]);
    return;
  }
  _landAt12(sp);
  if(sp.id==="errata")setTimeout(function(){
    if(!flag("errataVisited")){
      setFlag("errataVisited");gainXp(44,P.x,P.y);
      toast("ERRATA — TWELFTH SHORE","An inn, a proofworks, provisions, and the Corrected Deep below.",6200);
      scene([
        {who:"Errata, the Shore of Corrections",text:"White saltglass holding the light in coral and gold, mirror pools holding the sky the right way up for once, proofberries on the terrace wall — and below the south stones, a door the correction keeps knocking on, politely, since the margin came back revised."},
        {who:"Ser Briony Hart",text:"Northwest of Marginalia, in the upper margin, exactly where the correction said. Dawn shore, dusk shore, margin shore — and now the corrected shore, captain. The chart is learning to revise itself."},
        {who:"Wren Halloway",text:"Twelve shores. Twelve. And this one only exists because the deep asked us a question and waited for the answer to become a place. Together, as always. Eat before the dungeon — this shore's rule travels with revisions."}],
        function(){updateObjective()});
    }
  },750);
};
function enterErrataDeep(){
  if(!errataUnlocked()){
    showDialogue("The Corrected Deep",[
      "The door below the south stones is shut the way a draft shuts — gradually, and then completely. This is third-verse water, captain: answer the Still Water in margin order, and the correction will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="erratadeep";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(880,.9,"sine",.1,1760);
    if(!flag("enteredErrataDeep")){
      setFlag("enteredErrataDeep");gainXp(40,P.x,P.y);
      toast("THE CORRECTED DEEP","Four proof ribbons, coral-bright water, and a Proofreader keeping the draft.",6000);
      setTimeout(function(){scene([
        {who:"The Corrected Deep",text:"A hall below the terrace, four great ribbons hanging in still air — scarlet, gold, teal, violet, none of them at its true height — and at the far end, a coral brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Four ribbons, captain, and a herald's order for them: gold lowest, violet above gold and below scarlet, teal highest, no two sharing a notch. Hang them true and the reliquary opens. So does the Proofreader. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles in the correction. Because the margin ones were getting predictable. Together, as always — and mind the water. The water minds back, in coral."}])},700);
    }else toast("The Corrected Deep","The ribbons have rearranged themselves. Politely, but in revision.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitErrataDeep(){
  fadeSwap(function(){
    P.map="world";P.x=116.5;P.y=19.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Errata's terraces hold the light once, above water this time.");
    setMusicLevel(.74);updateObjective();
  });
}
/* the four proof ribbons: each lever raises its ribbon one notch,
   wrapping from highest to lowest. They begin scarlet lower-middle,
   gold highest, teal lowest, violet upper-middle; the true hanging
   is gold lowest, violet second-lowest, scarlet second-highest,
   teal highest, and the lever by the door resets the draft. */
var RIBBONS=[
  {id:"scarlet",name:"scarlet",color:"#e0455e",freq:587,x:16.5},
  {id:"gold",name:"gold",color:"#e8bc4e",freq:392,x:19.5},
  {id:"teal",name:"teal",color:"#2a9d8f",freq:784,x:22.5},
  {id:"violet",name:"violet",color:"#9a7ae8",freq:98,x:25.5}];
var RIBBON_HEIGHTS=["lowest","second-lowest","second-highest","highest"];
var RIBBON_START=[1,3,0,2];
var RIBBON_TRUE=[2,0,3,1];
function ribbonState(){
  var s=P.q.talk["#errataRibbons"];
  if(s==null||s<0||s>255)return RIBBON_START.slice();
  s=Math.round(s);
  return[s%4,Math.floor(s/4)%4,Math.floor(s/16)%4,Math.floor(s/64)%4];
}
function setRibbonState(r){
  setNum("#errataRibbons",r[0]+4*r[1]+16*r[2]+64*r[3]);
}
function ribbonLine(r){
  return RIBBONS.map(function(rb,i){
    return rb.name+" "+RIBBON_HEIGHTS[r[i]];
  }).join(" · ");
}
function ribbonsTrue(r){
  return r.every(function(v,i){return v===RIBBON_TRUE[i]});
}
function turnRibbon(i){
  if(flag("ribbonsDone")){
    showDialogue("The four proof ribbons",["Gold lowest, violet second-lowest, scarlet second-highest, teal highest — and the correction braids through them companionably now. The draft, for once, is settled."]);
    return;
  }
  var r=ribbonState();
  r[i]=(r[i]+1)%4;
  setRibbonState(r);
  tone(RIBBONS[i].freq,1.3,"sine",.12);noiseSfx(.35,.05,1500);
  spawnBurst(RIBBONS[i].x,20.5,RIBBONS[i].color,26,2.2,.95,.09,-1.2);
  if(!ribbonsTrue(r)){
    var dup=r.some(function(v,j){return r.indexOf(v)!==j});
    toast("The "+RIBBONS[i].name+" ribbon rises",
      ribbonLine(r)+"."+(dup?" Two ribbons share a notch — no two may.":"")+
      " Gold lowest, teal highest opens the correction.",4800);
    updateObjective();
    return;
  }
  setFlag("ribbonsDone");gainXp(120,P.x,P.y);SFX.level();
  [392,98,587,784].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Corrected Deep",text:"Gold. Violet. Scarlet. Teal. The four ribbons settle at their true heights, the still air braids through them in one whole correction — and the coral brightness at the far end of the hall stands up with it, proofreader-straight."},
    {who:"The Proofreader",text:"WHO CORRECTS. WHO REVISES THE CREW OF THE GULLWING. WHO COMES INTO THE INSIDE OF THE DRAFT—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in four ribbons! Captain — together, like always! The correction reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE PROOFREADER","Stand true, captain. Mind the coral.",6400)});
}
/* the correction door between the margin shore and the corrected
   shore: the current carries the Gullwing with the crew, so no
   one is ever stranded on either side of the revision */
function portalToErrata(){
  if(!errataUnlocked()){
    showDialogue("The Shore of Corrections",[
      "The coral light in the correction stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a third verse.",
      "Answer the Still Water in margin order, captain, and sail the correction-current northwest of Marginalia. Then the revision will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=112.5;P.y=17.5;P.dir="right";clickTarget=null;
    ship.x=107.5;ship.y=22.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(880,1.1,"sine",.12,1760);
    if(!flag("errataVisited"))setFlag("errataVisited");
    toast("Errata, the Shore of Corrections","The terraces were listening for you, specifically. In the correction, now.");
    setMusicLevel(.74);updateObjective();
  });
}
function portalToMarginalia12(){
  if(!flag("marginVisited")){
    showDialogue("The Annotated Shore",[
      "The teal light in the correction stones leans toward a shore the chart shows now: Marginalia, eleventh shore, southeast past the ink-current.",
      "Sail there first, captain — answer the second verse, then the ink-current east-northeast past Vesperine. After that, margin and correction will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=129.5;P.y=28.5;P.dir="down";clickTarget=null;
    ship.x=111.5;ship.y=28.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(784,1.1,"sine",.12,1568);
    toast("Marginalia, the Annotated Shore","Margin and correction keep a door between them, captain.");
    setMusicLevel(.72);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:116.5,y:20.5,r:2.4,label:"Enter the Corrected Deep",verb:"ENTER",fn:enterErrataDeep},
  {map:"erratadeep",x:22.5,y:30.4,r:2.4,label:"Climb back to Errata",verb:"LEAVE",fn:exitErrataDeep},
  {map:"erratadeep",x:22.5,y:24.5,r:2,label:"Read the correction tablet",verb:"READ",fn:function(){
    showDialogue("Correction Tablet",["'WE KEPT THE CORRECTION IN RIBBONS SO THE SHORE WOULD REMEMBER THE LAST REVISION. GOLD HANGS LOWEST. VIOLET RISES ABOVE GOLD AND STOPS BELOW SCARLET. TEAL TAKES THE HIGHEST NOTCH. NO TWO RIBBONS SHARE A HEIGHT. TAKE ONLY WHAT THE CORRECTION GIVES BACK.'",
      "Underneath, in a correction-runner's careful hand: '— it hums at the edges, revised. — K.S.'"]);}},
  {map:"erratadeep",x:19.5,y:27.5,r:2.2,label:"Reset the four ribbons' draft",verb:"RESET",fn:function(){
    if(flag("ribbonsDone")){
      showDialogue("The four proof ribbons",["All four hang true. The lever, wisely, declines to restart a settled correction."]);
      return;
    }
    setRibbonState(RIBBON_START);
    SFX.blip();tone(392,.8,"sine",.1,784);
    toast("The ribbons reset","Scarlet lower-middle, gold highest, teal lowest, violet upper-middle — the draft, from the top.",4600);
    updateObjective();
  }},
  {map:"world",x:124.5,y:15.5,r:2.3,label:"Step through to the Annotated Shore",verb:"STEP IN",fn:portalToMarginalia12},
  {map:"world",x:140.5,y:26.5,r:2.3,label:"Step through to the Shore of Corrections",verb:"STEP IN",fn:portalToErrata},
  {map:"world",x:108.5,y:18.5,r:2.3,label:"Fish from the Errata dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:106,y:18.5,zone:"errata",label:"Fish from the Errata dock"})}},
  {map:"world",x:114.5,y:18.5,r:2.3,label:"Cook at the Errata terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Errata terrace fire")}},
  {map:"world",x:110.5,y:15.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Errata",
      L.cargo?L.cargo.lines().concat(["Corrected Charts — buy ◆115 from Oren Tallow, sell ◆235 to Ysolt in Gulvane, ◆225 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Corrected Charts — buy ◆115 from Oren Tallow, sell ◆235 to Ysolt in Gulvane, ◆225 to Corin at Vaelmere."]);}});
RIBBONS.forEach(function(rb,i){
  staticInteract.push({map:"erratadeep",x:rb.x,y:21.5,r:2.3,
    label:"Raise the "+rb.name+" proof ribbon",verb:"RAISE",
    fn:function(){turnRibbon(i)}});
});
clearPoint12(110.5,15.5);clearPoint12(114.5,18.5);clearPoint12(124.5,15.5);
clearPoint12(140.5,26.5);clearPoint12(108.5,18.5);
L.errataUnlocked=errataUnlocked;
L.errataGate=ERRATA_GATE;
L.ribbons=RIBBONS;
L.ribbonState=ribbonState;
L.ribbonLine=ribbonLine;
L.turnRibbon=turnRibbon;
L.enterErrataDeep=enterErrataDeep;
L.portalToErrata=portalToErrata;
L.kind12=KIND12;
})();
