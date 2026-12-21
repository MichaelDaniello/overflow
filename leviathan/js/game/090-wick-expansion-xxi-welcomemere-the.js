/* Leviathan game script 090 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XXI — Welcomemere, the
   Shore of the Kept Welcome, the twenty-first shore, at the
   far north-east edge of the chart, beyond Somedaymere:
   whatever welcome the twelfth verse asked the crew to keep
   for whoever comes next, kept into lantern terraces,
   lanternfoam paths and amberglass pools that hold the
   harbor light at noon; the Guestward Deep and its thirteen
   welcome-bells; crew shore leave, chapter twelve; crew
   personal quests, eleventh chapters, resolving here; a
   tenth rematch season against the whole rival roster; and
   the thirteenth verse of the Still Water, answered in
   welcome order — tide first, home first. Canon held: a
   welcome kept is not a conquest either, and Leviathan is
   still the name sailors give the deep, rumored, not
   proven — answered, never killed. All new state rides in
   P.q.talk / P.q.scenes / items / gear / orbs, so LEV2 save
   codes carry it and old codes load unchanged. Chest and
   pickup indices are appended, never moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff21(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
var L=window.LEVIATHAN;
function ngCycle21(){return L.ngCycle?L.ngCycle():0}
/* Welcomemere is charted only once the deep has answered eleven
   times: whatever the crew said they would keep a welcome
   has had a tide to become a place — in water north of
   Errata that they have sailed past for years */
function welcomemereUnlocked(){
  return flag("welcomemereVisited")||flag("stillVerse12Met");
}

/* ---------- new goods: welcomefin & guestplum, a guestward
   supper, thirteenth-keeping gear, keepsakes, cargo, Welcome Orb - */
