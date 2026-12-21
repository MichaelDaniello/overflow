/* Leviathan game script 035 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION X — Vesperine, the Listening Between,
   the tenth shore, charted only on the Second Listening; the Unrung
   Vespers and its six arguing lamps; Odessa Rusk's shore leave; the
   Regatta Season ladder; and the second verse of the Still Water.
   Canon held: Aurelith keeps the dawn, Vesperine keeps the dusk, and
   Leviathan is still the name sailors give the deep — rumored, not
   proven; answered, never killed. All new state rides in P.q.talk /
   P.q.scenes / items / gear / orbs, so LEV2 save codes carry it and
   old codes load unchanged. Chest and pickup indices are appended,
   never moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff10(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed10(name){return npcs.filter(function(n){return n.name===name})[0]}
function hasOrb10(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
var L=window.LEVIATHAN;
function ngCycle10(){return L.ngCycle?L.ngCycle():0}
/* the dusk shore is charted only once the voyage has begun again,
   and the dusk current past Cindermere only argues a channel open
   for a crew that has stood on the ember shore this listening */
function vesperUnlocked(){
  return flag("vesperVisited")||(ngCycle10()>=1&&flag("emberVisited"));
}

/* ---------- new goods: vesperfin & vesperberry, a dusk tart,
   vesper gear, keepsakes, cargo, and the Vesper Orb ---------- */
function mealUse10(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The Between approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.vesperfin={name:"Vesperfin",icon:"fish",color:"#b88ae8",
  desc:"A violet-silver fish from Vesperine's dock, cool as last light. Bake it in a tart with vesperberry, or sell it to Tam Rook."};
ITEMS.vesperberry={name:"Vesperberry",icon:"herb",color:"#8a6ac8",
  desc:"Vesperine terrace fruit, dusky violet and honeyed, grown where the light lingers longest. A cooking ingredient."};
ITEMS.vesperTart={name:"Vesper Tart",icon:"meal",color:"#b88ae8",
  desc:"Restores 95 HP and 36 MP. ATK +9, DEF +7 for 5 minutes. Selene Marr glazes it until it holds the dusk.",
  use:mealUse10(95,36,9,7,5,"Vesper Tart")};
ITEMS.cargoVesper={name:"Vesperglass Crates",color:"#b88ae8",icon:"shell",
  desc:"Cargo. Vesperine vesperglass, violet even at noon, holding last light like a held note. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.vesperblade={slot:"weapon",name:"Vesperblade",icon:"sword",color:"#b88ae8",atk:38,sockets:3,
  desc:"The Unrung Vespers' own blade, kept for whoever lights the six lamps true. It holds tide, gale, below G, prism, above — and the dusk between them. ATK +38 · 3 Orb sockets."};
GEAR.duskCoat={slot:"armor",name:"Duskweave Coat",icon:"armor",color:"#6a5a9a",def:20,sockets:2,
  desc:"Vesperine duskweave over riveted linen, cut for standing in last light and being listened to. DEF +20 · 2 Orb sockets."};
GEAR.vesperCharm={slot:"charm",name:"Vesper Charm",icon:"charm",color:"#b88ae8",maxHp:18,maxMp:16,atk:2,def:2,
  desc:"A thumb-sized dusk of Vesperine glass, cool before sunset. Max HP +18, Max MP +16, ATK +2, DEF +2."};
GEAR.seasonPennant={slot:"charm",name:"Season Pennant",icon:"charm",color:"#2a9d8f",maxHp:16,maxMp:12,atk:3,def:2,
  desc:"Top of the Regatta Season ladder, every route argued in points. The gulls have opinions, and Odessa has a rematch planned. Max HP +16, Max MP +12, ATK +3, DEF +2."};
GEAR.odessaToast={slot:"charm",name:"Odessa's Toast",icon:"charm",color:"#c83a4a",maxHp:14,maxMp:14,atk:2,def:1,
  desc:"Given at shore leave, witnessed by the whole crew: 'To the Gullwing — rivals, allies, and supper.' Max HP +14, Max MP +14, ATK +2, DEF +1."};
GEAR.secondVerse={slot:"charm",name:"The Second Verse",icon:"charm",color:"#6a5ae8",maxHp:28,maxMp:24,atk:3,def:3,
  desc:"Not a trophy. A verse — the deep's, or something in it, answered backwards the way dusk answers dawn. It hums in five notes when the water goes still. Max HP +28, Max MP +24, ATK +3, DEF +3."};
ORBS.vesper={name:"Vesper Orb",color:"#b88ae8",spell:"Vesper Toll",mp:12,
  desc:"From the Unrung Vespers, between the Listening Deep and the Listening Above. Slot it to cast Vesper Toll (12 MP): last light tolls outward from the crew, slowing every foe it touches, and the crew mends in the ringing."};
["vesperfin","vesperberry","vesperTart","cargoVesper"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.vesper==null)P.orbsOwned.vesper=0;
SHOPS.lastLight={title:"THE LAST LIGHT",
  greet:"Selene Marr sets out six cups before you've finished ducking the doorframe. “Beds, broth, and a sunset that holds still. Sit, captain — the terrace can wait its turn.”",
  entries:[{kind:"service",id:"rest",price:34,name:"Rest until morning",icon:"moon",color:"#b88ae8",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:20,name:"Dusk broth",icon:"meal",color:"#a88ad8",desc:"Restore 34 HP. Something in it is definitely vesperfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"vesperberry",price:24},
           {kind:"item",id:"elixir",price:95}]};
SHOPS.noorLamps={title:"NOOR'S LAMPS",
  greet:"Noor Quill holds a coat up to the last light and the light behaves. “Duskweave, captain. It has stood in the Between for three hundred years and looks like it meant to. Maren charts the dark; I keep the lamps that argue with it.”",
  entries:[{kind:"gear",id:"duskCoat",price:1150},{kind:"gear",id:"vesperCharm",price:780},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:34},{kind:"sell",id:"gear",price:40}]};
SHOPS.tam={title:"TAM ROOK — PROVISIONS",
  greet:"Tam Rook weighs vesperberries against a brass lamp-weight and finds the berries heavier. “Provisions, potions, vesperglass for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"vesperberry",price:22},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoVesper",price:95},
           {kind:"sell",id:"vesperfin",price:66},{kind:"sell",id:"dawnfin",price:58},
           {kind:"sell",id:"shell",price:32}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoVesper"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoVesper",price:195});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoVesper"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoVesper",price:185});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="vesperTart"}))
  L.recipes.push({meal:"vesperTart",needs:{vesperfin:1,vesperberry:1}});

