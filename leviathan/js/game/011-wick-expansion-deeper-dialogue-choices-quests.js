/* Leviathan game script 011 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* ================= WICK EXPANSION — deeper dialogue, choices, quests,
   Whisperwood & Root Hollow, Gull's Rest, the Three Bells, the Three
   Notes, the Listening Heart, journal & save codes =================
   Built as a layer over the proven core: every original system keeps
   working exactly as playtested; this script extends data and wraps
   behaviour where the story needs more room. — W. */
(function(){
"use strict";
/* ---------- quest / relationship state (lives on P so save codes carry it) ---------- */
function defaultQ(){return{
  aff:{},talk:{},scenes:{},msg:0,herbs:0,bounty:0,bountyKills:0,bountyDone:0,
  bram:0,bramKills:0,bells:[],bellsDone:false,notes:[],notesDone:false,
  bossAwake:false,bossDefeated:false,finale:false,visitedGull:false,
  enteredRoot:false,enteredHeart:false,wishes:0,fish:0,fenna:0,joss:0,sef:0,
  dream:0,corvathBell:false,ysoltStorm:false,ysoltVerdant:false,
  frost:0,braziers:[],vault:[],vaultDone:false,visitedFrost:false,tovaJoined:false,
  encounters:0,banter:0,dayT:.32};}
P.q=defaultQ();
function aff(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function hasOrb(id){
  return (P.orbsOwned[id]||0)+slottedOrbs().filter(function(s){return s.orb===id}).length>0;
}
function npcByName(name){return npcs.filter(function(n){return n.name===name})[0]}

/* ---------- injected UI: choices, letterbox, journal tab, save panel ---------- */
var style=document.createElement("style");
style.textContent=
"#choicePanel{position:fixed;left:50%;bottom:calc(18px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));transform:translateX(-50%);width:min(640px,94vw);padding:16px 20px 14px;z-index:17;display:none}"+
"#choicePanel.show{display:block}"+
"#choicePrompt{font-family:Alegreya,serif;font-style:italic;font-size:16.5px;line-height:1.45;color:#eaf7ff;margin:0 0 10px}"+
".choiceBtn{display:block;width:100%;text-align:left;margin:7px 0;min-height:48px;padding:10px 16px;border-radius:8px;border:2px solid rgba(242,205,114,.75);background:rgba(255,255,255,.07);color:#fff3d0;font-family:Alegreya,serif;font-size:16.5px;font-weight:700}"+
".choiceBtn:active{background:rgba(242,205,114,.35)}"+
".barTop,.barBot{position:fixed;left:0;right:0;height:0;background:#0a1c30;z-index:14;transition:height .6s ease;pointer-events:none}"+
".barTop{top:0}.barBot{bottom:0}"+
"body.scene .barTop,body.scene .barBot{height:7vh}"+
".saveBoxCls{width:100%;min-height:74px;border-radius:8px;border:2px solid rgba(242,205,114,.7);background:rgba(8,28,52,.85);color:#eaf7ff;font-family:ui-monospace,Menlo,monospace;font-size:11.5px;padding:9px;resize:vertical;user-select:text;-webkit-user-select:text}"+
".saveRow{display:flex;gap:9px;flex-wrap:wrap;margin-top:9px}"+
"#continueWrap{margin-top:10px;display:none;text-align:left}"+
"#continueWrap.show{display:block}"+
"#continueBtn{margin-top:10px;min-height:44px;padding:9px 22px;border-radius:8px;border:2px solid #f2cd72;background:transparent;color:#fff3d0;font-weight:800;letter-spacing:.08em}"+
".heartRow{display:flex;justify-content:space-between;padding:5px 2px;border-bottom:1px dotted rgba(242,205,114,.4);font-size:15px}"+
".heartRow b{color:#ffb8c8;letter-spacing:2px}"+
".heartRow span b{color:#ffe08a;letter-spacing:0}";
document.head.appendChild(style);
var barTop=document.createElement("div");barTop.className="barTop";document.body.appendChild(barTop);
var barBot=document.createElement("div");barBot.className="barBot";document.body.appendChild(barBot);
var choicePanel=document.createElement("div");
choicePanel.id="choicePanel";choicePanel.className="panel";
choicePanel.innerHTML='<div id="dlgName2" style="font-family:Cinzel,serif;font-weight:800;letter-spacing:.1em;color:#ffe08a;font-size:15px;margin-bottom:5px"></div><p id="choicePrompt"></p><div id="choiceBtns"></div>';
document.body.appendChild(choicePanel);
/* typing in a save box must not drive the game */
document.addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))e.stopPropagation();
});
function showChoices(name,prompt,choices,onDone){
  uiOpen=true;
  document.getElementById("dlgName2").textContent=name;
  document.getElementById("choicePrompt").textContent=prompt||"";
  var box=document.getElementById("choiceBtns");box.innerHTML="";
  /* the tap that opened this panel must not fall through onto a choice:
     ignore clicks until some frames have passed (frame count, not clock,
     so a frozen or skewed clock can never lock the panel) */
  var shownFrames=0;
  (function countFrames(){shownFrames++;if(shownFrames<25)requestAnimationFrame(countFrames)})();
  choices.forEach(function(c){
    var b=document.createElement("button");b.className="choiceBtn";b.textContent=c.label;
    b.addEventListener("click",function(){
      if(shownFrames<25)return;
      audio();SFX.blip();choicePanel.classList.remove("show");
      var reply=c.reply;
      if(c.effect){var r=c.effect();if(r&&r.length)reply=r;}
      if(reply&&reply.length)showDialogue(name,reply,onDone);
      else{uiOpen=false;if(onDone)onDone();}
    });
    box.appendChild(b);
  });
  choicePanel.classList.add("show");SFX.blip();
}
/* cutscene-style scene player: letterbox + multi-speaker dialogue + choices */
var scenePlaying=false,sceneQueue=[];
function playScene(lines,onDone){
  if(scenePlaying){sceneQueue.push([lines,onDone]);return}
  scenePlaying=true;document.body.classList.add("scene");
  var prevLevel=musicSceneLevel;setMusicLevel(Math.min(prevLevel,.45));
  var i=0;
  function step(){
    if(i>=lines.length){
      scenePlaying=false;document.body.classList.remove("scene");setMusicLevel(prevLevel);
      if(onDone)onDone();
      if(sceneQueue.length){var n=sceneQueue.shift();playScene(n[0],n[1])}
      return;
    }
    var L=lines[i++];
    if(L.choice)showChoices(L.who,L.text,L.choice,step);
    else showDialogue(L.who,[L.text],step);
  }
  step();
}
function sceneOnce(key,lines,onDone){
  if(P.q.scenes[key]){if(onDone)onDone();return}
  P.q.scenes[key]=true;playScene(lines,onDone);
}
function whenDialogueFree(fn){
  var iv=setInterval(function(){
    if(!$("dialogue").classList.contains("show")&&!choicePanel.classList.contains("show")){
      clearInterval(iv);fn();
    }
  },350);
}

/* ---------- save codes: the whole voyage in one paste-able string ---------- */
function checksum(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h.toString(36)}
function makeSaveCode(){
  var data={v:2,P:JSON.parse(JSON.stringify(P)),
    chests:chests.map(function(c){return c.opened?1:0}),
    pickups:pickups.map(function(p){return p.taken?1:0}),
    ship:{x:ship.x,y:ship.y,heading:ship.heading}};
  delete data.P.started;
  var body=btoa(unescape(encodeURIComponent(JSON.stringify(data))));
  return "LEV2."+body+"."+checksum(body);
}
function parseSaveCode(code){
  code=(code||"").trim();
  var parts=code.split(".");
  if(parts.length!==3||parts[0]!=="LEV2")throw new Error("That doesn't look like a Leviathan save code (it should start with LEV2.).");
  if(checksum(parts[1])!==parts[2])throw new Error("The code is damaged — a character is missing or changed. Paste the whole thing.");
  var data=JSON.parse(decodeURIComponent(escape(atob(parts[1]))));
  if(!data||!data.P||!MAPS[data.P.map])throw new Error("The code decoded, but the voyage inside it doesn't make sense.");
  return data;
}
function sanitizeSave(saved){
  /* a pasted code is untrusted input: whitelist every field to its type */
  function num(v,def,min,max){v=Number(v);if(!isFinite(v))return def;return clamp(v,min,max)}
  function bool(v){return v===true}
  function numMap(o){var out={};if(o&&typeof o==="object")Object.keys(o).forEach(function(k){
    if(k.length<40&&isFinite(Number(o[k])))out[k]=clamp(Number(o[k]),0,999)});return out}
  function boolMap(o){var out={};if(o&&typeof o==="object")Object.keys(o).forEach(function(k){
    if(k.length<40)out[k]=o[k]===true});return out}
  var clean={};
  clean.x=num(saved.x,45.5,0,220);clean.y=num(saved.y,33.5,0,124);
  clean.dir=["up","down","left","right"].indexOf(saved.dir)>=0?saved.dir:"down";
  clean.mode=saved.mode==="sail"?"sail":"foot";
  clean.map=MAPS[saved.map]?saved.map:"world";
  clean.lv=Math.round(num(saved.lv,1,1,99));clean.xp=num(saved.xp,0,0,1e6);
  clean.xpNext=Math.max(1,num(saved.xpNext,30,1,1e6));clean.gold=Math.round(num(saved.gold,0,0,1e7));
  clean.hp=num(saved.hp,42,1,9999);clean.mp=num(saved.mp,14,0,9999);
  clean.shipFund=num(saved.shipFund,0,0,150);clean.shipGoal=150;
  clean.shipTier=Math.round(num(saved.shipTier,0,0,3));
  clean.faints=Math.round(num(saved.faints,0,0,9999));
  clean.tomasTierSeen=Math.round(num(saved.tomasTierSeen,0,0,3));
  ["wrenJoined","visitedIsland","enteredDungeon","hasHeart","heartDelivered","gotTideOrb",
   "returnedHome","farSeaWarned","tomasOrbSeen","ysoltOrbSeen","pellOrbSeen","marenJoined",
   "visitedLantern","visitedVharune","visitedHollow","enteredGrotto","enteredDeep"]
   .forEach(function(k){clean[k]=bool(saved[k])});
  clean.inv={};Object.keys(ITEMS).forEach(function(k){
    clean.inv[k]=Math.round(num(saved.inv&&saved.inv[k],0,0,999))});
  clean.orbsOwned={};Object.keys(ORBS).forEach(function(k){
    clean.orbsOwned[k]=Math.round(num(saved.orbsOwned&&saved.orbsOwned[k],0,0,99))});
  clean.ownedGear={traveler:true,sailcloth:true};
  Object.keys(GEAR).forEach(function(k){
    if(saved.ownedGear&&saved.ownedGear[k]===true)clean.ownedGear[k]=true});
  clean.equipped={weapon:"traveler",armor:"sailcloth",charm:null};
  if(saved.equipped){
    if(GEAR[saved.equipped.weapon]&&GEAR[saved.equipped.weapon].slot==="weapon")
      clean.equipped.weapon=saved.equipped.weapon;
    if(GEAR[saved.equipped.armor]&&GEAR[saved.equipped.armor].slot==="armor")
      clean.equipped.armor=saved.equipped.armor;
    if(GEAR[saved.equipped.charm]&&GEAR[saved.equipped.charm].slot==="charm")
      clean.equipped.charm=saved.equipped.charm;
  }
  clean.sockets={weapon:[null,null],armor:[null]};
  ["weapon","armor"].forEach(function(slot){
    var arr=saved.sockets&&saved.sockets[slot];
    if(Array.isArray(arr))clean.sockets[slot]=arr.slice(0,3).map(function(o){
      return ORBS[o]?o:null});
  });
  clean.activeOrb=ORBS[saved.activeOrb]?saved.activeOrb:null;
  var q=saved.q||{},cq=defaultQ();
  ["msg","herbs","bounty","bountyKills","bountyDone","bram","bramKills","wishes",
   "fish","fenna","joss","sef","dream","frost","encounters","banter"].forEach(function(k){
    cq[k]=Math.round(num(q[k],0,0,999))});
  ["bellsDone","notesDone","bossAwake","bossDefeated","finale","visitedGull",
   "enteredRoot","enteredHeart","corvathBell","ysoltStorm","ysoltVerdant",
   "vaultDone","visitedFrost","tovaJoined"]
   .forEach(function(k){cq[k]=bool(q[k])});
  cq.bells=Array.isArray(q.bells)?q.bells.filter(function(b){
    return["low","high","middle"].indexOf(b)>=0}).slice(0,3):[];
  cq.notes=Array.isArray(q.notes)?q.notes.filter(function(n){
    return["tide","gale","umbral"].indexOf(n)>=0}).slice(0,3):[];
  cq.braziers=Array.isArray(q.braziers)?q.braziers.filter(function(b){
    return["dock","north","south"].indexOf(b)>=0}).slice(0,3):[];
  cq.vault=Array.isArray(q.vault)?q.vault.filter(function(v){
    return["ice","tide","bell","aurora"].indexOf(v)>=0}).slice(0,4):[];
  cq.dayT=num(q.dayT,.32,0,.999);
  cq.aff=numMap(q.aff);cq.talk=numMap(q.talk);cq.scenes=boolMap(q.scenes);
  clean.q=cq;
  return clean;
}
function applySave(data){
  var saved=sanitizeSave(data.P);
  var q=Object.assign(defaultQ(),saved.q||{});
  Object.assign(P,saved);
  P.q=q;
  P.inv=Object.assign({potion:0,tonic:0,herb:0,bread:0,shell:0,gear:0,elixir:0,starfruit:0,letter:0},saved.inv||{});
  P.orbsOwned=Object.assign({ember:0,tide:0,mend:0,gale:0,frost:0,umbral:0,verdant:0,storm:0},saved.orbsOwned||{});
  P.ownedGear=Object.assign({traveler:true,sailcloth:true},saved.ownedGear||{});
  if(!GEAR[P.equipped.weapon])P.equipped.weapon="traveler";
  if(!GEAR[P.equipped.armor])P.equipped.armor="sailcloth";
  if(P.equipped.charm&&!GEAR[P.equipped.charm])P.equipped.charm=null;
  P.atkCd=P.castCd=P.hurtCd=P.swingT=P.castAnimT=0;P.slowT=0;P.moving=false;P.speed=0;
  (data.chests||[]).forEach(function(v,i){if(chests[i]){chests[i].opened=!!v;chests[i].lidT=v?1:0}});
  (data.pickups||[]).forEach(function(v,i){if(pickups[i])pickups[i].taken=!!v});
  if(data.ship){ship.x=clamp(Number(data.ship.x)||SHIP_HOME.x,3.5,218.5);ship.y=clamp(Number(data.ship.y)||SHIP_HOME.y,(Number(data.ship.y)<55.5)?14.5:55.5,120.5) /* same northern-water test as sailing */;ship.heading=Number(data.ship.heading)||0;ship.speed=0;ship.vx=ship.vy=0}
  projectiles.length=0;clickTarget=null;
  enemies.forEach(function(e){
    e.state="idle";e.telegraph=0;e.lunge=0;
    if(e.kind==="warden"){
      if(P.q.bossDefeated){e.hp=0;e.dead=1e9}
      else{e.hp=e.maxHp;e.dead=0;e.x=e.homeX;e.y=e.homeY}
    }
  });
  ensureSockets();placeFollowers();
  cam.x=P.x*TILE;cam.y=P.y*TILE;
  updateHUD();updateObjective();
}
function loadSaveCode(code){
  try{
    var data=parseSaveCode(code);
    applySave(data);
    toast("Voyage restored","Welcome back, captain. The Gullwing remembers you.",5200);
    SFX.level();return true;
  }catch(err){
    SFX.deny();toast("Couldn't load that code",err.message,6000);return false;
  }
}

