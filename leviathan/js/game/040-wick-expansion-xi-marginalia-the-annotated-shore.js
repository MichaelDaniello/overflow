/* Leviathan game script 040 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XI — Marginalia, the Annotated Shore,
   the eleventh shore, in the margin east-northeast of everything that
   came back on the chart after the second verse; the Unwritten Vault
   and its three annotation rings; crew shore leave, chapter three,
   Odessa included; the Regatta Season final against Odessa herself;
   and the third verse of the Still Water. Canon held: the annotation
   was a question, not a conquest — Leviathan is still the name sailors
   give the deep, rumored, not proven; answered, never killed. All new
   state rides in P.q.talk / P.q.scenes / items / gear / orbs, so LEV2
   save codes carry it and old codes load unchanged. Chest and pickup
   indices are appended, never moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff11(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed11(name){return npcs.filter(function(n){return n.name===name})[0]}
function hasOrb11(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
var L=window.LEVIATHAN;
function ngCycle11(){return L.ngCycle?L.ngCycle():0}
/* the margin opens only to a crew the deep has answered twice:
   the annotation is on the chart, in a hand that is not Maren's,
   and the ink-current east-northeast argues a channel for them */
function marginUnlocked(){
  return flag("marginVisited")||flag("stillVerse2Met");
}

/* ---------- new goods: marginfin & inkberry, a postscript pie,
   margin gear, keepsakes, cargo, and the Margin Orb ---------- */
