/* Leviathan game script 012 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION III — Frostmere Reach, the fourth
   berth, the great chart, ships at sea, day & night, deck banter =====
   A layer over the proven core and Expansion II, in the same manner:
   extend the data, wrap the behaviour, break nothing that playtested
   well. LEV2 save codes from earlier voyages load unchanged; the new
   fields default in. — W. */
(function(){
"use strict";
var Q=function(){return P.q};
function aff2(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function hasOrb2(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function npcNamed(name){return npcs.filter(function(n){return n.name===name})[0]}
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function crewCount(){return 1+(P.wrenJoined?1:0)+(P.marenJoined?1:0)+(P.q.tovaJoined?1:0)}
function frostUnlocked(){
  return P.shipTier>=3&&(P.enteredDeep||hasOrb2("umbral")||P.q.finale||P.q.visitedFrost);
}

/* ---------- new goods ---------- */
ITEMS.rimeberry={name:"Rimeberry",icon:"herb",color:"#a8e2f8",
  desc:"Restores 16 HP and 8 MP. Frostmere berries, picked frozen and eaten thawing — sweet, then cold, then sweet again.",
  use:function(){var a=healPlayer(16),b=restoreMp(8);return a||b}};
P.inv.rimeberry=P.inv.rimeberry||0;
GEAR.rimeblade={slot:"weapon",name:"Rimeglass Blade",icon:"sword",color:"#b8f2ff",atk:16,sockets:3,
  desc:"Sea-ice and bell-metal folded together in Rimewatch. It rings a half-note colder than the Choirblade. ATK +16 · 3 Orb sockets."};
GEAR.rimecoat={slot:"armor",name:"Frostwarden Coat",icon:"armor",color:"#7ab8d8",def:9,sockets:2,
  desc:"Layered wool, oiled canvas, and a lining of something that was once a sail and remembers weather. DEF +9 · 2 Orb sockets."};
GEAR.auroracharm={slot:"charm",name:"Aurora Charm",icon:"charm",color:"#8af5c8",maxHp:12,maxMp:8,
  desc:"A sliver of sky-fire caught in glass by a Rimewatch smith who will not say how. Max HP +12, Max MP +8."};
ORBS.aurora={name:"Aurora Orb",color:"#8af5c8",spell:"Aurora Lance",mp:6,
  desc:"Slot into weapon or armor to cast Aurora Lance (6 MP): a spear of sky-fire that slows what it strikes and mends you a little for every true hit."};
P.orbsOwned.aurora=P.orbsOwned.aurora||0;
SHOPS.rimewatch={title:"RIMEWATCH TRADING POST",
  greet:"Hallvard Skerry counts your fingers for frostbite before he counts your gold. “All ten. Good. Trade, then.”",
  entries:[{kind:"gear",id:"rimecoat",price:340},{kind:"gear",id:"auroracharm",price:260},
           {kind:"item",id:"rimeberry",price:28},{kind:"item",id:"elixir",price:80},
           {kind:"item",id:"potion",price:18},{kind:"sell",id:"shell",price:30},
           {kind:"sell",id:"gear",price:34}]};

/* ---------- geography: Frostmere Reach, east-southeast beyond the Crown ---------- */
var FROST={x:126,y:97,rx:14,ry:10};
(function carveFrostmere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-FROST.x)/FROST.rx,ey=(y+.5-FROST.y)/FROST.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* the frozen lake, southeast of the settlement */
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var lx=(x+.5-131)/4.6,ly=(y+.5-103)/2.9;
    if(lx*lx+ly*ly<1)worldTiles[y][x]=T.SHALLOW;
  }
  stamp(worldTiles,111,94,5,4,T.DOCK);                 /* west landing */
  stampPath(worldTiles,115,96,122,96,1.1,T.DIRT);
  stampPath(worldTiles,122,96,126,93,1.1,T.DIRT);
  stampPath(worldTiles,126,93,126,90,1,T.DIRT);        /* to the vault door */
  stampPath(worldTiles,122,96,124,101,1,T.DIRT);       /* south brazier */
  stampPath(worldTiles,126,93,133,95,1,T.DIRT);        /* east shore */
  stampPath(worldTiles,133,95,136,98,1,T.DIRT);
  stampPath(worldTiles,136,98,135,101,1,T.DIRT);       /* frozen coffer */
  stampPath(worldTiles,126,90,121,88,1,T.DIRT);        /* rimewatch cache */
  BUILDINGS.push(
    {x:118,y:91,w:8,h:6,wall:"#eef4f8",roof:"#4a7ab8",roofD:"#35609a",
     sign:"RIMEWATCH TRADING POST",signBg:"#2e4a72",awning:"#7ab8d8",chimney:true,door:"#3a5a7a"},
    {x:128,y:91,w:7,h:6,wall:"#f7ecd8",roof:"#8a5a3a",roofD:"#6e4630",
     sign:"SKERRY SMITHY",signBg:"#5e3a26",chimney:true,door:"#5e4630"});
  for(y=84;y<112;y++)for(x=108;x<144;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  BUILDINGS.slice(-2).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  /* frost pines, kept off the paths and clearings */
  var keepClear=[[115,96],[117,98],[122,96],[124,99],[126,93],[126,90],[120,99],
    [131,95],[124,101],[119,89],[133,101],[116,92],[129,99],[122,102]];
  for(y=88;y<107;y++)for(x=114;x<140;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*3.9)>.66){
      TREES.push({x:x,y:y,pine:true,s:.95+hash2(y,x)*.4,frost:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=86;y<110;y++)for(x=110;x<142;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  LAMPS.push({x:116,y:95},{x:122,y:95},{x:126,y:94},{x:131,y:94},{x:124,y:100});
  LAMPS.slice(-5).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:117,y:94,barrel:true},{x:127,y:98,barrel:false},{x:132,y:96,barrel:true});
  CRATES.slice(-3).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:120,y:103,s:1.3,frost:true},{x:136,y:99,s:1.4,frost:true},
             {x:118,y:89,s:1.1,frost:true},{x:134,y:90,s:1.2,frost:true});
  ROCKS.slice(-4).forEach(function(r){worldSolid[r.y][r.x]=true});
  SIGNS.push({x:116,y:97,name:"Frostmere Board",lines:[
    "FROSTMERE REACH — RIMEWATCH",
    "Trading post and smithy east, the Thawing Vault below the north stones, braziers on the dock road. Mind the rime current going home; it minds you.",
    "— H. Skerry. Visitors with all ten fingers get the good prices."]});
  worldSolid[97][116]=true;
  SIGNS.push({x:125,y:90,name:"Vault Stones",lines:[
    "THE THAWING VAULT",
    "Four stones keep the door: ice, tide, bell, aurora — the order the sky taught the shore. Sound them true below, and take only what the thaw gives back."]});
  worldSolid[90][125]=true;
  worldSolid[89][126]=true;                            /* vault door (interact) */
  /* self-healing reachability from the landing, as in the Whisperwood */
  function reachable(tx,ty){
    var seen={},q=[[115,96]];seen["115,96"]=1;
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
  [[122,96],[126,90],[124,101],[119,89],[131,95],[117,98]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(115,tg[0]);cx<=Math.max(115,tg[0]);cx++)
        if(worldTiles[96][cx]!==T.SEA&&worldTiles[96][cx]!==T.SHALLOW)worldSolid[96][cx]=false;
      for(var cy=Math.min(96,tg[1]);cy<=Math.max(96,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].frost&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[89][126]=true;
})();
/* harbor board learns the new shore, in-world */
if(SIGNS[2])SIGNS[2].lines.push(
  "— Later hand, same board: past the Crown the rime current runs cold. Ships that have heard the Deep may try for Frostmere Reach, east-southeast. Chart's in your menu, captain. Press C.");

/* ---------- the Thawing Vault ---------- */
MAPS.vault=makeCavern(40,30,
  [[16,23,8,6],[11,13,18,9],[3,5,11,8],[26,5,11,8],[16,2,8,7],
   [19,20,2,4],[7,11,2,5],[7,15,5,2],[30,11,2,5],[28,15,5,2],[19,7,2,7]],
  [[11,17,18,1,T.DWATER],[19,17,2,1,T.BRIDGE],[16,3,8,2,T.DWATER],[19,3,2,2,T.BRIDGE]],
  [[14,14],[25,14],[14,20],[25,20],[5,7],[11,7],[28,7],[34,7]]);
MAP_TORCHES.vault=[[17,24],[22,24],[12,14],[27,14],[12,20],[27,20],[4,6],[12,6],[27,6],[35,6],[17,3],[22,3]];

/* ---------- Frostmere folk ---------- */
addNPC({name:"Tova Renn",role:"Rime-runner · Frostmere Reach",x:117,y:98,lantern:true,
  look:{skin:"#e8c8a8",hair:"#d8e4ea",bun:true,headband:"#4a7ab8",tunic:"#4a7ab8",pants:"#3a4a5e",cloak:"#eef4f8",satchel:true},
  lines:["Tova Renn. I run the rime channel when it lets me, and mend nets when it doesn't. You're the Gullwing's captain — the aurora spelled your lanterns out last night. It does that. Nobody knows why.",
    "My skiff's ice-locked in the south cove, and the channel home is freezing shut behind you, captain. The three braziers on the dock road melt it open — dock, north, south. Light them and I'll owe you a berth's worth of gratitude."]});
addNPC({name:"Hallvard Skerry",role:"Trader · Rimewatch",x:122,y:98,action:"shop:rimewatch",
  look:{skin:"#d8a878",hair:"#8a8a92",hat:"#3a4a5e",tunic:"#5e6e7e",pants:"#4a4238",cloak:"#3a4a5e"},
  lines:["Hallvard Skerry. Trading post's mine, smithy's my sister's, and the cold belongs to nobody, which is why it's winning.",
    "Rimeberries, elixirs, a Frostwarden coat that has outlived three owners politely. Shells and brass gears I buy glad. What'll it be, captain?"]});
addNPC({name:"Mira Skerry",role:"Smith · Rimewatch",x:131,y:98,
  look:{skin:"#c98f66",hair:"#2a2118",headband:"#e0654f",tunic:"#8a5a3a",pants:"#4a3826",satchel:true},
  lines:["Mira Skerry. I fold sea-ice into bell-metal and the metal complains in a higher key than usual. Rimeglass, we call it.",
    "The vault below the north stones keeps the best of it — a blade, and an Orb the color of the sky catching fire politely. Four stones guard it: ice, tide, bell, aurora. In that order, captain. The sky taught the shore, and the shore taught me."]});
var tovaNPC=npcNamed("Tova Renn");

/* ---------- Frostmere foes & treasure (appended: old save indices hold) ---------- */
var FROST_KIND={
  frostclamp:{hp:72,xp:30,gold:[18,34],name:"Frostclamp"},
  rimewraith:{hp:66,xp:36,gold:[22,40],name:"Rime Wraith"},
  icebrute:{hp:140,xp:52,gold:[34,58],name:"Iceback Brute"}
};
function addFrost(kind,map,x,y,scale){
  var base=kind==="rimewraith"?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(FROST_KIND[kind].hp*(scale||1));
  return e;
}
addFrost("frostclamp","world",120,102,1.1);
addFrost("frostclamp","world",133,101,1.15);
addFrost("rimewraith","world",129,89,1.1);
addFrost("icebrute","world",135,94,1.3);
addFrost("frostclamp","vault",24,15,1.2);
addFrost("rimewraith","vault",8,9,1.2);
addFrost("rimewraith","vault",32,9,1.2);
addFrost("icebrute","vault",19,10,1.35);
addChest("world",121,88,{item:"elixir",amount:1},"Rimewatch cache");
addChest("world",135,101,{gold:160},"Frozen coffer");
addChest("vault",8,7,{gear:"rimeblade"},"Rimeglass reliquary");
addChest("vault",31,7,{gold:220},"Thaw-offering coffer");
addChest("vault",19,3,{orb:"aurora"},"Aurora reliquary");
addPickup("rimeberry","world",121,100,2);
addPickup("rimeberry","world",128,100,2);
addPickup("potion","vault",12,20,1);
addPickup("tonic","vault",27,20,1);

/* ---------- landing, braziers, vault door & rune stones ---------- */
LANDINGS.push({id:"frostmere",label:"Land on Frostmere Reach",verb:"LAND",
  x:115.5,y:95.5,dir:"right",shipX:109.5,shipY:95.5,heading:Math.PI,music:.58,
  toast:"Ashore on Frostmere Reach",sub:"Rimewatch smoke, frozen lake, and the sky rehearsing its colors."});
var _shipLocation3=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,109.5,95.5)<3)
    return"Moored at the Frostmere Reach landing";
  return _shipLocation3();
};
function joinTova(){
  if(P.q.tovaJoined)return;
  P.q.tovaJoined=true;placeFollowers();SFX.level();
  toast("TOVA RENN JOINS THE CREW","Rime-runner of Frostmere. The party is four — a full crew at last.",6000);
  gainXp(18,P.x,P.y);updateObjective();updateHUD();
}
var BRAZIERS=[
  {id:"dock",x:116.5,y:93.5,label:"Light the dock brazier"},
  {id:"north",x:124.5,y:89.5,label:"Light the north brazier"},
  {id:"south",x:124.5,y:102.5,label:"Light the south brazier"}];
