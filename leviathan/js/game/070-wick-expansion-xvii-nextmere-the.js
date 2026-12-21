/* Leviathan game script 070 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION XVII — Nextmere, the
   Kept-Next Shore, the seventeenth shore, in the middle sea
   south of Tendermere and north of the Hollow Crown: whatever
   the eighth verse asked the crew to keep next, kept into
   tomorrow meadows, dawnpear terraces and rain pools; the
   Nextward Deep and its nine tomorrow-bells; crew shore
   leave, chapter eight; crew personal quests, seventh
   chapters, resolving here; a sixth rematch season against
   the whole rival roster; and the ninth verse of the Still
   Water. Canon held: what is kept next is not a conquest
   either, and Leviathan is still the name sailors give the
   deep, rumored, not proven — answered, never killed. All
   new state rides in P.q.talk / P.q.scenes / items / gear /
   orbs, so LEV2 save codes carry it and old codes load
   unchanged. Chest and pickup indices are appended, never
   moved. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff17(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function hasOrb17(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
var L=window.LEVIATHAN;
function ngCycle17(){return L.ngCycle?L.ngCycle():0}
/* Nextmere is charted only once the deep has answered eight
   times: whatever the crew said they would keep next has had
   a tide to become a place — in water they have sailed for
   years, which is rather the point of next */
function nextmereUnlocked(){
  return flag("nextmereVisited")||flag("stillVerse8Met");
}

/* ---------- new goods: nextfin & dawnpear, a tomorrow
   supper, ninth-keeping gear, keepsakes, cargo, Next Orb -- */
function mealUse17(heal,mp,atk,def,mins,name){
  return function(){
    setNum("#buffAtk",atk);setNum("#buffDef",def);setNum("#buffT",mins*60);
    if(heal>0)healPlayer(heal);
    if(mp>0)restoreMp(mp);
    toast(name+" — crew-fed and ready",
      (atk?"ATK +"+atk+" ":"")+(def?"DEF +"+def+" ":"")+"for "+mins+" minutes. The kept-next shore approves of this plan.",4600);
    SFX.heal();updateHUD();
    return true;
  };
}
ITEMS.nextfin={name:"Nextfin",icon:"fish",color:"#7ad8a8",
  desc:"A mint-bright fish from Nextmere's dock, always arriving a breath before you expect it. Bake it into a supper with dawnpear, or sell it to Dario Holt."};
ITEMS.dawnpear={name:"Dawnpear",icon:"herb",color:"#ff8a6a",
  desc:"Nextmere terrace fruit, coral as first light, ripening a day early where the eighth verse asked what comes next. A cooking ingredient — it is ready before it is ready, and proud of it."};
ITEMS.tomorrowSupper={name:"Tomorrow Supper",icon:"meal",color:"#ff8a6a",
  desc:"Restores 190 HP and 75 MP. ATK +16, DEF +14 for 5 minutes. Alba Fen writes the recipe tomorrow, in pencil, and serves it today exactly as written.",
  use:mealUse17(190,75,16,14,5,"Tomorrow Supper")};
ITEMS.cargoNextmere={name:"Tomorrow Seeds",color:"#b8f2d8",icon:"shell",
  desc:"Cargo. Nextmere seed packets for orchards nobody has planted yet, labeled in a careful hand with next year's weather. Ysolt in Gulvane and Corin at Vaelmere pay well. Hold space: 1 crate."};
GEAR.ninthKeepingBlade={slot:"weapon",name:"Ninth Keeping Blade",icon:"sword",color:"#ff8a6a",atk:64,sockets:3,
  desc:"The Nextward Deep's own blade, kept for whoever rings the nine tomorrow-bells to dawn. It holds tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping — and everything still kept next around them. ATK +64 · 3 Orb sockets."};
GEAR.nextmereCoat={slot:"armor",name:"Nextmere Coat",icon:"armor",color:"#2a9d8f",def:36,sockets:2,
  desc:"Nextmere meadow-cloth over riveted linen, sewn for weather that has not happened yet and stronger for the planning. DEF +36 · 2 Orb sockets."};
GEAR.nextmereCharm={slot:"charm",name:"Nextmere Charm",icon:"charm",color:"#b8f2d8",maxHp:32,maxMp:30,atk:2,def:2,
  desc:"A thumb-sized bell in mint glass and coral: 'here be listening — kept next, on purpose.' Max HP +32, Max MP +30, ATK +2, DEF +2."};
GEAR.eighthAfternoon={slot:"charm",name:"The Eighth Afternoon",icon:"charm",color:"#ffd9b8",maxHp:28,maxMp:28,atk:3,def:3,
  desc:"Six berths, eight chapters of shore leave, every afternoon landed kindly. Together, as always. Max HP +28, Max MP +28, ATK +3, DEF +3."};
GEAR.sixthSeasonPennant={slot:"charm",name:"The Sixth Season Pennant",icon:"charm",color:"#7ad8a8",maxHp:32,maxMp:28,atk:5,def:3,
  desc:"Won against every rival on the board a sixth time — Pell to Odessa herself, on the fastest water yet. The gulls have opinions, and for once they are all admiring. Max HP +32, Max MP +28, ATK +5, DEF +3."};