function mealUse11(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The margin approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.marginfin={name:"Marginfin",icon:"fish",color:"#2a9d8f",
  desc:"A teal-gold fish from Marginalia's dock, striped like handwriting. Bake it in a pie with inkberry, or sell it to Bram Tallow."};
ITEMS.inkberry={name:"Inkberry",icon:"herb",color:"#2c3a6e",
  desc:"Marginalia terrace fruit, ink-blue and honeyed, grown where the chart used to be blank. A cooking ingredient — it stains, beautifully."};
ITEMS.postscriptPie={name:"Postscript Pie",icon:"meal",color:"#2a9d8f",
  desc:"Restores 110 HP and 42 MP. ATK +10, DEF +8 for 5 minutes. Hollis Fen writes the recipe in the margin of every cookbook he owns.",
  use:mealUse11(110,42,10,8,5,"Postscript Pie")};
ITEMS.cargoMargin={name:"Annotated Charts",color:"#e8bc4e",icon:"shell",
  desc:"Cargo. Marginalia charts of shores that exist, annotated in six hands. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.annotationBlade={slot:"weapon",name:"Annotation Blade",icon:"sword",color:"#2a9d8f",atk:42,sockets:3,
  desc:"The Unwritten Vault's own blade, kept for whoever turns the three rings true north. It holds tide, gale, below G, prism, above, dusk — and the margin around them. ATK +42 · 3 Orb sockets."};
GEAR.palimpsestCoat={slot:"armor",name:"Palimpsest Coat",icon:"armor",color:"#2c3a6e",def:23,sockets:2,
  desc:"Marginalia palimpsest over riveted linen, written over three times and stronger for it. DEF +23 · 2 Orb sockets."};
GEAR.marginaliaCharm={slot:"charm",name:"Marginalia Charm",icon:"charm",color:"#e8bc4e",maxHp:20,maxMp:18,atk:2,def:2,
  desc:"A thumb-sized annotation in gold and ink-glass: 'here be listening — politely.' Max HP +20, Max MP +18, ATK +2, DEF +2."};
GEAR.finalPennant={slot:"charm",name:"The Final Pennant",icon:"charm",color:"#c83a4a",maxHp:18,maxMp:14,atk:4,def:2,
  desc:"Won in the Regatta Season final, against Odessa Rusk herself, on the long margin run. Crimson and gold, argued over by two captains and every gull in the archipelago. Max HP +18, Max MP +14, ATK +4, DEF +2."};
GEAR.thirdAfternoon={slot:"charm",name:"The Third Afternoon",icon:"charm",color:"#f2b85a",maxHp:16,maxMp:16,atk:2,def:2,
  desc:"Six crew, three chapters of shore leave, every afternoon accounted for. Supper, witnessed. Max HP +16, Max MP +16, ATK +2, DEF +2."};
GEAR.thirdVerse={slot:"charm",name:"The Third Verse",icon:"charm",color:"#2a9d8f",maxHp:32,maxMp:28,atk:4,def:4,
  desc:"Not a trophy. A verse — the deep's, or something in it, answered in margin order: below, above, tide, prism, gale. It hums in five notes when the water goes still. Max HP +32, Max MP +28, ATK +4, DEF +4."};
ORBS.margin={name:"Margin Orb",color:"#2a9d8f",spell:"Postscript",mp:13,
  desc:"From the Unwritten Vault, in the margin east-northeast of everything. Slot it to cast Postscript (13 MP): an annotation lands after the argument — every foe close by is written down, slowed, and the crew mends in the margin."};
["marginfin","inkberry","postscriptPie","cargoMargin"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.margin==null)P.orbsOwned.margin=0;
SHOPS.postscript={title:"THE POSTSCRIPT",
  greet:"Hollis Fen sets out six cups before you've finished ducking the doorframe, then writes the number in a ledger margin. “Beds, broth, and a shore that wasn't here until the deep annotated it. Sit, captain — the terrace can wait its turn.”",
  entries:[{kind:"service",id:"rest",price:38,name:"Rest until morning",icon:"moon",color:"#2a9d8f",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:22,name:"Margin broth",icon:"meal",color:"#7ad8c8",desc:"Restore 38 HP. Something in it is definitely marginfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"inkberry",price:26},
           {kind:"item",id:"elixir",price:95}]};
SHOPS.willa={title:"WILLA'S CHARTS",
  greet:"Willa Sorn holds a coat up to the light and the light behaves, then annotates the hem. “Palimpsest, captain. Written over three times. Maren charts the dark, Noor lamps the dusk, I keep the margins — somebody has to mind the edges.”",
  entries:[{kind:"gear",id:"palimpsestCoat",price:1300},{kind:"gear",id:"marginaliaCharm",price:880},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:36},{kind:"sell",id:"gear",price:42}]};
SHOPS.bram={title:"BRAM TALLOW — PROVISIONS",
  greet:"Bram Tallow weighs inkberries against a brass chart-weight and finds the berries heavier, then writes it down. “Provisions, potions, annotated charts for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"inkberry",price:24},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoMargin",price:105},
           {kind:"sell",id:"marginfin",price:72},{kind:"sell",id:"vesperfin",price:62},
           {kind:"sell",id:"shell",price:34}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoMargin"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoMargin",price:215});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoMargin"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoMargin",price:205});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="postscriptPie"}))
  L.recipes.push({meal:"postscriptPie",needs:{marginfin:1,inkberry:1}});

/* ---------- geography: Marginalia, the Annotated Shore,
   east-northeast of everything, north past Vesperine where the
   ink-current runs. Page-white sand, ink-blue pools, quill pines. */
