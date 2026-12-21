/* Leviathan game script 050 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XIII — Remainder, the
   Uncorrected Shore, the thirteenth shore, east of Errata in the
   wild margin: whatever the fourth verse left uncorrected, grown
   back bright and unpruned; the Unrevised Deep and its five wild
   hedges; crew shore leave, chapter four; a second rematch season
   against the whole rival roster; and the fifth verse of the Still
   Water. Canon held: what is left uncorrected is not a conquest
   either, and Leviathan is still the name sailors give the deep,
   rumored, not proven — answered, never killed. All new state
   rides in P.q.talk / P.q.scenes / items / gear / orbs, so LEV2
   save codes carry it and old codes load unchanged. Chest and
   pickup indices are appended, never moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff13(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed13(name){return npcs.filter(function(n){return n.name===name})[0]}
function hasOrb13(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
var L=window.LEVIATHAN;
function ngCycle13(){return L.ngCycle?L.ngCycle():0}
/* Remainder is charted only once the deep has answered four
   times: whatever the crew left uncorrected in the fourth verse
   has had a tide to grow back into a place */
function remainderUnlocked(){
  return flag("remainderVisited")||flag("stillVerse4Met");
}

/* ---------- new goods: wildfin & wildberry, a first-draft pie,
   uncorrected gear, keepsakes, cargo, and the Remainder Orb --- */
function mealUse13(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The wild margin approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.wildfin={name:"Wildfin",icon:"fish",color:"#4fae62",
  desc:"A leaf-green fish from Remainder's dock, striped like unpruned hedges. Bake it in a pie with wildberry, or sell it to Rowan Pike."};
ITEMS.wildberry={name:"Wildberry",icon:"herb",color:"#9a4a7a",
  desc:"Remainder terrace fruit, plum-dark and honeyed, grown where the correction never reached. A cooking ingredient — it stains, beautifully, and declines to apologize."};
ITEMS.firstDraftPie={name:"First Draft Pie",icon:"meal",color:"#4fae62",
  desc:"Restores 140 HP and 54 MP. ATK +12, DEF +10 for 5 minutes. Briar Quinn writes the recipe once, in pencil, and serves it exactly as written.",
  use:mealUse13(140,54,12,10,5,"First Draft Pie")};
ITEMS.cargoRemainder={name:"Wild Charts",color:"#b8e2a8",icon:"shell",
  desc:"Cargo. Remainder charts of shores that exist, drawn once and never corrected, hedges and all. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.uncorrectedBlade={slot:"weapon",name:"Uncorrected Blade",icon:"sword",color:"#4fae62",atk:48,sockets:3,
  desc:"The Unrevised Deep's own blade, kept for whoever wakes the five wild hedges. It holds tide, gale, below G, prism, above, dusk, margin, correction — and everything left growing around them. ATK +48 · 3 Orb sockets."};
GEAR.wildmarginCoat={slot:"armor",name:"Wildmargin Coat",icon:"armor",color:"#2e7d4f",def:27,sockets:2,
  desc:"Remainder hedge-cloth over riveted linen, unpruned and stronger for never being revised. DEF +27 · 2 Orb sockets."};
GEAR.remainderCharm={slot:"charm",name:"Remainder Charm",icon:"charm",color:"#b8e2a8",maxHp:24,maxMp:22,atk:2,def:2,
  desc:"A thumb-sized remainder in leaf glass and gold: 'here be listening — uncorrected, on purpose.' Max HP +24, Max MP +22, ATK +2, DEF +2."};
GEAR.fourthAfternoon={slot:"charm",name:"The Fourth Afternoon",icon:"charm",color:"#f7e08a",maxHp:20,maxMp:20,atk:3,def:3,
  desc:"Six berths, four chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +20, Max MP +20, ATK +3, DEF +3."};
GEAR.secondSeasonPennant={slot:"charm",name:"The Second Season Pennant",icon:"charm",color:"#4fae62",maxHp:24,maxMp:20,atk:5,def:3,
  desc:"Won against every rival on the board a second time — Pell to Odessa herself, on faster water. The gulls have opinions, and for once they are all admiring. Max HP +24, Max MP +20, ATK +5, DEF +3."};
GEAR.fifthVerse={slot:"charm",name:"The Fifth Verse",icon:"charm",color:"#4fae62",maxHp:40,maxMp:36,atk:5,def:5,
  desc:"Not a trophy. A verse — four notes answered, and the fifth left uncorrected, on purpose, in remainder order. It hums in four notes when the water goes still, and keeps the fifth to itself. Max HP +40, Max MP +36, ATK +5, DEF +5."};
ORBS.remainder={name:"Remainder Orb",color:"#4fae62",spell:"Overgrowth",mp:15,
  desc:"From the Unrevised Deep, in the wild margin beyond Errata. Slot it to cast Overgrowth (15 MP): everything left uncorrected grows back at once — every foe close by is overgrown, slowed, and the crew mends in the green."};
["wildfin","wildberry","firstDraftPie","cargoRemainder"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.remainder==null)P.orbsOwned.remainder=0;
SHOPS.firstDraft={title:"THE FIRST DRAFT",
  greet:"Briar Quinn sets out six cups, counts them, and leaves the count exactly as written in case Odessa is ashore. “Beds, broth, and a shore nobody ever corrected. Sit, captain — the hedges can wait their turn.”",
  entries:[{kind:"service",id:"rest",price:46,name:"Rest until morning",icon:"moon",color:"#4fae62",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:26,name:"Wild broth",icon:"meal",color:"#b8e2a8",desc:"Restore 48 HP. Something in it is definitely wildfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"wildberry",price:30},
           {kind:"item",id:"elixir",price:105}]};
SHOPS.unpruned={title:"THE UNPRUNED",
  greet:"Agatha Moss holds a coat up to the light and the light grows through it, uncorrected. “Hedge-cloth, captain. Never revised, never pruned. Prudence corrects the chart, Willa minds the margins, and I keep what both of them crossed out.”",
  entries:[{kind:"gear",id:"wildmarginCoat",price:1650},{kind:"gear",id:"remainderCharm",price:1080},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:40},{kind:"sell",id:"gear",price:46}]};
SHOPS.rowan={title:"ROWAN PIKE — PROVISIONS",
  greet:"Rowan Pike weighs wildberries against a brass chart-weight, finds the berries heavier, and leaves the ledger exactly as it stands. “Provisions, potions, wild charts for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"wildberry",price:28},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoRemainder",price:125},
           {kind:"sell",id:"wildfin",price:86},{kind:"sell",id:"erratafin",price:80},
           {kind:"sell",id:"shell",price:38}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoRemainder"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoRemainder",price:245});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoRemainder"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoRemainder",price:235});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="firstDraftPie"}))
  L.recipes.push({meal:"firstDraftPie",needs:{wildfin:1,wildberry:1}});

