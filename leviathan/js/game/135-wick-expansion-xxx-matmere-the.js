/* Leviathan game script 135 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XXX — Matmere, the
   Shore of the Mat Left Out, the thirtieth shore, in the
   south water between Nextmere and Porchmere, above
   Saltmere, below Vharune's bell water: whatever the
   twenty-first verse left on the mat for whoever comes in
   wet-footed after, kept into woven reed terraces, coirfoam
   paths and russet pools that hold dawn at noon; the
   Matward Deep and its twenty-two mat-knots, turned by
   weave-rule — a tread here is felt four knots back and six
   knots on, and the nearest knots keep their counsel; crew
   shore leave, chapter twenty-one; crew personal quests,
   twentieth chapters, resolving here; a nineteenth rematch
   season against the whole rival roster; and the
   twenty-second verse of the Still Water, answered in mat
   order — prism first, light through wet reed before the
   weather, and the rest left on the mat. Canon held: a mat
   left out is not a conquest either, and Leviathan is still
   the name sailors give the deep, rumored, not proven —
   answered, never killed. All new state rides in P.q.talk /
   P.q.scenes / items / gear / orbs, so LEV2 save codes
   carry it and old codes load unchanged. Chest and pickup
   indices are appended, never moved.
   — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff30(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle30(){return L.ngCycle?L.ngCycle():0}
/* Matmere is charted only once the deep has answered
   nineteen times: whatever the crew said they would leave
   on the mat has had a tide to become a
   place — in south water between Nextmere and Porchmere
   they have sailed past for years */
function matmereUnlocked(){
  return flag("matmereVisited")||flag("stillVerse21Met");
}

/* ---------- new goods: matfin & rushplum, a latch
   supper, twenty-second-keeping gear, keepsakes, cargo, Mat Orb - */
