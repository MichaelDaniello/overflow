/* Leviathan game script 131 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XXIX, continued — Deep combat, crew shore
   leave chapter twenty, crew personal quests nineteenth chapters,
   the eighteenth rematch season against the whole rival
   roster, and the twenty-first verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff29(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed29(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle29(){return L.ngCycle?L.ngCycle():0}
function odessaSettled29(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint29(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined29(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled29();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled29();
}

/* ---------- combat: kinds, the Untrod, Twenty-first Keeping -- */
var KIND29=L.kind29;
function addKind29(kind,map,x,y,scale){
  var base=(kind==="stepwraith"||kind==="untrod")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="stepwraith"?360:380)*(scale||1));
  return e;
}
var bossWarnAt29=0;
var _damageEnemy29=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="untrod"&&!flag("echoesStepDone")){
    if(performance.now()-bossWarnAt29>4000){
      bossWarnAt29=performance.now();
      toast("It does not stir",
        "The Untrod sleeps until the twenty-one step-stones stand lit together — three steps down and five steps up down, nearest steps untouched.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy29(e,dmg,kx,ky,knock,crit);
  if(e.kind==="untrod"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNTROD OPENS THE TWENTY-FIRST KEEPING":"THE UNTROD CRACKS LIKE SLATEBLUE",
          frac>0.5?"Step wraiths answer the twenty-first keeping!":"One more breath, captain — finish the twenty-first keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#6a9a4a",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind29("stepwraith","stepdeep",14,10,1.3);
          addKind29("stepwraith","stepdeep",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy29=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND29[e.kind]){
    var k=KIND29[e.kind];
    e.dead=e.kind==="untrod"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#6a9a4a":"#fff3d8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"mosspear":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="untrod"&&!flag("stepmereBoss")){
      setFlag("stepmereBoss");
      aff29("Wren Halloway",3);aff29("Maren Quill",3);aff29("Tova Renn",2);aff29("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff29("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Untrod",text:"...THE DOOR... IS... UNLATCHED... IN THE DOOR-UNLATCHED SHORE... THE TWENTY-FIRST KEEPING... IS... WHOLE..."},
        {who:"The Stepward Deep",text:"The great mossgreen of its body cracks along a seam of sandstone, and the inside of the keeping of the step lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, mossgreen light, and one new shore left on the step in mossgreen ink, in sight of Bloomfall's blossom and Errata's ink."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next, in what was left with the door unlatched, in what was left with the porch light on — and in what was left on the step. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Twenty-nine shores, six berths, one chord, heard twenty times. There is one verse left, little sword-bearer: the Still Water is listening for it, in step order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Step Orb, captain, and the Twenty-first Keeping Blade — then Odette's door, Miriam's table, Bess's kettle, Mira Solace's table, Odile's table, Alba's table, Berta's table, Mabel's table, Hazel's table, Briar's table, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the twenty-seventh dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, DOOR UNLATCHED","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the unlatched door, keeping of the porch — and the keeping of the step around them, announced in mossgreen ink.",7600)})},600);
    }
    return;
  }
  _killEnemy29(e);
};
var _castSpell29=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="step"){_castSpell29();return}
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
      damageEnemy(e,Math.round(rand(96,110))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#6a9a4a",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(42);restoreMp(20);
  if(L.addCharge)L.addCharge(12);
  toast("THE TWENTY-FIRST KEEPING","Everything left on the step shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Untrod sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova29={phase:"idle",t:3,x:0,y:0};
var _updateEnemies29=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="untrod"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesStepDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="untrod"&&e.hp>0&&!flag("echoesStepDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies29(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova29.phase="idle";nova29.t=3;return}
  nova29.t-=dt;
  if(nova29.phase==="idle"&&nova29.t<=0){
    nova29.phase="warn";nova29.t=1.15;
    nova29.x=P.x;nova29.y=P.y;
    dmgNumber(nova29.x,nova29.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova29.phase==="warn"&&nova29.t<=0){
    nova29.phase="idle";nova29.t=rand(3.4,4.8);
    spawnBurst(nova29.x,nova29.y-.4,"#6a9a4a",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova29.x,nova29.y)<1.9){
      hurtPlayer(rand(62,74),nova29.x,nova29.y);
      toast("The twenty-first keeping lands!","It has your address, captain — and the porch light is on. Keep moving.");
    }else dmgNumber(nova29.x,nova29.y-1.8,"missed","xp");
  }
};
L.nova28State=function(){return nova29};
var _openChest29=openChest;
openChest=function(c){
  if((c.loot.orb==="step"||c.loot.gear==="twentyfirstKeepingBlade")&&!flag("echoesStepDone")){
    SFX.deny();
    showDialogue("The step reliquary",["No lock, no keyhole — twenty step-stone-shaped hollows in the lid, mossgreen and sandstone. The step-stones are waiting to be lit together, three steps down and five steps up at a time."]);
    return;
  }
  _openChest29(c);
};

/* Odessa answers the Untrod too */
var ally29=null,ally28CooldownUntil=0,ally28Summoned=false;
function bossNear29(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="untrod"||e.map!==P.map||e.hp<=0||!flag("echoesStepDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa29=L.summonOdessa;
function summonOdessa29(){
  var boss=bossNear29();
  if(!boss||!flag("rivalAlly"))return _summonOdessa29();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally29){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally28Summoned||performance.now()<ally28CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally28Summoned=true;
  ally28CooldownUntil=performance.now()+90000;
  var odessa=npcNamed29("Odessa Rusk");
  ally29={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a28",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally29.x,ally29.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,110+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Untrod. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa29;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear29()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa29();
  }
},true);
var _ensureHUD29=ensureHUD;
ensureHUD=function(){
  _ensureHUD29();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden28Hook){
    b.dataset.warden28Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear29()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa29();
      }
    },true);
  }
};
L.ally28State=function(){return ally29};
L.bossNear29=bossNear29;

/* the full crew, left on the step: the Twenty-first Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="twentyfirstkeeping"}))
  L.combos.push({id:"twentyfirstkeeping",name:"The Twenty-first Keeping",crew:"the full crew",cost:90,color:"#6a9a4a",
    desc:"Six berths, one keeping of the step shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("stepmereBoss")&&odessaSettled29()},
    hint:"Silence the Untrod below Stepmere, with Odessa settled one way or the other."});
function twentyfirstKeepingSelected29(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="twentyfirstkeeping"&&sel.unlocked());
}
function triggerTwentyfirstKeeping29(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="twentyfirstkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the twenty-first keeping for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,1568,98,2093,2349].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(94,106))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(30);
  toast("THE TWENTY-FIRST KEEPING","Six berths, one keeping of the step: “The step swept — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo29=L.triggerCombo;
L.triggerCombo=function(){
  if(twentyfirstKeepingSelected29())return triggerTwentyfirstKeeping29();
  return _triggerCombo29();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&twentyfirstKeepingSelected29()){
    e.preventDefault();e.stopPropagation();audio();triggerTwentyfirstKeeping29();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&twentyfirstKeepingSelected29()){
    e.preventDefault();e.stopPropagation();audio();triggerTwentyfirstKeeping29();
  }
},true);

/* ---------- crew shore leave, chapter twenty ----------
   The crew, ashore a twentieth time, further along still: each
   scene asks for chapter eighteen first, and pays regard for
   having come back eighteen times. */
var SHORE_LEAVE20=[
  {id:"wren_stepmere",x:120.5,y:39.5,crew:"Wren Halloway",needs:"leave19_wren_porchmere",
   needsWhere:"Wren on the Porchmere porchlight terrace",
   label:"Shore leave XX: Wren, steplight terrace",
   lines:function(){return[
     {who:"Step terrace, Stepmere",text:"Wren is haggling with Alma over mosspears with the seriousness of a treaty negotiation. Alma is losing on purpose. Some things travel every shore, and chapter twenty is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter twenty rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts, afters and laters all allowed. We used to race to a fountain. Look at us now — twenty-nine shores, and this one is in sight of Bloomfall's blossom and Errata's ink. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆70)",
        effect:function(){
          if(P.gold<70)return["Your purse disagrees. Alma presses two mosspears on you anyway. “For the crew,” she says. “Pay me in stories.” (+2 Mosspears, somehow)"];
          P.gold-=70;if(P.inv.mosspear!=null)P.inv.mosspear+=3;aff29("Wren Halloway",2);updateHUD();
          return["Alma wraps the basket like a christening. Wren eats a mosspear walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter twenty.” (+3 Mosspears)"]}},
       {label:"“Race you to the step-stones. Loser carries the plums.”",
        effect:function(){aff29("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in twelve stands. You carry the plums. The step shore applauds nobody in particular."]}},
       {label:"Sit by the steplight terrace and watch the light keep the step swept a while.",
        effect:function(){aff29("Wren Halloway",1);healPlayer(28);
          return["Lantern rows, mossfoam, a pool holding dusk at noon, and Stepmere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Twenty-nine shores. So are we.”"]}}]}]}},
  {id:"maren_porchmere",x:82.5,y:103.5,crew:"Maren Quill",needs:"leave19_maren_latchmere",
   needsWhere:"Maren ashore in chapter eighteen",
   label:"Shore leave XX: Maren, Porchmere terrace",
   lines:function(){return[
     {who:"Porchlight terrace, Porchmere",text:"Maren is copying the slateblue rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, nineteen chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore in the east water off the mainland's green shoulder, between Errata and Bloomfall that nobody charted at all, because it was left on the step. Progress, captain. What does the deep sound like to you, here, in the mossgreen?",choice:[
       {label:"“Like a question, finally answered back. Nineteen times.”",
        effect:function(){aff29("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in step order. That's the whole arrangement, left on the step.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff29("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, twenty-one step-stones, twenty-one step-stones. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff29("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The amberglass pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_latchmere",x:50.5,y:74.5,crew:"Tova Renn",needs:"leave19_tova_tablemere",
   needsWhere:"Tova ashore in chapter eighteen",
   label:"Shore leave XX: Tova, Latchmere south terrace",
   lines:function(){return[
     {who:"Latchlight terrace, Latchmere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a twentieth time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter twenty?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff29("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Bess says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the kettle on.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff29("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, the amberglass keeps set, the slateblue keeps lit, and now the mossgreen keeps swept.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff29("Tova Renn",1);healPlayer(28);
          return["Steamlight turns. Kettle sings. Some shore leave is just being warm, together, in the steam."]}}]}]}},
  {id:"briony_porchmere",x:78.5,y:105.5,crew:"Ser Briony Hart",needs:"leave19_briony_latchmere",
   needsWhere:"Briony ashore in chapter eighteen",
   label:"Shore leave XX: Briony, Porchmere green",
   lines:function(){return[
     {who:"Porchlight terrace, Porchmere",text:"Briony stands below the step-stones with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter twenty."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, the amberglass kept it set, and the mossgreen keeps it lit. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff29("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the step rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept warm. Kept set.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff29("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, slateblue, mossgreen, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff29("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The step rows pretend not to witness it, and fail, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_porchmere",x:75.5,y:103.5,crew:"Odessa Rusk",needs:"leave19_odessa_latchmere",
   needsWhere:"Odessa ashore in chapter eighteen",
   label:"Shore leave XX: Odessa, Porchmere terrace",
   lines:function(){return[
     {who:"Porchlight terrace, Porchmere",text:"Odessa Rusk is leaving a chart with the porch light on with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, nineteen chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter twenty: no tolls, no duels, no charting anything that hums — except this shore, which the deep left with the porch light on for us, and the one in the east water off the mainland's green shoulder, between Errata and Bloomfall, which it left on the step. Agnes's kitchen is arguing with the porchlight terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Miriam's rules.”",
        effect:function(){aff29("Odessa Rusk",2);healPlayer(30);
          return["Porchfin, mosspear, two crews arguing about whose captain eats first until Agnes settles it with a spoon and leaves the count with the porch light on. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept set.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff29("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tess taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the slateblue.",
        effect:function(){aff29("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the slateblue of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_stepmere",x:116.5,y:39.5,crew:"the full crew",needs:"leave19_crew_porchmere",
   needsWhere:"the full crew on the Porchmere porch green",
   label:"Shore leave XX: the full crew, steplight green",
   lines:function(){return[
     {who:"Step green, Stepmere",text:"Six mugs from Odette, mossgreen pools holding dusk at noon, mosspears on the terrace wall, and the Stepward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping of the step, with Bloomfall's blossom on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, with the door unlatched, with the porch light on, and left on the step. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff29("Wren Halloway",2);aff29("Maren Quill",1);aff29("Tova Renn",1);aff29("Ser Briony Hart",1);aff29("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Step swept,” Odessa adds, and raises her mug to the step shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, twenty-nine shores' worth of nerve.”",
        effect:function(){aff29("Tova Renn",2);aff29("Ser Briony Hart",1);aff29("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, amberglass, slateblue, mossgreen, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the step part of the chart.",
        effect:function(){aff29("Maren Quill",2);aff29("Wren Halloway",1);aff29("Odessa Rusk",1);
          return["“To the keeping of the step,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Nix definitely taught them that."]}}]}]}}
];
SHORE_LEAVE20.forEach(function(sl){
  clearPoint29(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined29(sl.crew)){
        showDialogue("Shore leave, chapter twenty",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter twenty",[
          "Chapter twenty asks for chapter nineteen first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave20_"+sl.id)){
        showDialogue("Shore leave, chapter twenty",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps a return. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave20_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave20=SHORE_LEAVE20;
function leave20Count(){
  return SHORE_LEAVE20.filter(function(sl){return flag("leave20_"+sl.id)}).length;
}
L.leave20Count=leave20Count;

/* ---------- crew personal quests, nineteenth chapters ----------
   Each asks for the eighteenth chapter first, begins where that
   choice landed on Porchmere, and resolves on Stepmere, the
   twenty-ninth shore. Stage rides the same q.talk counter:
   37 = eighteenth chapter done, 38 = nineteenth begun, 39 =
   nineteenth done. Odessa's nineteenth chapter asks for her
   Porchmere shore leave and rides its own counter (31/32/33),
   so her eighteenth chapter is never un-written. */
function personal19Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff29(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff29(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff29(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff29(crew,3);P.ownedGear[gearId]=true;gainXp(90,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff29(crew,3);P.ownedGear[gearId]=true;gainXp(90,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff29(crew,3);P.ownedGear[gearId]=true;gainXp(90,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL19=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Step Welcome",gear:"wrenStep",
   start:{x:71.5,y:105.5,label:"Personal XIX: Wren, Porchmere dock"},
   resolve:{x:108.5,y:39.5,label:"Personal XIX: Wren, Stepmere dock"}},
   personal19Lines("Wren Halloway","Porchmere dock, the Shore of What Was Left on the Porch","Stepmere dock, the Shore of What Was Left on the Step",
    ["Wren is turning a mossgreen bell-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, a later, and a door unlatched. The handwriting is hers, left on the step. The token is lit, on purpose, which is new again.",
     "I left the after, captain. Now there's a shore in the east water off the mainland's green shoulder, between Errata and Bloomfall that exists because the deep asked what we would leave on the step, and Odette keeps the step swept for sailors coming home late. I want to leave a return properly — not to him, not from me. For whoever sails for whoever comes late after. Will you take me to Stepmere?",
     "“Stepmere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Stepmere dock, captain, by the step stones. Ask me there — and mean it.”",
     "“What door does a scout leave?”",
     "“A swept one, finally.” She grins, wobbly at the edges. “Stepmere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the mossgreen a while first.",
     "Gulls, mossgreen light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Stepmere, then. When you're ready. I almost am.”"],
    ["Step terraces, mossgreen pools, and Wren reading a mossgreen bell-token aloud to the east water. The step rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Stepmere watching.",
     "...Huh. Left properly, I think. Captain — what does it say, for the record? I wrote it three ways and Odette refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the return, captain. Wren's Step Welcome — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Stepmere, for whoever sails home late.”",
     "She sets it by Odette's door, and keeps the copy for the ship. “For the return captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the return agrees. Especially the return.”"],
    "wrenStep","Wren's Step Welcome")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Step Atlas",gear:"marenStepAtlas",
   start:{x:75.5,y:103.5,label:"Personal XIX: Maren, Porchmere terrace"},
   resolve:{x:112.5,y:37.5,label:"Personal XIX: Maren, Stepmere terrace"}},
   personal19Lines("Maren Quill","Porchlight terrace, Porchmere","Steplight terrace, Stepmere",
    ["Maren is copying the finished keeping of the unlatched door into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next and keeping-after-next in a careful hand. After it, one more page — left on the step in mossgreen ink that is not hers, with a shore in the east water off the mainland's green shoulder, between Errata and Bloomfall.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, the keeping-after-next for one after that, and the unlatched door for one after that. Now the deep has left my atlas left on the step. Barnaby Thresh keeps the stepwright's bothy on Stepmere. I want the atlas finished properly — lanternwright to stepwright. Will you take me?",
     "“Stepmere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Steplight terrace, captain. Lantern lit, chart open, keeping of the step coming. That's the whole arrangement.”",
     "“Ready to be left on the step by the deep?”",
     "“The rule was a keeper stays.” She looks at the mossgreen ink, then at you. “Then a captain asked, ten times. Stepmere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The mossgreen ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping of the step, and the last margin.”"],
    ["Barnaby Thresh's step-cloth covers the terrace stones, mossgreen ink and white saltglass in a careful hand. Maren opens the atlas to the step page and waits, pen ready, lantern lit against a keeping of the step that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one step line. What do I write under Stepmere?",
     "“Here be listening — left on the step, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, left on the step.' Barnaby pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be step, if you sail it right.”",
     "“Step.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping of the step from inside it, in sight of Bloomfall's blossom and Errata's ink. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails for whoever comes next after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping of the step is the later crew's,” Maren says, smiling."],
    "marenStepAtlas","Maren's Step Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Step Spring",gear:"tovaStepSpring",
   start:{x:76.5,y:107.5,label:"Personal XIX: Tova, Porchmere south terrace"},
   resolve:{x:113.5,y:41.5,label:"Personal XIX: Tova, Stepmere south terrace"}},
   personal19Lines("Tova Renn","South terrace, Porchmere","South terrace, Stepmere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in mossgreen light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping of the step.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, my after at Aftermere, my place set at Tablemere, my door unlatched at Latchmere, and my porch light here, captain. Now I want the step shore: mossgreen pool, step rows, no ice anywhere in the story. Stepmere. Will you take me?",
     "“Stepmere's mossgreen pool. Warmest keeping of the step we know.”",
     "“Step shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping of the step does it with me.” She grins into the steam. “Stepmere, captain. Defrosting in the east water off the mainland's green shoulder, between Errata and Bloomfall this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, mossgreen light, twelve notes breathing in. “Stepmere next, captain. The mossgreen pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, mosspears on the wall, step rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping of the step, entirely.",
     "Ask me properly, captain. Warm water, step shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, door-unlatched shore, step shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping of the step.”",
     "“Staying by choice is different.” She raises a mug Odette left on the stones. “Odette says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the step swept to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, mossgreen light, twelve notes breathing in. Some answers are just being warm, together, in the keeping of the step."],
    "tovaStepSpring","Tova's Step Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Step Standard",gear:"brionyStepStandard",
   start:{x:77.5,y:106.5,label:"Personal XIX: Briony, Porchmere green"},
   resolve:{x:114.5,y:40.5,label:"Personal XIX: Briony, Stepmere green"}},
   personal19Lines("Ser Briony Hart","Porch green, Porchmere","Step green, Stepmere",
    ["Briony is reading the mossgreen terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a mossgreen ribbon is tied where the herald's knot should be.",
     "I announced us here, captain, to the twentieth note itself. Now there is a twenty-ninth shore keeping the keeping of the step in step-stones, in the east water off the mainland's green shoulder, between Errata and Bloomfall, and a herald should announce her crew there too — properly, within sight of Bloomfall's blossom and Errata's ink. Will you take me?",
     "“Stepmere's mossgreen green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Step green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, left on the step.” No deliberation at all. “Six berths, twenty-nine shores, one chord. Step green, captain. Let the keeping of the step hear it.”",
     "Watch the mossgreen a while first.",
     "Mossgreen, lantern light, slow time below. “Three hundred years of weather,” Briony says. “Now Stepmere, and an announcement in the east water off the mainland's green shoulder, between Errata and Bloomfall.”"],
    ["Step terraces, white saltglass, and the step rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping of the step itself. Who are we, for the record — left on the step?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in twelve notes. “The crew of the Gullwing — six berths, twenty-nine shores, one chord — together, as always!” She ties the mossgreen ribbon to your satchel.",
     "“Listeners. Above, below, and left on the step, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Stepmere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, in the keeping of the unlatched door, in the keeping of the porch, and in the keeping of the step, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, left on the step!” The banners at home will hear about this. So will the keeping of the step."],
    "brionyStepStandard","Briony's Step Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Step Berth",gear:"odessaStepBerth",
   start:{x:70.5,y:103.5,label:"Personal XIX: Odessa, Porchmere dock"},
   resolve:{x:107.5,y:37.5,label:"Personal XIX: Odessa, Stepmere dock"}},
   personal19Lines("Captain Odessa Rusk","Porchmere dock, the Shore of What Was Left on the Porch","Stepmere dock, the Shore of What Was Left on the Step",
    ["Odessa Rusk is leaving a chart with the porch light on with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and left on the step.",
     "A personal matter, Gullwing, which I do not have, officially, nineteenth chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a step shore in the east water off the mainland's green shoulder, between Errata and Bloomfall with a stepwright's bothy, and Barnaby Thresh will witness a step berth properly. Will you take me to Stepmere and watch me claim it?",
     "“Stepmere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Stepmere dock, captain, by the step stones. Ask me there — and mean it. Manners impeccable, keeping of the step otherwise.”",
     "“What does a captain claim, nineteenth chapter?”",
     "“Her own keeping of the step, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Stepmere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the mossgreen. “Stepmere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Step terraces, mossgreen pools, and Captain Odessa Rusk claiming her own step berth under her own nameplate, witnessed by Barnaby Thresh, two crews, and every gull in the east water off the mainland's green shoulder, between Errata and Bloomfall. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Barnaby refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Step Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and left on the step.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping of the step. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping of the step itself. “Captain, crew, rival, ally — left on the step, and mine.” The gulls applaud. Nix definitely taught them that."],
    "odessaStepBerth","Odessa's Step Berth"))
];
function personal19Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal19SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal19Need(q){return q.id==="odessa"?31:37}
function personal19Begun(q){return q.id==="odessa"?32:38}
function personal19DoneStage(q){return q.id==="odessa"?33:39}
PERSONAL19.forEach(function(q){
  clearPoint29(q.start.x,q.start.y);
  clearPoint29(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal19Stage(q);
      if(!crewJoined29(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for an nineteenth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for an nineteenth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave20_odessa_porchmere")){
        showDialogue(q.title,["A nineteenth chapter waits here, captain — but Odessa's Porchmere shore leave comes first. Take the afternoon with her on the porchlight terrace, chapter twenty of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal19Need(q)){
        showDialogue(q.title,["A nineteenth chapter waits here, captain — but the eighteenth comes first. See "+q.crew.split(" ")[0]+"'s eighteenth personal matter through on Porchmere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal19DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping of the step. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal19Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Stepmere — "+q.resolve.label.replace("Personal XIX: ","")+". The memory builds, like a chart, left on the step."]);
        return;
      }
      personal19SetStage(q,personal19Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal19Stage(q);
      if(!crewJoined29(q.crew)||st<personal19Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the nineteenth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal XIX: ","")+"."]);
        return;
      }
      if(st>=personal19DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping of the step. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal19SetStage(q,personal19DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests19=PERSONAL19;
L.personal19Stage=function(id){
  var q=PERSONAL19.filter(function(x){return x.id===id})[0];
  return q?personal19Stage(q):0;
};
function personal19Count(){
  return PERSONAL19.filter(function(q){
    return personal19Stage(q)>=personal19DoneStage(q)}).length;
}
L.personal19Count=personal19Count;

/* ---------- two new routes, and the bay re-buoyed ----------
   Stepmere stands in water older routes sailed through, so
   those buoys move to open water in this layer — same route
   ids, same pars, no rival left rounding a terrace. */
if(L.races){
  var rebuoy={longremainder:[[124,28],[92,59]],
    longerrata:[[110,27],[92,59]]};
  L.races.forEach(function(r){if(rebuoy[r.id])r.buoys=rebuoy[r.id]});
  if(!L.races.some(function(r){return r.id==="stepmere"}))
    L.races.push({id:"stepmere",name:"Porchmere \u2192 Stepmere (the Step Crossing)",from:"porchmere",to:"stepmere",
      buoys:[[104,92],[110,66],[119,49]],rival:"Captain Odessa Rusk",speed:11.0,par:46,prize:4200,
      known:function(){return flag("stepmereVisited")},
      gate:"Twentieth-verse water — stand on Stepmere first, in the east water."});
  if(!L.races.some(function(r){return r.id==="longstepmere"}))
    L.races.push({id:"longstepmere",name:"Stepmere \u2192 Gulvane (the Long Step Run)",from:"stepmere",to:"harbor",
      buoys:[[108,48],[92,59],[60,64]],rival:"Bex, first mate of the Knife",speed:11.1,par:40,prize:4100,
      known:function(){return flag("stepmereVisited")},
      gate:"Twentieth-verse water — stand on Stepmere first, in the east water."});
}

/* ---------- the eighteenth rematch season ----------
   The whole roster is beaten seventeen times; now every rival on
   the board wants an eighteenth season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH18_LADDER=[
  {id:"pell",name:"Old Pell",route:"latchmere",boost:.46,prize:1500,
   line:"Eighteenth season, allegedly retired. Tablemere to Latchmere, captain, and the door-latches are watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"longlatchmere",boost:.41,prize:1700,
   line:"Latchmere to Gulvane, Gullwing, the Long Unlatched-Door Run. Buoys in order. No cutting the latch water."},
  {id:"odo",name:"Captain Odo Marr",route:"porchmere",boost:.36,prize:1900,
   line:"Latchmere to Porchmere, captain, and a coin left for safe returns. Buoys in order. The step-stones are watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"longporchmere",boost:.31,prize:2050,
   line:"Porchmere to Gulvane, Gullwing, the Long Porch Run. Buoys in order. Mind the step margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"stepmere",boost:.26,prize:2350,
   line:"Porchmere to Stepmere, charter water, captain. Buoys in order. The court will hear about this either way, and Odette will have the step swept."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longstepmere",boost:.20,prize:2950,
   line:"Captain's orders, Gullwing: eighteenth season, race you proper, no quarter, supper after. The long step run, home from between Errata and Bloomfall. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"stepmere",boost:.14,prize:3800,
   line:"The eighteenth season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Porchmere to Stepmere, the Step Crossing, on step water, faster than Corin ran it. Manners impeccable — canvas otherwise."}];
function rematch18Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch18Won(id){return flag("rematch18Win_"+id)}
function rematch18Count(){
  return REMATCH18_LADDER.filter(function(r){return rematch18Won(r.id)}).length;
}
function rematch18Unlocked(i){
  return flag("rematch17LadderDone")&&(i===0||rematch18Won(REMATCH18_LADDER[i-1].id));
}
function restoreRematch16Speed(){
  REMATCH18_LADDER.forEach(function(rung){
    var r=rematch18Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch16(i){
  var rung=REMATCH18_LADDER[i],route=rematch18Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Eighteenth Rematch Season",text:"A race is already on the water, captain. The season keeps the step swept — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch18Unlocked(i)){
    scene([{who:"The Eighteenth Rematch Season",text:flag("rematch17LadderDone")?
      "That rung is covered, captain: beat "+REMATCH18_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The seventeenth-season board is chalked but covered, captain: beat the whole rival roster in the seventeenth rematch season first — Pell to Odessa herself — and every rival on the board will want an eighteenth season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Eighteenth Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch18RaceActive",i+1);
  setNum("#rematch18RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch18RaceActive",0);
    restoreRematch16Speed();
    return false;
  }
  setTimeout(function(){
    toast("EIGHTEENTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH18_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch16Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Eighteenth Rematch Season",text:"A race is already on the water, captain. The season keeps the step swept — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch17LadderDone")){
    scene([
      {who:"The Eighteenth Rematch Season",text:"The seventeenth-season board is chalked but covered, captain: beat the whole rival roster in the seventeenth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want an eighteenth season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all sixteen times first, Gullwing. Then we queue up to lose to you properly an eighteenth time, one rung at a time, and I insist on going last, on step water. Manners.”"}]);
    return;
  }
  var lines=["The eighteenth rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, an eighteenth time, pays the Eighteenth Season Pennant. Odessa's final waits on Stepmere — twentieth-verse water.",
    "Rungs beaten: "+rematch18Count()+" / "+REMATCH18_LADDER.length];
  REMATCH18_LADDER.forEach(function(rung,i){
    var route=rematch18Route(rung);
    lines.push((rematch18Won(rung.id)?"⚓ ":rematch18Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch18Won(rung.id)?" · beaten":
      rematch18Unlocked(i)?" · uncovered":" · beat "+REMATCH18_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH18_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch18Won(rung.id)?" · beaten again for pride":"")+
        (rematch18Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch18Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH18_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch16(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps the step swept.”"]}});
  scene([{who:"The Eighteenth Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:59.5,y:62.5,r:2.6,label:"The Eighteenth Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch16Ladder()}},
  {map:"world",x:69.5,y:101.5,r:2.6,label:"The Eighteenth Rematch Season board — Porchmere",verb:"READ",
   fn:function(){openRematch16Ladder()}},
  {map:"world",x:119.5,y:41.5,r:2.6,label:"The Eighteenth Rematch Season board — Stepmere",verb:"READ",
   fn:function(){openRematch16Ladder()}},
  {map:"world",x:113.5,y:35.5,r:2.3,label:"The Shore-to-Shore Regatta board — Stepmere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:120.5,y:40.5,r:2.3,label:"The Regatta Season ladder — Stepmere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint29(59.5,62.5);clearPoint29(69.5,101.5);clearPoint29(119.5,41.5);
clearPoint29(113.5,35.5);clearPoint29(120.5,40.5);
L.rematch18Ladder=REMATCH18_LADDER;
L.openRematch16Ladder=openRematch16Ladder;
L.startRematch16=startRematch16;
L.rematch18Count=rematch18Count;
L.rematch18Unlocked=rematch18Unlocked;

/* mossfoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO28=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoLatermere","cargoSomedaymere","cargoWelcomemere","cargoReturnmere","cargoHomemere","cargoWindowmere","cargoKettlemere","cargoTablemere","cargoLatchmere","cargoPorchmere","cargoStepmere"];
var _buyEntry29=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO28.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO28.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry29(e);
};
/* stepfin run mossgreen off the Stepmere dock */
var _onCatch29=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="stepmere"&&caught!=="stepfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.stepfin=(P.inv.stepfin||0)+1;
    caught="stepfin";
    setTimeout(function(){
      toast("Caught: Stepfin!","Always slipping in a breath late, mossgreen as step-light. Alma pays ◆220 — or bake it with mosspear.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch29)_onCatch29(caught,zone);
};

/* ---------- the Still Water: the twenty-first verse ----------
   On the twenty-first listening, with the whole chord heard
   again, the twentieth verse answered again, and the
   Untrod silenced, the stillness asks for the answer in
   step order — tide, above, prism, gale, the lowest step
   taken before the light above it, and the rest left on the step. Listening,
   not killing; the mystery deepens and holds. */
var stillVerse21=null,stillVerse21Cooldown=0;
function stillVerse21Done(){return num("#stillVerse21Cycle")===ngCycle29()+1}
function stillVerse21Ready(){
  return ngCycle29()>=20&&L.chordWhole&&L.chordWhole()&&flag("stillVerse20Met")&&
    num("#stillVerse20Cycle")===ngCycle29()+1&&flag("stepmereBoss")&&!stillVerse21Done();
}
var NOTE_ANSWER21=[
  {id:"tide",label:"Answer with the tide note first — G, low in the hall, the lowest step taken before any light above it.",color:"#3aa8d8",freq:392},
  {id:"above",label:"Answer with the above note — first light over the steps for whoever comes up them after.",color:"#ffd98a",freq:1046},
  {id:"prism",label:"Answer with the prism note — light through wet mossgreen, the guest seen before the greeting.",color:"#b8d88a",freq:784},
  {id:"gale",label:"Answer with the gale note last — the wind shaking the eaves, the mat still straight for the latecomer.",color:"#7ad8a8",freq:587}];
function stillVerse21Step(step){
  var want=NOTE_ANSWER21[step];
  var options=NOTE_ANSWER21.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+31))%7)-((b.freq*(step+31))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in step order — and the rest it is not asking for. Answer the four the way the step shore answers a chart: above first, captain, the porch light left on before the knock, and leave the rest on the porch. The crew holds its breath in harmony, left on the step.":
    "Note "+(step+1)+" of four, in step order. The stillness leans closer, the way a harbor leans toward a bell it has heard twenty times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse21Finale()},60);return null}
          setTimeout(function(){scene([stillVerse21Step(step+1)])},60);
          return["True, in step order. The ring under the Gullwing brightens at the edges, like a chart learning what it left on the step."];
        }
        setTimeout(function(){scene([stillVerse21Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a step-stone rung in the twentieth listening's order. Maren, quietly: “Tide, above, prism, gale, captain. Step order — the lowest step first, and the rest left on the step. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse20(){
  if(stillVerse21||!stillVerse21Ready())return false;
  stillVerse21={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the twenty-first verse is this listening's answer; the earlier
     verses will keep the step swept for another listening */
  setNum("#leviathanCycle",ngCycle29()+1);
  setNum("#stillVerse21Visits",num("#stillVerse21Visits")+1);
  [392,587,1046].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a twenty-first time — not calm, still, the way a room goes still when someone in it starts listening for the twenty-first time. The Gullwing's wake stops braiding, left on the step. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left on the step around them."},
    {who:"Maren Quill",text:"Captain. I charted this water twenty times and called the chart finished twenty times. The twenty-first listening disagrees, in mossgreen ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will leave on the porch, for whoever comes in out of the rain after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in step order. Whatever it is, it listened to the whole chord nineteen times and would like to hear it the way the step shore hears a chart. On purpose. From us."}];
  if(flag("stepmereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in step order. Some audiences are not announced to. Some audiences are answered — twenty times, and left the keeping of the step of their own."});
  lines.push(stillVerse21Step(0));
  scene(lines);
  return true;
}
function stillVerse21Finale(){
  scene([
    {who:"The Still Water",text:"Tide. Above. Prism. Gale. The four rings under the Gullwing close into one, left on the step, and the rest stay open, left on the step, the way a mossgreen mat stays straight after the guest has come in. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard twenty times."},
    {who:"The Listener",text:"...You hear it too, then. Twenty times. Not waking. Not sleeping. Listening back — and now, keeping the porch ready for whoever comes in out of the rain. Little sword-bearer. Little crew. When the chart runs out a twenty-first time, what will you leave on the step for whoever comes up it after you, the porch light on and the door unlatched beside it? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the twenty-first time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse21Withdraw()},50);return null}},
      {label:"Leave it on the porch, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse21Complete("keptonstep")},50);return null}},
      {label:"“Our names, captain and crew, left on the step.”",
       effect:function(){setTimeout(function(){stillVerse21Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse21Complete("silence")},50);return null}}]}]);
}
function stillVerse21Withdraw(){
  stillVerse21=null;stillVerse21Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, left on the step. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the twenty-first time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping of the step and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In step order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse21Complete(how){
  var first=!flag("stillVerse21Met");
  setFlag("stillVerse21Met");
  setNum("#stillVerse21Cycle",ngCycle29()+1);
  setNum("#stillVerse21Answer",how==="keptonstep"?1:how==="names"?2:3);
  stillVerse21={t:0,phase:"afterglow"};
  var gold=first?4500:2250;
  gainGold(gold,ship.x,ship.y);gainXp(first?760:380,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff29(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff29("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.twentyfirstVerse=true;
    rewardLine=" The Twenty-first Verse is yours — MENU → GEAR.";
  }
  if(how==="keptonstep")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [392,587,1046,784].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#6a9a4a",90,4.2,1.4,.12,-1.6);
  var howLines={
    keptonstep:[{who:"The Still Water",text:"Four notes go into the keeping of the step in Maren's careful hand, and the rest stays lit, together, left on the step — and under the hull, vast and unhurried, something harmonizes around the gap, the way a mossgreen porch swing harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-nine shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping of the step in Maren's careful hand — captain and crew, berth by berth, left on the step — and under the hull, vast and unhurried, something harmonizes, left on the step, the way a twenty-first keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-nine shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, left on the step, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, twenty-nine shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — twenty times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping of the step keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in step order, and it asked us a question back, and nobody can prove a word of it. Odette's door. Agnes's door. Miriam's table. Bess's kettle. Sera's table. Mira Solace's table. Odile's table. Alba's table. Berta's table. Mabel's table. Hazel's table. Briar's table. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Twenty times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE TWENTY-FIRST VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse21Ready=stillVerse21Ready;
L.startStillVerse20=startStillVerse20;
L.stillVerse21State=function(){return stillVerse21};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc29=0;
var _updatePlayer29=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the twenty-ninth shore's road, like
     every other shore's: step-stones sleep again, the
     Untrod sleeps again. The keeping of the step itself —
     stillVerse20Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#stepmereCycleSeen")!==ngCycle29()){
    setNum("#stepmereCycleSeen",ngCycle29());
    ["stepmereVisited","enteredStep","echoesStepDone","stepmereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoStepLo",0);setNum("#echoStepMid",0);setNum("#echoStepHi",0);
  }
  if(stillVerse21Cooldown>0)stillVerse21Cooldown-=dt;
  if(stillVerse21&&stillVerse21.phase==="afterglow"){
    stillVerse21.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#6a9a4a",3,1.2,1.1,.1,-.6);
    if(stillVerse21.t>26)stillVerse21=null;
  }
  /* the twenty-first verse takes this listening's Still Water once
     the twentieth verse has been answered again */
  if(stillVerse21Ready()&&stillVerse21Cooldown<=0&&!stillVerse21&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse20();
  }
  _updatePlayer29(dt);
  if(!P.started)return;
  tickAcc29+=dt;
  if(tickAcc29>=.5){
    tickAcc29=0;
    /* an eighteenth-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch16=Math.round(num("#rematch18RaceActive"));
    if(activeRematch16>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH18_LADDER[activeRematch16-1];
      setNum("#rematch18RaceActive",0);
      restoreRematch16Speed();
      if(rung&&num("#raceWins")>num("#rematch18RaceWins0")){
        var firstWin=!rematch18Won(rung.id);
        if(firstWin){
          setFlag("rematch18Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(66,P.x,P.y);
          aff29("Wren Halloway",1);
          if(rung.id==="odessa")aff29("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Eighteenth Rematch Season",text:"Rung "+activeRematch16+" of "+REMATCH18_LADDER.length+" chalks itself in mossgreen and sandstone: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch18Count()+" / "+REMATCH18_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("EIGHTEENTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch16+" / "+REMATCH18_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("EIGHTEENTH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps your best, porch light on.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("EIGHTEENTH SEASON CHALKED AS WEATHER",
          rung.name+" keeps the rung for now, porch light on. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten an eighteenth time in order */
    if(rematch18Count()>=REMATCH18_LADDER.length&&!flag("rematch18LadderDone")&&!uiOpen){
      setFlag("rematch18LadderDone");
      P.ownedGear.eighteenthSeasonPennant=true;
      aff29("Odessa Rusk",3);aff29("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Eighteenth Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten an eighteenth time in order on newer water. The Eighteenth Season Pennant flies, mossgreen and sandstone, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the eighteenth season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, left on the step.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE EIGHTEENTH SEASON","The Eighteenth Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter twenty, complete: six afternoons */
    if(leave20Count()>=6&&!flag("leave20Done")&&!uiOpen){
      setFlag("leave20Done");
      P.ownedGear.twentiethAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter twenty",text:"A steplight terrace, a porchlight terrace, a latchlight terrace, a porch green, a porchlight terrace, and a step green — six afternoons, twenty chapters each, every choice landed kindly on the step shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Twentieth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, left on the step."}],
        function(){updateObjective();
          toast("THE TWENTIETH AFTERNOON","All six chapter-twenty shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal nineteenth chapters, complete: five matters, witnessed */
    if(personal19Count()>=5&&!flag("personal19Done")&&!uiOpen){
      setFlag("personal19Done");
      P.ownedGear.nineteenthChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, nineteenth chapters",text:"A return, an atlas, a spring, a standard, and a berth — five personal matters, nineteen chapters each, every choice landed kindly on the step shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Nineteenth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, left on the step."}],
        function(){updateObjective();
          toast("THE NINETEENTH CHAPTER","All five nineteenth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse20Met")&&!flag("stepmereVisited")&&
         !flag("stepmereAnnounced")&&P.mode==="sail"){
        setFlag("stepmereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the east water off the mainland's green shoulder, between Errata and Bloomfall, above Tablemere, the step current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Stepmere, the Shore of What Was Left on the Step. Twenty-ninth shore. Steplight terraces, mosspear rows, and a deep of twenty-one step-stones."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would leave on the step, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels with the step swept. And captain: chapter twenty of shore leave and our nineteenth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse21Ready()&&num("#stillVerse21AnnouncedCycle")!==ngCycle29()+1&&
               P.mode==="sail"){
        setNum("#stillVerse21AnnouncedCycle",ngCycle29()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a twenty-first time — warm, if a stillness can be warm. The whole chord is whole a twenty-first time, the twentieth verse answered again, and something under that stillness is listening for the twenty-first verse, in step order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer left on the step. Together, as always. Quietly. In step order."}],
          function(){updateObjective()});
      }else if(flag("rematch17LadderDone")&&!flag("rematch18Announced")&&
               P.mode==="sail"){
        setFlag("rematch18Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten seventeen times, and every rival on the board wants an eighteenth season! The eighteenth rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Porchmere, and Stepmere, Gullwing. I go last, obviously, on step water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
