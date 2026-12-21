/* Leviathan game script 031 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION IX — the Second Listening (New Game+),
   Captain Odessa Rusk's personal quest & the sixth-berth decision, the
   Shore-to-Shore Regatta, and the true-form encounter in the Still Water.
   Canon held: Leviathan is the name sailors give the deep — rumored, not
   proven; the encounter is awe and listening, never a monster to kill.
   All new state rides in P.q.talk / P.q.scenes / items / gear / orbs, so
   LEV2 save codes carry it and old codes load unchanged. — W. */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff9(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed9(name){return npcs.filter(function(n){return n.name===name})[0]}
function hasOrb9(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function darkness9(){return clamp(-Math.sin((P.q.dayT-.25)*Math.PI*2),0,1)}

/* ---------- new treasure: remix charms, Odessa's due, regatta & chord ---------- */
ITEMS.nameplate={name:"The Knife's Nameplate",icon:"gear",color:"#c83a4a",
  desc:"Brass, salt-bitten, lettered with a careful hand: POLITE KNIFE. Sister Lowtide kept it safe from the gulls. Odessa Rusk will want this back — or want to know why you brought it."};
P.inv.nameplate=P.inv.nameplate||0;
GEAR.secondBell={slot:"charm",name:"Second Bell Charm",icon:"charm",color:"#f2cd72",maxMp:16,def:2,atk:2,
  desc:"The Drowned Bell Warden, heard a second time, left this in the tolling. Max MP +16, DEF +2, ATK +2."};
GEAR.secondCoal={slot:"charm",name:"Second Coal Charm",icon:"charm",color:"#f28a4a",maxHp:22,atk:3,
  desc:"The Ember Warden's second breath, cooled into a coal that never quite goes out. Max HP +22, ATK +3."};
GEAR.secondGale={slot:"charm",name:"Second Gale Charm",icon:"charm",color:"#6ab8f2",maxMp:14,atk:3,def:1,
  desc:"The Tempest Warden's second weather, bottled at the top of the sky. Max MP +14, ATK +3, DEF +1."};
GEAR.secondBanner={slot:"charm",name:"Second Banner Charm",icon:"charm",color:"#c86a9a",maxHp:18,maxMp:12,def:2,
  desc:"The Drowned Herald announced you twice. The second announcement came with this. Max HP +18, Max MP +12, DEF +2."};
GEAR.secondPrism={slot:"charm",name:"Second Prism Charm",icon:"charm",color:"#b8e8e2",maxHp:16,maxMp:16,atk:2,
  desc:"The Mirage Warden's second brightness, folded small enough to wear. Max HP +16, Max MP +16, ATK +2."};
GEAR.secondSilence={slot:"charm",name:"Second Silence Charm",icon:"charm",color:"#9a7ae8",maxHp:24,maxMp:18,atk:3,def:2,
  desc:"The Unheard, silenced a second time, left a silence you can carry. Max HP +24, Max MP +18, ATK +3, DEF +2."};
GEAR.secondDawn={slot:"charm",name:"Second Dawn Charm",icon:"charm",color:"#ffd98a",maxHp:20,maxMp:20,atk:3,def:3,
  desc:"The First Listener heard you twice, and approved of the second hearing. Max HP +20, Max MP +20, ATK +3, DEF +3."};
GEAR.politeCutlass={slot:"weapon",name:"Polite Knife Cutlass",icon:"sword",color:"#c83a4a",atk:37,sockets:3,
  desc:"Odessa Rusk's own spare, given the day she took the sixth berth. Manners impeccable, edge otherwise. ATK +37 · 3 Orb sockets."};
GEAR.knifeColors={slot:"charm",name:"The Knife's Colors",icon:"charm",color:"#c83a4a",maxHp:12,atk:4,
  desc:"Crimson and gold, flown from the Polite Knife whenever she sails your weather. A captain's word, worn at the throat. Max HP +12, ATK +4."};
GEAR.regattaPennant={slot:"charm",name:"Regatta Pennant",icon:"charm",color:"#2a9d8f",maxHp:14,maxMp:10,atk:2,def:1,
  desc:"Champion of the Shore-to-Shore Regatta, every route, every rival. The gulls have opinions. Max HP +14, Max MP +10, ATK +2, DEF +1."};
GEAR.leviathanRegard={slot:"charm",name:"Leviathan's Regard",icon:"charm",color:"#6a5ae8",maxHp:26,maxMp:22,atk:3,def:3,
  desc:"Not a trophy. A regard — the deep's, or something in it. It hums in five notes when the water goes still. Max HP +26, Max MP +22, ATK +3, DEF +3."};
ORBS.chord={name:"Chord Orb",color:"#ffe08a",spell:"Whole Chord",mp:14,
  desc:"Five notes in one stone: tide, gale, below G, prism, above. Slot it to cast Whole Chord (14 MP): the crew's whole song at once — every foe close by hears it, and you are mended in the hearing."};
P.orbsOwned.chord=P.orbsOwned.chord||0;

/* ---------- the Second Listening: New Game+ ---------- */
function ngCycle(){return clamp(Math.round(num("#ngPlus")),0,99)}
function ngUnlocked(){return flag("aboveBoss")||(ngCycle()===0&&flag("epilogueDone"))}
var NG_RESET_FLAGS=["aboveAnnounced","aboveBoss","aboveVisited","audience","bannersDone",
  "castleAnnounced","castleVisited","chimesDone","clueLedger","clueRack","clueScales",
  "deepChord","descentAnnounced","emberAnnounced","emberVisited","enteredBelfry",
  "enteredBelow","enteredConservatory","enteredCourt","enteredKiln","enteredSky",
  "epilogueAnnounced","heraldBoss","kilnBoss","nightsea","notes7Done","prismBoss",
  "prismsDone","rimechannel","saltAnnounced","saltVisited","stormAnnounced",
  "stormVisited","tempestBoss","tomasAbove","tomasSalt","unheardBoss","vanesDone",
  "ventsDone","ysoltAurel","ysoltCrown","ysoltLeviathan","ysoltPrism",
  "deep","gullrest","heart","hollow","lantern","root","sothmere","tideorb","umbral","vharune"];
function startSecondListening(){
  if(!ngUnlocked()){
    showDialogue("The Second Listening",[
      "The shrine stones hum in one note, captain — not five. The Second Listening is a voyage begun again with everything the first one taught you, and it opens only once the whole chord has been heard: the Unheard silenced below, the First Listener silenced above.",
      "Sail the chart whole first. Then come back and listen again, harder."]);
    return false;
  }
  var next=ngCycle()+1;
  scene([
    {who:"The Second Listening",text:"Five notes, captain, and the stones offer them back in a new order. Begin the voyage again — the "+(next===1?"Second":next===2?"Third":"next")+" Listening — with the Wardens remixed, the puzzles re-set, and every shore waiting to be stood upon as if for the first time.",choice:[
      {label:"“Tell me what carries over.”",
       effect:function(){return[
         "Kept: your level, gold, satchel, gear, Orbs, the Gullwing's refits, fittings and widened hold, your crew and their regard, Odessa's decision, recipes, fishing records, regatta bests, and every charm the Wardens have already given up.",
         "Re-set: the story's road — bosses, puzzles, audiences, first landings, the Epilogue. Chests and shore-pickings refill; a duplicate Orb or blade converts to gold and elixir instead. Foes hit harder and stand longer, and each remixed Warden fights in verses."]}},
      {label:"“Begin the "+(next===1?"Second":next===2?"Third":"next")+" Listening.”",
       effect:function(){setTimeout(function(){beginSecondListening()},50);return null}},
      {label:"“Not yet. This voyage still has weather in it.”",
       effect:function(){return["The stones settle back into their hum. “Sail on, then,” Wren says. “The offer keeps. Offers from shrines usually do.”"]}}]}]);
  return true;
}
function beginSecondListening(){
  var cycle=ngCycle()+1;
  setNum("#ngPlus",cycle);
  /* the road re-sets; the crew, the ship and the captain carry over */
  ["visitedIsland","enteredDungeon","hasHeart","heartDelivered","gotTideOrb",
   "returnedHome","farSeaWarned","tomasOrbSeen","ysoltOrbSeen","pellOrbSeen",
   "visitedLantern","visitedVharune","visitedHollow","enteredGrotto","enteredDeep"]
   .forEach(function(k){P[k]=false});
  P.tomasTierSeen=0;
  var q=P.q;
  q.bells=[];q.bellsDone=false;q.notes=[];q.notesDone=false;
  q.bossAwake=false;q.bossDefeated=false;q.finale=false;
  q.enteredRoot=false;q.enteredHeart=false;
  q.braziers=[];q.vault=[];q.vaultDone=false;q.visitedFrost=false;
  NG_RESET_FLAGS.forEach(function(k){q.scenes[k]=false});
  Object.keys(q.scenes).forEach(function(k){
    if(k.indexOf("epi_")===0)q.scenes[k]=false;
  });
  ["#vents","#bannerSeq","#prismSeq","#note7Seq","#chimeSeq","#epilogue",
   "#buffT","#buffAtk","#buffDef"].forEach(function(k){setNum(k,0)});
  Object.keys(q.talk).forEach(function(k){
    if(k.indexOf("#vane_")===0)q.talk[k]=0;
  });
  chests.forEach(function(c){c.opened=false;c.lidT=0});
  pickups.forEach(function(p){p.taken=false});
  remixPhase={};
  enemies.forEach(function(e){
    e.dead=0;e.state="idle";e.telegraph=0;e.lunge=0;e.stunT=0;
    e.x=e.homeX;e.y=e.homeY;e.hitDx=e.hitDy=0;
  });
  applyNgScaling(true);
  enemies.forEach(function(e){e.hp=e.maxHp});
  P.map="world";P.mode="foot";P.x=45.5;P.y=33.5;P.dir="up";clickTarget=null;
  ship.x=SHIP_HOME.x;ship.y=SHIP_HOME.y;ship.heading=SHIP_HOME.heading;
  ship.speed=0;ship.vx=ship.vy=0;
  placeFollowers();
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;P.hurtCd=1;
  q.dayT=.32;
  cam.x=P.x*TILE;cam.y=P.y*TILE;
  projectiles.length=0;
  race=null;leviathan=null;
  setMusicLevel(.9);updateHUD();updateObjective();
  SFX.level();
  [98,196,294,392,587].forEach(function(f,i){tone(f,1.8,"sine",.11,null,i*.2)});
  var lines=[
    {who:"The Second Listening",text:"Gulvane Harbor, morning, gulls — and a chart that has politely forgotten every shore but this one. Listening "+(cycle+1)+", captain. The Wardens remember you. That is the point."},
    {who:"Wren Halloway",text:"Same crew, same ship, same debts — better captain. Sothmere first, like always? The standing stones will be humming in G, and this time we know the harmony."}];
  if(flag("odessaBerth"))lines.push({who:"Odessa Rusk",text:"Sixth berth, second listening. The Knife is in good hands and the Gullwing has two captains. Manners impeccable, Gullwing — sail interestingly."});
  else if(flag("odessaCaptain"))lines.push({who:"Odessa Rusk",text:"A note under the harbor board, in a careful hand: “Heard the deep start over, Gullwing. The Knife sails your weather again. Race you to Sothmere. — O.R.”"});
  if(flag("brionyJoined"))lines.push({who:"Ser Briony Hart",text:"HEAR YE — the crew of the Gullwing begins again, announced properly, in five notes. The banners at home will hear about this twice."});
  scene(lines,function(){
    toast("THE "+(cycle===1?"SECOND":cycle===2?"THIRD":"NEXT")+" LISTENING",
      "Wardens remixed · foes hardier · chests refilled. Save code carries the cycle.",7200);
    updateObjective();
  });
}

/* ---------- remixed Wardens ---------- */
var BOSS9={
  warden:{name:"The Drowned Bell Warden",map:"heart",add:"bellwraith",addHp:96,gear:"secondBell",color:"#f2cd72",
    verse:"THE WARDEN TOLLS THE SECOND VERSE"},
  kilnwarden:{name:"The Ember Warden",map:"kiln",add:"ashwing",addHp:110,gear:"secondCoal",color:"#f28a4a",
    verse:"THE MOUNTAIN BREATHES THE SECOND BREATH"},
  tempestwarden:{name:"The Tempest Warden",map:"sky",add:"galewing",addHp:118,gear:"secondGale",color:"#6ab8f2",
    verse:"THE SKY ARGUES THE SECOND WEATHER"},
  drownedherald:{name:"The Drowned Herald",map:"court",add:"bannerwraith",addHp:132,gear:"secondBanner",color:"#c86a9a",
    verse:"THE HERALD ANNOUNCES THE SECOND TIME"},
  miragewarden:{name:"The Mirage Warden",map:"conservatory",add:"miragwraith",addHp:142,gear:"secondPrism",color:"#b8e8e2",
    verse:"THE LIGHT FOLDS THE SECOND TIME"},
  unheard:{name:"The Unheard",map:"below",add:"belowwraith",addHp:158,gear:"secondSilence",color:"#9a7ae8",
    verse:"THE SILENCE DEEPENS A SECOND TIME"},
  firstlistener:{name:"The First Listener",map:"belfry",add:"chimewraith",addHp:166,gear:"secondDawn",color:"#ffd98a",
    verse:"THE DAWN LISTENS A SECOND TIME"}};
var remixPhase={},nova9=null;
function ngHpScale(){return 1+.55*Math.min(3,ngCycle())}
function applyNgScaling(full){
  var cyc=ngCycle(),scale=ngHpScale();
  enemies.forEach(function(e){
    if(e._baseHp==null)e._baseHp=e.maxHp;
    if(e._ngApplied===cyc&&!full)return;
    var frac=e.maxHp>0?clamp(e.hp/e.maxHp,0,1):1;
    e.maxHp=Math.round(e._baseHp*scale*(BOSS9[e.kind]?1.35:1));
    e.hp=e.dead>0?e.hp:Math.max(1,Math.round(e.maxHp*frac));
    e._ngApplied=cyc;
  });
}
var _damageEnemy9=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  var before=e.hp;
  _damageEnemy9(e,dmg,kx,ky,knock,crit);
  if(ngCycle()<1||!BOSS9[e.kind]||e.hp<=0||before<=e.hp)return;
  var b=BOSS9[e.kind],key=e.kind+"@"+ngCycle();
  var phase=remixPhase[key]||0;
  [0.75,0.5,0.25].forEach(function(frac,i){
    if(phase>i||before<=e.maxHp*frac||e.hp>e.maxHp*frac)return;
    remixPhase[key]=i+1;phase=i+1;
    toast(b.verse,(i===1?"It answers with a ring of its own note — move, captain!":
      "It calls its court to witness — together, as always!"),4600);
    tone(98,1.3,"sine",.17,65);SFX.clamp(1);
    spawnBurst(e.x,e.y-1,b.color,48,3.6,1,.11,-1.2);
    if(i===1){
      nova9={phase:"warn",t:.95,x:P.x,y:P.y,color:b.color,kind:e.kind};
    }else{
      [-3.4,3.4].forEach(function(off){
        var add=addEnemy("wraith",e.map,Math.floor(e.x+off),Math.floor(e.y+2.5),1.25);
        add.kind=b.add;add._baseHp=b.addHp;add._ngApplied=-1;
        add.hp=add.maxHp=Math.round(b.addHp*ngHpScale());
        add._ngApplied=ngCycle();add.state="aggro";
        spawnBurst(add.x,add.y-.6,b.color,30,2.8,.9,.1,-1.4);
      });
    }
  });
};
var _killEnemy9=killEnemy;
killEnemy=function(e){
  var boss=BOSS9[e.kind],wasAlive=e.hp>0||e.dead===0;
  _killEnemy9(e);
  if(!boss||!wasAlive)return;
  if(flag("odessaCaptain")){
    var sKey="salvage_"+e.kind+"_"+ngCycle();
    if(!flag(sKey)){
      setFlag(sKey);gainGold(150,P.x,P.y);
      setTimeout(function(){
        toast("The Knife's salvage share","Odessa's crew picked the Warden's leavings clean — ◆150, with her compliments. Two captains, one weather.",6000);
      },900);
    }
  }
  if(ngCycle()<1)return;
  var key="remixPaid_"+e.kind+"_"+ngCycle();
  if(flag(key))return;
  setFlag(key);
  var gold=260+ngCycle()*90,xp=90+ngCycle()*30;
  gainGold(gold,P.x,P.y);gainXp(xp,P.x,P.y);
  var gearLine="";
  if(!flag("remix_"+e.kind)){
    setFlag("remix_"+e.kind);
    P.ownedGear[boss.gear]=true;
    gearLine=" The "+GEAR[boss.gear].name+" is yours — MENU → GEAR.";
  }
  setTimeout(function(){
    toast("REMIXED WARDEN SILENCED — "+boss.name.toUpperCase(),
      "Second Listening spoils: ◆"+gold+", +"+xp+" XP."+gearLine,7200);
    SFX.level();updateHUD();
  },1400);
};
var _hurtPlayer9=hurtPlayer;
hurtPlayer=function(dmg,sx,sy){
  var scale=1+.22*Math.min(3,ngCycle());
  _hurtPlayer9(Math.round(dmg*scale),sx,sy);
};
var _openChest9=openChest;
openChest=function(c){
  var orb=c.loot.orb,gear=c.loot.gear;
  var hadOrb=orb?hasOrb9(orb):false;
  var hadGear=gear?!!P.ownedGear[gear]:false;
  var wasOpened=c.opened;
  _openChest9(c);
  if(ngCycle()<1||wasOpened||!c.opened)return;
  if(orb&&hadOrb&&(P.orbsOwned[orb]||0)>0){
    P.orbsOwned[orb]--;
    gainGold(200,P.x,P.y);P.inv.elixir=(P.inv.elixir||0)+1;
    setTimeout(function(){
      toast("A familiar hum","You already carry the "+ORBS[orb].name+" — the reliquary converts its echo to ◆200 and a Tide Elixir.",6000);
      updateHUD();
    },500);
  }else if(gear&&hadGear){
    gainGold(220,P.x,P.y);P.inv.elixir=(P.inv.elixir||0)+1;
    setTimeout(function(){
      toast("A familiar weight","The "+GEAR[gear].name+" already sails with you — its echo converts to ◆220 and a Tide Elixir.",6000);
      updateHUD();
    },500);
  }
};
/* the Chord Orb's spell */
var _castSpell9=castSpell;
castSpell=function(){
  if(currentSpell()!=="chord"){_castSpell9();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS.chord;
  if(P.mp<o.mp){toast("Not enough MP for Whole Chord","Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=1;P.castAnimT=.5;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,52,3.4,1,.11,-1.4);
  [392,587,98,784,1046].forEach(function(f,i){tone(f,.8,"sine",.1,null,i*.09)});
  var hit=false;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<7){
      damageEnemy(e,Math.round(rand(34,46))+P.lv*2,dx/(d||1),dy/(d||1),2.6,true);
      e.stunT=Math.max(e.stunT||0,1.2);hit=true;
    }
  });
  healPlayer(18);restoreMp(4);
  toast("WHOLE CHORD","Tide, gale, below G, prism, above — the crew's whole song at once.",4600);
  if(hit)SFX.hit();
};

/* ---------- Odessa Rusk: the personal quest & the sixth berth ---------- */
function odessaStage(){return clamp(Math.round(num("#odessaQuest")),0,9)}
function odessaBerth(){return flag("odessaBerth")}
function odessaCaptain(){return flag("odessaCaptain")}
function odessaQuestReady(){return flag("rivalAlly")&&flag("seaBattleDone")&&!odessaBerth()&&!odessaCaptain()}
var odessaNPC=npcNamed9("Odessa Rusk");
var _stats9=stats;
stats=function(){
  var s=_stats9();
  if(odessaBerth()){s.atk+=1;s.def+=1}   /* two captains, one weather */
  return s;
};
var _placeFollowers9=placeFollowers;
placeFollowers=function(){
  _placeFollowers9();
  if(odessaBerth()&&odessaNPC){odessaNPC.x=P.x+1.4;odessaNPC.y=P.y+1.9}
};
var odessaShotCd=0;
var _updateFollower9=updateFollower;
updateFollower=function(dt){
  _updateFollower9(dt);
  if(!odessaBerth()||P.mode!=="foot"||!odessaNPC)return;
  var n=odessaNPC;odessaShotCd-=dt;
  var dv=dirVec(P.dir);
  var tx=P.x-dv[0]*2.4+dv[1]*2.3,ty=P.y-dv[1]*2.4-dv[0]*2.3+.25;
  var dx=tx-n.x,dy=ty-n.y,d=Math.sqrt(dx*dx+dy*dy);
  if(d>15){n.x=tx;n.y=ty;d=0}
  n.moving=false;
  if(d>.55){
    var sp=clamp(d*2.4,2.2,8);
    moveEntity(n,dx/d*sp*dt,dy/d*sp*dt,.3,P.map);
    n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
    n.moving=true;n.walkPh+=dt*sp*2.3;
  }
  var target=nearestEnemy(10.5);
  if(target){
    n.dir=Math.abs(target.x-n.x)>Math.abs(target.y-n.y)?
      (target.x>n.x?"right":"left"):(target.y>n.y?"down":"up");
    if(odessaShotCd<=0){
      odessaShotCd=2.9;
      spawnProjectile(n.x,n.y-.8,target.x,target.y-.4,"pebble",
        Math.round(rand(12,18))+Math.floor(P.lv/2),1.4,true);
      noiseSfx(.1,.05,1500);tone(880,.18,"triangle",.04,660);
    }
  }
};
var _currentInteract9=currentInteract;
currentInteract=function(){
  var it=_currentInteract9();
  /* boards and shrines outrank crew small-talk: followers trail close
     enough to steal the prompt otherwise */
  if(it&&it.label.indexOf("— your crew")>0&&P.mode==="foot"){
    var bestS=null,bestSD=1e9;
    staticInteract.forEach(function(si){
      if(si.map!==P.map)return;
      var d=dist(P.x,P.y,si.x,si.y);
      if(d<si.r&&d<bestSD){bestSD=d;bestS=si}
    });
    if(bestS)return{label:bestS.label,verb:bestS.verb,
      mx:bestS.x,my:bestS.y-1.2,fn:bestS.fn};
  }
  if(odessaBerth()&&P.mode==="foot"&&odessaNPC&&dist(P.x,P.y,odessaNPC.x,odessaNPC.y)<2){
    if(!it||it.label.indexOf("Talk to Odessa")===0||it.label.indexOf("Talk to Captain Odessa")===0)
      return{label:"Talk to Odessa Rusk — your crew",verb:"TALK",
        mx:odessaNPC.x,my:odessaNPC.y-1.5,fn:function(){talkTo(odessaNPC)}};
  }
  return it;
};
/* her combo: the Polite Knife, from the sixth berth */
function politeSelected9(){
  var combos=window.LEVIATHAN.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="polite"&&sel.unlocked());
}
function triggerPolite9(){
  var combos=window.LEVIATHAN.combos||[];
  var sel=combos.filter(function(c){return c.id==="polite"})[0];
  if(!sel||!sel.unlocked())return false;
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  var charge=window.LEVIATHAN.comboCharge?window.LEVIATHAN.comboCharge():0;
  if(charge<sel.cost){
    toast(sel.name+" needs "+sel.cost+" charge","Charge "+Math.floor(charge)+" / 100 — it builds as the crew fights. Land hits, take hits, together.",4200);
    SFX.deny();return false;
  }
  var foes=enemies.filter(function(e){
    return e.map===P.map&&e.hp>0&&dist(P.x,P.y,e.x,e.y)<9});
  if(!foes.length){
    toast(sel.name+" held","No foe in reach — Odessa keeps the volley polite, for now.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,52,3.8,1,.11,-1.4);
  [587,880,1174,1568].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    if(odessaNPC)spawnProjectile(odessaNPC.x,odessaNPC.y-.8,e.x,e.y-.4,"pebble",1,1.4,true);
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(34,46))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.4);
  });
  healPlayer(10);
  toast("THE POLITE KNIFE","Odessa, mid-volley: “Manners impeccable, Gullwing. Violence otherwise.”",4600);
  SFX.hit();updateHUD();
  return true;
}
if(window.LEVIATHAN.combos&&!window.LEVIATHAN.combos.some(function(c){return c.id==="polite"}))
  window.LEVIATHAN.combos.push({id:"polite",name:"The Polite Knife",crew:"Odessa Rusk",cost:60,color:"#c83a4a",
    desc:"Odessa's cutlass volley from the sixth berth: every foe close by is introduced, firmly, and the crew is mended in the introductions.",
    unlocked:function(){return odessaBerth()&&((P.q.aff["Odessa Rusk"]||0)>=3||flag("seaBattleDone"))},
    hint:"Odessa must take the sixth berth; regard or the deck battle unlocks it."});