/* ---------- geography: Vesperine, the Listening Between,
   east-northeast past Cindermere where the dusk current runs.
   The ellipse is kept clear of Cindermere's north shore by a full
   tile of water, so no causeway ever argues the gate open. ------ */
var VESPER={x:134,y:54.9,rx:10,ry:3.9};
(function carveVesperine(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-VESPER.x)/VESPER.rx,ey=(y+.5-VESPER.y)/VESPER.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* lamp terraces north and southeast, mirror pools between */
  stamp(worldTiles,127,51,17,4,T.IGRASS);
  stamp(worldTiles,136,57,8,4,T.ISAND);
  stamp(worldTiles,126,57,4,2,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-130)/1.8,py=(y+.5-58.3)/.8;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-139)/1.6,qy=(y+.5-53.6)/.7;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  stamp(worldTiles,120,55,5,3,T.DOCK);
  stampPath(worldTiles,124,56,134,56,1.1,T.DIRT);
  stampPath(worldTiles,134,56,131,54,1,T.DIRT);
  stampPath(worldTiles,134,56,139,54,1,T.DIRT);
  stampPath(worldTiles,134,56,139,58,1,T.DIRT);
  stampPath(worldTiles,134,56,134,59,1,T.DIRT);
  stampPath(worldTiles,126,56,127,54,1,T.DIRT);
  stampPath(worldTiles,128,57,132,58,1,T.DIRT);
  BUILDINGS.push(
    {x:128,y:52,w:6,h:3,wall:"#f2e8fa",roof:"#6a5a9a",roofD:"#52457e",
     sign:"THE LAST LIGHT",signBg:"#3a2c5e",awning:"#b88ae8",chimney:true,door:"#463078"},
    {x:137,y:52,w:6,h:3,wall:"#fdf3e2",roof:"#8a5a7a",roofD:"#6e4560",
     sign:"NOOR'S LAMPS",signBg:"#46304e",awning:"#e8a8c8",door:"#46304e",tower:true},
    {x:137,y:58,w:6,h:3,wall:"#f7ecd8",roof:"#4a6a8a",roofD:"#38546e",
     sign:"TAM'S PROVISIONS",signBg:"#2c4258",awning:"#8ab8d8",door:"#2c4258"});
  for(y=48;y<61;y++)for(x=116;x<148;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[125,56],[127,54],[131,55],[134,56],[139,54],[140,55],
    [140,57],[134,59],[132,58],[127,58],[126,55],[126,57],[131,53],
    [128,58],[142,56],[126,53],[121,54]];
  for(y=51;y<61;y++)for(x=125;x<145;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*4.3,y*5.7)>.82){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,vesper:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=48;y<61;y++)for(x=116;x<148;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  LAMPS.push({x:129,y:56},{x:138,y:56},{x:134,y:57});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:124,y:57,barrel:true},{x:136,y:55,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:143,y:53,s:1.15,vesper:true},{x:125,y:59,s:1.05,vesper:true},
             {x:142,y:59,s:1.1,vesper:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:124,y:54,lean:.16},{x:143,y:57,lean:-.13});
  worldSolid[54][124]=true;worldSolid[57][143]=true;
  SIGNS.push({x:126,y:54,name:"Vesperine Board",lines:[
    "VESPERINE — THE LISTENING BETWEEN, TENTH SHORE",
    "Inn and lampwright north, provisions southeast, and the Unrung Vespers below the south lamps. Mind the lamps: each one argues with its neighbours.",
    "— S. Marr, innkeeper. Visitors on their second listening get the good prices. Visitors on their first get directions home."]});
  worldSolid[54][126]=true;
  SIGNS.push({x:132,y:59,name:"Vesper Stone",lines:[
    "THE UNRUNG VESPERS",
    "Six lamps keep the reliquary, and every lamp argues with the two beside it: touch one and its neighbours answer. Light all six true and take only what the dusk gives back. The Between Listener below keeps the order, and the grudge."]});
  worldSolid[59][132]=true;
  worldSolid[60][134]=true;
  function reachable(tx,ty){
    var seen={},q=[[125,56]];seen["125,56"]=1;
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
  [[131,55],[140,55],[140,57],[134,59],[127,58],[132,58],[142,56],[126,53]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(125,tg[0]);cx<=Math.max(125,tg[0]);cx++)
        if(worldTiles[56][cx]!==T.SEA&&worldTiles[56][cx]!==T.SHALLOW)worldSolid[56][cx]=false;
      for(var cy=Math.min(56,tg[1]);cy<=Math.max(56,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].vesper&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[60][134]=true;
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in violet ink: east-northeast past Cindermere the dusk current opens for crews on their second listening who have stood on the ember shore. Vesperine holds its last light there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint10(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Unrung Vespers, below the terrace ---------- */
var vespersMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[5,8],[11,8],[32,8],[38,8],[19,7],[24,7]]);
MAPS.vespers=vespersMap;
MAP_TORCHES.vespers=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Vesperine folk ---------- */
addNPC({name:"Selene Marr",role:"Innkeeper · The Last Light",x:131,y:55,
  look:{skin:"#e8c49a",hair:"#3a2c5e",bun:true,tunic:"#6a5a9a",skirt:"#52457e",apron:"#f2e8fa"},
  lines:["Selene Marr. I keep the inn, the dock ledger, and the sunset, in that order of difficulty. Six cups, captain — I count crews the way Iona counts sunrises.",
    "Mind you don't go listening at the Vespers door after dark. Some guests swear the Between Listener rehearses down there, in six lamps. I tell them it's the terrace lights arguing. Mostly I believe that."]});
addNPC({name:"Noor Quill",role:"Lampwright · Noor's Lamps",x:140,y:55,lantern:true,
  look:{skin:"#c98f66",hair:"#2e3a4a",bun:true,headband:"#b88ae8",tunic:"#8a5a7a",skirt:"#6e4560",apron:"#fdf3e2"},
  lines:["Noor Quill. Maren's cousin — she charts the water her light can't reach, I make the lights that argue with the dark. Sisters in trade, rivals in everything else.",
    "The Vesperblade is below, in the Vespers, and no — I won't sell you a copy. Some things the lamps keep. Touch one and its neighbours answer; light all six and earn it properly."]});
addNPC({name:"Tam Rook",role:"Provisioner & fisher · Vesperine",x:140,y:57,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#b88ae8",tunic:"#4a6a8a",pants:"#4a4238",satchel:true},
  lines:["Tam Rook. Provisions, potions, vesperberries from the terrace, and vesperglass for the trade — Ysolt in Gulvane pays ◆195 a crate and pretends she isn't excited.",
    "Vesperfin run violet off this dock — cool as last light, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Corin Ashdown",role:"Captain · the Ashdown Gull",x:127,y:58,lantern:true,
  look:{skin:"#e2c8a8",hair:"#5e4a34",headband:"#2a9d8f",tunic:"#2a5a6a",pants:"#3a3a4e",cloak:"#1f4250",satchel:true},
  lines:["Captain Corin Ashdown, of the Ashdown Gull. Regatta rival, season ladder nuisance, and — since the dusk current opened — a regular at Selene's table. The sea keeps introducing us, Gullwing.",
    "Points, captain. Wins are ten, beating par is five more, and the ladder keeps every route's tally. Odessa leads it, naturally. Argue with the board, or argue with me — same weather."]});
addNPC({name:"Juno Marr",role:"Lamp-runner · Vesperine",x:134,y:56,lantern:true,
  waypoints:[[134,56],[132,57],[134,58],[136,57]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#6a4a8a",headband:"#e8a8c8",tunic:"#b88ae8",pants:"#5e4a6a"},
  lines:["I'm Juno. I run messages for Selene when the light is right, which is always, because the light here has a schedule and opinions. Noor's my aunt. She says the lamps are a lock the dusk picks.",
    "Every other lamp lit, that's how the Vespers start — dusk arguing with itself. Touch one and its neighbours answer. When all six stand true, something below stands up. Don't tell Selene I said that."]});

/* ---------- Vesperine & Vespers foes and treasure (appended) ---------- */
var KIND10={
  duskclamp:{hp:150,xp:88,gold:[55,88],name:"Duskclamp"},
  vesperwraith:{hp:132,xp:92,gold:[58,92],name:"Vesper Wraith"},
  mirrorbrute:{hp:300,xp:124,gold:[82,124],name:"Mirrorback Brute"},
  betweenlistener:{hp:900,xp:720,gold:[840,1020],name:"The Between Listener"}
};
function addKind10(kind,map,x,y,scale){
  var base=(kind==="vesperwraith"||kind==="betweenlistener")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND10[kind].hp*(scale||1));
  return e;
}
addKind10("duskclamp","world",141,59.5,1.25);
addKind10("vesperwraith","world",143,54,1.25);
addKind10("mirrorbrute","world",142,58,1.4);
addKind10("vesperwraith","vespers",8,10,1.3);
addKind10("vesperwraith","vespers",35,10,1.3);
addKind10("duskclamp","vespers",16,20,1.35);
addKind10("duskclamp","vespers",27,20,1.35);
addKind10("mirrorbrute","vespers",21,13,1.5);
var vesperBoss=addKind10("betweenlistener","vespers",21,6,2.4);
addChest("world",142,56,{gold:420},"Vesperine coffer");
addChest("world",126,53,{item:"elixir",amount:1},"Terrace cache");
addChest("vespers",5,7,{gold:520},"Vesper offering coffer");
addChest("vespers",38,7,{gold:520},"Vesper offering coffer");
addChest("vespers",18,4,{gear:"vesperblade"},"Vesper reliquary");
addChest("vespers",21,3,{orb:"vesper"},"The between reliquary");
addPickup("vesperberry","world",126,57,2);
addPickup("vesperberry","world",128,57,2);
addPickup("potion","vespers",12,20,1);
addPickup("tonic","vespers",31,20,1);
addPickup("vesperberry","vespers",21,18,1);

/* ---------- landing, the dusk-current gate, the doors ---------- */
LANDINGS.push({id:"vesperine",label:"Land at Vesperine",verb:"LAND",
  x:125.5,y:56.5,dir:"right",shipX:118.5,shipY:56.5,heading:Math.PI,music:.7,
  toast:"Ashore at Vesperine",sub:"Lamp terraces, mirror pools, and light with opinions."});
var _shipLocation10=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,118.5,56.5)<3)
    return"Moored at the Vesperine landing";
  return _shipLocation10();
};
var VESPER_GATE={x:134,y:54.9,r:15,tier:10,name:"Vesperine",
  why:"The dusk current sets her back like last light off a mirror. East-northeast past Cindermere the chart is blank until the voyage has begun again — the Second Listening charts this shore, and only for a crew that has stood on the ember shore."};
