/* Leviathan game script 025 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION VII — Port Serein on the Saltglass
   Flats, the eighth shore; the Sunken Conservatory and its four prisms;
   personal quests for Wren, Maren, Tova and Briony; court intrigue at
   Castle Vaelmere; cargo trade routes between the shores; the Ladder
   Finals Festival at Gulvane pier; and a second descent, below the
   Listening Deep, now that the chord is whole. A layer over the proven
   core and Expansions II–VI, in the same manner: extend the data, wrap
   the behaviour, break nothing that playtested well. LEV2 save codes
   from earlier voyages load unchanged; every new field defaults in
   through q.scenes / q.talk / q.aff, and new items, gear and Orbs ride
   the dynamic whitelists. Chest and pickup indices are appended, never
   moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff7(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed7(name){return npcs.filter(function(n){return n.name===name})[0]}
function saltUnlocked(){return flag("heraldBoss")||flag("saltVisited")}
function hasOrb7(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}

/* ---------- new goods: glassfin & sungrape, a Serein tart, saltglass
   gear, the Prism Orb and the Leviathan Orb ---------- */
function mealUse7(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The flats approve of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.glassfin={name:"Glassfin",icon:"fish",color:"#b8e8e2",
  desc:"A translucent fish from Port Serein's dock, striped with light. Bake it in a tart with sungrape, or sell it to Odo Brine."};
ITEMS.sungrape={name:"Sungrape",icon:"herb",color:"#f2b85a",
  desc:"Saltglass garden fruit, amber and honeyed, grown in white sand under a sky with opinions. A cooking ingredient."};
ITEMS.sereinTart={name:"Serein Tart",icon:"meal",color:"#f2b85a",
  desc:"Restores 75 HP and 28 MP. ATK +7, DEF +5 for 5 minutes. Odile Serein glazes it until it holds the sunset.",
  use:mealUse7(75,28,7,5,5,"Serein Tart")};
GEAR.saltblade={slot:"weapon",name:"Saltglass Blade",icon:"sword",color:"#b8e8e2",atk:30,sockets:3,
  desc:"The Sunken Conservatory's own blade, kept for whoever raises the four prisms true. It holds dawn, noon, sea and dusk in one edge. ATK +30 · 3 Orb sockets."};
GEAR.mirageCoat={slot:"armor",name:"Mirage Coat",icon:"armor",color:"#e8d8b8",def:16,sockets:2,
  desc:"Port Serein glasscloth over riveted linen, cut for standing in bright weather and being looked at twice. DEF +16 · 2 Orb sockets."};
GEAR.prismCharm={slot:"charm",name:"Prism Charm",icon:"charm",color:"#b8e8e2",maxHp:14,maxMp:12,atk:2,
  desc:"A thumb-sized prism of Saltglass, warm at noon. Max HP +14, Max MP +12, ATK +2."};
GEAR.chordCharm={slot:"charm",name:"Listener's Heart",icon:"charm",color:"#9a7ae8",maxHp:20,maxMp:16,atk:3,def:2,
  desc:"Kept below the Listening Deep for whoever sounds the whole chord — tide, gale, the note below G, and prism light. Max HP +20, Max MP +16, ATK +3, DEF +2."};
GEAR.wrenCompass={slot:"charm",name:"Wren's Compass",icon:"charm",color:"#e8bc4e",maxHp:8,maxMp:8,
  desc:"It points at G, at home, and at Wren, in that order of reliability. Max HP +8, Max MP +8."};
ORBS.prism={name:"Prism Orb",color:"#b8e8e2",spell:"Prism Lance",mp:9,
  desc:"Slot into weapon or armor to cast Prism Lance (9 MP): a spear of split light that strikes every foe in a line ahead of you."};
ORBS.leviathan={name:"Leviathan Orb",color:"#6a5ae8",spell:"Leviathan's Answer",mp:12,
  desc:"The rarest Orb of all, from below the Listening Deep. Slot it to cast Leviathan's Answer (12 MP): the whole chord, rung at once, over every foe close by — and the crew mended in the ringing."};
["glassfin","sungrape","sereinTart"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.prism==null)P.orbsOwned.prism=0;
if(P.orbsOwned.leviathan==null)P.orbsOwned.leviathan=0;
SHOPS.mirageMug={title:"THE MIRAGE & MUG",
  greet:"Odile Serein sets out five glasses before you've finished ducking the doorframe. “Beds, broth, and a sunset that holds still. Sit, captain — the flats can wait their turn.”",
  entries:[{kind:"service",id:"rest",price:28,name:"Rest until morning",icon:"moon",color:"#f2d98a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:16,name:"Serein broth",icon:"meal",color:"#e8b88a",desc:"Restore 28 HP. Something in it is definitely glassfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"sungrape",price:20},
           {kind:"item",id:"elixir",price:95}]};
SHOPS.lume={title:"LUME GLASSWORKS",
  greet:"Cressida Lume holds a coat up to the light and the light behaves. “Saltglass, captain. It has stood in bright weather for three hundred years and looks like it meant to.”",
  entries:[{kind:"gear",id:"mirageCoat",price:820},{kind:"gear",id:"prismCharm",price:580},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:32},{kind:"sell",id:"gear",price:38}]};
SHOPS.anouk={title:"ANOUK'S PROVISIONS",
  greet:"Anouk Ferre weighs sungrapes against a brass prism and finds the grapes heavier. “Provisions, potions, and flats gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"sungrape",price:18},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"sell",id:"glassfin",price:52},{kind:"sell",id:"crownfin",price:50},
           {kind:"sell",id:"shell",price:30}]};