var _triggerCombo9=window.LEVIATHAN.triggerCombo;
window.LEVIATHAN.triggerCombo=function(){
  if(politeSelected9())return triggerPolite9();
  return _triggerCombo9();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&politeSelected9()){
    e.preventDefault();e.stopPropagation();audio();triggerPolite9();
  }
  if(e.key.toLowerCase()==="h"&&odessaBerth()){
    e.preventDefault();e.stopPropagation();audio();
    toast("Odessa is already aboard","Sixth berth, Gullwing. Her volley is the Polite Knife combo — G, when the charge is ready.",5200);
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")){
    var combos=window.LEVIATHAN.combos||[];
    var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
    var sel=combos[idx];
    if(sel&&(sel.id==="polite"||sel.id==="standard")&&sel.unlocked()){
      e.preventDefault();e.stopPropagation();audio();
      if(sel.id==="polite")triggerPolite9();
      else if(window.LEVIATHAN.triggerCombo)window.LEVIATHAN.triggerCombo();
    }
  }
  if(e.target&&e.target.closest&&e.target.closest("#allyBtn")&&odessaBerth()){
    e.preventDefault();e.stopPropagation();audio();
    toast("Odessa is already aboard","Sixth berth, Gullwing. Her volley is the Polite Knife combo — G, when the charge is ready.",5200);
  }
},true);
var _summonOdessa9=window.LEVIATHAN.summonOdessa;
window.LEVIATHAN.summonOdessa=function(){
  if(odessaBerth()){
    toast("Odessa is already aboard","Sixth berth, Gullwing. Her volley is the Polite Knife combo — G, when the charge is ready.",5200);
    return false;
  }
  return _summonOdessa9();
};
function odessaQuestOffer(){
  setNum("#odessaQuest",1);
  scene([
    {who:"Captain Odessa Rusk",text:"Gullwing. A personal matter, which I do not have, officially. When the Knife grounded on that reef — you remember, the tow, the embarrassment — something went over the side that was not cargo. Her nameplate. Brass, lettered by my first captain's hand."},
    {who:"Captain Odessa Rusk",text:"Word travels: Sister Lowtide on Gull's Rest salvaged it, and the gulls guard it like a secret. Fetch it back for me, and we will talk about what the Knife — and her captain — owe the Gullwing. Properly, this time.",choice:[
      {label:"“I'll bring her name home, Odessa.”",
       effect:function(){aff9("Odessa Rusk",2);return["“Manners,” she says, and looks away first, which for Odessa is practically a confession. “Gull's Rest, Gullwing. Mind the quiet. It has opinions about captains.”"]}},
      {label:"“A nameplate? Sentiment, from you?”",
       effect:function(){aff9("Odessa Rusk",1);return["“Sentiment is ballast, Gullwing. This is identity.” She straightens her cuffs. “Sister Lowtide, Gull's Rest. And eat before the errand. Juna's rule travels.”"]}}]}],
    function(){updateObjective();
      toast("ODESSA'S NAME","Sister Lowtide on Gull's Rest holds the Knife's nameplate.",6200)});
}
function odessaNameplate(){
  scene([
    {who:"Sister Lowtide",text:"The gulls told me a captain was coming for a name. They exaggerate everything else, but names they get right. Brass, salt-bitten, lettered careful: POLITE KNIFE. It washed up the morning after a certain reef, and a certain tow."},
    {who:"Sister Lowtide",text:"I keep the quiet here, and the quiet keeps what the sea gives up. What will you give the quiet in return, Gullwing crew?",choice:[
      {label:"Pay ◆150 for the salvage.",
       effect:function(){
         if(P.gold<150)return["“Empty pockets and a full crew.” She smiles like a tide going out. “The nameplate keeps. Come back with ◆150, or three spiral shells, or sit in the quiet a while.”"];
         P.gold-=150;return odessaNameplateGot("“Fair salvage, fairly paid.” She wraps the brass in oilcloth. “Tell her the gulls kept it polished. They did. With opinions.”");}},
      {label:"Offer three spiral shells ("+(P.inv.shell||0)+" in satchel).",
       effect:function(){
         if((P.inv.shell||0)<3)return["“Three perfect spirals is the price of a name, captain. You carry "+(P.inv.shell||0)+". The beach provides, when it feels like it. So do I.”"];
         P.inv.shell-=3;return odessaNameplateGot("“Three perfect spirals.” She lines them up like a sentence. “A name for three names the sea wrote itself. Fair trade for beauty.”");}},
      {label:"Sit in the quiet a while.",
       effect:function(){
         aff9("Sister Lowtide",2);aff9("Wren Halloway",1);
         var s=stats();P.hp=Math.min(s.maxHp,P.hp+16);P.mp=s.maxMp;updateHUD();SFX.heal();
         return odessaNameplateGot("You sit. The tide does its work. (+16 HP, MP restored.) “There,” says Sister Lowtide. “The quiet suits you. Take the name home, captain — names get lonely.”");}}]}]);
}
function odessaNameplateGot(line){
  P.inv.nameplate=(P.inv.nameplate||0)+1;
  setNum("#odessaQuest",2);
  updateHUD();updateObjective();
  return[line,"The Knife's Nameplate is in your satchel. Kilnwatch dock, captain — Odessa is waiting, and pretending not to."];
}
function odessaDecision(){
  scene([
    {who:"Captain Odessa Rusk",text:"POLITE KNIFE. Her name, home again."},
    {who:"Captain Odessa Rusk",text:"She turns the brass over twice, like a coin she has decided not to spend. “Gullwing. Tolls, races, a reef, a deck full of boarders. I have been deciding something since the stern ladder, and the nameplate settles it: I owe this crew a choice, made properly.”"},
    {who:"Wren Halloway",text:"For the record, captain — sixth berth's been empty since forever, and Odessa's been crew in every way but the paperwork. Also for the record: two captains means twice the opinions about supper."},
    {who:"Ser Briony Hart",text:"If she stays captain of the Knife, I shall announce two ships. If she takes the berth, I shall announce one ship, twice as grand. Either way, captain — properly."},
    {who:"Captain Odessa Rusk",text:"Here is the choice, Gullwing, and it is yours as much as mine. I take the sixth berth — the Knife to my first mate Bex, my cutlass to your deck, every day. Or I stay her captain, sail your weather forever, answer every Warden with H, take salvage shares, and race you at every regatta. Choose.",choice:[
      {label:"“Take the sixth berth, Odessa. Crew, properly.”",
       effect:function(){setTimeout(function(){odessaJoinBerth()},50);return null}},
      {label:"“Stay her captain. Two ships, one weather — forever.”",
       effect:function(){setTimeout(function(){odessaStayCaptain()},50);return null}},
      {label:"“Not yet. Sail on it a while.”",
       effect:function(){return["“Sail on it.” She pockets the nameplate like a held note. “The choice keeps, Gullwing. Choices between captains usually do. Come back to Kilnwatch when the weather in you settles.”"]}}]}]);
}
function odessaJoinBerth(){
  P.inv.nameplate=Math.max(0,(P.inv.nameplate||0)-1);
  setNum("#odessaQuest",4);setFlag("odessaBerth");setFlag("odessaQuestDone");
  P.ownedGear.politeCutlass=true;
  aff9("Odessa Rusk",4);aff9("Wren Halloway",2);
  gainXp(60,P.x,P.y);
  placeFollowers();SFX.level();
  [587,880,1174,1568].forEach(function(f,i){tone(f,.5,"triangle",.1,null,i*.1)});
  scene([
    {who:"Odessa Rusk",text:"Sixth berth, then. Bex gets the Knife and my standing orders — sail interestingly, toll nobody with manners, and answer the Gullwing's lanterns wherever they burn."},
    {who:"Odessa Rusk",text:"And you get this: my spare cutlass, Polite Knife steel. Equip it, captain. In a fight I am at your shoulder with a volley — the Polite Knife combo, G when the charge is ready. No more H. I am already aboard."},
    {who:"Wren Halloway",text:"Six berths, two captains, one chord. Together, as always — and supper just got twice as argued about. Eat before the dungeon, Odessa. House rule."},
    {who:"Odessa Rusk",text:"House rule noted, scout. Manners impeccable, Gullwing. Violence otherwise. Sail on."}],
    function(){updateObjective();updateHUD();
      toast("ODESSA RUSK TAKES THE SIXTH BERTH","Crew of six. Polite Knife Cutlass gained · combo: The Polite Knife (G).",7600)});
}
function odessaStayCaptain(){
  P.inv.nameplate=Math.max(0,(P.inv.nameplate||0)-1);
  setNum("#odessaQuest",4);setFlag("odessaCaptain");setFlag("odessaQuestDone");
  P.ownedGear.knifeColors=true;
  aff9("Odessa Rusk",4);aff9("Wren Halloway",1);
  gainXp(60,P.x,P.y);gainGold(200,P.x,P.y);
  SFX.level();
  [587,880,1174,1568].forEach(function(f,i){tone(f,.5,"triangle",.1,null,i*.1)});
  scene([
    {who:"Captain Odessa Rusk",text:"Her captain, then. The nameplate goes back on the Knife tonight, and Bex will pretend not to cry, and fail, politely."},
    {who:"Captain Odessa Rusk",text:"Terms, Gullwing, witnessed by the whole dock: I answer every Warden with H, once per Warden. My crew takes salvage shares off every boss you silence — ◆150, delivered with compliments. And at every regatta, the Knife races you herself. Take my colors, captain — crimson and gold, worn at the throat."},
    {who:"Wren Halloway",text:"Two ships, one weather, forever. Together, as always — just with more lanterns. Eat before the dungeon, Odessa. House rule, both ships."},
    {who:"Captain Odessa Rusk",text:"House rule noted, scout. Manners impeccable, Gullwing. Race you to the next shore."}],
    function(){updateObjective();updateHUD();
      toast("ODESSA STAYS CAPTAIN OF THE KNIFE","The Knife's Colors gained · salvage shares · she races every regatta.",7600)});
}

