/* Leviathan game script 105 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XXIV — Windowmere, the
   Shore of the Light in the Window, the twenty-fourth shore, in
   the south-east sea between Vharune and Aurelith, past the bell
   water: whatever the fifteenth verse left with a light in the window,
   kept into windowlight terraces, mothfoam paths and
   windowglass pools that hold the last light at noon; the
   Windowward Deep and its sixteen window-lamps, lit
   by curtain-rule — a lamp's light lands two windows down
   and the nearest window stays dark;
   crew shore leave, chapter fifteen; crew personal
   quests, fourteenth chapters, resolving here; a thirteenth
   rematch season against the whole rival roster; and the
   sixteenth verse of the Still Water, answered in
   window order — above first, the light seen from the water, and
   the rest left with a light in the window. Canon held:
   a window-light kept is not a conquest either, and
   Leviathan is still the name sailors give the deep,
   rumored, not proven — answered, never killed. All new
   state rides in P.q.talk / P.q.scenes / items / gear /
   orbs, so LEV2 save codes carry it and old codes load
   unchanged. Chest and pickup indices are appended,
   never moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff24(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle24(){return L.ngCycle?L.ngCycle():0}
/* Windowmere is charted only once the deep has answered
   fifteen times: whatever the crew said they would leave
   with a light in the window has had a tide to become a
   place — in bell water between Vharune and Aurelith
   they have sailed past for years */
function windowmereUnlocked(){
  return flag("windowmereVisited")||flag("stillVerse15Met");
}

/* ---------- new goods: windowfin & lamppear, a window
   supper, sixteenth-keeping gear, keepsakes, cargo, Window Orb - */
