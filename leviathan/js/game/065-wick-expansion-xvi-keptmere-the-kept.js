/* Leviathan game script 065 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XVI — Keptmere, the Kept
   Shore, the sixteenth shore, in home waters between Gull's
   Rest and Sothmere under the south beach: whatever the
   seventh verse left kept, kept into amber terraces and
   lantern rows; the Keptward Deep and its eight kept
   nameplates; crew shore leave, chapter seven; crew personal
   quests, sixth chapters, resolving here; a fifth rematch
   season against the whole rival roster; and the eighth verse
   of the Still Water. Canon held: what is kept is not a
   conquest either, and Leviathan is still the name sailors
   give the deep, rumored, not proven — answered, never
   killed. All new state rides in P.q.talk / P.q.scenes /
   items / gear / orbs, so LEV2 save codes carry it and old
   codes load unchanged. Chest and pickup indices are
   appended, never moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff16(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function hasOrb16(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
var L=window.LEVIATHAN;
function ngCycle16(){return L.ngCycle?L.ngCycle():0}
/* Keptmere is charted only once the deep has answered seven
   times: whatever the crew left kept in the seventh verse has
   had a tide to become a place — in sight of the home beach */
function keptmereUnlocked(){
  return flag("keptmereVisited")||flag("stillVerse7Met");
}

/* ---------- new goods: keptfin & amberplum, a kept supper,
   eighth-keeping gear, keepsakes, cargo, Kept Orb ---------- */
