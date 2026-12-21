/* Leviathan game script 121 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XXVII, continued — Deep combat, crew shore
   leave chapter eighteen, crew personal quests seventeenth chapters,
   the sixteenth rematch season against the whole rival
   roster, and the nineteenth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff27(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed27(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle27(){return L.ngCycle?L.ngCycle():0}
function odessaSettled27(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint27(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined27(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled27();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled27();
}

/* ---------- combat: kinds, the Unarrived, Nineteenth Keeping -- */
var KIND27=L.kind27;
function addKind27(kind,map,x,y,scale){
  var base=(kind==="latchwraith"||kind==="unarrived")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="latchwraith"?360:380)*(scale||1));
  return e;
}
var bossWarnAt27=0;
var _damageEnemy27=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unarrived"&&!flag("echoesLatchDone")){
    if(performance.now()-bossWarnAt27>4000){
      bossWarnAt27=performance.now();
      toast("It does not stir",
        "The Unarrived sleeps until the nineteen door-latches stand unlatched together — six doors down, nearest five untouched.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy27(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unarrived"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNARRIVED OPENS THE NINETEENTH KEEPING":"THE UNARRIVED CRACKS LIKE AMBERGLASS",
          frac>0.5?"Latch wraiths answer the nineteenth keeping!":"One more breath, captain — finish the nineteenth keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#2e8a7a",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind27("latchwraith","latchdeep",14,10,1.3);
          addKind27("latchwraith","latchdeep",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy27=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND27[e.kind]){
    var k=KIND27[e.kind];
    e.dead=e.kind==="unarrived"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#2e8a7a":"#fff3d8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"hingefig":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unarrived"&&!flag("latchmereBoss")){
      setFlag("latchmereBoss");
      aff27("Wren Halloway",3);aff27("Maren Quill",3);aff27("Tova Renn",2);aff27("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff27("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unarrived",text:"...THE DOOR... IS... UNLATCHED... IN THE DOOR-UNLATCHED SHORE... THE NINETEENTH KEEPING... IS... WHOLE..."},
        {who:"The Latchward Deep",text:"The great amberglass of its body cracks along a seam of doorstone, and the inside of the keeping of the unlatched door lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, lantern-light, bell-light, shell-light, amberglass light, and one new shore with the door left unlatched in amberglass ink, in sight of Keptmere's lanterns and Tendermere's hearth-smoke."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended, in what was left kept, in what was kept next, in what was kept after next, in what was left set at the table — and in what was left with the door unlatched. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Twenty-seven shores, six berths, one chord, heard eighteen times. There is one verse left, little sword-bearer: the Still Water is listening for it, in latch order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Latch Orb, captain, and the Nineteenth Keeping Blade — then Miriam's door, Cora's table, Bess's kettle, Mira Solace's table, Odile's table, Alba's table, Berta's table, Mabel's table, Hazel's table, Briar's table, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the twenty-sixth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, DOOR UNLATCHED","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth, keeping, keeping-next, keeping-after-next, keeping of the set table — and the keeping of the unlatched door around them, announced in amberglass ink.",7600)})},600);
    }
    return;
  }
  _killEnemy27(e);
};
var _castSpell27=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="latch"){_castSpell27();return}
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
      damageEnemy(e,Math.round(rand(90,104))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#2e8a7a",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(40);restoreMp(19);
  if(L.addCharge)L.addCharge(12);
  toast("THE NINETEENTH KEEPING","Everything with the door left unlatched shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Unarrived sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova27={phase:"idle",t:3,x:0,y:0};
var _updateEnemies27=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unarrived"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("echoesLatchDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unarrived"&&e.hp>0&&!flag("echoesLatchDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies27(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova27.phase="idle";nova27.t=3;return}
  nova27.t-=dt;
  if(nova27.phase==="idle"&&nova27.t<=0){
    nova27.phase="warn";nova27.t=1.15;
    nova27.x=P.x;nova27.y=P.y;
    dmgNumber(nova27.x,nova27.y-2,"!","hurt");
    tone(2349,.3,"sine",.06,1760);
  }else if(nova27.phase==="warn"&&nova27.t<=0){
    nova27.phase="idle";nova27.t=rand(3.4,4.8);
    spawnBurst(nova27.x,nova27.y-.4,"#2e8a7a",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova27.x,nova27.y)<1.9){
      hurtPlayer(rand(58,70),nova27.x,nova27.y);
      toast("The nineteenth keeping lands!","It has your address, captain — and the door is unlatched. Keep moving.");
    }else dmgNumber(nova27.x,nova27.y-1.8,"missed","xp");
  }
};
L.nova27State=function(){return nova27};
var _openChest27=openChest;
openChest=function(c){
  if((c.loot.orb==="latch"||c.loot.gear==="nineteenthKeepingBlade")&&!flag("echoesLatchDone")){
    SFX.deny();
    showDialogue("The latch reliquary",["No lock, no keyhole — nineteen latch-shaped hollows in the lid, amberglass and doorstone. The door-latches are waiting to be unlatched together, six doors at a time."]);
    return;
  }
  _openChest27(c);
};

/* Odessa answers the Unarrived too */
var ally27=null,ally27CooldownUntil=0,ally27Summoned=false;
function bossNear27(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unarrived"||e.map!==P.map||e.hp<=0||!flag("echoesLatchDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa27=L.summonOdessa;
function summonOdessa27(){
  var boss=bossNear27();
  if(!boss||!flag("rivalAlly"))return _summonOdessa27();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally27){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally27Summoned||performance.now()<ally27CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally27Summoned=true;
  ally27CooldownUntil=performance.now()+90000;
  var odessa=npcNamed27("Odessa Rusk");
  ally27={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a27",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally27.x,ally27.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,104+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unarrived. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa27;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear27()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa27();
  }
},true);
var _ensureHUD27=ensureHUD;
ensureHUD=function(){
  _ensureHUD27();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden27Hook){
    b.dataset.warden27Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear27()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa27();
      }
    },true);
  }
};
L.ally27State=function(){return ally27};
L.bossNear27=bossNear27;

