/* Leviathan game script 140 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XXXI — Hookmere, the
   Shore of What Was Left Hanging, the thirty-first shore, in the
   east water beyond Vesperine and Tablemere, past
   the old chart's edge: whatever the
   twenty-second verse left hanging by the door for whoever comes in
   dripping after, kept into oilskin terraces, brinefoam
   paths and brineglass pools that hold dawn at noon; the
   Hookward Deep and its twenty-three door-hooks, turned by
   hook-rule — a tread here is felt five hooks back and seven
   hooks on, and the nearest hooks keep their counsel; crew
   shore leave, chapter twenty-two; crew personal quests,
   twenty-first chapters, resolving here; a twentieth rematch
   season against the whole rival roster; and the
   twenty-third verse of the Still Water, answered in hook
   order — above first, the hook over the lintel before the
   weather, and the rest left hanging by the door. Canon held: a hook
   left ready is not a conquest either, and Leviathan is still
   the name sailors give the deep, rumored, not proven —
   answered, never killed. All new state rides in P.q.talk /
   P.q.scenes / items / gear / orbs, so LEV2 save codes
   carry it and old codes load unchanged. Chest and pickup
   indices are appended, never moved.
   — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff31(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle31(){return L.ngCycle?L.ngCycle():0}
/* Hookmere is charted only once the deep has answered
   twenty-two times: whatever the crew said they would leave
   hanging by the door has had a tide to become a
   place — in east water beyond Vesperine and Tablemere
   past the old chart's edge */
function hookmereUnlocked(){
  return flag("hookmereVisited")||flag("stillVerse22Met");
}

/* ---------- new goods: hookfin & brineplum, a hook
   supper, twenty-third-keeping gear, keepsakes, cargo, Hook Orb - */
