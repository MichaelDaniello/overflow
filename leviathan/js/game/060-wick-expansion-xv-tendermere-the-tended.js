/* Leviathan game script 060 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XV — Tendermere, the Tended
   Shore, the fifteenth shore, in the middle sea south of
   Gulvane between home and the east light: whatever the sixth
   verse left tended, tended into hearth terraces and orchard
   rows; the Hearthward Deep and its seven hearths; crew shore
   leave, chapter six; crew personal quests, fifth chapters,
   resolving here; a fourth rematch season against the whole
   rival roster; and the seventh verse of the Still Water.
   Canon held: what is tended is not a conquest either, and
   Leviathan is still the name sailors give the deep, rumored,
   not proven — answered, never killed. All new state rides in
   P.q.talk / P.q.scenes / items / gear / orbs, so LEV2 save
   codes carry it and old codes load unchanged. Chest and
   pickup indices are appended, never moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff15(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function hasOrb15(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
var L=window.LEVIATHAN;
function ngCycle15(){return L.ngCycle?L.ngCycle():0}
/* Tendermere is charted only once the deep has answered six
   times: whatever the crew left tended in the sixth verse has
   had a tide to become a place — in home waters, of all places */
function tendermereUnlocked(){
  return flag("tendermereVisited")||flag("stillVerse6Met");
}

/* ---------- new goods: hearthfin & hearthapple, a tended
   supper, seventh-hearth gear, keepsakes, cargo, Hearth Orb - */
