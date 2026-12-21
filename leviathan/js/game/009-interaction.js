/* Leviathan game script 009 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ---------- interaction ---------- */
var staticInteract=[
  {map:"world",x:14.5,y:24.5,r:2.6,label:"Examine the shrine stones",verb:"EXAMINE",fn:function(){
    showDialogue("Shrine Stones",["Seven stones, older than the town, worn smooth by hands and weather. The orb at their center glows the color of deep water.",
      "For a moment the fountain, the harbor, and your own heartbeat all seem to keep the same slow time. Then a gull screams and the moment passes."]);}},
  {map:"world",x:45.5,y:27.6,r:2.4,label:"Look into the fountain",verb:"LOOK",fn:function(){
    showDialogue("The Fountain",["Coins glint under clear water — wishes, mostly for safe returns. The bronze serpent's eyes catch the sunlight.",
      "Your reflection looks back a fraction of a second late. Probably the ripples."]);}},
  {map:"world",x:26.5,y:76.8,r:2.3,label:"Enter the Drowned Undercroft",verb:"ENTER",fn:enterDungeon},
  {map:"dungeon",x:23.5,y:31.4,r:2.2,label:"Climb back to the island",verb:"LEAVE",fn:exitDungeon},
  {map:"dungeon",x:26.5,y:7,r:2,label:"Read the stone tablet",verb:"READ",fn:function(){
    showDialogue("Stone Tablet",["'WE BUILT THE STONES TO LISTEN, NOT TO WAKE. THE TIDE ORB SLEEPS IN THE SANCTUM. TAKE IT ONLY IF YOUR SHIP IS READY TO RUN.'",
      "Underneath, in a different and much newer hand: '— it hums in G. — Y.'"]);}},
  {map:"world",x:88.5,y:96.8,r:2.3,label:"Enter the Sunken Choir",verb:"ENTER",fn:enterGrotto},
  {map:"grotto",x:21.5,y:30.4,r:2.2,label:"Climb back to Vharune",verb:"LEAVE",fn:exitGrotto},
  {map:"grotto",x:22.5,y:7,r:2,label:"Read the bell tablet",verb:"READ",fn:function(){
    showDialogue("Bell Tablet",["'WE CAST THE GREAT BELLS TO RING UNDER WATER, SO THE DEEP WOULD KNOW WE WERE LISTENING, AND NOT COME LOOKING.'",
      "'THE GALE ORB SLEEPS IN THE SANCTUM. THE CHOIR KEEPS TIME. DO NOT KEEP IT WITH THEM.'"]);}},
  {map:"world",x:58.5,y:100.5,r:2.6,label:"Step into the Hollow Crown's light",verb:"STEP IN",fn:enterDeep},
  {map:"deep",x:18,y:21.5,r:2.6,label:"Step back through the portal",verb:"RETURN",fn:exitDeep},
  {map:"deep",x:18,y:7,r:2,label:"Read the listening tablet",verb:"READ",fn:function(){
    showDialogue("Listening Tablet",["'THIS IS NOT A PLACE. IT IS THE INSIDE OF A NAME. SAILORS CALL THE DEEP LEVIATHAN; THE DEEP, LISTENING, HAS BEGUN TO ANSWER TO IT.'",
      "'TAKE THE UMBRAL ORB AND GO. COINS ARE LEFT AT THE CROWN FOR A REASON. — W.'"]);}}
];
function currentInteract(){
  if(P.mode==="sail"){
    var bestSpot=null,bestSpotD=6.5;
    LANDINGS.forEach(function(sp){
      var d=dist(ship.x,ship.y,sp.shipX,sp.shipY);
      if(d<bestSpotD){bestSpotD=d;bestSpot=sp}
    });
    if(bestSpot)return{label:bestSpot.label,verb:bestSpot.verb,mx:bestSpot.x,my:bestSpot.y-2,
      fn:function(){landAt(bestSpot)}};
    return null;
  }
  var best=null,bestD=1e9;
  function consider(d,it){if(d<bestD){bestD=d;best=it}}
  if(P.map==="world"&&dist(P.x,P.y,ship.x,ship.y)<4.8)
    consider(dist(P.x,P.y,ship.x,ship.y)*.55,   /* boarding outranks nearby chests/signs */
      {label:"Board the Gullwing — your ship",verb:"BOARD",mx:ship.x,my:ship.y-1.6,fn:boardShip});
  if(P.wrenJoined&&P.mode==="foot"&&dist(P.x,P.y,wrenNPC.x,wrenNPC.y)<2)
    consider(dist(P.x,P.y,wrenNPC.x,wrenNPC.y)*.8,
      {label:"Talk to Wren Halloway — your crew",verb:"TALK",mx:wrenNPC.x,my:wrenNPC.y-1.5,
       fn:function(){talkTo(wrenNPC)}});
  if(P.marenJoined&&P.mode==="foot"&&dist(P.x,P.y,marenNPC.x,marenNPC.y)<2)
    consider(dist(P.x,P.y,marenNPC.x,marenNPC.y)*.8,
      {label:"Talk to Maren Quill — your crew",verb:"TALK",mx:marenNPC.x,my:marenNPC.y-1.5,
       fn:function(){talkTo(marenNPC)}});
  if(P.map==="world")npcs.forEach(function(n){
    if(n===wrenNPC&&P.wrenJoined)return;
    if(n===marenNPC&&P.marenJoined)return;
    var d=dist(P.x,P.y,n.x,n.y);
    if(d<2.1)consider(d,{label:"Talk to "+n.name+(n.role?" — "+n.role:""),verb:"TALK",mx:n.x,my:n.y-1.5,
      fn:function(){talkTo(n)}});
  });
  chests.forEach(function(c){
    if(c.map!==P.map||c.opened)return;
    var d=dist(P.x,P.y,c.x,c.y);
    if(d<1.9)consider(d,{label:"Open the "+c.label.toLowerCase(),verb:"OPEN",mx:c.x,my:c.y-1.2,
      fn:function(){openChest(c)}});
  });
  if(P.map==="world")SIGNS.forEach(function(s){
    var d=dist(P.x,P.y,s.x+.5,s.y+.5);
    if(d<2.1)consider(d,{label:"Read the "+s.name.toLowerCase(),verb:"READ",mx:s.x+.5,my:s.y-.8,
      fn:function(){showDialogue(s.name,s.lines)}});
  });
  staticInteract.forEach(function(s){
    if(s.map!==P.map)return;
    var d=dist(P.x,P.y,s.x,s.y);
    if(d<s.r)consider(d,{label:s.label,verb:s.verb,mx:s.x,my:s.y-1.4,fn:s.fn});
  });
  return best;
}
function doInteract(){
  var it=currentInteract();
  if(it){audio();clickTarget=null;it.fn()}
}
function talkTo(n){
  var dx=P.x-n.x,dy=P.y-n.y;
  n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
  n.wait=Math.max(n.wait,2.5);
  function thenShop(){
    if(n.action==="inn")openShop("inn");
    else if(n.action==="workshop")openShop("workshop");
    else if(n.action&&n.action.indexOf("shop:")===0)openShop(n.action.slice(5));
  }
  if(n.name==="Tomas Vane"){
    if(P.hasHeart&&!P.heartDelivered){
      if(!shipAtHarbor()){
        showDialogue("Tomas Vane — Steamwright",[
          "That ticking — captain, that's a Brass Heart. From under Sothmere's stones? Old steam, older than the town, and it's humming. In G, if my ears still work.",
          "I'd fit her into the Gullwing this minute, but the Gullwing is "+shipLocation().toLowerCase()+". Bring her home to Gulvane and I'll do it properly — ◆50 of refit, easy. Keep that heart warm till then."],
          thenShop);
        return;
      }
      showDialogue("Tomas Vane — Steamwright",[
        "Stop. Stop stop stop. That ticking — that's a Brass Heart. From under Sothmere's stones? Captain, this is a boiler heart. Old steam. Older than the town.",
        "Listen to her. Humming in G, steady as a church bell. Wren said I'd lose my mind? Wren was underselling it.",
        "Fitted right, she's ◆50 toward the refit, and I am fitting her right. Watch the Gullwing when you next take her out — you'll see it, and you'll feel it."],
        function(){
          P.heartDelivered=true;P.tomasOrbSeen=P.tomasOrbSeen||P.gotTideOrb;
          addFund(50);P.tomasTierSeen=P.shipTier;
          updateObjective();thenShop();
        });
      return;
    }
    if(P.gotTideOrb&&!P.tomasOrbSeen){
      P.tomasOrbSeen=true;
      showDialogue("Tomas Vane — Steamwright",[
        "You're humming. No — your satchel is humming. In G. Captain, what did you bring home from Sothmere?",
        "The Tide Orb. The actual — Ysolt's going to pretend she isn't jealous and fail. Keep it slotted, keep it close, and if it ever changes key, you come straight to me. Or Ysolt. Ysolt first. Then me."],
        thenShop);
      return;
    }
    if(P.shipTier>P.tomasTierSeen){
      var st=SHIP_STAGES[P.shipTier-1];P.tomasTierSeen=P.shipTier;
      showDialogue("Tomas Vane — Steamwright",[
        "There she is. "+st.name+", fitted and singing. "+st.desc,
        st.now,
        "Take her out and try it. That's the whole point of a refit — not the receipt, the water it opens."],
        thenShop);
      return;
    }
    if(P.heartDelivered){
      showDialogue("Tomas Vane — Steamwright",[
        "That Brass Heart's settled into her boiler like it was always meant to be there. Hums in G when she idles. The gulls hate it. I love it.",
        shipCapabilities()+" Next system when the fund allows: "+
          (P.shipTier<3?SHIP_STAGES[P.shipTier].name+" at ◆"+SHIP_STAGES[P.shipTier].at+".":"— there isn't one. She's done, captain.")],
        thenShop);
      return;
    }
    if(P.visitedIsland){
      showDialogue("Tomas Vane — Steamwright",[
        "Sothmere, eh? You came back, so the stones were only rude, not fatal. Hear anything down there I should know about? A hum, say. In any particular key?",
        "The Gullwing's "+shipLocation().toLowerCase()+". "+shipCapabilities()],
        thenShop);
      return;
    }
  }
  if(n.name==="Ysolt the Pale"&&P.gotTideOrb&&!P.ysoltOrbSeen){
    P.ysoltOrbSeen=true;
    showDialogue("Ysolt the Pale — The Ninth Tide",[
      "You brought it home. The Tide Orb, humming in G, exactly as the tablet said. I am not jealous. I am merely... taking notes at speed.",
      "Slot it and listen to what it dreams. If the dreams ever answer back, come to me before you answer them."],
      thenShop);
    return;
  }
  if(n.name==="Old Pell"&&P.gotTideOrb&&!P.pellOrbSeen){
    P.pellOrbSeen=true;
    showDialogue("Old Pell — Fisherman",[
      "Hush. ...There. Under the hulls, answering something in your satchel. G, isn't it? Sixty years, and the deep finally hums back in a key I can name.",
      "Sail careful, captain. Leviathan knows your ship's name now, same as you know its note."],
      thenShop);
    return;
  }
  if(n.name==="Mother Hessa"&&P.faints>0){
    showDialogue("Mother Hessa — Drowned Bell Inn",[
      "On your feet again, then. Wren got the Gullwing home to the pier while you slept it off — she's moored where she belongs, so no fretting on that score.",
      "Eat something. Sleep here when you're hurt. And whatever knocked you flat out there, go back with better gear and worse manners."],
      thenShop);
    return;
  }
  if(n.action==="companion2"){
    if(P.marenJoined){
      showDialogue("Maren Quill — your crew",P.visitedHollow?
        ["The Crown's light doesn't reflect, captain. Whatever's through it, my charts end at the stones. After that we draw as we go."]:
        P.visitedVharune?
        ["Vharune's bells, the Choir below, and the Crown south past the current. My chart is finally earning its ink."]:
        ["East light behind us, dark water ahead. This is the part of the chart I drew from the tower. I'd rather draw it from here."]);
      return;
    }
    showDialogue("Maren Quill — Keeper of the east light",n.lines,function(){
      P.marenJoined=true;placeFollowers();SFX.level();
      toast("MAREN QUILL JOINS THE CREW","Chart-maker and lantern-keeper. The party is three now.",5200);
      gainXp(10,P.x,P.y);updateObjective();updateHUD();
    });
    return;
  }
  if(n.action==="companion"){
    var banter=P.enteredDeep?
      ["Undercroft rules don't cover this place, captain. New rules: we watch everything, and we leave together.",
       "It hums below G down here. I checked. I wish I hadn't."]:
      P.visitedHollow?
      ["A ring of stones holding a light that isn't in the sea. Because of course it is. Ready when you are, captain."]:
      P.marenJoined?
      ["Maren charts, I sling, you swing. Three of us, one ship, and the whole darkening sea. I like our odds better already."]:
      P.gotTideOrb?
      ["That Orb hums in G, captain. I checked. Twice. Let's get it home before the deep starts humming back.",
       "Tomas is going to lose his mind over that Brass Heart, too. In a good way. Probably."]:
      P.enteredDungeon?
      ["Undercroft rules: I watch the dark corners, you watch the floor, we both pretend the wraiths aren't whispering.",
       "Sanctum's north, if the tablet's to be believed. It has the ring of something carved by people who left in a hurry."]:
      P.visitedIsland?
      ["Standing stones, an open door, and something humming underneath. Sothmere, just like the chart said. Only quieter. And worse.",
       "Crabs on the grass, by the way. Because of course there are."]:
      P.shipTier>0?
      ["She sounds different already, doesn't she? Less like a kettle, more like a ship with opinions.",
       "Sothmere first, then whatever the dark is keeping past her. Together, as always."]:
      ["Gullwing's still floating, town's still standing, and I only had to chase two gulls off your hat. Good start.",
       "Sothmere's southwest, under the standing stones. Split what we earn, put the rest toward her refit. I'll keep the sling loose and the chart dry."];
    showDialogue("Wren Halloway — your crew",banter);
    return;
  }
  showDialogue(n.name+(n.role?" — "+n.role:""),n.lines,thenShop);
}
function openChest(c){
  c.opened=true;SFX.pickup();
  spawnBurst(c.x,c.y-.5,"#f2cd72",34,2.6,1,.09,-1.8);
  var loot=c.loot;
  if(loot.gold){gainGold(loot.gold,c.x,c.y);toast(c.label+": ◆ "+loot.gold+" gold")}
  else if(loot.orb){
    P.orbsOwned[loot.orb]++;
    toast(c.label+": "+ORBS[loot.orb].name+"!","Slot it into your sword or armor — MENU → ORBS, cast with R.");
    if(loot.orb==="tide"){
      P.gotTideOrb=true;
      showDialogue("The Tide Orb",["It is warm as a held hand and hums, very faintly, in G. The undercroft seems to exhale around you.",
        "Whatever sleeps under Leviathan, it just noticed you back. Time to sail home, captain."]);
    }else if(loot.orb==="umbral"){
      showDialogue("The Umbral Orb",["It is cold, and the hum in it is not in G. It is in something lower, that G is only the edge of.",
        "Wren, very quietly: \"Captain. Whatever that is, it knows the way back through the portal. So do we. Let's use it.\""]);
    }else{
      showDialogue("The "+ORBS[loot.orb].name,["Power, gathered by the wild places until it hardened — and left here, of all places, for a captain with empty sockets.",
        ORBS[loot.orb].desc]);
    }
    gainXp(14,c.x,c.y);updateObjective();
  }
  else if(loot.heart){
    P.hasHeart=true;
    toast(c.label+": Brass Heart!","A steam-heart, still ticking. Tomas Vane will know what to do with it.");
    gainXp(12,c.x,c.y);
  }
  else if(loot.item){P.inv[loot.item]+=loot.amount;
    toast(c.label+": "+ITEMS[loot.item].name+" × "+loot.amount)}
  updateHUD();
}

