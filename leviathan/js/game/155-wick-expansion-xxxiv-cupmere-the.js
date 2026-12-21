/* Leviathan game script 155 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XXXIV — Cupmere, the
   Shore of the Cup Left Filled, the thirty-fourth shore, in the
   east water beyond Chairmere, past
   the fourth chart's edge: whatever the
   twenty-fifth verse left filled within reach for whoever comes in
   weary after, kept into porcelain terraces, glazefoam
   paths and cupglass pools that hold dawn at noon; the
   Cupward Deep and its twenty-six cups, turned by
   cup-rule — a pour here is shared four cups toward the door and nine cups toward the hearth, and the nearest cups keep their counsel; crew
   shore leave, chapter twenty-five; crew personal quests,
   twenty-fourth chapters, resolving here; a twenty-third rematch
   season against the whole rival roster; and the
   twenty-sixth verse of the Still Water, answered in cup
   order — prism first, the filled cup within reach, and
   the rest left filled within reach. Canon held: a cup left
   filled is not a conquest either, and Leviathan is still
   the name sailors give the deep, rumored, not proven —
   answered, never killed. All new state rides in P.q.talk /
   P.q.scenes / items / gear / orbs, so LEV2 save codes
   carry it and old codes load unchanged. Chest and pickup
   indices are appended, never moved.
   — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff34(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle34(){return L.ngCycle?L.ngCycle():0}
/* Cupmere is charted only once the deep has answered
   twenty-five times: whatever the crew said they would leave
   filled within reach has had a tide to become a
   place — in east water beyond Chairmere
   past the fourth chart's edge */
function cupmereUnlocked(){
  return flag("cupmereVisited")||flag("stillVerse25Met");
}

/* ---------- new goods: teafin & sipplum, a filled-cup
   supper, twenty-sixth-keeping gear, keepsakes, cargo, Cup Orb - */