/* ---------- new items, gear, orbs ---------- */
ITEMS.elixir={name:"Tide Elixir",icon:"tonic",color:"#b8a8f2",desc:"Restores 60 HP and 20 MP. Bottled at high tide, corked with a prayer.",
  use:function(){var a=healPlayer(60),b=restoreMp(20);return a||b}};
ITEMS.starfruit={name:"Starfruit",icon:"herb",color:"#f2d98a",desc:"Restores 18 HP and 6 MP. Sweet as a harbor evening.",
  use:function(){var a=healPlayer(18),b=restoreMp(6);return a||b}};
ITEMS.letter={name:"Sefra's Letter",icon:"shell",color:"#e8d8b8",desc:"Sealed with blue wax, addressed to Ilya Marrow in a hand that brooks no argument. Deliver it in Gulvane."};
P.inv.elixir=0;P.inv.starfruit=0;P.inv.letter=0;
GEAR.bellsword={slot:"weapon",name:"Bellmetal Sword",icon:"sword",color:"#d8b878",atk:12,sockets:2,desc:"Cast in Vharune from bell-metal. It rings, very softly, when swung. ATK +12 · 2 Orb sockets."};
GEAR.bellblade={slot:"weapon",name:"Choirblade",icon:"sword",color:"#f2cd72",atk:14,sockets:3,desc:"The Sunken Choir's own blade, kept for whoever rings the bells true. ATK +14 · 3 Orb sockets."};
GEAR.galewood={slot:"weapon",name:"Galewood Staff",icon:"sword",color:"#8ad86a",atk:11,sockets:3,desc:"Whisperwood heartwood, cut by Bram Alder. The sockets grow like knots. ATK +11 · 3 Orb sockets."};
GEAR.tidecaller={slot:"weapon",name:"Tidecaller's Blade",icon:"sword",color:"#6fd3f2",atk:18,sockets:3,desc:"It hums in G, and below G, and in the space between. ATK +18 · 3 Orb sockets."};
GEAR.rootmail={slot:"armor",name:"Rootmail",icon:"armor",color:"#6a9a4a",def:7,sockets:2,desc:"Living root woven over leather; it tightens when struck. DEF +7 · 2 Orb sockets."};
GEAR.keepercoat={slot:"armor",name:"Keeper's Coat",icon:"armor",color:"#2a7a8a",def:8,sockets:2,desc:"Lantern-keeper issue, storm-proof and dark-proof. DEF +8 · 2 Orb sockets."};
GEAR.bellcharm={slot:"charm",name:"Bell Charm",icon:"charm",color:"#d8b878",maxMp:10,def:1,desc:"A thumb-sized Vharune bell. It rings under water, so you don't have to. Max MP +10, DEF +1."};
GEAR.lanterncharm={slot:"charm",name:"Lantern Charm",icon:"charm",color:"#ffe9a8",maxHp:14,maxMp:4,desc:"A keeper's spare light, worn at the throat. Max HP +14, Max MP +4."};
ORBS.verdant={name:"Verdant Orb",color:"#58c85a",spell:"Thornlash",mp:5,desc:"Slot into weapon or armor to cast Thornlash (5 MP): a lash of living thorn that roots foes in place."};
ORBS.storm={name:"Storm Orb",color:"#f2e25a",spell:"Chain Lightning",mp:7,desc:"Slot into weapon or armor to cast Chain Lightning (7 MP): the sky argues, briefly, with up to three foes at once."};
P.orbsOwned.verdant=0;P.orbsOwned.storm=0;
/* charm attack / weapon defense etc. count too */
var _stats=stats;
stats=function(){
  var s=_stats(),w=GEAR[P.equipped.weapon],a=GEAR[P.equipped.armor],
      c=P.equipped.charm?GEAR[P.equipped.charm]:null;
  s.atk+=(c&&c.atk||0)+(a.atk||0);
  s.def+=(w.def||0);
  return s;
};
/* shop stock grows with the world */
SHOPS.gear.entries.push({kind:"gear",id:"rootmail",price:190});
SHOPS.magic.entries.push({kind:"orb",id:"storm",price:240});
SHOPS.item.entries.push({kind:"item",id:"elixir",price:90},{kind:"item",id:"starfruit",price:35});
SHOPS.anselm={title:"VHARUNE BELL FOUNDRY",greet:"Anselm turns a cooling bell with one gloved hand. “Bell-metal, captain. It remembers being rung.”",
  entries:[{kind:"gear",id:"bellsword",price:240},{kind:"gear",id:"keepercoat",price:260},
           {kind:"gear",id:"bellcharm",price:180},{kind:"item",id:"gear",price:30}]};
SHOPS.sefra={title:"SEFRA'S STORES",greet:"Sefra counts your gold before you've spent it. “Rope, oil, salt pork, and gossip at no extra charge.”",
  entries:[{kind:"item",id:"potion",price:18},{kind:"item",id:"tonic",price:28},
           {kind:"item",id:"elixir",price:85},{kind:"item",id:"starfruit",price:30},
           {kind:"gear",id:"lanterncharm",price:170},{kind:"sell",id:"shell",price:28}]};

