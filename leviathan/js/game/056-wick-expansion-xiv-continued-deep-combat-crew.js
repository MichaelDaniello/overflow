/* Leviathan game script 056 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XIV, continued — Deep combat, crew shore leave
   chapter five, crew personal quests fourth chapters, the third
   rematch season against the whole rival roster, and the sixth
   verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff14(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed14(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle14(){return L.ngCycle?L.ngCycle():0}
function odessaSettled14(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint14(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}
function crewJoined14(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled14();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled14();
}

/* ---------- combat: kinds, the Tender, First Bloom ----------- */
var KIND14=L.kind14;
function addKind14(kind,map,x,y,scale){
  var base=(kind==="bloomwraith"||kind==="tender")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="bloomwraith"?200:210)*(scale||1));
  return e;
}
var bossWarnAt14=0;
var _damageEnemy14=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="tender"&&!flag("seedbedsDone")){
    if(performance.now()-bossWarnAt14>4000){
      bossWarnAt14=performance.now();
      toast("It does not stir",
        "The Tender sleeps until the six seedbeds bloom — touching one grows its neighbors too.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy14(e,dmg,kx,ky,knock,crit);
  if(e.kind==="tender"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE TENDER GROWS BACK":"THE TENDER CRACKS LIKE SEED GLASS",
          frac>0.5?"Bloom wraiths answer the first bloom!":"One more breath, captain — finish the first bloom!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#86c232",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind14("bloomwraith","rootward",14,10,1.3);
          addKind14("bloomwraith","rootward",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy14=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND14[e.kind]){
    var k=KIND14[e.kind];
    e.dead=e.kind==="tender"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#86c232":"#d8f2a8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"goldberry":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="tender"&&!flag("bloomfallBoss")){
      setFlag("bloomfallBoss");
      aff14("Wren Halloway",3);aff14("Maren Quill",3);aff14("Tova Renn",2);aff14("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff14("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Tender",text:"...THE CREW... IS... TENDED... IN THE GROWING SHORE... THE FIRST BLOOM... IS... WHOLE..."},
        {who:"The Rootward Deep",text:"The great green of its body cracks along a seam of gold, and the inside of the bloom lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, remainders, and one new shore growing in gold-green ink."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction, in the remainder — and in what was left growing. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Fourteen shores, six berths, one chord, heard five times. There is one verse left, little sword-bearer: the Still Water is listening for it, in growing order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Bloom Orb, captain, and the First Bloom Blade — then Hazel's kettle, Briar's kettle, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the fourteenth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, TENDED","Tide, gale, below G, prism, above, dusk, margin, correction, remainder — and the bloom growing around them, announced in gold-green ink.",7600)})},600);
    }
    return;
  }
  _killEnemy14(e);
};
var _castSpell14=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="bloom"){_castSpell14();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS[spell];
  if(P.mp<o.mp){toast("Not enough MP for "+o.spell,"Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=1;P.castAnimT=.5;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,64,3.8,1.1,.11,-1.8);
  [392,494,587,784,1046,98].forEach(function(f,i){tone(f,.9,"sine",.1,null,i*.09)});
  var hit=false;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<7.5){
      damageEnemy(e,Math.round(rand(46,60))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#86c232",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(22);restoreMp(9);
  if(L.addCharge)L.addCharge(12);
  toast("FIRST BLOOM","Everything left growing blooms at once — every foe close by is overgrown, and the crew mends in the green.",4600);
  if(hit)SFX.hit();
};
/* the Tender sleeps through its puzzle; below two-thirds health
   it grows a ring where the captain stands — fair */
var nova14={phase:"idle",t:3,x:0,y:0};
var _updateEnemies14=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="tender"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("seedbedsDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="tender"&&e.hp>0&&!flag("seedbedsDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies14(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova14.phase="idle";nova14.t=3;return}
  nova14.t-=dt;
  if(nova14.phase==="idle"&&nova14.t<=0){
    nova14.phase="warn";nova14.t=1.15;
    nova14.x=P.x;nova14.y=P.y;
    dmgNumber(nova14.x,nova14.y-2,"!","hurt");
    tone(1760,.3,"sine",.06,1318);
  }else if(nova14.phase==="warn"&&nova14.t<=0){
    nova14.phase="idle";nova14.t=rand(3.4,4.8);
    spawnBurst(nova14.x,nova14.y-.4,"#86c232",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova14.x,nova14.y)<1.9){
      hurtPlayer(rand(29,38),nova14.x,nova14.y);
      toast("The first bloom lands!","It has your address, captain — growing. Keep moving.");
    }else dmgNumber(nova14.x,nova14.y-1.8,"missed","xp");
  }
};
L.nova14State=function(){return nova14};
var _openChest14=openChest;
openChest=function(c){
  if((c.loot.orb==="bloom"||c.loot.gear==="firstBloomBlade")&&!flag("seedbedsDone")){
    SFX.deny();
    showDialogue("The seed reliquary",["No lock, no keyhole — six seedbed-shaped hollows in the lid, gold-green and gold. The seedbeds are waiting, and touching one grows its neighbors."]);
    return;
  }
  _openChest14(c);
};

/* Odessa answers the Tender too */
var ally14=null,ally14CooldownUntil=0,ally14Summoned=false;
function bossNear14(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="tender"||e.map!==P.map||e.hp<=0||!flag("seedbedsDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa14=L.summonOdessa;
function summonOdessa14(){
  var boss=bossNear14();
  if(!boss||!flag("rivalAlly"))return _summonOdessa14();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally14){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally14Summoned||performance.now()<ally14CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally14Summoned=true;
  ally14CooldownUntil=performance.now()+90000;
  var odessa=npcNamed14("Odessa Rusk");
  ally14={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally14.x,ally14.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,66+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Tender. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa14;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear14()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa14();
  }
},true);
var _ensureHUD14=ensureHUD;
ensureHUD=function(){
  _ensureHUD14();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden14Hook){
    b.dataset.warden14Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear14()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa14();
      }
    },true);
  }
};
L.ally14State=function(){return ally14};
L.bossNear14=bossNear14;

/* the full crew, tended: the First Bloom volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="firstbloom"}))
  L.combos.push({id:"firstbloom",name:"The First Bloom",crew:"the full crew",cost:85,color:"#86c232",
    desc:"Six berths, one bloom opening at once: every foe close by is overgrown firmly, and the crew is mended in the green.",
    unlocked:function(){return flag("bloomfallBoss")&&odessaSettled14()},
    hint:"Silence the Tender below Bloomfall, with Odessa settled one way or the other."});
function firstBloomSelected14(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="firstbloom"&&sel.unlocked());
}
function triggerFirstBloom14(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="firstbloom"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the first bloom for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,494,587,784,1046,98,1568].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(50,62))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(20);
  toast("THE FIRST BLOOM","Six berths, one bloom: “Tended — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo14=L.triggerCombo;
L.triggerCombo=function(){
  if(firstBloomSelected14())return triggerFirstBloom14();
  return _triggerCombo14();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&firstBloomSelected14()){
    e.preventDefault();e.stopPropagation();audio();triggerFirstBloom14();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&firstBloomSelected14()){
    e.preventDefault();e.stopPropagation();audio();triggerFirstBloom14();
  }
},true);

/* ---------- crew shore leave, chapter five ----------
   The crew, ashore a fifth time, further along still: each scene
   asks for chapter four first, and pays regard for having come
   back four times. */
var SHORE_LEAVE5=[
  {id:"wren_bloomfall",x:130.5,y:40.5,crew:"Wren Halloway",needs:"leave4_wren_remainder",
   needsWhere:"Wren on the Remainder wild terrace",
   label:"Shore leave V: Wren, blossom terrace",
   lines:function(){return[
     {who:"Blossom terrace, Bloomfall",text:"Wren is haggling with Fennel over goldberries with the seriousness of a treaty negotiation. Fennel is losing on purpose. Some things travel every shore, and chapter five is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter five rules: charts allowed, humming allowed, dawns and dusks and margins and corrections and remainders all allowed. We used to race to a fountain. Look at us now — fourteen shores, and this one grew. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆48)",
        effect:function(){
          if(P.gold<48)return["Your purse disagrees. Fennel presses two goldberries on you anyway. “For the crew,” he says. “Pay me in stories.” (+2 Goldberries, somehow)"];
          P.gold-=48;if(P.inv.goldberry!=null)P.inv.goldberry+=3;aff14("Wren Halloway",2);updateHUD();
          return["Fennel wraps the basket like a christening. Wren eats a goldberry walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter five.” (+3 Goldberries)"]}},
       {label:"“Race you to the seedbeds. Loser carries the berries.”",
        effect:function(){aff14("Wren Halloway",2);gainXp(16,P.x,P.y);
          return["She wins. She always wins; the seedbeds witness it and keep the secret, in six stages. You carry the berries. The growing shore applauds nobody in particular."]}},
       {label:"Sit on the terrace and watch the light grow a while.",
        effect:function(){aff14("Wren Halloway",1);healPlayer(20);
          return["Blossom, kettle smoke, a terrace holding the sky. Wren leans on your shoulder like a chart weight. “We did alright, captain. Fourteen shores. So are we.”"]}}]}]}},
  {id:"maren_remainder",x:137.5,y:13.5,crew:"Maren Quill",needs:"leave4_maren_errata",
   needsWhere:"Maren on the Errata proof terrace",
   label:"Shore leave V: Maren, wild terrace",
   lines:function(){return[
     {who:"Wild terrace, Remainder",text:"Maren is copying the wild hedges into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, five chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction, remainder — and a shore south of here that nobody charted at all, because it grew. Progress, captain. What does the deep sound like to you, here, in the remainder?",choice:[
       {label:"“Like a question, finally answered back. Five times.”",
        effect:function(){aff14("Maren Quill",2);gainXp(16,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in remainder order. That's the whole arrangement, growing.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff14("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges, six seedbeds. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff14("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The mirror pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_errata",x:120.5,y:14.5,crew:"Tova Renn",needs:"leave4_tova_aurelith",
   needsWhere:"Tova at the Aurelith warm pool",
   label:"Shore leave V: Tova, proof terrace",
   lines:function(){return[
     {who:"Proof terrace, Errata",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a fifth time."},
     {who:"Tova Renn",text:"Warm terrace, warm correction, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter five?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff14("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Hazel says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count growing.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff14("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, the remainder grows, and now the bloom opens.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm terrace.”"]}},
       {label:"Share the terrace steam and say nothing at all.",
        effect:function(){aff14("Tova Renn",1);healPlayer(20);
          return["Ribbons turn. Kettle sings. Some shore leave is just being warm, together, in the correction."]}}]}]}},
  {id:"briony_aurelith",x:92.5,y:111.5,crew:"Ser Briony Hart",needs:"leave4_briony_marginalia",
   needsWhere:"Briony on the Marginalia annotation green",
   label:"Shore leave V: Briony, chime green",
   lines:function(){return[
     {who:"Chime green, Aurelith",text:"Briony stands below the chimes with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter five."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, the remainder grew over it, and the bloom opened it. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff14("Ser Briony Hart",2);gainXp(16,P.x,P.y);
          return["“The arrangement.” She nods at the chimes. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing. Tended.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff14("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, and home — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff14("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The chimes pretend not to witness it, and fail, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_remainder",x:143.5,y:20.5,crew:"Odessa Rusk",needs:"leave4_odessa_errata",
   needsWhere:"Odessa on the Errata dock",
   label:"Shore leave V: Odessa, Remainder dock",
   lines:function(){return[
     {who:"Remainder dock, the Uncorrected Shore",text:"Odessa Rusk is leaving a chart uncorrected with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, five chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter five: no tolls, no duels, no charting anything that hums — except this shore, which the deep left uncorrected for us, and the one south of here, which it left growing. Briar's kitchen is arguing with the wildberry terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Briar's rules.”",
        effect:function(){aff14("Odessa Rusk",2);healPlayer(22);
          return["Wildfin, wildberry, two crews arguing about whose captain eats first until Briar settles it with a spoon and leaves the count exactly as written. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Growing.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff14("Odessa Rusk",2);gainXp(16,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Bramble taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the dock and watch both ships ride the remainder.",
        effect:function(){aff14("Odessa Rusk",1);healPlayer(18);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the remainder of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_bloomfall",x:132.5,y:41.5,crew:"the full crew",needs:"leave4_crew_remainder",
   needsWhere:"the full crew on the Remainder wild green",
   label:"Shore leave V: the full crew, blossom green",
   lines:function(){return[
     {who:"Blossom green, Bloomfall",text:"Six mugs from Hazel, sun pools holding the sky, goldberries on the terrace wall, and the Rootward Deep quiet below the south stones. The full crew — all six berths — ashore, in the bloom."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, growing at the edges, and blooming. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff14("Wren Halloway",2);aff14("Maren Quill",1);aff14("Tova Renn",1);aff14("Ser Briony Hart",1);aff14("Odessa Rusk",1);gainXp(26,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Tended,” Odessa adds, and raises her mug to the growing shore itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, fourteen shores' worth of nerve.”",
        effect:function(){aff14("Tova Renn",2);aff14("Ser Briony Hart",1);aff14("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, bloom, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the growing part of the chart.",
        effect:function(){aff14("Maren Quill",2);aff14("Wren Halloway",1);aff14("Odessa Rusk",1);
          return["“To the bloom,” Maren says, solemn as a treaty. “Smaller every voyage — and now it grows back.” The sun pools dip. The gulls applaud. Petal definitely taught them that."]}}]}]}}
];
SHORE_LEAVE5.forEach(function(sl){
  clearPoint14(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined14(sl.crew)){
        showDialogue("Shore leave, chapter five",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter five",[
          "Chapter five asks for chapter four first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave5_"+sl.id)){
        showDialogue("Shore leave, chapter five",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave5_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave5=SHORE_LEAVE5;
function leave5Count(){
  return SHORE_LEAVE5.filter(function(sl){return flag("leave5_"+sl.id)}).length;
}
L.leave5Count=leave5Count;

/* ---------- crew personal quests, fourth chapters ----------
   Each asks for the third chapter first, begins where that choice
   landed on Remainder, and resolves on Bloomfall, the fourteenth
   shore. Stage rides the same q.talk counter: 6 = third chapter
   done, 7 = fourth begun, 8 = fourth done. Odessa's fourth
   chapter asks for her Remainder shore leave and rides its own
   counter, so her third chapter is never un-written. */
var PERSONAL4=[
  {id:"wren",crew:"Wren Halloway",title:"Wren's Return",gear:"wrenReturn",
   start:{x:133.5,y:18.5,label:"Personal IV: Wren, Remainder terrace"},
   resolve:{x:128.5,y:41.5,label:"Personal IV: Wren, Bloomfall dock"},
   startLines:function(){return[
     {who:"Wild terrace, Remainder",text:"Wren is turning a growing return over in her hands, the way she once turned a compass, a letter, and an address. The handwriting is hers, grown. The return is blank, on purpose, which is new again."},
     {who:"Wren Halloway",text:"I left the address, captain. Now there's a shore that exists because the deep left the remainder growing, and Hazel keeps a post box for sailors coming home. I want to leave a return properly — not to him, not from me. For whoever sails next. Will you take me to Bloomfall?",choice:[
       {label:"“Bloomfall, then. Leave it properly, together.”",
        effect:function(){aff14("Wren Halloway",2);
          return["“Together.” She tucks the return inside her jacket like a held note. “Bloomfall dock, captain, by the seed stones. Ask me there — and mean it.”"]}},
       {label:"“What return does a scout leave?”",
        effect:function(){aff14("Wren Halloway",2);
          return["“A true one, finally.” She grins, wobbly at the edges. “Bloomfall, captain. Together. The compass already agrees.”"]}},
       {label:"Sit on the terrace and watch the hedges a while first.",
        effect:function(){aff14("Wren Halloway",1);healPlayer(18);
          return["Gulls, wild light, a return humming faintly in G. Wren leans on your shoulder like a chart weight. “Bloomfall, then. When you're ready. I almost am.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Bloomfall dock, the Growing Shore",text:"Blossom terraces, sun pools, and Wren reading a growing return aloud to the upper margin. The blossom pines answer a fraction late, in G, the way the deep always has — only kinder, up here."},
     {who:"Wren Halloway",text:"...Huh. Returned, I think. Captain — what does it say, for the record? I wrote it three ways and Hazel refuses to choose for me.",choice:[
       {label:"“The Gullwing, wherever she is standing.”",
        effect:function(){aff14("Wren Halloway",3);P.ownedGear.wrenReturn=true;gainXp(48,P.x,P.y);
          return["She presses the copy into your hand and closes your fingers over it. “Then you carry the return, captain. Wren's Return — wear it. It points at G, at home, and at me, in that order of reliability.” (Wren's Return added to your gear)"]}},
       {label:"“Bloomfall, for whoever sails next.”",
        effect:function(){aff14("Wren Halloway",3);P.ownedGear.wrenReturn=true;gainXp(48,P.x,P.y);
          return["She sets it in Hazel's post box, and keeps the copy for the ship. “For the next captain who sails toward humming things.” (Wren's Return added to your gear)"]}},
       {label:"“With you. It was always addressed to you anyway.”",
        effect:function(){aff14("Wren Halloway",3);P.ownedGear.wrenReturn=true;gainXp(48,P.x,P.y);healPlayer(26);
          return["“...Captain.” She pockets it, blinking hard, and bumps your shoulder. “Together, as always. Even the return agrees. Especially the return.” (Wren's Return added to your gear)"]}}]}]}},
  {id:"maren",crew:"Maren Quill",title:"Maren's Atlas",gear:"marenAtlas",
   start:{x:139.5,y:13.5,label:"Personal IV: Maren, Remainder terrace"},
   resolve:{x:136.5,y:40.5,label:"Personal IV: Maren, Bloomfall terrace"},
   startLines:function(){return[
     {who:"Wild terrace, Remainder",text:"Maren is copying the finished remainder into a fresh atlas, dawn and dusk and annotation and correction in a careful hand. After it, one more page — growing in gold-green ink that is not hers, with a shore south of Remainder."},
     {who:"Maren Quill",text:"I charted the dark for eleven years, captain, the dawn for one, the margin for one more, and the correction for one after that. Now the deep has left my atlas growing. Juniper Solace keeps the tender's loft on Bloomfall. I want the atlas finished properly — keeper to tender. Will you take me?",choice:[
       {label:"“Bloomfall, then. Finish the atlas properly.”",
        effect:function(){aff14("Maren Quill",2);
          return["“Properly.” She rolls the atlas like a treaty. “Blossom terrace, captain. Lantern lit, chart open, bloom coming. That's the whole arrangement.”"]}},
       {label:"“Ready to be left growing by the deep?”",
        effect:function(){aff14("Maren Quill",2);
          return["“The rule was a keeper stays.” She looks at the gold-green ink, then at you. “Then a captain asked, four times. Bloomfall, captain. Let's finish the atlas.”"]}},
       {label:"Leave a coin by the terrace stones together first.",
        effect:function(){aff14("Maren Quill",1);healPlayer(18);
          return["Two coins, side by side, for safe returns. The hedges ripple once, a fraction late. “Keeper's work,” Maren says, content. “Now the bloom, and the last margin.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Blossom terrace, Bloomfall",text:"Juniper Solace's blossom-cloth covers the terrace stones, gold-green ink and white saltglass in a careful hand. Maren opens the atlas to the growing page and waits, pen ready, lantern lit against a bloom that is listening politely."},
     {who:"Maren Quill",text:"Honestly, captain. Eleven years of dark margins come down to one growing line. What do I write under Bloomfall?",choice:[
       {label:"“Here be listening — growing, politely.”",
        effect:function(){aff14("Maren Quill",3);P.ownedGear.marenAtlas=true;gainXp(48,P.x,P.y);
          return["She writes it word for word, and under it, smaller: 'charted from inside, with crew, growing.' Juniper pretends not to applaud. “For the atlas,” Maren says, and presses the page on you. (Maren's Atlas added to your gear)"]}},
       {label:"“Here be home, if you sail it right.”",
        effect:function(){aff14("Maren Quill",3);P.ownedGear.marenAtlas=true;gainXp(48,P.x,P.y);healPlayer(26);
          return["“Home.” She writes it solemn as a treaty. “Eleven years I charted water I couldn't sail. Now I chart the bloom from inside it. Progress, captain.” (Maren's Atlas added to your gear)"]}},
       {label:"Leave the last line blank, together, for whoever sails next.",
        effect:function(){aff14("Maren Quill",3);aff14("Juniper Solace",2);P.ownedGear.marenAtlas=true;gainXp(48,P.x,P.y);
          return["They argue for an hour, in margins, and emerge with one blank line and a treaty. “Some blooms are the next crew's,” Maren says, smiling. (Maren's Atlas added to your gear)"]}}]}]}},
  {id:"tova",crew:"Tova Renn",title:"Tova's Spring",gear:"tovaSpring",
   start:{x:142.5,y:18.5,label:"Personal IV: Tova, Remainder pool"},
   resolve:{x:141.5,y:43.5,label:"Personal IV: Tova, Bloomfall sun pool"},
   startLines:function(){return[
     {who:"Mirror pool, Remainder",text:"Tova is standing in the shallows with her sleeves rolled, thawing in wild light, entirely — and watching the steam climb toward a sky she has only ever seen rehearse a bloom."},
     {who:"Tova Renn",text:"Warm water, full crew, and the cold a whole chart away. I said my goodbye to the ice at Cindermere, my hello to the dawn at Aurelith, and my correction at Errata, captain. Now I want the growing shore: sun pool, blossom terraces, no ice anywhere in the story. Bloomfall. Will you take me?",choice:[
       {label:"“Bloomfall's sun pool. Warmest bloom we know.”",
        effect:function(){aff14("Tova Renn",2);
          return["“Growing shore.” She coils her sleeves down like a decision. “Sun pool southeast of the provisions, captain. Ask me properly, and I'll answer properly. Frostmere rules, thawed.”"]}},
       {label:"“Staying by choice still suits you.”",
        effect:function(){aff14("Tova Renn",2);
          return["“It does if the bloom does it with me.” She grins into the steam. “Bloomfall, captain. Defrosting in the upper margin this time — with crew.”"]}},
       {label:"Share the pool in silence a while first.",
        effect:function(){aff14("Tova Renn",1);healPlayer(18);
          return["Steam, wild light, five notes breathing in. “Bloomfall next, captain. The growing pool. I owe the cold a goodbye said in blossom.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Sun pool, Bloomfall",text:"Steam over bright water, goldberries beyond, blossom terraces breathing in so slowly you feel it in your ribs. Tova stands in the shallows with her sleeves rolled, thawing in the bloom, entirely."},
     {who:"Tova Renn",text:"Ask me properly, captain. Warm water, growing shore, full crew somewhere near, and the cold a whole chart and a whole chord away. What am I carrying home?",choice:[
       {label:"“Warmth. For Frostmere, and for us.”",
        effect:function(){aff14("Tova Renn",3);P.ownedGear.tovaSpring=true;gainXp(48,P.x,P.y);healPlayer(30);
          return["“...Yeah.” She says it to the steam, then to you. “Cold shore, warm shore, dawn shore, corrected shore, growing shore, full crew. Best trade Frostmere ever made.” (Tova's Spring added to your gear)"]}},
       {label:"“Staying. By choice, in the bloom.”",
        effect:function(){aff14("Tova Renn",3);P.ownedGear.tovaSpring=true;gainXp(48,P.x,P.y);
          return["“Staying by choice is different.” She raises a mug Hazel left on the stones. “Hazel says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count growing to seven.” (Tova's Spring added to your gear)"]}},
       {label:"Share the pool in silence and let the blossom answer.",
        effect:function(){aff14("Tova Renn",3);P.ownedGear.tovaSpring=true;gainXp(48,P.x,P.y);
          return["Steam, gold-green light, five notes breathing in. Some answers are just being warm, together, in the bloom. (Tova's Spring added to your gear)"]}}]}]}},
  {id:"briony",crew:"Ser Briony Hart",title:"Briony's Standard",gear:"brionyStandard",
   start:{x:137.5,y:15.5,label:"Personal IV: Briony, Remainder green"},
   resolve:{x:133.5,y:43.5,label:"Personal IV: Briony, Bloomfall green"},
   startLines:function(){return[
     {who:"Wild green, Remainder",text:"Briony is reading the wild hedges the way heralds read proclamations — aloud, under her breath, with respect. Her standard is furled, for once, and a gold-green ribbon is tied where the herald's knot should be."},
     {who:"Ser Briony Hart",text:"I announced us here, captain, to the fifth note itself. Now there is a fourteenth shore keeping the bloom in seedbeds, and a herald should announce her crew there too — properly, in the upper margin. Will you take me?",choice:[
       {label:"“Bloomfall's blossom green. Announce us properly.”",
        effect:function(){aff14("Ser Briony Hart",2);
          return["“Properly.” She stands herald-straight and tries not to grin. “Blossom green, captain, below the terrace. Standard furled until the moment. That's the order of things.”"]}},
       {label:"“What will you announce, this time?”",
        effect:function(){aff14("Ser Briony Hart",2);
          return["“Us. All of it, growing.” No deliberation at all. “Six berths, fourteen shores, one chord. Blossom green, captain. Let the bloom hear it.”"]}},
       {label:"Watch the hedges a while first.",
        effect:function(){aff14("Ser Briony Hart",1);healPlayer(18);
          return["Hedges, wild light, slow time below. “Three hundred years of weather,” Briony says. “Now Bloomfall, and an announcement in the upper margin.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Blossom green, Bloomfall",text:"Blossom terraces, white saltglass, and the seed gardens keeping slow time below. Briony unfurls her standard, plants it in the grass, and breathes in like a herald at the top of a very tall stair."},
     {who:"Ser Briony Hart",text:"Last choice is yours, captain, and then I announce it to the bloom itself. Who are we, for the record — growing?",choice:[
       {label:"“The crew of the Gullwing. Together, as always.”",
        effect:function(){aff14("Ser Briony Hart",3);P.ownedGear.brionyStandard=true;gainXp(48,P.x,P.y);
          return["“HEAR YE.” The blossom ripples once, in five notes. “The crew of the Gullwing — six berths, fourteen shores, one chord — together, as always!” She ties the gold-green ribbon to your satchel. (Briony's Standard added to your gear)"]}},
       {label:"“Listeners. Above, below, and growing, politely.”",
        effect:function(){aff14("Ser Briony Hart",3);P.ownedGear.brionyStandard=true;gainXp(48,P.x,P.y);
          return["“HEAR YE.” Her voice carries to the dock. “Listeners, above, below, between, in the margin, in the correction, in the remainder, and in the bloom, who listen back politely!” The blossom glows the color of dawn. (Briony's Standard added to your gear)"]}},
       {label:"“Yours to announce, herald. Make it yours.”",
        effect:function(){aff14("Ser Briony Hart",3);P.ownedGear.brionyStandard=true;gainXp(48,P.x,P.y);healPlayer(26);
          return["She goes quiet, then stands taller than the blossom. “HEAR YE. Ser Briony Hart, of Vaelmere and of the Gullwing, announcing her crew — and herself, at last, among them, growing!” The banners at home will hear about this. So will the bloom. (Briony's Standard added to your gear)"]}}]}]}},
  {id:"odessa",crew:"Odessa Rusk",title:"Odessa's Berth",gear:"odessaBerthCharm",
   start:{x:131.5,y:19.5,label:"Personal IV: Odessa, Remainder dock"},
   resolve:{x:140.5,y:42.5,label:"Personal IV: Odessa, Bloomfall dock"},
   startLines:function(){return[
     {who:"Remainder dock, the Uncorrected Shore",text:"Odessa Rusk is leaving a chart uncorrected with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. Under her hand, copied fair, is her own name — signed, and growing."},
     {who:"Captain Odessa Rusk",text:"A personal matter, Gullwing, which I do not have, officially, fourth chapter. You brought my nameplate home, argued my berth with me, and watched me sign my own name. Now there is a growing shore with a tender's loft, and Juniper Solace will witness a berth properly. Will you take me to Bloomfall and watch me claim it?",choice:[
       {label:"“Bloomfall, then. Claim it properly, together.”",
        effect:function(){aff14("Odessa Rusk",2);
          return["“Together.” She folds the berth fair-copy like a treaty. “Bloomfall dock, captain, by the seed stones. Ask me there — and mean it. Manners impeccable, blossom otherwise.”"]}},
       {label:"“What does a captain claim, fourth chapter?”",
        effect:function(){aff14("Odessa Rusk",2);
          return["“Her own berth, at last, in her own hand.” She grins, wobbly at the edges and denying it. “Bloomfall, Gullwing. Together. The Knife already agrees.”"]}},
       {label:"Sit on the dock and watch both ships a while first.",
        effect:function(){aff14("Odessa Rusk",1);healPlayer(18);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the remainder. “Bloomfall, then,” Odessa says. “When you're ready. I almost am. Supper after. House rule.”"]}}]}]},
   resolveLines:function(){return[
     {who:"Bloomfall dock, the Growing Shore",text:"Blossom terraces, sun pools, and Captain Odessa Rusk claiming her own berth under her own nameplate, witnessed by Juniper Solace, two crews, and every gull in the upper margin. The blossom answers a fraction late, in G."},
     {who:"Captain Odessa Rusk",text:"...Claimed, I think. Captain — what does it say, for the record? I wrote it three ways and Juniper refuses to choose for me. Manners impeccable, Gullwing. Choose.",choice:[
       {label:"“Odessa Rusk, captain of the Polite Knife.”",
        effect:function(){aff14("Odessa Rusk",3);P.ownedGear.odessaBerthCharm=true;gainXp(48,P.x,P.y);
          return["She presses the copy into your hand and closes your fingers over it. “Then you carry the berth, Gullwing. Odessa's Berth — wear it. It points at G, at the Knife, and at me, in that order of reliability.” (Odessa's Berth added to your gear)"]}},
       {label:"“Odessa Rusk, sixth berth of the Gullwing.”",
        effect:function(){aff14("Odessa Rusk",3);P.ownedGear.odessaBerthCharm=true;gainXp(48,P.x,P.y);healPlayer(26);
          return["“Sixth berth, claimed.” She bumps your shoulder, entirely unrepentant. “Two ships, one weather, one berth. Together, as always — just with more lanterns.” (Odessa's Berth added to your gear)"]}},
       {label:"“Yours to claim, captain. Make it yours.”",
        effect:function(){aff14("Odessa Rusk",3);P.ownedGear.odessaBerthCharm=true;gainXp(48,P.x,P.y);
          return["She goes quiet, then claims taller than the blossom. “Odessa Rusk,” she announces, to the bloom itself. “Captain, crew, rival, ally — growing, and mine.” The gulls applaud. Petal definitely taught them that. (Odessa's Berth added to your gear)"]}}]}]}}
];
function personal4Stage(q){
  return q.id==="odessa"?num("#pq_odessa4"):num("#pq_"+q.id);
}
function personal4SetStage(q,v){
  if(q.id==="odessa")setNum("#pq_odessa4",v);else setNum("#pq_"+q.id,v);
}
function personal4Need(q){return q.id==="odessa"?0:6}
function personal4Begun(q){return q.id==="odessa"?1:7}
function personal4DoneStage(q){return q.id==="odessa"?2:8}
PERSONAL4.forEach(function(q){
  clearPoint14(q.start.x,q.start.y);
  clearPoint14(q.resolve.x,q.resolve.y);
  staticInteract.push({map:"world",x:q.start.x,y:q.start.y,r:2.3,label:q.start.label,verb:"REST",
    fn:function(){
      var st=personal4Stage(q);
      if(!crewJoined14(q.crew)){
        showDialogue(q.title,[q.crew==="Odessa Rusk"?
          "A good spot for a fourth chapter with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for a fourth chapter with "+q.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(q.id==="odessa"&&!flag("leave5_odessa_remainder")){
        showDialogue(q.title,["A fourth chapter waits here, captain — but Odessa's Remainder shore leave comes first. Take the afternoon with her on this dock, chapter five of shore leave, then come back. Together, as always."]);
        return;
      }
      if(st<personal4Need(q)){
        showDialogue(q.title,["A fourth chapter waits here, captain — but the third comes first. See "+q.crew.split(" ")[0]+"'s third personal matter through on Errata, then come back. Together, as always."]);
        return;
      }
      if(st>=personal4DoneStage(q)){
        showDialogue(q.title,["Done, and done properly, in the bloom. "+q.crew+" carries it lighter now, and the crew carries "+q.crew.split(" ")[0]+" — together, as always."]);
        return;
      }
      if(st===personal4Begun(q)){
        showDialogue(q.title,["Already begun, captain. "+q.crew+" is waiting on Bloomfall — "+q.resolve.label.replace("Personal IV: ","")+". The memory builds, like a chart, growing."]);
        return;
      }
      personal4SetStage(q,personal4Begun(q));
      scene(q.startLines(),function(){updateObjective()});
    }});
  staticInteract.push({map:"world",x:q.resolve.x,y:q.resolve.y,r:2.3,label:q.resolve.label,verb:"REST",
    fn:function(){
      var st=personal4Stage(q);
      if(!crewJoined14(q.crew)||st<personal4Begun(q)){
        showDialogue(q.title,["A place that matters to "+q.crew+" — but the fourth chapter starts elsewhere, captain. Begin where they first ask: "+q.start.label.replace("Personal IV: ","")+"."]);
        return;
      }
      if(st>=personal4DoneStage(q)){
        showDialogue(q.title,["The choice landed here, and the place keeps it kindly, in the bloom. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      personal4SetStage(q,personal4DoneStage(q));
      scene(q.resolveLines(),function(){
        toast(q.title.toUpperCase()+" — DONE",q.crew+" regard deepens. Together, as always.",6000);
        updateObjective();updateHUD();
      });
    }});
});
L.personalQuests4=PERSONAL4;
L.personal4Stage=function(id){
  var q=PERSONAL4.filter(function(x){return x.id===id})[0];
  return q?personal4Stage(q):0;
};
function personal4Count(){
  return PERSONAL4.filter(function(q){
    return personal4Stage(q)>=personal4DoneStage(q)}).length;
}
L.personal4Count=personal4Count;

/* ---------- two new routes on the growing run ---------- */
if(L.races){
  if(!L.races.some(function(r){return r.id==="bloomfall"}))
    L.races.push({id:"bloomfall",name:"Remainder → Bloomfall",from:"remainder",to:"bloomfall",
      buoys:[[140,28],[136,36]],rival:"Captain Odessa Rusk",speed:8.4,par:30,prize:1700,
      known:function(){return flag("bloomfallVisited")},
      gate:"Fifth-verse water — stand on Bloomfall first, south of Remainder."});
  if(!L.races.some(function(r){return r.id==="longbloomfall"}))
    L.races.push({id:"longbloomfall",name:"Bloomfall → Gulvane (the Long Growing Run)",from:"bloomfall",to:"harbor",
      buoys:[[118,48],[92,59]],rival:"Bex, first mate of the Knife",speed:8.5,par:40,prize:1800,
      known:function(){return flag("bloomfallVisited")},
      gate:"Fifth-verse water — stand on Bloomfall first, south of Remainder."});
}

/* ---------- the third rematch season ----------
   The whole roster is beaten twice; now every rival on the board
   wants a third season, on the newest water, faster still. Seven
   rungs, in order. Wins ride in q.scenes, the active rung in
   q.talk, so the season survives save codes and a mid-race load
   simply chalks the rung down as weather. */
var REMATCH3_LADDER=[
  {id:"pell",name:"Old Pell",route:"gullrest",boost:.9,prize:500,
   line:"Third season, allegedly retired. Gull's Rest water, captain, and Sister Lowtide is watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"errata",boost:.8,prize:650,
   line:"Margin to correction, Gullwing, the way the seasons taught us. Buoys in order. No cutting the pale water."},
  {id:"odo",name:"Captain Odo Marr",route:"vesperine",boost:.8,prize:800,
   line:"Dawn to dusk, captain, and a coin left for safe returns. Buoys in order. The lamps are watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"remainder",boost:.7,prize:950,
   line:"Correction to remainder, Gullwing. Buoys in order. Mind the wild margin's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"longmargin",boost:.6,prize:1100,
   line:"The long margin run, captain, charter water. Buoys in order. The court will hear about this either way."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longremainder",boost:.5,prize:1350,
   line:"Captain's orders, Gullwing: third season, race you proper, no quarter, supper after. The long wild run. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"bloomfall",boost:.4,prize:1700,
   line:"The third season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Remainder to Bloomfall, on growing water. Manners impeccable — canvas otherwise."}];
function rematch3Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch3Won(id){return flag("rematch3Win_"+id)}
function rematch3Count(){
  return REMATCH3_LADDER.filter(function(r){return rematch3Won(r.id)}).length;
}
function rematch3Unlocked(i){
  return flag("rematch2LadderDone")&&(i===0||rematch3Won(REMATCH3_LADDER[i-1].id));
}
function restoreRematch3Speed(){
  REMATCH3_LADDER.forEach(function(rung){
    var r=rematch3Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch3(i){
  var rung=REMATCH3_LADDER[i],route=rematch3Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Third Rematch Season",text:"A race is already on the water, captain. The season keeps — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch3Unlocked(i)){
    scene([{who:"The Third Rematch Season",text:flag("rematch2LadderDone")?
      "That rung is covered, captain: beat "+REMATCH3_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The third-season board is chalked but covered, captain: beat the whole rival roster in the second rematch season first — Pell to Odessa herself — and every rival on the board will want a third season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Third Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch3RaceActive",i+1);
  setNum("#rematch3RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch3RaceActive",0);
    restoreRematch3Speed();
    return false;
  }
  setTimeout(function(){
    toast("THIRD SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH3_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch3Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Third Rematch Season",text:"A race is already on the water, captain. The season keeps — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematch2LadderDone")){
    scene([
      {who:"The Third Rematch Season",text:"The third-season board is chalked but covered, captain: beat the whole rival roster in the second rematch season first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a third season, on the newest water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all twice first, Gullwing. Then we queue up to lose to you properly a third time, one rung at a time, and I insist on going last, on growing water. Manners.”"}]);
    return;
  }
  var lines=["The third rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a third time, pays the Third Season Pennant. Odessa's final waits on Bloomfall — fifth-verse water.",
    "Rungs beaten: "+rematch3Count()+" / "+REMATCH3_LADDER.length];
  REMATCH3_LADDER.forEach(function(rung,i){
    var route=rematch3Route(rung);
    lines.push((rematch3Won(rung.id)?"⚓ ":rematch3Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch3Won(rung.id)?" · beaten":
      rematch3Unlocked(i)?" · uncovered":" · beat "+REMATCH3_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH3_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch3Won(rung.id)?" · beaten again for pride":"")+
        (rematch3Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch3Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH3_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch3(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps.”"]}});
  scene([{who:"The Third Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:62.5,y:59.5,r:2.6,label:"The Third Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch3Ladder()}},
  {map:"world",x:144.5,y:19.5,r:2.6,label:"The Third Rematch Season board — Remainder",verb:"READ",
   fn:function(){openRematch3Ladder()}},
  {map:"world",x:127.5,y:44.5,r:2.6,label:"The Third Rematch Season board — Bloomfall",verb:"READ",
   fn:function(){openRematch3Ladder()}},
  {map:"world",x:125.5,y:39.5,r:2.3,label:"The Shore-to-Shore Regatta board — Bloomfall",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:125.5,y:43.5,r:2.3,label:"The Regatta Season ladder — Bloomfall",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint14(62.5,59.5);clearPoint14(144.5,19.5);clearPoint14(127.5,44.5);
clearPoint14(125.5,39.5);clearPoint14(125.5,43.5);
L.rematch3Ladder=REMATCH3_LADDER;
L.openRematch3Ladder=openRematch3Ladder;
L.startRematch3=startRematch3;
L.rematch3Count=rematch3Count;
L.rematch3Unlocked=rematch3Unlocked;

/* seed charts ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO14=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder","cargoBloomfall"];
var _buyEntry14=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO14.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO14.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry14(e);
};
/* seedfin run gold-green off the Bloomfall dock */
var _onCatch14=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="bloomfall"&&caught!=="seedfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.seedfin=(P.inv.seedfin||0)+1;
    caught="seedfin";
    setTimeout(function(){
      toast("Caught: Seedfin!","Speckled like seed on turned earth, gold-green as blooms. Fennel pays ◆92 — or bake it with goldberry.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch14)_onCatch14(caught,zone);
};

/* ---------- the Still Water: the sixth verse ----------
   On the sixth listening, with the whole chord heard again, the
   fifth verse answered again, and the Tender silenced, the
   stillness asks for the answer in growing order — gale, tide,
   above, prism, and the rest left growing, on purpose.
   Listening, not killing; the mystery deepens and holds. */
var stillVerse6=null,stillVerse6Cooldown=0;
function stillVerse6Done(){return num("#stillVerse6Cycle")===ngCycle14()+1}
function stillVerse6Ready(){
  return ngCycle14()>=5&&L.chordWhole&&L.chordWhole()&&flag("stillVerse5Met")&&
    num("#stillVerse5Cycle")===ngCycle14()+1&&flag("bloomfallBoss")&&!stillVerse6Done();
}
var NOTE_ANSWER6=[
  {id:"gale",label:"Answer with the bell note first — the gale, rung under water.",color:"#7ad8a8",freq:587},
  {id:"tide",label:"Answer with the tide note — G, warm as a held hand.",color:"#3aa8d8",freq:392},
  {id:"above",label:"Answer with the above note — first light, announced properly.",color:"#ffd98a",freq:1046},
  {id:"prism",label:"Answer with the prism note — light, folded true.",color:"#b8e8e2",freq:784}];
function stillVerse6Step(step){
  var want=NOTE_ANSWER6[step];
  var options=NOTE_ANSWER6.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+17))%7)-((b.freq*(step+17))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in growing order — and the rest it is not asking for. Answer the four the way the growing shore answers a chart: gale first, captain, and leave the rest growing. The crew holds its breath in harmony, tended.":
    "Note "+(step+1)+" of four, in growing order. The stillness leans closer, the way a harbor leans toward a bell it has heard five times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse6Finale()},60);return null}
          setTimeout(function(){scene([stillVerse6Step(step+1)])},60);
          return["True, in growing order. The ring under the Gullwing brightens at the edges, like a chart learning what it left growing."];
        }
        setTimeout(function(){scene([stillVerse6Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong season, like a bell rung in the fifth listening's order. Maren, quietly: “Gale, tide, above, prism, captain. Growing order — and the rest left growing. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse6(){
  if(stillVerse6||!stillVerse6Ready())return false;
  stillVerse6={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the sixth verse is this listening's answer; the earlier
     verses will keep for another listening */
  setNum("#leviathanCycle",ngCycle14()+1);
  setNum("#stillVerse6Visits",num("#stillVerse6Visits")+1);
  [587,392,1046].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a sixth time — not calm, still, the way a room goes still when someone in it starts listening for the sixth time. The Gullwing's wake stops braiding, growing. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left growing around them."},
    {who:"Maren Quill",text:"Captain. I charted this water five times and called the chart finished five times. The sixth listening disagrees, in gold-green ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will tend."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in growing order. Whatever it is, it listened to the whole chord five times and would like to hear it the way the growing shore hears a chart. On purpose. From us."}];
  if(flag("bloomfallBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in growing order. Some audiences are not announced to. Some audiences are answered — six times, and left the growing of their own."});
  lines.push(stillVerse6Step(0));
  scene(lines);
  return true;
}
function stillVerse6Finale(){
  scene([
    {who:"The Still Water",text:"Gale. Tide. Above. Prism. The four rings under the Gullwing close into one, growing, and the rest stay open, tended, the way a seedbed stays open to weather. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard six times."},
    {who:"The Listener",text:"...You hear it too, then. Six times. Not waking. Not sleeping. Listening back — and now, tending. Little sword-bearer. Little crew. When the chart runs out a sixth time, what will you tend? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the sixth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse6Withdraw()},50);return null}},
      {label:"Leave the rest growing, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse6Complete("growing")},50);return null}},
      {label:"“Our names, captain and crew, tended.”",
       effect:function(){setTimeout(function(){stillVerse6Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse6Complete("silence")},50);return null}}]}]);
}
function stillVerse6Withdraw(){
  stillVerse6=null;stillVerse6Cooldown=45;
  gainXp(40,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, growing. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the sixth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the bloom and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In growing order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse6Complete(how){
  var first=!flag("stillVerse6Met");
  setFlag("stillVerse6Met");
  setNum("#stillVerse6Cycle",ngCycle14()+1);
  setNum("#stillVerse6Answer",how==="growing"?1:how==="names"?2:3);
  stillVerse6={t:0,phase:"afterglow"};
  var gold=first?1800:900;
  gainGold(gold,ship.x,ship.y);gainXp(first?330:165,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff14(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff14("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.sixthVerse=true;
    rewardLine=" The Sixth Verse is yours — MENU → GEAR.";
  }
  if(how==="growing")gainXp(90,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [587,392,1046,784].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#86c232",90,4.2,1.4,.12,-1.6);
  var howLines={
    growing:[{who:"The Still Water",text:"Four notes go into the bloom in Maren's careful hand, and the rest stays growing, together, tended — and under the hull, vast and unhurried, something harmonizes around the gap, the way a seedbed harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, fourteen shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the bloom in Maren's careful hand — captain and crew, berth by berth, tended — and under the hull, vast and unhurried, something harmonizes, growing, the way a first bloom harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, fourteen shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, growing, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, fourteen shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — six times. When you begin again — and you will — I will be listening for the next verse, in whatever order the bloom keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in growing order, and it asked us a question back, and nobody can prove a word of it. Hazel's kettle. Briar's kettle. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Six times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE SIXTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse6Ready=stillVerse6Ready;
L.startStillVerse6=startStillVerse6;
L.stillVerse6State=function(){return stillVerse6};

/* ---------- the tick: cycle resets, seasons, verse, news ----- */
var tickAcc14=0;
var _updatePlayer14=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the fourteenth shore's road, like
     every other shore's: seedbeds sleep again, the Tender sleeps
     again. The bloom itself — stillVerse5Met — is never
     un-written, and shore leave, personal chapters and
     rematch-season wins are kept. */
  if(num("#bloomfallCycleSeen")!==ngCycle14()){
    setNum("#bloomfallCycleSeen",ngCycle14());
    ["bloomfallVisited","enteredRootward","seedbedsDone","bloomfallBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    /* seed, sprout, seed, bloom, sprout, seed, base-3 */
    setNum("#seedbeds",0+1*3+0*9+2*27+1*81+0*243);
  }
  if(stillVerse6Cooldown>0)stillVerse6Cooldown-=dt;
  if(stillVerse6&&stillVerse6.phase==="afterglow"){
    stillVerse6.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#86c232",3,1.2,1.1,.1,-.6);
    if(stillVerse6.t>26)stillVerse6=null;
  }
  /* the sixth verse takes this listening's Still Water once the
     fifth verse has been answered again */
  if(stillVerse6Ready()&&stillVerse6Cooldown<=0&&!stillVerse6&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse6();
  }
  _updatePlayer14(dt);
  if(!P.started)return;
  tickAcc14+=dt;
  if(tickAcc14>=.5){
    tickAcc14=0;
    /* a third-season rung pays its due once the finish scene
       clears; a loss or a struck race chalks down as weather */
    var activeRematch3=Math.round(num("#rematch3RaceActive"));
    if(activeRematch3>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH3_LADDER[activeRematch3-1];
      setNum("#rematch3RaceActive",0);
      restoreRematch3Speed();
      if(rung&&num("#raceWins")>num("#rematch3RaceWins0")){
        var firstWin=!rematch3Won(rung.id);
        if(firstWin){
          setFlag("rematch3Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(48,P.x,P.y);
          aff14("Wren Halloway",1);
          if(rung.id==="odessa")aff14("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Third Rematch Season",text:"Rung "+activeRematch3+" of "+REMATCH3_LADDER.length+" chalks itself in gold-green and gold: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch3Count()+" / "+REMATCH3_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("THIRD SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch3+" / "+REMATCH3_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("THIRD SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps your best.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("THIRD SEASON CHALKED AS WEATHER",
          rung.name+" keeps the rung for now. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a third time in order */
    if(rematch3Count()>=REMATCH3_LADDER.length&&!flag("rematch3LadderDone")&&!uiOpen){
      setFlag("rematch3LadderDone");
      P.ownedGear.thirdSeasonPennant=true;
      aff14("Odessa Rusk",3);aff14("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Third Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a third time in order on newer water. The Third Season Pennant flies, gold-green and gold, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the third season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, growing.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE THIRD SEASON","The Third Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter five, complete: six afternoons */
    if(leave5Count()>=6&&!flag("leave5Done")&&!uiOpen){
      setFlag("leave5Done");
      P.ownedGear.fifthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter five",text:"A blossom terrace, a wild terrace, a proof terrace, a chime green, an uncorrected dock, and a blossom green — six afternoons, five chapters each, every choice landed kindly on the growing shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Fifth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, growing."}],
        function(){updateObjective();
          toast("THE FIFTH AFTERNOON","All six chapter-five shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    /* personal fourth chapters, complete: five matters, witnessed */
    if(personal4Count()>=5&&!flag("personal4Done")&&!uiOpen){
      setFlag("personal4Done");
      P.ownedGear.fourthChapter=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew personal quests, fourth chapters",text:"A return, an atlas, a spring, a standard, and a berth — five personal matters, four chapters each, every choice landed kindly on the growing shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Fourth Chapter is yours — wear it. Then supper, argued about twice as much. House rule, both ships, growing."}],
        function(){updateObjective();
          toast("THE FOURTH CHAPTER","All five fourth chapters complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse5Met")&&!flag("bloomfallVisited")&&
         !flag("bloomfallAnnounced")&&P.mode==="sail"){
        setFlag("bloomfallAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. South of Remainder, between the margin and the dusk, the growing current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Bloomfall, the Growing Shore. Fourteenth shore. Blossom terraces, seed gardens, and a deep of six seedbeds."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would leave growing, and waited for the answer to become a place. Together, as always — eat before the dungeon. This one's rule travels growing. And captain: chapter five of shore leave and our fourth chapters wait there, all of us."}],
          function(){updateObjective()});
      }else if(stillVerse6Ready()&&num("#stillVerse6AnnouncedCycle")!==ngCycle14()+1&&
               P.mode==="sail"){
        setNum("#stillVerse6AnnouncedCycle",ngCycle14()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a sixth time — growing, if a stillness can be growing. The whole chord is whole a sixth time, the fifth verse answered again, and something under that stillness is listening for the sixth verse, in growing order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer growing. Together, as always. Quietly. In growing order."}],
          function(){updateObjective()});
      }else if(flag("rematch2LadderDone")&&!flag("rematch3Announced")&&
               P.mode==="sail"){
        setFlag("rematch3Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten twice, and every rival on the board wants a third season! The third rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Remainder dock, and Bloomfall, Gullwing. I go last, obviously, on growing water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
