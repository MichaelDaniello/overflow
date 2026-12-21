/* Leviathan game script 071 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XVII, continued — Deep combat, crew shore
   leave chapter eight, crew personal quests seventh
   chapters, the sixth rematch season against the whole rival
   roster, and the ninth verse of the Still Water */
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
function npcNamed17(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle17(){return L.ngCycle?L.ngCycle():0}
function odessaSettled17(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint17(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined17(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled17();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled17();
}

/* ---------- combat: kinds, the Unkept, Ninth Keeping ----- */
var KIND17=L.kind17;
function addKind17(kind,map,x,y,scale){
  var base=(kind==="nextwraith"||kind==="unkept")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="nextwraith"?235:255)*(scale||1));
  return e;
}
var bossWarnAt17=0;
var _damageEnemy17=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unkept"&&!flag("bellsNextDone")){
    if(performance.now()-bossWarnAt17>4000){
      bossWarnAt17=performance.now();
      toast("It does not stir",
        "The Unkept sleeps until the nine tomorrow-bells stand at dawn — ring one, and its neighbors borrow the hour.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy17(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unkept"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNKEPT OPENS THE NINTH KEEPING":"THE UNKEPT CRACKS LIKE MINT GLASS",
          frac>0.5?"Next wraiths answer the ninth keeping!":"One more breath, captain — finish the ninth keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#7ad8a8",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind17("nextwraith","nextward",14,10,1.3);
          addKind17("nextwraith","nextward",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy17=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND17[e.kind]){
    var k=KIND17[e.kind];
    e.dead=e.kind==="unkept"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#7ad8a8":"#b8f2d8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"dawnpear":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unkept"&&!flag("nextmereBoss")){
      setFlag("nextmereBoss");
      aff17("Wren Halloway",3);aff17("Maren Quill",3);aff17("Tova Renn",2);aff17("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff17("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unkept",text:"...THE CREW... IS... KEPT NEXT... IN THE KEPT-NEXT SHORE... THE NINTH KEEPING... IS... WHOLE..."},
        {who:"The Nextward Deep",text:"The great mint of its body cracks along a seam of coral, and the inside of the keeping-next lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, and one new shore kept next in mint ink, in sight of the Hollow Crown."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept — and in what was kept next. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Seventeen shores, six berths, one chord, heard eight times. There is one verse left, little sword-bearer: the Still Water is listening for it, in kept-next order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Next Orb, captain, and the Ninth Keeping Blade — then Alba's kettle, Berta's kettle, Mabel's kettle, Hazel's kettle, Briar's kettle, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the seventeenth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, KEPT NEXT","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping — and the keeping-next kept around them, announced in mint ink.",7600)})},600);
    }
    return;
  }
  _killEnemy17(e);
};
var _castSpell17=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="next"){_castSpell17();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS[spell];
  if(P.mp<o.mp){toast("Not enough MP for "+o.spell,"Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=1;P.castAnimT=.5;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,64,3.8,1.1,.11,-1.8);
  [392,494,587,784,1046,1318,1568,98,2093].forEach(function(f,i){tone(f,.9,"sine",.1,null,i*.09)});
  var hit=false;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<7.5){
      damageEnemy(e,Math.round(rand(58,72))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#7ad8a8",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(28);restoreMp(13);
  if(L.addCharge)L.addCharge(12);
  toast("THE NINTH KEEPING","Everything kept next shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unkept sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova17={phase:"idle",t:3,x:0,y:0};
var _updateEnemies17=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unkept"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("bellsNextDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unkept"&&e.hp>0&&!flag("bellsNextDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies17(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova17.phase="idle";nova17.t=3;return}
  nova17.t-=dt;
  if(nova17.phase==="idle"&&nova17.t<=0){
    nova17.phase="warn";nova17.t=1.15;
    nova17.x=P.x;nova17.y=P.y;
    dmgNumber(nova17.x,nova17.y-2,"!","hurt");
    tone(2093,.3,"sine",.06,1568);
  }else if(nova17.phase==="warn"&&nova17.t<=0){
    nova17.phase="idle";nova17.t=rand(3.4,4.8);
    spawnBurst(nova17.x,nova17.y-.4,"#7ad8a8",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova17.x,nova17.y)<1.9){
      hurtPlayer(rand(35,44),nova17.x,nova17.y);
      toast("The ninth keeping lands!","It has your address, captain — kept next. Keep moving.");
    }else dmgNumber(nova17.x,nova17.y-1.8,"missed","xp");
  }
};
L.nova17State=function(){return nova17};
var _openChest17=openChest;
openChest=function(c){
  if((c.loot.orb==="next"||c.loot.gear==="ninthKeepingBlade")&&!flag("bellsNextDone")){
    SFX.deny();
    showDialogue("The next reliquary",["No lock, no keyhole — nine bell-shaped hollows in the lid, mint and coral. The tomorrow-bells are waiting, and they borrow the hour."]);
    return;
  }
  _openChest17(c);
};

/* Odessa answers the Unkept too */
var ally17=null,ally17CooldownUntil=0,ally17Summoned=false;
function bossNear17(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unkept"||e.map!==P.map||e.hp<=0||!flag("bellsNextDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa17=L.summonOdessa;
function summonOdessa17(){
  var boss=bossNear17();
  if(!boss||!flag("rivalAlly"))return _summonOdessa17();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally17){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally17Summoned||performance.now()<ally17CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally17Summoned=true;
  ally17CooldownUntil=performance.now()+90000;
  var odessa=npcNamed17("Odessa Rusk");
  ally17={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally17.x,ally17.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,78+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unkept. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa17;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear17()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa17();
  }
},true);
var _ensureHUD17=ensureHUD;
ensureHUD=function(){
  _ensureHUD17();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden17Hook){
    b.dataset.warden17Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear17()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa17();
      }
    },true);
  }
};
L.ally17State=function(){return ally17};
L.bossNear17=bossNear17;

/* the full crew, kept next: the Ninth Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="ninthkeeping"}))
  L.combos.push({id:"ninthkeeping",name:"The Ninth Keeping",crew:"the full crew",cost:90,color:"#7ad8a8",
    desc:"Six berths, one keeping-next shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("nextmereBoss")&&odessaSettled17()},
    hint:"Silence the Unkept below Nextmere, with Odessa settled one way or the other."});
function ninthKeepingSelected17(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="ninthkeeping"&&sel.unlocked());
}
function triggerNinthKeeping17(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="ninthkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the ninth keeping for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,1568,98,2093].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(62,74))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(26);
  toast("THE NINTH KEEPING","Six berths, one keeping-next: “Kept next — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo17=L.triggerCombo;
L.triggerCombo=function(){
  if(ninthKeepingSelected17())return triggerNinthKeeping17();
  return _triggerCombo17();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&ninthKeepingSelected17()){
    e.preventDefault();e.stopPropagation();audio();triggerNinthKeeping17();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&ninthKeepingSelected17()){
    e.preventDefault();e.stopPropagation();audio();triggerNinthKeeping17();
  }
},true);

/* ---------- crew shore leave, chapter eight ----------
   The crew, ashore an eighth time, further along still: each
   scene asks for chapter seven first, and pays regard for
   having come back seven times. */
var SHORE_LEAVE8=[
  {id:"wren_nextmere",x:55.5,y:84.5,crew:"Wren Halloway",needs:"leave7_wren_keptmere",
   needsWhere:"Wren on the Keptmere amber terrace",
   label:"Shore leave VIII: Wren, tomorrow meadow",
   lines:function(){return[
     {who:"Tomorrow meadow, Nextmere",text:"Wren is haggling with Dario over dawnpears with the seriousness of a treaty negotiation. Dario is losing on purpose. Some things travel every shore, and chapter eight is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter eight rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings all allowed. We used to race to a fountain. Look at us now — seventeen shores, and this one is in sight of the Hollow Crown. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆60)",
        effect:function(){
          if(P.gold<60)return["Your purse disagrees. Dario presses two dawnpears on you anyway. “For the crew,” he says. “Pay me in stories.” (+2 Dawnpears, somehow)"];
          P.gold-=60;if(P.inv.dawnpear!=null)P.inv.dawnpear+=3;aff17("Wren Halloway",2);updateHUD();
          return["Dario wraps the basket like a christening. Wren eats a dawnpear walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter eight.” (+3 Dawnpears)"]}},
       {label:"“Race you to the tomorrow-bells. Loser carries the pears.”",
        effect:function(){aff17("Wren Halloway",2);gainXp(22,P.x,P.y);
          return["She wins. She always wins; the bells witness it and keep the secret, in nine stands. You carry the pears. The kept-next shore applauds nobody in particular."]}},
       {label:"Sit in the meadow and watch the light keep next a while.",
        effect:function(){aff17("Wren Halloway",1);healPlayer(26);
          return["Meadow rows, kettle smoke, a terrace holding the sky, and the Crown on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Seventeen shores. So are we.”"]}}]}]}},
  {id:"maren_keptmere",x:31.5,y:62.5,crew:"Maren Quill",needs:"leave7_maren_tendermere",
   needsWhere:"Maren on the Tendermere hearth terrace",
   label:"Shore leave VIII: Maren, amber terrace",
   lines:function(){return[
     {who:"Amber terrace, Keptmere",text:"Maren is copying the lantern rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, eight chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping — and a shore in the middle sea that nobody charted at all, because it was kept next. Progress, captain. What does the deep sound like to you, here, in the amber?",choice:[
       {label:"“Like a question, finally answered back. Eight times.”",
        effect:function(){aff17("Maren Quill",2);gainXp(22,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in kept order. That's the whole arrangement, kept next.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff17("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff17("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The glass pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_tendermere",x:70.5,y:75.5,crew:"Tova Renn",needs:"leave7_tova_bloomfall",
   needsWhere:"Tova on the Bloomfall sun pool",
   label:"Shore leave VIII: Tova, hearth green",
   lines:function(){return[
     {who:"Hearth green, Tendermere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, an eighth time."},
     {who:"Tova Renn",text:"Warm green, warm hearth, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter eight?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff17("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Alba says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept next.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff17("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, and now the bell keeps next.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm green.”"]}},
       {label:"Share the green's warmth and say nothing at all.",
        effect:function(){aff17("Tova Renn",1);healPlayer(26);
          return["Orchard turns. Kettle sings. Some shore leave is just being warm, together, in the hearth."]}}]}]}},
  {id:"briony_bloomfall",x:128.5,y:44.5,crew:"Ser Briony Hart",needs:"leave7_briony_remainder",
   needsWhere:"Briony on the Remainder wild terrace",
   label:"Shore leave VIII: Briony, blossom terrace",
   lines:function(){return[
     {who:"Blossom terrace, Bloomfall",text:"Briony stands below the seedbeds with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter eight."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, and the bell kept it next. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff17("Ser Briony Hart",2);gainXp(22,P.x,P.y);
          return["“The arrangement.” She nods at the blossom. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff17("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff17("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The blossom pretends not to witness it, and fails, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_keptmere",x:27.5,y:61.5,crew:"Odessa Rusk",needs:"leave7_odessa_tendermere",
   needsWhere:"Odessa on the Tendermere dock",
   label:"Shore leave VIII: Odessa, Keptmere west terrace",
   lines:function(){return[
     {who:"West terrace, Keptmere",text:"Odessa Rusk is leaving a chart kept with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, eight chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter eight: no tolls, no duels, no charting anything that hums — except this shore, which the deep left kept for us, and the one in the middle sea, which it left kept next. Berta's kitchen is arguing with the amberplum terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Berta's rules.”",
        effect:function(){aff17("Odessa Rusk",2);healPlayer(28);
          return["Keptfin, amberplum, two crews arguing about whose captain eats first until Berta settles it with a spoon and leaves the count exactly as written. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept next.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff17("Odessa Rusk",2);gainXp(22,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Moth taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the amber.",
        effect:function(){aff17("Odessa Rusk",1);healPlayer(24);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the amber of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_nextmere",x:61.5,y:84.5,crew:"the full crew",needs:"leave7_crew_keptmere",
   needsWhere:"the full crew on the Keptmere lantern green",
   label:"Shore leave VIII: the full crew, tomorrow green",
   lines:function(){return[
     {who:"Tomorrow green, Nextmere",text:"Six mugs from Alba, rain pools holding the sky, dawnpears on the terrace wall, and the Nextward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping-next, with the Hollow Crown on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, and kept next. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff17("Wren Halloway",2);aff17("Maren Quill",1);aff17("Tova Renn",1);aff17("Ser Briony Hart",1);aff17("Odessa Rusk",1);gainXp(32,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Kept next,” Odessa adds, and raises her mug to the kept-next shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, seventeen shores' worth of nerve.”",
        effect:function(){aff17("Tova Renn",2);aff17("Ser Briony Hart",1);aff17("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the kept-next part of the chart.",
        effect:function(){aff17("Maren Quill",2);aff17("Wren Halloway",1);aff17("Odessa Rusk",1);
          return["“To the keeping-next,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us early.” The rain pools dip. The gulls applaud. Wisp definitely taught them that."]}}]}]}}
];
SHORE_LEAVE8.forEach(function(sl){
  clearPoint17(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined17(sl.crew)){
        showDialogue("Shore leave, chapter eight",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter eight",[
          "Chapter eight asks for chapter seven first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave8_"+sl.id)){
        showDialogue("Shore leave, chapter eight",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps next. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave8_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave8=SHORE_LEAVE8;
function leave8Count(){
  return SHORE_LEAVE8.filter(function(sl){return flag("leave8_"+sl.id)}).length;
}
L.leave8Count=leave8Count;

/* ---------- crew personal quests, seventh chapters ----------
   Each asks for the sixth chapter first, begins where that
   choice landed on Keptmere, and resolves on Nextmere, the
   seventeenth shore. Stage rides the same q.talk counter:
   12 = sixth chapter done, 13 = seventh begun, 14 = seventh
   done. Odessa's seventh chapter asks for her Keptmere shore
   leave and rides its own counter, so her sixth chapter is
   never un-written. */
var PERSONAL7=[
  {id:"wren",crew:"Wren Halloway",title:"Wren's Next",gear:"wrenNext",
   start:{x:43.5,y:63.5,label:"Personal VII: Wren, Keptmere dock"},
   resolve:{x:69.5,y:84.5,label:"Personal VII: Wren, Nextmere dock"},
   startLines:function(){return[
     {who:"Keptmere dock, the Kept Shore",text:"Wren is turning a tomorrow bell-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, and a keeping. The handwriting is hers, kept next. The token is lit, on purpose, which is new again."},
     {who:"Wren Halloway",text:"I left the keeping, captain. Now there's a shore in the middle sea that exists because the deep asked what we would keep next, and Alba keeps a bell for sailors coming home tomorrow. I want to leave a next properly — not to him, not from me. For whoever sails after next. Will you take me to Nextmere?",choice:[
       {label:"“Nextmere, then. Leave it properly, together.”",
        effect:function(){aff17("Wren Halloway",2);
          return["“Together.” She tucks the token inside her jacket like a held note. “Nextmere dock, captain, by the next stones. Ask me there — and mean it.”"]}},
       {label:"“What next does a scout leave?”",
        effect:function(){aff17("Wren Halloway",2);
          return["“A lit one, finally.” She grins, wobbly at the edges. “Nextmere, captain. Together. The compass already agrees.”"]}},
       {label:"Sit on the dock and watch the amber a while first.",
        effect:function(){aff17("Wren Halloway",1);healPlayer(24);
          return["Gulls, amber light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Nextmere, then. When you're ready. I almost am.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Nextmere dock, the Kept-Next Shore",text:"Tomorrow meadows, rain pools, and Wren reading a tomorrow bell-token aloud to the middle sea. The meadow rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with the Hollow Crown watching."},
     {who:"Wren Halloway",text:"...Huh. Kept next, I think. Captain — what does it say, for the record? I wrote it three ways and Alba refuses to choose for me.",choice:[
       {label:"“The Gullwing, wherever she is standing.”",
        effect:function(){aff17("Wren Halloway",3);P.ownedGear.wrenNext=true;gainXp(60,P.x,P.y);
          return["She presses the copy into your hand and closes your fingers over it. “Then you carry the next, captain. Wren's Next — wear it. It points at G, at home, and at me, in that order of reliability.” (Wren's Next added to your gear)"]}},
       {label:"“Nextmere, for whoever sails after next.”",
        effect:function(){aff17("Wren Halloway",3);P.ownedGear.wrenNext=true;gainXp(60,P.x,P.y);
          return["She sets it by Alba's bell, and keeps the copy for the ship. “For the next captain who sails toward humming things.” (Wren's Next added to your gear)"]}},
       {label:"“With you. It was always addressed to you anyway.”",
        effect:function(){aff17("Wren Halloway",3);P.ownedGear.wrenNext=true;gainXp(60,P.x,P.y);healPlayer(32);
          return["“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the next agrees. Especially the next.” (Wren's Next added to your gear)"]}}]}]}},
  {id:"maren",crew:"Maren Quill",title:"Maren's Next Atlas",gear:"marenNextAtlas",
   start:{x:39.5,y:61.5,label:"Personal VII: Maren, Keptmere terrace"},
   resolve:{x:65.5,y:82.5,label:"Personal VII: Maren, Nextmere terrace"},
   startLines:function(){return[
     {who:"Amber terrace, Keptmere",text:"Maren is copying the finished keeping into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth in a careful hand. After it, one more page — kept next in mint ink that is not hers, with a shore in the middle sea."},
     {who:"Maren Quill",text:"I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, and the keeping for one after that. Now the deep has left my atlas kept next. Wyn Quire keeps the nextwright's bothy on Nextmere. I want the atlas finished properly — keeper to nextwright. Will you take me?",choice:[
       {label:"“Nextmere, then. Finish the atlas properly.”",
        effect:function(){aff17("Maren Quill",2);
          return["“Properly.” She rolls the atlas like a treaty. “Tomorrow terrace, captain. Lantern lit, chart open, keeping-next coming. That's the whole arrangement.”"]}},
       {label:"“Ready to be left kept next by the deep?”",
        effect:function(){aff17("Maren Quill",2);
          return["“The rule was a keeper stays.” She looks at the mint ink, then at you. “Then a captain asked, seven times. Nextmere, captain. Let's finish the atlas.”"]}},
       {label:"Leave a coin by the terrace stones together first.",
        effect:function(){aff17("Maren Quill",1);healPlayer(24);
          return["Two coins, side by side, for safe returns. The amber ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping-next, and the last margin.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Tomorrow terrace, Nextmere",text:"Wyn Quire's meadow-cloth covers the terrace stones, mint ink and white saltglass in a careful hand. Maren opens the atlas to the kept-next page and waits, pen ready, lantern lit against a keeping-next that is listening politely."},
     {who:"Maren Quill",text:"Honestly, captain. Eleven years of dark margins come down to one kept-next line. What do I write under Nextmere?",choice:[
       {label:"“Here be listening — kept next, politely.”",
        effect:function(){aff17("Maren Quill",3);P.ownedGear.marenNextAtlas=true;gainXp(60,P.x,P.y);
          return["She writes it word for word, and under it, smaller: 'charted from inside, with crew, kept next.' Wyn pretends not to applaud. “For the atlas,” Maren says, and presses the page on you. (Maren's Next Atlas added to your gear)"]}},
       {label:"“Here be tomorrow, if you sail it right.”",
        effect:function(){aff17("Maren Quill",3);P.ownedGear.marenNextAtlas=true;gainXp(60,P.x,P.y);healPlayer(32);
          return["“Tomorrow.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping-next from inside it, in sight of the Hollow Crown. Progress, captain.” (Maren's Next Atlas added to your gear)"]}},
       {label:"Leave the last line blank, together, for whoever sails after next.",
        effect:function(){aff17("Maren Quill",3);aff17("Wyn Quire",2);P.ownedGear.marenNextAtlas=true;gainXp(60,P.x,P.y);
          return["They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping-nexts are the next crew's,” Maren says, smiling. (Maren's Next Atlas added to your gear)"]}}]}]}},
  {id:"tova",crew:"Tova Renn",title:"Tova's Next Spring",gear:"tovaNextSpring",
   start:{x:38.5,y:65.5,label:"Personal VII: Tova, Keptmere south terrace"},
   resolve:{x:64.5,y:86.5,label:"Personal VII: Tova, Nextmere south terrace"},
   startLines:function(){return[
     {who:"South terrace, Keptmere",text:"Tova is standing in the shallows with her sleeves rolled, thawing in amber light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping-next."},
     {who:"Tova Renn",text:"Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, and my keeping here, captain. Now I want the kept-next shore: rain pool, meadow rows, no ice anywhere in the story. Nextmere. Will you take me?",choice:[
       {label:"“Nextmere's rain pool. Warmest keeping-next we know.”",
        effect:function(){aff17("Tova Renn",2);
          return["“Kept-next shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”"]}},
       {label:"“Staying by choice still suits you.”",
        effect:function(){aff17("Tova Renn",2);
          return["“It does if the keeping-next does it with me.” She grins into the steam. “Nextmere, captain. Defrosting in the middle sea this time — with crew.”"]}},
       {label:"Share the pool in silence a while first.",
        effect:function(){aff17("Tova Renn",1);healPlayer(24);
          return["Steam, amber light, eight notes breathing in. “Nextmere next, captain. The rain pool. I owe the cold a goodbye said in warmth.”"]}}]}]},
   resolveLines:function(){return[
     {who:"South terrace, Nextmere",text:"Steam over bright water beyond, dawnpears on the wall, meadow rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping-next, entirely."},
     {who:"Tova Renn",text:"Ask me properly, captain. Warm water, kept-next shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",choice:[
       {label:"“Warmth. For Frostmere, and for us.”",
        effect:function(){aff17("Tova Renn",3);P.ownedGear.tovaNextSpring=true;gainXp(60,P.x,P.y);healPlayer(36);
          return["“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, full crew. Best trade Frostmere ever made.” (Tova's Next Spring added to your gear)"]}},
       {label:"“Staying. By choice, in the keeping-next.”",
        effect:function(){aff17("Tova Renn",3);P.ownedGear.tovaNextSpring=true;gainXp(60,P.x,P.y);
          return["“Staying by choice is different.” She raises a mug Alba left on the stones. “Alba says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept next to seven.” (Tova's Next Spring added to your gear)"]}},
       {label:"Share the pool in silence and let the bells answer.",
        effect:function(){aff17("Tova Renn",3);P.ownedGear.tovaNextSpring=true;gainXp(60,P.x,P.y);
          return["Steam, mint light, eight notes breathing in. Some answers are just being warm, together, in the keeping-next. (Tova's Next Spring added to your gear)"]}}]}]}},
  {id:"briony",crew:"Ser Briony Hart",title:"Briony's Next Standard",gear:"brionyNextStandard",
   start:{x:37.5,y:64.5,label:"Personal VII: Briony, Keptmere green"},
   resolve:{x:63.5,y:85.5,label:"Personal VII: Briony, Nextmere green"},
   startLines:function(){return[
     {who:"Lantern green, Keptmere",text:"Briony is reading the amber terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a mint ribbon is tied where the herald's knot should be."},
     {who:"Ser Briony Hart",text:"I announced us here, captain, to the eighth note itself. Now there is a seventeenth shore keeping the keeping-next in tomorrow-bells, in the middle sea, and a herald should announce her crew there too — properly, within sight of the Hollow Crown. Will you take me?",choice:[
       {label:"“Nextmere's tomorrow green. Announce us properly.”",
        effect:function(){aff17("Ser Briony Hart",2);
          return["“Properly.” She stands herald-straight and tries not to grin. “Tomorrow green, captain, below the terrace. Standard furled until the moment. That's the order of things.”"]}},
       {label:"“What will you announce, this time?”",
        effect:function(){aff17("Ser Briony Hart",2);
          return["“Us. All of it, kept next.” No deliberation at all. “Six berths, seventeen shores, one chord. Tomorrow green, captain. Let the keeping-next hear it.”"]}},
       {label:"Watch the amber a while first.",
        effect:function(){aff17("Ser Briony Hart",1);healPlayer(24);
          return["Amber, lantern light, slow time below. “Three hundred years of weather,” Briony says. “Now Nextmere, and an announcement in the middle sea.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Tomorrow green, Nextmere",text:"Tomorrow meadows, white saltglass, and the meadow rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair."},
     {who:"Ser Briony Hart",text:"Last choice is yours, captain, and then I announce it to the keeping-next itself. Who are we, for the record — kept next?",choice:[
       {label:"“The crew of the Gullwing. Together, as always.”",
        effect:function(){aff17("Ser Briony Hart",3);P.ownedGear.brionyNextStandard=true;gainXp(60,P.x,P.y);
          return["“HEAR YE.” The bells ripple once, in eight notes. “The crew of the Gullwing — six berths, seventeen shores, one chord — together, as always!” She ties the mint ribbon to your satchel. (Briony's Next Standard added to your gear)"]}},
       {label:"“Listeners. Above, below, and kept next, politely.”",
        effect:function(){aff17("Ser Briony Hart",3);P.ownedGear.brionyNextStandard=true;gainXp(60,P.x,P.y);
          return["“HEAR YE.” Her voice carries to the dock, and the Crown answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, and in the keeping-next, who listen back politely!” The bells glow the color of dawn. (Briony's Next Standard added to your gear)"]}},
       {label:"“Yours to announce, herald. Make it yours.”",
        effect:function(){aff17("Ser Briony Hart",3);P.ownedGear.brionyNextStandard=true;gainXp(60,P.x,P.y);healPlayer(32);
          return["She goes quiet, then stands taller than the bells. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, kept next!” The banners at home will hear about this. So will the keeping-next. (Briony's Next Standard added to your gear)"]}}]}]}},
  {id:"odessa",crew:"Odessa Rusk",title:"Odessa's Next Berth",gear:"odessaNextBerth",
   start:{x:44.5,y:61.5,label:"Personal VII: Odessa, Keptmere dock"},
   resolve:{x:70.5,y:82.5,label:"Personal VII: Odessa, Nextmere dock"},
   startLines:function(){return[
     {who:"Keptmere dock, the Kept Shore",text:"Odessa Rusk is leaving a chart kept with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and kept next."},
     {who:"Captain Odessa Rusk",text:"A personal matter, Gullwing, which I do not have, officially, seventh chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a kept-next shore in the middle sea with a nextwright's bothy, and Wyn Quire will witness a kept-next berth properly. Will you take me to Nextmere and watch me claim it?",choice:[
       {label:"“Nextmere, then. Claim it properly, together.”",
        effect:function(){aff17("Odessa Rusk",2);
          return["“Together.” She folds the berth fair-copy like a treaty. “Nextmere dock, captain, by the next stones. Ask me there — and mean it. Manners impeccable, keeping-next otherwise.”"]}},
       {label:"“What does a captain claim, seventh chapter?”",
        effect:function(){aff17("Odessa Rusk",2);
          return["“Her own keeping-next, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Nextmere, Gullwing. Together. The Knife already agrees.”"]}},
       {label:"Sit on the dock and watch both ships a while first.",
        effect:function(){aff17("Odessa Rusk",1);healPlayer(24);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the amber. “Nextmere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Nextmere dock, the Kept-Next Shore",text:"Tomorrow meadows, rain pools, and Captain Odessa Rusk claiming her own kept-next berth under her own nameplate, witnessed by Wyn Quire, two crews, and every gull in the middle sea. The bells answer a fraction late, in G."},
     {who:"Captain Odessa Rusk",text:"...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Wyn refuses to choose for me. Manners impeccable, Gullwing. Choose.",choice:[
       {label:"“Odessa Rusk, captain of the Polite Knife.”",
        effect:function(){aff17("Odessa Rusk",3);P.ownedGear.odessaNextBerth=true;gainXp(60,P.x,P.y);
          return["She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Next Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.” (Odessa's Next Berth added to your gear)"]}},
       {label:"“Odessa Rusk, sixth berth of the Gullwing.”",
        effect:function(){aff17("Odessa Rusk",3);P.ownedGear.odessaNextBerth=true;gainXp(60,P.x,P.y);healPlayer(32);
          return["“Sixth berth, claimed and kept next lit.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping-next. Together, as always — just with more bells.” (Odessa's Next Berth added to your gear)"]}},
       {label:"“Yours to claim, captain. Make it yours.”",
        effect:function(){aff17("Odessa Rusk",3);P.ownedGear.odessaNextBerth=true;gainXp(60,P.x,P.y);
          return["She goes quiet, then claims taller than the bells. “Odessa Rusk,” she announces, to the keeping-next itself. “Captain, crew, rival, ally — kept next, and mine.” The gulls applaud. Wisp definitely taught them that. (Odessa's Next Berth added to your gear)"]}}]}]}}
];
function personal7Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal7SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal7Need(q){return q.id==="odessa"?6:12}
function personal7Begun(q){return q.id==="odessa"?7:13}
function personal7DoneStage(q){return q.id==="odessa"?8:14}
PERSONAL7.forEach(function(q){
  clearPoint17(q.start.x,q.start.y);
  clearPoint17(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal7Stage(q);
      if(!crewJoined17(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a seventh chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a seventh chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave8_odessa_keptmere")){
        showDialogue(q.title,["A seventh chapter waits here, captain — but Odessa's Keptmere shore leave comes first. Take the afternoon with her on the west terrace, chapter eight of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal7Need(q)){
        showDialogue(q.title,["A seventh chapter waits here, captain — but the sixth comes first. See "+q.crew.split(" ")[0]+"'s sixth personal matter through on Keptmere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal7DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping-next. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal7Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Nextmere — "+q.resolve.label.replace("Personal VII: ","")+". The memory builds, like a chart, kept next."]);
        return;
      }
      personal7SetStage(q,personal7Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal7Stage(q);
      if(!crewJoined17(q.crew)||st<personal7Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the seventh chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal VII: ","")+"."]);
        return;
      }
      if(st>=personal7DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping-next. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal7SetStage(q,personal7DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests7=PERSONAL7;
L.personal7Stage=function(id){
  var q=PERSONAL7.filter(function(x){return x.id===id})[0];
  return q?personal7Stage(q):0;
};
function personal7Count(){
  return PERSONAL7.filter(function(q){
    return personal7Stage(q)>=personal7DoneStage(q)}).length;
}
L.personal7Count=personal7Count;

/* ---------- two new routes on the next run ---------- */
if(L.races){
  if(!L.races.some(function(r){return r.id==="nextmere"}))
    L.races.push({id:"nextmere",name:"Keptmere → Nextmere",from:"keptmere",to:"nextmere",
      buoys:[[50,72],[56,78]],rival:"Captain Odessa Rusk",speed:9.0,par:30,prize:2100,
      known:function(){return flag("nextmereVisited")},
      gate:"Eighth-verse water — stand on Nextmere first, in the middle sea."});
  if(!L.races.some(function(r){return r.id==="longnextmere"}))
    L.races.push({id:"longnextmere",name:"Nextmere → Gulvane (the Long Next Run)",from:"nextmere",to:"harbor",
      buoys:[[78,80],[84,68]],rival:"Bex, first mate of the Knife",speed:9.1,par:36,prize:2150,
      known:function(){return flag("nextmereVisited")},
      gate:"Eighth-verse water — stand on Nextmere first, in the middle sea."});
}

/* ---------- the sixth rematch season ----------
   The whole roster is beaten five times; now every rival on
   the board wants a sixth season, on the newest water, faster
   still. Seven rungs, in order. Wins ride in q.scenes, the
   active rung in q.talk, so the season survives save codes and
   a mid-race load simply chalks the rung down as weather. */
var REMATCH6_LADDER=[
  {id:"pell",name:"Old Pell",route:"bloomfall",boost:.4,prize:650,
   line:"Sixth season, allegedly retired. Remainder to Bloomfall, captain, and Sister Lowtide is watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"tendermere",boost:.35,prize:800,
   line:"The tended run, Gullwing, the way the seasons taught us. Buoys in order. No cutting the pale water."},
  {id:"odo",name:"Captain Odo Marr",route:"longtendermere",boost:.3,prize:950,
   line:"The short hearth run, captain, and a coin left for safe returns. Buoys in order. The orchard is watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"keptmere",boost:.25,prize:1100,
   line:"Tendermere to Keptmere, Gullwing. Buoys in order. Mind the kept margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"longkeptmere",boost:.2,prize:1350,
   line:"The short kept run, captain, charter water. Buoys in order. The court will hear about this either way."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longnextmere",boost:.15,prize:1600,
   line:"Captain's orders, Gullwing: sixth season, race you proper, no quarter, supper after. The long next run. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"nextmere",boost:.1,prize:2100,
   line:"The sixth season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Keptmere to Nextmere, on kept-next water. Manners impeccable — canvas otherwise."}];
function rematch6Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch6Won(id){return flag("rematch6Win_"+id)}
function rematch6Count(){
  return REMATCH6_LADDER.filter(function(r){return rematch6Won(r.id)}).length;
}
function rematch6Unlocked(i){
  return flag("rematch5LadderDone")&&(i===0||rematch6Won(REMATCH6_LADDER[i-1].id));
}
function restoreRematch6Speed(){
  REMATCH6_LADDER.forEach(function(rung){
    var r=rematch6Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch6(i){
  var rung=REMATCH6_LADDER[i],route=rematch6Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Sixth Rematch Season",text:"A race is already on the water, captain. The season keeps next — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch6Unlocked(i)){
    scene([{who:"The Sixth Rematch Season",text:flag("rematch5LadderDone")?
      "That rung is covered, captain: beat "+REMATCH6_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The sixth-season board is chalked but covered, captain: beat the whole rival roster in the fifth rematch season first — Pell to Odessa herself — and every rival on the board will want a sixth season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Sixth Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch6RaceActive",i+1);
  setNum("#rematch6RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch6RaceActive",0);
    restoreRematch6Speed();
    return false;
  }
  setTimeout(function(){
    toast("SIXTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH6_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch6Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Sixth Rematch Season",text:"A race is already on the water, captain. The season keeps next — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch5LadderDone")){
    scene([
      {who:"The Sixth Rematch Season",text:"The sixth-season board is chalked but covered, captain: beat the whole rival roster in the fifth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a sixth season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all five times first, Gullwing. Then we queue up to lose to you properly a sixth time, one rung at a time, and I insist on going last, on kept-next water. Manners.”"}]);
    return;
  }
  var lines=["The sixth rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a sixth time, pays the Sixth Season Pennant. Odessa's final waits on Nextmere — eighth-verse water.",
    "Rungs beaten: "+rematch6Count()+" / "+REMATCH6_LADDER.length];
  REMATCH6_LADDER.forEach(function(rung,i){
    var route=rematch6Route(rung);
    lines.push((rematch6Won(rung.id)?"⚓ ":rematch6Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch6Won(rung.id)?" · beaten":
      rematch6Unlocked(i)?" · uncovered":" · beat "+REMATCH6_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH6_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch6Won(rung.id)?" · beaten again for pride":"")+
        (rematch6Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch6Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH6_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch6(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps next.”"]}});
  scene([{who:"The Sixth Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:59.5,y:59.5,r:2.6,label:"The Sixth Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch6Ladder()}},
  {map:"world",x:31.5,y:65.5,r:2.6,label:"The Sixth Rematch Season board — Keptmere",verb:"READ",
   fn:function(){openRematch6Ladder()}},
  {map:"world",x:56.5,y:86.5,r:2.6,label:"The Sixth Rematch Season board — Nextmere",verb:"READ",
   fn:function(){openRematch6Ladder()}},
  {map:"world",x:55.5,y:81.5,r:2.3,label:"The Shore-to-Shore Regatta board — Nextmere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:54.5,y:85.5,r:2.3,label:"The Regatta Season ladder — Nextmere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint17(59.5,59.5);clearPoint17(31.5,65.5);clearPoint17(56.5,86.5);
clearPoint17(55.5,81.5);clearPoint17(54.5,85.5);
L.rematch6Ladder=REMATCH6_LADDER;
L.openRematch6Ladder=openRematch6Ladder;
L.startRematch6=startRematch6;
L.rematch6Count=rematch6Count;
L.rematch6Unlocked=rematch6Unlocked;

/* tomorrow seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO17=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere"];
var _buyEntry17=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO17.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO17.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry17(e);
};
/* nextfin run mint-bright off the Nextmere dock */
var _onCatch17=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="nextmere"&&caught!=="nextfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.nextfin=(P.inv.nextfin||0)+1;
    caught="nextfin";
    setTimeout(function(){
      toast("Caught: Nextfin!","Always arriving a breath early, mint as kept-next light. Dario pays ◆112 — or bake it with dawnpear.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch17)_onCatch17(caught,zone);
};

/* ---------- the Still Water: the ninth verse ----------
   On the ninth listening, with the whole chord heard again,
   the eighth verse answered again, and the Unkept silenced,
   the stillness asks for the answer in kept-next order —
   prism, tide, above, gale, and the rest left kept next, on
   purpose. Listening, not killing; the mystery deepens and
   holds. */
var stillVerse9=null,stillVerse9Cooldown=0;
function stillVerse9Done(){return num("#stillVerse9Cycle")===ngCycle17()+1}
function stillVerse9Ready(){
  return ngCycle17()>=8&&L.chordWhole&&L.chordWhole()&&flag("stillVerse8Met")&&
    num("#stillVerse8Cycle")===ngCycle17()+1&&flag("nextmereBoss")&&!stillVerse9Done();
}
var NOTE_ANSWER9=[
  {id:"prism",label:"Answer with the prism note first — light, folded true, kept next.",color:"#b8e8e2",freq:784},
  {id:"tide",label:"Answer with the tide note — G, warm as a held hand.",color:"#3aa8d8",freq:392},
  {id:"above",label:"Answer with the above note — first light, announced properly.",color:"#ffd98a",freq:1046},
  {id:"gale",label:"Answer with the bell note — the gale, rung under water.",color:"#7ad8a8",freq:587}];
function stillVerse9Step(step){
  var want=NOTE_ANSWER9[step];
  var options=NOTE_ANSWER9.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+29))%7)-((b.freq*(step+29))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in kept-next order — and the rest it is not asking for. Answer the four the way the kept-next shore answers a chart: prism first, captain, tomorrowward, and leave the rest kept next. The crew holds its breath in harmony, kept next.":
    "Note "+(step+1)+" of four, in kept-next order. The stillness leans closer, the way a harbor leans toward a bell it has heard eight times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse9Finale()},60);return null}
          setTimeout(function(){scene([stillVerse9Step(step+1)])},60);
          return["True, in kept-next order. The ring under the Gullwing brightens at the edges, like a chart learning what it left kept next."];
        }
        setTimeout(function(){scene([stillVerse9Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a bell rung in the eighth listening's order. Maren, quietly: “Prism, tide, above, gale, captain. Kept-next order, tomorrowward — and the rest left kept next. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse9(){
  if(stillVerse9||!stillVerse9Ready())return false;
  stillVerse9={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the ninth verse is this listening's answer; the earlier
     verses will keep next for another listening */
  setNum("#leviathanCycle",ngCycle17()+1);
  setNum("#stillVerse9Visits",num("#stillVerse9Visits")+1);
  [784,392,1046].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a ninth time — not calm, still, the way a room goes still when someone in it starts listening for the ninth time. The Gullwing's wake stops braiding, kept next. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left kept next around them."},
    {who:"Maren Quill",text:"Captain. I charted this water eight times and called the chart finished eight times. The ninth listening disagrees, in mint ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will keep after next."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in kept-next order. Whatever it is, it listened to the whole chord eight times and would like to hear it the way the kept-next shore hears a chart. On purpose. From us."}];
  if(flag("nextmereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in kept-next order. Some audiences are not announced to. Some audiences are answered — nine times, and left the keeping-next of their own."});
  lines.push(stillVerse9Step(0));
  scene(lines);
  return true;
}
function stillVerse9Finale(){
  scene([
    {who:"The Still Water",text:"Prism. Tide. Above. Gale. The four rings under the Gullwing close into one, kept next, and the rest stay open, kept next, the way a bell stays open to weather. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard nine times."},
    {who:"The Listener",text:"...You hear it too, then. Nine times. Not waking. Not sleeping. Listening back — and now, keeping next. Little sword-bearer. Little crew. When the chart runs out a ninth time, what will you keep after next? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the ninth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse9Withdraw()},50);return null}},
      {label:"Leave the rest kept next, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse9Complete("keptnext")},50);return null}},
      {label:"“Our names, captain and crew, kept next.”",
       effect:function(){setTimeout(function(){stillVerse9Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse9Complete("silence")},50);return null}}]}]);
}
function stillVerse9Withdraw(){
  stillVerse9=null;stillVerse9Cooldown=45;
  gainXp(52,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, kept next. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the ninth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping-next and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In kept-next order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse9Complete(how){
  var first=!flag("stillVerse9Met");
  setFlag("stillVerse9Met");
  setNum("#stillVerse9Cycle",ngCycle17()+1);
  setNum("#stillVerse9Answer",how==="keptnext"?1:how==="names"?2:3);
  stillVerse9={t:0,phase:"afterglow"};
  var gold=first?2150:1075;
  gainGold(gold,ship.x,ship.y);gainXp(first?400:200,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff17(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff17("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.ninthVerse=true;
    rewardLine=" The Ninth Verse is yours — MENU → GEAR.";
  }
  if(how==="keptnext")gainXp(95,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [784,392,1046,587].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#7ad8a8",90,4.2,1.4,.12,-1.6);
  var howLines={
    keptnext:[{who:"The Still Water",text:"Four notes go into the keeping-next in Maren's careful hand, and the rest stays kept next, together, kept next — and under the hull, vast and unhurried, something harmonizes around the gap, the way a bell harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, seventeen shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping-next in Maren's careful hand — captain and crew, berth by berth, kept next — and under the hull, vast and unhurried, something harmonizes, kept next, the way a ninth keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, seventeen shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, kept next, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, seventeen shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — nine times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping-next keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in kept-next order, and it asked us a question back, and nobody can prove a word of it. Alba's kettle. Berta's kettle. Mabel's kettle. Hazel's kettle. Briar's kettle. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Nine times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE NINTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse9Ready=stillVerse9Ready;
L.startStillVerse9=startStillVerse9;
L.stillVerse9State=function(){return stillVerse9};

/* ---------- the tick: cycle resets, seasons, verse, news ----- */
var tickAcc17=0;
var _updatePlayer17=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the seventeenth shore's road, like
     every other shore's: tomorrow-bells sleep again, the
     Unkept sleeps again. The keeping-next itself —
     stillVerse8Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept next. */
  if(num("#nextmereCycleSeen")!==ngCycle17()){
    setNum("#nextmereCycleSeen",ngCycle17());
    ["nextmereVisited","enteredNextward","bellsNextDone","nextmereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    /* dusk, noon, noon, dusk, dusk, dusk, noon, dusk, night,
       base-4 rank 236182, split under the sanitizer ceiling */
    setNum("#bellsNextA",418);setNum("#bellsNextB",236);
  }
  if(stillVerse9Cooldown>0)stillVerse9Cooldown-=dt;
  if(stillVerse9&&stillVerse9.phase==="afterglow"){
    stillVerse9.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#7ad8a8",3,1.2,1.1,.1,-.6);
    if(stillVerse9.t>26)stillVerse9=null;
  }
  /* the ninth verse takes this listening's Still Water once
     the eighth verse has been answered again */
  if(stillVerse9Ready()&&stillVerse9Cooldown<=0&&!stillVerse9&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse9();
  }
  _updatePlayer17(dt);
  if(!P.started)return;
  tickAcc17+=dt;
  if(tickAcc17>=.5){
    tickAcc17=0;
    /* a sixth-season rung pays its due once the finish scene
       clears; a loss or a struck race chalks down as weather */
    var activeRematch6=Math.round(num("#rematch6RaceActive"));
    if(activeRematch6>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH6_LADDER[activeRematch6-1];
      setNum("#rematch6RaceActive",0);
      restoreRematch6Speed();
      if(rung&&num("#raceWins")>num("#rematch6RaceWins0")){
        var firstWin=!rematch6Won(rung.id);
        if(firstWin){
          setFlag("rematch6Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(60,P.x,P.y);
          aff17("Wren Halloway",1);
          if(rung.id==="odessa")aff17("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Sixth Rematch Season",text:"Rung "+activeRematch6+" of "+REMATCH6_LADDER.length+" chalks itself in mint and coral: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch6Count()+" / "+REMATCH6_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("SIXTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch6+" / "+REMATCH6_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("SIXTH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps next your best.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("SIXTH SEASON CHALKED AS WEATHER",
          rung.name+" keeps next the rung for now. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a sixth time in order */
    if(rematch6Count()>=REMATCH6_LADDER.length&&!flag("rematch6LadderDone")&&!uiOpen){
      setFlag("rematch6LadderDone");
      P.ownedGear.sixthSeasonPennant=true;
      aff17("Odessa Rusk",3);aff17("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Sixth Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a sixth time in order on newer water. The Sixth Season Pennant flies, mint and coral, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the sixth season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, kept next.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE SIXTH SEASON","The Sixth Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter eight, complete: six afternoons */
    if(leave8Count()>=6&&!flag("leave8Done")&&!uiOpen){
      setFlag("leave8Done");
      P.ownedGear.eighthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter eight",text:"A tomorrow meadow, an amber terrace, a hearth green, a blossom terrace, a west terrace, and a tomorrow green — six afternoons, eight chapters each, every choice landed kindly on the kept-next shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Eighth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, kept next."}],
        function(){updateObjective();
          toast("THE EIGHTH AFTERNOON","All six chapter-eight shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal seventh chapters, complete: five matters, witnessed */
    if(personal7Count()>=5&&!flag("personal7Done")&&!uiOpen){
      setFlag("personal7Done");
      P.ownedGear.seventhChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, seventh chapters",text:"A next, an atlas, a spring, a standard, and a berth — five personal matters, seven chapters each, every choice landed kindly on the kept-next shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Seventh Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, kept next."}],
        function(){updateObjective();
          toast("THE SEVENTH CHAPTER","All five seventh chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse8Met")&&!flag("nextmereVisited")&&
         !flag("nextmereAnnounced")&&P.mode==="sail"){
        setFlag("nextmereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the middle sea south of Tendermere, north of the Hollow Crown, the next current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Nextmere, the Kept-Next Shore. Seventeenth shore. Tomorrow meadows, dawnpear terraces, and a deep of nine tomorrow-bells."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would keep next, and waited for the answer to become a place — in water we've sailed for years. Together, as always — eat before the dungeon. This one's rule travels kept next. And captain: chapter eight of shore leave and our seventh chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse9Ready()&&num("#stillVerse9AnnouncedCycle")!==ngCycle17()+1&&
               P.mode==="sail"){
        setNum("#stillVerse9AnnouncedCycle",ngCycle17()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a ninth time — kept next, if a stillness can be kept next. The whole chord is whole a ninth time, the eighth verse answered again, and something under that stillness is listening for the ninth verse, in kept-next order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer kept next. Together, as always. Quietly. In kept-next order."}],
          function(){updateObjective()});
      }else if(flag("rematch5LadderDone")&&!flag("rematch6Announced")&&
               P.mode==="sail"){
        setFlag("rematch6Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten five times, and every rival on the board wants a sixth season! The sixth rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Keptmere, and Nextmere, Gullwing. I go last, obviously, on kept-next water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