GEAR.seventhChapter={slot:"charm",name:"The Seventh Chapter",icon:"charm",color:"#ffb88a",maxHp:28,maxMp:28,atk:3,def:3,
  desc:"Six berths, seven chapters of personal matters, every choice landed kindly. Together, as always. Max HP +28, Max MP +28, ATK +3, DEF +3."};
GEAR.wrenNext={slot:"charm",name:"Wren's Next",icon:"charm",color:"#3aa8d8",maxHp:22,maxMp:20,atk:2,def:2,
  desc:"A compass, a letter, an address, a return, a hearth, a keeping, and a next — all pointing at G, at home, and at Wren, in that order of reliability. Max HP +22, Max MP +20, ATK +2, DEF +2."};
GEAR.marenNextAtlas={slot:"charm",name:"Maren's Next Atlas",icon:"charm",color:"#7ad8a8",maxHp:20,maxMp:26,atk:2,def:2,
  desc:"Dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, and one kept-next shore in the middle sea — charted from inside, with crew. Max HP +20, Max MP +26, ATK +2, DEF +2."};
GEAR.tovaNextSpring={slot:"charm",name:"Tova's Next Spring",icon:"charm",color:"#b8f2ff",maxHp:26,maxMp:18,atk:2,def:3,
  desc:"Warmth kept next from a kept-next shore, for Frostmere and for the crew. Max HP +26, Max MP +18, ATK +2, DEF +3."};
GEAR.brionyNextStandard={slot:"charm",name:"Briony's Next Standard",icon:"charm",color:"#f2c85a",maxHp:24,maxMp:20,atk:3,def:2,
  desc:"Announced on a kept-next shore, in nine tomorrow-bells and one whole chord: herself, at last, among her crew. Max HP +24, Max MP +20, ATK +3, DEF +2."};
GEAR.odessaNextBerth={slot:"charm",name:"Odessa's Next Berth",icon:"charm",color:"#c83a4a",maxHp:22,maxMp:22,atk:3,def:2,
  desc:"A nameplate, a signature, a berth argued over and settled, a hearth, a keeping, and a next kept for two ships — one weather, kept next. Max HP +22, Max MP +22, ATK +3, DEF +2."};
GEAR.ninthVerse={slot:"charm",name:"The Ninth Verse",icon:"charm",color:"#7ad8a8",maxHp:56,maxMp:52,atk:8,def:8,
  desc:"Not a trophy. A verse — four notes answered in kept-next order, and the rest left kept next, on purpose. It hums in four notes when the water goes still, and keeps the next keeping to itself. Max HP +56, Max MP +52, ATK +8, DEF +8."};
ORBS.next={name:"Next Orb",color:"#7ad8a8",spell:"The Ninth Keeping",mp:19,
  desc:"Slot it to cast The Ninth Keeping (19 MP): everything kept next shines at once — every foe close by is seared and slowed, and the crew mends in the light."};
["nextfin","dawnpear","tomorrowSupper","cargoNextmere"].forEach(function(id){
  if(P.inv[id]==null)P.inv[id]=0;
});
if(P.orbsOwned.next==null)P.orbsOwned.next=0;
SHOPS.eighthVerseInn={title:"THE EIGHTH VERSE",
  greet:"Alba Fen sets out six cups, counts them, and leaves the count kept next in case Odessa is ashore. “Beds, broth, and a shore the deep asked after. Sit, captain — the tomorrow-bells can wait their turn, which they are very good at.”",
  entries:[{kind:"service",id:"rest",price:64,name:"Rest until morning",icon:"moon",color:"#7ad8a8",desc:"Fully restore HP and MP."},
           {kind:"service",id:"meal",price:34,name:"Dawnpear broth",icon:"meal",color:"#ffb88a",desc:"Restore 60 HP. Something in it is definitely nextfin."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"dawnpear",price:38},
           {kind:"item",id:"elixir",price:120}]};
SHOPS.nextwrightsBothy={title:"THE NEXTWRIGHT'S BOTHY",
  greet:"Wyn Quire holds a coat up to the light and the light arrives early through it. “Meadow-cloth, captain. Kept next, never hurried. Prudence corrects the chart, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps what all of them left kept — and I keep what Silas leaves next.”",
  entries:[{kind:"gear",id:"nextmereCoat",price:2200},{kind:"gear",id:"nextmereCharm",price:1450},
           {kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"sell",id:"shell",price:48},{kind:"sell",id:"gear",price:54}]};
SHOPS.dario={title:"DARIO HOLT — PROVISIONS",
  greet:"Dario Holt weighs dawnpears against a brass chart-weight, finds the pears heavier, and leaves the ledger kept next. “Provisions, potions, tomorrow seeds for the trade, and meadow gossip at no extra charge, captain.”",
  entries:[{kind:"item",id:"dawnpear",price:36},{kind:"item",id:"potion",price:18},
           {kind:"item",id:"tonic",price:26},{kind:"item",id:"starfruit",price:34},
           {kind:"item",id:"cargoNextmere",price:165},
           {kind:"sell",id:"nextfin",price:112},{kind:"sell",id:"keptfin",price:104},
           {kind:"sell",id:"shell",price:46}]};