function mealUse15(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The tended shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.hearthfin={name:"Hearthfin",icon:"fish",color:"#e87a3a",
  desc:"A copper-red fish from Tendermere's dock, warm to the touch and smug about it. Bake it into a supper with hearthapple, or sell it to Nessa Cole."};
ITEMS.hearthapple={name:"Hearthapple",icon:"herb",color:"#d84a3a",
  desc:"Tendermere orchard fruit, red as a kept hearth, grown where the sixth verse was left tended. A cooking ingredient — it keeps, beautifully, and declines to hurry."};
ITEMS.hearthSupper={name:"Tended Supper",icon:"meal",color:"#e87a3a",
  desc:"Restores 165 HP and 64 MP. ATK +14, DEF +12 for 5 minutes. Mabel Thorne writes the recipe once, in pencil, and serves it exactly as it was tended.",
  use:mealUse15(165,64,14,12,5,"Tended Supper")};
ITEMS.cargoTendermere={name:"Tended Charts",color:"#f7c98a",icon:"shell",
  desc:"Cargo. Tendermere charts of shores that exist, drawn once and left tended, hearth and all. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.seventhHearthBlade={slot:"weapon",name:"Seventh Hearth Blade",icon:"sword",color:"#e87a3a",atk:56,sockets:3,
  desc:"The Hearthward Deep's own blade, kept for whoever wakes the seven hearths. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom — and everything still tended around them. ATK +56 · 3 Orb sockets."};
GEAR.tendermereCoat={slot:"armor",name:"Tendermere Coat",icon:"armor",color:"#b85a2e",def:32,sockets:2,
  desc:"Tendermere orchard-cloth over riveted linen, tended and stronger for being kept warm. DEF +32 · 2 Orb sockets."};
GEAR.tendermereCharm={slot:"charm",name:"Tendermere Charm",icon:"charm",color:"#f7c98a",maxHp:28,maxMp:26,atk:2,def:2,
  desc:"A thumb-sized hearth in copper glass and gold: 'here be listening — tended, on purpose.' Max HP +28, Max MP +26, ATK +2, DEF +2."};
GEAR.sixthAfternoon={slot:"charm",name:"The Sixth Afternoon",icon:"charm",color:"#f7d98a",maxHp:24,maxMp:24,atk:3,def:3,
  desc:"Six berths, six chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +24, Max MP +24, ATK +3, DEF +3."};
GEAR.fourthSeasonPennant={slot:"charm",name:"The Fourth Season Pennant",icon:"charm",color:"#e87a3a",maxHp:28,maxMp:24,atk:5,def:3,
  desc:"Won against every rival on the board a fourth time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +28, Max MP +24, ATK +5, DEF +3."};
GEAR.fifthChapter={slot:"charm",name:"The Fifth Chapter",icon:"charm",color:"#f2a84a",maxHp:24,maxMp:24,atk:3,def:3,
  desc:"Six berths, five chapters of personal matters, every choice landed kindly. Together, as always. Max HP +24, Max MP +24, ATK +3, DEF +3."};
GEAR.wrenHearth={slot:"charm",name:"Wren's Hearth",icon:"charm",color:"#3aa8d8",maxHp:18,maxMp:16,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, and a hearth — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +18, Max MP +16, ATK +2, DEF +2."};
GEAR.marenHearthAtlas={slot:"charm",name:"Maren's Tended Atlas",icon:"charm",color:"#7ad8a8",maxHp:16,maxMp:22,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, and one tended shore in home waters — charted from inside, with crew. Max HP +16, Max MP +22, ATK +2, DEF +2."};
GEAR.tovaHearthSpring={slot:"charm",name:"Tova's Hearth-Spring",icon:"charm",color:"#b8f2ff",maxHp:22,maxMp:14,atk:2,def:3,
  desc:"Warmth carried home from a tended shore, for Frostmere and for the crew. Max HP +22, Max MP +14, ATK +2, DEF +3."};
GEAR.brionyHearthStandard={slot:"charm",name:"Briony's Hearth Standard",icon:"charm",color:"#f2c85a",maxHp:20,maxMp:16,atk:3,def:2,
  desc:"Announced on a tended shore, in seven hearths and one whole chord: herself, at last, among her crew. Max HP +20, Max MP +16, ATK +3, DEF +2."};
GEAR.odessaHearthBerth={slot:"charm",name:"Odessa's Hearth Berth",icon:"charm",color:"#c83a4a",maxHp:18,maxMp:18,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, and a hearth kept for two ships — one weather, tended. Max HP +18, Max MP +18, ATK +3, DEF +2."};
GEAR.seventhVerse={slot:"charm",name:"The Seventh Verse",icon:"charm",color:"#e87a3a",maxHp:48,maxMp:44,atk:6,def:6,
  desc:"Not a trophy. A verse — four notes answered in tended order, and the rest left tended, on purpose. It hums in four notes when the water goes still, and keeps the tending to itself. Max HP +48, Max MP +44, ATK +6, DEF +6."};
ORBS.hearth={name:"Hearth Orb",color:"#e87a3a",spell:"Seventh Hearth",mp:17,
  desc:"Slot it to cast Seventh Hearth (17 MP): everything left tended warms at once — every foe close by is seared and slowed, and the crew mends in the warmth."};
["hearthfin","hearthapple","hearthSupper","cargoTendermere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.hearth==null)P.orbsOwned.hearth=0;
SHOPS.sixthVerseInn={title:"THE SIXTH VERSE",
  greet:"Mabel Thorne sets out six cups, counts them, and leaves the count tended in case Odessa is ashore. “Beds, broth, and a shore the deep left tended. Sit, captain — the hearths can wait their turn.”",
  entries:[{kind:"service",id:"rest",price:55,name:"Rest until morning",icon:"moon",color:"#e87a3a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:30,name:"Hearthapple broth",icon:"meal",color:"#f7c98a",desc:"Restore 56 HP. Something in it is definitely hearthfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"hearthapple",price:34},
           {kind:"item",id:"elixir",price:115}]};
SHOPS.hearthwrightsBothy={title:"THE HEARTHWRIGHT'S BOTHY",
  greet:"Tobin Ash holds a coat up to the light and the light warms through it. “Orchard-cloth, captain. Tended, never hurried. Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, and I keep what all of them left tended.”",
  entries:[{kind:"gear",id:"tendermereCoat",price:1950},{kind:"gear",id:"tendermereCharm",price:1280},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:44},{kind:"sell",id:"gear",price:50}]};
SHOPS.nessa={title:"NESSA COLE — PROVISIONS",
  greet:"Nessa Cole weighs hearthapples against a brass chart-weight, finds the apples heavier, and leaves the ledger tended. “Provisions, potions, tended charts for the trade, and orchard gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"hearthapple",price:32},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoTendermere",price:145},
           {kind:"sell",id:"hearthfin",price:98},{kind:"sell",id:"seedfin",price:92},
           {kind:"sell",id:"shell",price:42}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoTendermere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoTendermere",price:285});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoTendermere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoTendermere",price:275});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="hearthSupper"}))
  L.recipes.push({meal:"hearthSupper",needs:{hearthfin:1,hearthapple:1}});

