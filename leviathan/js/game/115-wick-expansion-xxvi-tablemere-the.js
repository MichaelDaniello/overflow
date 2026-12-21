/* Leviathan game script 115 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XXVI — Tablemere, the
   Shore of the Place Set at the Table, the twenty-sixth shore, in
   the east sea between Vesperine and the Cindermere Coast, off the
   mainland's south-east shore: whatever the seventeenth verse
   left set at the table for whoever comes hungry, kept into
   long-table terraces, crumbfoam paths and porcelain pools
   that hold stars at noon; the Tableward Deep and its
   eighteen place-settings, set by course-rule — a setting
   laid here is felt five seats down and the nearest four
   stay as they are; crew shore leave, chapter seventeen; crew
   personal quests, sixteenth chapters, resolving here; a
   fifteenth rematch season against the whole rival
   roster; and the eighteenth verse of the Still Water,
   answered in table order — prism first, the guest before
   the grace, and the rest left set at the table. Canon held:
   a place set is not a conquest either, and Leviathan is
   still the name sailors give the deep, rumored, not
   proven — answered, never killed. All new state rides
   in P.q.talk / P.q.scenes / items / gear / orbs, so
   LEV2 save codes carry it and old codes load unchanged.
   Chest and pickup indices are appended, never moved.
   — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff26(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle26(){return L.ngCycle?L.ngCycle():0}
/* Tablemere is charted only once the deep has answered
   seventeen times: whatever the crew said they would leave
   with a place set at the table has had a tide to become a
   place — in east water between Vesperine and the Cindermere Coast
   they have sailed past for years */
function tablemereUnlocked(){
  return flag("tablemereVisited")||flag("stillVerse17Met");
}

/* ---------- new goods: placefin & tablefig, a table
   supper, eighteenth-keeping gear, keepsakes, cargo, Table Orb - */