SEA_GATES.push(VESPER_GATE);
var _updateSailing10=updateSailing;
updateSailing=function(dt){
  var gi=SEA_GATES.indexOf(VESPER_GATE);
  if(vesperUnlocked()&&gi>=0)SEA_GATES.splice(gi,1);
  if(!vesperUnlocked()&&gi<0)SEA_GATES.push(VESPER_GATE);
  _updateSailing10(dt);
  if(!vesperUnlocked()){
    var dx=ship.x-VESPER_GATE.x,dy=ship.y-VESPER_GATE.y;
    var d=Math.sqrt(dx*dx+dy*dy);
    if(d<VESPER_GATE.r){
      var base=Math.atan2(dy,dx),placed=false;
      for(var oi=0;oi<=20&&!placed;oi++){
        var offs=oi===0?[0]:[oi*.09,-oi*.09];
        for(var oj=0;oj<offs.length;oj++){
          var a=base+offs[oj];
          var bx=clamp(VESPER_GATE.x+Math.cos(a)*VESPER_GATE.r,3.5,144.5);
          var by=clamp(VESPER_GATE.y+Math.sin(a)*VESPER_GATE.r,14.5,120.5);
          if(!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
        }
      }
      if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
    }
  }
};
var _landAt10=landAt;
landAt=function(sp){
  if(sp.id==="vesperine"&&!vesperUnlocked()){
    showDialogue("Vesperine, the Listening Between",ngCycle10()<1?
      ["The dusk current sets the Gullwing back like last light off a mirror. Somewhere east-northeast past Cindermere there is a shore the chart politely omits — Maren's margin for it is blank, on purpose.",
       "“Second Listening water, captain,” Wren says. “Begin the voyage again, stand on the ember shore, and the dusk will argue a channel open. Not before.”"]:
      ["The dusk current sets the Gullwing back like last light off a mirror. The chart shows Vesperine now — tenth shore, lamp terraces and all — but the current only argues a channel open for a crew that has stood on the ember shore this listening.",
       "“Cindermere first, captain,” Maren says. “Warm shore, then dusk shore. The chart is learning sequence.”"]);
    return;
  }
  _landAt10(sp);
  if(sp.id==="vesperine")setTimeout(function(){
    if(!flag("vesperVisited")){
      setFlag("vesperVisited");gainXp(36,P.x,P.y);
      toast("VESPERINE — TENTH SHORE","An inn, a lampwright, provisions, and the Unrung Vespers below.",6200);
      scene([
        {who:"Vesperine, the Listening Between",text:"Lamp terraces holding the last light in six colours, mirror pools holding the sky upside down, vesperberries on the terrace wall — and below the south lamps, a door the dusk keeps knocking on, politely, for three hundred years."},
        {who:"Ser Briony Hart",text:"East-northeast, past Cindermere, exactly where the dusk current runs. Cold shore, warm shore, storm shore, castle shore, bright shore, dawn shore — and now the dusk shore, captain. The chart is learning the whole day."},
        {who:"Wren Halloway",text:"Ten shores. Ten. And this one only exists because we listened twice. Together, as always. Eat before the dungeon — this shore's rule travels at sunset."}],
        function(){updateObjective()});
    }
  },750);
};
function enterVespers(){
  if(!vesperUnlocked()){
    showDialogue("The Unrung Vespers",[
      "The door below the south lamps is shut the way dusk shuts — gradually, and then completely. This is Second Listening water, captain: begin the voyage again, stand on the ember shore, and the dusk will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="vespers";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(659,.9,"sine",.1,1318);
    if(!flag("enteredVespers")){
      setFlag("enteredVespers");gainXp(32,P.x,P.y);
      toast("THE UNRUNG VESPERS","Six arguing lamps, bright water, and a Listener keeping the dusk.",6000);
      setTimeout(function(){scene([
        {who:"The Unrung Vespers",text:"A hall below the terrace, lamps hanging in still air — every other one lit, dusk arguing with itself — and at the far end, a violet brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Six lamps, captain, and each one argues with the two beside it: touch one and its neighbours answer. Light all six true and the reliquary opens. So does the Listener. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles under a dusk shore. Because the dawn ones were getting predictable. Together, as always — and mind the water. The water minds back, in six lamps."}])},700);
    }else toast("The Unrung Vespers","The lamps have rearranged themselves. Politely, but at sunset.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitVespers(){
  fadeSwap(function(){
    P.map="world";P.x=134.5;P.y=58.8;P.dir="down";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Vesperine's lamps hold the dusk once, above water this time.");
    setMusicLevel(.7);updateObjective();
  });
}
/* the six arguing lamps: touching one toggles it and both neighbours.
   They begin every-other-lit (dusk arguing with itself); the pattern
   is solvable, and the lever by the door resets the argument. */
var VESPER_LAMPS=[
  {x:6.5,y:9.5,color:"#e8a13a",note:659,label:"Touch the gold lamp",name:"the gold lamp"},
  {x:22.5,y:12.5,color:"#e87a9a",note:587,label:"Touch the rose lamp",name:"the rose lamp"},
  {x:37.5,y:9.5,color:"#b88ae8",note:523,label:"Touch the violet lamp",name:"the violet lamp"},
  {x:30.5,y:20.5,color:"#6a7ae8",note:440,label:"Touch the indigo lamp",name:"the indigo lamp"},
  {x:13.5,y:20.5,color:"#c8d4de",note:392,label:"Touch the silver lamp",name:"the silver lamp"},
  {x:22.5,y:24.5,color:"#8a6ac8",note:330,label:"Touch the dusk lamp",name:"the dusk lamp"}];
var VESPER_LAMP_START=42; /* 101010 — every other lamp lit */
function lampState(){
  var s=P.q.talk["#vesperLamps"];
  return (s!=null&&s>=0&&s<=63)?Math.round(s):VESPER_LAMP_START;
}
function lampLit(i){return !!(lampState()&(1<<i))}
function touchLamp(i){
  if(flag("lampsDone")){
    showDialogue("The six lamps",["All six lamps stand true, and the vespers light braids through them companionably now. The argument, for once, is settled."]);
    return;
  }
  var s=lampState();
  [(i+5)%6,i,(i+1)%6].forEach(function(j){s^=(1<<j)});
  setNum("#vesperLamps",s);
  var lamp=VESPER_LAMPS[i];
  tone(lamp.note,1.3,"sine",.12);noiseSfx(.35,.05,1400);
  spawnBurst(lamp.x,lamp.y-1.4,lamp.color,26,2.2,.95,.09,-1.2);
  var lit=0;for(var k=0;k<6;k++)if(s&(1<<k))lit++;
  if(s!==63){
    toast(lamp.name.charAt(0).toUpperCase()+lamp.name.slice(1)+" answers — and its neighbours argue back",
      lit+" / 6 lamps lit. Each lamp toggles itself and the two beside it.",4200);
    updateObjective();
    return;
  }
  setFlag("lampsDone");gainXp(100,P.x,P.y);SFX.level();
  [330,392,440,523,587,659].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Unrung Vespers",text:"Gold. Rose. Violet. Indigo. Silver. Dusk. The six lamps settle, the still air braids through them in one whole evening — and the violet brightness at the far end of the hall stands up with it, listener-straight."},
    {who:"The Between Listener",text:"WHO LIGHTS. WHO ANNOUNCES THE CREW OF THE GULLWING. WHO COMES INTO THE INSIDE OF THE DUSK—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in six lamps! Captain — together, like always! The vesper reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE BETWEEN LISTENER","Stand true, captain. Mind the last light.",6400)});
}
/* the portal between the dawn shore and the dusk shore: the current
   carries the Gullwing with the crew, so no one is ever stranded */
function portalToVesperine(){
  if(!flag("vesperVisited")){
    showDialogue("The Listening Between",ngCycle10()<1?
      ["The violet light between the chimes is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a second listening.",
       "Begin the voyage again, captain, stand on the ember shore, and sail the dusk current east-northeast past Cindermere. Then the Between will open."]:
      ["The violet light between the chimes leans toward a shore the chart shows now: Vesperine, tenth shore, east-northeast past Cindermere.",
       "Sail the dusk current there first, captain — Cindermere, then the Between. After that, dawn and dusk will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=134.5;P.y=56.5;P.dir="down";clickTarget=null;
    ship.x=118.5;ship.y=56.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(659,1.1,"sine",.12,1318);
    toast("Vesperine, the Listening Between","The lamps were listening for you, specifically. In harmony, now.");
    setMusicLevel(.7);updateObjective();
  });
}
function portalToAurelith(){
  fadeSwap(function(){
    P.map="world";P.x=94.5;P.y=113.5;P.dir="down";clickTarget=null;
    ship.x=79.5;ship.y=113.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(784,1.1,"sine",.12,1568);
    toast("Aurelith, the Listening Above","Dawn and dusk keep a door between them, captain.");
    setMusicLevel(.72);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:134.5,y:59.5,r:2.4,label:"Enter the Unrung Vespers",verb:"ENTER",fn:enterVespers},
  {map:"vespers",x:22.5,y:30.4,r:2.4,label:"Climb back to Vesperine",verb:"LEAVE",fn:exitVespers},
  {map:"vespers",x:22.5,y:15.5,r:2,label:"Read the vesper tablet",verb:"READ",fn:function(){
    showDialogue("Vesper Tablet",["'WE KEPT THE DUSK IN LAMPS SO THE SHORE WOULD REMEMBER THE LAST NOTE. EVERY LAMP ARGUES WITH ITS NEIGHBOURS; LIGHT ALL SIX TRUE AND TAKE ONLY WHAT THE DUSK GIVES BACK.'",
      "Underneath, in a lamp-runner's careful hand: '— it hums at sunset. — J.M.'"]);}},
  {map:"vespers",x:19.5,y:27.5,r:2.2,label:"Reset the six lamps' argument",verb:"RESET",fn:function(){
    if(flag("lampsDone")){
      showDialogue("The six lamps",["All six stand true. The lever, wisely, declines to restart a settled argument."]);
      return;
    }
    setNum("#vesperLamps",VESPER_LAMP_START);
    SFX.blip();tone(330,.8,"sine",.1,659);
    toast("The lamps reset","Every other lamp lit — dusk arguing with itself, from the top.",4600);
    updateObjective();
  }},
  {map:"world",x:131.5,y:53.5,r:2.3,label:"Step through to the Listening Above",verb:"STEP IN",fn:portalToAurelith},
  {map:"world",x:89.5,y:114.5,r:2.3,label:"Step through to the Listening Between",verb:"STEP IN",fn:portalToVesperine},
  {map:"world",x:121.5,y:54.5,r:2.3,label:"Fish from the Vesperine dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:120,y:54.5,zone:"vesper",label:"Fish from the Vesperine dock"})}},
  {map:"world",x:132.5,y:58.5,r:2.3,label:"Cook at the Vesperine terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Vesperine terrace fire")}},
  {map:"world",x:126.5,y:55.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Vesperine",
      L.cargo?L.cargo.lines():["Buy where it is made, sell where it is wanted.",
        "Vesperglass Crates — buy ◆95 from Tam Rook, sell ◆195 to Ysolt in Gulvane, ◆185 to Corin at Vaelmere."]);}});
VESPER_LAMPS.forEach(function(lamp,i){
  staticInteract.push({map:"vespers",x:lamp.x,y:lamp.y,r:2.3,label:lamp.label,verb:"TOUCH",
    fn:function(){touchLamp(i)}});
});
clearPoint10(126.5,55.5);clearPoint10(132.5,58.5);clearPoint10(131.5,53.5);
clearPoint10(89.5,114.5);clearPoint10(121.5,54.5);
L.vesperUnlocked=vesperUnlocked;
L.vesperGate=VESPER_GATE;
L.vesperLamps=VESPER_LAMPS;
L.lampState=lampState;
L.lampLit=lampLit;
L.touchLamp=touchLamp;
L.enterVespers=enterVespers;
L.portalToVesperine=portalToVesperine;
L.portalToAurelith=portalToAurelith;
L.kind10=KIND10;
})();