/* ---------- sailing & transitions ---------- */
function fadeSwap(fn){
  var f=$("fade");f.style.opacity="1";
  setTimeout(function(){fn();f.style.opacity="0"},380);
}
function boardShip(){
  P.mode="sail";ship.speed=0;clickTarget=null;
  SFX.splash();
  ship.vx=ship.vy=0;P.x=ship.x;P.y=ship.y;
  toast("Aboard the Gullwing","Sail toward where you point her — WASD, arrows, or joystick · E to land or dock.");
  setMusicLevel(.62);
}
var LANDINGS=[
  {id:"harbor",label:"Dock at Gulvane Harbor",verb:"DOCK",x:65.5,y:60.5,dir:"left",
   shipX:SHIP_HOME.x,shipY:SHIP_HOME.y,heading:SHIP_HOME.heading,music:.9,
   toast:"Docked at Gulvane Harbor"},
  {id:"sothmere",label:"Land on Sothmere Isle",verb:"LAND",x:43.5,y:84.5,dir:"left",
   shipX:SHIP_ISLE.x,shipY:SHIP_ISLE.y,heading:SHIP_ISLE.heading,music:.72,
   toast:"Ashore on Sothmere Isle",sub:"The Gullwing is moored at the landing, bow to open water."},
  {id:"lantern",label:"Land on Lantern Rock",verb:"LAND",x:91.5,y:65.5,dir:"right",
   shipX:86.2,shipY:65.5,heading:Math.PI,music:.66,
   toast:"Ashore on Lantern Rock",sub:"The east light turns above you, steady as a heartbeat."},
  {id:"vharune",label:"Land on Vharune",verb:"LAND",x:86.5,y:80.5,dir:"down",
   shipX:86.5,shipY:74.5,heading:-Math.PI/2,music:.7,
   toast:"Ashore on Vharune",sub:"Bells, somewhere below the cliff, ring once under water."},
  {id:"hollow",label:"Land on the Hollow Crown",verb:"LAND",x:58.5,y:96.5,dir:"down",
   shipX:58.5,shipY:91.5,heading:-Math.PI/2,music:.45,
   toast:"Ashore on the Hollow Crown",sub:"The ring of stones holds a light the sea does not reflect."}
];
function landAt(sp){
  fadeSwap(function(){
    P.mode="foot";P.map="world";P.x=sp.x;P.y=sp.y;P.dir=sp.dir;clickTarget=null;
    ship.x=sp.shipX;ship.y=sp.shipY;ship.heading=sp.heading;ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();SFX.splash();
    var first=false;
    if(sp.id==="sothmere"&&!P.visitedIsland){P.visitedIsland=true;first=true;
      toast("SOTHMERE ISLE","Standing stones northwest, an open door beneath them — and Tideclamps on the grass.",5200);}
    else if(sp.id==="lantern"&&!P.visitedLantern){P.visitedLantern=true;first=true;
      toast("LANTERN ROCK","The east light, and its keeper. Maren Quill charts waters nobody else will.",5200);}
    else if(sp.id==="vharune"&&!P.visitedVharune){P.visitedVharune=true;first=true;
      toast("VHARUNE","A bell foundry, a stores, and the Sunken Choir below the south cliff.",5200);}
    else if(sp.id==="hollow"&&!P.visitedHollow){P.visitedHollow=true;first=true;
      toast("THE HOLLOW CROWN","Seven stones, no door — and a light standing in the ring.",5200);}
    else toast(sp.toast,sp.sub);
    if(first)gainXp(12,P.x,P.y);
    if(sp.id==="harbor"&&P.gotTideOrb&&!P.returnedHome){P.returnedHome=true;gainXp(15,P.x,P.y)}
    setMusicLevel(sp.music);updateObjective();
  });
}
function landOnIsland(){landAt(LANDINGS[1])}
function dockAtTown(){landAt(LANDINGS[0])}
function enterDungeon(){
  fadeSwap(function(){
    P.map="dungeon";P.x=23.5;P.y=29.5;P.dir="up";clickTarget=null;
    placeFollowers();
    if(!P.enteredDungeon){
      P.enteredDungeon=true;
      toast("THE DROWNED UNDERCROFT","Torchlight, black water, and a hum in the stone.");
    }
    setMusicLevel(.5);updateObjective();
  });
}
function exitDungeon(){
  fadeSwap(function(){
    P.map="world";P.x=26.5;P.y=78.8;P.dir="down";clickTarget=null;
    placeFollowers();
    toast("Back under the open sky");
    setMusicLevel(.72);updateObjective();
  });
}
function enterGrotto(){
  fadeSwap(function(){
    P.map="grotto";P.x=21.5;P.y=28.5;P.dir="up";clickTarget=null;
    placeFollowers();
    if(!P.enteredGrotto){
      P.enteredGrotto=true;gainXp(10,P.x,P.y);
      toast("THE SUNKEN CHOIR","Drowned bells, black water, and something keeping time.",5200);
    }
    setMusicLevel(.42);updateObjective();
  });
}
function exitGrotto(){
  fadeSwap(function(){
    P.map="world";P.x=88.5;P.y=97.8;P.dir="down";clickTarget=null;
    placeFollowers();
    toast("Back under the open sky","Vharune's bells ring once, above water this time.");
    setMusicLevel(.7);updateObjective();
  });
}
function enterDeep(){
  fadeSwap(function(){
    P.map="deep";P.x=18;P.y=23;P.dir="up";clickTarget=null;
    placeFollowers();SFX.cast();tone(98,.9,"sine",.12,196);
    if(!P.enteredDeep){
      P.enteredDeep=true;gainXp(20,P.x,P.y);
      toast("THE LISTENING DEEP","This is not a place. It is the inside of a name.",6000);
    }else toast("The Listening Deep","It was listening for you, specifically.");
    setMusicLevel(.3);updateObjective();
  });
}
function exitDeep(){
  fadeSwap(function(){
    P.map="world";P.x=58.5;P.y=102.6;P.dir="down";clickTarget=null;
    placeFollowers();SFX.cast();
    toast("Back through the Crown","The sea reflects the sky again. Mostly.");
    setMusicLevel(.45);updateObjective();
  });
}
function sailingSolid(x,y){
  var tx=Math.floor(x),ty=Math.floor(y);
  if(tx<0||ty<0||tx>=MW||ty>=MH)return true;
  var t=worldTiles[ty][tx];
  return t!==T.SEA&&t!==T.SHALLOW;
}
function shipCollides(x,y){
  var r=1.05;
  return sailingSolid(x-r,y)||sailingSolid(x+r,y)||sailingSolid(x,y-r)||sailingSolid(x,y+r)||
         sailingSolid(x-r*.7,y-r*.7)||sailingSolid(x+r*.7,y-r*.7)||
         sailingSolid(x-r*.7,y+r*.7)||sailingSolid(x+r*.7,y+r*.7);
}
function seaLimits(){   /* how far light, fuel and engine let her push */
  return[{minX:10,maxX:104,maxY:97},{minX:7,maxX:106,maxY:100},
         {minX:4.5,maxX:108,maxY:102},{minX:3.5,maxX:108.5,maxY:103}][P.shipTier];
}
var SEA_GATES=[   /* destinations the refit opens, in order */
  {x:96,y:66,r:15,tier:1,name:"Lantern Rock",why:"The water east goes dark past seeing, and the current sets her back. Storm lanterns first — Tomas Vane, at the Steamworks."},
  {x:88,y:88,r:18,tier:2,name:"Vharune",why:"Too far to run on her tanks, and the southeast current is stronger than her boiler. Long-range fuel tanks next — Tomas Vane, at the Steamworks."},
  {x:58,y:99,r:14,tier:3,name:"the Hollow Crown",why:"The deep current around the Crown turns her aside like a toy. She needs the Mk II engine for this water — Tomas Vane, at the Steamworks."}
];
function updateSailing(dt){
  var iv=inputVector();
  var maxSpeed=[6.2,6.6,7.4,8.8][P.shipTier];
  var lim=seaLimits();
  var beyond=ship.x<lim.minX||ship.x>lim.maxX||ship.y>lim.maxY;
  var gate=null;
  SEA_GATES.forEach(function(g){
    if(P.shipTier<g.tier&&dist(ship.x,ship.y,g.x,g.y)<g.r){beyond=true;gate=g}
  });
  if(iv.mag>.12){
    /* Point her where the player points: the bow swings smoothly round to
       the input direction and she gathers way along it. No tank controls,
       no inverted thrust. */
    var want=Math.atan2(iv.y,iv.x);
    ship.heading=angleLerp(ship.heading,want,1-Math.pow(.02,dt));
    var align=Math.max(0,Math.cos(want-ship.heading));
    var target=maxSpeed*Math.min(1,iv.mag*1.25)*(.35+.65*align)*(beyond?.45:1);
    ship.speed=lerp(ship.speed,target,1-Math.pow(.12,dt));
  }else{
    ship.speed=lerp(ship.speed,0,1-Math.pow(.25,dt));   /* she coasts to a stop */
  }
  ship.vx=Math.cos(ship.heading)*ship.speed;
  ship.vy=Math.sin(ship.heading)*ship.speed;
  if(beyond){   /* the deep pushes back past her current refit */
    if(ship.x<lim.minX)ship.vx+=(lim.minX-ship.x)*.9;
    if(ship.x>lim.maxX)ship.vx-=(ship.x-lim.maxX)*.9;
    if(ship.y>lim.maxY)ship.vy-=(ship.y-lim.maxY)*.9;
    if(gate){
      var gx=ship.x-gate.x,gy=ship.y-gate.y,gd=Math.sqrt(gx*gx+gy*gy)||1;
      ship.vx+=gx/gd*2.6;ship.vy+=gy/gd*2.6;
    }
    if(!P.farSeaWarned){
      P.farSeaWarned=true;
      toast(gate?"Not yet — "+gate.name:"The deep pushes back",gate?gate.why:
        P.shipTier>=3?"Even refitted, some water asks for a bigger ship and a fuller crew.":
        "Too dark, too far, too strong a current for her as she is. Next refit: "+
        SHIP_STAGES[P.shipTier].name+" — Tomas Vane, at the Steamworks.",5600);
    }
  }else P.farSeaWarned=false;
  var nx=ship.x+ship.vx*dt,ny=ship.y+ship.vy*dt;
  if(!shipCollides(nx,ship.y))ship.x=nx;else{ship.speed*=.4;ship.vx*=.4}
  if(!shipCollides(ship.x,ny))ship.y=ny;else{ship.speed*=.4;ship.vy*=.4}
  ship.x=clamp(ship.x,3.5,218.5);ship.y=clamp(ship.y,(ship.x>106.5||ship.y<55.5)?14.5:55.5,120.5); /* margin water, east-northeast */
  P.x=ship.x;P.y=ship.y;P.dir=headingDir(ship.heading);
  if(Math.abs(ship.speed)>1.4&&Math.random()<dt*(6+Math.abs(ship.speed))){
    spawnBurst(ship.x-Math.cos(ship.heading)*1.7,ship.y-Math.sin(ship.heading)*1.7+.4,
      "#dff6ff",5,.9,.8,.1,0);
  }
  if(Math.random()<dt*(5+P.shipTier*2.5)){
    var st=rot2(0,.9,ship.heading+Math.PI/2);
    spawnPuff(ship.x+st.x,ship.y+st.y-.9,"#f4f8f8",.26+P.shipTier*.05,2.4,-.7);
  }
}

