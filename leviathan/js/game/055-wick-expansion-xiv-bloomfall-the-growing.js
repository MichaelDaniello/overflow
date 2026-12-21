/* Leviathan game script 055 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XIV — Bloomfall, the Growing
   Shore, the fourteenth shore, south of Remainder between the
   margin and the dusk: whatever the fifth verse left growing,
   grown into blossom terraces; the Rootward Deep and its six
   seedbeds; crew shore leave, chapter five; crew personal
   quests, fourth chapters, resolving here; a third rematch
   season against the whole rival roster; and the sixth verse of
   the Still Water. Canon held: what is left growing is not a
   conquest either, and Leviathan is still the name sailors give
   the deep, rumored, not proven — answered, never killed. All
   new state rides in P.q.talk / P.q.scenes / items / gear /
   orbs, so LEV2 save codes carry it and old codes load
   unchanged. Chest and pickup indices are appended, never
   moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff14(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed14(name){return npcs.filter(function(n){return n.name===name})[0]}
function hasOrb14(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
var L=window.LEVIATHAN;
function ngCycle14(){return L.ngCycle?L.ngCycle():0}
/* Bloomfall is charted only once the deep has answered five
   times: whatever the crew left growing in the fifth verse has
   had a tide to become a place */
function bloomfallUnlocked(){
  return flag("bloomfallVisited")||flag("stillVerse5Met");
}

/* ---------- new goods: seedfin & goldberry, a growing pie,
   first-bloom gear, keepsakes, cargo, and the Bloom Orb ------ */
