/* Leviathan game script 080 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XIX — Latermere, the
   Kept-After-After Shore, the nineteenth shore, in the far west
   sea, west of Sothmere and north of Vaelmere:
   whatever the tenth verse asked the crew to keep after
   after, kept into opal salt terraces, mirrorfoam paths and
   mirror pools that hold stars at noon; the Laterward
   Deep and its eleven later-echoes; crew shore leave, chapter
   ten; crew personal quests, ninth chapters, resolving
   here; an eighth rematch season against the whole rival
   roster; and the eleventh verse of the Still Water. Canon
   held: what is kept after after is not a conquest either,
   and Leviathan is still the name sailors give the deep,
   rumored, not proven — answered, never killed. All new
   state rides in P.q.talk / P.q.scenes / items / gear /
   orbs, so LEV2 save codes carry it and old codes load
   unchanged. Chest and pickup indices are appended, never
   moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff19(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle19(){return L.ngCycle?L.ngCycle():0}
/* Latermere is charted only once the deep has answered ten
   times: whatever the crew said they would keep after after
   has had a tide to become a place — in water west of
   Sothmere that they have sailed past for years */
function latermereUnlocked(){
  return flag("latermereVisited")||flag("stillVerse10Met");
}

/* ---------- new goods: laterfin & opalplum, a laterward
   supper, eleventh-keeping gear, keepsakes, cargo, Later Orb - */