var MARGIN={x:129,y:27,rx:10.5,ry:5.2};
(function carveMarginalia(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-MARGIN.x)/MARGIN.rx,ey=(y+.5-MARGIN.y)/MARGIN.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* annotation terraces north and southeast, ink pools between */
  stamp(worldTiles,121,21,19,5,T.IGRASS);
  stamp(worldTiles,128,29,12,4,T.ISAND);
  stamp(worldTiles,118,29,5,3,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-124)/1.8,py=(y+.5-30.3)/.8;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-137)/1.6,qy=(y+.5-25.6)/.7;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  stamp(worldTiles,114,27,5,3,T.DOCK);
  stampPath(worldTiles,118,28,129,28,1.1,T.DIRT);
  stampPath(worldTiles,129,28,125,25,1,T.DIRT);
  stampPath(worldTiles,129,28,136,25,1,T.DIRT);
  stampPath(worldTiles,129,28,136,28,1,T.DIRT);
  stampPath(worldTiles,129,28,129,31,1,T.DIRT);
  stampPath(worldTiles,120,28,121,26,1,T.DIRT);
  stampPath(worldTiles,122,29,127,30,1,T.DIRT);
  stamp(worldTiles,139,24,1,7,T.ISAND); /* east causeway to the coffer */
  BUILDINGS.push(
    {x:122,y:22,w:6,h:3,wall:"#fdf6e2",roof:"#2a9d8f",roofD:"#1f7a6e",
     sign:"THE POSTSCRIPT",signBg:"#1f4a44",awning:"#e8bc4e",chimney:true,door:"#2c3a6e"},
    {x:133,y:22,w:6,h:3,wall:"#f2eef8",roof:"#2c3a6e",roofD:"#1f2a52",
     sign:"WILLA'S CHARTS",signBg:"#2c3a6e",awning:"#7ad8c8",door:"#2c3a6e",tower:true},
    {x:133,y:29,w:6,h:3,wall:"#f7ecd8",roof:"#c83a4a",roofD:"#9e2c3a",
     sign:"BRAM'S PROVISIONS",signBg:"#5e2430",awning:"#f2b85a",door:"#5e2430"});
  for(y=18;y<35;y++)for(x=110;x<148;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[119,28],[121,26],[125,25],[129,28],[136,25],[136,28],
    [129,31],[127,30],[120,27],[122,24],[140,28],[120,23],[115,26],
    [124,24],[135,27],[117,28],[117,30],[129,26],[139,25],[139,27],[139,29]];
  for(y=21;y<33;y++)for(x=119;x<141;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*4.9,y*5.3)>.82){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,margin:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=18;y<35;y++)for(x=110;x<148;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  LAMPS.push({x:123,y:28},{x:132,y:28},{x:129,y:29});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:118,y:29,barrel:true},{x:131,y:27,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:139,y:23,s:1.15,margin:true},{x:120,y:31,s:1.05,margin:true},
             {x:138,y:31,s:1.1,margin:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:118,y:26,lean:.16},{x:140,y:29,lean:-.13});
  worldSolid[26][118]=true;worldSolid[29][140]=true;
  SIGNS.push({x:120,y:26,name:"Marginalia Board",lines:[
    "MARGINALIA — THE ANNOTATED SHORE, ELEVENTH SHORE",
    "Inn and chartwright north, provisions southeast, and the Unwritten Vault below the south stones. Mind the rings: each lever turns two of them.",
    "— H. Fen, innkeeper. Visitors the deep has answered twice get the good prices. Visitors it hasn't get directions home, annotated."]});
  worldSolid[26][120]=true;
  SIGNS.push({x:127,y:31,name:"Margin Stone",lines:[
    "THE UNWRITTEN VAULT",
    "Three annotation rings keep the reliquary: outer, middle, inner. Each lever turns its ring and one neighbour. Point all three true north and take only what the margin gives back. The Redactor below keeps the blank, and the grudge."]});
  worldSolid[31][127]=true;
  worldSolid[32][129]=true;
  function reachable(tx,ty){
    var seen={},q=[[119,28]];seen["119,28"]=1;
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
  [[125,25],[136,25],[136,28],[129,31],[127,30],[140,28],[120,23],[122,24]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(119,tg[0]);cx<=Math.max(119,tg[0]);cx++)
        if(worldTiles[28][cx]!==T.SEA&&worldTiles[28][cx]!==T.SHALLOW)worldSolid[28][cx]=false;
      for(var cy=Math.min(28,tg[1]);cy<=Math.max(28,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].margin&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[32][129]=true;
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in teal ink: east-northeast of everything, north past Vesperine, the ink-current opens for crews the deep has answered twice. Marginalia holds the annotation there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint11(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Unwritten Vault, below the annotation stones --- */
var marginVaultMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[14,15],[29,15],[14,21],[29,21],[5,8],[11,8],[32,8],[38,8],[19,7],[24,7]]);
MAPS.marginvault=marginVaultMap;
MAP_TORCHES.marginvault=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Marginalia folk ---------- */
addNPC({name:"Hollis Fen",role:"Innkeeper · The Postscript",x:125,y:25,
  look:{skin:"#e8c49a",hair:"#2c3a6e",bun:true,tunic:"#2a9d8f",skirt:"#1f6e62",apron:"#fdf6e2"},
  lines:["Hollis Fen. I keep the inn, the dock ledger, and the annotation, in that order of difficulty. Six cups, captain — I count crews the way Selene counts sunsets, and write it in the margin.",
    "Mind you don't go listening at the Vault door after dark. Some guests swear the Redactor rehearses down there, erasing. I tell them it's the rings settling. Mostly I believe that."]});
addNPC({name:"Willa Sorn",role:"Chartwright · Willa's Charts",x:136,y:25,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a24",bun:true,headband:"#e8bc4e",tunic:"#2c3a6e",skirt:"#1f2a52",apron:"#f2eef8"},
  lines:["Willa Sorn. Maren charts the water her light can't reach, Noor makes the lamps that argue with the dark, and I mind the margins — the part of the chart where the next shore is already penciled in.",
    "The Annotation Blade is below, in the Vault, and no — I won't sell you a copy. Some things the rings keep. Each lever turns its ring and one neighbour; point all three true north and earn it properly."]});
addNPC({name:"Bram Tallow",role:"Provisioner & fisher · Marginalia",x:136,y:28,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#2a9d8f",tunic:"#c83a4a",pants:"#4a4238",satchel:true},
  lines:["Bram Tallow. Provisions, potions, inkberries from the terrace, and annotated charts for the trade — Ysolt in Gulvane pays ◆215 a crate and pretends she isn't excited. I write that down too.",
    "Marginfin run teal off this dock — striped like handwriting, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Rue Fen",role:"Annotation-runner · Marginalia",x:129,y:28,lantern:true,
  waypoints:[[129,28],[127,29],[129,30],[131,29]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#2a9d8f",headband:"#e8bc4e",tunic:"#f2b85a",pants:"#2c3a6e"},
  lines:["I'm Rue. I run annotations for Hollis when the light is right, which is always, because the light here has a schedule and opinions. Willa's my aunt. She says the rings are a lock the margin picks.",
    "Outer southeast, middle northeast, inner southwest — that's how the Vault rings start, every listening. Each lever turns two rings. When all three point true north, something below stands up. Don't tell Hollis I said that."]});

/* ---------- Marginalia & Vault foes and treasure (appended) ----- */
var KIND11={
  marginclamp:{hp:165,xp:96,gold:[60,96],name:"Marginclamp"},
  inkwraith:{hp:148,xp:100,gold:[64,100],name:"Ink Wraith"},
  palimpsestbrute:{hp:330,xp:136,gold:[90,136],name:"Palimpsest Brute"},
  redactor:{hp:980,xp:780,gold:[900,1100],name:"The Redactor"}
};
function addKind11(kind,map,x,y,scale){
  var base=(kind==="inkwraith"||kind==="redactor")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND11[kind].hp*(scale||1));
  return e;
}
addKind11("marginclamp","world",139,31,1.25);
addKind11("inkwraith","world",139,24,1.25);
addKind11("palimpsestbrute","world",139,28,1.4);
addKind11("inkwraith","marginvault",8,10,1.3);
addKind11("inkwraith","marginvault",35,10,1.3);
addKind11("marginclamp","marginvault",16,20,1.35);
addKind11("marginclamp","marginvault",27,20,1.35);
addKind11("palimpsestbrute","marginvault",21,13,1.5);
var marginBoss=addKind11("redactor","marginvault",21,6,2.4);
addChest("world",140,25,{gold:460},"Marginalia coffer");
addChest("world",120,23,{item:"elixir",amount:1},"Terrace cache");
addChest("marginvault",5,7,{gold:560},"Margin offering coffer");
addChest("marginvault",38,7,{gold:560},"Margin offering coffer");
addChest("marginvault",18,4,{gear:"annotationBlade"},"Annotation reliquary");
addChest("marginvault",21,3,{orb:"margin"},"The margin reliquary");
addPickup("inkberry","world",121,30,2);
addPickup("inkberry","world",124,31,2);
addPickup("potion","marginvault",12,20,1);
addPickup("tonic","marginvault",31,20,1);
addPickup("inkberry","marginvault",21,18,1);

/* ---------- landing, the ink-current gate, the doors ---------- */
LANDINGS.push({id:"marginalia",label:"Land at Marginalia",verb:"LAND",
  x:119.5,y:28.5,dir:"right",shipX:111.5,shipY:28.5,heading:Math.PI,music:.72,
  toast:"Ashore at Marginalia",sub:"Annotation terraces, ink pools, and light with footnotes."});
var _shipLocation11=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,111.5,28.5)<3)
    return"Moored at the Marginalia landing";
  return _shipLocation11();
};
var MARGIN_GATE={x:129,y:27,r:16,tier:11,name:"Marginalia",
  why:"The ink-current sets her back like a line being unwritten. East-northeast of everything the chart is blank until the deep has answered twice — the second verse annotates this shore, and only for a crew that has heard it."};