function mealUse14(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The growing shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.seedfin={name:"Seedfin",icon:"fish",color:"#86c232",
  desc:"A gold-green fish from Bloomfall's dock, speckled like seed on turned earth. Bake it in a pie with goldberry, or sell it to Fennel Marsh."};
ITEMS.goldberry={name:"Goldberry",icon:"herb",color:"#f2b84a",
  desc:"Bloomfall terrace fruit, amber and honeyed, grown where the fifth verse was left growing. A cooking ingredient — it stains, beautifully, and declines to apologize."};
ITEMS.growingPie={name:"Growing Pie",icon:"meal",color:"#86c232",
  desc:"Restores 150 HP and 58 MP. ATK +13, DEF +11 for 5 minutes. Hazel Lowen writes the recipe once, in pencil, and serves it exactly as it grows.",
  use:mealUse14(150,58,13,11,5,"Growing Pie")};
ITEMS.cargoBloomfall={name:"Seed Charts",color:"#d8f2a8",icon:"shell",
  desc:"Cargo. Bloomfall charts of shores that exist, drawn once and left growing, blossom and all. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.firstBloomBlade={slot:"weapon",name:"First Bloom Blade",icon:"sword",color:"#86c232",atk:52,sockets:3,
  desc:"The Rootward Deep's own blade, kept for whoever wakes the six seedbeds. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder — and everything still growing around them. ATK +52 · 3 Orb sockets."};
GEAR.bloomfallCoat={slot:"armor",name:"Bloomfall Coat",icon:"armor",color:"#5a9a3a",def:30,sockets:2,
  desc:"Bloomfall blossom-cloth over riveted linen, tended and stronger for being left to grow. DEF +30 · 2 Orb sockets."};
GEAR.bloomfallCharm={slot:"charm",name:"Bloomfall Charm",icon:"charm",color:"#d8f2a8",maxHp:26,maxMp:24,atk:2,def:2,
  desc:"A thumb-sized bloom in leaf glass and gold: 'here be listening — growing, on purpose.' Max HP +26, Max MP +24, ATK +2, DEF +2."};
GEAR.fifthAfternoon={slot:"charm",name:"The Fifth Afternoon",icon:"charm",color:"#f7e08a",maxHp:22,maxMp:22,atk:3,def:3,
  desc:"Six berths, five chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +22, Max MP +22, ATK +3, DEF +3."};
GEAR.thirdSeasonPennant={slot:"charm",name:"The Third Season Pennant",icon:"charm",color:"#86c232",maxHp:26,maxMp:22,atk:5,def:3,
  desc:"Won against every rival on the board a third time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +26, Max MP +22, ATK +5, DEF +3."};
GEAR.fourthChapter={slot:"charm",name:"The Fourth Chapter",icon:"charm",color:"#f2b84a",maxHp:22,maxMp:22,atk:3,def:3,
  desc:"Six berths, four chapters of personal matters, every choice landed kindly. Together, as always. Max HP +22, Max MP +22, ATK +3, DEF +3."};
GEAR.wrenReturn={slot:"charm",name:"Wren's Return",icon:"charm",color:"#3aa8d8",maxHp:16,maxMp:14,atk:2,def:2,
  desc:"A compass, a letter, an address, and a return — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +16, Max MP +14, ATK +2, DEF +2."};
GEAR.marenAtlas={slot:"charm",name:"Maren's Atlas",icon:"charm",color:"#7ad8a8",maxHp:14,maxMp:20,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, and one growing shore — charted from inside, with crew. Max HP +14, Max MP +20, ATK +2, DEF +2."};
GEAR.tovaSpring={slot:"charm",name:"Tova's Spring",icon:"charm",color:"#b8f2ff",maxHp:20,maxMp:12,atk:2,def:3,
  desc:"Warmth carried home from a growing shore, for Frostmere and for the crew. Max HP +20, Max MP +12, ATK +2, DEF +3."};
GEAR.brionyStandard={slot:"charm",name:"Briony's Standard",icon:"charm",color:"#f2c85a",maxHp:18,maxMp:14,atk:3,def:2,
  desc:"Announced on a growing shore, in six seedbeds and one whole chord: herself, at last, among her crew. Max HP +18, Max MP +14, ATK +3, DEF +2."};
GEAR.odessaBerthCharm={slot:"charm",name:"Odessa's Berth",icon:"charm",color:"#c83a4a",maxHp:16,maxMp:16,atk:3,def:2,
  desc:"A nameplate, a signature, and a berth argued over and settled — two ships, one weather, growing. Max HP +16, Max MP +16, ATK +3, DEF +2."};
GEAR.sixthVerse={slot:"charm",name:"The Sixth Verse",icon:"charm",color:"#86c232",maxHp:44,maxMp:40,atk:5,def:5,
  desc:"Not a trophy. A verse — four notes answered in growing order, and the rest left growing, on purpose. It hums in four notes when the water goes still, and keeps the growing to itself. Max HP +44, Max MP +40, ATK +5, DEF +5."};
ORBS.bloom={name:"Bloom Orb",color:"#86c232",spell:"First Bloom",mp:16,
  desc:"Slot it to cast First Bloom (16 MP): everything left growing blooms at once — every foe close by is overgrown and slowed, and the crew mends in the green."};
["seedfin","goldberry","growingPie","cargoBloomfall"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.bloom==null)P.orbsOwned.bloom=0;
SHOPS.fifthVerseInn={title:"THE FIFTH VERSE",
  greet:"Hazel Lowen sets out six cups, counts them, and leaves the count growing in case Odessa is ashore. “Beds, broth, and a shore the deep left growing. Sit, captain — the seedbeds can wait their turn.”",
  entries:[{kind:"service",id:"rest",price:50,name:"Rest until morning",icon:"moon",color:"#86c232",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:28,name:"Goldberry broth",icon:"meal",color:"#d8f2a8",desc:"Restore 52 HP. Something in it is definitely seedfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"goldberry",price:32},
           {kind:"item",id:"elixir",price:110}]};
SHOPS.tendersLoft={title:"THE TENDER'S LOFT",
  greet:"Juniper Solace holds a coat up to the light and the light blooms through it. “Blossom-cloth, captain. Tended, never pruned. Prudence corrects the chart, Agatha keeps the remainder, and I keep what both of them left growing.”",
  entries:[{kind:"gear",id:"bloomfallCoat",price:1800},{kind:"gear",id:"bloomfallCharm",price:1180},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:42},{kind:"sell",id:"gear",price:48}]};
SHOPS.fennel={title:"FENNEL MARSH — PROVISIONS",
  greet:"Fennel Marsh weighs goldberries against a brass chart-weight, finds the berries heavier, and leaves the ledger growing. “Provisions, potions, seed charts for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"goldberry",price:30},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoBloomfall",price:135},
           {kind:"sell",id:"seedfin",price:92},{kind:"sell",id:"wildfin",price:86},
           {kind:"sell",id:"shell",price:40}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoBloomfall"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoBloomfall",price:265});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoBloomfall"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoBloomfall",price:255});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="growingPie"}))
  L.recipes.push({meal:"growingPie",needs:{seedfin:1,goldberry:1}});

