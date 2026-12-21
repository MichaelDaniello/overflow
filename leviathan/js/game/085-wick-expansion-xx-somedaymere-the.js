/* Leviathan game script 085 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XX — Somedaymere, the
   Kept-After-After-After Shore, the twentieth shore, in the far north-east
   sea, north of Errata and east of the mainland hills:
   whatever the eleventh verse asked the crew to keep after
   after after, kept into starfall terraces, starfoam paths and
   nacre pools that hold stars at noon; the Somedayward
   Deep and its twelve someday-echoes; crew shore leave, chapter
   eleven; crew personal quests, tenth chapters, resolving
   here; a ninth rematch season against the whole rival
   roster; and the twelfth verse of the Still Water. Canon
   held: what is kept after after after is not a conquest either,
   and Leviathan is still the name sailors give the deep,
   rumored, not proven — answered, never killed. All new
   state rides in P.q.talk / P.q.scenes / items / gear /
   orbs, so LEV2 save codes carry it and old codes load
   unchanged. Chest and pickup indices are appended, never
   moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff20(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle20(){return L.ngCycle?L.ngCycle():0}
/* Somedaymere is charted only once the deep has answered eleven
   times: whatever the crew said they would keep after after after
   has had a tide to become a place — in water north of
   Errata that they have sailed past for years */
function somedaymereUnlocked(){
  return flag("somedaymereVisited")||flag("stillVerse11Met");
}

/* ---------- new goods: somedayfin & pearlplum, a somedayward
   supper, twelfth-keeping gear, keepsakes, cargo, Someday Orb - */