/* ---------- geography: Tendermere, the Tended Shore, in the
   middle sea south of Gulvane between home and the east light,
   where the sixth verse's answer had a tide to be tended into
   a place. Hearth terraces, orchard rows, steam pools, copper
   roofs. The ellipse is kept clear of the mainland shore, of
   Lantern Rock west water, and of Vharune's north shore. ----- */
var TENDER={x:72,y:72,rx:9,ry:4.6};
(function carveTendermere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-TENDER.x)/TENDER.rx,ey=(y+.5-TENDER.y)/TENDER.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* hearth terraces north, orchard rows southeast and southwest */
  stamp(worldTiles,65,68,15,4,T.IGRASS);
  stamp(worldTiles,74,73,8,4,T.ISAND);
  stamp(worldTiles,64,73,6,4,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-79)/1.5,py=(y+.5-70.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-67)/1.3,qy=(y+.5-75.2)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[75][67]=T.ISAND; /* pool edge */
  stamp(worldTiles,61,71,4,3,T.DOCK);
  stampPath(worldTiles,64,72,72,72,1.1,T.DIRT);
  stampPath(worldTiles,72,72,69,71,1,T.DIRT);
  stampPath(worldTiles,72,72,78,71,1,T.DIRT);
  stampPath(worldTiles,72,72,77,73,1,T.DIRT);
  stampPath(worldTiles,72,72,72,75,1,T.DIRT);
  stampPath(worldTiles,72,72,80,72,1,T.DIRT);
  stampPath(worldTiles,64,72,67,75,1,T.DIRT);
  BUILDINGS.push(
    {x:66,y:68,w:6,h:3,wall:"#fff6e8",roof:"#b85a2e",roofD:"#8a3f1e",
     sign:"THE SIXTH VERSE",signBg:"#6e2e14",awning:"#f7c98a",chimney:true,door:"#6e2e14"},
    {x:75,y:68,w:6,h:3,wall:"#f7ecd8",roof:"#2a7a6e",roofD:"#1f5e54",
     sign:"THE HEARTHWRIGHT'S BOTHY",signBg:"#1f4e46",awning:"#f7c98a",door:"#1f4e46",tower:true},
    {x:75,y:74,w:6,h:3,wall:"#fdf0dc",roof:"#d84a3a",roofD:"#a83228",
     sign:"NESSA'S PROVISIONS",signBg:"#7a241c",awning:"#e87a3a",door:"#7a241c"});
  for(y=65;y<79;y++)for(x=58;x<88;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[64,72],[69,71],[78,71],[76,73],[72,72],[72,75],[80,72],
    [69,74],[68,71],[63,72],[70,71],[68,72],[76,71],[81,74],[73,74],
    [80,73],[65,70],[65,74],[67,75],[71,71],[79,72],[65,74],[66,75],
    [71,73],[68,72],[76,71],[79,75],[73,74],[80,71]];
  for(y=68;y<77;y++)for(x=64;x<82;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,tendermere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=65;y<79;y++)for(x=58;x<88;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:71,y:71},{x:79,y:72},{x:72,y:74});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:65,y:73,barrel:true},{x:80,y:75,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:80,y:69,s:1.1,tendermere:true},{x:64,y:70,s:1,tendermere:true},
             {x:81,y:73,s:1.05,tendermere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:64,y:74,lean:.16},{x:80,y:71,lean:-.13});
  worldSolid[74][64]=true;worldSolid[71][80]=true;
  SIGNS.push({x:68,y:71,name:"Tendermere Board",lines:[
    "TENDERMERE — THE TENDED SHORE, FIFTEENTH SHORE",
    "Inn and hearthwright's bothy north, provisions southeast, and the Hearthward Deep below the south stones. Mind the hearths: touching one warms it and cools both its neighbors. All seven blazing opens the Deep.",
    "— M. Thorne, innkeeper. Visitors the deep has answered six times get the good prices. Visitors it hasn't get directions home, tended."]});
  worldSolid[71][68]=true;
  SIGNS.push({x:70,y:75,name:"Hearth Stone",lines:[
    "THE HEARTHWARD DEEP",
    "Seven hearths keep the reliquary. Touching a hearth warms it one stage — cold to ember to blazing to cold again — and cools both its neighbors one stage. Wake all seven blazing at once — Ember swears once, leave, twice, once, leave, twice, once — and take only what the tended shore gives back. The Hearthkeeper below keeps the seventh hearth, and the grudge."]});
  worldSolid[75][70]=true;
  worldSolid[75][72]=true;
  function reachable(tx,ty){
    var seen={},q=[[64,72]];seen["64,72"]=1;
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
  [[69,71],[78,71],[76,73],[72,72],[72,75],[80,72],[69,74],[68,72],[81,74]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(64,tg[0]);cx<=Math.max(64,tg[0]);cx++)
        if(worldTiles[72][cx]!==T.SEA&&worldTiles[72][cx]!==T.SHALLOW)worldSolid[72][cx]=false;
      for(var cy=Math.min(72,tg[1]);cy<=Math.max(72,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].tendermere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[75][72]=true;
  worldSolid[71][68]=true;
  worldSolid[75][70]=true;
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in copper ink: in the middle sea south of here, between home and the east light, the tended current opens for crews the deep has answered six times. Tendermere keeps its hearths there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint15(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Hearthward Deep, below the hearth stones ---- */
var hearthwardMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[14,15],[29,15],[14,21],[29,21],[5,8],[11,8],[32,8],[38,8],[19,7],[24,7]]);
MAPS.hearthward=hearthwardMap;
MAP_TORCHES.hearthward=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Tendermere folk ---------- */
addNPC({name:"Mabel Thorne",role:"Innkeeper · The Sixth Verse",x:69,y:71,
  look:{skin:"#e8c49a",hair:"#6e3a1e",bun:true,tunic:"#e87a3a",skirt:"#b85a2e",apron:"#fff6e8"},
  lines:["Mabel Thorne. I keep the inn, the dock ledger, and the sixth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Hazel counts cups, and leave the count tended.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Hearthkeeper rehearses down there, tending. I tell them it's the hearths settling. Mostly I believe that."]});
addNPC({name:"Tobin Ash",role:"Hearthwright · The Hearthwright's Bothy",x:78,y:71,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a24",bun:true,headband:"#f7c98a",tunic:"#2a7a6e",skirt:"#1f5e54",apron:"#f7ecd8"},
  lines:["Tobin Ash. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom — and I keep everything all five of them left tended. Somebody has to mind what warms.",
    "The Seventh Hearth Blade is below, in the Deep, and no — I won't sell you a copy. Some things the hearths keep. Touch one, warm it, cool its neighbors. Earn it properly."]});
addNPC({name:"Nessa Cole",role:"Provisioner & fisher · Tendermere",x:76.5,y:73.5,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#e87a3a",tunic:"#d84a3a",pants:"#4a4238",satchel:true},
  lines:["Nessa Cole. Provisions, potions, hearthapples from the orchard, and tended charts for the trade — Ysolt in Gulvane pays ◆285 a crate and pretends she isn't excited. I leave that in the ledger tended. She is excited.",
    "Hearthfin run copper-red off this dock — warm to the touch, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Ember Thorne",role:"Hearth-runner · Tendermere",x:72,y:72.5,lantern:true,
  waypoints:[[72,72],[70,72],[72,73],[74,72]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#e87a3a",headband:"#f7c98a",tunic:"#f7d98a",pants:"#6e2e14"},
  lines:["I'm Ember. I run hearth errands for Mabel when the light is right, which is always, because the light here has a schedule and no gardener. Tobin is my uncle. He says the hearths are a lock the tended shore picks.",
    "Ember, blazing, ember, cold, blazing, ember, cold — that's how they stand, every listening. Touch west once, leave west-middle, middle twice, center once, leave east-middle, east-near twice, east once, any order, and all seven blaze at once. When they do, something below stands up. Don't tell Mabel I said that."]});

/* ---------- Tendermere & Deep foes and treasure (appended) -- */
var KIND15={
  hearthclamp:{hp:225,xp:130,gold:[86,130],name:"Hearthclamp"},
  hearthwraith:{hp:205,xp:134,gold:[90,134],name:"Hearth Wraith"},
  hearthbrute:{hp:450,xp:176,gold:[124,176],name:"Tendermere Brute"},
  hearthkeeper:{hp:1420,xp:1100,gold:[1350,1620],name:"The Hearthkeeper"}
};
function addKind15(kind,map,x,y,scale){
  var base=(kind==="hearthwraith"||kind==="hearthkeeper")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND15[kind].hp*(scale||1));
  return e;
}
addKind15("hearthclamp","world",65,69,1.25);
addKind15("hearthwraith","world",80,69,1.25);
addKind15("hearthbrute","world",80,75,1.4);
addKind15("hearthwraith","hearthward",8,10,1.3);
addKind15("hearthwraith","hearthward",35,10,1.3);
addKind15("hearthclamp","hearthward",16,20,1.35);
addKind15("hearthclamp","hearthward",27,20,1.35);
addKind15("hearthbrute","hearthward",21,13,1.5);
var tendermereBoss=addKind15("hearthkeeper","hearthward",21,6,2.4);
addChest("world",81,69,{gold:680},"Tendermere coffer");
addChest("world",65,75,{item:"elixir",amount:1},"Orchard cache");
addChest("hearthward",5,7,{gold:760},"Hearth offering coffer");
addChest("hearthward",38,7,{gold:760},"Hearth offering coffer");
addChest("hearthward",18,4,{gear:"seventhHearthBlade"},"Hearth reliquary");
addChest("hearthward",21,3,{orb:"hearth"},"The hearth reliquary");
addPickup("hearthapple","world",67,73,2);
addPickup("hearthapple","world",79,72,2);
addPickup("potion","hearthward",12,20,1);
addPickup("tonic","hearthward",31,20,1);
addPickup("hearthapple","hearthward",21,18,1);

/* ---------- landing, the tended-current gate, doors --------- */
LANDINGS.push({id:"tendermere",label:"Land at Tendermere",verb:"LAND",
  x:64.5,y:72.5,dir:"right",shipX:57.5,shipY:73.5,heading:Math.PI,music:.8,
  toast:"Ashore at Tendermere",sub:"Hearth terraces, orchard rows, and light left tended."});
var _shipLocation15=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,57.5,73.5)<3)
    return"Moored at the Tendermere landing";
  return _shipLocation15();
};
/* the tended current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Lantern and Vharune roads open
   north and south of it, so no earlier voyage is ever fenced */
