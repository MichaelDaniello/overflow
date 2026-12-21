/* Leviathan game script 051 of 161 — load order matters; see ../standalone/ and README.md. Extracted verbatim from the Muse artifact build. */
/* Wick Expansion XIII, continued — Deep combat, crew shore leave
   chapter four, the second rematch season against the whole rival
   roster, and the fifth verse of the Still Water */
(function(){
"use strict";
function scene(lines,onDone){window.LEVIATHAN.playScene(lines,onDone)}
function aff13(name,n){
  P.q.aff[name]=(P.q.aff[name]||0)+n;
  if(n>0)dmgNumber(P.x,P.y-2.3,name.split(" ")[0]+" ♥","heal");
}
function flag(k){return !!P.q.scenes[k]}
function setFlag(k){P.q.scenes[k]=true}
function num(k){return P.q.talk[k]||0}
function setNum(k,v){P.q.talk[k]=v}
function npcNamed13(name){return npcs.filter(function(n){return n.name===name})[0]}
var L=window.LEVIATHAN;
function ngCycle13(){return L.ngCycle?L.ngCycle():0}
function odessaSettled13(){
  return (L.odessaBerth&&L.odessaBerth())||(L.odessaCaptain&&L.odessaCaptain());
}
function clearPoint13(px,py){
  var tx=Math.floor(px),ty=Math.floor(py);
  if(worldTiles[ty]&&worldTiles[ty][tx]!==T.SEA&&worldTiles[ty][tx]!==T.SHALLOW&&
     worldTiles[ty][tx]!==T.HILL)worldSolid[ty][tx]=false;
  for(var i=TREES.length-1;i>=0;i--)
    if(TREES[i].x===tx&&TREES[i].y===ty)TREES.splice(i,1);
  for(var j=ROCKS.length-1;j>=0;j--)
    if(ROCKS[j].x===tx&&ROCKS[j].y===ty)ROCKS.splice(j,1);
}

/* ---------- combat: kinds, the Unrevised, Overgrowth --------- */
var KIND13=L.kind13;
function addKind13(kind,map,x,y,scale){
  var base=(kind==="wildwraith"||kind==="unrevised")?"wraith":"tideclamp";
  var e=addEnemy(base,map,x,y,scale||1);
  e.kind=kind;
  e.hp=e.maxHp=Math.round((kind==="wildwraith"?185:195)*(scale||1));
  return e;
}
var bossWarnAt13=0;
var _damageEnemy13=damageEnemy;
damageEnemy=function(e,dmg,kx,ky,knock,crit){
  if(e.kind==="unrevised"&&!flag("hedgesDone")){
    if(performance.now()-bossWarnAt13>4000){
      bossWarnAt13=performance.now();
      toast("It does not stir",
        "The Unrevised sleeps until the five wild hedges bloom — touching one wakes its neighbors too.",4600);
    }
    return;
  }
  var before=e.hp;
  _damageEnemy13(e,dmg,kx,ky,knock,crit);
  if(e.kind==="unrevised"&&e.hp>0){
    [0.66,0.33].forEach(function(frac){
      if(before>e.maxHp*frac&&e.hp<=e.maxHp*frac){
        toast(frac>0.5?"THE UNREVISED GROWS BACK":"THE UNREVISED CRACKS LIKE HEDGE GLASS",
          frac>0.5?"Wild wraiths answer the overgrowth!":"One more breath, captain — finish the first draft!",4800);
        tone(98,1.2,"sine",.18,65);noiseSfx(.6,.14,600);SFX.clamp(1);
        spawnBurst(e.x,e.y-1,"#4fae62",56,3.9,1,.11,-1.4);
        if(frac>0.5){
          addKind13("wildwraith","unrevised",14,10,1.3);
          addKind13("wildwraith","unrevised",29,10,1.3);
        }
      }
    });
  }
};
var _killEnemy13=killEnemy;
killEnemy=function(e){
  if(e.kind&&KIND13[e.kind]){
    var k=KIND13[e.kind];
    e.dead=e.kind==="unrevised"?1e9:28;
    SFX.die();
    spawnBurst(e.x,e.y-.5,e.type==="wraith"?"#4fae62":"#b8e2a8",48,3.7,1,.1,-1.6);
    gainXp(k.xp,e.x,e.y);
    gainGold(Math.round(rand(k.gold[0],k.gold[1])),e.x,e.y);
    SFX.coin();
    if(L.addCharge)L.addCharge(10);
    if(Math.random()<.45&&e.map==="world")addPickup(Math.random()<.5?"wildberry":"potion",
      e.map,Math.floor(e.x),Math.floor(e.y),1);
    toast(k.name+" defeated","+ "+k.xp+" XP · the shore takes its own back");
    if(e.kind==="unrevised"&&!flag("remainderBoss")){
      setFlag("remainderBoss");
      aff13("Wren Halloway",3);aff13("Maren Quill",3);aff13("Tova Renn",2);aff13("Ser Briony Hart",2);
      if(L.odessaBerth&&L.odessaBerth())aff13("Odessa Rusk",2);
      setTimeout(function(){scene([
        {who:"The Unrevised",text:"...THE CREW... IS... UNCROSSED-OUT... IN THE WILD MARGIN... THE FIRST DRAFT... IS... WHOLE..."},
        {who:"The Unrevised Deep",text:"The great green of its body cracks along a seam of gold, and the inside of the remainder lets go all at once — like a held breath, finally let go, into a sky full of gulls, banners, aurora, prisms, sunrise, sunset, annotations, corrections, and one new shore growing in leaf-green ink."},
        {who:"The Listener",text:"...You hear it too, then. Below, above, between, in the margin, in the correction — and in what was left uncorrected. Not waking. Not sleeping. Listening back — in harmony, now, on every shore. Thirteen shores, six berths, one chord, heard four times. There is one verse left, little sword-bearer: the Still Water is listening for it, in remainder order."},
        {who:"Wren Halloway",text:"Together, as always. Take the Remainder Orb, captain, and the Uncorrected Blade — then Briar's kettle, Ivo's broth, Hollis's broth, Selene's sunset, Iona's sunrise, and every shore's supper. We eat after the thirteenth dungeon, too. Especially after."}],
        function(){updateObjective();toast("THE CHORD, UNCROSSED-OUT","Tide, gale, below G, prism, above, dusk, margin, correction — and the remainder growing around them, announced in leaf-green ink.",7600)})},600);
    }
    return;
  }
  _killEnemy13(e);
};
var _castSpell13=castSpell;
castSpell=function(){
  var spell=currentSpell();
  if(spell!=="remainder"){_castSpell13();return}
  if(P.mode!=="foot"||P.castCd>0)return;
  var o=ORBS[spell];
  if(P.mp<o.mp){toast("Not enough MP for "+o.spell,"Rest at the inn or drink a tonic.");SFX.deny();return}
  P.mp-=o.mp;P.castCd=1;P.castAnimT=.5;SFX.cast();updateHUD();
  spawnBurst(P.x,P.y-.9,o.color,64,3.8,1.1,.11,-1.8);
  [392,587,784,1046,98].forEach(function(f,i){tone(f,.9,"sine",.1,null,i*.09)});
  var hit=false;
  enemies.forEach(function(e){
    if(e.map!==P.map||e.hp<=0)return;
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<7.5){
      damageEnemy(e,Math.round(rand(42,55))+P.lv*2,dx/(d||1),dy/(d||1),2.4,true);
      e.slowT=Math.max(e.slowT||0,3);e.stunT=Math.max(e.stunT||0,.9);hit=true;
      spawnBurst(e.x,e.y-1.4,"#4fae62",18,2.2,.9,.09,-1.6);
    }
  });
  healPlayer(20);restoreMp(8);
  if(L.addCharge)L.addCharge(12);
  toast("OVERGROWTH","Everything left uncorrected grows back at once — every foe close by is overgrown, and the crew mends in the green.",4600);
  if(hit)SFX.hit();
};
/* the Unrevised sleeps through its puzzle; below two-thirds
   health it grows a ring where the captain stands — fair */
var nova13={phase:"idle",t:3,x:0,y:0};
var _updateEnemies13=updateEnemies;
updateEnemies=function(dt){
  var boss=null;
  enemies.forEach(function(e){
    if(e.kind==="unrevised"&&e.map===P.map&&e.hp>0&&
       e.hp<=e.maxHp*.66&&flag("hedgesDone"))boss=e;
  });
  var dormant=enemies.filter(function(e){
    return e.kind==="unrevised"&&e.hp>0&&!flag("hedgesDone")});
  var saved=dormant.map(function(e){return[e,e.state]});
  dormant.forEach(function(e){e.state="idle"});
  _updateEnemies13(dt);
  saved.forEach(function(s){s[0].state=s[1];s[0].moving=false});
  if(P.mode!=="foot"||!boss){nova13.phase="idle";nova13.t=3;return}
  nova13.t-=dt;
  if(nova13.phase==="idle"&&nova13.t<=0){
    nova13.phase="warn";nova13.t=1.15;
    nova13.x=P.x;nova13.y=P.y;
    dmgNumber(nova13.x,nova13.y-2,"!","hurt");
    tone(1760,.3,"sine",.06,1318);
  }else if(nova13.phase==="warn"&&nova13.t<=0){
    nova13.phase="idle";nova13.t=rand(3.4,4.8);
    spawnBurst(nova13.x,nova13.y-.4,"#4fae62",50,3.7,.9,.1,-2.6);
    tone(98,.7,"sine",.16,65);noiseSfx(.5,.16,800);
    if(dist(P.x,P.y,nova13.x,nova13.y)<1.9){
      hurtPlayer(rand(27,36),nova13.x,nova13.y);
      toast("The overgrowth lands!","It has your address, captain — uncorrected. Keep moving.");
    }else dmgNumber(nova13.x,nova13.y-1.8,"missed","xp");
  }
};
L.nova13State=function(){return nova13};
var _openChest13=openChest;
openChest=function(c){
  if((c.loot.orb==="remainder"||c.loot.gear==="uncorrectedBlade")&&!flag("hedgesDone")){
    SFX.deny();
    showDialogue("The wild reliquary",["No lock, no keyhole — five hedge-shaped hollows in the lid, leaf-green and gold. The hedges are waiting, and touching one wakes its neighbors."]);
    return;
  }
  _openChest13(c);
};

/* Odessa answers the Unrevised too */
var ally13=null,ally13CooldownUntil=0,ally13Summoned=false;
function bossNear13(){
  var best=null,bd=14;
  enemies.forEach(function(e){
    if(e.kind!=="unrevised"||e.map!==P.map||e.hp<=0||!flag("hedgesDone"))return;
    var d=dist(P.x,P.y,e.x,e.y);
    if(d<bd){bd=d;best=e}
  });
  return best;
}
var _summonOdessa13=L.summonOdessa;
function summonOdessa13(){
  var boss=bossNear13();
  if(!boss||!flag("rivalAlly"))return _summonOdessa13();
  if(P.mode!=="foot"||uiOpen||!P.started)return false;
  if(ally13){toast("Odessa is already here","“Manners, Gullwing. I'm working.”");return false}
  if(ally13Summoned||performance.now()<ally13CooldownUntil){
    toast("The Knife needs her weather back","Once per Warden, captain. Odessa will answer the next boss that stands up.",5200);
    SFX.deny();return false;
  }
  ally13Summoned=true;
  ally13CooldownUntil=performance.now()+90000;
  var odessa=npcNamed13("Odessa Rusk");
  ally13={x:P.x+1.6,y:P.y+.6,t:22,shotCd:.4,dir:"left",walkPh:0,moving:false,
    look:odessa?odessa.look:{skin:"#e2c8a8",hair:"#1e1a24",headband:"#e0452f",
      tunic:"#3a3a4e",pants:"#2a2a34",cloak:"#23232e",satchel:true}};
  spawnBurst(ally13.x,ally13.y-.8,"#c83a4a",42,3.2,1,.1,-1.6);
  [587,880,1174].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.08)});
  var dx=boss.x-P.x,dy=boss.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
  damageEnemy(boss,62+P.lv*2,dx/d,dy/d,2.4,true);
  boss.stunT=Math.max(boss.stunT||0,1.4);
  healPlayer(12);
  toast("CAPTAIN ODESSA RUSK, AT YOUR SHOULDER",
    "“Allies, Gullwing. Two crews, one Unrevised. Manners impeccable, cutlass otherwise.” (H)",6200);
  updateHUD();
  return true;
}
L.summonOdessa=summonOdessa13;
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="h"&&flag("rivalAlly")&&bossNear13()){
    e.preventDefault();e.stopPropagation();audio();summonOdessa13();
  }
},true);
var _ensureHUD13=ensureHUD;
ensureHUD=function(){
  _ensureHUD13();
  var b=$("allyBtn");
  if(b&&!b.dataset.warden13Hook){
    b.dataset.warden13Hook="1";
    b.addEventListener("pointerdown",function(e){
      if(flag("rivalAlly")&&bossNear13()&&P.mode==="foot"&&!uiOpen){
        e.preventDefault();e.stopPropagation();audio();summonOdessa13();
      }
    },true);
  }
};
L.ally13State=function(){return ally13};
L.bossNear13=bossNear13;