function mealUse20(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The kept-after-after-after shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.somedayfin={name:"Somedayfin",icon:"fish",color:"#f2a8c8",
  desc:"A nacre fish from Somedaymere's dock, always arriving a breath after you expect it, trailing starfoam. Bake it into a supper with pearlplum, or sell it to Amos Holt."};
ITEMS.pearlplum={name:"Pearlplum",icon:"herb",color:"#f2c8a8",
  desc:"Somedaymere starfall terrace fruit, nacre as a held note, ripening a day late where the eleventh verse asked what comes after after after. A cooking ingredient — it is ready after it is ready, and proud of it."};
ITEMS.somedaywardSupper={name:"Somedayward Supper",icon:"meal",color:"#8ad8f2",
  desc:"Restores 235 HP and 92 MP. ATK +19, DEF +17 for 5 minutes. Mira Solace writes the recipe someday, in nacre ink, and serves it today exactly as remembered.",
  use:mealUse20(235,92,19,17,5,"Somedayward Supper")};
ITEMS.cargoSomedaymere={name:"Starfoam Seeds",color:"#fdeef4",icon:"shell",
  desc:"Cargo. Somedaymere seed packets for nacre pools nobody has dug yet, labeled in a careful hand with the year after next's weather. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.twelfthKeepingBlade={slot:"weapon",name:"Twelfth Keeping Blade",icon:"sword",color:"#8ad8f2",atk:76,sockets:3,
  desc:"The Somedayward Deep's own blade, kept for whoever rings the twelve someday-echoes in order. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping-after-after — and everything still kept after after after around them. ATK +76 · 3 Orb sockets."};
GEAR.somedaymereCoat={slot:"armor",name:"Somedaymere Coat",icon:"armor",color:"#b85a8a",def:42,sockets:2,
  desc:"Somedaymere starfall-cloth over riveted linen, sewn for weather that has not happened yet, twice removed, and stronger for the waiting. DEF +42 · 2 Orb sockets."};
GEAR.somedaymereCharm={slot:"charm",name:"Somedaymere Charm",icon:"charm",color:"#fdeef4",maxHp:38,maxMp:36,atk:2,def:2,
  desc:"A thumb-sized nacre shell in nacre glass and star-glass: 'here be listening — kept after after after, on purpose.' Max HP +38, Max MP +36, ATK +2, DEF +2."};
GEAR.eleventhAfternoon={slot:"charm",name:"The Eleventh Afternoon",icon:"charm",color:"#d8f2e8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, eleven chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.ninthSeasonPennant={slot:"charm",name:"The Ninth Season Pennant",icon:"charm",color:"#f2a8c8",maxHp:36,maxMp:32,atk:5,def:3,
  desc:"Won against every rival on the board a ninth time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +36, Max MP +32, ATK +5, DEF +3."};
GEAR.tenthChapter={slot:"charm",name:"The Tenth Chapter",icon:"charm",color:"#a8e8d8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, ten chapters of personal matters, every choice landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.wrenSomeday={slot:"charm",name:"Wren's Someday",icon:"charm",color:"#3aa8d8",maxHp:26,maxMp:24,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +26, Max MP +24, ATK +2, DEF +2."};
GEAR.marenSomedayAtlas={slot:"charm",name:"Maren's Someday Atlas",icon:"charm",color:"#f2a8c8",maxHp:24,maxMp:30,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, later, and one kept-after-after-after shore in the north-east sea — charted from inside, with crew. Max HP +24, Max MP +30, ATK +2, DEF +2."};
GEAR.tovaSomedaySpring={slot:"charm",name:"Tova's Someday Spring",icon:"charm",color:"#b8f2ff",maxHp:30,maxMp:22,atk:2,def:3,
  desc:"Warmth kept after after after from a kept-after-after-after shore, for Frostmere and for the crew. Max HP +30, Max MP +22, ATK +2, DEF +3."};
GEAR.brionySomedayStandard={slot:"charm",name:"Briony's Someday Standard",icon:"charm",color:"#f2c85a",maxHp:28,maxMp:24,atk:3,def:2,
  desc:"Announced on a kept-after-after-after shore, in twelve someday-echoes and one whole chord: herself, at last, among her crew. Max HP +28, Max MP +24, ATK +3, DEF +2."};
GEAR.odessaSomedayBerth={slot:"charm",name:"Odessa's Someday Berth",icon:"charm",color:"#c83a4a",maxHp:26,maxMp:26,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a someday kept for two ships — one weather, kept after after after. Max HP +26, Max MP +26, ATK +3, DEF +2."};
GEAR.twelfthVerse={slot:"charm",name:"The Twelfth Verse",icon:"charm",color:"#f2a8c8",maxHp:68,maxMp:64,atk:10,def:10,
  desc:"Not a trophy. A verse — four notes answered in kept-after-after-after order, and the rest left kept after after after, on purpose. It hums in four notes when the water goes still, and keeps the someday keeping to itself. Max HP +68, Max MP +64, ATK +10, DEF +10."};
ORBS.someday={name:"Someday Orb",color:"#f2a8c8",spell:"The Twelfth Keeping",mp:20,
  desc:"Slot it to cast The Twelfth Keeping (20 MP): everything kept after after after shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["somedayfin","pearlplum","somedaywardSupper","cargoSomedaymere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.someday==null)P.orbsOwned.someday=0;
SHOPS.eleventhVerseInn={title:"THE ELEVENTH VERSE",
  greet:"Mira Solace sets out six cups, counts them, and leaves the count kept after after after in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the someday-echoes can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:76,name:"Rest until morning",icon:"moon",color:"#f2a8c8",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:40,name:"Pearlplum broth",icon:"meal",color:"#8ad8f2",desc:"Restore 70 HP. Something in it is definitely somedayfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"pearlplum",price:45},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.somedaywrightsBothy={title:"THE SOMEDAYWRIGHT'S BOTHY",
  greet:"Tamsin Quire holds a coat up to the light and the light arrives late through it. “Starfall-cloth, captain. Kept after after after, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Cedar keeps what Alder leaves later — and I keep what Cedar leaves someday.”",
  entries:[{kind:"gear",id:"somedaymereCoat",price:2800},{kind:"gear",id:"somedaymereCharm",price:1750},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.amos={title:"AMOS HOLT — PROVISIONS",
  greet:"Amos Holt weighs pearlplums against a brass chart-weight, finds the plums heavier, and leaves the ledger kept after after after. “Provisions, potions, starfoam seeds for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"pearlplum",price:43},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoSomedaymere",price:195},
           {kind:"sell",id:"somedayfin",price:136},{kind:"sell",id:"laterfin",price:126},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoSomedaymere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoSomedaymere",price:385});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoSomedaymere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoSomedaymere",price:375});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="somedaywardSupper"}))
  L.recipes.push({meal:"somedaywardSupper",needs:{somedayfin:1,pearlplum:1}});

/* ---------- geography: Somedaymere, the Kept-After-After-After Shore,
   in the far north-east sea, north of Errata and east
   of the mainland hills, where the eleventh verse's
   question had a tide to be kept after after after into a place.
   Starfall terraces, starfoam paths, nacre pools,
   star-glass roofs. The ellipse is kept clear of the mainland's north-east hills and of Errata's north terrace. -------------------------------------- */
var SOMEDAY={x:115,y:6,rx:9,ry:4.6};
(function carveSomedaymere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-SOMEDAY.x)/SOMEDAY.rx,ey=(y+.5-SOMEDAY.y)/SOMEDAY.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* starfall terraces north, starfoam rows southeast and southwest */
  stamp(worldTiles,108,2,15,4,T.IGRASS);
  stamp(worldTiles,117,7,8,4,T.ISAND);
  stamp(worldTiles,107,7,6,4,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-122)/1.5,py=(y+.5-4.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-110)/1.3,qy=(y+.5-9.2)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[9][110]=T.ISAND; /* pool edge */
  stamp(worldTiles,122,5,4,3,T.DOCK);
  stampPath(worldTiles,124,6,115,6,1.1,T.DIRT);
  stampPath(worldTiles,115,6,112,5,1,T.DIRT);
  stampPath(worldTiles,115,6,121,5,1,T.DIRT);
  stampPath(worldTiles,115,6,120,7,1,T.DIRT);
  stampPath(worldTiles,115,6,115,9,1,T.DIRT);
  stampPath(worldTiles,115,6,107,6,1,T.DIRT);
  stampPath(worldTiles,115,6,110,9,1,T.DIRT);
  BUILDINGS.push(
    {x:109,y:2,w:6,h:3,wall:"#f4f6fc",roof:"#3a9d8f",roofD:"#2a7a6e",
     sign:"THE ELEVENTH VERSE",signBg:"#7a2e52",awning:"#fdeef4",chimney:true,door:"#7a2e52"},
    {x:118,y:2,w:6,h:3,wall:"#eef0fa",roof:"#b85a8a",roofD:"#94456e",
     sign:"THE SOMEDAYWRIGHT'S BOTHY",signBg:"#5e243e",awning:"#8ad8f2",door:"#5e243e",tower:true},
    {x:118,y:8,w:6,h:3,wall:"#fdf0dc",roof:"#b85a8a",roofD:"#94456e",
     sign:"AMOS'S PROVISIONS",signBg:"#6e2e4e",awning:"#f2a8c8",door:"#6e2e4e"});
  for(y=1;y<12;y++)for(x=107;x<128;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* a shallow starfall channel keeps Somedaymere its own shore:
     no walking to Errata before the eleventh verse */
  for(x=106;x<128;x++){
    worldTiles[11][x]=T.SHALLOW;worldSolid[11][x]=true;
  }
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[107,6],[112,5],[121,5],[119,7],[115,6],[115,9],[123,6],
    [112,8],[111,5],[106,6],[113,5],[111,6],[119,5],[124,8],[116,8],
    [123,7],[108,4],[108,8],[110,9],[114,5],[122,6],[109,9],
    [114,7],[122,9],[123,5],[108,7],[107,8],[109,9],[116,8],[123,5]];
  for(y=2;y<11;y++)for(x=107;x<125;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,somedaymere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=1;y<12;y++)for(x=107;x<128;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:114,y:5},{x:122,y:6},{x:115,y:8});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:108,y:7,barrel:true},{x:123,y:9,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:123,y:3,s:1.1,somedaymere:true},{x:107,y:4,s:1,somedaymere:true},
             {x:124,y:7,s:1.05,somedaymere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:107,y:8,lean:.16},{x:123,y:5,lean:-.13});
  worldSolid[8][107]=true;worldSolid[5][123]=true;
  SIGNS.push({x:111,y:5,name:"Somedaymere Board",lines:[
    "SOMEDAYMERE — THE KEPT-AFTER-AFTER-AFTER SHORE, TWENTIETH SHORE",
    "Inn and somedaywright's bothy north, provisions southeast, and the Somedayward Deep below the south stones. Mind the someday-echoes: ring them in the order the shore remembers — five, eleven, three, twelve, seven, two, nine, four, ten, six, one, eight. All twelve in order opens the Deep.",
    "— M. Solace, innkeeper. Visitors the deep has answered eleven times get the good prices. Visitors it hasn't get directions home, kept after after after."]});
  worldSolid[5][111]=true;
  SIGNS.push({x:113,y:9,name:"Someday Stone",lines:[
    "THE SOMEDAYWARD DEEP",
    "Twelve someday-echoes keep the reliquary. Ring them in the order the shore remembers — five, eleven, three, twelve, seven, two, nine, four, ten, six, one, eight — and a wrong note lets the whole chord go, kindly. Take only what the kept-after-after-after shore gives back. The Unsomeday below keeps what nobody kept after after after, and the grudge."]});
  worldSolid[9][113]=true;
  worldSolid[9][115]=true;
  function reachable(tx,ty){
    var seen={},q=[[123,6]];seen["123,6"]=1;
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
  [[112,5],[121,5],[119,7],[115,6],[115,9],[107,6],[112,8],[124,8]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(123,tg[0]);cx<=Math.max(123,tg[0]);cx++)
        if(worldTiles[6][cx]!==T.SEA&&worldTiles[6][cx]!==T.SHALLOW)worldSolid[6][cx]=false;
      for(var cy=Math.min(6,tg[1]);cy<=Math.max(6,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].somedaymere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[9][115]=true;
  worldSolid[5][111]=true;
  worldSolid[9][113]=true;
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in nacre ink: in the north-east sea north of Errata, east of the mainland hills, the someday current opens for crews the deep has answered eleven times. Somedaymere keeps its somedayward there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint20(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Somedayward Deep, below the someday stones --- */
var somedaywardMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.somedayward=somedaywardMap;
MAP_TORCHES.somedayward=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Somedaymere folk ---------- */
addNPC({name:"Mira Solace",role:"Innkeeper · The Eleventh Verse",x:112,y:5,
  look:{skin:"#e8c49a",hair:"#3a3a6e",bun:true,tunic:"#8ad8f2",skirt:"#b85a8a",apron:"#f4f6fc"},
  lines:["Mira Solace. I keep the inn, the dock ledger, and the eleventh verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Lumen counts cups, and leave the count kept after after after.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unsomeday rehearses down there, unsomeday. I tell them it's the someday-echoes settling. Mostly I believe that."]});
addNPC({name:"Tamsin Quire",role:"Somedaywright · The Somedaywright's Bothy",x:121,y:5,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a24",bun:true,headband:"#fdeef4",tunic:"#b85a8a",skirt:"#94456e",apron:"#f7ecd8"},
  lines:["Tamsin Quire. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Cedar keeps what Alder leaves later — and I keep what Cedar leaves someday. Somebody has to mind what stays someday.",
    "The Twelfth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the someday-echoes keep. Ring them in order. Earn it properly."]});
addNPC({name:"Amos Holt",role:"Provisioner & fisher · Somedaymere",x:119,y:7,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#f2a8c8",tunic:"#b85a8a",pants:"#4a4238",satchel:true},
  lines:["Amos Holt. Provisions, potions, pearlplums from the starfall terrace, and starfoam seeds for the trade — Ysolt in Gulvane pays ◆385 a crate and pretends she isn't excited. I leave that in the ledger kept after after after. She is excited.",
    "Somedayfin run nacre off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Lark Fen",role:"Echo-runner · Somedaymere",x:115,y:6,lantern:true,
  waypoints:[[115,6],[113,6],[115,7],[117,6]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#8ad8f2",headband:"#fdeef4",tunic:"#fdeef4",pants:"#6e2e4e"},
  lines:["I'm Lark. I run echo errands for Mira when the light is right, which is always, because the light here has a schedule and no gardener. Tamsin is my aunt. She says the someday-echoes are a lock the kept-after-after-after shore picks.",
    "Five, eleven, three, twelve, seven, two, nine, four, ten, six, one, eight — that's the order the shore remembers, every listening. Ring them so, and the reliquary opens. When it does, something below stands up. Don't tell Mira I said that."]});

/* ---------- Somedaymere & Deep foes and treasure (appended) - */
var KIND20={
  somedayclamp:{hp:310,xp:175,gold:[120,175],name:"Somedayclamp"},
  somedaywraith:{hp:290,xp:180,gold:[125,180],name:"Someday Wraith"},
  somedaybrute:{hp:620,xp:230,gold:[170,230],name:"Somedaymere Brute"},
  unsomeday:{hp:2050,xp:1550,gold:[1950,2250],name:"The Unsomeday"}
};
function addKind20(kind,map,x,y,scale){
  var base=(kind==="somedaywraith"||kind==="unsomeday")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND20[kind].hp*(scale||1));
  return e;
}
addKind20("somedayclamp","world",108,3,1.25);
addKind20("somedaywraith","world",123,3,1.25);
addKind20("somedaybrute","world",124,10,1.4);
addKind20("somedaywraith","somedayward",8,10,1.3);
addKind20("somedaywraith","somedayward",35,10,1.3);
addKind20("somedayclamp","somedayward",16,20,1.35);
addKind20("somedayclamp","somedayward",27,20,1.35);
addKind20("somedaybrute","somedayward",21,13,1.5);
var somedaymereBoss=addKind20("unsomeday","somedayward",21,6,2.4);
addChest("world",124,3,{gold:850},"Somedaymere coffer");
addChest("world",108,9,{item:"elixir",amount:1},"Starfall cache");
addChest("somedayward",5,7,{gold:950},"Someday offering coffer");
addChest("somedayward",38,7,{gold:950},"Someday offering coffer");
addChest("somedayward",18,4,{gear:"twelfthKeepingBlade"},"Someday reliquary");
addChest("somedayward",21,3,{orb:"someday"},"The someday reliquary");
addPickup("pearlplum","world",110,7,2);
addPickup("pearlplum","world",122,6,2);
addPickup("potion","somedayward",12,20,1);
addPickup("tonic","somedayward",31,20,1);
addPickup("pearlplum","somedayward",21,18,1);
clearPoint20(124,3);clearPoint20(108,9);

/* ---------- landing, the someday-current gate, doors -------- */
LANDINGS.push({id:"somedaymere",label:"Land at Somedaymere",verb:"LAND",
  x:123.5,y:6.5,dir:"left",shipX:128.5,shipY:7.5,heading:0,music:.8,
  toast:"Ashore at Somedaymere",sub:"Starfall terraces, starfoam paths, and light kept after after after."});
var _shipLocation20=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,128.5,7.5)<3)
    return"Moored at the Somedaymere landing";
  return _shipLocation20();
};
/* the someday current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Errata and Remainder roads open around it, so no earlier voyage is
   fenced */
var SOMEDAY_GATE={x:115,y:6,rx:10.2,ry:5.9,tier:20,name:"Somedaymere",
  why:"The someday current sets her back like a nacre being kept after after after. In the north-east sea the chart is blank until the deep has answered eleven times — the eleventh verse leaves this shore kept after after after, and only for a crew that has heard it."};
var _updateSailing20=updateSailing;
updateSailing=function(dt){
  _updateSailing20(dt);
  if(somedaymereUnlocked()||(window.__shoreUp&&!__shoreUp("somedaymere"))||P.mode!=="sail")return;
  var dx=(ship.x-SOMEDAY_GATE.x)/SOMEDAY_GATE.rx;
  var dy=(ship.y-SOMEDAY_GATE.y)/SOMEDAY_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-SOMEDAY_GATE.y,ship.x-SOMEDAY_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(SOMEDAY_GATE.x+Math.cos(a)*SOMEDAY_GATE.rx,3.5,144.5);
      var by=clamp(SOMEDAY_GATE.y+Math.sin(a)*SOMEDAY_GATE.ry,2.5,11.5);
      var ex=(bx-SOMEDAY_GATE.x)/SOMEDAY_GATE.rx,ey=(by-SOMEDAY_GATE.y)/SOMEDAY_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt20=landAt;
landAt=function(sp){
  if(sp.id==="somedaymere"&&!somedaymereUnlocked()){
    showDialogue("Somedaymere, the Kept-After-After-After Shore",[
      "The someday current sets the Gullwing back like a nacre being kept after after after. Somewhere in the north-east sea there is a shore the chart politely omits — Maren's kept-after-after-after margin for it is blank, for now.",
      "“Eleventh-verse water, captain,” Wren says. “Answer the Still Water in kept-after-after order, and whatever we keep after after after becomes a place. Not before.”"]);
    return;
  }
  _landAt20(sp);
  if(sp.id==="somedaymere")setTimeout(function(){
    if(!flag("somedaymereVisited")){
      setFlag("somedaymereVisited");gainXp(76,P.x,P.y);
      toast("SOMEDAYMERE — TWENTIETH SHORE","An inn, a somedaywright's bothy, provisions, and the Somedayward Deep below.",6200);
      scene([
        {who:"Somedaymere, the Kept-After-After-After Shore",text:"Starfall terraces holding the light in nacre and star-glass, nacre pools holding stars at noon, pearlplums on the terrace wall — and below the south stones, a door the kept-after-after-after shore keeps knocking on, politely, since the eleventh verse came back with a question about after after."},
        {who:"Ser Briony Hart",text:"In the north-east sea, north of Errata, east of the mainland hills, exactly where the keeping-after-after-after said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore — and now the kept-after-after-after shore, captain, in sight of Errata. The chart is learning to keep its somedaywards."},
        {who:"Wren Halloway",text:"Twenty shores. Nineteen. And this one only exists because the deep asked us what we would keep after after after, and waited for the answer to become a place — in water we've sailed past for years. Together, as always. Eat before the dungeon — this shore's rule travels kept after after after."}],
        function(){updateObjective()});
    }
  },750);
};
function enterSomedayward(){
  if(!somedaymereUnlocked()){
    showDialogue("The Somedayward Deep",[
      "The door below the south stones is shut the way a nacre shuts — gradually, and then completely. This is eleventh-verse water, captain: answer the Still Water in kept-after-after order, and the kept-after-after-after shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="somedayward";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredSomedayward")){
      setFlag("enteredSomedayward");gainXp(72,P.x,P.y);
      toast("THE SOMEDAYWARD DEEP","Twelve someday-echoes, nacre water, and an Unsomeday keeping what nobody kept after after after.",6000);
      setTimeout(function(){scene([
        {who:"The Somedayward Deep",text:"A hall below the starfall terrace, twelve someday-echoes standing in still air — nacre shells in a row, each holding a note the shore remembers — and at the far end, a nacre brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Twelve someday-echoes, captain, and a herald's warning for them: ring them in the order the shore remembers — five, eleven, three, twelve, seven, two, nine, four, ten, six, one, eight — and the reliquary opens. So does the Unsomeday. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the kept-after-after-after shore. Because the kept-after-next ones were getting predictable. Together, as always — and mind the water. The water minds back, in nacre."}])},700);
    }else toast("The Somedayward Deep","The someday-echoes have rearranged themselves. Politely, but kept after after after.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitSomedayward(){
  fadeSwap(function(){
    P.map="world";P.x=115.5;P.y=8.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Somedaymere's starfall terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the twelve someday-echoes: ring them in the order the shore
   remembers — 4, 9, 2, 11, 6, 1, 8, 3, 10, 5, 7. A wrong note
   lets the whole chord go, kindly, and the count starts
   over; there is no other penalty and no way to be stuck.
   Progress rides q.talk as a small count. */
var ECHO_ORDER=[5,11,3,12,7,2,9,4,10,6,1,8];
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174,1318];
var SOMEDAY_ECHOES=[];
for(var ei=0;ei<12;ei++)SOMEDAY_ECHOES.push({x:11.4+ei*1.65});
function echoProgress(){
  var n=Math.round(num("#echoSomeday"));
  return (n>=0&&n<=12)?n:0;
}
function echoLine(){
  var p=echoProgress();
  return p+" / 12 someday-echoes rung in order"+
    (p>0&&p<12?" — next the shore remembers "+ECHO_ORDER[p]:"");
}
function touchEcho(i){
  if(flag("echoesSomedayDone")){
    showDialogue("The twelve someday-echoes",["All twelve stand rung in the order the shore remembers, and the kept-after-after-after shore braids through them companionably now. The twelfth keeping, for once, is settled — kept after after after, on purpose."]);
    return;
  }
  var p=echoProgress(),want=ECHO_ORDER[p]-1;
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[i]*2,.9,"sine",.05,null,.1);
  noiseSfx(.3,.04,1600);
  if(i!==want){
    setNum("#echoSomeday",0);
    spawnBurst(SOMEDAY_ECHOES[i].x,20.5,"#e88ab0",22,2,.9,.09,-1.2);
    toast("The chord lets go, kindly",
      "That was echo "+(i+1)+"; the shore remembers five first. Five, eleven, three, twelve, seven, two, nine, four, ten, six, one, eight — from the top, captain.",
      5600);
    updateObjective();
    return;
  }
  p++;setNum("#echoSomeday",p);
  spawnBurst(SOMEDAY_ECHOES[i].x,20.5,"#8ad8f2",26,2.2,.9,.09,-1.2);
  if(p<12){
    toast("Echo "+(i+1)+" answers, in order",
      echoLine()+". The order the shore remembers: five, eleven, three, twelve, seven, two, nine, four, ten, six, one, eight.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesSomedayDone");gainXp(210,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Somedayward Deep",text:"Five. Eleven. Three. Twelve. Seven. Two. Nine. Four. Ten. Six. One. Eight. The someday-echoes stand rung in the order the shore remembers, the still air braids through them in one whole twelfth keeping — and the nacre brightness at the far end of the hall stands up with it, unsomeday-straight."},
    {who:"The Unsomeday",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNSOMEDAY. WHO COMES INTO THE INSIDE OF THE TWELFTH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in twelve someday-echoes! Captain — together, like always! The someday reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNSOMEDAY","Stand in order, captain. Mind the keeping-after-after-after.",6400)});
}
/* the someday door between the kept-after-next shore and the
   kept-after-after-after shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the nacre */
function portalToSomedaymere(){
  if(!somedaymereUnlocked()){
    showDialogue("The Kept-After-After-After Shore",[
      "The nacre light in the someday stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for an eleventh verse.",
      "Answer the Still Water in kept-after-next order, captain, and sail the someday current in the north-east sea. Then the nacre will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=123.5;P.y=6.5;P.dir="left";clickTarget=null;
    ship.x=128.5;ship.y=7.5;ship.heading=0;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("somedaymereVisited"))setFlag("somedaymereVisited");
    toast("Somedaymere, the Kept-After-After-After Shore","The starfall terraces were listening for you, specifically. In the keeping-after-after-after, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToLatermere20(){
  if(!flag("latermereVisited")&&!flag("stillVerse10Met")){
    showDialogue("The Kept-After-Next Shore",[
      "The nacre light in the someday stones leans toward a shore the chart shows now: Latermere, nineteenth shore, in the west sea west of Sothmere.",
      "Sail there first, captain — answer the tenth verse, then the later current in the west sea. After that, nacre and starfall will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=18.5;P.y=98.5;P.dir="left";clickTarget=null;
    ship.x=23.5;ship.y=99.5;ship.heading=0;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Latermere, the Kept-After-After Shore","Nacre and starfall keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:115.5,y:9.5,r:2.4,label:"Enter the Somedayward Deep",verb:"ENTER",fn:enterSomedayward},
  {map:"somedayward",x:22.5,y:30.4,r:2.4,label:"Climb back to Somedaymere",verb:"LEAVE",fn:exitSomedayward},
  {map:"somedayward",x:22.5,y:24.5,r:2,label:"Read the someday tablet",verb:"READ",fn:function(){
    showDialogue("Someday Tablet",["'WE KEPT THE KEEPING-AFTER-AFTER-AFTER IN SOMEDAY-ECHOES SO THE SHORE WOULD REMEMBER WHAT THE ELEVENTH VERSE ASKED. RING THEM IN THE ORDER THE SHORE REMEMBERS — FIVE, ELEVEN, THREE, TWELVE, SEVEN, TWO, NINE, FOUR, TEN, SIX, ONE, EIGHT. TAKE ONLY WHAT THE KEPT-AFTER-AFTER-AFTER SHORE GIVES BACK.'",
      "Underneath, in an echo-runner's careful hand: '— a wrong note only lets the chord go. it hums at the edges, kept after after after. — L.F.'"]);}},
  {map:"somedayward",x:19.5,y:27.5,r:2.2,label:"Let the twelve someday-echoes go quiet",verb:"RESET",fn:function(){
    if(flag("echoesSomedayDone")){
      showDialogue("The twelve someday-echoes",["All twelve stand rung in order. The lever, wisely, declines to restart a settled twelfth keeping."]);
      return;
    }
    setNum("#echoSomeday",0);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The someday-echoes go quiet","Five, eleven, three, twelve, seven, two, nine, four, ten, six, one, eight — the twelfth keeping, from the top.",4600);
    updateObjective();
  }},
  {map:"world",x:107.5,y:6.5,r:2.3,label:"Step through to the Kept-After-After Shore",verb:"STEP IN",fn:portalToLatermere20},
  {map:"world",x:2.5,y:96.5,r:2.3,label:"Step through to the Kept-After-After-After Shore",verb:"STEP IN",fn:portalToSomedaymere},
  {map:"world",x:124.5,y:6.5,r:2.3,label:"Fish from the Somedaymere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:127,y:6.5,zone:"somedaymere",label:"Fish from the Somedaymere dock"})}},
  {map:"world",x:112.5,y:8.5,r:2.3,label:"Cook at the Somedaymere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Somedaymere terrace fire")}},
  {map:"world",x:111.5,y:5.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Somedaymere",
      L.cargo?L.cargo.lines().concat(["Starfoam Seeds — buy ◆195 from Amos Holt, sell ◆385 to Ysolt in Gulvane, ◆375 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Starfoam Seeds — buy ◆195 from Amos Holt, sell ◆385 to Ysolt in Gulvane, ◆375 to Corin at Vaelmere."]);}});
SOMEDAY_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"somedayward",x:b.x,y:20.5,r:1.9,
    label:"Ring someday-echo "+(i+1)+" of twelve",verb:"RING",
    fn:function(){touchEcho(i)}});
});
clearPoint20(111.5,5.5);clearPoint20(112.5,8.5);clearPoint20(107.5,6.5);
clearPoint20(2.5,96.5);clearPoint20(124.5,6.5);
L.somedaymereUnlocked=somedaymereUnlocked;
L.somedayGate=SOMEDAY_GATE;
L.somedayEchoes=SOMEDAY_ECHOES;
L.somedayEchoOrder=ECHO_ORDER;
L.somedayEchoProgress=echoProgress;
L.somedayEchoLine=echoLine;
L.touchSomedayEcho=touchEcho;
L.enterSomedayward=enterSomedayward;
L.portalToSomedaymere=portalToSomedaymere;
L.kind20=KIND20;
})();