if(SHOPS.magic&&!SHOPS.magic.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoNextmere"}))
  SHOPS.magic.entries.push({kind:"sell",id:"cargoNextmere",price:325});
if(SHOPS.corin&&!SHOPS.corin.entries.some(function(e){return e.kind==="sell"&&e.id==="cargoNextmere"}))
  SHOPS.corin.entries.push({kind:"sell",id:"cargoNextmere",price:315});
if(L.recipes&&!L.recipes.some(function(r){return r.meal==="tomorrowSupper"}))
  L.recipes.push({meal:"tomorrowSupper",needs:{nextfin:1,dawnpear:1}});

/* ---------- geography: Nextmere, the Kept-Next Shore, in
   the middle sea south of Tendermere, east of Sothmere and
   north of the Hollow Crown, where the eighth verse's
   question had a tide to be kept next into a place. Tomorrow
   meadows, dawnpear terraces, rain pools, coral roofs. The
   ellipse is kept clear of Tendermere's south shore, of
   Sothmere's east water, of Vharune's west shore, and of
   the Hollow Crown's north landing. ----------------------- */
var NEXT={x:62,y:83,rx:9,ry:4.6};
(function carveNextmere(){
  var x,y;
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-NEXT.x)/NEXT.rx,ey=(y+.5-NEXT.y)/NEXT.ry,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.58)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.22&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  /* dawnpear terraces north, meadow rows southeast and southwest */
  stamp(worldTiles,55,79,15,4,T.IGRASS);
  stamp(worldTiles,64,84,8,4,T.ISAND);
  stamp(worldTiles,54,84,6,4,T.ISAND);
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var px=(x+.5-69)/1.5,py=(y+.5-81.8)/.7;
    if(px*px+py*py<1)worldTiles[y][x]=T.SHALLOW;
    var qx=(x+.5-57)/1.3,qy=(y+.5-86.2)/.6;
    if(qx*qx+qy*qy<1)worldTiles[y][x]=T.SHALLOW;
  }
  worldTiles[86][57]=T.ISAND; /* pool edge */
  stamp(worldTiles,69,82,4,3,T.DOCK);
  stampPath(worldTiles,71,83,62,83,1.1,T.DIRT);
  stampPath(worldTiles,62,83,59,82,1,T.DIRT);
  stampPath(worldTiles,62,83,68,82,1,T.DIRT);
  stampPath(worldTiles,62,83,67,84,1,T.DIRT);
  stampPath(worldTiles,62,83,62,86,1,T.DIRT);
  stampPath(worldTiles,62,83,54,83,1,T.DIRT);
  stampPath(worldTiles,62,83,57,86,1,T.DIRT);
  BUILDINGS.push(
    {x:56,y:79,w:6,h:3,wall:"#fff6e8",roof:"#e0654f",roofD:"#b8482f",
     sign:"THE EIGHTH VERSE",signBg:"#6e2e1e",awning:"#b8f2d8",chimney:true,door:"#6e2e1e"},
    {x:65,y:79,w:6,h:3,wall:"#f2f7e8",roof:"#2a9d8f",roofD:"#1f7a6e",
     sign:"THE NEXTWRIGHT'S BOTHY",signBg:"#1f4e46",awning:"#ffb88a",door:"#1f4e46",tower:true},
    {x:65,y:85,w:6,h:3,wall:"#fdf0dc",roof:"#8a6ae8",roofD:"#6a4ac8",
     sign:"DARIO'S PROVISIONS",signBg:"#463078",awning:"#7ad8a8",door:"#463078"});
  for(y=78;y<90;y++)for(x=52;x<75;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  var keepClear=[[54,83],[59,82],[68,82],[66,84],[62,83],[62,86],[70,83],
    [59,85],[58,82],[53,83],[60,82],[58,83],[66,82],[71,85],[63,85],
    [70,84],[55,81],[55,85],[57,86],[61,82],[69,83],[56,86],
    [61,84],[69,86],[70,82],[55,84],[54,85],[56,86],[63,85],[70,82]];
  for(y=79;y<88;y++)for(x=54;x<72;x++){
    if(worldTiles[y][x]!==T.IGRASS)continue;
    var near=false;
    keepClear.forEach(function(p){if(Math.abs(p[0]-x)<=1&&Math.abs(p[1]-y)<=1)near=true});
    if(near)continue;
    if(hash2(x*5.3,y*4.7)>.84){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.45,s:.85+hash2(y,x)*.3,nextmere:true});
      worldSolid[y][x]=true;
    }
  }
  for(y=78;y<90;y++)for(x=52;x<75;x++)
    if(worldTiles[y][x]===T.DIRT||worldTiles[y][x]===T.DOCK)worldSolid[y][x]=false;
  keepClear.forEach(function(p){
    if(worldTiles[p[1]][p[0]]!==T.SEA&&worldTiles[p[1]][p[0]]!==T.SHALLOW)
      worldSolid[p[1]][p[0]]=false;
  });
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
  LAMPS.push({x:61,y:82},{x:69,y:83},{x:62,y:85});
  LAMPS.slice(-3).forEach(function(l){worldSolid[l.y][l.x]=true});
  CRATES.push({x:55,y:84,barrel:true},{x:70,y:86,barrel:false});
  CRATES.slice(-2).forEach(function(c){worldSolid[c.y][c.x]=true});
  ROCKS.push({x:70,y:80,s:1.1,nextmere:true},{x:54,y:81,s:1,nextmere:true},
             {x:71,y:84,s:1.05,nextmere:true});
  ROCKS.slice(-3).forEach(function(r){worldSolid[r.y][r.x]=true});
  PALMS.push({x:54,y:85,lean:.16},{x:70,y:82,lean:-.13});
  worldSolid[85][54]=true;worldSolid[82][70]=true;
  SIGNS.push({x:58,y:82,name:"Nextmere Board",lines:[
    "NEXTMERE — THE KEPT-NEXT SHORE, SEVENTEENTH SHORE",
    "Inn and nextwright's bothy north, provisions southeast, and the Nextward Deep below the south stones. Mind the tomorrow-bells: ring one, and it and its neighbors borrow the next hour. Set all nine to dawn opens the Deep.",
    "— A. Fen, innkeeper. Visitors the deep has answered eight times get the good prices. Visitors it hasn't get directions home, kept next."]});
  worldSolid[82][58]=true;
  SIGNS.push({x:60,y:86,name:"Next Stone",lines:[
    "THE NEXTWARD DEEP",
    "Nine tomorrow-bells keep the reliquary. Ring a bell and it and its neighbors advance one hour — dawn, noon, dusk, night, dawn again. Set all nine to dawn, tomorrow arriving early, and take only what the kept-next shore gives back. The Unkept below keeps what nobody kept next, and the grudge."]});
  worldSolid[86][60]=true;
  worldSolid[86][62]=true;
  function reachable(tx,ty){
    var seen={},q=[[70,83]];seen["70,83"]=1;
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
  [[59,82],[68,82],[66,84],[62,83],[62,86],[54,83],[59,85],[71,85]].forEach(function(tg){
    if(!reachable(tg[0],tg[1])){
      for(var cx=Math.min(70,tg[0]);cx<=Math.max(70,tg[0]);cx++)
        if(worldTiles[83][cx]!==T.SEA&&worldTiles[83][cx]!==T.SHALLOW)worldSolid[83][cx]=false;
      for(var cy=Math.min(83,tg[1]);cy<=Math.max(83,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA&&worldTiles[cy][tg[0]]!==T.SHALLOW)worldSolid[cy][tg[0]]=false;
      for(var ti=TREES.length-1;ti>=0;ti--)
        if(TREES[ti].nextmere&&Math.abs(TREES[ti].x-tg[0])<=1&&Math.abs(TREES[ti].y-tg[1])<=1)
          TREES.splice(ti,1);
    }
  });
  worldSolid[86][62]=true;
  worldSolid[82][58]=true;
  worldSolid[86][60]=true;
  BUILDINGS.slice(-3).forEach(function(b){
    for(y=b.y;y<b.y+b.h;y++)for(x=b.x;x<b.x+b.w;x++)worldSolid[y][x]=true;
  });
})();
if(SIGNS[2])SIGNS[2].lines.push(
  "— Newest hand, same board, in mint ink: in the middle sea south of Tendermere, north of the Hollow Crown, the next current opens for crews the deep has answered eight times. Nextmere keeps its tomorrow there. Chart's in your menu, captain. Press C.");