/* ---------- combat ---------- */
function nearestEnemy(range){
  var best=null,bd=range;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
function playerAttack(){
  if(P.mode!=="foot"||P.atkCd>0)return;
  /* face the nearest foe in reach, so a swing is about timing, not pixels */
  var near=nearestEnemy(3.2);
  if(near)P.dir=Math.abs(near.x-P.x)>Math.abs(near.y-P.y)?
    (near.x>P.x?"right":"left"):(near.y>P.y?"down":"up");
  P.atkCd=.36;P.swingT=.3;SFX.swing();clickTarget=null;
  var s=stats(),hitAny=false,dv=dirVec(P.dir);
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d>2.8*e.scale+.35)return;                    /* reach past claw range */
    var dot=d>0?(dx*dv[0]+dy*dv[1])/d:1;
    if(dot<-.05&&d>1.35)return;                     /* a wide, forgiving arc */
    var crit=Math.random()<.12;
    var dmg=Math.round(s.atk*1.15*rand(.85,1.2)*(crit?1.6:1));
    damageEnemy(e,dmg,dx/(d||1),dy/(d||1),2.7,crit);
    hitAny=true;
  });
  if(hitAny)SFX.hit();
}
function damageEnemy(e,dmg,kx,ky,knock,crit){
  e.hp-=dmg;e.flash=.16;e.state="aggro";
  e.hitDx+=kx*(knock||0)*3.1;e.hitDy+=ky*(knock||0)*3.1;
  e.stunT=Math.max(e.stunT||0,.45);e.telegraph=0;e.lunge=0;   /* a solid hit interrupts spray, clamp and whisper alike */
  dmgNumber(e.x,e.y-1.7,dmg+(crit?"!":""),crit?"hurt":"");
  spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#8af2ff":"#e0654f",14,2.4,.55,.08,-.8);
  if(e.hp<=0)killEnemy(e);
}
function killEnemy(e){
  e.dead=28;SFX.die();
  spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#6fd8e8":"#a86a4a",36,3.2,1,.1,-1.4);
  var xp=e.type==="wraith"?18:14;
  gainXp(xp,e.x,e.y);
  gainGold(Math.round(rand(9,19)),e.x,e.y);
  SFX.coin();
  if(Math.random()<.4)addPickup(Math.random()<.6?"potion":"herb",e.map,Math.floor(e.x),Math.floor(e.y),1);
  toast(e.type==="wraith"?"Brine Wraith banished":"Tideclamp defeated","+"+xp+" XP · the tide takes its own back");
}
function spawnProjectile(x,y,tx,ty,kind,dmg,knock,fromPlayer){
  var dx=tx-x,dy=ty-y,d=Math.sqrt(dx*dx+dy*dy)||1;
  var sp=kind==="pebble"?11:13;
  projectiles.push({x:x,y:y,vx:dx/d*sp,vy:dy/d*sp,kind:kind,dmg:dmg,knock:knock||0,
    life:1.6,map:P.map,fromPlayer:!!fromPlayer});
}
function castSpell(){
  if(P.mode!=="foot"||P.castCd>0)return;
  var spell=currentSpell();
  if(!spell){toast("No Orb slotted","Ysolt at The Ninth Tide sells Orbs — and the island undercroft keeps an older one.");SFX.deny();return}
  var o=ORBS[spell];
  if(P.mp<o.mp){toast("Not enough MP for "+o.spell,"Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=.85;P.castAnimT=.45;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,20,1.8,.7,.08,-1.2);
  if(spell==="mend"){healPlayer(24);return}
  if(spell==="umbral"){
    var novaHit=false;
    enemies.forEach(function(e){
      if(e.map!==P.map||e.hp<=0)return;
      var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
      if(d<4.6){damageEnemy(e,Math.round(rand(15,23)),dx/(d||1),dy/(d||1),3.2,false);novaHit=true}
    });
    spawnBurst(P.x,P.y-.6,"#9a7ae8",44,4.2,.9,.11,-.6);
    tone(98,.7,"sine",.14,392);
    if(novaHit)SFX.hit();
    return;
  }
  var target=nearestEnemy(11);
  var dv=dirVec(P.dir);
  var tx=target?target.x:P.x+dv[0]*8,ty=target?target.y:P.y+dv[1]*8;
  if(target)P.dir=Math.abs(target.x-P.x)>Math.abs(target.y-P.y)?
    (target.x>P.x?"right":"left"):(target.y>P.y?"down":"up");
  var dmg={ember:rand(16,24),tide:rand(12,19),gale:rand(10,16),frost:rand(12,18)}[spell]||rand(12,18);
  var knock={tide:3.4,gale:4.6,frost:.8}[spell]||1.2;
  spawnProjectile(P.x,P.y-.6,tx,ty-.4,spell,Math.round(dmg),knock,true);
}
function cycleOrb(){
  var sl=slottedOrbs();if(sl.length<2)return;
  var idx=sl.map(function(s){return s.orb}).indexOf(currentSpell());
  P.activeOrb=sl[(idx+1)%sl.length].orb;
  toast("Active spell: "+ORBS[P.activeOrb].spell);SFX.blip();updateHUD();
}
function hurtPlayer(dmg,sx,sy){
  if(P.hurtCd>0||P.mode!=="foot")return;
  var real=Math.max(1,Math.round(dmg-stats().def*.35));
  P.hp-=real;P.hurtCd=1.05;SFX.hurt();   /* real i-frames: one mistake, one hit */
  dmgNumber(P.x,P.y-1.8,"-"+real,"hurt");
  spawnBurst(P.x,P.y-.7,"#e0654f",12,2.2,.5,.08,-.8);
  if(sx!=null){
    var dx=P.x-sx,dy=P.y-sy,d=Math.sqrt(dx*dx+dy*dy)||1;
    moveEntity(P,dx/d*.38,dy/d*.38,.32,P.map);
  }
  updateHUD();
  if(P.hp<=0)faintPlayer();
}
function faintPlayer(){
  var lost=Math.floor(P.gold*.1);P.gold-=lost;P.faints++;
  var f=$("fade");f.style.opacity="1";SFX.die();
  setTimeout(function(){
    var shipWasAway=!shipAtHarbor();
    P.map="world";P.mode="foot";P.x=32.5;P.y=20.6;P.dir="down";clickTarget=null;
    projectiles.length=0;
    /* The Gullwing comes home with you, every time. Wren gets her back to
       Gulvane while Hessa patches you up — the ship is never stranded. */
    ship.x=SHIP_HOME.x;ship.y=SHIP_HOME.y;ship.heading=SHIP_HOME.heading;
    ship.speed=0;ship.vx=ship.vy=0;
    placeFollowers();
    P.hp=Math.ceil(stats().maxHp*.55);P.mp=stats().maxMp;P.hurtCd=1.2;
    enemies.forEach(function(e){if(e.state==="aggro"){e.state="idle";e.telegraph=0;e.lunge=0}});
    setMusicLevel(.9);updateHUD();updateObjective();f.style.opacity="0";
    toast("You wake at the Drowned Bell Inn",
      "Mother Hessa dragged you in"+(lost?" · ◆ "+lost+" gold went to the tide":"")+
      (shipWasAway?". Wren brought the Gullwing home — she's moored at the harbor pier.":". The Gullwing is moored at the harbor pier."));
  },900);
}
function updateProjectiles(dt){
  for(var i=projectiles.length-1;i>=0;i--){
    var p=projectiles[i];p.life-=dt;
    p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(p.fromPlayer||p.kind==="wraith")
      if(Math.random()<.85)spawnBurst(p.x,p.y,{ember:"#f28a4a",tide:"#6fd3f2",gale:"#a8e8c8",frost:"#d8f6ff",umbral:"#b8a8f2"}[p.kind]||"#8af2ff",1,.35,.4,.07,-.4);
    var dead=p.life<=0||tileSolid(p.map,Math.floor(p.x),Math.floor(p.y));
    if(p.fromPlayer){
      enemies.forEach(function(e){
        if(dead||e.map!==p.map||e.hp<=0)return;
        if(dist(p.x,p.y,e.x,e.y-.4)<.85*e.scale){
          var d=Math.sqrt(p.vx*p.vx+p.vy*p.vy)||1;
          damageEnemy(e,p.dmg,p.vx/d,p.vy/d,p.knock,false);
          if(p.kind==="frost"){e.slowT=2.6;dmgNumber(e.x,e.y-2.2,"slowed","xp")}
          SFX.hit();dead=true;
        }
      });
    }else if(P.mode==="foot"&&p.map===P.map&&dist(p.x,p.y,P.x,P.y-.5)<.62){
      hurtPlayer(p.dmg,p.x-p.vx*.1,p.y-p.vy*.1);dead=true;
    }
    if(dead)projectiles.splice(i,1);
  }
}
