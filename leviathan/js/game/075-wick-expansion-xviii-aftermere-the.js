/* Leviathan game script 075 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XVIII — Aftermere, the
   Kept-After-Next Shore, the eighteenth shore, in the east
   sea beyond Vharune and south of the Cindermere Coast:
   whatever the ninth verse asked the crew to keep after
   next, kept into silver-reed lagoons, wakefoam paths and
   ink-dark pools that hold stars at noon; the Afterward
   Deep and its ten after-echoes; crew shore leave, chapter
   nine; crew personal quests, eighth chapters, resolving
   here; a seventh rematch season against the whole rival
   roster; and the tenth verse of the Still Water. Canon
   held: what is kept after next is not a conquest either,
   and Leviathan is still the name sailors give the deep,
   rumored, not proven — answered, never killed. All new
   state rides in P.q.talk / P.q.scenes / items / gear /
   orbs, so LEV2 save codes carry it and old codes load
   unchanged. Chest and pickup indices are appended, never
   moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff18(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle18(){return L.ngCycle?L.ngCycle():0}
/* Aftermere is charted only once the deep has answered nine
   times: whatever the crew said they would keep after next
   has had a tide to become a place — in water east of
   Vharune that they have sailed past for years */
function aftermereUnlocked(){
  return flag("aftermereVisited")||flag("stillVerse9Met");
}

/* ---------- new goods: afterfin & silverplum, an afterward
   supper, tenth-keeping gear, keepsakes, cargo, After Orb - */