function mealUse21(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The kept-welcome shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.welcomefin={name:"Welcomefin",icon:"fish",color:"#ffb84a",
  desc:"A amberglass fish from Welcomemere's dock, always arriving a breath after you expect it, trailing lanternfoam. Bake it into a supper with guestplum, or sell it to Bram Tiller."};
ITEMS.guestplum={name:"Guestplum",icon:"herb",color:"#f2c8a8",
  desc:"Welcomemere lantern terrace fruit, amberglass as a held note, ripening a day late where the twelfth verse asked what comes for whoever comes next. A cooking ingredient — it is ready after it is ready, and proud of it."};
ITEMS.guestwardSupper={name:"Guestward Supper",icon:"meal",color:"#7ad8b8",
  desc:"Restores 250 HP and 98 MP. ATK +20, DEF +18 for 5 minutes. Sella Corvin writes the recipe welcome, in amberglass ink, and serves it today exactly as remembered.",
  use:mealUse21(250,98,20,18,5,"Guestward Supper")};
ITEMS.cargoWelcomemere={name:"Lanternfoam Seeds",color:"#fff3d8",icon:"shell",
  desc:"Cargo. Welcomemere seed packets for amberglass pools nobody has dug yet, labeled in a careful hand with the year after next's weather. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.thirteenthKeepingBlade={slot:"weapon",name:"Thirteenth Keeping Blade",icon:"sword",color:"#7ad8b8",atk:79,sockets:3,
  desc:"The Guestward Deep's own blade, kept for whoever rings the thirteen welcome-bells in order. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the welcome — and everything still kept for whoever comes next around them. ATK +79 · 3 Orb sockets."};
GEAR.welcomemereCoat={slot:"armor",name:"Welcomemere Coat",icon:"armor",color:"#c86a3a",def:44,sockets:2,
  desc:"Welcomemere lantern-cloth over riveted linen, sewn for weather that has not happened yet, twice removed, and stronger for the waiting. DEF +44 · 2 Orb sockets."};
GEAR.welcomemereCharm={slot:"charm",name:"Welcomemere Charm",icon:"charm",color:"#fff3d8",maxHp:38,maxMp:36,atk:2,def:2,
  desc:"A thumb-sized amberglass shell in amberglass glass and star-glass: 'here be listening — kept for whoever comes next, on purpose.' Max HP +38, Max MP +36, ATK +2, DEF +2."};
GEAR.twelfthAfternoon={slot:"charm",name:"The Twelfth Afternoon",icon:"charm",color:"#d8f2e8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, twelve chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.tenthSeasonPennant={slot:"charm",name:"The Tenth Season Pennant",icon:"charm",color:"#ffb84a",maxHp:36,maxMp:32,atk:5,def:3,
  desc:"Won against every rival on the board a tenth time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +36, Max MP +32, ATK +5, DEF +3."};
GEAR.eleventhChapter={slot:"charm",name:"The Eleventh Chapter",icon:"charm",color:"#a8e8d8",maxHp:32,maxMp:32,atk:3,def:3,
  desc:"Six berths, eleven chapters of personal matters, every choice landed kindly. Together, as always. Max HP +32, Max MP +32, ATK +3, DEF +3."};
GEAR.wrenWelcome={slot:"charm",name:"Wren's Welcome",icon:"charm",color:"#3aa8d8",maxHp:26,maxMp:24,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +26, Max MP +24, ATK +2, DEF +2."};
GEAR.marenWelcomeAtlas={slot:"charm",name:"Maren's Welcome Atlas",icon:"charm",color:"#ffb84a",maxHp:24,maxMp:30,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after, later, and one kept-welcome shore at the north-east edge of the chart — charted from inside, with crew. Max HP +24, Max MP +30, ATK +2, DEF +2."};
GEAR.tovaWelcomeSpring={slot:"charm",name:"Tova's Welcome Spring",icon:"charm",color:"#b8f2ff",maxHp:30,maxMp:22,atk:2,def:3,
  desc:"Warmth kept for whoever comes next from a kept-welcome shore, for Frostmere and for the crew. Max HP +30, Max MP +22, ATK +2, DEF +3."};
GEAR.brionyWelcomeStandard={slot:"charm",name:"Briony's Welcome Standard",icon:"charm",color:"#f2c85a",maxHp:28,maxMp:24,atk:3,def:2,
  desc:"Announced on a kept-welcome shore, in thirteen welcome-bells and one whole chord: herself, at last, among her crew. Max HP +28, Max MP +24, ATK +3, DEF +2."};
GEAR.odessaWelcomeBerth={slot:"charm",name:"Odessa's Welcome Berth",icon:"charm",color:"#c83a4a",maxHp:26,maxMp:26,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, a next, an after, and a welcome kept for two ships — one weather, kept for whoever comes next. Max HP +26, Max MP +26, ATK +3, DEF +2."};
GEAR.thirteenthVerse={slot:"charm",name:"The Thirteenth Verse",icon:"charm",color:"#ffb84a",maxHp:68,maxMp:64,atk:10,def:10,
  desc:"Not a trophy. A verse — four notes answered in kept-welcome order, and the rest left kept for whoever comes next, on purpose. It hums in four notes when the water goes still, and keeps the welcome keeping to itself. Max HP +68, Max MP +64, ATK +10, DEF +10."};
ORBS.welcome={name:"Welcome Orb",color:"#ffb84a",spell:"The Thirteenth Keeping",mp:20,
  desc:"Slot it to cast The Thirteenth Keeping (20 MP): everything kept for whoever comes next shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["welcomefin","guestplum","guestwardSupper","cargoWelcomemere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.welcome==null)P.orbsOwned.welcome=0;
SHOPS.twelfthVerseInn={title:"THE TWELFTH VERSE",
  greet:"Sella Corvin sets out six cups, counts them, and leaves the count kept for whoever comes next in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the welcome-bells can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:76,name:"Rest until morning",icon:"moon",color:"#ffb84a",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:40,name:"Guestplum broth",icon:"meal",color:"#7ad8b8",desc:"Restore 70 HP. Something in it is definitely welcomefin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"guestplum",price:45},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.lanternwrightsBothy={title:"THE LANTERNWRIGHT'S BOTHY",
  greet:"Hester Loom holds a coat up to the light and the light arrives late through it. “Lantern-cloth, captain. Kept for whoever comes next, never hurried. Willa minds the margins, Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later — and I keep what Tamsin Quire leaves welcome.”",
  entries:[{kind:"gear",id:"welcomemereCoat",price:3000},{kind:"gear",id:"welcomemereCharm",price:1850},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:50},{kind:"sell",id:"gear",price:56}]};
SHOPS.bram={title:"BRAM TILLER — PROVISIONS",
  greet:"Bram Tiller weighs guestplums against a brass chart-weight, finds the plums heavier, and leaves the ledger kept for whoever comes next. “Provisions, potions, lanternfoam seeds for the trade, and terrace gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"guestplum",price:43},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoWelcomemere",price:205},
           {kind:"sell",id:"welcomefin",price:146},{kind:"sell",id:"somedayfin",price:136},
           {kind:"sell",id:"shell",price:48}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoWelcomemere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoWelcomemere",price:405});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoWelcomemere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoWelcomemere",price:395});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="guestwardSupper"}))
  L.recipes.push({meal:"guestwardSupper",needs:{welcomefin:1,guestplum:1}});

