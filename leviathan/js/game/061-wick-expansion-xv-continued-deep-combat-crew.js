/* Leviathan game script 061 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XV, continued — Deep combat, crew shore leave
   chapter six, crew personal quests fifth chapters, the fourth
   rematch season against the whole rival roster, and the
   seventh verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff15(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed15(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle15(){return L.ngCycle?L.ngCycle():0}
function odessaSettled15(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint15(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined15(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled15();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled15();
}

/* ---------- combat: kinds, the Hearthkeeper, Seventh Hearth - */
var KIND15=L.kind15;
function addKind15(kind,map,x,y,scale){
  var base=(kind==="hearthwraith"||kind==="hearthkeeper")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="hearthwraith"?215:225)*(scale||1));
  return e;
}
var bossWarnAt15=0;
var _damageEnemy15=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="hearthkeeper"&&!flag("hearthsDone")){
    if(performance.now()-bossWarnAt15>4000){
      bossWarnAt15=performance.now();
      toast("It does not stir",
        "The Hearthkeeper sleeps until the seven hearths blaze — touching one cools its neighbors.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy15(e,dmg,kx,ky,knock,crit);
  if(e.kind==="hearthkeeper"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE HEARTHKEEPER STOKES THE SEVENTH HEARTH":"THE HEARTHKEEPER CRACKS LIKE COPPER GLASS",
          frac>0.5?"Hearth wraiths answer the seventh hearth!":"One more breath, captain — finish the seventh hearth!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#e87a3a",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind15("hearthwraith","hearthward",14,10,1.3);
          addKind15("hearthwraith","hearthward",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy15=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND15[e.kind]){
    var k=KIND15[e.kind];
    e.dead=e.kind==="hearthkeeper"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#e87a3a":"#f7c98a",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"hearthapple":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="hearthkeeper"&&!flag("tendermereBoss")){
      setFlag("tendermereBoss");
      aff15("Wren Halloway",3);aff15("Maren Quill",3);aff15("Tova Renn",2);aff15("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff15("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Hearthkeeper",text:"...THE CREW... IS... KEPT... IN THE TENDED SHORE... THE SEVENTH HEARTH... IS... WHOLE..."},
        {who:"The Hearthward Deep",text:"The great copper of its body cracks along a seam of gold, and the inside of the hearth lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, blossom, and one new shore tended in copper ink, close enough to home to hear the harbor bell."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder, in the bloom — and in what was left tended. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Fifteen shores, six berths, one chord, heard six times. There is one verse left, little sword-bearer: the Still Water is listening for it, in tended order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Hearth Orb, captain, and the Seventh Hearth Blade — then Mabel's kettle, Hazel's kettle, Briar's kettle, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the fifteenth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, KEPT","Tide, gale, below G, prism, above, dusk, margin, correction, remainder, bloom — and the hearth tended around them, announced in copper ink.",7600)})},600);
    }
    return;
  }
  _killEnemy15(e);
};
var _castSpell15=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="hearth"){_castSpell15();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS[spell];
  if(P.mp<o.mp){toast("Not enough MP for "+o.spell,"Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=1;P.castAnimT=.5;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,64,3.8,1.1,.11,-1.8);
  [392,494,587,784,1046,1318,98].forEach(function(f,i){tone(f,.9,"sine",.1,null,i*.09)});
  var hit=false;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<7.5){
      damageEnemy(e,Math.round(rand(50,64))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#e87a3a",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(24);restoreMp(10);
  if(L.addCharge)L.addCharge(12);
  toast("SEVENTH HEARTH","Everything left tended warms at once — every foe close by is seared, and the crew mends in the warmth.",4600);
  if(hit)SFX.hit();
};
/* the Hearthkeeper sleeps through its puzzle; below two-thirds
   health it stokes a ring where the captain stands — fair */
var nova15={phase:"idle",t:3,x:0,y:0};
var _updateEnemies15=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="hearthkeeper"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("hearthsDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="hearthkeeper"&&e.hp>0&&!flag("hearthsDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies15(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova15.phase="idle";nova15.t=3;return}
  nova15.t-=dt;
  if(nova15.phase==="idle"&&nova15.t<=0){
    nova15.phase="warn";nova15.t=1.15;
    nova15.x=P.x;nova15.y=P.y;
    dmgNumber(nova15.x,nova15.y-2,"!","hurt");
    tone(1760,.3,"sine",.06,1318);
  }else if(nova15.phase==="warn"&&nova15.t<=0){
    nova15.phase="idle";nova15.t=rand(3.4,4.8);
    spawnBurst(nova15.x,nova15.y-.4,"#e87a3a",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova15.x,nova15.y)<1.9){
      hurtPlayer(rand(31,40),nova15.x,nova15.y);
      toast("The seventh hearth lands!","It has your address, captain — tended. Keep moving.");
    }else dmgNumber(nova15.x,nova15.y-1.8,"missed","xp");
  }
};
L.nova15State=function(){return nova15};
var _openChest15=openChest;
openChest=function(c){
  if((c.loot.orb==="hearth"||c.loot.gear==="seventhHearthBlade")&&!flag("hearthsDone")){
    SFX.deny();
    showDialogue("The hearth reliquary",["No lock, no keyhole — seven hearth-shaped hollows in the lid, copper and gold. The hearths are waiting, and touching one cools its neighbors."]);
    return;
  }
  _openChest15(c);
};

/* Odessa answers the Hearthkeeper too */
var ally15=null,ally15CooldownUntil=0,ally15Summoned=false;
function bossNear15(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="hearthkeeper"||e.map!==P.map||e.hp<=0||!flag("hearthsDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa15=L.summonOdessa;
function summonOdessa15(){
  var boss=bossNear15();
  if(!boss||!flag("rivalAlly"))return _summonOdessa15();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally15){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally15Summoned||performance.now()<ally15CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally15Summoned=true;
  ally15CooldownUntil=performance.now()+90000;
  var odessa=npcNamed15("Odessa Rusk");
  ally15={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally15.x,ally15.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,70+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Hearthkeeper. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa15;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear15()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa15();
  }
},true);
var _ensureHUD15=ensureHUD;
ensureHUD=function(){
  _ensureHUD15();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden15Hook){
    b.dataset.warden15Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear15()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa15();
      }
    },true);
  }
};
L.ally15State=function(){return ally15};
L.bossNear15=bossNear15;

/* the full crew, kept: the Seventh Hearth volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="seventhhearth"}))
  L.combos.push({id:"seventhhearth",name:"The Seventh Hearth",crew:"the full crew",cost:88,color:"#e87a3a",
    desc:"Six berths, one hearth warming at once: every foe close by is seared firmly, and the crew is mended in the warmth.",
    unlocked:function(){return flag("tendermereBoss")&&odessaSettled15()},
    hint:"Silence the Hearthkeeper below Tendermere, with Odessa settled one way or the other."});
function seventhHearthSelected15(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="seventhhearth"&&sel.unlocked());
}
function triggerSeventhHearth15(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="seventhhearth"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the seventh hearth for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,1318,98,1568].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(54,66))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(22);
  toast("THE SEVENTH HEARTH","Six berths, one hearth: “Kept — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo15=L.triggerCombo;
L.triggerCombo=function(){
  if(seventhHearthSelected15())return triggerSeventhHearth15();
  return _triggerCombo15();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&seventhHearthSelected15()){
    e.preventDefault();e.stopPropagation();audio();triggerSeventhHearth15();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&seventhHearthSelected15()){
    e.preventDefault();e.stopPropagation();audio();triggerSeventhHearth15();
  }
},true);

/* ---------- crew shore leave, chapter six ----------
   The crew, ashore a sixth time, further along still: each scene
   asks for chapter five first, and pays regard for having come
   back five times. */
var SHORE_LEAVE6=[
  {id:"wren_tendermere",x:65.5,y:74.5,crew:"Wren Halloway",needs:"leave5_wren_bloomfall",
   needsWhere:"Wren on the Bloomfall blossom terrace",
   label:"Shore leave VI: Wren, orchard terrace",
   lines:function(){return[
     {who:"Orchard terrace, Tendermere",text:"Wren is haggling with Nessa over hearthapples with the seriousness of a treaty negotiation. Nessa is losing on purpose. Some things travel every shore, and chapter six is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter six rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders and blooms all allowed. We used to race to a fountain. Look at us now — fifteen shores, and this one is close enough to home to see the harbor light. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆52)",
        effect:function(){
          if(P.gold<52)return["Your purse disagrees. Nessa presses two hearthapples on you anyway. “For the crew,” she says. “Pay me in stories.” (+2 Hearthapples, somehow)"];
          P.gold-=52;if(P.inv.hearthapple!=null)P.inv.hearthapple+=3;aff15("Wren Halloway",2);updateHUD();
          return["Nessa wraps the basket like a christening. Wren eats a hearthapple walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter six.” (+3 Hearthapples)"]}},
       {label:"“Race you to the hearths. Loser carries the apples.”",
        effect:function(){aff15("Wren Halloway",2);gainXp(18,P.x,P.y);
          return["She wins. She always wins; the hearths witness it and keep the secret, in seven stages. You carry the apples. The tended shore applauds nobody in particular."]}},
       {label:"Sit on the terrace and watch the light keep a while.",
        effect:function(){aff15("Wren Halloway",1);healPlayer(22);
          return["Orchard rows, kettle smoke, a terrace holding the sky, and home's light on the horizon. Wren leans on your shoulder like a chart weight. “We did alright, captain. Fifteen shores. So are we.”"]}}]}]}},
  {id:"maren_bloomfall",x:134.5,y:40.5,crew:"Maren Quill",needs:"leave5_maren_remainder",
   needsWhere:"Maren on the Remainder wild terrace",
   label:"Shore leave VI: Maren, blossom terrace",
   lines:function(){return[
     {who:"Blossom terrace, Bloomfall",text:"Maren is copying the blossom terraces into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, six chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder, bloom — and a shore in home waters that nobody charted at all, because it was tended. Progress, captain. What does the deep sound like to you, here, in the bloom?",choice:[
       {label:"“Like a question, finally answered back. Six times.”",
        effect:function(){aff15("Maren Quill",2);gainXp(18,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in growing order. That's the whole arrangement, tended.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff15("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds, seven hearths. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff15("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The sun pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_remainder",x:140.5,y:20.5,crew:"Tova Renn",needs:"leave5_tova_errata",
   needsWhere:"Tova on the Errata proof terrace",
   label:"Shore leave VI: Tova, mirror pool",
   lines:function(){return[
     {who:"Mirror pool, Remainder",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a sixth time."},
     {who:"Tova Renn",text:"Warm pool, warm remainder, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter six?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff15("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Mabel says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count tended.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff15("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, the bloom opens, and now the hearth keeps.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm pool.”"]}},
       {label:"Share the pool steam and say nothing at all.",
        effect:function(){aff15("Tova Renn",1);healPlayer(22);
          return["Hedges turn. Kettle sings. Some shore leave is just being warm, together, in the remainder."]}}]}]}},
  {id:"briony_errata",x:123.5,y:17.5,crew:"Ser Briony Hart",needs:"leave5_briony_aurelith",
   needsWhere:"Briony on the Aurelith chime green",
   label:"Shore leave VI: Briony, proof terrace",
   lines:function(){return[
     {who:"Proof terrace, Errata",text:"Briony stands below the ribbons with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter six."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, the bloom opened it, and the hearth kept it warm. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff15("Ser Briony Hart",2);gainXp(18,P.x,P.y);
          return["“The arrangement.” She nods at the ribbons. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended. Kept.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff15("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff15("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The ribbons pretend not to witness it, and fail, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_bloomfall",x:123.5,y:43.5,crew:"Odessa Rusk",needs:"leave5_odessa_remainder",
   needsWhere:"Odessa on the Remainder dock",
   label:"Shore leave VI: Odessa, Bloomfall dock",
   lines:function(){return[
     {who:"Bloomfall dock, the Growing Shore",text:"Odessa Rusk is leaving a chart growing with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, six chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter six: no tolls, no duels, no charting anything that hums — except this shore, which the deep left growing for us, and the one in home waters, which it left tended. Hazel's kitchen is arguing with the goldberry terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Hazel's rules.”",
        effect:function(){aff15("Odessa Rusk",2);healPlayer(24);
          return["Seedfin, goldberry, two crews arguing about whose captain eats first until Hazel settles it with a spoon and leaves the count exactly as written. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Tended.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff15("Odessa Rusk",2);gainXp(18,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Petal taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the dock and watch both ships ride the bloom.",
        effect:function(){aff15("Odessa Rusk",1);healPlayer(20);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the bloom of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_tendermere",x:71.5,y:73.5,crew:"the full crew",needs:"leave5_crew_bloomfall",
   needsWhere:"the full crew on the Bloomfall blossom green",
   label:"Shore leave VI: the full crew, hearth green",
   lines:function(){return[
     {who:"Hearth green, Tendermere",text:"Six mugs from Mabel, steam pools holding the sky, hearthapples on the orchard wall, and the Hearthward Deep quiet below the south stones. The full crew — all six berths — ashore, in the warmth, with home's light on the horizon."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, blooming, and tended. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff15("Wren Halloway",2);aff15("Maren Quill",1);aff15("Tova Renn",1);aff15("Ser Briony Hart",1);aff15("Odessa Rusk",1);gainXp(28,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Kept,” Odessa adds, and raises her mug to the tended shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, fifteen shores' worth of nerve.”",
        effect:function(){aff15("Tova Renn",2);aff15("Ser Briony Hart",1);aff15("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, hearth, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the tended part of the chart.",
        effect:function(){aff15("Maren Quill",2);aff15("Wren Halloway",1);aff15("Odessa Rusk",1);
          return["“To the hearth,” Maren says, solemn as a treaty. “Smaller every voyage — and now it keeps us warm.” The steam pools dip. The gulls applaud. Ember definitely taught them that."]}}]}]}}
];
SHORE_LEAVE6.forEach(function(sl){
  clearPoint15(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined15(sl.crew)){
        showDialogue("Shore leave, chapter six",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter six",[
          "Chapter six asks for chapter five first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave6_"+sl.id)){
        showDialogue("Shore leave, chapter six",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave6_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave6=SHORE_LEAVE6;
function leave6Count(){
  return SHORE_LEAVE6.filter(function(sl){return flag("leave6_"+sl.id)}).length;
}
L.leave6Count=leave6Count;

/* ---------- crew personal quests, fifth chapters ----------
   Each asks for the fourth chapter first, begins where that
   choice landed on Bloomfall, and resolves on Tendermere, the
   fifteenth shore. Stage rides the same q.talk counter: 8 =
   fourth chapter done, 9 = fifth begun, 10 = fifth done.
   Odessa's fifth chapter asks for her Bloomfall shore leave
   and rides its own counter, so her fourth chapter is never
   un-written. */
var PERSONAL5=[
  {id:"wren",crew:"Wren Halloway",title:"Wren's Hearth",gear:"wrenHearth",
   start:{x:127.5,y:41.5,label:"Personal V: Wren, Bloomfall dock"},
   resolve:{x:66.5,y:72.5,label:"Personal V: Wren, Tendermere dock"},
   startLines:function(){return[
     {who:"Bloomfall dock, the Growing Shore",text:"Wren is turning a tended hearth-token over in her hands, the way she once turned a compass, a letter, an address, and a return. The handwriting is hers, tended. The token is warm, on purpose, which is new again."},
     {who:"Wren Halloway",text:"I left the return, captain. Now there's a shore in home waters that exists because the deep left the bloom tended, and Mabel keeps a hearth for sailors coming home. I want to leave a hearth properly — not to him, not from me. For whoever sails next. Will you take me to Tendermere?",choice:[
       {label:"“Tendermere, then. Leave it properly, together.”",
        effect:function(){aff15("Wren Halloway",2);
          return["“Together.” She tucks the token inside her jacket like a held note. “Tendermere dock, captain, by the hearth stones. Ask me there — and mean it.”"]}},
       {label:"“What hearth does a scout leave?”",
        effect:function(){aff15("Wren Halloway",2);
          return["“A warm one, finally.” She grins, wobbly at the edges. “Tendermere, captain. Together. The compass already agrees.”"]}},
       {label:"Sit on the dock and watch the blossom a while first.",
        effect:function(){aff15("Wren Halloway",1);healPlayer(20);
          return["Gulls, gold-green light, a token humming faintly in G. Wren leans on your shoulder like a chart weight. “Tendermere, then. When you're ready. I almost am.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Tendermere dock, the Tended Shore",text:"Hearth terraces, steam pools, and Wren reading a tended hearth-token aloud to the middle sea. The orchard rows answer a fraction late, in G, the way the deep always has — only kinder, up here, with home's light watching."},
     {who:"Wren Halloway",text:"...Huh. Kept, I think. Captain — what does it say, for the record? I wrote it three ways and Mabel refuses to choose for me.",choice:[
       {label:"“The Gullwing, wherever she is standing.”",
        effect:function(){aff15("Wren Halloway",3);P.ownedGear.wrenHearth=true;gainXp(52,P.x,P.y);
          return["She presses the copy into your hand and closes your fingers over it. “Then you carry the hearth, captain. Wren's Hearth — wear it. It points at G, at home, and at me, in that order of reliability.” (Wren's Hearth added to your gear)"]}},
       {label:"“Tendermere, for whoever sails next.”",
        effect:function(){aff15("Wren Halloway",3);P.ownedGear.wrenHearth=true;gainXp(52,P.x,P.y);
          return["She sets it by Mabel's hearth, and keeps the copy for the ship. “For the next captain who sails toward humming things.” (Wren's Hearth added to your gear)"]}},
       {label:"“With you. It was always addressed to you anyway.”",
        effect:function(){aff15("Wren Halloway",3);P.ownedGear.wrenHearth=true;gainXp(52,P.x,P.y);healPlayer(28);
          return["“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the hearth agrees. Especially the hearth.” (Wren's Hearth added to your gear)"]}}]}]}},
  {id:"maren",crew:"Maren Quill",title:"Maren's Tended Atlas",gear:"marenHearthAtlas",
   start:{x:135.5,y:40.5,label:"Personal V: Maren, Bloomfall terrace"},
   resolve:{x:76.5,y:71.5,label:"Personal V: Maren, Tendermere terrace"},
   startLines:function(){return[
     {who:"Blossom terrace, Bloomfall",text:"Maren is copying the finished bloom into a fresh atlas, dawn and dusk and annotation and correction and remainder in a careful hand. After it, one more page — tended in copper ink that is not hers, with a shore in home waters."},
     {who:"Maren Quill",text:"I charted the dark for eleven years, captain, the dawn for one, the margin for one more, the correction for one after that, and the bloom for one after that. Now the deep has left my atlas tended. Tobin Ash keeps the hearthwright's bothy on Tendermere. I want the atlas finished properly — keeper to hearthwright. Will you take me?",choice:[
       {label:"“Tendermere, then. Finish the atlas properly.”",
        effect:function(){aff15("Maren Quill",2);
          return["“Properly.” She rolls the atlas like a treaty. “Hearth terrace, captain. Lantern lit, chart open, warmth coming. That's the whole arrangement.”"]}},
       {label:"“Ready to be left tended by the deep?”",
        effect:function(){aff15("Maren Quill",2);
          return["“The rule was a keeper stays.” She looks at the copper ink, then at you. “Then a captain asked, five times. Tendermere, captain. Let's finish the atlas.”"]}},
       {label:"Leave a coin by the terrace stones together first.",
        effect:function(){aff15("Maren Quill",1);healPlayer(20);
          return["Two coins, side by side, for safe returns. The blossom ripples once, a fraction late. “Keeper's work,” Maren says, content. “Now the hearth, and the last margin.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Hearth terrace, Tendermere",text:"Tobin Ash's orchard-cloth covers the terrace stones, copper ink and white saltglass in a careful hand. Maren opens the atlas to the tended page and waits, pen ready, lantern lit against a warmth that is listening politely."},
     {who:"Maren Quill",text:"Honestly, captain. Eleven years of dark margins come down to one tended line. What do I write under Tendermere?",choice:[
       {label:"“Here be listening — tended, politely.”",
        effect:function(){aff15("Maren Quill",3);P.ownedGear.marenHearthAtlas=true;gainXp(52,P.x,P.y);
          return["She writes it word for word, and under it, smaller: 'charted from inside, with crew, tended.' Tobin pretends not to applaud. “For the atlas,” Maren says, and presses the page on you. (Maren's Tended Atlas added to your gear)"]}},
       {label:"“Here be home, if you sail it right.”",
        effect:function(){aff15("Maren Quill",3);P.ownedGear.marenHearthAtlas=true;gainXp(52,P.x,P.y);healPlayer(28);
          return["“Home.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the hearth from inside it, in sight of the harbor light. Progress, captain.” (Maren's Tended Atlas added to your gear)"]}},
       {label:"Leave the last line blank, together, for whoever sails next.",
        effect:function(){aff15("Maren Quill",3);aff15("Tobin Ash",2);P.ownedGear.marenHearthAtlas=true;gainXp(52,P.x,P.y);
          return["They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some hearths are the next crew's,” Maren says, smiling. (Maren's Tended Atlas added to your gear)"]}}]}]}},
  {id:"tova",crew:"Tova Renn",title:"Tova's Hearth-Spring",gear:"tovaHearthSpring",
   start:{x:140.5,y:44.5,label:"Personal V: Tova, Bloomfall sun pool"},
   resolve:{x:74.5,y:75.5,label:"Personal V: Tova, Tendermere south terrace"},
   startLines:function(){return[
     {who:"Sun pool, Bloomfall",text:"Tova is standing in the shallows with her sleeves rolled, thawing in gold-green light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a hearth."},
     {who:"Tova Renn",text:"Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, my correction at Errata, and my bloom here, captain. Now I want the tended shore: steam pool, orchard rows, no ice anywhere in the story. Tendermere. Will you take me?",choice:[
       {label:"“Tendermere's steam pool. Warmest hearth we know.”",
        effect:function(){aff15("Tova Renn",2);
          return["“Tended shore.” She coils her sleeves down like a decision. “South terrace below the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”"]}},
       {label:"“Staying by choice still suits you.”",
        effect:function(){aff15("Tova Renn",2);
          return["“It does if the hearth does it with me.” She grins into the steam. “Tendermere, captain. Defrosting in home waters this time — with crew.”"]}},
       {label:"Share the pool in silence a while first.",
        effect:function(){aff15("Tova Renn",1);healPlayer(20);
          return["Steam, gold-green light, six notes breathing in. “Tendermere next, captain. The tended pool. I owe the cold a goodbye said in warmth.”"]}}]}]},
   resolveLines:function(){return[
     {who:"South terrace, Tendermere",text:"Steam over bright water beyond, hearthapples on the wall, orchard rows breathing in so slowly you feel it in your ribs. Tova stands on the warm stones with her sleeves rolled, thawing in the warmth, entirely."},
     {who:"Tova Renn",text:"Ask me properly, captain. Warm water, tended shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",choice:[
       {label:"“Warmth. For Frostmere, and for us.”",
        effect:function(){aff15("Tova Renn",3);P.ownedGear.tovaHearthSpring=true;gainXp(52,P.x,P.y);healPlayer(32);
          return["“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, tended shore, full crew. Best trade Frostmere ever made.” (Tova's Hearth-Spring added to your gear)"]}},
       {label:"“Staying. By choice, in the warmth.”",
        effect:function(){aff15("Tova Renn",3);P.ownedGear.tovaHearthSpring=true;gainXp(52,P.x,P.y);
          return["“Staying by choice is different.” She raises a mug Mabel left on the stones. “Mabel says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count tended to seven.” (Tova's Hearth-Spring added to your gear)"]}},
       {label:"Share the pool in silence and let the orchard answer.",
        effect:function(){aff15("Tova Renn",3);P.ownedGear.tovaHearthSpring=true;gainXp(52,P.x,P.y);
          return["Steam, copper light, six notes breathing in. Some answers are just being warm, together, in the hearth. (Tova's Hearth-Spring added to your gear)"]}}]}]}},
  {id:"briony",crew:"Ser Briony Hart",title:"Briony's Hearth Standard",gear:"brionyHearthStandard",
   start:{x:134.5,y:44.5,label:"Personal V: Briony, Bloomfall green"},
   resolve:{x:73.5,y:74.5,label:"Personal V: Briony, Tendermere green"},
   startLines:function(){return[
     {who:"Blossom green, Bloomfall",text:"Briony is reading the blossom terraces the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a copper ribbon is tied where the herald's knot should be."},
     {who:"Ser Briony Hart",text:"I announced us here, captain, to the sixth note itself. Now there is a fifteenth shore keeping the warmth in hearths, in home waters, and a herald should announce her crew there too — properly, within sight of the harbor light. Will you take me?",choice:[
       {label:"“Tendermere's hearth green. Announce us properly.”",
        effect:function(){aff15("Ser Briony Hart",2);
          return["“Properly.” She stands herald-straight and tries not to grin. “Hearth green, captain, below the terrace. Standard furled until the moment. That's the order of things.”"]}},
       {label:"“What will you announce, this time?”",
        effect:function(){aff15("Ser Briony Hart",2);
          return["“Us. All of it, tended.” No deliberation at all. “Six berths, fifteen shores, one chord. Hearth green, captain. Let the warmth hear it.”"]}},
       {label:"Watch the blossom a while first.",
        effect:function(){aff15("Ser Briony Hart",1);healPlayer(20);
          return["Blossom, gold-green light, slow time below. “Three hundred years of weather,” Briony says. “Now Tendermere, and an announcement in home waters.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Hearth green, Tendermere",text:"Hearth terraces, white saltglass, and the orchard rows keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair."},
     {who:"Ser Briony Hart",text:"Last choice is yours, captain, and then I announce it to the warmth itself. Who are we, for the record — tended?",choice:[
       {label:"“The crew of the Gullwing. Together, as always.”",
        effect:function(){aff15("Ser Briony Hart",3);P.ownedGear.brionyHearthStandard=true;gainXp(52,P.x,P.y);
          return["“HEAR YE.” The orchard ripples once, in six notes. “The crew of the Gullwing — six berths, fifteen shores, one chord — together, as always!” She ties the copper ribbon to your satchel. (Briony's Hearth Standard added to your gear)"]}},
       {label:"“Listeners. Above, below, and tended, politely.”",
        effect:function(){aff15("Ser Briony Hart",3);P.ownedGear.brionyHearthStandard=true;gainXp(52,P.x,P.y);
          return["“HEAR YE.” Her voice carries to the dock, and home's light answers. “Listeners, above, below, between, in the margin, in the correction, in the remainder, in the bloom, and in the hearth, who listen back politely!” The orchard glows the color of dawn. (Briony's Hearth Standard added to your gear)"]}},
       {label:"“Yours to announce, herald. Make it yours.”",
        effect:function(){aff15("Ser Briony Hart",3);P.ownedGear.brionyHearthStandard=true;gainXp(52,P.x,P.y);healPlayer(28);
          return["She goes quiet, then stands taller than the orchard. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, tended!” The banners at home will hear about this. So will the hearth. (Briony's Hearth Standard added to your gear)"]}}]}]}},
  {id:"odessa",crew:"Odessa Rusk",title:"Odessa's Hearth Berth",gear:"odessaHearthBerth",
   start:{x:139.5,y:42.5,label:"Personal V: Odessa, Bloomfall dock"},
   resolve:{x:80.5,y:71.5,label:"Personal V: Odessa, Tendermere dock"},
   startLines:function(){return[
     {who:"Bloomfall dock, the Growing Shore",text:"Odessa Rusk is leaving a chart growing with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and tended."},
     {who:"Captain Odessa Rusk",text:"A personal matter, Gullwing, which I do not have, officially, fifth chapter. You brought my nameplate home, argued my berth with me, and watched me claim it. Now there is a tended shore in home waters with a hearthwright's bothy, and Tobin Ash will witness a hearth berth properly. Will you take me to Tendermere and watch me claim it?",choice:[
       {label:"“Tendermere, then. Claim it properly, together.”",
        effect:function(){aff15("Odessa Rusk",2);
          return["“Together.” She folds the berth fair-copy like a treaty. “Tendermere dock, captain, by the hearth stones. Ask me there — and mean it. Manners impeccable, warmth otherwise.”"]}},
       {label:"“What does a captain claim, fifth chapter?”",
        effect:function(){aff15("Odessa Rusk",2);
          return["“Her own hearth, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Tendermere, Gullwing. Together. The Knife already agrees.”"]}},
       {label:"Sit on the dock and watch both ships a while first.",
        effect:function(){aff15("Odessa Rusk",1);healPlayer(20);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the bloom. “Tendermere, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Tendermere dock, the Tended Shore",text:"Hearth terraces, steam pools, and Captain Odessa Rusk claiming her own hearth berth under her own nameplate, witnessed by Tobin Ash, two crews, and every gull in home waters. The orchard answers a fraction late, in G."},
     {who:"Captain Odessa Rusk",text:"...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Tobin refuses to choose for me. Manners impeccable, Gullwing. Choose.",choice:[
       {label:"“Odessa Rusk, captain of the Polite Knife.”",
        effect:function(){aff15("Odessa Rusk",3);P.ownedGear.odessaHearthBerth=true;gainXp(52,P.x,P.y);
          return["She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Hearth Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.” (Odessa's Hearth Berth added to your gear)"]}},
       {label:"“Odessa Rusk, sixth berth of the Gullwing.”",
        effect:function(){aff15("Odessa Rusk",3);P.ownedGear.odessaHearthBerth=true;gainXp(52,P.x,P.y);healPlayer(28);
          return["“Sixth berth, claimed and kept warm.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one hearth. Together, as always — just with more lanterns.” (Odessa's Hearth Berth added to your gear)"]}},
       {label:"“Yours to claim, captain. Make it yours.”",
        effect:function(){aff15("Odessa Rusk",3);P.ownedGear.odessaHearthBerth=true;gainXp(52,P.x,P.y);
          return["She goes quiet, then claims taller than the orchard. “Odessa Rusk,” she announces, to the warmth itself. “Captain, crew, rival, ally — tended, and mine.” The gulls applaud. Ember definitely taught them that. (Odessa's Hearth Berth added to your gear)"]}}]}]}}
];
function personal5Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal5SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal5Need(q){return q.id==="odessa"?2:8}
function personal5Begun(q){return q.id==="odessa"?3:9}
function personal5DoneStage(q){return q.id==="odessa"?4:10}
PERSONAL5.forEach(function(q){
  clearPoint15(q.start.x,q.start.y);
  clearPoint15(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal5Stage(q);
      if(!crewJoined15(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a fifth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a fifth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave6_odessa_bloomfall")){
        showDialogue(q.title,["A fifth chapter waits here, captain — but Odessa's Bloomfall shore leave comes first. Take the afternoon with her on this dock, chapter six of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal5Need(q)){
        showDialogue(q.title,["A fifth chapter waits here, captain — but the fourth comes first. See "+q.crew.split(" ")[0]+"'s fourth personal matter through on Bloomfall, then come back. Together, as always."]);
        return;
      }
      if(st>=personal5DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the warmth. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal5Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Tendermere — "+q.resolve.label.replace("Personal V: ","")+". The memory builds, like a chart, tended."]);
        return;
      }
      personal5SetStage(q,personal5Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal5Stage(q);
      if(!crewJoined15(q.crew)||st<personal5Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the fifth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal V: ","")+"."]);
        return;
      }
      if(st>=personal5DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the warmth. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal5SetStage(q,personal5DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests5=PERSONAL5;
L.personal5Stage=function(id){
  var q=PERSONAL5.filter(function(x){return x.id===id})[0];
  return q?personal5Stage(q):0;
};
function personal5Count(){
  return PERSONAL5.filter(function(q){
    return personal5Stage(q)>=personal5DoneStage(q)}).length;
}
L.personal5Count=personal5Count;

/* ---------- two new routes on the tended run ---------- */
if(L.races){
  if(!L.races.some(function(r){return r.id==="tendermere"}))
    L.races.push({id:"tendermere",name:"Bloomfall → Tendermere",from:"bloomfall",to:"tendermere",
      buoys:[[108,54],[88,60]],rival:"Captain Odessa Rusk",speed:8.6,par:44,prize:1850,
      known:function(){return flag("tendermereVisited")},
      gate:"Sixth-verse water — stand on Tendermere first, in the middle sea."});
  if(!L.races.some(function(r){return r.id==="longtendermere"}))
    L.races.push({id:"longtendermere",name:"Tendermere → Gulvane (the Short Hearth Run)",from:"tendermere",to:"harbor",
      buoys:[[58,66],[63,63]],rival:"Bex, first mate of the Knife",speed:8.7,par:20,prize:1900,
      known:function(){return flag("tendermereVisited")},
      gate:"Sixth-verse water — stand on Tendermere first, in the middle sea."});
}

/* ---------- the fourth rematch season ----------
   The whole roster is beaten three times; now every rival on
   the board wants a fourth season, on the newest water, faster
   still. Seven rungs, in order. Wins ride in q.scenes, the
   active rung in q.talk, so the season survives save codes and
   a mid-race load simply chalks the rung down as weather. */
var REMATCH4_LADDER=[
  {id:"pell",name:"Old Pell",route:"bloomfall",boost:.5,prize:550,
   line:"Fourth season, allegedly retired. Remainder to Bloomfall, captain, and Sister Lowtide is watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"longbloomfall",boost:.45,prize:700,
   line:"The long growing run, Gullwing, the way the seasons taught us. Buoys in order. No cutting the pale water."},
  {id:"odo",name:"Captain Odo Marr",route:"remainder",boost:.4,prize:850,
   line:"Correction to remainder, captain, and a coin left for safe returns. Buoys in order. The hedges are watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"longremainder",boost:.35,prize:1000,
   line:"The long wild run, Gullwing. Buoys in order. Mind the wild margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"longerrata",boost:.3,prize:1200,
   line:"The long correction run, captain, charter water. Buoys in order. The court will hear about this either way."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longtendermere",boost:.25,prize:1450,
   line:"Captain's orders, Gullwing: fourth season, race you proper, no quarter, supper after. The short hearth run. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"tendermere",boost:.2,prize:1850,
   line:"The fourth season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Bloomfall to Tendermere, on tended water. Manners impeccable — canvas otherwise."}];
function rematch4Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch4Won(id){return flag("rematch4Win_"+id)}
function rematch4Count(){
  return REMATCH4_LADDER.filter(function(r){return rematch4Won(r.id)}).length;
}
function rematch4Unlocked(i){
  return flag("rematch3LadderDone")&&(i===0||rematch4Won(REMATCH4_LADDER[i-1].id));
}
function restoreRematch4Speed(){
  REMATCH4_LADDER.forEach(function(rung){
    var r=rematch4Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch4(i){
  var rung=REMATCH4_LADDER[i],route=rematch4Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Fourth Rematch Season",text:"A race is already on the water, captain. The season keeps — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch4Unlocked(i)){
    scene([{who:"The Fourth Rematch Season",text:flag("rematch3LadderDone")?
      "That rung is covered, captain: beat "+REMATCH4_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The fourth-season board is chalked but covered, captain: beat the whole rival roster in the third rematch season first — Pell to Odessa herself — and every rival on the board will want a fourth season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Fourth Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch4RaceActive",i+1);
  setNum("#rematch4RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch4RaceActive",0);
    restoreRematch4Speed();
    return false;
  }
  setTimeout(function(){
    toast("FOURTH SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH4_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch4Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Fourth Rematch Season",text:"A race is already on the water, captain. The season keeps — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch3LadderDone")){
    scene([
      {who:"The Fourth Rematch Season",text:"The fourth-season board is chalked but covered, captain: beat the whole rival roster in the third rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a fourth season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all three times first, Gullwing. Then we queue up to lose to you properly a fourth time, one rung at a time, and I insist on going last, on tended water. Manners.”"}]);
    return;
  }
  var lines=["The fourth rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a fourth time, pays the Fourth Season Pennant. Odessa's final waits on Tendermere — sixth-verse water.",
    "Rungs beaten: "+rematch4Count()+" / "+REMATCH4_LADDER.length];
  REMATCH4_LADDER.forEach(function(rung,i){
    var route=rematch4Route(rung);
    lines.push((rematch4Won(rung.id)?"⚓ ":rematch4Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch4Won(rung.id)?" · beaten":
      rematch4Unlocked(i)?" · uncovered":" · beat "+REMATCH4_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH4_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch4Won(rung.id)?" · beaten again for pride":"")+
        (rematch4Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch4Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH4_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch4(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps.”"]}});
  scene([{who:"The Fourth Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:61.5,y:59.5,r:2.6,label:"The Fourth Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch4Ladder()}},
  {map:"world",x:135.5,y:44.5,r:2.6,label:"The Fourth Rematch Season board — Bloomfall",verb:"READ",
   fn:function(){openRematch4Ladder()}},
  {map:"world",x:66.5,y:75.5,r:2.6,label:"The Fourth Rematch Season board — Tendermere",verb:"READ",
   fn:function(){openRematch4Ladder()}},
  {map:"world",x:65.5,y:70.5,r:2.3,label:"The Shore-to-Shore Regatta board — Tendermere",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:64.5,y:74.5,r:2.3,label:"The Regatta Season ladder — Tendermere",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint15(61.5,59.5);clearPoint15(135.5,44.5);clearPoint15(66.5,75.5);
clearPoint15(65.5,70.5);clearPoint15(64.5,74.5);
L.rematch4Ladder=REMATCH4_LADDER;
L.openRematch4Ladder=openRematch4Ladder;
L.startRematch4=startRematch4;
L.rematch4Count=rematch4Count;
L.rematch4Unlocked=rematch4Unlocked;

/* tended charts ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO15=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall","cargoTendermere"];
var _buyEntry15=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO15.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO15.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry15(e);
};
/* hearthfin run copper-red off the Tendermere dock */
var _onCatch15=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="tendermere"&&caught!=="hearthfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.hearthfin=(P.inv.hearthfin||0)+1;
    caught="hearthfin";
    setTimeout(function(){
      toast("Caught: Hearthfin!","Warm to the touch, copper-red as hearths. Nessa pays ◆98 — or bake it with hearthapple.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch15)_onCatch15(caught,zone);
};

/* ---------- the Still Water: the seventh verse ----------
   On the seventh listening, with the whole chord heard again,
   the sixth verse answered again, and the Hearthkeeper
   silenced, the stillness asks for the answer in tended order
   — above, prism, gale, tide, and the rest left tended, on
   purpose. Listening, not killing; the mystery deepens and
   holds. */
var stillVerse7=null,stillVerse7Cooldown=0;
function stillVerse7Done(){return num("#stillVerse7Cycle")===ngCycle15()+1}
function stillVerse7Ready(){
  return ngCycle15()>=6&&L.chordWhole&&L.chordWhole()&&flag("stillVerse6Met")&&
    num("#stillVerse6Cycle")===ngCycle15()+1&&flag("tendermereBoss")&&!stillVerse7Done();
}
var NOTE_ANSWER7=[
  {id:"above",label:"Answer with the above note first — first light, announced properly.",color:"#ffd98a",freq:1046},
  {id:"prism",label:"Answer with the prism note — light, folded true.",color:"#b8e8e2",freq:784},
  {id:"gale",label:"Answer with the bell note — the gale, rung under water.",color:"#7ad8a8",freq:587},
  {id:"tide",label:"Answer with the tide note — G, warm as a held hand.",color:"#3aa8d8",freq:392}];
function stillVerse7Step(step){
  var want=NOTE_ANSWER7[step];
  var options=NOTE_ANSWER7.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+19))%7)-((b.freq*(step+19))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in tended order — and the rest it is not asking for. Answer the four the way the tended shore answers a chart: above first, captain, and leave the rest tended. The crew holds its breath in harmony, kept.":
    "Note "+(step+1)+" of four, in tended order. The stillness leans closer, the way a harbor leans toward a bell it has heard six times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse7Finale()},60);return null}
          setTimeout(function(){scene([stillVerse7Step(step+1)])},60);
          return["True, in tended order. The ring under the Gullwing brightens at the edges, like a chart learning what it left tended."];
        }
        setTimeout(function(){scene([stillVerse7Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a bell rung in the sixth listening's order. Maren, quietly: “Above, prism, gale, tide, captain. Tended order — and the rest left tended. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse7(){
  if(stillVerse7||!stillVerse7Ready())return false;
  stillVerse7={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the seventh verse is this listening's answer; the earlier
     verses will keep for another listening */
  setNum("#leviathanCycle",ngCycle15()+1);
  setNum("#stillVerse7Visits",num("#stillVerse7Visits")+1);
  [1046,784,587].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a seventh time — not calm, still, the way a room goes still when someone in it starts listening for the seventh time. The Gullwing's wake stops braiding, tended. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left tended around them."},
    {who:"Maren Quill",text:"Captain. I charted this water six times and called the chart finished six times. The seventh listening disagrees, in copper ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will keep."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in tended order. Whatever it is, it listened to the whole chord six times and would like to hear it the way the tended shore hears a chart. On purpose. From us."}];
  if(flag("tendermereBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in tended order. Some audiences are not announced to. Some audiences are answered — seven times, and left the keeping of their own."});
  lines.push(stillVerse7Step(0));
  scene(lines);
  return true;
}
function stillVerse7Finale(){
  scene([
    {who:"The Still Water",text:"Above. Prism. Gale. Tide. The four rings under the Gullwing close into one, tended, and the rest stay open, kept, the way a hearth stays open to weather. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard seven times."},
    {who:"The Listener",text:"...You hear it too, then. Seven times. Not waking. Not sleeping. Listening back — and now, keeping. Little sword-bearer. Little crew. When the chart runs out a seventh time, what will you keep? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the seventh time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse7Withdraw()},50);return null}},
      {label:"Leave the rest tended, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse7Complete("tended")},50);return null}},
      {label:"“Our names, captain and crew, kept.”",
       effect:function(){setTimeout(function(){stillVerse7Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse7Complete("silence")},50);return null}}]}]);
}
function stillVerse7Withdraw(){
  stillVerse7=null;stillVerse7Cooldown=45;
  gainXp(44,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, tended. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the seventh time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the warmth and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In tended order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse7Complete(how){
  var first=!flag("stillVerse7Met");
  setFlag("stillVerse7Met");
  setNum("#stillVerse7Cycle",ngCycle15()+1);
  setNum("#stillVerse7Answer",how==="tended"?1:how==="names"?2:3);
  stillVerse7={t:0,phase:"afterglow"};
  var gold=first?1950:975;
  gainGold(gold,ship.x,ship.y);gainXp(first?360:180,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff15(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff15("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.seventhVerse=true;
    rewardLine=" The Seventh Verse is yours — MENU → GEAR.";
  }
  if(how==="tended")gainXp(90,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [1046,784,587,392].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#e87a3a",90,4.2,1.4,.12,-1.6);
  var howLines={
    tended:[{who:"The Still Water",text:"Four notes go into the warmth in Maren's careful hand, and the rest stays tended, together, kept — and under the hull, vast and unhurried, something harmonizes around the gap, the way a hearth harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, fifteen shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the warmth in Maren's careful hand — captain and crew, berth by berth, kept — and under the hull, vast and unhurried, something harmonizes, tended, the way a seventh hearth harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, fifteen shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, tended, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, fifteen shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — seven times. When you begin again — and you will — I will be listening for the next verse, in whatever order the hearth keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in tended order, and it asked us a question back, and nobody can prove a word of it. Mabel's kettle. Hazel's kettle. Briar's kettle. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Seven times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE SEVENTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse7Ready=stillVerse7Ready;
L.startStillVerse7=startStillVerse7;
L.stillVerse7State=function(){return stillVerse7};

/* ---------- the tick: cycle resets, seasons, verse, news ----- */
var tickAcc15=0;
var _updatePlayer15=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the fifteenth shore's road, like
     every other shore's: hearths sleep again, the Hearthkeeper
     sleeps again. The warmth itself — stillVerse6Met — is never
     un-written, and shore leave, personal chapters and
     rematch-season wins are kept. */
  if(num("#tendermereCycleSeen")!==ngCycle15()){
    setNum("#tendermereCycleSeen",ngCycle15());
    ["tendermereVisited","enteredHearthward","hearthsDone","tendermereBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    /* ember, blazing, ember, cold / blazing, ember, cold, base-3 */
    setNum("#hearthsA",1+2*3+1*9+0*27);
    setNum("#hearthsB",2+1*3+0*9);
  }
  if(stillVerse7Cooldown>0)stillVerse7Cooldown-=dt;
  if(stillVerse7&&stillVerse7.phase==="afterglow"){
    stillVerse7.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#e87a3a",3,1.2,1.1,.1,-.6);
    if(stillVerse7.t>26)stillVerse7=null;
  }
  /* the seventh verse takes this listening's Still Water once
     the sixth verse has been answered again */
  if(stillVerse7Ready()&&stillVerse7Cooldown<=0&&!stillVerse7&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse7();
  }
  _updatePlayer15(dt);
  if(!P.started)return;
  tickAcc15+=dt;
  if(tickAcc15>=.5){
    tickAcc15=0;
    /* a fourth-season rung pays its due once the finish scene
       clears; a loss or a struck race chalks down as weather */
    var activeRematch4=Math.round(num("#rematch4RaceActive"));
    if(activeRematch4>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH4_LADDER[activeRematch4-1];
      setNum("#rematch4RaceActive",0);
      restoreRematch4Speed();
      if(rung&&num("#raceWins")>num("#rematch4RaceWins0")){
        var firstWin=!rematch4Won(rung.id);
        if(firstWin){
          setFlag("rematch4Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(52,P.x,P.y);
          aff15("Wren Halloway",1);
          if(rung.id==="odessa")aff15("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Fourth Rematch Season",text:"Rung "+activeRematch4+" of "+REMATCH4_LADDER.length+" chalks itself in copper and gold: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch4Count()+" / "+REMATCH4_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("FOURTH SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch4+" / "+REMATCH4_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("FOURTH SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps your best.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("FOURTH SEASON CHALKED AS WEATHER",
          rung.name+" keeps the rung for now. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a fourth time in order */
    if(rematch4Count()>=REMATCH4_LADDER.length&&!flag("rematch4LadderDone")&&!uiOpen){
      setFlag("rematch4LadderDone");
      P.ownedGear.fourthSeasonPennant=true;
      aff15("Odessa Rusk",3);aff15("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Fourth Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a fourth time in order on newer water. The Fourth Season Pennant flies, copper and gold, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the fourth season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, tended.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE FOURTH SEASON","The Fourth Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter six, complete: six afternoons */
    if(leave6Count()>=6&&!flag("leave6Done")&&!uiOpen){
      setFlag("leave6Done");
      P.ownedGear.sixthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter six",text:"An orchard terrace, a blossom terrace, a mirror pool, a proof terrace, a growing dock, and a hearth green — six afternoons, six chapters each, every choice landed kindly on the tended shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Sixth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, tended."}],
        function(){updateObjective();
          toast("THE SIXTH AFTERNOON","All six chapter-six shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal fifth chapters, complete: five matters, witnessed */
    if(personal5Count()>=5&&!flag("personal5Done")&&!uiOpen){
      setFlag("personal5Done");
      P.ownedGear.fifthChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, fifth chapters",text:"A hearth, an atlas, a spring, a standard, and a berth — five personal matters, five chapters each, every choice landed kindly on the tended shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Fifth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, tended."}],
        function(){updateObjective();
          toast("THE FIFTH CHAPTER","All five fifth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse6Met")&&!flag("tendermereVisited")&&
         !flag("tendermereAnnounced")&&P.mode==="sail"){
        setFlag("tendermereAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. In the middle sea south of Gulvane, between home and the east light, the tended current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Tendermere, the Tended Shore. Fifteenth shore. Hearth terraces, orchard rows, and a deep of seven hearths."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would tend, and waited for the answer to become a place — in home waters. Together, as always — eat before the dungeon. This one's rule travels tended. And captain: chapter six of shore leave and our fifth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse7Ready()&&num("#stillVerse7AnnouncedCycle")!==ngCycle15()+1&&
               P.mode==="sail"){
        setNum("#stillVerse7AnnouncedCycle",ngCycle15()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a seventh time — tended, if a stillness can be tended. The whole chord is whole a seventh time, the sixth verse answered again, and something under that stillness is listening for the seventh verse, in tended order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer tended. Together, as always. Quietly. In tended order."}],
          function(){updateObjective()});
      }else if(flag("rematch3LadderDone")&&!flag("rematch4Announced")&&
               P.mode==="sail"){
        setFlag("rematch4Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten three times, and every rival on the board wants a fourth season! The fourth rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Bloomfall dock, and Tendermere, Gullwing. I go last, obviously, on tended water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
