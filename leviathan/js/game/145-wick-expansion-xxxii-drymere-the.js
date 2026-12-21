/* Leviathan game script 145 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XXXII — Drymere, the
   Shore of What Was Left Drying, the thirty-second shore, in the
   east water beyond Hookmere, past
   the second chart's edge: whatever the
   twenty-third verse left drying by the fire for whoever comes in
   soaked after, kept into clay terraces, ashfoam
   paths and hearthglass pools that hold dawn at noon; the
   Dryward Deep and its twenty-four drying-racks, turned by
   dry-rule — a tread here is felt six racks back and eight racks on, and the nearest racks keep their counsel; crew
   shore leave, chapter twenty-three; crew personal quests,
   twenty-second chapters, resolving here; a twenty-first rematch
   season against the whole rival roster; and the
   twenty-fourth verse of the Still Water, answered in dry
   order — tide first, the soaked hem before the fire, and
   the rest left drying by the fire. Canon held: a rack left
   warm is not a conquest either, and Leviathan is still
   the name sailors give the deep, rumored, not proven —
   answered, never killed. All new state rides in P.q.talk /
   P.q.scenes / items / gear / orbs, so LEV2 save codes
   carry it and old codes load unchanged. Chest and pickup
   indices are appended, never moved.
   — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff32(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle32(){return L.ngCycle?L.ngCycle():0}
/* Drymere is charted only once the deep has answered
   twenty-three times: whatever the crew said they would leave
   drying by the fire has had a tide to become a
   place — in east water beyond Hookmere
   past the second chart's edge */
function drymereUnlocked(){
  return flag("drymereVisited")||flag("stillVerse23Met");
}

/* ---------- new goods: dryfin & hearthplum, a dry
   supper, twenty-fourth-keeping gear, keepsakes, cargo, Dry Orb - */