function lightBrazier(b){
  if(P.q.braziers.indexOf(b.id)>=0){
    showDialogue("The "+b.id+" brazier",["It burns steady and blue at the edges, melting a slow halo in the rime. The channel remembers being open water."]);
    return;
  }
  P.q.braziers.push(b.id);
  tone(392,1.2,"sine",.12,587);noiseSfx(.5,.08,700);
  spawnBurst(b.x,b.y-1,"#f2a85a",34,2.4,1,.1,-1.6);
  if(P.q.braziers.length<3){
    toast("Brazier lit ("+P.q.braziers.length+" / 3)",
      "Steam rises off the channel ice. "+(3-P.q.braziers.length)+" more, captain.",4200);
    updateObjective();return;
  }
  gainXp(24,P.x,P.y);
  scene([
    {who:"Frostmere Reach",text:"Dock, north, south — three fires braid their smoke over the rime, and somewhere south a skiff cracks free of the ice with a sound like a held note letting go."},
    {who:"Tova Renn",text:"There she goes. And there goes my excuse to stay. Captain — I run channels nobody else will, I shoot straight, and your Gullwing handles like she's listening for a fourth pair of hands."},
    {who:"Wren Halloway",text:"Four of us. A full crew. Captain, say yes before the aurora changes its mind."},
    {who:"Tova Renn",text:"Take me aboard and Frostmere sails with you. The vault, the rime current, the sky on fire — I'll chart the cold the way Maren charts the dark.",choice:[
      {label:"“Welcome aboard, rime-runner. The fourth berth is yours.”",
       effect:function(){aff2("Tova Renn",2);return["She grins and shoulders a pack that was, like Maren's, already packed. “Then let's go and see what the cold is keeping.”"]}},
      {label:"Maren: “I chart the dark. You chart the cold. Deal?”",
       effect:function(){aff2("Tova Renn",2);aff2("Maren Quill",1);return["“Deal.” Tova shakes Maren's hand, then Wren's, then yours — a treaty in three parts. “Full crew, captain. The sea just got smaller.”"]}},
      {label:"“Are you sure? We sail toward humming things.”",
       effect:function(){aff2("Tova Renn",1);return["“Captain, I live under a sky that catches fire politely. Humming things are practically home.” She picks up her lantern. “Aboard, then.”"]}}]}],
    function(){joinTova()});
}
function enterVault(){
  fadeSwap(function(){
    P.map="vault";P.x=19.5;P.y=27.5;P.dir="up";clickTarget=null;placeFollowers();
    if(P.q.frost<1){
      P.q.frost=1;gainXp(14,P.x,P.y);
      toast("THE THAWING VAULT","Ice in the stone, water in the dark, and four stones keeping time.",5600);
      setTimeout(function(){scene([
        {who:"Tova Renn",text:"Ice, tide, bell, aurora — the order the sky taught the shore. Sound the four stones true, captain, and the reliquary opens. Mira will pretend she isn't jealous."},
        {who:"Wren Halloway",text:"Puzzles in the cold. Because the warm ones were getting predictable. Together, as always."}])},700);
    }else toast("The Thawing Vault","The ice has rearranged itself. Politely, but coldly.");
    setMusicLevel(.38);updateObjective();
  });
}
function exitVault(){
  fadeSwap(function(){
    P.map="world";P.x=126.5;P.y=90.8;P.dir="down";clickTarget=null;placeFollowers();
    toast("Back under the rehearsing sky");setMusicLevel(.58);updateObjective();
  });
}
var RUNES=[
  {id:"ice",x:6.5,y:12.5,color:"#b8f2ff",note:523,label:"Sound the ice stone",name:"the ice stone"},
  {id:"tide",x:33.5,y:12.5,color:"#3aa8d8",note:392,label:"Sound the tide stone",name:"the tide stone"},
  {id:"bell",x:13.5,y:20.5,color:"#f2cd72",note:330,label:"Sound the bell stone",name:"the bell stone"},
  {id:"aurora",x:26.5,y:20.5,color:"#8af5c8",note:659,label:"Sound the aurora stone",name:"the aurora stone"}];
