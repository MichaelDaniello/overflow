/* Leviathan game script 100 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XXIII — Homemere, the
   Shore of the Welcomed Home, the twenty-third shore, in
   the far west sea west of Sothmere Isle, past the sunset
   water: whatever the fourteenth verse left welcomed-home,
   kept into threshold terraces, duskfoam paths and
   duskglass pools that hold the last light at noon; the
   Threshold Deep and its fifteen threshold-lanterns, lit
   by mirror-rule — a lantern answers its mirror across
   the threshold, and their neighbors borrow the light;
   crew shore leave, chapter fourteen; crew personal
   quests, thirteenth chapters, resolving here; a twelfth
   rematch season against the whole rival roster; and the
   fifteenth verse of the Still Water, answered in
   welcomed-home order — gale first, the door open, and
   the rest left with a light in the window. Canon held:
   a homecoming kept is not a conquest either, and
   Leviathan is still the name sailors give the deep,
   rumored, not proven — answered, never killed. All new
   state rides in P.q.talk / P.q.scenes / items / gear /
   orbs, so LEV2 save codes carry it and old codes load
   unchanged. Chest and pickup indices are appended,
   never moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff23(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle23(){return L.ngCycle?L.ngCycle():0}
/* Homemere is charted only once the deep has answered
   fourteen times: whatever the crew said they would
   welcome home has had a tide to become a place — in
   sunset water west of Sothmere they have sailed past
   for years */
function homemereUnlocked(){
  return flag("homemereVisited")||flag("stillVerse14Met");
}

/* ---------- new goods: thresholdfin & duskplum, a threshold
   supper, fifteenth-keeping gear, keepsakes, cargo, Home Orb - */