function mealUse32(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The dry shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.dryfin={name:"Dryfin",icon:"fish",color:"#c86a2e",
  desc:"An ember fish from Drymere's dock, always slipping in a breath after you expect it, trailing ashfoam, as if shaking rain off a coat. Bake it into a supper with hearthplum, or sell it to Clara Ash."};
ITEMS.hearthplum={name:"Hearthplum",icon:"herb",color:"#f2c8a8",
  desc:"Drymere emberlight terrace fruit, ember as a held note, ripening on the fire side of the wall where the twenty-third verse asked what to leave drying by the fire. A cooking ingredient — it is ready when the fire is, and proud of it."};
ITEMS.drySupper={name:"Dry Supper",icon:"meal",color:"#e8d8a8",
  desc:"Restores 480 HP and 195 MP. ATK +34, DEF +32 for 5 minutes. Petra Fenn writes the recipe in ember ink, rack left warm first, and serves it for whoever comes in soaked.",
  use:mealUse32(480,195,34,32,5,"Dry Supper")};
ITEMS.cargoDrymere={name:"Drying-Rack Crates",color:"#fff3d8",icon:"shell",
  desc:"Cargo. Drymere drying-rack crates for coats nobody has dried yet, hemmed in a careful hand with next year's weather in the stitching. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.twentyfourthKeepingBlade={slot:"weapon",name:"Twenty-fourth Keeping Blade",icon:"sword",color:"#e8d8a8",atk:132,sockets:3,
  desc:"The Dryward Deep's own blade, kept for whoever lights the twenty-four drying-racks together. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the unlatched door, keeping of the step, keeping of the mat, keeping of the hook — and everything still left drying by the fire around them. ATK +132 · 3 Orb sockets."};
GEAR.drymereCoat={slot:"armor",name:"Drymere Coat",icon:"armor",color:"#5e4a3a",def:79,sockets:2,
  desc:"Drymere dry-cloth over riveted linencloth, sewn for weather that has not happened yet, and stronger for the waiting with the rack left warm. DEF +79 · 2 Orb sockets."};
GEAR.drymereCharm={slot:"charm",name:"Drymere Charm",icon:"charm",color:"#fff3d8",maxHp:54,maxMp:52,atk:2,def:2,
  desc:"A thumb-sized ember drying-rack in ember and sandstone: 'here be listening — left drying by the fire, on purpose.' Max HP +54, Max MP +52, ATK +2, DEF +2."};
GEAR.twentythirdAfternoon={slot:"charm",name:"The Twenty-third Afternoon",icon:"charm",color:"#d8e4f4",maxHp:34,maxMp:34,atk:3,def:3,
  desc:"Six berths, twenty-three chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +34, Max MP +34, ATK +3, DEF +3."};
GEAR.twentyfirstSeasonPennant={slot:"charm",name:"The Twenty-first Season Pennant",icon:"charm",color:"#c86a2e",maxHp:38,maxMp:34,atk:5,def:3,
  desc:"Won against every rival on the board a twenty-first time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +38, Max MP +34, ATK +5, DEF +3."};
GEAR.twentysecondChapter={slot:"charm",name:"The Twenty-second Chapter",icon:"charm",color:"#b8d0f0",maxHp:34,maxMp:34,atk:3,def:3,
  desc:"Six berths, twenty-two chapters of personal matters, every choice landed kindly. Together, as always. Max HP +34, Max MP +34, ATK +3, DEF +3."};
GEAR.wrenDry={slot:"charm",name:"Wren's Dry Welcome",icon:"charm",color:"#3aa8d8",maxHp:28,maxMp:26,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +28, Max MP +26, ATK +2, DEF +2."};
GEAR.marenDryAtlas={slot:"charm",name:"Maren's Dry Atlas",icon:"charm",color:"#c86a2e",maxHp:26,maxMp:32,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, later, and one dry shore in the east water beyond Hookmere, past the second chart's edge — charted from inside, with crew. Max HP +26, Max MP +32, ATK +2, DEF +2."};
GEAR.tovaDrySpring={slot:"charm",name:"Tova's Dry Spring",icon:"charm",color:"#b8f2ff",maxHp:32,maxMp:24,atk:2,def:3,
  desc:"Warmth left drying by the fire from a dry shore, for Frostmere and for the crew. Max HP +32, Max MP +24, ATK +2, DEF +3."};
GEAR.brionyDryStandard={slot:"charm",name:"Briony's Dry Standard",icon:"charm",color:"#f2c85a",maxHp:30,maxMp:26,atk:3,def:2,
  desc:"Announced on a dry shore, in twenty-four drying-racks and one whole chord: herself, at last, among her crew. Max HP +30, Max MP +26, ATK +3, DEF +2."};
GEAR.odessaDryBerth={slot:"charm",name:"Odessa's Dry Berth",icon:"charm",color:"#c83a4a",maxHp:28,maxMp:28,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a return kept for two ships — one weather, left drying by the fire. Max HP +28, Max MP +28, ATK +3, DEF +2."};
GEAR.twentyfourthVerse={slot:"charm",name:"The Twenty-fourth Verse",icon:"charm",color:"#c86a2e",maxHp:112,maxMp:108,atk:19,def:19,
  desc:"Not a trophy. A verse — four notes answered in dry order, and the rest left drying by the fire, on purpose. It hums in four notes when the water goes still, and keeps the dry draught keeping to itself. Max HP +112, Max MP +108, ATK +19, DEF +19."};
ORBS.dry={name:"Dry Orb",color:"#c86a2e",spell:"The Twenty-fourth Keeping",mp:26,
  desc:"Slot it to cast The Twenty-fourth Keeping (26 MP): everything left drying by the fire shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["dryfin","hearthplum","drySupper","cargoDrymere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.dry==null)P.orbsOwned.dry=0;
SHOPS.twentythirdVerseInn={title:"THE TWENTY-THIRD VERSE",
  greet:"Petra Fenn sets out six cups, counts them, and leaves the rack left warm in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the drying-racks can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:98,name:"Rest until morning",icon:"moon",color:"#c86a2e",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:48,name:"Hearthplum broth",icon:"meal",color:"#e8d8a8",desc:"Restore 70 HP. Something in it is definitely dryfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"hearthplum",price:55},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.drywrightsBothy={title:"THE DRYWRIGHT'S BOTHY",
  greet:"Jonas Fenn holds a coat up to the light and the light comes through it sideways, as through a door ajar. “Dry-cloth, captain. Left by the fire, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned, Marlow keeps what Joss leaves home, Caspar keeps what Marlow leaves window-lit, Amos keeps what Caspar leaves warm, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step, Ezra keeps what Barnaby leaves on the mat, Otto keeps what Ezra leaves hanging by the door — and I keep what Otto leaves drying by the fire.”",
  entries:[{kind:"gear",id:"drymereCoat",price:5650},{kind:"gear",id:"drymereCharm",price:3400},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.clara={title:"CLARA ASH — PROVISIONS",
  greet:"Clara Ash weighs hearthplums against a brass chart-weight, finds the hearthplums heavier, and leaves the ledger by the warm rack. “Provisions, potions, drying-rack crates for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"hearthplum",price:51},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoDrymere",price:358},
           {kind:"sell",id:"dryfin",price:272},{kind:"sell",id:"hookfin",price:256},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoDrymere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoDrymere",price:716});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoDrymere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoDrymere",price:704});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="drySupper"}))
  L.recipes.push({meal:"drySupper",needs:{dryfin:1,hearthplum:1}});

/* ---------- geography: Drymere, the Shore of What Was
   Left Drying, in the east water beyond Hookmere, past the
   second chart's edge, where the twenty-third verse's
   question had a tide to become a place. Emberlight
   terraces, ashfoam paths, hearthglass pools, linen-thatch
   roofs. The world grows east for it — MW 166 to 184, chart
   sailing and save clamps with it; every older coordinate
   is unmoved. The ellipse keeps its own shore in new water,
   clear of Hookmere's sea-green west, with open sea east
   past the second chart's edge. --------------------------------------------------- */
var DRY={x:175,y:62,rx:8.5,ry:4.6};
(function carveDrymere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-DRY.x)/DRY.rx,ey=(y+.5-DRY.y)/DRY.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* clay ember terraces north, ashfoam rows southeast and southwest */
  stamp(worldTiles,167,58,13,4,T.IGRASS);
  stamp(worldTiles,166,63,7,4,T.ISAND);
  stamp(worldTiles,177,63,3,2,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-181)/1.3,py=(y+.5-64.5)/.6;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-167)/1.5,qy=(y+.5-66.5)/.7;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[65][179]=T.ISAND; /* pool edge */
  stamp(worldTiles,173,55,4,3,T.DOCK);
  /* the dry channel: open water south of Drymere, between
     its south stones and the ember water, so the
     shore is sailed to, never walked to */
  for(x=167;x<=181;x++){worldTiles[67][x]=T.SEA;worldSolid[67][x]=true}
  stampPath(worldTiles,174,57,175,62,1.1,T.DIRT);
  stampPath(worldTiles,175,62,178,61,1,T.DIRT);
  stampPath(worldTiles,175,62,169,61,1,T.DIRT);
  stampPath(worldTiles,175,62,170,63,1,T.DIRT);
  stampPath(worldTiles,175,62,175,65,1,T.DIRT);
  stampPath(worldTiles,175,62,180,62,1,T.DIRT);
  stampPath(worldTiles,175,62,179,64,1,T.DIRT);
  BUILDINGS.push(
    {x:175,y:58,w:6,h:3,wall:"#fdf6ec",roof:"#7a3a1e",roofD:"#5e2c14",
     sign:"THE TWENTY-THIRD VERSE",signBg:"#5e2c14",awning:"#fff3d8",chimney:true,door:"#5e2c14"},
    {x:166,y:58,w:6,h:3,wall:"#fdf0dc",roof:"#a85424",roofD:"#6e3418",
     sign:"THE DRYWRIGHT'S BOTHY",signBg:"#6e3418",awning:"#e8d8a8",door:"#6e3418",tower:true},
    {x:166,y:64,w:6,h:3,wall:"#fdf0dc",roof:"#7a5a3a",roofD:"#5e4226",
     sign:"CLARA'S PROVISIONS",signBg:"#5e3a1e",awning:"#c86a2e",door:"#5e3a1e"});
  for(y=55;y<67;y++)for(x=166;x<183;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* open water lies west toward Hookmere and south past the
     ember water, and the dry current keeps the shore until
     the twenty-third verse — earlier voyages sail around it
     freely, through the north water or south past the
     hearthglass pools */
  /* shallow straits east and west keep Drymere its own
     shore: no walking in from Hookmere before the
     twenty-third verse, and the west water stays open
     toward Hookmere for sailing; the east strait keeps
     the open sea its own */
  for(y=57;y<=65;y++){worldTiles[y][182]=T.SHALLOW;worldSolid[y][182]=true}
  for(y=57;y<=67;y++){worldTiles[y][165]=T.SHALLOW;worldSolid[y][165]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[181,62],[177,61],[168,61],[170,63],[174,62],[174,65],[166,62],[177,64],[178,61],[181,62],[176,61],[178,62],[170,61],[167,64],[173,64],[166,63],[181,60],[181,64],[179,65],[175,61],[167,62],[180,65],[175,63],[167,65],[166,61],[181,63],[181,64],[180,65],[173,64],[166,61]];
  for(y=58;y<66;y++)for(x=166;x<183;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,drymere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=55;y<67;y++)for(x=165;x<183;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:175,y:61},{x:167,y:62},{x:174,y:64});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:178,y:63,barrel:true},{x:166,y:65,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:166,y:59,s:1.1,drymere:true},{x:180,y:59,s:1,drymere:true},
             {x:166,y:63,s:1.05,drymere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:180,y:64,lean:.16},{x:166,y:61,lean:-.13});
  worldSolid[64][180]=true;worldSolid[61][166]=true;
  SIGNS.push({x:178,y:61,name:"Drymere Board",lines:[
    "DRYMERE — THE SHORE OF WHAT WAS LEFT DRYING, THIRTY-SECOND SHORE",
    "Inn and drywright's bothy north, provisions southwest, and the Dryward Deep below the south stones. Mind the drying-racks below: a tread here is felt six racks back and eight racks on, and the nearest racks keep their counsel. All twenty-four lit together opens the Deep.",
    "— P. Fenn, innkeeper. Visitors the deep has answered twenty-three times get the good prices. Visitors it hasn't get directions home, and a warm rack for their coat while they listen."]});
  worldSolid[61][178]=true;
  SIGNS.push({x:176,y:65,name:"Dry Stone",lines:[
    "THE DRYWARD DEEP",
    "Twenty-four drying-racks keep the reliquary. A tread here is felt six racks back and eight racks on, and the nearest racks keep their counsel — a rack is for whoever comes in soaked. Light all twenty-four together; the lever by the door re-deals the pattern. Take only what the dry shore gives back. The Undried below keeps what nobody left drying by the fire, and the grudge."]});
  worldSolid[65][176]=true;
  worldSolid[65][175]=true;
  function reachable(tx,ty){
    var seen={},q=[[174,57]];seen["174,57"]=1;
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
  [[178,61],[169,61],[170,63],[175,62],[175,65],[179,62],[177,64],[166,63]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(175,tg[0]);cx<=Math.max(175,tg[0]);cx++)
        if(worldTiles[62][cx]!==T.SEA&&worldTiles[62][cx]!==T.SHALLOW)worldSolid[62][cx]=false;
      for(var cy=Math.min(62,tg[1]);cy<=Math.max(62,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].drymere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[65][175]=true;
  worldSolid[61][178]=true;
  worldSolid[65][176]=true;
  for(y=57;y<=65;y++){worldTiles[y][182]=T.SHALLOW;worldSolid[y][182]=true}
  for(y=57;y<=67;y++){worldTiles[y][165]=T.SHALLOW;worldSolid[y][165]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in ember ink: in the east water beyond Hookmere, past the second chart's edge, the dry current opens for crews the deep has answered twenty-three times. Drymere keeps the rack left warm there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint32(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Dryward Deep, below the dry stones --- */
var dryMap=makeCavern(44,32,
  [[18,25,8,6],[11,14,22,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[6,12,2,5],[6,16,7,2],[35,12,2,5],[30,16,7,2],[21,8,2,7]],
  [[11,18,22,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[14,15],[29,15],[14,21],[29,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.drydeep=dryMap;
MAP_TORCHES.drydeep=[[19,26],[24,26],[12,15],[31,15],[12,21],[31,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Drymere folk ---------- */
addNPC({name:"Petra Fenn",role:"Innkeeper · The Twenty-third Verse",x:177,y:61,
  look:{skin:"#d8a878",hair:"#6e3a1e",bun:true,tunic:"#f2d8a8",skirt:"#8a4a24",apron:"#fff6e0"},
  lines:["Petra Fenn. I keep the inn, the dock ledger, and the twenty-third verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Odette Lark counts cups, and leave the rack left warm hopeful.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Undried rehearses down there, undried. I tell them it's the drying-racks settling on their treads. Mostly I believe that."]});
addNPC({name:"Jonas Fenn",role:"Drywright · The Drywright's Bothy",x:168,y:61,lantern:true,
  look:{skin:"#b8895e",hair:"#3a2414",bun:true,headband:"#ffd9a8",tunic:"#8a4a24",skirt:"#5e3a24",apron:"#f7ecd8"},
  lines:["Jonas Fenn. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step, Ezra keeps what Barnaby leaves on the mat, Otto keeps what Ezra leaves hanging by the door — and I keep what Otto leaves drying by the fire. Somebody has to mind what comes in soaked.",
    "The Twenty-fourth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the drying-racks keep. Light them together, rack to rack, six back and eight on at a time. Earn it properly."]});
addNPC({name:"Clara Ash",role:"Provisioner & fisher · Drymere",x:170,y:63,rod:true,
  look:{skin:"#e0aa7e",hair:"#7a3a1e",headband:"#ffd9a8",tunic:"#a85424",pants:"#4a4238",satchel:true},
  lines:["Clara Ash. Provisions, potions, hearthplums from the emberlight terrace, and drying-rack crates for the trade — Ysolt in Gulvane pays ◆716 a crate and pretends she isn't excited. I leave that in the ledger by the warm rack. She is excited.",
    "Dryfin run ember-bright off this dock — always slipping in a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Nico Fenn",role:"Rack-runner · Drymere",x:175,y:62,lantern:true,
  waypoints:[[175,62],[177,62],[175,63],[173,62]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#e8d8a8",headband:"#fff3d8",tunic:"#fff3d8",pants:"#5e3a1e"},
  lines:["I'm Nico. I run rack errands for Petra when the racks are warm, which is always, because the fires here have a schedule and no keeper. Jonas is my father. He says the drying-racks are a lock the dry shore picks.",
    "A knock here is answered six racks back and eight racks on down, captain, and the nearest racks keep their counsel — that's the rule of the house. Light all twenty-four together and the reliquary opens. When it does, something below stands up. Don't tell Petra I said that."]});

/* ---------- Drymere & Deep foes and treasure (appended) - */
var KIND32={
  dryclamp:{hp:740,xp:390,gold:[288,390],name:"Dryclamp"},
  drywraith:{hp:720,xp:396,gold:[292,396],name:"Dry Wraith"},
  drybrute:{hp:1480,xp:510,gold:[398,510],name:"Drymere Brute"},
  undried:{hp:4750,xp:3400,gold:[4400,4850],name:"The Undried"}
};
function addKind32(kind,map,x,y,scale){
  var base=(kind==="drywraith"||kind==="undried")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND32[kind].hp*(scale||1));
  return e;
}
addKind32("dryclamp","world",178,58,1.25);
addKind32("drywraith","world",180,63,1.25);
addKind32("drybrute","world",166,66,1.4);
addKind32("drywraith","drydeep",8,10,1.3);
addKind32("drywraith","drydeep",35,10,1.3);
addKind32("dryclamp","drydeep",16,20,1.35);
addKind32("dryclamp","drydeep",27,20,1.35);
addKind32("drybrute","drydeep",21,13,1.5);
var drymereBoss=addKind32("undried","drydeep",21,6,2.4);
addChest("world",172,59,{gold:1600},"Drymere coffer");
addChest("world",178,64,{item:"elixir",amount:1},"Dry cache");
addChest("drydeep",5,7,{gold:1540},"Dry offering coffer");
addChest("drydeep",38,7,{gold:1540},"Dry offering coffer");
addChest("drydeep",18,4,{gear:"twentyfourthKeepingBlade"},"Dry reliquary");
addChest("drydeep",21,3,{orb:"dry"},"The dry reliquary");
addPickup("hearthplum","world",179,63,2);
addPickup("hearthplum","world",167,63,2);
addPickup("potion","drydeep",12,20,1);
addPickup("tonic","drydeep",31,20,1);
addPickup("hearthplum","drydeep",21,18,1);
clearPoint32(167,59);clearPoint32(178,64);

/* ---------- landing, the return-current gate, doors -------- */
LANDINGS.push({id:"drymere",label:"Land at Drymere",verb:"LAND",
  x:174.5,y:57.5,dir:"down",shipX:174.5,shipY:54.5,heading:Math.PI,music:.8,
  toast:"Ashore at Drymere",sub:"Emberlight terraces, ashfoam paths, and one rack left warm at every house."});
var _shipLocation32=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,174.5,54.5)<3)
    return"Moored at the Drymere landing";
  return _shipLocation32();
};
/* the dry current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Hookmere road open around
   it — west water, east strait and south channel — so no
   earlier voyage is fenced */
var DRY_GATE={x:171,y:60,rx:6.8,ry:4.8,tier:32,name:"Drymere",
  why:"The dry current sets her back like a coat off a warm rack. Past the second chart's edge the chart is blank until the deep has answered twenty-three times — the twenty-third verse leaves this shore with the rack left warm, and only for a crew that has heard it."};
var _updateSailing32=updateSailing;
updateSailing=function(dt){
  _updateSailing32(dt);
  if(drymereUnlocked()||(window.__shoreUp&&!__shoreUp("drymere"))||P.mode!=="sail")return;
  var dx=(ship.x-DRY_GATE.x)/DRY_GATE.rx;
  var dy=(ship.y-DRY_GATE.y)/DRY_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-DRY_GATE.y,ship.x-DRY_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(DRY_GATE.x+Math.cos(a)*DRY_GATE.rx,164.5,181.5);
      var by=clamp(DRY_GATE.y+Math.sin(a)*DRY_GATE.ry,53.5,69.5);
      var ex=(bx-DRY_GATE.x)/DRY_GATE.rx,ey=(by-DRY_GATE.y)/DRY_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt32=landAt;
landAt=function(sp){
  if(sp.id==="drymere"&&!drymereUnlocked()){
    showDialogue("Drymere, the Shore of What Was Left Drying",[
      "The dry current sets the Gullwing back like a coat off a warm rack. Somewhere in the east water beyond Hookmere, past the second chart's edge, there is a shore the chart politely omits — Maren's margin for it is blank, for now.",
      "“Twenty-third-verse water, captain,” Wren says. “Answer the Still Water in dry order, and whatever we leave with the rack left warm becomes a place. Not before.”"]);
    return;
  }
  _landAt32(sp);
  if(sp.id==="drymere")setTimeout(function(){
    if(!flag("drymereVisited")){
      setFlag("drymereVisited");gainXp(118,P.x,P.y);
      toast("DRYMERE — THIRTY-SECOND SHORE","An inn, a drywright's bothy, provisions, and the Dryward Deep below.",6200);
      scene([
        {who:"Drymere, the Shore of What Was Left Drying",text:"Clay terraces holding the light in ember and sandstone, hearthglass pools holding dawn at noon, hearthplums on the terrace wall, linen drying in rows that breathe — and below the south stones, a door the dry shore keeps knocking on, politely, since the twenty-third verse came back with a question about what to leave drying."},
        {who:"Ser Briony Hart",text:"In the east water beyond Hookmere, past the second chart's edge, exactly where the keeping of the hook said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, door-unlatched shore, porch shore, step shore, mat shore, hook shore — and now the dry shore, captain, in sight of Hookmere's sea-green. The chart is learning to leave its rack warm."},
        {who:"Wren Halloway",text:"Thirty-two shores. And this one only exists because the deep asked us what we would leave drying by the fire, and waited for the answer to become a place — past the edge of every chart we own. Together, as always. Eat before the dungeon — this shore's rule travels with the rack left warm."}],
        function(){updateObjective()});
    }
  },750);
};
function enterDryDeep(){
  if(!drymereUnlocked()){
    showDialogue("The Dryward Deep",[
      "The door below the south stones is shut the way a rack shuts — politely, and then completely. This is twenty-third-verse water, captain: answer the Still Water in dry order, and the dry shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="drydeep";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredDry")){
      setFlag("enteredDry");gainXp(104,P.x,P.y);
      toast("THE DRYWARD DEEP","Twenty-four drying-racks, ember water, and an Undried keeping what nobody dried their coats for.",6000);
      setTimeout(function(){scene([
        {who:"The Dryward Deep",text:"A hall below the emberlight terrace, twenty-four drying-racks standing in still air — ember drying-racks in a row, each holding a note the shore remembers — and at the far end, an ember brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Twenty-four drying-racks, captain, and a herald's warning for them: a knock here is answered six racks back and eight racks on down, and the nearest racks keep their counsel. Light all twenty-four together and the reliquary opens. So does the Undried. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the dry shore. Because the hook ones were getting predictable. Together, as always — and mind the water. The water minds back, in ember."}])},700);
    }else toast("The Dryward Deep","The drying-racks have rearranged themselves. Politely, but with the rack left warm.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitDryDeep(){
  fadeSwap(function(){
    P.map="world";P.x=174.5;P.y=64.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Drymere's emberlight terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the twenty-four drying-racks: a dry-rule, not an
   order. Touching a drying-rack toggles it and the stones
   six racks back and eight racks on — a tread here is
   felt six racks back and eight racks on, and the nearest
   racks keep their counsel, the way a rack left warm waits
   for whoever comes in soaked. Light all twenty-four
   together and the reliquary opens. The starting pattern
   is dealt by touching racks 3, 8, 13, 18 and 23 from
   all-lit, so it is always solvable by touching those
   same five; the lever by the door re-deals it. No
   penalty, no way to be stuck. The dry mask rides
   q.talk split in base 512 across three counters (save
   codes clamp each counter to 999, and a 24-bit mask
   would not survive whole in fewer). */
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174,1318,1396,1568,1760,1975,2093,2349,2637,2960,3136,3520,3951,4186];
var DRY_ECHOES=[];
for(var ei=0;ei<24;ei++)DRY_ECHOES.push({x:9.9+ei*0.87});
function echoToggleMask(i){
  var m=0;
  [i,i-6,i+8].forEach(function(j){
    if(j>=0&&j<24)m|=(1<<j);
  });
  return m;
}
var ECHO_START=(function(){
  var m=(1<<24)-1;
  [2,7,12,17,22].forEach(function(i){m^=echoToggleMask(i)});
  return m;
})();
function echoMask(){
  var n=Math.round(num("#echoDryLo"))+Math.round(num("#echoDryMid"))*512+
    Math.round(num("#echoDryHi"))*262144;
  return (n>0&&n<(1<<24))?n:ECHO_START;
}
function setEchoMask(m){
  setNum("#echoDryLo",m%512);setNum("#echoDryMid",Math.floor(m/512)%512);
  setNum("#echoDryHi",Math.floor(m/262144));
}
function echoProgress(){
  var m=echoMask(),c=0;
  for(var i=0;i<24;i++)if(m&(1<<i))c++;
  return c;
}
function echoLine(){
  return echoProgress()+" / 24 drying-racks lit"+
    " — a knock here is answered six racks back and eight racks on down, and the nearest racks keep their counsel";
}
function touchEcho(i){
  if(flag("echoesDryDone")){
    showDialogue("The twenty-four drying-racks",["All twenty-four stand lit together, ember-light braiding rack to rack six racks back and eight racks on at a time, and the dry shore hums through them companionably now. The twenty-fourth keeping, for once, is settled — left drying by the fire, on purpose."]);
    return;
  }
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[Math.min(23,i+8)],1.1,"sine",.07,null,.08);
  noiseSfx(.35,.045,2200);
  var m=echoMask()^echoToggleMask(i);
  setEchoMask(m);restoreMp(4);
  [i,i-6,i+8].forEach(function(j){
    if(j<0||j>23)return;
    spawnBurst(DRY_ECHOES[j].x,20.5,(m&(1<<j))?"#ffd9a8":"#8a7a72",22,2.1,.9,.09,-1.2);
  });
  if(m!==((1<<24)-1)){
    toast("Rack "+(i+1)+" is answered six racks back and eight racks on down",
      echoLine()+". Light all twenty-four together, captain — work the sixes and eights, and mind the nearest racks.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesDryDone");gainXp(390,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Dryward Deep",text:"Twenty-four drying-racks, lit together, ember-light braiding six racks back and eight racks on at a time across the hall — no one of them lit alone. The still air braids through them in one whole twenty-fourth keeping, and the ember brightness at the far end of the hall stands up with it, undried-straight."},
    {who:"The Undried",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNDRIED. WHO COMES INTO THE INSIDE OF THE TWENTY-FOURTH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in twenty-four drying-racks! Captain — together, like always! The dry reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNDRIED","Stand together, captain. Mind the keeping of the drying.",6400)});
}
/* the home door between the hook shore and the
   dry shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the ember */
function portalToDrymere(){
  if(!drymereUnlocked()){
    showDialogue("Drymere, the Shore of What Was Left Drying",[
      "The ember in the dry stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a twenty-third verse.",
      "Answer the Still Water in dry order, captain, and sail the dry current in the east water beyond Hookmere, past the second chart's edge. Then the ember will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=174.5;P.y=57.5;P.dir="down";clickTarget=null;
    ship.x=174.5;ship.y=54.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("drymereVisited"))setFlag("drymereVisited");
    toast("Drymere, the Shore of What Was Left Drying","The emberlight terraces were listening for you, specifically. In the keeping of the drying, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToHookmere32(){
  if(!flag("hookmereVisited")&&!flag("stillVerse22Met")){
    showDialogue("Hookmere, the Shore of What Was Left Hanging",[
      "The ember in the dry stones leans toward a shore the chart shows now: Hookmere, thirty-first shore, west across the second chart's edge.",
      "Sail there first, captain — answer the twenty-second verse, then the hook current in the east water beyond Vesperine and Tablemere. After that, ember and sea-green will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=156.5;P.y=57.5;P.dir="down";clickTarget=null;
    ship.x=156.5;ship.y=54.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Hookmere, the Shore of What Was Left Hanging","Sea-green and ember keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:174.5,y:65.5,r:2.4,label:"Enter the Dryward Deep",verb:"ENTER",fn:enterDryDeep},
  {map:"drydeep",x:22.5,y:30.4,r:2.4,label:"Climb back to Drymere",verb:"LEAVE",fn:exitDryDeep},
  {map:"drydeep",x:22.5,y:24.5,r:2,label:"Read the dry tablet",verb:"READ",fn:function(){
    showDialogue("Dry Tablet",["'WE KEPT THE KEEPING OF THE HOOK IN SEA-GREEN SO THE SHORE WOULD REMEMBER WHAT THE TWENTY-SECOND VERSE ASKED. A KNOCK HERE IS ANSWERED FIVE HOOKS BACK AND SEVEN HOOKS ON, AND THE NEAREST HOOKS KEEP THEIR COUNSEL. LIGHT ALL TWENTY-THREE TOGETHER. TAKE ONLY WHAT THE HOOK SHORE GIVES BACK.'",
      "Underneath, in a rack-runner's careful hand: '— six racks back and eight racks on, captain. that is the whole lock, and the whole key. it hums at the edges, for whoever comes in soaked. — N.F.'"])}},
  {map:"drydeep",x:19.5,y:27.5,r:2.2,label:"Let the twenty-four drying-racks be doused and re-dealt",verb:"RESET",fn:function(){
    if(flag("echoesDryDone")){
      showDialogue("The twenty-four drying-racks",["All twenty-four stand lit together. The lever, wisely, declines to restart a settled twenty-fourth keeping."]);
      return;
    }
    setEchoMask(ECHO_START);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The drying-racks re-deal themselves","The starting pattern again, captain: a knock here is answered six racks back and eight racks on down, and the nearest racks keep their counsel. All twenty-four lit together opens the Deep.",4600);
    updateObjective();
  }},
  {map:"world",x:179.5,y:62.5,r:2.3,label:"Step through to Hookmere",verb:"STEP IN",fn:portalToHookmere32},
  {map:"world",x:163.5,y:62.5,r:2.3,label:"Step through to Drymere, the Shore of What Was Left Drying",verb:"STEP IN",fn:portalToDrymere},
  {map:"world",x:173.5,y:56.5,r:2.3,label:"Fish from the Drymere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:174,y:54.5,zone:"drymere",label:"Fish from the Drymere dock"})}},
  {map:"world",x:177.5,y:64.5,r:2.3,label:"Cook at the Drymere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Drymere terrace fire")}},
  {map:"world",x:179.5,y:61.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Drymere",
      L.cargo?L.cargo.lines().concat(["Drying-Rack Crates — buy ◆358 from Clara Ash, sell ◆716 to Ysolt in Gulvane, ◆704 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Drying-Rack Crates — buy ◆358 from Clara Ash, sell ◆716 to Ysolt in Gulvane, ◆704 to Corin at Vaelmere."]);}});
DRY_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"drydeep",x:b.x,y:20.5,r:1.9,
    label:"Touch drying-rack "+(i+1)+" of twenty-four",verb:"TOUCH",
    fn:function(){touchEcho(i)}});
});
clearPoint32(179.5,61.5);clearPoint32(177.5,64.5);clearPoint32(179.5,62.5);
clearPoint32(163.5,62.5);clearPoint32(173.5,56.5);
L.drymereUnlocked=drymereUnlocked;
L.dryGate=DRY_GATE;
L.dryEchoes=DRY_ECHOES;
L.dryEchoMask=echoMask;
L.dryEchoStart=ECHO_START;
L.dryEchoProgress=echoProgress;
L.dryEchoLine=echoLine;
L.touchDryEcho=touchEcho;
L.enterDryDeep=enterDryDeep;
L.portalToDrymere=portalToDrymere;
L.kind32=KIND32;
})();