function mealUse34(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The cup shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.teafin={name:"Teafin",icon:"fish",color:"#2e7a8a",
  desc:"A porcelain fish from Cupmere's dock, always slipping in a breath after you expect it, trailing glazefoam, as if shaking rain off a coat. Bake it into a supper with sipplum, or sell it to Fern Vale."};
ITEMS.sipplum={name:"Sipplum",icon:"herb",color:"#e8a86a",
  desc:"Cupmere porcelainlight terrace fruit, porcelain as a held note, ripening on the fire side of the wall where the twenty-fifth verse asked what to leave filled within reach of the chair. A cooking ingredient — it is ready when the cup is, and proud of it."};
ITEMS.cupSupper={name:"Filled-Cup Supper",icon:"meal",color:"#f4ead8",
  desc:"Restores 530 HP and 215 MP. ATK +38, DEF +36 for 5 minutes. Ines Vale writes the recipe in glaze ink, cup left filled first, and serves it for whoever comes in weary.",
  use:mealUse34(530,215,38,36,5,"Filled-Cup Supper")};
ITEMS.cargoCupmere={name:"Filled Cup Crates",color:"#fdf6ec",icon:"shell",
  desc:"Cargo. Cupmere filled cup crates for guests nobody has seated yet, hemmed in a careful hand with next year's weather in the stitching. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.twentysixthKeepingBlade={slot:"weapon",name:"Twenty-sixth Keeping Blade",icon:"sword",color:"#f4ead8",atk:146,sockets:3,
  desc:"The Cupward Deep's own blade, kept for whoever lights the twenty-six cups together. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the unlatched door, keeping of the step, keeping of the mat, keeping of the hook, keeping of the drying, keeping of the chair, keeping of the cup — and everything still left filled within reach around them. ATK +146 · 3 Orb sockets."};
GEAR.cupmereCoat={slot:"armor",name:"Cupmere Coat",icon:"armor",color:"#2e5a68",def:85,sockets:2,
  desc:"Cupmere porcelain-cloth over riveted linencloth, sewn for weather that has not happened yet, and stronger for the waiting with the cup left filled. DEF +85 · 2 Orb sockets."};
GEAR.cupmereCharm={slot:"charm",name:"Cupmere Charm",icon:"charm",color:"#fdf6ec",maxHp:58,maxMp:56,atk:2,def:2,
  desc:"A thumb-sized porcelain cup in glaze and teakwood: 'here be listening — left filled within reach, on purpose.' Max HP +58, Max MP +56, ATK +2, DEF +2."};
GEAR.twentyfifthAfternoon={slot:"charm",name:"The Twenty-fifth Afternoon",icon:"charm",color:"#d8e4f4",maxHp:34,maxMp:34,atk:3,def:3,
  desc:"Six berths, twenty-five chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +34, Max MP +34, ATK +3, DEF +3."};
GEAR.twentythirdSeasonPennant={slot:"charm",name:"The Twenty-third Season Pennant",icon:"charm",color:"#2e7a8a",maxHp:38,maxMp:34,atk:5,def:3,
  desc:"Won against every rival on the board a twenty-third time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +38, Max MP +34, ATK +5, DEF +3."};
GEAR.twentyfourthChapter={slot:"charm",name:"The Twenty-fourth Chapter",icon:"charm",color:"#b8d0f0",maxHp:34,maxMp:34,atk:3,def:3,
  desc:"Six berths, twenty-four chapters of personal matters, every choice landed kindly. Together, as always. Max HP +34, Max MP +34, ATK +3, DEF +3."};
GEAR.wrenCup={slot:"charm",name:"Wren's Cup Welcome",icon:"charm",color:"#3aa8d8",maxHp:28,maxMp:26,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +28, Max MP +26, ATK +2, DEF +2."};
GEAR.marenCupAtlas={slot:"charm",name:"Maren's Cup Atlas",icon:"charm",color:"#2e7a8a",maxHp:26,maxMp:32,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, later, and one cup shore in the east water beyond Chairmere, past the fourth chart's edge — charted from inside, with crew. Max HP +26, Max MP +32, ATK +2, DEF +2."};
GEAR.tovaCupSpring={slot:"charm",name:"Tova's Cup Spring",icon:"charm",color:"#b8f2ff",maxHp:32,maxMp:24,atk:2,def:3,
  desc:"Warmth left filled within reach from a cup shore, for Frostmere and for the crew. Max HP +32, Max MP +24, ATK +2, DEF +3."};
GEAR.brionyCupStandard={slot:"charm",name:"Briony's Cup Standard",icon:"charm",color:"#f2c85a",maxHp:30,maxMp:26,atk:3,def:2,
  desc:"Announced on a cup shore, in twenty-six cups and one whole chord: herself, at last, among her crew. Max HP +30, Max MP +26, ATK +3, DEF +2."};
GEAR.odessaCupBerth={slot:"charm",name:"Odessa's Cup Berth",icon:"charm",color:"#c83a4a",maxHp:28,maxMp:28,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a return kept for two ships — one weather, left filled within reach. Max HP +28, Max MP +28, ATK +3, DEF +2."};
GEAR.twentysixthVerse={slot:"charm",name:"The Twenty-sixth Verse",icon:"charm",color:"#2e7a8a",maxHp:124,maxMp:120,atk:21,def:21,
  desc:"Not a trophy. A verse — four notes answered in cup order, and the rest left filled within reach, on purpose. It hums in four notes when the water goes still, and keeps the hearth draught keeping to itself. Max HP +124, Max MP +120, ATK +21, DEF +21."};
ORBS.cup={name:"Cup Orb",color:"#2e7a8a",spell:"The Twenty-sixth Keeping",mp:27,
  desc:"Slot it to cast The Twenty-sixth Keeping (27 MP): everything left filled within reach shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["teafin","sipplum","cupSupper","cargoCupmere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.cup==null)P.orbsOwned.cup=0;
SHOPS.twentyfifthVerseInn={title:"THE TWENTY-FIFTH VERSE",
  greet:"Ines Vale sets out six cups, counts them, and leaves the cup left filled in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the cups can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:108,name:"Rest until morning",icon:"moon",color:"#2e7a8a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:54,name:"Sipplum broth",icon:"meal",color:"#f4ead8",desc:"Restore 78 HP. Something in it is definitely teafin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"sipplum",price:62},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.cupwrightsBothy={title:"THE CUPWRIGHT'S BOTHY",
  greet:"Noor Vale holds a cup up to the light and the light comes through it sideways, as through a door ajar. “Porcelain-cloth, captain. Filled within reach, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned, Marlow keeps what Joss leaves home, Caspar keeps what Marlow leaves window-lit, Amos keeps what Caspar leaves warm, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step, Ezra keeps what Barnaby leaves on the mat, Otto keeps what Ezra leaves hanging by the door, Jonas keeps what Otto leaves drying by the fire, Emrys keeps what Jonas leaves pulled up by the fire — and I keep what Emrys leaves filled within reach.”",
  entries:[{kind:"gear",id:"cupmereCoat",price:6250},{kind:"gear",id:"cupmereCharm",price:3800},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.fern={title:"FERN VALE — PROVISIONS",
  greet:"Fern Vale weighs sipplums against a brass chart-weight, finds the sipplums heavier, and leaves the ledger by the filled cup. “Provisions, potions, filled cup crates for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"sipplum",price:58},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoCupmere",price:398},
           {kind:"sell",id:"teafin",price:304},{kind:"sell",id:"perchfin",price:288},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoCupmere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoCupmere",price:796});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoCupmere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoCupmere",price:784});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="cupSupper"}))
  L.recipes.push({meal:"cupSupper",needs:{teafin:1,sipplum:1}});

/* ---------- geography: Cupmere, the Shore of the Cup
   Left Filled, in the east water beyond Chairmere, past the
   fourth chart's edge, where the twenty-fifth verse's
   question had a tide to become a place. Porcelainlight
   terraces, glazefoam paths, cupglass pools, glazed-tile
   roofs. The world grows east for it — MW 202 to 220, chart
   sailing and save clamps with it; every older coordinate
   is unmoved. The ellipse keeps its own shore in new water,
   clear of Chairmere's honey west, with open sea east
   past the fourth chart's edge. --------------------------------------------------- */
var CUP={x:211,y:62,rx:8.5,ry:4.6};
(function carveCupmere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-CUP.x)/CUP.rx,ey=(y+.5-CUP.y)/CUP.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* glazed porcelain terraces north, glazefoam rows southeast and southwest */
  stamp(worldTiles,203,58,13,4,T.IGRASS);
  stamp(worldTiles,202,63,7,4,T.ISAND);
  stamp(worldTiles,213,63,3,2,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-217)/1.3,py=(y+.5-64.5)/.6;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-203)/1.5,qy=(y+.5-66.5)/.7;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[65][215]=T.ISAND; /* pool edge */
  stamp(worldTiles,209,55,4,3,T.DOCK);
  /* the cup channel: open water south of Cupmere, between
     its south stones and the glazed water, so the
     shore is sailed to, never walked to */
  for(x=203;x<=217;x++){worldTiles[67][x]=T.SEA;worldSolid[67][x]=true}
  stampPath(worldTiles,210,57,211,62,1.1,T.DIRT);
  stampPath(worldTiles,211,62,214,61,1,T.DIRT);
  stampPath(worldTiles,211,62,205,61,1,T.DIRT);
  stampPath(worldTiles,211,62,206,63,1,T.DIRT);
  stampPath(worldTiles,211,62,211,65,1,T.DIRT);
  stampPath(worldTiles,211,62,216,62,1,T.DIRT);
  stampPath(worldTiles,211,62,215,64,1,T.DIRT);
  BUILDINGS.push(
    {x:211,y:58,w:6,h:3,wall:"#fdf6ec",roof:"#1e5a68",roofD:"#143e4a",
     sign:"THE TWENTY-FIFTH VERSE",signBg:"#143e4a",awning:"#fdf6ec",chimney:true,door:"#143e4a"},
    {x:202,y:58,w:6,h:3,wall:"#fdf0dc",roof:"#c47a2e",roofD:"#5e4218",
     sign:"THE CUPWRIGHT'S BOTHY",signBg:"#5e4218",awning:"#f4ead8",door:"#5e4218",tower:true},
    {x:202,y:64,w:6,h:3,wall:"#fdf0dc",roof:"#7a5a3a",roofD:"#5e4226",
     sign:"FERN'S PROVISIONS",signBg:"#5e3a1e",awning:"#2e7a8a",door:"#5e3a1e"});
  for(y=55;y<67;y++)for(x=202;x<219;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* open water lies west toward Chairmere and south past the
     glazed water, and the cup current keeps the shore until
     the twenty-fifth verse — earlier voyages sail around it
     freely, through the north water or south past the
     cupglass pools */
  /* shallow straits east and west keep Cupmere its own
     shore: no walking in from Chairmere before the
     twenty-fifth verse, and the west water stays open
     toward Chairmere for sailing; the east strait keeps
     the open sea its own */
  for(y=57;y<=65;y++){worldTiles[y][218]=T.SHALLOW;worldSolid[y][218]=true}
  for(y=57;y<=67;y++){worldTiles[y][201]=T.SHALLOW;worldSolid[y][201]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[217,62],[213,61],[204,61],[206,63],[210,62],[210,65],[202,62],[213,64],[214,61],[217,62],[212,61],[214,62],[206,61],[203,64],[209,64],[202,63],[217,60],[217,64],[215,65],[211,61],[203,62],[216,65],[211,63],[203,65],[202,61],[217,63],[217,64],[216,65],[209,64],[202,61]];
  for(y=58;y<66;y++)for(x=202;x<219;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,cupmere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=55;y<67;y++)for(x=201;x<219;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:211,y:61},{x:203,y:62},{x:210,y:64});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:214,y:63,barrel:true},{x:202,y:65,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:202,y:59,s:1.1,cupmere:true},{x:216,y:59,s:1,cupmere:true},
             {x:202,y:63,s:1.05,cupmere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:216,y:64,lean:.16},{x:202,y:61,lean:-.13});
  worldSolid[64][216]=true;worldSolid[61][202]=true;
  SIGNS.push({x:214,y:61,name:"Cupmere Board",lines:[
    "CUPMERE — THE SHORE OF THE CUP LEFT FILLED, THIRTY-FOURTH SHORE",
    "Inn and cupwright's bothy north, provisions southwest, and the Cupward Deep below the south stones. Mind the cups below: a pour here is shared four cups toward the door and nine cups toward the hearth, and the nearest cups keep their counsel. All twenty-six lit together opens the Deep.",
    "— I. Vale, innkeeper. Visitors the deep has answered twenty-five times get the good prices. Visitors it hasn't get directions home, and a filled cup for their coat while they listen."]});
  worldSolid[61][214]=true;
  SIGNS.push({x:212,y:65,name:"Cup Stone",lines:[
    "THE CUPWARD DEEP",
    "Twenty-six cups keep the reliquary. A pour here is shared four cups toward the door and nine cups toward the hearth, and the nearest cups keep their counsel — a cup is for whoever comes in weary. Light all twenty-six together; the lever by the door re-deals the pattern. Take only what the cup shore gives back. The Unpoured below keeps what nobody left filled within reach, and the grudge."]});
  worldSolid[65][212]=true;
  worldSolid[65][211]=true;
  function reachable(tx,ty){
    var seen={},q=[[210,57]];seen["210,57"]=1;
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
  [[214,61],[205,61],[206,63],[211,62],[211,65],[215,62],[213,64],[202,63]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(211,tg[0]);cx<=Math.max(211,tg[0]);cx++)
        if(worldTiles[62][cx]!==T.SEA&&worldTiles[62][cx]!==T.SHALLOW)worldSolid[62][cx]=false;
      for(var cy=Math.min(62,tg[1]);cy<=Math.max(62,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].cupmere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[65][211]=true;
  worldSolid[61][214]=true;
  worldSolid[65][212]=true;
  for(y=57;y<=65;y++){worldTiles[y][218]=T.SHALLOW;worldSolid[y][218]=true}
  for(y=57;y<=67;y++){worldTiles[y][201]=T.SHALLOW;worldSolid[y][201]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in glaze ink: in the east water beyond Chairmere, past the fourth chart's edge, the cup current opens for crews the deep has answered twenty-five times. Cupmere keeps the cup left filled there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint34(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Cupward Deep, below the cup stones --- */
var cupMap=makeCavern(44,32,
  [[18,25,8,6],[11,14,22,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[6,12,2,5],[6,16,7,2],[35,12,2,5],[30,16,7,2],[21,8,2,7]],
  [[11,18,22,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[14,15],[29,15],[14,21],[29,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.cupdeep=cupMap;
MAP_TORCHES.cupdeep=[[19,26],[24,26],[12,15],[31,15],[12,21],[31,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Cupmere folk ---------- */
addNPC({name:"Ines Vale",role:"Innkeeper · The Twenty-fifth Verse",x:213,y:61,
  look:{skin:"#d8a878",hair:"#6e3a1e",bun:true,tunic:"#f2d8a8",skirt:"#8a4a24",apron:"#fff6e0"},
  lines:["Ines Vale. I keep the inn, the dock ledger, and the twenty-fifth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Odette Lark counts cups, and leave the cup left filled hopeful.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unpoured rehearses down there, unpoured. I tell them it's the cups settling on their treads. Mostly I believe that."]});
addNPC({name:"Noor Vale",role:"Cupwright · The Cupwright's Bothy",x:204,y:61,lantern:true,
  look:{skin:"#b8895e",hair:"#3a2414",bun:true,headband:"#f2c98a",tunic:"#8a4a24",skirt:"#5e3a24",apron:"#f7ecd8"},
  lines:["Noor Vale. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step, Ezra keeps what Barnaby leaves on the mat, Otto keeps what Ezra leaves hanging by the door, Jonas keeps what Otto leaves drying by the fire, Emrys keeps what Jonas leaves pulled up by the fire — and I keep what Emrys leaves filled within reach. Somebody has to mind what comes in weary.",
    "The Twenty-sixth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the cups keep. Light them together, cup to cup, four toward the door and nine toward the hearth at a time. Earn it properly."]});
addNPC({name:"Fern Vale",role:"Provisioner & fisher · Cupmere",x:206,y:63,rod:true,
  look:{skin:"#e0aa7e",hair:"#3a2a1a",headband:"#f2c98a",tunic:"#2e7a8a",pants:"#4a4238",satchel:true},
  lines:["Fern Vale. Provisions, potions, sipplums from the porcelainlight terrace, and filled cup crates for the trade — Ysolt in Gulvane pays ◆796 a crate and pretends she isn't excited. I leave that in the ledger by the filled cup. She is excited.",
    "Teafin run glaze-bright off this dock — always slipping in a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Pip Vale",role:"Cup-runner · Cupmere",x:211,y:62,lantern:true,
  waypoints:[[211,62],[213,62],[211,63],[209,62]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#f4ead8",headband:"#fdf6ec",tunic:"#fdf6ec",pants:"#5e3a1e"},
  lines:["I'm Pip. I run cup errands for Ines when the cups are warm, which is always, because the fires here have a schedule and no keeper. Noor is my mother. She says the cups are a lock the cup shore picks.",
    "A pour here is shared four cups toward the door and nine cups toward the hearth, captain, and the nearest cups keep their counsel — that's the rule of the house. Light all twenty-six together and the reliquary opens. When it does, something below stands up. Don't tell Ines I said that."]});

/* ---------- Cupmere & Deep foes and treasure (appended) - */
var KIND34={
  cupclamp:{hp:845,xp:438,gold:[322,438],name:"Cupclamp"},
  cupwraith:{hp:820,xp:444,gold:[326,444],name:"Cup Wraith"},
  cupbrute:{hp:1680,xp:568,gold:[444,568],name:"Cupmere Brute"},
  unpoured:{hp:5400,xp:3820,gold:[4920,5420],name:"The Unpoured"}
};
function addKind34(kind,map,x,y,scale){
  var base=(kind==="cupwraith"||kind==="unpoured")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND34[kind].hp*(scale||1));
  return e;
}
addKind34("cupclamp","world",214,58,1.25);
addKind34("cupwraith","world",216,63,1.25);
addKind34("cupbrute","world",202,66,1.4);
addKind34("cupwraith","cupdeep",8,10,1.3);
addKind34("cupwraith","cupdeep",35,10,1.3);
addKind34("cupclamp","cupdeep",16,20,1.35);
addKind34("cupclamp","cupdeep",27,20,1.35);
addKind34("cupbrute","cupdeep",21,13,1.5);
var cupmereBoss=addKind34("unpoured","cupdeep",21,6,2.4);
addChest("world",208,59,{gold:1760},"Cupmere coffer");
addChest("world",214,64,{item:"elixir",amount:1},"Cup cache");
addChest("cupdeep",5,7,{gold:1700},"Cup offering coffer");
addChest("cupdeep",38,7,{gold:1700},"Cup offering coffer");
addChest("cupdeep",18,4,{gear:"twentysixthKeepingBlade"},"Cup reliquary");
addChest("cupdeep",21,3,{orb:"cup"},"The cup reliquary");
addPickup("sipplum","world",215,63,2);
addPickup("sipplum","world",203,63,2);
addPickup("potion","cupdeep",12,20,1);
addPickup("tonic","cupdeep",31,20,1);
addPickup("sipplum","cupdeep",21,18,1);
clearPoint34(203,59);clearPoint34(214,64);

/* ---------- landing, the return-current gate, doors -------- */
LANDINGS.push({id:"cupmere",label:"Land at Cupmere",verb:"LAND",
  x:210.5,y:57.5,dir:"down",shipX:210.5,shipY:54.5,heading:Math.PI,music:.8,
  toast:"Ashore at Cupmere",sub:"Porcelainlight terraces, glazefoam paths, and one cup left filled at every house."});
var _shipLocation34=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,210.5,54.5)<3)
    return"Moored at the Cupmere landing";
  return _shipLocation34();
};
/* the cup current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Chairmere road open around
   it — west water, east strait and south channel — so no
   earlier voyage is fenced */
var CUP_GATE={x:207,y:60,rx:6.8,ry:4.8,tier:34,name:"Cupmere",
  why:"The cup current sets her back like a coat off a filled cup. Past the fourth chart's edge the chart is blank until the deep has answered twenty-five times — the twenty-fifth verse leaves this shore with the cup left filled, and only for a crew that has heard it."};
var _updateSailing34=updateSailing;
updateSailing=function(dt){
  _updateSailing34(dt);
  if(cupmereUnlocked()||(window.__shoreUp&&!__shoreUp("cupmere"))||P.mode!=="sail")return;
  var dx=(ship.x-CUP_GATE.x)/CUP_GATE.rx;
  var dy=(ship.y-CUP_GATE.y)/CUP_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-CUP_GATE.y,ship.x-CUP_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(CUP_GATE.x+Math.cos(a)*CUP_GATE.rx,200.5,217.5);
      var by=clamp(CUP_GATE.y+Math.sin(a)*CUP_GATE.ry,53.5,69.5);
      var ex=(bx-CUP_GATE.x)/CUP_GATE.rx,ey=(by-CUP_GATE.y)/CUP_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt34=landAt;
landAt=function(sp){
  if(sp.id==="cupmere"&&!cupmereUnlocked()){
    showDialogue("Cupmere, the Shore of the Cup Left Filled",[
      "The cup current sets the Gullwing back like a coat off a filled cup. Somewhere in the east water beyond Chairmere, past the fourth chart's edge, there is a shore the chart politely omits — Maren's margin for it is blank, for now.",
      "“Twenty-fifth-verse water, captain,” Wren says. “Answer the Still Water in cup order, and whatever we leave with the cup left filled becomes a place. Not before.”"]);
    return;
  }
  _landAt34(sp);
  if(sp.id==="cupmere")setTimeout(function(){
    if(!flag("cupmereVisited")){
      setFlag("cupmereVisited");gainXp(124,P.x,P.y);
      toast("CUPMERE — THIRTY-FOURTH SHORE","An inn, a cupwright's bothy, provisions, and the Cupward Deep below.",6200);
      scene([
        {who:"Cupmere, the Shore of the Cup Left Filled",text:"Porcelain terraces holding the light in glaze and teakwood, cupglass pools holding dawn at noon, sipplums on the terrace wall, cups resting in rows that breathe — and below the south stones, a door the cup shore keeps knocking on, politely, since the twenty-fifth verse came back with a question about what to leave filled within reach."},
        {who:"Ser Briony Hart",text:"In the east water beyond Chairmere, past the fourth chart's edge, exactly where the keeping of the cup said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, door-unlatched shore, porch shore, step shore, mat shore, hook shore, dry shore, chair shore — and now the cup shore, captain, in sight of Chairmere's honey. The chart is learning to leave its cup filled."},
        {who:"Wren Halloway",text:"Thirty-four shores. And this one only exists because the deep asked us what we would leave filled within reach of the chair, and waited for the answer to become a place — past the edge of every chart we own. Together, as always. Eat before the dungeon — this shore's rule travels with the cup left filled."}],
        function(){updateObjective()});
    }
  },750);
};
function enterCupDeep(){
  if(!cupmereUnlocked()){
    showDialogue("The Cupward Deep",[
      "The door below the south stones is shut the way a lid settles — politely, and then completely. This is twenty-fifth-verse water, captain: answer the Still Water in cup order, and the cup shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="cupdeep";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredCup")){
      setFlag("enteredCup");gainXp(110,P.x,P.y);
      toast("THE CUPWARD DEEP","Twenty-six cups, glazed water, and an Unpoured keeping what nobody filled a cup for.",6000);
      setTimeout(function(){scene([
        {who:"The Cupward Deep",text:"A hall below the porcelainlight terrace, twenty-six cups standing in still air — porcelain cups in a row, each holding a note the shore remembers — and at the far end, a porcelain brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Twenty-six cups, captain, and a herald's warning for them: a pour here is shared four cups toward the door and nine cups toward the hearth, and the nearest cups keep their counsel. Light all twenty-six together and the reliquary opens. So does the Unpoured. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the cup shore. Because the chair ones were getting predictable. Together, as always — and mind the water. The water minds back, in glaze."}])},700);
    }else toast("The Cupward Deep","The cups have rearranged themselves. Politely, but with the cup left filled.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitCupDeep(){
  fadeSwap(function(){
    P.map="world";P.x=210.5;P.y=64.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Cupmere's porcelainlight terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the twenty-six cups: a cup-rule, not an
   order. Touching a cup toggles it and the cups
   four cups toward the door and nine cups toward the hearth — a tread here is
   felt four cups toward the door and nine cups toward the hearth, and the nearest
   cups keep their counsel, the way a cup left filled waits
   for whoever comes in weary. Light all twenty-six
   together and the reliquary opens. The starting pattern
   is dealt by touching cups 3, 8, 13, 18 and 23 from
   all-lit, so it is always solvable by touching those
   same five; the lever by the door re-deals it. No
   penalty, no way to be stuck. The cup mask rides
   q.talk split in base 512 across three counters (save
   codes clamp each counter to 999, and a 26-bit mask
   would not survive whole in fewer). */
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174,1318,1396,1568,1760,1975,2093,2349,2637,2960,3136,3520,3951,4186,4699,5274];
var CUP_ECHOES=[];
for(var ei=0;ei<26;ei++)CUP_ECHOES.push({x:9.6+ei*0.85});
function echoToggleMask(i){
  var m=0;
  [i,i-4,i+9].forEach(function(j){
    if(j>=0&&j<26)m|=(1<<j);
  });
  return m;
}
var ECHO_START=(function(){
  var m=(1<<26)-1;
  [2,7,12,17,22].forEach(function(i){m^=echoToggleMask(i)});
  return m;
})();
function echoMask(){
  var n=Math.round(num("#echoCupLo"))+Math.round(num("#echoCupMid"))*512+
    Math.round(num("#echoCupHi"))*262144;
  return (n>0&&n<(1<<26))?n:ECHO_START;
}
function setEchoMask(m){
  setNum("#echoCupLo",m%512);setNum("#echoCupMid",Math.floor(m/512)%512);
  setNum("#echoCupHi",Math.floor(m/262144));
}
function echoProgress(){
  var m=echoMask(),c=0;
  for(var i=0;i<26;i++)if(m&(1<<i))c++;
  return c;
}
function echoLine(){
  return echoProgress()+" / 26 cups lit"+
    " — a pour here is shared four cups toward the door and nine cups toward the hearth, and the nearest cups keep their counsel";
}
function touchEcho(i){
  if(flag("echoesCupDone")){
    showDialogue("The twenty-six cups",["All twenty-six stand lit together, porcelain-light braiding cup to cup four cups toward the door and nine cups toward the hearth at a time, and the cup shore hums through them companionably now. The twenty-sixth keeping, for once, is settled — left filled within reach, on purpose."]);
    return;
  }
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[Math.min(25,i+9)],1.1,"sine",.07,null,.08);
  noiseSfx(.35,.045,2200);
  var m=echoMask()^echoToggleMask(i);
  setEchoMask(m);restoreMp(4);
  [i,i-4,i+9].forEach(function(j){
    if(j<0||j>25)return;
    spawnBurst(CUP_ECHOES[j].x,20.5,(m&(1<<j))?"#f2c98a":"#8a7a72",22,2.1,.9,.09,-1.2);
  });
  if(m!==((1<<26)-1)){
    toast("Cup "+(i+1)+" shares its pour four cups toward the door and nine cups toward the hearth",
      echoLine()+". Light all twenty-six together, captain — work the fours and nines, and mind the nearest cups.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesCupDone");gainXp(410,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Cupward Deep",text:"Twenty-six cups, lit together, porcelain-light braiding four cups toward the door and nine cups toward the hearth at a time across the hall — no one of them lit alone. The still air braids through them in one whole twenty-sixth keeping, and the porcelain brightness at the far end of the hall stands up with it, unpoured-straight."},
    {who:"The Unpoured",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNPOURED. WHO COMES INTO THE INSIDE OF THE TWENTY-SIXTH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in twenty-six cups! Captain — together, like always! The cup reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNPOURED","Stand together, captain. Mind the keeping of the cup.",6400)});
}
/* the home door between the chair shore and the
   cup shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the porcelain */
function portalToCupmere(){
  if(!cupmereUnlocked()){
    showDialogue("Cupmere, the Shore of the Cup Left Filled",[
      "The porcelain in the cup stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a twenty-fifth verse.",
      "Answer the Still Water in cup order, captain, and sail the cup current in the east water beyond Chairmere, past the fourth chart's edge. Then the porcelain will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=210.5;P.y=57.5;P.dir="down";clickTarget=null;
    ship.x=210.5;ship.y=54.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("cupmereVisited"))setFlag("cupmereVisited");
    toast("Cupmere, the Shore of the Cup Left Filled","The porcelainlight terraces were listening for you, specifically. In the keeping of the cup, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToChairmere34(){
  if(!flag("chairmereVisited")&&!flag("stillVerse24Met")){
    showDialogue("Chairmere, the Shore of the Chair Left Pulled Up",[
      "The porcelain in the cup stones leans toward a shore the chart shows now: Chairmere, thirty-third shore, west across the fourth chart's edge.",
      "Sail there first, captain — answer the twenty-fourth verse, then the chair current in the east water beyond Drymere. After that, honey and porcelain will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=192.5;P.y=57.5;P.dir="down";clickTarget=null;
    ship.x=192.5;ship.y=54.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Chairmere, the Shore of the Chair Left Pulled Up","Honey and porcelain keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:210.5,y:65.5,r:2.4,label:"Enter the Cupward Deep",verb:"ENTER",fn:enterCupDeep},
  {map:"cupdeep",x:22.5,y:30.4,r:2.4,label:"Climb back to Cupmere",verb:"LEAVE",fn:exitCupDeep},
  {map:"cupdeep",x:22.5,y:24.5,r:2,label:"Read the cup tablet",verb:"READ",fn:function(){
    showDialogue("Cup Tablet",["'WE KEPT THE KEEPING OF THE CHAIR IN HONEY SO THE SHORE WOULD REMEMBER WHAT THE TWENTY-FIFTH VERSE ASKED. A KNOCK HERE IS ANSWERED SEVEN CHAIRS BACK AND NINE CHAIRS ON, AND THE NEAREST CHAIRS KEEP THEIR COUNSEL. LIGHT ALL TWENTY-FIVE TOGETHER. TAKE ONLY WHAT THE CHAIR SHORE GIVES BACK.'",
      "Underneath, in a cup-runner's careful hand: '— four cups toward the door and nine cups toward the hearth, captain. that is the whole lock, and the whole key. it hums at the edges, for whoever comes in weary. — P.V.'"])}},
  {map:"cupdeep",x:19.5,y:27.5,r:2.2,label:"Let the twenty-six cups be doused and re-dealt",verb:"RESET",fn:function(){
    if(flag("echoesCupDone")){
      showDialogue("The twenty-six cups",["All twenty-six stand lit together. The lever, wisely, declines to restart a settled twenty-sixth keeping."]);
      return;
    }
    setEchoMask(ECHO_START);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The cups re-deal themselves","The starting pattern again, captain: a pour here is shared four cups toward the door and nine cups toward the hearth, and the nearest cups keep their counsel. All twenty-six lit together opens the Deep.",4600);
    updateObjective();
  }},
  {map:"world",x:215.5,y:62.5,r:2.3,label:"Step through to Chairmere",verb:"STEP IN",fn:portalToChairmere34},
  {map:"world",x:199.5,y:62.5,r:2.3,label:"Step through to Cupmere, the Shore of the Cup Left Filled",verb:"STEP IN",fn:portalToCupmere},
  {map:"world",x:209.5,y:56.5,r:2.3,label:"Fish from the Cupmere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:210,y:54.5,zone:"cupmere",label:"Fish from the Cupmere dock"})}},
  {map:"world",x:213.5,y:64.5,r:2.3,label:"Cook at the Cupmere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Cupmere terrace fire")}},
  {map:"world",x:215.5,y:61.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Cupmere",
      L.cargo?L.cargo.lines().concat(["Filled Cup Crates — buy ◆398 from Fern Vale, sell ◆796 to Ysolt in Gulvane, ◆784 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Filled Cup Crates — buy ◆398 from Fern Vale, sell ◆796 to Ysolt in Gulvane, ◆784 to Corin at Vaelmere."]);}});
CUP_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"cupdeep",x:b.x,y:20.5,r:1.9,
    label:"Touch cup "+(i+1)+" of twenty-six",verb:"TOUCH",
    fn:function(){touchEcho(i)}});
});
clearPoint34(215.5,61.5);clearPoint34(213.5,64.5);clearPoint34(215.5,62.5);
clearPoint34(199.5,62.5);clearPoint34(209.5,56.5);
L.cupmereUnlocked=cupmereUnlocked;
L.cupGate=CUP_GATE;
L.cupEchoes=CUP_ECHOES;
L.cupEchoMask=echoMask;
L.cupEchoStart=ECHO_START;
L.cupEchoProgress=echoProgress;
L.cupEchoLine=echoLine;
L.touchCupEcho=touchEcho;
L.enterCupDeep=enterCupDeep;
L.portalToCupmere=portalToCupmere;
L.kind34=KIND34;
})();