function mealUse31(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The hook shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.hookfin={name:"Hookfin",icon:"fish",color:"#2f8a76",
  desc:"A sea-green fish from Hookmere's dock, always slipping in a breath after you expect it, trailing brinefoam, as if through a door left ajar. Bake it into a supper with brineplum, or sell it to Greta Vale."};
ITEMS.brineplum={name:"Brineplum",icon:"herb",color:"#f2c8a8",
  desc:"Hookmere hooklight terrace fruit, sea-green as a held note, ripening on the brine side of the wall where the twenty-second verse asked what to leave hanging by the door. A cooking ingredient — it is ready when the door is, and proud of it."};
ITEMS.hookSupper={name:"Hook Supper",icon:"meal",color:"#e8d8a8",
  desc:"Restores 450 HP and 185 MP. ATK +32, DEF +30 for 5 minutes. Maud Harrow writes the recipe in sea-green ink, hook left ready first, and serves it for whoever comes in dripping.",
  use:mealUse31(450,185,32,30,5,"Hook Supper")};
ITEMS.cargoHookmere={name:"Brass Hook Crates",color:"#fff3d8",icon:"shell",
  desc:"Cargo. Hookmere brass hook crates for coats nobody has hung yet, hemmed in a careful hand with next year's weather in the stitching. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.twentythirdKeepingBlade={slot:"weapon",name:"Twenty-third Keeping Blade",icon:"sword",color:"#e8d8a8",atk:126,sockets:3,
  desc:"The Hookward Deep's own blade, kept for whoever lights the twenty-three door-hooks together. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the unlatched door, keeping of the step, keeping of the mat — and everything still left hanging by the door around them. ATK +126 · 3 Orb sockets."};
GEAR.hookmereCoat={slot:"armor",name:"Hookmere Coat",icon:"armor",color:"#5e4a3a",def:74,sockets:2,
  desc:"Hookmere hook-cloth over riveted oilskin, sewn for weather that has not happened yet, and stronger for the waiting with the hook left ready. DEF +74 · 2 Orb sockets."};
GEAR.hookmereCharm={slot:"charm",name:"Hookmere Charm",icon:"charm",color:"#fff3d8",maxHp:50,maxMp:48,atk:2,def:2,
  desc:"A thumb-sized sea-green door-hook in sea-green and sandstone: 'here be listening — left hanging by the door, on purpose.' Max HP +50, Max MP +48, ATK +2, DEF +2."};
GEAR.twentysecondAfternoon={slot:"charm",name:"The Twenty-second Afternoon",icon:"charm",color:"#d8e4f4",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, twenty-two chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.twentiethSeasonPennant={slot:"charm",name:"The Twentieth Season Pennant",icon:"charm",color:"#2f8a76",maxHp:36,maxMp:32,atk:5,def:3,
  desc:"Won against every rival on the board a twentieth time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +36, Max MP +32, ATK +5, DEF +3."};
GEAR.twentyfirstChapter={slot:"charm",name:"The Twenty-first Chapter",icon:"charm",color:"#b8d0f0",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, twenty-one chapters of personal matters, every choice landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.wrenHook={slot:"charm",name:"Wren's Hook Welcome",icon:"charm",color:"#3aa8d8",maxHp:26,maxMp:24,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +26, Max MP +24, ATK +2, DEF +2."};
GEAR.marenHookAtlas={slot:"charm",name:"Maren's Hook Atlas",icon:"charm",color:"#2f8a76",maxHp:24,maxMp:30,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, later, and one hook shore in the east water beyond Vesperine and Tablemere, past the old chart's edge — charted from inside, with crew. Max HP +24, Max MP +30, ATK +2, DEF +2."};
GEAR.tovaHookSpring={slot:"charm",name:"Tova's Hook Spring",icon:"charm",color:"#b8f2ff",maxHp:30,maxMp:22,atk:2,def:3,
  desc:"Warmth left hanging by the door from a hook shore, for Frostmere and for the crew. Max HP +30, Max MP +22, ATK +2, DEF +3."};
GEAR.brionyHookStandard={slot:"charm",name:"Briony's Hook Standard",icon:"charm",color:"#f2c85a",maxHp:28,maxMp:24,atk:3,def:2,
  desc:"Announced on a hook shore, in twenty-three door-hooks and one whole chord: herself, at last, among her crew. Max HP +28, Max MP +24, ATK +3, DEF +2."};
GEAR.odessaHookBerth={slot:"charm",name:"Odessa's Hook Berth",icon:"charm",color:"#c83a4a",maxHp:26,maxMp:26,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a return kept for two ships — one weather, left hanging by the door. Max HP +26, Max MP +26, ATK +3, DEF +2."};
GEAR.twentythirdVerse={slot:"charm",name:"The Twenty-third Verse",icon:"charm",color:"#2f8a76",maxHp:104,maxMp:100,atk:18,def:18,
  desc:"Not a trophy. A verse — four notes answered in hook order, and the rest left hanging by the door, on purpose. It hums in four notes when the water goes still, and keeps the hook draught keeping to itself. Max HP +104, Max MP +100, ATK +18, DEF +18."};
ORBS.hook={name:"Hook Orb",color:"#2f8a76",spell:"The Twenty-third Keeping",mp:25,
  desc:"Slot it to cast The Twenty-third Keeping (25 MP): everything left hanging by the door shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["hookfin","brineplum","hookSupper","cargoHookmere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.hook==null)P.orbsOwned.hook=0;
SHOPS.twentysecondVerseInn={title:"THE TWENTY-SECOND VERSE",
  greet:"Maud Harrow sets out six cups, counts them, and leaves the hook left ready in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the door-hooks can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:94,name:"Rest until morning",icon:"moon",color:"#2f8a76",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:46,name:"Brineplum broth",icon:"meal",color:"#e8d8a8",desc:"Restore 70 HP. Something in it is definitely hookfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"brineplum",price:52},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.hookwrightsBothy={title:"THE HOOKWRIGHT'S BOTHY",
  greet:"Otto Harrow holds a coat up to the light and the light comes through it sideways, as through a door ajar. “Hook-cloth, captain. Left on the hook, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned, Marlow keeps what Joss leaves home, Caspar keeps what Marlow leaves window-lit, Amos keeps what Caspar leaves warm, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step, Ezra keeps what Barnaby leaves on the mat — and I keep what Ezra leaves hanging by the door.”",
  entries:[{kind:"gear",id:"hookmereCoat",price:5300},{kind:"gear",id:"hookmereCharm",price:3200},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.greta={title:"GRETA VALE — PROVISIONS",
  greet:"Greta Vale weighs brineplums against a brass chart-weight, finds the brineplums heavier, and leaves the ledger by the swept hook. “Provisions, potions, brass hook crates for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"brineplum",price:48},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoHookmere",price:336},
           {kind:"sell",id:"hookfin",price:256},{kind:"sell",id:"matfin",price:244},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoHookmere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoHookmere",price:672});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoHookmere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoHookmere",price:660});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="hookSupper"}))
  L.recipes.push({meal:"hookSupper",needs:{hookfin:1,brineplum:1}});

/* ---------- geography: Hookmere, the Shore of What Was
   Left Hanging, in the east water beyond Vesperine and
   Tablemere, past the old chart's edge, where the twenty-second
   verse's question had a tide to become a place. Hooklight
   terraces, brinefoam paths, brineglass pools, oilskin-thatch
   roofs. The world grows east for it — MW 148 to 166, chart
   and save clamp with it; every older coordinate is unmoved.
   The ellipse keeps its own shore in new water, clear of Vesperine's dusk west, Tablemere's linenlight
   southwest and the Cindermere Coast's ember water south,
   with open sea east past the old chart's edge. --------------------------------------------------- */
var HOOK={x:157,y:62,rx:8.5,ry:4.6};
(function carveHookmere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-HOOK.x)/HOOK.rx,ey=(y+.5-HOOK.y)/HOOK.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* oilskin hook terraces north, brinefoam rows southeast and southwest */
  stamp(worldTiles,149,58,13,4,T.IGRASS);
  stamp(worldTiles,148,63,7,4,T.ISAND);
  stamp(worldTiles,159,63,3,2,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-163)/1.3,py=(y+.5-64.5)/.6;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-149)/1.5,qy=(y+.5-66.5)/.7;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[65][161]=T.ISAND; /* pool edge */
  stamp(worldTiles,155,55,4,3,T.DOCK);
  /* the hook channel: open water south of Hookmere, between
     its south stones and the ember water, so the
     shore is sailed to, never walked to */
  for(x=149;x<=163;x++){worldTiles[67][x]=T.SEA;worldSolid[67][x]=true}
  stampPath(worldTiles,156,57,157,62,1.1,T.DIRT);
  stampPath(worldTiles,157,62,160,61,1,T.DIRT);
  stampPath(worldTiles,157,62,151,61,1,T.DIRT);
  stampPath(worldTiles,157,62,152,63,1,T.DIRT);
  stampPath(worldTiles,157,62,157,65,1,T.DIRT);
  stampPath(worldTiles,157,62,162,62,1,T.DIRT);
  stampPath(worldTiles,157,62,161,64,1,T.DIRT);
  BUILDINGS.push(
    {x:157,y:58,w:6,h:3,wall:"#fdf6ec",roof:"#1f5e52",roofD:"#17473e",
     sign:"THE TWENTY-SECOND VERSE",signBg:"#17473e",awning:"#fff3d8",chimney:true,door:"#17473e"},
    {x:148,y:58,w:6,h:3,wall:"#f2f4e4",roof:"#3a7a68",roofD:"#6e4220",
     sign:"THE HOOKWRIGHT'S BOTHY",signBg:"#4a5e2a",awning:"#e8d8a8",door:"#4a5e2a",tower:true},
    {x:148,y:64,w:6,h:3,wall:"#fdf0dc",roof:"#7a5a3a",roofD:"#5e4226",
     sign:"GRETA'S PROVISIONS",signBg:"#5e3a1e",awning:"#2f8a76",door:"#5e3a1e"});
  for(y=55;y<67;y++)for(x=148;x<165;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* open water lies west toward Vesperine and south toward
     the Cindermere Coast, and the hook current keeps the shore until
     the twenty-second verse — earlier voyages sail around it
     freely, through the north water or south past the
     brineglass pools */
  /* a shallow brine strait down the east side keeps Hookmere
     its own shore: no walking in from the old chart's edge
     before the twenty-second verse, and the west water stays
     open toward Vesperine; a matching strait east keeps the
     open sea its own */
  for(y=57;y<=65;y++){worldTiles[y][164]=T.SHALLOW;worldSolid[y][164]=true}
  for(y=57;y<=67;y++){worldTiles[y][147]=T.SHALLOW;worldSolid[y][147]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[163,62],[159,61],[150,61],[152,63],[156,62],[156,65],[148,62],[159,64],[160,61],[163,62],[158,61],[160,62],[152,61],[149,64],[155,64],[148,63],[163,60],[163,64],[161,65],[157,61],[149,62],[162,65],[157,63],[149,65],[148,61],[163,63],[163,64],[162,65],[155,64],[148,61]];
  for(y=58;y<66;y++)for(x=148;x<165;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,hookmere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=55;y<67;y++)for(x=147;x<165;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:157,y:61},{x:149,y:62},{x:156,y:64});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:160,y:63,barrel:true},{x:148,y:65,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:148,y:59,s:1.1,hookmere:true},{x:162,y:59,s:1,hookmere:true},
             {x:148,y:63,s:1.05,hookmere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:162,y:64,lean:.16},{x:148,y:61,lean:-.13});
  worldSolid[64][162]=true;worldSolid[61][148]=true;
  SIGNS.push({x:160,y:61,name:"Hookmere Board",lines:[
    "HOOKMERE — THE SHORE OF WHAT WAS LEFT HANGING, THIRTY-FIRST SHORE",
    "Inn and hookwright's bothy north, provisions southwest, and the Hookward Deep below the south stones. Mind the door-hooks below: a tread here is felt five hooks back and seven hooks on, and the nearest hooks keep their counsel. All twenty-three lit together opens the Deep.",
    "— M. Harrow, innkeeper. Visitors the deep has answered twenty-two times get the good prices. Visitors it hasn't get directions home, and a hook for their coat while they listen."]});
  worldSolid[61][160]=true;
  SIGNS.push({x:158,y:65,name:"Hook Stone",lines:[
    "THE HOOKWARD DEEP",
    "Twenty-three door-hooks keep the reliquary. A tread here is felt five hooks back and seven hooks on, and the nearest hooks keep their counsel — a hook is for whoever comes in dripping. Light all twenty-three together; the lever by the door re-deals the pattern. Take only what the hook shore gives back. The Unhung below keeps what nobody left hanging by the door, and the grudge."]});
  worldSolid[65][158]=true;
  worldSolid[65][157]=true;
  function reachable(tx,ty){
    var seen={},q=[[156,57]];seen["156,57"]=1;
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
  [[160,61],[151,61],[152,63],[157,62],[157,65],[161,62],[159,64],[148,63]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(157,tg[0]);cx<=Math.max(157,tg[0]);cx++)
        if(worldTiles[62][cx]!==T.SEA&&worldTiles[62][cx]!==T.SHALLOW)worldSolid[62][cx]=false;
      for(var cy=Math.min(62,tg[1]);cy<=Math.max(62,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].hookmere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[65][157]=true;
  worldSolid[61][160]=true;
  worldSolid[65][158]=true;
  for(y=57;y<=65;y++){worldTiles[y][164]=T.SHALLOW;worldSolid[y][164]=true}
  for(y=57;y<=67;y++){worldTiles[y][147]=T.SHALLOW;worldSolid[y][147]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in sea-green ink: in the east water beyond Vesperine and Tablemere, past the old chart's edge, the hook current opens for crews the deep has answered twenty-two times. Hookmere keeps the hook left ready there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint31(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Hookward Deep, below the hook stones --- */
var hookMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.hookdeep=hookMap;
MAP_TORCHES.hookdeep=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Hookmere folk ---------- */
addNPC({name:"Maud Harrow",role:"Innkeeper · The Twenty-second Verse",x:159,y:61,
  look:{skin:"#e8c49a",hair:"#3a3a6e",bun:true,tunic:"#e8d8a8",skirt:"#2a5e6e",apron:"#f4f6fc"},
  lines:["Maud Harrow. I keep the inn, the dock ledger, and the twenty-second verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Odette Lark counts cups, and leave the hook left ready hopeful.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unhung rehearses down there, unhung. I tell them it's the door-hooks settling on their treads. Mostly I believe that."]});
addNPC({name:"Otto Harrow",role:"Hookwright · The Hookwright's Bothy",x:150,y:61,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a28",bun:true,headband:"#fff3d8",tunic:"#2a5e6e",skirt:"#6e3a62",apron:"#f7ecd8"},
  lines:["Otto Harrow. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step, Ezra keeps what Barnaby leaves on the mat — and I keep what Ezra leaves hanging by the door. Somebody has to mind what waits out of the rain.",
    "The Twenty-third Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the door-hooks keep. Light them together, door to door, five back and seven on at a time. Earn it properly."]});
addNPC({name:"Greta Vale",role:"Provisioner & fisher · Hookmere",x:152,y:63,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#2f8a76",tunic:"#2a5e6e",pants:"#4a4238",satchel:true},
  lines:["Greta Vale. Provisions, potions, brineplums from the hooklight terrace, and brass hook crates for the trade — Ysolt in Gulvane pays ◆672 a crate and pretends she isn't excited. I leave that in the ledger by the hook door. She is excited.",
    "Hookfin run sea-green off this dock — always slipping in a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Ned Harrow",role:"Hook-runner · Hookmere",x:157,y:62,lantern:true,
  waypoints:[[157,62],[159,62],[157,63],[155,62]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#e8d8a8",headband:"#fff3d8",tunic:"#fff3d8",pants:"#5e3a1e"},
  lines:["I'm Ned. I run hook errands for Maud when the treads are right, which is always, because the doors here have a schedule and no keeper. Otto is my father. He says the door-hooks are a lock the hook shore picks.",
    "A knock here is answered five hooks back and seven hooks on down, captain, and the nearest hooks keep their counsel — that's the rule of the house. Light all twenty-three together and the reliquary opens. When it does, something below stands up. Don't tell Maud I said that."]});

/* ---------- Hookmere & Deep foes and treasure (appended) - */
var KIND31={
  hookclamp:{hp:690,xp:366,gold:[268,366],name:"Hookclamp"},
  hookwraith:{hp:670,xp:372,gold:[272,372],name:"Hook Wraith"},
  hookbrute:{hp:1380,xp:478,gold:[372,478],name:"Hookmere Brute"},
  unhung:{hp:4450,xp:3200,gold:[4100,4520],name:"The Unhung"}
};
function addKind31(kind,map,x,y,scale){
  var base=(kind==="hookwraith"||kind==="unhung")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND31[kind].hp*(scale||1));
  return e;
}
addKind31("hookclamp","world",160,58,1.25);
addKind31("hookwraith","world",162,63,1.25);
addKind31("hookbrute","world",148,66,1.4);
addKind31("hookwraith","hookdeep",8,10,1.3);
addKind31("hookwraith","hookdeep",35,10,1.3);
addKind31("hookclamp","hookdeep",16,20,1.35);
addKind31("hookclamp","hookdeep",27,20,1.35);
addKind31("hookbrute","hookdeep",21,13,1.5);
var hookmereBoss=addKind31("unhung","hookdeep",21,6,2.4);
addChest("world",154,59,{gold:1500},"Hookmere coffer");
addChest("world",160,64,{item:"elixir",amount:1},"Hook cache");
addChest("hookdeep",5,7,{gold:1440},"Hook offering coffer");
addChest("hookdeep",38,7,{gold:1440},"Hook offering coffer");
addChest("hookdeep",18,4,{gear:"twentythirdKeepingBlade"},"Hook reliquary");
addChest("hookdeep",21,3,{orb:"hook"},"The hook reliquary");
addPickup("brineplum","world",161,63,2);
addPickup("brineplum","world",149,63,2);
addPickup("potion","hookdeep",12,20,1);
addPickup("tonic","hookdeep",31,20,1);
addPickup("brineplum","hookdeep",21,18,1);
clearPoint31(149,59);clearPoint31(160,64);

/* ---------- landing, the return-current gate, doors -------- */
LANDINGS.push({id:"hookmere",label:"Land at Hookmere",verb:"LAND",
  x:156.5,y:57.5,dir:"down",shipX:156.5,shipY:54.5,heading:Math.PI,music:.8,
  toast:"Ashore at Hookmere",sub:"Hooklight terraces, brinefoam paths, and one hook left ready at every house."});
var _shipLocation31=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,156.5,54.5)<3)
    return"Moored at the Hookmere landing";
  return _shipLocation31();
};
/* the hook current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Vesperine, Tablemere and
   Embermere roads open around it — west water, east
   strait and south channel — so no earlier voyage is
   fenced */
var HOOK_GATE={x:153,y:60,rx:6.8,ry:4.8,tier:31,name:"Hookmere",
  why:"The hook current sets her back like a coat on a hook. Past the old chart's edge the chart is blank until the deep has answered twenty-two times — the twenty-second verse leaves this shore with the hook left ready, and only for a crew that has heard it."};
var _updateSailing31=updateSailing;
updateSailing=function(dt){
  _updateSailing31(dt);
  if(hookmereUnlocked()||(window.__shoreUp&&!__shoreUp("hookmere"))||P.mode!=="sail")return;
  var dx=(ship.x-HOOK_GATE.x)/HOOK_GATE.rx;
  var dy=(ship.y-HOOK_GATE.y)/HOOK_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-HOOK_GATE.y,ship.x-HOOK_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(HOOK_GATE.x+Math.cos(a)*HOOK_GATE.rx,146.5,163.5);
      var by=clamp(HOOK_GATE.y+Math.sin(a)*HOOK_GATE.ry,53.5,69.5);
      var ex=(bx-HOOK_GATE.x)/HOOK_GATE.rx,ey=(by-HOOK_GATE.y)/HOOK_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt31=landAt;
landAt=function(sp){
  if(sp.id==="hookmere"&&!hookmereUnlocked()){
    showDialogue("Hookmere, the Shore of What Was Left Hanging",[
      "The hook current sets the Gullwing back like a door on a stiff eave. Somewhere in the east water beyond Vesperine and Tablemere, past the old chart's edge, there is a shore the chart politely omits — Maren's margin for it is blank, for now.",
      "“Twenty-second-verse water, captain,” Wren says. “Answer the Still Water in hook order, and whatever we leave with the hook left ready becomes a place. Not before.”"]);
    return;
  }
  _landAt31(sp);
  if(sp.id==="hookmere")setTimeout(function(){
    if(!flag("hookmereVisited")){
      setFlag("hookmereVisited");gainXp(110,P.x,P.y);
      toast("HOOKMERE — THIRTY-FIRST SHORE","An inn, a hookwright's bothy, provisions, and the Hookward Deep below.",6200);
      scene([
        {who:"Hookmere, the Shore of What Was Left Hanging",text:"Hook terraces holding the light in sea-green and sandstone, brineglass pools holding dusk at noon, brineplums on the terrace wall — and below the south stones, a door the hook shore keeps knocking on, politely, since the twenty-second verse came back with a question about what to leave hanging."},
        {who:"Ser Briony Hart",text:"In the east water beyond Vesperine and Tablemere, past the old chart's edge, exactly where the keeping of the mat said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, door-unlatched shore, porch shore, step shore, mat shore — and now the hook shore, captain, in sight of Vesperine's dusk and Tablemere's linenlight. The chart is learning to leave its hook ready."},
        {who:"Wren Halloway",text:"Thirty-one shores. And this one only exists because the deep asked us what we would leave hanging by the door, and waited for the answer to become a place — past the edge of every chart we own. Together, as always. Eat before the dungeon — this shore's rule travels with the hook left ready."}],
        function(){updateObjective()});
    }
  },750);
};
function enterHookDeep(){
  if(!hookmereUnlocked()){
    showDialogue("The Hookward Deep",[
      "The door below the south stones is shut the way a hook shuts — politely, and then completely. This is twenty-second-verse water, captain: answer the Still Water in hook order, and the hook shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="hookdeep";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredHook")){
      setFlag("enteredHook");gainXp(98,P.x,P.y);
      toast("THE HOOKWARD DEEP","Twenty-three door-hooks, sea-green water, and an Unhung keeping what nobody hung their coats for.",6000);
      setTimeout(function(){scene([
        {who:"The Hookward Deep",text:"A hall below the hooklight terrace, twenty-three door-hooks standing in still air — sea-green door-hooks in a row, each holding a note the shore remembers — and at the far end, a sea-green brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Twenty-three door-hooks, captain, and a herald's warning for them: a knock here is answered five hooks back and seven hooks on down, and the nearest hooks keep their counsel. Light all twenty-three together and the reliquary opens. So does the Unhung. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the hook shore. Because the door-unlatched ones were getting predictable. Together, as always — and mind the water. The water minds back, in sea-green."}])},700);
    }else toast("The Hookward Deep","The door-hooks have rearranged themselves. Politely, but with the hook left ready.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitHookDeep(){
  fadeSwap(function(){
    P.map="world";P.x=156.5;P.y=64.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Hookmere's hooklight terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the twenty-three door-hooks: a hook-rule, not an
   order. Touching a door-hook toggles it and the stones
   five hooks back and seven hooks on — a tread here is
   felt five hooks back and seven hooks on, and the nearest
   hooks keep their counsel, the way a hook left ready waits
   for whoever comes in dripping. Light all twenty-three
   together and the reliquary opens. The starting pattern
   is dealt by touching hooks 4, 9, 14 and 19 from all-
   lit, so it is always solvable by touching those
   same four; the lever by the door re-deals it. No
   penalty, no way to be stuck. The hook mask rides
   q.talk split in base 512 across three counters (save
   codes clamp each counter to 999, and a 23-bit mask
   would not survive whole in fewer). */
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174,1318,1396,1568,1760,1975,2093,2349,2637,2960,3136,3520,3951];
var HOOK_ECHOES=[];
for(var ei=0;ei<23;ei++)HOOK_ECHOES.push({x:10.2+ei*0.9});
function echoToggleMask(i){
  var m=0;
  [i,i-5,i+7].forEach(function(j){
    if(j>=0&&j<23)m|=(1<<j);
  });
  return m;
}
var ECHO_START=(function(){
  var m=(1<<23)-1;
  [3,8,13,18].forEach(function(i){m^=echoToggleMask(i)});
  return m;
})();
function echoMask(){
  var n=Math.round(num("#echoHookLo"))+Math.round(num("#echoHookMid"))*512+
    Math.round(num("#echoHookHi"))*262144;
  return (n>0&&n<(1<<23))?n:ECHO_START;
}
function setEchoMask(m){
  setNum("#echoHookLo",m%512);setNum("#echoHookMid",Math.floor(m/512)%512);
  setNum("#echoHookHi",Math.floor(m/262144));
}
function echoProgress(){
  var m=echoMask(),c=0;
  for(var i=0;i<23;i++)if(m&(1<<i))c++;
  return c;
}
function echoLine(){
  return echoProgress()+" / 23 door-hooks lit"+
    " — a knock here is answered five hooks back and seven hooks on down, and the nearest hooks keep their counsel";
}
function touchEcho(i){
  if(flag("echoesHookDone")){
    showDialogue("The twenty-three door-hooks",["All twenty-three stand lit together, hook-light braiding hook to hook five hooks back and seven hooks on at a time, and the hook shore hums through them companionably now. The twenty-third keeping, for once, is settled — left hanging by the door, on purpose."]);
    return;
  }
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[Math.min(22,i+7)],1.1,"sine",.07,null,.08);
  noiseSfx(.35,.045,2200);
  var m=echoMask()^echoToggleMask(i);
  setEchoMask(m);restoreMp(4);
  [i,i-5,i+7].forEach(function(j){
    if(j<0||j>22)return;
    spawnBurst(HOOK_ECHOES[j].x,20.5,(m&(1<<j))?"#a8e0c8":"#8a7a72",22,2.1,.9,.09,-1.2);
  });
  if(m!==((1<<23)-1)){
    toast("Hook "+(i+1)+" is answered five hooks back and seven hooks on down",
      echoLine()+". Light all twenty-three together, captain — work the fives and sevens, and mind the nearest hooks.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesHookDone");gainXp(366,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Hookward Deep",text:"Twenty-three door-hooks, lit together, hook-light braiding five hooks back and seven hooks on at a time across the hall — no one of them lit alone. The still air braids through them in one whole twenty-third keeping, and the sea-green brightness at the far end of the hall stands up with it, unhung-straight."},
    {who:"The Unhung",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNHUNG. WHO COMES INTO THE INSIDE OF THE TWENTY-THIRD KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in twenty-three door-hooks! Captain — together, like always! The hook reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNHUNG","Stand together, captain. Mind the keeping of the hook.",6400)});
}
/* the home door between the mat shore and the
   hook shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the sea-green */
function portalToHookmere(){
  if(!hookmereUnlocked()){
    showDialogue("Hookmere, the Shore of What Was Left Hanging",[
      "The sea-green in the hook stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a twenty-second verse.",
      "Answer the Still Water in hook order, captain, and sail the hook current in the east water beyond Vesperine and Tablemere, past the old chart's edge. Then the sea-green will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=156.5;P.y=57.5;P.dir="down";clickTarget=null;
    ship.x=156.5;ship.y=54.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("hookmereVisited"))setFlag("hookmereVisited");
    toast("Hookmere, the Shore of What Was Left Hanging","The hooklight terraces were listening for you, specifically. In the keeping of the hook, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToMatmere31(){
  if(!flag("matmereVisited")&&!flag("stillVerse21Met")){
    showDialogue("Matmere, the Shore of the Mat Left Out",[
      "The sea-green in the hook stones leans toward a shore the chart shows now: Matmere, thirtieth shore, south-west across the chart.",
      "Sail there first, captain — answer the twenty-first verse, then the mat current in the south water between Nextmere and Porchmere. After that, sea-green and russet will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=76.5;P.y=94.5;P.dir="down";clickTarget=null;
    ship.x=71.5;ship.y=86.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Matmere, the Shore of the Mat Left Out","Russet and sea-green keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:156.5,y:65.5,r:2.4,label:"Enter the Hookward Deep",verb:"ENTER",fn:enterHookDeep},
  {map:"hookdeep",x:22.5,y:30.4,r:2.4,label:"Climb back to Hookmere",verb:"LEAVE",fn:exitHookDeep},
  {map:"hookdeep",x:22.5,y:24.5,r:2,label:"Read the hook tablet",verb:"READ",fn:function(){
    showDialogue("Hook Tablet",["'WE KEPT THE KEEPING OF THE HOOK IN SEA-GREEN SO THE SHORE WOULD REMEMBER WHAT THE TWENTY-SECOND VERSE ASKED. A KNOCK HERE IS ANSWERED FOUR KNOTS BACK AND SIX KNOTS ON, AND THE NEAREST KNOTS KEEP THEIR COUNSEL. LIGHT ALL TWENTY-TWO TOGETHER. TAKE ONLY WHAT THE MAT SHORE GIVES BACK.'",
      "Underneath, in a hook-runner's careful hand: '— five hooks back and seven hooks on, captain. that is the whole lock, and the whole key. it hums at the edges, for whoever comes in dripping. — N.H.'"])}},
  {map:"hookdeep",x:19.5,y:27.5,r:2.2,label:"Let the twenty-three door-hooks be doused and re-dealt",verb:"RESET",fn:function(){
    if(flag("echoesHookDone")){
      showDialogue("The twenty-three door-hooks",["All twenty-three stand lit together. The lever, wisely, declines to restart a settled twenty-third keeping."]);
      return;
    }
    setEchoMask(ECHO_START);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The door-hooks re-deal themselves","The starting pattern again, captain: a knock here is answered five hooks back and seven hooks on down, and the nearest hooks keep their counsel. All twenty-three lit together opens the Deep.",4600);
    updateObjective();
  }},
  {map:"world",x:161.5,y:62.5,r:2.3,label:"Step through to Matmere",verb:"STEP IN",fn:portalToMatmere31},
  {map:"world",x:77.5,y:93.5,r:2.3,label:"Step through to Hookmere, the Shore of What Was Left Hanging",verb:"STEP IN",fn:portalToHookmere},
  {map:"world",x:155.5,y:56.5,r:2.3,label:"Fish from the Hookmere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:156,y:54.5,zone:"hookmere",label:"Fish from the Hookmere dock"})}},
  {map:"world",x:159.5,y:64.5,r:2.3,label:"Cook at the Hookmere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Hookmere terrace fire")}},
  {map:"world",x:161.5,y:61.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Hookmere",
      L.cargo?L.cargo.lines().concat(["Brass Hook Crates — buy ◆336 from Greta Vale, sell ◆672 to Ysolt in Gulvane, ◆616 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Brass Hook Crates — buy ◆336 from Greta Vale, sell ◆672 to Ysolt in Gulvane, ◆616 to Corin at Vaelmere."]);}});
HOOK_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"hookdeep",x:b.x,y:20.5,r:1.9,
    label:"Touch door-hook "+(i+1)+" of twenty-three",verb:"TOUCH",
    fn:function(){touchEcho(i)}});
});
clearPoint31(161.5,61.5);clearPoint31(159.5,64.5);clearPoint31(161.5,62.5);
clearPoint31(77.5,93.5);clearPoint31(155.5,56.5);
L.hookmereUnlocked=hookmereUnlocked;
L.hookGate=HOOK_GATE;
L.hookEchoes=HOOK_ECHOES;
L.hookEchoMask=echoMask;
L.hookEchoStart=ECHO_START;
L.hookEchoProgress=echoProgress;
L.hookEchoLine=echoLine;
L.touchHookEcho=touchEcho;
L.enterHookDeep=enterHookDeep;
L.portalToHookmere=portalToHookmere;
L.kind31=KIND31;
})();