/* ---------- geography: Bloomfall, the Growing Shore, south of
   Remainder between the margin and the dusk, where the fifth
   verse's answer had a tide to grow into a place. Blossom
   terraces, seed gardens, sun pools, blossom pines. ---------- */
var BLOOM={x:132,y:41,rx:9,ry:4.6};
(function carveBloomfall(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-BLOOM.x)/BLOOM.rx,ey=(y+.5-BLOOM.y)/BLOOM.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* blossom terraces north, seed gardens southeast and southwest */
  stamp(worldTiles,125,37,15,4,T.IGRASS);
  stamp(worldTiles,134,42,8,4,T.ISAND);
  stamp(worldTiles,124,42,6,4,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-139)/1.5,py=(y+.5-39.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-126)/1.3,qy=(y+.5-38.9)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[39][126]=T.ISAND; /* pool edge */
  stamp(worldTiles,121,40,4,3,T.DOCK);
  stampPath(worldTiles,124,41,132,41,1.1,T.DIRT);
  stampPath(worldTiles,132,41,129,40,1,T.DIRT);
  stampPath(worldTiles,132,41,138,40,1,T.DIRT);
  stampPath(worldTiles,132,41,137,42,1,T.DIRT);
  stampPath(worldTiles,132,41,132,44,1,T.DIRT);
  stampPath(worldTiles,132,41,140,41,1,T.DIRT);
  stampPath(worldTiles,124,41,127,44,1,T.DIRT);
  BUILDINGS.push(
    {x:126,y:37,w:6,h:3,wall:"#fff6e8",roof:"#86c232",roofD:"#5a9a3a",
     sign:"THE FIFTH VERSE",signBg:"#2e5a1e",awning:"#d8f2a8",chimney:true,door:"#2e5a1e"},
    {x:135,y:37,w:6,h:3,wall:"#f2f7e8",roof:"#f2b84a",roofD:"#c47f24",
     sign:"THE TENDER'S LOFT",signBg:"#6e4a1e",awning:"#d8f2a8",door:"#6e4a1e",tower:true},
    {x:135,y:43,w:6,h:3,wall:"#f7ecd8",roof:"#2a9d8f",roofD:"#1f7a6e",
     sign:"FENNEL'S PROVISIONS",signBg:"#1f6e62",awning:"#86c232",door:"#1f6e62"});
  for(y=34;y<48;y++)for(x=118;x<148;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[124,41],[129,40],[138,40],[136,42],[132,41],[132,44],[140,41],
    [129,43],[128,40],[123,41],[130,40],[128,41],[136,40],[141,43],[133,43],
    [140,42],[125,39],[125,43],[127,44],[131,40],[139,41]];
  for(y=37;y<46;y++)for(x=124;x<142;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,bloomfall:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=34;y<48;y++)for(x=118;x<148;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:131,y:40},{x:139,y:41},{x:132,y:43});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:125,y:42,barrel:true},{x:140,y:44,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:140,y:38,s:1.1,bloomfall:true},{x:124,y:39,s:1,bloomfall:true},
             {x:141,y:42,s:1.05,bloomfall:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:124,y:43,lean:.16},{x:140,y:40,lean:-.13});
  worldSolid[43][124]=true;worldSolid[40][140]=true;
  SIGNS.push({x:128,y:40,name:"Bloomfall Board",lines:[
    "BLOOMFALL — THE GROWING SHORE, FOURTEENTH SHORE",
    "Inn and tender's loft north, provisions southeast, and the Rootward Deep below the south stones. Mind the seedbeds: touching one grows it and both its neighbors. All six blooming opens the Deep.",
    "— H. Lowen, innkeeper. Visitors the deep has answered five times get the good prices. Visitors it hasn't get directions home, growing."]});
  worldSolid[40][128]=true;
  SIGNS.push({x:130,y:44,name:"Seed Stone",lines:[
    "THE ROOTWARD DEEP",
    "Six seedbeds keep the reliquary. Touching a bed grows it and both its neighbors — seed to sprout to bloom to seed again. Wake all six blooming at once — Petal swears once, once, twice, twice, twice, and leave the east bed be — and take only what the growing shore gives back. The Tender below keeps the first bloom, and the grudge."]});
  worldSolid[44][130]=true;
  worldSolid[44][132]=true;
  function reachable(tx,ty){
    var seen={},q=[[124,41]];seen["124,41"]=1;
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
  [[129,40],[138,40],[136,42],[132,41],[132,44],[140,41],[129,43],[128,41],[141,43]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(124,tg[0]);cx<=Math.max(124,tg[0]);cx++)
        if(worldTiles[41][cx]!==T.SEA&&worldTiles[41][cx]!==T.SHALLOW)worldSolid[41][cx]=false;
      for(var cy=Math.min(41,tg[1]);cy<=Math.max(41,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].bloomfall&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[44][132]=true;
  worldSolid[40][128]=true;
  worldSolid[44][130]=true;
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in gold-green ink: south of Remainder, between the margin and the dusk, the growing current opens for crews the deep has answered five times. Bloomfall grows there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint14(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Rootward Deep, below the seed stones -------- */
var rootwardMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[14,15],[29,15],[14,21],[29,21],[5,8],[11,8],[32,8],[38,8],[19,7],[24,7]]);
MAPS.rootward=rootwardMap;
MAP_TORCHES.rootward=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Bloomfall folk ---------- */
addNPC({name:"Hazel Lowen",role:"Innkeeper · The Fifth Verse",x:129,y:40,
  look:{skin:"#e8c49a",hair:"#5a3a1e",bun:true,tunic:"#86c232",skirt:"#5a9a3a",apron:"#fff6e8"},
  lines:["Hazel Lowen. I keep the inn, the dock ledger, and the fifth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Briar counts cups, and leave the count growing.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Tender rehearses down there, growing. I tell them it's the seedbeds settling. Mostly I believe that."]});
addNPC({name:"Juniper Solace",role:"Tender · The Tender's Loft",x:138,y:40,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a24",bun:true,headband:"#d8f2a8",tunic:"#f2b84a",skirt:"#c47f24",apron:"#f2f7e8"},
  lines:["Juniper Solace. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder — and I keep everything all four of them left growing. Somebody has to mind what blooms.",
    "The First Bloom Blade is below, in the Deep, and no — I won't sell you a copy. Some things the seedbeds keep. Touch one, grow its neighbors. Earn it properly."]});
addNPC({name:"Fennel Marsh",role:"Provisioner & fisher · Bloomfall",x:136.5,y:42.5,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#86c232",tunic:"#2a9d8f",pants:"#4a4238",satchel:true},
  lines:["Fennel Marsh. Provisions, potions, goldberries from the terrace, and seed charts for the trade — Ysolt in Gulvane pays ◆265 a crate and pretends she isn't excited. I leave that in the ledger growing. She is excited.",
    "Seedfin run gold-green off this dock — speckled like seed, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Petal Lowen",role:"Seed-runner · Bloomfall",x:132,y:41.5,lantern:true,
  waypoints:[[132,41],[130,41],[132,42],[134,41]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#86c232",headband:"#f2b84a",tunic:"#f2d98a",pants:"#2e5a1e"},
  lines:["I'm Petal. I run seed errands for Hazel when the light is right, which is always, because the light here has a schedule and no gardener. Juniper is my aunt. She says the seedbeds are a lock the growing shore picks.",
    "Seed, sprout, seed, bloom, sprout, seed — that's how they stand, every listening. Touch west once, west-middle once, middle twice, east-middle twice, east-near twice, and leave the east bed be, any order, and all six bloom at once. When they do, something below stands up. Don't tell Hazel I said that."]});

/* ---------- Bloomfall & Deep foes and treasure (appended) --- */
var KIND14={
  seedclamp:{hp:210,xp:122,gold:[80,122],name:"Seedclamp"},
  bloomwraith:{hp:190,xp:126,gold:[84,126],name:"Bloom Wraith"},
  bloombrute:{hp:420,xp:168,gold:[116,168],name:"Bloomfall Brute"},
  tender:{hp:1320,xp:1020,gold:[1250,1500],name:"The Tender"}
};
function addKind14(kind,map,x,y,scale){
  var base=(kind==="bloomwraith"||kind==="tender")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND14[kind].hp*(scale||1));
  return e;
}
addKind14("seedclamp","world",125,38,1.25);
addKind14("bloomwraith","world",140,38,1.25);
addKind14("bloombrute","world",141,42,1.4);
addKind14("bloomwraith","rootward",8,10,1.3);
addKind14("bloomwraith","rootward",35,10,1.3);
addKind14("seedclamp","rootward",16,20,1.35);
addKind14("seedclamp","rootward",27,20,1.35);
addKind14("bloombrute","rootward",21,13,1.5);
var bloomfallBoss=addKind14("tender","rootward",21,6,2.4);
addChest("world",141,38,{gold:620},"Bloomfall coffer");
addChest("world",125,44,{item:"elixir",amount:1},"Terrace cache");
addChest("rootward",5,7,{gold:720},"Seed offering coffer");
addChest("rootward",38,7,{gold:720},"Seed offering coffer");
addChest("rootward",18,4,{gear:"firstBloomBlade"},"Seed reliquary");
addChest("rootward",21,3,{orb:"bloom"},"The bloom reliquary");
addPickup("goldberry","world",127,42,2);
addPickup("goldberry","world",139,41,2);
addPickup("potion","rootward",12,20,1);
addPickup("tonic","rootward",31,20,1);
addPickup("goldberry","rootward",21,18,1);

/* ---------- landing, the growing-current gate, doors -------- */
LANDINGS.push({id:"bloomfall",label:"Land at Bloomfall",verb:"LAND",
  x:124.5,y:41.5,dir:"right",shipX:117.5,shipY:42.5,heading:Math.PI,music:.78,
  toast:"Ashore at Bloomfall",sub:"Blossom terraces, seed gardens, and light left growing."});
var _shipLocation14=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,117.5,42.5)<3)
    return"Moored at the Bloomfall landing";
  return _shipLocation14();
};
var BLOOM_GATE={x:132,y:41,r:11,tier:14,name:"Bloomfall",
  why:"The growing current sets her back like a line left growing. South of Remainder the chart is blank until the deep has answered five times — the fifth verse leaves this shore growing, and only for a crew that has heard it."};