/* clear the exact tiles the new quest points stand on, wherever they
   are, so no tree or rock ever wedges a story beat */
function clearPoint17(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- the Nextward Deep, below the next stones ------- */
var nextwardMap=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[6,8],[10,8],[33,8],[37,8],[20,7],[23,7]]);
MAPS.nextward=nextwardMap;
MAP_TORCHES.nextward=[[19,26],[24,26],[13,15],[30,15],[13,21],[30,21],[4,7],[12,7],[31,7],[39,7],[18,3],[25,3]];

/* ---------- Nextmere folk ---------- */
addNPC({name:"Alba Fen",role:"Innkeeper · The Eighth Verse",x:59,y:82,
  look:{skin:"#e8c49a",hair:"#2a4a3a",bun:true,tunic:"#ff8a6a",skirt:"#2a9d8f",apron:"#fff6e8"},
  lines:["Alba Fen. I keep the inn, the dock ledger, and the eighth verse, in that order of difficulty. Six cups, captain — seven if Odessa's ashore. I count crews the way Berta counts cups, and leave the count kept next.",
    "Mind you don't go listening at the Deep door after dark. Some guests swear the Unkept rehearses down there, unkept. I tell them it's the tomorrow-bells settling. Mostly I believe that."]});
addNPC({name:"Wyn Quire",role:"Nextwright · The Nextwright's Bothy",x:68,y:82,lantern:true,
  look:{skin:"#c98f66",hair:"#1e1a24",bun:true,headband:"#b8f2d8",tunic:"#2a9d8f",skirt:"#1f7a6e",apron:"#f7ecd8"},
  lines:["Wyn Quire. Maren charts the water her light can't reach, Willa minds the margins, Prudence corrects the revision, Agatha keeps the remainder, Juniper keeps the bloom, Tobin keeps the hearth, Silas keeps everything all six of them left kept — and I keep what Silas leaves next. Somebody has to mind what stays next.",
    "The Ninth Keeping Blade is below, in the Deep, and no — I won't sell you a copy. Some things the tomorrow-bells keep. Ring them to dawn. Earn it properly."]});
