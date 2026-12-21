/* Leviathan game script 150 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XXXIII — Chairmere, the
   Shore of the Chair Left Pulled Up, the thirty-third shore, in the
   east water beyond Drymere, past
   the third chart's edge: whatever the
   twenty-fourth verse left pulled up by the fire for whoever comes in
   weary after, kept into oak terraces, cushionfoam
   paths and beeswaxglass pools that hold dawn at noon; the
   Chairward Deep and its twenty-five chairs, turned by
   chair-rule — a tread here is felt seven chairs back and nine chairs on, and the nearest chairs keep their counsel; crew
   shore leave, chapter twenty-four; crew personal quests,
   twenty-third chapters, resolving here; a twenty-second rematch
   season against the whole rival roster; and the
   twenty-fifth verse of the Still Water, answered in chair
   order — gale first, the weary step before the fire, and
   the rest left pulled up by the fire. Canon held: a chair left
   pulled up is not a conquest either, and Leviathan is still
   the name sailors give the deep, rumored, not proven —
   answered, never killed. All new state rides in P.q.talk /
   P.q.scenes / items / gear / orbs, so LEV2 save codes
   carry it and old codes load unchanged. Chest and pickup
   indices are appended, never moved.
   — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff33(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle33(){return L.ngCycle?L.ngCycle():0}
/* Chairmere is charted only once the deep has answered
   twenty-four times: whatever the crew said they would leave
   pulled up by the fire has had a tide to become a
   place — in east water beyond Drymere
   past the third chart's edge */
function chairmereUnlocked(){
  return flag("chairmereVisited")||flag("stillVerse24Met");
}

/* ---------- new goods: perchfin & restplum, a pulled-up
   supper, twenty-fifth-keeping gear, keepsakes, cargo, Chair Orb - */