function mealUse16(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The kept shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.keptfin={name:"Keptfin",icon:"fish",color:"#d8a03a",
  desc:"An amber fish from Keptmere's dock, patient as a kept lantern and twice as smug. Bake it into a supper with amberplum, or sell it to Tamsin Reed."};
ITEMS.amberplum={name:"Amberplum",icon:"herb",color:"#c86a2a",
  desc:"Keptmere terrace fruit, amber as kept light, grown where the seventh verse was left kept. A cooking ingredient — it keeps, beautifully, and declines to be hurried."};
ITEMS.keptSupper={name:"Kept Supper",icon:"meal",color:"#d8a03a",
  desc:"Restores 180 HP and 70 MP. ATK +15, DEF +13 for 5 minutes. Berta Loom writes the recipe once, in pencil, and serves it exactly as it was kept.",
  use:mealUse16(180,70,15,13,5,"Kept Supper")};
ITEMS.cargoKeptmere={name:"Kept Charts",color:"#f2d98a",icon:"shell",
  desc:"Cargo. Keptmere charts of shores that exist, drawn once and left kept, lantern and all. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.eighthKeepingBlade={slot:"weapon",name:"Eighth Keeping Blade",icon:"sword",color:"#d8a03a",atk:60,sockets:3,
  desc:"The Keptward Deep's own blade, kept for whoever sets the eight nameplates true. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth — and everything still kept around them. ATK +60 · 3 Orb sockets."};
GEAR.keptmereCoat={slot:"armor",name:"Keptmere Coat",icon:"armor",color:"#a86a2a",def:34,sockets:2,
  desc:"Keptmere amber-cloth over riveted linen, kept and stronger for being kept well. DEF +34 · 2 Orb sockets."};
GEAR.keptmereCharm={slot:"charm",name:"Keptmere Charm",icon:"charm",color:"#f2d98a",maxHp:30,maxMp:28,atk:2,def:2,
  desc:"A thumb-sized lantern in amber glass and gold: 'here be listening — kept, on purpose.' Max HP +30, Max MP +28, ATK +2, DEF +2."};
GEAR.seventhAfternoon={slot:"charm",name:"The Seventh Afternoon",icon:"charm",color:"#f7d98a",maxHp:26,maxMp:26,atk:3,def:3,
  desc:"Six berths, seven chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +26, Max MP +26, ATK +3, DEF +3."};
GEAR.fifthSeasonPennant={slot:"charm",name:"The Fifth Season Pennant",icon:"charm",color:"#d8a03a",maxHp:30,maxMp:26,atk:5,def:3,
  desc:"Won against every rival on the board a fifth time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +30, Max MP +26, ATK +5, DEF +3."};
GEAR.sixthChapter={slot:"charm",name:"The Sixth Chapter",icon:"charm",color:"#e8b84a",maxHp:26,maxMp:26,atk:3,def:3,
  desc:"Six berths, six chapters of personal matters, every choice landed kindly. Together, as always. Max HP +26, Max MP +26, ATK +3, DEF +3."};
GEAR.wrenKeeping={slot:"charm",name:"Wren's Keeping",icon:"charm",color:"#3aa8d8",maxHp:20,maxMp:18,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, and a keeping — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +20, Max MP +18, ATK +2, DEF +2."};
GEAR.marenKeptAtlas={slot:"charm",name:"Maren's Kept Atlas",icon:"charm",color:"#7ad8a8",maxHp:18,maxMp:24,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, and one kept shore in sight of the home beach — charted from inside, with crew. Max HP +18, Max MP +24, ATK +2, DEF +2."};
GEAR.tovaKeptSpring={slot:"charm",name:"Tova's Kept Spring",icon:"charm",color:"#b8f2ff",maxHp:24,maxMp:16,atk:2,def:3,
  desc:"Warmth kept home from a kept shore, for Frostmere and for the crew. Max HP +24, Max MP +16, ATK +2, DEF +3."};
GEAR.brionyKeptStandard={slot:"charm",name:"Briony's Kept Standard",icon:"charm",color:"#f2c85a",maxHp:22,maxMp:18,atk:3,def:2,
  desc:"Announced on a kept shore, in eight nameplates and one whole chord: herself, at last, among her crew. Max HP +22, Max MP +18, ATK +3, DEF +2."};
GEAR.odessaKeptBerth={slot:"charm",name:"Odessa's Kept Berth",icon:"charm",color:"#c83a4a",maxHp:20,maxMp:20,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, and a keeping kept for two ships — one weather, kept. Max HP +20, Max MP +20, ATK +3, DEF +2."};
GEAR.eighthVerse={slot:"charm",name:"The Eighth Verse",icon:"charm",color:"#d8a03a",maxHp:52,maxMp:48,atk:7,def:7,
  desc:"Not a trophy. A verse — four notes answered in kept order, and the rest left kept, on purpose. It hums in four notes when the water goes still, and keeps the keeping to itself. Max HP +52, Max MP +48, ATK +7, DEF +7."};
ORBS.kept={name:"Kept Orb",color:"#d8a03a",spell:"The Eighth Keeping",mp:18,
  desc:"Slot it to cast The Eighth Keeping (18 MP): everything left kept shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["keptfin","amberplum","keptSupper","cargoKeptmere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.kept==null)P.orbsOwned.kept=0;
SHOPS.seventhVerseInn={title:"THE SEVENTH VERSE",
  greet:"Berta Loom sets out six cups, counts them, and leaves the count kept in case Odessa is ashore. “Beds, broth, and a shore the deep left kept. Sit, captain — the nameplates can wait their turn.”",
  entries:[{kind:"service",id:"rest",price:60,name:"Rest until morning",icon:"moon",color:"#d8a03a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:32,name:"Amberplum broth",icon:"meal",color:"#f2d98a",desc:"Restore 60 HP. Something in it is definitely keptfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"amberplum",price:36},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.keepwrightsBothy={title:"THE KEEPWRIGHT'S BOTHY",
  greet:"Silas Quire holds a coat up to the light and the light keeps through it. “Amber-cloth, captain. Kept, never hurried. Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, and I keep what all of them left kept.”",
  entries:[{kind:"gear",id:"keptmereCoat",price:2050},{kind:"gear",id:"keptmereCharm",price:1350},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:46},{kind:"sell",id:"gear",price:52}]};
SHOPS.tamsin={title:"TAMSIN REED — PROVISIONS",
  greet:"Tamsin Reed weighs amberplums against a brass chart-weight, finds the plums heavier, and leaves the ledger kept. “Provisions, potions, kept charts for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"amberplum",price:34},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoKeptmere",price:155},
           {kind:"sell",id:"keptfin",price:104},{kind:"sell",id:"hearthfin",price:98},
           {kind:"sell",id:"shell",price:44}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoKeptmere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoKeptmere",price:305});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoKeptmere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoKeptmere",price:295});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="keptSupper"}))
  L.recipes.push({meal:"keptSupper",needs:{keptfin:1,amberplum:1}});