function mealUse23(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The welcomed-home shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.thresholdfin={name:"Thresholdfin",icon:"fish",color:"#e8734a",
  desc:"A duskglass fish from Homemere's dock, always arriving a breath after you expect it, trailing duskfoam. Bake it into a supper with duskplum, or sell it to Iris Callan."};
ITEMS.duskplum={name:"Duskplum",icon:"herb",color:"#f2c8a8",
  desc:"Homemere threshold terrace fruit, duskglass as a held note, ripening a day late where the fourteenth verse asked what comes for whoever comes next. A cooking ingredient — it is ready after it is ready, and proud of it."};
ITEMS.thresholdSupper={name:"Threshold Supper",icon:"meal",color:"#f2b84a",
  desc:"Restores 285 HP and 112 MP. ATK +22, DEF +20 for 5 minutes. June Marigold writes the recipe homecoming, in duskglass ink, and serves it today exactly as remembered.",
  use:mealUse23(285,112,22,20,5,"Threshold Supper")};
ITEMS.cargoHomemere={name:"Duskfoam Seeds",color:"#fff3d8",icon:"shell",
  desc:"Cargo. Homemere seed packets for duskglass pools nobody has dug yet, labeled in a careful hand with the year after next's weather. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.fifteenthKeepingBlade={slot:"weapon",name:"Fifteenth Keeping Blade",icon:"sword",color:"#f2b84a",atk:88,sockets:3,
  desc:"The Threshold Deep's own blade, kept for whoever lights the fifteen threshold-lanterns together. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the homecoming — and everything still welcomed home around them. ATK +88 · 3 Orb sockets."};
GEAR.homemereCoat={slot:"armor",name:"Homemere Coat",icon:"armor",color:"#6e3a5e",def:48,sockets:2,
  desc:"Homemere threshold-cloth over riveted linen, sewn for weather that has not happened yet, twice removed, and stronger for the waiting. DEF +48 · 2 Orb sockets."};
GEAR.homemereCharm={slot:"charm",name:"Homemere Charm",icon:"charm",color:"#fff3d8",maxHp:38,maxMp:36,atk:2,def:2,
  desc:"A thumb-sized duskglass shell in duskglass glass and star-glass: 'here be listening — welcomed home, on purpose.' Max HP +38, Max MP +36, ATK +2, DEF +2."};
GEAR.fourteenthAfternoon={slot:"charm",name:"The Fourteenth Afternoon",icon:"charm",color:"#d8f2e8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, fourteen chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.twelfthSeasonPennant={slot:"charm",name:"The Twelfth Season Pennant",icon:"charm",color:"#e8734a",maxHp:36,maxMp:32,atk:5,def:3,
  desc:"Won against every rival on the board a twelfth time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +36, Max MP +32, ATK +5, DEF +3."};
GEAR.thirteenthChapter={slot:"charm",name:"The Thirteenth Chapter",icon:"charm",color:"#a8e8d8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, thirteen chapters of personal matters, every choice landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.wrenHome={slot:"charm",name:"Wren's Homecoming",icon:"charm",color:"#3aa8d8",maxHp:26,maxMp:24,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +26, Max MP +24, ATK +2, DEF +2."};
GEAR.marenHomeAtlas={slot:"charm",name:"Maren's Home Atlas",icon:"charm",color:"#e8734a",maxHp:24,maxMp:30,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, later, and one welcomed-home shore at the western edge of the chart — charted from inside, with crew. Max HP +24, Max MP +30, ATK +2, DEF +2."};
GEAR.tovaHomeSpring={slot:"charm",name:"Tova's Home Spring",icon:"charm",color:"#b8f2ff",maxHp:30,maxMp:22,atk:2,def:3,
  desc:"Warmth welcomed home from a welcomed-home shore, for Frostmere and for the crew. Max HP +30, Max MP +22, ATK +2, DEF +3."};
GEAR.brionyHomeStandard={slot:"charm",name:"Briony's Home Standard",icon:"charm",color:"#f2c85a",maxHp:28,maxMp:24,atk:3,def:2,
  desc:"Announced on a welcomed-home shore, in fifteen threshold-lanterns and one whole chord: herself, at last, among her crew. Max HP +28, Max MP +24, ATK +3, DEF +2."};
GEAR.odessaHomeBerth={slot:"charm",name:"Odessa's Home Berth",icon:"charm",color:"#c83a4a",maxHp:26,maxMp:26,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a return kept for two ships — one weather, welcomed home. Max HP +26, Max MP +26, ATK +3, DEF +2."};
GEAR.fifteenthVerse={slot:"charm",name:"The Fifteenth Verse",icon:"charm",color:"#e8734a",maxHp:68,maxMp:64,atk:10,def:10,
  desc:"Not a trophy. A verse — four notes answered in welcomed-home order, and the rest left with a light in the window, on purpose. It hums in four notes when the water goes still, and keeps the homecoming keeping to itself. Max HP +68, Max MP +64, ATK +10, DEF +10."};
ORBS.home={name:"Home Orb",color:"#e8734a",spell:"The Fifteenth Keeping",mp:20,
  desc:"Slot it to cast The Fifteenth Keeping (20 MP): everything welcomed home shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["thresholdfin","duskplum","thresholdSupper","cargoHomemere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.home==null)P.orbsOwned.home=0;
SHOPS.fourteenthVerseInn={title:"THE FOURTEENTH VERSE",
  greet:"June Marigold sets out six cups, counts them, and leaves the count welcomed home in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the threshold-lanterns can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:76,name:"Rest until morning",icon:"moon",color:"#e8734a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:40,name:"Duskplum broth",icon:"meal",color:"#f2b84a",desc:"Restore 70 HP. Something in it is definitely thresholdfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"duskplum",price:45},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.thresholdwrightsBothy={title:"THE THRESHOLDWRIGHT'S BOTHY",
  greet:"Marlow Fenwick holds a coat up to the light and the light arrives late through it. “Threshold-cloth, captain. Welcomed home, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — and I keep what Joss leaves welcomed home.”",
  entries:[{kind:"gear",id:"homemereCoat",price:3200},{kind:"gear",id:"homemereCharm",price:1950},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.iris={title:"IRIS CALLAN — PROVISIONS",
  greet:"Iris Callan weighs duskplums against a brass chart-weight, finds the plums heavier, and leaves the ledger welcomed home. “Provisions, potions, duskfoam seeds for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"duskplum",price:43},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoHomemere",price:215},
           {kind:"sell",id:"thresholdfin",price:156},{kind:"sell",id:"returnfin",price:136},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoHomemere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoHomemere",price:425});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoHomemere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoHomemere",price:415});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="thresholdSupper"}))
  L.recipes.push({meal:"thresholdSupper",needs:{thresholdfin:1,duskplum:1}});

/* ---------- geography: Homemere, the Shore of the Welcomed Home,
   in the far west sea, west of Sothmere Isle, past the sunset water, where the fourteenth verse's
   question had a tide to be welcomed home into a place.
   Threshold terraces, duskfoam paths, duskglass pools,
   star-glass roofs. The ellipse is kept its own shore by the shallow sunset strait against Sothmere's north-west shallows. -------------------------------------- */
var HOME={x:14,y:70,rx:8.5,ry:4.6};
(function carveHomemere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-HOME.x)/HOME.rx,ey=(y+.5-HOME.y)/HOME.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* threshold terraces north, duskfoam rows southeast and southwest */
  stamp(worldTiles,6,66,15,4,T.IGRASS);
  stamp(worldTiles,4,71,8,4,T.ISAND);
  stamp(worldTiles,16,71,6,4,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-7)/1.5,py=(y+.5-68.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-19)/1.3,qy=(y+.5-73.2)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[73][18]=T.ISAND; /* pool edge */
  stamp(worldTiles,3,69,4,3,T.DOCK);
  stampPath(worldTiles,5,70,14,70,1.1,T.DIRT);
  stampPath(worldTiles,14,70,17,69,1,T.DIRT);
  stampPath(worldTiles,14,70,8,69,1,T.DIRT);
  stampPath(worldTiles,14,70,9,71,1,T.DIRT);
  stampPath(worldTiles,14,70,14,73,1,T.DIRT);
  stampPath(worldTiles,14,70,22,70,1,T.DIRT);
  stampPath(worldTiles,14,70,19,73,1,T.DIRT);
  BUILDINGS.push(
    {x:14,y:66,w:6,h:3,wall:"#f4f6fc",roof:"#3a9d8f",roofD:"#2a7a6e",
     sign:"THE FOURTEENTH VERSE",signBg:"#5e2a4a",awning:"#fff3d8",chimney:true,door:"#5e2a4a"},
    {x:5,y:66,w:6,h:3,wall:"#eef0fa",roof:"#6e3a5e",roofD:"#6e3a62",
     sign:"THE THRESHOLDWRIGHT'S BOTHY",signBg:"#274a5e",awning:"#f2b84a",door:"#274a5e",tower:true},
    {x:5,y:72,w:6,h:3,wall:"#fdf0dc",roof:"#6e3a5e",roofD:"#6e3a62",
     sign:"IRIS'S PROVISIONS",signBg:"#5e3a1e",awning:"#e8734a",door:"#5e3a1e"});
  for(y=65;y<76;y++)for(x=4;x<25;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* a shallow sunset strait keeps Homemere its own shore:
     no walking in from Sothmere Isle before the
     fourteenth verse — a column down the east side and a
     row along the south, cut through Sothmere's north-west
     shallows without severing the isle */
  for(y=68;y<77;y++){worldTiles[y][22]=T.SHALLOW;worldSolid[y][22]=true}
  for(x=12;x<23;x++){worldTiles[75][x]=T.SHALLOW;worldSolid[75][x]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[21,70],[16,69],[7,69],[9,71],[13,70],[13,73],[5,70],[16,72],[17,69],[22,70],[15,69],[17,70],[9,69],[4,72],[12,72],[5,71],[20,68],[20,72],[18,73],[14,69],[6,70],[19,73],[14,71],[6,73],[5,69],[20,71],[21,72],[19,73],[12,72],[5,69]];
  for(y=66;y<74;y++)for(x=5;x<23;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,homemere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=65;y<76;y++)for(x=1;x<25;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:14,y:69},{x:6,y:70},{x:13,y:72});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:20,y:71,barrel:true},{x:5,y:73,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:5,y:67,s:1.1,homemere:true},{x:21,y:68,s:1,homemere:true},
             {x:4,y:71,s:1.05,homemere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:21,y:72,lean:.16},{x:5,y:69,lean:-.13});
  worldSolid[72][21]=true;worldSolid[69][5]=true;
  SIGNS.push({x:17,y:69,name:"Homemere Board",lines:[
    "HOMEMERE — THE WELCOMED-HOME SHORE, TWENTY-THIRD SHORE",
    "Inn and thresholdwright's bothy north, provisions southwest, and the Threshold Deep below the south stones. Mind the threshold-lanterns below: a lantern answers its mirror across the threshold, and their neighbors borrow the light. All fifteen lit together opens the Deep.",
    "— J. Marigold, innkeeper. Visitors the deep has answered fourteen times get the good prices. Visitors it hasn't get directions home, welcomed home."]});
  worldSolid[69][17]=true;
  SIGNS.push({x:15,y:73,name:"Home Stone",lines:[
    "THE THRESHOLD DEEP",
    "Fifteen threshold-lanterns keep the reliquary. A lantern answers its mirror across the threshold, and their neighbors borrow the light — nobody is lit alone here. Light all fifteen together; the lever by the door re-deals the pattern. Take only what the welcomed-home shore gives back. The Unhomed below keeps what nobody welcomed home, and the grudge."]});
  worldSolid[73][15]=true;
  worldSolid[73][14]=true;
  function reachable(tx,ty){
    var seen={},q=[[5,70]];seen["5,70"]=1;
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
  [[17,69],[8,69],[9,71],[14,70],[14,73],[22,70],[16,72],[5,72]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(5,tg[0]);cx<=Math.max(5,tg[0]);cx++)
        if(worldTiles[70][cx]!==T.SEA&&worldTiles[70][cx]!==T.SHALLOW)worldSolid[70][cx]=false;
      for(var cy=Math.min(70,tg[1]);cy<=Math.max(70,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].homemere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[73][14]=true;
  worldSolid[69][17]=true;
  worldSolid[73][15]=true;
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in duskglass ink: in the far west sea west of Sothmere Isle, past the sunset water, the home current opens for crews the deep has answered fourteen times. Homemere keeps its threshold there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint23(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Threshold Deep, below the threshold stones --- */
var thresholdMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.threshold=thresholdMap;
MAP_TORCHES.threshold=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Homemere folk ---------- */
addNPC({name:"June Marigold",role:"Innkeeper · The Fourteenth Verse",x:16,y:69,
  look:{skin:"#e8c49a",hair:"#3a3a6e",bun:true,tunic:"#f2b84a",skirt:"#6e3a5e",apron:"#f4f6fc"},
  lines:["June Marigold. I keep the inn, the dock ledger, and the fourteenth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Mira Solace counts cups, and leave the count welcomed home.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unhomed rehearses down there, unhomed. I tell them it's the threshold-lanterns settling. Mostly I believe that."]});
addNPC({name:"Marlow Fenwick",role:"Thresholdwright · The Thresholdwright's Bothy",x:7,y:69,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a24",bun:true,headband:"#fff3d8",tunic:"#6e3a5e",skirt:"#6e3a62",apron:"#f7ecd8"},
  lines:["Marlow Fenwick. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — and I keep what Joss leaves welcomed home. Somebody has to mind what stays welcomed home.",
    "The Fifteenth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the threshold-lanterns keep. Light them together, mirror to mirror. Earn it properly."]});
addNPC({name:"Iris Callan",role:"Provisioner & fisher · Homemere",x:9,y:71,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#e8734a",tunic:"#6e3a5e",pants:"#4a4238",satchel:true},
  lines:["Iris Callan. Provisions, potions, duskplums from the threshold terrace, and duskfoam seeds for the trade — Ysolt in Gulvane pays ◆425 a crate and pretends she isn't excited. I leave that in the ledger welcomed home. She is excited.",
    "Thresholdfin run duskglass off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Tilly Ash",role:"Lantern-runner · Homemere",x:14,y:70,lantern:true,
  waypoints:[[14,70],[16,70],[14,71],[12,70]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#f2b84a",headband:"#fff3d8",tunic:"#fff3d8",pants:"#5e3a1e"},
  lines:["I'm Tilly. I run lantern errands for June when the light is right, which is always, because the light here has a schedule and no gardener. Marlow is my aunt. She says the threshold-lanterns are a lock the welcomed-home shore picks.",
    "A lantern answers its mirror, captain, and their neighbors borrow the light — nobody lit alone, that's the rule of the house. Light all fifteen together and the reliquary opens. When it does, something below stands up. Don't tell June I said that."]});

/* ---------- Homemere & Deep foes and treasure (appended) - */
var KIND23={
  homeclamp:{hp:390,xp:220,gold:[155,220],name:"Homeclamp"},
  homewraith:{hp:370,xp:225,gold:[160,225],name:"Home Wraith"},
  homebrute:{hp:780,xp:290,gold:[220,290],name:"Homemere Brute"},
  unhomed:{hp:2620,xp:1950,gold:[2500,2800],name:"The Unhomed"}
};
function addKind23(kind,map,x,y,scale){
  var base=(kind==="homewraith"||kind==="unhomed")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND23[kind].hp*(scale||1));
  return e;
}
addKind23("homeclamp","world",20,67,1.25);
addKind23("homewraith","world",5,67,1.25);
addKind23("homebrute","world",4,74,1.4);
addKind23("homewraith","threshold",8,10,1.3);
addKind23("homewraith","threshold",35,10,1.3);
addKind23("homeclamp","threshold",16,20,1.35);
addKind23("homeclamp","threshold",27,20,1.35);
addKind23("homebrute","threshold",21,13,1.5);
var homemereBoss=addKind23("unhomed","threshold",21,6,2.4);
addChest("world",4,67,{gold:900},"Homemere coffer");
addChest("world",20,73,{item:"elixir",amount:1},"Home cache");
addChest("threshold",5,7,{gold:950},"Home offering coffer");
addChest("threshold",38,7,{gold:950},"Home offering coffer");
addChest("threshold",18,4,{gear:"fifteenthKeepingBlade"},"Home reliquary");
addChest("threshold",21,3,{orb:"home"},"The home reliquary");
addPickup("duskplum","world",18,71,2);
addPickup("duskplum","world",6,70,2);
addPickup("potion","threshold",12,20,1);
addPickup("tonic","threshold",31,20,1);
addPickup("duskplum","threshold",21,18,1);
clearPoint23(4,67);clearPoint23(20,73);

/* ---------- landing, the return-current gate, doors -------- */
LANDINGS.push({id:"homemere",label:"Land at Homemere",verb:"LAND",
  x:5.5,y:70.5,dir:"right",shipX:2.5,shipY:71.5,heading:Math.PI,music:.8,
  toast:"Ashore at Homemere",sub:"Threshold terraces, duskfoam paths, and light welcomed home."});
var _shipLocation23=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,2.5,71.5)<3)
    return"Moored at the Homemere landing";
  return _shipLocation23();
};
/* the home current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Frostmere and Cindermere roads open around it, so no earlier voyage is
   fenced */
var HOME_GATE={x:14,y:70,rx:7.8,ry:5.2,tier:23,name:"Homemere",
  why:"The home current sets her back like a duskglass being welcomed home. In the west sea the chart is blank until the deep has answered fourteen times — the fourteenth verse leaves this shore welcomed home, and only for a crew that has heard it."};
var _updateSailing23=updateSailing;
updateSailing=function(dt){
  _updateSailing23(dt);
  if(homemereUnlocked()||(window.__shoreUp&&!__shoreUp("homemere"))||P.mode!=="sail")return;
  var dx=(ship.x-HOME_GATE.x)/HOME_GATE.rx;
  var dy=(ship.y-HOME_GATE.y)/HOME_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-HOME_GATE.y,ship.x-HOME_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(HOME_GATE.x+Math.cos(a)*HOME_GATE.rx,1.5,24.5);
      var by=clamp(HOME_GATE.y+Math.sin(a)*HOME_GATE.ry,64.5,76.5);
      var ex=(bx-HOME_GATE.x)/HOME_GATE.rx,ey=(by-HOME_GATE.y)/HOME_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt23=landAt;
landAt=function(sp){
  if(sp.id==="homemere"&&!homemereUnlocked()){
    showDialogue("Homemere, the Shore of the Welcomed Home",[
      "The home current sets the Gullwing back like a duskglass being welcomed home. Somewhere at the western edge of the chart there is a shore the chart politely omits — Maren's welcomed-home margin for it is blank, for now.",
      "“Fourteenth-verse water, captain,” Wren says. “Answer the Still Water in welcomed-home order, and whatever we keep a return becomes a place. Not before.”"]);
    return;
  }
  _landAt23(sp);
  if(sp.id==="homemere")setTimeout(function(){
    if(!flag("homemereVisited")){
      setFlag("homemereVisited");gainXp(80,P.x,P.y);
      toast("HOMEMERE — TWENTY-THIRD SHORE","An inn, a thresholdwright's bothy, provisions, and the Threshold Deep below.",6200);
      scene([
        {who:"Homemere, the Shore of the Welcomed Home",text:"Threshold terraces holding the light in duskglass and star-glass, duskglass pools holding stars at noon, duskplums on the terrace wall — and below the south stones, a door the welcomed-home shore keeps knocking on, politely, since the fourteenth verse came back with a question about after after."},
        {who:"Ser Briony Hart",text:"In the far west sea, west of Sothmere Isle, past the sunset water, exactly where the keeping of the homecoming said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore — and now the welcomed-home shore, captain, in sight of Sothmere's standing stones. The chart is learning to keep its thresholds."},
        {who:"Wren Halloway",text:"Twenty-three shores. And this one only exists because the deep asked us what homecoming we would keep, and waited for the answer to become a place — in water we've sailed past for years. Together, as always. Eat before the dungeon — this shore's rule travels welcomed home."}],
        function(){updateObjective()});
    }
  },750);
};
function enterThreshold(){
  if(!homemereUnlocked()){
    showDialogue("The Threshold Deep",[
      "The door below the south stones is shut the way a duskglass shuts — gradually, and then completely. This is fourteenth-verse water, captain: answer the Still Water in welcomed-home order, and the welcomed-home shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="threshold";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredThreshold")){
      setFlag("enteredThreshold");gainXp(76,P.x,P.y);
      toast("THE THRESHOLD DEEP","Fifteen threshold-lanterns, duskglass water, and an Unhomed keeping what nobody welcomed home.",6000);
      setTimeout(function(){scene([
        {who:"The Threshold Deep",text:"A hall below the threshold terrace, fifteen threshold-lanterns standing in still air — duskglass shells in a row, each holding a note the shore remembers — and at the far end, a duskglass brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Fifteen threshold-lanterns, captain, and a herald's warning for them: a lantern answers its mirror across the threshold, and their neighbors borrow the light. Light all fifteen together and the reliquary opens. So does the Unhomed. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the welcomed-home shore. Because the kept-after-next ones were getting predictable. Together, as always — and mind the water. The water minds back, in duskglass."}])},700);
    }else toast("The Threshold Deep","The threshold-lanterns have rearranged themselves. Politely, but welcomed home.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitThreshold(){
  fadeSwap(function(){
    P.map="world";P.x=13.5;P.y=72.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Homemere's threshold terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the fifteen threshold-lanterns: a mirror-rule, not an
   order. Ringing a lantern toggles it, its mirror across
   the threshold (1<->15, 2<->14, ... 7<->9, 8 its own
   mirror), and the neighbors of both — the light is
   shared across the doorway, so no one lantern is ever
   lit alone. Light all fifteen and the reliquary opens.
   The starting pattern is dealt by ringing lanterns
   4, 6 and 8 from all-lit, so it is always solvable
   by ringing those same three; the lever by the door
   re-deals it. No penalty, no way to be stuck. The lit
   mask rides q.talk as one number. */
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174,1318,1396,1568,1760];
var HOME_ECHOES=[];
for(var ei=0;ei<15;ei++)HOME_ECHOES.push({x:10.6+ei*1.55});
function echoToggleMask(i){
  var m=0,mir=14-i;
  [i,mir,i-1,i+1,mir-1,mir+1].forEach(function(j){
    if(j>=0&&j<15)m|=(1<<j);
  });
  return m;
}
var ECHO_START=(function(){
  var m=(1<<15)-1;
  [3,5,7].forEach(function(i){m^=echoToggleMask(i)});
  return m;
})();
function echoMask(){
  /* split across two talk counters: save codes clamp each
     counter to 999, and a 15-bit mask would not survive */
  var n=(Math.round(num("#echoHomeLo"))&255)|((Math.round(num("#echoHomeHi"))&127)<<8);
  return (n>0&&n<(1<<15))?n:ECHO_START;
}
function setEchoMask(m){
  setNum("#echoHomeLo",m&255);setNum("#echoHomeHi",(m>>8)&127);
}
function echoProgress(){
  var m=echoMask(),c=0;
  for(var i=0;i<15;i++)if(m&(1<<i))c++;
  return c;
}
function echoLine(){
  return echoProgress()+" / 15 threshold-lanterns lit"+
    " — a lantern answers its mirror, and their neighbors borrow the light";
}
function touchEcho(i){
  if(flag("echoesHomeDone")){
    showDialogue("The fifteen threshold-lanterns",["All fifteen stand lit together, mirror to mirror, and the welcomed-home shore braids through them companionably now. The fifteenth keeping, for once, is settled — with a light in the window, on purpose."]);
    return;
  }
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[14-i],1.1,"sine",.07,null,.08);
  noiseSfx(.3,.04,1600);
  var m=echoMask()^echoToggleMask(i);
  setEchoMask(m);restoreMp(4);
  [i,14-i].forEach(function(j){
    spawnBurst(HOME_ECHOES[j].x,20.5,(m&(1<<j))?"#f2b84a":"#e88ab0",22,2.1,.9,.09,-1.2);
  });
  if(m!==((1<<15)-1)){
    toast("Lantern "+(i+1)+" answers its mirror",
      echoLine()+". Light all fifteen together, captain — work the pairs, and mind the neighbors.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesHomeDone");gainXp(250,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Threshold Deep",text:"Fifteen lanterns, lit together, mirror to mirror across the threshold — no one of them lit alone. The still air braids through them in one whole fifteenth keeping, and the duskglass brightness at the far end of the hall stands up with it, unhomed-straight."},
    {who:"The Unhomed",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNHOMED. WHO COMES INTO THE INSIDE OF THE FIFTEENTH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in fifteen threshold-lanterns! Captain — together, like always! The home reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNHOMED","Stand together, captain. Mind the keeping of the homecoming.",6400)});
}
/* the home door between the kept-after-next shore and the
   welcomed-home shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the duskglass */
function portalToHomemere(){
  if(!homemereUnlocked()){
    showDialogue("Homemere, the Shore of the Welcomed Home",[
      "The duskglass light in the threshold stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a fourteenth verse.",
      "Answer the Still Water in kept-return order, captain, and sail the home current at the western edge of the chart. Then the duskglass will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=5.5;P.y=70.5;P.dir="right";clickTarget=null;
    ship.x=2.5;ship.y=71.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("homemereVisited"))setFlag("homemereVisited");
    toast("Homemere, the Shore of the Welcomed Home","The threshold terraces were listening for you, specifically. In the keeping of the homecoming, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToReturnmere23(){
  if(!flag("returnmereVisited")&&!flag("stillVerse13Met")){
    showDialogue("Returnmere, the Shore of the Kept Return",[
      "The duskglass light in the threshold stones leans toward a shore the chart shows now: Returnmere, twenty-second shore, far south-east across the chart.",
      "Sail there first, captain — answer the thirteenth verse, then the home current at the chart's western edge. After that, duskglass and threshold will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=143.5;P.y=84.5;P.dir="left";clickTarget=null;
    ship.x=125.5;ship.y=85.5;ship.heading=0;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Returnmere, the Shore of the Kept Return","Duskglass and threshold keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:13.5,y:73.5,r:2.4,label:"Enter the Threshold Deep",verb:"ENTER",fn:enterThreshold},
  {map:"threshold",x:22.5,y:30.4,r:2.4,label:"Climb back to Homemere",verb:"LEAVE",fn:exitThreshold},
  {map:"threshold",x:22.5,y:24.5,r:2,label:"Read the home tablet",verb:"READ",fn:function(){
    showDialogue("Home Tablet",["'WE KEPT THE KEEPING OF THE HOMECOMING IN THRESHOLD-LANTERNS SO THE SHORE WOULD REMEMBER WHAT THE FOURTEENTH VERSE ASKED. A LANTERN ANSWERS ITS MIRROR ACROSS THE THRESHOLD, AND THEIR NEIGHBORS BORROW THE LIGHT. LIGHT ALL FIFTEEN TOGETHER. TAKE ONLY WHAT THE WELCOMED-HOME SHORE GIVES BACK.'",
      "Underneath, in a lantern-runner's careful hand: '— nobody is lit alone here. that is the whole lock, and the whole key. it hums at the edges, for whoever comes next. — T.A.'"])}},
  {map:"threshold",x:19.5,y:27.5,r:2.2,label:"Let the fifteen threshold-lanterns go quiet",verb:"RESET",fn:function(){
    if(flag("echoesHomeDone")){
      showDialogue("The fifteen threshold-lanterns",["All fifteen stand lit together. The lever, wisely, declines to restart a settled fifteenth keeping."]);
      return;
    }
    setEchoMask(ECHO_START);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The threshold-lanterns re-deal themselves","The starting pattern again, captain: a lantern answers its mirror, and their neighbors borrow the light. All fifteen together opens the Deep.",4600);
    updateObjective();
  }},
  {map:"world",x:21.5,y:70.5,r:2.3,label:"Step through to Returnmere",verb:"STEP IN",fn:portalToReturnmere23},
  {map:"world",x:145.5,y:83.5,r:2.3,label:"Step through to Homemere, the Shore of the Welcomed Home",verb:"STEP IN",fn:portalToHomemere},
  {map:"world",x:4.5,y:70.5,r:2.3,label:"Fish from the Homemere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:1,y:70.5,zone:"homemere",label:"Fish from the Homemere dock"})}},
  {map:"world",x:16.5,y:72.5,r:2.3,label:"Cook at the Homemere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Homemere terrace fire")}},
  {map:"world",x:17.5,y:69.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Homemere",
      L.cargo?L.cargo.lines().concat(["Duskfoam Seeds — buy ◆215 from Iris Callan, sell ◆425 to Ysolt in Gulvane, ◆415 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Duskfoam Seeds — buy ◆215 from Iris Callan, sell ◆425 to Ysolt in Gulvane, ◆415 to Corin at Vaelmere."]);}});
HOME_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"threshold",x:b.x,y:20.5,r:1.9,
    label:"Ring threshold-lantern "+(i+1)+" of fifteen",verb:"RING",
    fn:function(){touchEcho(i)}});
});
clearPoint23(17.5,69.5);clearPoint23(16.5,72.5);clearPoint23(21.5,70.5);
clearPoint23(145.5,83.5);clearPoint23(4.5,70.5);
L.homemereUnlocked=homemereUnlocked;
L.homeGate=HOME_GATE;
L.homeEchoes=HOME_ECHOES;
L.homeEchoMask=echoMask;
L.homeEchoStart=ECHO_START;
L.homeEchoProgress=echoProgress;
L.homeEchoLine=echoLine;
L.touchHomeEcho=touchEcho;
L.enterThreshold=enterThreshold;
L.portalToHomemere=portalToHomemere;
L.kind23=KIND23;
})();