function mealUse33(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The chair shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.perchfin={name:"Perchfin",icon:"fish",color:"#a8742c",
  desc:"A honey fish from Chairmere's dock, always slipping in a breath after you expect it, trailing cushionfoam, as if shaking rain off a coat. Bake it into a supper with restplum, or sell it to Rosa Ash."};
ITEMS.restplum={name:"Restplum",icon:"herb",color:"#f2c8a8",
  desc:"Chairmere honeylight terrace fruit, honey as a held note, ripening on the fire side of the wall where the twenty-fourth verse asked what to leave pulled up by the fire. A cooking ingredient — it is ready when the fire is, and proud of it."};
ITEMS.chairSupper={name:"Pulled-Up Supper",icon:"meal",color:"#e8d8a8",
  desc:"Restores 500 HP and 205 MP. ATK +36, DEF +34 for 5 minutes. Marta Hallis writes the recipe in honey ink, chair left pulled up first, and serves it for whoever comes in weary.",
  use:mealUse33(500,205,36,34,5,"Pulled-Up Supper")};
ITEMS.cargoChairmere={name:"Pulled-Up Chair Crates",color:"#fff3d8",icon:"shell",
  desc:"Cargo. Chairmere pulled-up chair crates for coats nobody has dried yet, hemmed in a careful hand with next year's weather in the stitching. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.twentyfifthKeepingBlade={slot:"weapon",name:"Twenty-fifth Keeping Blade",icon:"sword",color:"#e8d8a8",atk:138,sockets:3,
  desc:"The Chairward Deep's own blade, kept for whoever lights the twenty-five chairs together. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the unlatched door, keeping of the step, keeping of the mat, keeping of the hook, keeping of the drying — and everything still left pulled up by the fire around them. ATK +138 · 3 Orb sockets."};
GEAR.chairmereCoat={slot:"armor",name:"Chairmere Coat",icon:"armor",color:"#5e4a3a",def:82,sockets:2,
  desc:"Chairmere chair-cloth over riveted linencloth, sewn for weather that has not happened yet, and stronger for the waiting with the chair left pulled up. DEF +82 · 2 Orb sockets."};
GEAR.chairmereCharm={slot:"charm",name:"Chairmere Charm",icon:"charm",color:"#fff3d8",maxHp:56,maxMp:54,atk:2,def:2,
  desc:"A thumb-sized honey chair in honey and oakwood: 'here be listening — left pulled up by the fire, on purpose.' Max HP +56, Max MP +54, ATK +2, DEF +2."};
GEAR.twentyfourthAfternoon={slot:"charm",name:"The Twenty-fourth Afternoon",icon:"charm",color:"#d8e4f4",maxHp:34,maxMp:34,atk:3,def:3,
  desc:"Six berths, twenty-four chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +34, Max MP +34, ATK +3, DEF +3."};
GEAR.twentysecondSeasonPennant={slot:"charm",name:"The Twenty-second Season Pennant",icon:"charm",color:"#a8742c",maxHp:38,maxMp:34,atk:5,def:3,
  desc:"Won against every rival on the board a twenty-second time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +38, Max MP +34, ATK +5, DEF +3."};
GEAR.twentythirdChapter={slot:"charm",name:"The Twenty-third Chapter",icon:"charm",color:"#b8d0f0",maxHp:34,maxMp:34,atk:3,def:3,
  desc:"Six berths, twenty-three chapters of personal matters, every choice landed kindly. Together, as always. Max HP +34, Max MP +34, ATK +3, DEF +3."};
GEAR.wrenChair={slot:"charm",name:"Wren's Chair Welcome",icon:"charm",color:"#3aa8d8",maxHp:28,maxMp:26,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +28, Max MP +26, ATK +2, DEF +2."};
GEAR.marenChairAtlas={slot:"charm",name:"Maren's Chair Atlas",icon:"charm",color:"#a8742c",maxHp:26,maxMp:32,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, later, and one chair shore in the east water beyond Drymere, past the third chart's edge — charted from inside, with crew. Max HP +26, Max MP +32, ATK +2, DEF +2."};
GEAR.tovaChairSpring={slot:"charm",name:"Tova's Chair Spring",icon:"charm",color:"#b8f2ff",maxHp:32,maxMp:24,atk:2,def:3,
  desc:"Warmth left pulled up by the fire from a chair shore, for Frostmere and for the crew. Max HP +32, Max MP +24, ATK +2, DEF +3."};
GEAR.brionyChairStandard={slot:"charm",name:"Briony's Chair Standard",icon:"charm",color:"#f2c85a",maxHp:30,maxMp:26,atk:3,def:2,
  desc:"Announced on a chair shore, in twenty-five chairs and one whole chord: herself, at last, among her crew. Max HP +30, Max MP +26, ATK +3, DEF +2."};
GEAR.odessaChairBerth={slot:"charm",name:"Odessa's Chair Berth",icon:"charm",color:"#c83a4a",maxHp:28,maxMp:28,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a return kept for two ships — one weather, left pulled up by the fire. Max HP +28, Max MP +28, ATK +3, DEF +2."};
GEAR.twentyfifthVerse={slot:"charm",name:"The Twenty-fifth Verse",icon:"charm",color:"#a8742c",maxHp:118,maxMp:114,atk:20,def:20,
  desc:"Not a trophy. A verse — four notes answered in chair order, and the rest left pulled up by the fire, on purpose. It hums in four notes when the water goes still, and keeps the hearth draught keeping to itself. Max HP +118, Max MP +114, ATK +20, DEF +20."};
ORBS.chair={name:"Chair Orb",color:"#a8742c",spell:"The Twenty-fifth Keeping",mp:26,
  desc:"Slot it to cast The Twenty-fifth Keeping (26 MP): everything left pulled up by the fire shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["perchfin","restplum","chairSupper","cargoChairmere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.chair==null)P.orbsOwned.chair=0;
SHOPS.twentyfourthVerseInn={title:"THE TWENTY-FOURTH VERSE",
  greet:"Marta Hallis sets out six cups, counts them, and leaves the chair left pulled up in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the chairs can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:102,name:"Rest until morning",icon:"moon",color:"#a8742c",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:50,name:"Restplum broth",icon:"meal",color:"#e8d8a8",desc:"Restore 74 HP. Something in it is definitely perchfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"restplum",price:58},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.chairwrightsBothy={title:"THE DRYWRIGHT'S BOTHY",
  greet:"Emrys Hallis holds a coat up to the light and the light comes through it sideways, as through a door ajar. “Chair-cloth, captain. Left by the fire, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned, Marlow keeps what Joss leaves home, Caspar keeps what Marlow leaves window-lit, Amos keeps what Caspar leaves warm, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step, Ezra keeps what Barnaby leaves on the mat, Otto keeps what Ezra leaves hanging by the door, Jonas keeps what Otto leaves drying by the fire — and I keep what Jonas leaves pulled up by the fire.”",
  entries:[{kind:"gear",id:"chairmereCoat",price:5950},{kind:"gear",id:"chairmereCharm",price:3600},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.rosa={title:"CLARA ASH — PROVISIONS",
  greet:"Rosa Ash weighs restplums against a brass chart-weight, finds the restplums heavier, and leaves the ledger by the pulled-up chair. “Provisions, potions, pulled-up chair crates for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"restplum",price:54},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoChairmere",price:378},
           {kind:"sell",id:"perchfin",price:288},{kind:"sell",id:"dryfin",price:272},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoChairmere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoChairmere",price:756});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoChairmere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoChairmere",price:744});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="chairSupper"}))
  L.recipes.push({meal:"chairSupper",needs:{perchfin:1,restplum:1}});

/* ---------- geography: Chairmere, the Shore of What Was
   Left Drying, in the east water beyond Drymere, past the
   second chart's edge, where the twenty-fourth verse's
   question had a tide to become a place. Honeylight
   terraces, cushionfoam paths, beeswaxglass pools, oak-shingle
   roofs. The world grows east for it — MW 184 to 202, chart
   sailing and save clamps with it; every older coordinate
   is unmoved. The ellipse keeps its own shore in new water,
   clear of Drymere's ember west, with open sea east
   past the third chart's edge. --------------------------------------------------- */
var CHAIR={x:193,y:62,rx:8.5,ry:4.6};
(function carveChairmere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-CHAIR.x)/CHAIR.rx,ey=(y+.5-CHAIR.y)/CHAIR.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* clay honey terraces north, cushionfoam rows southeast and southwest */
  stamp(worldTiles,185,58,13,4,T.IGRASS);
  stamp(worldTiles,184,63,7,4,T.ISAND);
  stamp(worldTiles,195,63,3,2,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-199)/1.3,py=(y+.5-64.5)/.6;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-185)/1.5,qy=(y+.5-66.5)/.7;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[65][197]=T.ISAND; /* pool edge */
  stamp(worldTiles,191,55,4,3,T.DOCK);
  /* the chair channel: open water south of Chairmere, between
     its south stones and the honey water, so the
     shore is sailed to, never walked to */
  for(x=185;x<=199;x++){worldTiles[67][x]=T.SEA;worldSolid[67][x]=true}
  stampPath(worldTiles,192,57,193,62,1.1,T.DIRT);
  stampPath(worldTiles,193,62,196,61,1,T.DIRT);
  stampPath(worldTiles,193,62,187,61,1,T.DIRT);
  stampPath(worldTiles,193,62,188,63,1,T.DIRT);
  stampPath(worldTiles,193,62,193,65,1,T.DIRT);
  stampPath(worldTiles,193,62,198,62,1,T.DIRT);
  stampPath(worldTiles,193,62,197,64,1,T.DIRT);
  BUILDINGS.push(
    {x:193,y:58,w:6,h:3,wall:"#fdf6ec",roof:"#6e4a22",roofD:"#523614",
     sign:"THE TWENTY-FOURTH VERSE",signBg:"#523614",awning:"#fff3d8",chimney:true,door:"#523614"},
    {x:184,y:58,w:6,h:3,wall:"#fdf0dc",roof:"#8a6428",roofD:"#5e4218",
     sign:"THE DRYWRIGHT'S BOTHY",signBg:"#5e4218",awning:"#e8d8a8",door:"#5e4218",tower:true},
    {x:184,y:64,w:6,h:3,wall:"#fdf0dc",roof:"#7a5a3a",roofD:"#5e4226",
     sign:"ROSA'S PROVISIONS",signBg:"#5e3a1e",awning:"#a8742c",door:"#5e3a1e"});
  for(y=55;y<67;y++)for(x=184;x<201;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* open water lies west toward Drymere and south past the
     honey water, and the chair current keeps the shore until
     the twenty-fourth verse — earlier voyages sail around it
     freely, through the north water or south past the
     beeswaxglass pools */
  /* shallow straits east and west keep Chairmere its own
     shore: no walking in from Drymere before the
     twenty-fourth verse, and the west water stays open
     toward Drymere for sailing; the east strait keeps
     the open sea its own */
  for(y=57;y<=65;y++){worldTiles[y][200]=T.SHALLOW;worldSolid[y][200]=true}
  for(y=57;y<=67;y++){worldTiles[y][183]=T.SHALLOW;worldSolid[y][183]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[199,62],[195,61],[186,61],[188,63],[192,62],[192,65],[184,62],[195,64],[196,61],[199,62],[194,61],[196,62],[188,61],[185,64],[191,64],[184,63],[199,60],[199,64],[197,65],[193,61],[185,62],[198,65],[193,63],[185,65],[184,61],[199,63],[199,64],[198,65],[191,64],[184,61]];
  for(y=58;y<66;y++)for(x=184;x<201;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,chairmere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=55;y<67;y++)for(x=183;x<201;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:193,y:61},{x:185,y:62},{x:192,y:64});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:196,y:63,barrel:true},{x:184,y:65,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:184,y:59,s:1.1,chairmere:true},{x:198,y:59,s:1,chairmere:true},
             {x:184,y:63,s:1.05,chairmere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:198,y:64,lean:.16},{x:184,y:61,lean:-.13});
  worldSolid[64][198]=true;worldSolid[61][184]=true;
  SIGNS.push({x:196,y:61,name:"Chairmere Board",lines:[
    "CHAIRMERE — THE SHORE OF WHAT WAS LEFT DRYING, THIRTY-THIRD SHORE",
    "Inn and chairwright's bothy north, provisions southwest, and the Chairward Deep below the south stones. Mind the chairs below: a tread here is felt seven chairs back and nine chairs on, and the nearest chairs keep their counsel. All twenty-five lit together opens the Deep.",
    "— P. Hallis, innkeeper. Visitors the deep has answered twenty-four times get the good prices. Visitors it hasn't get directions home, and a pulled-up chair for their coat while they listen."]});
  worldSolid[61][196]=true;
  SIGNS.push({x:194,y:65,name:"Chair Stone",lines:[
    "THE CHAIRWARD DEEP",
    "Twenty-five chairs keep the reliquary. A tread here is felt seven chairs back and nine chairs on, and the nearest chairs keep their counsel — a chair is for whoever comes in weary. Light all twenty-five together; the lever by the door re-deals the pattern. Take only what the chair shore gives back. The Unrested below keeps what nobody left pulled up by the fire, and the grudge."]});
  worldSolid[65][194]=true;
  worldSolid[65][193]=true;
  function reachable(tx,ty){
    var seen={},q=[[192,57]];seen["192,57"]=1;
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
  [[196,61],[187,61],[188,63],[193,62],[193,65],[197,62],[195,64],[184,63]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(193,tg[0]);cx<=Math.max(193,tg[0]);cx++)
        if(worldTiles[62][cx]!==T.SEA&&worldTiles[62][cx]!==T.SHALLOW)worldSolid[62][cx]=false;
      for(var cy=Math.min(62,tg[1]);cy<=Math.max(62,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].chairmere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[65][193]=true;
  worldSolid[61][196]=true;
  worldSolid[65][194]=true;
  for(y=57;y<=65;y++){worldTiles[y][200]=T.SHALLOW;worldSolid[y][200]=true}
  for(y=57;y<=67;y++){worldTiles[y][183]=T.SHALLOW;worldSolid[y][183]=true}
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in honey ink: in the east water beyond Drymere, past the third chart's edge, the chair current opens for crews the deep has answered twenty-four times. Chairmere keeps the chair left pulled up there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint33(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Chairward Deep, below the chair stones --- */
var chairMap=makeCavern(44,32,
  [[18,25,8,6],[11,14,22,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[6,12,2,5],[6,16,7,2],[35,12,2,5],[30,16,7,2],[21,8,2,7]],
  [[11,18,22,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[14,15],[29,15],[14,21],[29,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.chairdeep=chairMap;
MAP_TORCHES.chairdeep=[[19,26],[24,26],[12,15],[31,15],[12,21],[31,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Chairmere folk ---------- */
addNPC({name:"Marta Hallis",role:"Innkeeper · The Twenty-fourth Verse",x:195,y:61,
  look:{skin:"#d8a878",hair:"#6e3a1e",bun:true,tunic:"#f2d8a8",skirt:"#8a4a24",apron:"#fff6e0"},
  lines:["Marta Hallis. I keep the inn, the dock ledger, and the twenty-fourth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Odette Lark counts cups, and leave the chair left pulled up hopeful.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unrested rehearses down there, unrested. I tell them it's the chairs settling on their treads. Mostly I believe that."]});
addNPC({name:"Emrys Hallis",role:"Chairwright · The Chairwright's Bothy",x:186,y:61,lantern:true,
  look:{skin:"#b8895e",hair:"#3a2414",bun:true,headband:"#ffd9a8",tunic:"#8a4a24",skirt:"#5e3a24",apron:"#f7ecd8"},
  lines:["Emrys Hallis. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later, Hester Loom keeps what Tamsin leaves welcome, Joss Marlin keeps what Hester leaves returned — Marlow keeps what Joss leaves with a light in the window — Caspar keeps what Marlow leaves lit — Amos keeps what Caspar leaves warm, with the kettle on, Felix keeps what Amos leaves set at the table, Elias keeps what Felix leaves with the door unlatched, Ambrose keeps what Elias leaves on the porch, Barnaby keeps what Ambrose leaves on the step, Ezra keeps what Barnaby leaves on the mat, Otto keeps what Ezra leaves hanging by the door, Jonas keeps what Otto leaves drying by the fire — and I keep what Jonas leaves pulled up by the fire. Somebody has to mind what comes in weary.",
    "The Twenty-fifth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the chairs keep. Light them together, chair to chair, six back and eight on at a time. Earn it properly."]});
addNPC({name:"Rosa Ash",role:"Provisioner & fisher · Chairmere",x:188,y:63,rod:true,
  look:{skin:"#e0aa7e",hair:"#6e4a22",headband:"#ffd9a8",tunic:"#8a6428",pants:"#4a4238",satchel:true},
  lines:["Rosa Ash. Provisions, potions, restplums from the honeylight terrace, and pulled-up chair crates for the trade — Ysolt in Gulvane pays ◆756 a crate and pretends she isn't excited. I leave that in the ledger by the pulled-up chair. She is excited.",
    "Perchfin run honey-bright off this dock — always slipping in a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Kit Hallis",role:"Chair-runner · Chairmere",x:193,y:62,lantern:true,
  waypoints:[[193,62],[195,62],[193,63],[191,62]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#e8d8a8",headband:"#fff3d8",tunic:"#fff3d8",pants:"#5e3a1e"},
  lines:["I'm Kit. I run chair errands for Marta when the chairs are warm, which is always, because the fires here have a schedule and no keeper. Emrys is my father. He says the chairs are a lock the chair shore picks.",
    "A knock here is answered seven chairs back and nine chairs on down, captain, and the nearest chairs keep their counsel — that's the rule of the house. Light all twenty-five together and the reliquary opens. When it does, something below stands up. Don't tell Marta I said that."]});

/* ---------- Chairmere & Deep foes and treasure (appended) - */
var KIND33={
  chairclamp:{hp:780,xp:410,gold:[302,410],name:"Chairclamp"},
  chairwraith:{hp:760,xp:416,gold:[306,416],name:"Chair Wraith"},
  chairbrute:{hp:1560,xp:536,gold:[418,536],name:"Chairmere Brute"},
  unrested:{hp:5000,xp:3570,gold:[4620,5090],name:"The Unrested"}
};
function addKind33(kind,map,x,y,scale){
  var base=(kind==="chairwraith"||kind==="unrested")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND33[kind].hp*(scale||1));
  return e;
}
addKind33("chairclamp","world",196,58,1.25);
addKind33("chairwraith","world",198,63,1.25);
addKind33("chairbrute","world",184,66,1.4);
addKind33("chairwraith","chairdeep",8,10,1.3);
addKind33("chairwraith","chairdeep",35,10,1.3);
addKind33("chairclamp","chairdeep",16,20,1.35);
addKind33("chairclamp","chairdeep",27,20,1.35);
addKind33("chairbrute","chairdeep",21,13,1.5);
var chairmereBoss=addKind33("unrested","chairdeep",21,6,2.4);
addChest("world",190,59,{gold:1680},"Chairmere coffer");
addChest("world",196,64,{item:"elixir",amount:1},"Chair cache");
addChest("chairdeep",5,7,{gold:1620},"Chair offering coffer");
addChest("chairdeep",38,7,{gold:1620},"Chair offering coffer");
addChest("chairdeep",18,4,{gear:"twentyfifthKeepingBlade"},"Chair reliquary");
addChest("chairdeep",21,3,{orb:"chair"},"The chair reliquary");
addPickup("restplum","world",197,63,2);
addPickup("restplum","world",185,63,2);
addPickup("potion","chairdeep",12,20,1);
addPickup("tonic","chairdeep",31,20,1);
addPickup("restplum","chairdeep",21,18,1);
clearPoint33(185,59);clearPoint33(196,64);

/* ---------- landing, the return-current gate, doors -------- */
LANDINGS.push({id:"chairmere",label:"Land at Chairmere",verb:"LAND",
  x:192.5,y:57.5,dir:"down",shipX:192.5,shipY:54.5,heading:Math.PI,music:.8,
  toast:"Ashore at Chairmere",sub:"Honeylight terraces, cushionfoam paths, and one chair left pulled up at every house."});
var _shipLocation33=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,192.5,54.5)<3)
    return"Moored at the Chairmere landing";
  return _shipLocation33();
};
/* the chair current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Drymere road open around
   it — west water, east strait and south channel — so no
   earlier voyage is fenced */
var CHAIR_GATE={x:189,y:60,rx:6.8,ry:4.8,tier:33,name:"Chairmere",
  why:"The chair current sets her back like a coat off a pulled-up chair. Past the second chart's edge the chart is blank until the deep has answered twenty-four times — the twenty-fourth verse leaves this shore with the chair left pulled up, and only for a crew that has heard it."};
var _updateSailing33=updateSailing;
updateSailing=function(dt){
  _updateSailing33(dt);
  if(chairmereUnlocked()||(window.__shoreUp&&!__shoreUp("chairmere"))||P.mode!=="sail")return;
  var dx=(ship.x-CHAIR_GATE.x)/CHAIR_GATE.rx;
  var dy=(ship.y-CHAIR_GATE.y)/CHAIR_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-CHAIR_GATE.y,ship.x-CHAIR_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(CHAIR_GATE.x+Math.cos(a)*CHAIR_GATE.rx,182.5,199.5);
      var by=clamp(CHAIR_GATE.y+Math.sin(a)*CHAIR_GATE.ry,53.5,69.5);
      var ex=(bx-CHAIR_GATE.x)/CHAIR_GATE.rx,ey=(by-CHAIR_GATE.y)/CHAIR_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt33=landAt;
landAt=function(sp){
  if(sp.id==="chairmere"&&!chairmereUnlocked()){
    showDialogue("Chairmere, the Shore of the Chair Left Pulled Up",[
      "The chair current sets the Gullwing back like a coat off a pulled-up chair. Somewhere in the east water beyond Drymere, past the third chart's edge, there is a shore the chart politely omits — Maren's margin for it is blank, for now.",
      "“Twenty-fourth-verse water, captain,” Wren says. “Answer the Still Water in chair order, and whatever we leave with the chair left pulled up becomes a place. Not before.”"]);
    return;
  }
  _landAt33(sp);
  if(sp.id==="chairmere")setTimeout(function(){
    if(!flag("chairmereVisited")){
      setFlag("chairmereVisited");gainXp(118,P.x,P.y);
      toast("CHAIRMERE — THIRTY-THIRD SHORE","An inn, a chairwright's bothy, provisions, and the Chairward Deep below.",6200);
      scene([
        {who:"Chairmere, the Shore of the Chair Left Pulled Up",text:"Oak terraces holding the light in honey and oakwood, beeswaxglass pools holding dawn at noon, restplums on the terrace wall, cushions resting in rows that breathe — and below the south stones, a door the chair shore keeps knocking on, politely, since the twenty-fourth verse came back with a question about what to leave pulled up."},
        {who:"Ser Briony Hart",text:"In the east water beyond Drymere, past the third chart's edge, exactly where the keeping of the drying said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, door-unlatched shore, porch shore, step shore, mat shore, hook shore, dry shore — and now the chair shore, captain, in sight of Drymere's ember. The chart is learning to leave its chair pulled up."},
        {who:"Wren Halloway",text:"Thirty-three shores. And this one only exists because the deep asked us what we would leave pulled up by the fire, and waited for the answer to become a place — past the edge of every chart we own. Together, as always. Eat before the dungeon — this shore's rule travels with the chair left pulled up."}],
        function(){updateObjective()});
    }
  },750);
};
function enterChairDeep(){
  if(!chairmereUnlocked()){
    showDialogue("The Chairward Deep",[
      "The door below the south stones is shut the way a chair shuts — politely, and then completely. This is twenty-fourth-verse water, captain: answer the Still Water in chair order, and the chair shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="chairdeep";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredChair")){
      setFlag("enteredChair");gainXp(104,P.x,P.y);
      toast("THE CHAIRWARD DEEP","Twenty-five chairs, honey water, and an Unrested keeping what nobody dried their coats for.",6000);
      setTimeout(function(){scene([
        {who:"The Chairward Deep",text:"A hall below the honeylight terrace, twenty-five chairs standing in still air — honey chairs in a row, each holding a note the shore remembers — and at the far end, an honey brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Twenty-five chairs, captain, and a herald's warning for them: a knock here is answered seven chairs back and nine chairs on down, and the nearest chairs keep their counsel. Light all twenty-five together and the reliquary opens. So does the Unrested. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the chair shore. Because the hook ones were getting predictable. Together, as always — and mind the water. The water minds back, in honey."}])},700);
    }else toast("The Chairward Deep","The chairs have rearranged themselves. Politely, but with the chair left pulled up.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitChairDeep(){
  fadeSwap(function(){
    P.map="world";P.x=192.5;P.y=64.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Chairmere's honeylight terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the twenty-five chairs: a chair-rule, not an
   order. Touching a chair toggles it and the stones
   seven chairs back and nine chairs on — a tread here is
   felt seven chairs back and nine chairs on, and the nearest
   chairs keep their counsel, the way a chair left pulled up waits
   for whoever comes in weary. Light all twenty-five
   together and the reliquary opens. The starting pattern
   is dealt by touching chairs 3, 8, 13, 18 and 23 from
   all-lit, so it is always solvable by touching those
   same five; the lever by the door re-deals it. No
   penalty, no way to be stuck. The dry mask rides
   q.talk split in base 512 across three counters (save
   codes clamp each counter to 999, and a 25-bit mask
   would not survive whole in fewer). */
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174,1318,1396,1568,1760,1975,2093,2349,2637,2960,3136,3520,3951,4186,4699];
var CHAIR_ECHOES=[];
for(var ei=0;ei<25;ei++)CHAIR_ECHOES.push({x:9.9+ei*0.87});
function echoToggleMask(i){
  var m=0;
  [i,i-7,i+9].forEach(function(j){
    if(j>=0&&j<25)m|=(1<<j);
  });
  return m;
}
var ECHO_START=(function(){
  var m=(1<<25)-1;
  [2,7,12,17,22].forEach(function(i){m^=echoToggleMask(i)});
  return m;
})();
function echoMask(){
  var n=Math.round(num("#echoChairLo"))+Math.round(num("#echoChairMid"))*512+
    Math.round(num("#echoChairHi"))*262144;
  return (n>0&&n<(1<<25))?n:ECHO_START;
}
function setEchoMask(m){
  setNum("#echoChairLo",m%512);setNum("#echoChairMid",Math.floor(m/512)%512);
  setNum("#echoChairHi",Math.floor(m/262144));
}
function echoProgress(){
  var m=echoMask(),c=0;
  for(var i=0;i<25;i++)if(m&(1<<i))c++;
  return c;
}
function echoLine(){
  return echoProgress()+" / 25 chairs lit"+
    " — a knock here is answered seven chairs back and nine chairs on down, and the nearest chairs keep their counsel";
}
function touchEcho(i){
  if(flag("echoesChairDone")){
    showDialogue("The twenty-five chairs",["All twenty-five stand lit together, honey-light braiding chair to chair seven chairs back and nine chairs on at a time, and the chair shore hums through them companionably now. The twenty-fifth keeping, for once, is settled — left pulled up by the fire, on purpose."]);
    return;
  }
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[Math.min(24,i+9)],1.1,"sine",.07,null,.08);
  noiseSfx(.35,.045,2200);
  var m=echoMask()^echoToggleMask(i);
  setEchoMask(m);restoreMp(4);
  [i,i-7,i+9].forEach(function(j){
    if(j<0||j>24)return;
    spawnBurst(CHAIR_ECHOES[j].x,20.5,(m&(1<<j))?"#ffd9a8":"#8a7a72",22,2.1,.9,.09,-1.2);
  });
  if(m!==((1<<25)-1)){
    toast("Chair "+(i+1)+" is answered seven chairs back and nine chairs on down",
      echoLine()+". Light all twenty-five together, captain — work the sevens and nines, and mind the nearest chairs.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesChairDone");gainXp(390,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Chairward Deep",text:"Twenty-five chairs, lit together, honey-light braiding seven chairs back and nine chairs on at a time across the hall — no one of them lit alone. The still air braids through them in one whole twenty-fifth keeping, and the honey brightness at the far end of the hall stands up with it, unrested-straight."},
    {who:"The Unrested",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNRESTED. WHO COMES INTO THE INSIDE OF THE TWENTY-FIFTH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in twenty-five chairs! Captain — together, like always! The chair reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNRESTED","Stand together, captain. Mind the keeping of the chair.",6400)});
}
/* the home door between the dry shore and the
   chair shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the honey */
function portalToChairmere(){
  if(!chairmereUnlocked()){
    showDialogue("Chairmere, the Shore of the Chair Left Pulled Up",[
      "The honey in the chair stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a twenty-fourth verse.",
      "Answer the Still Water in chair order, captain, and sail the chair current in the east water beyond Drymere, past the third chart's edge. Then the honey will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=192.5;P.y=57.5;P.dir="down";clickTarget=null;
    ship.x=192.5;ship.y=54.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("chairmereVisited"))setFlag("chairmereVisited");
    toast("Chairmere, the Shore of the Chair Left Pulled Up","The honeylight terraces were listening for you, specifically. In the keeping of the chair, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToDrymere33(){
  if(!flag("drymereVisited")&&!flag("stillVerse23Met")){
    showDialogue("Drymere, the Shore of What Was Left Hanging",[
      "The honey in the chair stones leans toward a shore the chart shows now: Drymere, thirty-second shore, west across the third chart's edge.",
      "Sail there first, captain — answer the twenty-third verse, then the dry current in the east water beyond Hookmere. After that, honey and ember will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=174.5;P.y=57.5;P.dir="down";clickTarget=null;
    ship.x=174.5;ship.y=54.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Drymere, the Shore of What Was Left Hanging","Ember and honey keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:192.5,y:65.5,r:2.4,label:"Enter the Chairward Deep",verb:"ENTER",fn:enterChairDeep},
  {map:"chairdeep",x:22.5,y:30.4,r:2.4,label:"Climb back to Chairmere",verb:"LEAVE",fn:exitChairDeep},
  {map:"chairdeep",x:22.5,y:24.5,r:2,label:"Read the chair tablet",verb:"READ",fn:function(){
    showDialogue("Chair Tablet",["'WE KEPT THE KEEPING OF THE DRYING IN EMBER SO THE SHORE WOULD REMEMBER WHAT THE TWENTY-FOURTH VERSE ASKED. A KNOCK HERE IS ANSWERED SIX RACKS BACK AND EIGHT RACKS ON, AND THE NEAREST RACKS KEEP THEIR COUNSEL. LIGHT ALL TWENTY-FOUR TOGETHER. TAKE ONLY WHAT THE DRY SHORE GIVES BACK.'",
      "Underneath, in a chair-runner's careful hand: '— seven chairs back and nine chairs on, captain. that is the whole lock, and the whole key. it hums at the edges, for whoever comes in weary. — K.H.'"])}},
  {map:"chairdeep",x:19.5,y:27.5,r:2.2,label:"Let the twenty-five chairs be doused and re-dealt",verb:"RESET",fn:function(){
    if(flag("echoesChairDone")){
      showDialogue("The twenty-five chairs",["All twenty-five stand lit together. The lever, wisely, declines to restart a settled twenty-fifth keeping."]);
      return;
    }
    setEchoMask(ECHO_START);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The chairs re-deal themselves","The starting pattern again, captain: a knock here is answered seven chairs back and nine chairs on down, and the nearest chairs keep their counsel. All twenty-five lit together opens the Deep.",4600);
    updateObjective();
  }},
  {map:"world",x:197.5,y:62.5,r:2.3,label:"Step through to Drymere",verb:"STEP IN",fn:portalToDrymere33},
  {map:"world",x:181.5,y:62.5,r:2.3,label:"Step through to Chairmere, the Shore of the Chair Left Pulled Up",verb:"STEP IN",fn:portalToChairmere},
  {map:"world",x:191.5,y:56.5,r:2.3,label:"Fish from the Chairmere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:192,y:54.5,zone:"chairmere",label:"Fish from the Chairmere dock"})}},
  {map:"world",x:195.5,y:64.5,r:2.3,label:"Cook at the Chairmere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Chairmere terrace fire")}},
  {map:"world",x:197.5,y:61.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Chairmere",
      L.cargo?L.cargo.lines().concat(["Pulled-Up Chair Crates — buy ◆378 from Rosa Ash, sell ◆756 to Ysolt in Gulvane, ◆744 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Pulled-Up Chair Crates — buy ◆378 from Rosa Ash, sell ◆756 to Ysolt in Gulvane, ◆744 to Corin at Vaelmere."]);}});
CHAIR_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"chairdeep",x:b.x,y:20.5,r:1.9,
    label:"Touch chair "+(i+1)+" of twenty-five",verb:"TOUCH",
    fn:function(){touchEcho(i)}});
});
clearPoint33(197.5,61.5);clearPoint33(195.5,64.5);clearPoint33(197.5,62.5);
clearPoint33(181.5,62.5);clearPoint33(191.5,56.5);
L.chairmereUnlocked=chairmereUnlocked;
L.chairGate=CHAIR_GATE;
L.chairEchoes=CHAIR_ECHOES;
L.chairEchoMask=echoMask;
L.chairEchoStart=ECHO_START;
L.chairEchoProgress=echoProgress;
L.chairEchoLine=echoLine;
L.touchChairEcho=touchEcho;
L.enterChairDeep=enterChairDeep;
L.portalToChairmere=portalToChairmere;
L.kind33=KIND33;
})();