var TENDER_GATE={x:72,y:72,rx:10.2,ry:6.2,tier:15,name:"Tendermere",
  why:"The tended current sets her back like a hearth being kept. In the middle sea the chart is blank until the deep has answered six times — the sixth verse leaves this shore tended, and only for a crew that has heard it."};
var _updateSailing15=updateSailing;
updateSailing=function(dt){
  _updateSailing15(dt);
  if(tendermereUnlocked()||(window.__shoreUp&&!__shoreUp("tendermere"))||P.mode!=="sail")return;
  var dx=(ship.x-TENDER_GATE.x)/TENDER_GATE.rx;
  var dy=(ship.y-TENDER_GATE.y)/TENDER_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-TENDER_GATE.y,ship.x-TENDER_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(TENDER_GATE.x+Math.cos(a)*TENDER_GATE.rx,3.5,144.5);
      var by=clamp(TENDER_GATE.y+Math.sin(a)*TENDER_GATE.ry,55.5,120.5);
      var ex=(bx-TENDER_GATE.x)/TENDER_GATE.rx,ey=(by-TENDER_GATE.y)/TENDER_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt15=landAt;
landAt=function(sp){
  if(sp.id==="tendermere"&&!tendermereUnlocked()){
    showDialogue("Tendermere, the Tended Shore",[
      "The tended current sets the Gullwing back like a hearth being kept. Somewhere in the middle sea there is a shore the chart politely omits — Maren's tended margin for it is blank, for now.",
      "“Sixth-verse water, captain,” Wren says. “Answer the Still Water in growing order, and whatever we leave tended becomes a place. Not before.”"]);
    return;
  }
  _landAt15(sp);
  if(sp.id==="tendermere")setTimeout(function(){
    if(!flag("tendermereVisited")){
      setFlag("tendermereVisited");gainXp(56,P.x,P.y);
      toast("TENDERMERE — FIFTEENTH SHORE","An inn, a hearthwright's bothy, provisions, and the Hearthward Deep below.",6200);
      scene([
        {who:"Tendermere, the Tended Shore",text:"Hearth terraces holding the light in copper and gold, steam pools holding the sky the right way up for once, hearthapples on the orchard wall — and below the south stones, a door the tended shore keeps knocking on, politely, since the sixth verse came back with something left tended."},
        {who:"Ser Briony Hart",text:"In the middle sea, between home and the east light, exactly where the tending said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore — and now the tended shore, captain, in home waters. The chart is learning to keep a hearth."},
        {who:"Wren Halloway",text:"Fifteen shores. Fifteen. And this one only exists because the deep asked us what we would tend, and waited for the answer to become a place — close enough to home to see the harbor light. Together, as always. Eat before the dungeon — this shore's rule travels tended."}],
        function(){updateObjective()});
    }
  },750);
};
function enterHearthward(){
  if(!tendermereUnlocked()){
    showDialogue("The Hearthward Deep",[
      "The door below the south stones is shut the way a hearth shuts — gradually, and then completely. This is sixth-verse water, captain: answer the Still Water in growing order, and the tended shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="hearthward";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(880,.9,"sine",.1,1760);
    if(!flag("enteredHearthward")){
      setFlag("enteredHearthward");gainXp(52,P.x,P.y);
      toast("THE HEARTHWARD DEEP","Seven hearths, copper water, and a Hearthkeeper keeping the seventh.",6000);
      setTimeout(function(){scene([
        {who:"The Hearthward Deep",text:"A hall below the terrace, seven great hearths standing in still air — ember, blazing, ember, cold, blazing, ember, cold — and at the far end, a copper brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Seven hearths, captain, and a herald's warning for them: touching one warms it and cools both its neighbors, cold to ember to blazing to cold again. All seven blazing opens the reliquary. So does the Hearthkeeper. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the tended shore. Because the growing ones were getting predictable. Together, as always — and mind the water. The water minds back, in copper."}])},700);
    }else toast("The Hearthward Deep","The hearths have rearranged themselves. Politely, but tended.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitHearthward(){
  fadeSwap(function(){
    P.map="world";P.x=72.5;P.y=74.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Tendermere's terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the seven hearths: touching one warms it one stage and cools
   both its neighbors one stage — cold (0) to ember (1) to
   blazing (2) to cold again. They begin ember, blazing, ember,
   cold, blazing, ember, cold; touching west once, leaving
   west-middle, middle twice, center once, leaving east-middle,
   east-near twice, east once, in any order, blazes all seven.
   The lever by the door resets the seventh hearth. State rides
   q.talk as two base-3 numbers, so save codes carry it whole
   under the sanitizer's ceiling. */
var HEARTHS=[
  {id:"west",name:"west",color:"#e87a3a",freq:392,x:10.5},
  {id:"westmid",name:"west-middle",color:"#f2b84a",freq:494,x:14},
  {id:"middle",name:"middle",color:"#d84a3a",freq:587,x:17.5},
  {id:"center",name:"center",color:"#f7c98a",freq:784,x:21},
  {id:"eastmid",name:"east-middle",color:"#2a9d8f",freq:1046,x:24.5},
  {id:"eastnear",name:"east-near",color:"#f7d98a",freq:1318,x:28},
  {id:"east",name:"east",color:"#b85a2e",freq:98,x:31.5}];
var HEARTH_START_STAGES=[1,2,1,0,2,1,0];
function hearthEncode(stages){
  var a=0,b=0,i;
  for(i=3;i>=0;i--)a=a*3+stages[i];
  for(i=6;i>=4;i--)b=b*3+stages[i];
  return[a,b];
}
var HEARTH_START=hearthEncode(HEARTH_START_STAGES);
function hearthStages(){
  var a=P.q.talk["#hearthsA"],b=P.q.talk["#hearthsB"];
  if(a==null||a<0||a>80)a=HEARTH_START[0];
  if(b==null||b<0||b>26)b=HEARTH_START[1];
  a=Math.round(a);b=Math.round(b);
  var out=[],i;
  for(i=0;i<4;i++){out.push(a%3);a=Math.floor(a/3)}
  for(i=0;i<3;i++){out.push(b%3);b=Math.floor(b/3)}
  return out;
}
function setHearthStages(stages){
  var v=hearthEncode(stages);
  setNum("#hearthsA",v[0]);setNum("#hearthsB",v[1]);
}
var HEARTH_STAGE_NAMES=["cold","ember","blazing"];
function hearthLine(stages){
  return HEARTHS.map(function(h,i){
    return h.name+" "+HEARTH_STAGE_NAMES[stages[i]];
  }).join(" · ");
}
function hearthsBlazing(stages){
  return stages.every(function(s){return s===2});
}
function touchHearth(i){
  if(flag("hearthsDone")){
    showDialogue("The seven hearths",["All seven blaze, and the tended shore braids through them companionably now. The seventh hearth, for once, is settled — tended, on purpose."]);
    return;
  }
  var stages=hearthStages();
  stages[i]=(stages[i]+1)%3;
  [i-1,i+1].forEach(function(j){
    if(j>=0&&j<7)stages[j]=(stages[j]+2)%3;
  });
  setHearthStages(stages);
  tone(HEARTHS[i].freq,1.3,"sine",.12);noiseSfx(.35,.05,1200);
  spawnBurst(HEARTHS[i].x,20.5,HEARTHS[i].color,26,2.2,.95,.09,-1.2);
  if(!hearthsBlazing(stages)){
    var lit=stages.filter(function(s){return s===2}).length;
    toast("The "+HEARTHS[i].name+" hearth warms",
      hearthLine(stages)+". "+lit+" / 7 blazing. Touching a hearth cools its neighbors.",
      4800);
    updateObjective();
    return;
  }
  setFlag("hearthsDone");gainXp(150,P.x,P.y);SFX.level();
  [392,494,587,784,1046,1318,98].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Hearthward Deep",text:"West. West-middle. Middle. Center. East-middle. East-near. East. The seven hearths blaze all at once, the still air braids through them in one whole seventh hearth — and the copper brightness at the far end of the hall stands up with it, hearthkeeper-straight."},
    {who:"The Hearthkeeper",text:"WHO TENDS. WHO LEAVES THE CREW OF THE GULLWING UNKEPT. WHO COMES INTO THE INSIDE OF THE SEVENTH HEARTH—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in seven hearths! Captain — together, like always! The hearth reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE HEARTHKEEPER","Stand true, captain. Mind the warmth.",6400)});
}
/* the tended door between the growing shore and the tended
   shore: the current carries the Gullwing with the crew, so no
   one is ever stranded on either side of the hearth */
function portalToTendermere(){
  if(!tendermereUnlocked()){
    showDialogue("The Tended Shore",[
      "The copper light in the hearth stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a sixth verse.",
      "Answer the Still Water in growing order, captain, and sail the tended current in the middle sea. Then the hearth will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=64.5;P.y=72.5;P.dir="right";clickTarget=null;
    ship.x=57.5;ship.y=73.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(880,1.1,"sine",.12,1760);
    if(!flag("tendermereVisited"))setFlag("tendermereVisited");
    toast("Tendermere, the Tended Shore","The terraces were listening for you, specifically. In the warmth, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToBloomfall15(){
  if(!flag("bloomfallVisited")&&!flag("stillVerse5Met")){
    showDialogue("The Growing Shore",[
      "The gold-green light in the hearth stones leans toward a shore the chart shows now: Bloomfall, fourteenth shore, south of Remainder past the growing current.",
      "Sail there first, captain — answer the fifth verse, then the growing current south of Remainder. After that, bloom and hearth will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=124.5;P.y=41.5;P.dir="right";clickTarget=null;
    ship.x=117.5;ship.y=42.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(784,1.1,"sine",.12,1568);
    toast("Bloomfall, the Growing Shore","Bloom and hearth keep a door between them, captain.");
    setMusicLevel(.78);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:72.5,y:75.5,r:2.4,label:"Enter the Hearthward Deep",verb:"ENTER",fn:enterHearthward},
  {map:"hearthward",x:22.5,y:30.4,r:2.4,label:"Climb back to Tendermere",verb:"LEAVE",fn:exitHearthward},
  {map:"hearthward",x:22.5,y:24.5,r:2,label:"Read the hearth tablet",verb:"READ",fn:function(){
    showDialogue("Hearth Tablet",["'WE KEPT THE WARMTH IN HEARTHS SO THE SHORE WOULD REMEMBER WHAT THE SIXTH VERSE LEFT TENDED. TOUCHING A HEARTH WARMS IT AND COOLS BOTH ITS NEIGHBORS. ALL SEVEN BLAZING OPENS THE DEEP. TAKE ONLY WHAT THE TENDED SHORE GIVES BACK.'",
      "Underneath, in a hearth-runner's careful hand: '— once, leave, twice, once, leave, twice, once, any order. it hums at the edges, tended. — E.T.'"]);}},
  {map:"hearthward",x:19.5,y:27.5,r:2.2,label:"Reset the seven hearths' seventh hearth",verb:"RESET",fn:function(){
    if(flag("hearthsDone")){
      showDialogue("The seven hearths",["All seven blaze. The lever, wisely, declines to restart a settled seventh hearth."]);
      return;
    }
    setNum("#hearthsA",HEARTH_START[0]);setNum("#hearthsB",HEARTH_START[1]);
    SFX.blip();tone(392,.8,"sine",.1,784);
    toast("The hearths reset","Ember, blazing, ember, cold, blazing, ember, cold — the seventh hearth, from the top.",4600);
    updateObjective();
  }},
  {map:"world",x:80.5,y:72.5,r:2.3,label:"Step through to the Growing Shore",verb:"STEP IN",fn:portalToBloomfall15},
  {map:"world",x:137.5,y:44.5,r:2.3,label:"Step through to the Tended Shore",verb:"STEP IN",fn:portalToTendermere},
  {map:"world",x:63.5,y:72.5,r:2.3,label:"Fish from the Tendermere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:60,y:72.5,zone:"tendermere",label:"Fish from the Tendermere dock"})}},
  {map:"world",x:69.5,y:74.5,r:2.3,label:"Cook at the Tendermere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Tendermere terrace fire")}},
  {map:"world",x:68.5,y:71.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Tendermere",
      L.cargo?L.cargo.lines().concat(["Tended Charts — buy ◆145 from Nessa Cole, sell ◆285 to Ysolt in Gulvane, ◆275 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Tended Charts — buy ◆145 from Nessa Cole, sell ◆285 to Ysolt in Gulvane, ◆275 to Corin at Vaelmere."]);}});
HEARTHS.forEach(function(h,i){
  staticInteract.push({map:"hearthward",x:h.x,y:21.5,r:2.3,
    label:"Touch the "+h.name+" hearth",verb:"TOUCH",
    fn:function(){touchHearth(i)}});
});
clearPoint15(68.5,71.5);clearPoint15(69.5,74.5);clearPoint15(80.5,72.5);
clearPoint15(137.5,44.5);clearPoint15(63.5,72.5);
L.tendermereUnlocked=tendermereUnlocked;
L.tenderGate=TENDER_GATE;
L.hearths=HEARTHS;
L.hearthStages=hearthStages;
L.hearthLine=hearthLine;
L.touchHearth=touchHearth;
L.enterHearthward=enterHearthward;
L.portalToTendermere=portalToTendermere;
L.kind15=KIND15;
})();