/* ---------- new geography: Whisperwood (north), Gull's Rest (west) ---------- */
(function carveWorld(){
  var x,y;
  for(y=3;y<=9;y++)for(x=8;x<=102;x++){
    if(x>=42&&x<=47)continue;                       /* the north road stays clear */
    if(worldTiles[y][x]===T.HILL||worldTiles[y][x]===T.GRASS)worldTiles[y][x]=T.GRASS;
  }
  stamp(worldTiles,13,4,10,6,T.GRASS);              /* Pinewatch camp clearing */
  stamp(worldTiles,9,2,8,5,T.GRASS);                /* Root Hollow door clearing */
  stampPath(worldTiles,45,8,30,8,1.1,T.PATH);
  stampPath(worldTiles,30,8,19,7,1.1,T.PATH);
  stampPath(worldTiles,19,7,13,5,1,T.DIRT);
  stampPath(worldTiles,46,8,70,7,1.1,T.PATH);
  stampPath(worldTiles,70,7,93,7,1,T.DIRT);
  for(y=3;y<=9;y++)for(x=8;x<=102;x++){
    if(x>=42&&x<=47)continue;
    if(worldTiles[y][x]!==T.GRASS)continue;
    if(x>=12&&x<=23&&y>=3&&y<=9)continue;           /* camp + door clearings */
    if(hash2(x*3.1,y*7.7)>.60){
      TREES.push({x:x,y:y,pine:hash2(x,y)>.35,s:.95+hash2(y,x)*.4});
      worldSolid[y][x]=true;
    }
  }
  for(y=2;y<=9;y++)for(x=8;x<=102;x++)              /* paths are always walkable */
    if(worldTiles[y][x]===T.PATH||worldTiles[y][x]===T.DIRT)worldSolid[y][x]=false;
  /* Pinewatch camp */
  BUILDINGS.push({x:16,y:4,w:5,h:3,wall:"#f2e4c8",roof:"#3e7a3a",roofD:"#2e5e2c",
    sign:"PINEWATCH CAMP",signBg:"#2e4a2c",door:"#5e4630",chimney:true});
  for(y=4;y<7;y++)for(x=16;x<21;x++)worldSolid[y][x]=true;
  worldSolid[3][12]=true;                           /* Root Hollow door (interact) */
  SIGNS.push({x:29,y:9,name:"Pinewatch Trail",lines:["WHISPERWOOD","Pinewatch camp west, the Root Hollow below the old stones, and mossbacks in between. They charge first and think later, if at all.",
    "— B. Alder, ranger. If the trees go quiet, so should you."]});
  worldSolid[9][29]=true;
  SIGNS.push({x:68,y:8,name:"Eastwood Marker",lines:["EASTWOOD","Gloomwings nest in the high pines. Walk soft, carry a light, and don't answer anything that whistles your name."]});
  worldSolid[8][68]=true;
  /* Gull's Rest, west islet grown into a real landing */
  for(y=0;y<MH;y++)for(x=0;x<MW;x++){
    var ex=(x+.5-14)/5.6,ey=(y+.5-64)/4.3,ed=ex*ex+ey*ey;
    if(ed<1)worldTiles[y][x]=T.ISAND;
    if(ed<.5)worldTiles[y][x]=T.IGRASS;
    if(ed>=1&&ed<1.3&&worldTiles[y][x]===T.SEA)worldTiles[y][x]=T.SHALLOW;
  }
  stamp(worldTiles,18,62,4,4,T.DOCK);
  for(y=58;y<71;y++)for(x=7;x<23;x++){
    var t=worldTiles[y][x];
    worldSolid[y][x]=(t===T.SEA||t===T.SHALLOW);
  }
  PALMS.push({x:11,y:61,lean:.16},{x:16,y:67,lean:-.14});
  worldSolid[61][11]=true;worldSolid[67][16]=true;
  SIGNS.push({x:17,y:61,name:"Gull's Rest Board",lines:["GULL'S REST","One hermit, forty gulls, no bell. Sister Lowtide trades in shells and silence, in that order."]});
  worldSolid[61][17]=true;

  function clearAround(cx,cy){
    for(var yy=cy-1;yy<=cy+1;yy++)for(var xx=cx-1;xx<=cx+1;xx++){
      if(worldTiles[yy]&&worldTiles[yy][xx]===T.GRASS)worldSolid[yy][xx]=false;
    }
    for(var ti=TREES.length-1;ti>=0;ti--)
      if(Math.abs(TREES[ti].x-cx)<=1&&Math.abs(TREES[ti].y-cy)<=1)TREES.splice(ti,1);
  }
  [[14,8],[94,5],[21,7],[12,5],[26,6],[34,8],[58,6],[76,8],[84,5],[96,8],[64,5],[19,8]].forEach(function(p){clearAround(p[0],p[1])});
  worldSolid[3][12]=true;                           /* door stays solid after clearing */
  /* self-healing reachability: if a forest target is somehow cut off,
     clear the trail line rather than ship a softlock */
  function reachable(sx,sy,tx,ty){
    var seen={},q=[[Math.floor(sx),Math.floor(sy)]];
    seen[q[0][0]+","+q[0][1]]=1;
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
  [[21,8],[12,5],[93,7],[45,10]].forEach(function(tg){
    if(!reachable(45.5,33.5,tg[0],tg[1])){
      for(var cx=Math.min(45,tg[0]);cx<=Math.max(45,tg[0]);cx++)
        if(worldTiles[8][cx]!==T.SEA)worldSolid[8][cx]=false;
      for(var cy=Math.min(8,tg[1]);cy<=Math.max(8,tg[1]);cy++)
        if(worldTiles[cy][tg[0]]!==T.SEA)worldSolid[cy][tg[0]]=false;
    }
  });
})();

/* ---------- new dungeon maps ---------- */
MAPS.root=makeCavern(44,32,
  [[18,25,8,6],[12,14,20,9],[3,6,11,8],[30,6,11,8],[17,2,10,8],
   [21,22,2,4],[7,12,2,5],[7,16,6,2],[34,12,2,5],[31,16,6,2],[21,8,2,7]],
  [[12,18,20,1,T.DWATER],[21,18,2,1,T.BRIDGE],[18,3,8,2,T.DWATER],[21,3,2,2,T.BRIDGE]],
  [[15,15],[28,15],[15,21],[28,21],[5,8],[11,8],[32,8],[38,8],[19,7],[24,7]]);
MAPS.heart=makeCavern(36,26,
  [[14,19,8,6],[8,8,20,10],[13,2,10,7],[17,16,2,4],[17,7,2,3],[4,10,6,5],[26,10,6,5]],
  [[9,13,18,1,T.DWATER],[17,13,2,1,T.BRIDGE],[14,3,8,2,T.DWATER],[17,3,2,2,T.BRIDGE]],
  [[11,10],[24,10],[11,16],[24,16],[15,6],[20,6]]);
MAP_TORCHES.root=MAP_TORCHES.grotto;
MAP_TORCHES.heart=MAP_TORCHES.deep;

/* ---------- new folk ---------- */
addNPC({name:"Bram Alder",role:"Ranger · Pinewatch Camp",x:21,y:7,
  look:{skin:"#c98f66",hair:"#3a2c20",hat:"#2e4a2c",tunic:"#3e7a3a",pants:"#4a4238",cloak:"#2e5e2c",satchel:true},
  lines:["Bram Alder. I keep the Whisperwood trail, such as it is. You're the Gullwing's captain — word travels faster than gulls up here.",
    "Mossbacks have the run of the trees this season, and gloomwings in the high pines east. The Root Hollow below the old stones hums in a key I don't have a name for. Green, if keys can be green."]});
addNPC({name:"Sister Lowtide",role:"Hermit · Gull's Rest",x:13,y:63,lantern:true,
  look:{skin:"#e2d8c2",hair:"#c8c0b2",bun:true,tunic:"#7a8a9a",skirt:"#5e6e7e",cloak:"#46545e"},
  lines:["A visitor. The gulls said so an hour ago; they exaggerate everything else, but visitors they get right.",
    "I keep the quiet here. Ships pass, the deep hums its G, and I mend nets for nobody. It suits me. Sit, if the quiet suits you."]});
addNPC({name:"Pip Rye",role:"Bell apprentice · Vharune",x:89,y:86,
  look:{skin:"#e8b88a",hair:"#8a4a2e",headband:"#b85a3a",tunic:"#e8a13a",pants:"#5e4a34"},
  lines:["I'm Pip. I polish the bells and I'm NOT allowed in the Sunken Choir. Anselm says the bells down there ring in an order — low, high, middle — like the tide coming in.",
    "When I'm grown I'm going to ring all three and see what answers. Don't tell Anselm I said that."]});
var anselm=npcByName("Anselm Rye");if(anselm)anselm.action="shop:anselm";
var sefra=npcByName("Sefra Marrow");if(sefra)sefra.action="shop:sefra";

/* ---------- new foes ---------- */
var KIND={
  mossback:{base:"tideclamp",hp:48,xp:22,gold:[13,26],name:"Mossback"},
  gloomwing:{base:"wraith",hp:24,xp:20,gold:[11,22],name:"Gloomwing"},
  bellwraith:{base:"wraith",hp:60,xp:34,gold:[20,36],name:"Bell Wraith"},
  shellbrute:{base:"tideclamp",hp:95,xp:38,gold:[26,44],name:"Shellback Brute"},
  warden:{base:"wraith",hp:340,xp:160,gold:[180,220],name:"The Drowned Bell Warden"}
};
function addKind(kind,map,x,y,scale){
  var k=KIND[kind],e=addEnemy(k.base,map,x,y,scale||1);
  e.kind=kind;e.hp=e.maxHp=Math.round(k.hp*(scale||1));
  return e;
}
addKind("mossback","world",26,6,1);addKind("mossback","world",34,8,1.1);
addKind("mossback","world",58,6,1.05);addKind("mossback","world",76,8,1.15);
addKind("gloomwing","world",84,5,1);addKind("gloomwing","world",96,8,1.05);
addKind("gloomwing","world",64,5,.95);
addEnemy("tideclamp","world",12,66,1.05);
addKind("shellbrute","world",57,102,1.35);
addKind("bellwraith","grotto",24,16,1.2);
addKind("mossback","root",26,16,1.15);addKind("gloomwing","root",8,10,1.1);
addKind("gloomwing","root",35,11,1.1);addKind("mossback","root",19,9,1.25);
addEnemy("wraith","root",24,6,1.25);
addKind("bellwraith","heart",12,11,1.3);addKind("bellwraith","heart",24,11,1.3);
var warden=addKind("warden","heart",17,9,2.1);

/* ---------- new treasure ---------- */
addChest("world",14,8,{item:"elixir",amount:1},"Ranger's cache");
addChest("world",94,5,{gold:120},"Eastwood coffer");
addChest("world",10,66,{item:"starfruit",amount:2},"Hermit's cache");
addChest("root",8,8,{gear:"rootmail"},"Root-bound chest");
addChest("root",35,8,{gold:130},"Drowned coffer");
addChest("root",21,4,{orb:"verdant"},"Verdant reliquary");
addChest("grotto",21,26,{gear:"bellblade"},"The Choir's sealed coffer");
addChest("heart",17,3,{gear:"tidecaller"},"The Warden's reliquary");
addChest("heart",6,11,{gold:200},"Coin-offering coffer");
addPickup("starfruit","world",90,6,1);addPickup("herb","world",24,5,2);
addPickup("shell","world",15,67,1);addPickup("potion","root",13,21,1);
addPickup("tonic","root",38,12,1);addPickup("elixir","heart",9,16,1);
addPickup("potion","heart",26,16,1);

/* ---------- Gull's Rest landing ---------- */
LANDINGS.push({id:"gullrest",label:"Land on Gull's Rest",verb:"LAND",x:19.5,y:63.5,dir:"left",
  shipX:23,shipY:63.5,heading:Math.PI,music:.68,
  toast:"Ashore on Gull's Rest",sub:"Forty gulls. One hermit. No bell."});
var _shipLocation=shipLocation;
shipLocation=function(){
  if(P.mode!=="sail"&&dist(ship.x,ship.y,23,63.5)<3)return"Moored at the Gull's Rest landing";
  return _shipLocation();
};

/* ---------- transitions & puzzle interacts ---------- */
function enterRoot(){
  fadeSwap(function(){
    P.map="root";P.x=21.5;P.y=28.5;P.dir="up";clickTarget=null;placeFollowers();
    if(!P.q.enteredRoot){
      P.q.enteredRoot=true;gainXp(10,P.x,P.y);
      toast("THE ROOT HOLLOW","Roots in the dark, water in the stone, and a green hum.",5200);
      whenDialogueFree(function(){sceneOnce("root",[
        {who:"Wren Halloway",text:"Roots growing through a dungeon. Because the Whisperwood wasn't content to stay upstairs."},
        {who:"The Root Hollow",text:"Somewhere north, something green and patient is holding its breath."}]);});
    }else toast("The Root Hollow","The roots have rearranged themselves. Politely.");
    setMusicLevel(.45);updateObjective();
  });
}
function exitRoot(){
  fadeSwap(function(){
    P.map="world";P.x=12.5;P.y=5.6;P.dir="down";clickTarget=null;placeFollowers();
    toast("Back under the pines");setMusicLevel(.8);updateObjective();
  });
}
function enterHeart(){
  fadeSwap(function(){
    P.map="heart";P.x=18;P.y=23;P.dir="up";clickTarget=null;placeFollowers();
    SFX.cast();tone(73,.9,"sine",.13,146);
    if(!P.q.enteredHeart){
      P.q.enteredHeart=true;gainXp(25,P.x,P.y);
      toast("THE LISTENING HEART","Below the Deep. Below the name. Something here is keeping time.",6000);
      whenDialogueFree(function(){sceneOnce("heart",[
        {who:"Maren Quill",text:"My charts end at the Crown. Wren's nerve ends... nowhere I've found. Captain, whatever's in here, we face it as a crew."},
        {who:"Wren Halloway",text:"Three notes, three stones. G, the bell, and the one below G. Ring them true and whatever's sleeping will know we're here. Ready when you are."}]);});
    }else toast("The Listening Heart","It knows your step now.");
    setMusicLevel(.26);updateObjective();
  });
}
function exitHeart(){
  fadeSwap(function(){
    P.map="deep";P.x=18;P.y=6.4;P.dir="down";clickTarget=null;placeFollowers();
    SFX.cast();toast("Back in the Listening Deep");setMusicLevel(.3);updateObjective();
  });
}
/* the Three Bells of the Sunken Choir: low (west), high (east), middle (hall) */
var BELLS=[
  {id:"low",x:5.5,y:9.5,note:196,label:"Ring the low bell"},
  {id:"high",x:37.5,y:9.5,note:587,label:"Ring the high bell"},
  {id:"middle",x:21.5,y:15.5,note:330,label:"Ring the middle bell"}];
var BELL_ORDER=["low","high","middle"];
function ringBell(b){
  tone(b.note,1.6,"sine",.16);tone(b.note*2.76,1.1,"sine",.05,null,.02);
  spawnBurst(b.x,b.y-1,"#f2cd72",22,2,.9,.09,-1);
  if(P.q.bellsDone){
    showDialogue("The "+b.id+" bell",["It tolls, and somewhere under the water, something tolls back — companionably, now."]);
    return;
  }
  P.q.bells.push(b.id);
  var want=BELL_ORDER[P.q.bells.length-1];
  if(b.id!==want){
    P.q.bells=[];
    showDialogue("The bells",["The note hangs wrong in the black water, and the Choir goes very quiet. The order is lost — begin again. Low, high, middle, like the tide coming in."]);
    return;
  }
  if(P.q.bells.length<3){
    toast("The "+b.id+" bell tolls true","The Choir is listening. "+(3-P.q.bells.length)+" more.",3600);
    return;
  }
  P.q.bellsDone=true;gainXp(30,P.x,P.y);SFX.level();
  playScene([
    {who:"The Sunken Choir",text:"Low. High. Middle. The three notes braid together under the water — and the sealed coffer by the entrance sighs open, its lock undone by music."},
    {who:"Wren Halloway",text:"Captain. Remind me never to doubt a bell-founder's apprentice. The Choirblade's yours — go claim it."}],
    function(){updateObjective()});
}
/* the Three Notes of the Listening Heart */
var NOTES=[
  {id:"tide",x:6.5,y:12.5,orb:"tide",note:392,label:"Sound the G stone",name:"the G stone"},
  {id:"gale",x:29.5,y:12.5,orb:"gale",note:494,label:"Sound the bell stone",name:"the bell stone"},
  {id:"umbral",x:18,y:6.2,orb:"umbral",note:98,label:"Sound the stone below G",name:"the stone below G"}];
var NOTE_ORDER=["tide","gale","umbral"];
function soundNote(n){
  if(P.q.notesDone){
    showDialogue("The note stones",["The three notes still hang in the air here, braided. The Heart remembers being woken."]);
    return;
  }
  if(!hasOrb(n.orb)){
    showDialogue("A silent stone",["The stone is carved for a note you don't carry yet — the "+ORBS[n.orb].name+". It will wait. Stones are good at that."]);
    return;
  }
  tone(n.note,1.8,"sine",.16);tone(n.note*2,1.2,"sine",.05,null,.03);
  spawnBurst(n.x,n.y-1,ORBS[n.orb].color,26,2.2,1,.09,-1);
  P.q.notes.push(n.id);
  if(n.id!==NOTE_ORDER[P.q.notes.length-1]){
    P.q.notes=[];
    showDialogue("The note stones",["The notes clash and die. G first, then the bell, then the one below G — the order the deep taught the world. Begin again."]);
    return;
  }
  if(P.q.notes.length<3){toast("A true note","The Heart stirs. "+(3-P.q.notes.length)+" more.",3600);return}
  P.q.notesDone=true;P.q.bossAwake=true;gainXp(30,P.x,P.y);
  playScene([
    {who:"The Listening Heart",text:"G. The bell. The note below G. The water in the channels stands up. The dark in the north of the hall stands up with it."},
    {who:"The Drowned Bell Warden",text:"WHO RINGS. WHO LISTENS. WHO COMES INTO THE INSIDE OF THE NAME—"},
    {who:"Wren Halloway",text:"Crew of the Gullwing, that's who! Captain — together, like always!"}],
    function(){updateObjective();toast("THE DROWNED BELL WARDEN","Ring true, captain.",5200)});
}
staticInteract.push(
  {map:"world",x:12.5,y:4.6,r:2.3,label:"Enter the Root Hollow",verb:"ENTER",fn:enterRoot},
  {map:"root",x:21.5,y:30.4,r:2.2,label:"Climb back to the Whisperwood",verb:"LEAVE",fn:exitRoot},
  {map:"root",x:22.5,y:7,r:2,label:"Read the root tablet",verb:"READ",fn:function(){
    showDialogue("Root Tablet",["'WE PLANTED THE STONES AND THE TREES GREW THROUGH THEM. THE VERDANT ORB SLEEPS IN THE SANCTUM. TAKE IT AND PLANT SOMETHING BACK.'",
      "Underneath, in a ranger's careful hand: '— it hums green. — B.A.'"]);}},
  {map:"deep",x:18,y:2.6,r:2.2,label:"Step deeper — the Listening Heart",verb:"DESCEND",fn:function(){
    if(!hasOrb("umbral")&&!P.q.enteredHeart){
      showChoices("The Listening Deep","The dark below the sanctum is not empty. It is occupied, the way a held breath occupies a chest. The Umbral Orb still sleeps here — go deeper anyway?",
        [{label:"Take the Umbral Orb first. Then we descend.",reply:["Wren nods. “Good. Whatever's down there can wait one more minute.”"]},
         {label:"Descend now. Together.",effect:function(){enterHeart();return null}}]);
    }else enterHeart();
  }},
  {map:"heart",x:18,y:21.5,r:2.6,label:"Step back to the Listening Deep",verb:"RETURN",fn:exitHeart},
  {map:"world",x:19,y:8.6,r:2,label:"Sit by Bram's campfire",verb:"REST",fn:function(){
    var s=stats();
    if(P.hp>=s.maxHp&&P.mp>=s.maxMp){showDialogue("Pinewatch Camp",["The fire pops. Bram sharpens something. The Whisperwood minds its own business, for once."]);return}
    P.hp=Math.min(s.maxHp,P.hp+Math.ceil(s.maxHp*.5));P.mp=s.maxMp;
    SFX.heal();spawnBurst(P.x,P.y-.7,"#f2a85a",24,1.8,.9,.09,-1.4);updateHUD();
    showDialogue("Pinewatch Camp",["Pine tea, hard bread, and Bram's silence — the good kind. HP and MP restored, mostly. “Trail's yours when you're ready, captain.”"]);
  }},
  {map:"world",x:14.5,y:26.8,r:2.4,label:"Lay the three notes before the shrine",verb:"LISTEN",fn:function(){
    if(P.q.finale){
      showDialogue("Shrine Stones",["Seven stones, and the hum beneath them is almost companionable now. Almost. The deep is still the deep — but it knows your name, and you know its note."]);
      return;
    }
    if(!(P.q.bossDefeated&&hasOrb("tide")&&hasOrb("gale")&&hasOrb("umbral"))){
      showDialogue("Shrine Stones",["Seven stones, older than the town. The orb at their center glows the color of deep water, and the hum under the fountain keeps slow time with your heart."]);
      return;
    }
    P.q.finale=true;gainXp(50,P.x,P.y);gainGold(150,P.x,P.y);SFX.level();
    playScene([
      {who:"Gulvane Harbor",text:"You lay three Orbs on the shrine stone. G. The bell. The note below G. For the first time in living memory, the hum under Gulvane resolves — like a held breath, finally let go."},
      {who:"Wren Halloway",text:"Captain... the fountain. The harbor. They're in tune. When did that ever happen?"},
      {who:"Maren Quill",text:"Never. I've charted this water my whole life and it has never once been in tune. Whatever Leviathan is — name, creature, or the dark itself — it's listening to us now. Politely."},
      {who:"The Listener",text:"...You hear it too, then. Not waking. Not sleeping. Listening back. Sail on, little sword-bearer. There are other shores, and the chart is only beginning to be drawn."},
      {who:"Gulvane Harbor",text:"The town throws the Gullwing's crew a harbor feast that night. Tomas cries into the boiler. Hessa pretends not to. Somewhere past the breakwater, the deep hums in G — and for once, it sounds like an invitation."}],
      function(){toast("THE THREE NOTES, ANSWERED","Leviathan is listening back. The voyage continues — free roam, captain.",7000);updateObjective()});
  }}
);
BELLS.forEach(function(b){
  staticInteract.push({map:"grotto",x:b.x,y:b.y,r:2.2,label:b.label,verb:"RING",fn:function(){ringBell(b)}});
});
NOTES.forEach(function(n){
  staticInteract.push({map:"heart",x:n.x,y:n.y,r:2.3,label:n.label,verb:"SOUND",fn:function(){soundNote(n)}});
});

/* ---------- drawing the new things ---------- */
function drawBell(x,y,t,scale){
  var bx=x*TILE,by=y*TILE,s=scale||1;
  ell(bx,by+6,20*s,6*s,"rgba(0,0,0,.35)");
  R(bx-3*s,by-46*s,6*s,34*s,"#6e5238");
  ctx.fillStyle="#c8983a";ctx.beginPath();
  ctx.moveTo(bx-15*s,by-6*s);ctx.quadraticCurveTo(bx-13*s,by-30*s,bx,by-34*s);
  ctx.quadraticCurveTo(bx+13*s,by-30*s,bx+15*s,by-6*s);ctx.closePath();ctx.fill();
  ctx.fillStyle="#e8bc4e";ctx.beginPath();
  ctx.moveTo(bx-15*s,by-6*s);ctx.quadraticCurveTo(bx-13*s,by-30*s,bx-4*s,by-33*s);
  ctx.lineTo(bx-4*s,by-6*s);ctx.closePath();ctx.fill();
  R(bx-16*s,by-8*s,32*s,5*s,"#8a6a24");
  circ(bx,by-2*s,4*s,"#6e5238");
  var glow=ctx.createRadialGradient(bx,by-20*s,2,bx,by-20*s,34*s);
  glow.addColorStop(0,"rgba(242,205,114,"+(.25+Math.sin(t*2+x)*.08)+")");
  glow.addColorStop(1,"rgba(242,205,114,0)");
  ctx.fillStyle=glow;ctx.beginPath();ctx.arc(bx,by-20*s,34*s,0,6.283);ctx.fill();
}
function drawNoteStone(x,y,color,t){
  var bx=x*TILE,by=y*TILE;
  ell(bx,by+6,20,6,"rgba(0,0,0,.4)");
  R(bx-13,by-52,26,56,"#4a5468");R(bx-13,by-52,9,56,"#5e6a80");
  var pulse=.6+Math.sin(t*2.4+x)*.3;
  var glow=ctx.createRadialGradient(bx,by-36,2,bx,by-36,40*pulse);
  glow.addColorStop(0,color);glow.addColorStop(1,"rgba(255,255,255,0)");
  ctx.globalAlpha=.55;ctx.fillStyle=glow;
  ctx.beginPath();ctx.arc(bx,by-36,40*pulse,0,6.283);ctx.fill();ctx.globalAlpha=1;
  circ(bx,by-36,7,color);circ(bx-2,by-38,2.4,"#ffffff");
}
var _render=render;
render=function(t){
  _render(t);
  var dpr=cv.dataset.dpr||1;
  ctx.setTransform(SCALE,0,0,SCALE,VW*dpr/2-cam.x*SCALE,VH*dpr/2-cam.y*SCALE);
  if(P.map==="world"){
    drawDoorArch(t,12.5,3.4);                              /* Root Hollow door */
    /* Bram's campfire */
    var fx=19*TILE,fy=8.6*TILE;
    ell(fx,fy+4,20,6,"rgba(20,60,40,.3)");
    [-12,0,12].forEach(function(o){circ(fx+o,fy+2,5,"#9aa4ae")});
    var fl=Math.sin(t*11)*3;
    ctx.fillStyle="#e07a3a";ctx.beginPath();
    ctx.moveTo(fx-9,fy+2);ctx.quadraticCurveTo(fx-4,fy-16+fl,fx,fy-24-fl);
    ctx.quadraticCurveTo(fx+5,fy-14-fl,fx+9,fy+2);ctx.closePath();ctx.fill();
    ctx.fillStyle="#f2cd72";ctx.beginPath();
    ctx.moveTo(fx-5,fy+2);ctx.quadraticCurveTo(fx,fy-12-fl,fx+5,fy+2);ctx.closePath();ctx.fill();
  }else if(P.map==="grotto"){
    BELLS.forEach(function(b){drawBell(b.x,b.y,t,b.id==="low"?1.25:b.id==="high"?.85:1)});
  }else if(P.map==="heart"){
    drawPortal(18,21.5,t);
    NOTES.forEach(function(n){drawNoteStone(n.x,n.y,ORBS[n.orb].color,t)});
  }else if(P.map==="root"){
    var tx2=22.5*TILE,ty2=7*TILE;
    ell(tx2,ty2+4,20,6,"rgba(0,0,0,.35)");
    R(tx2-15,ty2-40,30,42,"#5e6a52");R(tx2-15,ty2-40,10,42,"#74825f");
    ctx.strokeStyle="#8ad86a";ctx.lineWidth=2.2;
    ctx.beginPath();ctx.arc(tx2,ty2-26,8,0,6.283);ctx.stroke();
  }
};
function drawMossback(e,t){
  var x=e.x*TILE,y=e.y*TILE,s=e.scale,flash=e.flash>0;
  shadow(e.x,e.y,.8*s);
  var scut=e.moving?Math.sin(e.walkPh)*3:0;
  ctx.strokeStyle="#4a3826";ctx.lineWidth=5*s;ctx.lineCap="round";
  [-1,1].forEach(function(side){[-8,8].forEach(function(off,i){
    ctx.beginPath();ctx.moveTo(x+side*14*s,y+off*s*.4);
    ctx.lineTo(x+side*17*s,y+12*s+((i?scut:-scut)));ctx.stroke();});});
  ell(x,y-14*s,28*s,19*s,flash?"#a8d88a":"#5e7a3a");
  ell(x,y-20*s,23*s,14*s,flash?"#bce89e":"#6e8c46");
  [[-16,-30],[0,-35],[15,-29],[-7,-26],[9,-24]].forEach(function(p){
    circ(x+p[0]*s,y+p[1]*s,6*s,"#58a84a");circ(x+p[0]*s-2,y+p[1]*s-2,3*s,"#7ac85e");});
  var fx=e.dir==="left"?-1:1;
  ell(x+fx*26*s,y-12*s,11*s,9*s,flash?"#a8d88a":"#7a5a3e");
  circ(x+fx*30*s,y-16*s,2.6*s,"#2a2118");
  ctx.strokeStyle="#e8dcc2";ctx.lineWidth=3.4*s;
  ctx.beginPath();ctx.moveTo(x+fx*32*s,y-7*s);
  ctx.quadraticCurveTo(x+fx*40*s,y-12*s,x+fx*38*s,y-19*s);ctx.stroke();
  if(e.telegraph>0){
    ctx.fillStyle="#e0452f";ctx.font="800 26px 'Alegreya Sans',sans-serif";
    ctx.textAlign="center";ctx.fillText("!",x,y-52*s);
    ctx.strokeStyle="rgba(224,69,47,.6)";ctx.lineWidth=2;ctx.setLineDash([6,6]);
    ctx.beginPath();ctx.moveTo(x,y-8);ctx.lineTo(P.x*TILE,P.y*TILE-8);ctx.stroke();ctx.setLineDash([]);
  }
  if(e.hp<e.maxHp&&e.hp>0){
    R(x-22,y-56*s,44,6,"rgba(20,40,60,.75)");
    R(x-21,y-55*s,42*clamp(e.hp/e.maxHp,0,1),4,"#8ad86a");
  }
}
function drawGloomwing(e,t){
  var x=e.x*TILE,y=e.y*TILE-14+Math.sin(t*5+e.t)*4,s=e.scale,flash=e.flash>0;
  shadow(e.x,e.y,.45);
  var flap=Math.sin(t*16+e.t*3)*14;
  ctx.fillStyle=flash?"#b8a8e8":"#4a3a6e";
  [-1,1].forEach(function(side){
    ctx.beginPath();ctx.moveTo(x,y-6);
    ctx.quadraticCurveTo(x+side*26*s,y-18*s-flap,x+side*36*s,y-4*s-flap*.6);
    ctx.quadraticCurveTo(x+side*22*s,y+2,x+side*14*s,y+8*s);
    ctx.quadraticCurveTo(x+side*7*s,y+2,x,y+6);ctx.closePath();ctx.fill();
  });
  ell(x,y,11*s,13*s,flash?"#c8b8f2":"#5e4a82");
  circ(x-4*s,y-5*s,2.4*s,"#f2e25a");circ(x+4*s,y-5*s,2.4*s,"#f2e25a");
  ctx.fillStyle="#e8e0f2";
  ctx.beginPath();ctx.moveTo(x-4*s,y+3*s);ctx.lineTo(x-1.5*s,y+8*s);ctx.lineTo(x+1*s,y+3*s);ctx.fill();
  ctx.beginPath();ctx.moveTo(x+1*s,y+3*s);ctx.lineTo(x+3.5*s,y+8*s);ctx.lineTo(x+6*s,y+3*s);ctx.fill();
  if(e.hp<e.maxHp&&e.hp>0){
    R(x-20,y-34*s,40,6,"rgba(20,40,60,.75)");
    R(x-19,y-33*s,38*clamp(e.hp/e.maxHp,0,1),4,"#b8a8f2");
  }
}
var _drawTideclamp=drawTideclamp,_drawWraith=drawWraith;
drawTideclamp=function(e,t){
  if(e.kind==="mossback"){drawMossback(e,t);return}
  _drawTideclamp(e,t);
};
drawWraith=function(e,t){
  if(e.kind==="gloomwing"){drawGloomwing(e,t);return}
  if(e.kind==="warden"){
    var wx=e.x*TILE,wy=e.y*TILE;
    ctx.save();ctx.translate(wx,wy);ctx.scale(1.85,1.85);ctx.translate(-wx,-wy);
    _drawWraith(e,t);ctx.restore();
  }else _drawWraith(e,t);
  if(e.kind==="bellwraith"||e.kind==="warden"){
    var x=e.x*TILE,y=e.y*TILE+Math.sin(t*2.4+e.t)*4,s=e.kind==="warden"?1.9:1.15;
    drawBell(e.x,e.y-1.15*s,t,.62*s);
    ctx.strokeStyle="rgba(242,205,114,.75)";ctx.lineWidth=2.4;
    ctx.beginPath();ctx.arc(x,y-14*s,20*s,0,6.283);ctx.stroke();
  }
};

var _drawPickup=drawPickup;
drawPickup=function(p,t){
  if(p.kind==="starfruit"||p.kind==="elixir"){
    var x=p.x*TILE,y=p.y*TILE+Math.sin(t*2.8+p.ph)*3.4;
    ell(p.x*TILE,p.y*TILE+11,13,4.4,"rgba(20,60,40,.25)");
    if(p.kind==="starfruit"){
      ctx.fillStyle="#f2d98a";ctx.beginPath();
      for(var i=0;i<10;i++){
        var a=-Math.PI/2+i*Math.PI/5,r=i%2?6:13;
        var px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;
        if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
      }
      ctx.closePath();ctx.fill();circ(x,y,3.4,"#e8a13a");
    }else{
      circ(x,y+2,10,"#f2f8fa");ell(x,y+6,8.4,6,"#9a7ae8");R(x-3,y-13,6,7,"#c89864");
      circ(x-3.4,y-2,2.6,"#ffffff");
    }
    return;
  }
  _drawPickup(p,t);
};

/* ---------- combat: new foes, boss, new spells ---------- */
var _damageEnemy=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="warden"&&!P.q.bossAwake){
    if(!P.q.wardenWarned||performance.now()-P.q.wardenWarned>4000){
      P.q.wardenWarned=performance.now();
      toast("It does not stir","The Warden sleeps until the three notes ring true — G, the bell, the note below G.",4200);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy(e,dmg,kx,ky,knock,crit);
  if(e.kind==="warden"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE WARDEN TOLLS":"THE WARDEN CRACKS",
          frac>0.5?"Bell wraiths answer the tolling!":"One more verse, captain — finish the song!",4600);
        tone(98,1.2,"sine",.18,65);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#f2cd72",44,3.4,1,.11,-1.2);
        if(frac>0.5){
          addKind("bellwraith","heart",12,14,1.15);
          addKind("bellwraith","heart",24,14,1.15);
        }
      }
    });
  }
};
var _killEnemy=killEnemy;
killEnemy=function(e){
  if(!e.kind){_killEnemy(e);
    if(P.q.bounty===1&&e.type==="tideclamp"&&e.map==="world"&&e.y<57){
      P.q.bountyKills++;
      if(P.q.bountyKills>=4)toast("Bounty complete","Report to Watchman Rook in Gulvane.",4600);
      else toast("Bounty: "+P.q.bountyKills+" / 4 beach Tideclamps");
    }
    return;
  }
  var k=KIND[e.kind];
  e.dead=e.kind==="warden"?1e9:28;SFX.die();
  spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#b8a8f2":"#8ad86a",40,3.4,1,.1,-1.4);
  gainXp(k.xp,e.x,e.y);
  gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
  SFX.coin();
  if(Math.random()<.45)addPickup(Math.random()<.5?"potion":"starfruit",e.map,Math.floor(e.x),Math.floor(e.y),1);
  toast(k.name+" defeated","+"+k.xp+" XP");
  if(e.kind==="mossback"&&P.q.bram===1){
    P.q.bramKills++;
    toast("Pinewatch: "+P.q.bramKills+" / 3 mossbacks",
      P.q.bramKills>=3?"Bram will want to hear about this.":"The Whisperwood breathes easier.");
  }
  if(e.kind==="warden"){
    P.q.bossDefeated=true;P.q.bossAwake=false;
    whenDialogueFree(function(){playScene([
      {who:"The Drowned Bell Warden",text:"...THE SONG... IS... FINISHED... LISTEN... WELL... CAPTAIN..."},
      {who:"The Listening Heart",text:"The great bell of its body cracks along a seam of light, and the dark lets go of the hall all at once — like a tide going out."},
      {who:"Wren Halloway",text:"We did that. Together. Captain, the reliquary — and then home. Gulvane's shrine has been humming for this moment longer than any of us have been alive."}],
      function(){updateObjective();toast("THE WARDEN IS SILENT","Take the Tidecaller's Blade, then lay the three notes before Gulvane's shrine.",6500)});});
  }
};
var _castSpell=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="verdant"&&spell!=="storm"){_castSpell();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS[spell];
  if(P.mp<o.mp){toast("Not enough MP for "+o.spell,"Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=.85;P.castAnimT=.45;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,22,1.9,.7,.08,-1.2);
  if(spell==="verdant"){
    var target=nearestEnemy(11),dv=dirVec(P.dir);
    var tx=target?target.x:P.x+dv[0]*8,ty=target?target.y:P.y+dv[1]*8;
    if(target)P.dir=Math.abs(target.x-P.x)>Math.abs(target.y-P.y)?
      (target.x>P.x?"right":"left"):(target.y>P.y?"down":"up");
    spawnProjectile(P.x,P.y-.6,tx,ty-.4,"verdant",Math.round(rand(14,21))+P.lv,1.1,true);
    return;
  }
  /* storm: chain lightning */
  var foes=enemies.filter(function(e){return e.map===P.map&&e.hp>0&&dist(P.x,P.y,e.x,e.y)<9.5})
    .sort(function(a,b){return dist(P.x,P.y,a.x,a.y)-dist(P.x,P.y,b.x,b.y)}).slice(0,3);
  if(!foes.length){toast("Chain Lightning fizzles","No foe in reach of the sky's argument.");return}
  tone(1560,.28,"sawtooth",.06,220);noiseSfx(.3,.12,3400);
  foes.forEach(function(e,i){
    for(var j=0;j<10;j++){
      var f=j/10;
      particles.push({x:lerp(P.x,e.x,f)+rand(-.25,.25),y:lerp(P.y-.8,e.y-.6,f)+rand(-.25,.25),
        vx:rand(-.4,.4),vy:rand(-.4,.4),t:0,life:.32,color:"#f2e25a",size:.08,map:P.map});
    }
    damageEnemy(e,Math.round(rand(12,18))+P.lv,(e.x-P.x)/4,(e.y-P.y)/4,1.4,false);
  });
  SFX.hit();
};
var _updateProjectiles=updateProjectiles;
updateProjectiles=function(dt){
  var held=[];
  for(var i=projectiles.length-1;i>=0;i--){
    var p=projectiles[i];
    if(p.kind!=="verdant")continue;
    projectiles.splice(i,1);
    p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    spawnBurst(p.x,p.y,"#58c85a",1,.35,.4,.07,-.4);
    var dead=p.life<=0||tileSolid(p.map,Math.floor(p.x),Math.floor(p.y));
    if(p.fromPlayer)enemies.forEach(function(e){
      if(dead||e.map!==p.map||e.hp<=0)return;
      if(dist(p.x,p.y,e.x,e.y-.4)<.85*e.scale){
        var d=Math.sqrt(p.vx*p.vx+p.vy*p.vy)||1;
        damageEnemy(e,p.dmg,p.vx/d,p.vy/d,p.knock,false);
        e.slowT=3;dmgNumber(e.x,e.y-2.2,"rooted","xp");
        SFX.hit();dead=true;
      }
    });
    if(!dead)held.push(p);
  }
  _updateProjectiles(dt);
  held.forEach(function(p){projectiles.push(p)});
};
/* enemy AI: the proven core behaviour, extended — mossbacks charge,
   gloomwings hurry, bell wraiths toll harder, the Warden sleeps until
   the three notes ring true */
updateEnemies=function(dt){
  enemies.forEach(function(e){
    if(e.dead>0){
      e.dead-=dt;
      if(e.dead<=0&&e.kind!=="warden"){
        e.hp=e.maxHp;e.x=e.homeX;e.y=e.homeY;e.state="idle";e.hitDx=e.hitDy=0;
        if(e.map===P.map)spawnBurst(e.x,e.y-.4,"#8ad8e8",18,2,.8,.08,-1);
      }
      return;
    }
    if(e.map!==P.map)return;
    e.t+=dt;e.sprayCd-=dt;e.clampCd-=dt;e.idleSfxCd-=dt;
    if(e.flash>0)e.flash-=dt;
    if(e.kind==="warden"&&!P.q.bossAwake){e.moving=false;return}
    if(e.stunT>0){
      e.stunT-=dt;e.moving=false;
      if(Math.abs(e.hitDx)>.02||Math.abs(e.hitDy)>.02){
        moveEntity(e,e.hitDx*dt,e.hitDy*dt,.42,e.map);
        e.hitDx*=Math.pow(.008,dt);e.hitDy*=Math.pow(.008,dt);
      }
      return;
    }
    var dx=P.x-e.x,dy=P.y-e.y,d=Math.sqrt(dx*dx+dy*dy);
    var playerHere=P.mode==="foot";
    if(playerHere&&d<(e.kind==="warden"?13:7.5)&&e.state!=="aggro")e.state="aggro";
    if(e.state==="aggro"&&(!playerHere||d>(e.kind==="warden"?18:12.5)))e.state="idle";
    var moveX=0,moveY=0,spd=0;
    e.moving=false;
    if(e.state==="aggro"){
      e.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
      if(e.type==="wraith"){
        var fast=e.kind==="gloomwing",heavy=e.kind==="bellwraith"||e.kind==="warden";
        if(e.telegraph>0){
          e.telegraph-=dt;
          if(e.telegraph<=0){
            if(e.kind==="warden"){
              [-0.32,0,0.32].forEach(function(off){
                var a=Math.atan2(P.y-.5-(e.y-.9),P.x-e.x)+off;
                spawnProjectile(e.x,e.y-.9,e.x+Math.cos(a)*8,e.y-.9+Math.sin(a)*8,
                  "wraith",Math.round(rand(10,15)),0,false);
              });
              tone(98,1,"sine",.16,65);
            }else{
              spawnProjectile(e.x,e.y-.9,P.x,P.y-.5,"wraith",
                Math.round(rand(heavy?10:6,heavy?15:10)),0,false);
              tone(fast?980:720,.34,"sine",.06*atten(e.x,e.y,13),fast?520:320);
            }
          }
        }else if(d<(fast?2.2:3.4)){moveX=-dx/d;moveY=-dy/d;spd=fast?2.6:1.7}
        else if(d>(fast?5:6.2)){moveX=dx/d;moveY=dy/d;spd=fast?3.4:e.kind==="warden"?1.5:2}
        else{
          moveX=-dy/d*Math.sin(e.t*(fast?2.2:1.1));moveY=dx/d*Math.sin(e.t*(fast?2.2:1.1));
          spd=fast?1.9:1;
          if(e.sprayCd<=0){e.sprayCd=e.kind==="warden"?3.4:fast?2.2:2.9;e.telegraph=.45;
            dmgNumber(e.x,e.y-1.9,"!","hurt");}
        }
      }else if(e.kind==="mossback"){
        if(e.telegraph>0){
          e.telegraph-=dt;
          if(e.telegraph<=0){e.lunge=.55;e._chargeHit=false;
            e._chargeA=Math.atan2(dy,dx);noiseSfx(.25,.1,500);}
        }else if(e.lunge>0){
          e.lunge-=dt;moveX=Math.cos(e._chargeA||0);moveY=Math.sin(e._chargeA||0);spd=7.2;
          if(d<1.7&&!e._chargeHit){
            e._chargeHit=true;hurtPlayer(rand(10,15),e.x,e.y);
            toast("Mossback charge!","Sidestep the dashed line — it's honest about where it's going.");
          }
        }else if(d>6.5){moveX=dx/d;moveY=dy/d;spd=2.3}
        else if(d<1.7){
          if(e.clampCd<=0){e.clampCd=1.7;SFX.clamp(atten(e.x,e.y,13));
            if(d<1.85)hurtPlayer(rand(8,12),e.x,e.y);}
          moveX=-dx/d*.4;moveY=-dy/d*.4;spd=.9;
        }else{
          moveX=-dy/d*Math.sin(e.t*.9);moveY=dx/d*Math.sin(e.t*.9);spd=1.2;
          if(e.sprayCd<=0){e.sprayCd=3.2;e.telegraph=.55;dmgNumber(e.x,e.y-1.9,"!","hurt");}
        }
      }else{
        var brute=e.kind==="shellbrute";
        if(e.telegraph>0){
          e.telegraph-=dt;
          if(e.telegraph<=0){
            SFX.spray(atten(e.x,e.y,13));
            for(var i=0;i<22;i++){
              var spread=rand(-.22,.22),a=Math.atan2(dy,dx)+spread;
              particles.push({x:e.x+Math.cos(a)*.7,y:e.y-.4+Math.sin(a)*.4,
                vx:Math.cos(a)*rand(3,5.4),vy:Math.sin(a)*rand(3,5.4),
                t:0,life:.55,color:"#6fd3f2",size:.07,map:P.map});
            }
            if(d<5.6){
              var dodge=P.speed>5.6&&Math.random()<.45;
              if(!dodge){P.slowT=2.2;hurtPlayer(rand(brute?10:6,brute?16:10),e.x,e.y);
                toast(brute?"Shellback spray!":"Tideclamp spray!","You're soaked and slowed — keep moving.");}
              else dmgNumber(P.x,P.y-1.8,"dodged","xp");
            }
          }
        }else if(d>3.6){moveX=dx/d;moveY=dy/d;spd=brute?1.55:1.95}
        else if(d<1.65){
          if(e.clampCd<=0){
            e.clampCd=1.7;e.lunge=.32;SFX.clamp(atten(e.x,e.y,13));
            if(d<1.8)hurtPlayer(rand(brute?14:9,brute?20:14),e.x,e.y);
          }
          moveX=-dx/d*.4;moveY=-dy/d*.4;spd=.8;
        }else{
          moveX=-dy/d*Math.sin(e.t*.9);moveY=dx/d*Math.sin(e.t*.9);spd=1.1;
          if(e.sprayCd<=0){e.sprayCd=3.4;e.telegraph=.5;
            dmgNumber(e.x,e.y-1.9,"!","hurt");}
        }
        if(e.lunge>0){e.lunge-=dt;moveX=dx/d;moveY=dy/d;spd=5.4}
      }
    }else{
      if(Math.random()<dt*.25)e.wanderA=rand(0,6.283);
      var hx=e.homeX-e.x,hy=e.homeY-e.y,hd=Math.sqrt(hx*hx+hy*hy);
      var a2=hd>3.4?Math.atan2(hy,hx):e.wanderA;
      moveX=Math.cos(a2);moveY=Math.sin(a2);
      spd=e.kind==="gloomwing"?1.1:e.type==="wraith"?.5:.62;
      if(e.type==="tideclamp"&&e.kind!=="mossback"&&Math.random()<dt*.16){
        var vol=atten(e.x,e.y,9);
        if(vol>.02&&e.idleSfxCd<=0){SFX.clamp(vol*.8);e.idleSfxCd=rand(1.8,3.6)}
      }
      if(e.type==="wraith"&&Math.random()<dt*.05){
        var wv=atten(e.x,e.y,10);
        if(wv>.02&&e.idleSfxCd<=0){
          tone(rand(520,640),.7,"sine",.028*wv,rand(300,380));
          e.idleSfxCd=rand(3,6);
        }
      }
    }
    if(e.slowT>0){e.slowT-=dt;spd*=.42}
    if(spd>0){
      moveEntity(e,moveX*spd*dt,moveY*spd*dt,.42,e.map);
      e.moving=true;e.walkPh+=dt*spd*3.2;
    }
    if(Math.abs(e.hitDx)>.02||Math.abs(e.hitDy)>.02){
      moveEntity(e,e.hitDx*dt,e.hitDy*dt,.42,e.map);
      e.hitDx*=Math.pow(.008,dt);e.hitDy*=Math.pow(.008,dt);
    }
  });
};
/* chests: gear loot + the Choir's sealed coffer */
var _openChest=openChest;
openChest=function(c){
  if(c.loot.gear==="bellblade"&&!P.q.bellsDone){
    SFX.deny();
    showDialogue("The Choir's sealed coffer",["No lock, no keyhole — just three bell-shaped hollows in the lid, and a hum that expects an answer. Low, high, middle. The bells of the Choir are waiting."]);
    return;
  }
  if(c.loot.gear){
    c.opened=true;SFX.pickup();
    spawnBurst(c.x,c.y-.5,"#f2cd72",38,2.8,1,.09,-1.8);
    P.ownedGear[c.loot.gear]=true;
    var g=GEAR[c.loot.gear];
    toast(c.label+": "+g.name+"!","Equip it from MENU → GEAR. "+g.desc,6000);
    showDialogue(g.name,[g.desc,"Wren whistles, low. “That'll argue with anything the deep sends.”"]);
    gainXp(16,c.x,c.y);updateHUD();updateObjective();
    return;
  }
  _openChest(c);
  if(c.loot.orb==="tide")whenDialogueFree(function(){
    sceneOnce("tideorb",[
      {who:"Wren Halloway",text:"It hums in G, captain. I checked. Twice. And the whole undercroft just... exhaled. Whatever sleeps under Leviathan, it noticed us back."},
      {who:"Wren Halloway",text:"Home, then. Tomas will lose his mind over that Brass Heart, Ysolt will pretend not to be jealous, and Old Pell will say he told us so. Together, as always."}]);
  });
  if(c.loot.orb==="umbral")whenDialogueFree(function(){
    sceneOnce("umbral",[
      {who:"Maren Quill",text:"Below G. All my charts, and the note was below the one we knew. Captain — there's a dark under this sanctum that isn't on any chart. The Heart of it. When we're ready: three notes, rung true."}]);
  });
};
/* landings & first visits become scenes */
var _landAt=landAt;
landAt=function(sp){
  _landAt(sp);
  setTimeout(function(){
    if(sp.id==="sothmere")sceneOnce("sothmere",[
      {who:"Sothmere Isle",text:"Standing stones, gull cries, and under it all a hum in G that you feel in your teeth."},
      {who:"Wren Halloway",text:"There it is, captain. Whatever your predecessor circled on that chart — it's under those stones, and it's been waiting politely."},
      {who:"Wren Halloway",text:"Promise me one thing before we go down there?",choice:[
        {label:"“We leave together. Always.”",effect:function(){aff("Wren Halloway",2);return["Wren grins, and some of the tension goes out of her shoulders. “Together, as always. Now — mind the crabs, they have opinions.”"]}},
        {label:"“No heroics. We run if it hums louder.”",effect:function(){aff("Wren Halloway",1);return["“Sensible. I hate sensible, but I'll allow it.” She checks her sling. “Together, then.”"]}},
        {label:"“Only if you promise the same.”",effect:function(){aff("Wren Halloway",2);return["“Deal.” She spits on her palm and holds it out, solemn as a treaty. “Together, as always.”"]}}]}]);
    else if(sp.id==="gullrest"&&!P.q.visitedGull){
      P.q.visitedGull=true;gainXp(12,P.x,P.y);
      toast("GULL'S REST","One hermit, forty gulls, no bell — and the quietest water on the chart.",5200);
      sceneOnce("gullrest",[
        {who:"Wren Halloway",text:"No bell, no hum, no standing stones. Captain, I think this is the first place we've landed that isn't keeping a secret."},
        {who:"Sister Lowtide",text:"It keeps one. It's just a kind one. Come up when you're ready, Gullwing crew — the gulls already told me your names."}]);
    }
    else if(sp.id==="lantern")sceneOnce("lantern",[
      {who:"Lantern Rock",text:"The east light turns above you, steady as a heartbeat, and the dark water beyond it is suddenly readable."},
      {who:"Wren Halloway",text:"Keeper's up there charting water nobody else will. Maren Quill. Bet you a shell she's already written us into her log."}]);
    else if(sp.id==="vharune")sceneOnce("vharune",[
      {who:"Vharune",text:"Bell-metal and woodsmoke, and somewhere below the south cliff, a bell rings once — under water."},
      {who:"Wren Halloway",text:"Foundry west, stores east, Sunken Choir below. And captain — the humming here has harmony. I don't love that I can tell."}]);
    else if(sp.id==="hollow")sceneOnce("hollow",[
      {who:"The Hollow Crown",text:"Seven stones, no door, and a light standing in the ring that the sea refuses to reflect."},
      {who:"Wren Halloway",text:"Ready when you are, captain. And if we're not ready... we go anyway. Together. That's the whole arrangement."}]);
  },750);
};
var _enterDeep=enterDeep;
enterDeep=function(){
  var first=!P.enteredDeep;
  _enterDeep();
  if(first)setTimeout(function(){sceneOnce("deep",[
    {who:"The Listening Deep",text:"This is not a place. It is the inside of a name — and the name has begun to answer to itself."},
    {who:"Wren Halloway",text:"Undercroft rules don't cover this, captain. New rules: we watch everything, and we leave together."},
    {who:"Maren Quill",text:"The Umbral Orb sleeps north. And below this place... there's a Heart to it. I can feel the chart ending. We'll draw the rest as we go."}])},800);
};
var _fadeRest=fadeRest;
fadeRest=function(){
  _fadeRest();
  if(P.gotTideOrb&&!P.q.dream){
    P.q.dream=1;
    setTimeout(function(){whenDialogueFree(function(){playScene([
      {who:"A dream, at the Drowned Bell",text:"You dream of a bell the size of a harbor, ringing under black water. Each toll is a note. G. The bell. The one below G. Something vast turns over in its sleep — not waking. Listening."},
      {who:"Mother Hessa",text:"You were humming in your sleep, captain. In G. Eat something. And whatever that Orb is dreaming, don't you go dreaming it back."}])})},1900);
  }
};
/* objective & location labels for the new world */
var _updateObjective=updateObjective;
updateObjective=function(){
  _updateObjective();
  var q=P.q;
  if(q.finale)
    setObjective("The three notes are answered and <b>Leviathan</b> is listening back. The chart is wide open — Whisperwood, Gull's Rest, every shore. Sail on, captain.");
  else if(q.bossDefeated)
    setObjective("The <b>Warden</b> is silent. Lay the <b>three notes</b> — Tide, Gale, Umbral — before the <b>shrine stones</b> in Gulvane.");
  else if(q.notesDone)
    setObjective("The <b>Drowned Bell Warden</b> is awake. Ring true, captain — together.");
  else if(P.enteredDeep||q.enteredHeart)
    setObjective("Below the <b>Listening Deep</b> lies its <b>Heart</b>: three note stones — <b>G</b> (Tide), <b>the bell</b> (Gale), <b>below G</b> (Umbral) — rung in that order.");
  else if(q.msg===1)
    setObjective("Deliver <b>Sefra's letter</b> to <b>Ilya Marrow</b> on Gulvane's south beach.");
  else if(q.bram===1)
    setObjective("<b>Pinewatch:</b> drive off <b>3 mossbacks</b> in the Whisperwood for Bram Alder ("+q.bramKills+" / 3).");
  else if(q.bounty===1)
    setObjective("<b>Watch bounty:</b> clear <b>4 beach Tideclamps</b> for Watchman Rook ("+q.bountyKills+" / 4).");
};
var _updatePrompt=updatePrompt;
updatePrompt=function(){
  _updatePrompt();
  var label=null;
  if(P.map==="root")label="The Root Hollow";
  else if(P.map==="heart")label="The Listening Heart";
  else if(P.map==="world"&&P.mode==="foot"){
    if(dist(P.x,P.y,14,64)<9)label="Gull's Rest";
    else if(P.y<10.5&&P.x>8&&P.x<104&&!(P.x>41&&P.x<48))label="The Whisperwood";
    else if(dist(P.x,P.y,18,6)<7)label="Pinewatch Camp";
  }
  if(label&&label!==lastLabel){lastLabel=label;if($("location"))$("location").textContent=label}
};

/* ---------- deeper dialogue: choices, quests, relationships ---------- */
var _talkTo=talkTo;
function faceNpc(n){
  var dx=P.x-n.x,dy=P.y-n.y;
  n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
  n.wait=Math.max(n.wait,2.5);
  P.q.talk[n.name]=(P.q.talk[n.name]||0)+1;
  return P.q.talk[n.name];
}
function shopOf(n){
  if(n.action==="inn")openShop("inn");
  else if(n.action==="workshop")openShop("workshop");
  else if(n.action&&n.action.indexOf("shop:")===0)openShop(n.action.slice(5));
}
function say(n,title,lines,thenShop){
  showDialogue(title||(n.name+(n.role?" — "+n.role:"")),lines,thenShop?function(){shopOf(n)}:null);
}
talkTo=function(n){
  var count=faceNpc(n),q=P.q,name=n.name;
  /* --- crew --- */
  if(name==="Wren Halloway"){
    var stage=q.finale?["The deep hums in tune and Tomas cried into a boiler. Best voyage ever, captain. And we're just getting started — other shores, other charts. Together, as always."]:
      q.bossDefeated?["We silenced a bell the size of a house, captain. Take me home and let me watch you lay those notes on the shrine. I want to hear Gulvane in tune."]:
      q.enteredHeart?["Three notes, three stones, one very large bell with opinions. I'm with you, captain. Sling's loose, nerve's steady."]:
      P.enteredDeep?["It hums below G down there. I checked. I wish I hadn't. We watch everything, and we leave together — those are the rules now."]:
      P.visitedHollow?["A ring of stones holding a light that isn't in the sea. Because of course it is. Ready when you are, captain."]:
      P.marenJoined?["Maren charts, I sling, you swing. Three of us, one ship, and the whole darkening sea. I like our odds better already."]:
      P.gotTideOrb?["That Orb hums in G, captain. I checked. Twice. Let's get it home before the deep starts humming back."]:
      P.enteredDungeon?["Undercroft rules: I watch the dark corners, you watch the floor, we both pretend the wraiths aren't whispering."]:
      P.visitedIsland?["Standing stones, an open door, and something humming underneath. Sothmere, just like the chart said. Only quieter. And worse."]:
      ["Gullwing's still floating, town's still standing, and I only had to chase two gulls off your hat. Good start.",
       "Sothmere's southwest, under the standing stones. Split what we earn, put the rest toward her refit. I'll keep the sling loose and the chart dry."];
    if(count%3===1&&!q.finale){
      showDialogue("Wren Halloway — your crew",stage,function(){
        showChoices("Wren Halloway","She falls in beside you, the way she has since you were both knee-high. “So, captain. Honestly — how are we doing?”",[
          {label:"“Better than the chart promised.”",effect:function(){aff(name,2);return["“Ha. The chart promised crabs and debt.” She bumps your shoulder with hers. “We're doing alright, aren't we?”"]}},
          {label:"“Ask me when the deep stops humming.”",effect:function(){aff(name,1);return["“Fair. I'll ask again at the next shore.” A pause. “And the one after that.”"]}},
          {label:"“You tell me, scout.”",effect:function(){aff(name,2);return["“Crew's fed, ship's floating, captain's alive. By Gullwing standards?” She grins. “We're thriving.”"]}}]);
      });
    }else say(n,"Wren Halloway — your crew",stage);
    return;
  }
  if(name==="Maren Quill"){
    if(!P.marenJoined){
      playScene([
        {who:"Maren Quill",text:"Mind the step. Maren Quill — I keep the east light, and I chart the water it can't reach. You're the Gullwing's captain. The lanterns gave you away; Tomas's work, I'd know it anywhere."},
        {who:"Maren Quill",text:"Sothmere hums in G, Vharune's bells ring under water, and south of everything there's a ring of stones holding a light the sea won't reflect. I've charted all of it and sailed none of it. A keeper stays. That's the rule."},
        {who:"Maren Quill",text:"...It was the rule. Take me with you, captain, and I'll chart it from the deck instead of the tower.",choice:[
          {label:"“Welcome aboard, keeper. The chart's yours.”",effect:function(){aff(name,2);return["“Then the east light keeps itself tonight.” She shoulders a satchel already packed — she was always going to say yes. “Lead on, captain.”"]}},
          {label:"Wren: “We could use someone who reads weather like print.”",effect:function(){aff(name,2);aff("Wren Halloway",1);return["Maren looks at Wren, then at you, and something in her face unlocks. “A crew that asks together. Alright. Alright, I'm yours.”"]}},
          {label:"“Are you sure? The dark water is only dark until it isn't.”",effect:function(){aff(name,1);return["“Captain, I've watched that water for eleven years. I'm sure the way the tide is sure.” She picks up her lantern. “Let's go and see.”"]}}]}],
        function(){
          P.marenJoined=true;placeFollowers();SFX.level();
          toast("MAREN QUILL JOINS THE CREW","Chart-maker and lantern-keeper. The party is three now.",5200);
          gainXp(10,P.x,P.y);updateObjective();updateHUD();
        });
      return;
    }
    var mstage=q.finale?["I've started a new chart, captain. First entry: 'Gulvane, in tune.' Second entry is blank, and for the first time in my life, blank feels like an invitation."]:
      q.bossDefeated?["The Warden's silence is the loudest thing I've ever charted. Home, captain. The shrine is waiting."]:
      P.visitedHollow?["The Crown's light doesn't reflect, captain. Whatever's through it, my charts end at the stones. After that we draw as we go."]:
      P.visitedVharune?["Vharune's bells, the Choir below, and the Crown south past the current. My chart is finally earning its ink."]:
      ["East light behind us, dark water ahead. This is the part of the chart I drew from the tower. I'd rather draw it from here."];
    if(count%3===2){
      showDialogue("Maren Quill — your crew",mstage,function(){
        showChoices("Maren Quill","She turns her chart so you can see: coastlines in a careful hand, and past them, honest blank. “What do we write in the blank, captain?”",[
          {label:"“Whatever we find. Together.”",effect:function(){aff(name,2);return["“Together.” She writes it, small, in the margin. “There. Now it's a chart.”"]}},
          {label:"“'Here be listening.'”",effect:function(){aff(name,1);return["A startled laugh. “The old chartmakers wrote 'here be monsters.' Ours is more accurate.”"]}},
          {label:"“Leave it blank a little longer.”",effect:function(){aff(name,1);return["“A keeper after my own heart.” She rolls the chart with care. “Blank, then. For now.”"]}}]);
      });
    }else say(n,"Maren Quill — your crew",mstage);
    return;
  }
  /* --- quest-givers & meaningful interactions --- */
  if(name==="Sefra Marrow"){
    if(q.msg===0){
      showDialogue("Sefra Marrow — Stores · Vharune",[
        "Sefra Marrow. My nephew Ilya sails out of Gulvane — between ships, last I heard, which in this family means trouble with good posture.",
        "I've a letter for him and no patience for the mail packet. You're sailing that way, captain. Will you carry it?"],function(){
        showChoices("Sefra Marrow","She holds out a letter sealed with blue wax, addressed in a hand that brooks no argument.",[
          {label:"“I'll put it in his hands myself.”",effect:function(){
            q.msg=1;P.inv.letter=1;aff(name,1);updateObjective();updateHUD();
            return["“Good. Tell him Vharune remembers him, even if he pretends otherwise.” She softens, briefly. “And captain — thank you.”"]}},
          {label:"“What's in it?”",effect:function(){aff(name,1);return["“Family business, which is to say: love, itemized.” She presses it into your hand anyway. “Gulvane, south beach. He'll be watching the water.”"]}},
          {label:"“Not this voyage, Sefra.”",effect:function(){return["“Hmph. Honest, at least.” She tucks the letter away. “It'll keep. So will he, probably. Ask me again when your conscience itches.”"]}}],
          function(){shopOf(n)});
      });
      return;
    }
    if(q.msg===2){
      q.msg=3;P.inv.elixir++;aff(name,2);gainXp(15,P.x,P.y);updateHUD();
      say(n,null,["He read it? In front of you? ...Well. The boy has his mother's spine after all, it just needed reminding.",
        "Take this elixir, captain, and my thanks. Family is a harbor you can always sail back to — somebody has to keep the light on. That's me. That's always been me."],true);
      return;
    }
    say(n,null,q.msg===1?["That letter still in your satchel? Ilya's on Gulvane's south beach, watching water like it owes him money."]:
      ["Stores are mine: rope, oil, salt pork, and gossip at no extra charge. What'll it be, captain?"],true);
    return;
  }
  if(name==="Ilya Marrow"){
    if(q.msg===1&&P.inv.letter>0){
      playScene([
        {who:"Ilya Marrow",text:"Captain. You're a long way from— wait. That seal. Blue wax. That's Aunt Sefra's hand."},
        {who:"Ilya Marrow",text:"“Ilya. Vharune remembers you. The foundry needs hands that know rope. Come home or write why not. — S.” ...She never did waste words.",choice:[
          {label:"“She keeps the light on for you, Ilya.”",effect:function(){aff(name,2);return["He looks at the water a long moment. “Then maybe it's time I sailed toward it instead of away.” He presses gold into your hand. “For the carrying, captain. And the saying.”"]}},
          {label:"“Family's a harbor, she said.”",effect:function(){aff(name,2);return["“A harbor.” He laughs, surprised and not unhappy. “She would say that. Tell her... tell her I'm coming to see the bells.” Gold changes hands. “For your trouble.”"]}},
          {label:"Say nothing. Let him read it twice.",effect:function(){aff(name,1);return["He reads it twice. The gulls mind their business. “Right,” he says at last. “Right. Thank you, captain.”"]}}]}],
        function(){
          q.msg=2;P.inv.letter=0;gainGold(60,P.x,P.y);gainXp(15,P.x,P.y);
          aff("Sefra Marrow",1);updateObjective();updateHUD();
          toast("Letter delivered","Sefra will want to hear how he took it.",4600);
        });
      return;
    }
    say(n,null,q.msg>=2?["I wrote back. Three pages. Aunt Sefra will pretend it's too short and keep it by her bed. Next packet, I sail for Vharune — the bells need hands that know rope."]:
      ["Between ships, me. Last captain sailed for the far biomes and sent back one letter. No return address. Just a drawing of an eye.",
       "Your Gullwing could make Sothmere easy. Further than that? Crew, boiler, and gear that can argue with whatever lives out there."]);
    return;
  }
  if(name==="Bram Alder"){
    if(q.bram===0){
      showDialogue("Bram Alder — Ranger · Pinewatch Camp",n.lines,function(){
        showChoices("Bram Alder","He nods toward the trees, where something large is moving with more confidence than grace. “Mossbacks, captain. Three of them have the trail. Drive them off and the Whisperwood owes you.”",[
          {label:"“Consider the trail cleared.”",effect:function(){
            q.bram=1;q.bramKills=0;aff(name,1);updateObjective();
            return["“Good. They telegraph their charge — dashed line in the dirt, honest as print. Sidestep, then argue.” He almost smiles. “I'll have something for you after.”"]}},
          {label:"“What do mossbacks want?”",effect:function(){aff(name,1);return["“The trail, the camp, and once, my hat.” He touches the brim. “We renegotiated. Drive off three and I'll cut you a staff from the heartwood.”"]}},
          {label:"“Another day, ranger.”",effect:function(){return["“Trail'll keep. Mossbacks too, unfortunately.” He returns to sharpening. “Fire's yours if you need it.”"]}}]);
      });
      return;
    }
    if(q.bram===1&&q.bramKills>=3){
      q.bram=2;P.ownedGear.galewood=true;aff(name,2);gainXp(20,P.x,P.y);updateObjective();
      say(n,null,["Three mossbacks, driven off fair. The Whisperwood breathes easier, and so do I.",
        "Galewood staff, heartwood, sockets grown like knots. It's yours, captain. Plant something back someday — that's the only rent the forest charges."]);
      toast("Galewood Staff acquired","Equip it from MENU → GEAR.",5200);
      return;
    }
    say(n,null,q.bram===1?["Mossbacks still on the trail, captain ("+q.bramKills+" / 3). Dashed line means charge. Sidestep, then argue."]:
      q.enteredRoot?["You came out of the Root Hollow humming green. The forest approves of you, which is rarer than you'd think. Fire's yours anytime."]:
      ["Trail's clear, camp's quiet, forest's minding itself. A good day in the Whisperwood, captain."]);
    return;
  }
  if(name==="Watchman Rook"){
    if(q.bounty!==1){
      showDialogue("Watchman Rook — Town watch",[
        "Beach is south, traveler — straight down the main street. Tideclamps nest past the signpost: spray like a fire hose and claws like dock shears.",
        "Watch pays a bounty on beach Tideclamps, captain. Four of them, ◆90. Keeps the sand safe for Fenna's morning walkers."],function(){
        showChoices("Watchman Rook","He holds out a bounty chit, already signed. The watch has faith in you, or a quota.",[
          {label:"“Four crabs. Consider it done.”",effect:function(){
            q.bounty=1;q.bountyKills=0;aff(name,1);updateObjective();
            return["“Good. Spray first, clamp second — keep moving and mind the telegraph. Report back here.”"]}},
          {label:"“◆90 for four Tideclamps? Generous.”",effect:function(){aff(name,1);return["“Town's feeling flush and the crabs are feeling bold. Take the chit, captain.” He presses it on you. “Four. Beach only.”"]}},
          {label:"“Not today, Rook.”",effect:function(){return["“Fair enough. Chit's here when the crabs annoy you personally. They will.”"]}}]);
      });
      return;
    }
    if(q.bountyKills>=4){
      q.bounty=0;q.bountyDone++;gainGold(90,P.x,P.y);gainXp(12,P.x,P.y);aff(name,1);updateObjective();
      say(n,null,["Four beach Tideclamps, counted and confirmed. ◆90, captain, and the watch's thanks.",
        q.bountyDone>1?"At this rate I'll just put you on retainer.":"Fenna's walkers send their regards. Chit's here again whenever the crabs regroup."]);
      return;
    }
    say(n,null,["Bounty stands at "+q.bountyKills+" / 4 beach Tideclamps, captain. South beach, past the signpost. Mind the spray."]);
    return;
  }
  if(name==="Mother Vess"){
    if(q.herbs===0){
      showDialogue("Mother Vess — Herb-wife",n.lines,function(){
        showChoices("Mother Vess","She holds up a bundle of bitter herbs, already tied. “My garden's short this season, captain. Three bundles of bitter herb and I'll make it worth your while.”",[
          {label:"“Three bundles. I'll keep an eye out.”",effect:function(){
            q.herbs=1;aff(name,1);
            return["“They grow by garden walls and in damp corners. Ondine sells them too, but where's the romance in that?”"]}},
          {label:"Hand over herbs now ("+P.inv.herb+" in satchel)",effect:function(){
            if(P.inv.herb>=3){
              P.inv.herb-=3;q.herbs=2;gainGold(70,P.x,P.y);P.inv.tonic+=2;aff(name,2);updateHUD();
              return["“Well now. A captain who carries herbs.” She counts out gold and two tonics. “The garden thanks you. So does the inn, though Hessa won't say it.”"];
            }
            q.herbs=1;return["“Not quite three, love. Garden walls and damp corners — or Ondine, if you're in a hurry.”"];
          }},
          {label:"“Another day, Mother Vess.”",effect:function(){return["“The garden keeps, captain. So do I.”"]}}]);
      });
      return;
    }
    if(q.herbs===1&&P.inv.herb>=3){
      P.inv.herb-=3;q.herbs=2;gainGold(70,P.x,P.y);P.inv.tonic+=2;aff(name,2);updateHUD();
      say(n,null,["Three bundles, bitter as promised. ◆70 and two tonics, captain — and my thanks. Eat well, sleep at the inn, and don't slot an Orb that hums louder than the others."]);
      return;
    }
    say(n,null,q.herbs===1?["Three bundles of bitter herb, captain. Garden walls, damp corners, or Ondine's shelves."]:
      ["Herbs for the inn, roots for Ondine, and a little something for Ysolt that we don't discuss. The garden gives what the town needs."]);
    return;
  }
  if(name==="Anselm Rye"){
    say(n,null,q.bellsDone?["You rang them true — low, high, middle. The Choirblade is yours and the wraiths down there have gone... companionable. Vharune thanks you, captain.",
        "Bell-metal's on the racks if you want more of the song."]:
      ["Anselm Rye. We cast bells on Vharune — harbor bells, ship bells, and the other kind. The kind that ring under water, for whatever listens down there.",
       "Below the south cliff is the Sunken Choir, where the old bells went. Three bells still hang there — low, high, middle, like the tide coming in. Ring them true and the sealed coffer opens. Pip will tell you the same, at greater length."],true);
    return;
  }
  if(name==="Pip Rye"){
    if(count===1){
      showDialogue("Pip Rye — Bell apprentice · Vharune",n.lines,function(){
        showChoices("Pip Rye","Pip glances at the foundry door, then back at you, vibrating slightly.",[
          {label:"“Low, high, middle. I'll ring them true, Pip.”",effect:function(){aff(name,2);return["“Really? REALLY?” Pip does a small, unauthorized dance. “Tell the bells Pip sent you. Tell them I'll be down when I'm grown.”"]}},
          {label:"“What answers, do you think?”",effect:function(){aff(name,1);return["“Something that likes music.” Pip says it like it's obvious. “Everything down there is just... listening for the right order.”"]}},
          {label:"“Anselm's right to keep you up here. For now.”",effect:function(){return["“For NOW,” Pip agrees, seizing the loophole. “Low, high, middle, captain. Don't forget.”"]}}]);
      });
    }else say(n,null,q.bellsDone?["YOU RANG THEM. Anselm heard it in the foundry and went quiet for a whole minute. A WHOLE minute, captain."]:
      ["Low, high, middle. Like the tide coming in. I practice on the hand-bells when Anselm's not looking."]);
    return;
  }
  if(name==="Sister Lowtide"){
    if(count===1){
      showDialogue("Sister Lowtide — Hermit · Gull's Rest",n.lines,function(){
        showChoices("Sister Lowtide","The gulls settle. The quiet here is a physical thing, like warm sand.",[
          {label:"Sit a while in the quiet.",effect:function(){
            aff(name,2);var s=stats();P.hp=Math.min(s.maxHp,P.hp+14);P.mp=s.maxMp;updateHUD();SFX.heal();
            return["You sit. The tide does its work. Something in your shoulders unknots that you didn't know was knotted. (+14 HP, MP restored.)","“There,” says Sister Lowtide. “The quiet suits you after all.”"]}},
          {label:"“Why no bell here?”",effect:function(){aff(name,1);return["“Every other shore rings at the deep. This one just... listens, kindly.” She pours tea from nowhere. “The deep seems to appreciate the variety.”"]}},
          {label:"Offer a spiral shell ("+P.inv.shell+" in satchel)",effect:function(){
            if(P.inv.shell>0){P.inv.shell--;P.inv.starfruit+=2;aff(name,2);updateHUD();
              return["“A perfect spiral.” She holds it to the light like a jewel. “Starfruit, captain, from my one tree. Fair trade for beauty.”"];}
            return["“No shell, no matter. The beach provides, when it feels like it. So do I.”"];
          }}]);
      });
    }else say(n,null,q.finale?["The hum is in tune, the gulls are smug, and my quiet is intact. You did well, Gullwing crew. The deep appreciates variety — and visitors who listen kindly."]:
      ["The gulls said you'd come back. They exaggerate everything else, but visitors they get right. Tea?"]);
    return;
  }
  if(name==="Old Pell"&&( !P.gotTideOrb||P.pellOrbSeen)){
    showDialogue("Old Pell — Fisherman",[
      "Hush. They're listening under the hulls again. ...Ah, it's you. Sit a spell, the fish don't mind company.",
      q.finale?"And listen to that hum, captain. In tune. Sixty years I waited to hear the deep sing in key.":"Sixty years I've fished this harbor. Sailors call the deep itself Leviathan — a name for the dark water, or a creature the dark water hides. Lately, it's been paying attention."],function(){
      showChoices("Old Pell","He holds out a spare line, baited and hopeful. “Cast one with me, captain? The harbor provides, or it doesn't, and either way we learn something.”",[
        {label:"Cast a line beside him.",effect:function(){
          q.fish++;aff(name,1);
          var r=Math.random();
          if(r<.4){P.inv.shell++;updateHUD();return["A tug, a flash — a perfect spiral shell, hauled up like treasure. “The harbor provides,” Pell says, deeply satisfied. (+1 Spiral Shell)"];}
          if(r<.7){gainGold(18,P.x,P.y);return["Something heavy... a barnacled purse, coins still good. “Tide tax, refunded.” Pell cackles. (+◆18)"];}
          return["Nothing but ripples and a gull with opinions. “The harbor teaches patience,” Pell says. “Cheaper than the inn, anyway.”"];
        }},
        {label:"“What does Leviathan want, Pell?”",effect:function(){aff(name,1);return["“Want?” He considers the water. “To be listened to, maybe. Same as anyone. Same as the bells, same as the stones. We're all just ringing at each other, captain.”"]}},
        {label:"“Another time. The tide waits for no captain.”",effect:function(){return["“It waits for me,” Pell says comfortably. “Sixty years, it waits. Go on, then.”"]}}]);
    });
    return;
  }
  if(name==="Anke Sorrel"){
    showDialogue("Anke Sorrel — Widow of the harbor",[
      "I walk the fountain every morning. My husband carved that serpent, you know. Said he dreamed it first, then had to make it stop following him around.",
      q.finale?"And now the fountain hums in tune with the harbor. He'd have loved that. He always said the town was an instrument waiting for someone to tune it.":"He was a good man. Most of what's under this town is good, too, I think. Just old. Old things dream loudly, that's all."],function(){
      showChoices("Anke Sorrel","Coins glint under the fountain's clear water — wishes, mostly for safe returns.",[
        {label:"Toss a coin for a safe return. (◆1)",effect:function(){
          if(P.gold<1)return["Your pockets are empty, but Anke nods as if the wish counted double for that."];
          P.gold--;q.wishes++;aff(name,1);updateHUD();
          var s=stats();P.hp=Math.min(s.maxHp,P.hp+6);updateHUD();
          return["The coin turns once in the clear water and settles among the others. Anke smiles like she heard something. “Safe returns, captain.” (+6 HP)"];
        }},
        {label:"“Tell me about him. The carver.”",effect:function(){aff(name,2);return["“He dreamed the serpent three nights running, then carved it in a week, whistling in G.” Her eyes are bright and entirely dry. “Thank you for asking, captain. People mostly ask about the fountain.”"]}},
        {label:"Listen to the fountain a moment.",effect:function(){aff(name,1);return["Water, stone, and under it the slow hum of the town keeping time. Anke walks her circle. Some rituals are just love with a route."]}}]);
    });
    return;
  }
  if(name==="Fenna Moss"){
    if(q.fenna===0){
      showDialogue("Fenna Moss — Market stall",n.lines,function(){
        showChoices("Fenna Moss","She holds out two things: a harbor loaf, still warm, and a dried fish of formidable character. “Taste test, captain. Honest opinion.”",[
          {label:"The loaf, obviously.",effect:function(){q.fenna=1;P.inv.bread++;aff(name,1);updateHUD();
            return["“Correct answer.” She wraps the loaf for your satchel. “Bread's fresh, apples are honest, and you, captain, have taste.” (+1 Harbor Loaf)"]}},
          {label:"The dried fish. For science.",effect:function(){q.fenna=1;aff(name,2);var s=stats();P.hp=Math.min(s.maxHp,P.hp+9);updateHUD();
            return["It is... an acquired taste, acquiring you back. Fenna applauds. “BRAVE. The stall respects bravery.” (+9 HP, somehow)"]}},
          {label:"“What's the catch, Fenna?”",effect:function(){q.fenna=1;aff(name,1);return["“The catch is you tell the harbor Fenna Moss feeds captains.” She winks. “Inn north, arms south, beach straight down. Mind the crabs.”"]}}]);
      });
    }else say(n,null,["Bread's fresh, apples are honest, and the dried fish has a following now. Your fault, captain.",
      P.gotTideOrb?"Heard about Sothmere. The whole market has. You're famous, which in Gulvane means people will try to feed you.":"Beach straight down the main street. The crabs down there have opinions."]);
    return;
  }
  if(name==="Joss Tallow"){
    if(q.joss===0){
      showDialogue("Joss Tallow — Dockhand",n.lines,function(){
        showChoices("Joss Tallow","He shifts the crate on his shoulder. It is clearly heavier than he is letting on.",[
          {label:"Take the other end of the crate.",effect:function(){q.joss=1;P.inv.gear++;aff(name,2);updateHUD();
            return["Together, it's nothing. At the Steamworks door Joss digs in his pocket: “Spare Brass Gear. Tomas fits these into refits — ◆20 of work. Yours, captain.” (+1 Brass Gear)"]}},
          {label:"“Where's the Gullwing moored, Joss?”",effect:function(){q.joss=1;aff(name,1);return["“End of the pier, east side, bow to open water. Sothmere's southwest — standing stones, can't miss them, even if you'd like to.”"]}},
          {label:"Let him work. Dockhands have pride.",effect:function(){q.joss=1;return["He nods, appreciating the understanding, and hefts the crate away whistling in G. Everyone in this town whistles in G lately."]}}]);
      });
    }else say(n,null,["Can't stop long — Vane wants these fittings before the tide turns. Everything in this town runs on steam and somebody's back.",
      P.shipTier>=3?"Saw the Gullwing come in with that Mk II singing. Tomas cried. Don't tell him I said so.":"Your Gullwing's at the end of the pier, east side. She'll be a fine ship when Tomas is done with her."]);
    return;
  }
  if(name==="Sef the Lamplighter"){
    if(q.sef===0){
      showDialogue("Sef the Lamplighter",n.lines,function(){
        showChoices("Sef the Lamplighter","He trims a lamp with the care of a man defusing something. “Harbor wall lamps never go dark, captain. Never. Ask me why, or help me check this one.”",[
          {label:"Help check the lamp.",effect:function(){q.sef=1;aff(name,2);
            return["You hold the ladder; he trims, oils, and coaxes. The flame stands up straight and proud. “There. Things that swim up to look at the town will have to look at a light first.”"]}},
          {label:"“Why never dark, Sef?”",effect:function(){q.sef=1;aff(name,1);return["“Because the dark out there is listening, and a lit lamp is the town saying: we hear you, and we're awake.” He shrugs. “Also, grandfather would haunt me.”"]}},
          {label:"“The deep hums in G now. Heard it?”",effect:function(){q.sef=1;aff(name,1);return["“Every lamp on the wall hums with it, captain. Glass and flame, keeping time.” He looks out at the water. “We keep the light. It keeps the note. Fair arrangement.”"]}}]);
      });
    }else say(n,null,["Lamps lit by dusk, lamps out by dawn, and never a one left dark on the harbor wall.",
      q.finale?"And now they hum in tune with the harbor. Prettiest sound on my whole route, captain.":"Mind you don't blow any out."]);
    return;
  }
  if(name==="The Listener"){
    var lstage=q.finale?["...You hear it too, then. Not waking. Not sleeping. Listening back. Sail on, little sword-bearer — there are other shores, and the chart is only beginning to be drawn."]:
      q.bossDefeated?["The Warden's bell is silent and the three notes are in your satchel, humming their braid. Lay them before the shrine stones, little sword-bearer. Let Gulvane hear itself in tune."]:
      P.enteredDeep?["You have been inside the name, and come back with your own still attached. The Heart below it keeps the Warden's time. Three notes, rung true: G, the bell, the one below G."]:
      P.gotTideOrb?["The Tide Orb hums in G in your satchel, and the deep has begun, very faintly, to hum back. Grow strong. Mend your ship. Gather the other notes — the bell, and the one below G."]:
      n.lines;
    say(n,null,lstage);
    return;
  }
  if(name==="Corvath Ironhand"&&P.ownedGear.bellblade&&!q.corvathBell){
    q.corvathBell=true;aff(name,1);
    say(n,null,["That blade— bell-metal, choir-cast, three sockets. You rang the Sunken Choir's bells true, didn't you.",
      "Hm. Everything I forge is honest steel. That thing is honest music. Don't bring me anything that hums, I said. Apparently I should have specified."],true);
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb("storm")&&!q.ysoltStorm){
    q.ysoltStorm=true;aff(name,1);
    say(n,null,["The Storm Orb. I sold it to you and I still flinch when you walk in with it. The sky argues through that stone, captain — aim the argument carefully.",
      "And if it ever dreams of lightning that hasn't happened yet... come to me before you answer it."],true);
    return;
  }
  if(name==="Ysolt the Pale"&&hasOrb("verdant")&&!q.ysoltVerdant){
    q.ysoltVerdant=true;aff(name,1);
    say(n,null,["Verdant. The Root Hollow's green heart. Bram Alder will have told you to plant something back — he tells everyone, and he's right, which is the annoying part.",
      "Thornlash roots what it strikes. Even wraiths. Even, I suspect, regrets."],true);
    return;
  }
  if(name==="Tomas Vane"&&P.heartDelivered&&(P.marenJoined||P.visitedVharune)){
    say(n,null,[
      P.marenJoined?"Maren Quill, aboard the Gullwing. The east light's keeper, sailing at last. That Brass Heart hums happier with a full crew, captain — machinery notices these things.":"Vharune! Bell-metal and black water. Anselm Rye still owes me a gear from the winter of— never mind. The Gullwing brought you home, that's the headline.",
      shipCapabilities()],true);
    return;
  }
  if(name==="Mother Hessa"&&P.faints===0){
    say(n,null,[
      q.finale?"The harbor feast is still being talked about, captain. You tuned the town. Sit, eat — heroes get seconds at the Drowned Bell, that's house law now.":
      P.gotTideOrb?"Back from Sothmere with that Orb humming in your satchel. Wren told me everything over broth. Beds are made, captain — rest before the deep talks you into anything else.":
      "Well now — the Gullwing's new captain. Come in, come in. The Drowned Bell has beds, broth, and a roof that only leaks where it means to.",
      "And mind you don't go listening at the harbor wall after dark. Some guests swear there's a bell under the water. I tell them it's the tide in the pilings. Mostly I believe that."],true);
    return;
  }
  if(name==="Ondine Pell"&&P.inv.shell>=3){
    showDialogue("Ondine Pell — Salt & Remedy",["Three spiral shells, captain? The beach has been generous. I pay ◆25 each, or ◆90 for the three together — call it a collector's premium."],function(){
      showChoices("Ondine Pell","She lines the shells up by size, then by mood.",[
        {label:"“◆90 for the three. Done.”",effect:function(){P.inv.shell-=3;gainGold(90,P.x,P.y);aff(name,1);updateHUD();
          return["“Pleasure doing business with a captain who knows a spiral when they see one.”"]}},
        {label:"“I'll keep them a while. They're pretty.”",effect:function(){aff(name,1);return["“They are, aren't they.” She sighs happily. “Come back when pretty turns into profit.”"]}}],
        function(){shopOf(n)});
    });
    return;
  }
  if(name==="Ivo Pell"){
    say(n,null,q.msg>=2?["Grandfather Pell wrote that Ilya's coming home to Vharune. The whole island's pretending not to be pleased. You did that, captain."]:
      ["Nets, sails, and other people's luck — I mend all three. Old Pell in Gulvane is my grandfather. He says the deep hums in G now. Out here it always did.",
       q.bellsDone?"And the Choir bells rang true — heard it through the cliff, clear as Sunday.":"Crabs on the south grass, wraiths in the Choir, and a light in the Crown stones that isn't in the sea. Vharune has everything, captain."]);
    return;
  }
  _talkTo(n);
};

/* ---------- journal & save tab ---------- */
var tabsEl=document.querySelector(".tabs");
if(tabsEl){
  var jt=document.createElement("button");
  jt.className="tab";jt.dataset.tab="journal";jt.textContent="JOURNAL & SAVE";
  tabsEl.appendChild(jt);
  jt.addEventListener("click",function(){audio();SFX.blip();openMenu("journal")});
}
function hearts(n){
  var out="";for(var i=0;i<5;i++)out+=i<Math.min(5,n)?"♥":"♡";return out;
}
function renderJournal(body){
  var q=P.q,html="";
  var story=[];
  story.push("Inherited the <b>Gullwing</b> — hull, debts, tired boiler — and a chart with Sothmere circled.");
  if(P.visitedIsland)story.push("Landed on <b>Sothmere Isle</b>, under the standing stones.");
  if(P.gotTideOrb)story.push("Took the <b>Tide Orb</b> from the Drowned Undercroft. It hums in G.");
  if(P.heartDelivered)story.push("Tomas fitted the <b>Brass Heart</b> into the Gullwing's boiler.");
  if(P.shipTier>=1)story.push("Refit I: <b>Storm Lantern Array</b> — dark water readable, Lantern Rock in reach.");
  if(P.marenJoined)story.push("<b>Maren Quill</b>, keeper of the east light, joined the crew.");
  if(P.shipTier>=2)story.push("Refit II: <b>Long-Range Fuel Tanks</b> — Vharune in range.");
  if(P.visitedVharune)story.push("Made port at <b>Vharune</b>, the bell-foundry village.");
  if(q.bellsDone)story.push("Rang the <b>Three Bells</b> of the Sunken Choir true — low, high, middle.");
  if(hasOrb("gale"))story.push("Claimed the <b>Gale Orb</b>, the bell note.");
  if(P.shipTier>=3)story.push("Refit III: <b>Boiler Mk II</b> — strong enough for the Hollow Crown's current.");
  if(P.visitedHollow)story.push("Stood in the <b>Hollow Crown</b>'s ring of unreflected light.");
  if(P.enteredDeep)story.push("Stepped into the <b>Listening Deep</b> — the inside of a name.");
  if(hasOrb("umbral"))story.push("Took the <b>Umbral Orb</b>, the note below G.");
  if(q.enteredRoot)story.push("Descended into the <b>Root Hollow</b> under the Whisperwood.");
  if(hasOrb("verdant"))story.push("Claimed the <b>Verdant Orb</b>, humming green.");
  if(q.visitedGull)story.push("Rested at <b>Gull's Rest</b> with Sister Lowtide and forty gulls.");
  if(q.bossDefeated)story.push("Silenced the <b>Drowned Bell Warden</b> in the Listening Heart.");
  if(q.finale)story.push("Laid the <b>three notes</b> before Gulvane's shrine. Leviathan is listening back.");
  html+='<div class="slotlabel">The voyage so far</div>';
  story.forEach(function(s){html+='<div class="heartRow"><span>'+s+'</span></div>'});
  html+='<div class="slotlabel">Undertakings</div>';
  var quests=[];
  if(q.msg===1)quests.push("Deliver Sefra's letter to Ilya Marrow (Gulvane, south beach).");
  if(q.msg===2)quests.push("Tell Sefra how Ilya took the letter (Vharune).");
  if(q.bram===1)quests.push("Drive off 3 mossbacks for Bram Alder ("+q.bramKills+" / 3).");
  if(q.bounty===1)quests.push("Watch bounty: 4 beach Tideclamps ("+q.bountyKills+" / 4).");
  if(q.herbs===1)quests.push("Bring Mother Vess 3 bitter herbs.");
  if(!q.bellsDone&&P.visitedVharune)quests.push("Ring the Three Bells of the Sunken Choir — low, high, middle.");
  if(!q.finale&&q.bossDefeated)quests.push("Lay the three notes before Gulvane's shrine stones.");
  if(!quests.length)quests.push("None pressing. The sea is wide, captain — explore.");
  quests.forEach(function(s){html+='<div class="heartRow"><span>'+s+'</span></div>'});
  html+='<div class="slotlabel">Crew &amp; kin — regard</div>';
  var folk=["Wren Halloway","Maren Quill","Tomas Vane","Ysolt the Pale","Mother Hessa","Old Pell",
    "Bram Alder","Sister Lowtide","Sefra Marrow","Ilya Marrow","Pip Rye","Anke Sorrel","Fenna Moss"];
  var anyAff=false;
  folk.forEach(function(f){
    var a=q.aff[f]||0;if(!a)return;anyAff=true;
    html+='<div class="heartRow"><span>'+f+'</span><b>'+hearts(a)+'</b></div>';
  });
  if(!anyAff)html+='<div class="empty">Talk to people, captain. Regard is earned in conversation.</div>';
  html+='<div class="slotlabel">Save code — keep your voyage</div>'
    +'<p class="flavor" style="margin:0 0 8px">Save files live in the SAVE tab — three slots you can download and re-import, plus this code as a backup. Copy it somewhere safe and paste it back here, in SAVE, or on the title screen to continue exactly where you left off.</p>'
    +'<textarea id="journalSaveBox" class="saveBoxCls" spellcheck="false" aria-label="Save code"></textarea>'
    +'<div class="saveRow"><button class="rowbtn" id="copySave">COPY SAVE CODE</button>'
    +'<button class="rowbtn" id="loadSave">LOAD FROM CODE</button>'
    +'<button class="rowbtn" id="freshSave">REFRESH CODE</button></div>'
    +'<p class="flavor">Loading a code replaces the current voyage. Crew: '+(1+(P.wrenJoined?1:0)+(P.marenJoined?1:0))+' / 4 · Gullwing refit '+P.shipTier+' / 3 · '+shipLocation()+".</p>";
  body.innerHTML=html;
  var box=document.getElementById("journalSaveBox");
  box.value=makeSaveCode();
  document.getElementById("freshSave").addEventListener("click",function(){
    box.value=makeSaveCode();SFX.blip();toast("Fresh save code written");
  });
  document.getElementById("copySave").addEventListener("click",function(){
    box.value=L.makeSaveCode();box.focus();box.select();
    var done=function(){toast("Save code copied","Paste it somewhere safe, captain. It is the whole voyage.")};
    if(navigator.clipboard&&navigator.clipboard.writeText)
      navigator.clipboard.writeText(box.value).then(done,function(){toast("Code selected","Copy it with your keyboard or long-press.")});
    else toast("Code selected","Copy it with your keyboard or long-press.");
  });
  document.getElementById("loadSave").addEventListener("click",function(){
    if(loadSaveCode(box.value)){renderMenu();closeOverlays();}
  });
}
var _renderMenu=renderMenu;
renderMenu=function(){
  if(menuTab==="journal"){renderJournal($("tabBody"));return}
  _renderMenu();
};
/* title-screen continue */
(function(){
  var card=$("startCard");if(!card)return;
  var btn=document.createElement("button");
  btn.id="continueBtn";btn.type="button";btn.textContent="CONTINUE — PASTE A SAVE CODE";
  var wrap=document.createElement("div");wrap.id="continueWrap";
  wrap.innerHTML='<textarea class="saveBoxCls" spellcheck="false" aria-label="Paste your save code" placeholder="Paste your LEV2. save code here"></textarea>'
    +'<div class="saveRow"><button class="rowbtn" id="loadFromTitle">LOAD VOYAGE</button></div>';
  card.appendChild(btn);card.appendChild(wrap);
  btn.addEventListener("click",function(){
    wrap.classList.toggle("show");
    var ta=wrap.querySelector("textarea");if(ta)ta.focus();
  });
  wrap.querySelector("#loadFromTitle").addEventListener("click",function(){
    var code=wrap.querySelector("textarea").value;
    try{
      var data=parseSaveCode(code);
      applySave(data);
      P.started=true;audio();startMusic();
      $("start").classList.add("gone");ensureHUD();
      cam.x=P.x*TILE;cam.y=P.y*TILE;
      setMusicLevel(P.map==="world"?.85:.4);
      updateHUD();updateObjective();
      toast("VOYAGE RESTORED","Welcome back, captain. The Gullwing remembers you.",5600);
      SFX.level();
    }catch(err){
      toast("Couldn't load that code",err.message,6000);SFX.deny();
    }
  });
})();
window.LEVIATHAN={P:P,MAPS:MAPS,makeSaveCode:makeSaveCode,loadSaveCode:loadSaveCode,
  playScene:playScene,version:"wick-expansion-2"};
})();
