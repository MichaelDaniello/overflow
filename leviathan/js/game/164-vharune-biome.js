/* =====================================================================
   WICK — VHARUNE, A FULL BIOME (islands are biomes, not stops)
   Mike's pillar, second biome after Lantern Rock: town + overworld
   exploration + cave systems + a dark tower; the ship is travel and
   progression gating (the fuel-tank gate is untouched).
   - the islet grown around its anchors: landing dock, cobble street
     teaching the layout, bell-foundry yard with two great bells on
     timber frames, Sefra's stores + bell stall, the Second Bell Inn,
     trade board, fishing rocks, tidepools, shore paths, foes kept
     to the south grass and west rocks, away from the dock
   - NEW: the foundry interior, enterable — forge, workbench and bell
     mold, the finished great bell, counter shop, kettle, sea window
   - the Sunken Choir HD: antechamber with a founders' tablet, flooded
     bell chamber with painted hanging bells that swing and ripple
     when rung (sequence state glows), choir stalls and candelabra,
     Gale Orb sanctum state sprite, painted Bell Wraith sheet, a
     founders' ladder shortcut from the west branch to the yard
   - NEW: the bell tower above the village, visible from the landing —
     base, east landing with a sea window, a Bell Wraith on the mid
     landing, and the belfry: ring the great bell, or just listen.
     The Lantern choice echoed, with its own outcome either way.
   - painted NPC sheet (Anselm, Sefra, Ivo, Pip, Sanna, Tamsin),
     props atlas, wraith sheet, foundry backdrop — 1,081 KB new art,
     lazy-loaded on approach; ground/bench/crate/tablet art shared
     with the Gulvane/Sothmere/Lantern layers. Saves: new flags ride
     in P.q.scenes, chests/pickups/NPCs appended — old LEV2 codes load
     unchanged. No softlocks: every chamber walks back out, death
     still wakes at the inn, the ship is never stranded. — Wick
   ===================================================================== */