function mealUse26(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The table-set shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.placefin={name:"Placefin",icon:"fish",color:"#c86a7a",
  desc:"A porcelain fish from Tablemere's dock, always arriving a breath after you expect it, trailing crumbfoam. Bake it into a supper with tablefig, or sell it to Anselm Pyke."};
ITEMS.tablefig={name:"Tablefig",icon:"herb",color:"#f2c8a8",
  desc:"Tablemere linenlight terrace fruit, porcelain as a held note, ripening a day late where the seventeenth verse asked what comes for whoever comes next. A cooking ingredient — it is ready after it is ready, and proud of it."};
ITEMS.tableSupper={name:"Table Supper",icon:"meal",color:"#e8d8a8",
  desc:"Restores 340 HP and 134 MP. ATK +26, DEF +24 for 5 minutes. Cora Bellamy writes the recipe in porcelain ink, place set first, and serves it today exactly as remembered.",
  use:mealUse26(340,134,26,24,5,"Table Supper")};
ITEMS.cargoTablemere={name:"Tablelinen Bales",color:"#fff3d8",icon:"shell",
  desc:"Cargo. Tablemere linen bales for tables nobody has set yet, hemmed in a careful hand with next year's weather in the stitching. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.eighteenthKeepingBlade={slot:"weapon",name:"Eighteenth Keeping Blade",icon:"sword",color:"#e8d8a8",atk:102,sockets:3,
  desc:"The Tableward Deep's own blade, kept for whoever sets the eighteen place-settings together. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the set table — and everything still with a place set at the table around them. ATK +102 · 3 Orb sockets."};
GEAR.tablemereCoat={slot:"armor",name:"Tablemere Coat",icon:"armor",color:"#5a6e3a",def:57,sockets:2,
  desc:"Tablemere table-cloth over riveted linen, sewn for weather that has not happened yet, twice removed, and stronger for the waiting. DEF +57 · 2 Orb sockets."};
GEAR.tablemereCharm={slot:"charm",name:"Tablemere Charm",icon:"charm",color:"#fff3d8",maxHp:40,maxMp:38,atk:2,def:2,
  desc:"A thumb-sized porcelain shell in porcelain glass and linenstone: 'here be listening — with a place set at the table, on purpose.' Max HP +40, Max MP +38, ATK +2, DEF +2."};
GEAR.seventeenthAfternoon={slot:"charm",name:"The Seventeenth Afternoon",icon:"charm",color:"#d8f2e8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, seventeen chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.fifteenthSeasonPennant={slot:"charm",name:"The Fifteenth Season Pennant",icon:"charm",color:"#c86a7a",maxHp:36,maxMp:32,atk:5,def:3,
  desc:"Won against every rival on the board a fifteenth time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +36, Max MP +32, ATK +5, DEF +3."};
GEAR.sixteenthChapter={slot:"charm",name:"The Sixteenth Chapter",icon:"charm",color:"#a8e8d8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, sixteen chapters of personal matters, every choice landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.wrenTable={slot:"charm",name:"Wren's Set Welcome",icon:"charm",color:"#3aa8d8",maxHp:26,maxMp:24,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +26, Max MP +24, ATK +2, DEF +2."};
GEAR.marenTableAtlas={slot:"charm",name:"Maren's Set Atlas",icon:"charm",color:"#c86a7a",maxHp:24,maxMp:30,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, later, and one table-set shore in the east water between Vesperine and the Cindermere Coast — charted from inside, with crew. Max HP +24, Max MP +30, ATK +2, DEF +2."};
GEAR.tovaTableSpring={slot:"charm",name:"Tova's Set Spring",icon:"charm",color:"#b8f2ff",maxHp:30,maxMp:22,atk:2,def:3,
  desc:"Warmth with a place set at the table from a table-set shore, for Frostmere and for the crew. Max HP +30, Max MP +22, ATK +2, DEF +3."};
GEAR.brionyTableStandard={slot:"charm",name:"Briony's Set Standard",icon:"charm",color:"#f2c85a",maxHp:28,maxMp:24,atk:3,def:2,
  desc:"Announced on a table-set shore, in eighteen place-settings and one whole chord: herself, at last, among her crew. Max HP +28, Max MP +24, ATK +3, DEF +2."};
GEAR.odessaTableBerth={slot:"charm",name:"Odessa's Set Berth",icon:"charm",color:"#c83a4a",maxHp:26,maxMp:26,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a return kept for two ships — one weather, with a place set at the table. Max HP +26, Max MP +26, ATK +3, DEF +2."};
GEAR.eighteenthVerse={slot:"charm",name:"The Eighteenth Verse",icon:"charm",color:"#c86a7a",maxHp:80,maxMp:76,atk:13,def:13,
  desc:"Not a trophy. A verse — four notes answered in table order, and the rest left with a place set at the table, on purpose. It hums in four notes when the water goes still, and keeps the set-table warmth keeping to itself. Max HP +80, Max MP +76, ATK +13, DEF +13."};
ORBS.table={name:"Table Orb",color:"#c86a7a",spell:"The Eighteenth Keeping",mp:21,
  desc:"Slot it to cast The Eighteenth Keeping (21 MP): everything with a place set at the table shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["placefin","tablefig","tableSupper","cargoTablemere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.table==null)P.orbsOwned.table=0;
SHOPS.seventeenthVerseInn={title:"THE SEVENTEENTH VERSE",
  greet:"Cora Bellamy sets out six cups, counts them, and leaves the count with a place set at the table in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the place-settings can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:80,name:"Rest until morning",icon:"moon",color:"#c86a7a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:42,name:"Tablefig broth",icon:"meal",color:"#e8d8a8",desc:"Restore 70 HP. Something in it is definitely placefin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"tablefig",price:48},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.tablewrightsBothy={title:"THE TABLEWRIGHT'S BOTHY",
  greet:"Felix Marrow holds a coat up to the light and the light arrives late through it. “Table-cloth, captain. With a place set at the table, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a place set at the table — and I keep what Marlow leaves with a place set at the table.”",
  entries:[{kind:"gear",id:"tablemereCoat",price:3900},{kind:"gear",id:"tablemereCharm",price:2350},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.anselmPyke={title:"ANSELM PYKE — PROVISIONS",
  greet:"Anselm Pyke weighs tablefigs against a brass chart-weight, finds the tablefigs heavier, and leaves the ledger with a place set at the table. “Provisions, potions, tablelinen bales for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"tablefig",price:46},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoTablemere",price:252},
           {kind:"sell",id:"placefin",price:194},{kind:"sell",id:"kettlefin",price:136},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoTablemere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoTablemere",price:505});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoTablemere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoTablemere",price:495});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="tableSupper"}))
  L.recipes.push({meal:"tableSupper",needs:{placefin:1,tablefig:1}});

/* ---------- geography: Tablemere, the Shore of the Place Set at the Table,
   in the east sea between Vesperine and the Cindermere Coast, off the mainland's south-east shore, where the seventeenth verse's
   question had a tide to become a place.
   Linenlight terraces, crumbfoam paths, porcelain pools,
   linenstone roofs. The ellipse keeps its own shore in the strait between Vesperine's duskglass and Cindermere's kiln smoke, off the mainland's south-east coast. -------------------------------------- */
var TABLE={x:115,y:58,rx:8.5,ry:4.6};
(function carveTablemere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-TABLE.x)/TABLE.rx,ey=(y+.5-TABLE.y)/TABLE.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* linenlight terraces north, crumbfoam rows southeast and southwest */
  stamp(worldTiles,107,54,13,4,T.IGRASS);
  stamp(worldTiles,105,59,8,4,T.ISAND);
  stamp(worldTiles,117,59,3,2,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-108)/1.5,py=(y+.5-56.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-120)/1.3,qy=(y+.5-61.2)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[61][119]=T.ISAND; /* pool edge */
  stamp(worldTiles,104,57,4,3,T.DOCK);
  stampPath(worldTiles,106,58,115,58,1.1,T.DIRT);
  stampPath(worldTiles,115,58,118,57,1,T.DIRT);
  stampPath(worldTiles,115,58,109,57,1,T.DIRT);
  stampPath(worldTiles,115,58,110,59,1,T.DIRT);
  stampPath(worldTiles,115,58,115,61,1,T.DIRT);
  stampPath(worldTiles,115,58,123,58,1,T.DIRT);
  stampPath(worldTiles,115,58,119,60,1,T.DIRT);
  BUILDINGS.push(
    {x:115,y:54,w:6,h:3,wall:"#fdf6ec",roof:"#8a3a4a",roofD:"#6e2a3a",
     sign:"THE SEVENTEENTH VERSE",signBg:"#5e2a4a",awning:"#fff3d8",chimney:true,door:"#5e2a4a"},
    {x:106,y:54,w:6,h:3,wall:"#f2f4e4",roof:"#5a6e3a",roofD:"#42542a",
     sign:"THE TABLEWRIGHT'S BOTHY",signBg:"#274a5e",awning:"#e8d8a8",door:"#274a5e",tower:true},
    {x:106,y:60,w:6,h:3,wall:"#fdf0dc",roof:"#7a5a3a",roofD:"#5e4226",
     sign:"ANSELM'S PROVISIONS",signBg:"#5e3a1e",awning:"#c86a7a",door:"#5e3a1e"});
  for(y=53;y<63;y++)for(x=106;x<124;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* no strait rows here: open water lies north toward
     Vesperine and south toward Cindermere, and the table
     current alone keeps the shore until the seventeenth
     verse — earlier voyages sail around it freely, east
     through the duskglass gap or south along the coast */
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[122,58],[117,57],[108,57],[110,59],[114,58],[114,61],[106,58],[117,60],[118,57],[123,58],[116,57],[118,58],[110,57],[105,60],[113,60],[106,59],[121,56],[121,60],[119,61],[115,57],[107,58],[120,61],[115,59],[107,61],[106,57],[121,59],[122,60],[120,61],[113,60],[106,57]];
  for(y=54;y<62;y++)for(x=106;x<124;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,tablemere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=53;y<63;y++)for(x=104;x<124;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:115,y:57},{x:107,y:58},{x:114,y:60});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:121,y:59,barrel:true},{x:106,y:61,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:106,y:55,s:1.1,tablemere:true},{x:122,y:56,s:1,tablemere:true},
             {x:105,y:59,s:1.05,tablemere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:122,y:60,lean:.16},{x:106,y:57,lean:-.13});
  worldSolid[60][122]=true;worldSolid[57][106]=true;
  SIGNS.push({x:118,y:57,name:"Tablemere Board",lines:[
    "TABLEMERE — THE SHORE OF THE PLACE SET AT THE TABLE, TWENTY-SIXTH SHORE",
    "Inn and tablewright's bothy north, provisions southwest, and the Tableward Deep below the south stones. Mind the place-settings below: a setting laid here is felt five seats down, and the nearest four stay as they are. All eighteen set together opens the Deep.",
    "— C. Bellamy, innkeeper. Visitors the deep has answered seventeen times get the good prices. Visitors it hasn't get directions home, with a place set at the table."]});
  worldSolid[57][118]=true;
  SIGNS.push({x:116,y:61,name:"Table Stone",lines:[
    "THE TABLEWARD DEEP",
    "Eighteen place-settings keep the reliquary. A setting laid here is felt five seats down, and the nearest four stay as they are — a place is for whoever is still five seats from home. Set all eighteen together; the lever by the door re-deals the pattern. Take only what the table-set shore gives back. The Unseated below keeps what nobody set a place for, and the grudge."]});
  worldSolid[61][116]=true;
  worldSolid[61][115]=true;
  /* shallow straits keep Tablemere its own shore: no walking
     east into Vesperine or south into Cindermere before the
     seventeenth verse — severing neither shore's own paths */
  for(y=54;y<63;y++){worldTiles[y][123]=T.SHALLOW;worldSolid[y][123]=true;}
  for(x=117;x<124;x++){worldTiles[62][x]=T.SHALLOW;worldSolid[62][x]=true;}
  function reachable(tx,ty){
    var seen={},q=[[106,58]];seen["106,58"]=1;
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
  [[118,57],[109,57],[110,59],[115,58],[115,61],[122,58],[117,60],[106,60]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(106,tg[0]);cx<=Math.max(106,tg[0]);cx++)
        if(worldTiles[58][cx]!==T.SEA&&worldTiles[58][cx]!==T.SHALLOW)worldSolid[58][cx]=false;
      for(var cy=Math.min(58,tg[1]);cy<=Math.max(58,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].tablemere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[61][115]=true;
  worldSolid[57][118]=true;
  worldSolid[61][116]=true;
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in porcelain ink: in the east sea between Vesperine and the Cindermere Coast, off the mainland's south-east shore, the table current opens for crews the deep has answered seventeen times. Tablemere keeps a place set there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint26(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Tableward Deep, below the table stones --- */
var tableMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.tabledeep=tableMap;
MAP_TORCHES.tabledeep=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Tablemere folk ---------- */
addNPC({name:"Cora Bellamy",role:"Innkeeper · The Seventeenth Verse",x:117,y:57,
  look:{skin:"#e8c49a",hair:"#3a3a6e",bun:true,tunic:"#e8d8a8",skirt:"#2a5e6e",apron:"#f4f6fc"},
  lines:["Cora Bellamy. I keep the inn, the dock ledger, and the seventeenth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Mira Solace counts cups, and leave one place set hopeful.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unseated rehearses down there, unseated. I tell them it's the place-settings settling. Mostly I believe that."]});
addNPC({name:"Felix Marrow",role:"Tablewright · The Tablewright's Bothy",x:108,y:57,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a26",bun:true,headband:"#fff3d8",tunic:"#2a5e6e",skirt:"#6e3a62",apron:"#f7ecd8"},
  lines:["Felix Marrow. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on — and I keep what Amos leaves set at the table. Somebody has to mind the empty place.",
    "The Eighteenth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the place-settings keep. Set them together, seat to seat, five at a time. Earn it properly."]});
addNPC({name:"Anselm Pyke",role:"Provisioner & fisher · Tablemere",x:110,y:59,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#c86a7a",tunic:"#2a5e6e",pants:"#4a4238",satchel:true},
  lines:["Anselm Pyke. Provisions, potions, tablefigs from the linenlight terrace, and tablelinen bales for the trade — Ysolt in Gulvane pays ◆505 a crate and pretends she isn't excited. I leave that in the ledger with a place set at the table. She is excited.",
    "Placefin run porcelain off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Tess Marrow",role:"Table-runner · Tablemere",x:115,y:58,lantern:true,
  waypoints:[[115,58],[117,58],[115,59],[113,58]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#e8d8a8",headband:"#fff3d8",tunic:"#fff3d8",pants:"#5e3a1e"},
  lines:["I'm Tess. I run table errands for Cora when the linen is right, which is always, because the linen here has a schedule and no gardener. Felix is my uncle. He says the place-settings are a lock the table-set shore picks.",
    "A setting laid here is felt five seats down, captain, and the nearest four stay as they are — that's the rule of the house. Set all eighteen together and the reliquary opens. When it does, something below stands up. Don't tell Cora I said that."]});

/* ---------- Tablemere & Deep foes and treasure (appended) - */
var KIND26={
  tableclamp:{hp:490,xp:270,gold:[195,270],name:"Tableclamp"},
  tablewraith:{hp:470,xp:274,gold:[198,274],name:"Table Wraith"},
  tablebrute:{hp:980,xp:354,gold:[272,354],name:"Tablemere Brute"},
  unseated:{hp:3180,xp:2360,gold:[3020,3340],name:"The Unseated"}
};
function addKind26(kind,map,x,y,scale){
  var base=(kind==="tablewraith"||kind==="unseated")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND26[kind].hp*(scale||1));
  return e;
}
addKind26("tableclamp","world",121,55,1.25);
addKind26("tablewraith","world",105,57,1.25);
addKind26("tablebrute","world",105,62,1.4);
addKind26("tablewraith","tabledeep",8,10,1.3);
addKind26("tablewraith","tabledeep",35,10,1.3);
addKind26("tableclamp","tabledeep",16,20,1.35);
addKind26("tableclamp","tabledeep",27,20,1.35);
addKind26("tablebrute","tabledeep",21,13,1.5);
var tablemereBoss=addKind26("unseated","tabledeep",21,6,2.4);
addChest("world",105,55,{gold:1040},"Tablemere coffer");
addChest("world",120,60,{item:"elixir",amount:1},"Table cache");
addChest("tabledeep",5,7,{gold:1080},"Table offering coffer");
addChest("tabledeep",38,7,{gold:1080},"Table offering coffer");
addChest("tabledeep",18,4,{gear:"eighteenthKeepingBlade"},"Table reliquary");
addChest("tabledeep",21,3,{orb:"table"},"The table reliquary");
addPickup("tablefig","world",119,59,2);
addPickup("tablefig","world",107,58,2);
addPickup("potion","tabledeep",12,20,1);
addPickup("tonic","tabledeep",31,20,1);
addPickup("tablefig","tabledeep",21,18,1);
clearPoint26(105,55);clearPoint26(120,60);

/* ---------- landing, the return-current gate, doors -------- */
LANDINGS.push({id:"tablemere",label:"Land at Tablemere",verb:"LAND",
  x:106.5,y:58.5,dir:"right",shipX:102.5,shipY:59.5,heading:Math.PI,music:.8,
  toast:"Ashore at Tablemere",sub:"Linenlight terraces, crumbfoam paths, and one place set in every house."});
var _shipLocation26=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,102.5,59.5)<3)
    return"Moored at the Tablemere landing";
  return _shipLocation26();
};
/* the table current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Vesperine and Cindermere roads open around it, so no earlier voyage is
   fenced */
