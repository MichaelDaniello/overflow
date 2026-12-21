/* Leviathan game script 130 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XXIX — Stepmere, the
   Shore of What Was Left on the Step, the twenty-ninth shore, in
   the east water off the mainland's green shoulder, between
   Errata and Bloomfall, above Tablemere: whatever the
   twentieth verse left on the step for whoever comes
   up it after, kept into worn step terraces, mossfoam paths
   and mossgreen pools that hold dawn at noon; the Stepward
   Deep and its twenty-one step-stones, turned by tread-rule —
   a tread here is felt three steps down and five steps up,
   and the nearest steps keep their counsel; crew shore leave,
   chapter twenty; crew personal quests, nineteenth chapters,
   resolving here; an eighteenth rematch season against the
   whole rival roster; and the twenty-first verse of the Still
   Water, answered in step order — tide first, the lowest step
   taken before the light above it, and the rest left on the
   step. Canon held: a step left ready is not a conquest
   either, and Leviathan is still the name sailors give the
   deep, rumored, not proven — answered, never killed. All new
   state rides in P.q.talk / P.q.scenes / items / gear / orbs,
   so LEV2 save codes carry it and old codes load unchanged.
   Chest and pickup indices are appended, never moved.
   — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff29(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle29(){return L.ngCycle?L.ngCycle():0}
/* Stepmere is charted only once the deep has answered
   nineteen times: whatever the crew said they would leave
   on the step has had a tide to become a
   place — in east water off the mainland's green shoulder, between Errata and Bloomfall
   they have sailed past for years */
function stepmereUnlocked(){
  return flag("stepmereVisited")||flag("stillVerse20Met");
}

/* ---------- new goods: stepfin & mosspear, a latch
   supper, twenty-first-keeping gear, keepsakes, cargo, Step Orb - */