SHOPS.odo={title:"ODO BRINE — FISH & LADDER",
  greet:"Odo Brine mends a net with his teeth and one eyebrow raised. “Glassfin off this dock, captain, clear as a held note. The ladder boards keep the rungs; the finals festival keeps the pier. Climb if you dare.”",
  entries:[{kind:"item",id:"rod",price:40},
           {kind:"sell",id:"glassfin",price:56},{kind:"sell",id:"crownfin",price:52},
           {kind:"sell",id:"gloomfish",price:58},{kind:"sell",id:"gullfish",price:125},
           {kind:"sell",id:"shell",price:30}]};
if(window.LEVIATHAN.recipes&&!window.LEVIATHAN.recipes.some(function(r){return r.meal==="sereinTart"}))
  window.LEVIATHAN.recipes.push({meal:"sereinTart",needs:{glassfin:1,sungrape:1}});

/* ---------- cargo trade goods: buy where they are made, sell where
   they are wanted. The hold carries twelve crates, no more — Tomas
   measured it twice and Wren measured Tomas. ---------- */
var CARGO={
  cargoSalt:{name:"Crate of Harbor Salt",color:"#f2ecd8",buyShop:"item",buy:30,
    desc:"Cargo. Gulvane harbor salt, white as a sail. Ondine sells it cheap; Sefra on Vharune and Anouk at Port Serein pay well. Hold space: 1 crate."},
  cargoBell:{name:"Bell-Brass Ingots",color:"#d8b878",buyShop:"anselm",buy:70,
    desc:"Cargo. Vharune bell-brass, still warm from Anselm's foundry. Corin at Vaelmere and Cressida at Port Serein pay well. Hold space: 1 crate."},
  cargoRime:{name:"Rimeglass Shards",color:"#b8f2ff",buyShop:"rimewatch",buy:80,
    desc:"Cargo. Frostmere rimeglass, cold as the channel it crossed. Sanna at Galehaven and Cressida at Port Serein pay well. Hold space: 1 crate."},
  cargoPepper:{name:"Emberpepper Crate",color:"#e0452f",buyShop:"juna",buy:45,
    desc:"Cargo. Cindermere emberpeppers, sweet first, then the mountain says hello. Iseult at Vaelmere and Anouk at Port Serein pay well. Hold space: 1 crate."},
  cargoPlum:{name:"Stormplum Crate",color:"#7a6ac8",buyShop:"squall",buy:50,
    desc:"Cargo. Galehaven stormplums, tart, then sweet, then briefly electric. Maud at Vaelmere and Anouk at Port Serein pay well. Hold space: 1 crate."},
  cargoVael:{name:"Vaelberry Crate",color:"#a83a5e",buyShop:"iseult",buy:60,
    desc:"Cargo. Vaelmere vaelberries from the castle wall. Ondine in Gulvane and Anouk at Port Serein pay well. Hold space: 1 crate."},
  cargoPrism:{name:"Prism Sand Sacks",color:"#b8e8e2",buyShop:"anouk",buy:75,
    desc:"Cargo. Saltglass prism sand, bright even in the sack. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."},
  cargoAurel:{name:"Dawnfeather Crates",color:"#ffe3a8",buyShop:"ruth",buy:85,
    desc:"Cargo. Aurelith dawnfeathers, light as held breath and warm at sunrise. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."}
};
var CARGO_SELLS={
  cargoSalt:[["sefra",55],["anouk",62]],
  cargoBell:[["corin",120],["lume",135]],
  cargoRime:[["sanna",140],["lume",150]],
  cargoPepper:[["iseult",85],["anouk",80]],
  cargoPlum:[["crownkettle",95],["anouk",90]],
  cargoVael:[["item",110],["anouk",105]],
  cargoPrism:[["magic",150],["corin",140]],
  cargoAurel:[["magic",175],["corin",165]]
};
Object.keys(CARGO).forEach(function(id){
  var c=CARGO[id];
  ITEMS[id]={name:c.name,icon:"shell",color:c.color,desc:c.desc};
  if(P.inv[id]==null)P.inv[id]=0;
  if(SHOPS[c.buyShop]&&!SHOPS[c.buyShop].entries.some(function(e){return e.kind==="item"&&e.id===id}))
    SHOPS[c.buyShop].entries.push({kind:"item",id:id,price:c.buy});
  CARGO_SELLS[id].forEach(function(s){
    if(SHOPS[s[0]]&&!SHOPS[s[0]].entries.some(function(e){return e.kind==="sell"&&e.id===id}))
      SHOPS[s[0]].entries.push({kind:"sell",id:id,price:s[1]});
  });
});
function holdCap(){return 12+6*Math.min(3,Math.max(0,Math.round(P.q.talk["#holdTier"]||0)))}
function cargoCount(){
  return Object.keys(CARGO).reduce(function(a,id){return a+(P.inv[id]||0)},0);
}
var _buyEntry7=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO[e.id]&&cargoCount()>=holdCap()){
    SFX.deny();
    toast("The hold is full",holdCap()+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
    return;
  }
  var before=e.kind==="sell"&&CARGO[e.id]?(P.inv[e.id]||0):0;
  _buyEntry7(e);
  if(e.kind==="sell"&&CARGO[e.id]&&before>0&&(P.inv[e.id]||0)<before){
    setNum("#cargoSold",num("#cargoSold")+1);
    setNum("#cargoProfit",num("#cargoProfit")+Math.max(0,e.price-CARGO[e.id].buy));
    if(num("#cargoSold")===1)
      toast("First cargo sold","Buy where it is made, sell where it is wanted. The chart is a market now, captain.",5600);
    updateObjective();
  }
  if(e.kind==="item"&&CARGO[e.id])updateObjective();
};
var _renderShop7=renderShop;
renderShop=function(){
  _renderShop7();
  var who={item:"Ondine",sefra:"Sefra",anselm:"Anselm",rimewatch:"Hallvard",
    juna:"Juna",squall:"Petter",iseult:"Iseult",anouk:"Anouk",lume:"Cressida",
    odo:"Odo",corin:"Corin",sanna:"Sanna",crownkettle:"Maud",magic:"Ysolt"}[currentShop];
  if(!who||who==="Ondine")return;
  var body=$("shopBody");if(!body)return;
  var walker=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);
  var node;
  while((node=walker.nextNode())){
    if(node.nodeValue.indexOf("Ondine pays")>=0)
      node.nodeValue=node.nodeValue.split("Ondine pays").join(who+" pays");
  }
};
function tradeLines(){
  var lines=["Buy where it is made, sell where it is wanted. The Gullwing's hold carries "+holdCap()+
    " crates — she is holding "+cargoCount()+" now. Cargo sold on the voyage: "+num("#cargoSold")+
    ", profit over origin price: ◆"+num("#cargoProfit")+"."];
  Object.keys(CARGO).forEach(function(id){
    var c=CARGO[id];
    lines.push(c.name+" — buy ◆"+c.buy+" at "+c.buyShop+", sell "+
      CARGO_SELLS[id].map(function(s){return "◆"+s[1]+" at "+s[0]}).join(", ")+
      ". In the hold: "+(P.inv[id]||0)+".");
  });
  lines.push("— chalked by every harbormaster who ever watched a captain sail home empty. Trade boards stand at Gulvane pier and Port Serein dock.");
  return lines;
}