/* ---------- the Shore-to-Shore Regatta ---------- */
function landingById(id){return LANDINGS.filter(function(sp){return sp.id===id})[0]}
var RACES=[
  {id:"gullrest",name:"Gulvane → Gull's Rest",from:"harbor",to:"gullrest",
   buoys:[[52,66],[34,72]],rival:"Old Pell (retired, allegedly)",speed:5.1,par:26,prize:120,
   known:function(){return P.q.visitedGull},gate:"Land on Gull's Rest first — west, past the breakwater."},
  {id:"sothmere",name:"Gulvane → Sothmere Isle",from:"harbor",to:"sothmere",
   buoys:[[58,72],[40,76]],rival:"Captain Rhea Voss",speed:5.4,par:28,prize:180,
   known:function(){return P.visitedIsland},gate:"Land on Sothmere Isle first — southwest, under the standing stones."},
  {id:"lantern",name:"Gulvane → Lantern Rock",from:"harbor",to:"lantern",
   buoys:[[82,66],[96,76]],rival:"Captain Odessa Rusk",speed:6.1,par:30,prize:260,
   known:function(){return P.visitedLantern},gate:"Storm lanterns first, then Lantern Rock — Tomas Vane fits the array."},
  {id:"hollow",name:"Vharune → the Hollow Crown",from:"vharune",to:"hollow",
   buoys:[[74,94],[60,104]],rival:"Captain Odo Marr",speed:6.6,par:34,prize:360,
   known:function(){return P.visitedHollow},gate:"The Mk II engine first, then the Hollow Crown's current."},
  {id:"cindermere",name:"Frostmere → Cindermere Coast",from:"frostmere",to:"cindermere",
   buoys:[[118,84],[122,74]],rival:"Captain Bryn Halvard",speed:6.9,par:32,prize:460,
   known:function(){return P.q.visitedFrost&&flag("emberVisited")},gate:"Chart Frostmere and the Cindermere Coast first."},
  {id:"galehaven",name:"Cindermere → Galehaven",from:"cindermere",to:"galehaven",
   buoys:[[120,92],[118,106]],rival:"Captain Odessa Rusk",speed:7.2,par:36,prize:560,
   known:function(){return flag("stormVisited")},gate:"Silence the Ember Warden, then Galehaven on the storm coast."},
  {id:"serein",name:"Castle Vaelmere → Port Serein",from:"vaelmere",to:"serein",
   buoys:[[40,104],[52,104]],rival:"Captain Corin Ashdown",speed:7.0,par:24,prize:520,
   known:function(){return flag("saltVisited")},gate:"Chart Castle Vaelmere and Port Serein first."},
  {id:"aurelith",name:"Port Serein → Aurelith",from:"serein",to:"aurelith",
   buoys:[[62,104],[76,106]],rival:"Captain Odessa Rusk",speed:7.4,par:30,prize:700,
   known:function(){return flag("aboveVisited")},gate:"Silence the Unheard, then Aurelith, the Listening Above."}];