(function(){
"use strict";
var HV={version:"vharune-biome-1",assets:{},loadMs:{},loaded:false};
window.__vharuneBiome=HV;
if(window.LEVIATHAN)LEVIATHAN.vharuneBiome=HV;
function flag(k){return !!(P.q&&P.q.scenes&&P.q.scenes[k])}
function setFlag(k){if(P.q&&P.q.scenes)P.q.scenes[k]=true}
function dark(){return clamp(-Math.sin(((P.q?P.q.dayT:.32)-.25)*Math.PI*2),0,1)}

/* ---------- lazy assets: nothing fetched until Vharune is near ---------- */
var imgs={};
function loadImg(key,src){
  if(imgs[key])return imgs[key];
  var im=new Image(),t0=performance.now();
  im.onload=function(){
    var done=function(){HV.assets[key]=true;HV.loadMs[key]=Math.round(performance.now()-t0)};
    if(im.decode)im.decode().then(done,done);else done();
  };
  im.onerror=function(){HV.assets[key]="failed"};
  im.src=src;imgs[key]=im;return im;
}
function ready(im){return im&&im.complete&&im.naturalWidth>0}
function loadVharuneArt(){
  if(HV.loaded)return;HV.loaded=true;
  loadImg("props","assets/vharune-props-hd.webp");       /* 387 KB */
  loadImg("npcs","assets/vharune-npcs-hd.webp");         /* 251 KB */
  loadImg("wraith","assets/bell-wraith-hd.webp");        /* 149 KB */
  loadImg("foundry","assets/vharune-foundry-hd.webp");   /* 294 KB */
  loadImg("lanternProps","assets/lantern-props-hd.webp");/* shared, cached */
  loadImg("captain","assets/captain-walk-hd.webp");      /* cached */
  loadImg("wren","assets/wren-walk-hd.webp");            /* cached */
  loadImg("ground","assets/undercroft-ground-hd.webp");  /* cached */
  if(window.__hdSothmere&&__hdSothmere.load)__hdSothmere.load();
}
HV.load=loadVharuneArt;
function nearVharune(){
  if(P.map==="grotto"||P.map==="belltower")return true;
  if(P.map!=="world")return false;
  return dist(P.x,P.y,88,88)<55||dist(ship.x,ship.y,88,88)<55;
}
var _landAtV=landAt;
landAt=function(sp){if(sp.id==="vharune")loadVharuneArt();_landAtV(sp)};
var _enterGrottoV=enterGrotto;
enterGrotto=function(){loadVharuneArt();_enterGrottoV()};

/* =====================================================================
   GEOGRAPHY — the islet grown into a biome
   Landing, dock, ship mooring, foundry, stores, Choir door and the
   Gale reliquary keep their coordinates (saves land sane); the islet
   grows around them. Only sea/shallow tiles are claimed, so the
   Lantern channel north and the Crown water south are untouched.
   ===================================================================== */
(function carveVharune(){
  var x,y;
  for(y=74;y<=102;y++)for(x=72;x<=106;x++){
    if(x>=100||y>=97||(x<80&&y>=89))continue; /* neighbours' straits */
    var ex=(x+.5-88.5)/13,ey=(y+.5-88.5)/10.3,ed=ex*ex+ey*ey;
    var t=worldTiles[y][x];
    if(ed<1&&(t===T.SEA||t===T.SHALLOW)){
      worldTiles[y][x]=ed<.78?T.IGRASS:T.ISAND;
      worldSolid[y][x]=false;
    }else if(ed<.78&&t===T.ISAND){
      worldTiles[y][x]=T.IGRASS;   /* grass heart, sand only at the rim */
    }else if(ed>=1&&ed<1.18&&t===T.SEA){
      worldTiles[y][x]=T.SHALLOW;worldSolid[y][x]=true;
    }
  }
  function path(x1,y1,x2,y2,r,v){
    var steps=Math.ceil(dist(x1,y1,x2,y2)*2);
    for(var i=0;i<=steps;i++){
      var px=lerp(x1,x2,i/steps),py=lerp(y1,y2,i/steps);
      for(var j=Math.floor(py-r);j<=py+r;j++)for(var k=Math.floor(px-r);k<=px+r;k++){
        if(!worldTiles[j]||worldTiles[j][k]==null)continue;
        var tt=worldTiles[j][k];
        if(dist(k+.5,j+.5,px,py)<=r+.4&&tt!==T.SEA&&tt!==T.SHALLOW&&tt!==T.DOCK)
          worldTiles[j][k]=v;
      }
    }
  }
  path(86.5,80.5,87.2,85,1.05,T.PATH);     /* dock → street */
  path(87.2,85,87.5,90.3,1.05,T.PATH);     /* street → yard */
  path(81.5,90.5,95.5,90.5,1.0,T.PATH);    /* east–west street */
  path(82.5,89.6,86.5,90.2,1.5,T.PLAZA);   /* foundry yard */
  path(84,90.5,83.3,94,.95,T.PATH);        /* street → inn door */
  path(88.5,80.9,93,81.2,.85,T.DIRT);      /* north shore → tower */
  path(93,81.2,95.2,81.8,.85,T.DIRT);
  path(95.5,90.3,98.4,88,.85,T.DIRT);      /* east loop → tower */
  path(98.4,88,98.4,83.5,.85,T.DIRT);
  path(98.4,83.5,97.6,82.4,.85,T.DIRT);
  path(87.5,90.5,88.2,94.2,1.0,T.DIRT);    /* street → Choir door */
  path(82,88,78.6,86.8,.85,T.DIRT);        /* west shore / fishing rocks */
  path(92,91.2,95.5,94,.85,T.DIRT);        /* south-east grass */
  path(83.3,96.9,85,97.4,.8,T.DIRT);       /* inn → south shore */
  function solid(px,py){if(worldSolid[py]&&worldSolid[py][px]!=null)worldSolid[py][px]=true}
  /* bell tower base, inn, yard dressing, board, arch */
  solid(95,80);solid(96,80);solid(97,80);solid(95,81);solid(96,81);solid(97,81);
  for(y=94;y<=95;y++)for(x=81;x<=85;x++)solid(x,y);          /* Second Bell Inn */
  solid(82,90);                                              /* great yard bell */
  solid(88,90);                                              /* small yard bell */
  solid(80,90);                                              /* yard forge */
  solid(83,92);                                              /* bell mold */
  solid(89,93);                                              /* ingot cart */
  solid(94,90);                                              /* bell stall */
  solid(88,81);                                              /* trade board */
  solid(87,95);solid(89,95);                                 /* Choir arch cheeks */
  solid(78,83);solid(98,88);solid(80,97);                     /* pines */
  LAMPS.push({x:89,y:88},{x:94,y:82},{x:82,y:93});
  solid(89,88);solid(94,82);solid(82,93);
  /* Matmere's coir strait and Windowmere's bell strait stay water:
     no walking into a later shore from Vharune's rim */
  for(y=89;y<=97;y++){worldTiles[y][79]=T.SHALLOW;worldSolid[y][79]=true}
  for(x=91;x<106;x++){worldTiles[96][x]=T.SHALLOW;worldSolid[96][x]=true}
  for(x=81;x<=86;x++){worldTiles[97][x]=T.ISAND;worldSolid[97][x]=false} /* inn step shore */
  /* move dressing that the biome layout now stands on */
  PALMS.forEach(function(p){if(p.x===79&&p.y===92){p.x=80;p.y=93;worldSolid[93][80]=true}});
  CRATES.forEach(function(c){if(c.x===84&&c.y===90){c.x=80;c.y=89}});
  /* foes away from the dock: south grass and west rocks only */
  enemies.forEach(function(e){
    if(e.map!=="world")return;
    if(Math.abs(e.homeX-80.5)<.1&&Math.abs(e.homeY-92.5)<.1){
      e.x=e.homeX=97.5;e.y=e.homeY=90.5;}
    if(Math.abs(e.homeX-88.5)<.1&&Math.abs(e.homeY-93.5)<.1&&e.type==="wraith"){
      e.x=e.homeX=94.5;e.y=e.homeY=95.5;}
  });
  /* the weathered chest was inside Sefra's footprint; it sits on the
     tower hill now, where the path teaches you to look up */
  chests.forEach(function(c){
    if(c.map==="world"&&Math.abs(c.x-96.5)<.1&&Math.abs(c.y-86.5)<.1){
      c.x=98.5;c.y=79.5;worldSolid[79][98]=true;}
  });
  /* villagers take their biome posts */
  function byName(n){return npcs.filter(function(m){return m.name===n})[0]}
  var anselm=byName("Anselm Rye"),sefra=byName("Sefra Marrow"),
      pip=byName("Pip Rye"),ivo=byName("Ivo Pell");
  if(anselm){anselm.x=84.8;anselm.y=91.3;anselm.dir="down";
    if(anselm.lines.length<3)anselm.lines.push(
      "Yard's yours to wander, captain — forge west, bells east, Sanna's inn past the mold, and the tower up the north shore. It rings sometimes when nothing's touched it. We don't discuss the tower before breakfast.");}
  if(pip){pip.x=87.6;pip.y=90.9;pip.dir="right";
    if(pip.lines.length<3)pip.lines.push(
      "Tamsin rings the tower bell at dawn and dusk. Some nights it rings a third time, all by itself, and she pretends she did it. I can tell. The rope doesn't move.");}
  if(sefra){sefra.waypoints=[[92.5,90.5],[91.5,92],[93.5,92.5],[95.5,92.3]];
    if(sefra.lines.length<3)sefra.lines.push(
      "Sanna Rye keeps the Second Bell past the foundry yard — beds, broth, and a bell over the door that rings when the Choir does. Trade board's by the dock, if cargo's your business.");}
  if(ivo&&ivo.lines.length<3)ivo.lines.push(
    "West rocks fish well at first light, and the tower hill's the best view this side of the Crown. Mind the south grass, though. The crabs have unionized.");
  var sign=SIGNS.filter(function(s){return s.name==="Vharune Signpost"})[0];
  if(sign&&sign.lines.length<3)
    sign.lines.push("Fresh chalk underneath: 'TOWER NORTH SHORE · INN WEST · TRADE BOARD BY THE DOCK · CHOIR SOUTH, IF YOU MUST.'");
  if(window.LEVIATHAN&&LEVIATHAN.chartDests)
    LEVIATHAN.chartDests.forEach(function(d){
      if(d.id==="vharune"){d.rx=13;d.ry=10.3}
    });
})();

/* ---------- the bell tower map ---------- */
MAPS.belltower=makeCavern(26,24,
  [[9,18,9,5],[14,12,8,6],[8,7,10,5],[4,2,11,6],
   [13,16,2,3],[15,10,2,3],[9,5,2,3]],
  [],
  [[10,19],[16,19],[15,13],[20,13],[9,8],[16,8],[5,3],[13,3]]);
MAP_TORCHES.belltower=[[10,19],[16,19],[15,13],[21,13],[9,8],[17,8],[5,3],[13,6]];

/* ---------- foes, treasure, pickups (appended: save indices hold) ---------- */
addEnemy("tideclamp","world",77,87,1.1);            /* west rocks */
var towerWraith=addEnemy("wraith","belltower",12,9,1.25);
towerWraith.kind="bellwraith";towerWraith.hp=towerWraith.maxHp=Math.round(60*1.25);
addEnemy("wraith","belltower",18,14,1.15);          /* east landing */
addChest("belltower",12,6,{gold:140},"Ringer's strongbox");
addChest("grotto",31,12,{item:"elixir",amount:1},"Ringer's cache");
addPickup("shell","world",78,88,1);
addPickup("herb","world",98,93,2);
addPickup("herb","grotto",15,20,1);
addPickup("potion","belltower",20,16,1);
var galeChest=chests.filter(function(c){return c.loot&&c.loot.orb==="gale"})[0];

/* ---------- new villagers: innkeeper + bell-ringer ---------- */
SHOPS.secondbell={title:"THE SECOND BELL INN",
  greet:"Sanna Rye sets a mug down before you've asked. “Beds, broth, and the bell over the door rings when the Choir does. You'll get used to it. Everyone says that.”",
  entries:[{kind:"service",id:"rest",price:18,name:"Rest until morning",icon:"moon",color:"#7a9ab0",
            desc:"A bed under the eaves, broth at dawn, HP and MP restored. The bell over the door keeps the night watch."},
           {kind:"service",id:"meal",price:10,name:"Bell-founder's supper",icon:"meal",color:"#e8a13a",
            desc:"Salt pork, pepper greens, and bread with a crust like a bell rim. Restores 16 HP."},
           {kind:"item",id:"bread",price:8},{kind:"item",id:"herb",price:12},
           {kind:"sell",id:"shell",price:26,desc:"Sanna threads them on the inn bell rope. A spiral for every guest who stayed."}]};
addNPC({name:"Sanna Rye",role:"Innkeeper · The Second Bell",x:85,y:96,
  action:"shop:secondbell",dir:"left",
  look:{skin:"#e8b88a",hair:"#a85a2e",tunic:"#4a7ab8",skirt:"#35609a",apron:"#fff2d8"},
  waypoints:[[85,96],[86,95]],speed:1.0,
  lines:["Sanna Rye. Anselm's sister, which means I grew up inside the sound of bells and chose the one job on Vharune with a kettle in it.",
    "The Second Bell's named for the one in the Choir, or the tower, depending who's telling it. Sleep here and you'll hear whichever one rings first. Beds are honest, broth is better."]});
addNPC({name:"Tamsin Vale",role:"Bell-ringer · Vharune tower",x:94,y:82,
  dir:"down",
  look:{skin:"#c98f66",hair:"#2e3a4a",tunic:"#2a9d8f",pants:"#3a4a5e"},
  waypoints:[[94,82],[93,83]],speed:1.1,
  lines:["Tamsin Vale. I ring the tower bell at dawn and dusk, same as my mother, same as hers. The stairs are open, captain — ringers don't lock a bell against friends.",
    "Some nights there's a third toll and the rope never moves. Anselm says it's the Choir answering. Pip says it's the tower practising. I say: climb up and listen for yourself, then tell me which of us is right."]});

/* ---------- transitions ---------- */
function enterFoundry(){loadVharuneArt();FND.openSoon=true;
  fadeSwap(function(){
    FND.open=true;FND.openSoon=false;FND.tea=false;
    FND.cap.x=480;FND.cap.y=632;FND.cap.dir="up";
    FND.wre.x=414;FND.wre.y=646;FND.wre.dir="right";
    FND.mar.x=548;FND.mar.y=650;FND.mar.dir="left";
    FND.trail=[];FND.click=null;clickTarget=null;
    if(!flag("vharuneFoundry")){
      setFlag("vharuneFoundry");gainXp(8,P.x,P.y);
      toast("THE VHARUNE BELL FOUNDRY","Forge-light, bell-metal, and a kettle keeping time.",5200);
    }else toast("The Bell Foundry","The forge breathes in, slow and orange.");
    setMusicLevel(.55);
  });
}
function exitFoundry(){
  fadeSwap(function(){
    FND.open=false;FND.click=null;clickTarget=null;
    P.x=84.5;P.y=89.4;P.dir="down";placeFollowers();
    toast("Back in the foundry yard","Bells east, inn west, tower north.");
    setMusicLevel(.7);updateObjective();
  });
}
function enterTower(){
  loadVharuneArt();
  fadeSwap(function(){
    P.map="belltower";P.x=13.5;P.y=21.6;P.dir="up";clickTarget=null;
    placeFollowers();
    if(!flag("vharuneTower")){
      setFlag("vharuneTower");gainXp(10,P.x,P.y);
      toast("THE BELL TOWER","Stone stairs, sea windows, and a great bell that rings untouched.",5600);
    }else toast("The Bell Tower","The stairs remember your step.");
    setMusicLevel(.48);updateObjective();
  });
}
function exitTower(){
  fadeSwap(function(){
    P.map="world";P.x=96.5;P.y=82.9;P.dir="down";clickTarget=null;
    placeFollowers();toast("Back on the tower hill","The village below, the Choir below that.");
    setMusicLevel(.7);updateObjective();
  });
}
function choirShortcut(){
  fadeSwap(function(){
    P.map="world";P.x=82.6;P.y=91.9;P.dir="down";clickTarget=null;
    placeFollowers();
    toast("Up the founders' ladder","You surface in the foundry yard, blinking, with bell-metal dust on your boots.");
    setMusicLevel(.7);updateObjective();
  });
}
HV.enterFoundry=enterFoundry;HV.exitFoundry=exitFoundry;
HV.enterTower=enterTower;HV.exitTower=exitTower;

/* ---------- bell animation state ---------- */
var bellSwing={low:0,high:0,middle:0,yard:0,tower:0};
var lastBellSeq="",lastBellsDone=false;
function watchBells(){
  if(!P.q)return;
  var seq=(P.q.bells||[]).join(",");
  if(seq!==lastBellSeq){
    if(seq.length>lastBellSeq.length){
      var id=(P.q.bells||[])[P.q.bells.length-1];
      if(id)bellSwing[id]=performance.now();
    }
    lastBellSeq=seq;
  }
  if(P.q.bellsDone&&!lastBellsDone){
    bellSwing.middle=performance.now();lastBellsDone=true;
  }
}
function affV(name,n){
  if(P.q&&P.q.aff)P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0&&typeof dmgNumber==="function")
    dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" \u2665","heal");
}
function ringYardBell(){
  bellSwing.yard=performance.now();
  tone(147,1.8,"sine",.16);tone(147*2.76,1.2,"sine",.05,null,.02);
  spawnBurst(82.3,89.2,"#f2cd72",20,1.8,.9,.09,-1);
  if(!flag("yardBell")){
    setFlag("yardBell");gainXp(6,P.x,P.y);
    showDialogue("The yard bell",[
      "You haul the rope and the great bell speaks — low, round, and pleased with itself. Every gull on the dock leaves at once, in formation, like they've rehearsed it.",
      "Anselm, without looking up: “That's the harbor bell's voice, captain. Cast true. The ones below the cliff are its older sisters.”"]);
  }else toast("The yard bell tolls","Somewhere under the cliff, something tolls back — companionably.");
}
function towerWindow(side){
  var first=!flag("towerView");
  if(first){setFlag("towerView");gainXp(8,P.x,P.y)}
  var night=dark()>.35;
  showDialogue("The Sea Window",night?[
    "Dark water in every direction, Lantern Rock's beam writing its one bright sentence to the north, and below you the village lamps and the black cliff where the Choir sings.",
    "Wren, quietly: “Two lights, one bell, and the deep keeping time under all of it. Captain, we're collecting quite the orchestra.”"]:[
    "The whole voyage in one frame: Gulvane's roofs northwest, Sothmere's stones west, Lantern Rock's tower north — and south, water the charts leave blank, glittering like it knows the words.",
    "From up here Vharune looks like a held note. Tamsin would say that's the tower lying to you, kindly."]);
}
function tendTowerBell(){
  if(flag("towerChoice")){
    showDialogue("The Great Bell",[
      flag("towerRung")?
        "The bell hangs quiet now, but the village below still talks about the morning it answered itself. Tamsin has started leaving the rope coiled your way.":
        "The bell hangs quiet, and you listen the way you did before. Under the wind, under the gulls, the note below G keeps its slow time — and now it knows your step on the stairs.",
      P.marenJoined?"Maren rests a hand on the bell's rim. “Charted, heard, and left ringing. That's the keeper's way, captain.”":
                    "Wren leans on the belfry rail. “Whatever it is down there, it keeps excellent time. So do we.”"]);
    return;
  }
  window.LEVIATHAN.playScene([{who:"The Great Bell",
    text:"The belfry is all wind and bronze. The great bell hangs over the village, the rope worn smooth by three generations of ringers — and below the floor, through the stone, the Sunken Choir hums its low note up to meet it.",
    choice:[{label:"Ring it, ringer-fashion",
      effect:function(){
        setFlag("towerChoice");setFlag("towerRung");
        bellSwing.tower=performance.now();
        tone(98,2.4,"sine",.18);tone(98*2.76,1.6,"sine",.06,null,.03);
        tone(147,1.8,"sine",.1,null,.5);tone(196,1.6,"sine",.08,null,1);
        spawnBurst(P.x,P.y-1.4,"#f2cd72",34,2.4,1.1,.1,-1.2);
        P.inv.elixir=(P.inv.elixir||0)+1;gainXp(16,P.x,P.y);updateHUD();
        affV("Tamsin Vale",1);affV("Pip Rye",1);
        return["You haul the rope the way Tamsin showed you — weight, not strength — and the great bell speaks over the whole island. The yard bell answers. Then, a breath later, from under the south cliff, the Choir answers too.",
          "By the time you climb down, half the village is in the street looking up, and Sanna is pressing a tide elixir into your hand. “For the ringer,” she says. (Tide Elixir +1)"];
      }},
     {label:"Just listen, a while",
      effect:function(){
        setFlag("towerChoice");setFlag("towerListened");
        gainXp(16,P.x,P.y);
        if(P.marenJoined)affV("Maren Quill",1);
        affV("Wren Halloway",1);
        return["You don't touch the rope. You stand in the wind with your hand near — not on — the bronze, and listen: gulls, rigging, the village below, and under it all the Choir's note rising through the tower stone like sap through a tree.",
          "The bell hums, very faintly, in sympathy. It was never ringing untouched. It was answering. Wren: “Captain. That's the whole mystery, isn't it. Everything down there is answering something.”"];
      }}]}]);
}