/* ---------- geography: Keptmere, the Kept Shore, in home
   waters between Gull's Rest and Sothmere under the south
   beach, where the seventh verse's answer had a tide to be
   kept into a place. Amber terraces, lantern rows, glass
   pools, chestnut roofs. The ellipse is kept clear of the
   mainland beach, of Gull's Rest east water, and of
   Sothmere's north shore. --------------------------------- */
var KEPT={x:36,y:62,rx:9,ry:4.6};
(function carveKeptmere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-KEPT.x)/KEPT.rx,ey=(y+.5-KEPT.y)/KEPT.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* amber terraces north, lantern rows southeast and southwest */
  stamp(worldTiles,29,58,15,4,T.IGRASS);
  stamp(worldTiles,38,63,8,4,T.ISAND);
  stamp(worldTiles,28,63,6,4,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-43)/1.5,py=(y+.5-60.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-31)/1.3,qy=(y+.5-65.2)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[65][31]=T.ISAND; /* pool edge */
  stamp(worldTiles,43,61,4,3,T.DOCK);
  stampPath(worldTiles,45,62,36,62,1.1,T.DIRT);
  stampPath(worldTiles,36,62,33,61,1,T.DIRT);
  stampPath(worldTiles,36,62,42,61,1,T.DIRT);
  stampPath(worldTiles,36,62,41,63,1,T.DIRT);
  stampPath(worldTiles,36,62,36,65,1,T.DIRT);
  stampPath(worldTiles,36,62,28,62,1,T.DIRT);
  stampPath(worldTiles,36,62,31,65,1,T.DIRT);
  BUILDINGS.push(
    {x:30,y:58,w:6,h:3,wall:"#fff6e8",roof:"#a86a2a",roofD:"#7a4a1e",
     sign:"THE SEVENTH VERSE",signBg:"#5e3a14",awning:"#f2d98a",chimney:true,door:"#5e3a14"},
    {x:39,y:58,w:6,h:3,wall:"#f7ecd8",roof:"#2a6e62",roofD:"#1f5248",
     sign:"THE KEEPWRIGHT'S BOTHY",signBg:"#1f4e46",awning:"#f2d98a",door:"#1f4e46",tower:true},
    {x:39,y:64,w:6,h:3,wall:"#fdf0dc",roof:"#c86a2a",roofD:"#964a1e",
     sign:"TAMSIN'S PROVISIONS",signBg:"#6e3414",awning:"#d8a03a",door:"#6e3414"});
  for(y=55;y<70;y++)for(x=24;x<50;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[28,62],[33,61],[42,61],[40,63],[36,62],[36,65],[44,62],
    [33,64],[32,61],[27,62],[34,61],[32,62],[40,61],[45,64],[37,64],
    [44,63],[29,60],[29,64],[31,65],[35,61],[43,62],[30,65],
    [35,63],[43,65],[44,61],[29,63],[28,64],[30,65],[37,64],[44,61]];
  for(y=58;y<67;y++)for(x=28;x<46;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,keptmere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=55;y<70;y++)for(x=24;x<50;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:35,y:61},{x:43,y:62},{x:36,y:64});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:29,y:63,barrel:true},{x:44,y:65,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:44,y:59,s:1.1,keptmere:true},{x:28,y:60,s:1,keptmere:true},
             {x:45,y:63,s:1.05,keptmere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:28,y:64,lean:.16},{x:44,y:61,lean:-.13});
  worldSolid[64][28]=true;worldSolid[61][44]=true;
  SIGNS.push({x:32,y:61,name:"Keptmere Board",lines:[
    "KEPTMERE — THE KEPT SHORE, SIXTEENTH SHORE",
    "Inn and keepwright's bothy north, provisions southeast, and the Keptward Deep below the south stones. Mind the nameplates: lift one, touch another, and they trade stands. Set all eight true opens the Deep.",
    "— B. Loom, innkeeper. Visitors the deep has answered seven times get the good prices. Visitors it hasn't get directions home, kept."]});
  worldSolid[61][32]=true;
  SIGNS.push({x:34,y:65,name:"Kept Stone",lines:[
    "THE KEPTWARD DEEP",
    "Eight kept nameplates keep the reliquary. Lift a plate, touch another stand, and the two trade places. Set them in the order the notes were kept — tide, gale, below, prism, above, dusk, margin, kept — and take only what the kept shore gives back. The Keeper below keeps the eighth plate, and the grudge."]});
  worldSolid[65][34]=true;
  worldSolid[65][36]=true;
  function reachable(tx,ty){
    var seen={},q=[[44,62]];seen["44,62"]=1;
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
  [[33,61],[42,61],[40,63],[36,62],[36,65],[28,62],[33,64],[45,64]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(44,tg[0]);cx<=Math.max(44,tg[0]);cx++)
        if(worldTiles[62][cx]!==T.SEA&&worldTiles[62][cx]!==T.SHALLOW)worldSolid[62][cx]=false;
      for(var cy=Math.min(62,tg[1]);cy<=Math.max(62,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].keptmere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[65][36]=true;
  worldSolid[61][32]=true;
  worldSolid[65][34]=true;
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in amber ink: in home waters west of here, between Gull's Rest and Sothmere under the south beach, the kept current opens for crews the deep has answered seven times. Keptmere keeps its lanterns there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint16(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Keptward Deep, below the kept stones ------- */
var keptwardMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[14,15],[29,15],[14,21],[29,21],[5,8],[11,8],[32,8],[38,8],[19,7],[24,7]]);
MAPS.keptward=keptwardMap;
MAP_TORCHES.keptward=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Keptmere folk ---------- */
addNPC({name:"Berta Loom",role:"Innkeeper · The Seventh Verse",x:33,y:61,
  look:{skin:"#e8c49a",hair:"#4a3423",bun:true,tunic:"#d8a03a",skirt:"#a86a2a",apron:"#fff6e8"},
  lines:["Berta Loom. I keep the inn, the dock ledger, and the seventh verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Mabel counts cups, and leave the count kept.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Keeper rehearses down there, keeping. I tell them it's the nameplates settling. Mostly I believe that."]});
