/* Leviathan game script 125 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XXVIII — Porchmere, the
   Shore of What Was Left on the Porch, the twenty-eighth shore, in
   the middle sea south of Gull's Rest, between Keptmere and
   Tendermere, off Sothmere's north-east water: whatever the
   nineteenth verse left on the porch for whoever comes
   in out of the rain, kept into porchlight terraces, rainfoam paths
   and slateblue pools that hold rain at noon; the Porchward
   Deep and its twenty porch-lamps, turned by porch-rule —
   a knock here is answered seven porches down and the nearest
   six keep their counsel; crew shore leave, chapter nineteen;
   crew personal quests, eighteenth chapters, resolving here;
   a seventeenth rematch season against the whole rival roster;
   and the twentieth verse of the Still Water, answered in
   porch order — above first, the porch light left on before
   the knock, and the rest left on the porch. Canon held: a porch left
   ready is not a conquest either, and Leviathan is
   still the name sailors give the deep, rumored, not
   proven — answered, never killed. All new state rides
   in P.q.talk / P.q.scenes / items / gear / orbs, so
   LEV2 save codes carry it and old codes load unchanged.
   Chest and pickup indices are appended, never moved.
   — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff28(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle28(){return L.ngCycle?L.ngCycle():0}
/* Porchmere is charted only once the deep has answered
   nineteen times: whatever the crew said they would leave
   on the porch has had a tide to become a
   place — in south water between Port Serein and Windowmere
   they have sailed past for years */
function porchmereUnlocked(){
  return flag("porchmereVisited")||flag("stillVerse19Met");
}

/* ---------- new goods: porchfin & eaveplum, a latch
   supper, twentieth-keeping gear, keepsakes, cargo, Porch Orb - */
