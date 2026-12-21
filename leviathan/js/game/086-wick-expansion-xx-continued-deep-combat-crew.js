/* Leviathan game script 086 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XX, continued — Deep combat, crew shore
   leave chapter eleven, crew personal quests tenth chapters,
   the ninth rematch season against the whole rival
   roster, and the twelfth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff20(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed20(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle20(){return L.ngCycle?L.ngCycle():0}
function odessaSettled20(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint20(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined20(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled20();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled20();
}

/* ---------- combat: kinds, the Unsomeday, Twelfth Keeping -- */
var KIND20=L.kind20;
function addKind20(kind,map,x,y,scale){
  var base=(kind==="somedaywraith"||kind==="unsomeday")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="somedaywraith"?290:310)*(scale||1));
  return e;
}
var bossWarnAt20=0;
var _damageEnemy20=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unsomeday"&&!flag("echoesSomedayDone")){
    if(performance.now()-bossWarnAt20>4000){
      bossWarnAt20=performance.now();
      toast("It does not stir",
        "The Unsomeday sleeps until the twelve someday-echoes stand rung in order — five, eleven, three, twelve, seven, two, nine, four, ten, six, one, eight.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy20(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unsomeday"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNSOMEDAY OPENS THE TWELFTH KEEPING":"THE UNSOMEDAY CRACKS LIKE OPAL GLASS",
          frac>0.5?"Someday wraiths answer the twelfth keeping!":"One more breath, captain — finish the twelfth keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#f2a8c8",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind20("somedaywraith","somedayward",14,10,1.3);
          addKind20("somedaywraith","somedayward",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy20=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND20[e.kind]){
    var k=KIND20[e.kind];
    e.dead=e.kind==="unsomeday"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#f2a8c8":"#fdeef4",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"pearlplum":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unsomeday"&&!flag("somedaymereBoss")){
      setFlag("somedaymereBoss");
      aff20("Wren Halloway",3);aff20("Maren Quill",3);aff20("Tova Renn",2);aff20("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff20("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unsomeday",text:"...THE CREW... IS... KEPT AFTER AFTER... IN THE KEPT-AFTER-AFTER SHORE... THE TWELFTH KEEPING... IS... WHOLE..."},
        {who:"The Somedayward Deep",text:"The great nacre of its body cracks along a seam of star-glass, and the inside of the keeping-after-after-after lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, and one new shore kept after after after in nacre ink, in sight of Errata."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next — and in what was kept after after after. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Twenty shores, six berths, one chord, heard eleven times. There is one verse left, little sword-bearer: the Still Water is listening for it, in kept-after-after-after order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Someday Orb, captain, and the Twelfth Keeping Blade — then Mira's kettle, Lumen's kettle, Odile's kettle, Alba's kettle, Berta's kettle, Mabel's kettle, Hazel's kettle, Briar's kettle, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the twentieth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, KEPT AFTER AFTER","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next — and the keeping-after-after-after kept around them, announced in nacre ink.",7600)})},600);
    }
    return;
  }
  _killEnemy20(e);
};
var _castSpell20=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="someday"){_castSpell20();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS[spell];
  if(P.mp<o.mp){toast("Not enough MP for "+o.spell,"Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=1;P.castAnimT=.5;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,64,3.8,1.1,.11,-1.8);
  [392,494,587,784,1046,1318,1568,98,2093,2349].forEach(function(f,i){tone(f,.9,"sine",.1,null,i*.09)});
  var hit=false;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<7.5){
      damageEnemy(e,Math.round(rand(70,84))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#f2a8c8",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(32);restoreMp(15);
  if(L.addCharge)L.addCharge(12);
  toast("THE TWELFTH KEEPING","Everything kept after after after shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unsomeday sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova20={phase:"idle",t:3,x:0,y:0};
var _updateEnemies20=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unsomeday"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesSomedayDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unsomeday"&&e.hp>0&&!flag("echoesSomedayDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies20(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova20.phase="idle";nova20.t=3;return}
  nova20.t-=dt;
  if(nova20.phase==="idle"&&nova20.t<=0){
    nova20.phase="warn";nova20.t=1.15;
    nova20.x=P.x;nova20.y=P.y;
    dmgNumber(nova20.x,nova20.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova20.phase==="warn"&&nova20.t<=0){
    nova20.phase="idle";nova20.t=rand(3.4,4.8);
    spawnBurst(nova20.x,nova20.y-.4,"#f2a8c8",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova20.x,nova20.y)<1.9){
      hurtPlayer(rand(42,52),nova20.x,nova20.y);
      toast("The twelfth keeping lands!","It has your address, captain — kept after after after. Keep moving.");
    }else dmgNumber(nova20.x,nova20.y-1.8,"missed","xp");
  }
};
L.nova20State=function(){return nova20};
var _openChest20=openChest;
openChest=function(c){
  if((c.loot.orb==="someday"||c.loot.gear==="twelfthKeepingBlade")&&!flag("echoesSomedayDone")){
    SFX.deny();
    showDialogue("The someday reliquary",["No lock, no keyhole — twelve nacre-shaped hollows in the lid, nacre and star-glass. The someday-echoes are waiting, in the order the shore remembers."]);
    return;
  }
  _openChest20(c);
};

/* Odessa answers the Unsomeday too */
var ally20=null,ally20CooldownUntil=0,ally20Summoned=false;
function bossNear20(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unsomeday"||e.map!==P.map||e.hp<=0||!flag("echoesSomedayDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa20=L.summonOdessa;
function summonOdessa20(){
  var boss=bossNear20();
  if(!boss||!flag("rivalAlly"))return _summonOdessa20();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally20){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally20Summoned||performance.now()<ally20CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally20Summoned=true;
  ally20CooldownUntil=performance.now()+90000;
  var odessa=npcNamed20("Odessa Rusk");
  ally20={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally20.x,ally20.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,94+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unsomeday. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa20;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear20()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa20();
  }
},true);
var _ensureHUD20=ensureHUD;
ensureHUD=function(){
  _ensureHUD20();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden20Hook){
    b.dataset.warden20Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear20()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa20();
      }
    },true);
  }
};
L.ally20State=function(){return ally20};
L.bossNear20=bossNear20;

/* the full crew, kept after after after: the Twelfth Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="twelfthkeeping"}))
  L.combos.push({id:"twelfthkeeping",name:"The Twelfth Keeping",crew:"the full crew",cost:90,color:"#f2a8c8",
    desc:"Six berths, one keeping-after-after-after shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("somedaymereBoss")&&odessaSettled20()},
    hint:"Silence the Unsomeday below Somedaymere, with Odessa settled one way or the other."});
function twelfthKeepingSelected20(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="twelfthkeeping"&&sel.unlocked());
}
function triggerTwelfthKeeping20(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="twelfthkeeping"})[0];
  if(!sel||!sel.unlocked())return false;
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  var charge=L.comboCharge?L.comboCharge():0;
  if(charge<sel.cost){
    toast(sel.name+" needs "+sel.cost+" charge","Charge "+Math.floor(charge)+" / 100 — it builds as the crew fights. Land hits, take hits, together.",4200);
    SFX.deny();return false;
  }
  var foes=enemies.filter(function(e){
    return e.map===P.map&&e.hp>0&&dist(P.x,P.y,e.x,e.y)<9.5});
  if(!foes.length){
    toast(sel.name+" held","No foe in reach — the crew keeps the twelfth keeping for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,1568,98,2093,2349].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(74,86))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(30);
  toast("THE TWELFTH KEEPING","Six berths, one keeping-after-after-after: “Kept after after — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo20=L.triggerCombo;
L.triggerCombo=function(){
  if(twelfthKeepingSelected20())return triggerTwelfthKeeping20();
  return _triggerCombo20();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&twelfthKeepingSelected20()){
    e.preventDefault();e.stopPropagation();audio();triggerTwelfthKeeping20();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&twelfthKeepingSelected20()){
    e.preventDefault();e.stopPropagation();audio();triggerTwelfthKeeping20();
  }
},true);

/* ---------- crew shore leave, chapter eleven ----------
   The crew, ashore an eleventh time, further along still: each
   scene asks for chapter ten first, and pays regard for
   having come back ten times. */
var SHORE_LEAVE11=[
  {id:"wren_somedaymere",x:108.5,y:7.5,crew:"Wren Halloway",needs:"leave10_wren_latermere",
   needsWhere:"Wren on the Latermere nacre terrace",
   label:"Shore leave XI: Wren, starfall terrace",
   lines:function(){return[
     {who:"Starfall terrace, Somedaymere",text:"Wren is haggling with Amos over pearlplums with the seriousness of a treaty negotiation. Amos is losing on purpose. Some things travel every shore, and chapter eleven is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter eleven rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts, afters and laters all allowed. We used to race to a fountain. Look at us now — twenty shores, and this one is in sight of Errata. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆65)",
        effect:function(){
          if(P.gold<65)return["Your purse disagrees. Amos presses two pearlplums on you anyway. “For the crew,” he says. “Pay me in stories.” (+2 Pearlplums, somehow)"];
          P.gold-=65;if(P.inv.pearlplum!=null)P.inv.pearlplum+=3;aff20("Wren Halloway",2);updateHUD();
          return["Amos wraps the basket like a christening. Wren eats a pearlplum walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter eleven.” (+3 Pearlplums)"]}},
       {label:"“Race you to the someday-echoes. Loser carries the plums.”",
        effect:function(){aff20("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in twelve stands. You carry the plums. The kept-after-after-after shore applauds nobody in particular."]}},
       {label:"Sit by the starfall terrace and watch the light keep after after a while.",
        effect:function(){aff20("Wren Halloway",1);healPlayer(28);
          return["Starfall rows, kettle smoke, a pool holding stars at noon, and Errata on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Twenty shores. So are we.”"]}}]}]}},
  {id:"maren_latermere",x:12.5,y:96.5,crew:"Maren Quill",needs:"leave10_maren_aftermere",
   needsWhere:"Maren on the Aftermere silver terrace",
   label:"Shore leave XI: Maren, nacre terrace",
   lines:function(){return[
     {who:"Nacre terrace, Latermere",text:"Maren is copying the nacre rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, eleven chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore in the north-east sea that nobody charted at all, because it was kept after after after. Progress, captain. What does the deep sound like to you, here, in the nacre?",choice:[
       {label:"“Like a question, finally answered back. Eleven times.”",
        effect:function(){aff20("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in kept-after-next order. That's the whole arrangement, kept after after after.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff20("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, twelve someday-echoes. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff20("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The nacre pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_aftermere",x:113.5,y:82.5,crew:"Tova Renn",needs:"leave10_tova_nextmere",
   needsWhere:"Tova on the Nextmere tomorrow terrace",
   label:"Shore leave XI: Tova, silver terrace",
   lines:function(){return[
     {who:"Silver terrace, Aftermere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, an eleventh time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter eleven?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff20("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Alba says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept next.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff20("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, and now the nacre keeps later.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff20("Tova Renn",1);healPlayer(28);
          return["Tomorrow meadow turns. Kettle sings. Some shore leave is just being warm, together, in the mint."]}}]}]}},
  {id:"briony_nextmere",x:66.5,y:85.5,crew:"Ser Briony Hart",needs:"leave10_briony_keptmere",
   needsWhere:"Briony on the Keptmere amber terrace",
   label:"Shore leave XI: Briony, tomorrow terrace",
   lines:function(){return[
     {who:"Tomorrow terrace, Nextmere",text:"Briony stands below the tomorrow-bells with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter eleven."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, and the nacre kept it later. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff20("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the lantern rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept after after.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff20("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, nacre, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff20("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The lantern rows pretend not to witness it, and fails, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_latermere",x:19.5,y:100.5,crew:"Odessa Rusk",needs:"leave10_odessa_aftermere",
   needsWhere:"Odessa on the Aftermere east terrace",
   label:"Shore leave XI: Odessa, Latermere east terrace",
   lines:function(){return[
     {who:"East terrace, Latermere",text:"Odessa Rusk is leaving a chart kept after after with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, eleven chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter eleven: no tolls, no duels, no charting anything that hums — except this shore, which the deep left kept after after for us, and the one in the north-east sea, which it left kept after after after. Lumen's kitchen is arguing with the nacre terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Lumen's rules.”",
        effect:function(){aff20("Odessa Rusk",2);healPlayer(30);
          return["Laterfin, nacreplum, two crews arguing about whose captain eats first until Lumen settles it with a spoon and leaves the count kept after after. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept after after.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff20("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tansy taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the nacre.",
        effect:function(){aff20("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the nacre of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_somedaymere",x:114.5,y:7.5,crew:"the full crew",needs:"leave10_crew_latermere",
   needsWhere:"the full crew on the Latermere nacre green",
   label:"Shore leave XI: the full crew, starfall green",
   lines:function(){return[
     {who:"Starfall green, Somedaymere",text:"Six mugs from Lumen, nacre pools holding stars at noon, pearlplums on the terrace wall, and the Somedayward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping-after-after-after, with Errata on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, and kept after after after. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff20("Wren Halloway",2);aff20("Maren Quill",1);aff20("Tova Renn",1);aff20("Ser Briony Hart",1);aff20("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Kept after after,” Odessa adds, and raises her mug to the kept-after-after-after shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, twenty shores' worth of nerve.”",
        effect:function(){aff20("Tova Renn",2);aff20("Ser Briony Hart",1);aff20("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, nacre, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the kept-after-after-after part of the chart.",
        effect:function(){aff20("Maren Quill",2);aff20("Wren Halloway",1);aff20("Odessa Rusk",1);
          return["“To the keeping-after-after-after,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Lark definitely taught them that."]}}]}]}}
];
SHORE_LEAVE11.forEach(function(sl){
  clearPoint20(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined20(sl.crew)){
        showDialogue("Shore leave, chapter eleven",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter eleven",[
          "Chapter eleven asks for chapter ten first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave11_"+sl.id)){
        showDialogue("Shore leave, chapter eleven",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps after after after. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave11_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave11=SHORE_LEAVE11;
function leave11Count(){
  return SHORE_LEAVE11.filter(function(sl){return flag("leave11_"+sl.id)}).length;
}
L.leave11Count=leave11Count;

/* ---------- crew personal quests, tenth chapters ----------
   Each asks for the ninth chapter first, begins where that
   choice landed on Latermere, and resolves on Somedaymere, the
   twentieth shore. Stage rides the same q.talk counter:
   16 = ninth chapter done, 17 = tenth begun, 18 = tenth
   done. Odessa's tenth chapter asks for her Latermere shore
   leave and rides its own counter, so her ninth chapter is
   never un-written. */
function personal10Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff20(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff20(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff20(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff20(crew,3);P.ownedGear[gearId]=true;gainXp(72,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff20(crew,3);P.ownedGear[gearId]=true;gainXp(72,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff20(crew,3);P.ownedGear[gearId]=true;gainXp(72,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL10=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Someday",gear:"wrenSomeday",
   start:{x:16.5,y:99.5,label:"Personal X: Wren, Latermere dock"},
   resolve:{x:122.5,y:7.5,label:"Personal X: Wren, Somedaymere dock"}},
   personal10Lines("Wren Halloway","Latermere dock, the Kept-After-After Shore","Somedaymere dock, the Kept-After-After-After Shore",
    ["Wren is turning a nacre echo-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, and a later. The handwriting is hers, kept after after after. The token is lit, on purpose, which is new again.",
     "I left the after, captain. Now there's a shore in the north-east sea that exists because the deep asked what we would keep after after, and Mira keeps a nacre for sailors coming home somedayward. I want to leave a someday properly — not to him, not from me. For whoever sails after after after after. Will you take me to Somedaymere?",
     "“Somedaymere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Somedaymere dock, captain, by the someday stones. Ask me there — and mean it.”",
     "“What later does a scout leave?”",
     "“A lit one, finally.” She grins, wobbly at the edges. “Somedaymere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the nacre a while first.",
     "Gulls, nacre light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Somedaymere, then. When you're ready. I almost am.”"],
    ["Starfall terraces, nacre pools, and Wren reading a nacre echo-token aloud to the north-east sea. The starfall rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Errata watching.",
     "...Huh. Kept after after, I think. Captain — what does it say, for the record? I wrote it three ways and Mira refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the someday, captain. Wren's Someday — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Somedaymere, for whoever sails after after.”",
     "She sets it by Mira's nacre, and keeps the copy for the ship. “For the someday captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the someday agrees. Especially the someday.”"],
    "wrenSomeday","Wren's Someday")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Someday Atlas",gear:"marenSomedayAtlas",
   start:{x:12.5,y:97.5,label:"Personal X: Maren, Latermere terrace"},
   resolve:{x:118.5,y:5.5,label:"Personal X: Maren, Somedaymere terrace"}},
   personal10Lines("Maren Quill","Nacre terrace, Latermere","Nacre terrace, Somedaymere",
    ["Maren is copying the finished keeping-after-next into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next in a careful hand. After it, one more page — kept after after after in nacre ink that is not hers, with a shore in the north-east sea.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, and the keeping-after-next for one after that. Now the deep has left my atlas kept after after after. Tamsin Quire keeps the somedaywright's bothy on Somedaymere. I want the atlas finished properly — afterwright to somedaywright. Will you take me?",
     "“Somedaymere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Nacre terrace, captain. Lantern lit, chart open, keeping-after-after-after coming. That's the whole arrangement.”",
     "“Ready to be left kept after after after by the deep?”",
     "“The rule was a keeper stays.” She looks at the nacre ink, then at you. “Then a captain asked, nine times. Somedaymere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The nacre ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping-after-after-after, and the last margin.”"],
    ["Tamsin Quire's starfall-cloth covers the terrace stones, nacre ink and white saltglass in a careful hand. Maren opens the atlas to the kept-after-after-after page and waits, pen ready, lantern lit against a keeping-after-after-after that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one kept-after-after-after line. What do I write under Somedaymere?",
     "“Here be listening — kept after after after, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, kept after after after.' Tamsin pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be somedayward, if you sail it right.”",
     "“Somedayward.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping-after-after-after from inside it, in sight of Errata. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails after after after after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping-after-after-after is the later crew's,” Maren says, smiling."],
    "marenSomedayAtlas","Maren's Someday Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Someday Spring",gear:"tovaSomedaySpring",
   start:{x:11.5,y:101.5,label:"Personal X: Tova, Latermere south terrace"},
   resolve:{x:117.5,y:9.5,label:"Personal X: Tova, Somedaymere south terrace"}},
   personal10Lines("Tova Renn","South terrace, Latermere","South terrace, Somedaymere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in nacre light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping-after-after-after.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, and my after here, captain. Now I want the kept-after-after-after shore: nacre pool, starfall rows, no ice anywhere in the story. Somedaymere. Will you take me?",
     "“Somedaymere's nacre pool. Warmest keeping-after-after-after we know.”",
     "“Kept-after-after shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping-after-after-after does it with me.” She grins into the steam. “Somedaymere, captain. Defrosting in the north-east sea this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, nacre light, eleven notes breathing in. “Somedaymere next, captain. The nacre pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, pearlplums on the wall, starfall rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping-after-after-after, entirely.",
     "Ask me properly, captain. Warm water, kept-after-after-after shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, kept-after-after-after shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping-after-after-after.”",
     "“Staying by choice is different.” She raises a mug Mira left on the stones. “Lumen says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept after after after to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, nacre light, eleven notes breathing in. Some answers are just being warm, together, in the keeping-after-after-after."],
    "tovaSomedaySpring","Tova's Someday Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Someday Standard",gear:"brionySomedayStandard",
   start:{x:10.5,y:100.5,label:"Personal X: Briony, Latermere green"},
   resolve:{x:116.5,y:8.5,label:"Personal X: Briony, Somedaymere green"}},
   personal10Lines("Ser Briony Hart","Nacre green, Latermere","Nacre green, Somedaymere",
    ["Briony is reading the nacre terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a nacre ribbon is tied where the herald's knot should be.",
     "I announced us here, captain, to the eleventh note itself. Now there is a twentieth shore keeping the keeping-after-after-after in someday-echoes, in the north-east sea, and a herald should announce her crew there too — properly, within sight of Errata. Will you take me?",
     "“Somedaymere's nacre green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Nacre green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, kept after after after.” No deliberation at all. “Six berths, nineteen shores, one chord. Nacre green, captain. Let the keeping-after-after-after hear it.”",
     "Watch the nacre a while first.",
     "Nacre, starfall light, slow time below. “Three hundred years of weather,” Briony says. “Now Somedaymere, and an announcement in the north-east sea.”"],
    ["Starfall terraces, white saltglass, and the starfall rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping-after-after-after itself. Who are we, for the record — kept after after after?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in eleven notes. “The crew of the Gullwing — six berths, twenty shores, one chord — together, as always!” She ties the nacre ribbon to your satchel.",
     "“Listeners. Above, below, and kept after after after, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Errata answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, and in the keeping-after-after-after, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, kept after after after!” The banners at home will hear about this. So will the keeping-after-after-after."],
    "brionySomedayStandard","Briony's Someday Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Someday Berth",gear:"odessaSomedayBerth",
   start:{x:17.5,y:97.5,label:"Personal X: Odessa, Latermere dock"},
   resolve:{x:123.5,y:5.5,label:"Personal X: Odessa, Somedaymere dock"}},
   personal10Lines("Captain Odessa Rusk","Latermere dock, the Kept-After-After Shore","Somedaymere dock, the Kept-After-After-After Shore",
    ["Odessa Rusk is leaving a chart kept after next with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and kept after after after.",
     "A personal matter, Gullwing, which I do not have, officially, tenth chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a kept-after-after-after shore in the north-east sea with a somedaywright's bothy, and Tamsin Quire will witness a kept-after-after-after berth properly. Will you take me to Somedaymere and watch me claim it?",
     "“Somedaymere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Somedaymere dock, captain, by the someday stones. Ask me there — and mean it. Manners impeccable, keeping-after-after-after otherwise.”",
     "“What does a captain claim, tenth chapter?”",
     "“Her own keeping-after-after-after, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Somedaymere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the nacre. “Somedaymere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Starfall terraces, nacre pools, and Captain Odessa Rusk claiming her own kept-after-after-after berth under her own nameplate, witnessed by Tamsin Quire, two crews, and every gull in the north-east sea. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Tamsin refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Someday Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and kept after after after lit.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping-after-after-after. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping-after-after-after itself. “Captain, crew, rival, ally — kept after after after, and mine.” The gulls applaud. Lark definitely taught them that."],
    "odessaSomedayBerth","Odessa's Someday Berth"))
];
function personal10Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal10SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal10Need(q){return q.id==="odessa"?12:18}
function personal10Begun(q){return q.id==="odessa"?13:19}
function personal10DoneStage(q){return q.id==="odessa"?14:20}
PERSONAL10.forEach(function(q){
  clearPoint20(q.start.x,q.start.y);
  clearPoint20(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal10Stage(q);
      if(!crewJoined20(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a tenth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a tenth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave11_odessa_latermere")){
        showDialogue(q.title,["A tenth chapter waits here, captain — but Odessa's Latermere shore leave comes first. Take the afternoon with her on the east terrace, chapter eleven of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal10Need(q)){
        showDialogue(q.title,["A tenth chapter waits here, captain — but the ninth comes first. See "+q.crew.split(" ")[0]+"'s ninth personal matter through on Latermere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal10DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping-after-after-after. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal10Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Somedaymere — "+q.resolve.label.replace("Personal X: ","")+". The memory builds, like a chart, kept after after after."]);
        return;
      }
      personal10SetStage(q,personal10Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal10Stage(q);
      if(!crewJoined20(q.crew)||st<personal10Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the tenth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal X: ","")+"."]);
        return;
      }
      if(st>=personal10DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping-after-after-after. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal10SetStage(q,personal10DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests10=PERSONAL10;
L.personal10Stage=function(id){
  var q=PERSONAL10.filter(function(x){return x.id===id})[0];
  return q?personal10Stage(q):0;
};
function personal10Count(){
  return PERSONAL10.filter(function(q){
    return personal10Stage(q)>=personal10DoneStage(q)}).length;
}
L.personal10Count=personal10Count;

/* ---------- two new routes on the someday run ---------------- */
if(L.races){
  if(!L.races.some(function(r){return r.id==="somedaymere"}))
    L.races.push({id:"somedaymere",name:"Latermere → Somedaymere",from:"latermere",to:"somedaymere",
      buoys:[[6,76],[24,58],[90,58],[112,30]],rival:"Captain Odessa Rusk",speed:9.5,par:115,prize:2750,
      known:function(){return flag("somedaymereVisited")},
      gate:"Eleventh-verse water — stand on Somedaymere first, in the far north-east sea."});
  if(!L.races.some(function(r){return r.id==="longsomedaymere"}))
    L.races.push({id:"longsomedaymere",name:"Somedaymere → Gulvane (the Long Someday Run)",from:"somedaymere",to:"harbor",
      buoys:[[112,30],[90,58],[64,58]],rival:"Bex, first mate of the Knife",speed:9.6,par:78,prize:2650,
      known:function(){return flag("somedaymereVisited")},
      gate:"Eleventh-verse water — stand on Somedaymere first, in the far north-east sea."});
}

/* ---------- the ninth rematch season ----------
   The whole roster is beaten eight times; now every rival on
   the board wants a ninth season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH9_LADDER=[
  {id:"pell",name:"Old Pell",route:"nextmere",boost:.4,prize:900,
   line:"Ninth season, allegedly retired. Keptmere to Nextmere, captain, and Sister Lowtide is watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"aftermere",boost:.35,prize:1050,
   line:"The after run, Gullwing, the way the seasons taught us. Buoys in order. No cutting the silver water."},
  {id:"odo",name:"Captain Odo Marr",route:"longaftermere",boost:.3,prize:1200,
   line:"The long after run, captain, and a coin left for safe returns. Buoys in order. The silver is watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"latermere",boost:.25,prize:1350,
   line:"Aftermere to Latermere, Gullwing. Buoys in order. Mind the kept-after-after margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"longlatermere",boost:.2,prize:1600,
   line:"The long later run, captain, charter water. Buoys in order. The court will hear about this either way."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longsomedaymere",boost:.15,prize:2000,
   line:"Captain's orders, Gullwing: ninth season, race you proper, no quarter, supper after. The long someday run. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"somedaymere",boost:.1,prize:2550,
   line:"The ninth season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Latermere to Somedaymere, on kept-after-after-after water. Manners impeccable — canvas otherwise."}];
function rematch9Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch9Won(id){return flag("rematch9Win_"+id)}
function rematch9Count(){
  return REMATCH9_LADDER.filter(function(r){return rematch9Won(r.id)}).length;
}
function rematch9Unlocked(i){
  return flag("rematch8LadderDone")&&(i===0||rematch9Won(REMATCH9_LADDER[i-1].id));
}
function restoreRematch9Speed(){
  REMATCH9_LADDER.forEach(function(rung){
    var r=rematch9Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch9(i){
  var rung=REMATCH9_LADDER[i],route=rematch9Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Ninth Rematch Season",text:"A race is already on the water, captain. The season keeps after after — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch9Unlocked(i)){
    scene([{who:"The Ninth Rematch Season",text:flag("rematch8LadderDone")?
      "That rung is covered, captain: beat "+REMATCH9_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The ninth-season board is chalked but covered, captain: beat the whole rival roster in the eighth rematch season first — Pell to Odessa herself — and every rival on the board will want a ninth season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Ninth Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch9RaceActive",i+1);
  setNum("#rematch9RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch9RaceActive",0);
    restoreRematch9Speed();
    return false;
  }
  setTimeout(function(){
    toast("NINTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH9_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch9Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Ninth Rematch Season",text:"A race is already on the water, captain. The season keeps after after — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch8LadderDone")){
    scene([
      {who:"The Ninth Rematch Season",text:"The ninth-season board is chalked but covered, captain: beat the whole rival roster in the eighth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a ninth season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all seven times first, Gullwing. Then we queue up to lose to you properly a ninth time, one rung at a time, and I insist on going last, on kept-after-after-after water. Manners.”"}]);
    return;
  }
  var lines=["The ninth rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a ninth time, pays the Ninth Season Pennant. Odessa's final waits on Somedaymere — eleventh-verse water.",
    "Rungs beaten: "+rematch9Count()+" / "+REMATCH9_LADDER.length];
  REMATCH9_LADDER.forEach(function(rung,i){
    var route=rematch9Route(rung);
    lines.push((rematch9Won(rung.id)?"⚓ ":rematch9Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch9Won(rung.id)?" · beaten":
      rematch9Unlocked(i)?" · uncovered":" · beat "+REMATCH9_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH9_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch9Won(rung.id)?" · beaten again for pride":"")+
        (rematch9Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch9Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH9_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch9(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps after after.”"]}});
  scene([{who:"The Ninth Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:59.5,y:59.5,r:2.6,label:"The Ninth Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch9Ladder()}},
  {map:"world",x:5.5,y:101.5,r:2.6,label:"The Ninth Rematch Season board — Latermere",verb:"READ",
   fn:function(){openRematch9Ladder()}},
  {map:"world",x:109.5,y:9.5,r:2.6,label:"The Ninth Rematch Season board — Somedaymere",verb:"READ",
   fn:function(){openRematch9Ladder()}},
  {map:"world",x:108.5,y:4.5,r:2.3,label:"The Shore-to-Shore Regatta board — Somedaymere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:107.5,y:8.5,r:2.3,label:"The Regatta Season ladder — Somedaymere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint20(59.5,59.5);clearPoint20(5.5,101.5);clearPoint20(109.5,9.5);
clearPoint20(108.5,4.5);clearPoint20(107.5,8.5);
L.rematch9Ladder=REMATCH9_LADDER;
L.openRematch9Ladder=openRematch9Ladder;
L.startRematch9=startRematch9;
L.rematch9Count=rematch9Count;
L.rematch9Unlocked=rematch9Unlocked;

/* starfoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO20=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoSomedaymere"];
var _buyEntry20=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO20.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO20.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry20(e);
};
/* somedayfin run nacre off the Somedaymere dock */
var _onCatch20=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="somedaymere"&&caught!=="somedayfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.somedayfin=(P.inv.somedayfin||0)+1;
    caught="somedayfin";
    setTimeout(function(){
      toast("Caught: Somedayfin!","Always arriving a breath late, nacre as kept-after-after-after light. Amos pays ◆136 — or bake it with pearlplum.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch20)_onCatch20(caught,zone);
};

/* ---------- the Still Water: the twelfth verse ----------
   On the twelfth listening, with the whole chord heard again,
   the eleventh verse answered again, and the Unsomeday
   silenced, the stillness asks for the answer in
   kept-after-after-after order — above, prism, gale, tide, and the
   rest left kept after after after, on purpose. Listening, not
   killing; the mystery deepens and holds. */
var stillVerse12=null,stillVerse12Cooldown=0;
function stillVerse12Done(){return num("#stillVerse12Cycle")===ngCycle20()+1}
function stillVerse12Ready(){
  return ngCycle20()>=11&&L.chordWhole&&L.chordWhole()&&flag("stillVerse11Met")&&
    num("#stillVerse11Cycle")===ngCycle20()+1&&flag("somedaymereBoss")&&!stillVerse12Done();
}
var NOTE_ANSWER12=[
  {id:"above",label:"Answer with the above note first — first light, announced properly, kept after after after.",color:"#ffd98a",freq:1046},
  {id:"prism",label:"Answer with the prism note — light, folded true.",color:"#b8e8e2",freq:784},
  {id:"gale",label:"Answer with the bell note — the gale, rung under water.",color:"#f2a8c8",freq:587},
  {id:"tide",label:"Answer with the tide note — G, warm as a held hand.",color:"#3aa8d8",freq:392}];
function stillVerse12Step(step){
  var want=NOTE_ANSWER12[step];
  var options=NOTE_ANSWER12.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+31))%7)-((b.freq*(step+31))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in kept-after-after-after order — and the rest it is not asking for. Answer the four the way the kept-after-after-after shore answers a chart: above first, captain, somedayward, and leave the rest kept after after after. The crew holds its breath in harmony, kept after after after.":
    "Note "+(step+1)+" of four, in kept-after-after-after order. The stillness leans closer, the way a harbor leans toward a bell it has heard eleven times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse12Finale()},60);return null}
          setTimeout(function(){scene([stillVerse12Step(step+1)])},60);
          return["True, in kept-after-after-after order. The ring under the Gullwing brightens at the edges, like a chart learning what it left kept after after after."];
        }
        setTimeout(function(){scene([stillVerse12Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a nacre rung in the eleventh listening's order. Maren, quietly: “Above, prism, gale, tide, captain. Kept-after-after order, somedayward — and the rest left kept after after after. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse12(){
  if(stillVerse12||!stillVerse12Ready())return false;
  stillVerse12={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the twelfth verse is this listening's answer; the earlier
     verses will keep after after for another listening */
  setNum("#leviathanCycle",ngCycle20()+1);
  setNum("#stillVerse12Visits",num("#stillVerse12Visits")+1);
  [1046,784,587].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still an twelfth time — not calm, still, the way a room goes still when someone in it starts listening for the twelfth time. The Gullwing's wake stops braiding, kept after after after. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left kept after after after around them."},
    {who:"Maren Quill",text:"Captain. I charted this water eleven times and called the chart finished eleven times. The twelfth listening disagrees, in nacre ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will keep after after after after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in kept-after-after-after order. Whatever it is, it listened to the whole chord eleven times and would like to hear it the way the kept-after-after-after shore hears a chart. On purpose. From us."}];
  if(flag("somedaymereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in kept-after-after-after order. Some audiences are not announced to. Some audiences are answered — eleven times, and left the keeping-after-after-after of their own."});
  lines.push(stillVerse12Step(0));
  scene(lines);
  return true;
}
function stillVerse12Finale(){
  scene([
    {who:"The Still Water",text:"Above. Prism. Gale. Tide. The four rings under the Gullwing close into one, kept after after after, and the rest stay open, kept after after after, the way a nacre stays open to weather. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard eleven times."},
    {who:"The Listener",text:"...You hear it too, then. Eleven times. Not waking. Not sleeping. Listening back — and now, keeping after after after. Little sword-bearer. Little crew. When the chart runs out an twelfth time, what will you keep after after after after? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the twelfth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse12Withdraw()},50);return null}},
      {label:"Leave the rest kept after after after, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse12Complete("keptafter")},50);return null}},
      {label:"“Our names, captain and crew, kept after after after.”",
       effect:function(){setTimeout(function(){stillVerse12Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse12Complete("silence")},50);return null}}]}]);
}
function stillVerse12Withdraw(){
  stillVerse12=null;stillVerse12Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, kept after after after. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the twelfth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping-after-after-after and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In kept-after-after-after order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse12Complete(how){
  var first=!flag("stillVerse12Met");
  setFlag("stillVerse12Met");
  setNum("#stillVerse12Cycle",ngCycle20()+1);
  setNum("#stillVerse12Answer",how==="keptafter"?1:how==="names"?2:3);
  stillVerse12={t:0,phase:"afterglow"};
  var gold=first?2700:1350;
  gainGold(gold,ship.x,ship.y);gainXp(first?500:250,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff20(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff20("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.twelfthVerse=true;
    rewardLine=" The Twelfth Verse is yours — MENU → GEAR.";
  }
  if(how==="keptafter")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [1046,784,587,392].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#f2a8c8",90,4.2,1.4,.12,-1.6);
  var howLines={
    keptafter:[{who:"The Still Water",text:"Four notes go into the keeping-after-after-after in Maren's careful hand, and the rest stays kept after after after, together, kept after after after — and under the hull, vast and unhurried, something harmonizes around the gap, the way a nacre harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping-after-after-after in Maren's careful hand — captain and crew, berth by berth, kept after after after — and under the hull, vast and unhurried, something harmonizes, kept after after after, the way an twelfth keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, kept after after after, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, twenty shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — eleven times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping-after-after-after keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in kept-after-after-after order, and it asked us a question back, and nobody can prove a word of it. Mira's kettle. Lumen's kettle. Odile's kettle. Alba's kettle. Berta's kettle. Mabel's kettle. Hazel's kettle. Briar's kettle. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Eleven times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE TWELFTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse12Ready=stillVerse12Ready;
L.startStillVerse12=startStillVerse12;
L.stillVerse12State=function(){return stillVerse12};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc20=0;
var _updatePlayer20=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the twentieth shore's road, like
     every other shore's: someday-echoes sleep again, the
     Unsomeday sleeps again. The keeping-after-after-after itself —
     stillVerse11Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#somedaymereCycleSeen")!==ngCycle20()){
    setNum("#somedaymereCycleSeen",ngCycle20());
    ["somedaymereVisited","enteredSomedayward","echoesSomedayDone","somedaymereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoSomeday",0);
  }
  if(stillVerse12Cooldown>0)stillVerse12Cooldown-=dt;
  if(stillVerse12&&stillVerse12.phase==="afterglow"){
    stillVerse12.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#f2a8c8",3,1.2,1.1,.1,-.6);
    if(stillVerse12.t>26)stillVerse12=null;
  }
  /* the twelfth verse takes this listening's Still Water once
     the eleventh verse has been answered again */
  if(stillVerse12Ready()&&stillVerse12Cooldown<=0&&!stillVerse12&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse12();
  }
  _updatePlayer20(dt);
  if(!P.started)return;
  tickAcc20+=dt;
  if(tickAcc20>=.5){
    tickAcc20=0;
    /* a ninth-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch9=Math.round(num("#rematch9RaceActive"));
    if(activeRematch9>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH9_LADDER[activeRematch9-1];
      setNum("#rematch9RaceActive",0);
      restoreRematch9Speed();
      if(rung&&num("#raceWins")>num("#rematch9RaceWins0")){
        var firstWin=!rematch9Won(rung.id);
        if(firstWin){
          setFlag("rematch9Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(64,P.x,P.y);
          aff20("Wren Halloway",1);
          if(rung.id==="odessa")aff20("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Ninth Rematch Season",text:"Rung "+activeRematch9+" of "+REMATCH9_LADDER.length+" chalks itself in nacre and star-glass: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch9Count()+" / "+REMATCH9_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("NINTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch9+" / "+REMATCH9_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("NINTH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps after after your best.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("NINTH SEASON CHALKED AS WEATHER",
          rung.name+" keeps after after the rung for now. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a ninth time in order */
    if(rematch9Count()>=REMATCH9_LADDER.length&&!flag("rematch9LadderDone")&&!uiOpen){
      setFlag("rematch9LadderDone");
      P.ownedGear.ninthSeasonPennant=true;
      aff20("Odessa Rusk",3);aff20("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Ninth Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a ninth time in order on newer water. The Ninth Season Pennant flies, nacre and star-glass, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the ninth season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, kept after after after.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE NINTH SEASON","The Ninth Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter eleven, complete: six afternoons */
    if(leave11Count()>=6&&!flag("leave11Done")&&!uiOpen){
      setFlag("leave11Done");
      P.ownedGear.eleventhAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter eleven",text:"A starfall terrace, a nacre terrace, a silver terrace, a tomorrow terrace, an east terrace, and a starfall green — six afternoons, eleven chapters each, every choice landed kindly on the kept-after-after-after shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Eleventh Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, kept after after after."}],
        function(){updateObjective();
          toast("THE ELEVENTH AFTERNOON","All six chapter-ten shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal tenth chapters, complete: five matters, witnessed */
    if(personal10Count()>=5&&!flag("personal10Done")&&!uiOpen){
      setFlag("personal10Done");
      P.ownedGear.tenthChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, tenth chapters",text:"A someday, an atlas, a spring, a standard, and a berth — five personal matters, ten chapters each, every choice landed kindly on the kept-after-after-after shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Tenth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, kept after after after."}],
        function(){updateObjective();
          toast("THE TENTH CHAPTER","All five tenth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse11Met")&&!flag("somedaymereVisited")&&
         !flag("somedaymereAnnounced")&&P.mode==="sail"){
        setFlag("somedaymereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the north-east sea north of Errata, east of the mainland hills, the someday current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Somedaymere, the Kept-After-After-After Shore. Twentieth shore. Starfall terraces, pearlplum terraces, and a deep of twelve someday-echoes."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would keep after after after, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels kept after after after. And captain: chapter eleven of shore leave and our tenth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse12Ready()&&num("#stillVerse12AnnouncedCycle")!==ngCycle20()+1&&
               P.mode==="sail"){
        setNum("#stillVerse12AnnouncedCycle",ngCycle20()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still an twelfth time — kept after after after, if a stillness can be kept after after after. The whole chord is whole an twelfth time, the eleventh verse answered again, and something under that stillness is listening for the twelfth verse, in kept-after-after-after order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer kept after after after. Together, as always. Quietly. In kept-after-after-after order."}],
          function(){updateObjective()});
      }else if(flag("rematch8LadderDone")&&!flag("rematch9Announced")&&
               P.mode==="sail"){
        setFlag("rematch9Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten eight times, and every rival on the board wants a ninth season! The ninth rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Latermere, and Somedaymere, Gullwing. I go last, obviously, on kept-after-after-after water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