var race=null;
function raceBest(id){return num("#raceBest_"+id)}
function raceWinsCount(){return RACES.filter(function(r){return flag("raceWin_"+r.id)}).length}
function fmtTime(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+("0"+(s%60)).slice(-2)}
function raceRivalName(r){
  if(r.rival==="Captain Odessa Rusk"&&odessaBerth())return"Bex, first mate of the Knife";
  return r.rival;
}
function openRegatta(){
  if(race){
    scene([{who:"The Shore-to-Shore Regatta",text:"A race is already on the water, captain: "+race.route.name+" against "+raceRivalName(race.route)+". "+
      (race.phase==="toStart"?"Board the Gullwing and sail to the start off the "+landingById(race.route.from).label.replace(/^(Land|Dock) (on|at) /,"")+" landing.":
       race.phase==="countdown"?"The start gun is loaded. Hold her steady.":
       "Buoys in order, then the finish. The board is watching."),choice:[
      {label:"“Sail on — the race stands.”",
       effect:function(){return["The board chalks itself patiently. Fair winds, captain."]}},
      {label:"“Strike the race. Weather, and other business.”",
       effect:function(){setTimeout(function(){cancelRace()},50);return null}}]}]);
    return;
  }
  var lines=["Shore to shore, buoys in order, rival alongside. Win for the purse, beat par for the bonus, win every route for the Pennant."];
  RACES.forEach(function(r){
    lines.push((flag("raceWin_"+r.id)?"⚓ ":"· ")+r.name+" — vs "+raceRivalName(r)+" · par "+fmtTime(r.par)+" · ◆"+r.prize+
      (raceBest(r.id)?" · your best "+fmtTime(raceBest(r.id)):"")+
      (r.known()?"":" · "+r.gate));
  });
  scene([{who:"The Shore-to-Shore Regatta",text:lines.join("\n"),choice:
    RACES.filter(function(r){return r.known()}).map(function(r){
      return{label:"Race: "+r.name+" (◆"+r.prize+", par "+fmtTime(r.par)+")",
        effect:function(){setTimeout(function(){startRace(r.id)},50);return null}};
    }).concat([{label:"Not today — the sea can wait.",
      effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The buoys keep.”"]}}])}]);
}
function startRace(id){
  var r=RACES.filter(function(x){return x.id===id})[0];
  if(!r||race)return false;
  if(!r.known()){
    toast("That route isn't charted yet",r.gate,5600);SFX.deny();return false;
  }
  var from=landingById(r.from),to=landingById(r.to);
  race={route:r,phase:"toStart",t:0,count:0,buoy:0,
    rival:{x:from.shipX+3,y:from.shipY+2,heading:0,speed:0,wp:0,done:false},
    path:r.buoys.concat([[to.shipX,to.shipY]])};
  scene([
    {who:"The Shore-to-Shore Regatta",text:r.name+", against "+raceRivalName(r)+". Board the Gullwing and sail to the start off the "+from.label.replace(/^(Land|Dock) (on|at) /,"")+" landing — the rival is already loitering there, looking casual."},
    {who:raceRivalName(r),text:r.rival==="Captain Odessa Rusk"&&odessaBerth()?
      "“Captain's orders, Gullwing: race you proper, no quarter, supper after. The Knife misses her. So do I. Buoys in order — see you at the finish.”":
      r.rival==="Captain Odessa Rusk"?
      "“Gullwing. Buoys in order, no cutting the pale water, winner takes the purse and the bragging. Manners impeccable — canvas otherwise.”":
      "“Buoys in order, captain, and may the better crew win. Eat before the race. Juna's rule travels.”"}],
    function(){updateObjective();
      toast("REGATTA — "+r.name.toUpperCase(),"Sail to the start. Par "+fmtTime(r.par)+" · purse ◆"+r.prize+".",6400)});
  return true;
}
function cancelRace(why){
  if(!race)return;
  var name=race.route.name;race=null;
  toast("Regatta abandoned — "+name,why||"The board chalks it down as weather. Race again any time.",5200);
  updateObjective();updateHUD();
}
function finishRace(playerWon){
  var r=race.route,t=race.t;race=null;
  if(playerWon){
    var first=!flag("raceWin_"+r.id);
    setFlag("raceWin_"+r.id);
    setNum("#raceWins",num("#raceWins")+1);
    var prize=first?r.prize:Math.round(r.prize*.4);
    var parBonus=t<=r.par?Math.round(r.prize*.5):0;
    var best=raceBest(r.id);
    var newBest=!best||t<best;
    if(newBest)setNum("#raceBest_"+r.id,Math.max(1,Math.round(t)));
    gainGold(prize+parBonus,P.x,P.y);gainXp(first?36:18,P.x,P.y);
    aff9("Wren Halloway",1);
    SFX.level();
    var champion=raceWinsCount()>=RACES.length&&!flag("raceChampion");
    if(champion){setFlag("raceChampion");P.ownedGear.regattaPennant=true}
    scene([
      {who:"The Shore-to-Shore Regatta",text:"The Gullwing takes the finish in "+fmtTime(t)+" — par "+fmtTime(r.par)+(newBest?", a new best for the route":"")+". Purse ◆"+prize+(parBonus?", par bonus ◆"+parBonus:"")+". "+raceWinsCount()+" / "+RACES.length+" routes won."},
      {who:raceRivalName(r),text:r.rival==="Captain Odessa Rusk"?
        "“Beaten fair, Gullwing, and I shall tell it in every port with only slight improvements. Again, someday. Bring that crew.”":
        "“Fairly sailed, captain. The board will remember, and so will I. Supper's on the loser, by custom — mine, apparently.”"}].concat(
      champion?[{who:"Ser Briony Hart",text:"HEAR YE — champion of the Shore-to-Shore Regatta, every route, every rival! The Regatta Pennant is yours, captain. The gulls have opinions, and for once they are all admiring."}]:[]),
      function(){updateObjective();updateHUD();
        toast(champion?"CHAMPION OF THE REGATTA":"REGATTA WON — "+r.name.toUpperCase(),
          fmtTime(t)+" · ◆"+(prize+parBonus)+(champion?" · the Regatta Pennant is yours":""),7200)});
  }else{
    scene([
      {who:"The Shore-to-Shore Regatta",text:raceRivalName(r)+" takes the finish first. Your time to the last buoy will keep; the purse sails home with the rival. Par "+fmtTime(r.par)+" — refits, fittings and a swift keel all argue in a race, captain."},
      {who:raceRivalName(r),text:"“Good race, Gullwing. The board keeps your best, and I keep the bragging — until the rematch. Eat first next time. Juna's rule.”"}],
      function(){updateObjective();updateHUD();
        toast("REGATTA LOST — "+r.name.toUpperCase(),"The rival takes the purse. The board awaits a rematch.",6200)});
  }
}
function tickRace(dt){
  if(!race)return;
  var r=race.route,from=landingById(r.from),to=landingById(r.to);
  if(P.mode!=="sail"||P.map!=="world"){
    if(race.phase!=="toStart")cancelRace("You came ashore mid-race. The board chalks it down as weather.");
    return;
  }
  if(race.phase==="toStart"){
    if(dist(ship.x,ship.y,from.shipX,from.shipY)<7.5){
      race.phase="countdown";race.count=3.2;race.t=0;race.buoy=0;
      race.rival={x:from.shipX+3.2,y:from.shipY+2.4,heading:0,speed:0,wp:0,done:false};
      toast("REGATTA — ON THE LINE","Hold her steady, captain. The gun in three…",3600);
      tone(587,.4,"sine",.09);
    }
    return;
  }
  if(race.phase==="countdown"){
    var before=Math.ceil(race.count);
    race.count-=dt;ship.speed*=.92;
    var after=Math.ceil(race.count);
    if(after<before&&after>0){toast("Regatta — "+after+"…");tone(587,.3,"sine",.09)}
    if(race.count<=0){
      race.phase="racing";race.t=0;
      toast("REGATTA — GO!","Buoys in order, then the finish off "+to.label.replace(/^(Land|Dock) (on|at) /,"")+".",4200);
      tone(1174,.6,"sine",.12);SFX.level();
    }
    return;
  }
  /* racing */
  race.t+=dt;
  var rv=race.rival;
  if(!rv.done&&rv.wp<race.path.length){
    var wp=race.path[rv.wp];
    var dx=wp[0]-rv.x,dy=wp[1]-rv.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<5){rv.wp++;if(rv.wp>=race.path.length){rv.done=true;finishRace(false);return}}
    else{
      var want=Math.atan2(dy,dx);
      rv.heading=angleLerp(rv.heading,want,1-Math.pow(.05,dt));
      /* gentle rubber-banding keeps the rival honest, not hopeless */
      var playerLeft=race.path.length-race.buoy,rivalLeft=race.path.length-rv.wp;
      var band=rivalLeft>playerLeft?1.07:rivalLeft<playerLeft?.94:1;
      rv.speed=lerp(rv.speed,r.speed*band,1-Math.pow(.2,dt));
      var nx=rv.x+Math.cos(rv.heading)*rv.speed*dt;
      var ny=rv.y+Math.sin(rv.heading)*rv.speed*dt;
      if(!sailingSolid(nx,rv.y))rv.x=nx;
      if(!sailingSolid(rv.x,ny))rv.y=ny;
      rv.x=clamp(rv.x,3.5,218.5);rv.y=clamp(rv.y,(rv.x>106.5||rv.y<55.5)?14.5:55.5,120.5);
    }
  }
  if(race.buoy<r.buoys.length){
    var b=r.buoys[race.buoy];
    if(dist(ship.x,ship.y,b[0],b[1])<6){
      race.buoy++;
      tone(880,.4,"sine",.1,1174);
      spawnBurst(ship.x,ship.y-1,"#2a9d8f",30,2.6,.9,.1,-1.2);
      toast("Buoy "+race.buoy+" / "+r.buoys.length+" rounded",
        race.buoy<r.buoys.length?"Next buoy marked in teal — "+fmtTime(race.t)+" gone.":
        "Now the finish — "+fmtTime(race.t)+" gone, par "+fmtTime(r.par)+".",4200);
      updateObjective();
    }
  }else if(dist(ship.x,ship.y,to.shipX,to.shipY)<7.5){
    finishRace(true);
  }
}

/* ---------- the Still Water: Leviathan, true-form ---------- */
var STILL={x:50,y:110};
var leviathan=null,leviathanCooldown=0;
function chordWhole(){return flag("aboveBoss")&&flag("unheardBoss")}
function leviathanDoneThisCycle(){return num("#leviathanCycle")===ngCycle()+1}
function leviathanReady(){return chordWhole()&&!leviathanDoneThisCycle()}
var NOTE_ANSWER=[
  {id:"tide",label:"Answer with the tide note — G, warm as a held hand.",color:"#3aa8d8",freq:392},
  {id:"gale",label:"Answer with the bell note — the gale, rung under water.",color:"#7ad8a8",freq:587},
  {id:"umbral",label:"Answer with the note below G — the one G is only the edge of.",color:"#9a7ae8",freq:98},
  {id:"prism",label:"Answer with the prism note — light, folded true.",color:"#b8e8e2",freq:784},
  {id:"above",label:"Answer with the above note — first light, announced properly.",color:"#ffd98a",freq:1046}];
function leviathanNoteStep(step){
  var want=NOTE_ANSWER[step];
  var options=NOTE_ANSWER.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  /* deterministic shuffle so the answer is never simply first */
  options.sort(function(a,b){return ((a.freq*(step+3))%7)-((b.freq*(step+3))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in five notes. Answer them in the order the voyage taught you — tide first, captain. The crew holds its breath in harmony.":
    "Note "+(step+1)+" of five. The stillness leans closer, the way a harbor leans toward a bell.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=4){setTimeout(function(){leviathanFinale()},60);return null}
          setTimeout(function(){scene([leviathanNoteStep(step+1)])},60);
          return["True. The ring under the Gullwing brightens, note by note, like a chart learning light."];
        }
        setTimeout(function(){scene([leviathanNoteStep(0)])},60);
        return["The note lands wrong — not unkindly, just untrue, like a bell rung in the wrong order. Maren, quietly: “Tide, gale, below G, prism, above, captain. Begin again. It is patient. So are we.”"];
      }};
    })};
}
function startLeviathan(){
  if(leviathan||!leviathanReady())return false;
  leviathan={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  setNum("#leviathanVisits",num("#leviathanVisits")+1);
  [98,196,392].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  scene([
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still — not calm, still, the way a room goes still when someone in it starts listening. The Gullwing's wake stops braiding. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in the space between."},
    {who:"Maren Quill",text:"Captain. I have charted dark water, cold water, storm water and dawn water. This is none of those. This is the water the name was invented for. Leviathan — the name sailors give the deep, rumored to be a creature. I no longer know which half of that sentence is the rumor."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain. Whatever it is, it has been listening to us for nine shores. I think it would like to hear the whole chord, from us, on purpose."},
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in five notes. Some audiences are not announced to. Some audiences are answered."},
    leviathanNoteStep(0)]);
  return true;
}
function leviathanFinale(){
  scene([
    {who:"The Still Water",text:"Tide. Gale. Below G. Prism. Above. The five rings under the Gullwing close into one, and the vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord."},
    {who:"The Listener",text:"...You hear it too, then. Not waking. Not sleeping. Listening back — and now, answering. Little sword-bearer. Little crew. The name was never only a creature, and never only the deep. It was the listening itself, and you have been sailing in it all along."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing do, captain, in the presence of the thing the whole voyage was named for?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){leviathanWithdraw()},50);return null}},
      {label:"Raise every lantern. Let it see the crew entire.",
       effect:function(){setTimeout(function(){leviathanComplete("lantern")},50);return null}},
      {label:"Sing the whole chord, all six berths, out loud.",
       effect:function(){setTimeout(function(){leviathanComplete("sing")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){leviathanComplete("silence")},50);return null}}]}]);
}
function leviathanWithdraw(){
  leviathan=null;leviathanCooldown=45;
  gainXp(24,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse."},
    {who:"Wren Halloway",text:"Captain. It wasn't a monster, and it wasn't a fight, and I think we just failed a test nobody set. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function leviathanComplete(how){
  var first=!flag("leviathanMet");
  setFlag("leviathanMet");
  setNum("#leviathanCycle",ngCycle()+1);
  leviathan={t:0,phase:"afterglow"};
  var gold=first?800:400;
  gainGold(gold,ship.x,ship.y);gainXp(first?140:70,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff9(n,2)});
  if(odessaBerth())aff9("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.orbsOwned.chord=(P.orbsOwned.chord||0)+1;
    P.ownedGear.leviathanRegard=true;
    rewardLine=" The Chord Orb and Leviathan's Regard are yours — MENU → ORBS and GEAR.";
  }
  if(how==="sing"&&window.LEVIATHAN.addCharge)window.LEVIATHAN.addCharge(100);
  if(how==="lantern")gainXp(40,ship.x,ship.y);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [98,196,392,587,784,1046].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#ffe08a",90,4.2,1.4,.12,-1.6);
  var howLines={
    lantern:[{who:"The Still Water",text:"Every lantern on the Gullwing rises at once — storm glass, aurora glass, ember glass, a keeper's spare light at the bow. Six berths of crew, lit entire, regard the deep; and the deep, or something in it, regards them back. It is not a creature's gaze. It is not not a creature's gaze. The mystery holds, and holds you kindly."}],
    sing:[{who:"The Still Water",text:"Six berths sing the whole chord out loud over still water — tide, gale, below G, prism, above — and under the hull, vast and unhurried, something harmonizes. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, three shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, and the stillness deepens into something almost like approval. Sister Lowtide, two shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn. When you begin again — and you will — I will be listening for the second verse."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan, and it answered back, and nobody can prove a word of it. Maud's kettle. Odile's sunset. Iona's sunrise. We eat after the mystery, too. Especially after."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}

/* ---------- boards, shrine & still-water interacts ---------- */
clearPoint9(68.5,57.5);clearPoint9(113.5,68.5);clearPoint9(116.5,113.5);
clearPoint9(54.5,109.5);clearPoint9(37.5,109.5);clearPoint9(87.5,111.5);
clearPoint9(11.5,24.5);clearPoint9(92.5,110.5);
function clearPoint9(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  for(var yy=ty-1;yy<=ty+1;yy++)for(var xx=tx-1;xx<=tx+1;xx++)
    if(worldTiles[yy]&&worldTiles[yy][xx]===T.GRASS)worldSolid[yy][xx]=false;
}
staticInteract.push(
  {map:"world",x:68.5,y:57.5,r:2.6,label:"The Shore-to-Shore Regatta board — Gulvane pier",verb:"RACE",
   fn:function(){openRegatta()}},
  {map:"world",x:113.5,y:68.5,r:2.6,label:"The Shore-to-Shore Regatta board — Kilnwatch",verb:"RACE",
   fn:function(){openRegatta()}},
  {map:"world",x:116.5,y:113.5,r:2.6,label:"The Shore-to-Shore Regatta board — Galehaven",verb:"RACE",
   fn:function(){openRegatta()}},
  {map:"world",x:54.5,y:109.5,r:2.6,label:"The Shore-to-Shore Regatta board — Port Serein",verb:"RACE",
   fn:function(){openRegatta()}},
  {map:"world",x:37.5,y:109.5,r:2.6,label:"The Shore-to-Shore Regatta board — Vaelmere",verb:"RACE",
   fn:function(){openRegatta()}},
  {map:"world",x:87.5,y:111.5,r:2.6,label:"The Shore-to-Shore Regatta board — Aurelith",verb:"RACE",
   fn:function(){openRegatta()}},
  {map:"world",x:11.5,y:24.5,r:2.5,label:"The Second Listening — shrine stones",verb:"LISTEN",
   fn:function(){startSecondListening()}},
  {map:"world",x:92.5,y:110.5,r:2.5,label:"The Second Listening — chime green",verb:"LISTEN",
   fn:function(){startSecondListening()}});

var _st9=document.createElement("style");
_st9.textContent="#choicePanel{max-height:calc(100dvh - 84px);overflow-y:auto}"+
  "#choicePanel .choiceBtn{margin-top:6px}";
document.head.appendChild(_st9);
/* ---------- the tick: scaling, nova, race, still water, announcements ---------- */
var tickAcc9=0;
var _updatePlayer9=updatePlayer;
updatePlayer=function(dt){
  _updatePlayer9(dt);
  if(!P.started)return;
  if(nova9){
    nova9.t-=dt;
    if(nova9.t<=0){
      spawnBurst(nova9.x,nova9.y-.6,nova9.color,56,4,1,.12,-1.2);
      tone(98,.9,"sine",.16,65);SFX.clamp(1);
      if(P.mode==="foot"&&dist(P.x,P.y,nova9.x,nova9.y)<2.3)
        hurtPlayer(16+ngCycle()*3,nova9.x,nova9.y);
      else dmgNumber(P.x,P.y-2,"dodged","xp");
      nova9=null;
    }
  }
  tickRace(dt);
  if(leviathanCooldown>0)leviathanCooldown-=dt;
  if(leviathan&&leviathan.phase==="afterglow"){
    leviathan.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#ffe08a",3,1.2,1.1,.1,-.6);
    if(leviathan.t>26)leviathan=null;
  }
  tickAcc9+=dt;
  if(tickAcc9>=.5){
    tickAcc9=0;
    applyNgScaling(false);
    if(leviathanReady()&&leviathanCooldown<=0&&!leviathan&&!race&&
       P.map==="world"&&P.mode==="sail"&&!uiOpen&&
       dist(ship.x,ship.y,STILL.x,STILL.y)<5.5){
      startLeviathan();
    }
    if(!uiOpen&&P.map==="world"){
      if(ngUnlocked()&&num("#ngAnnouncedCycle")!==ngCycle()+1&&
         (flag("epilogueDone")||flag("aboveBoss"))){
        setNum("#ngAnnouncedCycle",ngCycle()+1);
        scene([
          {who:"Wren Halloway",text:"Captain. The shrine stones at Gulvane — and the chime green at Aurelith — have started humming in five notes at once. The Second Listening, Maren calls it. Begin the voyage again, crew and ship and all, with the Wardens remixed and the road re-set."},
          {who:"Maren Quill",text:"Only when you're ready, captain. This voyage still has weather in it. But when the chart feels finished — the stones will be listening. So will everything else."}],
          function(){updateObjective()});
      }else if(leviathanReady()&&num("#leviathanAnnouncedCycle")!==ngCycle()+1&&
               P.mode==="sail"){
        setNum("#leviathanAnnouncedCycle",ngCycle()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still — not calm, still. My charts decline to name the depth there, and for once I agree with them. The whole chord is whole, and something under that stillness is listening for it."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed. Together, as always. Quietly."}],
          function(){updateObjective()});
      }else if(odessaQuestReady()&&odessaStage()===0&&!flag("odessaQuestAnnounced")&&
               P.mode==="sail"){
        setFlag("odessaQuestAnnounced");
        scene([
          {who:"Wren Halloway",text:"A note came over the rail at the last landing, captain, in a careful hand: “Gullwing. A personal matter, which I do not have, officially. Kilnwatch dock, when the weather suits. — O.R.” Odessa Rusk, asking for help. The sea is full of firsts."}],
          function(){updateObjective()});
      }
    }
  }
};

window.LEVIATHAN.ngCycle=ngCycle;
window.LEVIATHAN.ngUnlocked=ngUnlocked;
window.LEVIATHAN.startSecondListening=startSecondListening;
window.LEVIATHAN.beginSecondListening=beginSecondListening;
window.LEVIATHAN.remixBosses=BOSS9;
window.LEVIATHAN.odessaStage=odessaStage;
window.LEVIATHAN.odessaBerth=odessaBerth;
window.LEVIATHAN.odessaCaptain=odessaCaptain;
window.LEVIATHAN.odessaQuestReady=odessaQuestReady;
window.LEVIATHAN.odessaQuestOffer=odessaQuestOffer;
window.LEVIATHAN.odessaNameplate=odessaNameplate;
window.LEVIATHAN.odessaDecision=odessaDecision;
window.LEVIATHAN.races=RACES;
window.LEVIATHAN.openRegatta=openRegatta;
window.LEVIATHAN.startRace=startRace;
window.LEVIATHAN.raceState=function(){return race};
window.LEVIATHAN.raceBest=raceBest;
window.LEVIATHAN.raceWinsCount=raceWinsCount;
window.LEVIATHAN.fmtTime=fmtTime;
window.LEVIATHAN.stillWater=STILL;
window.LEVIATHAN.chordWhole=chordWhole;
window.LEVIATHAN.leviathanReady=leviathanReady;
window.LEVIATHAN.startLeviathan=startLeviathan;
window.LEVIATHAN.leviathanState=function(){return leviathan};
window.LEVIATHAN.nova9State=function(){return nova9};
})();