/* ---------- interacts ---------- */
staticInteract.push(
  {map:"world",x:84.5,y:89.2,r:2.3,label:"Enter the bell foundry",verb:"ENTER",fn:enterFoundry},
  {map:"world",x:96.5,y:82.7,r:2.2,label:"Climb the bell tower",verb:"CLIMB",fn:enterTower},
  {map:"world",x:82.3,y:91.3,r:2.2,label:"Ring the yard bell",verb:"RING",fn:ringYardBell},
  {map:"world",x:83.3,y:96.9,r:2.3,label:"Enter the Second Bell Inn",verb:"ENTER",fn:function(){
    loadVharuneArt();openShop("secondbell");}},
  {map:"world",x:88.9,y:82.6,r:2.2,label:"Read the trade board",verb:"READ",fn:function(){
    var lines=(typeof tradeLines==="function")?tradeLines():
      ["Buy where it is made, sell where it is wanted. The Gullwing's hold is yours to fill, captain — cargo boards at Gulvane pier and Port Serein keep the going prices."];
    lines.push("— chalked fresh at Vharune: bell-metal out, brass and salt pork in. Sefra's stores east, foundry west, and mind the Choir bells if you're selling silence.");
    showDialogue("Trade Board — Vharune Dock",lines);}},
  {map:"grotto",x:4.6,y:8.2,r:2.2,label:"Take the founders' ladder up",verb:"CLIMB",fn:choirShortcut},
  {map:"grotto",x:24.6,y:29.4,r:2.1,label:"Read the founders' tablet",verb:"READ",fn:function(){
    if(!flag("choirTablet")){setFlag("choirTablet");gainXp(8,P.x,P.y)}
    showDialogue("The Founders' Tablet",[
      "'WE CAST THE THREE BELLS TO RING UNDER WATER, LOW, HIGH, MIDDLE, LIKE THE TIDE COMING IN. THE CHOIR IS NOT A TOMB. IT IS AN INSTRUMENT.'",
      "'IF THE WATER STANDS STILL, LEAVE. IF IT HUMS, THE DEEP IS PRACTISING ITS PART. RING TRUE AND IT WILL KEEP TIME WITH YOU INSTEAD OF AT YOU.'",
      "Underneath, newer, in Pip's hand: 'I am NOT allowed down here. — P.R.'"]);}},
  {map:"belltower",x:13.5,y:22.6,r:2.2,label:"Step back out to the hill",verb:"LEAVE",fn:exitTower},
  {map:"belltower",x:20.6,y:13.4,r:2.2,label:"Look out the sea window",verb:"LOOK",fn:function(){towerWindow("east")}},
  {map:"belltower",x:13.4,y:3.6,r:2.2,label:"Look out the belfry window",verb:"LOOK",fn:function(){towerWindow("north")}},
  {map:"belltower",x:7.2,y:5.6,r:2.5,label:"The great bell",verb:"LISTEN",fn:tendTowerBell}
);
/* fishing the west rocks, beside the landing spot that already exists */
var rockSpot={x:76.9,y:87.4,zone:"vharune",label:"Fish the Vharune west rocks"};
if(typeof FISH_SPOTS!=="undefined")FISH_SPOTS.push(rockSpot);
staticInteract.push({map:"world",x:rockSpot.x,y:rockSpot.y,r:2.3,
  label:rockSpot.label,verb:"FISH",fn:function(){
    if(window.LEVIATHAN&&LEVIATHAN.startFishing)LEVIATHAN.startFishing(rockSpot)}});

/* =====================================================================
   PAINTED PROPS + DRESSING
   ===================================================================== */
var PROP={tower:[0,0],foundry:[1,0],inn:[2,0],cavearch:[3,0],
  greatbell:[0,1],smallbell:[1,1],forge:[2,1],stall:[3,1],
  choirbell:[0,2],stalls:[1,2],candelabra:[2,2],board:[3,2],
  cart:[0,3],mold:[1,3],tidepool:[2,3],pine:[3,3]};
var LPROP={bench:[0,1],crates:[1,1],dockpost:[3,0],gull:[2,2],
  wall:[3,2],bush:[1,3],driftwood:[2,3],steps:[3,3],tablet:[1,2]};