/* the full crew, with the door left unlatched: the Nineteenth Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="nineteenthkeeping"}))
  L.combos.push({id:"nineteenthkeeping",name:"The Nineteenth Keeping",crew:"the full crew",cost:90,color:"#2e8a7a",
    desc:"Six berths, one keeping of the unlatched door shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("latchmereBoss")&&odessaSettled27()},
    hint:"Silence the Unarrived below Latchmere, with Odessa settled one way or the other."});
function nineteenthKeepingSelected27(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="nineteenthkeeping"&&sel.unlocked());
}
function triggerEighteenthKeeping27(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="nineteenthkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the nineteenth keeping for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,1568,98,2093,2349].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(88,100))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(30);
  toast("THE NINETEENTH KEEPING","Six berths, one keeping of the unlatched door: “The door unlatched — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo27=L.triggerCombo;
L.triggerCombo=function(){
  if(nineteenthKeepingSelected27())return triggerEighteenthKeeping27();
  return _triggerCombo27();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&nineteenthKeepingSelected27()){
    e.preventDefault();e.stopPropagation();audio();triggerEighteenthKeeping27();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&nineteenthKeepingSelected27()){
    e.preventDefault();e.stopPropagation();audio();triggerEighteenthKeeping27();
  }
},true);

/* ---------- crew shore leave, chapter eighteen ----------
   The crew, ashore an eighteenth time, further along still: each
   scene asks for chapter seventeen first, and pays regard for
   having come back seventeen times. */