function mealUse28(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The porch shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.porchfin={name:"Porchfin",icon:"fish",color:"#4a7ab8",
  desc:"A slateblue fish from Porchmere's dock, always slipping in a breath after you expect it, trailing rainfoam, as if through a door left ajar. Bake it into a supper with eaveplum, or sell it to Selma Calloway."};
ITEMS.eaveplum={name:"Eaveplum",icon:"herb",color:"#f2c8a8",
  desc:"Porchmere porchlight terrace fruit, slateblue as a held note, ripening on the eave side of the wall where the nineteenth verse asked what to leave lit. A cooking ingredient — it is ready when the door is, and proud of it."};
ITEMS.porchSupper={name:"Porch Supper",icon:"meal",color:"#e8d8a8",
  desc:"Restores 380 HP and 150 MP. ATK +28, DEF +26 for 5 minutes. Agnes Thatch writes the recipe in slateblue ink, porch light on first, and serves it for whoever comes late.",
  use:mealUse28(380,150,28,26,5,"Porch Supper")};
ITEMS.cargoPorchmere={name:"Rainchain Crates",color:"#fff3d8",icon:"shell",
  desc:"Cargo. Porchmere rainchain crates for doorways nobody has come through yet, hemmed in a careful hand with next year's weather in the stitching. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.twentiethKeepingBlade={slot:"weapon",name:"Twentieth Keeping Blade",icon:"sword",color:"#e8d8a8",atk:110,sockets:3,
  desc:"The Porchward Deep's own blade, kept for whoever lights the twenty porch-lamps together. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the unlatched door — and everything still left on the porch around them. ATK +110 · 3 Orb sockets."};
GEAR.porchmereCoat={slot:"armor",name:"Porchmere Coat",icon:"armor",color:"#5e4a3a",def:63,sockets:2,
  desc:"Porchmere porch-cloth over riveted eavecloth, sewn for weather that has not happened yet, and stronger for the waiting with the porch light on. DEF +63 · 2 Orb sockets."};
GEAR.porchmereCharm={slot:"charm",name:"Porchmere Charm",icon:"charm",color:"#fff3d8",maxHp:42,maxMp:40,atk:2,def:2,
  desc:"A thumb-sized slateblue porch-lamp in slateblue and slatestone: 'here be listening — left on the porch, on purpose.' Max HP +42, Max MP +40, ATK +2, DEF +2."};
GEAR.nineteenthAfternoon={slot:"charm",name:"The Nineteenth Afternoon",icon:"charm",color:"#d8e4f4",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, nineteen chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.seventeenthSeasonPennant={slot:"charm",name:"The Seventeenth Season Pennant",icon:"charm",color:"#4a7ab8",maxHp:36,maxMp:32,atk:5,def:3,
  desc:"Won against every rival on the board a seventeenth time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +36, Max MP +32, ATK +5, DEF +3."};
GEAR.eighteenthChapter={slot:"charm",name:"The Eighteenth Chapter",icon:"charm",color:"#b8d0f0",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, eighteen chapters of personal matters, every choice landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.wrenPorch={slot:"charm",name:"Wren's Porch Welcome",icon:"charm",color:"#3aa8d8",maxHp:26,maxMp:24,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +26, Max MP +24, ATK +2, DEF +2."};
GEAR.marenPorchAtlas={slot:"charm",name:"Maren's Porch Atlas",icon:"charm",color:"#4a7ab8",maxHp:24,maxMp:30,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, later, and one porch shore in the south water between Port Serein and Windowmere — charted from inside, with crew. Max HP +24, Max MP +30, ATK +2, DEF +2."};
GEAR.tovaPorchSpring={slot:"charm",name:"Tova's Porch Spring",icon:"charm",color:"#b8f2ff",maxHp:30,maxMp:22,atk:2,def:3,
  desc:"Warmth left on the porch from a porch shore, for Frostmere and for the crew. Max HP +30, Max MP +22, ATK +2, DEF +3."};
GEAR.brionyPorchStandard={slot:"charm",name:"Briony's Porch Standard",icon:"charm",color:"#f2c85a",maxHp:28,maxMp:24,atk:3,def:2,
  desc:"Announced on a porch shore, in twenty porch-lamps and one whole chord: herself, at last, among her crew. Max HP +28, Max MP +24, ATK +3, DEF +2."};
GEAR.odessaPorchBerth={slot:"charm",name:"Odessa's Porch Berth",icon:"charm",color:"#c83a4a",maxHp:26,maxMp:26,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a return kept for two ships — one weather, left on the porch. Max HP +26, Max MP +26, ATK +3, DEF +2."};
GEAR.twentiethVerse={slot:"charm",name:"The Twentieth Verse",icon:"charm",color:"#4a7ab8",maxHp:88,maxMp:84,atk:15,def:15,
  desc:"Not a trophy. A verse — four notes answered in porch order, and the rest left on the porch, on purpose. It hums in four notes when the water goes still, and keeps the lit-door draught keeping to itself. Max HP +88, Max MP +84, ATK +15, DEF +15."};
ORBS.porch={name:"Porch Orb",color:"#4a7ab8",spell:"The Twentieth Keeping",mp:22,
  desc:"Slot it to cast The Twentieth Keeping (22 MP): everything left on the porch shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["porchfin","eaveplum","porchSupper","cargoPorchmere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.porch==null)P.orbsOwned.porch=0;
SHOPS.nineteenthVerseInn={title:"THE NINETEENTH VERSE",
  greet:"Agnes Thatch sets out six cups, counts them, and leaves the porch light on in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the porch-lamps can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:80,name:"Rest until morning",icon:"moon",color:"#4a7ab8",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:42,name:"Eaveplum broth",icon:"meal",color:"#e8d8a8",desc:"Restore 70 HP. Something in it is definitely porchfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"eaveplum",price:48},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.porchwrightsBothy={title:"THE PORCHWRIGHT'S BOTHY",
  greet:"Ambrose Thatch holds a coat up to the light and the light comes through it sideways, as through a door ajar. “Porch-cloth, captain. Left on the porch, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned, Marlow keeps what Joss leaves home, Caspar keeps what Marlow leaves window-lit, Amos keeps what Caspar leaves warm, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched — and I keep what Elias leaves on the porch.”",
  entries:[{kind:"gear",id:"porchmereCoat",price:4400},{kind:"gear",id:"porchmereCharm",price:2650},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.selma={title:"SELMA CALLOWAY — PROVISIONS",
  greet:"Selma Calloway weighs eaveplums against a brass chart-weight, finds the eaveplums heavier, and leaves the ledger by the lit door. “Provisions, potions, rainchain crates for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"eaveplum",price:46},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoPorchmere",price:282},
           {kind:"sell",id:"porchfin",price:218},{kind:"sell",id:"latchfin",price:150},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoPorchmere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoPorchmere",price:564});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoPorchmere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoPorchmere",price:552});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="porchSupper"}))
  L.recipes.push({meal:"porchSupper",needs:{porchfin:1,eaveplum:1}});

/* ---------- geography: Porchmere, the Shore of the Door
   What Was Left on the Porch, in the south sea between Port Serein and
   Windowmere, below Vharune's bell water, where the nineteenth verse's question had a tide to
   become a place. Porchlight terraces, rainfoam paths,
   slateblue pools, cedar-shingle roofs. The ellipse keeps its
   own shore in the bay the crew has sailed through for years,
   clear of Vharune's south shallows, Windowmere's dock
   east, Aurelith's north beach and Port Serein's saltglass
   flats west. --------------------------------------------------- */
var PORCH={x:79,y:104,rx:8.5,ry:4.6};
(function carvePorchmere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-PORCH.x)/PORCH.rx,ey=(y+.5-PORCH.y)/PORCH.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* porchlight terraces north, rainfoam rows southeast and southwest */
  stamp(worldTiles,71,100,13,4,T.IGRASS);
  stamp(worldTiles,69,105,8,4,T.ISAND);
  stamp(worldTiles,81,105,3,2,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-72)/1.5,py=(y+.5-102.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-84)/1.3,qy=(y+.5-107.2)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[107][83]=T.ISAND; /* pool edge */
  stamp(worldTiles,68,103,4,3,T.DOCK);
  /* the porch channel: open water between Porchmere's south
     sand and Port Serein's north-east shore, so the shore is sailed
     to, never walked to */
  for(x=67;x<=72;x++){worldTiles[109][x]=T.SEA;worldSolid[109][x]=true}
  for(y=105;y<=109;y++)for(x=66;x<=67;x++){worldTiles[y][x]=T.SEA;worldSolid[y][x]=true}
  stampPath(worldTiles,70,104,79,104,1.1,T.DIRT);
  stampPath(worldTiles,79,104,82,103,1,T.DIRT);
  stampPath(worldTiles,79,104,73,103,1,T.DIRT);
  stampPath(worldTiles,79,104,74,105,1,T.DIRT);
  stampPath(worldTiles,79,104,79,107,1,T.DIRT);
  stampPath(worldTiles,79,104,84,104,1,T.DIRT);
  stampPath(worldTiles,79,104,83,106,1,T.DIRT);
  BUILDINGS.push(
    {x:79,y:100,w:6,h:3,wall:"#fdf6ec",roof:"#2a4a7a",roofD:"#1e3658",
     sign:"THE NINETEENTH VERSE",signBg:"#24365e",awning:"#fff3d8",chimney:true,door:"#24365e"},
    {x:70,y:100,w:6,h:3,wall:"#f2f4e4",roof:"#8a5a2a",roofD:"#6e4220",
     sign:"THE PORCHWRIGHT'S BOTHY",signBg:"#274a5e",awning:"#e8d8a8",door:"#274a5e",tower:true},
    {x:70,y:106,w:6,h:3,wall:"#fdf0dc",roof:"#7a5a3a",roofD:"#5e4226",
     sign:"SELMA'S PROVISIONS",signBg:"#5e3a1e",awning:"#4a7ab8",door:"#5e3a1e"});
  for(y=99;y<109;y++)for(x=70;x<88;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* open water lies north toward Vharune and south toward
     Aurelith, and the porch current keeps the shore until
     the nineteenth verse — earlier voyages sail around it
     freely, through the north channel or south past the
     slateblue pools */
  /* a shallow rain strait down the east side keeps Porchmere
     its own shore: no walking in from Windowmere's dock
     before the nineteenth verse, and Windowmere's landing
     water stays open west of its pier */
  for(y=99;y<=109;y++){worldTiles[y][85]=T.SHALLOW;worldSolid[y][85]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[86,104],[81,103],[72,103],[74,105],[78,104],[78,107],[70,104],[81,106],[82,103],[87,104],[80,103],[82,104],[74,103],[69,106],[77,106],[70,105],[85,102],[85,106],[83,107],[79,103],[71,104],[84,107],[79,105],[71,107],[70,103],[85,105],[86,106],[84,107],[77,106],[70,103]];
  for(y=100;y<108;y++)for(x=70;x<88;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,porchmere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=99;y<109;y++)for(x=68;x<88;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:79,y:103},{x:71,y:104},{x:78,y:106});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:82,y:105,barrel:true},{x:70,y:107,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:70,y:101,s:1.1,porchmere:true},{x:84,y:101,s:1,porchmere:true},
             {x:69,y:105,s:1.05,porchmere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:84,y:106,lean:.16},{x:70,y:103,lean:-.13});
  worldSolid[106][84]=true;worldSolid[103][70]=true;
  SIGNS.push({x:82,y:103,name:"Porchmere Board",lines:[
    "PORCHMERE — THE SHORE OF WHAT WAS LEFT ON THE PORCH, TWENTY-EIGHTH SHORE",
    "Inn and porchwright's bothy north, provisions southwest, and the Porchward Deep below the south stones. Mind the porch-lamps below: a knock here is answered seven porches down, and the nearest six keep their counsel. All twenty lit together opens the Deep.",
    "— A. Thatch, innkeeper. Visitors the deep has answered nineteen times get the good prices. Visitors it hasn't get directions home, left on the porch."]});
  worldSolid[103][82]=true;
  SIGNS.push({x:80,y:107,name:"Porch Stone",lines:[
    "THE PORCHWARD DEEP",
    "Twenty porch-lamps keep the reliquary. A knock here is answered seven porches down, and the nearest six keep their counsel — a door is for whoever is still seven porches from dry. Light all twenty together; the lever by the door re-deals the pattern. Take only what the porch shore gives back. The Unsheltered below keeps what nobody left the porch light on for, and the grudge."]});
  worldSolid[107][80]=true;
  worldSolid[107][79]=true;
  function reachable(tx,ty){
    var seen={},q=[[70,104]];seen["70,104"]=1;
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
  [[82,103],[73,103],[74,105],[79,104],[79,107],[83,104],[81,106],[70,106]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(70,tg[0]);cx<=Math.max(70,tg[0]);cx++)
        if(worldTiles[104][cx]!==T.SEA&&worldTiles[104][cx]!==T.SHALLOW)worldSolid[104][cx]=false;
      for(var cy=Math.min(104,tg[1]);cy<=Math.max(104,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].porchmere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[107][79]=true;
  worldSolid[103][82]=true;
  worldSolid[107][80]=true;
  for(y=99;y<=109;y++){worldTiles[y][85]=T.SHALLOW;worldSolid[y][85]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in slateblue ink: in the south sea between Port Serein and Windowmere, below Vharune's bell water, the porch current opens for crews the deep has answered nineteen times. Porchmere keeps the porch light on there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint28(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Porchward Deep, below the porch stones --- */
var porchMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.porchdeep=porchMap;
MAP_TORCHES.porchdeep=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Porchmere folk ---------- */
addNPC({name:"Agnes Thatch",role:"Innkeeper · The Nineteenth Verse",x:81,y:103,
  look:{skin:"#e8c49a",hair:"#3a3a6e",bun:true,tunic:"#e8d8a8",skirt:"#2a5e6e",apron:"#f4f6fc"},
  lines:["Agnes Thatch. I keep the inn, the dock ledger, and the nineteenth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Miriam Venn counts cups, and leave the porch light on hopeful.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unsheltered rehearses down there, unsheltered. I tell them it's the porch-lamps settling on their eaves. Mostly I believe that."]});
addNPC({name:"Ambrose Thatch",role:"Porchwright · The Porchwright's Bothy",x:72,y:103,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a28",bun:true,headband:"#fff3d8",tunic:"#2a5e6e",skirt:"#6e3a62",apron:"#f7ecd8"},
  lines:["Ambrose Thatch. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched — and I keep what Elias leaves on the porch. Somebody has to mind what waits out of the rain.",
    "The Twentieth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the porch-lamps keep. Light them together, door to door, seven at a time. Earn it properly."]});
addNPC({name:"Selma Calloway",role:"Provisioner & fisher · Porchmere",x:74,y:105,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#4a7ab8",tunic:"#2a5e6e",pants:"#4a4238",satchel:true},
  lines:["Selma Calloway. Provisions, potions, eaveplums from the porchlight terrace, and rainchain crates for the trade — Ysolt in Gulvane pays ◆564 a crate and pretends she isn't excited. I leave that in the ledger by the porch door. She is excited.",
    "Porchfin run slateblue off this dock — always slipping in a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Nell Thatch",role:"Porch-runner · Porchmere",x:79,y:104,lantern:true,
  waypoints:[[79,104],[81,104],[79,105],[77,104]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#e8d8a8",headband:"#fff3d8",tunic:"#fff3d8",pants:"#5e3a1e"},
  lines:["I'm Nell. I run porch errands for Agnes when the eaves are right, which is always, because the doors here have a schedule and no keeper. Ambrose is my father. He says the porch-lamps are a lock the porch shore picks.",
    "A knock here is answered seven porches down, captain, and the nearest six keep their counsel — that's the rule of the house. Light all twenty together and the reliquary opens. When it does, something below stands up. Don't tell Agnes I said that."]});

/* ---------- Porchmere & Deep foes and treasure (appended) - */
var KIND28={
  porchclamp:{hp:560,xp:302,gold:[222,302],name:"Porchclamp"},
  porchwraith:{hp:540,xp:306,gold:[225,306],name:"Porch Wraith"},
  porchbrute:{hp:1120,xp:396,gold:[306,396],name:"Porchmere Brute"},
  unsheltered:{hp:3640,xp:2640,gold:[3400,3760],name:"The Unsheltered"}
};
function addKind28(kind,map,x,y,scale){
  var base=(kind==="porchwraith"||kind==="unsheltered")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND28[kind].hp*(scale||1));
  return e;
}
addKind28("porchclamp","world",82,100,1.25);
addKind28("porchwraith","world",69,103,1.25);
addKind28("porchbrute","world",70,108,1.4);
addKind28("porchwraith","porchdeep",8,10,1.3);
addKind28("porchwraith","porchdeep",35,10,1.3);
addKind28("porchclamp","porchdeep",16,20,1.35);
addKind28("porchclamp","porchdeep",27,20,1.35);
addKind28("porchbrute","porchdeep",21,13,1.5);
var porchmereBoss=addKind28("unsheltered","porchdeep",21,6,2.4);
addChest("world",76,101,{gold:1200},"Porchmere coffer");
addChest("world",82,106,{item:"elixir",amount:1},"Porch cache");
addChest("porchdeep",5,7,{gold:1240},"Porch offering coffer");
addChest("porchdeep",38,7,{gold:1240},"Porch offering coffer");
addChest("porchdeep",18,4,{gear:"twentiethKeepingBlade"},"Porch reliquary");
addChest("porchdeep",21,3,{orb:"porch"},"The porch reliquary");
addPickup("eaveplum","world",83,105,2);
addPickup("eaveplum","world",71,105,2);
addPickup("potion","porchdeep",12,20,1);
addPickup("tonic","porchdeep",31,20,1);
addPickup("eaveplum","porchdeep",21,18,1);
clearPoint28(69,101);clearPoint28(82,106);

/* ---------- landing, the return-current gate, doors -------- */
LANDINGS.push({id:"porchmere",label:"Land at Porchmere",verb:"LAND",
  x:70.5,y:104.5,dir:"right",shipX:66.5,shipY:103,heading:Math.PI,music:.8,
  toast:"Ashore at Porchmere",sub:"Porchlight terraces, rainfoam paths, and one porch light on in every house."});
var _shipLocation28=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,66.5,103)<3)
    return"Moored at the Porchmere landing";
  return _shipLocation28();
};
/* the porch current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Vharune, Windowmere and
   Port Serein roads open around it — north channel, east
   dock water and south pools — so no earlier voyage is
   fenced */
var PORCH_GATE={x:77,y:104,rx:7.4,ry:5.6,tier:28,name:"Porchmere",
  why:"The porch current sets her back like a door on a stiff eave. Between Port Serein and Windowmere the chart is blank until the deep has answered nineteen times — the nineteenth verse leaves this shore with the porch light on, and only for a crew that has heard it."};
var _updateSailing28=updateSailing;
updateSailing=function(dt){
  _updateSailing28(dt);
  if(porchmereUnlocked()||(window.__shoreUp&&!__shoreUp("porchmere"))||P.mode!=="sail")return;
  var dx=(ship.x-PORCH_GATE.x)/PORCH_GATE.rx;
  var dy=(ship.y-PORCH_GATE.y)/PORCH_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-PORCH_GATE.y,ship.x-PORCH_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(PORCH_GATE.x+Math.cos(a)*PORCH_GATE.rx,67.5,86.5);
      var by=clamp(PORCH_GATE.y+Math.sin(a)*PORCH_GATE.ry,96.5,112.5);
      var ex=(bx-PORCH_GATE.x)/PORCH_GATE.rx,ey=(by-PORCH_GATE.y)/PORCH_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt28=landAt;
landAt=function(sp){
  if(sp.id==="porchmere"&&!porchmereUnlocked()){
    showDialogue("Porchmere, the Shore of What Was Left on the Porch",[
      "The porch current sets the Gullwing back like a door on a stiff eave. Somewhere in the south water between Port Serein and Windowmere there is a shore the chart politely omits — Maren's margin for it is blank, for now.",
      "“Nineteenth-verse water, captain,” Wren says. “Answer the Still Water in porch order, and whatever we leave with the porch light on becomes a place. Not before.”"]);
    return;
  }
  _landAt28(sp);
  if(sp.id==="porchmere")setTimeout(function(){
    if(!flag("porchmereVisited")){
      setFlag("porchmereVisited");gainXp(94,P.x,P.y);
      toast("PORCHMERE — TWENTY-EIGHTH SHORE","An inn, a porchwright's bothy, provisions, and the Porchward Deep below.",6200);
      scene([
        {who:"Porchmere, the Shore of What Was Left on the Porch",text:"Porch terraces holding the light in slateblue and slatestone, slateblue pools holding dusk at noon, eaveplums on the terrace wall — and below the south stones, a door the porch shore keeps knocking on, politely, since the nineteenth verse came back with a question about what to leave lit."},
        {who:"Ser Briony Hart",text:"In the south sea between Port Serein and Windowmere, below Vharune, exactly where the keeping of the porch said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, door-unlatched shore — and now the porch shore, captain, in sight of Windowmere's lit windows and Port Serein's saltglass. The chart is learning to leave its doors lit."},
        {who:"Wren Halloway",text:"Twenty-eight shores. And this one only exists because the deep asked us what we would leave with the porch light on, and waited for the answer to become a place — in water we've sailed past for years. Together, as always. Eat before the dungeon — this shore's rule travels with the porch light on."}],
        function(){updateObjective()});
    }
  },750);
};
function enterPorchDeep(){
  if(!porchmereUnlocked()){
    showDialogue("The Porchward Deep",[
      "The door below the south stones is shut the way a porch shuts — politely, and then completely. This is nineteenth-verse water, captain: answer the Still Water in porch order, and the porch shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="porchdeep";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredPorch")){
      setFlag("enteredPorch");gainXp(90,P.x,P.y);
      toast("THE PORCHWARD DEEP","Twenty porch-lamps, slateblue water, and an Unsheltered keeping what nobody left the porch light on for.",6000);
      setTimeout(function(){scene([
        {who:"The Porchward Deep",text:"A hall below the porchlight terrace, twenty porch-lamps standing in still air — slateblue porch-lampes in a row, each holding a note the shore remembers — and at the far end, a slateblue brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Twenty porch-lamps, captain, and a herald's warning for them: a knock here is answered seven porches down, and the nearest six keep their counsel. Light all twenty together and the reliquary opens. So does the Unsheltered. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the porch shore. Because the door-unlatched ones were getting predictable. Together, as always — and mind the water. The water minds back, in slateblue."}])},700);
    }else toast("The Porchward Deep","The porch-lamps have rearranged themselves. Politely, but with the porch light on.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitPorchDeep(){
  fadeSwap(function(){
    P.map="world";P.x=78.5;P.y=106.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Porchmere's porchlight terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the twenty porch-lamps: a porch-rule, not an
   order. Touching a porch-lamp toggles it and the lamps
   seven porches down on either side — a knock here is
   answered seven porches down, and the nearest six keep their
   counsel, the way a porch left ready waits for whoever
   is still seven porches from dry. Light all twenty
   together and the reliquary opens. The starting pattern
   is dealt by touching lamps 3, 7, 12 and 17 from all-
   lit, so it is always solvable by touching those
   same four; the lever by the door re-deals it. No
   penalty, no way to be stuck. The porch mask rides
   q.talk split in base 512 across three counters (save
   codes clamp each counter to 999, and a 20-bit mask
   would not survive whole in fewer). */
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174,1318,1396,1568,1760,1975,2093,2349,2637,2960];
var PORCH_ECHOES=[];
for(var ei=0;ei<20;ei++)PORCH_ECHOES.push({x:11.7+ei*1.0});
function echoToggleMask(i){
  var m=0;
  [i,i-7,i+7].forEach(function(j){
    if(j>=0&&j<20)m|=(1<<j);
  });
  return m;
}
var ECHO_START=(function(){
  var m=(1<<20)-1;
  [2,6,11,16].forEach(function(i){m^=echoToggleMask(i)});
  return m;
})();
function echoMask(){
  var n=Math.round(num("#echoPorchLo"))+Math.round(num("#echoPorchMid"))*512+
    Math.round(num("#echoPorchHi"))*262144;
  return (n>0&&n<(1<<20))?n:ECHO_START;
}
function setEchoMask(m){
  setNum("#echoPorchLo",m%512);setNum("#echoPorchMid",Math.floor(m/512)%512);
  setNum("#echoPorchHi",Math.floor(m/262144));
}
function echoProgress(){
  var m=echoMask(),c=0;
  for(var i=0;i<20;i++)if(m&(1<<i))c++;
  return c;
}
function echoLine(){
  return echoProgress()+" / 20 porch-lamps lit"+
    " — a knock here is answered seven porches down, and the nearest six keep their counsel";
}
function touchEcho(i){
  if(flag("echoesPorchDone")){
    showDialogue("The twenty porch-lamps",["All twenty stand lit together, porch-light braiding porch to porch seven porches at a time, and the porch shore hums through them companionably now. The twentieth keeping, for once, is settled — left on the porch, on purpose."]);
    return;
  }
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[Math.min(19,i+7)],1.1,"sine",.07,null,.08);
  noiseSfx(.35,.045,2200);
  var m=echoMask()^echoToggleMask(i);
  setEchoMask(m);restoreMp(4);
  [i,i-7,i+7].forEach(function(j){
    if(j<0||j>19)return;
    spawnBurst(PORCH_ECHOES[j].x,20.5,(m&(1<<j))?"#8ab8e8":"#8a7a72",22,2.1,.9,.09,-1.2);
  });
  if(m!==((1<<20)-1)){
    toast("Porch "+(i+1)+" is answered seven porches down",
      echoLine()+". Light all twenty together, captain — work the sevens, and mind the nearest six.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesPorchDone");gainXp(302,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Porchward Deep",text:"Twenty porch-lamps, lit together, porch-light braiding seven porches at a time across the hall — no one of them lit alone. The still air braids through them in one whole twentieth keeping, and the slateblue brightness at the far end of the hall stands up with it, unsheltered-straight."},
    {who:"The Unsheltered",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNSHELTERED. WHO COMES INTO THE INSIDE OF THE TWENTIETH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in twenty porch-lamps! Captain — together, like always! The porch reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNSHELTERED","Stand together, captain. Mind the keeping of the porch.",6400)});
}
/* the home door between the door-unlatched shore and the
   porch shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the slateblue */
function portalToPorchmere(){
  if(!porchmereUnlocked()){
    showDialogue("Porchmere, the Shore of What Was Left on the Porch",[
      "The slateblue in the porch stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a nineteenth verse.",
      "Answer the Still Water in porch order, captain, and sail the porch current in the south water between Port Serein and Windowmere. Then the slateblue will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=70.5;P.y=104.5;P.dir="right";clickTarget=null;
    ship.x=66.5;ship.y=103;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("porchmereVisited"))setFlag("porchmereVisited");
    toast("Porchmere, the Shore of What Was Left on the Porch","The porchlight terraces were listening for you, specifically. In the keeping of the porch, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToLatchmere28(){
  if(!flag("latchmereVisited")&&!flag("stillVerse18Met")){
    showDialogue("Latchmere, the Shore of the Door Left Unlatched",[
      "The slateblue in the porch stones leans toward a shore the chart shows now: Latchmere, twenty-seventh shore, north-west across the chart.",
      "Sail there first, captain — answer the eighteenth verse, then the latch current between Keptmere and Tendermere. After that, slateblue and amberglass will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=38.5;P.y=72.5;P.dir="right";clickTarget=null;
    ship.x=34.5;ship.y=71;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Latchmere, the Shore of the Door Left Unlatched","Amberglass and slateblue keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:78.5,y:107.5,r:2.4,label:"Enter the Porchward Deep",verb:"ENTER",fn:enterPorchDeep},
  {map:"porchdeep",x:22.5,y:30.4,r:2.4,label:"Climb back to Porchmere",verb:"LEAVE",fn:exitPorchDeep},
  {map:"porchdeep",x:22.5,y:24.5,r:2,label:"Read the porch tablet",verb:"READ",fn:function(){
    showDialogue("Porch Tablet",["'WE KEPT THE KEEPING OF THE PORCH IN SLATEBLUE SO THE SHORE WOULD REMEMBER WHAT THE NINETEENTH VERSE ASKED. A KNOCK HERE IS ANSWERED SEVEN PORCHES DOWN, AND THE NEAREST SIX KEEP THEIR COUNSEL. LIGHT ALL TWENTY TOGETHER. TAKE ONLY WHAT THE PORCH SHORE GIVES BACK.'",
      "Underneath, in a porch-runner's careful hand: '— seven porches, captain. that is the whole lock, and the whole key. it hums at the edges, for whoever comes late. — N.T.'"])}},
  {map:"porchdeep",x:19.5,y:27.5,r:2.2,label:"Let the twenty porch-lamps be doused and re-dealt",verb:"RESET",fn:function(){
    if(flag("echoesPorchDone")){
      showDialogue("The twenty porch-lamps",["All twenty stand lit together. The lever, wisely, declines to restart a settled twentieth keeping."]);
      return;
    }
    setEchoMask(ECHO_START);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The porch-lamps re-deal themselves","The starting pattern again, captain: a knock here is answered seven porches down, and the nearest six keep their counsel. All twenty lit together opens the Deep.",4600);
    updateObjective();
  }},
  {map:"world",x:83.5,y:104.5,r:2.3,label:"Step through to Latchmere",verb:"STEP IN",fn:portalToLatchmere28},
  {map:"world",x:44.5,y:73.5,r:2.3,label:"Step through to Porchmere, the Shore of What Was Left on the Porch",verb:"STEP IN",fn:portalToPorchmere},
  {map:"world",x:69.5,y:104.5,r:2.3,label:"Fish from the Porchmere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:66,y:104.5,zone:"porchmere",label:"Fish from the Porchmere dock"})}},
  {map:"world",x:81.5,y:106.5,r:2.3,label:"Cook at the Porchmere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Porchmere terrace fire")}},
  {map:"world",x:83.5,y:103.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Porchmere",
      L.cargo?L.cargo.lines().concat(["Rainchain Crates — buy ◆282 from Selma Calloway, sell ◆564 to Ysolt in Gulvane, ◆552 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Rainchain Crates — buy ◆282 from Selma Calloway, sell ◆564 to Ysolt in Gulvane, ◆552 to Corin at Vaelmere."]);}});
PORCH_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"porchdeep",x:b.x,y:20.5,r:1.9,
    label:"Touch porch-lamp "+(i+1)+" of twenty",verb:"TOUCH",
    fn:function(){touchEcho(i)}});
});
clearPoint28(83.5,103.5);clearPoint28(81.5,106.5);clearPoint28(83.5,104.5);
clearPoint28(44.5,73.5);clearPoint28(69.5,104.5);
L.porchmereUnlocked=porchmereUnlocked;
L.porchGate=PORCH_GATE;
L.porchEchoes=PORCH_ECHOES;
L.porchEchoMask=echoMask;
L.porchEchoStart=ECHO_START;
L.porchEchoProgress=echoProgress;
L.porchEchoLine=echoLine;
L.touchPorchEcho=touchEcho;
L.enterPorchDeep=enterPorchDeep;
L.portalToPorchmere=portalToPorchmere;
L.kind28=KIND28;
})();
