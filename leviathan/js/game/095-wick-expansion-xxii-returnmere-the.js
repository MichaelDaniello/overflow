/* Leviathan game script 095 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XXII — Returnmere, the
   Shore of the Kept Return, the twenty-second shore, at the
   far south-east sea, east of Frostmere Reach:
   whatever homecoming the thirteenth verse left welcomed,
   kept into return terraces, returnfoam paths and
   tideglass pools that hold the harbor light at noon; the Homeward Deep and its thirteen
   return-lanterns; crew shore leave, chapter thirteen; crew
   personal quests, twelfth chapters, resolving here; a
   eleventh rematch season against the whole rival roster; and
   the fourteenth verse of the Still Water, answered in
   return order — tide first, home first. Canon held: a
   return kept is not a conquest either, and Leviathan is
   still the name sailors give the deep, rumored, not
   proven — answered, never killed. All new state rides in
   P.q.talk / P.q.scenes / items / gear / orbs, so LEV2 save
   codes carry it and old codes load unchanged. Chest and
   pickup indices are appended, never moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff22(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle22(){return L.ngCycle?L.ngCycle():0}
/* Returnmere is charted only once the deep has answered eleven
   times: whatever the crew said they would keep a return
   has had a tide to become a place — in water north of
   Errata that they have sailed past for years */
function returnmereUnlocked(){
  return flag("returnmereVisited")||flag("stillVerse13Met");
}

/* ---------- new goods: returnfin & homeplum, a homeward
   supper, fourteenth-keeping gear, keepsakes, cargo, Return Orb - */