var SHORE_LEAVE18=[
  {id:"wren_latchmere",x:53.5,y:73.5,crew:"Wren Halloway",needs:"leave17_wren_tablemere",
   needsWhere:"Wren on the Tablemere linenlight terrace",
   label:"Shore leave XVIII: Wren, latchlight terrace",
   lines:function(){return[
     {who:"Latch terrace, Latchmere",text:"Wren is haggling with Ilse over hingefigs with the seriousness of a treaty negotiation. Ilse is losing on purpose. Some things travel every shore, and chapter eighteen is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter eighteen rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths and keepings, nexts, afters and laters all allowed. We used to race to a fountain. Look at us now — twenty-seven shores, and this one is in sight of Keptmere's lanterns and Tendermere's hearth-smoke. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆70)",
        effect:function(){
          if(P.gold<70)return["Your purse disagrees. Ilse presses two hingefigs on you anyway. “For the crew,” she says. “Pay me in stories.” (+2 Hingefigs, somehow)"];
          P.gold-=70;if(P.inv.hingefig!=null)P.inv.hingefig+=3;aff27("Wren Halloway",2);updateHUD();
          return["Ilse wraps the basket like a christening. Wren eats a hingefig walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter eighteen.” (+3 Hingefigs)"]}},
       {label:"“Race you to the door-latches. Loser carries the plums.”",
        effect:function(){aff27("Wren Halloway",2);gainXp(24,P.x,P.y);
          return["She wins. She always wins; the echoes witness it and keep the secret, in twelve stands. You carry the plums. The door-unlatched shore applauds nobody in particular."]}},
       {label:"Sit by the latchlight terrace and watch the light keep the door unlatched a while.",
        effect:function(){aff27("Wren Halloway",1);healPlayer(28);
          return["Lantern rows, hingefoam, a pool holding dusk at noon, and Latchmere on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Twenty-seven shores. So are we.”"]}}]}]}},
  {id:"maren_tablemere",x:120.5,y:57.5,crew:"Maren Quill",needs:"leave17_maren_kettlemere",
   needsWhere:"Maren ashore in chapter seventeen",
   label:"Shore leave XVIII: Maren, Tablemere terrace",
   lines:function(){return[
     {who:"Linenlight terrace, Tablemere",text:"Maren is copying the porcelain rows into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, seventeen chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth, keeping, next, after — and a shore in the middle water between Keptmere and Tendermere that nobody charted at all, because it was with the door left unlatched. Progress, captain. What does the deep sound like to you, here, in the amberglass?",choice:[
       {label:"“Like a question, finally answered back. Eighteen times.”",
        effect:function(){aff27("Maren Quill",2);gainXp(24,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in latch order. That's the whole arrangement, with the door left unlatched.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff27("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates, nine tomorrow-bells, ten after-echoes, eighteen place-settings, nineteen door-latches. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff27("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The porcelain pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_kettlemere",x:41.5,y:104.5,crew:"Tova Renn",needs:"leave17_tova_windowmere",
   needsWhere:"Tova ashore in chapter seventeen",
   label:"Shore leave XVIII: Tova, Kettlemere south terrace",
   lines:function(){return[
     {who:"Steamlight terrace, Kettlemere",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, an eighteenth time."},
     {who:"Tova Renn",text:"Warm terrace, warm bells, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter eighteen?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff27("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Bess says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the kettle on.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff27("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, the lantern keeps, the bell keeps next, the shell keeps after, the porcelain keeps set, and now the amberglass keeps unlatched.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace's warmth and say nothing at all.",
        effect:function(){aff27("Tova Renn",1);healPlayer(28);
          return["Steamlight turns. Kettle sings. Some shore leave is just being warm, together, in the steam."]}}]}]}},
  {id:"briony_tablemere",x:120.5,y:60.5,crew:"Ser Briony Hart",needs:"leave17_briony_kettlemere",
   needsWhere:"Briony ashore in chapter seventeen",
   label:"Shore leave XVIII: Briony, Tablemere green",
   lines:function(){return[
     {who:"Linenlight terrace, Tablemere",text:"Briony stands below the place-settings with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter eighteen."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, the lantern kept it lit, the bell kept it next, the shell kept it after, the porcelain kept it set, and the amberglass keeps it unlatched. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff27("Ser Briony Hart",2);gainXp(24,P.x,P.y);
          return["“The arrangement.” She nods at the table rows. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept. Kept next. Kept after next. Kept warm. Kept set.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff27("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, porcelain, amberglass, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff27("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The table rows pretend not to witness it, and fail, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_tablemere",x:113.5,y:59.5,crew:"Odessa Rusk",needs:"leave17_odessa_kettlemere",
   needsWhere:"Odessa ashore in chapter seventeen",
   label:"Shore leave XVIII: Odessa, Tablemere terrace",
   lines:function(){return[
     {who:"Linenlight terrace, Tablemere",text:"Odessa Rusk is leaving a chart with a place set with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, seventeen chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter eighteen: no tolls, no duels, no charting anything that hums — except this shore, which the deep left set at the table for us, and the one in the middle water between Keptmere and Tendermere, which it left with the door unlatched. Cora's kitchen is arguing with the latchlight terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Cora's rules.”",
        effect:function(){aff27("Odessa Rusk",2);healPlayer(30);
          return["Placefin, hingefig, two crews arguing about whose captain eats first until Cora settles it with a spoon and leaves the count with a place set. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept set.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff27("Odessa Rusk",2);gainXp(24,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Tess taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the terrace and watch both ships ride the porcelain.",
        effect:function(){aff27("Odessa Rusk",1);healPlayer(26);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the porcelain of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_latchmere",x:47.5,y:73.5,crew:"the full crew",needs:"leave17_crew_tablemere",
   needsWhere:"the full crew on the Tablemere linenlight green",
   label:"Shore leave XVIII: the full crew, latchlight green",
   lines:function(){return[
     {who:"Latch green, Latchmere",text:"Six mugs from Miriam, amberglass pools holding dusk at noon, hingefigs on the terrace wall, and the Latchward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping of the unlatched door, with Keptmere's lanterns on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, kept, kept next, kept after next, set at the table, and with the door left unlatched. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff27("Wren Halloway",2);aff27("Maren Quill",1);aff27("Tova Renn",1);aff27("Ser Briony Hart",1);aff27("Odessa Rusk",1);gainXp(34,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Door unlatched,” Odessa adds, and raises her mug to the door-unlatched shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, twenty-seven shores' worth of nerve.”",
        effect:function(){aff27("Tova Renn",2);aff27("Ser Briony Hart",1);aff27("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, bell, shell, porcelain, amberglass, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the door-unlatched part of the chart.",
        effect:function(){aff27("Maren Quill",2);aff27("Wren Halloway",1);aff27("Odessa Rusk",1);
          return["“To the keeping of the unlatched door,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us late.” The pools dip. The gulls applaud. Rue definitely taught them that."]}}]}]}}
];
SHORE_LEAVE18.forEach(function(sl){
  clearPoint27(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined27(sl.crew)){
        showDialogue("Shore leave, chapter eighteen",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter eighteen",[
          "Chapter eighteen asks for chapter seventeen first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave18_"+sl.id)){
        showDialogue("Shore leave, chapter eighteen",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps a return. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave18_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave18=SHORE_LEAVE18;
function leave18Count(){
  return SHORE_LEAVE18.filter(function(sl){return flag("leave18_"+sl.id)}).length;
}
L.leave18Count=leave18Count;

/* ---------- crew personal quests, seventeenth chapters ----------
   Each asks for the sixteenth chapter first, begins where that
   choice landed on Tablemere, and resolves on Latchmere, the
   twenty-seventh shore. Stage rides the same q.talk counter:
   32 = sixteenth chapter done, 33 = seventeenth begun, 34 =
   seventeenth done. Odessa's seventeenth chapter asks for her
   Tablemere shore leave and rides its own counter (26/27/28),
   so her sixteenth chapter is never un-written. */
function personal17Lines(crew,placeStart,placeResolve,ask,resolveAsk,gearId,gearName){
  return{
    startLines:function(){return[
      {who:placeStart,text:ask[0]},
      {who:crew,text:ask[1],choice:[
        {label:ask[2],effect:function(){aff27(crew,2);return[ask[3]]}},
        {label:ask[4],effect:function(){aff27(crew,2);return[ask[5]]}},
        {label:ask[6],effect:function(){aff27(crew,1);healPlayer(26);return[ask[7]]}}]}]},
    resolveLines:function(){return[
      {who:placeResolve,text:resolveAsk[0]},
      {who:crew,text:resolveAsk[1],choice:[
        {label:resolveAsk[2],effect:function(){aff27(crew,3);P.ownedGear[gearId]=true;gainXp(86,P.x,P.y);return[resolveAsk[3]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[4],effect:function(){aff27(crew,3);P.ownedGear[gearId]=true;gainXp(86,P.x,P.y);healPlayer(36);return[resolveAsk[5]+" ("+gearName+" added to your gear)"]}},
        {label:resolveAsk[6],effect:function(){aff27(crew,3);P.ownedGear[gearId]=true;gainXp(86,P.x,P.y);return[resolveAsk[7]+" ("+gearName+" added to your gear)"]}}]}]}
  };
}
var PERSONAL17=[
  Object.assign({id:"wren",crew:"Wren Halloway",title:"Wren's Unlatched Welcome",gear:"wrenLatch",
   start:{x:107.5,y:59.5,label:"Personal XVII: Wren, Tablemere dock"},
   resolve:{x:39.5,y:73.5,label:"Personal XVII: Wren, Latchmere dock"}},
   personal17Lines("Wren Halloway","Tablemere dock, the Shore of the Place Set at the Table","Latchmere dock, the Shore of the Door Left Unlatched",
    ["Wren is turning an amberglass bell-token over in her hands, the way she once turned a compass, a letter, an address, a return, a hearth, a keeping, a next, an after, a later, and a place set. The handwriting is hers, with the door left unlatched. The token is lit, on purpose, which is new again.",
     "I left the after, captain. Now there's a shore in the middle water between Keptmere and Tendermere that exists because the deep asked what we would leave with the door unlatched, and Miriam keeps the door unlatched for sailors coming home late. I want to leave a return properly — not to him, not from me. For whoever sails for whoever comes late after. Will you take me to Latchmere?",
     "“Latchmere, then. Leave it properly, together.”",
     "“Together.” She tucks the token inside her jacket like a held note. “Latchmere dock, captain, by the latch stones. Ask me there — and mean it.”",
     "“What door does a scout leave?”",
     "“An unlatched one, finally.” She grins, wobbly at the edges. “Latchmere, captain. Together. The compass already agrees.”",
     "Sit on the dock and watch the amberglass a while first.",
     "Gulls, amberglass light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Latchmere, then. When you're ready. I almost am.”"],
    ["Latch terraces, amberglass pools, and Wren reading an amberglass bell-token aloud to the middle sea. The latch rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with Latchmere watching.",
     "...Huh. Unlatched properly, I think. Captain — what does it say, for the record? I wrote it three ways and Miriam refuses to choose for me.",
     "“The Gullwing, wherever she is standing.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the return, captain. Wren's Unlatched Welcome — wear it. It points at G, at home, and at me, in that order of reliability.”",
     "“Latchmere, for whoever sails home late.”",
     "She sets it by Miriam's door, and keeps the copy for the ship. “For the return captain who sails toward humming things.”",
     "“With you. It was always addressed to you anyway.”",
     "“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the return agrees. Especially the return.”"],
    "wrenLatch","Wren's Unlatched Welcome")),
  Object.assign({id:"maren",crew:"Maren Quill",title:"Maren's Unlatched Atlas",gear:"marenLatchAtlas",
   start:{x:111.5,y:57.5,label:"Personal XVII: Maren, Tablemere terrace"},
   resolve:{x:43.5,y:71.5,label:"Personal XVII: Maren, Latchmere terrace"}},
   personal17Lines("Maren Quill","Linenlight terrace, Tablemere","Latchlight terrace, Latchmere",
    ["Maren is copying the finished keeping of the set table into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom and hearth and keeping and keeping-next and keeping-after-next in a careful hand. After it, one more page — with the door left unlatched in amberglass ink that is not hers, with a shore in the middle water between Keptmere and Tendermere.",
     "I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, the hearth for one after that, the keeping for one after that, the keeping-after-next for one after that, and the set table for one after that. Now the deep has left my atlas with the door left unlatched. Elias Venn keeps the latchwright's bothy on Latchmere. I want the atlas finished properly — lanternwright to latchwright. Will you take me?",
     "“Latchmere, then. Finish the atlas properly.”",
     "“Properly.” She rolls the atlas like a treaty. “Latchlight terrace, captain. Lantern lit, chart open, keeping of the unlatched door coming. That's the whole arrangement.”",
     "“Ready to be left with the door left unlatched by the deep?”",
     "“The rule was a keeper stays.” She looks at the amberglass ink, then at you. “Then a captain asked, ten times. Latchmere, captain. Let's finish the atlas.”",
     "Leave a coin by the terrace stones together first.",
     "Two coins, side by side, for safe returns. The amberglass ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping of the unlatched door, and the last margin.”"],
    ["Elias Venn's door-cloth covers the terrace stones, amberglass ink and white saltglass in a careful hand. Maren opens the atlas to the door-unlatched page and waits, pen ready, lantern lit against a keeping of the unlatched door that is listening politely.",
     "Honestly, captain. Eleven years of dark margins come down to one door-unlatched line. What do I write under Latchmere?",
     "“Here be listening — with the door left unlatched, politely.”",
     "She writes it word for word, and under it, smaller: 'charted from inside, with crew, with the door left unlatched.' Elias pretends not to applaud. “For the atlas,” Maren says, and presses the page on you.",
     "“Here be latch, if you sail it right.”",
     "“Latch.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping of the unlatched door from inside it, in sight of Keptmere's lanterns and Tendermere's hearth-smoke. Progress, captain.”",
     "Leave the last line blank, together, for whoever sails for whoever comes next after.",
     "They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keeping of the unlatched door is the later crew's,” Maren says, smiling."],
    "marenLatchAtlas","Maren's Unlatched Atlas")),
  Object.assign({id:"tova",crew:"Tova Renn",title:"Tova's Unlatched Spring",gear:"tovaLatchSpring",
   start:{x:112.5,y:61.5,label:"Personal XVII: Tova, Tablemere south terrace"},
   resolve:{x:44.5,y:75.5,label:"Personal XVII: Tova, Latchmere south terrace"}},
   personal17Lines("Tova Renn","South terrace, Tablemere","South terrace, Latchmere",
    ["Tova is standing in the shallows with her sleeves rolled, thawing in amberglass light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping of the unlatched door.",
     "Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, my hearth at Tendermere, my keeping at Keptmere, my next at Nextmere, my after at Aftermere, and my place set here, captain. Now I want the door-unlatched shore: amberglass pool, latch rows, no ice anywhere in the story. Latchmere. Will you take me?",
     "“Latchmere's amberglass pool. Warmest keeping of the unlatched door we know.”",
     "“Door-unlatched shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”",
     "“Staying by choice still suits you.”",
     "“It does if the keeping of the unlatched door does it with me.” She grins into the steam. “Latchmere, captain. Defrosting in the middle water between Keptmere and Tendermere this time — with crew.”",
     "Share the pool in silence a while first.",
     "Steam, amberglass light, twelve notes breathing in. “Latchmere next, captain. The amberglass pool. I owe the cold a goodbye said in warmth.”"],
    ["Steam over bright water beyond, hingefigs on the wall, latch rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping of the unlatched door, entirely.",
     "Ask me properly, captain. Warm water, door-unlatched shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",
     "“Warmth. For Frostmere, and for us.”",
     "“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, kept-next shore, kept-after-next shore, table-set shore, door-unlatched shore, full crew. Best trade Frostmere ever made.”",
     "“Staying. By choice, in the keeping of the unlatched door.”",
     "“Staying by choice is different.” She raises a mug Miriam left on the stones. “Miriam says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count with the door unlatched to seven.”",
     "Share the pool in silence and let the echoes answer.",
     "Steam, amberglass light, twelve notes breathing in. Some answers are just being warm, together, in the keeping of the unlatched door."],
    "tovaLatchSpring","Tova's Unlatched Spring")),
  Object.assign({id:"briony",crew:"Ser Briony Hart",title:"Briony's Unlatched Standard",gear:"brionyLatchStandard",
   start:{x:113.5,y:60.5,label:"Personal XVII: Briony, Tablemere green"},
   resolve:{x:45.5,y:74.5,label:"Personal XVII: Briony, Latchmere green"}},
   personal17Lines("Ser Briony Hart","Table green, Tablemere","Latch green, Latchmere",
    ["Briony is reading the amberglass terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and an amberglass ribbon is tied where the herald's knot should be.",
     "I announced us here, captain, to the eighteenth note itself. Now there is a twenty-seventh shore keeping the keeping of the unlatched door in door-latches, in the middle water between Keptmere and Tendermere, and a herald should announce her crew there too — properly, within sight of Keptmere's lanterns and Tendermere's hearth-smoke. Will you take me?",
     "“Latchmere's amberglass green. Announce us properly.”",
     "“Properly.” She stands herald-straight and tries not to grin. “Latch green, captain, below the terrace. Standard furled until the moment. That's the order of things.”",
     "“What will you announce, this time?”",
     "“Us. All of it, with the door left unlatched.” No deliberation at all. “Six berths, twenty-seven shores, one chord. Latch green, captain. Let the keeping of the unlatched door hear it.”",
     "Watch the amberglass a while first.",
     "Amberglass, lantern light, slow time below. “Three hundred years of weather,” Briony says. “Now Latchmere, and an announcement in the middle water between Keptmere and Tendermere.”"],
    ["Latch terraces, white saltglass, and the latch rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair.",
     "Last choice is yours, captain, and then I announce it to the keeping of the unlatched door itself. Who are we, for the record — with the door left unlatched?",
     "“The crew of the Gullwing. Together, as always.”",
     "“HEAR YE.” The echoes ripple once, in twelve notes. “The crew of the Gullwing — six berths, twenty-seven shores, one chord — together, as always!” She ties the amberglass ribbon to your satchel.",
     "“Listeners. Above, below, and with the door left unlatched, politely.”",
     "“HEAR YE.” Her voice carries to the dock, and Latchmere answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, in the keeping, in the keeping-next, in the keeping-after-next, in the keeping of the set table, and in the keeping of the unlatched door, who listen back politely!” The echoes glow the color of dawn.",
     "“Yours to announce, herald. Make it yours.”",
     "She goes quiet, then stands taller than the echoes. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, with the door left unlatched!” The banners at home will hear about this. So will the keeping of the unlatched door."],
    "brionyLatchStandard","Briony's Unlatched Standard")),
  Object.assign({id:"odessa",crew:"Odessa Rusk",title:"Odessa's Unlatched Berth",gear:"odessaLatchBerth",
   start:{x:106.5,y:57.5,label:"Personal XVII: Odessa, Tablemere dock"},
   resolve:{x:38.5,y:71.5,label:"Personal XVII: Odessa, Latchmere dock"}},
   personal17Lines("Captain Odessa Rusk","Tablemere dock, the Shore of the Place Set at the Table","Latchmere dock, the Shore of the Door Left Unlatched",
    ["Odessa Rusk is leaving a chart with a place set with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and with the door left unlatched.",
     "A personal matter, Gullwing, which I do not have, officially, seventeenth chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a door-unlatched shore in the middle water between Keptmere and Tendermere with a latchwright's bothy, and Elias Venn will witness a door-unlatched berth properly. Will you take me to Latchmere and watch me claim it?",
     "“Latchmere, then. Claim it properly, together.”",
     "“Together.” She folds the berth fair-copy like a treaty. “Latchmere dock, captain, by the latch stones. Ask me there — and mean it. Manners impeccable, keeping of the unlatched door otherwise.”",
     "“What does a captain claim, seventeenth chapter?”",
     "“Her own keeping of the unlatched door, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Latchmere, Gullwing. Together. The Knife already agrees.”",
     "Sit on the dock and watch both ships a while first.",
     "Knife and Gullwing, lanterns hooded, gulls conducting inspections in the amberglass. “Latchmere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"],
    ["Latch terraces, amberglass pools, and Captain Odessa Rusk claiming her own door-unlatched berth under her own nameplate, witnessed by Elias Venn, two crews, and every gull in the middle water between Keptmere and Tendermere. The echoes answer a fraction late, in G.",
     "...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Elias refuses to choose for me. Manners impeccable, Gullwing. Choose.",
     "“Odessa Rusk, captain of the Polite Knife.”",
     "She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Unlatched Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.”",
     "“Odessa Rusk, sixth berth of the Gullwing.”",
     "“Sixth berth, claimed and with the door left unlatched.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping of the unlatched door. Together, as always — just with more echoes.”",
     "“Yours to claim, captain. Make it yours.”",
     "She goes quiet, then claims taller than the echoes. “Odessa Rusk,” she announces, to the keeping of the unlatched door itself. “Captain, crew, rival, ally — with the door left unlatched, and mine.” The gulls applaud. Rue definitely taught them that."],
    "odessaLatchBerth","Odessa's Unlatched Berth"))
];
function personal17Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal17SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal17Need(q){return q.id==="odessa"?26:32}
function personal17Begun(q){return q.id==="odessa"?27:33}
function personal17DoneStage(q){return q.id==="odessa"?28:34}
PERSONAL17.forEach(function(q){
  clearPoint27(q.start.x,q.start.y);
  clearPoint27(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal17Stage(q);
      if(!crewJoined27(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a seventeenth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a seventeenth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave18_odessa_tablemere")){
        showDialogue(q.title,["A seventeenth chapter waits here, captain — but Odessa's Tablemere shore leave comes first. Take the afternoon with her on the linenlight terrace, chapter eighteen of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal17Need(q)){
        showDialogue(q.title,["A seventeenth chapter waits here, captain — but the sixteenth comes first. See "+q.crew.split(" ")[0]+"'s sixteenth personal matter through on Tablemere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal17DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping of the unlatched door. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal17Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Latchmere — "+q.resolve.label.replace("Personal XVII: ","")+". The memory builds, like a chart, with the door left unlatched."]);
        return;
      }
      personal17SetStage(q,personal17Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal17Stage(q);
      if(!crewJoined27(q.crew)||st<personal17Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the seventeenth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal XVII: ","")+"."]);
        return;
      }
      if(st>=personal17DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping of the unlatched door. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal17SetStage(q,personal17DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests17=PERSONAL17;
L.personal17Stage=function(id){
  var q=PERSONAL17.filter(function(x){return x.id===id})[0];
  return q?personal17Stage(q):0;
};
function personal17Count(){
  return PERSONAL17.filter(function(q){
    return personal17Stage(q)>=personal17DoneStage(q)}).length;
}
L.personal17Count=personal17Count;

/* ---------- two new routes, and the bay re-buoyed ----------
   Latchmere stands in water older routes sailed through, so
   those buoys move to open water in this layer — same route
   ids, same pars, no rival left rounding a terrace. */
if(L.races){
  var rebuoy={gullrest:[[54,64],[36,69]],sothmere:[[58,77],[48,80]],
    keptmere:[[54,64],[50,66]],nextmere:[[52,78],[62,76]],
    longkeptmere:[[52,60],[59,58]],
    longkettlemere:[[42,94],[52,78],[60,68],[59,58]]};
  L.races.forEach(function(r){if(rebuoy[r.id])r.buoys=rebuoy[r.id]});
  if(!L.races.some(function(r){return r.id==="latchmere"}))
    L.races.push({id:"latchmere",name:"Tablemere → Latchmere (the Unlatched-Door Crossing)",from:"tablemere",to:"latchmere",
      buoys:[[90,62],[74,63],[58,65],[36,69]],rival:"Captain Odessa Rusk",speed:10.6,par:48,prize:3700,
      known:function(){return flag("latchmereVisited")},
      gate:"Eighteenth-verse water — stand on Latchmere first, in the middle sea."});
  if(!L.races.some(function(r){return r.id==="longlatchmere"}))
    L.races.push({id:"longlatchmere",name:"Latchmere → Gulvane (the Long Unlatched-Door Run)",from:"latchmere",to:"harbor",
      buoys:[[36,69],[54,63],[59,58]],rival:"Bex, first mate of the Knife",speed:10.7,par:30,prize:3600,
      known:function(){return flag("latchmereVisited")},
      gate:"Eighteenth-verse water — stand on Latchmere first, in the middle sea."});
}

/* ---------- the sixteenth rematch season ----------
   The whole roster is beaten fifteen times; now every rival on
   the board wants a sixteenth season, on the newest water,
   faster still. Seven rungs, in order. Wins ride in
   q.scenes, the active rung in q.talk, so the season
   survives save codes and a mid-race load simply chalks the
   rung down as weather. */
var REMATCH16_LADDER=[
  {id:"pell",name:"Old Pell",route:"kettlemere",boost:.46,prize:1300,
   line:"Sixteenth season, allegedly retired. Windowmere to Kettlemere, captain, and the copper kettles are watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"longkettlemere",boost:.41,prize:1500,
   line:"Kettlemere to Gulvane, Gullwing, the Long Warm Run. Buoys in order. No cutting the kettle water."},
  {id:"odo",name:"Captain Odo Marr",route:"tablemere",boost:.36,prize:1700,
   line:"Kettlemere to Tablemere, captain, and a coin left for safe returns. Buoys in order. The place-settings are watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"longtablemere",boost:.31,prize:1850,
   line:"Tablemere to Gulvane, Gullwing, the Long Set-Table Run. Buoys in order. Mind the table margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"latchmere",boost:.26,prize:2150,
   line:"Tablemere to Latchmere, charter water, captain. Buoys in order. The court will hear about this either way, and Miriam will have the door unlatched."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longlatchmere",boost:.20,prize:2700,
   line:"Captain's orders, Gullwing: sixteenth season, race you proper, no quarter, supper after. The long unlatched-door run, home from between Keptmere and Tendermere. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"latchmere",boost:.14,prize:3500,
   line:"The sixteenth season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Tablemere to Latchmere, the Unlatched-Door Crossing, on door-unlatched water, faster than Corin ran it. Manners impeccable — canvas otherwise."}];
function rematch16Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch16Won(id){return flag("rematch16Win_"+id)}
function rematch16Count(){
  return REMATCH16_LADDER.filter(function(r){return rematch16Won(r.id)}).length;
}
function rematch16Unlocked(i){
  return flag("rematch15LadderDone")&&(i===0||rematch16Won(REMATCH16_LADDER[i-1].id));
}
function restoreRematch15Speed(){
  REMATCH16_LADDER.forEach(function(rung){
    var r=rematch16Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch15(i){
  var rung=REMATCH16_LADDER[i],route=rematch16Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Sixteenth Rematch Season",text:"A race is already on the water, captain. The season keeps the door unlatched — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch16Unlocked(i)){
    scene([{who:"The Sixteenth Rematch Season",text:flag("rematch15LadderDone")?
      "That rung is covered, captain: beat "+REMATCH16_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The fifteenth-season board is chalked but covered, captain: beat the whole rival roster in the fifteenth rematch season first — Pell to Odessa herself — and every rival on the board will want a sixteenth season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Sixteenth Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch16RaceActive",i+1);
  setNum("#rematch16RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch16RaceActive",0);
    restoreRematch15Speed();
    return false;
  }
  setTimeout(function(){
    toast("SIXTEENTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH16_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch15Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Sixteenth Rematch Season",text:"A race is already on the water, captain. The season keeps the door unlatched — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch15LadderDone")){
    scene([
      {who:"The Sixteenth Rematch Season",text:"The fifteenth-season board is chalked but covered, captain: beat the whole rival roster in the fifteenth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a sixteenth season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all fifteen times first, Gullwing. Then we queue up to lose to you properly a sixteenth time, one rung at a time, and I insist on going last, on door-unlatched water. Manners.”"}]);
    return;
  }
  var lines=["The sixteenth rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a sixteenth time, pays the Sixteenth Season Pennant. Odessa's final waits on Latchmere — eighteenth-verse water.",
    "Rungs beaten: "+rematch16Count()+" / "+REMATCH16_LADDER.length];
  REMATCH16_LADDER.forEach(function(rung,i){
    var route=rematch16Route(rung);
    lines.push((rematch16Won(rung.id)?"⚓ ":rematch16Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch16Won(rung.id)?" · beaten":
      rematch16Unlocked(i)?" · uncovered":" · beat "+REMATCH16_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH16_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch16Won(rung.id)?" · beaten again for pride":"")+
        (rematch16Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch16Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH16_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch15(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps the door unlatched.”"]}});
  scene([{who:"The Sixteenth Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:58.5,y:61.5,r:2.6,label:"The Sixteenth Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch15Ladder()}},
  {map:"world",x:117.5,y:61.5,r:2.6,label:"The Sixteenth Rematch Season board — Tablemere",verb:"READ",
   fn:function(){openRematch15Ladder()}},
  {map:"world",x:50.5,y:75.5,r:2.6,label:"The Sixteenth Rematch Season board — Latchmere",verb:"READ",
   fn:function(){openRematch15Ladder()}},
  {map:"world",x:53.5,y:70.5,r:2.3,label:"The Shore-to-Shore Regatta board — Latchmere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:53.5,y:74.5,r:2.3,label:"The Regatta Season ladder — Latchmere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint27(58.5,61.5);clearPoint27(117.5,61.5);clearPoint27(50.5,75.5);
clearPoint27(53.5,70.5);clearPoint27(53.5,74.5);
L.rematch16Ladder=REMATCH16_LADDER;
L.openRematch15Ladder=openRematch15Ladder;
L.startRematch15=startRematch15;
L.rematch16Count=rematch16Count;
L.rematch16Unlocked=rematch16Unlocked;

/* hingefoam seeds ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO27=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere","cargoNextmere",
  "cargoAftermere","cargoLatermere","cargoSomedaymere","cargoWelcomemere","cargoReturnmere","cargoHomemere","cargoWindowmere","cargoKettlemere","cargoTablemere","cargoLatchmere"];
var _buyEntry27=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO27.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO27.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry27(e);
};
/* latchfin run amberglass off the Latchmere dock */
var _onCatch27=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="latchmere"&&caught!=="latchfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.latchfin=(P.inv.latchfin||0)+1;
    caught="latchfin";
    setTimeout(function(){
      toast("Caught: Latchfin!","Always slipping in a breath late, amberglass as door-unlatched light. Ilse pays ◆194 — or bake it with hingefig.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch27)_onCatch27(caught,zone);
};

/* ---------- the Still Water: the nineteenth verse ----------
   On the nineteenth listening, with the whole chord heard
   again, the eighteenth verse answered again, and the
   Unarrived silenced, the stillness asks for the answer in
   latch order — gale, prism, tide, above, the latch lifted
   before the light, and the rest left unlatched. Listening,
   not killing; the mystery deepens and holds. */
var stillVerse19=null,stillVerse19Cooldown=0;
function stillVerse19Done(){return num("#stillVerse19Cycle")===ngCycle27()+1}
function stillVerse19Ready(){
  return ngCycle27()>=18&&L.chordWhole&&L.chordWhole()&&flag("stillVerse18Met")&&
    num("#stillVerse18Cycle")===ngCycle27()+1&&flag("latchmereBoss")&&!stillVerse19Done();
}
var NOTE_ANSWER19=[
  {id:"gale",label:"Answer with the gale note first — the latch lifted, the door breathing open for whoever comes late.",color:"#7ad8a8",freq:587},
  {id:"prism",label:"Answer with the prism note — light through the gap, the latecomer seen before the greeting.",color:"#7ad8c8",freq:784},
  {id:"tide",label:"Answer with the tide note — G, low in the hall, poured for the empty doorway.",color:"#3aa8d8",freq:392},
  {id:"above",label:"Answer with the above note last — first light over the threshold, the door still unlatched behind it.",color:"#ffd98a",freq:1046}];
function stillVerse19Step(step){
  var want=NOTE_ANSWER19[step];
  var options=NOTE_ANSWER19.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+31))%7)-((b.freq*(step+31))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in latch order — and the rest it is not asking for. Answer the four the way the door-unlatched shore answers a chart: gale first, captain, the latch lifted before the light, and leave the rest unlatched. The crew holds its breath in harmony, with the door left unlatched.":
    "Note "+(step+1)+" of four, in latch order. The stillness leans closer, the way a harbor leans toward a bell it has heard eighteen times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse19Finale()},60);return null}
          setTimeout(function(){scene([stillVerse19Step(step+1)])},60);
          return["True, in latch order. The ring under the Gullwing brightens at the edges, like a chart learning what it left with the door left unlatched."];
        }
        setTimeout(function(){scene([stillVerse19Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a door-latch rung in the eighteenth listening's order. Maren, quietly: “Gale, prism, tide, above, captain. Latch order — the latch first, and the rest left unlatched. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse18(){
  if(stillVerse19||!stillVerse19Ready())return false;
  stillVerse19={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the nineteenth verse is this listening's answer; the earlier
     verses will keep the door unlatched for another listening */
  setNum("#leviathanCycle",ngCycle27()+1);
  setNum("#stillVerse19Visits",num("#stillVerse19Visits")+1);
  [392,587,1046].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a nineteenth time — not calm, still, the way a room goes still when someone in it starts listening for the nineteenth time. The Gullwing's wake stops braiding, with the door left unlatched. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left with the door left unlatched around them."},
    {who:"Maren Quill",text:"Captain. I charted this water eighteen times and called the chart finished eighteen times. The nineteenth listening disagrees, in amberglass ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will leave with the door unlatched, for whoever comes late after."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in latch order. Whatever it is, it listened to the whole chord eighteen times and would like to hear it the way the door-unlatched shore hears a chart. On purpose. From us."}];
  if(flag("latchmereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in latch order. Some audiences are not announced to. Some audiences are answered — eighteen times, and left the keeping of the unlatched door of their own."});
  lines.push(stillVerse19Step(0));
  scene(lines);
  return true;
}
function stillVerse19Finale(){
  scene([
    {who:"The Still Water",text:"Gale. Prism. Tide. Above. The four rings under the Gullwing close into one, with the door left unlatched, and the rest stay open, with the door left unlatched, the way an amberglass door stays open to weather. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard eighteen times."},
    {who:"The Listener",text:"...You hear it too, then. Nineteen times. Not waking. Not sleeping. Listening back — and now, keeping the door unlatched for whoever comes late. Little sword-bearer. Little crew. When the chart runs out a nineteenth time, what will you leave on the porch for whoever comes in out of the rain after you, the door unlatched and the kettle on beside it? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the nineteenth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse19Withdraw()},50);return null}},
      {label:"Leave the door unlatched, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse19Complete("keptunlatched")},50);return null}},
      {label:"“Our names, captain and crew, with the door left unlatched.”",
       effect:function(){setTimeout(function(){stillVerse19Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse19Complete("silence")},50);return null}}]}]);
}
function stillVerse19Withdraw(){
  stillVerse19=null;stillVerse19Cooldown=45;
  gainXp(60,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, with the door left unlatched. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the nineteenth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping of the unlatched door and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In door-unlatched order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse19Complete(how){
  var first=!flag("stillVerse19Met");
  setFlag("stillVerse19Met");
  setNum("#stillVerse19Cycle",ngCycle27()+1);
  setNum("#stillVerse19Answer",how==="keptunlatched"?1:how==="names"?2:3);
  stillVerse19={t:0,phase:"afterglow"};
  var gold=first?3950:1975;
  gainGold(gold,ship.x,ship.y);gainXp(first?680:340,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff27(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff27("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.nineteenthVerse=true;
    rewardLine=" The Nineteenth Verse is yours — MENU → GEAR.";
  }
  if(how==="keptunlatched")gainXp(100,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [392,587,1046,784].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#2e8a7a",90,4.2,1.4,.12,-1.6);
  var howLines={
    keptunlatched:[{who:"The Still Water",text:"Four notes go into the keeping of the unlatched door in Maren's careful hand, and the rest stays unlatched, together, with the door left unlatched — and under the hull, vast and unhurried, something harmonizes around the gap, the way an amberglass door harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-seven shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping of the unlatched door in Maren's careful hand — captain and crew, berth by berth, with the door left unlatched — and under the hull, vast and unhurried, something harmonizes, with the door left unlatched, the way a nineteenth keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, twenty-seven shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, with the door left unlatched, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, twenty-seven shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — nineteen times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping of the unlatched door keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in latch order, and it asked us a question back, and nobody can prove a word of it. Miriam's door. Cora's table. Bess's kettle. Sera's table. Mira Solace's table. Odile's table. Alba's table. Berta's table. Mabel's table. Hazel's table. Briar's table. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Nineteen times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE NINETEENTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse19Ready=stillVerse19Ready;
L.startStillVerse18=startStillVerse18;
L.stillVerse19State=function(){return stillVerse19};

/* ---------- the tick: cycle resets, seasons, verse, news -- */
var tickAcc27=0;
var _updatePlayer27=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the twenty-seventh shore's road, like
     every other shore's: door-latches sleep again, the
     Unarrived sleeps again. The keeping of the unlatched door itself —
     stillVerse18Met — is never un-written, and shore leave,
     personal chapters and rematch-season wins are kept after
     after. */
  if(num("#latchmereCycleSeen")!==ngCycle27()){
    setNum("#latchmereCycleSeen",ngCycle27());
    ["latchmereVisited","enteredLatch","echoesLatchDone","latchmereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#echoLatchLo",0);setNum("#echoLatchHi",0);
  }
  if(stillVerse19Cooldown>0)stillVerse19Cooldown-=dt;
  if(stillVerse19&&stillVerse19.phase==="afterglow"){
    stillVerse19.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#2e8a7a",3,1.2,1.1,.1,-.6);
    if(stillVerse19.t>26)stillVerse19=null;
  }
  /* the nineteenth verse takes this listening's Still Water once
     the eighteenth verse has been answered again */
  if(stillVerse19Ready()&&stillVerse19Cooldown<=0&&!stillVerse19&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse18();
  }
  _updatePlayer27(dt);
  if(!P.started)return;
  tickAcc27+=dt;
  if(tickAcc27>=.5){
    tickAcc27=0;
    /* a sixteenth-season rung pays its due once the finish
       scene clears; a loss or a struck race chalks down as
       weather */
    var activeRematch14=Math.round(num("#rematch16RaceActive"));
    if(activeRematch14>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH16_LADDER[activeRematch14-1];
      setNum("#rematch16RaceActive",0);
      restoreRematch15Speed();
      if(rung&&num("#raceWins")>num("#rematch16RaceWins0")){
        var firstWin=!rematch16Won(rung.id);
        if(firstWin){
          setFlag("rematch16Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(66,P.x,P.y);
          aff27("Wren Halloway",1);
          if(rung.id==="odessa")aff27("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Sixteenth Rematch Season",text:"Rung "+activeRematch14+" of "+REMATCH16_LADDER.length+" chalks itself in amberglass and doorstone: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch16Count()+" / "+REMATCH16_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("SIXTEENTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch14+" / "+REMATCH16_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("SIXTEENTH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps your best, door unlatched.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("SIXTEENTH SEASON CHALKED AS WEATHER",
          rung.name+" keeps the rung for now, door unlatched. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a sixteenth time in order */
    if(rematch16Count()>=REMATCH16_LADDER.length&&!flag("rematch16LadderDone")&&!uiOpen){
      setFlag("rematch16LadderDone");
      P.ownedGear.sixteenthSeasonPennant=true;
      aff27("Odessa Rusk",3);aff27("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Sixteenth Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a sixteenth time in order on newer water. The Sixteenth Season Pennant flies, amberglass and doorstone, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the sixteenth season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, with the door left unlatched.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE SIXTEENTH SEASON","The Sixteenth Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter eighteen, complete: six afternoons */
    if(leave18Count()>=6&&!flag("leave18Done")&&!uiOpen){
      setFlag("leave18Done");
      P.ownedGear.eighteenthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter eighteen",text:"A latchlight terrace, a linenlight terrace, a steamlight terrace, a linenlight green, a linenlight terrace, and a latch green — six afternoons, eighteen chapters each, every choice landed kindly on the door-unlatched shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Eighteenth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, with the door left unlatched."}],
        function(){updateObjective();
          toast("THE EIGHTEENTH AFTERNOON","All six chapter-eighteen shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal seventeenth chapters, complete: five matters, witnessed */
    if(personal17Count()>=5&&!flag("personal17Done")&&!uiOpen){
      setFlag("personal17Done");
      P.ownedGear.seventeenthChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, seventeenth chapters",text:"A return, an atlas, a spring, a standard, and a berth — five personal matters, seventeen chapters each, every choice landed kindly on the door-unlatched shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Seventeenth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, with the door left unlatched."}],
        function(){updateObjective();
          toast("THE SEVENTEENTH CHAPTER","All five seventeenth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse18Met")&&!flag("latchmereVisited")&&
         !flag("latchmereAnnounced")&&P.mode==="sail"){
        setFlag("latchmereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the middle sea south of Gull's Rest, between Keptmere and Tendermere, the latch current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Latchmere, the Shore of the Door Left Unlatched. Twenty-seventh shore. Latchlight terraces, hingefig rows, and a deep of nineteen door-latches."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would leave with the door left unlatched, and waited for the answer to become a place — in water we've sailed past for years. Together, as always — eat before the dungeon. This one's rule travels with the door left unlatched. And captain: chapter eighteen of shore leave and our seventeenth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse19Ready()&&num("#stillVerse19AnnouncedCycle")!==ngCycle27()+1&&
               P.mode==="sail"){
        setNum("#stillVerse19AnnouncedCycle",ngCycle27()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a nineteenth time — warm, if a stillness can be warm. The whole chord is whole a nineteenth time, the eighteenth verse answered again, and something under that stillness is listening for the nineteenth verse, in latch order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer with the door left unlatched. Together, as always. Quietly. In door-unlatched order."}],
          function(){updateObjective()});
      }else if(flag("rematch15LadderDone")&&!flag("rematch16Announced")&&
               P.mode==="sail"){
        setFlag("rematch16Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten fifteen times, and every rival on the board wants a sixteenth season! The sixteenth rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Tablemere, and Latchmere, Gullwing. I go last, obviously, on door-unlatched water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