/* the full crew, uncrossed-out: the Overgrowth volley */
if(L.combos&&!L.combos.some(function(c){return c.id==="overgrowth"}))
  L.combos.push({id:"overgrowth",name:"The Overgrowth",crew:"the full crew",cost:80,color:"#4fae62",
    desc:"Six berths, one remainder growing back at once: every foe close by is overgrown firmly, and the crew is mended in the green.",
    unlocked:function(){return flag("remainderBoss")&&odessaSettled13()},
    hint:"Silence the Unrevised below Remainder, with Odessa settled one way or the other."});
function overgrowthSelected13(){
  var combos=L.combos||[];
  var idx=clamp(Math.round(num("#comboSel")),0,Math.max(0,combos.length-1));
  var sel=combos[idx];
  return !!(sel&&sel.id==="overgrowth"&&sel.unlocked());
}
function triggerOvergrowth13(){
  var combos=L.combos||[];
  var sel=combos.filter(function(c){return c.id==="overgrowth"})[0];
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
    toast(sel.name+" held","No foe in reach — the crew keeps the overgrowth for when it counts.");
    return false;
  }
  P.q.aff["#charge"]=charge-sel.cost;
  spawnBurst(P.x,P.y-.9,sel.color,56,3.9,1,.11,-1.4);
  [392,587,784,1046,98,1568].forEach(function(f,i){tone(f,.3,"triangle",.1,null,i*.07)});
  foes.forEach(function(e){
    var dx=e.x-P.x,dy=e.y-P.y,d=Math.sqrt(dx*dx+dy*dy)||1;
    damageEnemy(e,Math.round(rand(46,58))+P.lv*2,dx/d,dy/d,2.6,true);
    e.stunT=Math.max(e.stunT||0,1.6);e.slowT=Math.max(e.slowT||0,2.6);
  });
  healPlayer(18);
  toast("THE OVERGROWTH","Six berths, one remainder: “Uncrossed-out — together, as always.”",4600);
  SFX.hit();updateHUD();
  return true;
}
var _triggerCombo13=L.triggerCombo;
L.triggerCombo=function(){
  if(overgrowthSelected13())return triggerOvergrowth13();
  return _triggerCombo13();
};
addEventListener("keydown",function(e){
  var t=e.target;
  if(t&&(t.tagName==="TEXTAREA"||t.tagName==="INPUT"))return;
  if(!P.started||uiOpen||e.repeat||P.mode!=="foot")return;
  if(e.key.toLowerCase()==="g"&&overgrowthSelected13()){
    e.preventDefault();e.stopPropagation();audio();triggerOvergrowth13();
  }
},true);
addEventListener("pointerdown",function(e){
  if(!P.started||uiOpen)return;
  if(e.target&&e.target.closest&&e.target.closest("#comboBtn")&&overgrowthSelected13()){
    e.preventDefault();e.stopPropagation();audio();triggerOvergrowth13();
  }
},true);