addNPC({name:"Dario Holt",role:"Provisioner & fisher · Nextmere",x:66,y:84,rod:true,
  look:{skin:"#b8895e",hair:"#4a3423",headband:"#7ad8a8",tunic:"#8a6ae8",pants:"#4a4238",satchel:true},
  lines:["Dario Holt. Provisions, potions, dawnpears from the terrace, and tomorrow seeds for the trade — Ysolt in Gulvane pays ◆325 a crate and pretends she isn't excited. I leave that in the ledger kept next. She is excited.",
    "Nextfin run mint-bright off this dock — always arriving a breath early, twice as smug. Eat before the dungeon. Every shore says it because every shore is right."]});
addNPC({name:"Wisp Fen",role:"Bell-runner · Nextmere",x:62,y:83,lantern:true,
  waypoints:[[62,83],[60,83],[62,84],[64,83]],speed:1.6,
  look:{skin:"#e8b88a",hair:"#ff8a6a",headband:"#b8f2d8",tunic:"#b8f2d8",pants:"#463078"},
  lines:["I'm Wisp. I run bell errands for Alba when the light is right, which is always, because the light here has a schedule and no gardener. Wyn is my aunt. She says the tomorrow-bells are a lock the kept-next shore picks.",
    "Dusk, noon, noon, dusk, dusk, dusk, noon, dusk, night — that's how they stand, every listening. Five and nine are already tomorrow. Ring every other bell once, and all nine stand at dawn at once. When they do, something below stands up. Don't tell Alba I said that."]});

/* ---------- Nextmere & Deep foes and treasure (appended) -- */
var KIND17={
  nextclamp:{hp:255,xp:146,gold:[98,146],name:"Nextclamp"},
  nextwraith:{hp:235,xp:150,gold:[102,150],name:"Next Wraith"},
  nextbrute:{hp:510,xp:196,gold:[140,196],name:"Nextmere Brute"},
  unkept:{hp:1620,xp:1260,gold:[1550,1850],name:"The Unkept"}
};
function addKind17(kind,map,x,y,scale){
  var base=(kind==="nextwraith"||kind==="unkept")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(KIND17[kind].hp*(scale||1));
  return e;
}
addKind17("nextclamp","world",55,80,1.25);
addKind17("nextwraith","world",70,80,1.25);
addKind17("nextbrute","world",71,87,1.4);
addKind17("nextwraith","nextward",8,10,1.3);
addKind17("nextwraith","nextward",35,10,1.3);
addKind17("nextclamp","nextward",16,20,1.35);
addKind17("nextclamp","nextward",27,20,1.35);
addKind17("nextbrute","nextward",21,13,1.5);
var nextmereBoss=addKind17("unkept","nextward",21,6,2.4);
addChest("world",71,80,{gold:760},"Nextmere coffer");
addChest("world",55,86,{item:"elixir",amount:1},"Terrace cache");
addChest("nextward",5,7,{gold:850},"Next offering coffer");
addChest("nextward",38,7,{gold:850},"Next offering coffer");
addChest("nextward",18,4,{gear:"ninthKeepingBlade"},"Next reliquary");
addChest("nextward",21,3,{orb:"next"},"The next reliquary");
addPickup("dawnpear","world",57,84,2);
addPickup("dawnpear","world",69,83,2);
addPickup("potion","nextward",12,20,1);
addPickup("tonic","nextward",31,20,1);
addPickup("dawnpear","nextward",21,18,1);
clearPoint17(71,80);clearPoint17(55,86);

/* ---------- landing, the next-current gate, doors ---------- */
LANDINGS.push({id:"nextmere",label:"Land at Nextmere",verb:"LAND",
  x:70.5,y:83.5,dir:"left",shipX:75.5,shipY:84.5,heading:0,music:.8,
  toast:"Ashore at Nextmere",sub:"Tomorrow meadows, dawnpear terraces, and light kept next."});
var _shipLocation17=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,75.5,84.5)<3)
    return"Moored at the Nextmere landing";
  return _shipLocation17();
};
/* the next current is an ellipse, not a wall: it keeps the
   shore itself, and leaves the Tendermere, Sothmere, Vharune
   and Hollow Crown roads open around it, so no earlier
   voyage is fenced */
var NEXT_GATE={x:62,y:83,rx:10.2,ry:5.9,tier:17,name:"Nextmere",
  why:"The next current sets her back like a bell being kept next. In the middle sea the chart is blank until the deep has answered eight times — the eighth verse leaves this shore kept next, and only for a crew that has heard it."};