addNPC({name:"Silas Quire",role:"Keepwright · The Keepwright's Bothy",x:42,y:61,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a24",bun:true,headband:"#f2d98a",tunic:"#2a6e62",skirt:"#1f5248",apron:"#f7ecd8"},
  lines:["Silas Quire. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth — and I keep everything all six of them left kept. Somebody has to mind what stays.",
    "The Eighth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the nameplates keep. Lift one, trade it true. Earn it properly."]});
addNPC({name:"Tamsin Reed",role:"Provisioner & fisher · Keptmere",x:40.5,y:63.5,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#d8a03a",tunic:"#c86a2a",pants:"#4a4238",satchel:true},
  lines:["Tamsin Reed. Provisions, potions, amberplums from the terrace, and kept charts for the trade — Ysolt in Gulvane pays ◆305 a crate and pretends she isn't excited. I leave that in the ledger kept. She is excited.",
    "Keptfin run amber off this dock — patient as lanterns, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Moth Loom",role:"Lantern-runner · Keptmere",x:36,y:62.5,lantern:true,
  waypoints:[[36,62],[34,62],[36,63],[38,62]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#d8a03a",headband:"#f2d98a",tunic:"#f7d98a",pants:"#5e3a14"},
  lines:["I'm Moth. I run lantern errands for Berta when the light is right, which is always, because the light here has a schedule and no gardener. Silas is my uncle. He says the nameplates are a lock the kept shore picks.",
    "Margin, tide, kept, gale, above, below, dusk, prism — that's how they stand, every listening. Trade one-two, two-four, three-six, four-eight, six-seven, seven-eight, and all eight stand true at once. When they do, something below stands up. Don't tell Berta I said that."]});

/* ---------- Keptmere & Deep foes and treasure (appended) -- */
var KIND16={
  keptclamp:{hp:240,xp:138,gold:[92,138],name:"Keptclamp"},
  keptwraith:{hp:220,xp:142,gold:[96,142],name:"Kept Wraith"},
  keptbrute:{hp:480,xp:185,gold:[132,185],name:"Keptmere Brute"},
  keeper:{hp:1520,xp:1180,gold:[1450,1750],name:"The Keeper"}
};
function addKind16(kind,map,x,y,scale){
  var base=(kind==="keptwraith"||kind==="keeper")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND16[kind].hp*(scale||1));
  return e;
}
addKind16("keptclamp","world",29,59,1.25);
addKind16("keptwraith","world",44,59,1.25);
addKind16("keptbrute","world",45,66,1.4);
addKind16("keptwraith","keptward",8,10,1.3);
addKind16("keptwraith","keptward",35,10,1.3);
addKind16("keptclamp","keptward",16,20,1.35);
addKind16("keptclamp","keptward",27,20,1.35);
addKind16("keptbrute","keptward",21,13,1.5);
var keptmereBoss=addKind16("keeper","keptward",21,6,2.4);
addChest("world",45,59,{gold:720},"Keptmere coffer");
addChest("world",29,65,{item:"elixir",amount:1},"Terrace cache");
addChest("keptward",5,7,{gold:800},"Kept offering coffer");
addChest("keptward",38,7,{gold:800},"Kept offering coffer");
addChest("keptward",18,4,{gear:"eighthKeepingBlade"},"Kept reliquary");
addChest("keptward",21,3,{orb:"kept"},"The kept reliquary");
addPickup("amberplum","world",31,63,2);
addPickup("amberplum","world",43,62,2);
addPickup("potion","keptward",12,20,1);
addPickup("tonic","keptward",31,20,1);
addPickup("amberplum","keptward",21,18,1);
clearPoint16(45,59);clearPoint16(29,65);

/* ---------- landing, the kept-current gate, doors ---------- */
LANDINGS.push({id:"keptmere",label:"Land at Keptmere",verb:"LAND",
  x:44.5,y:62.5,dir:"left",shipX:49.5,shipY:63.5,heading:0,music:.8,
  toast:"Ashore at Keptmere",sub:"Amber terraces, lantern rows, and light left kept."});
var _shipLocation16=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,49.5,63.5)<3)
    return"Moored at the Keptmere landing";
  return _shipLocation16();
};
/* the kept current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Gull's Rest and Sothmere roads
   open west and south of it, so no earlier voyage is fenced */