/* ---------- crew shore leave, chapter four ----------
   The crew, ashore a fourth time, further along still: each scene
   asks for chapter three first — Odessa's asks for her Marginalia
   afternoon — and pays regard for having come back three times. */
function crewJoined13(name){
  if(name==="Wren Halloway")return P.wrenJoined;
  if(name==="Maren Quill")return P.marenJoined;
  if(name==="Tova Renn")return !!P.q.tovaJoined;
  if(name==="Ser Briony Hart")return flag("brionyJoined");
  if(name==="Odessa Rusk")return odessaSettled13();
  return P.wrenJoined&&P.marenJoined&&P.q.tovaJoined&&flag("brionyJoined")&&odessaSettled13();
}
var SHORE_LEAVE4=[
  {id:"wren_remainder",x:135.5,y:15.5,crew:"Wren Halloway",needs:"leave3_wren_aurelith",
   needsWhere:"Wren on the Aurelith chime green",
   label:"Shore leave IV: Wren, wild terrace",
   lines:function(){return[
     {who:"Wild terrace, Remainder",text:"Wren is haggling with Rowan over wildberries with the seriousness of a treaty negotiation. Rowan is losing on purpose. Some things travel every shore, and chapter four is no exception."},
     {who:"Wren Halloway",text:"Captain. Chapter four rules: charts allowed, humming allowed, castles and dawns and margins and corrections all allowed. We used to race to a fountain. Look at us now — thirteen shores, and this one grew back. Pick, then.",choice:[
       {label:"Buy the whole basket. Crew rule: fed is fed. (◆44)",
        effect:function(){
          if(P.gold<44)return["Your purse disagrees. Rowan presses two wildberries on you anyway. “For the crew,” he says. “Pay me in stories.” (+2 Wildberries, somehow)"];
          P.gold-=44;if(P.inv.wildberry!=null)P.inv.wildberry+=3;aff13("Wren Halloway",2);updateHUD();
          return["Rowan wraps the basket like a christening. Wren eats a wildberry walking, the way she has since she was nine. “Best shore leave ever, captain. Chapter four.” (+3 Wildberries)"]}},
       {label:"“Race you to the hedges. Loser carries the berries.”",
        effect:function(){aff13("Wren Halloway",2);gainXp(14,P.x,P.y);
          return["She wins. She always wins; the hedges witness it and keep the secret, in five notes. You carry the berries. The wild margin applauds nobody in particular."]}},
       {label:"Sit on the terrace and watch the light grow a while.",
        effect:function(){aff13("Wren Halloway",1);healPlayer(18);
          return["Hedges, kettle smoke, a terrace holding the sky. Wren leans on your shoulder like a chart weight. “We did alright, captain. Thirteen shores. So are we.”"]}}]}]}},
  {id:"maren_errata",x:114.5,y:15.5,crew:"Maren Quill",needs:"leave3_maren_vesperine",
   needsWhere:"Maren on the Vesperine lamp terrace",
   label:"Shore leave IV: Maren, proof terrace",
   lines:function(){return[
     {who:"Proof terrace, Errata",text:"Maren is copying the correction ribbons into her chart margins, lantern lit against the noon, keeper's habit. She does not look up. She knows your step, four chapters in."},
     {who:"Maren Quill",text:"Eleven years I charted water I couldn't sail. Now I chart dawn, dusk, margin, correction — and a shore east of here that nobody charted at all, because it grew. Progress, captain. What does the deep sound like to you, here, in the correction?",choice:[
       {label:"“Like a question, finally answered back. Four times.”",
        effect:function(){aff13("Maren Quill",2);gainXp(14,P.x,P.y);
          return["“Yes.” She writes it in the margin, word for word. “Charted. The deep, asking politely, in errata order. That's the whole arrangement, corrected.”"]}},
       {label:"“Like G. Everything still sounds like G.”",
        effect:function(){aff13("Maren Quill",2);
          return["She laughs, surprised out of herself. “Tomas's boiler, the fountain, your sword, a queen's banners, six lamps, four ribbons, five hedges. We're a tuned crew, captain. The sea had better keep up.”"]}},
       {label:"Leave a coin on the terrace stones, together.",
        effect:function(){aff13("Maren Quill",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. The mirror pool ripples once, a fraction late. Maren pretends not to notice. You pretend with her. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"tova_aurelith",x:96.5,y:112.5,crew:"Tova Renn",needs:"leave3_tova_serein",
   needsWhere:"Tova at the Port Serein glass spires",
   label:"Shore leave IV: Tova, warm pool",
   lines:function(){return[
     {who:"Warm pool, Aurelith",text:"Tova is teaching the steam to ignore her, with complete failure — it keeps curling around her mug. She has the posture of a woman defrosting on purpose, a fourth time."},
     {who:"Tova Renn",text:"Warm pool, warm dawn, warm crew somewhere near. Frostmere would call this a scandal and a heatwave. Honestly, captain — could you live ashore again, chapter four?",choice:[
       {label:"“Only if the whole crew did. So: no.”",
        effect:function(){aff13("Tova Renn",2);
          return["“Full crew or nothing — six berths now.” She raises the mug. “Briar says the beds are made whenever. I told her the Gullwing's berths count as beds. She left the count exactly as written.”"]}},
       {label:"“Ask me when the chart runs out.”",
        effect:function(){aff13("Tova Renn",2);
          return["“Maren's margins say never, Briony's banners agree, the deep corrects, and now the remainder grows.” She grins into the steam. “Good. I didn't light three braziers to retire to a warm pool.”"]}},
       {label:"Share the pool steam and say nothing at all.",
        effect:function(){aff13("Tova Renn",1);healPlayer(18);
          return["Chimes turn. Kettle sings. Some shore leave is just being warm, together, in the dawn."]}}]}]}},
  {id:"briony_marginalia",x:129.5,y:27.5,crew:"Ser Briony Hart",needs:"leave3_briony_vaelmere",
   needsWhere:"Briony in the Castle Vaelmere courtyard",
   label:"Shore leave IV: Briony, annotation green",
   lines:function(){return[
     {who:"Annotation green, Marginalia",text:"Briony stands below the ink pools with her standard furled, reading the terrace stones the way heralds read proclamations — aloud, under her breath, with respect, chapter four."},
     {who:"Ser Briony Hart",text:"My house kept the fourth note in banners for three hundred years, captain. Your town kept the first three in a shrine, a fountain, and a boiler. The margin kept the rest, the correction revised it, and the remainder grew over it. What do we owe the listening deep, honestly?",choice:[
       {label:"“Politeness. We listen back politely.”",
        effect:function(){aff13("Ser Briony Hart",2);gainXp(14,P.x,P.y);
          return["“The arrangement.” She nods at the ink pools. Somewhere below the stones, something tolls once, in G. “Heard. Noted. Announced. Annotated. Corrected. Left growing.”"]}},
       {label:"“A chart with no blank left in it.”",
        effect:function(){aff13("Ser Briony Hart",2);
          return["“Ambitious.” Her smile is all herald. “Then we sail, captain. Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder — every edge, filled in our hand.”"]}},
       {label:"Leave a coin on the terrace stone, together.",
        effect:function(){aff13("Ser Briony Hart",1);P.inv.shell+=1;updateHUD();
          return["Two coins, side by side, for safe returns. Rue pretends not to witness it, and fails, politely. (+1 Spiral Shell, washed up obligingly)"]}}]}]}},
  {id:"odessa_errata",x:111.5,y:19.5,crew:"Odessa Rusk",needs:"leave3_odessa_marginalia",
   needsWhere:"Odessa on the Marginalia dock",
   label:"Shore leave IV: Odessa, Errata dock",
   lines:function(){return[
     {who:"Errata dock, the Shore of Corrections",text:"Odessa Rusk is correcting a chart with the concentration of a duelist, two mugs cooling beside her, the Polite Knife moored astern and the Gullwing beyond her. She does not look up. She knows your step, four chapters in."},
     {who:"Captain Odessa Rusk",text:"Shore leave rules, Gullwing, chapter four: no tolls, no duels, no charting anything that hums — except this shore, which the deep corrected for us, and the one east of here, which it declined to. Ivo's kitchen is arguing with the proofberry terrace and I am legally a bystander. Pick, then.",choice:[
       {label:"“Supper. Both crews. Ivo's rules.”",
        effect:function(){aff13("Odessa Rusk",2);healPlayer(20);
          return["Erratafin, proofberry, two crews arguing about whose captain eats first until Ivo settles it with a spoon and corrects the count. Odessa, mouth full, entirely unrepentant: “House rule, both ships. I enforce it now. Corrected.”"]}},
       {label:"“Race you to the terrace. Loser buys supper.”",
        effect:function(){aff13("Odessa Rusk",2);gainXp(14,P.x,P.y);
          return["She wins by a bootlace and denies it was close. The gulls applaud. Kit taught them that, probably. Supper, by custom, is yours to buy — and hers to argue about."]}},
       {label:"Sit on the dock and watch both ships ride the correction.",
        effect:function(){aff13("Odessa Rusk",1);healPlayer(16);
          return["Knife and Gullwing, lanterns hooded, gulls conducting inspections in the correction of the chart. “Two ships, one weather,” Odessa says, to nobody in particular. “Or one ship, two captains. Either way — supper.”"]}}]}]}},
  {id:"crew_remainder",x:138.5,y:16.5,crew:"the full crew",needs:"leave3_crew_marginalia",
   needsWhere:"the full crew on the Marginalia annotation green",
   label:"Shore leave IV: the full crew, wild green",
   lines:function(){return[
     {who:"Wild green, Remainder",text:"Six mugs from Briar, mirror pools holding the sky, wildberries on the terrace wall, and the Unrevised Deep quiet below the south stones. The full crew — all six berths — ashore, in the remainder."},
     {who:"Wren Halloway",text:"Crew check, captain. Sling: loose. Chart: corrected, annotated, and growing at the edges. Herald: announcing. Rival: crew. Captain: alive. By Gullwing standards —",choice:[
       {label:"“We're thriving. Together, as always.”",
        effect:function(){aff13("Wren Halloway",2);aff13("Maren Quill",1);aff13("Tova Renn",1);aff13("Ser Briony Hart",1);aff13("Odessa Rusk",1);gainXp(24,P.x,P.y);
          return["“Thriving,” Maren agrees, charting it. “Full crew,” Tova toasts. “Announced,” Briony declares. “Uncrossed-out,” Odessa adds, and raises her mug to the wild margin itself. Somewhere past the breakwater the deep hums in G, and the whole chord hums back."]}},
       {label:"“Six berths, thirteen shores' worth of nerve.”",
        effect:function(){aff13("Tova Renn",2);aff13("Ser Briony Hart",1);aff13("Odessa Rusk",1);
          return["“Cold, warm, storm, castle, bright, dawn, dusk, margin, correction, remainder, and home,” Tova counts. “We collect shores, captain. And shore-keepers. And weather. And heralds. And rivals.”"]}},
       {label:"Raise a mug to the uncorrected part of the chart.",
        effect:function(){aff13("Maren Quill",2);aff13("Wren Halloway",1);aff13("Odessa Rusk",1);
          return["“To the remainder,” Maren says, solemn as a treaty. “Smaller every voyage — and now it grows back.” The mirror pools dip. The gulls applaud. Bramble definitely taught them that."]}}]}]}}
];
SHORE_LEAVE4.forEach(function(sl){
  clearPoint13(sl.x,sl.y);
  staticInteract.push({map:"world",x:sl.x,y:sl.y,r:2.3,label:sl.label,verb:"REST",
    fn:function(){
      if(!crewJoined13(sl.crew)){
        showDialogue("Shore leave, chapter four",[
          sl.crew==="the full crew"?
          "A good spot for a full crew to simply be ashore together — once all six berths are settled. Wren, Maren, Tova, Briony, and Odessa one way or the other, captain. Then come back and sit a spell.":
          sl.crew==="Odessa Rusk"?
          "A good spot for shore leave with Captain Odessa Rusk — once the sixth-berth decision is settled, one way or the other. Allies first, captain. Then come back and sit a spell.":
          "A good spot for shore leave with "+sl.crew+" — once they sail with the Gullwing. Crew first, captain. Then come back and sit a spell."]);
        return;
      }
      if(sl.needs&&!flag(sl.needs)){
        showDialogue("Shore leave, chapter four",[
          "Chapter four asks for chapter three first, captain — take the earlier shore leave with "+
          sl.needsWhere+", and then come back. The memory builds, like a chart."]);
        return;
      }
      if(flag("leave4_"+sl.id)){
        showDialogue("Shore leave, chapter four",["The crew has rested here, laughed here, and left the place better than they found it. The memory keeps. Sail on, captain — there are other shores, and other afternoons."]);
        return;
      }
      setFlag("leave4_"+sl.id);
      scene(sl.lines(),function(){updateObjective()});
    }});
});
L.shoreLeave4=SHORE_LEAVE4;
function leave4Count(){
  return SHORE_LEAVE4.filter(function(sl){return flag("leave4_"+sl.id)}).length;
}
L.leave4Count=leave4Count;

/* ---------- two new routes on the wild run ---------- */
if(L.races){
  if(!L.races.some(function(r){return r.id==="remainder"}))
    L.races.push({id:"remainder",name:"Errata → Remainder",from:"errata",to:"remainder",
      buoys:[[116,21],[124,19.5]],rival:"Captain Bryn Halvard",speed:8.2,par:22,prize:1500,
      known:function(){return flag("remainderVisited")},
      gate:"Fourth-verse water — stand on Remainder first, east of Errata."});
  if(!L.races.some(function(r){return r.id==="longremainder"}))
    L.races.push({id:"longremainder",name:"Remainder → Gulvane (the Long Wild Run)",from:"remainder",to:"harbor",
      buoys:[[120,36],[92,59]],rival:"Captain Odessa Rusk",speed:8.3,par:38,prize:1600,
      known:function(){return flag("remainderVisited")},
      gate:"Fourth-verse water — stand on Remainder first, east of Errata."});
}

/* ---------- the second rematch season ----------
   The whole roster is beaten; now every rival on the board wants
   a second season, on the newer water, faster still. Seven rungs,
   in order. Wins ride in q.scenes, the active rung in q.talk, so
   the season survives save codes and a mid-race load simply
   chalks the rung down as weather. */
var REMATCH2_LADDER=[
  {id:"pell",name:"Old Pell",route:"lantern",boost:1,prize:400,
   line:"Second season, allegedly retired. Lantern Rock water, captain, and the light is watching. Buoys in order — and eat first. Juna's rule travels."},
  {id:"rhea",name:"Captain Rhea Voss",route:"vesperine",boost:.9,prize:550,
   line:"Dawn to dusk, Gullwing, the way the season taught us. Buoys in order. No cutting the pale water."},
  {id:"odo",name:"Captain Odo Marr",route:"aurelith",boost:.9,prize:700,
   line:"Bright port to first light, captain, and a coin left for safe returns. Buoys in order. The chimes are watching."},
  {id:"bryn",name:"Captain Bryn Halvard",route:"marginalia",boost:.85,prize:850,
   line:"Dusk to margin, Gullwing. Buoys in order. Mind the annotation's opinions."},
  {id:"corin",name:"Captain Corin Ashdown",route:"errata",boost:.8,prize:1000,
   line:"Margin to correction, captain, charter water. Buoys in order. The court will hear about this either way."},
  {id:"bex",name:"Bex, first mate of the Knife",route:"longerrata",boost:.6,prize:1200,
   line:"Captain's orders, Gullwing: second season, race you proper, no quarter, supper after. The long correction run. See you at Gulvane."},
  {id:"odessa",name:"Captain Odessa Rusk, herself",route:"remainder",boost:.5,prize:1500,
   line:"The second season's final, Gullwing — berth or no berth, I borrow the Knife back for one tide. Errata to Remainder, on uncorrected water. Manners impeccable — canvas otherwise."}];
function rematch2Route(rung){
  return (L.races||[]).filter(function(r){return r.id===rung.route})[0];
}
function rematch2Won(id){return flag("rematch2Win_"+id)}
function rematch2Count(){
  return REMATCH2_LADDER.filter(function(r){return rematch2Won(r.id)}).length;
}
function rematch2Unlocked(i){
  return flag("rematchLadderDone")&&(i===0||rematch2Won(REMATCH2_LADDER[i-1].id));
}
function restoreRematch2Speed(){
  REMATCH2_LADDER.forEach(function(rung){
    var r=rematch2Route(rung);
    if(r&&rung._baseSpeed!=null)r.speed=rung._baseSpeed;
  });
}
function startRematch2(i){
  var rung=REMATCH2_LADDER[i],route=rematch2Route(rung);
  if(!rung||!route)return false;
  if(L.raceState&&L.raceState()){
    scene([{who:"The Second Rematch Season",text:"A race is already on the water, captain. The season keeps — every rival on it is patient, in the way of weather with opinions."}]);
    return false;
  }
  if(!rematch2Unlocked(i)){
    scene([{who:"The Second Rematch Season",text:flag("rematchLadderDone")?
      "That rung is covered, captain: beat "+REMATCH2_LADDER[i-1].name+" first, and the board uncovers "+rung.name+". In order, like buoys.":
      "The second-season board is chalked but covered, captain: beat the whole rival roster in the first rematch ladder first — Pell to Odessa herself — and every rival on the board will want a second season, on faster water."}]);
    return false;
  }
  if(!route.known()){
    scene([{who:"The Second Rematch Season",text:rung.name+" is ready, captain, but the route is not charted yet: "+route.gate}]);
    return false;
  }
  if(rung._baseSpeed==null)rung._baseSpeed=route.speed;
  route.speed=rung._baseSpeed+rung.boost;
  setNum("#rematch2RaceActive",i+1);
  setNum("#rematch2RaceWins0",num("#raceWins"));
  var started=L.startRace?L.startRace(route.id):false;
  if(!started){
    setNum("#rematch2RaceActive",0);
    restoreRematch2Speed();
    return false;
  }
  setTimeout(function(){
    toast("SECOND SEASON — "+rung.name.toUpperCase(),
      route.name+" · rung "+(i+1)+" / "+REMATCH2_LADDER.length+" · first-win purse ◆"+rung.prize+". Buoys in order.",6400);
  },900);
  return true;
}
function openRematch2Ladder(){
  if(L.raceState&&L.raceState()){
    scene([{who:"The Second Rematch Season",text:"A race is already on the water, captain. The season keeps — finish this one, then argue with the board."}]);
    return;
  }
  if(!flag("rematchLadderDone")){
    scene([
      {who:"The Second Rematch Season",text:"The second-season board is chalked but covered, captain: beat the whole rival roster in the first rematch ladder first — Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order — and every rival on the board will want a second season, on the newer water, faster still."},
      {who:"Captain Odessa Rusk",text:"“Beat us all once first, Gullwing. Then we queue up to lose to you properly a second time, one rung at a time, and I insist on going last, on uncorrected water. Manners.”"}]);
    return;
  }
  var lines=["The second rematch season: every rival on the board, in order, each on newer water with a faster rival alongside. First win on a rung pays its purse; the whole roster, a second time, pays the Second Season Pennant. Odessa's final waits on Remainder — fourth-verse water.",
    "Rungs beaten: "+rematch2Count()+" / "+REMATCH2_LADDER.length];
  REMATCH2_LADDER.forEach(function(rung,i){
    var route=rematch2Route(rung);
    lines.push((rematch2Won(rung.id)?"⚓ ":rematch2Unlocked(i)?"· ":"🔒 ")+
      (i+1)+". "+rung.name+" — "+(route?route.name:rung.route)+
      " · purse ◆"+rung.prize+(rematch2Won(rung.id)?" · beaten":
      rematch2Unlocked(i)?" · uncovered":" · beat "+REMATCH2_LADDER[i-1].name+" first"));
  });
  var choices=REMATCH2_LADDER.map(function(rung,i){
    return{label:"Rematch "+rung.name+" — rung "+(i+1)+" (◆"+rung.prize+")"+
        (rematch2Won(rung.id)?" · beaten again for pride":"")+
        (rematch2Unlocked(i)?"":" · covered"),
      effect:function(){
        if(!rematch2Unlocked(i))
          return["That rung is covered, captain: beat "+REMATCH2_LADDER[i-1].name+" first. In order, like buoys."];
        setTimeout(function(){startRematch2(i)},50);return null;
      }};
  });
  choices.push({label:"“Not this tide. The board can wait.”",
    effect:function(){return["The board chalks itself patiently. “Fair winds, captain. The roster keeps.”"]}});
  scene([{who:"The Second Rematch Season",text:lines.join("\n"),choice:choices}]);
}
staticInteract.push(
  {map:"world",x:63.5,y:59.5,r:2.6,label:"The Second Rematch Season board — Gulvane pier",verb:"READ",
   fn:function(){openRematch2Ladder()}},
  {map:"world",x:124.5,y:17.5,r:2.6,label:"The Second Rematch Season board — Errata",verb:"READ",
   fn:function(){openRematch2Ladder()}},
  {map:"world",x:144.5,y:17.5,r:2.6,label:"The Second Rematch Season board — Remainder",verb:"READ",
   fn:function(){openRematch2Ladder()}},
  {map:"world",x:143.5,y:15.5,r:2.3,label:"The Shore-to-Shore Regatta board — Remainder",verb:"RACE",
   fn:function(){if(L.openRegatta)L.openRegatta()}},
  {map:"world",x:145.5,y:18.5,r:2.3,label:"The Regatta Season ladder — Remainder",verb:"READ",
   fn:function(){if(L.openSeason)L.openSeason()}});
clearPoint13(63.5,59.5);clearPoint13(124.5,17.5);clearPoint13(144.5,17.5);
clearPoint13(143.5,15.5);clearPoint13(145.5,18.5);
L.rematch2Ladder=REMATCH2_LADDER;
L.openRematch2Ladder=openRematch2Ladder;
L.startRematch2=startRematch2;
L.rematch2Count=rematch2Count;
L.rematch2Unlocked=rematch2Unlocked;

/* wild charts ride the hold like any cargo — and the hold
   counts every crate aboard, whichever shore sold it */
var CARGO13=["cargoSalt","cargoBell","cargoRime","cargoPepper","cargoPlum",
  "cargoVael","cargoPrism","cargoAurel","cargoVesper","cargoMargin","cargoErrata",
  "cargoRemainder"];
var _buyEntry13=buyEntry;
buyEntry=function(e){
  if(e.kind==="item"&&CARGO13.indexOf(e.id)>=0){
    var cap=12+6*Math.min(3,Math.max(0,Math.round(num("#holdTier"))));
    var count=CARGO13.reduce(function(a,id){return a+(P.inv[id]||0)},0);
    if(count>=cap){
      SFX.deny();
      toast("The hold is full",cap+" crates, captain — Tomas measured it twice. Sell cargo where it is wanted, or have him expand the hold at the Steamworks.",5200);
      return;
    }
  }
  _buyEntry13(e);
};
/* wildfin run leaf-green off the Remainder dock */
var _onCatch13=L.onCatch;
L.onCatch=function(caught,zone){
  if(zone==="remainder"&&caught!=="wildfin"&&Math.random()<.5){
    if(P.inv[caught]>0)P.inv[caught]--;
    P.inv.wildfin=(P.inv.wildfin||0)+1;
    caught="wildfin";
    setTimeout(function(){
      toast("Caught: Wildfin!","Striped like unpruned hedges, leaf-green as remainders. Rowan pays ◆86 — or bake it with wildberry.",5200);
      updateHUD();
    },350);
  }
  if(_onCatch13)_onCatch13(caught,zone);
};

/* ---------- the Still Water: the fifth verse ----------
   On the fifth listening, with the whole chord heard again, the
   fourth verse answered again, and the Unrevised silenced, the
   stillness asks for the answer in remainder order — tide, gale,
   prism, above, and the fifth note left uncorrected, on purpose.
   Listening, not killing; the mystery deepens and holds. */
var stillVerse5=null,stillVerse5Cooldown=0;
function stillVerse5Done(){return num("#stillVerse5Cycle")===ngCycle13()+1}
function stillVerse5Ready(){
  return ngCycle13()>=4&&L.chordWhole&&L.chordWhole()&&flag("stillVerse4Met")&&
    num("#stillVerse4Cycle")===ngCycle13()+1&&flag("remainderBoss")&&!stillVerse5Done();
}
var NOTE_ANSWER5=[
  {id:"tide",label:"Answer with the tide note first — G, warm as a held hand.",color:"#3aa8d8",freq:392},
  {id:"gale",label:"Answer with the bell note — the gale, rung under water.",color:"#7ad8a8",freq:587},
  {id:"prism",label:"Answer with the prism note — light, folded true.",color:"#b8e8e2",freq:784},
  {id:"above",label:"Answer with the above note — first light, announced properly.",color:"#ffd98a",freq:1046}];
function stillVerse5Step(step){
  var want=NOTE_ANSWER5[step];
  var options=NOTE_ANSWER5.filter(function(n,i){return i!==step}).slice(0,2).concat([want]);
  options.sort(function(a,b){return ((a.freq*(step+13))%7)-((b.freq*(step+13))%7)});
  return{who:"The Still Water",text:step===0?
    "The water is listening in four notes, in remainder order — and a fifth it is not asking for. Answer the four the way the wild margin answers a chart: tide first, captain, and leave the rest growing. The crew holds its breath in harmony, uncorrected.":
    "Note "+(step+1)+" of four, in remainder order. The stillness leans closer, the way a harbor leans toward a bell it has heard four times.",
    choice:options.map(function(n){
      return{label:n.label,effect:function(){
        tone(n.freq,1.6,"sine",.13);tone(n.freq*2,1,"sine",.05,null,.04);
        spawnBurst(ship.x,ship.y-1.4,n.color,36,3,1,.11,-1.4);
        if(n.id===want.id){
          if(step>=3){setTimeout(function(){stillVerse5Finale()},60);return null}
          setTimeout(function(){scene([stillVerse5Step(step+1)])},60);
          return["True, in remainder order. The ring under the Gullwing brightens at the edges, like a chart learning what it left growing."];
        }
        setTimeout(function(){scene([stillVerse5Step(0)])},60);
        return["The note lands wrong — not unkindly, just in the wrong draft, like a bell rung in the fourth listening's order. Maren, quietly: “Tide, gale, prism, above, captain. Remainder order — and the fifth left uncorrected. It is patient. So are we.”"];
      }};
    })};
}
function startStillVerse5(){
  if(stillVerse5||!stillVerse5Ready())return false;
  stillVerse5={t:0,phase:"scene"};
  ship.speed=0;ship.vx=ship.vy=0;
  /* the fifth verse is this listening's answer; the earlier
     verses will keep for another listening */
  setNum("#leviathanCycle",ngCycle13()+1);
  setNum("#stillVerse5Visits",num("#stillVerse5Visits")+1);
  [392,587,784].forEach(function(f,i){tone(f,2.4,"sine",.12,null,i*.3)});
  var lines=[
    {who:"The Still Water",text:"South of the Hollow Crown the sea goes still a fifth time — not calm, still, the way a room goes still when someone in it starts listening for the fifth time. The Gullwing's wake stops braiding, uncorrected. The lanterns burn straight up. Under the hull, at a depth the charts decline to name, something vast is keeping time with the boiler's hum. In G. And below G. And in everything left growing around them."},
    {who:"Maren Quill",text:"Captain. I charted this water four times and called the chart finished four times. The fifth listening disagrees, in leaf-green ink. Leviathan — the name sailors give the deep, rumored to be a creature. I still don't know which half of that sentence is the rumor, and now it is asking us what we will leave growing."},
    {who:"Wren Halloway",text:"Together, as always — but quietly, captain, in remainder order. Whatever it is, it listened to the whole chord four times and would like to hear it the way the wild margin hears a chart. On purpose. From us."}];
  if(flag("remainderBoss"))lines.push(
    {who:"Ser Briony Hart",text:"I shall announce us, but softly, in four notes, in remainder order. Some audiences are not announced to. Some audiences are answered — five times, and left a fifth note of their own."});
  lines.push(stillVerse5Step(0));
  scene(lines);
  return true;
}
function stillVerse5Finale(){
  scene([
    {who:"The Still Water",text:"Tide. Gale. Prism. Above. The four rings under the Gullwing close into one, uncorrected, and a fifth ring stays open, growing, the way a hedge stays open to weather. The vastness below turns — slowly, the way a tide turns, the way a sleeper turns toward a voice they know by heart. An eye, or a lantern, or a star reflected where no star should be, opens in the deep and regards the little ship, the little crew, the little chord, heard five times."},
    {who:"The Listener",text:"...You hear it too, then. Five times. Not waking. Not sleeping. Listening back — and now, leaving room. Little sword-bearer. Little crew. When the chart runs out a fifth time, what will you leave growing? I will be listening for the answer. Take your time. The deep is patient, and so, now, are you."},
    {who:"The Still Water",text:"The regard holds. The crew waits. What does the Gullwing answer, captain, in the presence of the thing the whole voyage was named for — the fifth time?",choice:[
      {label:"Draw your sword. Whatever it is, face it armed.",
       effect:function(){setTimeout(function(){stillVerse5Withdraw()},50);return null}},
      {label:"Leave the fifth note uncorrected, together, and listen.",
       effect:function(){setTimeout(function(){stillVerse5Complete("growing")},50);return null}},
      {label:"“Our names, captain and crew, uncrossed-out.”",
       effect:function(){setTimeout(function(){stillVerse5Complete("names")},50);return null}},
      {label:"Keep silence. Listen, the way Gull's Rest listens.",
       effect:function(){setTimeout(function(){stillVerse5Complete("silence")},50);return null}}]}]);
}
function stillVerse5Withdraw(){
  stillVerse5=null;stillVerse5Cooldown=45;
  gainXp(36,ship.x,ship.y);
  scene([
    {who:"The Still Water",text:"Steel clears the scabbard — and the stillness lets go, gently, the way a hand lets go of a held note, uncorrected. The rings unclose. The wake remembers how to braid. Nothing attacks. Nothing flees. The deep simply stops regarding you, which is somehow worse the fifth time."},
    {who:"Wren Halloway",text:"Captain. It asked us a question in the remainder and we answered with steel. Sail away, breathe, and come back when we can answer instead of threaten. Together. Quietly. In remainder order."}],
    function(){updateObjective();
      toast("THE STILL WATER LETS GO","It will listen again, captain — when the Gullwing can answer, not threaten.",7000)});
}
function stillVerse5Complete(how){
  var first=!flag("stillVerse5Met");
  setFlag("stillVerse5Met");
  setNum("#stillVerse5Cycle",ngCycle13()+1);
  setNum("#stillVerse5Answer",how==="growing"?1:how==="names"?2:3);
  stillVerse5={t:0,phase:"afterglow"};
  var gold=first?1600:800;
  gainGold(gold,ship.x,ship.y);gainXp(first?300:150,ship.x,ship.y);
  P.inv.elixir=(P.inv.elixir||0)+2;
  ["Wren Halloway","Maren Quill","Tova Renn","Ser Briony Hart"].forEach(function(n){aff13(n,2)});
  if(L.odessaBerth&&L.odessaBerth())aff13("Odessa Rusk",3);
  var rewardLine="";
  if(first){
    P.ownedGear.fifthVerse=true;
    rewardLine=" The Fifth Verse is yours — MENU → GEAR.";
  }
  if(how==="growing")gainXp(80,ship.x,ship.y);
  if(how==="names"&&L.addCharge)L.addCharge(100);
  if(how==="silence")P.inv.elixir+=1;
  var s=stats();P.hp=s.maxHp;P.mp=s.maxMp;updateHUD();
  SFX.level();
  [392,587,784,1046].forEach(function(f,i){tone(f,2.2,"sine",.11,null,i*.22)});
  spawnBurst(ship.x,ship.y-1.6,"#4fae62",90,4.2,1.4,.12,-1.6);
  var howLines={
    growing:[{who:"The Still Water",text:"Four notes go into the remainder in Maren's careful hand, and the fifth stays uncorrected, together, growing — and under the hull, vast and unhurried, something harmonizes around the gap, the way a hedge harmonizes with weather. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, thirteen shores away, will have opinions about this for years."}],
    names:[{who:"The Still Water",text:"Six names go into the remainder in Maren's careful hand — captain and crew, berth by berth, uncrossed-out — and under the hull, vast and unhurried, something harmonizes, uncorrected, the way a first draft harmonizes with a chart. Not a voice. Not not a voice. The boiler changes key to match, and Tomas, thirteen shores away, will have opinions about this for years."}],
    silence:[{who:"The Still Water",text:"Nobody speaks. Nobody sings. The crew listens the way Gull's Rest listens, kindly, uncorrected, and the stillness deepens into something almost like a question answered by being heard. Sister Lowtide, thirteen shores away, pours a second cup of tea for nobody, and smiles at the gulls."}]};
  scene(howLines[how].concat([
    {who:"The Listener",text:"...Sail on, little crew. There are other shores, other listenings, and the chart is only beginning to be drawn — five times. When you begin again — and you will — I will be listening for the next verse, in whatever order the remainder keeps."},
    {who:"Wren Halloway",text:"Together, as always. Captain, we just answered Leviathan in remainder order, and it asked us a question back, and nobody can prove a word of it. Briar's kettle. Ivo's broth. Hollis's broth. Selene's sunset. Iona's sunrise. We eat after the mystery, too. Especially after. Five times."}]),
    function(){updateObjective();updateHUD();
      toast("LEVIATHAN, ANSWERED — THE FIFTH VERSE","◆"+gold+", +2 Tide Elixirs, crew restored."+rewardLine,8400)});
}
L.stillVerse5Ready=stillVerse5Ready;
L.startStillVerse5=startStillVerse5;
L.stillVerse5State=function(){return stillVerse5};

/* ---------- the tick: cycle resets, seasons, verse, news ----- */
var tickAcc13=0;
var _updatePlayer13=updatePlayer;
updatePlayer=function(dt){
  /* a new listening re-sets the thirteenth shore's road, like every
     other shore's: hedges sleep again, the Unrevised sleeps again.
     The remainder itself — stillVerse4Met — is never un-written,
     and shore leave and rematch-season wins are kept. */
  if(num("#remainderCycleSeen")!==ngCycle13()){
    setNum("#remainderCycleSeen",ngCycle13());
    ["remainderVisited","enteredUnrevised","hedgesDone","remainderBoss"].forEach(function(k){
      P.q.scenes[k]=false;
    });
    setNum("#wildHedges",10);
  }
  if(stillVerse5Cooldown>0)stillVerse5Cooldown-=dt;
  if(stillVerse5&&stillVerse5.phase==="afterglow"){
    stillVerse5.t+=dt;
    if(Math.random()<dt*8)
      spawnBurst(ship.x+rand(-6,6),ship.y+rand(-3,3),"#4fae62",3,1.2,1.1,.1,-.6);
    if(stillVerse5.t>26)stillVerse5=null;
  }
  /* the fifth verse takes this listening's Still Water once the
     fourth verse has been answered again */
  if(stillVerse5Ready()&&stillVerse5Cooldown<=0&&!stillVerse5&&
     !(L.raceState&&L.raceState())&&
     P.map==="world"&&P.mode==="sail"&&!uiOpen&&P.started&&
     L.stillWater&&dist(ship.x,ship.y,L.stillWater.x,L.stillWater.y)<5.5){
    startStillVerse5();
  }
  _updatePlayer13(dt);
  if(!P.started)return;
  tickAcc13+=dt;
  if(tickAcc13>=.5){
    tickAcc13=0;
    /* a second-season rung pays its due once the finish scene
       clears; a loss or a struck race chalks down as weather */
    var activeRematch2=Math.round(num("#rematch2RaceActive"));
    if(activeRematch2>0&&!(L.raceState&&L.raceState())&&!uiOpen){
      var rung=REMATCH2_LADDER[activeRematch2-1];
      setNum("#rematch2RaceActive",0);
      restoreRematch2Speed();
      if(rung&&num("#raceWins")>num("#rematch2RaceWins0")){
        var firstWin=!rematch2Won(rung.id);
        if(firstWin){
          setFlag("rematch2Win_"+rung.id);
          gainGold(rung.prize,P.x,P.y);gainXp(44,P.x,P.y);
          aff13("Wren Halloway",1);
          if(rung.id==="odessa")aff13("Odessa Rusk",3);
          SFX.level();updateHUD();
          scene([
            {who:"The Second Rematch Season",text:"Rung "+activeRematch2+" of "+REMATCH2_LADDER.length+" chalks itself in leaf-green and gold: the Gullwing, over "+rung.name+", on newer water with a faster rival alongside. Purse ◆"+rung.prize+". "+rematch2Count()+" / "+REMATCH2_LADDER.length+" rungs beaten."},
            {who:rung.name,text:"“"+rung.line+"”"}],
            function(){updateObjective();
              toast("SECOND SEASON WON — "+rung.name.toUpperCase(),
                "Rung "+activeRematch2+" / "+REMATCH2_LADDER.length+" · ◆"+rung.prize+" purse.",7200)});
        }else{
          toast("SECOND SEASON WON AGAIN — "+rung.name.toUpperCase(),
            "Pride, witnessed by gulls. The board keeps your best.",6200);
          updateObjective();
        }
      }else if(rung){
        toast("SECOND SEASON CHALKED AS WEATHER",
          rung.name+" keeps the rung for now. The board awaits another tide.",6200);
        updateObjective();
      }
    }
    /* the whole roster, beaten a second time in order */
    if(rematch2Count()>=REMATCH2_LADDER.length&&!flag("rematch2LadderDone")&&!uiOpen){
      setFlag("rematch2LadderDone");
      P.ownedGear.secondSeasonPennant=true;
      aff13("Odessa Rusk",3);aff13("Wren Halloway",2);
      SFX.level();updateHUD();
      scene([
        {who:"The Second Rematch Season",text:"Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself — every rival on the board, beaten a second time in order on newer water. The Second Season Pennant flies, leaf-green and gold, argued over by seven captains and every gull in the archipelago."},
        {who:"Captain Odessa Rusk",text:"“Champion of the second season, Gullwing, and I shall tell it in every port with only slight improvements. The Pennant sails with you. Supper sails with all of us. House rule, every ship, uncorrected.”"}],
        function(){updateObjective();
          toast("CHAMPION OF THE SECOND SEASON","The Second Season Pennant is yours — MENU → GEAR.",7600)});
    }
    /* shore leave, chapter four, complete: six afternoons */
    if(leave4Count()>=6&&!flag("leave4Done")&&!uiOpen){
      setFlag("leave4Done");
      P.ownedGear.fourthAfternoon=true;
      SFX.level();updateHUD();
      scene([
        {who:"Crew shore leave, chapter four",text:"A wild terrace, a proof terrace, a warm pool, an annotation green, a corrected dock, and a wild green — six afternoons, four chapters each, every choice landed kindly on the uncorrected shore."},
        {who:"Wren Halloway",text:"Together, as always, captain. The Fourth Afternoon is yours — wear it. Then supper, argued about twice as much. House rule, both ships, uncorrected."}],
        function(){updateObjective();
          toast("THE FOURTH AFTERNOON","All six chapter-four shore leaves complete — the keepsake is yours, MENU → GEAR.",7200)});
    }
    if(!uiOpen&&P.map==="world"){
      if(flag("stillVerse4Met")&&!flag("remainderVisited")&&
         !flag("remainderAnnounced")&&P.mode==="sail"){
        setFlag("remainderAnnounced");
        scene([
          {who:"Maren Quill",text:"Captain. East of Errata, in the wild margin, the uncorrected current has started arguing a channel open — and my chart, which politely omitted a shore last listening, has stopped omitting it. Remainder, the Uncorrected Shore. Thirteenth shore. Wild terraces, unpruned hedges, and a deep of five wild hedges."},
          {who:"Wren Halloway",text:"A shore that only exists because the deep asked us what we would leave uncorrected, and waited for the answer to grow back. Together, as always — eat before the dungeon. This one's rule travels unpruned. And captain: chapter four of shore leave waits there, all six of us."}],
          function(){updateObjective()});
      }else if(stillVerse5Ready()&&num("#stillVerse5AnnouncedCycle")!==ngCycle13()+1&&
               P.mode==="sail"){
        setNum("#stillVerse5AnnouncedCycle",ngCycle13()+1);
        scene([
          {who:"Maren Quill",text:"Captain. South of the Hollow Crown, the water has gone still a fifth time — uncorrected, if a stillness can be uncorrected. The whole chord is whole a fifth time, the fourth verse answered again, and something under that stillness is listening for the fifth verse, in remainder order."},
          {who:"Wren Halloway",text:"The Still Water, captain. Sail into it when you're ready — crew fed, lanterns lit, sword sheathed, answer uncorrected. Together, as always. Quietly. In remainder order."}],
          function(){updateObjective()});
      }else if(flag("rematchLadderDone")&&!flag("rematch2Announced")&&
               P.mode==="sail"){
        setFlag("rematch2Announced");
        scene([
          {who:"Ser Briony Hart",text:"HEAR YE — the whole roster is beaten, and every rival on the board wants a second season! The second rematch season uncovers itself: Pell, Rhea, Odo, Bryn, Corin, Bex, and Odessa herself, in order, each on newer water, faster still!"},
          {who:"Captain Odessa Rusk",text:"“Boards at Gulvane pier, Errata dock, and Remainder, Gullwing. I go last, obviously, on uncorrected water. Buoys in order, no quarter, supper after. Manners impeccable — canvas otherwise.”"}],
          function(){updateObjective()});
      }
    }
  }
};
})();