function mealUse19(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The kept-after-after shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.laterfin={name:"Laterfin",icon:"fish",color:"#d8a8e8",
  desc:"An opal fish from Latermere's dock, always arriving a breath after you expect it, trailing mirrorfoam. Bake it into a supper with opalplum, or sell it to Noel Holt."};
ITEMS.opalplum={name:"Opalplum",icon:"herb",color:"#c8a8e0",
  desc:"Latermere salt terrace fruit, opal as a held note, ripening a day late where the tenth verse asked what comes after after. A cooking ingredient — it is ready after it is ready, and proud of it."};
ITEMS.laterwardSupper={name:"Laterward Supper",icon:"meal",color:"#7ad8c8",
  desc:"Restores 220 HP and 86 MP. ATK +18, DEF +16 for 5 minutes. Lumen Fen writes the recipe later, in opal ink, and serves it today exactly as remembered.",
  use:mealUse19(220,86,18,16,5,"Laterward Supper")};
ITEMS.cargoLatermere={name:"Mirrorfoam Seeds",color:"#f0dcf8",icon:"shell",
  desc:"Cargo. Latermere seed packets for mirror pools nobody has dug yet, labeled in a careful hand with the year after next's weather. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.eleventhKeepingBlade={slot:"weapon",name:"Eleventh Keeping Blade",icon:"sword",color:"#7ad8c8",atk:72,sockets:3,
  desc:"The Laterward Deep's own blade, kept for whoever rings the eleven later-echoes in order. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next — and everything still kept after after around them. ATK +72 · 3 Orb sockets."};
GEAR.latermereCoat={slot:"armor",name:"Latermere Coat",icon:"armor",color:"#8a5aa8",def:40,sockets:2,
  desc:"Latermere salt-cloth over riveted linen, sewn for weather that has not happened yet, twice removed, and stronger for the waiting. DEF +40 · 2 Orb sockets."};
GEAR.latermereCharm={slot:"charm",name:"Latermere Charm",icon:"charm",color:"#f0dcf8",maxHp:36,maxMp:34,atk:2,def:2,
  desc:"A thumb-sized mirror in opal glass and sea-glass: 'here be listening — kept after after, on purpose.' Max HP +36, Max MP +34, ATK +2, DEF +2."};
GEAR.tenthAfternoon={slot:"charm",name:"The Tenth Afternoon",icon:"charm",color:"#d8f2e8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, ten chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.eighthSeasonPennant={slot:"charm",name:"The Eighth Season Pennant",icon:"charm",color:"#d8a8e8",maxHp:36,maxMp:32,atk:5,def:3,
  desc:"Won against every rival on the board an eighth time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +36, Max MP +32, ATK +5, DEF +3."};
GEAR.ninthChapter={slot:"charm",name:"The Ninth Chapter",icon:"charm",color:"#a8e8d8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, nine chapters of personal matters, every choice landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.wrenLater={slot:"charm",name:"Wren's Later",icon:"charm",color:"#3aa8d8",maxHp:26,maxMp:24,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, and an after — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +26, Max MP +24, ATK +2, DEF +2."};
GEAR.marenLaterAtlas={slot:"charm",name:"Maren's Later Atlas",icon:"charm",color:"#d8a8e8",maxHp:24,maxMp:30,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, and one kept-after-after shore in the west sea — charted from inside, with crew. Max HP +24, Max MP +30, ATK +2, DEF +2."};
GEAR.tovaLaterSpring={slot:"charm",name:"Tova's Later Spring",icon:"charm",color:"#b8f2ff",maxHp:30,maxMp:22,atk:2,def:3,
  desc:"Warmth kept after after from a kept-after-after shore, for Frostmere and for the crew. Max HP +30, Max MP +22, ATK +2, DEF +3."};
GEAR.brionyLaterStandard={slot:"charm",name:"Briony's Later Standard",icon:"charm",color:"#f2c85a",maxHp:28,maxMp:24,atk:3,def:2,
  desc:"Announced on a kept-after-after shore, in eleven later-echoes and one whole chord: herself, at last, among her crew. Max HP +28, Max MP +24, ATK +3, DEF +2."};
GEAR.odessaLaterBerth={slot:"charm",name:"Odessa's Later Berth",icon:"charm",color:"#c83a4a",maxHp:26,maxMp:26,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a later kept for two ships — one weather, kept after after. Max HP +26, Max MP +26, ATK +3, DEF +2."};
GEAR.eleventhVerse={slot:"charm",name:"The Eleventh Verse",icon:"charm",color:"#d8a8e8",maxHp:64,maxMp:60,atk:9,def:9,
  desc:"Not a trophy. A verse — four notes answered in kept-after-after order, and the rest left kept after after, on purpose. It hums in four notes when the water goes still, and keeps the later keeping to itself. Max HP +64, Max MP +60, ATK +9, DEF +9."};
ORBS.later={name:"Later Orb",color:"#d8a8e8",spell:"The Eleventh Keeping",mp:20,
  desc:"Slot it to cast The Eleventh Keeping (20 MP): everything kept after after shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["laterfin","opalplum","laterwardSupper","cargoLatermere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.later==null)P.orbsOwned.later=0;
SHOPS.tenthVerseInn={title:"THE TENTH VERSE",
  greet:"Lumen Fen sets out six cups, counts them, and leaves the count kept after after in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the later-echoes can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:72,name:"Rest until morning",icon:"moon",color:"#d8a8e8",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:38,name:"Opalplum broth",icon:"meal",color:"#7ad8c8",desc:"Restore 70 HP. Something in it is definitely laterfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"opalplum",price:42},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.laterwrightsBothy={title:"THE LATERWRIGHT'S BOTHY",
  greet:"Cedar Quire holds a coat up to the light and the light arrives late through it. “Salt-cloth, captain. Kept after after, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Alder keeps what Silas leaves next — and I keep what Alder leaves after.”",
  entries:[{kind:"gear",id:"latermereCoat",price:2600},{kind:"gear",id:"latermereCharm",price:1650},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.noel={title:"NOEL HOLT — PROVISIONS",
  greet:"Noel Holt weighs opalplums against a brass chart-weight, finds the plums heavier, and leaves the ledger kept after after. “Provisions, potions, mirrorfoam seeds for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"opalplum",price:40},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoLatermere",price:185},
           {kind:"sell",id:"laterfin",price:126},{kind:"sell",id:"afterfin",price:118},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoLatermere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoLatermere",price:365});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoLatermere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoLatermere",price:355});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="laterwardSupper"}))
  L.recipes.push({meal:"laterwardSupper",needs:{laterfin:1,opalplum:1}});

/* ---------- geography: Latermere, the Kept-After-After Shore,
   in the far west sea, west of Sothmere and north
   of Vaelmere, where the tenth verse's
   question had a tide to be kept after after into a place.
   Opal salt terraces, mirrorfoam paths, mirror pools,
   sea-glass roofs. The ellipse is kept clear of Sothmere's southwest
   shore and of Vaelmere's northwest water. -------------------------------------- */
var LATER={x:10,y:98,rx:9,ry:4.6};
(function carveLatermere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-LATER.x)/LATER.rx,ey=(y+.5-LATER.y)/LATER.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* opal salt terraces north, mirrorfoam rows southeast and southwest */
  stamp(worldTiles,3,94,15,4,T.IGRASS);
  stamp(worldTiles,12,99,8,4,T.ISAND);
  stamp(worldTiles,2,99,6,4,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-17)/1.5,py=(y+.5-96.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-5)/1.3,qy=(y+.5-101.2)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[101][5]=T.ISAND; /* pool edge */
  stamp(worldTiles,17,97,4,3,T.DOCK);
  stampPath(worldTiles,19,98,10,98,1.1,T.DIRT);
  stampPath(worldTiles,10,98,7,97,1,T.DIRT);
  stampPath(worldTiles,10,98,16,97,1,T.DIRT);
  stampPath(worldTiles,10,98,15,99,1,T.DIRT);
  stampPath(worldTiles,10,98,10,101,1,T.DIRT);
  stampPath(worldTiles,10,98,2,98,1,T.DIRT);
  stampPath(worldTiles,10,98,5,101,1,T.DIRT);
  BUILDINGS.push(
    {x:4,y:94,w:6,h:3,wall:"#f4f6fc",roof:"#3a9d8f",roofD:"#2a7a6e",
     sign:"THE TENTH VERSE",signBg:"#5e3a7a",awning:"#f0dcf8",chimney:true,door:"#5e3a7a"},
    {x:13,y:94,w:6,h:3,wall:"#eef0fa",roof:"#8a5aa8",roofD:"#6e4488",
     sign:"THE LATERWRIGHT'S BOTHY",signBg:"#4a2e66",awning:"#7ad8c8",door:"#4a2e66",tower:true},
    {x:13,y:100,w:6,h:3,wall:"#fdf0dc",roof:"#b85a8a",roofD:"#94456e",
     sign:"NOEL'S PROVISIONS",signBg:"#6e2e4e",awning:"#d8a8e8",door:"#6e2e4e"});
  for(y=93;y<105;y++)for(x=2;x<23;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[2,98],[7,97],[16,97],[14,99],[10,98],[10,101],[18,98],
    [7,100],[6,97],[1,98],[8,97],[6,98],[14,97],[19,100],[11,100],
    [18,99],[3,96],[3,100],[5,101],[9,97],[17,98],[4,101],
    [9,99],[17,101],[18,97],[3,99],[2,100],[4,101],[11,100],[18,97]];
  for(y=94;y<103;y++)for(x=2;x<20;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,latermere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=93;y<105;y++)for(x=2;x<23;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:9,y:97},{x:17,y:98},{x:10,y:100});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:3,y:99,barrel:true},{x:18,y:101,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:18,y:95,s:1.1,latermere:true},{x:2,y:96,s:1,latermere:true},
             {x:19,y:99,s:1.05,latermere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:2,y:100,lean:.16},{x:18,y:97,lean:-.13});
  worldSolid[100][2]=true;worldSolid[97][18]=true;
  SIGNS.push({x:6,y:97,name:"Latermere Board",lines:[
    "LATERMERE — THE KEPT-AFTER-AFTER SHORE, NINETEENTH SHORE",
    "Inn and laterwright's bothy north, provisions southeast, and the Laterward Deep below the south stones. Mind the later-echoes: ring them in the order the shore remembers — four, nine, two, eleven, six, one, eight, three, ten, five, seven. All eleven in order opens the Deep.",
    "— L. Fen, innkeeper. Visitors the deep has answered ten times get the good prices. Visitors it hasn't get directions home, kept after after."]});
  worldSolid[97][6]=true;
  SIGNS.push({x:8,y:101,name:"Later Stone",lines:[
    "THE LATERWARD DEEP",
    "Eleven later-echoes keep the reliquary. Ring them in the order the shore remembers — four, nine, two, eleven, six, one, eight, three, ten, five, seven — and a wrong note lets the whole chord go, kindly. Take only what the kept-after-after shore gives back. The Unlatered below keeps what nobody kept after after, and the grudge."]});
  worldSolid[101][8]=true;
  worldSolid[101][10]=true;
  function reachable(tx,ty){
    var seen={},q=[[18,98]];seen["18,98"]=1;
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
  [[7,97],[16,97],[14,99],[10,98],[10,101],[2,98],[7,100],[19,100]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(18,tg[0]);cx<=Math.max(18,tg[0]);cx++)
        if(worldTiles[98][cx]!==T.SEA&&worldTiles[98][cx]!==T.SHALLOW)worldSolid[98][cx]=false;
      for(var cy=Math.min(98,tg[1]);cy<=Math.max(98,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].latermere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[101][10]=true;
  worldSolid[97][6]=true;
  worldSolid[101][8]=true;
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in opal ink: in the west sea west of Sothmere, north of Vaelmere, the later current opens for crews the deep has answered ten times. Latermere keeps its laterward there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint19(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Laterward Deep, below the later stones --- */
var laterwardMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.laterward=laterwardMap;
MAP_TORCHES.laterward=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Latermere folk ---------- */
addNPC({name:"Lumen Fen",role:"Innkeeper · The Tenth Verse",x:7,y:97,
  look:{skin:"#e8c49a",hair:"#3a3a6e",bun:true,tunic:"#7ad8c8",skirt:"#8a5aa8",apron:"#f4f6fc"},
  lines:["Lumen Fen. I keep the inn, the dock ledger, and the tenth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Odile counts cups, and leave the count kept after after.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unlatered rehearses down there, unlatered. I tell them it's the later-echoes settling. Mostly I believe that."]});
addNPC({name:"Cedar Quire",role:"Laterwright · The Laterwright's Bothy",x:16,y:97,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a24",bun:true,headband:"#f0dcf8",tunic:"#8a5aa8",skirt:"#6e4488",apron:"#f7ecd8"},
  lines:["Cedar Quire. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after — and I keep what Alder leaves later. Somebody has to mind what stays later.",
    "The Eleventh Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the later-echoes keep. Ring them in order. Earn it properly."]});
addNPC({name:"Noel Holt",role:"Provisioner & fisher · Latermere",x:14,y:99,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#d8a8e8",tunic:"#b85a8a",pants:"#4a4238",satchel:true},
  lines:["Noel Holt. Provisions, potions, opalplums from the salt terrace, and mirrorfoam seeds for the trade — Ysolt in Gulvane pays ◆365 a crate and pretends she isn't excited. I leave that in the ledger kept after after. She is excited.",
    "Laterfin run opal off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Petal Fen",role:"Echo-runner · Latermere",x:10,y:98,lantern:true,
  waypoints:[[10,98],[8,98],[10,99],[12,98]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#7ad8c8",headband:"#f0dcf8",tunic:"#f0dcf8",pants:"#6e2e4e"},
  lines:["I'm Petal. I run echo errands for Lumen when the light is right, which is always, because the light here has a schedule and no gardener. Cedar is my uncle. He says the later-echoes are a lock the kept-after-after shore picks.",
    "Four, nine, two, eleven, six, one, eight, three, ten, five, seven — that's the order the shore remembers, every listening. Ring them so, and the reliquary opens. When it does, something below stands up. Don't tell Lumen I said that."]});

/* ---------- Latermere & Deep foes and treasure (appended) - */
var KIND19={
  laterclamp:{hp:290,xp:162,gold:[112,162],name:"Laterclamp"},
  laterwraith:{hp:270,xp:166,gold:[116,166],name:"Later Wraith"},
  laterbrute:{hp:580,xp:216,gold:[158,216],name:"Latermere Brute"},
  unlatered:{hp:1900,xp:1450,gold:[1800,2100],name:"The Unlatered"}
};
function addKind19(kind,map,x,y,scale){
  var base=(kind==="laterwraith"||kind==="unlatered")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND19[kind].hp*(scale||1));
  return e;
}
addKind19("laterclamp","world",3,95,1.25);
addKind19("laterwraith","world",18,95,1.25);
addKind19("laterbrute","world",19,102,1.4);
addKind19("laterwraith","laterward",8,10,1.3);
addKind19("laterwraith","laterward",35,10,1.3);
addKind19("laterclamp","laterward",16,20,1.35);
addKind19("laterclamp","laterward",27,20,1.35);
addKind19("laterbrute","laterward",21,13,1.5);
var latermereBoss=addKind19("unlatered","laterward",21,6,2.4);
addChest("world",19,95,{gold:800},"Latermere coffer");
addChest("world",3,101,{item:"elixir",amount:1},"Mirror cache");
addChest("laterward",5,7,{gold:900},"Later offering coffer");
addChest("laterward",38,7,{gold:900},"Later offering coffer");
addChest("laterward",18,4,{gear:"eleventhKeepingBlade"},"Later reliquary");
addChest("laterward",21,3,{orb:"later"},"The later reliquary");
addPickup("opalplum","world",5,99,2);
addPickup("opalplum","world",17,98,2);
addPickup("potion","laterward",12,20,1);
addPickup("tonic","laterward",31,20,1);
addPickup("opalplum","laterward",21,18,1);
clearPoint19(19,95);clearPoint19(3,101);

/* ---------- landing, the later-current gate, doors -------- */
LANDINGS.push({id:"latermere",label:"Land at Latermere",verb:"LAND",
  x:18.5,y:98.5,dir:"left",shipX:23.5,shipY:99.5,heading:0,music:.8,
  toast:"Ashore at Latermere",sub:"Opal salt terraces, mirrorfoam paths, and light kept after after."});
var _shipLocation19=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,23.5,99.5)<3)
    return"Moored at the Latermere landing";
  return _shipLocation19();
};
/* the later current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Sothmere and Vaelmere roads open around it, so no earlier voyage is
   fenced */
var LATER_GATE={x:10,y:98,rx:10.2,ry:5.9,tier:19,name:"Latermere",
  why:"The later current sets her back like a mirror being kept after after. In the west sea the chart is blank until the deep has answered ten times — the tenth verse leaves this shore kept after after, and only for a crew that has heard it."};
var _updateSailing19=updateSailing;
updateSailing=function(dt){
  _updateSailing19(dt);
  if(latermereUnlocked()||(window.__shoreUp&&!__shoreUp("latermere"))||P.mode!=="sail")return;
  var dx=(ship.x-LATER_GATE.x)/LATER_GATE.rx;
  var dy=(ship.y-LATER_GATE.y)/LATER_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-LATER_GATE.y,ship.x-LATER_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(LATER_GATE.x+Math.cos(a)*LATER_GATE.rx,3.5,144.5);
      var by=clamp(LATER_GATE.y+Math.sin(a)*LATER_GATE.ry,55.5,120.5);
      var ex=(bx-LATER_GATE.x)/LATER_GATE.rx,ey=(by-LATER_GATE.y)/LATER_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt19=landAt;
landAt=function(sp){
  if(sp.id==="latermere"&&!latermereUnlocked()){
    showDialogue("Latermere, the Kept-After-After Shore",[
      "The later current sets the Gullwing back like a mirror being kept after after. Somewhere in the west sea there is a shore the chart politely omits — Maren's kept-after-after margin for it is blank, for now.",
      "“Tenth-verse water, captain,” Wren says. “Answer the Still Water in kept-after-next order, and whatever we keep after after becomes a place. Not before.”"]);
    return;
  }
  _landAt19(sp);
  if(sp.id==="latermere")setTimeout(function(){
    if(!flag("latermereVisited")){
      setFlag("latermereVisited");gainXp(72,P.x,P.y);
      toast("LATERMERE — NINETEENTH SHORE","An inn, a laterwright's bothy, provisions, and the Laterward Deep below.",6200);
      scene([
        {who:"Latermere, the Kept-After-After Shore",text:"Opal salt terraces holding the light in opal and sea-glass, mirror pools holding stars at noon, opalplums on the terrace wall — and below the south stones, a door the kept-after-after shore keeps knocking on, politely, since the tenth verse came back with a question about after after."},
        {who:"Ser Briony Hart",text:"In the west sea, west of Sothmere, north of Vaelmere, exactly where the keeping-after-after said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore — and now the kept-after-after shore, captain, in sight of Sothmere. The chart is learning to keep its laterwards."},
        {who:"Wren Halloway",text:"Nineteen shores. Nineteen. And this one only exists because the deep asked us what we would keep after after, and waited for the answer to become a place — in water we've sailed past for years. Together, as always. Eat before the dungeon — this shore's rule travels kept after after."}],
        function(){updateObjective()});
    }
  },750);
};
function enterLaterward(){
  if(!latermereUnlocked()){
    showDialogue("The Laterward Deep",[
      "The door below the south stones is shut the way a mirror shuts — gradually, and then completely. This is tenth-verse water, captain: answer the Still Water in kept-after-next order, and the kept-after-after shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="laterward";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredLaterward")){
      setFlag("enteredLaterward");gainXp(68,P.x,P.y);
      toast("THE LATERWARD DEEP","Eleven later-echoes, opal water, and an Unlatered keeping what nobody kept after after.",6000);
      setTimeout(function(){scene([
        {who:"The Laterward Deep",text:"A hall below the salt terrace, eleven later-echoes standing in still air — opal mirrors in a row, each holding a note the shore remembers — and at the far end, an opal brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Eleven later-echoes, captain, and a herald's warning for them: ring them in the order the shore remembers — four, nine, two, eleven, six, one, eight, three, ten, five, seven — and the reliquary opens. So does the Unlatered. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the kept-after-after shore. Because the kept-after-next ones were getting predictable. Together, as always — and mind the water. The water minds back, in opal."}])},700);
    }else toast("The Laterward Deep","The later-echoes have rearranged themselves. Politely, but kept after after.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitLaterward(){
  fadeSwap(function(){
    P.map="world";P.x=10.5;P.y=100.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Latermere's salt terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the eleven later-echoes: ring them in the order the shore
   remembers — 4, 9, 2, 11, 6, 1, 8, 3, 10, 5, 7. A wrong note
   lets the whole chord go, kindly, and the count starts
   over; there is no other penalty and no way to be stuck.
   Progress rides q.talk as a small count. */
var ECHO_ORDER=[4,9,2,11,6,1,8,3,10,5,7];
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174];
var LATER_ECHOES=[];
for(var ei=0;ei<11;ei++)LATER_ECHOES.push({x:11.4+ei*1.82});
function echoProgress(){
  var n=Math.round(num("#echoLater"));
  return (n>=0&&n<=11)?n:0;
}
function echoLine(){
  var p=echoProgress();
  return p+" / 11 later-echoes rung in order"+
    (p>0&&p<11?" — next the shore remembers "+ECHO_ORDER[p]:"");
}
function touchEcho(i){
  if(flag("echoesLaterDone")){
    showDialogue("The eleven later-echoes",["All eleven stand rung in the order the shore remembers, and the kept-after-after shore braids through them companionably now. The eleventh keeping, for once, is settled — kept after after, on purpose."]);
    return;
  }
  var p=echoProgress(),want=ECHO_ORDER[p]-1;
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[i]*2,.9,"sine",.05,null,.1);
  noiseSfx(.3,.04,1600);
  if(i!==want){
    setNum("#echoLater",0);
    spawnBurst(LATER_ECHOES[i].x,20.5,"#b88ac8",22,2,.9,.09,-1.2);
    toast("The chord lets go, kindly",
      "That was echo "+(i+1)+"; the shore remembers four first. Four, nine, two, eleven, six, one, eight, three, ten, five, seven — from the top, captain.",
      5600);
    updateObjective();
    return;
  }
  p++;setNum("#echoLater",p);
  spawnBurst(LATER_ECHOES[i].x,20.5,"#7ad8c8",26,2.2,.9,.09,-1.2);
  if(p<11){
    toast("Echo "+(i+1)+" answers, in order",
      echoLine()+". The order the shore remembers: four, nine, two, eleven, six, one, eight, three, ten, five, seven.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesLaterDone");gainXp(195,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Laterward Deep",text:"Four. Nine. Two. Eleven. Six. One. Eight. Three. Ten. Five. Seven. The later-echoes stand rung in the order the shore remembers, the still air braids through them in one whole eleventh keeping — and the opal brightness at the far end of the hall stands up with it, unlatered-straight."},
    {who:"The Unlatered",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNLATERED. WHO COMES INTO THE INSIDE OF THE ELEVENTH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in eleven later-echoes! Captain — together, like always! The later reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNLATERED","Stand in order, captain. Mind the keeping-after-after.",6400)});
}
/* the later door between the kept-after-next shore and the
   kept-after-after shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the mirror */
function portalToLatermere(){
  if(!latermereUnlocked()){
    showDialogue("The Kept-After-After Shore",[
      "The opal light in the later stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a tenth verse.",
      "Answer the Still Water in kept-after-next order, captain, and sail the later current in the west sea. Then the mirror will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=18.5;P.y=98.5;P.dir="left";clickTarget=null;
    ship.x=23.5;ship.y=99.5;ship.heading=0;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("latermereVisited"))setFlag("latermereVisited");
    toast("Latermere, the Kept-After-After Shore","The salt terraces were listening for you, specifically. In the keeping-after-after, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToAftermere19(){
  if(!flag("aftermereVisited")&&!flag("stillVerse9Met")){
    showDialogue("The Kept-After-Next Shore",[
      "The silver light in the later stones leans toward a shore the chart shows now: Aftermere, eighteenth shore, in the east sea beyond Vharune.",
      "Sail there first, captain — answer the ninth verse, then the later current in the east sea. After that, shell and mirror will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=116.5;P.y=79.5;P.dir="left";clickTarget=null;
    ship.x=121.5;ship.y=80.5;ship.heading=0;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Aftermere, the Kept-After-Next Shore","Shell and mirror keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:10.5,y:101.5,r:2.4,label:"Enter the Laterward Deep",verb:"ENTER",fn:enterLaterward},
  {map:"laterward",x:22.5,y:30.4,r:2.4,label:"Climb back to Latermere",verb:"LEAVE",fn:exitLaterward},
  {map:"laterward",x:22.5,y:24.5,r:2,label:"Read the later tablet",verb:"READ",fn:function(){
    showDialogue("Later Tablet",["'WE KEPT THE KEEPING-AFTER-AFTER IN LATER-ECHOES SO THE SHORE WOULD REMEMBER WHAT THE TENTH VERSE ASKED. RING THEM IN THE ORDER THE SHORE REMEMBERS — FOUR, NINE, TWO, ELEVEN, SIX, ONE, EIGHT, THREE, TEN, FIVE, SEVEN. TAKE ONLY WHAT THE KEPT-AFTER-AFTER SHORE GIVES BACK.'",
      "Underneath, in an echo-runner's careful hand: '— a wrong note only lets the chord go. it hums at the edges, kept after after. — P.F.'"]);}},
  {map:"laterward",x:19.5,y:27.5,r:2.2,label:"Let the eleven later-echoes go quiet",verb:"RESET",fn:function(){
    if(flag("echoesLaterDone")){
      showDialogue("The eleven later-echoes",["All eleven stand rung in order. The lever, wisely, declines to restart a settled eleventh keeping."]);
      return;
    }
    setNum("#echoLater",0);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The later-echoes go quiet","Four, nine, two, eleven, six, one, eight, three, ten, five, seven — the eleventh keeping, from the top.",4600);
    updateObjective();
  }},
  {map:"world",x:2.5,y:98.5,r:2.3,label:"Step through to the Kept-After-Next Shore",verb:"STEP IN",fn:portalToAftermere19},
  {map:"world",x:103.5,y:76.5,r:2.3,label:"Step through to the Kept-After-After Shore",verb:"STEP IN",fn:portalToLatermere},
  {map:"world",x:19.5,y:98.5,r:2.3,label:"Fish from the Latermere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:22,y:98.5,zone:"latermere",label:"Fish from the Latermere dock"})}},
  {map:"world",x:7.5,y:100.5,r:2.3,label:"Cook at the Latermere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Latermere terrace fire")}},
  {map:"world",x:6.5,y:97.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Latermere",
      L.cargo?L.cargo.lines().concat(["Mirrorfoam Seeds — buy ◆185 from Noel Holt, sell ◆365 to Ysolt in Gulvane, ◆355 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Mirrorfoam Seeds — buy ◆185 from Noel Holt, sell ◆365 to Ysolt in Gulvane, ◆355 to Corin at Vaelmere."]);}});
LATER_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"laterward",x:b.x,y:20.5,r:1.9,
    label:"Ring later-echo "+(i+1)+" of eleven",verb:"RING",
    fn:function(){touchEcho(i)}});
});
clearPoint19(6.5,97.5);clearPoint19(7.5,100.5);clearPoint19(2.5,98.5);
clearPoint19(103.5,76.5);clearPoint19(19.5,98.5);
L.latermereUnlocked=latermereUnlocked;
L.laterGate=LATER_GATE;
L.laterEchoes=LATER_ECHOES;
L.laterEchoOrder=ECHO_ORDER;
L.laterEchoProgress=echoProgress;
L.laterEchoLine=echoLine;
L.touchLaterEcho=touchEcho;
L.enterLaterward=enterLaterward;
L.portalToLatermere=portalToLatermere;
L.kind19=KIND19;
})();