/* ---------- geography: Remainder, the Uncorrected Shore, east
   of Errata in the wild margin, where the fourth verse's answer
   had a tide to grow back. Leaf-green terraces, wild hedges,
   mirror pools, hedge pines. ---------------------------------- */
var REMAINDER={x:138,y:15.5,rx:8,ry:4.4};
(function carveRemainder(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-REMAINDER.x)/REMAINDER.rx,ey=(y+.5-REMAINDER.y)/REMAINDER.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* wild terraces north and southeast, mirror pools between */
  stamp(worldTiles,131,11,15,4,T.IGRASS);
  stamp(worldTiles,139,16,7,5,T.ISAND);
  stamp(worldTiles,130,16,6,4,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-145)/1.5,py=(y+.5-14.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-132)/1.3,qy=(y+.5-13.9)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[14][132]=T.ISAND; /* pool edge */
  stamp(worldTiles,129,16,4,3,T.DOCK);
  stampPath(worldTiles,132,17,138,16,1.1,T.DIRT);
  stampPath(worldTiles,138,16,135,14,1,T.DIRT);
  stampPath(worldTiles,138,16,143,14,1,T.DIRT);
  stampPath(worldTiles,138,16,141,19,1,T.DIRT);
  stampPath(worldTiles,138,16,138,19,1,T.DIRT);
  stampPath(worldTiles,138,16,145,15,1,T.DIRT);
  stampPath(worldTiles,132,17,133,19,1,T.DIRT);
  BUILDINGS.push(
    {x:132,y:11,w:6,h:3,wall:"#fff6e8",roof:"#4fae62",roofD:"#2e7d4f",
     sign:"THE FIRST DRAFT",signBg:"#234e33",awning:"#b8e2a8",chimney:true,door:"#234e33"},
    {x:140,y:11,w:6,h:3,wall:"#f2f7e8",roof:"#9a4a7a",roofD:"#7a3862",
     sign:"THE UNPRUNED",signBg:"#4e2438",awning:"#b8e2a8",door:"#4e2438",tower:true},
    {x:140,y:17,w:6,h:3,wall:"#f7ecd8",roof:"#e8a13a",roofD:"#c47f24",
     sign:"ROWAN'S PROVISIONS",signBg:"#6e4a1e",awning:"#4fae62",door:"#6e4a1e"});
  for(y=8;y<22;y++)for(x=124;x<148;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* a shallow wild-channel keeps Remainder its own shore:
     no walking to Marginalia before the fourth verse */
  for(x=128;x<148;x++){
    worldTiles[21][x]=T.SHALLOW;worldSolid[21][x]=true;
  }
  for(var ti=TREES.length-1;ti>=0;ti--)
    if(TREES[ti].y===21&&TREES[ti].x>=128)TREES.splice(ti,1);
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[132,17],[135,14],[143,14],[138,15],[138,16],[141,20],
    [145,15],[133,19],[131,17],[136,18],[132,15],[146,14],[138,19],
    [130,17],[135,18],[143,18],[134,20]];
  for(y=11;y<21;y++)for(x=130;x<147;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,remainder:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=8;y<22;y++)for(x=124;x<148;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  LAMPS.push({x:136,y:15},{x:142,y:15},{x:138,y:18});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:131,y:16,barrel:true},{x:146,y:18,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:146,y:11,s:1.1,remainder:true},{x:130,y:13,s:1,remainder:true},
             {x:147,y:19,s:1.05,remainder:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:130,y:17,lean:.16},{x:146,y:16,lean:-.13});
  worldSolid[17][130]=true;worldSolid[16][146]=true;
  SIGNS.push({x:132,y:15,name:"Remainder Board",lines:[
    "REMAINDER — THE UNCORRECTED SHORE, THIRTEENTH SHORE",
    "Inn and unpruned north, provisions southeast, and the Unrevised Deep below the south stones. Mind the hedges: touching one wakes it and both its neighbors. All five blooming opens the Deep.",
    "— B. Quinn, innkeeper. Visitors the deep has answered four times get the good prices. Visitors it hasn't get directions home, uncorrected."]});
  worldSolid[15][132]=true;
  SIGNS.push({x:134,y:19,name:"Wild Stone",lines:[
    "THE UNREVISED DEEP",
    "Five wild hedges keep the reliquary. Touching a hedge wakes it and both its neighbors, blooming or sleeping. Wake all five at once — Bramble swears the sleeping ends and the sleeping middle know the way — and take only what the wild margin gives back. The Unrevised below keeps the first draft, and the grudge."]});
  worldSolid[19][134]=true;
  worldSolid[19][138]=true;
  function reachable(tx,ty){
    var seen={},q=[[132,17]];seen["132,17"]=1;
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
  [[135,14],[143,14],[138,15],[141,20],[145,15],[133,19],[138,16]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(132,tg[0]);cx<=Math.max(132,tg[0]);cx++)
        if(worldTiles[17][cx]!==T.SEA&&worldTiles[17][cx]!==T.SHALLOW)worldSolid[17][cx]=false;
      for(var cy=Math.min(17,tg[1]);cy<=Math.max(17,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].remainder&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[19][138]=true;
  worldSolid[15][132]=true;
  worldSolid[19][134]=true;
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in leaf-green ink: east of Errata in the wild margin, the uncorrected current opens for crews the deep has answered four times. Remainder grows there, unpruned. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint13(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Unrevised Deep, below the wild stones ------- */
var unrevisedMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[14,15],[29,15],[14,21],[29,21],[5,8],[11,8],[32,8],[38,8],[19,7],[24,7]]);
MAPS.unrevised=unrevisedMap;
MAP_TORCHES.unrevised=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Remainder folk ---------- */
addNPC({name:"Briar Quinn",role:"Innkeeper · The First Draft",x:135,y:14,
  look:{skin:"#e8c49a",hair:"#2e4a2e",bun:true,tunic:"#4fae62",skirt:"#2e7d4f",apron:"#fff6e8"},
  lines:["Briar Quinn. I keep the inn, the dock ledger, and the first draft, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Selene counts sunsets, and leave the count exactly as written.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unrevised rehearses down there, growing. I tell them it's the hedges settling. Mostly I believe that."]});
addNPC({name:"Agatha Moss",role:"Wildwright · The Unpruned",x:143,y:14,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a24",bun:true,headband:"#b8e2a8",tunic:"#9a4a7a",skirt:"#7a3862",apron:"#f2f7e8"},
  lines:["Agatha Moss. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision — and I keep everything all three of them crossed out. Somebody has to mind what grows back.",
    "The Uncorrected Blade is below, in the Deep, and no — I won't sell you a copy. Some things the hedges keep. Touch one, wake its neighbors. Earn it properly."]});
addNPC({name:"Rowan Pike",role:"Provisioner & fisher · Remainder",x:141,y:20,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#4fae62",tunic:"#e8a13a",pants:"#4a4238",satchel:true},
  lines:["Rowan Pike. Provisions, potions, wildberries from the terrace, and wild charts for the trade — Ysolt in Gulvane pays ◆245 a crate and pretends she isn't excited. I leave that in the ledger exactly as written. She is excited.",
    "Wildfin run leaf-green off this dock — striped like hedges, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Bramble Quinn",role:"Wild-runner · Remainder",x:138,y:17,lantern:true,
  waypoints:[[138,17],[136,17],[138,18],[140,17]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#4fae62",headband:"#f7e08a",tunic:"#f2d98a",pants:"#234e33"},
  lines:["I'm Bramble. I run wild errands for Briar when the light is right, which is always, because the light here has a schedule and no editor. Agatha is my aunt. She says the hedges are a lock the wild margin picks.",
    "Sleeping, blooming, sleeping, blooming, sleeping — that's how they stand, every listening. Touch the sleeping ends and the sleeping middle, any order, and all five bloom at once. When they do, something below stands up. Don't tell Briar I said that."]});

/* ---------- Remainder & Deep foes and treasure (appended) --- */
var KIND13={
  wildclamp:{hp:195,xp:112,gold:[72,112],name:"Wildclamp"},
  wildwraith:{hp:175,xp:116,gold:[76,116],name:"Wild Wraith"},
  wildbrute:{hp:390,xp:156,gold:[106,156],name:"Remainder Brute"},
  unrevised:{hp:1180,xp:920,gold:[1100,1350],name:"The Unrevised"}
};
function addKind13(kind,map,x,y,scale){
  var base=(kind==="wildwraith"||kind==="unrevised")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND13[kind].hp*(scale||1));
  return e;
}
addKind13("wildclamp","world",130,14,1.25);
addKind13("wildwraith","world",146,12,1.25);
addKind13("wildbrute","world",144,19,1.4);
addKind13("wildwraith","unrevised",8,10,1.3);
addKind13("wildwraith","unrevised",35,10,1.3);
addKind13("wildclamp","unrevised",16,20,1.35);
addKind13("wildclamp","unrevised",27,20,1.35);
addKind13("wildbrute","unrevised",21,13,1.5);
var remainderBoss=addKind13("unrevised","unrevised",21,6,2.4);
addChest("world",146,13,{gold:560},"Remainder coffer");
addChest("world",131,13,{item:"elixir",amount:1},"Terrace cache");
addChest("unrevised",5,7,{gold:660},"Wild offering coffer");
addChest("unrevised",38,7,{gold:660},"Wild offering coffer");
addChest("unrevised",18,4,{gear:"uncorrectedBlade"},"Wild reliquary");
addChest("unrevised",21,3,{orb:"remainder"},"The remainder reliquary");
addPickup("wildberry","world",133,18,2);
addPickup("wildberry","world",144,14,2);
addPickup("potion","unrevised",12,20,1);
addPickup("tonic","unrevised",31,20,1);
addPickup("wildberry","unrevised",21,18,1);

/* ---------- landing, the uncorrected-current gate, doors ---- */
LANDINGS.push({id:"remainder",label:"Land at Remainder",verb:"LAND",
  x:132.5,y:17.5,dir:"right",shipX:126.5,shipY:18.5,heading:Math.PI,music:.76,
  toast:"Ashore at Remainder",sub:"Wild terraces, unpruned hedges, and light with no editor."});
var _shipLocation13=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,126.5,18.5)<3)
    return"Moored at the Remainder landing";
  return _shipLocation13();
};
var REMAINDER_GATE={x:138,y:15.5,r:11,tier:13,name:"Remainder",
  why:"The uncorrected current sets her back like a line nobody revised. East of Errata the chart is blank until the deep has answered four times — the fourth verse leaves this shore uncorrected, and only for a crew that has heard it."};