/* ---------- geography: Port Serein, south past the Hollow Crown ---------- */
var SALT={x:62,y:112,rx:11,ry:7};
(function carveSaltglass(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-SALT.x)/SALT.rx,ey=(y+.5-SALT.y)/SALT.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-67.5)/2.2,py=(y+.5-116.3)/1.2;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
  }
  stamp(worldTiles,49,110,4,4,T.DOCK);
  stampPath(worldTiles,52,111,62,111,1.1,T.DIRT);
  stampPath(worldTiles,62,111,59,109,1,T.DIRT);
  stampPath(worldTiles,62,111,67,109,1,T.DIRT);
  stampPath(worldTiles,62,112,59,113,1,T.DIRT);
  stampPath(worldTiles,62,113,62,117,1,T.DIRT);
  stampPath(worldTiles,62,112,70,112,1,T.DIRT);
  stampPath(worldTiles,62,114,66,115,1,T.DIRT);
  stampPath(worldTiles,52,111,54,109,1,T.DIRT);
  BUILDINGS.push(
    {x:56,y:106,w:6,h:3,wall:"#fff2d8",roof:"#e8a13a",roofD:"#c47f24",
     sign:"MIRAGE & MUG",signBg:"#7a4a1e",awning:"#f2b85a",chimney:true,door:"#5e3a26"},
    {x:64,y:106,w:6,h:3,wall:"#eef7f2",roof:"#2a9d8f",roofD:"#1f7a6e",
     sign:"LUME GLASSWORKS",signBg:"#1f6e62",awning:"#b8e8e2",door:"#1f6e62"},
    {x:56,y:114,w:6,h:3,wall:"#fdf0dc",roof:"#d85a7a",roofD:"#b0425e",
     sign:"ANOUK'S PROVISIONS",signBg:"#7a2c44",awning:"#d85a7a",door:"#7a3a4a"});
  for(y=104;y<124;y++)for(x=44;x<80;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[52,111],[54,109],[59,109],[67,109],[59,113],[62,111],[62,117],
    [70,112],[66,115],[51,109],[60,113],[64,112],[57,112],[68,110]];
  for(y=106;y<120;y++)for(x=52;x<74;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*4.9,y*3.7)>.78){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.5,s:.85+hash2(y,x)*.3,salt:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=104;y<124;y++)for(x=44;x<80;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  LAMPS.push({x:58,y:111},{x:66,y:111},{x:62,y:114});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:53,y:113,barrel:true},{x:65,y:113,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:54,y:116,s:1.2,salt:true},{x:71,y:110,s:1.3,salt:true},
             {x:70,y:115,s:1.1,salt:true},{x:57,y:118,s:1.1,salt:true});
  ROCKS.slice(-4).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:53,y:108,lean:.18},{x:71,y:113,lean:-.14});
  worldSolid[108][53]=true;worldSolid[113][71]=true;
  SIGNS.push({x:54,y:109,name:"Serein Board",lines:[
    "PORT SEREIN — SALTGLASS FLATS, EIGHTH SHORE",
    "Inn and glassworks north, provisions south, and the Sunken Conservatory below the south spires. Mind the prisms: dawn, noon, sea, dusk.",
    "— O. Serein, innkeeper. Visitors who can stand the brightness get the good prices. Visitors who can't get broth."]});
  worldSolid[109][54]=true;
  SIGNS.push({x:60,y:117,name:"Conservatory Stone",lines:[
    "THE SUNKEN CONSERVATORY",
    "Four prisms keep the reliquary: dawn, noon, sea, dusk — rose, gold, azure, violet. Raise them true and take only what the light gives back. The Mirage Warden below keeps the order, and the grudge."]});
  worldSolid[117][60]=true;
  worldSolid[118][62]=true;
  function reachable(tx,ty){
    var seen={},q=[[52,111]];seen["52,111"]=1;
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
  [[59,109],[67,109],[59,113],[62,117],[70,112],[51,109],[66,115]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(52,tg[0]);cx<=Math.max(52,tg[0]);cx++)
        if(worldTiles[111][cx]!==T.SEA&&worldTiles[111][cx]!==T.SHALLOW)worldSolid[111][cx]=false;
      for(var cy=Math.min(111,tg[1]);cy<=Math.max(111,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].salt&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[118][62]=true;
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board: south past the Hollow Crown, the prism current opens for crews who have silenced the Drowned Herald. Port Serein holds its brightness there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint7(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Sunken Conservatory, below the flats ---------- */
var conservatoryMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[5,8],[11,8],[32,8],[38,8],[19,7],[24,7]]);
MAPS.conservatory=conservatoryMap;
MAP_TORCHES.conservatory=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- the Listening Below, under the Listening Deep ---------- */
var belowMap=makeCavern(40,30,
  [[16,23,8,6],[11,13,18,9],[3,5,11,8],[26,5,11,8],[16,2,8,7],
   [19,20,2,4],[7,11,2,5],[7,15,5,2],[30,11,2,5],[28,15,5,2],[19,7,2,7]],
  [[11,17,18,1,T.DWATER],[19,17,2,1,T.BRIDGE],[16,3,8,2,T.DWATER],[19,3,2,2,T.BRIDGE]],
  [[14,14],[25,14],[14,20],[25,20],[5,7],[11,7],[28,7],[34,7]]);
MAPS.below=belowMap;
MAP_TORCHES.below=[[17,24],[22,24],[12,14],[27,14],[12,20],[27,20],[4,6],[12,6],[27,6],[35,6],[17,3],[22,3]];

/* ---------- Port Serein folk ---------- */
addNPC({name:"Odile Serein",role:"Innkeeper · Mirage & Mug",x:59,y:109,
  look:{skin:"#e8c49a",hair:"#8a8a92",bun:true,tunic:"#e8a13a",skirt:"#c47f24",apron:"#fff2d8"},
  lines:["Odile Serein. I keep the inn, the dock ledger, and the sunset, in that order of difficulty. Five glasses, captain — I count crews the way Hallvard counts fingers.",
    "Mind you don't go listening at the Conservatory door after dark. Some guests swear the Warden rehearses down there, in four colors. I tell them it's the light in the spires. Mostly I believe that."]});
addNPC({name:"Cressida Lume",role:"Glassblower · Lume Glassworks",x:67,y:109,lantern:true,
  look:{skin:"#f2e2cc",hair:"#2a6a7a",bun:true,headband:"#b8e8e2",tunic:"#2a9d8f",skirt:"#1f7a6e",apron:"#eef7f2"},
  lines:["Cressida Lume. I fold saltglass into bell-metal and the metal complains in a brighter key than Mira Skerry's or Sella Brand's. Sisters in trade, rivals in everything else.",
    "The Saltglass Blade is below, in the Conservatory, and no — I won't sell you a copy. Some things the prisms keep. Dawn, noon, sea, dusk. Earn it properly."]});
addNPC({name:"Anouk Ferre",role:"Provisioner · Port Serein",x:59,y:113,
  look:{skin:"#c98f66",hair:"#4a3423",bun:true,tunic:"#d85a7a",skirt:"#b0425e",apron:"#fdf0dc"},
  lines:["Anouk Ferre. Provisions, potions, sungrapes from the white garden, and flats gossip at no extra charge. Prism sand, too — Ysolt in Gulvane pays ◆150 a sack and pretends she isn't excited.",
    "Eat before the dungeon. Maud's rule, Juna's rule, Hessa's rule, Odile's rule — every shore says it because every shore is right."]});
addNPC({name:"Odo Brine",role:"Fisher · Serein dock",x:51,y:109,rod:true,
  look:{skin:"#b8895e",hair:"#1e3a4a",headband:"#f2b85a",tunic:"#2a6a7a",pants:"#4a4238",satchel:true},
  lines:["Odo Brine. I fish the dock, the mirage pool, and anywhere the light holds still long enough to lie to me. Glassfin run clear here — striped as prisms, twice as smug.",
    "The ladder boards keep the rungs, and when all four seasons are beaten the finals festival takes Gulvane pier. Five catches against every rival at once. The gulls keep score and they are merciless."]});
addNPC({name:"Pippa Lume",role:"Kite-runner · Port Serein",x:64,y:112,lantern:true,
  waypoints:[[64,112],[62,111],[60,112],[62,113]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#2a6a7a",headband:"#f2b85a",tunic:"#f2d98a",pants:"#5e4a34"},
  lines:["I'm Pippa. I run messages for Odile when the light is right, which is always, because the light here has a schedule and opinions. Cressida's my aunt. She says the prisms are a lock the sun picks.",
    "Dawn, noon, sea, dusk. Rose, gold, azure, violet. I sing it to the gulls. When all four stand true, something below stands up. Don't tell Odile I said that."]});

/* ---------- Saltglass & Below foes and treasure (appended) ---------- */
var KIND7={
  glassclamp:{hp:118,xp:66,gold:[42,68],name:"Glassclamp"},
  miragewraith:{hp:104,xp:70,gold:[44,72],name:"Mirage Wraith"},
  spirebrute:{hp:240,xp:98,gold:[64,98],name:"Spireback Brute"},
  miragewarden:{hp:640,xp:380,gold:[430,540],name:"The Mirage Warden"},
  belowwraith:{hp:120,xp:80,gold:[52,84],name:"Below Wraith"},
  deepclamp:{hp:132,xp:76,gold:[48,78],name:"Deepclamp"},
  unheard:{hp:820,xp:520,gold:[600,760],name:"The Unheard"}
};
function addKind7(kind,map,x,y,scale){
  var base=(kind==="miragewraith"||kind==="miragewarden"||
            kind==="belowwraith"||kind==="unheard")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND7[kind].hp*(scale||1));
  return e;
}
addKind7("glassclamp","world",56,118.5,1.2);
addKind7("miragewraith","world",70,116.5,1.2);
addKind7("spirebrute","world",68,118,1.35);
addKind7("miragewraith","conservatory",8,10,1.25);
addKind7("miragewraith","conservatory",35,10,1.25);
addKind7("glassclamp","conservatory",16,20,1.3);
addKind7("glassclamp","conservatory",27,20,1.3);
addKind7("spirebrute","conservatory",21,13,1.45);
var mirageBoss=addKind7("miragewarden","conservatory",21,6,2.2);
addKind7("belowwraith","below",7,9,1.3);
addKind7("belowwraith","below",32,9,1.3);
addKind7("deepclamp","below",15,19,1.35);
addKind7("deepclamp","below",24,19,1.35);
addKind7("belowwraith","below",19,12,1.4);
var unheardBoss=addKind7("unheard","below",19,5,2.4);
addChest("world",54,117,{gold:320},"Serein coffer");
addChest("world",70,114,{item:"elixir",amount:1},"Saltglass cache");
addChest("conservatory",5,7,{gold:380},"Conservatory offering coffer");
addChest("conservatory",38,7,{gold:380},"Conservatory offering coffer");
addChest("conservatory",18,4,{gear:"saltblade"},"Saltglass reliquary");
addChest("conservatory",21,3,{orb:"prism"},"Prism reliquary");
addChest("below",5,7,{gold:460},"Coin-offering coffer");
addChest("below",34,7,{gold:460},"Coin-offering coffer");
addChest("below",17,4,{gear:"chordCharm"},"Listener's reliquary");
addChest("below",19,3,{orb:"leviathan"},"The Leviathan reliquary");
addPickup("sungrape","world",65,115,2);
addPickup("sungrape","world",66,116,2);
addPickup("potion","world",52,113,1);
addPickup("potion","conservatory",12,20,1);
addPickup("tonic","conservatory",31,20,1);
addPickup("sungrape","conservatory",21,18,1);
addPickup("potion","below",12,19,1);
addPickup("tonic","below",27,19,1);
addPickup("elixir","below",19,16,1);

/* ---------- landing, the prism-current gate, the doors ---------- */
LANDINGS.push({id:"serein",label:"Land at Port Serein",verb:"LAND",
  x:52.5,y:111.5,dir:"right",shipX:46.5,shipY:111.5,heading:Math.PI,music:.7,
  toast:"Ashore at Port Serein",sub:"White sand, glass spires, and light with opinions."});
var _shipLocation7=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,46.5,111.5)<3)
    return"Moored at the Port Serein landing";
  return _shipLocation7();
};
var PRISM_GATE={x:62,y:112,r:19,tier:8,name:"Port Serein",
  why:"The prism current sets her back like light off a mirror. South past the Crown the chart is blank until the Drowned Herald has been silenced — storm, frost, ember and tide only argue a channel open for a crew that has raised the banners true."};