var KEPT_GATE={x:36,y:62,rx:10.2,ry:5.9,tier:16,name:"Keptmere",
  why:"The kept current sets her back like a lantern being kept. In home waters the chart is blank until the deep has answered seven times — the seventh verse leaves this shore kept, and only for a crew that has heard it."};
var _updateSailing16=updateSailing;
updateSailing=function(dt){
  _updateSailing16(dt);
  if(keptmereUnlocked()||(window.__shoreUp&&!__shoreUp("keptmere"))||P.mode!=="sail")return;
  var dx=(ship.x-KEPT_GATE.x)/KEPT_GATE.rx;
  var dy=(ship.y-KEPT_GATE.y)/KEPT_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-KEPT_GATE.y,ship.x-KEPT_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(KEPT_GATE.x+Math.cos(a)*KEPT_GATE.rx,3.5,144.5);
      var by=clamp(KEPT_GATE.y+Math.sin(a)*KEPT_GATE.ry,55.5,120.5);
      var ex=(bx-KEPT_GATE.x)/KEPT_GATE.rx,ey=(by-KEPT_GATE.y)/KEPT_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt16=landAt;
landAt=function(sp){
  if(sp.id==="keptmere"&&!keptmereUnlocked()){
    showDialogue("Keptmere, the Kept Shore",[
      "The kept current sets the Gullwing back like a lantern being kept. Somewhere in home waters there is a shore the chart politely omits — Maren's kept margin for it is blank, for now.",
      "“Seventh-verse water, captain,” Wren says. “Answer the Still Water in tended order, and whatever we leave kept becomes a place. Not before.”"]);
    return;
  }
  _landAt16(sp);
  if(sp.id==="keptmere")setTimeout(function(){
    if(!flag("keptmereVisited")){
      setFlag("keptmereVisited");gainXp(60,P.x,P.y);
      toast("KEPTMERE — SIXTEENTH SHORE","An inn, a keepwright's bothy, provisions, and the Keptward Deep below.",6200);
      scene([
        {who:"Keptmere, the Kept Shore",text:"Amber terraces holding the light in gold and chestnut, glass pools holding the sky the right way up for once, amberplums on the terrace wall — and below the south stones, a door the kept shore keeps knocking on, politely, since the seventh verse came back with something left kept."},
        {who:"Ser Briony Hart",text:"In home waters, between Gull's Rest and Sothmere, exactly where the keeping said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore — and now the kept shore, captain, in sight of the home beach. The chart is learning to keep its lanterns."},
        {who:"Wren Halloway",text:"Sixteen shores. Sixteen. And this one only exists because the deep asked us what we would keep, and waited for the answer to become a place — close enough to home to see the beach we left from. Together, as always. Eat before the dungeon — this shore's rule travels kept."}],
        function(){updateObjective()});
    }
  },750);
};
function enterKeptward(){
  if(!keptmereUnlocked()){
    showDialogue("The Keptward Deep",[
      "The door below the south stones is shut the way a lantern shuts — gradually, and then completely. This is seventh-verse water, captain: answer the Still Water in tended order, and the kept shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="keptward";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(880,.9,"sine",.1,1760);
    if(!flag("enteredKeptward")){
      setFlag("enteredKeptward");gainXp(56,P.x,P.y);
      toast("THE KEPTWARD DEEP","Eight nameplates, amber water, and a Keeper keeping the eighth.",6000);
      setTimeout(function(){scene([
        {who:"The Keptward Deep",text:"A hall below the terrace, eight kept nameplates standing in still air — margin, tide, kept, gale, above, below, dusk, prism — and at the far end, an amber brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Eight nameplates, captain, and a herald's warning for them: lift one, touch another stand, and the two trade places. Set them tide, gale, below, prism, above, dusk, margin, kept, and the reliquary opens. So does the Keeper. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the kept shore. Because the tended ones were getting predictable. Together, as always — and mind the water. The water minds back, in amber."}])},700);
    }else toast("The Keptward Deep","The nameplates have rearranged themselves. Politely, but kept.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitKeptward(){
  fadeSwap(function(){
    P.map="world";P.x=36.5;P.y=64.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Keptmere's terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the eight kept nameplates: lift one, touch another stand,
   and the two trade places. They begin margin, tide, kept,
   gale, above, below, dusk, prism; trading one-two, two-four,
   three-six, four-eight, six-seven, seven-eight sets them
   tide, gale, below, prism, above, dusk, margin, kept. The
   lever by the door resets the eighth keeping. State rides
   q.talk as a factorial rank split under the sanitizer's
   ceiling, plus the lifted stand. */
var KEEPSAKES=[
  {id:"tide",name:"tide",color:"#3aa8d8",freq:392,x:13},
  {id:"gale",name:"gale",color:"#7ad8a8",freq:494,x:15.4},
  {id:"below",name:"below",color:"#6a5ae8",freq:587,x:17.9},
  {id:"prism",name:"prism",color:"#b8e8e2",freq:784,x:20.3},
  {id:"above",name:"above",color:"#ffd98a",freq:1046,x:22.7},
  {id:"dusk",name:"dusk",color:"#b88ae8",freq:1318,x:25.1},
  {id:"margin",name:"margin",color:"#2a9d8f",freq:1568,x:27.6},
  {id:"kept",name:"kept",color:"#d8a03a",freq:98,x:30}];
var KEEPSAKE_TARGET=KEEPSAKES.map(function(k){return k.id});
var KEEPSAKE_START=["margin","tide","kept","gale","above","below","dusk","prism"];
function keepsakeRank(order){
  var rank=0,fact=1,i,j;
  for(i=7;i>=0;i--){
    var smaller=0;
    for(j=i+1;j<8;j++)
      if(KEEPSAKE_TARGET.indexOf(order[j])<KEEPSAKE_TARGET.indexOf(order[i]))smaller++;
    rank+=smaller*fact;fact*=8-i;
  }
  return rank;
}
function keepsakeOrder(){
  var a=P.q.talk["#keepsA"],b=P.q.talk["#keepsB"];
  if(a==null||b==null)return KEEPSAKE_START.slice();
  var rank=Math.round(a)+999*Math.round(b);
  if(rank<0||rank>=40320)return KEEPSAKE_START.slice();
  var pool=KEEPSAKE_TARGET.slice(),out=[],fact=5040,i;
  for(i=0;i<8;i++){
    var k=Math.floor(rank/fact);rank-=k*fact;
    out.push(pool.splice(k,1)[0]);
    if(i<7)fact/=(7-i);
  }
  return out;
}
function setKeepsakeOrder(order){
  var rank=keepsakeRank(order);
  setNum("#keepsA",rank%999);setNum("#keepsB",Math.floor(rank/999));
}
function keepsakeById(id){
  return KEEPSAKES.filter(function(k){return k.id===id})[0];
}
function keepsakeLine(order){
  return order.map(function(id,i){
    return (i+1)+" "+keepsakeById(id).name;
  }).join(" · ");
}
function keepsakesTrue(order){
  return order.every(function(id,i){return id===KEEPSAKE_TARGET[i]});
}
function keepsakeTrueCount(order){
  return order.filter(function(id,i){return id===KEEPSAKE_TARGET[i]}).length;
}
function touchKeepsake(i){
  if(flag("keepsakesDone")){
    showDialogue("The eight nameplates",["All eight stand true, and the kept shore braids through them companionably now. The eighth keeping, for once, is settled — kept, on purpose."]);
    return;
  }
  var order=keepsakeOrder(),lift=Math.round(num("#keptLift"));
  if(lift<1||lift>8){
    setNum("#keptLift",i+1);
    tone(keepsakeById(order[i]).freq,1.1,"sine",.11);
    spawnBurst(KEEPSAKES[i].x,20.5,keepsakeById(order[i]).color,22,2,.9,.09,-1.2);
    toast("You lift the "+keepsakeById(order[i]).name+" plate",
      "Stand "+(i+1)+" is empty-handed now. Touch another stand to trade plates, or this one to set it back. "+keepsakeLine(order)+".",
      5200);
    updateObjective();
    return;
  }
  if(lift-1===i){
    setNum("#keptLift",0);
    SFX.blip();
    toast("The "+keepsakeById(order[i]).name+" plate settles back",
      keepsakeLine(order)+". "+keepsakeTrueCount(order)+" / 8 standing true.",4600);
    updateObjective();
    return;
  }
  var j=lift-1,tmp=order[i];order[i]=order[j];order[j]=tmp;
  setNum("#keptLift",0);
  setKeepsakeOrder(order);
  tone(keepsakeById(order[i]).freq,1.3,"sine",.12);
  tone(keepsakeById(order[j]).freq,1.3,"sine",.1,null,.12);
  noiseSfx(.35,.05,1200);
  spawnBurst(KEEPSAKES[i].x,20.5,keepsakeById(order[i]).color,26,2.2,.95,.09,-1.2);
  spawnBurst(KEEPSAKES[j].x,20.5,keepsakeById(order[j]).color,26,2.2,.95,.09,-1.2);
  if(!keepsakesTrue(order)){
    toast("Stands "+(j+1)+" and "+(i+1)+" trade plates",
      keepsakeLine(order)+". "+keepsakeTrueCount(order)+" / 8 standing true — tide, gale, below, prism, above, dusk, margin, kept.",
      5200);
    updateObjective();
    return;
  }
  setFlag("keepsakesDone");gainXp(160,P.x,P.y);SFX.level();
  [392,494,587,784,1046,1318,1568,98].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Keptward Deep",text:"Tide. Gale. Below. Prism. Above. Dusk. Margin. Kept. The eight nameplates stand true all at once, the still air braids through them in one whole eighth keeping — and the amber brightness at the far end of the hall stands up with it, keeper-straight."},
    {who:"The Keeper",text:"WHO KEEPS. WHO LEAVES THE CREW OF THE GULLWING UNKEPT. WHO COMES INTO THE INSIDE OF THE EIGHTH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in eight nameplates! Captain — together, like always! The kept reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE KEEPER","Stand true, captain. Mind the keeping.",6400)});
}
/* the kept door between the tended shore and the kept shore:
   the current carries the Gullwing with the crew, so no one
   is ever stranded on either side of the lantern */
function portalToKeptmere(){
  if(!keptmereUnlocked()){
    showDialogue("The Kept Shore",[
      "The amber light in the kept stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a seventh verse.",
      "Answer the Still Water in tended order, captain, and sail the kept current in home waters. Then the lantern will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=44.5;P.y=62.5;P.dir="left";clickTarget=null;
    ship.x=49.5;ship.y=63.5;ship.heading=0;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(880,1.1,"sine",.12,1760);
    if(!flag("keptmereVisited"))setFlag("keptmereVisited");
    toast("Keptmere, the Kept Shore","The terraces were listening for you, specifically. In the keeping, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToTendermere16(){
  if(!flag("tendermereVisited")&&!flag("stillVerse6Met")){
    showDialogue("The Tended Shore",[
      "The copper light in the kept stones leans toward a shore the chart shows now: Tendermere, fifteenth shore, in the middle sea south of Gulvane.",
      "Sail there first, captain — answer the sixth verse, then the tended current in the middle sea. After that, hearth and lantern will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=64.5;P.y=72.5;P.dir="right";clickTarget=null;
    ship.x=57.5;ship.y=73.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(784,1.1,"sine",.12,1568);
    toast("Tendermere, the Tended Shore","Hearth and lantern keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:36.5,y:65.5,r:2.4,label:"Enter the Keptward Deep",verb:"ENTER",fn:enterKeptward},
  {map:"keptward",x:22.5,y:30.4,r:2.4,label:"Climb back to Keptmere",verb:"LEAVE",fn:exitKeptward},
  {map:"keptward",x:22.5,y:24.5,r:2,label:"Read the kept tablet",verb:"READ",fn:function(){
    showDialogue("Kept Tablet",["'WE KEPT THE KEEPING IN NAMEPLATES SO THE SHORE WOULD REMEMBER WHAT THE SEVENTH VERSE LEFT KEPT. LIFT A PLATE, TRADE IT TRUE. TIDE, GALE, BELOW, PRISM, ABOVE, DUSK, MARGIN, KEPT. TAKE ONLY WHAT THE KEPT SHORE GIVES BACK.'",
      "Underneath, in a lantern-runner's careful hand: '— one-two, two-four, three-six, four-eight, six-seven, seven-eight. it hums at the edges, kept. — M.L.'"]);}},
  {map:"keptward",x:19.5,y:27.5,r:2.2,label:"Reset the eight nameplates' eighth keeping",verb:"RESET",fn:function(){
    if(flag("keepsakesDone")){
      showDialogue("The eight nameplates",["All eight stand true. The lever, wisely, declines to restart a settled eighth keeping."]);
      return;
    }
    setKeepsakeOrder(KEEPSAKE_START);setNum("#keptLift",0);
    SFX.blip();tone(392,.8,"sine",.1,784);
    toast("The nameplates reset","Margin, tide, kept, gale, above, below, dusk, prism — the eighth keeping, from the top.",4600);
    updateObjective();
  }},
  {map:"world",x:28.5,y:62.5,r:2.3,label:"Step through to the Tended Shore",verb:"STEP IN",fn:portalToTendermere16},
  {map:"world",x:81.5,y:74.5,r:2.3,label:"Step through to the Kept Shore",verb:"STEP IN",fn:portalToKeptmere},
  {map:"world",x:45.5,y:62.5,r:2.3,label:"Fish from the Keptmere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:48,y:62.5,zone:"keptmere",label:"Fish from the Keptmere dock"})}},
  {map:"world",x:33.5,y:64.5,r:2.3,label:"Cook at the Keptmere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Keptmere terrace fire")}},
  {map:"world",x:32.5,y:61.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Keptmere",
      L.cargo?L.cargo.lines().concat(["Kept Charts — buy ◆155 from Tamsin Reed, sell ◆305 to Ysolt in Gulvane, ◆295 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Kept Charts — buy ◆155 from Tamsin Reed, sell ◆305 to Ysolt in Gulvane, ◆295 to Corin at Vaelmere."]);}});
KEEPSAKES.forEach(function(k,i){
  staticInteract.push({map:"keptward",x:k.x,y:20.5,r:2.2,
    label:"Touch stand "+(i+1)+" of the kept nameplates",verb:"TOUCH",
    fn:function(){touchKeepsake(i)}});
});
clearPoint16(32.5,61.5);clearPoint16(33.5,64.5);clearPoint16(28.5,62.5);
clearPoint16(81.5,74.5);clearPoint16(45.5,62.5);
L.keptmereUnlocked=keptmereUnlocked;
L.keptGate=KEPT_GATE;
L.keepsakes=KEEPSAKES;
L.keepsakeOrder=keepsakeOrder;
L.keepsakeLine=keepsakeLine;
L.keepsakeTrueCount=keepsakeTrueCount;
L.touchKeepsake=touchKeepsake;
L.enterKeptward=enterKeptward;
L.portalToKeptmere=portalToKeptmere;
L.kind16=KIND16;
})();