SEA_GATES.push(REMAINDER_GATE);
var _updateSailing13=updateSailing;
updateSailing=function(dt){
  var gi=SEA_GATES.indexOf(REMAINDER_GATE);
  if(remainderUnlocked()&&gi>=0)SEA_GATES.splice(gi,1);
  if(!remainderUnlocked()&&gi<0)SEA_GATES.push(REMAINDER_GATE);
  _updateSailing13(dt);
  if(!remainderUnlocked()){
    var dx=ship.x-REMAINDER_GATE.x,dy=ship.y-REMAINDER_GATE.y;
    var d=Math.sqrt(dx*dx+dy*dy);
    if(d<REMAINDER_GATE.r){
      var base=Math.atan2(dy,dx),placed=false;
      for(var oi=0;oi<=36&&!placed;oi++){
        var offs=oi===0?[0]:[oi*.18,-oi*.18];
        for(var oj=0;oj<offs.length;oj++){
          var a=base+offs[oj];
          var bx=clamp(REMAINDER_GATE.x+Math.cos(a)*REMAINDER_GATE.r,3.5,144.5);
          var by=clamp(REMAINDER_GATE.y+Math.sin(a)*REMAINDER_GATE.r,14.5,120.5);
          /* the gate circle runs off the chart's north and east
             edges: only a placement truly outside it counts */
          if(dist(bx,by,REMAINDER_GATE.x,REMAINDER_GATE.y)>=REMAINDER_GATE.r-.05&&
             !shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
        }
      }
      if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
    }
  }
};
var _landAt13=landAt;
landAt=function(sp){
  if(sp.id==="remainder"&&!remainderUnlocked()){
    showDialogue("Remainder, the Uncorrected Shore",[
      "The uncorrected current sets the Gullwing back like a line nobody revised. Somewhere east of Errata there is a shore the chart politely omits — Maren's wild margin for it is blank, for now.",
      "“Fourth-verse water, captain,” Wren says. “Answer the Still Water in errata order, and whatever we leave uncorrected becomes a place. Not before.”"]);
    return;
  }
  _landAt13(sp);
  if(sp.id==="remainder")setTimeout(function(){
    if(!flag("remainderVisited")){
      setFlag("remainderVisited");gainXp(48,P.x,P.y);
      toast("REMAINDER — THIRTEENTH SHORE","An inn, an unpruned, provisions, and the Unrevised Deep below.",6200);
      scene([
        {who:"Remainder, the Uncorrected Shore",text:"Leaf-green terraces holding the light in gold and plum, mirror pools holding the sky the right way up for once, wildberries on the terrace wall — and below the south stones, a door the wild margin keeps knocking on, politely, since the correction came back with something left over."},
        {who:"Ser Briony Hart",text:"East of Errata, in the wild margin, exactly where the remainder said. Dawn shore, dusk shore, margin shore, corrected shore — and now the uncorrected shore, captain. The chart is learning to grow."},
        {who:"Wren Halloway",text:"Thirteen shores. Thirteen. And this one only exists because the deep asked us what we would leave uncorrected, and waited for the answer to grow back. Together, as always. Eat before the dungeon — this shore's rule travels unpruned."}],
        function(){updateObjective()});
    }
  },750);
};
function enterUnrevised(){
  if(!remainderUnlocked()){
    showDialogue("The Unrevised Deep",[
      "The door below the south stones is shut the way a hedge shuts — gradually, and then completely. This is fourth-verse water, captain: answer the Still Water in errata order, and the wild margin will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="unrevised";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(880,.9,"sine",.1,1760);
    if(!flag("enteredUnrevised")){
      setFlag("enteredUnrevised");gainXp(44,P.x,P.y);
      toast("THE UNREVISED DEEP","Five wild hedges, leaf-bright water, and an Unrevised keeping the first draft.",6000);
      setTimeout(function(){scene([
        {who:"The Unrevised Deep",text:"A hall below the terrace, five great hedges standing in still air — sleeping, blooming, sleeping, blooming, sleeping — and at the far end, a leaf-green brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Five hedges, captain, and a herald's warning for them: touching one wakes it and both its neighbors, blooming or sleeping. All five blooming opens the reliquary. So does the Unrevised. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles in the wild margin. Because the corrected ones were getting predictable. Together, as always — and mind the water. The water minds back, in leaf-green."}])},700);
    }else toast("The Unrevised Deep","The hedges have rearranged themselves. Politely, but unpruned.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitUnrevised(){
  fadeSwap(function(){
    P.map="world";P.x=138.5;P.y=18.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Remainder's terraces hold the light once, above water this time.");
    setMusicLevel(.76);updateObjective();
  });
}
/* the five wild hedges: touching one toggles it and both its
   neighbors, blooming or sleeping. They begin sleeping, blooming,
   sleeping, blooming, sleeping; touching the two sleeping ends
   and the sleeping middle, in any order, blooms all five. The
   lever by the door resets the first draft. */
var HEDGES=[
  {id:"west",name:"west",color:"#4fae62",freq:392,x:15.5},
  {id:"westmid",name:"west-middle",color:"#f7e08a",freq:587,x:18.5},
  {id:"middle",name:"middle",color:"#9a4a7a",freq:784,x:21.5},
  {id:"eastmid",name:"east-middle",color:"#7ad8a8",freq:1046,x:24.5},
  {id:"east",name:"east",color:"#2e7d4f",freq:98,x:27.5}];
var HEDGE_START=10; /* 01010: blooming, sleeping alternating */
function hedgeState(){
  var s=P.q.talk["#wildHedges"];
  if(s==null||s<0||s>31)return HEDGE_START;
  return Math.round(s);
}
function setHedgeState(s){setNum("#wildHedges",s)}
function hedgeLine(s){
  return HEDGES.map(function(h,i){
    return h.name+" "+((s>>i&1)?"blooming":"sleeping");
  }).join(" · ");
}
function hedgesBlooming(s){return s===31}
function touchHedge(i){
  if(flag("hedgesDone")){
    showDialogue("The five wild hedges",["All five bloom, and the wild margin braids through them companionably now. The first draft, for once, is settled — uncorrected, on purpose."]);
    return;
  }
  var s=hedgeState();
  [i-1,i,i+1].forEach(function(j){
    if(j>=0&&j<5)s^=(1<<j);
  });
  setHedgeState(s);
  tone(HEDGES[i].freq,1.3,"sine",.12);noiseSfx(.35,.05,1500);
  spawnBurst(HEDGES[i].x,20.5,HEDGES[i].color,26,2.2,.95,.09,-1.2);
  if(!hedgesBlooming(s)){
    var lit=0;for(var k=0;k<5;k++)if(s>>k&1)lit++;
    toast("The "+HEDGES[i].name+" hedge stirs",
      hedgeLine(s)+". "+lit+" / 5 blooming. Touching a hedge wakes its neighbors too.",
      4800);
    updateObjective();
    return;
  }
  setFlag("hedgesDone");gainXp(130,P.x,P.y);SFX.level();
  [392,587,784,1046,98].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Unrevised Deep",text:"West. West-middle. Middle. East-middle. East. The five hedges bloom all at once, the still air braids through them in one whole overgrowth — and the leaf-green brightness at the far end of the hall stands up with it, unrevised-straight."},
    {who:"The Unrevised",text:"WHO GROWS. WHO LEAVES THE CREW OF THE GULLWING UNCROSSED-OUT. WHO COMES INTO THE INSIDE OF THE FIRST DRAFT—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in five hedges! Captain — together, like always! The wild reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNREVISED","Stand true, captain. Mind the green.",6400)});
}
/* the wild door between the corrected shore and the uncorrected
   shore: the current carries the Gullwing with the crew, so no
   one is ever stranded on either side of the remainder */
function portalToRemainder(){
  if(!remainderUnlocked()){
    showDialogue("The Uncorrected Shore",[
      "The leaf-green light in the wild stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a fourth verse.",
      "Answer the Still Water in errata order, captain, and sail the uncorrected current east of Errata. Then the remainder will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=132.5;P.y=17.5;P.dir="right";clickTarget=null;
    ship.x=126.5;ship.y=18.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(880,1.1,"sine",.12,1760);
    if(!flag("remainderVisited"))setFlag("remainderVisited");
    toast("Remainder, the Uncorrected Shore","The terraces were listening for you, specifically. In the remainder, now.");
    setMusicLevel(.76);updateObjective();
  });
}
function portalToErrata13(){
  if(!flag("errataVisited")){
    showDialogue("The Shore of Corrections",[
      "The coral light in the wild stones leans toward a shore the chart shows now: Errata, twelfth shore, west past the correction-current.",
      "Sail there first, captain — answer the third verse, then the correction-current northwest of Marginalia. After that, correction and remainder will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=124.5;P.y=13.5;P.dir="down";clickTarget=null;
    ship.x=107.5;ship.y=22.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(784,1.1,"sine",.12,1568);
    toast("Errata, the Shore of Corrections","Correction and remainder keep a door between them, captain.");
    setMusicLevel(.74);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:138.5,y:19.5,r:2.4,label:"Enter the Unrevised Deep",verb:"ENTER",fn:enterUnrevised},
  {map:"unrevised",x:22.5,y:30.4,r:2.4,label:"Climb back to Remainder",verb:"LEAVE",fn:exitUnrevised},
  {map:"unrevised",x:22.5,y:24.5,r:2,label:"Read the wild tablet",verb:"READ",fn:function(){
    showDialogue("Wild Tablet",["'WE KEPT THE REMAINDER IN HEDGES SO THE SHORE WOULD REMEMBER WHAT THE CORRECTION LEFT. TOUCHING A HEDGE WAKES IT AND BOTH ITS NEIGHBORS. ALL FIVE BLOOMING OPENS THE DEEP. TAKE ONLY WHAT THE WILD MARGIN GIVES BACK.'",
      "Underneath, in a wild-runner's careful hand: '— sleeping ends, sleeping middle, any order. it hums at the edges, unpruned. — B.Q.'"]);}},
  {map:"unrevised",x:19.5,y:27.5,r:2.2,label:"Reset the five hedges' first draft",verb:"RESET",fn:function(){
    if(flag("hedgesDone")){
      showDialogue("The five wild hedges",["All five bloom. The lever, wisely, declines to restart a settled overgrowth."]);
      return;
    }
    setHedgeState(HEDGE_START);
    SFX.blip();tone(392,.8,"sine",.1,784);
    toast("The hedges reset","Sleeping, blooming, sleeping, blooming, sleeping — the first draft, from the top.",4600);
    updateObjective();
  }},
  {map:"world",x:145.5,y:15.5,r:2.3,label:"Step through to the Shore of Corrections",verb:"STEP IN",fn:portalToErrata13},
  {map:"world",x:124.5,y:13.5,r:2.3,label:"Step through to the Uncorrected Shore",verb:"STEP IN",fn:portalToRemainder},
  {map:"world",x:130.5,y:17.5,r:2.3,label:"Fish from the Remainder dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:128,y:17.5,zone:"remainder",label:"Fish from the Remainder dock"})}},
  {map:"world",x:136.5,y:18.5,r:2.3,label:"Cook at the Remainder terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Remainder terrace fire")}},
  {map:"world",x:132.5,y:14.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Remainder",
      L.cargo?L.cargo.lines().concat(["Wild Charts — buy ◆125 from Rowan Pike, sell ◆245 to Ysolt in Gulvane, ◆235 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Wild Charts — buy ◆125 from Rowan Pike, sell ◆245 to Ysolt in Gulvane, ◆235 to Corin at Vaelmere."]);}});
HEDGES.forEach(function(h,i){
  staticInteract.push({map:"unrevised",x:h.x,y:21.5,r:2.3,
    label:"Touch the "+h.name+" wild hedge",verb:"TOUCH",
    fn:function(){touchHedge(i)}});
});
clearPoint13(132.5,14.5);clearPoint13(136.5,18.5);clearPoint13(145.5,15.5);
clearPoint13(124.5,13.5);clearPoint13(130.5,17.5);
L.remainderUnlocked=remainderUnlocked;
L.remainderGate=REMAINDER_GATE;
L.hedges=HEDGES;
L.hedgeState=hedgeState;
L.hedgeLine=hedgeLine;
L.touchHedge=touchHedge;
L.enterUnrevised=enterUnrevised;
L.portalToRemainder=portalToRemainder;
L.kind13=KIND13;
})();