var TABLE_GATE={x:115,y:58,rx:9.5,ry:6.2,tier:26,name:"Tablemere",
  why:"The table current sets her back like a chair against a door. Between Vesperine and Cindermere the chart is blank until the deep has answered seventeen times — the seventeenth verse leaves this shore with a place set, and only for a crew that has heard it."};
var _updateSailing26=updateSailing;
updateSailing=function(dt){
  _updateSailing26(dt);
  if(tablemereUnlocked()||(window.__shoreUp&&!__shoreUp("tablemere"))||P.mode!=="sail")return;
  var dx=(ship.x-TABLE_GATE.x)/TABLE_GATE.rx;
  var dy=(ship.y-TABLE_GATE.y)/TABLE_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-TABLE_GATE.y,ship.x-TABLE_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(TABLE_GATE.x+Math.cos(a)*TABLE_GATE.rx,103.5,126.5);
      var by=clamp(TABLE_GATE.y+Math.sin(a)*TABLE_GATE.ry,50.5,66.5);
      var ex=(bx-TABLE_GATE.x)/TABLE_GATE.rx,ey=(by-TABLE_GATE.y)/TABLE_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt26=landAt;
landAt=function(sp){
  if(sp.id==="tablemere"&&!tablemereUnlocked()){
    showDialogue("Tablemere, the Shore of the Place Set at the Table",[
      "The table current sets the Gullwing back like a chair against a door. Somewhere in the east water between Vesperine and the Cindermere Coast there is a shore the chart politely omits — Maren's margin for it is blank, for now.",
      "“Seventeenth-verse water, captain,” Wren says. “Answer the Still Water in kettle order, and whatever we leave set at the table becomes a place. Not before.”"]);
    return;
  }
  _landAt26(sp);
  if(sp.id==="tablemere")setTimeout(function(){
    if(!flag("tablemereVisited")){
      setFlag("tablemereVisited");gainXp(86,P.x,P.y);
      toast("TABLEMERE — TWENTY-SIXTH SHORE","An inn, a tablewright's bothy, provisions, and the Tableward Deep below.",6200);
      scene([
        {who:"Tablemere, the Shore of the Place Set at the Table",text:"Table terraces holding the light in porcelain and linenstone, porcelain pools holding stars at noon, tablefigs on the terrace wall — and below the south stones, a door the table-set shore keeps knocking on, politely, since the seventeenth verse came back with a question about what to leave set at the table."},
        {who:"Ser Briony Hart",text:"In the east sea between Vesperine and the Cindermere Coast, off the mainland's south-east shore, exactly where the keeping of the set table said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore — and now the table-set shore, captain, in sight of Vesperine's duskglass and Cindermere's kiln smoke. The chart is learning to keep its tables."},
        {who:"Wren Halloway",text:"Twenty-six shores. And this one only exists because the deep asked us what we would leave with a place set at the table, and waited for the answer to become a place — in water we've sailed past for years. Together, as always. Eat before the dungeon — this shore's rule travels with a place set at the table."}],
        function(){updateObjective()});
    }
  },750);
};
function enterTableDeep(){
  if(!tablemereUnlocked()){
    showDialogue("The Tableward Deep",[
      "The door below the south stones is shut the way a porcelain shuts — gradually, and then completely. This is seventeenth-verse water, captain: answer the Still Water in kettle order, and the table-set shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="tabledeep";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredTable")){
      setFlag("enteredTable");gainXp(82,P.x,P.y);
      toast("THE TABLEWARD DEEP","Eighteen place-settings, porcelain water, and an Unseated keeping what nobody set a place for.",6000);
      setTimeout(function(){scene([
        {who:"The Tableward Deep",text:"A hall below the linenlight terrace, eighteen place-settings standing in still air — porcelain shells in a row, each holding a note the shore remembers — and at the far end, a porcelain brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Eighteen place-settings, captain, and a herald's warning for them: a setting laid here is felt five seats down, and the nearest four stay as they are. Set all eighteen together and the reliquary opens. So does the Unseated. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the table-set shore. Because the kept-after-next ones were getting predictable. Together, as always — and mind the water. The water minds back, in porcelain."}])},700);
    }else toast("The Tableward Deep","The place-settings have rearranged themselves. Politely, but with a place set at the table.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitTableDeep(){
  fadeSwap(function(){
    P.map="world";P.x=114.5;P.y=60.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Tablemere's linenlight terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the eighteen place-settings: a course-rule, not an
   order. Touching a setting toggles it and the settings
   five seats down on either side — a place laid here is
   felt five seats down, and the nearest four stay as they
   are, the way a place set at the table waits for whoever
   is still five seats from home. Set all eighteen
   together and the reliquary opens. The starting pattern
   is dealt by touching settings 3, 9 and 15 from all-set,
   so it is always solvable by touching those same three;
   the lever by the door re-deals it. No penalty, no way
   to be stuck. The set mask rides q.talk split in
   decimal across two counters (save codes clamp each
   counter to 999, and an 18-bit mask would not survive
   whole in either). */
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174,1318,1396,1568,1760,1975,2093,2349];
var TABLE_ECHOES=[];
for(var ei=0;ei<18;ei++)TABLE_ECHOES.push({x:11.8+ei*1.12});
function echoToggleMask(i){
  var m=0;
  [i,i-5,i+5].forEach(function(j){
    if(j>=0&&j<18)m|=(1<<j);
  });
  return m;
}
var ECHO_START=(function(){
  var m=(1<<18)-1;
  [2,8,14].forEach(function(i){m^=echoToggleMask(i)});
  return m;
})();
function echoMask(){
  var n=Math.round(num("#echoTableLo"))+Math.round(num("#echoTableHi"))*1000;
  return (n>0&&n<(1<<18))?n:ECHO_START;
}
function setEchoMask(m){
  setNum("#echoTableLo",m%1000);setNum("#echoTableHi",Math.floor(m/1000));
}
function echoProgress(){
  var m=echoMask(),c=0;
  for(var i=0;i<18;i++)if(m&(1<<i))c++;
  return c;
}
function echoLine(){
  return echoProgress()+" / 18 place-settings set"+
    " — a setting laid here is felt five seats down, and the nearest four stay as they are";
}
function touchEcho(i){
  if(flag("echoesTableDone")){
    showDialogue("The eighteen place-settings",["All eighteen stand set together, linen-light braiding setting to setting five seats at a time, and the table-set shore hums through them companionably now. The eighteenth keeping, for once, is settled — with a place set at the table, on purpose."]);
    return;
  }
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[Math.min(17,i+5)],1.1,"sine",.07,null,.08);
  noiseSfx(.35,.045,2200);
  var m=echoMask()^echoToggleMask(i);
  setEchoMask(m);restoreMp(4);
  [i,i-5,i+5].forEach(function(j){
    if(j<0||j>17)return;
    spawnBurst(TABLE_ECHOES[j].x,20.5,(m&(1<<j))?"#e88aa0":"#8a7a72",22,2.1,.9,.09,-1.2);
  });
  if(m!==((1<<18)-1)){
    toast("Setting "+(i+1)+" is felt five seats down",
      echoLine()+". Set all eighteen together, captain — work the fives, and mind the nearest four.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesTableDone");gainXp(270,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Tableward Deep",text:"Eighteen settings, set together, linen-light braiding five seats at a time across the hall — no one of them set alone. The still air braids through them in one whole eighteenth keeping, and the porcelain brightness at the far end of the hall stands up with it, unseated-straight."},
    {who:"The Unseated",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNSEATED. WHO COMES INTO THE INSIDE OF THE EIGHTEENTH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in eighteen place-settings! Captain — together, like always! The table reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNSEATED","Stand together, captain. Mind the keeping of the set table.",6400)});
}
/* the home door between the kettle-warm shore and the
   table-set shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the porcelain */
function portalToTablemere(){
  if(!tablemereUnlocked()){
    showDialogue("Tablemere, the Shore of the Place Set at the Table",[
      "The porcelain in the table stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a seventeenth verse.",
      "Answer the Still Water in kettle order, captain, and sail the table current in the east water between Vesperine and the Cindermere Coast. Then the porcelain will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=106.5;P.y=58.5;P.dir="right";clickTarget=null;
    ship.x=102.5;ship.y=59.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("tablemereVisited"))setFlag("tablemereVisited");
    toast("Tablemere, the Shore of the Place Set at the Table","The linenlight terraces were listening for you, specifically. In the keeping of the set table, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToTablemere26(){
  if(!flag("kettlemereVisited")&&!flag("stillVerse16Met")){
    showDialogue("Kettlemere, the Shore of the Kettle Left On",[
      "The porcelain in the table stones leans toward a shore the chart shows now: Kettlemere, twenty-fifth shore, far south-west across the chart.",
      "Sail there first, captain — answer the sixteenth verse, then the kettle current between Sothmere and Vaelmere. After that, porcelain and copperglass will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=35.5;P.y=101.5;P.dir="right";clickTarget=null;
    ship.x=32.5;ship.y=102.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Kettlemere, the Shore of the Kettle Left On","Copperglass and porcelain keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:114.5,y:61.5,r:2.4,label:"Enter the Tableward Deep",verb:"ENTER",fn:enterTableDeep},
  {map:"tabledeep",x:22.5,y:30.4,r:2.4,label:"Climb back to Tablemere",verb:"LEAVE",fn:exitTableDeep},
  {map:"tabledeep",x:22.5,y:24.5,r:2,label:"Read the table tablet",verb:"READ",fn:function(){
    showDialogue("Table Tablet",["'WE KEPT THE KEEPING OF THE SET TABLE IN PORCELAIN SO THE SHORE WOULD REMEMBER WHAT THE SEVENTEENTH VERSE ASKED. A SETTING LAID HERE IS FELT FIVE SEATS DOWN, AND THE NEAREST FOUR STAY AS THEY ARE. SET ALL EIGHTEEN TOGETHER. TAKE ONLY WHAT THE TABLE-SET SHORE GIVES BACK.'",
      "Underneath, in a table-runner's careful hand: '— five seats, captain. that is the whole lock, and the whole key. it hums at the edges, for whoever comes next. — T.M.'"])}},
  {map:"tabledeep",x:19.5,y:27.5,r:2.2,label:"Let the eighteen place-settings be cleared",verb:"RESET",fn:function(){
    if(flag("echoesTableDone")){
      showDialogue("The eighteen place-settings",["All eighteen stand set together. The lever, wisely, declines to restart a settled eighteenth keeping."]);
      return;
    }
    setEchoMask(ECHO_START);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The place-settings re-deal themselves","The starting pattern again, captain: a setting laid here is felt five seats down, and the nearest four stay as they are. All eighteen set together opens the Deep.",4600);
    updateObjective();
  }},
  {map:"world",x:122.5,y:58.5,r:2.3,label:"Step through to Kettlemere",verb:"STEP IN",fn:portalToTablemere26},
  {map:"world",x:52.5,y:101.5,r:2.3,label:"Step through to Tablemere, the Shore of the Place Set at the Table",verb:"STEP IN",fn:portalToTablemere},
  {map:"world",x:105.5,y:58.5,r:2.3,label:"Fish from the Tablemere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:102,y:58.5,zone:"tablemere",label:"Fish from the Tablemere dock"})}},
  {map:"world",x:117.5,y:60.5,r:2.3,label:"Cook at the Tablemere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Tablemere terrace fire")}},
  {map:"world",x:119.5,y:57.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Tablemere",
      L.cargo?L.cargo.lines().concat(["Tablelinen Bales — buy ◆252 from Anselm Pyke, sell ◆505 to Ysolt in Gulvane, ◆495 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Tablelinen Bales — buy ◆252 from Anselm Pyke, sell ◆505 to Ysolt in Gulvane, ◆495 to Corin at Vaelmere."]);}});
TABLE_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"tabledeep",x:b.x,y:20.5,r:1.9,
    label:"Touch place-setting "+(i+1)+" of eighteen",verb:"TOUCH",
    fn:function(){touchEcho(i)}});
});
clearPoint26(119.5,57.5);clearPoint26(117.5,60.5);clearPoint26(122.5,58.5);
clearPoint26(52.5,101.5);clearPoint26(105.5,58.5);
L.tablemereUnlocked=tablemereUnlocked;
L.tableGate=TABLE_GATE;
L.tableEchoes=TABLE_ECHOES;
L.tableEchoMask=echoMask;
L.tableEchoStart=ECHO_START;
L.tableEchoProgress=echoProgress;
L.tableEchoLine=echoLine;
L.touchTableEcho=touchEcho;
L.enterTableDeep=enterTableDeep;
L.portalToTablemere=portalToTablemere;
L.kind26=KIND26;
})();