function mealUse24(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The window-lit shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.windowfin={name:"Windowfin",icon:"fish",color:"#e8a13a",
  desc:"A windowglass fish from Windowmere's dock, always arriving a breath after you expect it, trailing mothfoam. Bake it into a supper with lamppear, or sell it to Noa Bellamy."};
ITEMS.lamppear={name:"Lamppear",icon:"herb",color:"#f2c8a8",
  desc:"Windowmere windowlight terrace fruit, windowglass as a held note, ripening a day late where the fifteenth verse asked what comes for whoever comes next. A cooking ingredient — it is ready after it is ready, and proud of it."};
ITEMS.windowSupper={name:"Window Supper",icon:"meal",color:"#f2b84a",
  desc:"Restores 300 HP and 118 MP. ATK +23, DEF +21 for 5 minutes. Sera Lindqvist writes the recipe window-light, in windowglass ink, and serves it today exactly as remembered.",
  use:mealUse24(300,118,23,21,5,"Window Supper")};
ITEMS.cargoWindowmere={name:"Mothfoam Seeds",color:"#fff3d8",icon:"shell",
  desc:"Cargo. Windowmere seed packets for windowglass pools nobody has dug yet, labeled in a careful hand with the year after next's weather. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.sixteenthKeepingBlade={slot:"weapon",name:"Sixteenth Keeping Blade",icon:"sword",color:"#f2b84a",atk:92,sockets:3,
  desc:"The Windowward Deep's own blade, kept for whoever lights the sixteen window-lamps together. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the window-light — and everything still with a light in the window around them. ATK +92 · 3 Orb sockets."};
GEAR.windowmereCoat={slot:"armor",name:"Windowmere Coat",icon:"armor",color:"#2a5e6e",def:50,sockets:2,
  desc:"Windowmere window-cloth over riveted linen, sewn for weather that has not happened yet, twice removed, and stronger for the waiting. DEF +50 · 2 Orb sockets."};
GEAR.windowmereCharm={slot:"charm",name:"Windowmere Charm",icon:"charm",color:"#fff3d8",maxHp:38,maxMp:36,atk:2,def:2,
  desc:"A thumb-sized windowglass shell in windowglass glass and amber-glass: 'here be listening — with a light in the window, on purpose.' Max HP +38, Max MP +36, ATK +2, DEF +2."};
GEAR.fifteenthAfternoon={slot:"charm",name:"The Fifteenth Afternoon",icon:"charm",color:"#d8f2e8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, fourteen chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.thirteenthSeasonPennant={slot:"charm",name:"The Thirteenth Season Pennant",icon:"charm",color:"#e8a13a",maxHp:36,maxMp:32,atk:5,def:3,
  desc:"Won against every rival on the board a thirteenth time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +36, Max MP +32, ATK +5, DEF +3."};
GEAR.fourteenthChapter={slot:"charm",name:"The Fourteenth Chapter",icon:"charm",color:"#a8e8d8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, thirteen chapters of personal matters, every choice landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.wrenWindow={slot:"charm",name:"Wren's Homecoming",icon:"charm",color:"#3aa8d8",maxHp:26,maxMp:24,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +26, Max MP +24, ATK +2, DEF +2."};
GEAR.marenWindowAtlas={slot:"charm",name:"Maren's Home Atlas",icon:"charm",color:"#e8a13a",maxHp:24,maxMp:30,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, later, and one window-lit shore in the south-east water between Vharune and Aurelith — charted from inside, with crew. Max HP +24, Max MP +30, ATK +2, DEF +2."};
GEAR.tovaWindowSpring={slot:"charm",name:"Tova's Home Spring",icon:"charm",color:"#b8f2ff",maxHp:30,maxMp:22,atk:2,def:3,
  desc:"Warmth with a light in the window from a window-lit shore, for Frostmere and for the crew. Max HP +30, Max MP +22, ATK +2, DEF +3."};
GEAR.brionyWindowStandard={slot:"charm",name:"Briony's Home Standard",icon:"charm",color:"#f2c85a",maxHp:28,maxMp:24,atk:3,def:2,
  desc:"Announced on a window-lit shore, in sixteen window-lamps and one whole chord: herself, at last, among her crew. Max HP +28, Max MP +24, ATK +3, DEF +2."};
GEAR.odessaWindowBerth={slot:"charm",name:"Odessa's Home Berth",icon:"charm",color:"#c83a4a",maxHp:26,maxMp:26,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a return kept for two ships — one weather, with a light in the window. Max HP +26, Max MP +26, ATK +3, DEF +2."};
GEAR.sixteenthVerse={slot:"charm",name:"The Sixteenth Verse",icon:"charm",color:"#e8a13a",maxHp:72,maxMp:68,atk:11,def:11,
  desc:"Not a trophy. A verse — four notes answered in window order, and the rest left with a light in the window, on purpose. It hums in four notes when the water goes still, and keeps the window-light keeping to itself. Max HP +72, Max MP +68, ATK +11, DEF +11."};
ORBS.window={name:"Window Orb",color:"#e8a13a",spell:"The Sixteenth Keeping",mp:20,
  desc:"Slot it to cast The Sixteenth Keeping (20 MP): everything with a light in the window shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["windowfin","lamppear","windowSupper","cargoWindowmere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.window==null)P.orbsOwned.window=0;
SHOPS.fifteenthVerseInn={title:"THE FIFTEENTH VERSE",
  greet:"Sera Lindqvist sets out six cups, counts them, and leaves the count with a light in the window in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the window-lamps can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:76,name:"Rest until morning",icon:"moon",color:"#e8a13a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:40,name:"Lamppear broth",icon:"meal",color:"#f2b84a",desc:"Restore 70 HP. Something in it is definitely windowfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"lamppear",price:45},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.windowwrightsBothy={title:"THE WINDOWWRIGHT'S BOTHY",
  greet:"Caspar Hale holds a coat up to the light and the light arrives late through it. “Window-cloth, captain. With a light in the window, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — and I keep what Marlow leaves with a light in the window.”",
  entries:[{kind:"gear",id:"windowmereCoat",price:3400},{kind:"gear",id:"windowmereCharm",price:2050},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.noa={title:"NOA BELLAMY — PROVISIONS",
  greet:"Noa Bellamy weighs lamppears against a brass chart-weight, finds the lamppears heavier, and leaves the ledger with a light in the window. “Provisions, potions, mothfoam seeds for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"lamppear",price:43},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoWindowmere",price:228},
           {kind:"sell",id:"windowfin",price:168},{kind:"sell",id:"returnfin",price:136},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoWindowmere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoWindowmere",price:452});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoWindowmere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoWindowmere",price:442});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="windowSupper"}))
  L.recipes.push({meal:"windowSupper",needs:{windowfin:1,lamppear:1}});

/* ---------- geography: Windowmere, the Shore of the Light in the Window,
   in the south-east sea between Vharune and Aurelith, past the bell water, where the fifteenth verse's
   question had a tide to be with a light in the window into a place.
   Windowlight terraces, mothfoam paths, windowglass pools,
   amber-glass roofs. The ellipse is kept its own shore by shallow bell straits against Vharune's south shallows and Aurelith's north beach. -------------------------------------- */
var WINDOW={x:97,y:101,rx:8.5,ry:4.6};
(function carveWindowmere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-WINDOW.x)/WINDOW.rx,ey=(y+.5-WINDOW.y)/WINDOW.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* windowlight terraces north, mothfoam rows southeast and southwest */
  stamp(worldTiles,89,97,15,4,T.IGRASS);
  stamp(worldTiles,87,102,8,4,T.ISAND);
  stamp(worldTiles,99,102,6,4,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-90)/1.5,py=(y+.5-99.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-102)/1.3,qy=(y+.5-104.2)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[104][101]=T.ISAND; /* pool edge */
  stamp(worldTiles,86,100,4,3,T.DOCK);
  stampPath(worldTiles,88,101,97,101,1.1,T.DIRT);
  stampPath(worldTiles,97,101,100,100,1,T.DIRT);
  stampPath(worldTiles,97,101,91,100,1,T.DIRT);
  stampPath(worldTiles,97,101,92,102,1,T.DIRT);
  stampPath(worldTiles,97,101,97,104,1,T.DIRT);
  stampPath(worldTiles,97,101,105,101,1,T.DIRT);
  stampPath(worldTiles,97,101,102,104,1,T.DIRT);
  BUILDINGS.push(
    {x:97,y:97,w:6,h:3,wall:"#f4f6fc",roof:"#3a9d8f",roofD:"#2a7a6e",
     sign:"THE FIFTEENTH VERSE",signBg:"#5e2a4a",awning:"#fff3d8",chimney:true,door:"#5e2a4a"},
    {x:88,y:97,w:6,h:3,wall:"#eef0fa",roof:"#2a5e6e",roofD:"#6e3a62",
     sign:"THE WINDOWWRIGHT'S BOTHY",signBg:"#274a5e",awning:"#f2b84a",door:"#274a5e",tower:true},
    {x:88,y:103,w:6,h:3,wall:"#fdf0dc",roof:"#2a5e6e",roofD:"#6e3a62",
     sign:"NOA'S PROVISIONS",signBg:"#5e3a1e",awning:"#e8a13a",door:"#5e3a1e"});
  for(y=96;y<107;y++)for(x=87;x<108;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* shallow bell straits keep Windowmere its own shore:
     no walking in from Vharune or Aurelith before the
     fifteenth verse — a row along the north through
     Vharune's south shallows and a row along the south
     through Aurelith's north beach, severing neither */
  for(x=91;x<106;x++){worldTiles[96][x]=T.SHALLOW;worldSolid[96][x]=true}
  for(x=91;x<106;x++){worldTiles[106][x]=T.SHALLOW;worldSolid[106][x]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[104,101],[99,100],[90,100],[92,102],[96,101],[96,104],[88,101],[99,103],[100,100],[105,101],[98,100],[100,101],[92,100],[87,103],[95,103],[88,102],[103,99],[103,103],[101,104],[97,100],[89,101],[102,104],[97,102],[89,104],[88,100],[103,102],[104,103],[102,104],[95,103],[88,100]];
  for(y=97;y<105;y++)for(x=88;x<106;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,windowmere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=96;y<107;y++)for(x=84;x<108;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:97,y:100},{x:89,y:101},{x:96,y:103});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:103,y:102,barrel:true},{x:88,y:104,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:88,y:98,s:1.1,windowmere:true},{x:104,y:99,s:1,windowmere:true},
             {x:87,y:102,s:1.05,windowmere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:104,y:103,lean:.16},{x:88,y:100,lean:-.13});
  worldSolid[103][104]=true;worldSolid[100][88]=true;
  SIGNS.push({x:100,y:100,name:"Windowmere Board",lines:[
    "WINDOWMERE — THE WELCOMED-WINDOW SHORE, TWENTY-THIRD SHORE",
    "Inn and windowwright's bothy north, provisions southwest, and the Windowward Deep below the south stones. Mind the window-lamps below: a lamp's light lands two windows down, and the nearest window stays dark. All sixteen lit together opens the Deep.",
    "— J. Marigold, innkeeper. Visitors the deep has answered fourteen times get the good prices. Visitors it hasn't get directions home, with a light in the window."]});
  worldSolid[100][100]=true;
  SIGNS.push({x:98,y:104,name:"Home Stone",lines:[
    "THE THRESHOLD DEEP",
    "Sixteen window-lamps keep the reliquary. A lantern lights two windows down across the window, and their neighbors borrow the light — every light lands two windows down here. Light all sixteen together; the lever by the door re-deals the pattern. Take only what the window-lit shore gives back. The Unlit below keeps what nobody with a light in the window, and the grudge."]});
  worldSolid[104][98]=true;
  worldSolid[104][97]=true;
  function reachable(tx,ty){
    var seen={},q=[[88,101]];seen["88,101"]=1;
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
  [[100,100],[91,100],[92,102],[97,101],[97,104],[105,101],[99,103],[88,103]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(88,tg[0]);cx<=Math.max(88,tg[0]);cx++)
        if(worldTiles[101][cx]!==T.SEA&&worldTiles[101][cx]!==T.SHALLOW)worldSolid[101][cx]=false;
      for(var cy=Math.min(101,tg[1]);cy<=Math.max(101,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].windowmere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[104][97]=true;
  worldSolid[100][100]=true;
  worldSolid[104][98]=true;
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in windowglass ink: in the south-east sea between Vharune and Aurelith, past the bell water, the window current opens for crews the deep has answered fourteen times. Windowmere keeps its window there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint24(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Windowward Deep, below the window stones --- */
var windowMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.windowdeep=windowMap;
MAP_TORCHES.windowdeep=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Windowmere folk ---------- */
addNPC({name:"Sera Lindqvist",role:"Innkeeper · The Fifteenth Verse",x:99,y:100,
  look:{skin:"#e8c49a",hair:"#3a3a6e",bun:true,tunic:"#f2b84a",skirt:"#2a5e6e",apron:"#f4f6fc"},
  lines:["Sera Lindqvist. I keep the inn, the dock ledger, and the fifteenth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Mira Solace counts cups, and leave the count one cup hopeful.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unlit rehearses down there, unlit. I tell them it's the window-lamps settling. Mostly I believe that."]});
addNPC({name:"Caspar Hale",role:"Windowwright · The Windowwright's Bothy",x:90,y:100,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a24",bun:true,headband:"#fff3d8",tunic:"#2a5e6e",skirt:"#6e3a62",apron:"#f7ecd8"},
  lines:["Caspar Hale. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — and I keep what Marlow leaves with a light in the window. Somebody has to mind what stays with a light in the window.",
    "The Sixteenth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the window-lamps keep. Light them together, window to window, two at a time. Earn it properly."]});
addNPC({name:"Noa Bellamy",role:"Provisioner & fisher · Windowmere",x:92,y:102,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#e8a13a",tunic:"#2a5e6e",pants:"#4a4238",satchel:true},
  lines:["Noa Bellamy. Provisions, potions, lamppears from the windowlight terrace, and mothfoam seeds for the trade — Ysolt in Gulvane pays ◆452 a crate and pretends she isn't excited. I leave that in the ledger with a light in the window. She is excited.",
    "Windowfin run windowglass off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Fern Hale",role:"Lantern-runner · Windowmere",x:97,y:101,lantern:true,
  waypoints:[[97,101],[99,101],[97,102],[95,101]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#f2b84a",headband:"#fff3d8",tunic:"#fff3d8",pants:"#5e3a1e"},
  lines:["I'm Fern. I run lamp errands for Sera when the light is right, which is always, because the light here has a schedule and no gardener. Caspar is my uncle. She says the window-lamps are a lock the window-lit shore picks.",
    "A lamp lights two windows down, captain, and the nearest window stays dark — every light lands two windows down, that's the rule of the house. Light all sixteen together and the reliquary opens. When it does, something below stands up. Don't tell Sera I said that."]});

/* ---------- Windowmere & Deep foes and treasure (appended) - */
var KIND24={
  windowclamp:{hp:420,xp:238,gold:[168,238],name:"Windowclamp"},
  windowwraith:{hp:400,xp:242,gold:[172,242],name:"Window Wraith"},
  windowbrute:{hp:840,xp:312,gold:[238,312],name:"Windowmere Brute"},
  unlit:{hp:2780,xp:2080,gold:[2650,2950],name:"The Unlit"}
};
function addKind24(kind,map,x,y,scale){
  var base=(kind==="windowwraith"||kind==="unlit")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND24[kind].hp*(scale||1));
  return e;
}
addKind24("windowclamp","world",103,98,1.25);
addKind24("windowwraith","world",88,98,1.25);
addKind24("windowbrute","world",87,105,1.4);
addKind24("windowwraith","windowdeep",8,10,1.3);
addKind24("windowwraith","windowdeep",35,10,1.3);
addKind24("windowclamp","windowdeep",16,20,1.35);
addKind24("windowclamp","windowdeep",27,20,1.35);
addKind24("windowbrute","windowdeep",21,13,1.5);
var windowmereBoss=addKind24("unlit","windowdeep",21,6,2.4);
addChest("world",87,98,{gold:900},"Windowmere coffer");
addChest("world",103,104,{item:"elixir",amount:1},"Home cache");
addChest("windowdeep",5,7,{gold:950},"Home offering coffer");
addChest("windowdeep",38,7,{gold:950},"Home offering coffer");
addChest("windowdeep",18,4,{gear:"sixteenthKeepingBlade"},"Window reliquary");
addChest("windowdeep",21,3,{orb:"window"},"The window reliquary");
addPickup("lamppear","world",101,102,2);
addPickup("lamppear","world",89,101,2);
addPickup("potion","windowdeep",12,20,1);
addPickup("tonic","windowdeep",31,20,1);
addPickup("lamppear","windowdeep",21,18,1);
clearPoint24(87,98);clearPoint24(103,104);

/* ---------- landing, the return-current gate, doors -------- */
LANDINGS.push({id:"windowmere",label:"Land at Windowmere",verb:"LAND",
  x:88.5,y:101.5,dir:"right",shipX:85.5,shipY:102.5,heading:Math.PI,music:.8,
  toast:"Ashore at Windowmere",sub:"Windowlight terraces, mothfoam paths, and one lit window in every house."});
var _shipLocation24=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,85.5,102.5)<3)
    return"Moored at the Windowmere landing";
  return _shipLocation24();
};
/* the window current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Frostmere and Cindermere roads open around it, so no earlier voyage is
   fenced */
var WINDOW_GATE={x:97,y:101,rx:7.8,ry:5.2,tier:24,name:"Windowmere",
  why:"The window current sets her back like a curtain drawn against the tide. Between Vharune and Aurelith the chart is blank until the deep has answered fifteen times — the fifteenth verse leaves this shore with a light in the window, and only for a crew that has heard it."};
var _updateSailing24=updateSailing;
updateSailing=function(dt){
  _updateSailing24(dt);
  if(windowmereUnlocked()||(window.__shoreUp&&!__shoreUp("windowmere"))||P.mode!=="sail")return;
  var dx=(ship.x-WINDOW_GATE.x)/WINDOW_GATE.rx;
  var dy=(ship.y-WINDOW_GATE.y)/WINDOW_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-WINDOW_GATE.y,ship.x-WINDOW_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(WINDOW_GATE.x+Math.cos(a)*WINDOW_GATE.rx,84.5,107.5);
      var by=clamp(WINDOW_GATE.y+Math.sin(a)*WINDOW_GATE.ry,95.5,107.5);
      var ex=(bx-WINDOW_GATE.x)/WINDOW_GATE.rx,ey=(by-WINDOW_GATE.y)/WINDOW_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt24=landAt;
landAt=function(sp){
  if(sp.id==="windowmere"&&!windowmereUnlocked()){
    showDialogue("Windowmere, the Shore of the Light in the Window",[
      "The window current sets the Gullwing back like a windowglass being with a light in the window. Somewhere in the south-east water between Vharune and Aurelith there is a shore the chart politely omits — Maren's window-lit margin for it is blank, for now.",
      "“Fifteenth-verse water, captain,” Wren says. “Answer the Still Water in window order, and whatever we keep a return becomes a place. Not before.”"]);
    return;
  }
  _landAt24(sp);
  if(sp.id==="windowmere")setTimeout(function(){
    if(!flag("windowmereVisited")){
      setFlag("windowmereVisited");gainXp(80,P.x,P.y);
      toast("WINDOWMERE — TWENTY-THIRD SHORE","An inn, a windowwright's bothy, provisions, and the Windowward Deep below.",6200);
      scene([
        {who:"Windowmere, the Shore of the Light in the Window",text:"Window terraces holding the light in windowglass and amber-glass, windowglass pools holding stars at noon, lamppears on the terrace wall — and below the south stones, a door the window-lit shore keeps knocking on, politely, since the fifteenth verse came back with a question about after after."},
        {who:"Ser Briony Hart",text:"In the south-east sea between Vharune and Aurelith, past the bell water, exactly where the keeping of the window-light said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore — and now the window-lit shore, captain, in sight of Vharune's bells and Aurelith's first light. The chart is learning to keep its windows."},
        {who:"Wren Halloway",text:"Twenty-four shores. And this one only exists because the deep asked us what we would leave with a light in the window, and waited for the answer to become a place — in water we've sailed past for years. Together, as always. Eat before the dungeon — this shore's rule travels with a light in the window."}],
        function(){updateObjective()});
    }
  },750);
};
function enterWindowDeep(){
  if(!windowmereUnlocked()){
    showDialogue("The Windowward Deep",[
      "The door below the south stones is shut the way a windowglass shuts — gradually, and then completely. This is fifteenth-verse water, captain: answer the Still Water in window order, and the window-lit shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="windowdeep";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredWindow")){
      setFlag("enteredWindow");gainXp(76,P.x,P.y);
      toast("THE THRESHOLD DEEP","Sixteen window-lamps, windowglass water, and an Unlit keeping what nobody with a light in the window.",6000);
      setTimeout(function(){scene([
        {who:"The Windowward Deep",text:"A hall below the windowlight terrace, sixteen window-lamps standing in still air — windowglass shells in a row, each holding a note the shore remembers — and at the far end, a windowglass brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Sixteen window-lamps, captain, and a herald's warning for them: a lamp's light lands two windows down, and the nearest window stays dark. Light all sixteen together and the reliquary opens. So does the Unlit. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the window-lit shore. Because the kept-after-next ones were getting predictable. Together, as always — and mind the water. The water minds back, in windowglass."}])},700);
    }else toast("The Windowward Deep","The window-lamps have rearranged themselves. Politely, but with a light in the window.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitWindowDeep(){
  fadeSwap(function(){
    P.map="world";P.x=96.5;P.y=103.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Windowmere's windowlight terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the sixteen window-lamps: a curtain-rule, not an
   order. Ringing a lamp toggles it and the lamps two
   windows down on either side — its light lands two
   windows away, and the nearest windows stay dark, the
   way a light left in a window is for whoever is still
   two doors from home. Light all sixteen together and
   the reliquary opens. The starting pattern is dealt by
   ringing lamps 4, 7 and 10 from all-lit, so it is
   always solvable by ringing those same three; the lever
   by the door re-deals it. No penalty, no way to be
   stuck. The lit mask rides q.talk as one number. */
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174,1318,1396,1568,1760,1975];
var WINDOW_ECHOES=[];
for(var ei=0;ei<16;ei++)WINDOW_ECHOES.push({x:9.8+ei*1.45});
function echoToggleMask(i){
  /* the curtain rule: ringing a window-lamp toggles it and
     the lamps two windows down on either side — its light
     lands two windows away, and the nearest windows stay
     dark, the way a light left in a window is for whoever
     is still two doors from home */
  var m=0;
  [i,i-2,i+2].forEach(function(j){
    if(j>=0&&j<16)m|=(1<<j);
  });
  return m;
}
var ECHO_START=(function(){
  var m=(1<<16)-1;
  [3,6,9].forEach(function(i){m^=echoToggleMask(i)});
  return m;
})();
function echoMask(){
  /* split across two talk counters: save codes clamp each
     counter to 999, and a 16-bit mask would not survive */
  var n=(Math.round(num("#echoWindowLo"))&255)|((Math.round(num("#echoWindowHi"))&255)<<8);
  return (n>0&&n<(1<<16))?n:ECHO_START;
}
function setEchoMask(m){
  setNum("#echoWindowLo",m&255);setNum("#echoWindowHi",(m>>8)&255);
}
function echoProgress(){
  var m=echoMask(),c=0;
  for(var i=0;i<16;i++)if(m&(1<<i))c++;
  return c;
}
function echoLine(){
  return echoProgress()+" / 16 window-lamps lit"+
    " — a lantern lights two windows down, and their neighbors borrow the light";
}
function touchEcho(i){
  if(flag("echoesWindowDone")){
    showDialogue("The sixteen window-lamps",["All sixteen stand lit together, window to window, two at a time, and the window-lit shore braids through them companionably now. The sixteenth keeping, for once, is settled — with a light in the window, on purpose."]);
    return;
  }
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[Math.min(15,i+2)],1.1,"sine",.07,null,.08);
  noiseSfx(.3,.04,1600);
  var m=echoMask()^echoToggleMask(i);
  setEchoMask(m);restoreMp(4);
  [i,i-2,i+2].forEach(function(j){
    if(j<0||j>15)return;
    spawnBurst(WINDOW_ECHOES[j].x,20.5,(m&(1<<j))?"#f2b84a":"#e88ab0",22,2.1,.9,.09,-1.2);
  });
  if(m!==((1<<16)-1)){
    toast("Lantern "+(i+1)+" lights two windows down",
      echoLine()+". Light all sixteen together, captain — work the pairs, and mind the neighbors.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesWindowDone");gainXp(250,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Windowward Deep",text:"Sixteen lanterns, lit together, window to window, two at a time across the window — no one of them lit alone. The still air braids through them in one whole sixteenth keeping, and the windowglass brightness at the far end of the hall stands up with it, unlit-straight."},
    {who:"The Unlit",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNWINDOWD. WHO COMES INTO THE INSIDE OF THE FIFTEENTH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in sixteen window-lamps! Captain — together, like always! The window reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNWINDOWD","Stand together, captain. Mind the keeping of the window-light.",6400)});
}
/* the home door between the kept-after-next shore and the
   window-lit shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the windowglass */
function portalToWindowmere(){
  if(!windowmereUnlocked()){
    showDialogue("Windowmere, the Shore of the Light in the Window",[
      "The windowglass light in the window stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a fifteenth verse.",
      "Answer the Still Water in kept-return order, captain, and sail the window current in the south-east water between Vharune and Aurelith. Then the windowglass will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=88.5;P.y=101.5;P.dir="right";clickTarget=null;
    ship.x=85.5;ship.y=102.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("windowmereVisited"))setFlag("windowmereVisited");
    toast("Windowmere, the Shore of the Light in the Window","The windowlight terraces were listening for you, specifically. In the keeping of the window-light, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToWindowmere24(){
  if(!flag("homemereVisited")&&!flag("stillVerse13Met")){
    showDialogue("Homemere, the Shore of the Light in the Window",[
      "The windowglass light in the window stones leans toward a shore the chart shows now: Homemere, twenty-second shore, far south-east across the chart.",
      "Sail there first, captain — answer the fifteenth verse, then the window current between Vharune and Aurelith. After that, windowglass and threshold will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=18.5;P.y=70.5;P.dir="left";clickTarget=null;
    ship.x=2.5;ship.y=71.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Homemere, the Shore of the Light in the Window","Duskglass and window keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:96.5,y:104.5,r:2.4,label:"Enter the Windowward Deep",verb:"ENTER",fn:enterWindowDeep},
  {map:"windowdeep",x:22.5,y:30.4,r:2.4,label:"Climb back to Windowmere",verb:"LEAVE",fn:exitWindowDeep},
  {map:"windowdeep",x:22.5,y:24.5,r:2,label:"Read the home tablet",verb:"READ",fn:function(){
    showDialogue("Home Tablet",["'WE KEPT THE KEEPING OF THE WINDOWCOMING IN THRESHOLD-LANTERNS SO THE SHORE WOULD REMEMBER WHAT THE FOURTEENTH VERSE ASKED. A LANTERN ANSWERS ITS MIRROR ACROSS THE THRESHOLD, AND THEIR NEIGHBORS BORROW THE LIGHT. LIGHT ALL FIFTEEN TOGETHER. TAKE ONLY WHAT THE WELCOMED-WINDOW SHORE GIVES BACK.'",
      "Underneath, in a lantern-runner's careful hand: '— every light lands two windows down here. that is the whole lock, and the whole key. it hums at the edges, for whoever comes next. — T.A.'"])}},
  {map:"windowdeep",x:19.5,y:27.5,r:2.2,label:"Let the sixteen window-lamps go quiet",verb:"RESET",fn:function(){
    if(flag("echoesWindowDone")){
      showDialogue("The sixteen window-lamps",["All sixteen stand lit together. The lever, wisely, declines to restart a settled sixteenth keeping."]);
      return;
    }
    setEchoMask(ECHO_START);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The window-lamps re-deal themselves","The starting pattern again, captain: a lantern lights two windows down, and their neighbors borrow the light. All sixteen together opens the Deep.",4600);
    updateObjective();
  }},
  {map:"world",x:104.5,y:101.5,r:2.3,label:"Step through to Windowmere",verb:"STEP IN",fn:portalToWindowmere24},
  {map:"world",x:19.5,y:70.5,r:2.3,label:"Step through to Windowmere, the Shore of the Light in the Window",verb:"STEP IN",fn:portalToWindowmere},
  {map:"world",x:87.5,y:101.5,r:2.3,label:"Fish from the Windowmere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:84,y:101.5,zone:"windowmere",label:"Fish from the Windowmere dock"})}},
  {map:"world",x:99.5,y:103.5,r:2.3,label:"Cook at the Windowmere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Windowmere terrace fire")}},
  {map:"world",x:100.5,y:100.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Windowmere",
      L.cargo?L.cargo.lines().concat(["Mothfoam Seeds — buy ◆215 from Noa Bellamy, sell ◆425 to Ysolt in Gulvane, ◆415 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Mothfoam Seeds — buy ◆215 from Noa Bellamy, sell ◆425 to Ysolt in Gulvane, ◆415 to Corin at Vaelmere."]);}});
WINDOW_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"windowdeep",x:b.x,y:20.5,r:1.9,
    label:"Ring window-lamp "+(i+1)+" of sixteen",verb:"RING",
    fn:function(){touchEcho(i)}});
});
clearPoint24(100.5,100.5);clearPoint24(99.5,103.5);clearPoint24(104.5,101.5);
clearPoint24(19.5,70.5);clearPoint24(87.5,101.5);
L.windowmereUnlocked=windowmereUnlocked;
L.windowGate=WINDOW_GATE;
L.windowEchoes=WINDOW_ECHOES;
L.windowEchoMask=echoMask;
L.windowEchoStart=ECHO_START;
L.windowEchoProgress=echoProgress;
L.windowEchoLine=echoLine;
L.touchWindowEcho=touchEcho;
L.enterWindowDeep=enterWindowDeep;
L.portalToWindowmere=portalToWindowmere;
L.kind24=KIND24;
})();
