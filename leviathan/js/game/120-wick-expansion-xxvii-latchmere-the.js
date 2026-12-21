/* Leviathan game script 120 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XXVII — Latchmere, the
   Shore of the Door Left Unlatched, the twenty-seventh shore, in
   the middle sea south of Gull's Rest, between Keptmere and
   Tendermere, off Sothmere's north-east water: whatever the
   eighteenth verse left with the door unlatched for whoever
   comes late, kept into doorstep terraces, hingefoam paths
   and amberglass pools that hold dusk at noon; the Latchward
   Deep and its nineteen door-latches, turned by hinge-rule —
   a latch turned here is felt six doors down and the nearest
   five stay as they are; crew shore leave, chapter eighteen;
   crew personal quests, seventeenth chapters, resolving here;
   a sixteenth rematch season against the whole rival roster;
   and the nineteenth verse of the Still Water, answered in
   latch order — gale first, the latch lifted before the light,
   and the rest left unlatched. Canon held: a door left
   unlatched is not a conquest either, and Leviathan is
   still the name sailors give the deep, rumored, not
   proven — answered, never killed. All new state rides
   in P.q.talk / P.q.scenes / items / gear / orbs, so
   LEV2 save codes carry it and old codes load unchanged.
   Chest and pickup indices are appended, never moved.
   — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff27(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle27(){return L.ngCycle?L.ngCycle():0}
/* Latchmere is charted only once the deep has answered
   eighteen times: whatever the crew said they would leave
   with the door left unlatched has had a tide to become a
   place — in middle water between Keptmere and Tendermere
   they have sailed past for years */
function latchmereUnlocked(){
  return flag("latchmereVisited")||flag("stillVerse18Met");
}

/* ---------- new goods: latchfin & hingefig, a latch
   supper, nineteenth-keeping gear, keepsakes, cargo, Latch Orb - */