SEA_GATES.push(PRISM_GATE);
var _updateSailing7=updateSailing;
updateSailing=function(dt){
  var gi=SEA_GATES.indexOf(PRISM_GATE);
  if(saltUnlocked()&&gi>=0)SEA_GATES.splice(gi,1);
  if(!saltUnlocked()&&gi<0)SEA_GATES.push(PRISM_GATE);
  _updateSailing7(dt);
  if(!saltUnlocked()){
    var dx=ship.x-PRISM_GATE.x,dy=ship.y-PRISM_GATE.y;
    var d=Math.sqrt(dx*dx+dy*dy);
    if(d<PRISM_GATE.r){
      var base=Math.atan2(dy,dx),placed=false;
      for(var oi=0;oi<=20&&!placed;oi++){
        var offs=oi===0?[0]:[oi*.09,-oi*.09];
        for(var oj=0;oj<offs.length;oj++){
          var a=base+offs[oj];
          var bx=clamp(PRISM_GATE.x+Math.cos(a)*PRISM_GATE.r,3.5,144.5);
          var by=clamp(PRISM_GATE.y+Math.sin(a)*PRISM_GATE.r,55.5,120.5);
          if(!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
        }
      }
      if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
    }
  }
};
var _landAt7=landAt;
landAt=function(sp){
  _landAt7(sp);
  if(sp.id==="serein")setTimeout(function(){
    if(!flag("saltVisited")){
      setFlag("saltVisited");gainXp(28,P.x,P.y);
      toast("PORT SEREIN — EIGHTH SHORE","An inn, a glassworks, provisions, and the Sunken Conservatory below.",6200);
      scene([
        {who:"Port Serein",text:"White sand, glass spires holding the light in four colors, sungrapes on the garden wall — and below the south spires, a door the brightness keeps knocking on, politely, for three hundred years."},
        {who:"Ser Briony Hart",text:"South, past the Crown, exactly where the prism current runs. Cold shore, warm shore, storm shore, castle shore, bright shore, captain. The chart is learning light."},
        {who:"Wren Halloway",text:"Eight shores. Eight. Together, as always. And eat before the dungeon. Every shore's rule travels — this one just travels brighter."}],
        function(){updateObjective()});
    }
  },750);
};
function enterConservatory(){
  fadeSwap(function(){
    P.map="conservatory";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(659,.9,"sine",.1,1318);
    if(!flag("enteredConservatory")){
      setFlag("enteredConservatory");gainXp(24,P.x,P.y);
      toast("THE SUNKEN CONSERVATORY","Four prisms, bright water, and a Warden keeping the order.",6000);
      setTimeout(function(){scene([
        {who:"The Sunken Conservatory",text:"A hall below the flats, prisms hanging in still air — dawn, noon, sea, dusk — and at the far end, a brightness that stands the way wardens stand: waiting to be looked at."},
        {who:"Ser Briony Hart",text:"Dawn, noon, sea, dusk — rose, gold, azure, violet. Raise each prism in order, captain, and the reliquary opens. So does the Warden. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles under a bright shore. Because the castle ones were getting predictable. Together, as always — and mind the water. The water minds back, in color."}])},700);
    }else toast("The Sunken Conservatory","The prisms have rearranged themselves. Politely, but brightly.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitConservatory(){
  fadeSwap(function(){
    P.map="world";P.x=62.5;P.y=116.8;P.dir="down";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Serein's spires hold the light once, above water this time.");
    setMusicLevel(.7);updateObjective();
  });
}
var PRISMS=[
  {id:"dawn",x:6.5,y:9.5,color:"#f28ab0",note:659,label:"Raise the dawn prism",name:"the dawn prism"},
  {id:"noon",x:37.5,y:9.5,color:"#f2c85a",note:784,label:"Raise the noon prism",name:"the noon prism"},
  {id:"sea",x:13.5,y:20.5,color:"#3aa8d8",note:523,label:"Raise the sea prism",name:"the sea prism"},
  {id:"dusk",x:30.5,y:20.5,color:"#9a7ae8",note:392,label:"Raise the dusk prism",name:"the dusk prism"}];
function raisePrism(b){
  if(flag("prismsDone")){
    showDialogue("The prisms",["Dawn, noon, sea, dusk — the four prisms still stand true, and the conservatory light braids through them companionably now."]);
    return;
  }
  var step=num("#prismSeq");
  if(PRISMS[step]&&PRISMS[step].id!==b.id){
    setNum("#prismSeq",0);
    SFX.deny();tone(196,.7,"sine",.12,147);
    showDialogue("The prisms",["The light falls slack and the colors clash mid-air. Dawn, noon, sea, dusk — rose, gold, azure, violet. Begin again, captain. The Warden is patient. The Warden is always patient."]);
    updateObjective();
    return;
  }
  step++;setNum("#prismSeq",step);
  tone(b.note,1.2,"sine",.13);noiseSfx(.4,.06,1400);
  spawnBurst(b.x,b.y-1.4,b.color,26,2.2,.9,.09,-1.2);
  if(step<PRISMS.length){
    toast(b.name.charAt(0).toUpperCase()+b.name.slice(1)+" stands true",
      "Dawn, noon, sea, dusk. ("+step+" / 4 raised)",4200);
    updateObjective();
    return;
  }
  setFlag("prismsDone");gainXp(60,P.x,P.y);SFX.level();
  scene([
    {who:"The Sunken Conservatory",text:"Dawn. Noon. Sea. Dusk. The four prisms settle, the still air braids through them in one chord of light — and the brightness at the far end of the hall stands up with it, warden-straight."},
    {who:"The Mirage Warden",text:"WHO RAISES. WHO LOOKS AT THE CREW OF THE GULLWING. WHO COMES INTO THE INSIDE OF THE LIGHT—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in four colors! Captain — together, like always! The Prism reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE MIRAGE WARDEN","Stand true, captain. Mind the brightness.",6000)});
}
function descentReady(){
  return flag("deepChord")&&flag("prismBoss")&&!flag("unheardBoss");
}
function enterBelow(){
  if(!flag("deepChord")||!flag("prismBoss")){
    showDialogue("Below the Listening Deep",[
      "The dark below the sanctum is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for the whole chord, answered in prism light.",
      !flag("deepChord")?
        "Hear the listening chord whole first: every Warden silent, the four banners true, then stand in the Deep and listen.":
        "The chord is whole, but the light has not answered it yet. South past the Crown, Port Serein keeps the Prism Orb below its flats — silence the Mirage Warden, captain, then come back down."]);
    return;
  }
  fadeSwap(function(){
    P.map="below";P.x=20.5;P.y=26.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(73,1.4,"sine",.14,146);
    if(!flag("enteredBelow")){
      setFlag("enteredBelow");gainXp(40,P.x,P.y);
      toast("THE LISTENING BELOW","Below the inside of the name. The chord, from underneath.",6800);
      setTimeout(function(){scene([
        {who:"The Listening Below",text:"This is not a place either. It is the underside of a name — and the name, having answered to itself, has begun to answer to you. Four note stones wait in the dark: tide, gale, the note below G, and prism light."},
        {who:"The Listener",text:"...You hear it too, then. The part of the chord that was never heard. Sound the four notes true, little sword-bearer, and what was unheard will stand up to be announced."},
        {who:"Wren Halloway",text:"Together, as always — all five berths, eight shores, one chord. Eat before the final dungeon, captain. We did. Mostly. Sound the notes."}])},700);
    }else toast("The Listening Below","It was listening for you, specifically. In harmony, now.");
    setMusicLevel(.26);updateObjective();
  });
}
function exitBelow(){
  fadeSwap(function(){
    P.map="deep";P.x=18;P.y=8.5;P.dir="down";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back in the Listening Deep","The inside of the name, from the inside again.");
    setMusicLevel(.3);updateObjective();
  });
}
var NOTES7=[
  {id:"tide",x:6.5,y:8.5,color:"#3aa8d8",note:392,label:"Sound the tide note (G)",name:"the tide note"},
  {id:"gale",x:33.5,y:8.5,color:"#7ad8a8",note:587,label:"Sound the gale note (the bell)",name:"the gale note"},
  {id:"umbral",x:12.5,y:19.5,color:"#9a7ae8",note:196,label:"Sound the note below G",name:"the note below G"},
  {id:"prism",x:27.5,y:19.5,color:"#b8e8e2",note:784,label:"Sound the prism note",name:"the prism note"}];
function soundNote7(b){
  if(flag("notes7Done")){
    showDialogue("The note stones",["Tide, gale, below G, prism — the four notes still stand true, and the dark below the name braids through them companionably now."]);
    return;
  }
  var step=num("#note7Seq");
  if(NOTES7[step]&&NOTES7[step].id!==b.id){
    setNum("#note7Seq",0);
    SFX.deny();tone(147,.8,"sine",.12,98);
    showDialogue("The note stones",["The notes clash and the dark holds its breath again. Tide, gale, below G, prism — G, the bell, below G, and light. Begin again, captain. The Unheard is patient. It has had practice."]);
    updateObjective();
    return;
  }
  step++;setNum("#note7Seq",step);
  tone(b.note,1.6,"sine",.13);noiseSfx(.4,.05,900);
  spawnBurst(b.x,b.y-1.4,b.color,30,2.4,1,.09,-1.2);
  if(step<NOTES7.length){
    toast(b.name.charAt(0).toUpperCase()+b.name.slice(1)+" sounds true",
      "Tide, gale, below G, prism. ("+step+" / 4 sounded)",4200);
    updateObjective();
    return;
  }
  setFlag("notes7Done");gainXp(80,P.x,P.y);SFX.level();
  [98,196,392,587,784].forEach(function(f,i){tone(f,1.8,"sine",.1,null,i*.2)});
  scene([
    {who:"The Listening Below",text:"Tide. Gale. Below G. Prism. The four notes settle, the dark braids through them in one whole chord — and the part of the name that was never heard stands up with it, listening-straight."},
    {who:"The Unheard",text:"WHO SOUNDS. WHO ANNOUNCES THE CREW OF THE GULLWING. WHO COMES INTO THE UNDERSIDE OF THE CHORD—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, below the name and all! Captain — together, like always! The Leviathan reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNHEARD","Stand true, captain. Mind the silence between notes.",6400)});
}
staticInteract.push(
  {map:"world",x:62.5,y:118.5,r:2.4,label:"Enter the Sunken Conservatory",verb:"ENTER",fn:enterConservatory},
  {map:"conservatory",x:22.5,y:30.4,r:2.4,label:"Climb back to Port Serein",verb:"LEAVE",fn:exitConservatory},
  {map:"conservatory",x:22.5,y:12.5,r:2,label:"Read the conservatory tablet",verb:"READ",fn:function(){
    showDialogue("Conservatory Tablet",["'WE KEPT THE LIGHT IN PRISMS SO THE SHORE WOULD REMEMBER THE DAY. DAWN, NOON, SEA, DUSK. RAISE THEM TRUE AND TAKE ONLY WHAT THE LIGHT GIVES BACK.'",
      "Underneath, in a kite-runner's careful hand: '— it hums in color. — P.L.'"]);}},
  {map:"deep",x:18.5,y:5.5,r:2.3,label:"Descend below the Listening Deep",verb:"DESCEND",fn:enterBelow},
  {map:"below",x:20.5,y:28.4,r:2.4,label:"Step back to the Listening Deep",verb:"RETURN",fn:exitBelow},
  {map:"below",x:20.5,y:11.5,r:2,label:"Read the under-tablet",verb:"READ",fn:function(){
    showDialogue("Under-Tablet",["'WE BUILT THE STONES TO LISTEN, NOT TO WAKE. BELOW THE NAME WE KEPT THE NOTE THAT WAS NEVER HEARD, AND THE ORB THAT ANSWERS IT.'",
      "'SOUND TIDE, GALE, BELOW G, AND PRISM. TAKE ONLY WHAT THE CHORD GIVES BACK. — W.'"]);}},
  {map:"world",x:50.5,y:109.5,r:2.3,label:"Fish from the Serein dock",verb:"FISH",
   fn:function(){if(window.LEVIATHAN.startFishing)
     window.LEVIATHAN.startFishing({x:48,y:109.5,zone:"saltglass",label:"Fish from the Serein dock"})}},
  {map:"world",x:60.5,y:113.5,r:2.3,label:"Cook at the Serein garden fire",verb:"COOK",
   fn:function(){if(window.LEVIATHAN.openCooking)
     window.LEVIATHAN.openCooking("The Serein garden fire")}},
  {map:"world",x:53.5,y:110.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Port Serein",tradeLines());}},
  {map:"world",x:66.5,y:61.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Gulvane Pier",tradeLines());}});
PRISMS.forEach(function(b){
  staticInteract.push({map:"conservatory",x:b.x,y:b.y,r:2.3,label:b.label,verb:"RAISE",
    fn:function(){raisePrism(b)}});
});
NOTES7.forEach(function(b){
  staticInteract.push({map:"below",x:b.x,y:b.y,r:2.3,label:b.label,verb:"SOUND",
    fn:function(){soundNote7(b)}});
});
clearPoint7(66.5,61.5);
window.LEVIATHAN.saltUnlocked=saltUnlocked;
window.LEVIATHAN.saltGate=PRISM_GATE;
window.LEVIATHAN.prisms=PRISMS;
window.LEVIATHAN.raisePrism=raisePrism;
window.LEVIATHAN.enterConservatory=enterConservatory;
window.LEVIATHAN.enterBelow=enterBelow;
window.LEVIATHAN.descentReady=descentReady;
window.LEVIATHAN.notes7=NOTES7;
window.LEVIATHAN.soundNote7=soundNote7;
window.LEVIATHAN.cargo={goods:CARGO,sells:CARGO_SELLS,hold:cargoCount,cap:holdCap,lines:tradeLines};
window.LEVIATHAN.kind7=KIND7;
})();
