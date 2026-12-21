/* Leviathan game script 110 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XXV — Kettlemere, the
   Shore of the Kettle Left On, the twenty-fifth shore, in
   the south-west sea between Sothmere and Vaelmere, past
   the Hollow Crown water: whatever the sixteenth verse
   left warm with the kettle on, kept into copper-kettle
   terraces, steamfoam paths and copperglass pools that
   steam at noon; the Kettleward Deep and its seventeen
   copper kettles, warmed by steam-rule — a kettle's steam
   travels three pipes down and the nearest two stay as
   they are; crew shore leave, chapter sixteen; crew
   personal quests, fifteenth chapters, resolving here; a
   fourteenth rematch season against the whole rival
   roster; and the seventeenth verse of the Still Water,
   answered in kettle order — tide first, warmth before
   words, and the rest left warm. Canon held: a kettle
   left on is not a conquest either, and Leviathan is
   still the name sailors give the deep, rumored, not
   proven — answered, never killed. All new state rides
   in P.q.talk / P.q.scenes / items / gear / orbs, so
   LEV2 save codes carry it and old codes load unchanged.
   Chest and pickup indices are appended, never moved.
   — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff25(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle25(){return L.ngCycle?L.ngCycle():0}
/* Kettlemere is charted only once the deep has answered
   sixteen times: whatever the crew said they would leave
   with the kettle left on has had a tide to become a
   place — in Crown water between Sothmere and Vaelmere
   they have sailed past for years */
function kettlemereUnlocked(){
  return flag("kettlemereVisited")||flag("stillVerse16Met");
}

/* ---------- new goods: kettlefin & warmpear, a kettle
   supper, seventeenth-keeping gear, keepsakes, cargo, Kettle Orb - */