function mealUse29(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The step shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.stepfin={name:"Stepfin",icon:"fish",color:"#6a9a4a",
  desc:"A mossgreen fish from Stepmere's dock, always slipping in a breath after you expect it, trailing mossfoam, as if through a door left ajar. Bake it into a supper with mosspear, or sell it to Alma Reyes."};
ITEMS.mosspear={name:"Mosspear",icon:"herb",color:"#f2c8a8",
  desc:"Stepmere steplight terrace fruit, mossgreen as a held note, ripening on the moss side of the wall where the twentieth verse asked what to leave on the step. A cooking ingredient — it is ready when the door is, and proud of it."};
ITEMS.stepSupper={name:"Step Supper",icon:"meal",color:"#e8d8a8",
  desc:"Restores 400 HP and 160 MP. ATK +29, DEF +27 for 5 minutes. Odette Lark writes the recipe in mossgreen ink, step swept first, and serves it for whoever comes late.",
  use:mealUse29(400,160,29,27,5,"Step Supper")};
ITEMS.cargoStepmere={name:"Bootstone Crates",color:"#fff3d8",icon:"shell",
  desc:"Cargo. Stepmere bootstone crates for doorways nobody has come through yet, hemmed in a careful hand with next year's weather in the stitching. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.twentyfirstKeepingBlade={slot:"weapon",name:"Twenty-first Keeping Blade",icon:"sword",color:"#e8d8a8",atk:114,sockets:3,
  desc:"The Stepward Deep's own blade, kept for whoever lights the twenty-one step-stones together. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the unlatched door, keeping of the porch — and everything still left on the step around them. ATK +114 · 3 Orb sockets."};
GEAR.stepmereCoat={slot:"armor",name:"Stepmere Coat",icon:"armor",color:"#5e4a3a",def:66,sockets:2,
  desc:"Stepmere step-cloth over riveted mosscloth, sewn for weather that has not happened yet, and stronger for the waiting with the step swept. DEF +66 · 2 Orb sockets."};
GEAR.stepmereCharm={slot:"charm",name:"Stepmere Charm",icon:"charm",color:"#fff3d8",maxHp:44,maxMp:42,atk:2,def:2,
  desc:"A thumb-sized mossgreen step-stone in mossgreen and sandstone: 'here be listening — left on the step, on purpose.' Max HP +44, Max MP +42, ATK +2, DEF +2."};
GEAR.twentiethAfternoon={slot:"charm",name:"The Twentieth Afternoon",icon:"charm",color:"#d8e4f4",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, twenty chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.eighteenthSeasonPennant={slot:"charm",name:"The Eighteenth Season Pennant",icon:"charm",color:"#6a9a4a",maxHp:36,maxMp:32,atk:5,def:3,
  desc:"Won against every rival on the board an eighteenth time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +36, Max MP +32, ATK +5, DEF +3."};
GEAR.nineteenthChapter={slot:"charm",name:"The Nineteenth Chapter",icon:"charm",color:"#b8d0f0",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, nineteen chapters of personal matters, every choice landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.wrenStep={slot:"charm",name:"Wren's Step Welcome",icon:"charm",color:"#3aa8d8",maxHp:26,maxMp:24,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +26, Max MP +24, ATK +2, DEF +2."};
GEAR.marenStepAtlas={slot:"charm",name:"Maren's Step Atlas",icon:"charm",color:"#6a9a4a",maxHp:24,maxMp:30,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, later, and one step shore in the east water off the mainland's green shoulder, between Errata and Bloomfall — charted from inside, with crew. Max HP +24, Max MP +30, ATK +2, DEF +2."};
GEAR.tovaStepSpring={slot:"charm",name:"Tova's Step Spring",icon:"charm",color:"#b8f2ff",maxHp:30,maxMp:22,atk:2,def:3,
  desc:"Warmth left on the step from a step shore, for Frostmere and for the crew. Max HP +30, Max MP +22, ATK +2, DEF +3."};
GEAR.brionyStepStandard={slot:"charm",name:"Briony's Step Standard",icon:"charm",color:"#f2c85a",maxHp:28,maxMp:24,atk:3,def:2,
  desc:"Announced on a step shore, in twenty-one step-stones and one whole chord: herself, at last, among her crew. Max HP +28, Max MP +24, ATK +3, DEF +2."};
GEAR.odessaStepBerth={slot:"charm",name:"Odessa's Step Berth",icon:"charm",color:"#c83a4a",maxHp:26,maxMp:26,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a return kept for two ships — one weather, left on the step. Max HP +26, Max MP +26, ATK +3, DEF +2."};
GEAR.twentyfirstVerse={slot:"charm",name:"The Twenty-first Verse",icon:"charm",color:"#6a9a4a",maxHp:92,maxMp:88,atk:16,def:16,
  desc:"Not a trophy. A verse — four notes answered in step order, and the rest left on the step, on purpose. It hums in four notes when the water goes still, and keeps the swept-step draught keeping to itself. Max HP +92, Max MP +88, ATK +16, DEF +16."};
ORBS.step={name:"Step Orb",color:"#6a9a4a",spell:"The Twenty-first Keeping",mp:23,
  desc:"Slot it to cast The Twenty-first Keeping (23 MP): everything left on the step shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["stepfin","mosspear","stepSupper","cargoStepmere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.step==null)P.orbsOwned.step=0;
SHOPS.twentiethVerseInn={title:"THE TWENTIETH VERSE",
  greet:"Odette Lark sets out six cups, counts them, and leaves the porch light on in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the step-stones can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:84,name:"Rest until morning",icon:"moon",color:"#6a9a4a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:44,name:"Mosspear broth",icon:"meal",color:"#e8d8a8",desc:"Restore 70 HP. Something in it is definitely stepfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"mosspear",price:50},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.stepwrightsBothy={title:"THE STEPWRIGHT'S BOTHY",
  greet:"Barnaby Thresh holds a coat up to the light and the light comes through it sideways, as through a door ajar. “Step-cloth, captain. Left on the step, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned, Marlow keeps what Joss leaves home, Caspar keeps what Marlow leaves window-lit, Amos keeps what Caspar leaves warm, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch — and I keep what Ambrose leaves on the step.”",
  entries:[{kind:"gear",id:"stepmereCoat",price:4700},{kind:"gear",id:"stepmereCharm",price:2850},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.alma={title:"ALMA REYES — PROVISIONS",
  greet:"Alma Reyes weighs mosspears against a brass chart-weight, finds the mosspears heavier, and leaves the ledger by the swept step. “Provisions, potions, bootstone crates for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"mosspear",price:46},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoStepmere",price:298},
           {kind:"sell",id:"stepfin",price:232},{kind:"sell",id:"porchfin",price:164},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoStepmere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoStepmere",price:596});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoStepmere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoStepmere",price:584});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="stepSupper"}))
  L.recipes.push({meal:"stepSupper",needs:{stepfin:1,mosspear:1}});

/* ---------- geography: Stepmere, the Shore of the Door
   What Was Left on the Step, in the east water between Port Serein and
   Windowmere, above Tablemere's set table, where the twentieth verse's question had a tide to
   become a place. Steplight terraces, mossfoam paths,
   mossgreen pools, cedar-shingle roofs. The ellipse keeps its
   own shore in the bay the crew has sailed through for years,
   clear of Vharune's south shallows, Bloomfall's dock
   east, Tablemere's set table south and the mainland's
   green shoulder west. --------------------------------------------------- */
var STEP={x:116,y:38,rx:8.5,ry:4.6};
(function carveStepmere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-STEP.x)/STEP.rx,ey=(y+.5-STEP.y)/STEP.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* worn step terraces north, mossfoam rows southeast and southwest */
  stamp(worldTiles,108,34,13,4,T.IGRASS);
  stamp(worldTiles,107,39,7,4,T.ISAND);
  stamp(worldTiles,118,39,3,2,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-122)/1.3,py=(y+.5-40.5)/.6;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-108)/1.5,qy=(y+.5-42.5)/.7;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[41][120]=T.ISAND; /* pool edge */
  stamp(worldTiles,114,31,4,3,T.DOCK);
  /* the step channel: open water north of Stepmere's dock and
     south of Errata's shallows, so the shore is sailed
     to, never walked to */
  for(x=108;x<=122;x++){worldTiles[43][x]=T.SEA;worldSolid[43][x]=true}
  stampPath(worldTiles,115,33,116,38,1.1,T.DIRT);
  stampPath(worldTiles,116,38,119,37,1,T.DIRT);
  stampPath(worldTiles,116,38,110,37,1,T.DIRT);
  stampPath(worldTiles,116,38,111,39,1,T.DIRT);
  stampPath(worldTiles,116,38,116,41,1,T.DIRT);
  stampPath(worldTiles,116,38,121,38,1,T.DIRT);
  stampPath(worldTiles,116,38,120,40,1,T.DIRT);
  BUILDINGS.push(
    {x:116,y:34,w:6,h:3,wall:"#fdf6ec",roof:"#4a6e34",roofD:"#3a5628",
     sign:"THE TWENTIETH VERSE",signBg:"#3a5628",awning:"#fff3d8",chimney:true,door:"#3a5628"},
    {x:107,y:34,w:6,h:3,wall:"#f2f4e4",roof:"#8a5a2a",roofD:"#6e4220",
     sign:"THE STEPWRIGHT'S BOTHY",signBg:"#4a5e2a",awning:"#e8d8a8",door:"#4a5e2a",tower:true},
    {x:107,y:40,w:6,h:3,wall:"#fdf0dc",roof:"#7a5a3a",roofD:"#5e4226",
     sign:"ALMA'S PROVISIONS",signBg:"#5e3a1e",awning:"#6a9a4a",door:"#5e3a1e"});
  for(y=31;y<43;y++)for(x=107;x<124;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* open water lies north toward Errata and south toward
     Tablemere, and the step current keeps the shore until
     the twentieth verse — earlier voyages sail around it
     freely, through the north channel or south past the
     mossgreen pools */
  /* a shallow moss strait down the east side keeps Stepmere
     its own shore: no walking in from Bloomfall's dock
     before the twentieth verse, and Bloomfall's landing
     water stays open south of its pier; a matching strait
     west keeps the mainland's green shoulder its own */
  for(y=33;y<=41;y++){worldTiles[y][123]=T.SHALLOW;worldSolid[y][123]=true}
  for(y=33;y<=43;y++){worldTiles[y][106]=T.SHALLOW;worldSolid[y][106]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[122,38],[118,37],[109,37],[111,39],[115,38],[115,41],[107,38],[118,40],[119,37],[122,38],[117,37],[119,38],[111,37],[108,40],[114,40],[107,39],[122,36],[122,40],[120,41],[116,37],[108,38],[121,41],[116,39],[108,41],[107,37],[122,39],[122,40],[121,41],[114,40],[107,37]];
  for(y=34;y<42;y++)for(x=107;x<124;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,stepmere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=31;y<43;y++)for(x=106;x<124;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:116,y:37},{x:108,y:38},{x:115,y:40});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:119,y:39,barrel:true},{x:107,y:41,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:107,y:35,s:1.1,stepmere:true},{x:121,y:35,s:1,stepmere:true},
             {x:107,y:39,s:1.05,stepmere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:121,y:40,lean:.16},{x:107,y:37,lean:-.13});
  worldSolid[40][121]=true;worldSolid[37][107]=true;
  SIGNS.push({x:119,y:37,name:"Stepmere Board",lines:[
    "STEPMERE — THE SHORE OF WHAT WAS LEFT ON THE STEP, TWENTY-NINTH SHORE",
    "Inn and stepwright's bothy north, provisions southwest, and the Stepward Deep below the south stones. Mind the step-stones below: a tread here is felt three steps down and five steps up, and the nearest steps keep their counsel. All twenty-one lit together opens the Deep.",
    "— O. Lark, innkeeper. Visitors the deep has answered twenty times get the good prices. Visitors it hasn't get directions home, left on the step."]});
  worldSolid[37][119]=true;
  SIGNS.push({x:117,y:41,name:"Step Stone",lines:[
    "THE STEPWARD DEEP",
    "Twenty-one step-stones keep the reliquary. A tread here is felt three steps down and five steps up, and the nearest steps keep their counsel — a step is for whoever is still climbing. Light all twenty-one together; the lever by the door re-deals the pattern. Take only what the step shore gives back. The Untrod below keeps what nobody left on the step, and the grudge."]});
  worldSolid[41][117]=true;
  worldSolid[41][116]=true;
  function reachable(tx,ty){
    var seen={},q=[[115,33]];seen["115,33"]=1;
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
  [[119,37],[110,37],[111,39],[116,38],[116,41],[120,38],[118,40],[107,39]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(116,tg[0]);cx<=Math.max(116,tg[0]);cx++)
        if(worldTiles[38][cx]!==T.SEA&&worldTiles[38][cx]!==T.SHALLOW)worldSolid[38][cx]=false;
      for(var cy=Math.min(38,tg[1]);cy<=Math.max(38,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].stepmere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[41][116]=true;
  worldSolid[37][119]=true;
  worldSolid[41][117]=true;
  for(y=33;y<=41;y++){worldTiles[y][123]=T.SHALLOW;worldSolid[y][123]=true}
  for(y=33;y<=43;y++){worldTiles[y][106]=T.SHALLOW;worldSolid[y][106]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in mossgreen ink: in the east water off the mainland's green shoulder, between Errata and Bloomfall, above Tablemere's set table, the step current opens for crews the deep has answered twenty times. Stepmere keeps the step swept there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint29(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Stepward Deep, below the step stones --- */
var stepMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.stepdeep=stepMap;
MAP_TORCHES.stepdeep=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Stepmere folk ---------- */
addNPC({name:"Odette Lark",role:"Innkeeper · The Twentieth Verse",x:118,y:37,
  look:{skin:"#e8c49a",hair:"#3a3a6e",bun:true,tunic:"#e8d8a8",skirt:"#2a5e6e",apron:"#f4f6fc"},
  lines:["Odette Lark. I keep the inn, the dock ledger, and the twentieth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Agnes Thatch counts cups, and leave the step swept hopeful.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Untrod rehearses down there, untrod. I tell them it's the step-stones settling on their treads. Mostly I believe that."]});
addNPC({name:"Barnaby Thresh",role:"Stepwright · The Stepwright's Bothy",x:109,y:37,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a28",bun:true,headband:"#fff3d8",tunic:"#2a5e6e",skirt:"#6e3a62",apron:"#f7ecd8"},
  lines:["Barnaby Thresh. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch — and I keep what Ambrose leaves on the step. Somebody has to mind what waits out of the rain.",
    "The Twenty-first Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the step-stones keep. Light them together, door to door, three down and five up at a time. Earn it properly."]});
addNPC({name:"Alma Reyes",role:"Provisioner & fisher · Stepmere",x:111,y:39,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#6a9a4a",tunic:"#2a5e6e",pants:"#4a4238",satchel:true},
  lines:["Alma Reyes. Provisions, potions, mosspears from the steplight terrace, and bootstone crates for the trade — Ysolt in Gulvane pays ◆596 a crate and pretends she isn't excited. I leave that in the ledger by the step door. She is excited.",
    "Stepfin run mossgreen off this dock — always slipping in a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Nix Thresh",role:"Step-runner · Stepmere",x:116,y:38,lantern:true,
  waypoints:[[116,38],[118,38],[116,39],[114,38]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#e8d8a8",headband:"#fff3d8",tunic:"#fff3d8",pants:"#5e3a1e"},
  lines:["I'm Nix. I run step errands for Odette when the treads are right, which is always, because the doors here have a schedule and no keeper. Barnaby is my father. He says the step-stones are a lock the step shore picks.",
    "A knock here is answered three steps down and five steps up down, captain, and the nearest steps keep their counsel — that's the rule of the house. Light all twenty-one together and the reliquary opens. When it does, something below stands up. Don't tell Odette I said that."]});

/* ---------- Stepmere & Deep foes and treasure (appended) - */
var KIND29={
  stepclamp:{hp:600,xp:322,gold:[236,322],name:"Stepclamp"},
  stepwraith:{hp:580,xp:326,gold:[240,326],name:"Step Wraith"},
  stepbrute:{hp:1200,xp:420,gold:[326,420],name:"Stepmere Brute"},
  untrod:{hp:3880,xp:2820,gold:[3620,4000],name:"The Untrod"}
};
function addKind29(kind,map,x,y,scale){
  var base=(kind==="stepwraith"||kind==="untrod")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND29[kind].hp*(scale||1));
  return e;
}
addKind29("stepclamp","world",119,34,1.25);
addKind29("stepwraith","world",121,39,1.25);
addKind29("stepbrute","world",107,42,1.4);
addKind29("stepwraith","stepdeep",8,10,1.3);
addKind29("stepwraith","stepdeep",35,10,1.3);
addKind29("stepclamp","stepdeep",16,20,1.35);
addKind29("stepclamp","stepdeep",27,20,1.35);
addKind29("stepbrute","stepdeep",21,13,1.5);
var stepmereBoss=addKind29("untrod","stepdeep",21,6,2.4);
addChest("world",113,35,{gold:1300},"Stepmere coffer");
addChest("world",119,40,{item:"elixir",amount:1},"Step cache");
addChest("stepdeep",5,7,{gold:1340},"Step offering coffer");
addChest("stepdeep",38,7,{gold:1340},"Step offering coffer");
addChest("stepdeep",18,4,{gear:"twentyfirstKeepingBlade"},"Step reliquary");
addChest("stepdeep",21,3,{orb:"step"},"The step reliquary");
addPickup("mosspear","world",120,39,2);
addPickup("mosspear","world",108,39,2);
addPickup("potion","stepdeep",12,20,1);
addPickup("tonic","stepdeep",31,20,1);
addPickup("mosspear","stepdeep",21,18,1);
clearPoint29(108,35);clearPoint29(119,40);

/* ---------- landing, the return-current gate, doors -------- */
LANDINGS.push({id:"stepmere",label:"Land at Stepmere",verb:"LAND",
  x:115.5,y:33.5,dir:"down",shipX:115.5,shipY:30.5,heading:Math.PI,music:.8,
  toast:"Ashore at Stepmere",sub:"Steplight terraces, mossfoam paths, and one step swept at every house."});
var _shipLocation29=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,115.5,30.5)<3)
    return"Moored at the Stepmere landing";
  return _shipLocation29();
};
/* the step current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Errata, Bloomfall and
   Tablemere roads open around it — north channel, east
   dock water and south pools — so no earlier voyage is
   fenced */
var STEP_GATE={x:112,y:36,rx:6.8,ry:4.8,tier:29,name:"Stepmere",
  why:"The step current sets her back like a boot on a worn tread. Between Errata and Bloomfall the chart is blank until the deep has answered twenty times — the twentieth verse leaves this shore with the step swept, and only for a crew that has heard it."};
var _updateSailing29=updateSailing;
updateSailing=function(dt){
  _updateSailing29(dt);
  if(stepmereUnlocked()||(window.__shoreUp&&!__shoreUp("stepmere"))||P.mode!=="sail")return;
  var dx=(ship.x-STEP_GATE.x)/STEP_GATE.rx;
  var dy=(ship.y-STEP_GATE.y)/STEP_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-STEP_GATE.y,ship.x-STEP_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(STEP_GATE.x+Math.cos(a)*STEP_GATE.rx,105.5,122.5);
      var by=clamp(STEP_GATE.y+Math.sin(a)*STEP_GATE.ry,29.5,45.5);
      var ex=(bx-STEP_GATE.x)/STEP_GATE.rx,ey=(by-STEP_GATE.y)/STEP_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt29=landAt;
landAt=function(sp){
  if(sp.id==="stepmere"&&!stepmereUnlocked()){
    showDialogue("Stepmere, the Shore of What Was Left on the Step",[
      "The step current sets the Gullwing back like a door on a stiff eave. Somewhere in the east water off the mainland's green shoulder, between Errata and Bloomfall, there is a shore the chart politely omits — Maren's margin for it is blank, for now.",
      "“Twentieth-verse water, captain,” Wren says. “Answer the Still Water in step order, and whatever we leave with the step swept becomes a place. Not before.”"]);
    return;
  }
  _landAt29(sp);
  if(sp.id==="stepmere")setTimeout(function(){
    if(!flag("stepmereVisited")){
      setFlag("stepmereVisited");gainXp(98,P.x,P.y);
      toast("STEPMERE — TWENTY-NINTH SHORE","An inn, a stepwright's bothy, provisions, and the Stepward Deep below.",6200);
      scene([
        {who:"Stepmere, the Shore of What Was Left on the Step",text:"Step terraces holding the light in mossgreen and sandstone, mossgreen pools holding dusk at noon, mosspears on the terrace wall — and below the south stones, a door the step shore keeps knocking on, politely, since the twentieth verse came back with a question about what to leave lit."},
        {who:"Ser Briony Hart",text:"In the east water off the mainland's green shoulder, between Errata and Bloomfall, above Tablemere, exactly where the keeping of the porch said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, door-unlatched shore, porch shore — and now the step shore, captain, in sight of Bloomfall's blossom and Errata's ink. The chart is learning to leave its steps swept."},
        {who:"Wren Halloway",text:"Twenty-nine shores. And this one only exists because the deep asked us what we would leave on the step, and waited for the answer to become a place — in water we've sailed past for years. Together, as always. Eat before the dungeon — this shore's rule travels with the step swept."}],
        function(){updateObjective()});
    }
  },750);
};
function enterStepDeep(){
  if(!stepmereUnlocked()){
    showDialogue("The Stepward Deep",[
      "The door below the south stones is shut the way a step shuts — politely, and then completely. This is twentieth-verse water, captain: answer the Still Water in step order, and the step shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="stepdeep";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredStep")){
      setFlag("enteredStep");gainXp(94,P.x,P.y);
      toast("THE STEPWARD DEEP","Twenty-one step-stones, mossgreen water, and an Untrod keeping what nobody left the porch light on for.",6000);
      setTimeout(function(){scene([
        {who:"The Stepward Deep",text:"A hall below the steplight terrace, twenty-one step-stones standing in still air — mossgreen step-stonees in a row, each holding a note the shore remembers — and at the far end, a mossgreen brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Twenty-one step-stones, captain, and a herald's warning for them: a knock here is answered three steps down and five steps up down, and the nearest steps keep their counsel. Light all twenty-one together and the reliquary opens. So does the Untrod. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the step shore. Because the door-unlatched ones were getting predictable. Together, as always — and mind the water. The water minds back, in mossgreen."}])},700);
    }else toast("The Stepward Deep","The step-stones have rearranged themselves. Politely, but with the step swept.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitStepDeep(){
  fadeSwap(function(){
    P.map="world";P.x=115.5;P.y=40.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Stepmere's steplight terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the twenty-one step-stones: a step-rule, not an
   order. Touching a step-stone toggles it and the stones
   three steps down and five steps up — a tread here is
   felt three steps down and five steps up, and the nearest
   steps keep their counsel, the way a step left ready waits
   for whoever is still climbing. Light all twenty-one
   together and the reliquary opens. The starting pattern
   is dealt by touching stones 3, 7, 12 and 17 from all-
   lit, so it is always solvable by touching those
   same four; the lever by the door re-deals it. No
   penalty, no way to be stuck. The step mask rides
   q.talk split in base 512 across three counters (save
   codes clamp each counter to 999, and a 21-bit mask
   would not survive whole in fewer). */
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174,1318,1396,1568,1760,1975,2093,2349,2637,2960,3136];
var STEP_ECHOES=[];
for(var ei=0;ei<21;ei++)STEP_ECHOES.push({x:10.7+ei*1.0});
function echoToggleMask(i){
  var m=0;
  [i,i-3,i+5].forEach(function(j){
    if(j>=0&&j<21)m|=(1<<j);
  });
  return m;
}
var ECHO_START=(function(){
  var m=(1<<21)-1;
  [2,6,11,16].forEach(function(i){m^=echoToggleMask(i)});
  return m;
})();
function echoMask(){
  var n=Math.round(num("#echoStepLo"))+Math.round(num("#echoStepMid"))*512+
    Math.round(num("#echoStepHi"))*262144;
  return (n>0&&n<(1<<21))?n:ECHO_START;
}
function setEchoMask(m){
  setNum("#echoStepLo",m%512);setNum("#echoStepMid",Math.floor(m/512)%512);
  setNum("#echoStepHi",Math.floor(m/262144));
}
function echoProgress(){
  var m=echoMask(),c=0;
  for(var i=0;i<21;i++)if(m&(1<<i))c++;
  return c;
}
function echoLine(){
  return echoProgress()+" / 21 step-stones lit"+
    " — a knock here is answered three steps down and five steps up down, and the nearest steps keep their counsel";
}
function touchEcho(i){
  if(flag("echoesStepDone")){
    showDialogue("The twenty-one step-stones",["All twenty-one stand lit together, step-light braiding step to step three steps down and five steps up at a time, and the step shore hums through them companionably now. The twenty-first keeping, for once, is settled — left on the step, on purpose."]);
    return;
  }
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[Math.min(20,i+5)],1.1,"sine",.07,null,.08);
  noiseSfx(.35,.045,2200);
  var m=echoMask()^echoToggleMask(i);
  setEchoMask(m);restoreMp(4);
  [i,i-3,i+5].forEach(function(j){
    if(j<0||j>20)return;
    spawnBurst(STEP_ECHOES[j].x,20.5,(m&(1<<j))?"#b8d88a":"#8a7a72",22,2.1,.9,.09,-1.2);
  });
  if(m!==((1<<21)-1)){
    toast("Step "+(i+1)+" is answered three steps down and five steps up down",
      echoLine()+". Light all twenty-one together, captain — work the threes and fives, and mind the nearest steps.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesStepDone");gainXp(322,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Stepward Deep",text:"Twenty-one step-stones, lit together, step-light braiding three steps down and five steps up at a time across the hall — no one of them lit alone. The still air braids through them in one whole twenty-first keeping, and the mossgreen brightness at the far end of the hall stands up with it, untrod-straight."},
    {who:"The Untrod",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNTROD. WHO COMES INTO THE INSIDE OF THE TWENTY-FIRST KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in twenty-one step-stones! Captain — together, like always! The step reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNTROD","Stand together, captain. Mind the keeping of the step.",6400)});
}
/* the home door between the porch shore and the
   step shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the mossgreen */
function portalToStepmere(){
  if(!stepmereUnlocked()){
    showDialogue("Stepmere, the Shore of What Was Left on the Step",[
      "The mossgreen in the step stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a twentieth verse.",
      "Answer the Still Water in step order, captain, and sail the step current in the east water off the mainland's green shoulder, between Errata and Bloomfall. Then the mossgreen will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=115.5;P.y=33.5;P.dir="down";clickTarget=null;
    ship.x=115.5;ship.y=30.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("stepmereVisited"))setFlag("stepmereVisited");
    toast("Stepmere, the Shore of What Was Left on the Step","The steplight terraces were listening for you, specifically. In the keeping of the step, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToPorchmere29(){
  if(!flag("porchmereVisited")&&!flag("stillVerse19Met")){
    showDialogue("Porchmere, the Shore of What Was Left on the Porch",[
      "The mossgreen in the step stones leans toward a shore the chart shows now: Porchmere, twenty-eighth shore, south-west across the chart.",
      "Sail there first, captain — answer the nineteenth verse, then the porch current between Port Serein and Windowmere. After that, mossgreen and slateblue will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=70.5;P.y=104.5;P.dir="right";clickTarget=null;
    ship.x=66.5;ship.y=103;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Porchmere, the Shore of What Was Left on the Porch","Slateblue and mossgreen keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:115.5,y:41.5,r:2.4,label:"Enter the Stepward Deep",verb:"ENTER",fn:enterStepDeep},
  {map:"stepdeep",x:22.5,y:30.4,r:2.4,label:"Climb back to Stepmere",verb:"LEAVE",fn:exitStepDeep},
  {map:"stepdeep",x:22.5,y:24.5,r:2,label:"Read the step tablet",verb:"READ",fn:function(){
    showDialogue("Step Tablet",["'WE KEPT THE KEEPING OF THE STEP IN SLATEBLUE SO THE SHORE WOULD REMEMBER WHAT THE TWENTIETH VERSE ASKED. A KNOCK HERE IS ANSWERED SEVEN STEPES DOWN, AND THE NEAREST SIX KEEP THEIR COUNSEL. LIGHT ALL TWENTY TOGETHER. TAKE ONLY WHAT THE STEP SHORE GIVES BACK.'",
      "Underneath, in a step-runner's careful hand: '— three steps down and five steps up, captain. that is the whole lock, and the whole key. it hums at the edges, for whoever comes late. — N.T.'"])}},
  {map:"stepdeep",x:19.5,y:27.5,r:2.2,label:"Let the twenty-one step-stones be doused and re-dealt",verb:"RESET",fn:function(){
    if(flag("echoesStepDone")){
      showDialogue("The twenty-one step-stones",["All twenty-one stand lit together. The lever, wisely, declines to restart a settled twenty-first keeping."]);
      return;
    }
    setEchoMask(ECHO_START);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The step-stones re-deal themselves","The starting pattern again, captain: a knock here is answered three steps down and five steps up down, and the nearest steps keep their counsel. All twenty lit together opens the Deep.",4600);
    updateObjective();
  }},
  {map:"world",x:120.5,y:38.5,r:2.3,label:"Step through to Porchmere",verb:"STEP IN",fn:portalToPorchmere29},
  {map:"world",x:84.5,y:102.5,r:2.3,label:"Step through to Stepmere, the Shore of What Was Left on the Step",verb:"STEP IN",fn:portalToStepmere},
  {map:"world",x:114.5,y:32.5,r:2.3,label:"Fish from the Stepmere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:115,y:30.5,zone:"stepmere",label:"Fish from the Stepmere dock"})}},
  {map:"world",x:118.5,y:40.5,r:2.3,label:"Cook at the Stepmere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Stepmere terrace fire")}},
  {map:"world",x:120.5,y:37.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Stepmere",
      L.cargo?L.cargo.lines().concat(["Bootstone Crates — buy ◆298 from Alma Reyes, sell ◆596 to Ysolt in Gulvane, ◆584 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Bootstone Crates — buy ◆298 from Alma Reyes, sell ◆596 to Ysolt in Gulvane, ◆584 to Corin at Vaelmere."]);}});
STEP_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"stepdeep",x:b.x,y:20.5,r:1.9,
    label:"Touch step-stone "+(i+1)+" of twenty-one",verb:"TOUCH",
    fn:function(){touchEcho(i)}});
});
clearPoint29(120.5,37.5);clearPoint29(118.5,40.5);clearPoint29(120.5,38.5);
clearPoint29(84.5,102.5);clearPoint29(114.5,32.5);
L.stepmereUnlocked=stepmereUnlocked;
L.stepGate=STEP_GATE;
L.stepEchoes=STEP_ECHOES;
L.stepEchoMask=echoMask;
L.stepEchoStart=ECHO_START;
L.stepEchoProgress=echoProgress;
L.stepEchoLine=echoLine;
L.touchStepEcho=touchEcho;
L.enterStepDeep=enterStepDeep;
L.portalToStepmere=portalToStepmere;
L.kind29=KIND29;
})();
