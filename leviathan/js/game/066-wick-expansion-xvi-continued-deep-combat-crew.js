/* Leviathan game script 066 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XVI, continued — Deep combat, crew shore
   leave chapter seven, crew personal quests sixth chapters,
   the fifth rematch season against the whole rival roster,
   and the eighth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff16(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed16(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle16(){return L.ngCycle?L.ngCycle():0}
function odessaSettled16(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint16(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined16(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled16();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled16();
}

/* ---------- combat: kinds, the Keeper, Eighth Keeping ----- */
var KIND16=L.kind16;
function addKind16(kind,map,x,y,scale){
  var base=(kind==="keptwraith"||kind==="keeper")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="keptwraith"?220:240)*(scale||1));
  return e;
}
var bossWarnAt16=0;
var _damageEnemy16=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="keeper"&&!flag("keepsakesDone")){
    if(performance.now()-bossWarnAt16>4000){
      bossWarnAt16=performance.now();
      toast("It does not stir",
        "The Keeper sleeps until the eight nameplates stand true — lift one, trade it true.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy16(e,dmg,kx,ky,knock,crit);
  if(e.kind==="keeper"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE KEEPER OPENS THE EIGHTH KEEPING":"THE KEEPER CRACKS LIKE AMBER GLASS",
          frac>0.5?"Kept wraiths answer the eighth keeping!":"One more breath, captain — finish the eighth keeping!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#d8a03a",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind16("keptwraith","keptward",14,10,1.3);
          addKind16("keptwraith","keptward",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy16=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND16[e.kind]){
    var k=KIND16[e.kind];
    e.dead=e.kind==="keeper"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#d8a03a":"#f2d98a",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"amberplum":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="keeper"&&!flag("keptmereBoss")){
      setFlag("keptmereBoss");
      aff16("Wren Halloway",3);aff16("Maren Quill",3);aff16("Tova Renn",2);aff16("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff16("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Keeper",text:"...THE CREW... IS... KEPT... IN THE KEPT SHORE... THE EIGHTH KEEPING... IS... WHOLE..."},
        {who:"The Keptward Deep",text:"The great amber of its body cracks along a seam of gold, and the inside of the keeping lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, hearth-smoke, and one new shore kept in amber ink, in sight of the home beach."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom, in what was left tended — and in what was left kept. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Sixteen shores, six berths, one chord, heard seven times. There is one verse left, little sword-bearer: the Still Water is listening for it, in kept order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Kept Orb, captain, and the Eighth Keeping Blade — then Berta's kettle, Mabel's kettle, Hazel's kettle, Briar's kettle, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the sixteenth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, KEPT","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom, hearth — and the keeping kept around them, announced in amber ink.",7600)})},600);
    }
    return;
  }
  _killEnemy16(e);
};
var _castSpell16=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="kept"){_castSpell16();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS[spell];
  if(P.mp<o.mp){toast("Not enough MP for "+o.spell,"Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=1;P.castAnimT=.5;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,64,3.8,1.1,.11,-1.8);
  [392,494,587,784,1046,1318,1568,98].forEach(function(f,i){tone(f,.9,"sine",.1,null,i*.09)});
  var hit=false;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<7.5){
      damageEnemy(e,Math.round(rand(54,68))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#d8a03a",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(26);restoreMp(12);
  if(L.addCharge)L.addCharge(12);
  toast("THE EIGHTH KEEPING","Everything left kept shines at once — every foe close by is seared, and the crew mends in the light.",4600);
  if(hit)SFX.hit();
};
/* the Keeper sleeps through its puzzle; below two-thirds
   health it keeps a ring where the captain stands — fair */
var nova16={phase:"idle",t:3,x:0,y:0};
var _updateEnemies16=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="keeper"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("keepsakesDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="keeper"&&e.hp>0&&!flag("keepsakesDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies16(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova16.phase="idle";nova16.t=3;return}
  nova16.t-=dt;
  if(nova16.phase==="idle"&&nova16.t<=0){
    nova16.phase="warn";nova16.t=1.15;
    nova16.x=P.x;nova16.y=P.y;
    dmgNumber(nova16.x,nova16.y-2,"!","hurt");
    tone(1760,.3,"sine",.06,1318);
  }else if(nova16.phase==="warn"&&nova16.t<=0){
    nova16.phase="idle";nova16.t=rand(3.4,4.8);
    spawnBurst(nova16.x,nova16.y-.4,"#d8a03a",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova16.x,nova16.y)<1.9){
      hurtPlayer(rand(33,42),nova16.x,nova16.y);
      toast("The eighth keeping lands!","It has your address, captain — kept. Keep moving.");
    }else dmgNumber(nova16.x,nova16.y-1.8,"missed","xp");
  }
};
L.nova16State=function(){return nova16};
var _openChest16=openChest;
openChest=function(c){
  if((c.loot.orb==="kept"||c.loot.gear==="eighthKeepingBlade")&&!flag("keepsakesDone")){
    SFX.deny();
    showDialogue("The kept reliquary",["No lock, no keyhole — eight nameplate-shaped hollows in the lid, amber and gold. The nameplates are waiting, and they trade stands true."]);
    return;
  }
  _openChest16(c);
};

/* Odessa answers the Keeper too */
var ally16=null,ally16CooldownUntil=0,ally16Summoned=false;
function bossNear16(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="keeper"||e.map!==P.map||e.hp<=0||!flag("keepsakesDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa16=L.summonOdessa;
function summonOdessa16(){
  var boss=bossNear16();
  if(!boss||!flag("rivalAlly"))return _summonOdessa16();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally16){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally16Summoned||performance.now()<ally16CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally16Summoned=true;
  ally16CooldownUntil=performance.now()+90000;
  var odessa=npcNamed16("Odessa Rusk");
  ally16={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally16.x,ally16.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,74+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Keeper. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa16;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear16()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa16();
  }
},true);
var _ensureHUD16=ensureHUD;
ensureHUD=function(){
  _ensureHUD16();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden16Hook){
    b.dataset.warden16Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear16()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa16();
      }
    },true);
  }
};
L.ally16State=function(){return ally16};
L.bossNear16=bossNear16;

/* the full crew, kept: the Eighth Keeping volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="eighthkeeping"}))
  L.combos.push({id:"eighthkeeping",name:"The Eighth Keeping",crew:"the full crew",cost:90,color:"#d8a03a",
    desc:"Six berths, one keeping shining at once: every foe close by is seared firmly, and the crew is mended in the light.",
    unlocked:function(){return flag("keptmereBoss")&&odessaSettled16()},
    hint:"Silence the Keeper below Keptmere, with Odessa settled one way or the other."});
function eighthKeepingSelected16(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="eighthkeeping"&&sel.unlocked());
}
function triggerEighthKeeping16(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="eighthkeeping"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the eighth keeping for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,1568,98,1760].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(58,70))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(24);
  toast("THE EIGHTH KEEPING","Six berths, one keeping: “Kept — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo16=L.triggerCombo;
L.triggerCombo=function(){
  if(eighthKeepingSelected16())return triggerEighthKeeping16();
  return _triggerCombo16();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&eighthKeepingSelected16()){
    e.preventDefault();e.stopPropagation();audio();triggerEighthKeeping16();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&eighthKeepingSelected16()){
    e.preventDefault();e.stopPropagation();audio();triggerEighthKeeping16();
  }
},true);

/* ---------- crew shore leave, chapter seven ----------
   The crew, ashore a seventh time, further along still: each
   scene asks for chapter six first, and pays regard for
   having come back six times. */
var SHORE_LEAVE7=[
  {id:"wren_keptmere",x:29.5,y:63.5,crew:"Wren Halloway",needs:"leave6_wren_tendermere",
   needsWhere:"Wren on the Tendermere orchard terrace",
   label:"Shore leave VII: Wren, amber terrace",
   lines:function(){return[
     {who:"Amber terrace, Keptmere",text:"Wren is haggling with Tamsin over amberplums with the seriousness of a treaty negotiation. Tamsin is losing on purpose. Some things travel every shore, and chapter seven is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter seven rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms and hearths all allowed. We used to race to a fountain. Look at us now — sixteen shores, and this one is in sight of the beach we left from. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆56)",
        effect:function(){
          if(P.gold<56)return["Your purse disagrees. Tamsin presses two amberplums on you anyway. “For the crew,” she says. “Pay me in stories.” (+2 Amberplums, somehow)"];
          P.gold-=56;if(P.inv.amberplum!=null)P.inv.amberplum+=3;aff16("Wren Halloway",2);updateHUD();
          return["Tamsin wraps the basket like a christening. Wren eats an amberplum walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter seven.” (+3 Amberplums)"]}},
       {label:"“Race you to the nameplates. Loser carries the plums.”",
        effect:function(){aff16("Wren Halloway",2);gainXp(20,P.x,P.y);
          return["She wins. She always wins; the lanterns witness it and keep the secret, in eight stands. You carry the plums. The kept shore applauds nobody in particular."]}},
       {label:"Sit on the terrace and watch the light keep a while.",
        effect:function(){aff16("Wren Halloway",1);healPlayer(24);
          return["Lantern rows, kettle smoke, a terrace holding the sky, and home's beach on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Sixteen shores. So are we.”"]}}]}]}},
  {id:"maren_tendermere",x:73.5,y:69.5,crew:"Maren Quill",needs:"leave6_maren_bloomfall",
   needsWhere:"Maren on the Bloomfall blossom terrace",
   label:"Shore leave VII: Maren, hearth terrace",
   lines:function(){return[
     {who:"Hearth terrace, Tendermere",text:"Maren is copying the hearth terraces into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, seven chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom, hearth — and a shore in home waters that nobody charted at all, because it was kept. Progress, captain. What does the deep sound like to you, here, in the warmth?",choice:[
       {label:"“Like a question, finally answered back. Seven times.”",
        effect:function(){aff16("Maren Quill",2);gainXp(20,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in tended order. That's the whole arrangement, kept.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff16("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths, eight nameplates. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff16("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The steam pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_bloomfall",x:138.5,y:38.5,crew:"Tova Renn",needs:"leave6_tova_remainder",
   needsWhere:"Tova on the Remainder mirror pool",
   label:"Shore leave VII: Tova, sun pool",
   lines:function(){return[
     {who:"Sun pool, Bloomfall",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a seventh time."},
     {who:"Tova Renn",text:"Warm pool, warm bloom, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter seven?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff16("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Berta says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff16("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, the hearth keeps, and now the lantern keeps.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm pool.”"]}},
       {label:"Share the pool steam and say nothing at all.",
        effect:function(){aff16("Tova Renn",1);healPlayer(24);
          return["Blossom turns. Kettle sings. Some shore leave is just being warm, together, in the bloom."]}}]}]}},
  {id:"briony_remainder",x:133.5,y:13.5,crew:"Ser Briony Hart",needs:"leave6_briony_errata",
   needsWhere:"Briony on the Errata proof terrace",
   label:"Shore leave VII: Briony, wild terrace",
   lines:function(){return[
     {who:"Wild terrace, Remainder",text:"Briony stands below the hedges with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter seven."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, the hearth kept it warm, and the lantern kept it lit. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff16("Ser Briony Hart",2);gainXp(20,P.x,P.y);
          return["“The arrangement.” She nods at the hedges. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff16("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff16("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The hedges pretend not to witness it, and fail, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_tendermere",x:62.5,y:69.5,crew:"Odessa Rusk",needs:"leave6_odessa_bloomfall",
   needsWhere:"Odessa on the Bloomfall dock",
   label:"Shore leave VII: Odessa, Tendermere dock",
   lines:function(){return[
     {who:"Tendermere dock, the Tended Shore",text:"Odessa Rusk is leaving a chart tended with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, seven chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter seven: no tolls, no duels, no charting anything that hums — except this shore, which the deep left tended for us, and the one in home waters, which it left kept. Mabel's kitchen is arguing with the hearthapple terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Mabel's rules.”",
        effect:function(){aff16("Odessa Rusk",2);healPlayer(26);
          return["Hearthfin, hearthapple, two crews arguing about whose captain eats first until Mabel settles it with a spoon and leaves the count exactly as written. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Kept.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff16("Odessa Rusk",2);gainXp(20,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Ember taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the dock and watch both ships ride the warmth.",
        effect:function(){aff16("Odessa Rusk",1);healPlayer(22);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the warmth of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_keptmere",x:35.5,y:63.5,crew:"the full crew",needs:"leave6_crew_tendermere",
   needsWhere:"the full crew on the Tendermere hearth green",
   label:"Shore leave VII: the full crew, lantern green",
   lines:function(){return[
     {who:"Lantern green, Keptmere",text:"Six mugs from Berta, glass pools holding the sky, amberplums on the terrace wall, and the Keptward Deep quiet below the south stones. The full crew — all six berths — ashore, in the keeping, with home's beach on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, tended, and kept. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff16("Wren Halloway",2);aff16("Maren Quill",1);aff16("Tova Renn",1);aff16("Ser Briony Hart",1);aff16("Odessa Rusk",1);gainXp(30,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Kept,” Odessa adds, and raises her mug to the kept shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, sixteen shores' worth of nerve.”",
        effect:function(){aff16("Tova Renn",2);aff16("Ser Briony Hart",1);aff16("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, lantern, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the kept part of the chart.",
        effect:function(){aff16("Maren Quill",2);aff16("Wren Halloway",1);aff16("Odessa Rusk",1);
          return["“To the keeping,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us lit.” The glass pools dip. The gulls applaud. Moth definitely taught them that."]}}]}]}}
];
SHORE_LEAVE7.forEach(function(sl){
  clearPoint16(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined16(sl.crew)){
        showDialogue("Shore leave, chapter seven",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter seven",[
          "Chapter seven asks for chapter six first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave7_"+sl.id)){
        showDialogue("Shore leave, chapter seven",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave7_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave7=SHORE_LEAVE7;
function leave7Count(){
  return SHORE_LEAVE7.filter(function(sl){return flag("leave7_"+sl.id)}).length;
}
L.leave7Count=leave7Count;

/* ---------- crew personal quests, sixth chapters ----------
   Each asks for the fifth chapter first, begins where that
   choice landed on Tendermere, and resolves on Keptmere, the
   sixteenth shore. Stage rides the same q.talk counter: 10 =
   fifth chapter done, 11 = sixth begun, 12 = sixth done.
   Odessa's sixth chapter asks for her Tendermere shore leave
   and rides its own counter, so her fifth chapter is never
   un-written. */
var PERSONAL6=[
  {id:"wren",crew:"Wren Halloway",title:"Wren's Keeping",gear:"wrenKeeping",
   start:{x:65.5,y:72.5,label:"Personal VI: Wren, Tendermere dock"},
   resolve:{x:43.5,y:63.5,label:"Personal VI: Wren, Keptmere dock"},
   startLines:function(){return[
     {who:"Tendermere dock, the Tended Shore",text:"Wren is turning a kept lantern-token over in her hands, the way she once turned a compass, a letter, an address, a return, and a hearth. The handwriting is hers, kept. The token is lit, on purpose, which is new again."},
     {who:"Wren Halloway",text:"I left the hearth, captain. Now there's a shore in home waters that exists because the deep left the hearth kept, and Berta keeps a lantern for sailors coming home. I want to leave a keeping properly — not to him, not from me. For whoever sails next. Will you take me to Keptmere?",choice:[
       {label:"“Keptmere, then. Leave it properly, together.”",
        effect:function(){aff16("Wren Halloway",2);
          return["“Together.” She tucks the token inside her jacket like a held note. “Keptmere dock, captain, by the kept stones. Ask me there — and mean it.”"]}},
       {label:"“What keeping does a scout leave?”",
        effect:function(){aff16("Wren Halloway",2);
          return["“A lit one, finally.” She grins, wobbly at the edges. “Keptmere, captain. Together. The compass already agrees.”"]}},
       {label:"Sit on the dock and watch the warmth a while first.",
        effect:function(){aff16("Wren Halloway",1);healPlayer(22);
          return["Gulls, copper light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Keptmere, then. When you're ready. I almost am.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Keptmere dock, the Kept Shore",text:"Amber terraces, glass pools, and Wren reading a kept lantern-token aloud to home waters. The lantern rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with home's beach watching."},
     {who:"Wren Halloway",text:"...Huh. Kept, I think. Captain — what does it say, for the record? I wrote it three ways and Berta refuses to choose for me.",choice:[
       {label:"“The Gullwing, wherever she is standing.”",
        effect:function(){aff16("Wren Halloway",3);P.ownedGear.wrenKeeping=true;gainXp(56,P.x,P.y);
          return["She presses the copy into your hand and closes your fingers over it. “Then you carry the keeping, captain. Wren's Keeping — wear it. It points at G, at home, and at me, in that order of reliability.” (Wren's Keeping added to your gear)"]}},
       {label:"“Keptmere, for whoever sails next.”",
        effect:function(){aff16("Wren Halloway",3);P.ownedGear.wrenKeeping=true;gainXp(56,P.x,P.y);
          return["She sets it by Berta's lantern, and keeps the copy for the ship. “For the next captain who sails toward humming things.” (Wren's Keeping added to your gear)"]}},
       {label:"“With you. It was always addressed to you anyway.”",
        effect:function(){aff16("Wren Halloway",3);P.ownedGear.wrenKeeping=true;gainXp(56,P.x,P.y);healPlayer(30);
          return["“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the keeping agrees. Especially the keeping.” (Wren's Keeping added to your gear)"]}}]}]}},
  {id:"maren",crew:"Maren Quill",title:"Maren's Kept Atlas",gear:"marenKeptAtlas",
   start:{x:77.5,y:72.5,label:"Personal VI: Maren, Tendermere terrace"},
   resolve:{x:39.5,y:61.5,label:"Personal VI: Maren, Keptmere terrace"},
   startLines:function(){return[
     {who:"Hearth terrace, Tendermere",text:"Maren is copying the finished hearth into a fresh atlas, dawn and dusk and annotation and correction and remainder and bloom in a careful hand. After it, one more page — kept in amber ink that is not hers, with a shore in home waters."},
     {who:"Maren Quill",text:"I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, the bloom for one after that, and the hearth for one after that. Now the deep has left my atlas kept. Silas Quire keeps the keepwright's bothy on Keptmere. I want the atlas finished properly — keeper to keepwright. Will you take me?",choice:[
       {label:"“Keptmere, then. Finish the atlas properly.”",
        effect:function(){aff16("Maren Quill",2);
          return["“Properly.” She rolls the atlas like a treaty. “Amber terrace, captain. Lantern lit, chart open, keeping coming. That's the whole arrangement.”"]}},
       {label:"“Ready to be left kept by the deep?”",
        effect:function(){aff16("Maren Quill",2);
          return["“The rule was a keeper stays.” She looks at the amber ink, then at you. “Then a captain asked, six times. Keptmere, captain. Let's finish the atlas.”"]}},
       {label:"Leave a coin by the terrace stones together first.",
        effect:function(){aff16("Maren Quill",1);healPlayer(22);
          return["Two coins, side by side, for safe returns. The warmth ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the keeping, and the last margin.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Amber terrace, Keptmere",text:"Silas Quire's amber-cloth covers the terrace stones, amber ink and white saltglass in a careful hand. Maren opens the atlas to the kept page and waits, pen ready, lantern lit against a keeping that is listening politely."},
     {who:"Maren Quill",text:"Honestly, captain. Eleven years of dark margins come down to one kept line. What do I write under Keptmere?",choice:[
       {label:"“Here be listening — kept, politely.”",
        effect:function(){aff16("Maren Quill",3);P.ownedGear.marenKeptAtlas=true;gainXp(56,P.x,P.y);
          return["She writes it word for word, and under it, smaller: 'charted from inside, with crew, kept.' Silas pretends not to applaud. “For the atlas,” Maren says, and presses the page on you. (Maren's Kept Atlas added to your gear)"]}},
       {label:"“Here be home, if you sail it right.”",
        effect:function(){aff16("Maren Quill",3);P.ownedGear.marenKeptAtlas=true;gainXp(56,P.x,P.y);healPlayer(30);
          return["“Home.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the keeping from inside it, in sight of the home beach. Progress, captain.” (Maren's Kept Atlas added to your gear)"]}},
       {label:"Leave the last line blank, together, for whoever sails next.",
        effect:function(){aff16("Maren Quill",3);aff16("Silas Quire",2);P.ownedGear.marenKeptAtlas=true;gainXp(56,P.x,P.y);
          return["They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some keepings are the next crew's,” Maren says, smiling. (Maren's Kept Atlas added to your gear)"]}}]}]}},
  {id:"tova",crew:"Tova Renn",title:"Tova's Kept Spring",gear:"tovaKeptSpring",
   start:{x:74.5,y:74.5,label:"Personal VI: Tova, Tendermere steam pool"},
   resolve:{x:38.5,y:65.5,label:"Personal VI: Tova, Keptmere south terrace"},
   startLines:function(){return[
     {who:"Steam pool, Tendermere",text:"Tova is standing in the shallows with her sleeves rolled, thawing in copper light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a keeping."},
     {who:"Tova Renn",text:"Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, my bloom at Bloomfall, and my hearth here, captain. Now I want the kept shore: glass pool, lantern rows, no ice anywhere in the story. Keptmere. Will you take me?",choice:[
       {label:"“Keptmere's glass pool. Warmest keeping we know.”",
        effect:function(){aff16("Tova Renn",2);
          return["“Kept shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”"]}},
       {label:"“Staying by choice still suits you.”",
        effect:function(){aff16("Tova Renn",2);
          return["“It does if the keeping does it with me.” She grins into the steam. “Keptmere, captain. Defrosting in home waters this time — with crew.”"]}},
       {label:"Share the pool in silence a while first.",
        effect:function(){aff16("Tova Renn",1);healPlayer(22);
          return["Steam, copper light, seven notes breathing in. “Keptmere next, captain. The kept pool. I owe the cold a goodbye said in warmth.”"]}}]}]},
   resolveLines:function(){return[
     {who:"South terrace, Keptmere",text:"Steam over bright water beyond, amberplums on the wall, lantern rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the keeping, entirely."},
     {who:"Tova Renn",text:"Ask me properly, captain. Warm water, kept shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",choice:[
       {label:"“Warmth. For Frostmere, and for us.”",
        effect:function(){aff16("Tova Renn",3);P.ownedGear.tovaKeptSpring=true;gainXp(56,P.x,P.y);healPlayer(34);
          return["“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, kept shore, full crew. Best trade Frostmere ever made.” (Tova's Kept Spring added to your gear)"]}},
       {label:"“Staying. By choice, in the keeping.”",
        effect:function(){aff16("Tova Renn",3);P.ownedGear.tovaKeptSpring=true;gainXp(56,P.x,P.y);
          return["“Staying by choice is different.” She raises a mug Berta left on the stones. “Berta says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count kept to seven.” (Tova's Kept Spring added to your gear)"]}},
       {label:"Share the pool in silence and let the lanterns answer.",
        effect:function(){aff16("Tova Renn",3);P.ownedGear.tovaKeptSpring=true;gainXp(56,P.x,P.y);
          return["Steam, amber light, seven notes breathing in. Some answers are just being warm, together, in the keeping. (Tova's Kept Spring added to your gear)"]}}]}]}},
  {id:"briony",crew:"Ser Briony Hart",title:"Briony's Kept Standard",gear:"brionyKeptStandard",
   start:{x:73.5,y:72.5,label:"Personal VI: Briony, Tendermere green"},
   resolve:{x:37.5,y:64.5,label:"Personal VI: Briony, Keptmere green"},
   startLines:function(){return[
     {who:"Hearth green, Tendermere",text:"Briony is reading the hearth terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and an amber ribbon is tied where the herald's knot should be."},
     {who:"Ser Briony Hart",text:"I announced us here, captain, to the seventh note itself. Now there is a sixteenth shore keeping the keeping in nameplates, in home waters, and a herald should announce her crew there too — properly, within sight of the home beach. Will you take me?",choice:[
       {label:"“Keptmere's lantern green. Announce us properly.”",
        effect:function(){aff16("Ser Briony Hart",2);
          return["“Properly.” She stands herald-straight and tries not to grin. “Lantern green, captain, below the terrace. Standard furled until the moment. That's the order of things.”"]}},
       {label:"“What will you announce, this time?”",
        effect:function(){aff16("Ser Briony Hart",2);
          return["“Us. All of it, kept.” No deliberation at all. “Six berths, sixteen shores, one chord. Lantern green, captain. Let the keeping hear it.”"]}},
       {label:"Watch the warmth a while first.",
        effect:function(){aff16("Ser Briony Hart",1);healPlayer(22);
          return["Warmth, copper light, slow time below. “Three hundred years of weather,” Briony says. “Now Keptmere, and an announcement in home waters.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Lantern green, Keptmere",text:"Amber terraces, white saltglass, and the lantern rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair."},
     {who:"Ser Briony Hart",text:"Last choice is yours, captain, and then I announce it to the keeping itself. Who are we, for the record — kept?",choice:[
       {label:"“The crew of the Gullwing. Together, as always.”",
        effect:function(){aff16("Ser Briony Hart",3);P.ownedGear.brionyKeptStandard=true;gainXp(56,P.x,P.y);
          return["“HEAR YE.” The lanterns ripple once, in seven notes. “The crew of the Gullwing — six berths, sixteen shores, one chord — together, as always!” She ties the amber ribbon to your satchel. (Briony's Kept Standard added to your gear)"]}},
       {label:"“Listeners. Above, below, and kept, politely.”",
        effect:function(){aff16("Ser Briony Hart",3);P.ownedGear.brionyKeptStandard=true;gainXp(56,P.x,P.y);
          return["“HEAR YE.” Her voice carries to the dock, and home's beach answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, in the hearth, and in the keeping, who listen back politely!” The lanterns glow the color of dawn. (Briony's Kept Standard added to your gear)"]}},
       {label:"“Yours to announce, herald. Make it yours.”",
        effect:function(){aff16("Ser Briony Hart",3);P.ownedGear.brionyKeptStandard=true;gainXp(56,P.x,P.y);healPlayer(30);
          return["She goes quiet, then stands taller than the lanterns. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, kept!” The banners at home will hear about this. So will the keeping. (Briony's Kept Standard added to your gear)"]}}]}]}},
  {id:"odessa",crew:"Odessa Rusk",title:"Odessa's Kept Berth",gear:"odessaKeptBerth",
   start:{x:79.5,y:71.5,label:"Personal VI: Odessa, Tendermere dock"},
   resolve:{x:44.5,y:61.5,label:"Personal VI: Odessa, Keptmere dock"},
   startLines:function(){return[
     {who:"Tendermere dock, the Tended Shore",text:"Odessa Rusk is leaving a chart tended with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and kept."},
     {who:"Captain Odessa Rusk",text:"A personal matter, Gullwing, which I do not have, officially, sixth chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a kept shore in home waters with a keepwright's bothy, and Silas Quire will witness a kept berth properly. Will you take me to Keptmere and watch me claim it?",choice:[
       {label:"“Keptmere, then. Claim it properly, together.”",
        effect:function(){aff16("Odessa Rusk",2);
          return["“Together.” She folds the berth fair-copy like a treaty. “Keptmere dock, captain, by the kept stones. Ask me there — and mean it. Manners impeccable, keeping otherwise.”"]}},
       {label:"“What does a captain claim, sixth chapter?”",
        effect:function(){aff16("Odessa Rusk",2);
          return["“Her own keeping, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Keptmere, Gullwing. Together. The Knife already agrees.”"]}},
       {label:"Sit on the dock and watch both ships a while first.",
        effect:function(){aff16("Odessa Rusk",1);healPlayer(22);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the warmth. “Keptmere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Keptmere dock, the Kept Shore",text:"Amber terraces, glass pools, and Captain Odessa Rusk claiming her own kept berth under her own nameplate, witnessed by Silas Quire, two crews, and every gull in home waters. The lanterns answer a fraction late, in G."},
     {who:"Captain Odessa Rusk",text:"...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Silas refuses to choose for me. Manners impeccable, Gullwing. Choose.",choice:[
       {label:"“Odessa Rusk, captain of the Polite Knife.”",
        effect:function(){aff16("Odessa Rusk",3);P.ownedGear.odessaKeptBerth=true;gainXp(56,P.x,P.y);
          return["She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Kept Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.” (Odessa's Kept Berth added to your gear)"]}},
       {label:"“Odessa Rusk, sixth berth of the Gullwing.”",
        effect:function(){aff16("Odessa Rusk",3);P.ownedGear.odessaKeptBerth=true;gainXp(56,P.x,P.y);healPlayer(30);
          return["“Sixth berth, claimed and kept lit.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one keeping. Together, as always — just with more lanterns.” (Odessa's Kept Berth added to your gear)"]}},
       {label:"“Yours to claim, captain. Make it yours.”",
        effect:function(){aff16("Odessa Rusk",3);P.ownedGear.odessaKeptBerth=true;gainXp(56,P.x,P.y);
          return["She goes quiet, then claims taller than the lanterns. “Odessa Rusk,” she announces, to the keeping itself. “Captain, crew, rival, ally — kept, and mine.” The gulls applaud. Moth definitely taught them that. (Odessa's Kept Berth added to your gear)"]}}]}]}}
];
function personal6Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal6SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal6Need(q){return q.id==="odessa"?4:10}
function personal6Begun(q){return q.id==="odessa"?5:11}
function personal6DoneStage(q){return q.id==="odessa"?6:12}
PERSONAL6.forEach(function(q){
  clearPoint16(q.start.x,q.start.y);
  clearPoint16(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal6Stage(q);
      if(!crewJoined16(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a sixth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a sixth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave7_odessa_tendermere")){
        showDialogue(q.title,["A sixth chapter waits here, captain — but Odessa's Tendermere shore leave comes first. Take the afternoon with her on this dock, chapter seven of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal6Need(q)){
        showDialogue(q.title,["A sixth chapter waits here, captain — but the fifth comes first. See "+q.crew.split(" ")[0]+"'s fifth personal matter through on Tendermere, then come back. Together, as always."]);
        return;
      }
      if(st>=personal6DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the keeping. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal6Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Keptmere — "+q.resolve.label.replace("Personal VI: ","")+". The memory builds, like a chart, kept."]);
        return;
      }
      personal6SetStage(q,personal6Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal6Stage(q);
      if(!crewJoined16(q.crew)||st<personal6Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the sixth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal VI: ","")+"."]);
        return;
      }
      if(st>=personal6DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the keeping. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal6SetStage(q,personal6DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests6=PERSONAL6;
L.personal6Stage=function(id){
  var q=PERSONAL6.filter(function(x){return x.id===id})[0];
  return q?personal6Stage(q):0;
};
function personal6Count(){
  return PERSONAL6.filter(function(q){
    return personal6Stage(q)>=personal6DoneStage(q)}).length;
}
L.personal6Count=personal6Count;

/* ---------- two new routes on the kept run ---------- */
if(L.races){
  if(!L.races.some(function(r){return r.id==="keptmere"}))
    L.races.push({id:"keptmere",name:"Tendermere → Keptmere",from:"tendermere",to:"keptmere",
      buoys:[[54,64],[46,66]],rival:"Captain Odessa Rusk",speed:8.8,par:30,prize:1950,
      known:function(){return flag("keptmereVisited")},
      gate:"Seventh-verse water — stand on Keptmere first, in home waters."});
  if(!L.races.some(function(r){return r.id==="longkeptmere"}))
    L.races.push({id:"longkeptmere",name:"Keptmere → Gulvane (the Short Kept Run)",from:"keptmere",to:"harbor",
      buoys:[[52,60],[60,58]],rival:"Bex, first mate of the Knife",speed:8.9,par:30,prize:2000,
      known:function(){return flag("keptmereVisited")},
      gate:"Seventh-verse water — stand on Keptmere first, in home waters."});
}

/* ---------- the fifth rematch season ----------
   The whole roster is beaten four times; now every rival on
   the board wants a fifth season, on the newest water, faster
   still. Seven rungs, in order. Wins ride in q.scenes, the
   active rung in q.talk, so the season survives save codes and
   a mid-race load simply chalks the rung down as weather. */
var REMATCH5_LADDER=[
  {id:"pell",name:"Old Pell",route:"remainder",boost:.45,prize:600,
   line:"Fifth season, allegedly retired. Correction to remainder, captain, and Sister Lowtide is watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"bloomfall",boost:.4,prize:750,
   line:"The growing run, Gullwing, the way the seasons taught us. Buoys in order. No cutting the pale water."},
  {id:"odo",name:"Captain Odo Marr",route:"longbloomfall",boost:.35,prize:900,
   line:"The long growing run, captain, and a coin left for safe returns. Buoys in order. The blossom is watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"tendermere",boost:.3,prize:1050,
   line:"Bloomfall to Tendermere, Gullwing. Buoys in order. Mind the tended margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"longtendermere",boost:.25,prize:1250,
   line:"The short hearth run, captain, charter water. Buoys in order. The court will hear about this either way."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longkeptmere",boost:.2,prize:1500,
   line:"Captain's orders, Gullwing: fifth season, race you proper, no quarter, supper after. The short kept run. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"keptmere",boost:.15,prize:1950,
   line:"The fifth season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Tendermere to Keptmere, on kept water. Manners impeccable — canvas otherwise."}];
function rematch5Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch5Won(id){return flag("rematch5Win_"+id)}
function rematch5Count(){
  return REMATCH5_LADDER.filter(function(r){return rematch5Won(r.id)}).length;
}
function rematch5Unlocked(i){
  return flag("rematch4LadderDone")&&(i===0||rematch5Won(REMATCH5_LADDER[i-1].id));
}
function restoreRematch5Speed(){
  REMATCH5_LADDER.forEach(function(rung){
    var r=rematch5Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch5(i){
  var rung=REMATCH5_LADDER[i],route=rematch5Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Fifth Rematch Season",text:"A race is already on the water, captain. The season keeps — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch5Unlocked(i)){
    scene([{who:"The Fifth Rematch Season",text:flag("rematch4LadderDone")?
      "That rung is covered, captain: beat "+REMATCH5_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The fifth-season board is chalked but covered, captain: beat the whole rival roster in the fourth rematch season first — Pell to Odessa herself — and every rival on the board will want a fifth season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Fifth Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch5RaceActive",i+1);
  setNum("#rematch5RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch5RaceActive",0);
    restoreRematch5Speed();
    return false;
  }
  setTimeout(function(){
    toast("FIFTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH5_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch5Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Fifth Rematch Season",text:"A race is already on the water, captain. The season keeps — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch4LadderDone")){
    scene([
      {who:"The Fifth Rematch Season",text:"The fifth-season board is chalked but covered, captain: beat the whole rival roster in the fourth rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a fifth season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all four times first, Gullwing. Then we queue up to lose to you properly a fifth time, one rung at a time, and I insist on going last, on kept water. Manners.”"}]);
    return;
  }
  var lines=["The fifth rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a fifth time, pays the Fifth Season Pennant. Odessa's final waits on Keptmere — seventh-verse water.",
    "Rungs beaten: "+rematch5Count()+" / "+REMATCH5_LADDER.length];
  REMATCH5_LADDER.forEach(function(rung,i){
    var route=rematch5Route(rung);
    lines.push((rematch5Won(rung.id)?"⚓ ":rematch5Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch5Won(rung.id)?" · beaten":
      rematch5Unlocked(i)?" · uncovered":" · beat "+REMATCH5_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH5_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch5Won(rung.id)?" · beaten again for pride":"")+
        (rematch5Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch5Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH5_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch5(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps.”"]}});
  scene([{who:"The Fifth Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:60.5,y:59.5,r:2.6,label:"The Fifth Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch5Ladder()}},
  {map:"world",x:65.5,y:75.5,r:2.6,label:"The Fifth Rematch Season board — Tendermere",verb:"READ",
   fn:function(){openRematch5Ladder()}},
  {map:"world",x:30.5,y:65.5,r:2.6,label:"The Fifth Rematch Season board — Keptmere",verb:"READ",
   fn:function(){openRematch5Ladder()}},
  {map:"world",x:29.5,y:60.5,r:2.3,label:"The Shore-to-Shore Regatta board — Keptmere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:28.5,y:64.5,r:2.3,label:"The Regatta Season ladder — Keptmere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint16(60.5,59.5);clearPoint16(65.5,75.5);clearPoint16(30.5,65.5);
clearPoint16(29.5,60.5);clearPoint16(28.5,64.5);
L.rematch5Ladder=REMATCH5_LADDER;
L.openRematch5Ladder=openRematch5Ladder;
L.startRematch5=startRematch5;
L.rematch5Count=rematch5Count;
L.rematch5Unlocked=rematch5Unlocked;

/* kept charts ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO16=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere","cargoKeptmere"];
var _buyEntry16=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO16.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO16.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry16(e);
};
/* keptfin run amber off the Keptmere dock */
var _onCatch16=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="keptmere"&&caught!=="keptfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.keptfin=(P.inv.keptfin||0)+1;
    caught="keptfin";
    setTimeout(function(){
      toast("Caught: Keptfin!","Patient as lanterns, amber as kept light. Tamsin pays ◆104 — or bake it with amberplum.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch16)_onCatch16(caught,zone);
};

/* ---------- the Still Water: the eighth verse ----------
   On the eighth listening, with the whole chord heard again,
   the seventh verse answered again, and the Keeper silenced,
   the stillness asks for the answer in kept order — tide,
   gale, prism, above, and the rest left kept, on purpose.
   Listening, not killing; the mystery deepens and holds. */
var stillVerse8=null,stillVerse8Cooldown=0;
function stillVerse8Done(){return num("#stillVerse8Cycle")===ngCycle16()+1}
function stillVerse8Ready(){
  return ngCycle16()>=7&&L.chordWhole&&L.chordWhole()&&flag("stillVerse7Met")&&
    num("#stillVerse7Cycle")===ngCycle16()+1&&flag("keptmereBoss")&&!stillVerse8Done();
}
var NOTE_ANSWER8=[
  {id:"tide",label:"Answer with the tide note first — G, warm as a held hand.",color:"#3aa8d8",freq:392},
  {id:"gale",label:"Answer with the bell note — the gale, rung under water.",color:"#7ad8a8",freq:587},
  {id:"prism",label:"Answer with the prism note — light, folded true.",color:"#b8e8e2",freq:784},
  {id:"above",label:"Answer with the above note — first light, announced properly.",color:"#ffd98a",freq:1046}];
function stillVerse8Step(step){
  var want=NOTE_ANSWER8[step];
  var options=NOTE_ANSWER8.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+23))%7)-((b.freq*(step+23))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in kept order — and the rest it is not asking for. Answer the four the way the kept shore answers a chart: tide first, captain, homeward, and leave the rest kept. The crew holds its breath in harmony, kept.":
    "Note "+(step+1)+" of four, in kept order. The stillness leans closer, the way a harbor leans toward a bell it has heard seven times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse8Finale()},60);return null}
          setTimeout(function(){scene([stillVerse8Step(step+1)])},60);
          return["True, in kept order. The ring under the Gullwing brightens at the edges, like a chart learning what it left kept."];
        }
        setTimeout(function(){scene([stillVerse8Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a bell rung in the seventh listening's order. Maren, quietly: “Tide, gale, prism, above, captain. Kept order, homeward — and the rest left kept. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse8(){
  if(stillVerse8||!stillVerse8Ready())return false;
  stillVerse8={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the eighth verse is this listening's answer; the earlier
     verses will keep for another listening */
  setNum("#leviathanCycle",ngCycle16()+1);
  setNum("#stillVerse8Visits",num("#stillVerse8Visits")+1);
  [392,587,784].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still an eighth time — not calm, still, the way a room goes still when someone in it starts listening for the eighth time. The Gullwing's wake stops braiding, kept. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left kept around them."},
    {who:"Maren Quill",text:"Captain. I charted this water seven times and called the chart finished seven times. The eighth listening disagrees, in amber ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will keep next."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in kept order. Whatever it is, it listened to the whole chord seven times and would like to hear it the way the kept shore hears a chart. On purpose. From us."}];
  if(flag("keptmereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in kept order. Some audiences are not announced to. Some audiences are answered — eight times, and left the keeping of their own."});
  lines.push(stillVerse8Step(0));
  scene(lines);
  return true;
}
function stillVerse8Finale(){
  scene([
    {who:"The Still Water",text:"Tide. Gale. Prism. Above. The four rings under the Gullwing close into one, kept, and the rest stay open, kept, the way a lantern stays open to weather. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard eight times."},
    {who:"The Listener",text:"...You hear it too, then. Eight times. Not waking. Not sleeping. Listening back — and now, keeping. Little sword-bearer. Little crew. When the chart runs out an eighth time, what will you keep next? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the eighth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse8Withdraw()},50);return null}},
      {label:"Leave the rest kept, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse8Complete("kept")},50);return null}},
      {label:"“Our names, captain and crew, kept.”",
       effect:function(){setTimeout(function(){stillVerse8Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse8Complete("silence")},50);return null}}]}]);
}
function stillVerse8Withdraw(){
  stillVerse8=null;stillVerse8Cooldown=45;
  gainXp(48,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, kept. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the eighth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the keeping and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In kept order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse8Complete(how){
  var first=!flag("stillVerse8Met");
  setFlag("stillVerse8Met");
  setNum("#stillVerse8Cycle",ngCycle16()+1);
  setNum("#stillVerse8Answer",how==="kept"?1:how==="names"?2:3);
  stillVerse8={t:0,phase:"afterglow"};
  var gold=first?2050:1025;
  gainGold(gold,ship.x,ship.y);gainXp(first?380:190,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff16(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff16("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.eighthVerse=true;
    rewardLine=" The Eighth Verse is yours — MENU → GEAR.";
  }
  if(how==="kept")gainXp(90,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [392,587,784,1046].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#d8a03a",90,4.2,1.4,.12,-1.6);
  var howLines={
    kept:[{who:"The Still Water",text:"Four notes go into the keeping in Maren's careful hand, and the rest stays kept, together, kept — and under the hull, vast and unhurried, something harmonizes around the gap, the way a lantern harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, sixteen shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the keeping in Maren's careful hand — captain and crew, berth by berth, kept — and under the hull, vast and unhurried, something harmonizes, kept, the way an eighth keeping harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, sixteen shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, kept, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, sixteen shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — eight times. When you begin again — and you will — I will be listening for the next verse, in whatever order the keeping keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in kept order, and it asked us a question back, and nobody can prove a word of it. Berta's kettle. Mabel's kettle. Hazel's kettle. Briar's kettle. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Eight times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE EIGHTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse8Ready=stillVerse8Ready;
L.startStillVerse8=startStillVerse8;
L.stillVerse8State=function(){return stillVerse8};

/* ---------- the tick: cycle resets, seasons, verse, news ----- */
var tickAcc16=0;
var _updatePlayer16=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the sixteenth shore's road, like
     every other shore's: nameplates sleep again, the Keeper
     sleeps again. The keeping itself — stillVerse7Met — is
     never un-written, and shore leave, personal chapters and
     rematch-season wins are kept. */
  if(num("#keptmereCycleSeen")!==ngCycle16()){
    setNum("#keptmereCycleSeen",ngCycle16());
    ["keptmereVisited","enteredKeptward","keepsakesDone","keptmereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    /* margin, tide, kept, gale, above, below, dusk, prism,
       factorial rank 30853, split under the sanitizer ceiling */
    setNum("#keepsA",883);setNum("#keepsB",30);setNum("#keptLift",0);
  }
  if(stillVerse8Cooldown>0)stillVerse8Cooldown-=dt;
  if(stillVerse8&&stillVerse8.phase==="afterglow"){
    stillVerse8.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#d8a03a",3,1.2,1.1,.1,-.6);
    if(stillVerse8.t>26)stillVerse8=null;
  }
  /* the eighth verse takes this listening's Still Water once
     the seventh verse has been answered again */
  if(stillVerse8Ready()&&stillVerse8Cooldown<=0&&!stillVerse8&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse8();
  }
  _updatePlayer16(dt);
  if(!P.started)return;
  tickAcc16+=dt;
  if(tickAcc16>=.5){
    tickAcc16=0;
    /* a fifth-season rung pays its due once the finish scene
       clears; a loss or a struck race chalks down as weather */
    var activeRematch5=Math.round(num("#rematch5RaceActive"));
    if(activeRematch5>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH5_LADDER[activeRematch5-1];
      setNum("#rematch5RaceActive",0);
      restoreRematch5Speed();
      if(rung&&num("#raceWins")>num("#rematch5RaceWins0")){
        var firstWin=!rematch5Won(rung.id);
        if(firstWin){
          setFlag("rematch5Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(56,P.x,P.y);
          aff16("Wren Halloway",1);
          if(rung.id==="odessa")aff16("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Fifth Rematch Season",text:"Rung "+activeRematch5+" of "+REMATCH5_LADDER.length+" chalks itself in amber and gold: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch5Count()+" / "+REMATCH5_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("FIFTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch5+" / "+REMATCH5_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("FIFTH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps your best.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("FIFTH SEASON CHALKED AS WEATHER",
          rung.name+" keeps the rung for now. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a fifth time in order */
    if(rematch5Count()>=REMATCH5_LADDER.length&&!flag("rematch5LadderDone")&&!uiOpen){
      setFlag("rematch5LadderDone");
      P.ownedGear.fifthSeasonPennant=true;
      aff16("Odessa Rusk",3);aff16("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Fifth Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a fifth time in order on newer water. The Fifth Season Pennant flies, amber and gold, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the fifth season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, kept.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE FIFTH SEASON","The Fifth Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter seven, complete: six afternoons */
    if(leave7Count()>=6&&!flag("leave7Done")&&!uiOpen){
      setFlag("leave7Done");
      P.ownedGear.seventhAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter seven",text:"An amber terrace, a hearth terrace, a sun pool, a wild terrace, a tended dock, and a lantern green — six afternoons, seven chapters each, every choice landed kindly on the kept shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Seventh Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, kept."}],
        function(){updateObjective();
          toast("THE SEVENTH AFTERNOON","All six chapter-seven shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal sixth chapters, complete: five matters, witnessed */
    if(personal6Count()>=5&&!flag("personal6Done")&&!uiOpen){
      setFlag("personal6Done");
      P.ownedGear.sixthChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, sixth chapters",text:"A keeping, an atlas, a spring, a standard, and a berth — five personal matters, six chapters each, every choice landed kindly on the kept shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Sixth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, kept."}],
        function(){updateObjective();
          toast("THE SIXTH CHAPTER","All five sixth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse7Met")&&!flag("keptmereVisited")&&
         !flag("keptmereAnnounced")&&P.mode==="sail"){
        setFlag("keptmereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In home waters between Gull's Rest and Sothmere, under the south beach, the kept current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Keptmere, the Kept Shore. Sixteenth shore. Amber terraces, lantern rows, and a deep of eight nameplates."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would keep, and waited for the answer to become a place — in sight of the home beach. Together, as always — eat before the dungeon. This one's rule travels kept. And captain: chapter seven of shore leave and our sixth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse8Ready()&&num("#stillVerse8AnnouncedCycle")!==ngCycle16()+1&&
               P.mode==="sail"){
        setNum("#stillVerse8AnnouncedCycle",ngCycle16()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still an eighth time — kept, if a stillness can be kept. The whole chord is whole an eighth time, the seventh verse answered again, and something under that stillness is listening for the eighth verse, in kept order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer kept. Together, as always. Quietly. In kept order."}],
          function(){updateObjective()});
      }else if(flag("rematch4LadderDone")&&!flag("rematch5Announced")&&
               P.mode==="sail"){
        setFlag("rematch5Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten four times, and every rival on the board wants a fifth season! The fifth rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Tendermere dock, and Keptmere, Gullwing. I go last, obviously, on kept water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