/* ---------- geography: Welcomemere, the Shore of the Kept Welcome,
   in the far north-east sea, north of Errata and east
   of the mainland hills, where the twelfth verse's
   question had a tide to be kept for whoever comes next into a place.
   Lantern terraces, lanternfoam paths, amberglass pools,
   star-glass roofs. The ellipse is kept clear of the mainland's north-east hills and of Errata's north terrace. -------------------------------------- */
var WELCOME={x:137,y:6,rx:8.5,ry:4.6};
(function carveWelcomemere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-WELCOME.x)/WELCOME.rx,ey=(y+.5-WELCOME.y)/WELCOME.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* lantern terraces north, lanternfoam rows southeast and southwest */
  stamp(worldTiles,129,2,15,4,T.IGRASS);
  stamp(worldTiles,127,7,8,4,T.ISAND);
  stamp(worldTiles,139,7,6,4,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-130)/1.5,py=(y+.5-4.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-142)/1.3,qy=(y+.5-9.2)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[9][141]=T.ISAND; /* pool edge */
  stamp(worldTiles,126,5,4,3,T.DOCK);
  stampPath(worldTiles,128,6,137,6,1.1,T.DIRT);
  stampPath(worldTiles,137,6,140,5,1,T.DIRT);
  stampPath(worldTiles,137,6,131,5,1,T.DIRT);
  stampPath(worldTiles,137,6,132,7,1,T.DIRT);
  stampPath(worldTiles,137,6,137,9,1,T.DIRT);
  stampPath(worldTiles,137,6,145,6,1,T.DIRT);
  stampPath(worldTiles,137,6,142,9,1,T.DIRT);
  BUILDINGS.push(
    {x:137,y:2,w:6,h:3,wall:"#f4f6fc",roof:"#3a9d8f",roofD:"#2a7a6e",
     sign:"THE TWELFTH VERSE",signBg:"#8a5a1e",awning:"#fff3d8",chimney:true,door:"#8a5a1e"},
    {x:128,y:2,w:6,h:3,wall:"#eef0fa",roof:"#c86a3a",roofD:"#9a4f2a",
     sign:"THE LANTERNWRIGHT'S BOTHY",signBg:"#274a5e",awning:"#7ad8b8",door:"#274a5e",tower:true},
    {x:128,y:8,w:6,h:3,wall:"#fdf0dc",roof:"#c86a3a",roofD:"#9a4f2a",
     sign:"BRAM'S PROVISIONS",signBg:"#5e3a1e",awning:"#ffb84a",door:"#5e3a1e"});
  for(y=1;y<12;y++)for(x=124;x<148;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  /* a shallow lantern channel keeps Welcomemere its own shore:
     no walking to Errata before the twelfth verse */
  for(x=124;x<148;x++){
    worldTiles[11][x]=T.SHALLOW;worldSolid[11][x]=true;
  }
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[144,6],[139,5],[130,5],[132,7],[136,6],[136,9],[128,6],[139,8],[140,5],[145,6],[138,5],[140,6],[132,5],[127,8],[135,8],[128,7],[143,4],[143,8],[141,9],[137,5],[129,6],[142,9],[137,7],[129,9],[128,5],[143,7],[144,8],[142,9],[135,8],[128,5]];
  for(y=2;y<11;y++)for(x=128;x<146;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,welcomemere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=1;y<12;y++)for(x=124;x<148;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:137,y:5},{x:129,y:6},{x:136,y:8});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:143,y:7,barrel:true},{x:128,y:9,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:128,y:3,s:1.1,welcomemere:true},{x:144,y:4,s:1,welcomemere:true},
             {x:127,y:7,s:1.05,welcomemere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:144,y:8,lean:.16},{x:128,y:5,lean:-.13});
  worldSolid[8][144]=true;worldSolid[5][128]=true;
  SIGNS.push({x:140,y:5,name:"Welcomemere Board",lines:[
    "WELCOMEMERE — THE KEPT-WELCOME SHORE, TWENTY-FIRST SHORE",
    "Inn and lanternwright's bothy north, provisions southwest, and the Guestward Deep below the south stones. Mind the welcome-bells: ring them in the order the shore remembers — six, twelve, three, thirteen, eight, two, ten, five, eleven, seven, one, nine, four. All thirteen in order opens the Deep.",
    "— S. Corvin, innkeeper. Visitors the deep has answered twelve times get the good prices. Visitors it hasn't get directions home, kept for whoever comes next."]});
  worldSolid[5][140]=true;
  SIGNS.push({x:138,y:9,name:"Welcome Stone",lines:[
    "THE GUESTWARD DEEP",
    "Thirteen welcome-bells keep the reliquary. Ring them in the order the shore remembers — six, twelve, three, thirteen, eight, two, ten, five, eleven, seven, one, nine, four — and a wrong note steps you back one bell — the welcome holds your place. Take only what the kept-welcome shore gives back. The Unwelcomed below keeps what nobody kept for whoever comes next, and the grudge."]});
  worldSolid[9][138]=true;
  worldSolid[9][137]=true;
  function reachable(tx,ty){
    var seen={},q=[[128,6]];seen["128,6"]=1;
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
  [[140,5],[131,5],[132,7],[137,6],[137,9],[145,6],[139,8],[128,8]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(128,tg[0]);cx<=Math.max(128,tg[0]);cx++)
        if(worldTiles[6][cx]!==T.SEA&&worldTiles[6][cx]!==T.SHALLOW)worldSolid[6][cx]=false;
      for(var cy=Math.min(6,tg[1]);cy<=Math.max(6,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].welcomemere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[9][137]=true;
  worldSolid[5][140]=true;
  worldSolid[9][138]=true;
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in amberglass ink: in the far north-east sea beyond Welcomemere, past the end of the chart, the welcome current opens for crews the deep has answered twelve times. Welcomemere keeps its guestward there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint21(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Guestward Deep, below the welcome stones --- */
var guestwardMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.guestward=guestwardMap;
MAP_TORCHES.guestward=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Welcomemere folk ---------- */
addNPC({name:"Sella Corvin",role:"Innkeeper · The Twelfth Verse",x:139,y:5,
  look:{skin:"#e8c49a",hair:"#3a3a6e",bun:true,tunic:"#7ad8b8",skirt:"#c86a3a",apron:"#f4f6fc"},
  lines:["Sella Corvin. I keep the inn, the dock ledger, and the twelfth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Mira Solace counts cups, and leave the count kept for whoever comes next.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unwelcomed rehearses down there, unwelcomed. I tell them it's the welcome-bells settling. Mostly I believe that."]});
addNPC({name:"Hester Loom",role:"Lanternwright · The Lanternwright's Bothy",x:130,y:5,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a24",bun:true,headband:"#fff3d8",tunic:"#c86a3a",skirt:"#9a4f2a",apron:"#f7ecd8"},
  lines:["Hester Loom. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept, Wyn keeps what Silas leaves next, Alder keeps what Wyn leaves after, Tamsin Quire keeps what Alder leaves later — and I keep what Tamsin Quire leaves welcome. Somebody has to mind what stays welcome.",
    "The Thirteenth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the welcome-bells keep. Ring them in order. Earn it properly."]});
addNPC({name:"Bram Tiller",role:"Provisioner & fisher · Welcomemere",x:132,y:7,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#ffb84a",tunic:"#c86a3a",pants:"#4a4238",satchel:true},
  lines:["Bram Tiller. Provisions, potions, guestplums from the lantern terrace, and lanternfoam seeds for the trade — Ysolt in Gulvane pays ◆405 a crate and pretends she isn't excited. I leave that in the ledger kept for whoever comes next. She is excited.",
    "Welcomefin run amberglass off this dock — always arriving a breath late, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Pippa Sorrel",role:"Bell-runner · Welcomemere",x:137,y:6,lantern:true,
  waypoints:[[137,6],[139,6],[137,7],[135,6]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#7ad8b8",headband:"#fff3d8",tunic:"#fff3d8",pants:"#5e3a1e"},
  lines:["I'm Pippa. I run bell errands for Sella when the light is right, which is always, because the light here has a schedule and no gardener. Hester is my aunt. She says the welcome-bells are a lock the kept-welcome shore picks.",
    "Six, twelve, three, thirteen, eight, two, ten, five, eleven, seven, one, nine, four — that's the order the shore remembers, every listening. Ring them so, and the reliquary opens. When it does, something below stands up. Don't tell Sella I said that."]});

/* ---------- Welcomemere & Deep foes and treasure (appended) - */
var KIND21={
  welcomeclamp:{hp:340,xp:190,gold:[135,190],name:"Welcomeclamp"},
  welcomewraith:{hp:320,xp:195,gold:[140,195],name:"Welcome Wraith"},
  welcomebrute:{hp:680,xp:250,gold:[190,250],name:"Welcomemere Brute"},
  unwelcomed:{hp:2250,xp:1700,gold:[2150,2450],name:"The Unwelcomed"}
};
function addKind21(kind,map,x,y,scale){
  var base=(kind==="welcomewraith"||kind==="unwelcomed")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND21[kind].hp*(scale||1));
  return e;
}
addKind21("welcomeclamp","world",143,3,1.25);
addKind21("welcomewraith","world",128,3,1.25);
addKind21("welcomebrute","world",127,10,1.4);
addKind21("welcomewraith","guestward",8,10,1.3);
addKind21("welcomewraith","guestward",35,10,1.3);
addKind21("welcomeclamp","guestward",16,20,1.35);
addKind21("welcomeclamp","guestward",27,20,1.35);
addKind21("welcomebrute","guestward",21,13,1.5);
var welcomemereBoss=addKind21("unwelcomed","guestward",21,6,2.4);
addChest("world",127,3,{gold:900},"Welcomemere coffer");
addChest("world",143,9,{item:"elixir",amount:1},"Lantern cache");
addChest("guestward",5,7,{gold:950},"Welcome offering coffer");
addChest("guestward",38,7,{gold:950},"Welcome offering coffer");
addChest("guestward",18,4,{gear:"thirteenthKeepingBlade"},"Welcome reliquary");
addChest("guestward",21,3,{orb:"welcome"},"The welcome reliquary");
addPickup("guestplum","world",141,7,2);
addPickup("guestplum","world",129,6,2);
addPickup("potion","guestward",12,20,1);
addPickup("tonic","guestward",31,20,1);
addPickup("guestplum","guestward",21,18,1);
clearPoint21(127,3);clearPoint21(143,9);

/* ---------- landing, the welcome-current gate, doors -------- */
LANDINGS.push({id:"welcomemere",label:"Land at Welcomemere",verb:"LAND",
  x:128.5,y:6.5,dir:"right",shipX:125.5,shipY:7.5,heading:Math.PI,music:.8,
  toast:"Ashore at Welcomemere",sub:"Lantern terraces, lanternfoam paths, and light kept for whoever comes next."});
var _shipLocation21=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,125.5,7.5)<3)
    return"Moored at the Welcomemere landing";
  return _shipLocation21();
};
/* the welcome current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Errata and Remainder roads open around it, so no earlier voyage is
   fenced */
var WELCOME_GATE={x:137,y:6,rx:7.8,ry:5.2,tier:21,name:"Welcomemere",
  why:"The welcome current sets her back like an amberglass being kept for whoever comes next. In the north-east sea the chart is blank until the deep has answered twelve times — the twelfth verse leaves this shore kept for whoever comes next, and only for a crew that has heard it."};
var _updateSailing21=updateSailing;
updateSailing=function(dt){
  _updateSailing21(dt);
  if(welcomemereUnlocked()||(window.__shoreUp&&!__shoreUp("welcomemere"))||P.mode!=="sail")return;
  var dx=(ship.x-WELCOME_GATE.x)/WELCOME_GATE.rx;
  var dy=(ship.y-WELCOME_GATE.y)/WELCOME_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-WELCOME_GATE.y,ship.x-WELCOME_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(WELCOME_GATE.x+Math.cos(a)*WELCOME_GATE.rx,124.5,147.5);
      var by=clamp(WELCOME_GATE.y+Math.sin(a)*WELCOME_GATE.ry,2.5,11.5);
      var ex=(bx-WELCOME_GATE.x)/WELCOME_GATE.rx,ey=(by-WELCOME_GATE.y)/WELCOME_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt21=landAt;
landAt=function(sp){
  if(sp.id==="welcomemere"&&!welcomemereUnlocked()){
    showDialogue("Welcomemere, the Shore of the Kept Welcome",[
      "The welcome current sets the Gullwing back like an amberglass being kept for whoever comes next. Somewhere at the north-east edge of the chart there is a shore the chart politely omits — Maren's kept-welcome margin for it is blank, for now.",
      "“Twelfth-verse water, captain,” Wren says. “Answer the Still Water in kept-welcome order, and whatever we keep a welcome becomes a place. Not before.”"]);
    return;
  }
  _landAt21(sp);
  if(sp.id==="welcomemere")setTimeout(function(){
    if(!flag("welcomemereVisited")){
      setFlag("welcomemereVisited");gainXp(80,P.x,P.y);
      toast("WELCOMEMERE — TWENTY-FIRST SHORE","An inn, a lanternwright's bothy, provisions, and the Guestward Deep below.",6200);
      scene([
        {who:"Welcomemere, the Shore of the Kept Welcome",text:"Lantern terraces holding the light in amberglass and star-glass, amberglass pools holding stars at noon, guestplums on the terrace wall — and below the south stones, a door the kept-welcome shore keeps knocking on, politely, since the twelfth verse came back with a question about after after."},
        {who:"Ser Briony Hart",text:"In the far north-east sea, beyond Welcomemere, past the end of the chart, exactly where the keeping of the welcome said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore — and now the kept-welcome shore, captain, in sight of Welcomemere. The chart is learning to keep its guestwards."},
        {who:"Wren Halloway",text:"Twenty-one shores. Twenty. And this one only exists because the deep asked us what welcome we would keep for whoever comes next, and waited for the answer to become a place — in water we've sailed past for years. Together, as always. Eat before the dungeon — this shore's rule travels kept for whoever comes next."}],
        function(){updateObjective()});
    }
  },750);
};
function enterGuestward(){
  if(!welcomemereUnlocked()){
    showDialogue("The Guestward Deep",[
      "The door below the south stones is shut the way an amberglass shuts — gradually, and then completely. This is twelfth-verse water, captain: answer the Still Water in kept-welcome order, and the kept-welcome shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="guestward";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1174,.9,"sine",.1,2349);
    if(!flag("enteredGuestward")){
      setFlag("enteredGuestward");gainXp(76,P.x,P.y);
      toast("THE GUESTWARD DEEP","Thirteen welcome-bells, amberglass water, and an Unwelcomed keeping what nobody kept for whoever comes next.",6000);
      setTimeout(function(){scene([
        {who:"The Guestward Deep",text:"A hall below the lantern terrace, thirteen welcome-bells standing in still air — amberglass shells in a row, each holding a note the shore remembers — and at the far end, an amberglass brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Thirteen welcome-bells, captain, and a herald's warning for them: ring them in the order the shore remembers — six, twelve, three, thirteen, eight, two, ten, five, eleven, seven, one, nine, four — and the reliquary opens. So does the Unwelcomed. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the kept-welcome shore. Because the kept-after-next ones were getting predictable. Together, as always — and mind the water. The water minds back, in amberglass."}])},700);
    }else toast("The Guestward Deep","The welcome-bells have rearranged themselves. Politely, but kept for whoever comes next.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitGuestward(){
  fadeSwap(function(){
    P.map="world";P.x=136.5;P.y=8.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Welcomemere's lantern terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the thirteen welcome-bells: ring them in the order the shore
   remembers — 4, 9, 2, 11, 6, 1, 8, 3, 10, 5, 7. A wrong note
   lets the whole chord go, kindly, and the count starts
   over; there is no other penalty and no way to be stuck.
   Progress rides q.talk as a small count. */
var ECHO_ORDER=[6,12,3,13,8,2,10,5,11,7,1,9,4];
var ECHO_FREQS=[392,440,494,523,587,659,698,784,880,1046,1174,1318,1396];
var WELCOME_ECHOES=[];
for(var ei=0;ei<13;ei++)WELCOME_ECHOES.push({x:11.4+ei*1.65});
function echoProgress(){
  var n=Math.round(num("#echoWelcome"));
  return (n>=0&&n<=13)?n:0;
}
function echoLine(){
  var p=echoProgress();
  return p+" / 13 welcome-bells rung in order"+
    (p>0&&p<13?" — next the shore remembers "+ECHO_ORDER[p]:"");
}
function touchEcho(i){
  if(flag("echoesWelcomeDone")){
    showDialogue("The thirteen welcome-bells",["All thirteen stand rung in the order the shore remembers, and the kept-welcome shore braids through them companionably now. The thirteenth keeping, for once, is settled — kept for whoever comes next, on purpose."]);
    return;
  }
  var p=echoProgress(),want=ECHO_ORDER[p]-1;
  tone(ECHO_FREQS[i],1.3,"sine",.12);
  tone(ECHO_FREQS[i]*2,.9,"sine",.05,null,.1);
  noiseSfx(.3,.04,1600);
  if(i!==want){
    setNum("#echoWelcome",Math.max(0,p-1));
    spawnBurst(WELCOME_ECHOES[i].x,20.5,"#e88ab0",22,2,.9,.09,-1.2);
    toast("The welcome holds your place",
      "That was bell "+(i+1)+"; the shore remembers "+ECHO_ORDER[Math.max(0,p-1)]+" there. Six, twelve, three, thirteen, eight, two, ten, five, eleven, seven, one, nine, four — the welcome holds your place, captain; one step back, no more.",
      5600);
    updateObjective();
    return;
  }
  p++;setNum("#echoWelcome",p);restoreMp(4);
  spawnBurst(WELCOME_ECHOES[i].x,20.5,"#7ad8b8",26,2.2,.9,.09,-1.2);
  if(p<13){
    toast("Bell "+(i+1)+" answers, in order",
      echoLine()+". The order the shore remembers: six, twelve, three, thirteen, eight, two, ten, five, eleven, seven, one, nine, four.",
      5200);
    updateObjective();
    return;
  }
  setFlag("echoesWelcomeDone");gainXp(230,P.x,P.y);SFX.level();
  [1174,1568,2093,2349].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Guestward Deep",text:"Six. Twelve. Three. Thirteen. Eight. Two. Ten. Five. Eleven. Seven. One. Nine. Four. The welcome-bells stand rung in the order the shore remembers, the still air braids through them in one whole thirteenth keeping — and the amberglass brightness at the far end of the hall stands up with it, unwelcomed-straight."},
    {who:"The Unwelcomed",text:"WHO KEEPS AFTER AFTER. WHO LEAVES THE CREW OF THE GULLWING UNWELCOME. WHO COMES INTO THE INSIDE OF THE THIRTEENTH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in thirteen welcome-bells! Captain — together, like always! The welcome reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNWELCOME","Stand in order, captain. Mind the keeping of the welcome.",6400)});
}
/* the welcome door between the kept-after-next shore and the
   kept-welcome shore: the current carries the Gullwing
   with the crew, so no one is ever stranded on either side
   of the amberglass */
function portalToWelcomemere(){
  if(!welcomemereUnlocked()){
    showDialogue("The Shore of the Kept Welcome",[
      "The amberglass light in the welcome stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for a twelfth verse.",
      "Answer the Still Water in kept-after-next order, captain, and sail the welcome current at the north-east edge of the chart. Then the amberglass will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=128.5;P.y=6.5;P.dir="right";clickTarget=null;
    ship.x=125.5;ship.y=7.5;ship.heading=Math.PI;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1174,1.1,"sine",.12,2349);
    if(!flag("welcomemereVisited"))setFlag("welcomemereVisited");
    toast("Welcomemere, the Shore of the Kept Welcome","The lantern terraces were listening for you, specifically. In the keeping of the welcome, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToSomedaymere21(){
  if(!flag("somedaymereVisited")&&!flag("stillVerse11Met")){
    showDialogue("Somedaymere, the Kept-After-After-After Shore",[
      "The amberglass light in the welcome stones leans toward a shore the chart shows now: Somedaymere, twentieth shore, just west across the channel.",
      "Sail there first, captain — answer the eleventh verse, then the welcome current at the chart's edge. After that, amberglass and lantern will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=123.5;P.y=6.5;P.dir="left";clickTarget=null;
    ship.x=128.5;ship.y=7.5;ship.heading=0;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    toast("Somedaymere, the Kept-After-After-After Shore","Amberglass and lantern keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:136.5,y:9.5,r:2.4,label:"Enter the Guestward Deep",verb:"ENTER",fn:enterGuestward},
  {map:"guestward",x:22.5,y:30.4,r:2.4,label:"Climb back to Welcomemere",verb:"LEAVE",fn:exitGuestward},
  {map:"guestward",x:22.5,y:24.5,r:2,label:"Read the welcome tablet",verb:"READ",fn:function(){
    showDialogue("Welcome Tablet",["'WE KEPT THE KEEPING OF THE WELCOME IN WELCOME-ECHOES SO THE SHORE WOULD REMEMBER WHAT THE TWELFTH VERSE ASKED. RING THEM IN THE ORDER THE SHORE REMEMBERS — SIX, TWELVE, THREE, THIRTEEN, EIGHT, TWO, TEN, FIVE, ELEVEN, SEVEN, ONE, NINE, FOUR. TAKE ONLY WHAT THE KEPT-WELCOME SHORE GIVES BACK.'",
      "Underneath, in an bell-runner's careful hand: '— a wrong note only steps you back one. the welcome holds your place. it hums at the edges, for whoever comes next. — P.S.'"]);}},
  {map:"guestward",x:19.5,y:27.5,r:2.2,label:"Let the thirteen welcome-bells go quiet",verb:"RESET",fn:function(){
    if(flag("echoesWelcomeDone")){
      showDialogue("The thirteen welcome-bells",["All thirteen stand rung in order. The lever, wisely, declines to restart a settled thirteenth keeping."]);
      return;
    }
    setNum("#echoWelcome",0);
    SFX.blip();tone(1174,.8,"sine",.1,2349);
    toast("The welcome-bells go quiet","Six, twelve, three, thirteen, eight, two, ten, five, eleven, seven, one, nine, four — the thirteenth keeping, from the top.",4600);
    updateObjective();
  }},
  {map:"world",x:144.5,y:6.5,r:2.3,label:"Step through to Somedaymere",verb:"STEP IN",fn:portalToSomedaymere21},
  {map:"world",x:124.5,y:9.5,r:2.3,label:"Step through to the Shore of the Kept Welcome",verb:"STEP IN",fn:portalToWelcomemere},
  {map:"world",x:127.5,y:6.5,r:2.3,label:"Fish from the Welcomemere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:124,y:6.5,zone:"welcomemere",label:"Fish from the Welcomemere dock"})}},
  {map:"world",x:139.5,y:8.5,r:2.3,label:"Cook at the Welcomemere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Welcomemere terrace fire")}},
  {map:"world",x:140.5,y:5.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Welcomemere",
      L.cargo?L.cargo.lines().concat(["Lanternfoam Seeds — buy ◆205 from Bram Tiller, sell ◆405 to Ysolt in Gulvane, ◆395 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Lanternfoam Seeds — buy ◆205 from Bram Tiller, sell ◆405 to Ysolt in Gulvane, ◆395 to Corin at Vaelmere."]);}});
WELCOME_ECHOES.forEach(function(b,i){
  staticInteract.push({map:"guestward",x:b.x,y:20.5,r:1.9,
    label:"Ring welcome-bell "+(i+1)+" of thirteen",verb:"RING",
    fn:function(){touchEcho(i)}});
});
clearPoint21(140.5,5.5);clearPoint21(139.5,8.5);clearPoint21(144.5,6.5);
clearPoint21(124.5,9.5);clearPoint21(127.5,6.5);
L.welcomemereUnlocked=welcomemereUnlocked;
L.welcomeGate=WELCOME_GATE;
L.welcomeEchoes=WELCOME_ECHOES;
L.welcomeEchoOrder=ECHO_ORDER;
L.welcomeEchoProgress=echoProgress;
L.welcomeEchoLine=echoLine;
L.touchWelcomeEcho=touchEcho;
L.enterGuestward=enterGuestward;
L.portalToWelcomemere=portalToWelcomemere;
L.kind21=KIND21;
})();