SEA_GATES.push(MARGIN_GATE);
var _updateSailing11=updateSailing;
updateSailing=function(dt){
  var gi=SEA_GATES.indexOf(MARGIN_GATE);
  if(marginUnlocked()&&gi>=0)SEA_GATES.splice(gi,1);
  if(!marginUnlocked()&&gi<0)SEA_GATES.push(MARGIN_GATE);
  _updateSailing11(dt);
  if(!marginUnlocked()){
    var dx=ship.x-MARGIN_GATE.x,dy=ship.y-MARGIN_GATE.y;
    var d=Math.sqrt(dx*dx+dy*dy);
    if(d<MARGIN_GATE.r){
      var base=Math.atan2(dy,dx),placed=false;
      for(var oi=0;oi<=20&&!placed;oi++){
        var offs=oi===0?[0]:[oi*.09,-oi*.09];
        for(var oj=0;oj<offs.length;oj++){
          var a=base+offs[oj];
          var bx=clamp(MARGIN_GATE.x+Math.cos(a)*MARGIN_GATE.r,3.5,144.5);
          var by=clamp(MARGIN_GATE.y+Math.sin(a)*MARGIN_GATE.r,14.5,120.5);
          if(!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
        }
      }
      if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
    }
  }
};
var _landAt11=landAt;
landAt=function(sp){
  if(sp.id==="marginalia"&&!marginUnlocked()){
    showDialogue("Marginalia, the Annotated Shore",[
      "The ink-current sets the Gullwing back like a line being unwritten. Somewhere east-northeast of everything there is a shore the chart politely omits — Maren's margin for it is blank, for now.",
      "“Second-verse water, captain,” Wren says. “Answer the Still Water backwards, and the deep annotates the chart itself. Not before.”"]);
    return;
  }
  _landAt11(sp);
  if(sp.id==="marginalia")setTimeout(function(){
    if(!flag("marginVisited")){
      setFlag("marginVisited");gainXp(40,P.x,P.y);
      toast("MARGINALIA — ELEVENTH SHORE","An inn, a chartwright, provisions, and the Unwritten Vault below.",6200);
      scene([
        {who:"Marginalia, the Annotated Shore",text:"Annotation terraces holding the light in teal and gold, ink pools holding the sky upside down, inkberries on the terrace wall — and below the south stones, a door the margin keeps knocking on, politely, since the chart came back annotated."},
        {who:"Ser Briony Hart",text:"East-northeast of everything, north past Vesperine, exactly where the annotation said. Dawn shore, dusk shore — and now the margin shore, captain. The chart is learning its own edges."},
        {who:"Wren Halloway",text:"Eleven shores. Eleven. And this one only exists because the deep wrote in our margin. Together, as always. Eat before the dungeon — this shore's rule travels with footnotes."}],
        function(){updateObjective()});
    }
  },750);
};
function enterMarginVault(){
  if(!marginUnlocked()){
    showDialogue("The Unwritten Vault",[
      "The door below the south stones is shut the way a margin shuts — gradually, and then completely. This is second-verse water, captain: answer the Still Water backwards, and the annotation will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="marginvault";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(784,.9,"sine",.1,1568);
    if(!flag("enteredMarginVault")){
      setFlag("enteredMarginVault");gainXp(36,P.x,P.y);
      toast("THE UNWRITTEN VAULT","Three annotation rings, ink-bright water, and a Redactor keeping the blank.",6000);
      setTimeout(function(){scene([
        {who:"The Unwritten Vault",text:"A hall below the terrace, three great rings turning slowly in still air — outer, middle, inner, none of them pointing north — and at the far end, a teal brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Three rings, captain, and each lever turns its ring and one neighbour: outer with middle, middle with inner, inner against outer. Point all three true north and the reliquary opens. So does the Redactor. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles in the margin. Because the dawn and dusk ones were getting predictable. Together, as always — and mind the water. The water minds back, in ink."}])},700);
    }else toast("The Unwritten Vault","The rings have rearranged themselves. Politely, but in the margin.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitMarginVault(){
  fadeSwap(function(){
    P.map="world";P.x=129.5;P.y=30.8;P.dir="down";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Marginalia's terraces hold the light once, above water this time.");
    setMusicLevel(.72);updateObjective();
  });
}
/* the three annotation rings: each lever turns its ring and one
   neighbour. They begin outer-southeast, middle-northeast,
   inner-southwest; the pattern is solvable in seven turns, and
   the lever by the door resets the annotation. */
var RING_NAMES=["outer","middle","inner"];
var RING_POINTS=["north","northeast","east","southeast","south","southwest","west","northwest"];
var RING_START=[3,1,6]; /* southeast, northeast, southwest */
var RING_MOVES=[[1,1,0],[0,1,1],[1,0,7]];
function ringState(){
  var s=P.q.talk["#marginRings"];
  if(s==null||s<0||s>511)return RING_START.slice();
  s=Math.round(s);
  return[s%8,Math.floor(s/8)%8,Math.floor(s/64)%8];
}
function setRingState(r){
  setNum("#marginRings",r[0]+8*r[1]+64*r[2]);
}
function ringLine(r){
  return"Outer "+RING_POINTS[r[0]]+" · middle "+RING_POINTS[r[1]]+
    " · inner "+RING_POINTS[r[2]];
}
function turnRing(i){
  if(flag("ringsDone")){
    showDialogue("The three rings",["All three rings point true north, and the annotation braids through them companionably now. The margin, for once, is settled."]);
    return;
  }
  var r=ringState();
  for(var j=0;j<3;j++)r[j]=(r[j]+RING_MOVES[i][j])%8;
  setRingState(r);
  tone([392,587,784][i],1.3,"sine",.12);noiseSfx(.35,.05,1500);
  spawnBurst(22.5,20.5,["#e8bc4e","#2a9d8f","#2c3a6e"][i],26,2.2,.95,.09,-1.2);
  if(!(r[0]===0&&r[1]===0&&r[2]===0)){
    toast("The "+RING_NAMES[i]+" lever turns two rings",
      ringLine(r)+". All three true north opens the margin.",4600);
    updateObjective();
    return;
  }
  setFlag("ringsDone");gainXp(110,P.x,P.y);SFX.level();
  [392,587,784,1046].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Unwritten Vault",text:"Outer. Middle. Inner. The three rings settle true north, the still air braids through them in one whole annotation — and the teal brightness at the far end of the hall stands up with it, redactor-straight."},
    {who:"The Redactor",text:"WHO WRITES. WHO ANNOTATES THE CREW OF THE GULLWING. WHO COMES INTO THE INSIDE OF THE MARGIN—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in three rings! Captain — together, like always! The annotation reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE REDACTOR","Stand true, captain. Mind the ink.",6400)});
}
/* the annotation door between the dusk shore and the margin shore:
   the current carries the Gullwing with the crew, so no one is
   ever stranded on either side of the footnote */
function portalToMarginalia(){
  if(!marginUnlocked()){
    showDialogue("The Annotated Shore",[
      "The teal light in the annotation stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a second verse.",
      "Answer the Still Water backwards, captain, and sail the ink-current east-northeast past Vesperine. Then the margin will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=129.5;P.y=28.5;P.dir="down";clickTarget=null;
    ship.x=111.5;ship.y=28.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(784,1.1,"sine",.12,1568);
    if(!flag("marginVisited"))setFlag("marginVisited");
    toast("Marginalia, the Annotated Shore","The terraces were listening for you, specifically. In the margin, now.");
    setMusicLevel(.72);updateObjective();
  });
}
function portalToVesperine11(){
  if(!flag("vesperVisited")){
    showDialogue("The Listening Between",[
      "The violet light in the annotation stones leans toward a shore the chart shows now: Vesperine, tenth shore, south past the ink-current.",
      "Sail the dusk current there first, captain — Cindermere, then the Between. After that, dusk and margin will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=134.5;P.y=56.5;P.dir="down";clickTarget=null;
    ship.x=118.5;ship.y=56.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(659,1.1,"sine",.12,1318);
    toast("Vesperine, the Listening Between","Dusk and margin keep a door between them, captain.");
    setMusicLevel(.7);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:129.5,y:31.5,r:2.4,label:"Enter the Unwritten Vault",verb:"ENTER",fn:enterMarginVault},
  {map:"marginvault",x:22.5,y:30.4,r:2.4,label:"Climb back to Marginalia",verb:"LEAVE",fn:exitMarginVault},
  {map:"marginvault",x:22.5,y:24.5,r:2,label:"Read the margin tablet",verb:"READ",fn:function(){
    showDialogue("Margin Tablet",["'WE KEPT THE MARGIN IN RINGS SO THE SHORE WOULD REMEMBER THE LAST ANNOTATION. EACH LEVER TURNS ITS RING AND ONE NEIGHBOUR; POINT ALL THREE TRUE NORTH AND TAKE ONLY WHAT THE MARGIN GIVES BACK.'",
      "Underneath, in an annotation-runner's careful hand: '— it hums at the edges. — R.F.'"]);}},
  {map:"marginvault",x:19.5,y:27.5,r:2.2,label:"Reset the three rings' annotation",verb:"RESET",fn:function(){
    if(flag("ringsDone")){
      showDialogue("The three rings",["All three point true north. The lever, wisely, declines to restart a settled annotation."]);
      return;
    }
    setRingState(RING_START);
    SFX.blip();tone(392,.8,"sine",.1,784);
    toast("The rings reset","Outer southeast, middle northeast, inner southwest — the annotation, from the top.",4600);
    updateObjective();
  }},
  {map:"world",x:120.5,y:24.5,r:2.3,label:"Step through to the Listening Between",verb:"STEP IN",fn:portalToVesperine11},
  {map:"world",x:142.5,y:56.5,r:2.3,label:"Step through to the Annotated Shore",verb:"STEP IN",fn:portalToMarginalia},
  {map:"world",x:115.5,y:26.5,r:2.3,label:"Fish from the Marginalia dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:114,y:26.5,zone:"margin",label:"Fish from the Marginalia dock"})}},
  {map:"world",x:127.5,y:30.5,r:2.3,label:"Cook at the Marginalia terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Marginalia terrace fire")}},
  {map:"world",x:120.5,y:27.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Marginalia",
      L.cargo?L.cargo.lines().concat(["Annotated Charts — buy ◆105 from Bram Tallow, sell ◆215 to Ysolt in Gulvane, ◆205 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Annotated Charts — buy ◆105 from Bram Tallow, sell ◆215 to Ysolt in Gulvane, ◆205 to Corin at Vaelmere."]);}});
["outer","middle","inner"].forEach(function(name,i){
  staticInteract.push({map:"marginvault",x:17.5+i*5,y:21.5,r:2.3,
    label:"Turn the "+name+" ring lever",verb:"TURN",
    fn:function(){turnRing(i)}});
});
clearPoint11(120.5,27.5);clearPoint11(127.5,30.5);clearPoint11(120.5,24.5);
clearPoint11(142.5,56.5);clearPoint11(115.5,26.5);
L.marginUnlocked=marginUnlocked;
L.marginGate=MARGIN_GATE;
L.ringState=ringState;
L.ringLine=ringLine;
L.turnRing=turnRing;
L.enterMarginVault=enterMarginVault;
L.portalToMarginalia=portalToMarginalia;
L.kind11=KIND11;
})();