function mealUse25(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The kettle-warm shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.kettlefin={name:"Kettlefin",icon:"fish",color:"#e8a13a",
  desc:"A copperglass fish from Kettlemere's dock, always arriving a breath after you expect it, trailing steamfoam. Bake it into a supper with warmpear, or sell it to Perrin Cole."};
ITEMS.warmpear={name:"Warmpear",icon:"herb",color:"#f2c8a8",
  desc:"Kettlemere steamlight terrace fruit, copperglass as a held note, ripening a day late where the sixteenth verse asked what comes for whoever comes next. A cooking ingredient — it is ready after it is ready, and proud of it."};
ITEMS.kettleSupper={name:"Kettle Supper",icon:"meal",color:"#f2b84a",
  desc:"Restores 320 HP and 126 MP. ATK +25, DEF +23 for 5 minutes. Bess Armitage writes the recipe kettle-warmth, in copperglass ink, and serves it today exactly as remembered.",
  use:mealUse25(320,126,25,23,5,"Kettle Supper")};
ITEMS.cargoKettlemere={name:"Steamseed Packets",color:"#fff3d8",icon:"shell",
  desc:"Cargo. Kettlemere seed packets for copperglass pools nobody has dug yet, labeled in a careful hand with the year after next's weather. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.seventeenthKeepingBlade={slot:"weapon",name:"Seventeenth Keeping Blade",icon:"sword",color:"#f2b84a",atk:98,sockets:3,
  desc:"The Kettleward Deep's own blade, kept for whoever lights the seventeen copper kettles together. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the kettle-warmth — and everything still with the kettle left on around them. ATK +98 · 3 Orb sockets."};
GEAR.kettlemereCoat={slot:"armor",name:"Kettlemere Coat",icon:"armor",color:"#2a5e6e",def:54,sockets:2,
  desc:"Kettlemere kettle-cloth over riveted linen, sewn for weather that has not happened yet, twice removed, and stronger for the waiting. DEF +54 · 2 Orb sockets."};
GEAR.kettlemereCharm={slot:"charm",name:"Kettlemere Charm",icon:"charm",color:"#fff3d8",maxHp:40,maxMp:38,atk:2,def:2,
  desc:"A thumb-sized copperglass shell in copperglass glass and copper-glass: 'here be listening — with the kettle left on, on purpose.' Max HP +40, Max MP +38, ATK +2, DEF +2."};
GEAR.sixteenthAfternoon={slot:"charm",name:"The Sixteenth Afternoon",icon:"charm",color:"#d8f2e8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, sixteen chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.fourteenthSeasonPennant={slot:"charm",name:"The Fourteenth Season Pennant",icon:"charm",color:"#e8a13a",maxHp:36,maxMp:32,atk:5,def:3,
  desc:"Won against every rival on the board a fourteenth time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +36, Max MP +32, ATK +5, DEF +3."};
GEAR.fifteenthChapter={slot:"charm",name:"The Fifteenth Chapter",icon:"charm",color:"#a8e8d8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, fifteen chapters of personal matters, every choice landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.wrenKettle={slot:"charm",name:"Wren's Kettle Welcome",icon:"charm",color:"#3aa8d8",maxHp:26,maxMp:24,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +26, Max MP +24, ATK +2, DEF +2."};
GEAR.marenKettleAtlas={slot:"charm",name:"Maren's Warm Atlas",icon:"charm",color:"#e8a13a",maxHp:24,maxMp:30,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, later, and one kettle-warm shore in the south-west water between Sothmere and Vaelmere — charted from inside, with crew. Max HP +24, Max MP +30, ATK +2, DEF +2."};
GEAR.tovaKettleSpring={slot:"charm",name:"Tova's Warm Spring",icon:"charm",color:"#b8f2ff",maxHp:30,maxMp:22,atk:2,def:3,
  desc:"Warmth with the kettle left on from a kettle-warm shore, for Frostmere and for the crew. Max HP +30, Max MP +22, ATK +2, DEF +3."};
GEAR.brionyKettleStandard={slot:"charm",name:"Briony's Warm Standard",icon:"charm",color:"#f2c85a",maxHp:28,maxMp:24,atk:3,def:2,
  desc:"Announced on a kettle-warm shore, in seventeen copper kettles and one whole chord: herself, at last, among her crew. Max HP +28, Max MP +24, ATK +3, DEF +2."};
GEAR.odessaKettleBerth={slot:"charm",name:"Odessa's Warm Berth",icon:"charm",color:"#c83a4a",maxHp:26,maxMp:26,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a return kept for two ships — one weather, with the kettle left on. Max HP +26, Max MP +26, ATK +3, DEF +2."};
GEAR.seventeenthVerse={slot:"charm",name:"The Seventeenth Verse",icon:"charm",color:"#e8a13a",maxHp:76,maxMp:72,atk:12,def:12,
  desc:"Not a trophy. A verse — four notes answered in kettle order, and the rest left with the kettle left on, on purpose. It hums in four notes when the water goes still, and keeps the kettle-warmth keeping to itself. Max HP +76, Max MP +72, ATK +12, DEF +12."};
ORBS.kettle={name:"Kettle Orb",color:"#e8a13a",spell:"The Seventeenth Keeping",mp:20,
  desc:"Slot it to cast The Seventeenth Keeping (20 MP): everything with the kettle left on shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["kettlefin","warmpear","kettleSupper","cargoKettlemere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.kettle==null)P.orbsOwned.kettle=0;
SHOPS.sixteenthVerseInn={title:"THE SIXTEENTH VERSE",
  greet:"Bess Armitage sets out six cups, counts them, and leaves the count with the kettle left on in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the copper kettles can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:80,name:"Rest until morning",icon:"moon",color:"#e8a13a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:42,name:"Warmpear broth",icon:"meal",color:"#f2b84a",desc:"Restore 70 HP. Something in it is definitely kettlefin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"warmpear",price:48},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.kettlewrightsBothy={title:"THE KETTLEWRIGHT'S BOTHY",
  greet:"Amos Reed holds a coat up to the light and the light arrives late through it. “Kettle-cloth, captain. With the kettle left on, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with the kettle left on — and I keep what Marlow leaves with the kettle left on.”",
  entries:[{kind:"gear",id:"kettlemereCoat",price:3650},{kind:"gear",id:"kettlemereCharm",price:2200},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.perrin={title:"PERRIN COLE — PROVISIONS",
  greet:"Perrin Cole weighs warmpears against a brass chart-weight, finds the warmpears heavier, and leaves the ledger with the kettle left on. “Provisions, potions, steamfoam seeds for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"warmpear",price:46},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoKettlemere",price:238},
           {kind:"sell",id:"kettlefin",price:182},{kind:"sell",id:"returnfin",price:136},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoKettlemere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoKettlemere",price:478});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoKettlemere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoKettlemere",price:468});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="kettleSupper"}))
  L.recipes.push({meal:"kettleSupper",needs:{kettlefin:1,warmpear:1}});

/* ---------- geography: Kettlemere, the Shore of the Kettle Left On,
   in the south-west sea between Sothmere and Vaelmere, past the Hollow Crown water, where the sixteenth verse's
   question had a tide to be with the kettle left on into a place.
   Steamlight terraces, steamfoam paths, copperglass pools,
   copper-glass roofs. The ellipse is kept its own shore by shallow Crown straits against Vharune's south shallows and Aurelith's north beach. -------------------------------------- */
var KETTLE={x:44,y:101,rx:8.5,ry:4.6};
(function carveKettlemere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-KETTLE.x)/KETTLE.rx,ey=(y+.5-KETTLE.y)/KETTLE.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* steamlight terraces north, steamfoam rows southeast and southwest */
  stamp(worldTiles,36,97,15,4,T.IGRASS);
  stamp(worldTiles,34,102,8,4,T.ISAND);
  stamp(worldTiles,46,102,6,4,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-37)/1.5,py=(y+.5-99.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-49)/1.3,qy=(y+.5-104.2)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[104][48]=T.ISAND; /* pool edge */
  stamp(worldTiles,33,100,4,3,T.DOCK);
  stampPath(worldTiles,35,101,44,101,1.1,T.DIRT);
  stampPath(worldTiles,44,101,47,100,1,T.DIRT);
  stampPath(worldTiles,44,101,38,100,1,T.DIRT);
  stampPath(worldTiles,44,101,39,102,1,T.DIRT);
  stampPath(worldTiles,44,101,44,104,1,T.DIRT);
  stampPath(worldTiles,44,101,52,101,1,T.DIRT);
  stampPath(worldTiles,44,101,49,104,1,T.DIRT);
  BUILDINGS.push(
    {x:44,y:97,w:6,h:3,wall:"#f4f6fc",roof:"#3a9d8f",roofD:"#2a7a6e",
     sign:"THE SIXTEENTH VERSE",signBg:"#5e2a4a",awning:"#fff3d8",chimney:true,door:"#5e2a4a"},
    {x:35,y:97,w:6,h:3,wall:"#eef0fa",roof:"#2a5e6e",roofD:"#6e3a62",
     sign:"THE KETTLEWRIGHT'S BOTHY",signBg:"#274a5e",awning:"#f2b84a",door:"#274a5e",tower:true},
    {x:35,y:103,w:6,h:3,wall:"#fdf0dc",roof:"#2a5e6e",roofD:"#6e3a62",
     sign:"PERRIN'S PROVISIONS",signBg:"#5e3a1e",awning:"#e8a13a",door:"#5e3a1e"});
  for(y=96;y<107;y++)for(x=34;x<55;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* shallow Crown straits keep Kettlemere its own shore:
     no walking in from Vharune or Aurelith before the
     sixteenth verse — a row along the north through
     Vharune's south shallows and a row along the south
     through Aurelith's north beach, severing neither */
  /* no strait rows here: open water lies north toward
     Sothmere and south toward Vaelmere, and the kettle
     current alone keeps the shore until the sixteenth
     verse — earlier voyages sail around it freely */
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[51,101],[46,100],[37,100],[39,102],[43,101],[43,104],[35,101],[46,103],[47,100],[52,101],[45,100],[47,101],[39,100],[34,103],[42,103],[35,102],[50,99],[50,103],[48,104],[44,100],[36,101],[49,104],[44,102],[36,104],[35,100],[50,102],[51,103],[49,104],[42,103],[35,100]];
  for(y=97;y<105;y++)for(x=35;x<53;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,kettlemere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=96;y<107;y++)for(x=33;x<54;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:44,y:100},{x:36,y:101},{x:43,y:103});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:50,y:102,barrel:true},{x:35,y:104,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:35,y:98,s:1.1,kettlemere:true},{x:51,y:99,s:1,kettlemere:true},
             {x:34,y:102,s:1.05,kettlemere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:51,y:103,lean:.16},{x:35,y:100,lean:-.13});
  worldSolid[103][51]=true;worldSolid[100][35]=true;
  SIGNS.push({x:47,y:100,name:"Kettlemere Board",lines:[
    "KETTLEMERE — THE SHORE OF THE KETTLE LEFT ON, TWENTY-FIFTH SHORE",
    "Inn and kettlewright's bothy north, provisions southwest, and the Kettleward Deep below the south stones. Mind the copper kettles below: steam travels three pipes down, and the nearest two stay as they are. All seventeen warm together opens the Deep.",
    "— B. Armitage, innkeeper. Visitors the deep has answered sixteen times get the good prices. Visitors it hasn't get directions home, with the kettle left on."]});
  worldSolid[100][47]=true;
  SIGNS.push({x:45,y:104,name:"Kettle Stone",lines:[
    "THE KETTLEWARD DEEP",
    "Seventeen copper kettles keep the reliquary. Steam travels three pipes down, and the nearest two stay as they are — warmth is for whoever is still three doors from home. Warm all seventeen together; the lever by the door re-deals the pattern. Take only what the kettle-warm shore gives back. The Unwarmed below keeps what nobody warmed, and the grudge."]});
  worldSolid[104][45]=true;
  worldSolid[104][44]=true;
  function reachable(tx,ty){
    var seen={},q=[[35,101]];seen["35,101"]=1;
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
  [[47,100],[38,100],[39,102],[44,101],[44,104],[52,101],[46,103],[35,103]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(35,tg[0]);cx<=Math.max(35,tg[0]);cx++)
        if(worldTiles[101][cx]!==T.SEA&&worldTiles[101][cx]!==T.SHALLOW)worldSolid[101][cx]=false;
      for(var cy=Math.min(101,tg[1]);cy<=Math.max(101,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].kettlemere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[104][44]=true;
  worldSolid[100][47]=true;
  worldSolid[104][45]=true;
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in copperglass ink: in the south-west sea between Sothmere and Vaelmere, past the Hollow Crown water, the kettle current opens for crews the deep has answered fourteen times. Kettlemere keeps its kettle there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint25(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Kettleward Deep, below the kettle stones --- */
var kettleMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.kettledeep=kettleMap;
MAP_TORCHES.kettledeep=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Kettlemere folk ---------- */
addNPC({name:"Bess Armitage",role:"Innkeeper · The Sixteenth Verse",x:46,y:100,
  look:{skin:"#e8c49a",hair:"#3a3a6e",bun:true,tunic:"#f2b84a",skirt:"#2a5e6e",apron:"#f4f6fc"},
  lines:["Bess Armitage. I keep the inn, the dock ledger, and the sixteenth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Mira Solace counts cups, and leave the count one cup hopeful.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unwarmed rehearses down there, unwarmed. I tell them it's the copper kettles settling. Mostly I believe that."]});
addNPC({name:"Amos Reed",role:"Kettlewright · The Kettlewright's Bothy",x:37,y:100,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a25",bun:true,headband:"#fff3d8",tunic:"#2a5e6e",skirt:"#6e3a62",apron:"#f7ecd8"},
  lines:["Amos Reed. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — and I keep what Caspar leaves warm, with the kettle on. Somebody has to mind what stays warm.",
    "The Seventeenth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the copper kettles keep. Light them together, kettle to kettle, two at a time. Earn it properly."]});
addNPC({name:"Perrin Cole",role:"Provisioner & fisher · Kettlemere",x:39,y:102,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#e8a13a",tunic:"#2a5e6e",pants:"#4a4238",satchel:true},
  lines:["Perrin Cole. Provisions, potions, warmpears from the steamlight terrace, and steamfoam seeds for the trade — Ysolt in Gulvane pays ◆478 a crate and pretends she isn't excited. I leave that in the ledger with the kettle left on. She is excited.",
    "Kettlefin run copperglass off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Juno Reed",role:"Kettle-runner · Kettlemere",x:44,y:101,lantern:true,
  waypoints:[[44,101],[46,101],[44,102],[42,101]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#f2b84a",headband:"#fff3d8",tunic:"#fff3d8",pants:"#5e3a1e"},
  lines:["I'm Juno. I run kettle errands for Bess when the steam is right, which is always, because the steam here has a schedule and no gardener. Amos is my uncle. He says the copper kettles are a lock the kettle-warm shore picks.",
    "Steam travels three pipes down, captain, and the nearest two stay as they are — that's the rule of the house. Warm all seventeen together and the reliquary opens. When it does, something below stands up. Don't tell Bess I said that."]});

/* ---------- Kettlemere & Deep foes and treasure (appended) - */
var KIND25={
  kettleclamp:{hp:460,xp:256,gold:[182,256],name:"Kettleclamp"},
  kettlewraith:{hp:440,xp:260,gold:[186,260],name:"Kettle Wraith"},
  kettlebrute:{hp:920,xp:336,gold:[256,336],name:"Kettlemere Brute"},
  unwarmed:{hp:2980,xp:2240,gold:[2850,3150],name:"The Unwarmed"}
};
function addKind25(kind,map,x,y,scale){
  var base=(kind==="kettlewraith"||kind==="unwarmed")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND25[kind].hp*(scale||1));
  return e;
}
addKind25("kettleclamp","world",50,98,1.25);
addKind25("kettlewraith","world",35,98,1.25);
addKind25("kettlebrute","world",34,105,1.4);
addKind25("kettlewraith","kettledeep",8,10,1.3);
addKind25("kettlewraith","kettledeep",35,10,1.3);
addKind25("kettleclamp","kettledeep",16,20,1.35);
addKind25("kettleclamp","kettledeep",27,20,1.35);
addKind25("kettlebrute","kettledeep",21,13,1.5);
var kettlemereBoss=addKind25("unwarmed","kettledeep",21,6,2.4);
addChest("world",34,98,{gold:980},"Kettlemere coffer");
addChest("world",50,104,{item:"elixir",amount:1},"Kettle cache");
addChest("kettledeep",5,7,{gold:1020},"Kettle offering coffer");
addChest("kettledeep",38,7,{gold:1020},"Kettle offering coffer");
addChest("kettledeep",18,4,{gear:"seventeenthKeepingBlade"},"Kettle reliquary");
addChest("kettledeep",21,3,{orb:"kettle"},"The kettle reliquary");
addPickup("warmpear","world",48,102,2);
addPickup("warmpear","world",36,101,2);
addPickup("potion","kettledeep",12,20,1);
addPickup("tonic","kettledeep",31,20,1);
addPickup("warmpear","kettledeep",21,18,1);
clearPoint25(34,98);clearPoint25(50,104);

/* ---------- landing, the return-current gate, doors -------- */
LANDINGS.push({id:"kettlemere",label:"Land at Kettlemere",verb:"LAND",
  x:35.5,y:101.5,dir:"right",shipX:32.5,shipY:102.5,heading:Math.PI,music:.8,
  toast:"Ashore at Kettlemere",sub:"Steamlight terraces, steamfoam paths, and one lit kettle in every house."});
var _shipLocation25=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,32.5,102.5)<3)
    return"Moored at the Kettlemere landing";
  return _shipLocation25();
};
/* the kettle current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Sothmere and Vaelmere roads open around it, so no earlier voyage is
   fenced */
var KETTLE_GATE={x:44,y:101,rx:9.5,ry:6.2,tier:25,name:"Kettlemere",
  why:"The kettle current sets her back like steam against a lid. Between Sothmere and Vaelmere the chart is blank until the deep has answered sixteen times — the sixteenth verse leaves this shore warm with the kettle on, and only for a crew that has heard it."};
var _updateSailing25=updateSailing;
updateSailing=function(dt){
  _updateSailing25(dt);
  if(kettlemereUnlocked()||(window.__shoreUp&&!__shoreUp("kettlemere"))||P.mode!=="sail")return;
  var dx=(ship.x-KETTLE_GATE.x)/KETTLE_GATE.rx;
  var dy=(ship.y-KETTLE_GATE.y)/KETTLE_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-KETTLE_GATE.y,ship.x-KETTLE_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(KETTLE_GATE.x+Math.cos(a)*KETTLE_GATE.rx,32.5,55.5);
      var by=clamp(KETTLE_GATE.y+Math.sin(a)*KETTLE_GATE.ry,93.5,109.5);
      var ex=(bx-KETTLE_GATE.x)/KETTLE_GATE.rx,ey=(by-KETTLE_GATE.y)/KETTLE_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt25=landAt;
landAt=function(sp){
  if(sp.id==="kettlemere"&&!kettlemereUnlocked()){
    showDialogue("Kettlemere, the Shore of the Kettle Left On",[
      "The kettle current sets the Gullwing back like steam against a lid. Somewhere in the south-west water between Sothmere and Vaelmere there is a shore the chart politely omits — Maren's margin for it is blank, for now.",
      "“Sixteenth-verse water, captain,” Wren says. “Answer the Still Water in window order, and whatever we leave warm becomes a place. Not before.”"]);
    return;
  }
  _landAt25(sp);
  if(sp.id==="kettlemere")setTimeout(function(){
    if(!flag("kettlemereVisited")){
      setFlag("kettlemereVisited");gainXp(86,P.x,P.y);
      toast("KETTLEMERE — TWENTY-FIFTH SHORE","An inn, a kettlewright's bothy, provisions, and the Kettleward Deep below.",6200);
      scene([
        {who:"Kettlemere, the Shore of the Kettle Left On",text:"Kettle terraces holding the light in copperglass and copper-glass, copperglass pools holding stars at noon, warmpears on the terrace wall — and below the south stones, a door the kettle-warm shore keeps knocking on, politely, since the sixteenth verse came back with a question about what to leave warm."},
        {who:"Ser Briony Hart",text:"In the south-west sea between Sothmere and Vaelmere, past the Hollow Crown water, exactly where the keeping of the kettle-warmth said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore — and now the kettle-warm shore, captain, in sight of Sothmere's standing stones and Vaelmere's banners. The chart is learning to keep its kettles."},
        {who:"Wren Halloway",text:"Twenty-five shores. And this one only exists because the deep asked us what we would leave with the kettle left on, and waited for the answer to become a place — in water we've sailed past for years. Together, as always. Eat before the dungeon — this shore's rule travels with the kettle left on."}],
        function(){updateObjective()});
    }
  },750);
};
function enterKettleDeep(){
  if(!kettlemereUnlocked()){
    showDialogue("The Kettleward Deep",[
      "The door below the south stones is shut the way a copperglass shuts — gradually, and then completely. This is sixteenth-verse water, captain: answer the Still Water in window order, and the kettle-warm shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="kettledeep";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredKettle")){
      setFlag("enteredKettle");gainXp(82,P.x,P.y);
      toast("THE KETTLEWARD DEEP","Seventeen copper kettles, copperglass water, and an Unwarmed keeping what nobody with the kettle left on.",6000);
      setTimeout(function(){scene([
        {who:"The Kettleward Deep",text:"A hall below the steamlight terrace, seventeen copper kettles standing in still air — copperglass shells in a row, each holding a note the shore remembers — and at the far end, a copperglass brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Seventeen copper kettles, captain, and a herald's warning for them: steam travels three pipes down, and the nearest two stay as they are. Warm all seventeen together and the reliquary opens. So does the Unwarmed. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the kettle-warm shore. Because the kept-after-next ones were getting predictable. Together, as always — and mind the water. The water minds back, in copperglass."}])},700);
    }else toast("The Kettleward Deep","The copper kettles have rearranged themselves. Politely, but with the kettle left on.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitKettleDeep(){
  fadeSwap(function(){
    P.map="world";P.x=43.5;P.y=103.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Kettlemere's steamlight terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the seventeen copper kettles: a steam-rule, not an
   order. Touching a kettle toggles it and the kettles
   three pipes down on either side — its steam travels
   three pipes, and the nearest two stay as they are,
   the way a kettle left on warms the room for whoever
   is still three doors from home. Warm all seventeen
   together and the reliquary opens. The starting pattern
   is dealt by touching kettles 4, 8 and 12 from all-warm,
   so it is always solvable by touching those same three;
   the lever by the door re-deals it. No penalty, no way
   to be stuck. The warm mask rides q.talk split in
   decimal across two counters (save codes clamp each
   counter to 999, and a 17-bit mask would not survive
   whole in either). */
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174,1318,1396,1568,1760,1975,2093];
var KETTLE_ECHOES=[];
for(var ei=0;ei<17;ei++)KETTLE_ECHOES.push({x:8.6+ei*1.5});
function echoToggleMask(i){
  var m=0;
  [i,i-3,i+3].forEach(function(j){
    if(j>=0&&j<17)m|=(1<<j);
  });
  return m;
}
var ECHO_START=(function(){
  var m=(1<<17)-1;
  [3,7,11].forEach(function(i){m^=echoToggleMask(i)});
  return m;
})();
function echoMask(){
  var n=Math.round(num("#echoKettleLo"))+Math.round(num("#echoKettleHi"))*1000;
  return (n>0&&n<(1<<17))?n:ECHO_START;
}
function setEchoMask(m){
  setNum("#echoKettleLo",m%1000);setNum("#echoKettleHi",Math.floor(m/1000));
}
function echoProgress(){
  var m=echoMask(),c=0;
  for(var i=0;i<17;i++)if(m&(1<<i))c++;
  return c;
}
function echoLine(){
  return echoProgress()+" / 17 copper kettles warm"+
    " — steam travels three pipes down, and the nearest two stay as they are";
}
function touchEcho(i){
  if(flag("echoesKettleDone")){
    showDialogue("The seventeen copper kettles",["All seventeen stand warm together, steam braiding kettle to kettle three pipes at a time, and the kettle-warm shore hums through them companionably now. The seventeenth keeping, for once, is settled — with the kettle left on, on purpose."]);
    return;
  }
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[Math.min(16,i+3)],1.1,"sine",.07,null,.08);
  noiseSfx(.35,.045,2200);
  var m=echoMask()^echoToggleMask(i);
  setEchoMask(m);restoreMp(4);
  [i,i-3,i+3].forEach(function(j){
    if(j<0||j>16)return;
    spawnBurst(KETTLE_ECHOES[j].x,20.5,(m&(1<<j))?"#ff9a4a":"#8a7a72",22,2.1,.9,.09,-1.2);
  });
  if(m!==((1<<17)-1)){
    toast("Kettle "+(i+1)+" sends steam three pipes down",
      echoLine()+". Warm all seventeen together, captain — work the triples, and mind the nearest two.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesKettleDone");gainXp(270,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Kettleward Deep",text:"Seventeen kettles, warm together, steam braiding three pipes at a time across the hall — no one of them warm alone. The still air braids through them in one whole seventeenth keeping, and the copper brightness at the far end of the hall stands up with it, unwarmed-straight."},
    {who:"The Unwarmed",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNWARMED. WHO COMES INTO THE INSIDE OF THE SEVENTEENTH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in seventeen copper kettles! Captain — together, like always! The kettle reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNWARMED","Stand together, captain. Mind the keeping of the kettle-warmth.",6400)});
}
/* the home door between the kept-after-next shore and the
   kettle-warm shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the copperglass */
function portalToKettlemere(){
  if(!kettlemereUnlocked()){
    showDialogue("Kettlemere, the Shore of the Kettle Left On",[
      "The copperglass in the kettle stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a sixteenth verse.",
      "Answer the Still Water in window order, captain, and sail the kettle current in the south-west water between Sothmere and Vaelmere. Then the copperglass will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=35.5;P.y=101.5;P.dir="right";clickTarget=null;
    ship.x=32.5;ship.y=102.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("kettlemereVisited"))setFlag("kettlemereVisited");
    toast("Kettlemere, the Shore of the Kettle Left On","The steamlight terraces were listening for you, specifically. In the keeping of the kettle-warmth, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToKettlemere25(){
  if(!flag("windowmereVisited")&&!flag("stillVerse15Met")){
    showDialogue("Windowmere, the Shore of the Light in the Window",[
      "The copperglass in the kettle stones leans toward a shore the chart shows now: Windowmere, twenty-fourth shore, far south-east across the chart.",
      "Sail there first, captain — answer the fifteenth verse, then the window current between Vharune and Aurelith. After that, copperglass and windowglass will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=88.5;P.y=101.5;P.dir="left";clickTarget=null;
    ship.x=85.5;ship.y=102.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Windowmere, the Shore of the Light in the Window","Windowglass and copperglass keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:43.5,y:104.5,r:2.4,label:"Enter the Kettleward Deep",verb:"ENTER",fn:enterKettleDeep},
  {map:"kettledeep",x:22.5,y:30.4,r:2.4,label:"Climb back to Kettlemere",verb:"LEAVE",fn:exitKettleDeep},
  {map:"kettledeep",x:22.5,y:24.5,r:2,label:"Read the kettle tablet",verb:"READ",fn:function(){
    showDialogue("Kettle Tablet",["'WE KEPT THE KEEPING OF THE KETTLE-WARMTH IN COPPER SO THE SHORE WOULD REMEMBER WHAT THE SIXTEENTH VERSE ASKED. STEAM TRAVELS THREE PIPES DOWN, AND THE NEAREST TWO STAY AS THEY ARE. WARM ALL SEVENTEEN TOGETHER. TAKE ONLY WHAT THE KETTLE-WARM SHORE GIVES BACK.'",
      "Underneath, in a kettle-runner's careful hand: '— three pipes, captain. that is the whole lock, and the whole key. it hums at the edges, for whoever comes next. — J.R.'"])}},
  {map:"kettledeep",x:19.5,y:27.5,r:2.2,label:"Let the seventeen copper kettles go cold",verb:"RESET",fn:function(){
    if(flag("echoesKettleDone")){
      showDialogue("The seventeen copper kettles",["All seventeen stand warm together. The lever, wisely, declines to restart a settled seventeenth keeping."]);
      return;
    }
    setEchoMask(ECHO_START);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The copper kettles re-deal themselves","The starting pattern again, captain: steam travels three pipes down, and the nearest two stay as they are. All seventeen warm together opens the Deep.",4600);
    updateObjective();
  }},
  {map:"world",x:51.5,y:101.5,r:2.3,label:"Step through to Windowmere",verb:"STEP IN",fn:portalToKettlemere25},
  {map:"world",x:105.5,y:100.5,r:2.3,label:"Step through to Kettlemere, the Shore of the Kettle Left On",verb:"STEP IN",fn:portalToKettlemere},
  {map:"world",x:34.5,y:101.5,r:2.3,label:"Fish from the Kettlemere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:31,y:101.5,zone:"kettlemere",label:"Fish from the Kettlemere dock"})}},
  {map:"world",x:46.5,y:103.5,r:2.3,label:"Cook at the Kettlemere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Kettlemere terrace fire")}},
  {map:"world",x:48.5,y:100.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Kettlemere",
      L.cargo?L.cargo.lines().concat(["Steamseed Packets — buy ◆238 from Perrin Cole, sell ◆478 to Ysolt in Gulvane, ◆468 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Steamseed Packets — buy ◆238 from Perrin Cole, sell ◆478 to Ysolt in Gulvane, ◆468 to Corin at Vaelmere."]);}});
KETTLE_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"kettledeep",x:b.x,y:20.5,r:1.9,
    label:"Touch copper kettle "+(i+1)+" of seventeen",verb:"TOUCH",
    fn:function(){touchEcho(i)}});
});
clearPoint25(48.5,100.5);clearPoint25(46.5,103.5);clearPoint25(51.5,101.5);
clearPoint25(105.5,100.5);clearPoint25(34.5,101.5);
L.kettlemereUnlocked=kettlemereUnlocked;
L.kettleGate=KETTLE_GATE;
L.kettleEchoes=KETTLE_ECHOES;
L.kettleEchoMask=echoMask;
L.kettleEchoStart=ECHO_START;
L.kettleEchoProgress=echoProgress;
L.kettleEchoLine=echoLine;
L.touchKettleEcho=touchEcho;
L.enterKettleDeep=enterKettleDeep;
L.portalToKettlemere=portalToKettlemere;
L.kind25=KIND25;
})();