function mealUse18(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The kept-after-next shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.afterfin={name:"Afterfin",icon:"fish",color:"#c8d8f2",
  desc:"A silver fish from Aftermere's dock, always arriving a breath after you expect it, trailing wakefoam. Bake it into a supper with silverplum, or sell it to Jory Holt."};
ITEMS.silverplum={name:"Silverplum",icon:"herb",color:"#a8b8e8",
  desc:"Aftermere lagoon fruit, silver as a held note, ripening a day late where the ninth verse asked what comes after next. A cooking ingredient — it is ready after it is ready, and proud of it."};
ITEMS.afterwardSupper={name:"Afterward Supper",icon:"meal",color:"#ffb88a",
  desc:"Restores 205 HP and 80 MP. ATK +17, DEF +15 for 5 minutes. Odile Fen writes the recipe afterward, in ink, and serves it today exactly as remembered.",
  use:mealUse18(205,80,17,15,5,"Afterward Supper")};
ITEMS.cargoAftermere={name:"Wakefoam Seeds",color:"#d8e4f8",icon:"shell",
  desc:"Cargo. Aftermere seed packets for lagoons nobody has dug yet, labeled in a careful hand with last year's weather. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.tenthKeepingBlade={slot:"weapon",name:"Tenth Keeping Blade",icon:"sword",color:"#ffb88a",atk:68,sockets:3,
  desc:"The Afterward Deep's own blade, kept for whoever rings the ten after-echoes in order. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next — and everything still kept after next around them. ATK +68 · 3 Orb sockets."};
GEAR.aftermereCoat={slot:"armor",name:"Aftermere Coat",icon:"armor",color:"#5a6ab8",def:38,sockets:2,
  desc:"Aftermere reed-cloth over riveted linen, sewn for weather that has already happened and stronger for the remembering. DEF +38 · 2 Orb sockets."};
GEAR.aftermereCharm={slot:"charm",name:"Aftermere Charm",icon:"charm",color:"#d8e4f8",maxHp:34,maxMp:32,atk:2,def:2,
  desc:"A thumb-sized shell in silver glass and apricot: 'here be listening — kept after next, on purpose.' Max HP +34, Max MP +32, ATK +2, DEF +2."};
GEAR.ninthAfternoon={slot:"charm",name:"The Ninth Afternoon",icon:"charm",color:"#ffe0c8",maxHp:30,maxMp:30,atk:3,def:3,
  desc:"Six berths, nine chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +30, Max MP +30, ATK +3, DEF +3."};
GEAR.seventhSeasonPennant={slot:"charm",name:"The Seventh Season Pennant",icon:"charm",color:"#c8d8f2",maxHp:34,maxMp:30,atk:5,def:3,
  desc:"Won against every rival on the board a seventh time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +34, Max MP +30, ATK +5, DEF +3."};
GEAR.eighthChapter={slot:"charm",name:"The Eighth Chapter",icon:"charm",color:"#ffc8a8",maxHp:30,maxMp:30,atk:3,def:3,
  desc:"Six berths, eight chapters of personal matters, every choice landed kindly. Together, as always. Max HP +30, Max MP +30, ATK +3, DEF +3."};
GEAR.wrenAfter={slot:"charm",name:"Wren's After",icon:"charm",color:"#3aa8d8",maxHp:24,maxMp:22,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, and an after — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +24, Max MP +22, ATK +2, DEF +2."};
GEAR.marenAfterAtlas={slot:"charm",name:"Maren's After Atlas",icon:"charm",color:"#c8d8f2",maxHp:22,maxMp:28,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, and one kept-after-next shore in the east sea — charted from inside, with crew. Max HP +22, Max MP +28, ATK +2, DEF +2."};
GEAR.tovaAfterSpring={slot:"charm",name:"Tova's After Spring",icon:"charm",color:"#b8f2ff",maxHp:28,maxMp:20,atk:2,def:3,
  desc:"Warmth kept after next from a kept-after-next shore, for Frostmere and for the crew. Max HP +28, Max MP +20, ATK +2, DEF +3."};
GEAR.brionyAfterStandard={slot:"charm",name:"Briony's After Standard",icon:"charm",color:"#f2c85a",maxHp:26,maxMp:22,atk:3,def:2,
  desc:"Announced on a kept-after-next shore, in ten after-echoes and one whole chord: herself, at last, among her crew. Max HP +26, Max MP +22, ATK +3, DEF +2."};
GEAR.odessaAfterBerth={slot:"charm",name:"Odessa's After Berth",icon:"charm",color:"#c83a4a",maxHp:24,maxMp:24,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, and an after kept for two ships — one weather, kept after next. Max HP +24, Max MP +24, ATK +3, DEF +2."};
GEAR.tenthVerse={slot:"charm",name:"The Tenth Verse",icon:"charm",color:"#c8d8f2",maxHp:60,maxMp:56,atk:8,def:8,
  desc:"Not a trophy. A verse — four notes answered in kept-after-next order, and the rest left kept after next, on purpose. It hums in four notes when the water goes still, and keeps the next keeping to itself. Max HP +60, Max MP +56, ATK +8, DEF +8."};
ORBS.after={name:"After Orb",color:"#c8d8f2",spell:"The Tenth Keeping",mp:20,
  desc:"Slot it to cast The Tenth Keeping (20 MP): everything kept after next shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["afterfin","silverplum","afterwardSupper","cargoAftermere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.after==null)P.orbsOwned.after=0;
SHOPS.ninthVerseInn={title:"THE NINTH VERSE",
  greet:"Odile Fen sets out six cups, counts them, and leaves the count kept after next in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the after-echoes can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:68,name:"Rest until morning",icon:"moon",color:"#c8d8f2",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:36,name:"Silverplum broth",icon:"meal",color:"#ffb88a",desc:"Restore 65 HP. Something in it is definitely afterfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"silverplum",price:40},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.afterwrightsBothy={title:"THE AFTERWRIGHT'S BOTHY",
  greet:"Alder Quire holds a coat up to the light and the light arrives late through it. “Reed-cloth, captain. Kept after next, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next — and I keep what Wyn leaves after.”",
  entries:[{kind:"gear",id:"aftermereCoat",price:2400},{kind:"gear",id:"aftermereCharm",price:1550},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.jory={title:"JORY HOLT — PROVISIONS",
  greet:"Jory Holt weighs silverplums against a brass chart-weight, finds the plums heavier, and leaves the ledger kept after next. “Provisions, potions, wakefoam seeds for the trade, and lagoon gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"silverplum",price:38},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoAftermere",price:175},
           {kind:"sell",id:"afterfin",price:118},{kind:"sell",id:"nextfin",price:112},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoAftermere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoAftermere",price:345});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoAftermere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoAftermere",price:335});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="afterwardSupper"}))
  L.recipes.push({meal:"afterwardSupper",needs:{afterfin:1,silverplum:1}});

/* ---------- geography: Aftermere, the Kept-After-Next Shore,
   in the east sea beyond Vharune, south of the Cindermere
   Coast and northwest of Frostmere, where the ninth verse's
   question had a tide to be kept after next into a place.
   Silver-reed lagoons, wakefoam paths, ink-dark pools,
   apricot roofs. The ellipse is kept clear of Vharune's east
   shore, of Cindermere's south water, and of Frostmere's
   northwest landing. -------------------------------------- */
var AFTER={x:108,y:79,rx:9,ry:4.6};
(function carveAftermere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-AFTER.x)/AFTER.rx,ey=(y+.5-AFTER.y)/AFTER.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* silver-reed lagoons north, wakefoam rows southeast and southwest */
  stamp(worldTiles,101,75,15,4,T.IGRASS);
  stamp(worldTiles,110,80,8,4,T.ISAND);
  stamp(worldTiles,100,80,6,4,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-115)/1.5,py=(y+.5-77.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-103)/1.3,qy=(y+.5-82.2)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[82][103]=T.ISAND; /* pool edge */
  stamp(worldTiles,115,78,4,3,T.DOCK);
  stampPath(worldTiles,117,79,108,79,1.1,T.DIRT);
  stampPath(worldTiles,108,79,105,78,1,T.DIRT);
  stampPath(worldTiles,108,79,114,78,1,T.DIRT);
  stampPath(worldTiles,108,79,113,80,1,T.DIRT);
  stampPath(worldTiles,108,79,108,82,1,T.DIRT);
  stampPath(worldTiles,108,79,100,79,1,T.DIRT);
  stampPath(worldTiles,108,79,103,82,1,T.DIRT);
  BUILDINGS.push(
    {x:102,y:75,w:6,h:3,wall:"#f4f6fc",roof:"#e88a5a",roofD:"#c46a3f",
     sign:"THE NINTH VERSE",signBg:"#4a3a6e",awning:"#d8e4f8",chimney:true,door:"#4a3a6e"},
    {x:111,y:75,w:6,h:3,wall:"#eef0fa",roof:"#5a6ab8",roofD:"#44539a",
     sign:"THE AFTERWRIGHT'S BOTHY",signBg:"#2e3866",awning:"#ffb88a",door:"#2e3866",tower:true},
    {x:111,y:81,w:6,h:3,wall:"#fdf0dc",roof:"#7a5aa8",roofD:"#5e4488",
     sign:"JORY'S PROVISIONS",signBg:"#3e2e5e",awning:"#c8d8f2",door:"#3e2e5e"});
  for(y=74;y<86;y++)for(x=100;x<121;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[100,79],[105,78],[114,78],[112,80],[108,79],[108,82],[116,79],
    [105,81],[104,78],[99,79],[106,78],[104,79],[112,78],[117,81],[109,81],
    [116,80],[101,77],[101,81],[103,82],[107,78],[115,79],[102,82],
    [107,80],[115,82],[116,78],[101,80],[100,81],[102,82],[109,81],[116,78]];
  for(y=75;y<84;y++)for(x=100;x<118;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,aftermere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=74;y<86;y++)for(x=100;x<121;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:107,y:78},{x:115,y:79},{x:108,y:81});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:101,y:80,barrel:true},{x:116,y:82,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:116,y:76,s:1.1,aftermere:true},{x:100,y:77,s:1,aftermere:true},
             {x:117,y:80,s:1.05,aftermere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:100,y:81,lean:.16},{x:116,y:78,lean:-.13});
  worldSolid[81][100]=true;worldSolid[78][116]=true;
  SIGNS.push({x:104,y:78,name:"Aftermere Board",lines:[
    "AFTERMERE — THE KEPT-AFTER-NEXT SHORE, EIGHTEENTH SHORE",
    "Inn and afterwright's bothy north, provisions southeast, and the Afterward Deep below the south stones. Mind the after-echoes: ring them in the order the shore remembers — three, seven, one, nine, five, ten, two, eight, four, six. All ten in order opens the Deep.",
    "— O. Fen, innkeeper. Visitors the deep has answered nine times get the good prices. Visitors it hasn't get directions home, kept after next."]});
  worldSolid[78][104]=true;
  SIGNS.push({x:106,y:82,name:"After Stone",lines:[
    "THE AFTERWARD DEEP",
    "Ten after-echoes keep the reliquary. Ring them in the order the shore remembers — three, seven, one, nine, five, ten, two, eight, four, six — and a wrong note lets the whole chord go, kindly. Take only what the kept-after-next shore gives back. The Unaftered below keeps what nobody kept after next, and the grudge."]});
  worldSolid[82][106]=true;
  worldSolid[82][108]=true;
  function reachable(tx,ty){
    var seen={},q=[[116,79]];seen["116,79"]=1;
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
  [[105,78],[114,78],[112,80],[108,79],[108,82],[100,79],[105,81],[117,81]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(116,tg[0]);cx<=Math.max(116,tg[0]);cx++)
        if(worldTiles[79][cx]!==T.SEA&&worldTiles[79][cx]!==T.SHALLOW)worldSolid[79][cx]=false;
      for(var cy=Math.min(79,tg[1]);cy<=Math.max(79,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].aftermere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[82][108]=true;
  worldSolid[78][104]=true;
  worldSolid[82][106]=true;
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in silver ink: in the east sea beyond Vharune, south of the Cindermere Coast, the after current opens for crews the deep has answered nine times. Aftermere keeps its afterward there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint18(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Afterward Deep, below the after stones --- */
var afterwardMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.afterward=afterwardMap;
MAP_TORCHES.afterward=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Aftermere folk ---------- */
addNPC({name:"Odile Fen",role:"Innkeeper · The Ninth Verse",x:105,y:78,
  look:{skin:"#e8c49a",hair:"#3a3a6e",bun:true,tunic:"#ffb88a",skirt:"#5a6ab8",apron:"#f4f6fc"},
  lines:["Odile Fen. I keep the inn, the dock ledger, and the ninth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Alba counts cups, and leave the count kept after next.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unaftered rehearses down there, unaftered. I tell them it's the after-echoes settling. Mostly I believe that."]});
addNPC({name:"Alder Quire",role:"Afterwright · The Afterwright's Bothy",x:114,y:78,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a24",bun:true,headband:"#d8e4f8",tunic:"#5a6ab8",skirt:"#44539a",apron:"#f7ecd8"},
  lines:["Alder Quire. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next — and I keep what Wyn leaves after. Somebody has to mind what stays after.",
    "The Tenth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the after-echoes keep. Ring them in order. Earn it properly."]});
addNPC({name:"Jory Holt",role:"Provisioner & fisher · Aftermere",x:112,y:80,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#c8d8f2",tunic:"#7a5aa8",pants:"#4a4238",satchel:true},
  lines:["Jory Holt. Provisions, potions, silverplums from the lagoon, and wakefoam seeds for the trade — Ysolt in Gulvane pays ◆345 a crate and pretends she isn't excited. I leave that in the ledger kept after next. She is excited.",
    "Afterfin run silver off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Tansy Fen",role:"Echo-runner · Aftermere",x:108,y:79,lantern:true,
  waypoints:[[108,79],[106,79],[108,80],[110,79]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#ffb88a",headband:"#d8e4f8",tunic:"#d8e4f8",pants:"#3e2e5e"},
  lines:["I'm Tansy. I run echo errands for Odile when the light is right, which is always, because the light here has a schedule and no gardener. Alder is my uncle. He says the after-echoes are a lock the kept-after-next shore picks.",
    "Three, seven, one, nine, five, ten, two, eight, four, six — that's the order the shore remembers, every listening. Ring them so, and the reliquary opens. When it does, something below stands up. Don't tell Odile I said that."]});

/* ---------- Aftermere & Deep foes and treasure (appended) - */
var KIND18={
  afterclamp:{hp:270,xp:154,gold:[104,154],name:"Afterclamp"},
  afterwraith:{hp:250,xp:158,gold:[108,158],name:"After Wraith"},
  afterbrute:{hp:540,xp:206,gold:[148,206],name:"Aftermere Brute"},
  unaftered:{hp:1750,xp:1350,gold:[1650,1950],name:"The Unaftered"}
};
function addKind18(kind,map,x,y,scale){
  var base=(kind==="afterwraith"||kind==="unaftered")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND18[kind].hp*(scale||1));
  return e;
}
addKind18("afterclamp","world",101,76,1.25);
addKind18("afterwraith","world",116,76,1.25);
addKind18("afterbrute","world",117,83,1.4);
addKind18("afterwraith","afterward",8,10,1.3);
addKind18("afterwraith","afterward",35,10,1.3);
addKind18("afterclamp","afterward",16,20,1.35);
addKind18("afterclamp","afterward",27,20,1.35);
addKind18("afterbrute","afterward",21,13,1.5);
var aftermereBoss=addKind18("unaftered","afterward",21,6,2.4);
addChest("world",117,76,{gold:800},"Aftermere coffer");
addChest("world",101,82,{item:"elixir",amount:1},"Lagoon cache");
addChest("afterward",5,7,{gold:900},"After offering coffer");
addChest("afterward",38,7,{gold:900},"After offering coffer");
addChest("afterward",18,4,{gear:"tenthKeepingBlade"},"After reliquary");
addChest("afterward",21,3,{orb:"after"},"The after reliquary");
addPickup("silverplum","world",103,80,2);
addPickup("silverplum","world",115,79,2);
addPickup("potion","afterward",12,20,1);
addPickup("tonic","afterward",31,20,1);
addPickup("silverplum","afterward",21,18,1);
clearPoint18(117,76);clearPoint18(101,82);

/* ---------- landing, the after-current gate, doors -------- */
LANDINGS.push({id:"aftermere",label:"Land at Aftermere",verb:"LAND",
  x:116.5,y:79.5,dir:"left",shipX:121.5,shipY:80.5,heading:0,music:.8,
  toast:"Ashore at Aftermere",sub:"Silver-reed lagoons, wakefoam paths, and light kept after next."});
var _shipLocation18=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,121.5,80.5)<3)
    return"Moored at the Aftermere landing";
  return _shipLocation18();
};
/* the after current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Vharune, Cindermere and
   Frostmere roads open around it, so no earlier voyage is
   fenced */
var AFTER_GATE={x:108,y:79,rx:10.2,ry:5.9,tier:18,name:"Aftermere",
  why:"The after current sets her back like a shell being kept after next. In the east sea the chart is blank until the deep has answered nine times — the ninth verse leaves this shore kept after next, and only for a crew that has heard it."};
var _updateSailing18=updateSailing;
updateSailing=function(dt){
  _updateSailing18(dt);
  if(aftermereUnlocked()||(window.__shoreUp&&!__shoreUp("aftermere"))||P.mode!=="sail")return;
  var dx=(ship.x-AFTER_GATE.x)/AFTER_GATE.rx;
  var dy=(ship.y-AFTER_GATE.y)/AFTER_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-AFTER_GATE.y,ship.x-AFTER_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(AFTER_GATE.x+Math.cos(a)*AFTER_GATE.rx,3.5,144.5);
      var by=clamp(AFTER_GATE.y+Math.sin(a)*AFTER_GATE.ry,55.5,120.5);
      var ex=(bx-AFTER_GATE.x)/AFTER_GATE.rx,ey=(by-AFTER_GATE.y)/AFTER_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt18=landAt;
landAt=function(sp){
  if(sp.id==="aftermere"&&!aftermereUnlocked()){
    showDialogue("Aftermere, the Kept-After-Next Shore",[
      "The after current sets the Gullwing back like a shell being kept after next. Somewhere in the east sea there is a shore the chart politely omits — Maren's kept-after-next margin for it is blank, for now.",
      "“Ninth-verse water, captain,” Wren says. “Answer the Still Water in kept-next order, and whatever we keep after next becomes a place. Not before.”"]);
    return;
  }
  _landAt18(sp);
  if(sp.id==="aftermere")setTimeout(function(){
    if(!flag("aftermereVisited")){
      setFlag("aftermereVisited");gainXp(68,P.x,P.y);
      toast("AFTERMERE — EIGHTEENTH SHORE","An inn, an afterwright's bothy, provisions, and the Afterward Deep below.",6200);
      scene([
        {who:"Aftermere, the Kept-After-Next Shore",text:"Silver-reed lagoons holding the light in silver and apricot, ink-dark pools holding stars at noon, silverplums on the lagoon wall — and below the south stones, a door the kept-after-next shore keeps knocking on, politely, since the ninth verse came back with a question about after."},
        {who:"Ser Briony Hart",text:"In the east sea, beyond Vharune, south of the Cindermere Coast, exactly where the keeping-after-next said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore — and now the kept-after-next shore, captain, in sight of Frostmere. The chart is learning to keep its afterwards."},
        {who:"Wren Halloway",text:"Eighteen shores. Eighteen. And this one only exists because the deep asked us what we would keep after next, and waited for the answer to become a place — in water we've sailed past for years. Together, as always. Eat before the dungeon — this shore's rule travels kept after next."}],
        function(){updateObjective()});
    }
  },750);
};
function enterAfterward(){
  if(!aftermereUnlocked()){
    showDialogue("The Afterward Deep",[
      "The door below the south stones is shut the way a shell shuts — gradually, and then completely. This is ninth-verse water, captain: answer the Still Water in kept-next order, and the kept-after-next shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="afterward";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredAfterward")){
      setFlag("enteredAfterward");gainXp(64,P.x,P.y);
      toast("THE AFTERWARD DEEP","Ten after-echoes, silver water, and an Unaftered keeping what nobody kept after next.",6000);
      setTimeout(function(){scene([
        {who:"The Afterward Deep",text:"A hall below the lagoon, ten after-echoes standing in still air — silver shells in a row, each holding a note the shore remembers — and at the far end, a silver brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Ten after-echoes, captain, and a herald's warning for them: ring them in the order the shore remembers — three, seven, one, nine, five, ten, two, eight, four, six — and the reliquary opens. So does the Unaftered. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the kept-after-next shore. Because the kept-next ones were getting predictable. Together, as always — and mind the water. The water minds back, in silver."}])},700);
    }else toast("The Afterward Deep","The after-echoes have rearranged themselves. Politely, but kept after next.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitAfterward(){
  fadeSwap(function(){
    P.map="world";P.x=108.5;P.y=81.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Aftermere's lagoons hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the ten after-echoes: ring them in the order the shore
   remembers — 3, 7, 1, 9, 5, 10, 2, 8, 4, 6. A wrong note
   lets the whole chord go, kindly, and the count starts
   over; there is no other penalty and no way to be stuck.
   Progress rides q.talk as a small count. */
var ECHO_ORDER=[3,7,1,9,5,10,2,8,4,6];
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046];
var AFTER_ECHOES=[];
for(var ei=0;ei<10;ei++)AFTER_ECHOES.push({x:13.2+ei*1.82});
function echoProgress(){
  var n=Math.round(num("#echoAfter"));
  return (n>=0&&n<=10)?n:0;
}
function echoLine(){
  var p=echoProgress();
  return p+" / 10 after-echoes rung in order"+
    (p>0&&p<10?" — next the shore remembers "+ECHO_ORDER[p]:"");
}
function touchEcho(i){
  if(flag("echoesAfterDone")){
    showDialogue("The ten after-echoes",["All ten stand rung in the order the shore remembers, and the kept-after-next shore braids through them companionably now. The tenth keeping, for once, is settled — kept after next, on purpose."]);
    return;
  }
  var p=echoProgress(),want=ECHO_ORDER[p]-1;
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[i]*2,.9,"sine",.05,null,.1);
  noiseSfx(.3,.04,1600);
  if(i!==want){
    setNum("#echoAfter",0);
    spawnBurst(AFTER_ECHOES[i].x,20.5,"#8a9ac8",22,2,.9,.09,-1.2);
    toast("The chord lets go, kindly",
      "That was echo "+(i+1)+"; the shore remembers three first. Three, seven, one, nine, five, ten, two, eight, four, six — from the top, captain.",
      5600);
    updateObjective();
    return;
  }
  p++;setNum("#echoAfter",p);
  spawnBurst(AFTER_ECHOES[i].x,20.5,"#ffb88a",26,2.2,.9,.09,-1.2);
  if(p<10){
    toast("Echo "+(i+1)+" answers, in order",
      echoLine()+". The order the shore remembers: three, seven, one, nine, five, ten, two, eight, four, six.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesAfterDone");gainXp(180,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Afterward Deep",text:"Three. Seven. One. Nine. Five. Ten. Two. Eight. Four. Six. The after-echoes stand rung in the order the shore remembers, the still air braids through them in one whole tenth keeping — and the silver brightness at the far end of the hall stands up with it, unaftered-straight."},
    {who:"The Unaftered",text:"WHO KEEPS AFTER NEXT. WHO LEAVES THE CREW OF THE GULLWING UNAFTERED. WHO COMES INTO THE INSIDE OF THE TENTH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in ten after-echoes! Captain — together, like always! The after reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNAFTERED","Stand in order, captain. Mind the keeping-after-next.",6400)});
}
/* the after door between the kept-next shore and the
   kept-after-next shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the shell */
function portalToAftermere(){
  if(!aftermereUnlocked()){
    showDialogue("The Kept-After-Next Shore",[
      "The silver light in the after stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a ninth verse.",
      "Answer the Still Water in kept-next order, captain, and sail the after current in the east sea. Then the shell will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=116.5;P.y=79.5;P.dir="left";clickTarget=null;
    ship.x=121.5;ship.y=80.5;ship.heading=0;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("aftermereVisited"))setFlag("aftermereVisited");
    toast("Aftermere, the Kept-After-Next Shore","The lagoons were listening for you, specifically. In the keeping-after-next, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToNextmere18(){
  if(!flag("nextmereVisited")&&!flag("stillVerse8Met")){
    showDialogue("The Kept-Next Shore",[
      "The mint light in the after stones leans toward a shore the chart shows now: Nextmere, seventeenth shore, in the middle sea south of Tendermere.",
      "Sail there first, captain — answer the eighth verse, then the next current in the middle sea. After that, bell and shell will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=70.5;P.y=83.5;P.dir="left";clickTarget=null;
    ship.x=75.5;ship.y=84.5;ship.heading=0;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Nextmere, the Kept-Next Shore","Bell and shell keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:108.5,y:82.5,r:2.4,label:"Enter the Afterward Deep",verb:"ENTER",fn:enterAfterward},
  {map:"afterward",x:22.5,y:30.4,r:2.4,label:"Climb back to Aftermere",verb:"LEAVE",fn:exitAfterward},
  {map:"afterward",x:22.5,y:24.5,r:2,label:"Read the after tablet",verb:"READ",fn:function(){
    showDialogue("After Tablet",["'WE KEPT THE KEEPING-AFTER-NEXT IN AFTER-ECHOES SO THE SHORE WOULD REMEMBER WHAT THE NINTH VERSE ASKED. RING THEM IN THE ORDER THE SHORE REMEMBERS — THREE, SEVEN, ONE, NINE, FIVE, TEN, TWO, EIGHT, FOUR, SIX. TAKE ONLY WHAT THE KEPT-AFTER-NEXT SHORE GIVES BACK.'",
      "Underneath, in an echo-runner's careful hand: '— a wrong note only lets the chord go. it hums at the edges, kept after next. — T.F.'"]);}},
  {map:"afterward",x:19.5,y:27.5,r:2.2,label:"Let the ten after-echoes go quiet",verb:"RESET",fn:function(){
    if(flag("echoesAfterDone")){
      showDialogue("The ten after-echoes",["All ten stand rung in order. The lever, wisely, declines to restart a settled tenth keeping."]);
      return;
    }
    setNum("#echoAfter",0);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The after-echoes go quiet","Three, seven, one, nine, five, ten, two, eight, four, six — the tenth keeping, from the top.",4600);
    updateObjective();
  }},
  {map:"world",x:100.5,y:79.5,r:2.3,label:"Step through to the Kept-Next Shore",verb:"STEP IN",fn:portalToNextmere18},
  {map:"world",x:53.5,y:82.5,r:2.3,label:"Step through to the Kept-After-Next Shore",verb:"STEP IN",fn:portalToAftermere},
  {map:"world",x:117.5,y:79.5,r:2.3,label:"Fish from the Aftermere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:120,y:79.5,zone:"aftermere",label:"Fish from the Aftermere dock"})}},
  {map:"world",x:105.5,y:81.5,r:2.3,label:"Cook at the Aftermere lagoon fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Aftermere lagoon fire")}},
  {map:"world",x:104.5,y:78.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Aftermere",
      L.cargo?L.cargo.lines().concat(["Wakefoam Seeds — buy ◆175 from Jory Holt, sell ◆345 to Ysolt in Gulvane, ◆335 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Wakefoam Seeds — buy ◆175 from Jory Holt, sell ◆345 to Ysolt in Gulvane, ◆335 to Corin at Vaelmere."]);}});
AFTER_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"afterward",x:b.x,y:20.5,r:1.9,
    label:"Ring after-echo "+(i+1)+" of ten",verb:"RING",
    fn:function(){touchEcho(i)}});
});
clearPoint18(104.5,78.5);clearPoint18(105.5,81.5);clearPoint18(100.5,79.5);
clearPoint18(53.5,82.5);clearPoint18(117.5,79.5);
L.aftermereUnlocked=aftermereUnlocked;
L.afterGate=AFTER_GATE;
L.afterEchoes=AFTER_ECHOES;
L.echoOrder=ECHO_ORDER;
L.echoProgress=echoProgress;
L.echoLine=echoLine;
L.touchEcho=touchEcho;
L.enterAfterward=enterAfterward;
L.portalToAftermere=portalToAftermere;
L.kind18=KIND18;
})();