function glowSpriteV(kind){
  if(glowSpriteV.cache&&glowSpriteV.cache[kind])return glowSpriteV.cache[kind];
  glowSpriteV.cache=glowSpriteV.cache||{};
  var c=document.createElement("canvas");c.width=c.height=128;
  var g=c.getContext("2d");
  var stops={warm:["rgba(255,222,150,.85)","rgba(255,205,120,.32)","rgba(255,205,120,0)"],
             forge:["rgba(255,170,90,.9)","rgba(240,110,50,.35)","rgba(240,110,50,0)"],
             teal:["rgba(120,240,230,.85)","rgba(70,200,210,.32)","rgba(70,200,210,0)"],
             green:["rgba(170,255,210,.9)","rgba(90,220,160,.35)","rgba(90,220,160,0)"],
             gold:["rgba(255,230,160,.9)","rgba(242,205,114,.35)","rgba(242,205,114,0)"]}[kind];
  var gr=g.createRadialGradient(64,64,2,64,64,64);
  gr.addColorStop(0,stops[0]);gr.addColorStop(.4,stops[1]);gr.addColorStop(1,stops[2]);
  g.fillStyle=gr;g.fillRect(0,0,128,128);
  glowSpriteV.cache[kind]=c;return c;
}
function glowV(kind,x,y,r,alpha){
  ctx.save();ctx.globalAlpha=alpha;
  ctx.drawImage(glowSpriteV(kind),x-r,y-r,r*2,r*2);ctx.restore();
}
function drawCell(im,cell,cxTile,baseYTile,hTiles,opts){
  opts=opts||{};
  if(!ready(im))return false;
  var h=hTiles*TILE,w=h;
  ctx.save();
  if(opts.alpha!=null)ctx.globalAlpha=opts.alpha;
  ctx.translate(cxTile*TILE,baseYTile*TILE);
  if(opts.rot)ctx.rotate(opts.rot);
  if(opts.flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(im,cell[0]*320,cell[1]*320,320,320,-w/2,-h*(312/320),w,h);
  ctx.restore();
  return true;
}
function drawPropV(name,cx,baseY,h,opts){return drawCell(imgs.props,PROP[name],cx,baseY,h,opts)}
function drawPropL2(name,cx,baseY,h,opts){return drawCell(imgs.lanternProps,LPROP[name],cx,baseY,h,opts)}
function behindV(x,y,halfW){
  return P.mode==="foot"&&P.y<y-.15&&P.y>y-3.6&&Math.abs(P.x-x)<halfW;
}
function plaque(cx,baseY,label,bg){
  var fs=12.5;
  ctx.font="800 "+fs+"px Cinzel,serif";
  while(ctx.measureText(label).width>168&&fs>8){
    fs-=.8;ctx.font="800 "+fs+"px Cinzel,serif";
  }
  var sw=ctx.measureText(label).width+30,sh=26;
  var sx=cx-sw/2,sy=baseY-96;
  ctx.strokeStyle="#3a2c1e";ctx.lineWidth=3.4;ctx.lineCap="round";
  [-1,1].forEach(function(side){
    ctx.beginPath();
    ctx.moveTo(cx+side*(sw/2-14),sy+2);
    ctx.lineTo(cx+side*(sw/2-14),sy-13);ctx.stroke();
    circ(cx+side*(sw/2-14),sy-14,3.2,"#c8983a");
  });
  R(sx+3,sy+5,sw,sh,"rgba(30,20,12,.35)");
  R(sx-3,sy-3,sw+6,sh+6,"#4a3423");
  R(sx,sy,sw,sh,bg||"#5e4630");
  ctx.strokeStyle="#f2cd72";ctx.lineWidth=2;
  ctx.strokeRect(sx+3.5,sy+3.5,sw-7,sh-7);
  ctx.fillStyle="#fff3d0";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText(label,cx,sy+sh/2+1);
}
/* the foundry hall replaces its atlas building; Sefra's stores keeps
   the painted atlas facade, with the bell stall dressing its front */
var _drawBuildingV=drawBuilding;
drawBuilding=function(b,t){
  if(b.sign!=="VHARUNE BELL FOUNDRY"||!ready(imgs.props)){
    _drawBuildingV(b,t);return;
  }
  var cx=b.x+b.w/2,baseY=b.y+b.h+.95;
  ell(cx*TILE,(baseY-.1)*TILE,150,17,"rgba(24,58,44,.30)");
  var alpha=behindV(cx,baseY,4.6)?.45:1;
  drawPropV("foundry",cx,baseY,8.6,{alpha:alpha});
  if(alpha<1)return;
  glowV("forge",(cx+2.1)*TILE,(baseY-2.2)*TILE,74,
    .5+.14*Math.sin(t*9)+.18*dark());
  for(var i=0;i<5;i++){
    var ph=((t*.16+i/5)%1);
    ctx.globalAlpha=.32*(1-ph);
    circ((cx+1.9)*TILE+ph*26+Math.sin(t*1.3+i*2)*3,(baseY-7.9)*TILE-ph*54,
      4.5+ph*11,"#f4f6f8");
    ctx.globalAlpha=1;
  }
  plaque(cx*TILE,baseY*TILE,"VHARUNE BELL FOUNDRY","#6e3a28");
};
/* the Choir mouth gets its own flooded arch, not Sothmere's */
var _drawDoorArchV=drawDoorArch;
drawDoorArch=function(t,ax,ay){
  if(ax!==88.5||!ready(imgs.props)){_drawDoorArchV(t,ax,ay);return}
  ell(88.5*TILE,96.6*TILE,66,14,"rgba(20,60,40,.32)");
  var alpha=behindV(88.5,96.5,2.4)?.5:1;
  drawPropV("cavearch",88.5,96.65,4.9,{alpha:alpha});
  if(alpha<1)return;
  glowV("teal",88.5*TILE,94.6*TILE,72,.5+.14*Math.sin(t*2.2));
  ctx.strokeStyle="rgba(190,250,245,.8)";ctx.lineWidth=2;ctx.lineCap="round";
  for(var i=0;i<3;i++){
    var wy=96.15*TILE+i*10+Math.sin(t*2.6+i*2)*2,ww=30-i*6;
    ctx.globalAlpha=.55-i*.13;
    ctx.beginPath();ctx.moveTo(88.5*TILE-ww,wy);
    ctx.quadraticCurveTo(88.5*TILE,wy-4,88.5*TILE+ww,wy);ctx.stroke();
  }
  ctx.globalAlpha=1;
};
/* dressing, y-sorted with everything else */
var DRESS_V=[
  ["tower",96.5,82.25,8.8],["inn",83.3,96.55,6.1],
  ["greatbell",82.3,91.15,3.5],["smallbell",88.6,90.85,2.7],
  ["forge",80.6,90.9,2.3],["mold",83.4,93.1,2.0],
  ["stall",94.8,91.1,3.1],["cart",89.4,94.2,2.4],
  ["board",88.9,82.15,2.5],
  ["candelabra",86.7,96.3,1.9],["candelabra",90.3,96.3,1.9],
  ["tidepool",77.8,88.4,2.4],["tidepool",98.9,92.4,2.2],
  ["tidepool",85.9,99.0,2.0],
  ["pine",78.5,84.1,4.5],["pine",98.8,88.9,4.3],["pine",80.8,97.6,4.1]
];
var DRESS_L=[
  ["bench",86.3,94.1,1.85],["bench",91.8,89.3,1.8],
  ["dockpost",84.3,79.9,2.0],["dockpost",88.7,79.9,2.0],
  ["gull",83.9,77.4,1.9],["gull",99.4,94.8,1.9],
  ["wall",93.6,95.6,1.7],["bush",90.6,89.2,1.5],
  ["bush",81.6,88.9,1.45],["bush",97.9,89.4,1.5],
  ["driftwood",97.8,95.4,1.9],["crates",79.8,89.0,1.8]
];
var _extraPropsV=window.__extraProps;
window.__extraProps=function(add,vis,t){
  if(_extraPropsV)_extraPropsV(add,vis,t);
  if(P.map==="world"&&ready(imgs.props)){
    DRESS_V.forEach(function(p){
      if(!vis(p[1],p[2]))return;
      add(p[2],function(){
        shadow(p[1],p[2]+.04,p[3]*.36);
        var alpha=((p[0]==="tower"||p[0]==="inn")&&behindV(p[1],p[2],3.6))?.45:1;
        var rot=0;
        if(p[0]==="greatbell"){
          var age=(performance.now()-bellSwing.yard)/1000;
          if(age<3)rot=Math.sin(age*5.2)*.05*Math.exp(-age*1.1);
          else rot=Math.sin(t*.9)*.006;
        }
        if(p[0]==="pine")rot=Math.sin(t*1.15+p[1]*1.7)*.009;
        drawPropV(p[0],p[1],p[2]+.05,p[3],
          {alpha:alpha,rot:rot,flip:hash2(p[1],p[2])>.5&&p[0]!=="inn"&&p[0]!=="tower"});
        if(p[0]==="tower"){
          glowV("warm",p[1]*TILE,(p[2]-5.6)*TILE,52,.5+.25*dark()+.07*Math.sin(t*6));
          if(flag("towerRung")&&Math.sin(t*2.2)>.55)
            glowV("gold",p[1]*TILE,(p[2]-6.7)*TILE,64,.4);
        }
        if(p[0]==="inn"&&alpha===1)
          plaque(p[1]*TILE,(p[2]+.35)*TILE,"THE SECOND BELL","#35609a");
        if(p[0]==="forge")
          glowV("forge",p[1]*TILE,(p[2]-1)*TILE,54,.55+.15*Math.sin(t*10+p[1]));
        if(p[0]==="candelabra")
          glowV("warm",p[1]*TILE,(p[2]-1.5)*TILE,42,.55+.1*Math.sin(t*8+p[1]*3));
        if(p[0]==="board")
          glowV("warm",(p[1]+.85)*TILE,(p[2]-1.6)*TILE,36,.5+.08*Math.sin(t*7));
      });
    });
    if(ready(imgs.lanternProps))DRESS_L.forEach(function(p){
      if(!vis(p[1],p[2]))return;
      add(p[2],function(){
        shadow(p[1],p[2]+.04,p[3]*.38);
        drawPropL2(p[0],p[1],p[2]+.05,p[3],{flip:hash2(p[1],p[2])>.5});
        if(p[0]==="dockpost")
          glowV("warm",(p[1]-.35)*TILE,(p[2]-1.25)*TILE,34,.5+.1*Math.sin(t*7+p[1]*3));
      });
    });
  }
  if(P.map==="grotto"&&ready(imgs.props)&&false){
    var GROTTO_DRESS=[
      ["stalls",16.5,22.1,2.7],["stalls",26.5,22.1,2.7],
      ["stalls",19.2,29.6,2.4],
      ["candelabra",13.6,15.9,2.1],["candelabra",29.4,15.9,2.1],
      ["candelabra",18.9,8.9,2.0],["candelabra",24.1,8.9,2.0],
      ["candelabra",4.6,12.9,1.9],["candelabra",38.4,12.9,1.9]
    ];
    GROTTO_DRESS.forEach(function(p){
      if(!vis(p[1],p[2]))return;
      add(p[2],function(){
        shadow(p[1],p[2]+.04,p[3]*.38);
        var alpha=behindV(p[1],p[2],1.7)?.5:1;
        drawPropV(p[0],p[1],p[2]+.05,p[3],
          {alpha:alpha,flip:hash2(p[1],p[2])>.5});
        if(p[0]==="candelabra")
          glowV("warm",p[1]*TILE,(p[2]-1.6)*TILE,46,.55+.1*Math.sin(t*8+p[1]*3));
      });
    });
    if(ready(imgs.lanternProps)){
      add(8.6,function(){
        drawPropL2("steps",4.6,8.7,2.0,{flip:true});
        glowV("warm",4.6*TILE,7.4*TILE,42,.4+.08*Math.sin(t*6));
      });
      add(29.9,function(){
        var alpha=behindV(24.6,29.8,1.1)?.5:1;
        drawPropL2("tablet",24.6,30.0,2.2,{alpha:alpha});
        glowV("teal",24.6*TILE,28.9*TILE,42,.3+.08*Math.sin(t*2.4));
      });
    }
  }
  if(P.map==="belltower"&&ready(imgs.props)&&false){
    add(6.4,function(){
      ell(7.2*TILE,6.35*TILE,44,10,"rgba(0,0,0,.42)");
      var age=(performance.now()-bellSwing.tower)/1000;
      var rot=age<4?Math.sin(age*4.6)*.055*Math.exp(-age*.9):Math.sin(t*.8)*.007;
      var alpha=behindV(7.2,6.3,1.8)?.55:1;
      drawPropV("choirbell",7.2,6.4,4.1,{alpha:alpha,rot:rot});
      glowV("gold",7.2*TILE,4.1*TILE,66,.35+.1*Math.sin(t*2.4));
    });
    add(16.9,function(){
      drawPropV("candelabra",15.6,17.0,2.0,{});
      glowV("warm",15.6*TILE,15.4*TILE,44,.55+.1*Math.sin(t*8));
    });
    if(ready(imgs.lanternProps))add(22.9,function(){
      drawPropL2("steps",13.5,23.0,1.9,{});
      glowV("warm",13.5*TILE,21.7*TILE,40,.4+.08*Math.sin(t*6));
    });
  }
};

/* ---------- painted villagers ---------- */
var NPC_ROWS={"Anselm Rye":[0,2.34],"Sefra Marrow":[1,2.26],
  "Ivo Pell":[2,2.30],"Pip Rye":[3,1.86],
  "Sanna Rye":[4,2.28],"Tamsin Vale":[5,2.30]};
var lookToRow=new Map();
npcs.forEach(function(n){
  if(NPC_ROWS[n.name])lookToRow.set(n.look,NPC_ROWS[n.name]);
});
var _drawPersonV=drawPerson;
drawPerson=function(x,y,look,dir,walkPh,moving,opts){
  opts=opts||{};
  var def=lookToRow.get(look);
  if(!def||!ready(imgs.npcs)){_drawPersonV(x,y,look,dir,walkPh,moving,opts);return}
  var now=performance.now()/1000;
  var h=def[1]*TILE,w=h;
  var cx=x*TILE,feet=y*TILE+5;
  shadow(x,y+.12,.44);
  var col,flip=false;
  if(dir==="down")col=0;
  else if(dir==="up")col=3;
  else{
    col=moving?(Math.floor(walkPh*1.6)%2?2:1):2;
    flip=dir==="left";
  }
  var bob=moving?Math.abs(Math.sin(walkPh*2.6))*.05*TILE
                :Math.sin(now*1.8+x*2.1)*.012*TILE;
  var sway=(moving&&(dir==="down"||dir==="up"))?Math.sin(walkPh*1.6)*.028:0;
  ctx.save();
  ctx.translate(cx,feet-bob);
  if(sway)ctx.rotate(sway);
  if(flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(imgs.npcs,col*256,def[0]*256,256,256,
    -w/2,-h*(250/256),w,h);
  ctx.restore();
  if(opts.flash){
    ctx.fillStyle="rgba(255,90,70,.38)";
    ctx.beginPath();ctx.ellipse(cx,feet-h*.46,w*.30,h*.46,0,0,6.283);ctx.fill();
  }
};

/* ---------- the Bell Wraith, painted (the Warden wears it larger) ---------- */
var _drawWraithV=drawWraith;
drawWraith=function(e,t){
  if((e.kind!=="bellwraith"&&e.kind!=="warden")||!ready(imgs.wraith)){
    _drawWraithV(e,t);return;
  }
  var cx=e.x*TILE;
  var hover=Math.sin(t*2.4+e.t)*4.5;
  var feet=e.y*TILE+8+hover;
  ell(cx,e.y*TILE+12,24*e.scale,7*e.scale,"rgba(8,34,44,.4)");
  glowV("gold",cx,feet-52*e.scale,58*e.scale,.3+.08*Math.sin(t*3+e.t));
  var attacking=e.telegraph>0||e.lunge>0;
  var row=attacking?1:0;
  var col=attacking?Math.floor(t*6.5+e.t)%4
                   :Math.floor(t*2.3+e.t*1.7)%4;
  var h=2.62*e.scale*TILE,w=h*1.14;
  ctx.save();
  ctx.translate(cx,feet);
  if(e.dir==="left")ctx.scale(-1,1);
  if(e.flash>0)ctx.globalAlpha=.72;
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(imgs.wraith,col*256,row*256,256,256,-w/2,-h,w,h);
  ctx.restore();
  if(e.flash>0){
    ctx.fillStyle="rgba(255,230,160,.2)";
    ctx.beginPath();ctx.ellipse(cx,feet-h*.5,w*.26,h*.4,0,0,6.283);ctx.fill();
  }
  if(e.telegraph>0){
    ctx.strokeStyle="rgba(242,205,114,.9)";ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(cx,feet-h*.62,24+Math.sin(t*16)*4,0,6.283);ctx.stroke();
  }
  if(e.hp<e.maxHp&&e.hp>0){
    R(cx-22,feet-h-12,44,6,"rgba(10,30,44,.8)");
    R(cx-21,feet-h-11,42*clamp(e.hp/e.maxHp,0,1),4,"#f2cd72");
  }
};

/* ---------- the Three Bells, painted: swing, ripples, sequence glow ----------
   (drawn in the overlay, over Expansion II's procedural bells) */
function drawChoirBell(x,y,t,scale){
  if(!ready(imgs.props))return;
  var id=scale>1.1?"low":scale<.95?"high":"middle";
  var hTiles=scale>1.1?3.7:scale<.95?2.6:3.1;
  var baseY=y+1.75;
  ell(x*TILE,(baseY+.05)*TILE,34*scale,9*scale,"rgba(0,0,0,.42)");
  var rung=P.q&&(P.q.bellsDone||(P.q.bells||[]).indexOf(id)>=0);
  if(rung)glowV("gold",x*TILE,(y-.4)*TILE,74*scale,.55+.16*Math.sin(t*3+x));
  else glowV("teal",x*TILE,(y-.4)*TILE,54*scale,.3+.08*Math.sin(t*2.2+x));
  var age=(performance.now()-(bellSwing[id]||0))/1000;
  var rot=age<3.5?Math.sin(age*5.4)*.06*Math.exp(-age*1.05)
                 :Math.sin(t*.85+x)*.008;
  var alpha=behindV(x,baseY,1.5)?.55:1;
  ctx.save();
  ctx.translate(x*TILE,(baseY-hTiles)*TILE);
  ctx.rotate(rot);
  ctx.translate(-x*TILE,-(baseY-hTiles)*TILE);
  drawPropV("choirbell",x,baseY,hTiles,{alpha:alpha,flip:id==="high"});
  ctx.restore();
  /* ripple rings rolling out over the black water */
  if(age<2.6){
    for(var i=0;i<3;i++){
      var ph=age/2.6-i*.16;
      if(ph<0||ph>1)continue;
      ctx.strokeStyle="rgba(170,255,230,"+(.5*(1-ph))+")";
      ctx.lineWidth=2.4;
      ctx.beginPath();
      ctx.ellipse(x*TILE,(baseY+.25)*TILE,ph*150+16,(ph*150+16)*.4,0,0,6.283);
      ctx.stroke();
    }
  }
};

/* =====================================================================
   TOWER GROUND — painted undercroft atlas, chunk-cached
   ===================================================================== */
var CS=8,CPT=48,chunkCacheV=new Map();
var CELL_V={floor:[0,0],wall:[1,0],mosaic:[2,0],moss:[0,1],water:[1,1],planks:[2,1]};
function buildChunkV(map,cx,cy){
  var m=MAPS[map];
  var c=document.createElement("canvas");c.width=c.height=CS*CPT;
  var g=c.getContext("2d");g.imageSmoothingEnabled=true;
  for(var ly=0;ly<CS;ly++)for(var lx=0;lx<CS;lx++){
    var tx=cx*CS+lx,ty=cy*CS+ly,dx=lx*CPT,dy=ly*CPT;
    if(tx<0||ty<0||tx>=m.w||ty>=m.h){
      g.fillStyle="#141824";g.fillRect(dx,dy,CPT+1,CPT+1);continue;
    }
    var type=m.tiles[ty][tx];
    var cell=type===T.DWALL?CELL_V.wall:
             (hash2(tx,ty)>.74)?CELL_V.moss:CELL_V.floor;
    var per=6,src=512/per;
    var bx=Math.floor(tx/per),by=Math.floor(ty/per);
    var fx=((tx%per)+per)%per,fy=((ty%per)+per)%per;
    if(bx%2!==0)fx=per-1-fx;
    if(by%2!==0)fy=per-1-fy;
    g.save();g.translate(dx+CPT/2,dy+CPT/2);
    g.scale(bx%2!==0?-1:1,by%2!==0?-1:1);
    g.drawImage(imgs.ground,cell[0]*512+fx*src+.5,cell[1]*512+fy*src+.5,
      src-1,src-1,-CPT/2-.5,-CPT/2-.5,CPT+1,CPT+1);
    g.restore();
    var h=hash2(tx*5+type,ty*3-type);
    g.fillStyle=h>.5?"rgba(255,230,190,"+((h-.5)*.05)+")"
                    :"rgba(10,14,30,"+((.5-h)*.09)+")";
    g.fillRect(dx,dy,CPT+1,CPT+1);
    if(type===T.DWALL){
      var below=(ty+1<m.h)?m.tiles[ty+1][tx]:T.DWALL;
      if(below!==T.DWALL){
        g.fillStyle="rgba(255,230,190,.2)";g.fillRect(dx,dy,CPT,5);
        var wg=g.createLinearGradient(0,dy+CPT-16,0,dy+CPT);
        wg.addColorStop(0,"rgba(6,10,22,0)");wg.addColorStop(1,"rgba(6,10,22,.5)");
        g.fillStyle=wg;g.fillRect(dx,dy+CPT-16,CPT,16);
      }else{g.fillStyle="rgba(6,10,22,.3)";g.fillRect(dx,dy,CPT+1,CPT+1)}
    }
  }
  for(var bi=0;bi<10;bi++){
    var bx2=hash2(cx*13+bi,cy*7)*CS*CPT,by2=hash2(cx*7,cy*13+bi)*CS*CPT;
    var br=42+hash2(bi,cx+cy)*100;
    var bg=g.createRadialGradient(bx2,by2,2,bx2,by2,br);
    bg.addColorStop(0,bi%2?"rgba(255,220,170,.05)":"rgba(8,14,30,.1)");
    bg.addColorStop(1,"rgba(0,0,0,0)");
    g.fillStyle=bg;g.beginPath();g.arc(bx2,by2,br,0,6.283);g.fill();
  }
  return c;
}
var _groundChunksV=window.__groundChunks;
window.__groundChunks=function(t,tx0,tx1,ty0,ty1){
  if(P.map==="belltower"&&ready(imgs.ground)){
    ctx.imageSmoothingEnabled=true;
    var cx0=Math.floor(tx0/CS),cx1=Math.floor(tx1/CS);
    var cy0=Math.floor(ty0/CS),cy1=Math.floor(ty1/CS);
    for(var cy=cy0;cy<=cy1;cy++)for(var cx=cx0;cx<=cx1;cx++){
      var key=cx+":"+cy,ch=chunkCacheV.get(key);
      if(!ch){ch=buildChunkV("belltower",cx,cy);chunkCacheV.set(key,ch)}
      ctx.drawImage(ch,cx*CS*TILE,cy*CS*TILE,CS*TILE+.6,CS*TILE+.6);
    }
    /* worn listening circle in the belfry, under the great bell */
    var mx=9.2*TILE,my=5.6*TILE,r=2.1*TILE;
    ctx.save();ctx.globalAlpha=.85;
    ctx.beginPath();ctx.arc(mx,my,r,0,6.283);ctx.clip();
    ctx.drawImage(imgs.ground,CELL_V.mosaic[0]*512,CELL_V.mosaic[1]*512,512,512,
      mx-r,my-r,r*2,r*2);
    ctx.restore();
    ctx.strokeStyle="rgba(242,205,114,"+(.3+.16*Math.sin(t*2.2))+")";
    ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(mx,my,r,0,6.283);ctx.stroke();
    return;
  }
  if(_groundChunksV)_groundChunksV(t,tx0,tx1,ty0,ty1);
  else for(var ty=ty0;ty<=ty1;ty++)for(var tx=tx0;tx<=tx1;tx++)
    drawTile(P.map,tx,ty,t);
};

/* =====================================================================
   THE BELL FOUNDRY — enterable interior (inn-pattern scene)
   ===================================================================== */
var FND={open:false,openSoon:false,tea:false,
  cap:{x:480,y:632,dir:"up",phase:0,moving:false,swing:0},
  wre:{x:414,y:646,dir:"right",phase:0,moving:false},
  mar:{x:548,y:650,dir:"left",phase:0,moving:false},
  trail:[],click:null,cam:{x:0,y:0,zoom:1},
  colliders:[
    [0,0,960,84],[0,140,312,392],[296,344,334,196],
    [496,72,238,428],[698,52,262,438],[716,456,244,176],
    [96,486,150,116],[0,656,376,64],[584,656,376,64],
    [0,0,30,716],[930,0,30,716]
  ],
  occluders:[{x:296,y:462,w:334,h:78,base:540},
             {x:716,y:534,w:244,h:98,base:632},
             {x:96,y:528,w:150,h:74,base:602}]
};
HV.foundry=FND;
function fndCollide(x,y,r){
  var best=null,bd=0;
  FND.colliders.forEach(function(b){
    var nx=clamp(x,b[0],b[0]+b[2]),ny=clamp(y,b[1],b[1]+b[3]);
    var dx=x-nx,dy=y-ny,d2=dx*dx+dy*dy;
    if(d2>=r*r)return;
    var px,py,depth;
    if(d2>1e-9){var d=Math.sqrt(d2);depth=r-d;px=dx/d*depth;py=dy/d*depth}
    else{
      var l=x-b[0],rt=b[0]+b[2]-x,tp=y-b[1],bt=b[1]+b[3]-y;
      var m=Math.min(l,rt,tp,bt);depth=m+r;
      px=m===l?-depth:m===rt?depth:0;py=m===tp?-depth:m===bt?depth:0;
    }
    if(depth>bd){bd=depth;best={x:px,y:py}}
  });
  return best;
}
function fndMove(e,dx,dy,r){
  var steps=clamp(Math.ceil(Math.hypot(dx,dy)/5),1,32);
  e.x=clamp(e.x,34,926);e.y=clamp(e.y,44,700);
  for(var i=0;i<steps;i++){
    e.x+=dx/steps;e.y+=dy/steps;
    for(var j=0;j<4;j++){
      var p=fndCollide(e.x,e.y,r);
      if(!p)break;
      e.x+=p.x;e.y+=p.y;
    }
    e.x=clamp(e.x,34,926);e.y=clamp(e.y,44,700);
  }
}
function fndInteract(){
  var c=FND.cap;
  var spots=[
    {x:170,y:548,r:150,label:"Warm your hands at the forge",verb:"WARM",fn:function(){
      showDialogue("The Forge",[
        "The fire breathes orange and the whole room leans toward it. Bell-metal glows in the crucible like a small, patient sun.",
        "Anselm: “Every bell we cast gets a handful of harbor sand and a word nobody writes down. The sand's for the tone. The word's for whoever listens.”"]);}},
    {x:462,y:566,r:155,label:"Study the bell mold",verb:"LOOK",fn:function(){
      if(!flag("foundryMold")){setFlag("foundryMold");gainXp(6,P.x,P.y)}
      showDialogue("The Bell Mold",[
        "Clay, loam, horsehair, and a profile drawn in chalk a hundred times over. The mold for a harbor bell sits beside a smaller, older one — green with age, sized for no ship you know.",
        "Anselm, quietly: “That one's the Choir pattern. We keep it oiled. Just in case the deep ever orders another.”"]);}},
    {x:612,y:528,r:140,label:"Touch the finished bell",verb:"LISTEN",fn:function(){
      bellSwing.yard=performance.now();
      tone(196,1.6,"sine",.12);tone(196*2.76,1,"sine",.04,null,.02);
      showDialogue("The Finished Bell",[
        "Your knuckle finds the rim and the bell answers with one round note that lives in your teeth. Under it, a breath later, something below the cliff answers in the same key.",
        "Pip, from the doorway: “See? It does that. Anselm says it's resonance. I say it's manners.”"]);}},
    {x:648,y:606,r:112,label:"Talk to Anselm Rye",verb:"TALK",fn:function(){
      showDialogue("Anselm Rye — Bell-founder",[
        P.q.bellsDone?
          "“You rang them true, captain. Low, high, middle — heard it through the cliff like Sunday. The Choirblade's yours and the wraiths have gone companionable. Vharune thanks you.”":
          "“Mind the crucible and mind Pip, in that order. Counter's east if you're buying; the tower's north if you're listening; the Choir's south if you're neither.”",
        "“Bell-metal remembers being rung. So does a crew, I'd wager. Ring true, captain.”"]);}},
    {x:838,y:646,r:155,label:"Browse the foundry counter",verb:"SHOP",fn:function(){
      openShop("anselm");}},
    {x:728,y:552,r:112,label:"The kettle on the stove",verb:"TEA",fn:function(){
      if(FND.tea){
        showDialogue("The Kettle",["It mutters to itself, keeping time with the forge. Some kettles on this coast are practically crew."]);
        return;
      }
      FND.tea=true;
      var s=stats();
      P.hp=Math.min(s.maxHp,P.hp+Math.ceil(s.maxHp*.3));
      P.mp=Math.min(s.maxMp,P.mp+Math.ceil(s.maxMp*.3));
      updateHUD();SFX.heal();
      showDialogue("The Kettle",[
        "Anselm pours without asking. Foundry tea: strong enough to stand a spoon in, sweet enough to forgive it. HP and MP restored, a little.",
        "“Drink,” he says. “Listening's thirsty work.”"]);
    }},
    {x:762,y:372,r:132,label:"Look out the sea window",verb:"LOOK",fn:function(){
      showDialogue("The Sea Window",[
        "Blue water, white gulls, and far north the east light on Lantern Rock, small as a thumbnail and twice as stubborn.",
        P.marenJoined?"Maren looks a long moment. “Eleven years I watched this coast from that tower. It looks better with a crew in the frame.”":
                      "Somewhere north, a keeper is watching this same water. The chart says her name is Maren Quill."]);}},
    {x:480,y:676,r:100,label:"Step back out to the yard",verb:"LEAVE",fn:exitFoundry}
  ];
  var best=null,bd=1e9;
  spots.forEach(function(s){
    var d=Math.hypot(c.x-s.x,c.y-s.y);
    if(d<s.r&&d<bd){bd=d;best=s}
  });
  return best;
}
var _currentInteractV=currentInteract;
currentInteract=function(){
  if(FND.open)return fndInteract();
  return _currentInteractV();
};
function updateFoundry(dt){
  if(uiOpen)return;
  var iv=inputVector(),mx=iv.x,my=iv.y;
  if(iv.mag>.12)FND.click=null;
  else if(FND.click){
    var dx=FND.click.x-FND.cap.x,dy=FND.click.y-FND.cap.y,d=Math.hypot(dx,dy);
    if(d<12)FND.click=null;
    else{mx=dx/d;my=dy/d;iv.mag=1}
  }
  var run=(keys["shift"]||iv.mag>.94)?1.42:1;
  var speed=198*run;
  FND.cap.moving=iv.mag>.12;
  if(FND.cap.moving){
    if(Math.abs(mx)>Math.abs(my))FND.cap.dir=mx>0?"right":"left";
    else FND.cap.dir=my>0?"down":"up";
    fndMove(FND.cap,mx*speed*dt,my*speed*dt,17);
    FND.cap.phase+=dt*speed*.052;
    FND.trail.unshift({x:FND.cap.x,y:FND.cap.y});
    if(FND.trail.length>320)FND.trail.pop();
  }
  function follow(e,back){
    var target=null,acc=0;
    for(var i=1;i<FND.trail.length;i++){
      acc+=Math.hypot(FND.trail[i].x-FND.trail[i-1].x,FND.trail[i].y-FND.trail[i-1].y);
      if(acc>back){target=FND.trail[i];break}
    }
    e.moving=false;
    if(!target)return;
    var wdx=target.x-e.x,wdy=target.y-e.y,wd=Math.hypot(wdx,wdy);
    if(wd>7){
      e.moving=true;
      e.dir=Math.abs(wdx)>Math.abs(wdy)?(wdx>0?"right":"left"):(wdy>0?"down":"up");
      var wsp=clamp(wd*3.4,150,310);
      fndMove(e,wdx/wd*wsp*dt,wdy/wd*wsp*dt,15);
      e.phase+=dt*wsp*.052;
    }
  }
  if(P.wrenJoined)follow(FND.wre,86);
  if(P.marenJoined)follow(FND.mar,162);
  if(FND.cap.swing>0)FND.cap.swing-=dt;
}
var _updatePlayerV=updatePlayer;
updatePlayer=function(dt){
  if(FND.open){updateFoundry(dt);return}
  _updatePlayerV(dt);
};
["updateNPCs","updateFollower","updateEnemies","updateProjectiles","updatePickups"]
.forEach(function(name){
  var prev=window[name];
  if(typeof prev!=="function")return;
  window[name]=function(dt){if(!FND.open)prev(dt)};
});
var _playerAttackV=playerAttack;
playerAttack=function(){
  if(FND.open){if(FND.cap.swing<=0){FND.cap.swing=.42;SFX.swing()}return}
  _playerAttackV();
};
var _castSpellV=castSpell;
castSpell=function(){
  if(FND.open)return;
  _castSpellV();
};
if(window.LEVIATHAN&&typeof LEVIATHAN.loadSaveCode==="function"){
  var _loadSaveV=LEVIATHAN.loadSaveCode;
  LEVIATHAN.loadSaveCode=function(code){
    FND.open=false;FND.openSoon=false;
    return _loadSaveV(code);
  };
}
cv.addEventListener("pointerdown",function(e){
  if(!FND.open||uiOpen)return;
  e.stopPropagation();e.preventDefault();
  var dpr=cv.dataset.dpr||1;
  FND.click={
    x:FND.cam.x+(e.clientX*dpr)/FND.cam.zoom,
    y:FND.cam.y+(e.clientY*dpr)/FND.cam.zoom
  };
},true);
function sheetSpriteV(im,row,col,x,feetY,hPx,flip){
  var cw=im.naturalWidth/4,ch=im.naturalHeight/4;
  if(im===imgs.npcs)ch=im.naturalHeight/6;
  var w=cw*hPx/ch;
  ctx.save();ctx.translate(x,feetY);
  if(flip)ctx.scale(-1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(im,col*cw,row*ch,cw,ch,-w/2,-hPx,w,hPx);
  ctx.restore();
}
function renderFoundry(t){
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.fillStyle="#181008";ctx.fillRect(0,0,cv.width,cv.height);
  var zoom=Math.max(cv.height/716,cv.width/960);
  var viewW=cv.width/zoom,viewH=cv.height/zoom;
  var camX=clamp(FND.cap.x-viewW/2,0,Math.max(0,960-viewW));
  var camY=clamp(FND.cap.y-viewH/2,0,Math.max(0,716-viewH));
  FND.cam={x:camX,y:camY,zoom:zoom};
  ctx.setTransform(zoom,0,0,zoom,-camX*zoom,-camY*zoom);
  ctx.imageSmoothingEnabled=true;
  var bg=imgs.foundry;
  if(ready(bg))ctx.drawImage(bg,0,0,960,716);
  else{
    ctx.fillStyle="#2c1e12";ctx.fillRect(0,0,960,716);
    ctx.fillStyle="#fff3d0";ctx.font="italic 30px Georgia,serif";ctx.textAlign="center";
    ctx.fillText("Stoking the forge…",480,366);
  }
  [[170,330],[462,300],[612,240],[838,300],[762,180]].forEach(function(p,i){
    glowV(i===0?"forge":"warm",p[0],p[1],92,.16+.05*Math.sin(t*7+i*2.3));
  });
  for(var i=0;i<14;i++){
    var ph=((t*.9+i/14)%1);
    ctx.globalAlpha=.75*(1-ph);
    circ(170+Math.sin(i*7+t*5)*22,360-ph*52,5-ph*2.4,i%2?"#f28a3a":"#ffe08a");
    ctx.globalAlpha=1;
  }
  var list=[{y:FND.cap.y,k:"cap"},{y:606,k:"anselm"}];
  if(P.wrenJoined)list.push({y:FND.wre.y,k:"wre"});
  if(P.marenJoined)list.push({y:FND.mar.y,k:"mar"});
  FND.occluders.forEach(function(o){list.push({y:o.base,occ:o})});
  list.sort(function(a,b){return a.y-b.y});
  list.forEach(function(item){
    if(item.occ){
      if(ready(bg)){
        var o=item.occ,sx=bg.naturalWidth/960,sy=bg.naturalHeight/716;
        ctx.drawImage(bg,o.x*sx,o.y*sy,o.w*sx,o.h*sy,o.x,o.y,o.w,o.h);
      }
      return;
    }
    if(item.k==="anselm"){
      ell(648,612,42,10,"rgba(30,18,10,.42)");
      if(ready(imgs.npcs))
        sheetSpriteV(imgs.npcs,0,0,648,610,138,false);
      return;
    }
    var e=item.k==="cap"?FND.cap:item.k==="wre"?FND.wre:FND.mar;
    ell(e.x,e.y+6,item.k==="cap"?46:40,11,"rgba(30,18,10,.42)");
    if(item.k==="mar"){
      ctx.save();ctx.translate(e.x,e.y);ctx.scale(1.9,1.9);ctx.translate(-e.x,-e.y);
      drawPerson(e.x/TILE,e.y/TILE,marenNPC.look,e.dir,e.phase*1.4,e.moving,
        {lantern:true,satchel:true});
      ctx.restore();
      return;
    }
    var im=item.k==="cap"?imgs.captain:imgs.wren;
    if(ready(im)){
      var row=e.dir==="down"?1:e.dir==="up"?2:0;
      var col=e.moving?Math.floor(e.phase)%4:1;
      if(item.k==="cap"&&FND.cap.swing>0){
        row=3;col=clamp(Math.floor((.42-FND.cap.swing)/.42*3.4),0,3);
      }
      sheetSpriteV(im,row,col,e.x,e.y+4,item.k==="cap"?146:136,e.dir==="left");
    }
  });
  var it=(!uiOpen)?fndInteract():null;
  if(it){
    var my=it.y-118+Math.sin(t*4)*5;
    ctx.fillStyle="#ffe08a";ctx.strokeStyle="rgba(90,60,10,.85)";ctx.lineWidth=2.4;
    ctx.beginPath();ctx.moveTo(it.x-13,my);ctx.lineTo(it.x+13,my);
    ctx.lineTo(it.x,my+18);ctx.closePath();ctx.fill();ctx.stroke();
  }
}

/* =====================================================================
   ATMOSPHERE — forge embers, gulls, harbor sparkle, Choir mist
   ===================================================================== */
function overlayDressing(t){
  if(P.map==="grotto"&&ready(imgs.props)){
    [["stalls",16.5,22.1,2.7],["stalls",26.5,22.1,2.7],
     ["stalls",19.2,29.6,2.4],
     ["candelabra",13.6,15.9,2.1],["candelabra",29.4,15.9,2.1],
     ["candelabra",18.9,8.9,2.0],["candelabra",24.1,8.9,2.0],
     ["candelabra",4.6,12.9,1.9],["candelabra",38.4,12.9,1.9]
    ].forEach(function(p){
      if(dist(P.x,P.y,p[1],p[2])>17)return;
      shadow(p[1],p[2]+.04,p[3]*.38);
      var alpha=behindV(p[1],p[2],1.7)?.5:1;
      drawPropV(p[0],p[1],p[2]+.05,p[3],{alpha:alpha,flip:hash2(p[1],p[2])>.5});
      if(p[0]==="candelabra")
        glowV("warm",p[1]*TILE,(p[2]-1.6)*TILE,46,.55+.1*Math.sin(t*8+p[1]*3));
    });
    if(ready(imgs.lanternProps)){
      if(dist(P.x,P.y,4.6,8.6)<17){
        drawPropL2("steps",4.6,8.7,2.0,{flip:true});
        glowV("warm",4.6*TILE,7.4*TILE,42,.4+.08*Math.sin(t*6));
      }
      if(dist(P.x,P.y,24.6,29.8)<17){
        var alpha2=behindV(24.6,29.8,1.1)?.5:1;
        drawPropL2("tablet",24.6,30.0,2.2,{alpha:alpha2});
        glowV("teal",24.6*TILE,28.9*TILE,42,.3+.08*Math.sin(t*2.4));
      }
    }
  }
  if(P.map==="belltower"&&ready(imgs.props)){
    ell(7.2*TILE,6.35*TILE,44,10,"rgba(0,0,0,.42)");
    var age=(performance.now()-bellSwing.tower)/1000;
    var rot=age<4?Math.sin(age*4.6)*.055*Math.exp(-age*.9):Math.sin(t*.8)*.007;
    var alpha3=behindV(7.2,6.3,1.8)?.55:1;
    drawPropV("choirbell",7.2,6.4,4.1,{alpha:alpha3,rot:rot});
    glowV("gold",7.2*TILE,4.1*TILE,66,.35+.1*Math.sin(t*2.4));
    drawPropV("candelabra",15.6,17.0,2.0,{});
    glowV("warm",15.6*TILE,15.4*TILE,44,.55+.1*Math.sin(t*8));
    if(ready(imgs.lanternProps)){
      drawPropL2("steps",13.5,23.0,1.9,{});
      glowV("warm",13.5*TILE,21.7*TILE,40,.4+.08*Math.sin(t*6));
    }
  }
}
function overlayV(t){
  var dpr=cv.dataset.dpr||1;
  var hd=window.__hdGulvane||{};
  var camX=cam.x+(hd.lookX||0),camY=cam.y+(hd.lookY||0);
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-camX*SCALE,VH*dpr/2-camY*SCALE);
  overlayDressing(t);
  if(P.map==="world"&&nearVharune()){
    /* forge embers over the yard */
    for(var i=0;i<12;i++){
      var ph=((t*.7+i/12)%1);
      ctx.globalAlpha=.7*(1-ph);
      circ((80.6+Math.sin(i*7+t*4)*.35)*TILE,(90.1-ph*1.5)*TILE,
        2.6-ph*1.2,i%2?"#f28a3a":"#ffe08a");
      ctx.globalAlpha=1;
    }
    /* foundry chimney smoke */
    for(i=0;i<5;i++){
      var ph2=((t*.16+i/5)%1);
      ctx.globalAlpha=.3*(1-ph2);
      circ(86.4*TILE+ph2*26+Math.sin(t*1.3+i*2)*3,81.2*TILE-ph2*54,
        4.5+ph2*11,"#f4f6f8");
      ctx.globalAlpha=1;
    }
    /* gulls circling the tower */
    ctx.strokeStyle="rgba(255,255,255,.92)";ctx.lineWidth=2.8;ctx.lineCap="round";
    for(i=0;i<3;i++){
      var ga=t*(.15+i*.04)+i*2.2;
      var gx=(96.5+Math.cos(ga)*(5+i*2))*TILE;
      var gy=(82+Math.sin(ga)*(2.6+i*.7))*TILE-72-i*15;
      var flap=Math.sin(t*7+i*2)*6.5;
      ctx.beginPath();
      ctx.moveTo(gx-12,gy-flap);ctx.quadraticCurveTo(gx-4,gy+2,gx,gy);
      ctx.quadraticCurveTo(gx+4,gy+2,gx+12,gy-flap);ctx.stroke();
      circ(gx,gy+1,2.8,"#ffffff");
    }
    /* petals drifting down the street */
    for(i=0;i<14;i++){
      var px=(78+((i*149+t*(7+(i%4)*2.4))%620)/32)*TILE;
      var py=(82+((i*83)%380)/32)*TILE+Math.sin(t*1.4+i*2.1)*10;
      ctx.globalAlpha=.3+.24*Math.sin(t*2+i);
      circ(px,py,2,i%3?"rgba(255,220,240,.9)":"rgba(255,240,200,.9)");
    }
    ctx.globalAlpha=1;
    /* mooring rope to the Gullwing */
    if(P.mode==="foot"&&dist(ship.x,ship.y,86.5,74.5)<3.4){
      var sx=ship.x*TILE+30,sy=ship.y*TILE+16;
      var tx2=88.7*TILE,ty2=78.8*TILE;
      ctx.strokeStyle="rgba(216,188,140,.95)";ctx.lineWidth=3;
      ctx.beginPath();ctx.moveTo(sx,sy);
      ctx.quadraticCurveTo((sx+tx2)/2,(sy+ty2)/2+24,tx2,ty2);ctx.stroke();
      glowV("warm",sx-20,sy-34,42,.4+.08*Math.sin(t*6));
    }
    /* the Choir answers, faintly, under the south cliff */
    if(P.q&&P.q.bellsDone&&Math.sin(t*.7)>.86){
      ctx.strokeStyle="rgba(120,240,225,.28)";ctx.lineWidth=2.4;
      ctx.beginPath();
      ctx.ellipse(88.5*TILE,96.4*TILE,90,38,0,0,6.283);ctx.stroke();
    }
  }
  if(P.map==="grotto"){
    watchBells();
    drawChoirBell(5.5,9.5,t,1.25);
    drawChoirBell(37.5,9.5,t,.85);
    drawChoirBell(21.5,15.5,t,1);
    /* Gale Orb sanctum: green hum rings until the Orb is taken */
    if(galeChest&&!galeChest.opened&&dist(P.x,P.y,21.5,4.5)<17){
      for(var i3=0;i3<3;i3++){
        var ph3=((t*.18+i3/3)%1);
        ctx.strokeStyle="rgba(140,255,200,"+(.32*(1-ph3))+")";
        ctx.lineWidth=2.6;
        ctx.beginPath();
        ctx.ellipse(21.5*TILE,5.2*TILE,ph3*150+14,(ph3*150+14)*.42,0,0,6.283);
        ctx.stroke();
      }
      glowV("green",21.5*TILE,4.1*TILE,78,.4+.12*Math.sin(t*2.6));
    }
    /* mist drift + candle motes */
    for(var mI=0;mI<10;mI++){
      var mx2=(8+((mI*211+t*(5+(mI%3)*2))%900)/32)*TILE;
      var my2=(6+((mI*97)%640)/32)*TILE+Math.sin(t*.8+mI*2)*8;
      if(dist(P.x,P.y,mx2/TILE,my2/TILE)>16)continue;
      ctx.globalAlpha=.1+.06*Math.sin(t+mI*2);
      ell(mx2,my2,52,13,"#bfe8e2");
    }
    ctx.globalAlpha=1;
    ctx.fillStyle="rgba(190,250,245,.85)";
    for(var d=0;d<10;d++){
      var dx=6+hash2(d,5)*32,dy=4+hash2(5,d)*24;
      if(dist(P.x,P.y,dx,dy)>15)continue;
      var ph4=((t*.55+hash2(d,9))%1);
      ctx.globalAlpha=.65*(1-ph4);
      ctx.fillRect(dx*TILE,dy*TILE+ph4*46,2,4.4);
    }
    ctx.globalAlpha=1;
  }
  if(P.map==="belltower"){
    /* sea windows: bright glass on the landings */
    [[21.2,13.5],[13.4,2.6]].forEach(function(wp,i){
      glowV(dark()>.35?"teal":"warm",wp[0]*TILE,wp[1]*TILE,58,
        .4+.08*Math.sin(t*2+i*2));
      ctx.strokeStyle="rgba(220,245,255,.75)";ctx.lineWidth=2.4;
      ctx.strokeRect(wp[0]*TILE-17,wp[1]*TILE-34,34,46);
      ctx.beginPath();
      ctx.moveTo(wp[0]*TILE,wp[1]*TILE-34);ctx.lineTo(wp[0]*TILE,wp[1]*TILE+12);
      ctx.moveTo(wp[0]*TILE-17,wp[1]*TILE-11);ctx.lineTo(wp[0]*TILE+17,wp[1]*TILE-11);
      ctx.stroke();
    });
    /* wind motes in the belfry */
    if(dist(P.x,P.y,9,5)<14){
      for(var i4=0;i4<16;i4++){
        var wx=(4+((i4*173+t*(11+(i4%4)*4))%340)/32)*TILE;
        var wy=(2.4+((i4*89)%150)/32)*TILE+Math.sin(t*1.6+i4*2)*7;
        ctx.globalAlpha=.3+.3*Math.sin(t*2.4+i4*1.7);
        circ(wx,wy,1.7,"#fff3d0");
      }
      ctx.globalAlpha=1;
    }
  }
}
var frameNoV=0;
var _renderV=render;
render=function(t){
  frameNoV++;
  if(!HV.loaded&&frameNoV%24===0&&P.started&&nearVharune())loadVharuneArt();
  if(FND.open){
    if(P.map!=="world"||dist(P.x,P.y,84.5,89.4)>9){FND.open=false}
    else{renderFoundry(t);return}
  }
  _renderV(t);
  if(P.started&&(HV.loaded||nearVharune()))overlayV(t);
};

/* ---------- objective + location label ---------- */
var _updateObjectiveV=updateObjective;
updateObjective=function(){
  if(P.map==="belltower"){
    setObjective("The <b>Bell Tower</b>: landings, sea windows, and the great bell above Vharune. Mind the mid landing — something rings there.");
    return;
  }
  if(P.map==="grotto"&&P.q&&!P.q.bellsDone){
    setObjective("The <b>Sunken Choir</b>: ring the <b>Three Bells</b> true — low, high, middle, like the tide coming in. Pip knows the order by heart.");
    return;
  }
  if(P.map==="world"&&P.visitedVharune&&dist(P.x,P.y,88,88)<15&&
     (!flag("vharuneTower")||!P.enteredGrotto)){
    setObjective("<b>Vharune</b> is a whole biome, captain — foundry yard and inn in the village, the <b>Sunken Choir</b> below the south cliff, and the <b>bell tower</b> up the north shore.");
    return;
  }
  _updateObjectiveV();
};
var _updatePromptV=updatePrompt;
updatePrompt=function(){
  _updatePromptV();
  var label=null;
  if(FND.open)label="Vharune Bell Foundry";
  else if(P.map==="belltower")label="The Bell Tower";
  else if(P.map==="world"&&P.mode==="foot"&&dist(P.x,P.y,88,88)<14.5)
    label="Vharune";
  else if(P.mode==="sail"&&dist(ship.x,ship.y,88,88)<12)
    label="Vharune Water";
  if(label&&label!==lastLabel){
    lastLabel=label;
    if($("location"))$("location").textContent=label;
  }
};

/* ---------- verification harness ---------- */
function walkPathV(map,points,speed){
  var e={x:points[0][0],y:points[0][1]},maxPen=0,steps=0;
  for(var i=1;i<points.length;i++){
    var guard=0;
    while(dist(e.x,e.y,points[i][0],points[i][1])>.22&&guard++<1800){
      var dx=points[i][0]-e.x,dy=points[i][1]-e.y,d=Math.hypot(dx,dy)||1;
      moveEntity(e,dx/d*speed/60,dy/d*speed/60,.32,map);
      steps++;
      if(circleHitsSolid(map,e.x,e.y,.30))maxPen++;
    }
    if(guard>=1800)return{ok:false,at:[+e.x.toFixed(2),+e.y.toFixed(2)],
      target:points[i],steps:steps};
  }
  return{ok:true,end:[+e.x.toFixed(2),+e.y.toFixed(2)],steps:steps,solidFrames:maxPen};
}
HV.pathTest=function(){
  return{
    dockToFoundry:walkPathV("world",[[86.5,80.5],[87.2,85],[86,88.6],[84.5,89.4]],3.6),
    dockToTower:walkPathV("world",[[86.5,80.5],[89.5,81.1],[93,81.6],[95.4,82.4],[96.5,82.9]],3.6),
    dockToInn:walkPathV("world",[[86.5,80.5],[87.4,88],[85,90.4],[83.6,93],[83.3,96.6]],3.6),
    dockToStores:walkPathV("world",[[86.5,80.5],[87.4,88],[90,90.4],[93,90.6]],3.6),
    dockToChoir:walkPathV("world",[[86.5,80.5],[87.4,88],[87.8,92],[88.5,96.4]],3.6),
    choirToDock:walkPathV("world",[[88.5,97.8],[88.2,92],[87.4,86],[86.5,80.5]],3.6),
    dockToWestRocks:walkPathV("world",[[86.5,80.5],[84,85],[80,87.4],[77.4,87.6]],3.6),
    streetToTowerEast:walkPathV("world",[[93,90.6],[96.8,89.4],[98.4,86],[98.4,83.6],[97.4,82.7]],3.6),
    grottoEntranceToSanctum:walkPathV("grotto",
      [[21.5,28.5],[21.5,24.5],[21.5,20.5],[21.5,16.5],[21.5,11.5],[21.5,7.4]],3.6),
    grottoWestBranch:walkPathV("grotto",
      [[21.5,16.5],[13,16.5],[8.5,16.5],[8.5,11],[5.2,8.6]],3.6),
    grottoEastBranch:walkPathV("grotto",
      [[21.5,16.5],[30,16.5],[35.5,16.5],[35.5,11],[37.5,10.4]],3.6),
    grottoSanctumToExit:walkPathV("grotto",
      [[21.5,7.4],[21.5,11.5],[21.5,16.5],[21.5,22.5],[21.5,29.6]],3.6),
    towerBaseToBelfry:walkPathV("belltower",
      [[13.5,21.6],[13.5,18.5],[14.5,16.5],[16.5,14.5],[16,11.5],
       [13,9.5],[10.5,8.5],[10,6.5],[8.6,5.8]],3.6),
    towerBelfryToExit:walkPathV("belltower",
      [[8.6,5.8],[10,6.5],[10.5,8.5],[13,9.5],[16,11.5],[16.5,14.5],
       [14.5,16.5],[13.5,18.5],[13.5,21.8]],3.6)
  };
};
HV.collisionTest=function(){
  function scrape(sx,sy,dx,dy,frames,map){
    var e={x:sx,y:sy},solid=0;
    for(var i=0;i<frames;i++){
      moveEntity(e,dx/60,dy/60,.32,map);
      if(circleHitsSolid(map,e.x,e.y,.30))solid++;
    }
    return{from:[sx,sy],to:[+e.x.toFixed(2),+e.y.toFixed(2)],
      travelled:+dist(sx,sy,e.x,e.y).toFixed(2),solidFrames:solid};
  }
  return{
    towerDiagonal:scrape(94.4,83.4,3.2,-3.2,90,"world"),
    innCorner:scrape(80.2,96.8,3.4,-2.6,90,"world"),
    yardBellScrape:scrape(81.1,91.9,3.4,-1.4,90,"world"),
    foundryWall:scrape(86.4,89.8,2.6,-3.4,90,"world"),
    choirArchScrape:scrape(86.6,96.8,3.4,-1.6,90,"world"),
    grottoPillar:scrape(14.1,16.9,3.2,-3.2,90,"grotto"),
    grottoBridge:scrape(18.5,18.5,3.6,.4,90,"grotto"),
    towerWall:scrape(10.2,20.6,3.2,-3.2,90,"belltower")
  };
};
HV.state=function(){
  return{version:HV.version,loaded:HV.loaded,assets:HV.assets,loadMs:HV.loadMs,
    foundryOpen:FND.open,
    player:{x:+P.x.toFixed(2),y:+P.y.toFixed(2),map:P.map,mode:P.mode,dir:P.dir},
    ship:{x:+ship.x.toFixed(2),y:+ship.y.toFixed(2),tier:P.shipTier},
    bells:{seq:(P.q&&P.q.bells)||[],done:!!(P.q&&P.q.bellsDone),
      galeOwned:P.orbsOwned.gale||0,
      reliquaryOpened:galeChest?!!galeChest.opened:null},
    flags:{foundry:flag("vharuneFoundry"),tower:flag("vharuneTower"),
      towerChoice:flag("towerChoice"),towerRung:flag("towerRung"),
      yardBell:flag("yardBell"),choirTablet:flag("choirTablet")},
    prompt:(function(){var it=currentInteract();return it?it.label:null})(),
    perf:(window.__hdFinish&&__hdFinish.perf)?__hdFinish.perf():null};
};
})();