SEA_GATES.push(BLOOM_GATE);
var _updateSailing14=updateSailing;
updateSailing=function(dt){
  var gi=SEA_GATES.indexOf(BLOOM_GATE);
  if(bloomfallUnlocked()&&gi>=0)SEA_GATES.splice(gi,1);
  if(!bloomfallUnlocked()&&gi<0)SEA_GATES.push(BLOOM_GATE);
  _updateSailing14(dt);
  if(!bloomfallUnlocked()){
    var dx=ship.x-BLOOM_GATE.x,dy=ship.y-BLOOM_GATE.y;
    var d=Math.sqrt(dx*dx+dy*dy);
    if(d<BLOOM_GATE.r){
      var base=Math.atan2(dy,dx),placed=false;
      for(var oi=0;oi<=36&&!placed;oi++){
        var offs=oi===0?[0]:[oi*.18,-oi*.18];
        for(var oj=0;oj<offs.length;oj++){
          var a=base+offs[oj];
          var bx=clamp(BLOOM_GATE.x+Math.cos(a)*BLOOM_GATE.r,3.5,144.5);
          var by=clamp(BLOOM_GATE.y+Math.sin(a)*BLOOM_GATE.r,14.5,120.5);
          if(dist(bx,by,BLOOM_GATE.x,BLOOM_GATE.y)>=BLOOM_GATE.r-.05&&
             !shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
        }
      }
      if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
    }
  }
};
var _landAt14=landAt;
landAt=function(sp){
  if(sp.id==="bloomfall"&&!bloomfallUnlocked()){
    showDialogue("Bloomfall, the Growing Shore",[
      "The growing current sets the Gullwing back like a line left growing. Somewhere south of Remainder there is a shore the chart politely omits — Maren's growing margin for it is blank, for now.",
      "“Fifth-verse water, captain,” Wren says. “Answer the Still Water in remainder order, and whatever we leave growing becomes a place. Not before.”"]);
    return;
  }
  _landAt14(sp);
  if(sp.id==="bloomfall")setTimeout(function(){
    if(!flag("bloomfallVisited")){
      setFlag("bloomfallVisited");gainXp(52,P.x,P.y);
      toast("BLOOMFALL — FOURTEENTH SHORE","An inn, a tender's loft, provisions, and the Rootward Deep below.",6200);
      scene([
        {who:"Bloomfall, the Growing Shore",text:"Blossom terraces holding the light in gold and green, sun pools holding the sky the right way up for once, goldberries on the terrace wall — and below the south stones, a door the growing shore keeps knocking on, politely, since the fifth verse came back with something left growing."},
        {who:"Ser Briony Hart",text:"South of Remainder, between the margin and the dusk, exactly where the growing said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore — and now the growing shore, captain. The chart is learning to bloom."},
        {who:"Wren Halloway",text:"Fourteen shores. Fourteen. And this one only exists because the deep asked us what we would leave growing, and waited for the answer to become a place. Together, as always. Eat before the dungeon — this shore's rule travels growing."}],
        function(){updateObjective()});
    }
  },750);
};
function enterRootward(){
  if(!bloomfallUnlocked()){
    showDialogue("The Rootward Deep",[
      "The door below the south stones is shut the way a seedbed shuts — gradually, and then completely. This is fifth-verse water, captain: answer the Still Water in remainder order, and the growing shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="rootward";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(880,.9,"sine",.1,1760);
    if(!flag("enteredRootward")){
      setFlag("enteredRootward");gainXp(48,P.x,P.y);
      toast("THE ROOTWARD DEEP","Six seedbeds, gold-green water, and a Tender keeping the first bloom.",6000);
      setTimeout(function(){scene([
        {who:"The Rootward Deep",text:"A hall below the terrace, six great seedbeds standing in still air — seed, sprout, seed, bloom, sprout, seed — and at the far end, a gold-green brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Six seedbeds, captain, and a herald's warning for them: touching one grows it and both its neighbors, seed to sprout to bloom to seed again. All six blooming opens the reliquary. So does the Tender. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the growing shore. Because the uncorrected ones were getting predictable. Together, as always — and mind the water. The water minds back, in gold-green."}])},700);
    }else toast("The Rootward Deep","The seedbeds have rearranged themselves. Politely, but growing.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitRootward(){
  fadeSwap(function(){
    P.map="world";P.x=132.5;P.y=43.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Bloomfall's terraces hold the light once, above water this time.");
    setMusicLevel(.78);updateObjective();
  });
}
/* the six seedbeds: touching one grows it and both its neighbors
   one stage — seed (0) to sprout (1) to bloom (2) to seed again.
   They begin seed, sprout, seed, bloom, sprout, seed; touching
   west once, west-middle once, middle twice, east-middle twice,
   east-near twice, and leaving the east bed be, in any order,
   blooms all six. The lever by the door resets the first bloom.
   State rides q.talk as a base-3 number, so save codes carry it. */
var SEEDBEDS=[
  {id:"west",name:"west",color:"#86c232",freq:392,x:13.5},
  {id:"westmid",name:"west-middle",color:"#f2b84a",freq:494,x:16.5},
  {id:"middle",name:"middle",color:"#d86aa8",freq:587,x:19.5},
  {id:"eastmid",name:"east-middle",color:"#7ad8a8",freq:784,x:22.5},
  {id:"eastnear",name:"east-near",color:"#f7e08a",freq:1046,x:25.5},
  {id:"east",name:"east",color:"#5a9a3a",freq:98,x:28.5}];
var SEED_START_STAGES=[0,1,0,2,1,0];
function seedEncode(stages){
  var v=0;for(var i=5;i>=0;i--)v=v*3+stages[i];return v;
}
var SEED_START=seedEncode(SEED_START_STAGES);
function seedbedStages(){
  var s=P.q.talk["#seedbeds"];
  if(s==null||s<0||s>728)s=SEED_START;
  s=Math.round(s);
  var out=[];for(var i=0;i<6;i++){out.push(s%3);s=Math.floor(s/3)}
  return out;
}
function setSeedbedStages(stages){setNum("#seedbeds",seedEncode(stages))}
var SEED_STAGE_NAMES=["seed","sprout","blooming"];
function seedbedLine(stages){
  return SEEDBEDS.map(function(h,i){
    return h.name+" "+SEED_STAGE_NAMES[stages[i]];
  }).join(" · ");
}
function seedbedsBlooming(stages){
  return stages.every(function(s){return s===2});
}
function touchSeedbed(i){
  if(flag("seedbedsDone")){
    showDialogue("The six seedbeds",["All six bloom, and the growing shore braids through them companionably now. The first bloom, for once, is settled — growing, on purpose."]);
    return;
  }
  var stages=seedbedStages();
  [i-1,i,i+1].forEach(function(j){
    if(j>=0&&j<6)stages[j]=(stages[j]+1)%3;
  });
  setSeedbedStages(stages);
  tone(SEEDBEDS[i].freq,1.3,"sine",.12);noiseSfx(.35,.05,1500);
  spawnBurst(SEEDBEDS[i].x,20.5,SEEDBEDS[i].color,26,2.2,.95,.09,-1.2);
  if(!seedbedsBlooming(stages)){
    var lit=stages.filter(function(s){return s===2}).length;
    toast("The "+SEEDBEDS[i].name+" seedbed grows",
      seedbedLine(stages)+". "+lit+" / 6 blooming. Touching a bed grows its neighbors too.",
      4800);
    updateObjective();
    return;
  }
  setFlag("seedbedsDone");gainXp(140,P.x,P.y);SFX.level();
  [392,494,587,784,1046,98].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Rootward Deep",text:"West. West-middle. Middle. East-middle. East-near. East. The six seedbeds bloom all at once, the still air braids through them in one whole first bloom — and the gold-green brightness at the far end of the hall stands up with it, tender-straight."},
    {who:"The Tender",text:"WHO GROWS. WHO LEAVES THE CREW OF THE GULLWING UNTENDED. WHO COMES INTO THE INSIDE OF THE FIRST BLOOM—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in six seedbeds! Captain — together, like always! The seed reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE TENDER","Stand true, captain. Mind the green.",6400)});
}
/* the growing door between the uncorrected shore and the growing
   shore: the current carries the Gullwing with the crew, so no
   one is ever stranded on either side of the bloom */
function portalToBloomfall(){
  if(!bloomfallUnlocked()){
    showDialogue("The Growing Shore",[
      "The gold-green light in the seed stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a fifth verse.",
      "Answer the Still Water in remainder order, captain, and sail the growing current south of Remainder. Then the bloom will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=124.5;P.y=41.5;P.dir="right";clickTarget=null;
    ship.x=117.5;ship.y=42.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(880,1.1,"sine",.12,1760);
    if(!flag("bloomfallVisited"))setFlag("bloomfallVisited");
    toast("Bloomfall, the Growing Shore","The terraces were listening for you, specifically. In the bloom, now.");
    setMusicLevel(.78);updateObjective();
  });
}
function portalToRemainder14(){
  if(!flag("remainderVisited")&&!flag("stillVerse4Met")){
    showDialogue("The Uncorrected Shore",[
      "The leaf-green light in the seed stones leans toward a shore the chart shows now: Remainder, thirteenth shore, north past the uncorrected current.",
      "Sail there first, captain — answer the fourth verse, then the uncorrected current east of Errata. After that, remainder and bloom will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=132.5;P.y=17.5;P.dir="down";clickTarget=null;
    ship.x=126.5;ship.y=18.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(784,1.1,"sine",.12,1568);
    toast("Remainder, the Uncorrected Shore","Remainder and bloom keep a door between them, captain.");
    setMusicLevel(.76);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:132.5,y:44.5,r:2.4,label:"Enter the Rootward Deep",verb:"ENTER",fn:enterRootward},
  {map:"rootward",x:22.5,y:30.4,r:2.4,label:"Climb back to Bloomfall",verb:"LEAVE",fn:exitRootward},
  {map:"rootward",x:22.5,y:24.5,r:2,label:"Read the seed tablet",verb:"READ",fn:function(){
    showDialogue("Seed Tablet",["'WE KEPT THE BLOOM IN SEEDBEDS SO THE SHORE WOULD REMEMBER WHAT THE FIFTH VERSE LEFT GROWING. TOUCHING A BED GROWS IT AND BOTH ITS NEIGHBORS. ALL SIX BLOOMING OPENS THE DEEP. TAKE ONLY WHAT THE GROWING SHORE GIVES BACK.'",
      "Underneath, in a seed-runner's careful hand: '— once, once, twice, twice, twice, and leave the east bed be, any order. it hums at the edges, growing. — P.L.'"]);}},
  {map:"rootward",x:19.5,y:27.5,r:2.2,label:"Reset the six seedbeds' first bloom",verb:"RESET",fn:function(){
    if(flag("seedbedsDone")){
      showDialogue("The six seedbeds",["All six bloom. The lever, wisely, declines to restart a settled first bloom."]);
      return;
    }
    setNum("#seedbeds",SEED_START);
    SFX.blip();tone(392,.8,"sine",.1,784);
    toast("The seedbeds reset","Seed, sprout, seed, bloom, sprout, seed — the first bloom, from the top.",4600);
    updateObjective();
  }},
  {map:"world",x:140.5,y:41.5,r:2.3,label:"Step through to the Uncorrected Shore",verb:"STEP IN",fn:portalToRemainder14},
  {map:"world",x:130.5,y:20.5,r:2.3,label:"Step through to the Growing Shore",verb:"STEP IN",fn:portalToBloomfall},
  {map:"world",x:123.5,y:41.5,r:2.3,label:"Fish from the Bloomfall dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:120,y:41.5,zone:"bloomfall",label:"Fish from the Bloomfall dock"})}},
  {map:"world",x:129.5,y:43.5,r:2.3,label:"Cook at the Bloomfall terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Bloomfall terrace fire")}},
  {map:"world",x:128.5,y:40.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Bloomfall",
      L.cargo?L.cargo.lines().concat(["Seed Charts — buy ◆135 from Fennel Marsh, sell ◆265 to Ysolt in Gulvane, ◆255 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Seed Charts — buy ◆135 from Fennel Marsh, sell ◆265 to Ysolt in Gulvane, ◆255 to Corin at Vaelmere."]);}});
SEEDBEDS.forEach(function(h,i){
  staticInteract.push({map:"rootward",x:h.x,y:21.5,r:2.3,
    label:"Touch the "+h.name+" seedbed",verb:"TOUCH",
    fn:function(){touchSeedbed(i)}});
});
clearPoint14(128.5,40.5);clearPoint14(129.5,43.5);clearPoint14(140.5,41.5);
clearPoint14(130.5,20.5);clearPoint14(123.5,41.5);
L.bloomfallUnlocked=bloomfallUnlocked;
L.bloomGate=BLOOM_GATE;
L.seedbeds=SEEDBEDS;
L.seedbedStages=seedbedStages;
L.seedbedLine=seedbedLine;
L.touchSeedbed=touchSeedbed;
L.enterRootward=enterRootward;
L.portalToBloomfall=portalToBloomfall;
L.kind14=KIND14;
})();