function mealUse22(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The kept-return shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.returnfin={name:"Returnfin",icon:"fish",color:"#f28ab2",
  desc:"A tideglass fish from Returnmere's dock, always arriving a breath after you expect it, trailing returnfoam. Bake it into a supper with homeplum, or sell it to Petra Quinn."};
ITEMS.homeplum={name:"Homeplum",icon:"herb",color:"#f2c8a8",
  desc:"Returnmere return terrace fruit, tideglass as a held note, ripening a day late where the thirteenth verse asked what comes for whoever comes next. A cooking ingredient — it is ready after it is ready, and proud of it."};
ITEMS.homewardSupper={name:"Homeward Supper",icon:"meal",color:"#7ad8b8",
  desc:"Restores 265 HP and 104 MP. ATK +21, DEF +19 for 5 minutes. Ines Marrow writes the recipe return, in tideglass ink, and serves it today exactly as remembered.",
  use:mealUse22(265,104,21,19,5,"Homeward Supper")};
ITEMS.cargoReturnmere={name:"Returnfoam Seeds",color:"#fff3d8",icon:"shell",
  desc:"Cargo. Returnmere seed packets for tideglass pools nobody has dug yet, labeled in a careful hand with the year after next's weather. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.fourteenthKeepingBlade={slot:"weapon",name:"Fourteenth Keeping Blade",icon:"sword",color:"#7ad8b8",atk:82,sockets:3,
  desc:"The Homeward Deep's own blade, kept for whoever rings the fourteen return-lanterns in order. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the return — and everything still welcomed home around them. ATK +82 · 3 Orb sockets."};
GEAR.returnmereCoat={slot:"armor",name:"Returnmere Coat",icon:"armor",color:"#8a4a7a",def:46,sockets:2,
  desc:"Returnmere return-cloth over riveted linen, sewn for weather that has not happened yet, twice removed, and stronger for the waiting. DEF +46 · 2 Orb sockets."};
GEAR.returnmereCharm={slot:"charm",name:"Returnmere Charm",icon:"charm",color:"#fff3d8",maxHp:38,maxMp:36,atk:2,def:2,
  desc:"A thumb-sized tideglass shell in tideglass glass and star-glass: 'here be listening — welcomed home, on purpose.' Max HP +38, Max MP +36, ATK +2, DEF +2."};
GEAR.thirteenthAfternoon={slot:"charm",name:"The Thirteenth Afternoon",icon:"charm",color:"#d8f2e8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, thirteen chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.eleventhSeasonPennant={slot:"charm",name:"The Eleventh Season Pennant",icon:"charm",color:"#f28ab2",maxHp:36,maxMp:32,atk:5,def:3,
  desc:"Won against every rival on the board an eleventh time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +36, Max MP +32, ATK +5, DEF +3."};
GEAR.twelfthChapter={slot:"charm",name:"The Twelfth Chapter",icon:"charm",color:"#a8e8d8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, twelve chapters of personal matters, every choice landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.wrenReturn={slot:"charm",name:"Wren's Return",icon:"charm",color:"#3aa8d8",maxHp:26,maxMp:24,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +26, Max MP +24, ATK +2, DEF +2."};
GEAR.marenReturnAtlas={slot:"charm",name:"Maren's Return Atlas",icon:"charm",color:"#f28ab2",maxHp:24,maxMp:30,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, later, and one kept-return shore at the south-east edge of the chart — charted from inside, with crew. Max HP +24, Max MP +30, ATK +2, DEF +2."};
GEAR.tovaReturnSpring={slot:"charm",name:"Tova's Return Spring",icon:"charm",color:"#b8f2ff",maxHp:30,maxMp:22,atk:2,def:3,
  desc:"Warmth welcomed home from a kept-return shore, for Frostmere and for the crew. Max HP +30, Max MP +22, ATK +2, DEF +3."};
GEAR.brionyReturnStandard={slot:"charm",name:"Briony's Return Standard",icon:"charm",color:"#f2c85a",maxHp:28,maxMp:24,atk:3,def:2,
  desc:"Announced on a kept-return shore, in fourteen return-lanterns and one whole chord: herself, at last, among her crew. Max HP +28, Max MP +24, ATK +3, DEF +2."};
GEAR.odessaReturnBerth={slot:"charm",name:"Odessa's Return Berth",icon:"charm",color:"#c83a4a",maxHp:26,maxMp:26,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a return kept for two ships — one weather, welcomed home. Max HP +26, Max MP +26, ATK +3, DEF +2."};
GEAR.fourteenthVerse={slot:"charm",name:"The Fourteenth Verse",icon:"charm",color:"#f28ab2",maxHp:68,maxMp:64,atk:10,def:10,
  desc:"Not a trophy. A verse — four notes answered in kept-return order, and the rest left welcomed home, on purpose. It hums in four notes when the water goes still, and keeps the return keeping to itself. Max HP +68, Max MP +64, ATK +10, DEF +10."};
ORBS.return={name:"Return Orb",color:"#f28ab2",spell:"The Fourteenth Keeping",mp:20,
  desc:"Slot it to cast The Fourteenth Keeping (20 MP): everything welcomed home shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["returnfin","homeplum","homewardSupper","cargoReturnmere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.return==null)P.orbsOwned.return=0;
SHOPS.thirteenthVerseInn={title:"THE THIRTEENTH VERSE",
  greet:"Ines Marrow sets out six cups, counts them, and leaves the count welcomed home in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the return-lanterns can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:76,name:"Rest until morning",icon:"moon",color:"#f28ab2",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:40,name:"Homeplum broth",icon:"meal",color:"#7ad8b8",desc:"Restore 70 HP. Something in it is definitely returnfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"homeplum",price:45},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.returnwrightsBothy={title:"THE RETURNWRIGHT'S BOTHY",
  greet:"Joss Marlin holds a coat up to the light and the light arrives late through it. “Return-cloth, captain. Welcomed home, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome — and I keep what Hester leaves returned.”",
  entries:[{kind:"gear",id:"returnmereCoat",price:3000},{kind:"gear",id:"returnmereCharm",price:1850},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.petra={title:"PETRA QUINN — PROVISIONS",
  greet:"Petra Quinn weighs homeplums against a brass chart-weight, finds the plums heavier, and leaves the ledger welcomed home. “Provisions, potions, returnfoam seeds for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"homeplum",price:43},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoReturnmere",price:205},
           {kind:"sell",id:"returnfin",price:146},{kind:"sell",id:"welcomefin",price:136},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoReturnmere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoReturnmere",price:405});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoReturnmere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoReturnmere",price:395});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="homewardSupper"}))
  L.recipes.push({meal:"homewardSupper",needs:{returnfin:1,homeplum:1}});

/* ---------- geography: Returnmere, the Shore of the Kept Return,
   in the far south-east sea, east of Frostmere Reach and south of the Cindermere Coast, where the thirteenth verse's
   question had a tide to be welcomed home into a place.
   Return terraces, returnfoam paths, tideglass pools,
   star-glass roofs. The ellipse is kept clear of Frostmere's north shore by the shallow return channel, and of the Cindermere Coast by open water. -------------------------------------- */
var RETURN={x:137,y:84,rx:8.5,ry:4.6};
(function carveReturnmere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-RETURN.x)/RETURN.rx,ey=(y+.5-RETURN.y)/RETURN.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* return terraces north, returnfoam rows southeast and southwest */
  stamp(worldTiles,129,80,15,4,T.IGRASS);
  stamp(worldTiles,127,85,8,4,T.ISAND);
  stamp(worldTiles,139,85,6,4,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-130)/1.5,py=(y+.5-82.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-142)/1.3,qy=(y+.5-87.2)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[87][141]=T.ISAND; /* pool edge */
  stamp(worldTiles,126,83,4,3,T.DOCK);
  stampPath(worldTiles,128,84,137,84,1.1,T.DIRT);
  stampPath(worldTiles,137,84,140,83,1,T.DIRT);
  stampPath(worldTiles,137,84,131,83,1,T.DIRT);
  stampPath(worldTiles,137,84,132,85,1,T.DIRT);
  stampPath(worldTiles,137,84,137,87,1,T.DIRT);
  stampPath(worldTiles,137,84,145,84,1,T.DIRT);
  stampPath(worldTiles,137,84,142,87,1,T.DIRT);
  BUILDINGS.push(
    {x:137,y:80,w:6,h:3,wall:"#f4f6fc",roof:"#3a9d8f",roofD:"#2a7a6e",
     sign:"THE THIRTEENTH VERSE",signBg:"#5e2a4a",awning:"#fff3d8",chimney:true,door:"#5e2a4a"},
    {x:128,y:80,w:6,h:3,wall:"#eef0fa",roof:"#8a4a7a",roofD:"#6e3a62",
     sign:"THE RETURNWRIGHT'S BOTHY",signBg:"#274a5e",awning:"#7ad8b8",door:"#274a5e",tower:true},
    {x:128,y:86,w:6,h:3,wall:"#fdf0dc",roof:"#8a4a7a",roofD:"#6e3a62",
     sign:"PETRA'S PROVISIONS",signBg:"#5e3a1e",awning:"#f28ab2",door:"#5e3a1e"});
  for(y=79;y<90;y++)for(x=127;x<148;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* a shallow return channel keeps Returnmere its own shore:
     no walking to Frostmere before the thirteenth verse */
  for(x=127;x<148;x++){
    worldTiles[89][x]=T.SHALLOW;worldSolid[89][x]=true;
  }
  /* and down the west side, where Frostmere's north tip reaches
     up to meet the return terraces: no walking ashore early */
  for(y=86;y<90;y++){worldTiles[y][126]=T.SHALLOW;worldSolid[y][126]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[144,84],[139,83],[130,83],[132,85],[136,84],[136,87],[128,84],[139,86],[140,83],[145,84],[138,83],[140,84],[132,83],[127,86],[135,86],[128,85],[143,82],[143,86],[141,87],[137,83],[129,84],[142,87],[137,85],[129,87],[128,83],[143,85],[144,86],[142,87],[135,86],[128,83]];
  for(y=80;y<88;y++)for(x=128;x<146;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,returnmere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=79;y<90;y++)for(x=124;x<148;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:137,y:83},{x:129,y:84},{x:136,y:86});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:143,y:85,barrel:true},{x:128,y:87,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:128,y:81,s:1.1,returnmere:true},{x:144,y:82,s:1,returnmere:true},
             {x:127,y:85,s:1.05,returnmere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:144,y:86,lean:.16},{x:128,y:83,lean:-.13});
  worldSolid[86][144]=true;worldSolid[83][128]=true;
  SIGNS.push({x:140,y:83,name:"Returnmere Board",lines:[
    "RETURNMERE — THE KEPT-RETURN SHORE, TWENTY-SECOND SHORE",
    "Inn and returnwright's bothy north, provisions southwest, and the Homeward Deep below the south stones. Mind the return-lanterns: ring them in the order the shore remembers — seven, thirteen, four, fourteen, nine, two, eleven, six, twelve, eight, one, ten, five, three. All fourteen in order opens the Deep.",
    "— I. Marrow, innkeeper. Visitors the deep has answered thirteen times get the good prices. Visitors it hasn't get directions home, welcomed home."]});
  worldSolid[83][140]=true;
  SIGNS.push({x:138,y:87,name:"Return Stone",lines:[
    "THE HOMEWARD DEEP",
    "Fourteen return-lanterns keep the reliquary. Ring them in the order the shore remembers — seven, thirteen, four, fourteen, nine, two, eleven, six, twelve, eight, one, ten, five, three — and a wrong note steps you back two lanterns — the return tide takes two, and holds the rest. Take only what the kept-return shore gives back. The Unreturned below keeps what nobody welcomed home, and the grudge."]});
  worldSolid[87][138]=true;
  worldSolid[87][137]=true;
  function reachable(tx,ty){
    var seen={},q=[[128,84]];seen["128,84"]=1;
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
  [[140,83],[131,83],[132,85],[137,84],[137,87],[145,84],[139,86],[128,86]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(128,tg[0]);cx<=Math.max(128,tg[0]);cx++)
        if(worldTiles[84][cx]!==T.SEA&&worldTiles[84][cx]!==T.SHALLOW)worldSolid[84][cx]=false;
      for(var cy=Math.min(84,tg[1]);cy<=Math.max(84,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].returnmere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[87][137]=true;
  worldSolid[83][140]=true;
  worldSolid[87][138]=true;
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in tideglass ink: in the far south-east sea east of Frostmere Reach, past the ember water, the return current opens for crews the deep has answered thirteen times. Returnmere keeps its homeward there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint22(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Homeward Deep, below the return stones --- */
var homewardMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.homeward=homewardMap;
MAP_TORCHES.homeward=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Returnmere folk ---------- */
addNPC({name:"Ines Marrow",role:"Innkeeper · The Thirteenth Verse",x:139,y:83,
  look:{skin:"#e8c49a",hair:"#3a3a6e",bun:true,tunic:"#7ad8b8",skirt:"#8a4a7a",apron:"#f4f6fc"},
  lines:["Ines Marrow. I keep the inn, the dock ledger, and the thirteenth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Mira Solace counts cups, and leave the count welcomed home.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unreturned rehearses down there, unreturned. I tell them it's the return-lanterns settling. Mostly I believe that."]});
addNPC({name:"Joss Marlin",role:"Returnwright · The Returnwright's Bothy",x:130,y:83,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a24",bun:true,headband:"#fff3d8",tunic:"#8a4a7a",skirt:"#6e3a62",apron:"#f7ecd8"},
  lines:["Joss Marlin. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome — and I keep what Hester leaves returned. Somebody has to mind what stays returned.",
    "The Fourteenth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the return-lanterns keep. Ring them in order. Earn it properly."]});
addNPC({name:"Petra Quinn",role:"Provisioner & fisher · Returnmere",x:132,y:85,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#f28ab2",tunic:"#8a4a7a",pants:"#4a4238",satchel:true},
  lines:["Petra Quinn. Provisions, potions, homeplums from the return terrace, and returnfoam seeds for the trade — Ysolt in Gulvane pays ◆405 a crate and pretends she isn't excited. I leave that in the ledger welcomed home. She is excited.",
    "Returnfin run tideglass off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Noor Ellis",role:"Lantern-runner · Returnmere",x:137,y:84,lantern:true,
  waypoints:[[137,84],[139,84],[137,85],[135,84]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#7ad8b8",headband:"#fff3d8",tunic:"#fff3d8",pants:"#5e3a1e"},
  lines:["I'm Noor. I run lantern errands for Ines when the light is right, which is always, because the light here has a schedule and no gardener. Joss is my aunt. She says the return-lanterns are a lock the kept-return shore picks.",
    "Seven, thirteen, four, fourteen, nine, two, eleven, six, twelve, eight, one, ten, five, three — that's the order the shore remembers, every listening. Ring them so, and the reliquary opens. When it does, something below stands up. Don't tell Ines I said that."]});

/* ---------- Returnmere & Deep foes and treasure (appended) - */
var KIND22={
  returnclamp:{hp:365,xp:205,gold:[145,205],name:"Returnclamp"},
  returnwraith:{hp:345,xp:210,gold:[150,210],name:"Return Wraith"},
  returnbrute:{hp:730,xp:270,gold:[205,270],name:"Returnmere Brute"},
  unreturned:{hp:2420,xp:1850,gold:[2350,2650],name:"The Unreturned"}
};
function addKind22(kind,map,x,y,scale){
  var base=(kind==="returnwraith"||kind==="unreturned")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND22[kind].hp*(scale||1));
  return e;
}
addKind22("returnclamp","world",143,81,1.25);
addKind22("returnwraith","world",128,81,1.25);
addKind22("returnbrute","world",127,88,1.4);
addKind22("returnwraith","homeward",8,10,1.3);
addKind22("returnwraith","homeward",35,10,1.3);
addKind22("returnclamp","homeward",16,20,1.35);
addKind22("returnclamp","homeward",27,20,1.35);
addKind22("returnbrute","homeward",21,13,1.5);
var returnmereBoss=addKind22("unreturned","homeward",21,6,2.4);
addChest("world",127,81,{gold:900},"Returnmere coffer");
addChest("world",143,87,{item:"elixir",amount:1},"Return cache");
addChest("homeward",5,7,{gold:950},"Return offering coffer");
addChest("homeward",38,7,{gold:950},"Return offering coffer");
addChest("homeward",18,4,{gear:"fourteenthKeepingBlade"},"Return reliquary");
addChest("homeward",21,3,{orb:"return"},"The return reliquary");
addPickup("homeplum","world",141,85,2);
addPickup("homeplum","world",129,84,2);
addPickup("potion","homeward",12,20,1);
addPickup("tonic","homeward",31,20,1);
addPickup("homeplum","homeward",21,18,1);
clearPoint22(127,81);clearPoint22(143,87);

/* ---------- landing, the return-current gate, doors -------- */
LANDINGS.push({id:"returnmere",label:"Land at Returnmere",verb:"LAND",
  x:128.5,y:84.5,dir:"right",shipX:125.5,shipY:85.5,heading:Math.PI,music:.8,
  toast:"Ashore at Returnmere",sub:"Return terraces, returnfoam paths, and light welcomed home."});
var _shipLocation22=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,125.5,85.5)<3)
    return"Moored at the Returnmere landing";
  return _shipLocation22();
};
/* the return current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Frostmere and Cindermere roads open around it, so no earlier voyage is
   fenced */
var RETURN_GATE={x:137,y:84,rx:7.8,ry:5.2,tier:22,name:"Returnmere",
  why:"The return current sets her back like a tideglass being welcomed home. In the south-east sea the chart is blank until the deep has answered thirteen times — the thirteenth verse leaves this shore welcomed home, and only for a crew that has heard it."};
var _updateSailing22=updateSailing;
updateSailing=function(dt){
  _updateSailing22(dt);
  if(returnmereUnlocked()||(window.__shoreUp&&!__shoreUp("returnmere"))||P.mode!=="sail")return;
  var dx=(ship.x-RETURN_GATE.x)/RETURN_GATE.rx;
  var dy=(ship.y-RETURN_GATE.y)/RETURN_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-RETURN_GATE.y,ship.x-RETURN_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(RETURN_GATE.x+Math.cos(a)*RETURN_GATE.rx,124.5,147.5);
      var by=clamp(RETURN_GATE.y+Math.sin(a)*RETURN_GATE.ry,78.5,90.5);
      var ex=(bx-RETURN_GATE.x)/RETURN_GATE.rx,ey=(by-RETURN_GATE.y)/RETURN_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt22=landAt;
landAt=function(sp){
  if(sp.id==="returnmere"&&!returnmereUnlocked()){
    showDialogue("Returnmere, the Shore of the Kept Return",[
      "The return current sets the Gullwing back like a tideglass being welcomed home. Somewhere at the south-east edge of the chart there is a shore the chart politely omits — Maren's kept-return margin for it is blank, for now.",
      "“Thirteenth-verse water, captain,” Wren says. “Answer the Still Water in kept-return order, and whatever we keep a return becomes a place. Not before.”"]);
    return;
  }
  _landAt22(sp);
  if(sp.id==="returnmere")setTimeout(function(){
    if(!flag("returnmereVisited")){
      setFlag("returnmereVisited");gainXp(80,P.x,P.y);
      toast("RETURNMERE — TWENTY-SECOND SHORE","An inn, a returnwright's bothy, provisions, and the Homeward Deep below.",6200);
      scene([
        {who:"Returnmere, the Shore of the Kept Return",text:"Return terraces holding the light in tideglass and star-glass, tideglass pools holding stars at noon, homeplums on the terrace wall — and below the south stones, a door the kept-return shore keeps knocking on, politely, since the thirteenth verse came back with a question about after after."},
        {who:"Ser Briony Hart",text:"In the far south-east sea, east of Frostmere Reach, past the ember water, exactly where the keeping of the return said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore — and now the kept-return shore, captain, in sight of Frostmere's far shore. The chart is learning to keep its homewards."},
        {who:"Wren Halloway",text:"Twenty-two shores. And this one only exists because the deep asked us what homecoming we would keep, and waited for the answer to become a place — in water we've sailed past for years. Together, as always. Eat before the dungeon — this shore's rule travels welcomed home."}],
        function(){updateObjective()});
    }
  },750);
};
function enterHomeward(){
  if(!returnmereUnlocked()){
    showDialogue("The Homeward Deep",[
      "The door below the south stones is shut the way a tideglass shuts — gradually, and then completely. This is thirteenth-verse water, captain: answer the Still Water in kept-return order, and the kept-return shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="homeward";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredHomeward")){
      setFlag("enteredHomeward");gainXp(76,P.x,P.y);
      toast("THE HOMEWARD DEEP","Fourteen return-lanterns, tideglass water, and an Unreturned keeping what nobody welcomed home.",6000);
      setTimeout(function(){scene([
        {who:"The Homeward Deep",text:"A hall below the return terrace, fourteen return-lanterns standing in still air — tideglass shells in a row, each holding a note the shore remembers — and at the far end, a tideglass brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Fourteen return-lanterns, captain, and a herald's warning for them: ring them in the order the shore remembers — seven, thirteen, four, fourteen, nine, two, eleven, six, twelve, eight, one, ten, five, three — and the reliquary opens. So does the Unreturned. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the kept-return shore. Because the kept-after-next ones were getting predictable. Together, as always — and mind the water. The water minds back, in tideglass."}])},700);
    }else toast("The Homeward Deep","The return-lanterns have rearranged themselves. Politely, but welcomed home.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitHomeward(){
  fadeSwap(function(){
    P.map="world";P.x=136.5;P.y=86.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Returnmere's return terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the fourteen return-lanterns: ring them in the order the shore
   remembers — 7, 13, 4, 14, 9, 2, 11, 6, 12, 8, 1, 10, 5, 3.
   A wrong note steps the count back two lanterns — the
   return tide takes two and holds the rest; there is no
   other penalty and no way to be stuck.
   Progress rides q.talk as a small count. */
var ECHO_ORDER=[7,13,4,14,9,2,11,6,12,8,1,10,5,3];
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174,1318,1396,1568];
var RETURN_ECHOES=[];
for(var ei=0;ei<14;ei++)RETURN_ECHOES.push({x:11.4+ei*1.65});
function echoProgress(){
  var n=Math.round(num("#echoReturn"));
  return (n>=0&&n<=14)?n:0;
}
function echoLine(){
  var p=echoProgress();
  return p+" / 14 return-lanterns rung in order"+
    (p>0&&p<14?" — next the shore remembers "+ECHO_ORDER[p]:"");
}
function touchEcho(i){
  if(flag("echoesReturnDone")){
    showDialogue("The fourteen return-lanterns",["All fourteen stand rung in the order the shore remembers, and the kept-return shore braids through them companionably now. The fourteenth keeping, for once, is settled — welcomed home, on purpose."]);
    return;
  }
  var p=echoProgress(),want=ECHO_ORDER[p]-1;
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[i]*2,.9,"sine",.05,null,.1);
  noiseSfx(.3,.04,1600);
  if(i!==want){
    setNum("#echoReturn",Math.max(0,p-2));
    spawnBurst(RETURN_ECHOES[i].x,20.5,"#e88ab0",22,2,.9,.09,-1.2);
    toast("The return tide takes two",
      "That was lantern "+(i+1)+"; the shore remembers "+ECHO_ORDER[Math.max(0,p-2)]+" there. Seven, thirteen, four, fourteen, nine, two, eleven, six, twelve, eight, one, ten, five, three — the return tide takes two, captain; two steps back, no more.",
      5600);
    updateObjective();
    return;
  }
  p++;setNum("#echoReturn",p);restoreMp(4);
  spawnBurst(RETURN_ECHOES[i].x,20.5,"#7ad8b8",26,2.2,.9,.09,-1.2);
  if(p<14){
    toast("Lantern "+(i+1)+" answers, in order",
      echoLine()+". The order the shore remembers: seven, thirteen, four, fourteen, nine, two, eleven, six, twelve, eight, one, ten, five, three.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesReturnDone");gainXp(230,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Homeward Deep",text:"Seven. Thirteen. Four. Fourteen. Nine. Two. Eleven. Six. Twelve. Eight. One. Ten. Five. Three. The return-lanterns stand rung in the order the shore remembers, the still air braids through them in one whole fourteenth keeping — and the tideglass brightness at the far end of the hall stands up with it, unreturned-straight."},
    {who:"The Unreturned",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNRETURNED. WHO COMES INTO THE INSIDE OF THE FOURTEENTH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in fourteen return-lanterns! Captain — together, like always! The return reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNRETURNED","Stand in order, captain. Mind the keeping of the return.",6400)});
}
/* the return door between the kept-after-next shore and the
   kept-return shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the tideglass */
function portalToReturnmere(){
  if(!returnmereUnlocked()){
    showDialogue("The Shore of the Kept Return",[
      "The tideglass light in the return stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a thirteenth verse.",
      "Answer the Still Water in kept-after-next order, captain, and sail the return current at the south-east edge of the chart. Then the tideglass will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=128.5;P.y=84.5;P.dir="right";clickTarget=null;
    ship.x=125.5;ship.y=85.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("returnmereVisited"))setFlag("returnmereVisited");
    toast("Returnmere, the Shore of the Kept Return","The return terraces were listening for you, specifically. In the keeping of the return, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToWelcomemere22(){
  if(!flag("welcomemereVisited")&&!flag("stillVerse12Met")){
    showDialogue("Welcomemere, the Kept-After-After-After Shore",[
      "The tideglass light in the return stones leans toward a shore the chart shows now: Welcomemere, twentieth shore, far north across the chart.",
      "Sail there first, captain — answer the twelfth verse, then the return current at the chart's edge. After that, tideglass and lantern will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=143.5;P.y=6.5;P.dir="left";clickTarget=null;
    ship.x=128.5;ship.y=7.5;ship.heading=0;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Welcomemere, the Kept-After-After-After Shore","Tideglass and lantern keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:136.5,y:87.5,r:2.4,label:"Enter the Homeward Deep",verb:"ENTER",fn:enterHomeward},
  {map:"homeward",x:22.5,y:30.4,r:2.4,label:"Climb back to Returnmere",verb:"LEAVE",fn:exitHomeward},
  {map:"homeward",x:22.5,y:24.5,r:2,label:"Read the return tablet",verb:"READ",fn:function(){
    showDialogue("Return Tablet",["'WE KEPT THE KEEPING OF THE RETURN IN RETURN-ECHOES SO THE SHORE WOULD REMEMBER WHAT THE THIRTEENTH VERSE ASKED. RING THEM IN THE ORDER THE SHORE REMEMBERS — SEVEN, THIRTEEN, FOUR, FOURTEEN, NINE, TWO, ELEVEN, SIX, TWELVE, EIGHT, ONE, TEN, FIVE, THREE. TAKE ONLY WHAT THE KEPT-RETURN SHORE GIVES BACK.'",
      "Underneath, in an lantern-runner's careful hand: '— a wrong note steps you back two. the return tide holds the rest. it hums at the edges, for whoever comes next. — N.E.'"]);}},
  {map:"homeward",x:19.5,y:27.5,r:2.2,label:"Let the fourteen return-lanterns go quiet",verb:"RESET",fn:function(){
    if(flag("echoesReturnDone")){
      showDialogue("The fourteen return-lanterns",["All fourteen stand rung in order. The lever, wisely, declines to restart a settled fourteenth keeping."]);
      return;
    }
    setNum("#echoReturn",0);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The return-lanterns go quiet","Seven, thirteen, four, fourteen, nine, two, eleven, six, twelve, eight, one, ten, five, three — the fourteenth keeping, from the top.",4600);
    updateObjective();
  }},
  {map:"world",x:144.5,y:84.5,r:2.3,label:"Step through to Welcomemere",verb:"STEP IN",fn:portalToWelcomemere22},
  {map:"world",x:145.5,y:5.5,r:2.3,label:"Step through to the Shore of the Kept Return",verb:"STEP IN",fn:portalToReturnmere},
  {map:"world",x:127.5,y:84.5,r:2.3,label:"Fish from the Returnmere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:124,y:84.5,zone:"returnmere",label:"Fish from the Returnmere dock"})}},
  {map:"world",x:139.5,y:86.5,r:2.3,label:"Cook at the Returnmere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Returnmere terrace fire")}},
  {map:"world",x:140.5,y:83.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Returnmere",
      L.cargo?L.cargo.lines().concat(["Returnfoam Seeds — buy ◆205 from Petra Quinn, sell ◆405 to Ysolt in Gulvane, ◆395 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Returnfoam Seeds — buy ◆205 from Petra Quinn, sell ◆405 to Ysolt in Gulvane, ◆395 to Corin at Vaelmere."]);}});
RETURN_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"homeward",x:b.x,y:20.5,r:1.9,
    label:"Ring return-lantern "+(i+1)+" of fourteen",verb:"RING",
    fn:function(){touchEcho(i)}});
});
clearPoint22(140.5,83.5);clearPoint22(139.5,86.5);clearPoint22(144.5,84.5);
clearPoint22(145.5,5.5);clearPoint22(127.5,84.5);
L.returnmereUnlocked=returnmereUnlocked;
L.returnGate=RETURN_GATE;
L.returnEchoes=RETURN_ECHOES;
L.returnEchoOrder=ECHO_ORDER;
L.returnEchoProgress=echoProgress;
L.returnEchoLine=echoLine;
L.touchReturnEcho=touchEcho;
L.enterHomeward=enterHomeward;
L.portalToReturnmere=portalToReturnmere;
L.kind22=KIND22;
})();