var _updateSailing17=updateSailing;
updateSailing=function(dt){
  _updateSailing17(dt);
  if(nextmereUnlocked()||(window.__shoreUp&&!__shoreUp("nextmere"))||P.mode!=="sail")return;
  var dx=(ship.x-NEXT_GATE.x)/NEXT_GATE.rx;
  var dy=(ship.y-NEXT_GATE.y)/NEXT_GATE.ry;
  if(dx*dx+dy*dy>=1)return;
  var base=Math.atan2(ship.y-NEXT_GATE.y,ship.x-NEXT_GATE.x),placed=false;
  for(var oi=0;oi<=36&&!placed;oi++){
    var offs=oi===0?[0]:[oi*.18,-oi*.18];
    for(var oj=0;oj<offs.length;oj++){
      var a=base+offs[oj];
      var bx=clamp(NEXT_GATE.x+Math.cos(a)*NEXT_GATE.rx,3.5,144.5);
      var by=clamp(NEXT_GATE.y+Math.sin(a)*NEXT_GATE.ry,55.5,120.5);
      var ex=(bx-NEXT_GATE.x)/NEXT_GATE.rx,ey=(by-NEXT_GATE.y)/NEXT_GATE.ry;
      if(ex*ex+ey*ey>=.98&&!shipCollides(bx,by)){ship.x=bx;ship.y=by;placed=true;break}
    }
  }
  if(placed){ship.speed*=.35;P.x=ship.x;P.y=ship.y}
};
var _landAt17=landAt;
landAt=function(sp){
  if(sp.id==="nextmere"&&!nextmereUnlocked()){
    showDialogue("Nextmere, the Kept-Next Shore",[
      "The next current sets the Gullwing back like a bell being kept next. Somewhere in the middle sea there is a shore the chart politely omits — Maren's kept-next margin for it is blank, for now.",
      "“Eighth-verse water, captain,” Wren says. “Answer the Still Water in kept order, and whatever we keep next becomes a place. Not before.”"]);
    return;
  }
  _landAt17(sp);
  if(sp.id==="nextmere")setTimeout(function(){
    if(!flag("nextmereVisited")){
      setFlag("nextmereVisited");gainXp(64,P.x,P.y);
      toast("NEXTMERE — SEVENTEENTH SHORE","An inn, a nextwright's bothy, provisions, and the Nextward Deep below.",6200);
      scene([
        {who:"Nextmere, the Kept-Next Shore",text:"Tomorrow meadows holding the light in mint and coral, rain pools holding the sky the right way up for once, dawnpears on the terrace wall — and below the south stones, a door the kept-next shore keeps knocking on, politely, since the eighth verse came back with a question about next."},
        {who:"Ser Briony Hart",text:"In the middle sea, south of Tendermere, north of the Hollow Crown, exactly where the keeping-next said. Dawn shore, dusk shore, margin shore, corrected shore, uncorrected shore, growing shore, tended shore, kept shore — and now the kept-next shore, captain, in sight of the Crown. The chart is learning to keep its tomorrows."},
        {who:"Wren Halloway",text:"Seventeen shores. Seventeen. And this one only exists because the deep asked us what we would keep next, and waited for the answer to become a place — in water we've sailed for years. Together, as always. Eat before the dungeon — this shore's rule travels kept next."}],
        function(){updateObjective()});
    }
  },750);
};
function enterNextward(){
  if(!nextmereUnlocked()){
    showDialogue("The Nextward Deep",[
      "The door below the south stones is shut the way a bell shuts — gradually, and then completely. This is eighth-verse water, captain: answer the Still Water in kept order, and the kept-next shore will argue it open."]);
    return;
  }
  fadeSwap(function(){
    P.map="nextward";P.x=22.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();tone(1046,.9,"sine",.1,2093);
    if(!flag("enteredNextward")){
      setFlag("enteredNextward");gainXp(60,P.x,P.y);
      toast("THE NEXTWARD DEEP","Nine tomorrow-bells, mint water, and an Unkept keeping what nobody kept next.",6000);
      setTimeout(function(){scene([
        {who:"The Nextward Deep",text:"A hall below the terrace, nine tomorrow-bells standing in still air — dusk, noon, noon, dusk, dusk, dusk, noon, dusk, night — and at the far end, a mint brightness that stands the way wardens stand: waiting to be heard."},
        {who:"Ser Briony Hart",text:"Nine tomorrow-bells, captain, and a herald's warning for them: ring one, and it and its neighbors borrow the next hour. Set all nine to dawn, and the reliquary opens. So does the Unkept. This shore has always had a sense of occasion."},
        {who:"Wren Halloway",text:"Puzzles on the kept-next shore. Because the kept ones were getting predictable. Together, as always — and mind the water. The water minds back, in mint."}])},700);
    }else toast("The Nextward Deep","The tomorrow-bells have rearranged themselves. Politely, but kept next.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitNextward(){
  fadeSwap(function(){
    P.map="world";P.x=62.5;P.y=85.2;P.dir="up";clickTarget=null;
    placeFollowers();
    SFX.cast();toast("Back under the open sky","Nextmere's terraces hold the light once, above water this time.");
    setMusicLevel(.8);updateObjective();
  });
}
/* the nine tomorrow-bells: ring one, and it and its two
   neighbors advance one hour — dawn, noon, dusk, night, dawn
   again. They begin dusk, noon, noon, dusk, dusk, dusk,
   noon, dusk, night; ringing every bell once except five
   and nine sets all nine to dawn. The lever by the door
   resets the ninth keeping. State rides q.talk as a base-4
   number split under the sanitizer's ceiling. */
var BELL_PHASES=[
  {id:"dawn",name:"dawn",color:"#ff8a6a",freq:1046},
  {id:"noon",name:"noon",color:"#ffd98a",freq:1318},
  {id:"dusk",name:"dusk",color:"#b88ae8",freq:784},
  {id:"night",name:"night",color:"#6a5ae8",freq:392}];
var TOMORROW_BELLS=[];
for(var bi=0;bi<9;bi++)TOMORROW_BELLS.push({x:12.8+bi*2.05});
var BELL_START=[2,1,1,2,2,2,1,2,3];
function bellPhases(){
  var a=P.q.talk["#bellsNextA"],b=P.q.talk["#bellsNextB"];
  if(a==null||b==null)return BELL_START.slice();
  var n=Math.round(a)+999*Math.round(b);
  if(n<0||n>=262144)return BELL_START.slice();
  var out=[];
  for(var i=0;i<9;i++){out.push(n%4);n=Math.floor(n/4)}
  return out;
}
function setBellPhases(phases){
  var n=0;
  for(var i=8;i>=0;i--)n=n*4+phases[i];
  setNum("#bellsNextA",n%999);setNum("#bellsNextB",Math.floor(n/999));
}
function bellLine(phases){
  return phases.map(function(p,i){
    return (i+1)+" "+BELL_PHASES[p].name;
  }).join(" · ");
}
function bellDawnCount(phases){
  return phases.filter(function(p){return p===0}).length;
}
function touchBell(i){
  if(flag("bellsNextDone")){
    showDialogue("The nine tomorrow-bells",["All nine stand at dawn, and the kept-next shore braids through them companionably now. The ninth keeping, for once, is settled — kept next, on purpose."]);
    return;
  }
  var phases=bellPhases();
  [i-1,i,i+1].forEach(function(j){
    if(j>=0&&j<9)phases[j]=(phases[j]+1)%4;
  });
  setBellPhases(phases);
  tone(BELL_PHASES[phases[i]].freq,1.3,"sine",.12);
  tone(BELL_PHASES[phases[i]].freq*2,.9,"sine",.05,null,.1);
  noiseSfx(.3,.04,1600);
  [i-1,i,i+1].forEach(function(j){
    if(j>=0&&j<9)spawnBurst(TOMORROW_BELLS[j].x,20.5,BELL_PHASES[phases[j]].color,22,2,.9,.09,-1.2);
  });
  if(bellDawnCount(phases)<9){
    toast("Bell "+(i+1)+" rings, and its neighbors borrow the hour",
      bellLine(phases)+". "+bellDawnCount(phases)+" / 9 standing at dawn.",
      5200);
    updateObjective();
    return;
  }
  setFlag("bellsNextDone");gainXp(170,P.x,P.y);SFX.level();
  [1046,1318,1568,2093].forEach(function(f,fi){tone(f,1.8,"sine",.1,null,fi*.16)});
  scene([
    {who:"The Nextward Deep",text:"Dawn. Dawn. Dawn, nine times over. The tomorrow-bells stand at first light all at once, the still air braids through them in one whole ninth keeping — and the mint brightness at the far end of the hall stands up with it, unkept-straight."},
    {who:"The Unkept",text:"WHO KEEPS NEXT. WHO LEAVES THE CREW OF THE GULLWING UNKEPT. WHO COMES INTO THE INSIDE OF THE NINTH KEEPING—"},
    {who:"Ser Briony Hart",text:"Herald of Vaelmere, that's who — and I announce us myself, in nine tomorrow-bells! Captain — together, like always! The next reliquary's open, and so is whatever that is!"}],
    function(){updateObjective();toast("THE UNKEPT","Stand at dawn, captain. Mind the keeping-next.",6400)});
}
/* the next door between the kept shore and the kept-next
   shore: the current carries the Gullwing with the crew, so
   no one is ever stranded on either side of the bell */
function portalToNextmere(){
  if(!nextmereUnlocked()){
    showDialogue("The Kept-Next Shore",[
      "The mint light in the next stones is not empty. It is occupied, the way a held breath occupies a chest — and it is waiting for an eighth verse.",
      "Answer the Still Water in kept order, captain, and sail the next current in the middle sea. Then the bell will open."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=70.5;P.y=83.5;P.dir="left";clickTarget=null;
    ship.x=75.5;ship.y=84.5;ship.heading=0;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(1046,1.1,"sine",.12,2093);
    if(!flag("nextmereVisited"))setFlag("nextmereVisited");
    toast("Nextmere, the Kept-Next Shore","The terraces were listening for you, specifically. In the keeping-next, now.");
    setMusicLevel(.8);updateObjective();
  });
}
function portalToKeptmere17(){
  if(!flag("keptmereVisited")&&!flag("stillVerse7Met")){
    showDialogue("The Kept Shore",[
      "The amber light in the next stones leans toward a shore the chart shows now: Keptmere, sixteenth shore, in home waters between Gull's Rest and Sothmere.",
      "Sail there first, captain — answer the seventh verse, then the kept current in home waters. After that, lantern and bell will keep a door between them."]);
    return;
  }
  fadeSwap(function(){
    P.map="world";P.x=44.5;P.y=62.5;P.dir="left";clickTarget=null;
    ship.x=49.5;ship.y=63.5;ship.heading=0;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    SFX.cast();tone(880,1.1,"sine",.12,1760);
    toast("Keptmere, the Kept Shore","Lantern and bell keep a door between them, captain.");
    setMusicLevel(.8);updateObjective();
  });
}
staticInteract.push(
  {map:"world",x:62.5,y:86.5,r:2.4,label:"Enter the Nextward Deep",verb:"ENTER",fn:enterNextward},
  {map:"nextward",x:22.5,y:30.4,r:2.4,label:"Climb back to Nextmere",verb:"LEAVE",fn:exitNextward},
  {map:"nextward",x:22.5,y:24.5,r:2,label:"Read the next tablet",verb:"READ",fn:function(){
    showDialogue("Next Tablet",["'WE KEPT THE KEEPING-NEXT IN TOMORROW-BELLS SO THE SHORE WOULD REMEMBER WHAT THE EIGHTH VERSE ASKED. RING A BELL, AND IT AND ITS NEIGHBORS BORROW THE NEXT HOUR. SET ALL NINE TO DAWN. TAKE ONLY WHAT THE KEPT-NEXT SHORE GIVES BACK.'",
      "Underneath, in a bell-runner's careful hand: '— five and nine are already tomorrow. ring the rest once each. it hums at the edges, kept next. — W.F.'"]);}},
  {map:"nextward",x:19.5,y:27.5,r:2.2,label:"Reset the nine tomorrow-bells' ninth keeping",verb:"RESET",fn:function(){
    if(flag("bellsNextDone")){
      showDialogue("The nine tomorrow-bells",["All nine stand at dawn. The lever, wisely, declines to restart a settled ninth keeping."]);
      return;
    }
    setBellPhases(BELL_START);
    SFX.blip();tone(1046,.8,"sine",.1,2093);
    toast("The tomorrow-bells reset","Dusk, noon, noon, dusk, dusk, dusk, noon, dusk, night — the ninth keeping, from the top.",4600);
    updateObjective();
  }},
  {map:"world",x:54.5,y:83.5,r:2.3,label:"Step through to the Kept Shore",verb:"STEP IN",fn:portalToKeptmere17},
  {map:"world",x:36.5,y:58.5,r:2.3,label:"Step through to the Kept-Next Shore",verb:"STEP IN",fn:portalToNextmere},
  {map:"world",x:71.5,y:83.5,r:2.3,label:"Fish from the Nextmere dock",verb:"FISH",
   fn:function(){if(L.startFishing)
     L.startFishing({x:74,y:83.5,zone:"nextmere",label:"Fish from the Nextmere dock"})}},
  {map:"world",x:59.5,y:85.5,r:2.3,label:"Cook at the Nextmere terrace fire",verb:"COOK",
   fn:function(){if(L.openCooking)
     L.openCooking("The Nextmere terrace fire")}},
  {map:"world",x:58.5,y:82.5,r:2.3,label:"Read the trade board",verb:"READ",fn:function(){
    showDialogue("Trade Board — Nextmere",
      L.cargo?L.cargo.lines().concat(["Tomorrow Seeds — buy ◆165 from Dario Holt, sell ◆325 to Ysolt in Gulvane, ◆315 to Corin at Vaelmere."]):["Buy where it is made, sell where it is wanted.",
        "Tomorrow Seeds — buy ◆165 from Dario Holt, sell ◆325 to Ysolt in Gulvane, ◆315 to Corin at Vaelmere."]);}});
TOMORROW_BELLS.forEach(function(b,i){
  staticInteract.push({map:"nextward",x:b.x,y:20.5,r:1.9,
    label:"Ring tomorrow-bell "+(i+1)+" of nine",verb:"RING",
    fn:function(){touchBell(i)}});
});
clearPoint17(58.5,82.5);clearPoint17(59.5,85.5);clearPoint17(54.5,83.5);
clearPoint17(36.5,58.5);clearPoint17(71.5,83.5);
L.nextmereUnlocked=nextmereUnlocked;
L.nextGate=NEXT_GATE;
L.tomorrowBells=TOMORROW_BELLS;
L.bellPhases=bellPhases;
L.bellLine=bellLine;
L.bellDawnCount=bellDawnCount;
L.touchBell=touchBell;
L.enterNextward=enterNextward;
L.portalToNextmere=portalToNextmere;
L.kind17=KIND17;
})();