var RUNE_ORDER=["ice","tide","bell","aurora"];
function soundRune(r){
  if(P.q.vaultDone){
    showDialogue("The rune stones",["Ice, tide, bell, aurora — the four notes still hang in the vault air, braided and faintly green at the edges."]);
    return;
  }
  tone(r.note,1.6,"sine",.15);tone(r.note*2,1,"sine",.05,null,.03);
  spawnBurst(r.x,r.y-1,r.color,28,2.2,1,.09,-1);
  P.q.vault.push(r.id);
  if(r.id!==RUNE_ORDER[P.q.vault.length-1]){
    P.q.vault=[];
    showDialogue("The rune stones",["The notes clash and freeze mid-air. Ice first, then tide, then bell, then aurora — the order the sky taught the shore. Begin again, captain."]);
    return;
  }
  if(P.q.vault.length<4){
    toast("A true note ("+P.q.vault.length+" / 4)","The vault is thawing. "+(4-P.q.vault.length)+" more.",3600);
    return;
  }
  P.q.vaultDone=true;gainXp(36,P.x,P.y);SFX.level();
  scene([
    {who:"The Thawing Vault",text:"Ice. Tide. Bell. Aurora. The four notes braid, the frozen channel in the sanctum cracks along a seam of green light, and the Aurora reliquary sighs open."},
    {who:"Tova Renn",text:"There it is, captain. Sky-fire in a stone. Mira folded a blade to match it, west room — take both, and let's see what the deep makes of a full crew in full colors."}],
    function(){updateObjective();toast("THE VAULT THAWS","The Aurora Orb and the Rimeglass Blade are yours to claim.",5600)});
}
staticInteract.push(
  {map:"world",x:126.5,y:89.8,r:2.3,label:"Enter the Thawing Vault",verb:"ENTER",fn:enterVault},
  {map:"vault",x:19.5,y:28.6,r:2.2,label:"Climb back to Frostmere",verb:"LEAVE",fn:exitVault},
  {map:"vault",x:20.5,y:6,r:2,label:"Read the thaw tablet",verb:"READ",fn:function(){
    showDialogue("Thaw Tablet",["'WE KEPT THE SKY'S FIRE IN STONE SO THE SHORE WOULD REMEMBER SUMMER. ICE, TIDE, BELL, AURORA. SOUND THEM TRUE AND TAKE ONLY WHAT THE THAW GIVES BACK.'",
      "Underneath, in a smith's careful hand: '— it hums green and gold. — M.S.'"]);}}
);
BRAZIERS.forEach(function(b){
  staticInteract.push({map:"world",x:b.x,y:b.y,r:2.2,label:b.label,verb:"LIGHT",
    fn:function(){lightBrazier(b)}});
});
RUNES.forEach(function(r){
  staticInteract.push({map:"vault",x:r.x,y:r.y,r:2.3,label:r.label,verb:"SOUND",
    fn:function(){soundRune(r)}});
});
})();