function mealUse27(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The door-unlatched shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.latchfin={name:"Latchfin",icon:"fish",color:"#2e8a7a",
  desc:"An amberglass fish from Latchmere's dock, always slipping in a breath after you expect it, trailing hingefoam, as if through a door left ajar. Bake it into a supper with hingefig, or sell it to Ilse Marr."};
ITEMS.hingefig={name:"Hingefig",icon:"herb",color:"#f2c8a8",
  desc:"Latchmere latchlight terrace fruit, amberglass as a held note, ripening on the hinge side of the wall where the eighteenth verse asked what to leave unlatched. A cooking ingredient — it is ready when the door is, and proud of it."};
ITEMS.latchSupper={name:"Latch Supper",icon:"meal",color:"#e8d8a8",
  desc:"Restores 360 HP and 142 MP. ATK +27, DEF +25 for 5 minutes. Miriam Venn writes the recipe in amberglass ink, door unlatched first, and serves it for whoever comes late.",
  use:mealUse27(360,142,27,25,5,"Latch Supper")};
ITEMS.cargoLatchmere={name:"Doorcloth Bales",color:"#fff3d8",icon:"shell",
  desc:"Cargo. Latchmere doorcloth bales for doorways nobody has come through yet, hemmed in a careful hand with next year's weather in the stitching. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.nineteenthKeepingBlade={slot:"weapon",name:"Nineteenth Keeping Blade",icon:"sword",color:"#e8d8a8",atk:106,sockets:3,
  desc:"The Latchward Deep's own blade, kept for whoever unlatches the nineteen door-latches together. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the set table — and everything still with the door left unlatched around them. ATK +106 · 3 Orb sockets."};
GEAR.latchmereCoat={slot:"armor",name:"Latchmere Coat",icon:"armor",color:"#5a6e3a",def:60,sockets:2,
  desc:"Latchmere door-cloth over riveted hingecloth, sewn for weather that has not happened yet, and stronger for the waiting with the door unlatched. DEF +60 · 2 Orb sockets."};
GEAR.latchmereCharm={slot:"charm",name:"Latchmere Charm",icon:"charm",color:"#fff3d8",maxHp:40,maxMp:38,atk:2,def:2,
  desc:"A thumb-sized amber latch in amberglass and doorstone: 'here be listening — with the door left unlatched, on purpose.' Max HP +40, Max MP +38, ATK +2, DEF +2."};
GEAR.eighteenthAfternoon={slot:"charm",name:"The Eighteenth Afternoon",icon:"charm",color:"#d8f2e8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, eighteen chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.sixteenthSeasonPennant={slot:"charm",name:"The Sixteenth Season Pennant",icon:"charm",color:"#2e8a7a",maxHp:36,maxMp:32,atk:5,def:3,
  desc:"Won against every rival on the board a sixteenth time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +36, Max MP +32, ATK +5, DEF +3."};
GEAR.seventeenthChapter={slot:"charm",name:"The Seventeenth Chapter",icon:"charm",color:"#a8e8d8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, seventeen chapters of personal matters, every choice landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.wrenLatch={slot:"charm",name:"Wren's Unlatched Welcome",icon:"charm",color:"#3aa8d8",maxHp:26,maxMp:24,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +26, Max MP +24, ATK +2, DEF +2."};
GEAR.marenLatchAtlas={slot:"charm",name:"Maren's Unlatched Atlas",icon:"charm",color:"#2e8a7a",maxHp:24,maxMp:30,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, later, and one door-unlatched shore in the middle water between Keptmere and Tendermere — charted from inside, with crew. Max HP +24, Max MP +30, ATK +2, DEF +2."};
GEAR.tovaLatchSpring={slot:"charm",name:"Tova's Unlatched Spring",icon:"charm",color:"#b8f2ff",maxHp:30,maxMp:22,atk:2,def:3,
  desc:"Warmth with the door left unlatched from a door-unlatched shore, for Frostmere and for the crew. Max HP +30, Max MP +22, ATK +2, DEF +3."};
GEAR.brionyLatchStandard={slot:"charm",name:"Briony's Unlatched Standard",icon:"charm",color:"#f2c85a",maxHp:28,maxMp:24,atk:3,def:2,
  desc:"Announced on a door-unlatched shore, in nineteen door-latches and one whole chord: herself, at last, among her crew. Max HP +28, Max MP +24, ATK +3, DEF +2."};
GEAR.odessaLatchBerth={slot:"charm",name:"Odessa's Unlatched Berth",icon:"charm",color:"#c83a4a",maxHp:26,maxMp:26,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a return kept for two ships — one weather, with the door left unlatched. Max HP +26, Max MP +26, ATK +3, DEF +2."};
GEAR.nineteenthVerse={slot:"charm",name:"The Nineteenth Verse",icon:"charm",color:"#2e8a7a",maxHp:84,maxMp:80,atk:14,def:14,
  desc:"Not a trophy. A verse — four notes answered in latch order, and the rest left unlatched, on purpose. It hums in four notes when the water goes still, and keeps the unlatched-door draught keeping to itself. Max HP +84, Max MP +80, ATK +14, DEF +14."};
ORBS.latch={name:"Latch Orb",color:"#2e8a7a",spell:"The Nineteenth Keeping",mp:22,
  desc:"Slot it to cast The Nineteenth Keeping (22 MP): everything with the door left unlatched shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["latchfin","hingefig","latchSupper","cargoLatchmere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.latch==null)P.orbsOwned.latch=0;
SHOPS.eighteenthVerseInn={title:"THE EIGHTEENTH VERSE",
  greet:"Miriam Venn sets out six cups, counts them, and leaves the door unlatched in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the door-latches can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:80,name:"Rest until morning",icon:"moon",color:"#2e8a7a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:42,name:"Hingefig broth",icon:"meal",color:"#e8d8a8",desc:"Restore 70 HP. Something in it is definitely latchfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"hingefig",price:48},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.latchwrightsBothy={title:"THE LATCHWRIGHT'S BOTHY",
  greet:"Elias Venn holds a coat up to the light and the light comes through it sideways, as through a door ajar. “Door-cloth, captain. With the door left unlatched, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned, Marlow keeps what Joss leaves home, Caspar keeps what Marlow leaves window-lit, Amos keeps what Caspar leaves warm, Felix keeps what Amos leaves set at the table — and I keep what Felix leaves with the door left unlatched.”",
  entries:[{kind:"gear",id:"latchmereCoat",price:4150},{kind:"gear",id:"latchmereCharm",price:2500},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.ilse={title:"ILSE MARR — PROVISIONS",
  greet:"Ilse Marr weighs hingefigs against a brass chart-weight, finds the hingefigs heavier, and leaves the ledger by the unlatched door. “Provisions, potions, doorcloth bales for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"hingefig",price:46},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoLatchmere",price:266},
           {kind:"sell",id:"latchfin",price:206},{kind:"sell",id:"placefin",price:136},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoLatchmere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoLatchmere",price:532});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoLatchmere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoLatchmere",price:522});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="latchSupper"}))
  L.recipes.push({meal:"latchSupper",needs:{latchfin:1,hingefig:1}});

/* ---------- geography: Latchmere, the Shore of the Door
   Left Unlatched, in the middle sea south of Gull's Rest,
   between Keptmere and Tendermere, off Sothmere's north-east
   water, where the eighteenth verse's question had a tide to
   become a place. Doorstep terraces, hingefoam paths,
   amberglass pools, doorstone roofs. The ellipse keeps its
   own shore in the bay the crew has sailed through for years,
   clear of Keptmere's south shallows, Tendermere's mooring
   east, Nextmere north-west water and Sothmere's north-east
   shore. --------------------------------------------------- */
var LATCH={x:47,y:72,rx:8.5,ry:4.6};
(function carveLatchmere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-LATCH.x)/LATCH.rx,ey=(y+.5-LATCH.y)/LATCH.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* doorstep terraces north, hingefoam rows southeast and southwest */
  stamp(worldTiles,39,68,13,4,T.IGRASS);
  stamp(worldTiles,37,73,8,4,T.ISAND);
  stamp(worldTiles,49,73,3,2,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-40)/1.5,py=(y+.5-70.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-52)/1.3,qy=(y+.5-75.2)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[75][51]=T.ISAND; /* pool edge */
  stamp(worldTiles,36,71,4,3,T.DOCK);
  /* the latch channel: open water between Latchmere's south
     sand and Sothmere's north shore, so the shore is sailed
     to, never walked to */
  for(x=35;x<=40;x++){worldTiles[77][x]=T.SEA;worldSolid[77][x]=true}
  for(y=73;y<=77;y++)for(x=34;x<=35;x++){worldTiles[y][x]=T.SEA;worldSolid[y][x]=true}
  stampPath(worldTiles,38,72,47,72,1.1,T.DIRT);
  stampPath(worldTiles,47,72,50,71,1,T.DIRT);
  stampPath(worldTiles,47,72,41,71,1,T.DIRT);
  stampPath(worldTiles,47,72,42,73,1,T.DIRT);
  stampPath(worldTiles,47,72,47,75,1,T.DIRT);
  stampPath(worldTiles,47,72,55,72,1,T.DIRT);
  stampPath(worldTiles,47,72,51,74,1,T.DIRT);
  BUILDINGS.push(
    {x:47,y:68,w:6,h:3,wall:"#fdf6ec",roof:"#1e6e5e",roofD:"#14503f",
     sign:"THE EIGHTEENTH VERSE",signBg:"#274a3e",awning:"#fff3d8",chimney:true,door:"#274a3e"},
    {x:38,y:68,w:6,h:3,wall:"#f2f4e4",roof:"#8a5a2a",roofD:"#6e4220",
     sign:"THE LATCHWRIGHT'S BOTHY",signBg:"#274a5e",awning:"#e8d8a8",door:"#274a5e",tower:true},
    {x:38,y:74,w:6,h:3,wall:"#fdf0dc",roof:"#7a5a3a",roofD:"#5e4226",
     sign:"ILSE'S PROVISIONS",signBg:"#5e3a1e",awning:"#2e8a7a",door:"#5e3a1e"});
  for(y=67;y<77;y++)for(x=38;x<56;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* no strait rows here: open water lies north toward
     Gull's Rest, east toward Tendermere's mooring and south
     toward Nextmere, and the latch current alone keeps the
     shore until the eighteenth verse — earlier voyages sail
     around it freely, through the north channel or south
     past the amberglass pools */
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[54,72],[49,71],[40,71],[42,73],[46,72],[46,75],[38,72],[49,74],[50,71],[55,72],[48,71],[50,72],[42,71],[37,74],[45,74],[38,73],[53,70],[53,74],[51,75],[47,71],[39,72],[52,75],[47,73],[39,75],[38,71],[53,73],[54,74],[52,75],[45,74],[38,71]];
  for(y=68;y<76;y++)for(x=38;x<56;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,latchmere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=67;y<77;y++)for(x=36;x<56;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:47,y:71},{x:39,y:72},{x:46,y:74});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:53,y:73,barrel:true},{x:38,y:75,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:38,y:69,s:1.1,latchmere:true},{x:54,y:70,s:1,latchmere:true},
             {x:37,y:73,s:1.05,latchmere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:54,y:74,lean:.16},{x:38,y:71,lean:-.13});
  worldSolid[74][54]=true;worldSolid[71][38]=true;
  SIGNS.push({x:50,y:71,name:"Latchmere Board",lines:[
    "LATCHMERE — THE SHORE OF THE DOOR LEFT UNLATCHED, TWENTY-SEVENTH SHORE",
    "Inn and latchwright's bothy north, provisions southwest, and the Latchward Deep below the south stones. Mind the door-latches below: a latch turned here is felt six doors down, and the nearest five stay as they are. All nineteen unlatched together opens the Deep.",
    "— M. Venn, innkeeper. Visitors the deep has answered eighteen times get the good prices. Visitors it hasn't get directions home, with the door left unlatched."]});
  worldSolid[71][50]=true;
  SIGNS.push({x:48,y:75,name:"Latch Stone",lines:[
    "THE LATCHWARD DEEP",
    "Nineteen door-latches keep the reliquary. A latch turned here is felt six doors down, and the nearest five stay as they are — a door is for whoever is still six doors from home. Unlatch all nineteen together; the lever by the door re-deals the pattern. Take only what the door-unlatched shore gives back. The Unarrived below keeps what nobody left the door unlatched for, and the grudge."]});
  worldSolid[75][48]=true;
  worldSolid[75][47]=true;
  function reachable(tx,ty){
    var seen={},q=[[38,72]];seen["38,72"]=1;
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
  [[50,71],[41,71],[42,73],[47,72],[47,75],[54,72],[49,74],[38,74]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(38,tg[0]);cx<=Math.max(38,tg[0]);cx++)
        if(worldTiles[72][cx]!==T.SEA&&worldTiles[72][cx]!==T.SHALLOW)worldSolid[72][cx]=false;
      for(var cy=Math.min(72,tg[1]);cy<=Math.max(72,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].latchmere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[75][47]=true;
  worldSolid[71][50]=true;
  worldSolid[75][48]=true;
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in amberglass ink: in the middle sea south of Gull's Rest, between Keptmere and Tendermere, off Sothmere's north-east water, the latch current opens for crews the deep has answered eighteen times. Latchmere keeps the door unlatched there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint27(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Latchward Deep, below the latch stones --- */
var latchMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.latchdeep=latchMap;
MAP_TORCHES.latchdeep=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Latchmere folk ---------- */
addNPC({name:"Miriam Venn",role:"Innkeeper · The Eighteenth Verse",x:49,y:71,
  look:{skin:"#e8c49a",hair:"#3a3a6e",bun:true,tunic:"#e8d8a8",skirt:"#2a5e6e",apron:"#f4f6fc"},
  lines:["Miriam Venn. I keep the inn, the dock ledger, and the eighteenth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Cora Bellamy counts cups, and leave the door unlatched hopeful.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unarrived rehearses down there, unarrived. I tell them it's the door-latches settling on their hinges. Mostly I believe that."]});
addNPC({name:"Elias Venn",role:"Latchwright · The Latchwright's Bothy",x:40,y:71,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a27",bun:true,headband:"#fff3d8",tunic:"#2a5e6e",skirt:"#6e3a62",apron:"#f7ecd8"},
  lines:["Elias Venn. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on, Felix keeps what Amos leaves set at the table — and I keep what Felix leaves with the door unlatched. Somebody has to mind the empty doorway.",
    "The Nineteenth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the door-latches keep. Unlatch them together, door to door, six at a time. Earn it properly."]});
addNPC({name:"Ilse Marr",role:"Provisioner & fisher · Latchmere",x:42,y:73,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#2e8a7a",tunic:"#2a5e6e",pants:"#4a4238",satchel:true},
  lines:["Ilse Marr. Provisions, potions, hingefigs from the latchlight terrace, and doorcloth bales for the trade — Ysolt in Gulvane pays ◆532 a crate and pretends she isn't excited. I leave that in the ledger by the unlatched door. She is excited.",
    "Latchfin run amberglass off this dock — always slipping in a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Rue Venn",role:"Latch-runner · Latchmere",x:47,y:72,lantern:true,
  waypoints:[[47,72],[49,72],[47,73],[45,72]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#e8d8a8",headband:"#fff3d8",tunic:"#fff3d8",pants:"#5e3a1e"},
  lines:["I'm Rue. I run latch errands for Miriam when the hinges are right, which is always, because the doors here have a schedule and no keeper. Elias is my father. He says the door-latches are a lock the door-unlatched shore picks.",
    "A latch turned here is felt six doors down, captain, and the nearest five stay as they are — that's the rule of the house. Unlatch all nineteen together and the reliquary opens. When it does, something below stands up. Don't tell Miriam I said that."]});

/* ---------- Latchmere & Deep foes and treasure (appended) - */
var KIND27={
  latchclamp:{hp:520,xp:284,gold:[208,284],name:"Latchclamp"},
  latchwraith:{hp:500,xp:288,gold:[211,288],name:"Latch Wraith"},
  latchbrute:{hp:1040,xp:372,gold:[288,372],name:"Latchmere Brute"},
  unarrived:{hp:3380,xp:2480,gold:[3200,3540],name:"The Unarrived"}
};
function addKind27(kind,map,x,y,scale){
  var base=(kind==="latchwraith"||kind==="unarrived")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND27[kind].hp*(scale||1));
  return e;
}
addKind27("latchclamp","world",53,69,1.25);
addKind27("latchwraith","world",37,71,1.25);
addKind27("latchbrute","world",37,76,1.4);
addKind27("latchwraith","latchdeep",8,10,1.3);
addKind27("latchwraith","latchdeep",35,10,1.3);
addKind27("latchclamp","latchdeep",16,20,1.35);
addKind27("latchclamp","latchdeep",27,20,1.35);
addKind27("latchbrute","latchdeep",21,13,1.5);
var latchmereBoss=addKind27("unarrived","latchdeep",21,6,2.4);
addChest("world",44,69,{gold:1100},"Latchmere coffer");
addChest("world",52,74,{item:"elixir",amount:1},"Latch cache");
addChest("latchdeep",5,7,{gold:1140},"Latch offering coffer");
addChest("latchdeep",38,7,{gold:1140},"Latch offering coffer");
addChest("latchdeep",18,4,{gear:"nineteenthKeepingBlade"},"Latch reliquary");
addChest("latchdeep",21,3,{orb:"latch"},"The latch reliquary");
addPickup("hingefig","world",51,73,2);
addPickup("hingefig","world",39,73,2);
addPickup("potion","latchdeep",12,20,1);
addPickup("tonic","latchdeep",31,20,1);
addPickup("hingefig","latchdeep",21,18,1);
clearPoint27(37,69);clearPoint27(52,74);

/* ---------- landing, the return-current gate, doors -------- */
LANDINGS.push({id:"latchmere",label:"Land at Latchmere",verb:"LAND",
  x:38.5,y:72.5,dir:"right",shipX:34.5,shipY:71,heading:Math.PI,music:.8,
  toast:"Ashore at Latchmere",sub:"Latchlight terraces, hingefoam paths, and one door unlatched in every house."});
var _shipLocation27=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,34.5,71)<3)
    return"Moored at the Latchmere landing";
  return _shipLocation27();
};
/* the latch current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Keptmere, Tendermere and
   Nextmere roads open around it — north channel, east
   mooring water and south pools — so no earlier voyage is
   fenced */
var LATCH_GATE={x:47,y:72,rx:9.5,ry:6.2,tier:27,name:"Latchmere",
  why:"The latch current sets her back like a door on a stiff hinge. Between Keptmere and Tendermere the chart is blank until the deep has answered eighteen times — the eighteenth verse leaves this shore with the door unlatched, and only for a crew that has heard it."};
var _updateSailing27=updateSailing;
updateSailing=function(dt){
  _updateSailing27(dt);
  if(latchmereUnlocked()||(window.__shoreUp&&!__shoreUp("latchmere"))||P.mode!=="sail")return;
  var dx=(ship.x-LATCH_GATE.x)/LATCH_GATE.rx;
  var dy=(ship.y-LATCH_GATE.y)/LATCH_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-LATCH_GATE.y,ship.x-LATCH_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(LATCH_GATE.x+Math.cos(a)*LATCH_GATE.rx,35.5,58.5);
      var by=clamp(LATCH_GATE.y+Math.sin(a)*LATCH_GATE.ry,64.5,80.5);
      var ex=(bx-LATCH_GATE.x)/LATCH_GATE.rx,ey=(by-LATCH_GATE.y)/LATCH_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt27=landAt;
landAt=function(sp){
  if(sp.id==="latchmere"&&!latchmereUnlocked()){
    showDialogue("Latchmere, the Shore of the Door Left Unlatched",[
      "The latch current sets the Gullwing back like a door on a stiff hinge. Somewhere in the middle water between Keptmere and Tendermere there is a shore the chart politely omits — Maren's margin for it is blank, for now.",
      "“Eighteenth-verse water, captain,” Wren says. “Answer the Still Water in latch order, and whatever we leave with the door unlatched becomes a place. Not before.”"]);
    return;
  }
  _landAt27(sp);
  if(sp.id==="latchmere")setTimeout(function(){
    if(!flag("latchmereVisited")){
      setFlag("latchmereVisited");gainXp(90,P.x,P.y);
      toast("LATCHMERE — TWENTY-SEVENTH SHORE","An inn, a latchwright's bothy, provisions, and the Latchward Deep below.",6200);
      scene([
        {who:"Latchmere, the Shore of the Door Left Unlatched",text:"Latch terraces holding the light in amberglass and doorstone, amberglass pools holding dusk at noon, hingefigs on the terrace wall — and below the south stones, a door the door-unlatched shore keeps knocking on, politely, since the eighteenth verse came back with a question about what to leave unlatched."},
        {who:"Ser Briony Hart",text:"In the middle sea south of Gull's Rest, between Keptmere and Tendermere, exactly where the keeping of the unlatched door said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, table-set shore — and now the door-unlatched shore, captain, in sight of Keptmere's lanterns and Tendermere's hearth-smoke. The chart is learning to leave its doors unlatched."},
        {who:"Wren Halloway",text:"Twenty-seven shores. And this one only exists because the deep asked us what we would leave with the door unlatched, and waited for the answer to become a place — in water we've sailed past for years. Together, as always. Eat before the dungeon — this shore's rule travels with the door unlatched."}],
        function(){updateObjective()});
    }
  },750);
};
function enterTableDeep(){
  if(!latchmereUnlocked()){
    showDialogue("The Latchward Deep",[
      "The door below the south stones is shut the way a latch shuts — politely, and then completely. This is eighteenth-verse water, captain: answer the Still Water in latch order, and the door-unlatched shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="latchdeep";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredLatch")){
      setFlag("enteredLatch");gainXp(86,P.x,P.y);
      toast("THE LATCHWARD DEEP","Nineteen door-latches, amberglass water, and an Unarrived keeping what nobody left the door unlatched for.",6000);
      setTimeout(function(){scene([
        {who:"The Latchward Deep",text:"A hall below the latchlight terrace, nineteen door-latches standing in still air — amber latches in a row, each holding a note the shore remembers — and at the far end, an amberglass brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Nineteen door-latches, captain, and a herald's warning for them: a latch turned here is felt six doors down, and the nearest five stay as they are. Unlatch all nineteen together and the reliquary opens. So does the Unarrived. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the door-unlatched shore. Because the table-set ones were getting predictable. Together, as always — and mind the water. The water minds back, in amberglass."}])},700);
    }else toast("The Latchward Deep","The door-latches have rearranged themselves. Politely, but with the door unlatched.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitTableDeep(){
  fadeSwap(function(){
    P.map="world";P.x=46.5;P.y=74.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Latchmere's latchlight terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the nineteen door-latches: a hinge-rule, not an
   order. Touching a latch toggles it and the latches
   six doors down on either side — a latch turned here is
   felt six doors down, and the nearest five stay as they
   are, the way a door left unlatched waits for whoever
   is still six doors from home. Unlatch all nineteen
   together and the reliquary opens. The starting pattern
   is dealt by touching latches 2, 7, 13 and 18 from all-
   unlatched, so it is always solvable by touching those
   same four; the lever by the door re-deals it. No
   penalty, no way to be stuck. The latch mask rides
   q.talk split in decimal across two counters (save
   codes clamp each counter to 999, and a 19-bit mask
   would not survive whole in either). */
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174,1318,1396,1568,1760,1975,2093,2349,2637];
var LATCH_ECHOES=[];
for(var ei=0;ei<19;ei++)LATCH_ECHOES.push({x:11.8+ei*1.05});
function echoToggleMask(i){
  var m=0;
  [i,i-6,i+6].forEach(function(j){
    if(j>=0&&j<19)m|=(1<<j);
  });
  return m;
}
var ECHO_START=(function(){
  var m=(1<<19)-1;
  [1,6,12,17].forEach(function(i){m^=echoToggleMask(i)});
  return m;
})();
function echoMask(){
  var n=Math.round(num("#echoLatchLo"))+Math.round(num("#echoLatchHi"))*1000;
  return (n>0&&n<(1<<19))?n:ECHO_START;
}
function setEchoMask(m){
  setNum("#echoLatchLo",m%1000);setNum("#echoLatchHi",Math.floor(m/1000));
}
function echoProgress(){
  var m=echoMask(),c=0;
  for(var i=0;i<19;i++)if(m&(1<<i))c++;
  return c;
}
function echoLine(){
  return echoProgress()+" / 19 door-latches unlatched"+
    " — a latch turned here is felt six doors down, and the nearest five stay as they are";
}
function touchEcho(i){
  if(flag("echoesLatchDone")){
    showDialogue("The nineteen door-latches",["All nineteen stand unlatched together, latch-light braiding latch to latch six doors at a time, and the door-unlatched shore hums through them companionably now. The nineteenth keeping, for once, is settled — with the door left unlatched, on purpose."]);
    return;
  }
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[Math.min(18,i+6)],1.1,"sine",.07,null,.08);
  noiseSfx(.35,.045,2200);
  var m=echoMask()^echoToggleMask(i);
  setEchoMask(m);restoreMp(4);
  [i,i-6,i+6].forEach(function(j){
    if(j<0||j>18)return;
    spawnBurst(LATCH_ECHOES[j].x,20.5,(m&(1<<j))?"#7ad8c8":"#8a7a72",22,2.1,.9,.09,-1.2);
  });
  if(m!==((1<<19)-1)){
    toast("Latch "+(i+1)+" is felt six doors down",
      echoLine()+". Unlatch all nineteen together, captain — work the sixes, and mind the nearest five.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesLatchDone");gainXp(284,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Latchward Deep",text:"Nineteen latches, unlatched together, latch-light braiding six doors at a time across the hall — no one of them unlatched alone. The still air braids through them in one whole nineteenth keeping, and the amberglass brightness at the far end of the hall stands up with it, unarrived-straight."},
    {who:"The Unarrived",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNARRIVED. WHO COMES INTO THE INSIDE OF THE NINETEENTH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in nineteen door-latches! Captain — together, like always! The latch reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNARRIVED","Stand together, captain. Mind the keeping of the unlatched door.",6400)});
}
/* the home door between the table-set shore and the
   door-unlatched shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the amberglass */
function portalToLatchmere(){
  if(!latchmereUnlocked()){
    showDialogue("Latchmere, the Shore of the Door Left Unlatched",[
      "The amberglass in the latch stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for an eighteenth verse.",
      "Answer the Still Water in latch order, captain, and sail the latch current in the middle water between Keptmere and Tendermere. Then the amberglass will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=38.5;P.y=72.5;P.dir="right";clickTarget=null;
    ship.x=34.5;ship.y=71;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("latchmereVisited"))setFlag("latchmereVisited");
    toast("Latchmere, the Shore of the Door Left Unlatched","The latchlight terraces were listening for you, specifically. In the keeping of the unlatched door, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToLatchmere27(){
  if(!flag("tablemereVisited")&&!flag("stillVerse17Met")){
    showDialogue("Tablemere, the Shore of the Place Set at the Table",[
      "The amberglass in the latch stones leans toward a shore the chart shows now: Tablemere, twenty-sixth shore, far east across the chart.",
      "Sail there first, captain — answer the seventeenth verse, then the table current between Vesperine and the Cindermere Coast. After that, amberglass and porcelain will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=106.5;P.y=58.5;P.dir="right";clickTarget=null;
    ship.x=102.5;ship.y=59.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Tablemere, the Shore of the Place Set at the Table","Porcelain and amberglass keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:46.5,y:75.5,r:2.4,label:"Enter the Latchward Deep",verb:"ENTER",fn:enterTableDeep},
  {map:"latchdeep",x:22.5,y:30.4,r:2.4,label:"Climb back to Latchmere",verb:"LEAVE",fn:exitTableDeep},
  {map:"latchdeep",x:22.5,y:24.5,r:2,label:"Read the latch tablet",verb:"READ",fn:function(){
    showDialogue("Latch Tablet",["'WE KEPT THE KEEPING OF THE UNLATCHED DOOR IN AMBERGLASS SO THE SHORE WOULD REMEMBER WHAT THE EIGHTEENTH VERSE ASKED. A LATCH TURNED HERE IS FELT SIX DOORS DOWN, AND THE NEAREST FIVE STAY AS THEY ARE. UNLATCH ALL NINETEEN TOGETHER. TAKE ONLY WHAT THE DOOR-UNLATCHED SHORE GIVES BACK.'",
      "Underneath, in a latch-runner's careful hand: '— six doors, captain. that is the whole lock, and the whole key. it hums at the edges, for whoever comes late. — R.V.'"])}},
  {map:"latchdeep",x:19.5,y:27.5,r:2.2,label:"Let the nineteen door-latches be re-latched",verb:"RESET",fn:function(){
    if(flag("echoesLatchDone")){
      showDialogue("The nineteen door-latches",["All nineteen stand unlatched together. The lever, wisely, declines to restart a settled nineteenth keeping."]);
      return;
    }
    setEchoMask(ECHO_START);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The door-latches re-deal themselves","The starting pattern again, captain: a latch turned here is felt six doors down, and the nearest five stay as they are. All nineteen unlatched together opens the Deep.",4600);
    updateObjective();
  }},
  {map:"world",x:54.5,y:72.5,r:2.3,label:"Step through to Tablemere",verb:"STEP IN",fn:portalToLatchmere27},
  {map:"world",x:119.5,y:59.5,r:2.3,label:"Step through to Latchmere, the Shore of the Door Left Unlatched",verb:"STEP IN",fn:portalToLatchmere},
  {map:"world",x:37.5,y:72.5,r:2.3,label:"Fish from the Latchmere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:34,y:72.5,zone:"latchmere",label:"Fish from the Latchmere dock"})}},
  {map:"world",x:49.5,y:74.5,r:2.3,label:"Cook at the Latchmere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Latchmere terrace fire")}},
  {map:"world",x:51.5,y:71.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Latchmere",
      L.cargo?L.cargo.lines().concat(["Doorcloth Bales — buy ◆266 from Ilse Marr, sell ◆532 to Ysolt in Gulvane, ◆522 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Doorcloth Bales — buy ◆266 from Ilse Marr, sell ◆532 to Ysolt in Gulvane, ◆522 to Corin at Vaelmere."]);}});
LATCH_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"latchdeep",x:b.x,y:20.5,r:1.9,
    label:"Touch door-latch "+(i+1)+" of nineteen",verb:"TOUCH",
    fn:function(){touchEcho(i)}});
});
clearPoint27(51.5,71.5);clearPoint27(49.5,74.5);clearPoint27(54.5,72.5);
clearPoint27(119.5,59.5);clearPoint27(37.5,72.5);
L.latchmereUnlocked=latchmereUnlocked;
L.latchGate=LATCH_GATE;
L.latchEchoes=LATCH_ECHOES;
L.latchEchoMask=echoMask;
L.latchEchoStart=ECHO_START;
L.latchEchoProgress=echoProgress;
L.latchEchoLine=echoLine;
L.touchLatchEcho=touchEcho;
L.enterTableDeep=enterTableDeep;
L.portalToLatchmere=portalToLatchmere;
L.kind27=KIND27;
})();