function mealUse30(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The mat shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.matfin={name:"Matfin",icon:"fish",color:"#b06a2e",
  desc:"A russet fish from Matmere's dock, always slipping in a breath after you expect it, trailing coirfoam, as if through a door left ajar. Bake it into a supper with rushplum, or sell it to Ruth Fenner."};
ITEMS.rushplum={name:"Rushplum",icon:"herb",color:"#f2c8a8",
  desc:"Matmere wovenlight terrace fruit, russet as a held note, ripening on the coir side of the wall where the twenty-first verse asked what to leave on the mat. A cooking ingredient — it is ready when the door is, and proud of it."};
ITEMS.matSupper={name:"Mat Supper",icon:"meal",color:"#e8d8a8",
  desc:"Restores 420 HP and 170 MP. ATK +30, DEF +28 for 5 minutes. Clover Ash writes the recipe in russet ink, mat left out first, and serves it for whoever comes late.",
  use:mealUse30(420,170,30,28,5,"Mat Supper")};
ITEMS.cargoMatmere={name:"Woven Mat Crates",color:"#fff3d8",icon:"shell",
  desc:"Cargo. Matmere woven mat crates for doorways nobody has come through yet, hemmed in a careful hand with next year's weather in the stitching. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.twentysecondKeepingBlade={slot:"weapon",name:"Twenty-second Keeping Blade",icon:"sword",color:"#e8d8a8",atk:118,sockets:3,
  desc:"The Matward Deep's own blade, kept for whoever lights the twenty-two mat-knots together. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the unlatched door, keeping of the step — and everything still left on the mat around them. ATK +118 · 3 Orb sockets."};
GEAR.matmereCoat={slot:"armor",name:"Matmere Coat",icon:"armor",color:"#5e4a3a",def:69,sockets:2,
  desc:"Matmere mat-cloth over riveted coircloth, sewn for weather that has not happened yet, and stronger for the waiting with the mat left out. DEF +69 · 2 Orb sockets."};
GEAR.matmereCharm={slot:"charm",name:"Matmere Charm",icon:"charm",color:"#fff3d8",maxHp:46,maxMp:44,atk:2,def:2,
  desc:"A thumb-sized russet mat-knot in russet and sandstone: 'here be listening — left on the mat, on purpose.' Max HP +46, Max MP +44, ATK +2, DEF +2."};
GEAR.twentyfirstAfternoon={slot:"charm",name:"The Twenty-first Afternoon",icon:"charm",color:"#d8e4f4",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, twenty-one chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.nineteenthSeasonPennant={slot:"charm",name:"The Nineteenth Season Pennant",icon:"charm",color:"#b06a2e",maxHp:36,maxMp:32,atk:5,def:3,
  desc:"Won against every rival on the board a nineteenth time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +36, Max MP +32, ATK +5, DEF +3."};
GEAR.twentiethChapter={slot:"charm",name:"The Twentieth Chapter",icon:"charm",color:"#b8d0f0",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, twenty chapters of personal matters, every choice landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.wrenMat={slot:"charm",name:"Wren's Mat Welcome",icon:"charm",color:"#3aa8d8",maxHp:26,maxMp:24,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +26, Max MP +24, ATK +2, DEF +2."};
GEAR.marenMatAtlas={slot:"charm",name:"Maren's Mat Atlas",icon:"charm",color:"#b06a2e",maxHp:24,maxMp:30,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, later, and one mat shore in the south water between Nextmere and Porchmere, below Vharune's bell water — charted from inside, with crew. Max HP +24, Max MP +30, ATK +2, DEF +2."};
GEAR.tovaMatSpring={slot:"charm",name:"Tova's Mat Spring",icon:"charm",color:"#b8f2ff",maxHp:30,maxMp:22,atk:2,def:3,
  desc:"Warmth left on the mat from a mat shore, for Frostmere and for the crew. Max HP +30, Max MP +22, ATK +2, DEF +3."};
GEAR.brionyMatStandard={slot:"charm",name:"Briony's Mat Standard",icon:"charm",color:"#f2c85a",maxHp:28,maxMp:24,atk:3,def:2,
  desc:"Announced on a mat shore, in twenty-two mat-knots and one whole chord: herself, at last, among her crew. Max HP +28, Max MP +24, ATK +3, DEF +2."};
GEAR.odessaMatBerth={slot:"charm",name:"Odessa's Mat Berth",icon:"charm",color:"#c83a4a",maxHp:26,maxMp:26,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a return kept for two ships — one weather, left on the mat. Max HP +26, Max MP +26, ATK +3, DEF +2."};
GEAR.twentysecondVerse={slot:"charm",name:"The Twenty-second Verse",icon:"charm",color:"#b06a2e",maxHp:96,maxMp:92,atk:17,def:17,
  desc:"Not a trophy. A verse — four notes answered in mat order, and the rest left on the mat, on purpose. It hums in four notes when the water goes still, and keeps the swept-mat draught keeping to itself. Max HP +96, Max MP +92, ATK +17, DEF +17."};
ORBS.mat={name:"Mat Orb",color:"#b06a2e",spell:"The Twenty-second Keeping",mp:24,
  desc:"Slot it to cast The Twenty-second Keeping (24 MP): everything left on the mat shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["matfin","rushplum","matSupper","cargoMatmere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.mat==null)P.orbsOwned.mat=0;
SHOPS.twentyfirstVerseInn={title:"THE TWENTY-FIRST VERSE",
  greet:"Clover Ash sets out six cups, counts them, and leaves the mat left out in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the mat-knots can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:88,name:"Rest until morning",icon:"moon",color:"#b06a2e",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:46,name:"Rushplum broth",icon:"meal",color:"#e8d8a8",desc:"Restore 70 HP. Something in it is definitely matfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"rushplum",price:52},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.matwrightsBothy={title:"THE MATWRIGHT'S BOTHY",
  greet:"Ezra Weft holds a coat up to the light and the light comes through it sideways, as through a door ajar. “Mat-cloth, captain. Left on the mat, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned, Marlow keeps what Joss leaves home, Caspar keeps what Marlow leaves window-lit, Amos keeps what Caspar leaves warm, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step — and I keep what Barnaby leaves on the mat.”",
  entries:[{kind:"gear",id:"matmereCoat",price:4950},{kind:"gear",id:"matmereCharm",price:3000},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.ruth={title:"RUTH FENNER — PROVISIONS",
  greet:"Ruth Fenner weighs rushplums against a brass chart-weight, finds the rushplums heavier, and leaves the ledger by the swept mat. “Provisions, potions, woven mat crates for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"rushplum",price:48},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoMatmere",price:314},
           {kind:"sell",id:"matfin",price:244},{kind:"sell",id:"stepfin",price:164},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoMatmere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoMatmere",price:628});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoMatmere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoMatmere",price:616});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="matSupper"}))
  L.recipes.push({meal:"matSupper",needs:{matfin:1,rushplum:1}});

/* ---------- geography: Matmere, the Shore of the Mat
   Left Out, in the south water between Nextmere and
   Porchmere, above Saltmere, where the twenty-first verse's
   question had a tide to become a place. Wovenlight
   terraces, coirfoam paths, russet pools, reed-thatch
   roofs. The ellipse keeps its own shore in the bay the
   crew has sailed through for years, clear of Nextmere's
   south shallows north, Vharune's west rim east,
   Porchmere's porch light south and the Hollow Crown's
   ring west. --------------------------------------------------- */
var MAT={x:72,y:94,rx:8.5,ry:4.6};
(function carveMatmere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-MAT.x)/MAT.rx,ey=(y+.5-MAT.y)/MAT.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* woven mat terraces north, coirfoam rows southeast and southwest */
  stamp(worldTiles,64,90,13,4,T.IGRASS);
  stamp(worldTiles,63,95,7,4,T.ISAND);
  stamp(worldTiles,74,95,3,2,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-78)/1.3,py=(y+.5-96.5)/.6;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-64)/1.5,qy=(y+.5-98.5)/.7;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[97][76]=T.ISAND; /* pool edge */
  stamp(worldTiles,70,87,4,3,T.DOCK);
  /* the mat channel: open water south of Matmere, between
     its south stones and Porchmere's north shallows, so the
     shore is sailed to, never walked to */
  for(x=64;x<=78;x++){worldTiles[99][x]=T.SEA;worldSolid[99][x]=true}
  stampPath(worldTiles,71,89,72,94,1.1,T.DIRT);
  stampPath(worldTiles,72,94,75,93,1,T.DIRT);
  stampPath(worldTiles,72,94,66,93,1,T.DIRT);
  stampPath(worldTiles,72,94,67,95,1,T.DIRT);
  stampPath(worldTiles,72,94,72,97,1,T.DIRT);
  stampPath(worldTiles,72,94,77,94,1,T.DIRT);
  stampPath(worldTiles,72,94,76,96,1,T.DIRT);
  BUILDINGS.push(
    {x:72,y:90,w:6,h:3,wall:"#fdf6ec",roof:"#7a4520",roofD:"#5e3418",
     sign:"THE TWENTY-FIRST VERSE",signBg:"#5e3418",awning:"#fff3d8",chimney:true,door:"#5e3418"},
    {x:63,y:90,w:6,h:3,wall:"#f2f4e4",roof:"#8a5a2a",roofD:"#6e4220",
     sign:"THE MATWRIGHT'S BOTHY",signBg:"#4a5e2a",awning:"#e8d8a8",door:"#4a5e2a",tower:true},
    {x:63,y:96,w:6,h:3,wall:"#fdf0dc",roof:"#7a5a3a",roofD:"#5e4226",
     sign:"RUTH'S PROVISIONS",signBg:"#5e3a1e",awning:"#b06a2e",door:"#5e3a1e"});
  for(y=87;y<99;y++)for(x=63;x<80;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* open water lies north toward Nextmere and south toward
     Porchmere, and the mat current keeps the shore until
     the twenty-first verse — earlier voyages sail around it
     freely, through the north water or south past the
     russet pools */
  /* a shallow coir strait down the east side keeps Matmere
     its own shore: no walking in from Vharune's west rim
     before the twenty-first verse, and Vharune's landing
     water stays open north of its foundry; a matching strait
     west keeps the Hollow Crown's ring its own */
  for(y=89;y<=97;y++){worldTiles[y][79]=T.SHALLOW;worldSolid[y][79]=true}
  for(y=89;y<=99;y++){worldTiles[y][62]=T.SHALLOW;worldSolid[y][62]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[78,94],[74,93],[65,93],[67,95],[71,94],[71,97],[63,94],[74,96],[75,93],[78,94],[73,93],[75,94],[67,93],[64,96],[70,96],[63,95],[78,92],[78,96],[76,97],[72,93],[64,94],[77,97],[72,95],[64,97],[63,93],[78,95],[78,96],[77,97],[70,96],[63,93]];
  for(y=90;y<98;y++)for(x=63;x<80;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,matmere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=87;y<99;y++)for(x=62;x<80;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:72,y:93},{x:64,y:94},{x:71,y:96});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:75,y:95,barrel:true},{x:63,y:97,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:63,y:91,s:1.1,matmere:true},{x:77,y:91,s:1,matmere:true},
             {x:63,y:95,s:1.05,matmere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:77,y:96,lean:.16},{x:63,y:93,lean:-.13});
  worldSolid[96][77]=true;worldSolid[93][63]=true;
  SIGNS.push({x:75,y:93,name:"Matmere Board",lines:[
    "MATMERE — THE SHORE OF WHAT WAS LEFT ON THE MAT, TWENTY-NINTH SHORE",
    "Inn and matwright's bothy north, provisions southwest, and the Matward Deep below the south stones. Mind the mat-knots below: a tread here is felt four knots back and six knots on, and the nearest knots keep their counsel. All twenty-two lit together opens the Deep.",
    "— C. Ash, innkeeper. Visitors the deep has answered twenty-one times get the good prices. Visitors it hasn't get directions home, left on the mat."]});
  worldSolid[93][75]=true;
  SIGNS.push({x:73,y:97,name:"Mat Stone",lines:[
    "THE MATWARD DEEP",
    "Twenty-two mat-knots keep the reliquary. A tread here is felt four knots back and six knots on, and the nearest knots keep their counsel — a mat is for whoever comes in wet-footed. Light all twenty-two together; the lever by the door re-deals the pattern. Take only what the mat shore gives back. The Unwiped below keeps what nobody left on the mat, and the grudge."]});
  worldSolid[97][73]=true;
  worldSolid[97][72]=true;
  function reachable(tx,ty){
    var seen={},q=[[71,89]];seen["71,89"]=1;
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
  [[75,93],[66,93],[67,95],[72,94],[72,97],[76,94],[74,96],[63,95]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(72,tg[0]);cx<=Math.max(72,tg[0]);cx++)
        if(worldTiles[94][cx]!==T.SEA&&worldTiles[94][cx]!==T.SHALLOW)worldSolid[94][cx]=false;
      for(var cy=Math.min(94,tg[1]);cy<=Math.max(94,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].matmere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[97][72]=true;
  worldSolid[93][75]=true;
  worldSolid[97][73]=true;
  for(y=89;y<=97;y++){worldTiles[y][79]=T.SHALLOW;worldSolid[y][79]=true}
  for(y=89;y<=99;y++){worldTiles[y][62]=T.SHALLOW;worldSolid[y][62]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in russet ink: in the south water between Nextmere and Porchmere, above Saltmere's pans, the mat current opens for crews the deep has answered twenty-one times. Matmere keeps the mat left out there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint30(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Matward Deep, below the mat stones --- */
var matMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.matdeep=matMap;
MAP_TORCHES.matdeep=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Matmere folk ---------- */
addNPC({name:"Clover Ash",role:"Innkeeper · The Twenty-first Verse",x:74,y:93,
  look:{skin:"#e8c49a",hair:"#3a3a6e",bun:true,tunic:"#e8d8a8",skirt:"#2a5e6e",apron:"#f4f6fc"},
  lines:["Clover Ash. I keep the inn, the dock ledger, and the twenty-first verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Odette Lark counts cups, and leave the mat left out hopeful.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unwiped rehearses down there, unwiped. I tell them it's the mat-knots settling on their treads. Mostly I believe that."]});
addNPC({name:"Ezra Weft",role:"Matwright · The Matwright's Bothy",x:65,y:93,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a28",bun:true,headband:"#fff3d8",tunic:"#2a5e6e",skirt:"#6e3a62",apron:"#f7ecd8"},
  lines:["Ezra Weft. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step — and I keep what Barnaby leaves on the mat. Somebody has to mind what waits out of the rain.",
    "The Twenty-second Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the mat-knots keep. Light them together, door to door, four back and six on at a time. Earn it properly."]});
addNPC({name:"Ruth Fenner",role:"Provisioner & fisher · Matmere",x:67,y:95,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#b06a2e",tunic:"#2a5e6e",pants:"#4a4238",satchel:true},
  lines:["Ruth Fenner. Provisions, potions, rushplums from the wovenlight terrace, and woven mat crates for the trade — Ysolt in Gulvane pays ◆628 a crate and pretends she isn't excited. I leave that in the ledger by the mat door. She is excited.",
    "Matfin run russet off this dock — always slipping in a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Pip Weft",role:"Mat-runner · Matmere",x:72,y:94,lantern:true,
  waypoints:[[72,94],[74,94],[72,95],[70,94]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#e8d8a8",headband:"#fff3d8",tunic:"#fff3d8",pants:"#5e3a1e"},
  lines:["I'm Pip. I run mat errands for Clover when the treads are right, which is always, because the doors here have a schedule and no keeper. Ezra is my father. He says the mat-knots are a lock the mat shore picks.",
    "A knock here is answered four knots back and six knots on down, captain, and the nearest knots keep their counsel — that's the rule of the house. Light all twenty-two together and the reliquary opens. When it does, something below stands up. Don't tell Clover I said that."]});

/* ---------- Matmere & Deep foes and treasure (appended) - */
var KIND30={
  matclamp:{hp:640,xp:340,gold:[248,340],name:"Matclamp"},
  matwraith:{hp:620,xp:344,gold:[252,344],name:"Mat Wraith"},
  matbrute:{hp:1280,xp:444,gold:[344,444],name:"Matmere Brute"},
  unwiped:{hp:4100,xp:2980,gold:[3820,4220],name:"The Unwiped"}
};
function addKind30(kind,map,x,y,scale){
  var base=(kind==="matwraith"||kind==="unwiped")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND30[kind].hp*(scale||1));
  return e;
}
addKind30("matclamp","world",75,90,1.25);
addKind30("matwraith","world",77,95,1.25);
addKind30("matbrute","world",63,98,1.4);
addKind30("matwraith","matdeep",8,10,1.3);
addKind30("matwraith","matdeep",35,10,1.3);
addKind30("matclamp","matdeep",16,20,1.35);
addKind30("matclamp","matdeep",27,20,1.35);
addKind30("matbrute","matdeep",21,13,1.5);
var matmereBoss=addKind30("unwiped","matdeep",21,6,2.4);
addChest("world",69,91,{gold:1400},"Matmere coffer");
addChest("world",75,96,{item:"elixir",amount:1},"Mat cache");
addChest("matdeep",5,7,{gold:1440},"Mat offering coffer");
addChest("matdeep",38,7,{gold:1440},"Mat offering coffer");
addChest("matdeep",18,4,{gear:"twentysecondKeepingBlade"},"Mat reliquary");
addChest("matdeep",21,3,{orb:"mat"},"The mat reliquary");
addPickup("rushplum","world",76,95,2);
addPickup("rushplum","world",64,95,2);
addPickup("potion","matdeep",12,20,1);
addPickup("tonic","matdeep",31,20,1);
addPickup("rushplum","matdeep",21,18,1);
clearPoint30(64,91);clearPoint30(75,96);

/* ---------- landing, the return-current gate, doors -------- */
LANDINGS.push({id:"matmere",label:"Land at Matmere",verb:"LAND",
  x:71.5,y:89.5,dir:"down",shipX:71.5,shipY:86.5,heading:Math.PI,music:.8,
  toast:"Ashore at Matmere",sub:"Wovenlight terraces, coirfoam paths, and one mat left out at every house."});
var _shipLocation30=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,71.5,86.5)<3)
    return"Moored at the Matmere landing";
  return _shipLocation30();
};
/* the mat current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Nextmere, Vharune and
   Porchmere roads open around it — north water, east
   strait and south channel — so no earlier voyage is
   fenced */
var MAT_GATE={x:68,y:92,rx:6.8,ry:4.8,tier:30,name:"Matmere",
  why:"The mat current sets her back like a boot on a woven mat. Between Nextmere and Porchmere the chart is blank until the deep has answered twenty-one times — the twenty-first verse leaves this shore with the mat left out, and only for a crew that has heard it."};
var _updateSailing30=updateSailing;
updateSailing=function(dt){
  _updateSailing30(dt);
  if(matmereUnlocked()||(window.__shoreUp&&!__shoreUp("matmere"))||P.mode!=="sail")return;
  var dx=(ship.x-MAT_GATE.x)/MAT_GATE.rx;
  var dy=(ship.y-MAT_GATE.y)/MAT_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-MAT_GATE.y,ship.x-MAT_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(MAT_GATE.x+Math.cos(a)*MAT_GATE.rx,61.5,78.5);
      var by=clamp(MAT_GATE.y+Math.sin(a)*MAT_GATE.ry,85.5,101.5);
      var ex=(bx-MAT_GATE.x)/MAT_GATE.rx,ey=(by-MAT_GATE.y)/MAT_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt30=landAt;
landAt=function(sp){
  if(sp.id==="matmere"&&!matmereUnlocked()){
    showDialogue("Matmere, the Shore of the Mat Left Out",[
      "The mat current sets the Gullwing back like a door on a stiff eave. Somewhere in the south water between Nextmere and Porchmere, below Vharune's bell water, there is a shore the chart politely omits — Maren's margin for it is blank, for now.",
      "“Twenty-first-verse water, captain,” Wren says. “Answer the Still Water in mat order, and whatever we leave with the mat left out becomes a place. Not before.”"]);
    return;
  }
  _landAt30(sp);
  if(sp.id==="matmere")setTimeout(function(){
    if(!flag("matmereVisited")){
      setFlag("matmereVisited");gainXp(102,P.x,P.y);
      toast("MATMERE — TWENTY-NINTH SHORE","An inn, a matwright's bothy, provisions, and the Matward Deep below.",6200);
      scene([
        {who:"Matmere, the Shore of the Mat Left Out",text:"Mat terraces holding the light in russet and sandstone, russet pools holding dusk at noon, rushplums on the terrace wall — and below the south stones, a door the mat shore keeps knocking on, politely, since the twenty-first verse came back with a question about what to leave lit."},
        {who:"Ser Briony Hart",text:"In the south water between Nextmere and Porchmere, above Saltmere, exactly where the keeping of the step said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, door-unlatched shore, porch shore, step shore — and now the mat shore, captain, in sight of Vharune's bells and Porchmere's porch light. The chart is learning to leave its mat out."},
        {who:"Wren Halloway",text:"Thirty shores. And this one only exists because the deep asked us what we would leave on the mat, and waited for the answer to become a place — in water we've sailed past for years. Together, as always. Eat before the dungeon — this shore's rule travels with the mat left out."}],
        function(){updateObjective()});
    }
  },750);
};
function enterMatDeep(){
  if(!matmereUnlocked()){
    showDialogue("The Matward Deep",[
      "The door below the south stones is shut the way a mat shuts — politely, and then completely. This is twenty-first-verse water, captain: answer the Still Water in mat order, and the mat shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="matdeep";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredMat")){
      setFlag("enteredMat");gainXp(98,P.x,P.y);
      toast("THE MATWARD DEEP","Twenty-two mat-knots, russet water, and an Unwiped keeping what nobody wiped their feet for.",6000);
      setTimeout(function(){scene([
        {who:"The Matward Deep",text:"A hall below the wovenlight terrace, twenty-two mat-knots standing in still air — russet mat-knots in a row, each holding a note the shore remembers — and at the far end, a russet brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Twenty-two mat-knots, captain, and a herald's warning for them: a knock here is answered four knots back and six knots on down, and the nearest knots keep their counsel. Light all twenty-two together and the reliquary opens. So does the Unwiped. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the mat shore. Because the door-unlatched ones were getting predictable. Together, as always — and mind the water. The water minds back, in russet."}])},700);
    }else toast("The Matward Deep","The mat-knots have rearranged themselves. Politely, but with the mat left out.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitMatDeep(){
  fadeSwap(function(){
    P.map="world";P.x=71.5;P.y=96.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Matmere's wovenlight terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the twenty-two mat-knots: a mat-rule, not an
   order. Touching a mat-knot toggles it and the stones
   four knots back and six knots on — a tread here is
   felt four knots back and six knots on, and the nearest
   mats keep their counsel, the way a mat left ready waits
   for whoever comes in wet-footed. Light all twenty-two
   together and the reliquary opens. The starting pattern
   is dealt by touching knots 4, 9, 14 and 19 from all-
   lit, so it is always solvable by touching those
   same four; the lever by the door re-deals it. No
   penalty, no way to be stuck. The mat mask rides
   q.talk split in base 512 across three counters (save
   codes clamp each counter to 999, and a 22-bit mask
   would not survive whole in fewer). */
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174,1318,1396,1568,1760,1975,2093,2349,2637,2960,3136,3520];
var MAT_ECHOES=[];
for(var ei=0;ei<22;ei++)MAT_ECHOES.push({x:10.2+ei*0.95});
function echoToggleMask(i){
  var m=0;
  [i,i-4,i+6].forEach(function(j){
    if(j>=0&&j<22)m|=(1<<j);
  });
  return m;
}
var ECHO_START=(function(){
  var m=(1<<22)-1;
  [3,8,13,18].forEach(function(i){m^=echoToggleMask(i)});
  return m;
})();
function echoMask(){
  var n=Math.round(num("#echoMatLo"))+Math.round(num("#echoMatMid"))*512+
    Math.round(num("#echoMatHi"))*262144;
  return (n>0&&n<(1<<22))?n:ECHO_START;
}
function setEchoMask(m){
  setNum("#echoMatLo",m%512);setNum("#echoMatMid",Math.floor(m/512)%512);
  setNum("#echoMatHi",Math.floor(m/262144));
}
function echoProgress(){
  var m=echoMask(),c=0;
  for(var i=0;i<22;i++)if(m&(1<<i))c++;
  return c;
}
function echoLine(){
  return echoProgress()+" / 22 mat-knots lit"+
    " — a knock here is answered four knots back and six knots on down, and the nearest knots keep their counsel";
}
function touchEcho(i){
  if(flag("echoesMatDone")){
    showDialogue("The twenty-two mat-knots",["All twenty-two stand lit together, mat-light braiding mat to mat four knots back and six knots on at a time, and the mat shore hums through them companionably now. The twenty-second keeping, for once, is settled — left on the mat, on purpose."]);
    return;
  }
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[Math.min(21,i+6)],1.1,"sine",.07,null,.08);
  noiseSfx(.35,.045,2200);
  var m=echoMask()^echoToggleMask(i);
  setEchoMask(m);restoreMp(4);
  [i,i-4,i+6].forEach(function(j){
    if(j<0||j>21)return;
    spawnBurst(MAT_ECHOES[j].x,20.5,(m&(1<<j))?"#e8b878":"#8a7a72",22,2.1,.9,.09,-1.2);
  });
  if(m!==((1<<22)-1)){
    toast("Mat "+(i+1)+" is answered four knots back and six knots on down",
      echoLine()+". Light all twenty-two together, captain — work the fours and sixes, and mind the nearest knots.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesMatDone");gainXp(340,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Matward Deep",text:"Twenty-two mat-knots, lit together, mat-light braiding four knots back and six knots on at a time across the hall — no one of them lit alone. The still air braids through them in one whole twenty-second keeping, and the russet brightness at the far end of the hall stands up with it, unwiped-straight."},
    {who:"The Unwiped",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNWIPED. WHO COMES INTO THE INSIDE OF THE TWENTY-SECOND KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in twenty-two mat-knots! Captain — together, like always! The mat reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNWIPED","Stand together, captain. Mind the keeping of the mat.",6400)});
}
/* the home door between the step shore and the
   mat shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the russet */
function portalToMatmere(){
  if(!matmereUnlocked()){
    showDialogue("Matmere, the Shore of the Mat Left Out",[
      "The russet in the mat stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a twenty-first verse.",
      "Answer the Still Water in mat order, captain, and sail the mat current in the south water between Nextmere and Porchmere, below Vharune's bell water. Then the russet will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=71.5;P.y=89.5;P.dir="down";clickTarget=null;
    ship.x=71.5;ship.y=86.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("matmereVisited"))setFlag("matmereVisited");
    toast("Matmere, the Shore of the Mat Left Out","The wovenlight terraces were listening for you, specifically. In the keeping of the mat, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToStepmere30(){
  if(!flag("stepmereVisited")&&!flag("stillVerse19Met")){
    showDialogue("Stepmere, the Shore of What Was Left on the Step",[
      "The russet in the mat stones leans toward a shore the chart shows now: Stepmere, twenty-eighth shore, north-east across the chart.",
      "Sail there first, captain — answer the twentieth verse, then the step current in the east water off the mainland's green shoulder, between Errata and Bloomfall. After that, russet and mossgreen will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=115.5;P.y=33.5;P.dir="down";clickTarget=null;
    ship.x=115.5;ship.y=30.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Stepmere, the Shore of What Was Left on the Step","Mossgreen and russet keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:71.5,y:97.5,r:2.4,label:"Enter the Matward Deep",verb:"ENTER",fn:enterMatDeep},
  {map:"matdeep",x:22.5,y:30.4,r:2.4,label:"Climb back to Matmere",verb:"LEAVE",fn:exitMatDeep},
  {map:"matdeep",x:22.5,y:24.5,r:2,label:"Read the mat tablet",verb:"READ",fn:function(){
    showDialogue("Mat Tablet",["'WE KEPT THE KEEPING OF THE MAT IN MOSS GREEN SO THE SHORE WOULD REMEMBER WHAT THE TWENTIETH VERSE ASKED. A KNOCK HERE IS ANSWERED THREE STEPS DOWN AND FIVE STEPS UP, AND THE NEAREST STEPS KEEP THEIR COUNSEL. LIGHT ALL TWENTY-ONE TOGETHER. TAKE ONLY WHAT THE STEP SHORE GIVES BACK.'",
      "Underneath, in a mat-runner's careful hand: '— four knots back and six knots on, captain. that is the whole lock, and the whole key. it hums at the edges, for whoever comes in wet-footed. — P.W.'"])}},
  {map:"matdeep",x:19.5,y:27.5,r:2.2,label:"Let the twenty-two mat-knots be doused and re-dealt",verb:"RESET",fn:function(){
    if(flag("echoesMatDone")){
      showDialogue("The twenty-two mat-knots",["All twenty-two stand lit together. The lever, wisely, declines to restart a settled twenty-second keeping."]);
      return;
    }
    setEchoMask(ECHO_START);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The mat-knots re-deal themselves","The starting pattern again, captain: a knock here is answered four knots back and six knots on down, and the nearest knots keep their counsel. All twenty-two lit together opens the Deep.",4600);
    updateObjective();
  }},
  {map:"world",x:76.5,y:94.5,r:2.3,label:"Step through to Stepmere",verb:"STEP IN",fn:portalToStepmere30},
  {map:"world",x:121.5,y:35.5,r:2.3,label:"Step through to Matmere, the Shore of the Mat Left Out",verb:"STEP IN",fn:portalToMatmere},
  {map:"world",x:70.5,y:88.5,r:2.3,label:"Fish from the Matmere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:71,y:86.5,zone:"matmere",label:"Fish from the Matmere dock"})}},
  {map:"world",x:74.5,y:96.5,r:2.3,label:"Cook at the Matmere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Matmere terrace fire")}},
  {map:"world",x:76.5,y:93.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Matmere",
      L.cargo?L.cargo.lines().concat(["Woven Mat Crates — buy ◆314 from Ruth Fenner, sell ◆628 to Ysolt in Gulvane, ◆616 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Woven Mat Crates — buy ◆314 from Ruth Fenner, sell ◆628 to Ysolt in Gulvane, ◆616 to Corin at Vaelmere."]);}});
MAT_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"matdeep",x:b.x,y:20.5,r:1.9,
    label:"Touch mat-knot "+(i+1)+" of twenty-two",verb:"TOUCH",
    fn:function(){touchEcho(i)}});
});
clearPoint30(76.5,93.5);clearPoint30(74.5,96.5);clearPoint30(76.5,94.5);
clearPoint30(121.5,35.5);clearPoint30(70.5,88.5);
L.matmereUnlocked=matmereUnlocked;
L.matGate=MAT_GATE;
L.matEchoes=MAT_ECHOES;
L.matEchoMask=echoMask;
L.matEchoStart=ECHO_START;
L.matEchoProgress=echoProgress;
L.matEchoLine=echoLine;
L.touchMatEcho=touchEcho;
L.enterMatDeep=enterMatDeep;
L.portalToMatmere=portalToMatmere;
L.kind30=KIND30;
})();
